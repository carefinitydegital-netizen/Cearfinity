import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { MAILTO_BOOK_CALL } from '../lib/contact';

const NAV_ITEMS = [
  { label: 'Home', href: '#home' },
  { label: 'What We Deliver', href: '#services' },
  { label: 'Why Carefinity', href: '#why-carefinity' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 12);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-colors duration-200 ${
        scrolled || mobileOpen
          ? 'bg-white/95 backdrop-blur-md border-b border-[#DCE5EE]'
          : 'bg-[#F7FAFC]/90 backdrop-blur-sm border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex h-[72px] max-w-[1200px] items-center justify-between gap-8 px-5 sm:px-8">
        {/* Zone 1: Brand wordmark */}
        <a
          href="#home"
          className="whitespace-nowrap shrink-0 rounded-md focus-visible:outline-offset-4"
          aria-label="Carefinity Digital Home"
          onClick={() => setMobileOpen(false)}
        >
          <BrandLogo variant="light" />
        </a>

        {/* Zone 2: Clean single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="group relative py-1 text-sm font-medium text-[#486581] transition-colors duration-200 hover:text-[#102A43] whitespace-nowrap shrink-0"
            >
              {item.label}
              <span
                aria-hidden="true"
                className="absolute inset-x-0 -bottom-0.5 h-[1.5px] origin-left scale-x-0 bg-[#48B5A5] transition-transform duration-200 group-hover:scale-x-100"
              />
            </a>
          ))}
        </nav>

        {/* Zone 3: Primary action + mobile toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href={MAILTO_BOOK_CALL}
            className="hidden md:inline-flex items-center justify-center rounded-lg bg-[#102A43] px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-200 hover:bg-[#1B3B59] whitespace-nowrap shrink-0"
          >
            Book a 10-Min Call
          </a>

          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#DCE5EE] bg-white text-[#102A43] transition-colors hover:bg-[#F7FAFC] md:hidden"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-panel"
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <nav
          id="mobile-nav-panel"
          aria-label="Mobile navigation"
          className="border-t border-[#DCE5EE] bg-white md:hidden"
        >
          <div className="mx-auto flex max-w-[1200px] flex-col gap-1 px-5 py-4 sm:px-8">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[44px] items-center rounded-lg px-3 text-[15px] font-medium text-[#102A43] transition-colors hover:bg-[#F7FAFC]"
              >
                {item.label}
              </a>
            ))}
            <div className="mt-3 pt-3 border-t border-[#DCE5EE]">
              <a
                href={MAILTO_BOOK_CALL}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[48px] w-full items-center justify-center rounded-lg bg-[#102A43] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#1B3B59]"
              >
                Book a 10-Min Call
              </a>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
