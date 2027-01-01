import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import heroSculptureFallback from '../assets/images/hero_sculpture_fallback_1798552123615.jpg';
import {
  BRAND,
  HERO_CONTENT,
  type NavSectionId,
} from '../data/content';
import { clampPointerOffset } from '../utils/portfolioLogic';

const HeroSculpture = lazy(() =>
  import('./HeroSculpture').then((m) => ({ default: m.HeroSculpture }))
);

interface HeroProps {
  onNavigate: (id: NavSectionId) => void;
}

const EASE_EDITORIAL = [0.16, 1, 0.3, 1] as const;

function HeroSculptureFallback() {
  return (
    <div className="relative w-full aspect-square max-w-[540px] lg:max-w-[600px] mx-auto select-none">
      <img
        src={heroSculptureFallback}
        alt="Abstract sculptural chrome and brushed titanium interlocking knot floating in deep charcoal studio light"
        width={1024}
        height={1024}
        loading="eager"
        fetchPriority="high"
        decoding="async"
        referrerPolicy="no-referrer"
        className="w-full h-full object-contain rounded-full"
      />
    </div>
  );
}

export function Hero({ onNavigate }: HeroProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();
  const [loadSculpture, setLoadSculpture] = useState(false);
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== 'undefined' &&
    window.matchMedia('(min-width: 1024px)').matches
  );

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const desktopMedia = window.matchMedia('(min-width: 1024px)');

    const idleWindow = window as unknown as Window & {
      requestIdleCallback?: (
        callback: () => void,
        options?: { timeout: number }
      ) => number;
      cancelIdleCallback?: (id: number) => void;
    };
    let isInView = false;
    let hasLoaded = false;
    let idleId: number | null = null;
    let timeoutId: number | null = null;
    let fallbackVisibilityCheck: (() => void) | null = null;

    const cancelPendingLoad = () => {
      if (idleId !== null) idleWindow.cancelIdleCallback?.(idleId);
      if (timeoutId !== null) window.clearTimeout(timeoutId);
      idleId = null;
      timeoutId = null;
    };

    const scheduleLoad = () => {
      if (
        hasLoaded ||
        !isInView ||
        !desktopMedia.matches ||
        document.visibilityState === 'hidden' ||
        idleId !== null ||
        timeoutId !== null
      ) {
        return;
      }

      const load = () => {
        idleId = null;
        timeoutId = null;
        if (!isInView || document.visibilityState === 'hidden') return;
        hasLoaded = true;
        setLoadSculpture(true);
      };

      if (idleWindow.requestIdleCallback) {
        idleId = idleWindow.requestIdleCallback(load, { timeout: 1600 });
      } else {
        timeoutId = window.setTimeout(load, 250);
      }
    };

    const observer =
      typeof IntersectionObserver === 'undefined'
        ? null
        : new IntersectionObserver(([entry]) => {
            isInView = entry.isIntersecting;
            if (isInView) {
              scheduleLoad();
            } else {
              cancelPendingLoad();
            }
          });

    const handleVisibilityChange = () => {
      if (document.visibilityState === 'hidden') {
        cancelPendingLoad();
      } else {
        scheduleLoad();
      }
    };

    const handleViewportChange = () => {
      setIsDesktop(desktopMedia.matches);
      if (desktopMedia.matches) {
        scheduleLoad();
      } else {
        cancelPendingLoad();
      }
    };

    observer?.observe(section);
    document.addEventListener('visibilitychange', handleVisibilityChange);
    desktopMedia.addEventListener('change', handleViewportChange);
    handleViewportChange();

    if (!observer) {
      fallbackVisibilityCheck = () => {
        const bounds = section.getBoundingClientRect();
        isInView = bounds.bottom > 0 && bounds.top < window.innerHeight;
        if (isInView) {
          scheduleLoad();
        } else {
          cancelPendingLoad();
        }
      };
      fallbackVisibilityCheck();
      window.addEventListener('scroll', fallbackVisibilityCheck, { passive: true });
      window.addEventListener('resize', fallbackVisibilityCheck);
    }

    return () => {
      cancelPendingLoad();
      observer?.disconnect();
      desktopMedia.removeEventListener('change', handleViewportChange);
      if (fallbackVisibilityCheck) {
        window.removeEventListener('scroll', fallbackVisibilityCheck);
        window.removeEventListener('resize', fallbackVisibilityCheck);
      }
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, []);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  // Subtle GPU-composited scroll parallax for depth — zero scroll listeners
  const copyY = useTransform(scrollYProgress, [0, 1], [0, prefersReduced ? 0 : 48]);
  const copyOpacity = useTransform(scrollYProgress, [0, 0.85], [1, prefersReduced ? 1 : 0.25]);
  const sculptureY = useTransform(scrollYProgress, [0, 1], [0, prefersReduced ? 0 : -42]);
  const sculptureScale = useTransform(scrollYProgress, [0, 1], [1, prefersReduced ? 1 : 0.94]);

  // Subtle pointer-responsive offset around the sculpture frame (desktop fine pointer only)
  const rawPointerX = useMotionValue(0);
  const rawPointerY = useMotionValue(0);
  const pointerX = useSpring(rawPointerX, { stiffness: 120, damping: 24, mass: 0.6 });
  const pointerY = useSpring(rawPointerY, { stiffness: 120, damping: 24, mass: 0.6 });

  useEffect(() => {
    if (prefersReduced) return;
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (!finePointer) return;

    const handleMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      const nx = clampPointerOffset((e.clientX / window.innerWidth) * 2 - 1, 1);
      const ny = clampPointerOffset((e.clientY / window.innerHeight) * 2 - 1, 1);
      rawPointerX.set(nx * 14);
      rawPointerY.set(ny * 10);
    };

    const handleLeave = () => {
      rawPointerX.set(0);
      rawPointerY.set(0);
    };

    window.addEventListener('pointermove', handleMove, { passive: true });
    document.addEventListener('pointerleave', handleLeave);
    return () => {
      window.removeEventListener('pointermove', handleMove);
      document.removeEventListener('pointerleave', handleLeave);
    };
  }, [prefersReduced, rawPointerX, rawPointerY]);

  return (
    <section
      ref={sectionRef}
      id="home"
      aria-label="Hero"
      className="relative min-h-[100svh] flex flex-col justify-between pt-20 md:pt-24 pb-10 px-6 md:px-10 overflow-x-clip"
    >
      <div className="mx-auto w-full max-w-[1280px] flex-1 flex items-center">
        <div className="grid w-full grid-cols-1 lg:grid-cols-12 items-center gap-8 lg:gap-10">
          {/* Editorial Typography Column */}
          <motion.div
            style={{ y: copyY, opacity: copyOpacity }}
            className="lg:col-span-7 flex flex-col justify-center order-1 will-change-transform"
          >
            <motion.p
              initial={prefersReduced ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.52, ease: EASE_EDITORIAL }}
              className="font-mono text-[12px] tracking-[0.06em] text-[#A4A8AC] flex flex-wrap items-center gap-2.5 mb-5 md:mb-6"
            >
              <span>{HERO_CONTENT.metadata[0]}</span>
              <span aria-hidden="true" className="text-white/25">
                ·
              </span>
              <span>{HERO_CONTENT.metadata[1]}</span>
              <span aria-hidden="true" className="text-white/25">
                ·
              </span>
              <span>{HERO_CONTENT.metadata[2]}</span>
            </motion.p>

            <h1 className="font-display font-medium tracking-[-0.03em] leading-[1.04] text-[#F2F2F0] text-[clamp(2.25rem,4.35vw,3.95rem)]">
              <span className="block overflow-hidden pb-0.5">
                <motion.span
                  initial={prefersReduced ? false : { y: '105%', opacity: 0 }}
                  animate={{ y: '0%', opacity: 1 }}
                  transition={{ duration: 0.72, delay: 0.06, ease: EASE_EDITORIAL }}
                  className="block"
                >
                  {HERO_CONTENT.headingLineOne}
                </motion.span>
              </span>
              <span className="block overflow-hidden pb-1 mt-1">
                <motion.span
                  initial={prefersReduced ? false : { y: '105%', opacity: 0 }}
                  animate={{ y: '0%', opacity: 1 }}
                  transition={{ duration: 0.76, delay: 0.14, ease: EASE_EDITORIAL }}
                  className="block text-[#B9BDC1]"
                >
                  {HERO_CONTENT.headingLineTwo}
                </motion.span>
              </span>
            </h1>

            <motion.p
              initial={prefersReduced ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.24, ease: EASE_EDITORIAL }}
              className="mt-5 md:mt-7 max-w-[48ch] text-[15px] md:text-[17px] leading-[1.65] text-[#D4D6D8]"
            >
              {HERO_CONTENT.intro}
            </motion.p>

            <motion.p
              initial={prefersReduced ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.3, ease: EASE_EDITORIAL }}
              className="mt-3 max-w-[46ch] text-[14px] md:text-[15px] leading-[1.65] text-[#A4A8AC]"
            >
              {HERO_CONTENT.supporting}
            </motion.p>

            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.36, ease: EASE_EDITORIAL }}
              className="mt-7 md:mt-9 flex flex-wrap items-center gap-3 md:gap-4"
            >
              <button
                type="button"
                onClick={() => onNavigate('about')}
                className="group inline-flex min-h-[46px] items-center justify-center gap-2 rounded-sm bg-[#F2F2F0] px-5 md:px-6 py-2.5 text-[14px] font-medium text-[#151719] whitespace-nowrap shrink-0 transition-all duration-200 hover:bg-[#FFFFFF] active:scale-[0.98]"
              >
                <span>{HERO_CONTENT.primaryCta}</span>
                <ArrowDownRight className="h-4 w-4 transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('projects')}
                className="group inline-flex min-h-[46px] items-center justify-center gap-2 rounded-sm border border-white/20 bg-transparent px-5 md:px-6 py-2.5 text-[14px] font-medium text-[#F2F2F0] whitespace-nowrap shrink-0 transition-all duration-200 hover:border-white/45 hover:bg-white/[0.05] active:scale-[0.98]"
              >
                <span>{HERO_CONTENT.secondaryCta}</span>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
            </motion.div>
          </motion.div>

          {/* 3D Sculpture Column with subtle scroll depth & pointer tracking */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.95, delay: 0.16, ease: EASE_EDITORIAL }}
            style={{ y: sculptureY, scale: sculptureScale }}
            className="lg:col-span-5 order-2 flex items-center justify-center will-change-transform"
          >
            <motion.div
              style={{ x: pointerX, y: pointerY }}
              className="w-full"
            >
              {loadSculpture && isDesktop ? (
                <Suspense fallback={<HeroSculptureFallback />}>
                  <HeroSculpture />
                </Suspense>
              ) : (
                <HeroSculptureFallback />
              )}
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Minimal bottom editorial baseline */}
      <motion.div
        initial={prefersReduced ? false : { opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.42, ease: EASE_EDITORIAL }}
        className="mx-auto w-full max-w-[1280px] pt-7 md:pt-8 border-t border-white/10 flex flex-wrap items-center justify-between gap-4"
      >
        <p className="text-[13px] text-[#A4A8AC] text-pretty">
          {BRAND.secondaryTagline}
        </p>
        <button
          type="button"
          onClick={() => onNavigate('about')}
          className="group inline-flex items-center gap-1.5 font-mono text-[12px] tracking-[0.04em] text-[#B9BDC1] hover:text-[#F2F2F0] transition-colors whitespace-nowrap shrink-0"
        >
          <span>Scroll to explore</span>
          <span
            aria-hidden="true"
            className="inline-block transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0.5"
          >
            ↓
          </span>
        </button>
      </motion.div>
    </section>
  );
}
