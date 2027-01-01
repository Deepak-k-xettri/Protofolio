import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import logoWebp from '../assets/images/vyxo-mark-144.webp';
import { BRAND, NAV_ITEMS, type NavSectionId } from '../data/content';
import { ScrollProgressBar } from './ScrollProgressBar';

interface NavbarProps {
  activeSection: NavSectionId;
  onNavigate: (id: NavSectionId) => void;
}

export function Navbar({ activeSection, onNavigate }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  const handleLinkClick = (id: NavSectionId) => {
    setMenuOpen(false);
    onNavigate(id);
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-200 ${
        scrolled || menuOpen
          ? 'bg-[#151719] border-b border-white/10'
          : 'bg-[#151719]/80 border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 md:h-[72px] max-w-[1360px] items-center justify-between gap-8 px-6 md:px-10">
        {/* Zone 1: Combined brand lockup (circular VX emblem + VYXO. wordmark) */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('home');
          }}
          className="group inline-flex items-center gap-2.5 md:gap-3 whitespace-nowrap shrink-0 rounded-sm transition-opacity duration-200 hover:opacity-85 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white/40"
        >
          <picture className="shrink-0">
            <source
              srcSet={logoWebp}
              type="image/webp"
            />
            <img
              src="/assets/aistudio/Vyxo_5b2bd29c.png"
              alt="VYXO logo"
              width={36}
              height={36}
              loading="eager"
              fetchPriority="high"
              decoding="async"
              className="h-8 w-8 md:h-9 md:w-9 shrink-0 object-contain select-none transition-transform duration-200 group-hover:scale-105"
            />
          </picture>
          <span className="font-display text-lg font-semibold leading-none tracking-[0.14em] text-[#F2F2F0] whitespace-nowrap">
            {BRAND.wordmark}.
          </span>
        </a>

        {/* Zone 2: Concise single-line desktop nav */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.id);
                }}
                aria-current={isActive ? 'location' : undefined}
                className={`group relative py-1 text-[13px] font-medium tracking-[0.02em] whitespace-nowrap shrink-0 transition-colors duration-200 ${
                  isActive
                    ? 'text-[#F2F2F0]'
                    : 'text-[#A4A8AC] hover:text-[#F2F2F0]'
                }`}
              >
                {item.label}
                {isActive ? (
                  <motion.span
                    layoutId="nav-active-underline"
                    className="absolute inset-x-0 -bottom-0.5 h-px bg-[#F2F2F0]"
                    transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                  />
                ) : (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-0.5 h-px origin-left scale-x-0 bg-white/40 transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action on desktop, menu toggle on mobile */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('contact');
            }}
            aria-current={activeSection === 'contact' ? 'location' : undefined}
            className={`hidden md:inline-flex items-center justify-center rounded-sm px-4 py-2 text-[13px] font-medium whitespace-nowrap shrink-0 border transition-colors duration-200 ${
              activeSection === 'contact'
                ? 'bg-[#F2F2F0] text-[#151719] border-[#F2F2F0]'
                : 'border-white/20 text-[#F2F2F0] hover:bg-[#F2F2F0] hover:text-[#151719]'
            }`}
          >
            Contact
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex md:hidden h-11 w-11 items-center justify-center rounded-sm border border-white/15 text-[#F2F2F0] transition-colors hover:bg-white/10"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Responsive mobile drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            id="mobile-navigation"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="md:hidden border-t border-white/10 bg-[#151719] px-6 py-5"
          >
            <ul className="flex flex-col divide-y divide-white/10">
              {[...NAV_ITEMS, { id: 'contact' as NavSectionId, label: 'Contact' }].map(
                (item, idx) => {
                  const isActive = activeSection === item.id;
                  return (
                    <li key={item.id}>
                      <a
                        href={`#${item.id}`}
                        onClick={(e) => {
                          e.preventDefault();
                          handleLinkClick(item.id);
                        }}
                        aria-current={isActive ? 'location' : undefined}
                        className={`flex min-h-[48px] items-center justify-between text-[15px] font-medium transition-colors ${
                          isActive
                            ? 'text-[#F2F2F0]'
                            : 'text-[#A4A8AC] hover:text-[#F2F2F0]'
                        }`}
                      >
                        <span>{item.label}</span>
                        <span className="font-mono text-[11px] tabular-nums text-[#A4A8AC]">
                          0{idx + 1}
                        </span>
                      </a>
                    </li>
                  );
                }
              )}
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
      <ScrollProgressBar />
    </header>
  );
}
