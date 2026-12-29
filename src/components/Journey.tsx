import { JOURNEY_CONTENT } from '../data/content';
import { Reveal } from './Reveal';

export function Journey() {
  return (
    <section
      id="journey"
      aria-labelledby="journey-heading"
      className="bg-[#151719] border-t border-white/10 py-24 md:py-32 px-6 md:px-10"
    >
      <div className="mx-auto max-w-[1280px]">
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
            <div className="lg:col-span-6">
              <p className="font-mono text-[12px] tracking-[0.08em] text-[#A4A8AC] tabular-nums">
                {JOURNEY_CONTENT.label}
              </p>
              <h2
                id="journey-heading"
                className="mt-5 font-display text-[clamp(2rem,3.6vw,3.1rem)] font-medium leading-[1.1] tracking-[-0.025em] text-[#F2F2F0]"
              >
                {JOURNEY_CONTENT.heading}
              </h2>
            </div>
            <div className="lg:col-span-6 lg:flex lg:justify-end">
              <p className="max-w-[48ch] text-[15px] leading-[1.7] text-[#A4A8AC] lg:text-right">
                {JOURNEY_CONTENT.intro}
              </p>
            </div>
          </div>
        </Reveal>

        {/* Three-stage learning journey progression */}
        <ol className="mt-14 grid grid-cols-1 lg:grid-cols-3 gap-10 lg:gap-12 border-t border-white/10 pt-10">
          {JOURNEY_CONTENT.stages.map((stage, idx) => (
            <li key={stage.index} className="flex flex-col">
              <Reveal delay={idx * 0.06} className="flex h-full flex-col">
                <p className="font-mono text-[12px] tracking-[0.06em] text-[#A4A8AC] flex items-center gap-2.5">
                  <span className="tabular-nums text-[#F2F2F0]">{stage.index}</span>
                  <span aria-hidden="true" className="text-white/25">
                    /
                  </span>
                  <span>{stage.label}</span>
                </p>

                <h3 className="mt-4 font-display text-[24px] md:text-[26px] font-medium leading-[1.2] tracking-[-0.02em] text-[#F2F2F0]">
                  {stage.title}
                </h3>

                <p className="mt-3 text-[15px] leading-[1.68] text-[#A4A8AC]">
                  {stage.summary}
                </p>

                <p className="mt-auto pt-6 font-mono text-[12px] leading-[1.7] text-[#B9BDC1] border-t border-white/10 flex flex-wrap items-center gap-x-2.5 gap-y-1">
                  {stage.focusItems.map((item, itemIdx) => (
                    <span key={item} className="inline-flex items-center gap-2.5">
                      {itemIdx > 0 && (
                        <span aria-hidden="true" className="text-white/25">
                          ·
                        </span>
                      )}
                      <span>{item}</span>
                    </span>
                  ))}
                </p>
              </Reveal>
            </li>
          ))}
        </ol>

        {/* Future Goals — ongoing ambitions */}
        <div className="mt-24 pt-14 border-t border-white/10">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-baseline justify-between gap-4 mb-10">
              <h3 className="font-display text-[clamp(1.65rem,2.6vw,2.2rem)] font-medium tracking-[-0.02em] text-[#F2F2F0]">
                {JOURNEY_CONTENT.goalsLabel}
              </h3>
              <p className="text-[14px] text-[#A4A8AC] max-w-[44ch]">
                {JOURNEY_CONTENT.goalsNote}
              </p>
            </div>
          </Reveal>

          <ol className="grid grid-cols-1 md:grid-cols-2 gap-x-14 border-b border-white/10">
            {JOURNEY_CONTENT.goals.map((goal, idx) => (
              <li
                key={goal.index}
                className="group border-t border-white/10 transition-colors duration-200 hover:bg-white/[0.018]"
              >
                <Reveal delay={idx * 0.03}>
                  <div className="flex items-baseline gap-5 py-6 px-1 -mx-1">
                    <span className="font-mono text-[12px] tabular-nums text-[#A4A8AC] shrink-0 transition-colors group-hover:text-[#F2F2F0]">
                      {goal.index}
                    </span>
                    <div className="transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1">
                      <h4 className="font-display text-[19px] font-medium tracking-[-0.015em] text-[#F2F2F0]">
                        {goal.title}
                      </h4>
                      <p className="mt-1.5 text-[14px] leading-[1.6] text-[#A4A8AC] transition-colors group-hover:text-[#C8CCD0]">
                        {goal.description}
                      </p>
                    </div>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
