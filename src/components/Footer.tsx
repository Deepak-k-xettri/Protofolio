import { BRAND, NAV_ITEMS, type NavSectionId } from '../data/content';

interface FooterProps {
  onNavigate: (id: NavSectionId) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="bg-[#151719] border-t border-white/10 py-10 px-6 md:px-10">
      <div className="mx-auto max-w-[1280px] flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
          <span className="font-display text-[15px] font-semibold tracking-[0.14em] text-[#F2F2F0]">
            {BRAND.wordmark}
          </span>
          <span aria-hidden="true" className="hidden sm:inline text-white/25">
            ·
          </span>
          <p className="text-[13px] text-[#A4A8AC]">
            {BRAND.philosophyQuote}
          </p>
        </div>

        <nav
          aria-label="Footer navigation"
          className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[13px] text-[#A4A8AC]"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(item.id);
              }}
              className="hover:text-[#F2F2F0] transition-colors whitespace-nowrap shrink-0"
            >
              {item.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('contact');
            }}
            className="hover:text-[#F2F2F0] transition-colors whitespace-nowrap shrink-0"
          >
            Contact
          </a>
        </nav>
      </div>

      <div className="mx-auto max-w-[1280px] mt-8 pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-4 font-mono text-[11px] text-[#A4A8AC]">
        <span>© {new Date().getFullYear()} {BRAND.personName} ({BRAND.wordmark})</span>
        <span>{BRAND.location}</span>
      </div>
    </footer>
  );
}
