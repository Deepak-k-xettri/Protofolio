import { lazy, Suspense, useCallback, useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { ALL_SECTION_IDS, type NavSectionId } from './data/content';
import {
  resolveActiveSection,
  type SectionMeasurement,
} from './utils/portfolioLogic';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Introduction } from './components/Introduction';
import { Interests } from './components/Interests';
import { Projects } from './components/Projects';
import { Philosophy } from './components/Philosophy';
import { MyApproach } from './components/MyApproach';
import { Journey } from './components/Journey';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

const HardwareExplorer = lazy(() =>
  import('./components/HardwareExplorer').then((m) => ({
    default: m.HardwareExplorer,
  }))
);
const SoftwareExplorer = lazy(() =>
  import('./components/SoftwareExplorer').then((m) => ({
    default: m.SoftwareExplorer,
  }))
);
const LinuxSetupExplorer = lazy(() =>
  import('./components/LinuxSetupExplorer').then((m) => ({
    default: m.LinuxSetupExplorer,
  }))
);

type ActiveExplorer = 'hardware' | 'software' | 'linux' | null;

export default function App() {
  const [activeSection, setActiveSection] = useState<NavSectionId>('home');
  const [activeExplorer, setActiveExplorer] = useState<ActiveExplorer>(null);
  const [explorersMounted, setExplorersMounted] = useState(false);

  useEffect(() => {
    let measurements: SectionMeasurement[] = [];
    let frameId = 0;

    const measureSections = () => {
      measurements = [];
      for (const id of ALL_SECTION_IDS) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        const top = rect.top + window.scrollY;
        measurements.push({
          id,
          top,
          bottom: rect.bottom + window.scrollY,
        });
      }
    };

    const updateActiveSection = () => {
      if (frameId) return;
      frameId = window.requestAnimationFrame(() => {
        frameId = 0;
        const probeOffset = window.scrollY + Math.min(window.innerHeight * 0.32, 240);
        const nextSection = resolveActiveSection(measurements, probeOffset, 'home');
        setActiveSection((current) =>
          current === nextSection ? current : nextSection
        );
      });
    };

    const refreshSections = () => {
      measureSections();
      updateActiveSection();
    };

    const observedSections = ALL_SECTION_IDS
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    const resizeObserver = new ResizeObserver(refreshSections);
    observedSections.forEach((section) => resizeObserver.observe(section));

    refreshSections();
    window.addEventListener('scroll', updateActiveSection, { passive: true });
    window.addEventListener('resize', refreshSections);
    window.addEventListener('load', refreshSections, { once: true });

    return () => {
      resizeObserver.disconnect();
      if (frameId) window.cancelAnimationFrame(frameId);
      window.removeEventListener('scroll', updateActiveSection);
      window.removeEventListener('resize', refreshSections);
      window.removeEventListener('load', refreshSections);
    };
  }, []);

  const handleOpenExplorer = useCallback((destination: ActiveExplorer) => {
    if (destination) {
      setExplorersMounted(true);
    }
    setActiveExplorer(destination);
  }, []);

  const handleNavigate = useCallback((id: NavSectionId) => {
    setActiveExplorer(null);
    const target = document.getElementById(id);
    if (!target) return;
    setActiveSection(id);
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    target.scrollIntoView({
      behavior: prefersReduced ? 'auto' : 'smooth',
      block: 'start',
    });
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#151719] text-[#F2F2F0] flex flex-col">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:rounded-sm focus:bg-[#F2F2F0] focus:px-4 focus:py-2 focus:text-[#151719]"
        >
          Skip to main content
        </a>

        <Navbar activeSection={activeSection} onNavigate={handleNavigate} />

        <main id="main-content" className="flex-1">
          <Hero onNavigate={handleNavigate} />
          <Introduction />
          <Interests onOpenExplorer={handleOpenExplorer} />
          <Projects onOpenLinuxSetup={() => handleOpenExplorer('linux')} />
          <Philosophy />
          <MyApproach />
          <Journey />
          <Contact />
        </main>

        <Footer onNavigate={handleNavigate} />

        {explorersMounted && (
          <Suspense fallback={null}>
            <HardwareExplorer
              open={activeExplorer === 'hardware'}
              onClose={() => setActiveExplorer(null)}
              onSwitchToSoftware={() => setActiveExplorer('software')}
            />
            <SoftwareExplorer
              open={activeExplorer === 'software'}
              onClose={() => setActiveExplorer(null)}
              onSwitchToHardware={() => setActiveExplorer('hardware')}
            />
            <LinuxSetupExplorer
              open={activeExplorer === 'linux'}
              onClose={() => setActiveExplorer(null)}
              onSwitchToHardware={() => setActiveExplorer('hardware')}
              onSwitchToSoftware={() => setActiveExplorer('software')}
            />
          </Suspense>
        )}

      </div>
    </MotionConfig>
  );
}
