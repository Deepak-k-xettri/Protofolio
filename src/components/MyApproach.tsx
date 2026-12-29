import { APPROACH_CONTENT } from '../data/content';
import { Reveal } from './Reveal';

export function MyApproach() {
  return (
    <section
      id="approach"
      aria-labelledby="approach-heading"
      className="bg-[#202326] border-t border-white/10 py-24 md:py-32 px-6 md:px-10"
    >
      <div className="mx-auto max-w-[1280px]">
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
            <div className="lg:col-span-6">
              <p className="font-mono text-[12px] tracking-[0.08em] text-[#A4A8AC] tabular-nums">
                {APPROACH_CONTENT.label}
              </p>
              <h2
                id="approach-heading"
                className="mt-5 font-display text-[clamp(2rem,3.6vw,3.1rem)] font-medium leading-[1.1] tracking-[-0.025em] text-[#F2F2F0]"
              >
                {APPROACH_CONTENT.heading}
              </h2>
            </div>

            <div className="lg:col-span-6 lg:flex lg:justify-end">
              <p className="max-w-[46ch] text-[15px] leading-[1.68] text-[#A4A8AC] lg:text-right">
                {APPROACH_CONTENT.intro}
              </p>
            </div>
          </div>
        </Reveal>

        <ol className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-white/10">
          {APPROACH_CONTENT.principles.map((principle, idx) => (
            <li
              key={principle.index}
              className="group border-r border-b border-white/10 p-7 md:p-8 transition-colors duration-250 hover:bg-white/[0.03]"
            >
              <Reveal delay={idx * 0.04}>
                <span className="font-mono text-[12px] tabular-nums text-[#A4A8AC] transition-colors group-hover:text-[#F2F2F0]">
                  {principle.index}
                </span>
                <h3 className="mt-5 font-display text-[22px] md:text-[24px] font-medium leading-[1.2] tracking-[-0.02em] text-[#F2F2F0] transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1">
                  {principle.title}
                </h3>
                <p className="mt-3 text-[14px] md:text-[15px] leading-[1.65] text-[#A4A8AC] transition-colors group-hover:text-[#C8CCD0]">
                  {principle.description}
                </p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
