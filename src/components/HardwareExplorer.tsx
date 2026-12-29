import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowLeft, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { HARDWARE_EXPLORER, type HardwareTopicId } from '../data/showcase';
import { stepInterestIndex } from '../utils/portfolioLogic';
import { HardwareDiagram } from './HardwareDiagram';

interface HardwareExplorerProps {
  open: boolean;
  onClose: () => void;
  onSwitchToSoftware: () => void;
}

const EASE_EDITORIAL = [0.16, 1, 0.3, 1] as const;

export function HardwareExplorer({
  open,
  onClose,
  onSwitchToSoftware,
}: HardwareExplorerProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const prefersReduced = useReducedMotion();
  const [selectedId, setSelectedId] =
    useState<HardwareTopicId>('computer-hardware');

  const topics = HARDWARE_EXPLORER.topics;
  const activeIndex = Math.max(
    0,
    topics.findIndex((topic) => topic.id === selectedId)
  );
  const activeTopic = topics[activeIndex] ?? topics[0];

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open) {
      if (!dialog.open) {
        dialog.showModal();
        titleRef.current?.focus({ preventScroll: true });
      }
      document.body.style.overflow = 'hidden';
    } else {
      if (dialog.open) {
        dialog.close();
      }
      document.body.style.overflow = '';
    }

    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  const handleSelectDiagramNode = (
    node: (typeof HARDWARE_EXPLORER.topics)[number]['diagramNode']
  ) => {
    const matched = topics.find((t) => t.diagramNode === node);
    if (matched) setSelectedId(matched.id);
  };

  const handleStep = (delta: number) => {
    const nextIdx = stepInterestIndex(activeIndex, delta, topics.length);
    setSelectedId(topics[nextIdx].id);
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

  return (
    <dialog
      ref={dialogRef}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => {
        if (e.target === dialogRef.current) onClose();
      }}
      aria-labelledby="hardware-explorer-title"
      data-testid="hardware-explorer-dialog"
      className="vyxo-dialog m-auto w-[min(1180px,calc(100vw-24px))] max-h-[calc(100svh-32px)] overflow-y-auto rounded-sm border border-white/15 bg-[#151719] p-0 text-[#F2F2F0]"
    >
      {open && (
        <div className="flex flex-col min-h-0">
          {/* Sticky Explorer Top Bar with direct Hardware <-> Software switcher */}
          <div className="sticky top-0 z-10 flex items-center justify-between gap-3 border-b border-white/10 bg-[#151719] px-5 md:px-8 py-3.5">
            <button
              type="button"
              onClick={onClose}
              className="group inline-flex min-h-[40px] items-center gap-2 font-mono text-[12px] text-[#B9BDC1] hover:text-[#F2F2F0] transition-colors whitespace-nowrap shrink-0"
            >
              <ArrowLeft className="h-4 w-4 transition-transform duration-200 group-hover:-translate-x-0.5" />
              <span className="hidden sm:inline">Back to VYXO</span>
              <span className="sm:hidden">Back</span>
            </button>

            <div
              role="group"
              aria-label="Switch technology explorer"
              className="inline-flex items-center gap-1 rounded-sm border border-white/10 bg-[#202326] p-1"
            >
              <span
                aria-current="page"
                className="rounded-[2px] bg-[#F2F2F0] px-3 py-1 font-mono text-[11px] font-medium text-[#151719] whitespace-nowrap"
              >
                Hardware
              </span>
              <button
                type="button"
                onClick={onSwitchToSoftware}
                data-testid="switch-to-software"
                className="rounded-[2px] px-3 py-1 font-mono text-[11px] text-[#A4A8AC] transition-colors hover:bg-white/[0.06] hover:text-[#F2F2F0] whitespace-nowrap"
              >
                Software
              </button>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close Hardware Explorer"
              className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-white/15 text-[#F2F2F0] hover:bg-white/10 transition-colors shrink-0 active:scale-[0.96]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.36, ease: EASE_EDITORIAL }}
            className="p-5 md:p-8 lg:p-10"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-end border-b border-white/10 pb-8">
              <div className="lg:col-span-7">
                <p className="font-mono text-[12px] tracking-[0.08em] text-[#A4A8AC]">
                  {HARDWARE_EXPLORER.eyebrow}
                </p>
                <h2
                  ref={titleRef}
                  tabIndex={-1}
                  id="hardware-explorer-title"
                  className="mt-3 font-display text-[clamp(1.75rem,3vw,2.6rem)] font-medium leading-[1.1] tracking-[-0.025em] text-[#F2F2F0] focus:outline-none"
                >
                  {HARDWARE_EXPLORER.title}
                </h2>
              </div>
              <p className="lg:col-span-5 text-[14px] md:text-[15px] leading-[1.65] text-[#A4A8AC]">
                {HARDWARE_EXPLORER.intro}
              </p>
            </div>

            <div className="mt-6 rounded-sm border border-white/10 bg-[#202326] p-4 md:p-5">
              <p className="font-mono text-[11px] tracking-[0.06em] text-[#A4A8AC] mb-3">
                {HARDWARE_EXPLORER.setupTitle}
              </p>
              <dl className="grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-3">
                {HARDWARE_EXPLORER.everydaySetup.map((item) => (
                  <div key={item.label} className="flex flex-col">
                    <dt className="font-mono text-[10px] tracking-[0.06em] text-[#8E9499] uppercase">
                      {item.label}
                    </dt>
                    <dd className="mt-0.5 text-[14px] font-medium text-[#F2F2F0]">
                      {item.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
              {/* Left Topic Selector (7 required areas) */}
              <div className="lg:col-span-4 flex flex-col gap-3">
                <div
                  role="tablist"
                  aria-label="Hardware exploration topics"
                  onKeyDown={handleTabKeyDown}
                  className="flex flex-col divide-y divide-white/10 border-y border-white/10"
                >
                  {topics.map((topic) => {
                    const isActive = topic.id === selectedId;
                    return (
                      <button
                        key={topic.id}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => setSelectedId(topic.id)}
                        className={`relative flex items-baseline justify-between gap-4 py-3.5 px-3 -mx-1 text-left transition-colors rounded-sm ${
                          isActive
                            ? 'text-[#F2F2F0]'
                            : 'text-[#A4A8AC] hover:text-[#F2F2F0] hover:bg-white/[0.025]'
                        }`}
                      >
                        {isActive && (
                          <motion.span
                            layoutId="hw-active-topic-bg"
                            aria-hidden="true"
                            transition={{ duration: 0.24, ease: EASE_EDITORIAL }}
                            className="absolute inset-0 -z-0 rounded-sm bg-white/[0.07] border-l-2 border-[#F2F2F0]"
                          />
                        )}
                        <span className="relative z-10 flex items-baseline gap-3 min-w-0">
                          <span className="font-mono text-[11px] tabular-nums text-[#7C8288] shrink-0">
                            {topic.index}
                          </span>
                          <span className="font-display text-[16px] font-medium truncate">
                            {topic.label}
                          </span>
                        </span>
                      </button>
                    );
                  })}
                </div>

                <div className="flex items-center justify-between pt-1">
                  <span className="font-mono text-[11px] tabular-nums text-[#A4A8AC]">
                    {activeTopic.index} / 0{topics.length}
                  </span>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => handleStep(-1)}
                      aria-label="Previous hardware topic"
                      className="inline-flex h-9 w-9 items-center justify-center rounded-sm border border-white/15 text-[#F2F2F0] transition-colors hover:bg-white/[0.07] active:scale-[0.96]"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleStep(1)}
                      aria-label="Next hardware topic"
                      className="inline-flex h-9 w-9 items-center justify-center rounded-sm border border-white/15 text-[#F2F2F0] transition-colors hover:bg-white/[0.07] active:scale-[0.96]"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Right Interactive Diagram & Active Content Panel */}
              <div className="lg:col-span-8 flex flex-col gap-6">
                <HardwareDiagram
                  activeNode={activeTopic.diagramNode}
                  onSelectNode={handleSelectDiagramNode}
                />

                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeTopic.id}
                    role="tabpanel"
                    data-testid="hardware-active-panel"
                    initial={prefersReduced ? false : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReduced ? undefined : { opacity: 0, y: -6 }}
                    transition={{ duration: 0.24, ease: EASE_EDITORIAL }}
                    className="rounded-sm border border-white/10 bg-[#202326] p-6"
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-3">
                      <h3 className="font-display text-[24px] font-medium tracking-[-0.02em] text-[#F2F2F0]">
                        {activeTopic.label}
                      </h3>
                      <span className="font-mono text-[11px] text-[#A4A8AC] tabular-nums">
                        Topic {activeTopic.index} / 07
                      </span>
                    </div>

                    <p className="mt-3 text-[15px] leading-[1.68] text-[#C8CCD0]">
                      {activeTopic.summary}
                    </p>

                    <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-6 border-t border-white/10 pt-5">
                      <div>
                        <p className="font-mono text-[11px] tracking-[0.06em] text-[#A4A8AC] mb-2.5">
                          Areas of Curiosity
                        </p>
                        <ul className="space-y-1.5 text-[14px] text-[#D4D6D8]">
                          {activeTopic.focusAreas.map((area, idx) => (
                            <motion.li
                              key={area}
                              initial={prefersReduced ? false : { opacity: 0, x: -6 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{
                                duration: 0.26,
                                delay: idx * 0.04,
                                ease: EASE_EDITORIAL,
                              }}
                              className="flex gap-2.5"
                            >
                              <span
                                aria-hidden="true"
                                className="text-[#7C8288] font-mono"
                              >
                                —
                              </span>
                              <span>{area}</span>
                            </motion.li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <p className="font-mono text-[11px] tracking-[0.06em] text-[#A4A8AC] mb-2.5">
                          Question I Like Asking
                        </p>
                        <p className="text-[14px] leading-[1.6] text-[#B9BDC1]">
                          {activeTopic.curiosityPrompt}
                        </p>
                      </div>
                    </div>

                    <p className="mt-5 border-t border-white/10 pt-4 font-mono text-[11px] text-[#A4A8AC]">
                      {activeTopic.placeholderNote}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            <p className="mt-8 border-t border-white/10 pt-5 font-mono text-[11px] text-[#A4A8AC]">
              {HARDWARE_EXPLORER.editableNote}
            </p>
          </motion.div>
        </div>
      )}
    </dialog>
  );
}
