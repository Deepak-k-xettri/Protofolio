import { PHILOSOPHY_CONTENT } from '../data/content';
import { Reveal } from './Reveal';

export function Philosophy() {
  return (
    <section
      id="philosophy"
      aria-labelledby="philosophy-heading"
      className="bg-[#E8E9E5] text-[#151719] border-t border-black/10 py-28 md:py-36 px-6 md:px-10 scroll-mt-16"
    >
      <div className="mx-auto max-w-[1280px]">
        <Reveal>
          <p className="font-mono text-[12px] tracking-[0.08em] text-[#4C5156]">
            {PHILOSOPHY_CONTENT.label}
          </p>
          <h2
            id="philosophy-heading"
            className="mt-5 font-display text-[clamp(2rem,3.4vw,3rem)] font-medium leading-[1.1] tracking-[-0.025em] text-[#151719]"
          >
            {PHILOSOPHY_CONTENT.heading}
          </h2>
        </Reveal>

        <ol className="mt-14 divide-y divide-black/12 border-y border-black/12">
          {PHILOSOPHY_CONTENT.lines.map((line, index) => (
            <li key={line} className="group transition-colors duration-200 hover:bg-black/[0.02]">
              <Reveal delay={index * 0.04}>
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 py-6 md:py-8 px-1 -mx-1">
                  <span className="font-display text-[clamp(1.65rem,3.2vw,2.75rem)] font-medium tracking-[-0.025em] leading-[1.15] text-[#151719] transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-2">
                    {line}
                  </span>
                  <span className="font-mono text-[12px] tabular-nums text-[#4C5156] shrink-0 transition-colors group-hover:text-[#151719]">
                    0{index + 1}
                  </span>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>

        <Reveal delay={0.18}>
          <p className="mt-10 max-w-[60ch] text-[16px] leading-[1.7] text-[#3B4045]">
            {PHILOSOPHY_CONTENT.closing}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
