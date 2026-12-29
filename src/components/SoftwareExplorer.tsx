import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowLeft, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { SOFTWARE_EXPLORER, type SoftwareTopicId } from '../data/showcase';
import { stepInterestIndex } from '../utils/portfolioLogic';

interface SoftwareExplorerProps {
  open: boolean;
  onClose: () => void;
  onSwitchToHardware: () => void;
}

const EASE_EDITORIAL = [0.16, 1, 0.3, 1] as const;

const WORKSPACE_LAYOUTS = [
  {
    id: '01',
    name: 'Study & Docs',
    note: 'Two calm panes for reading Linux notes and experimenting side by side.',
    panes: [
      { label: 'Notes', span: 'col-span-5 row-span-2' },
      { label: 'Shell', span: 'col-span-7 row-span-1' },
      { label: 'Reference', span: 'col-span-7 row-span-1' },
    ],
  },
  {
    id: '02',
    name: 'Web Build',
    note: 'Editor paired cleanly with a live responsive preview viewport.',
    panes: [
      { label: 'Code', span: 'col-span-6 row-span-2' },
      { label: 'Preview', span: 'col-span-6 row-span-2' },
    ],
  },
  {
    id: '03',
    name: 'System Config',
    note: 'Focused layout for Hyprland rules, Noctalia styling, and quick terminal checks.',
    panes: [
      { label: 'hyprland.conf', span: 'col-span-7 row-span-2' },
      { label: 'Theme', span: 'col-span-5 row-span-1' },
      { label: 'Terminal', span: 'col-span-5 row-span-1' },
    ],
  },
];

export function SoftwareExplorer({
  open,
  onClose,
  onSwitchToHardware,
}: SoftwareExplorerProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const prefersReduced = useReducedMotion();
  const [selectedId, setSelectedId] = useState<SoftwareTopicId>('linux-oss');
  const [workspaceIdx, setWorkspaceIdx] = useState(0);

  const topics = SOFTWARE_EXPLORER.topics;
  const activeIndex = Math.max(
    0,
    topics.findIndex((topic) => topic.id === selectedId)
  );
  const activeTopic = topics[activeIndex] ?? topics[0];
  const activeWorkspace = WORKSPACE_LAYOUTS[workspaceIdx];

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
      aria-labelledby="software-explorer-title"
      data-testid="software-explorer-dialog"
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
              <button
                type="button"
                onClick={onSwitchToHardware}
                data-testid="switch-to-hardware"
                className="rounded-[2px] px-3 py-1 font-mono text-[11px] text-[#A4A8AC] transition-colors hover:bg-white/[0.06] hover:text-[#F2F2F0] whitespace-nowrap"
              >
                Hardware
              </button>
              <span
                aria-current="page"
                className="rounded-[2px] bg-[#F2F2F0] px-3 py-1 font-mono text-[11px] font-medium text-[#151719] whitespace-nowrap"
              >
                Software
              </span>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close Software Explorer"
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
                  {SOFTWARE_EXPLORER.eyebrow}
                </p>
                <h2
                  ref={titleRef}
                  tabIndex={-1}
                  id="software-explorer-title"
                  className="mt-3 font-display text-[clamp(1.75rem,3vw,2.6rem)] font-medium leading-[1.1] tracking-[-0.025em] text-[#F2F2F0] focus:outline-none"
                >
                  {SOFTWARE_EXPLORER.title}
                </h2>
              </div>
              <p className="lg:col-span-5 text-[14px] md:text-[15px] leading-[1.65] text-[#A4A8AC]">
                {SOFTWARE_EXPLORER.intro}
              </p>
            </div>

            <div className="mt-6 rounded-sm border border-white/10 bg-[#202326] p-4 md:p-5">
              <p className="font-mono text-[11px] tracking-[0.06em] text-[#A4A8AC] mb-3">
                {SOFTWARE_EXPLORER.environmentTitle}
              </p>
              <dl className="grid grid-cols-2 md:grid-cols-3 gap-x-5 gap-y-3">
                {SOFTWARE_EXPLORER.digitalEnvironment.map((item) => (
                  <div key={item.label} className="flex flex-col">
                    <dt className="font-mono text-[10px] tracking-[0.06em] text-[#8E9499] uppercase">
                      {item.label}
                    </dt>
                    <dd className="mt-0.5 text-[13px] font-medium text-[#F2F2F0]">
                      {item.value}
                    </dd>
                  </div>
                ))}
              </dl>
              <div className="mt-4 pt-3.5 border-t border-white/10 flex flex-wrap items-baseline gap-x-4 gap-y-1.5">
                <span className="font-mono text-[10px] tracking-[0.06em] text-[#8E9499] uppercase shrink-0">
                  {SOFTWARE_EXPLORER.toolsTitle}
                </span>
                <p className="font-mono text-[12px] text-[#D4D6D8] flex flex-wrap items-center gap-x-2.5 gap-y-1">
                  {SOFTWARE_EXPLORER.tools.map((tool, idx) => (
                    <span key={tool} className="inline-flex items-center gap-2.5">
                      {idx > 0 && (
                        <span aria-hidden="true" className="text-white/25">
                          ·
                        </span>
                      )}
                      <span>{tool}</span>
                    </span>
                  ))}
                </p>
              </div>
            </div>

            <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
              {/* Left Topic Selector (9 required areas) */}
              <div className="lg:col-span-4 flex flex-col gap-3">
                <div
                  role="tablist"
                  aria-label="Software exploration topics"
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
                        className={`relative flex items-baseline justify-between gap-3 py-3 px-3 -mx-1 text-left transition-colors rounded-sm ${
                          isActive
                            ? 'text-[#F2F2F0]'
                            : 'text-[#A4A8AC] hover:text-[#F2F2F0] hover:bg-white/[0.025]'
                        }`}
                      >
                        {isActive && (
                          <motion.span
                            layoutId="sw-active-topic-bg"
                            aria-hidden="true"
                            transition={{ duration: 0.24, ease: EASE_EDITORIAL }}
                            className="absolute inset-0 -z-0 rounded-sm bg-white/[0.07] border-l-2 border-[#F2F2F0]"
                          />
                        )}
                        <span className="relative z-10 flex items-baseline gap-3 min-w-0">
                          <span className="font-mono text-[11px] tabular-nums text-[#7C8288] shrink-0">
                            {topic.index}
                          </span>
                          <span className="font-display text-[15px] font-medium truncate">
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
                      aria-label="Previous software topic"
                      className="inline-flex h-9 w-9 items-center justify-center rounded-sm border border-white/15 text-[#F2F2F0] transition-colors hover:bg-white/[0.07] active:scale-[0.96]"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleStep(1)}
                      aria-label="Next software topic"
                      className="inline-flex h-9 w-9 items-center justify-center rounded-sm border border-white/15 text-[#F2F2F0] transition-colors hover:bg-white/[0.07] active:scale-[0.96]"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Right Interactive Preview Stage + Details */}
              <div className="lg:col-span-8 flex flex-col gap-6">
                {/* Interactive Tiling Desktop & Wayland Workspace Concept Preview */}
                <div className="rounded-sm border border-white/10 bg-[#202326] p-4 md:p-5">
                  <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-white/10">
                    <div
                      className="flex flex-wrap items-center gap-1"
                      role="group"
                      aria-label="Workspace preview selector"
                    >
                      {WORKSPACE_LAYOUTS.map((ws, idx) => {
                        const isSelected = idx === workspaceIdx;
                        return (
                          <button
                            key={ws.id}
                            type="button"
                            aria-pressed={isSelected}
                            onClick={() => setWorkspaceIdx(idx)}
                            className={`relative px-2.5 py-1.5 font-mono text-[11px] rounded-[2px] whitespace-nowrap transition-colors ${
                              isSelected
                                ? 'text-[#151719]'
                                : 'text-[#A4A8AC] hover:text-[#F2F2F0] hover:bg-white/[0.06]'
                            }`}
                          >
                            {isSelected && (
                              <motion.span
                                layoutId="sw-workspace-active-pill"
                                aria-hidden="true"
                                transition={{ duration: 0.24, ease: EASE_EDITORIAL }}
                                className="absolute inset-0 rounded-[2px] bg-[#F2F2F0]"
                              />
                            )}
                            <span className="relative z-10">
                              {ws.id} · {ws.name}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                    <span className="font-mono text-[11px] text-[#A4A8AC]">
                      Hyprland / Wayland Concept
                    </span>
                  </div>

                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeWorkspace.id}
                      initial={prefersReduced ? false : { opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={prefersReduced ? undefined : { opacity: 0, y: -4 }}
                      transition={{ duration: 0.22, ease: EASE_EDITORIAL }}
                      className="mt-4"
                    >
                      <div className="grid grid-cols-12 grid-rows-2 gap-2.5 h-[170px] md:h-[190px]">
                        {activeWorkspace.panes.map((pane, idx) => (
                          <motion.div
                            key={pane.label}
                            initial={prefersReduced ? false : { opacity: 0, scale: 0.97 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{
                              duration: 0.26,
                              delay: idx * 0.045,
                              ease: EASE_EDITORIAL,
                            }}
                            className={`${pane.span} flex flex-col justify-between rounded-[2px] border border-white/15 bg-[#151719] p-3 transition-colors duration-200 hover:border-white/40 hover:bg-[#191C20]`}
                          >
                            <span className="font-mono text-[11px] text-[#B9BDC1]">
                              {pane.label}
                            </span>
                            <div className="space-y-1.5 opacity-45" aria-hidden="true">
                              <div className="h-1 w-2/3 bg-white/30 rounded-full" />
                              <div className="h-1 w-1/2 bg-white/15 rounded-full" />
                            </div>
                          </motion.div>
                        ))}
                      </div>
                      <p className="mt-3 text-[12px] text-[#A4A8AC]">
                        {activeWorkspace.note}
                      </p>
                    </motion.div>
                  </AnimatePresence>
                </div>

                {/* Terminal-inspired topic inspector panel */}
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeTopic.id}
                    role="tabpanel"
                    data-testid="software-active-panel"
                    initial={prefersReduced ? false : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReduced ? undefined : { opacity: 0, y: -6 }}
                    transition={{ duration: 0.24, ease: EASE_EDITORIAL }}
                    className="rounded-sm border border-white/10 bg-[#181B1E] p-6"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-3.5 font-mono text-[12px]">
                      <span className="text-[#B9BDC1]">
                        <span className="text-[#7C8288]">$ </span>
                        {activeTopic.shortCmd}
                      </span>
                      <span className="text-[#A4A8AC] tabular-nums">
                        Topic {activeTopic.index} / 09
                      </span>
                    </div>

                    <h3 className="mt-4 font-display text-[24px] font-medium tracking-[-0.02em] text-[#F2F2F0]">
                      {activeTopic.label}
                    </h3>

                    <p className="mt-3 text-[15px] leading-[1.68] text-[#C8CCD0]">
                      {activeTopic.summary}
                    </p>

                    <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-6 border-t border-white/10 pt-5">
                      <div>
                        <p className="font-mono text-[11px] tracking-[0.06em] text-[#A4A8AC] mb-2.5">
                          What I Explore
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
                          Personal Note
                        </p>
                        <p className="text-[14px] leading-[1.6] text-[#B9BDC1]">
                          {activeTopic.notes}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </dialog>
  );
}
