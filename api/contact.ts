import { createHash } from 'node:crypto';
import { env } from 'node:process';

const DEFAULT_RECIPIENT = 'deepak.k.xettri@gmail.com';
const DEFAULT_SENDER = 'Portfolio Contact <onboarding@resend.dev>';
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const CONTROL_CHARACTERS = /[\u0000-\u001f\u007f]/;
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 5;
const RATE_LIMIT_SCRIPT = `
local count = redis.call('INCR', KEYS[1])
if count == 1 then
  redis.call('PEXPIRE', KEYS[1], ARGV[1])
end
return { count, redis.call('PTTL', KEYS[1]) }
`;

interface ContactSubmission {
  name: string;
  email: string;
  subject: string;
  message: string;
  website: string;
}

function json(
  body: Record<string, unknown>,
  status = 200,
  extraHeaders: Record<string, string> = {}
): Response {
  return Response.json(body, {
    status,
    headers: { 'Cache-Control': 'no-store', ...extraHeaders },
  });
}

async function checkRateLimit(request: Request): Promise<{
  allowed: boolean;
  retryAfterSeconds: number;
}> {
  const redisUrl = env.UPSTASH_REDIS_REST_URL?.trim().replace(/\/+$/, '');
  const redisToken = env.UPSTASH_REDIS_REST_TOKEN?.trim();
  if (!redisUrl || !redisToken) {
    throw new Error('Shared rate-limit storage is not configured.');
  }

  const address =
    request.headers.get('x-vercel-forwarded-for') ??
    request.headers.get('x-real-ip') ??
    request.headers.get('x-forwarded-for');
  const ip = address?.split(',')[0]?.trim();
  if (!ip) throw new Error('Client address is unavailable.');

  const clientKey = createHash('sha256').update(ip).digest('hex');
  const response = await fetch(redisUrl, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${redisToken}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify([
      'EVAL',
      RATE_LIMIT_SCRIPT,
      '1',
      `contact-rate-limit:${clientKey}`,
      String(RATE_LIMIT_WINDOW_MS),
    ]),
  });

  if (!response.ok) throw new Error('Rate-limit storage request failed.');

  const payload = (await response.json()) as { result?: unknown; error?: unknown };
  if (payload.error || !Array.isArray(payload.result)) {
    throw new Error('Rate-limit storage returned an invalid response.');
  }

  const [countValue, ttlValue] = payload.result;
  const count = Number(countValue);
  const ttlMs = Number(ttlValue);
  if (!Number.isFinite(count) || !Number.isFinite(ttlMs) || ttlMs < 0) {
    throw new Error('Rate-limit storage returned invalid counters.');
  }

  return {
    allowed: count <= RATE_LIMIT_MAX_REQUESTS,
    retryAfterSeconds: Math.max(1, Math.ceil(ttlMs / 1000)),
  };
}

function readSubmission(value: unknown): ContactSubmission | null {
  if (typeof value !== 'object' || value === null) return null;

  const input = value as Record<string, unknown>;
  const fields = ['name', 'email', 'subject', 'message', 'website'] as const;
  if (fields.some((field) => typeof input[field] !== 'string')) return null;

  return {
    name: (input.name as string).trim(),
    email: (input.email as string).trim(),
    subject: (input.subject as string).trim(),
    message: (input.message as string).trim(),
    website: (input.website as string).trim(),
  };
}

export default {
  async fetch(request: Request): Promise<Response> {
    if (request.method !== 'POST') {
      return json({ error: 'Method not allowed.' }, 405);
    }

    const origin = request.headers.get('origin');
    if (origin) {
      try {
        if (new URL(origin).host !== new URL(request.url).host) {
          return json({ error: 'Request origin not allowed.' }, 403);
        }
      } catch {
        return json({ error: 'Invalid request origin.' }, 403);
      }
    }

    if (!request.headers.get('content-type')?.includes('application/json')) {
      return json({ error: 'Expected a JSON request.' }, 415);
    }

    const contentLength = Number(request.headers.get('content-length'));
    if (Number.isFinite(contentLength) && contentLength > 12_000) {
      return json({ error: 'Message is too large.' }, 413);
    }

    let rateLimit: Awaited<ReturnType<typeof checkRateLimit>>;
    try {
      rateLimit = await checkRateLimit(request);
    } catch {
      console.error('Contact rate limiting is unavailable.');
      return json({ error: 'Contact service is temporarily unavailable.' }, 503);
    }
    if (!rateLimit.allowed) {
      return json(
        { error: 'Too many messages. Please try again later.' },
        429,
        { 'Retry-After': String(rateLimit.retryAfterSeconds) }
      );
    }

    let payload: unknown;
    try {
      payload = await request.json();
    } catch {
      return json({ error: 'Invalid request body.' }, 400);
    }

    const submission = readSubmission(payload);
    if (!submission) return json({ error: 'Invalid form fields.' }, 400);

    // Quietly accept honeypot submissions so automated spam doesn't learn the check.
    if (submission.website) return json({ ok: true });

    const { name, email, subject, message } = submission;
    const valid =
      name.length >= 2 &&
      name.length <= 100 &&
      !CONTROL_CHARACTERS.test(name) &&
      EMAIL_PATTERN.test(email) &&
      email.length <= 254 &&
      subject.length >= 3 &&
      subject.length <= 160 &&
      !CONTROL_CHARACTERS.test(subject) &&
      message.length >= 10 &&
      message.length <= 5_000;

    if (!valid) return json({ error: 'Please check the form fields.' }, 400);

    const apiKey = env.RESEND_API_KEY?.trim();
    if (!apiKey) {
      return json({ error: 'Email delivery is not configured yet.' }, 503);
    }

    const recipient = env.CONTACT_TO_EMAIL?.trim() || DEFAULT_RECIPIENT;
    const sender = env.CONTACT_FROM_EMAIL?.trim() || DEFAULT_SENDER;

    try {
      const response = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${apiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: sender,
          to: [recipient],
          reply_to: email,
          subject: `[Portfolio] ${subject}`,
          text: `From: ${name}\nEmail: ${email}\n\n${message}`,
        }),
      });

      if (!response.ok) {
        console.error(`Contact email provider returned ${response.status}.`);
        return json({ error: 'Email delivery failed.' }, 502);
      }

      return json({ ok: true });
    } catch {
      console.error('Contact email provider could not be reached.');
      return json({ error: 'Email delivery failed.' }, 502);
    }
  },
};
