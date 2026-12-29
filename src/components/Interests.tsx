import { useState, type KeyboardEvent } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Code2,
  Cpu,
  Layers,
  SlidersHorizontal,
  Wrench,
} from 'lucide-react';
import { INTERESTS_CONTENT, type InterestItem } from '../data/content';
import { HARDWARE_EXPLORER, SOFTWARE_EXPLORER } from '../data/showcase';
import { stepInterestIndex } from '../utils/portfolioLogic';
import { Reveal } from './Reveal';

interface InterestsProps {
  onOpenExplorer: (destination: 'hardware' | 'software') => void;
}

function FallbackIcon({ id }: { id: string }) {
  switch (id) {
    case 'hardware':
      return <Cpu className="h-8 w-8 text-[#B9BDC1]" />;
    case 'software':
      return <Layers className="h-8 w-8 text-[#B9BDC1]" />;
    case 'customization':
      return <SlidersHorizontal className="h-8 w-8 text-[#B9BDC1]" />;
    case 'web-development':
      return <Code2 className="h-8 w-8 text-[#B9BDC1]" />;
    default:
      return <Wrench className="h-8 w-8 text-[#B9BDC1]" />;
  }
}

function InterestMedia({
  item,
  className = 'aspect-[4/3]',
}: {
  item: InterestItem;
  className?: string;
}) {
  const [imageError, setImageError] = useState(false);

  return (
    <div className={`relative ${className} w-full overflow-hidden rounded-sm bg-[#202326]`}>
      {imageError ? (
        <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-[#202326] text-[#A4A8AC]">
          <FallbackIcon id={item.id} />
          <span className="font-mono text-[12px] tracking-[0.04em]">
            {item.title}
          </span>
        </div>
      ) : (
        <img
          src={item.image}
          alt={item.alt}
          width={1200}
          height={896}
          referrerPolicy="no-referrer"
          loading="lazy"
          decoding="async"
          onError={() => setImageError(true)}
          className="h-full w-full object-cover"
        />
      )}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#151719]/50 via-transparent to-transparent"
      />
    </div>
  );
}

export function Interests({ onOpenExplorer }: InterestsProps) {
  const prefersReduced = useReducedMotion();
  const items = INTERESTS_CONTENT.items;
  const [activeIndex, setActiveIndex] = useState(0);
  const activeItem = items[activeIndex];
  const hardwareItem =
    items.find((item) => item.id === 'hardware') ?? items[0];
  const softwareItem =
    items.find((item) => item.id === 'software') ?? items[1];

  const handleStep = (delta: number) => {
    setActiveIndex((current) => stepInterestIndex(current, delta, items.length));
  };

  const handleTabKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      handleStep(1);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      handleStep(-1);
    }
  };

  const explorerTarget: 'hardware' | 'software' | null =
    activeItem.id === 'hardware'
      ? 'hardware'
      : activeItem.id === 'software' || activeItem.id === 'linux'
      ? 'software'
      : null;

  return (
    <section
      id="interests"
      aria-labelledby="interests-heading"
      className="bg-[#151719] border-t border-white/10 py-24 md:py-32 px-6 md:px-10"
    >
      <div className="mx-auto max-w-[1280px]">
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <p className="font-mono text-[12px] tracking-[0.08em] text-[#A4A8AC] tabular-nums">
                {INTERESTS_CONTENT.label}
              </p>
              <h2
                id="interests-heading"
                className="mt-5 font-display text-[clamp(2rem,3.8vw,3.25rem)] font-medium leading-[1.1] tracking-[-0.025em] text-[#F2F2F0] max-w-[20ch]"
              >
                {INTERESTS_CONTENT.heading}
              </h2>
            </div>

            <div className="flex flex-col items-start lg:items-end gap-4">
              <p className="max-w-[44ch] text-[14px] md:text-[15px] leading-[1.65] text-[#A4A8AC] lg:text-right">
                {INTERESTS_CONTENT.subheading}
              </p>

              <div className="flex items-center gap-2">
                <span className="font-mono text-[12px] tabular-nums text-[#A4A8AC] mr-1">
                  {activeItem.index} / 0{items.length}
                </span>
                <button
                  type="button"
                  onClick={() => handleStep(-1)}
                  aria-label="Previous interest"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-white/15 text-[#F2F2F0] transition-colors hover:bg-white/[0.06] hover:border-white/30"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => handleStep(1)}
                  aria-label="Next interest"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-white/15 text-[#F2F2F0] transition-colors hover:bg-white/[0.06] hover:border-white/30"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Interactive featured interest stage */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch border-t border-white/10 pt-10">
          <div
            role="tablist"
            aria-label="Explore areas of interest"
            onKeyDown={handleTabKeyDown}
            className="lg:col-span-5 flex flex-col divide-y divide-white/10 border-b border-white/10"
          >
            {items.map((item, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-controls={`interest-panel-${item.id}`}
                  id={`interest-tab-${item.id}`}
                  onClick={() => setActiveIndex(idx)}
                  className={`group relative flex w-full items-center justify-between gap-4 py-5 pl-4 text-left transition-colors duration-200 focus-visible:outline-offset-2 ${
                    isSelected ? 'text-[#F2F2F0]' : 'text-[#A4A8AC] hover:text-[#F2F2F0]'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="interest-tab-rail"
                      aria-hidden="true"
                      transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                      className="absolute left-0 top-4 bottom-4 w-[2px] bg-[#F2F2F0]"
                    />
                  )}
                  <div className="flex items-baseline gap-4 min-w-0">
                    <span
                      className={`font-mono text-[12px] tabular-nums shrink-0 transition-colors ${
                        isSelected ? 'text-[#F2F2F0]' : 'text-[#6E747A]'
                      }`}
                    >
                      {item.index}
                    </span>
                    <div className="min-w-0 transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-0.5">
                      <span className="block font-display text-[22px] md:text-[26px] font-medium tracking-[-0.02em] leading-[1.15]">
                        {item.title}
                      </span>
                      <span
                        className={`mt-1 block text-[13px] leading-[1.5] transition-colors ${
                          isSelected ? 'text-[#B9BDC1]' : 'text-[#7F858B]'
                        }`}
                      >
                        {item.summary}
                      </span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-7 flex flex-col">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeItem.id}
                id={`interest-panel-${activeItem.id}`}
                role="tabpanel"
                aria-labelledby={`interest-tab-${activeItem.id}`}
                data-testid="active-interest-panel"
                initial={prefersReduced ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReduced ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                className="flex h-full flex-col"
              >
                <InterestMedia item={activeItem} className="aspect-[16/10]" />

                <div className="mt-7 flex flex-wrap items-baseline justify-between gap-4">
                  <h3 className="font-display text-[28px] md:text-[32px] font-medium tracking-[-0.02em] text-[#F2F2F0]">
                    {activeItem.title}
                  </h3>
                  <p className="font-mono text-[12px] text-[#A4A8AC] flex flex-wrap items-center gap-2">
                    {activeItem.topics.map((topic, idx) => (
                      <span key={topic} className="inline-flex items-center gap-2">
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

                <p className="mt-4 max-w-[60ch] text-[15px] md:text-[16px] leading-[1.7] text-[#C8CCD0]">
                  {activeItem.story}
                </p>

                <div className="mt-6 pt-5 border-t border-white/10">
                  <p className="font-mono text-[11px] tracking-[0.06em] text-[#A4A8AC] mb-3">
                    What draws me in
                  </p>
                  <ul className="grid grid-cols-1 sm:grid-cols-3 gap-x-6 gap-y-2.5 text-[14px] leading-[1.55] text-[#D4D6D8]">
                    {activeItem.exploring.map((point) => (
                      <li key={point} className="text-pretty">
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>

                {explorerTarget && (
                  <div className="mt-6 pt-4 border-t border-white/10">
                    <button
                      type="button"
                      onClick={() => onOpenExplorer(explorerTarget)}
                      className="group inline-flex items-center gap-2 font-mono text-[12px] text-[#F2F2F0] hover:text-[#B9BDC1] transition-colors"
                    >
                      <span>
                        Open interactive {activeItem.title} explorer
                      </span>
                      <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </button>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Dedicated interactive destination cards: Hardware & Software */}
        <Reveal delay={0.08}>
          <div className="mt-20 pt-14 border-t border-white/10">
            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-3 mb-8">
              <p className="font-mono text-[12px] tracking-[0.08em] text-[#A4A8AC]">
                Interactive Destinations
              </p>
              <p className="text-[13px] text-[#A4A8AC]">
                Select Hardware or Software to open a full interactive view.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
              {/* Hardware Destination Card */}
              <button
                type="button"
                onClick={() => onOpenExplorer('hardware')}
                data-testid="open-hardware-card"
                className="group flex flex-col text-left rounded-sm border border-white/12 bg-[#202326] p-5 md:p-6 transition-all duration-200 hover:border-white/30 hover:bg-[#24282B] focus-visible:outline-offset-4"
              >
                <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[2px] bg-[#151719]">
                  <img
                    src={hardwareItem.image}
                    alt={hardwareItem.alt}
                    width={1200}
                    height={896}
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#151719]/65 via-transparent to-transparent"
                  />
                </div>

                <div className="mt-5 flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 sm:gap-4">
                  <h3 className="font-display text-[26px] font-medium tracking-[-0.02em] text-[#F2F2F0]">
                    Hardware
                  </h3>
                  <span className="font-mono text-[11px] text-[#A4A8AC] whitespace-nowrap">
                    {HARDWARE_EXPLORER.setupTitle}
                  </span>
                </div>

                <dl className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-x-5 gap-y-2.5 border-t border-white/10 pt-4 text-[13px]">
                  {HARDWARE_EXPLORER.everydaySetup.map((spec) => (
                    <div key={spec.label} className="flex flex-col">
                      <dt className="font-mono text-[10px] tracking-[0.06em] text-[#8E9499] uppercase">
                        {spec.label}
                      </dt>
                      <dd className="text-[#E6E7E5] font-medium mt-0.5">
                        {spec.value}
                      </dd>
                    </div>
                  ))}
                </dl>

                <span className="mt-auto pt-5">
                  <span className="pt-4 border-t border-white/10 inline-flex items-center justify-between gap-3 font-mono text-[12px] text-[#F2F2F0] w-full">
                    <span>Open Hardware Explorer</span>
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </span>
              </button>

              {/* Software Destination Card */}
              <button
                type="button"
                onClick={() => onOpenExplorer('software')}
                data-testid="open-software-card"
                className="group flex flex-col text-left rounded-sm border border-white/12 bg-[#202326] p-5 md:p-6 transition-all duration-200 hover:border-white/30 hover:bg-[#24282B] focus-visible:outline-offset-4"
              >
                <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[2px] bg-[#151719]">
                  <img
                    src={softwareItem.image}
                    alt={softwareItem.alt}
                    width={1200}
                    height={896}
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#151719]/65 via-transparent to-transparent"
                  />
                </div>

                <div className="mt-5 flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 sm:gap-4">
                  <h3 className="font-display text-[26px] font-medium tracking-[-0.02em] text-[#F2F2F0]">
                    Software
                  </h3>
                  <span className="font-mono text-[11px] text-[#A4A8AC] whitespace-nowrap">
                    {SOFTWARE_EXPLORER.environmentTitle}
                  </span>
                </div>

                <dl className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-x-5 gap-y-2.5 border-t border-white/10 pt-4 text-[13px]">
                  {SOFTWARE_EXPLORER.digitalEnvironment.slice(0, 4).map((env) => (
                    <div key={env.label} className="flex flex-col">
                      <dt className="font-mono text-[10px] tracking-[0.06em] text-[#8E9499] uppercase">
                        {env.label}
                      </dt>
                      <dd className="text-[#E6E7E5] font-medium mt-0.5">
                        {env.value}
                      </dd>
                    </div>
                  ))}
                </dl>

                <p className="mt-3 font-mono text-[11px] text-[#A4A8AC]">
                  {SOFTWARE_EXPLORER.tools.slice(0, 3).join(' · ')} · Web apps
                </p>

                <span className="mt-auto pt-5">
                  <span className="pt-4 border-t border-white/10 inline-flex items-center justify-between gap-3 font-mono text-[12px] text-[#F2F2F0] w-full">
                    <span>Open Software Explorer</span>
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </span>
              </button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
