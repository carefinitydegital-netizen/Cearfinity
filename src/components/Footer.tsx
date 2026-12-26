import { BrandLogo } from './BrandLogo';
import { BUSINESS_EMAIL, MAILTO_CONTACT } from '../lib/contact';

const FOOTER_NAV = [
  { label: 'Home', href: '#home' },
  { label: 'What We Deliver', href: '#services' },
  { label: 'Why Carefinity', href: '#why-carefinity' },
  { label: 'Contact', href: '#contact' },
];

const FOOTER_SERVICES = [
  { label: 'Mobile-First Care Websites', href: '#service-websites' },
  { label: 'Instant Missed-Call SMS Text-Back', href: '#service-sms' },
  { label: '5-Star Google Review System', href: '#service-reviews' },
];

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#0B1E30] text-white">
      <div className="mx-auto max-w-[1200px] px-5 py-14 sm:px-8 sm:py-16">
        <div className="grid gap-10 md:grid-cols-12 md:gap-8">
          {/* Brand overview */}
          <div className="md:col-span-4">
            <a
              href="#home"
              className="inline-flex rounded-md"
              aria-label="Carefinity Digital Home"
            >
              <BrandLogo variant="dark" />
            </a>
            <p className="mt-4 max-w-[34ch] text-[14.5px] leading-[1.65] text-white/70">
              Practical websites, instant missed-call responses, and review
              systems designed specifically for care homes and domiciliary care
              providers.
            </p>
            <p className="mt-4 text-[13px] font-medium text-[#48B5A5]">
              Digital solutions for care providers across Scotland.
            </p>
          </div>

          {/* Navigation */}
          <div className="md:col-span-2">
            <h3 className="font-display text-[14px] font-semibold text-white">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2.5">
              {FOOTER_NAV.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-[14px] text-white/70 transition-colors hover:text-white"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="md:col-span-3">
            <h3 className="font-display text-[14px] font-semibold text-white">
              Services
            </h3>
            <ul className="mt-4 space-y-2.5">
              {FOOTER_SERVICES.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-[14px] text-white/70 transition-colors hover:text-white"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & service area */}
          <div className="md:col-span-3">
            <h3 className="font-display text-[14px] font-semibold text-white">
              Contact
            </h3>
            <div className="mt-4 space-y-3 text-[14px] leading-[1.6] text-white/70">
              <p>
                <a
                  href={MAILTO_CONTACT}
                  className="break-all text-white/90 underline decoration-white/25 underline-offset-4 transition-colors hover:text-[#48B5A5] hover:decoration-[#48B5A5]"
                >
                  {BUSINESS_EMAIL}
                </a>
              </p>
              <p>
                Glasgow, Edinburgh, Aberdeen, Dundee and across Scotland.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-6 text-[13px] text-white/60 sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; 2026 Carefinity Digital. All rights reserved.</p>
          <p>Digital solutions for care providers across Scotland.</p>
        </div>
      </div>
    </footer>
  );
}
