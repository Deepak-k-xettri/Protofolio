import { useEffect, useRef } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowLeft,
  Cpu,
  ImageOff,
  Layers,
  SlidersHorizontal,
  Terminal,
  X,
} from 'lucide-react';
import { LINUX_SETUP_EXPLORER } from '../data/showcase';

interface LinuxSetupExplorerProps {
  open: boolean;
  onClose: () => void;
  onSwitchToHardware: () => void;
  onSwitchToSoftware: () => void;
}

const EASE_EDITORIAL = [0.16, 1, 0.3, 1] as const;

export function LinuxSetupExplorer({
  open,
  onClose,
  onSwitchToHardware,
  onSwitchToSoftware,
}: LinuxSetupExplorerProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const prefersReduced = useReducedMotion();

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
      aria-labelledby="linux-setup-explorer-title"
      data-testid="linux-setup-dialog"
      className="vyxo-dialog m-auto w-[min(1180px,calc(100vw-24px))] max-h-[calc(100svh-32px)] overflow-y-auto rounded-sm border border-white/15 bg-[#151719] p-0 text-[#F2F2F0]"
    >
      {open && (
        <div className="flex flex-col min-h-0">
          {/* Sticky Explorer Top Bar matching Hardware & Software explorers */}
          <div className="sticky top-0 z-10 flex items-center justify-between gap-3 border-b border-white/10 bg-[#151719] px-5 md:px-8 py-3.5">
            <button
              type="button"
              onClick={onClose}
              className="group inline-flex min-h-[40px] items-center gap-2 font-mono text-[12px] text-[#B9BDC1] hover:text-[#F2F2F0] transition-colors whitespace-nowrap shrink-0"
            >
              <ArrowLeft className="h-4 w-4 transition-transform duration-200 group-hover:-translate-x-0.5" />
              <span>Back to Portfolio</span>
            </button>

            <div className="hidden sm:flex items-center gap-1 rounded-sm border border-white/12 bg-[#202326] p-1 font-mono text-[11px]">
              <button
                type="button"
                onClick={onSwitchToHardware}
                className="px-3 py-1.5 rounded-[2px] text-[#A4A8AC] hover:text-[#F2F2F0] transition-colors"
              >
                Hardware
              </button>
              <button
                type="button"
                onClick={onSwitchToSoftware}
                className="px-3 py-1.5 rounded-[2px] text-[#A4A8AC] hover:text-[#F2F2F0] transition-colors"
              >
                Software
              </button>
              <span
                aria-current="page"
                className="px-3 py-1.5 rounded-[2px] bg-[#F2F2F0] text-[#151719] font-medium"
              >
                Linux Setup
              </span>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close Linux setup showcase"
              className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-white/15 text-[#F2F2F0] transition-colors hover:bg-white/10 shrink-0 active:scale-[0.96]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.28, ease: EASE_EDITORIAL }}
            className="p-6 md:p-8 lg:p-10 space-y-10"
          >
            {/* 1. System Overview */}
            <header className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 pb-8 border-b border-white/10">
              <div className="lg:col-span-6">
                <p className="font-mono text-[12px] tracking-[0.08em] text-[#A4A8AC]">
                  {LINUX_SETUP_EXPLORER.eyebrow}
                </p>
                <h2
                  id="linux-setup-explorer-title"
                  ref={titleRef}
                  tabIndex={-1}
                  className="mt-3 font-display text-[clamp(2rem,3.6vw,3rem)] font-medium leading-[1.08] tracking-[-0.025em] text-[#F2F2F0] focus:outline-none"
                >
                  {LINUX_SETUP_EXPLORER.title}
                </h2>
                <p className="mt-3 text-[16px] text-[#C8CCD0]">
                  {LINUX_SETUP_EXPLORER.subtitle}
                </p>
              </div>
              <div className="lg:col-span-6 lg:self-end">
                <p className="font-mono text-[10px] tracking-[0.08em] uppercase text-[#8E9499]">
                  01 / System Overview
                </p>
                <p className="mt-2.5 text-[15px] leading-[1.7] text-[#B9BDC1]">
                  {LINUX_SETUP_EXPLORER.systemOverview}
                </p>
              </div>
            </header>

            {/* 2. Hardware Specifications & 3. Software Stack */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <section
                aria-labelledby="linux-hw-heading"
                className="lg:col-span-5 rounded-sm border border-white/12 bg-[#202326]/60 p-6"
              >
                <div className="flex items-center gap-2.5 pb-4 border-b border-white/10">
                  <Cpu className="h-4 w-4 text-[#B9BDC1]" aria-hidden="true" />
                  <h3
                    id="linux-hw-heading"
                    className="font-mono text-[11px] tracking-[0.08em] uppercase text-[#D4D6D8]"
                  >
                    02 / Hardware Specifications
                  </h3>
                </div>
                <dl className="mt-4 divide-y divide-white/10 text-[14px]">
                  {LINUX_SETUP_EXPLORER.hardwareSpecs.map((item) => (
                    <div
                      key={item.label}
                      className="flex items-baseline justify-between gap-4 py-3 first:pt-1 last:pb-0"
                    >
                      <dt className="font-mono text-[11px] uppercase tracking-[0.05em] text-[#8E9499]">
                        {item.label}
                      </dt>
                      <dd className="font-medium text-[#F2F2F0] text-right">
                        {item.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </section>

              <section
                aria-labelledby="linux-sw-heading"
                className="lg:col-span-7 rounded-sm border border-white/12 bg-[#202326]/60 p-6"
              >
                <div className="flex items-center gap-2.5 pb-4 border-b border-white/10">
                  <Terminal
                    className="h-4 w-4 text-[#B9BDC1]"
                    aria-hidden="true"
                  />
                  <h3
                    id="linux-sw-heading"
                    className="font-mono text-[11px] tracking-[0.08em] uppercase text-[#D4D6D8]"
                  >
                    03 / Software Stack
                  </h3>
                </div>
                <dl className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4 text-[14px]">
                  {LINUX_SETUP_EXPLORER.softwareStack.map((item) => (
                    <div
                      key={item.label}
                      className="border-b border-white/10 pb-3"
                    >
                      <dt className="font-mono text-[10px] uppercase tracking-[0.06em] text-[#8E9499]">
                        {item.label}
                      </dt>
                      <dd className="mt-1 font-medium text-[#F2F2F0]">
                        {item.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </section>
            </div>

            {/* 4. Desktop Customization & 5. Key Features and Workflow */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <section
                aria-labelledby="linux-custom-heading"
                className="rounded-sm border border-white/12 bg-[#202326]/40 p-6"
              >
                <div className="flex items-center gap-2.5 pb-4 border-b border-white/10">
                  <SlidersHorizontal
                    className="h-4 w-4 text-[#B9BDC1]"
                    aria-hidden="true"
                  />
                  <h3
                    id="linux-custom-heading"
                    className="font-mono text-[11px] tracking-[0.08em] uppercase text-[#D4D6D8]"
                  >
                    04 / Desktop Customization
                  </h3>
                </div>
                <ul className="mt-4 space-y-2.5 text-[14px] leading-[1.6] text-[#C8CCD0]">
                  {LINUX_SETUP_EXPLORER.desktopCustomization.map((line, i) => (
                    <li key={line} className="flex gap-3">
                      <span className="font-mono text-[11px] text-[#7C8288] tabular-nums shrink-0 mt-0.5">
                        0{i + 1}
                      </span>
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </section>

              <section
                aria-labelledby="linux-workflow-heading"
                className="rounded-sm border border-white/12 bg-[#202326]/40 p-6"
              >
                <div className="flex items-center gap-2.5 pb-4 border-b border-white/10">
                  <Layers
                    className="h-4 w-4 text-[#B9BDC1]"
                    aria-hidden="true"
                  />
                  <h3
                    id="linux-workflow-heading"
                    className="font-mono text-[11px] tracking-[0.08em] uppercase text-[#D4D6D8]"
                  >
                    05 / Key Features &amp; Workflow
                  </h3>
                </div>
                <ul className="mt-4 space-y-2.5 text-[14px] leading-[1.6] text-[#C8CCD0]">
                  {LINUX_SETUP_EXPLORER.featuresAndWorkflow.map((line, i) => (
                    <li key={line} className="flex gap-3">
                      <span className="font-mono text-[11px] text-[#7C8288] tabular-nums shrink-0 mt-0.5">
                        0{i + 1}
                      </span>
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </section>
            </div>

            {/* 6. Screenshot Gallery (honest placeholders — no fake desktop images) */}
            <section
              aria-labelledby="linux-gallery-heading"
              className="border-t border-white/10 pt-8"
            >
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
                <div>
                  <h3
                    id="linux-gallery-heading"
                    className="font-mono text-[11px] tracking-[0.08em] uppercase text-[#D4D6D8]"
                  >
                    06 / Screenshot Gallery
                  </h3>
                  <p className="mt-2 max-w-[66ch] text-[13px] leading-[1.6] text-[#A4A8AC]">
                    {LINUX_SETUP_EXPLORER.screenshotNote}
                  </p>
                </div>
              </div>

              <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {LINUX_SETUP_EXPLORER.screenshotSlots.map((slot) => (
                  <div
                    key={slot.index}
                    className="flex aspect-[16/10] flex-col items-center justify-center rounded-sm border border-dashed border-white/20 bg-[#1B1E21] p-6 text-center"
                  >
                    <ImageOff
                      className="h-5 w-5 text-[#7C8288]"
                      aria-hidden="true"
                    />
                    <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.06em] text-[#A4A8AC]">
                      Slot {slot.index} · Screenshot Needed
                    </p>
                    <p className="mt-1.5 font-display text-[16px] font-medium text-[#F2F2F0]">
                      {slot.title}
                    </p>
                    <p className="mt-1 max-w-[34ch] text-[12px] leading-[1.5] text-[#8E9499]">
                      {slot.caption}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* Footer actions */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
              <div className="flex sm:hidden flex-wrap items-center gap-2 font-mono text-[12px]">
                <button
                  type="button"
                  onClick={onSwitchToHardware}
                  className="rounded-sm border border-white/15 px-3 py-2 text-[#B9BDC1] hover:text-[#F2F2F0]"
                >
                  Hardware Explorer
                </button>
                <button
                  type="button"
                  onClick={onSwitchToSoftware}
                  className="rounded-sm border border-white/15 px-3 py-2 text-[#B9BDC1] hover:text-[#F2F2F0]"
                >
                  Software Explorer
                </button>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="ml-auto min-h-[40px] rounded-sm bg-[#F2F2F0] px-5 py-2 text-[13px] font-medium text-[#151719] transition-colors hover:bg-white active:scale-[0.98]"
              >
                Close
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </dialog>
  );
}
