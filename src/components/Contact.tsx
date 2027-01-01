import { useState, type FormEvent } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowUpRight,
  Github,
  Instagram,
  Loader2,
  MessageSquare,
  Send,
  Share2,
} from 'lucide-react';
import {
  CONTACT_CONTENT,
  type ContactChannel,
  type SocialIconId,
} from '../data/content';
import {
  isSafeExternalUrl,
  validateContactForm,
  type ContactFormErrors,
  type ContactFormValues,
} from '../utils/portfolioLogic';
import { Reveal } from './Reveal';

function SocialIcon({ id }: { id: SocialIconId }) {
  const cls = 'h-4 w-4 text-[#B9BDC1] transition-colors group-hover:text-[#F2F2F0]';
  switch (id) {
    case 'github':
      return <Github className={cls} aria-hidden="true" />;
    case 'instagram':
      return <Instagram className={cls} aria-hidden="true" />;
    case 'discord':
      return <MessageSquare className={cls} aria-hidden="true" />;
    case 'facebook':
      return <Share2 className={cls} aria-hidden="true" />;
  }
}

const INITIAL_FORM: ContactFormValues = {
  name: '',
  email: '',
  subject: '',
  message: '',
  website: '',
};

type SubmitState =
  | 'idle'
  | 'submitting'
  | 'sent'
  | 'unconfigured'
  | 'error';

export function Contact() {
  const prefersReduced = useReducedMotion();
  const [selectedChannel, setSelectedChannel] = useState<ContactChannel | null>(
    null
  );

  const [values, setValues] = useState<ContactFormValues>(INITIAL_FORM);
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [submitState, setSubmitState] = useState<SubmitState>('idle');
  const [feedback, setFeedback] = useState<string>('');

  const handleFieldChange = (
    field: keyof ContactFormValues,
    value: string
  ) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (field !== 'website' && errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (submitState !== 'idle') {
      setSubmitState('idle');
      setFeedback('');
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const result = validateContactForm(values);

    if (result.isSpam) {
      setSubmitState('error');
      setFeedback('Unable to process this submission.');
      return;
    }

    if (!result.valid) {
      setErrors(result.errors);
      setSubmitState('error');
      setFeedback('Please check the highlighted fields before submitting.');
      return;
    }

    setErrors({});
    setSubmitState('submitting');
    setFeedback('');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      });

      if (response.status === 503) {
        setSubmitState('unconfigured');
        setFeedback(CONTACT_CONTENT.formUnconfiguredNote);
        return;
      }

      if (!response.ok) {
        throw new Error('Contact form delivery failed.');
      }

      setValues(INITIAL_FORM);
      setSubmitState('sent');
      setFeedback('Your message was sent successfully.');
    } catch {
      setSubmitState('error');
      setFeedback(
        'Your message could not be sent right now. Please try again later.'
      );
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="bg-[#202326] border-t border-white/10 py-24 md:py-32 px-6 md:px-10"
    >
      <div className="mx-auto max-w-[1280px]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left: Heading + Existing Social & Contact Tiles */}
          <div className="lg:col-span-5">
            <Reveal>
              <p className="font-mono text-[12px] tracking-[0.08em] text-[#A4A8AC] tabular-nums">
                {CONTACT_CONTENT.label}
              </p>
              <h2
                id="contact-heading"
                className="mt-5 font-display text-[clamp(2rem,3.6vw,3.1rem)] font-medium leading-[1.1] tracking-[-0.025em] text-[#F2F2F0]"
              >
                {CONTACT_CONTENT.heading}
              </h2>
              <p className="mt-5 text-[16px] leading-[1.7] text-[#C8CCD0] max-w-[44ch]">
                {CONTACT_CONTENT.subheading}
              </p>
              <p className="mt-4 text-[13px] leading-[1.6] text-[#A4A8AC] max-w-[42ch] text-pretty">
                {CONTACT_CONTENT.disclaimer}
              </p>
            </Reveal>

            <ul
              aria-label="Social and contact links"
              className="mt-10 divide-y divide-white/10 border-y border-white/10"
            >
              {CONTACT_CONTENT.channels.map((channel, idx) => {
                const safeUrl = isSafeExternalUrl(channel.url)
                  ? channel.url
                  : undefined;
                const isSelected = selectedChannel?.id === channel.id;

                return (
                  <li key={channel.id}>
                    <Reveal delay={idx * 0.035}>
                      {safeUrl ? (
                        <a
                          href={safeUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={channel.accessibleLabel}
                          data-testid={`social-tile-${channel.id}`}
                          className="group flex w-full items-center justify-between gap-4 py-4 px-3 -mx-3 rounded-sm transition-colors duration-200 hover:bg-white/[0.03] focus-visible:bg-white/[0.04]"
                        >
                          <div className="flex items-center gap-3.5 min-w-0 transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1">
                            <span className="inline-flex h-9 w-9 items-center justify-center rounded-sm border border-white/12 bg-[#151719] shrink-0">
                              <SocialIcon id={channel.icon} />
                            </span>
                            <div className="min-w-0">
                              <p className="font-display text-[19px] font-medium tracking-[-0.015em] text-[#F2F2F0]">
                                {channel.label}
                              </p>
                              <p className="font-mono text-[11px] leading-snug text-[#A4A8AC] break-words">
                                {channel.note} · {channel.handlePlaceholder}
                              </p>
                            </div>
                          </div>
                          <ArrowUpRight className="h-4 w-4 text-[#A4A8AC] transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#F2F2F0] shrink-0" />
                        </a>
                      ) : (
                        <button
                          type="button"
                          onClick={() =>
                            setSelectedChannel((current) =>
                              current?.id === channel.id ? null : channel
                            )
                          }
                          aria-expanded={isSelected}
                          aria-label={channel.accessibleLabel}
                          data-testid={`social-tile-${channel.id}`}
                          className="group w-full py-4 px-3 -mx-3 rounded-sm text-left transition-colors duration-200 hover:bg-white/[0.03] focus-visible:bg-white/[0.04]"
                        >
                          <div className="flex items-center justify-between gap-4">
                            <div className="flex items-center gap-3.5 min-w-0 transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1">
                              <span className="inline-flex h-9 w-9 items-center justify-center rounded-sm border border-white/12 bg-[#151719] shrink-0">
                                <SocialIcon id={channel.icon} />
                              </span>
                              <div className="min-w-0">
                                <p className="font-display text-[19px] font-medium tracking-[-0.015em] text-[#F2F2F0]">
                                  {channel.label}
                                </p>
                                <p className="font-mono text-[11px] leading-snug text-[#A4A8AC] break-words">
                                  {channel.note} · {channel.handlePlaceholder}
                                </p>
                              </div>
                            </div>
                            <ArrowUpRight
                              className={`h-4 w-4 text-[#A4A8AC] transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] shrink-0 ${
                                isSelected
                                  ? 'rotate-45 text-[#F2F2F0]'
                                  : 'group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#F2F2F0]'
                              }`}
                            />
                          </div>

                          <AnimatePresence initial={false}>
                            {isSelected && (
                              <motion.div
                                initial={
                                  prefersReduced
                                    ? false
                                    : { opacity: 0, height: 0 }
                                }
                                animate={{ opacity: 1, height: 'auto' }}
                                exit={
                                  prefersReduced
                                    ? undefined
                                    : { opacity: 0, height: 0 }
                                }
                                transition={{
                                  duration: 0.24,
                                  ease: [0.16, 1, 0.3, 1],
                                }}
                                className="overflow-hidden"
                              >
                                <p
                                  role="status"
                                  className="mt-3 border-t border-white/10 pt-3 text-[13px] leading-[1.6] text-[#B9BDC1]"
                                >
                                  {channel.detailMessage}
                                </p>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </button>
                      )}
                    </Reveal>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Right: Accessible Contact Form */}
          <Reveal delay={0.08} className="lg:col-span-7 lg:self-center">
            <form
              onSubmit={handleSubmit}
              noValidate
              data-testid="contact-form"
              className="rounded-sm border border-white/12 bg-[#151719] p-6 md:p-8"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2 pb-5 border-b border-white/10">
                <h3 className="font-display text-[22px] font-medium tracking-[-0.015em] text-[#F2F2F0]">
                  {CONTACT_CONTENT.formTitle}
                </h3>
                <span className="font-mono text-[11px] text-[#A4A8AC]">
                  Email delivery
                </span>
              </div>

              {/* Hidden honeypot field for backend spam filtering */}
              <div className="sr-only" aria-hidden="true">
                <label htmlFor="contact-website">Leave this field empty</label>
                <input
                  id="contact-website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={values.website}
                  onChange={(e) => handleFieldChange('website', e.target.value)}
                />
              </div>

              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block font-mono text-[11px] tracking-[0.06em] text-[#A4A8AC] uppercase"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    required
                    value={values.name}
                    onChange={(e) => handleFieldChange('name', e.target.value)}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={
                      errors.name ? 'contact-name-error' : undefined
                    }
                    className="mt-2 w-full rounded-sm border border-white/15 bg-[#202326] px-3.5 py-2.5 text-[14px] text-[#F2F2F0] placeholder:text-[#7C8288] transition-colors focus:border-[#F2F2F0] focus:outline-none"
                    placeholder="Your name"
                  />
                  {errors.name && (
                    <p
                      id="contact-name-error"
                      role="alert"
                      className="mt-1.5 text-[12px] text-[#F2F2F0]"
                    >
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block font-mono text-[11px] tracking-[0.06em] text-[#A4A8AC] uppercase"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    value={values.email}
                    onChange={(e) => handleFieldChange('email', e.target.value)}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={
                      errors.email ? 'contact-email-error' : undefined
                    }
                    className="mt-2 w-full rounded-sm border border-white/15 bg-[#202326] px-3.5 py-2.5 text-[14px] text-[#F2F2F0] placeholder:text-[#7C8288] transition-colors focus:border-[#F2F2F0] focus:outline-none"
                    placeholder="you@example.com"
                  />
                  {errors.email && (
                    <p
                      id="contact-email-error"
                      role="alert"
                      className="mt-1.5 text-[12px] text-[#F2F2F0]"
                    >
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-subject"
                  className="block font-mono text-[11px] tracking-[0.06em] text-[#A4A8AC] uppercase"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  required
                  value={values.subject}
                  onChange={(e) => handleFieldChange('subject', e.target.value)}
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={
                    errors.subject ? 'contact-subject-error' : undefined
                  }
                  className="mt-2 w-full rounded-sm border border-white/15 bg-[#202326] px-3.5 py-2.5 text-[14px] text-[#F2F2F0] placeholder:text-[#7C8288] transition-colors focus:border-[#F2F2F0] focus:outline-none"
                  placeholder="Project idea, collaboration, or hello"
                />
                {errors.subject && (
                  <p
                    id="contact-subject-error"
                    role="alert"
                    className="mt-1.5 text-[12px] text-[#F2F2F0]"
                  >
                    {errors.subject}
                  </p>
                )}
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-message"
                  className="block font-mono text-[11px] tracking-[0.06em] text-[#A4A8AC] uppercase"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  value={values.message}
                  onChange={(e) => handleFieldChange('message', e.target.value)}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={
                    errors.message ? 'contact-message-error' : undefined
                  }
                  className="mt-2 w-full resize-y rounded-sm border border-white/15 bg-[#202326] px-3.5 py-2.5 text-[14px] leading-[1.6] text-[#F2F2F0] placeholder:text-[#7C8288] transition-colors focus:border-[#F2F2F0] focus:outline-none"
                  placeholder="Tell me what you'd like to build or talk about..."
                />
                {errors.message && (
                  <p
                    id="contact-message-error"
                    role="alert"
                    className="mt-1.5 text-[12px] text-[#F2F2F0]"
                  >
                    {errors.message}
                  </p>
                )}
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                <button
                  type="submit"
                  disabled={submitState === 'submitting'}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-sm bg-[#F2F2F0] px-5 py-2.5 text-[14px] font-medium text-[#151719] transition-colors hover:bg-white disabled:opacity-60 active:scale-[0.98]"
                >
                  {submitState === 'submitting' ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <span>Send message</span>
                      <Send className="h-4 w-4" aria-hidden="true" />
                    </>
                  )}
                </button>

                <p className="font-mono text-[11px] text-[#A4A8AC]">
                  Replies go to the email address you provide.
                </p>
              </div>

              <AnimatePresence initial={false}>
                {feedback && (
                  <motion.div
                    initial={prefersReduced ? false : { opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReduced ? undefined : { opacity: 0, y: -4 }}
                    transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                    role={submitState === 'error' ? 'alert' : 'status'}
                    data-testid="contact-form-feedback"
                    className={`mt-5 rounded-sm border px-4 py-3 text-[13px] leading-[1.6] ${
                      submitState === 'unconfigured' || submitState === 'sent'
                        ? 'border-white/20 bg-[#202326] text-[#E6E7E5]'
                        : 'border-white/25 bg-white/[0.06] text-[#F2F2F0]'
                    }`}
                  >
                    {feedback}
                  </motion.div>
                )}
              </AnimatePresence>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
