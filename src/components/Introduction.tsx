import { INTRO_CONTENT } from '../data/content';
import { Reveal } from './Reveal';

export function Introduction() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="bg-[#202326] border-t border-white/10 py-24 md:py-32 px-6 md:px-10"
    >
      <div className="mx-auto max-w-[1280px]">
        <Reveal>
          <p className="font-mono text-[12px] tracking-[0.08em] text-[#A4A8AC] tabular-nums">
            {INTRO_CONTENT.label}
          </p>
        </Reveal>

        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <Reveal delay={0.04} className="lg:col-span-5">
            <h2
              id="about-heading"
              className="font-display text-[clamp(2rem,3.6vw,3.1rem)] font-medium leading-[1.1] tracking-[-0.025em] text-[#F2F2F0]"
            >
              {INTRO_CONTENT.heading}
            </h2>

            <p className="mt-8 font-display text-[20px] md:text-[22px] leading-[1.45] tracking-[-0.015em] text-[#E6E7E5] max-w-[34ch]">
              {INTRO_CONTENT.lead}
            </p>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-7">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-6 text-[15px] md:text-[16px] leading-[1.7] text-[#C8CCD0]">
              {INTRO_CONTENT.paragraphs.map((paragraph, index) => (
                <p key={index} className="text-pretty">
                  {paragraph}
                </p>
              ))}
            </div>

            <dl className="mt-12 grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-7 border-t border-white/10 pt-8">
              {INTRO_CONTENT.highlights.map((item) => (
                <div key={item.label} className="flex flex-col">
                  <dt className="font-mono text-[11px] tracking-[0.06em] text-[#A4A8AC] flex items-center gap-2">
                    <span className="tabular-nums text-[#7C8288]">{item.index}</span>
                    <span aria-hidden="true" className="text-white/20">
                      /
                    </span>
                    <span>{item.label}</span>
                  </dt>
                  <dd className="mt-1.5 font-display text-[18px] font-medium text-[#F2F2F0]">
                    {item.value}
                  </dd>
                  <dd className="mt-1 text-[13px] leading-[1.55] text-[#A4A8AC]">
                    {item.detail}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>

        {/* Quiet unboxed curiosity index */}
        <Reveal delay={0.14}>
          <div className="mt-16 pt-8 border-t border-white/10 flex flex-col md:flex-row md:items-baseline gap-4 md:gap-10">
            <p className="font-mono text-[11px] tracking-[0.08em] text-[#A4A8AC] shrink-0">
              Fascinated by
            </p>
            <p className="text-[14px] leading-[1.75] text-[#C8CCD0] flex flex-wrap items-center gap-x-3 gap-y-1">
              {INTRO_CONTENT.alsoCuriousAbout.map((topic, idx) => (
                <span key={topic} className="inline-flex items-center gap-3">
                  {idx > 0 && (
                    <span aria-hidden="true" className="text-white/25">
                      ·
                    </span>
                  )}
                  <span>{topic}</span>
                </span>
              ))}
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
