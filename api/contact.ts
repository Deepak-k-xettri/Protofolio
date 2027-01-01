import { env } from 'node:process';

const DEFAULT_RECIPIENT = 'deepak.k.xettri@gmail.com';
const DEFAULT_SENDER = 'Portfolio Contact <onboarding@resend.dev>';
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const CONTROL_CHARACTERS = /[\u0000-\u001f\u007f]/;

interface ContactSubmission {
  name: string;
  email: string;
  subject: string;
  message: string;
  website: string;
}

function json(body: Record<string, unknown>, status = 200): Response {
  return Response.json(body, {
    status,
    headers: { 'Cache-Control': 'no-store' },
  });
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
