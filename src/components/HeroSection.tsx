import { useState } from 'react';
import { ArrowRight, ArrowDown, HeartHandshake } from 'lucide-react';
import { MAILTO_BOOK_CALL } from '../lib/contact';

const HERO_IMAGE_PATH = '/src/assets/images/hero_care_scotland_1798318456058.jpg';

const SERVICE_AREAS = [
  'Glasgow',
  'Edinburgh',
  'Aberdeen',
  'Dundee',
  'Wider Scotland',
];

export function HeroSection() {
  const [imageError, setImageError] = useState(false);

  return (
    <section
      id="home"
      className="relative bg-[#F7FAFC] pt-10 pb-14 sm:pt-14 sm:pb-20 lg:pt-20 lg:pb-24"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left column: Value proposition & CTAs */}
          <div className="flex flex-col justify-center lg:col-span-6">
            <p className="mb-4 text-[13px] font-semibold tracking-[0.01em] text-[#267368]">
              Digital Solutions Built for the UK Care Sector.
            </p>

            <h1 className="font-display text-[clamp(2.25rem,4vw,3.6rem)] font-bold leading-[1.09] tracking-[-0.03em] text-[#102A43]">
              Helping Scotland&apos;s Care Providers Win More Enquiries Online.
            </h1>

            <p className="mt-6 max-w-[54ch] text-[16px] leading-[1.68] text-[#486581] sm:text-[17px]">
              Your care service deserves an online presence that builds trust,
              makes it easy for families to contact you, and helps your business
              grow. We build practical digital systems designed specifically for
              care homes and domiciliary care providers.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
              <a
                href={MAILTO_BOOK_CALL}
                className="group inline-flex min-h-[50px] items-center justify-center gap-2 rounded-lg bg-[#102A43] px-7 py-3 text-[15px] font-semibold text-white transition-all duration-200 hover:bg-[#1B3B59] whitespace-nowrap shrink-0"
              >
                <span>Book a 10-Min Call</span>
                <ArrowRight
                  className="h-4 w-4 text-[#48B5A5] transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>

              <a
                href="#services"
                className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-lg border border-[#DCE5EE] bg-white px-6 py-3 text-[15px] font-semibold text-[#102A43] transition-colors duration-200 hover:border-[#102A43]/30 hover:bg-[#F7FAFC] whitespace-nowrap shrink-0"
              >
                <span>Explore Our Services</span>
                <ArrowDown className="h-4 w-4 text-[#486581]" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right column: Authentic Scottish care environment image */}
          <div className="lg:col-span-6">
            <div className="relative h-full overflow-hidden rounded-2xl border border-[#DCE5EE] bg-[#102A43] shadow-[0_18px_40px_-24px_rgba(16,42,67,0.35)]">
              {!imageError ? (
                <>
                  <img
                    src={HERO_IMAGE_PATH}
                    alt="A care professional conversing warmly over tea with an elderly resident in a bright Scottish care home lounge"
                    loading="eager"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    onError={() => setImageError(true)}
                    className="aspect-[4/3] h-full w-full object-cover object-center lg:aspect-auto"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#102A43]/28 via-transparent to-transparent"
                  />
                </>
              ) : (
                <div className="flex aspect-[4/3] h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#102A43] via-[#1B3B59] to-[#267368] p-10 text-center text-white lg:aspect-auto">
                  <HeartHandshake className="mb-4 h-10 w-10 text-[#48B5A5]" />
                  <p className="font-display text-xl font-semibold">
                    Carefinity Digital
                  </p>
                  <p className="mt-2 max-w-xs text-sm text-white/80">
                    Practical digital systems for care homes and domiciliary care
                    providers across Scotland.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Full-width quiet regional strip */}
        <div className="mt-12 flex flex-col gap-3 border-t border-[#DCE5EE] pt-6 sm:mt-16 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[13px] font-medium text-[#486581]">
            Dedicated to care homes &amp; domiciliary care providers across Scotland
          </p>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[13px] font-medium text-[#102A43]">
            {SERVICE_AREAS.map((area, index) => (
              <span key={area} className="inline-flex items-center gap-3">
                <span>{area}</span>
                {index < SERVICE_AREAS.length - 1 && (
                  <span aria-hidden="true" className="text-[#486581]/45">
                    ·
                  </span>
                )}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
