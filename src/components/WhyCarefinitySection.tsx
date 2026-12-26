import { useState } from 'react';
import { Building2, ShieldCheck, PhoneCall, Wrench } from 'lucide-react';

const TEAM_IMAGE_PATH = '/src/assets/images/why_care_team_1798318456154.jpg';

const BENEFITS = [
  {
    title: 'Built Around Care Providers',
    description:
      'We focus on the digital needs of care homes and domiciliary care businesses.',
    icon: Building2,
  },
  {
    title: 'Designed to Build Trust',
    description:
      'Professional design and clear communication help families feel confident when considering your services.',
    icon: ShieldCheck,
  },
  {
    title: 'Focused on Enquiries',
    description:
      'Our solutions make it easier for prospective clients and families to reach your organisation.',
    icon: PhoneCall,
  },
  {
    title: 'Simple, Practical Technology',
    description:
      'We use modern digital tools to improve communication, visibility, and business processes.',
    icon: Wrench,
  },
];

export function WhyCarefinitySection() {
  const [imageError, setImageError] = useState(false);

  return (
    <section
      id="why-carefinity"
      className="bg-[#F7FAFC] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="grid items-stretch gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left column: Headline & authentic UK care management photo */}
          <div className="flex flex-col justify-between gap-8 lg:col-span-5">
            <div>
              <p className="text-[13px] font-semibold tracking-[0.01em] text-[#267368]">
                Why Carefinity Digital?
              </p>
              <h2 className="mt-2 font-display text-[clamp(1.85rem,3vw,2.5rem)] font-bold leading-[1.15] tracking-[-0.025em] text-[#102A43]">
                Digital Solutions That Understand the Care Sector.
              </h2>
            </div>

            <div className="overflow-hidden rounded-2xl border border-[#DCE5EE] bg-[#102A43]">
              {!imageError ? (
                <img
                  src={TEAM_IMAGE_PATH}
                  alt="Care home directors reviewing plans together on a tablet at a sunlit timber desk in Scotland"
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  onError={() => setImageError(true)}
                  className="aspect-[16/10] w-full object-cover object-center"
                />
              ) : (
                <div className="flex aspect-[16/10] w-full items-center justify-center bg-gradient-to-br from-[#102A43] to-[#267368] p-8 text-center text-white">
                  <p className="font-display text-lg font-semibold">
                    Practical digital partnerships for Scotland&apos;s care leaders
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Right column: Clean 2-column benefit grid with hairline dividers */}
          <div className="flex items-center lg:col-span-7">
            <div className="grid w-full gap-x-10 gap-y-10 sm:grid-cols-2">
              {BENEFITS.map((benefit) => {
                const Icon = benefit.icon;
                return (
                  <div
                    key={benefit.title}
                    className="border-t border-[#DCE5EE] pt-6"
                  >
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#EDF8F6] text-[#267368]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <h3 className="mt-4 font-display text-[19px] font-bold leading-[1.3] tracking-[-0.015em] text-[#102A43]">
                      {benefit.title}
                    </h3>
                    <p className="mt-2 text-[15px] leading-[1.65] text-[#486581]">
                      {benefit.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
