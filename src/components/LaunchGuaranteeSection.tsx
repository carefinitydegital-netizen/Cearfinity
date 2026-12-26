import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { MAILTO_GET_STARTED } from '../lib/contact';

interface LaunchDay {
  day: string;
  label: string;
  title: string;
  detail: string;
}

const LAUNCH_DAYS: LaunchDay[] = [
  {
    day: '01',
    label: 'Day 1',
    title: 'Brief & Content',
    detail:
      'We gather your care services, preferred contact details, brand colours, and key information needed to shape your online presence.',
  },
  {
    day: '02',
    label: 'Day 2',
    title: 'Structure & Design',
    detail:
      'We map clear enquiry journeys and craft a calm, mobile-first layout built around how families evaluate care providers.',
  },
  {
    day: '03',
    label: 'Day 3',
    title: 'Build & Setup',
    detail:
      'We develop your website pages and configure your missed-call SMS text-back message and review request workflow.',
  },
  {
    day: '04',
    label: 'Day 4',
    title: 'Review & Refinements',
    detail:
      'Your management team reviews the draft, shares feedback, and confirms wording, imagery, and contact routes.',
  },
  {
    day: '05',
    label: 'Day 5',
    title: 'Launch & Handover',
    detail:
      'Once approved, we complete final checks across mobile and desktop devices and put your new digital foundation live.',
  },
];

export function LaunchGuaranteeSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const currentDay = LAUNCH_DAYS[activeIndex];

  return (
    <section
      id="launch-guarantee"
      aria-labelledby="launch-guarantee-heading"
      className="relative overflow-hidden bg-[#102A43] py-20 text-white sm:py-24 lg:py-28"
    >
      {/* Subtle atmospheric teal accent glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-[380px] w-[380px] rounded-full bg-[#48B5A5]/12 blur-[90px]"
      />

      <div className="relative mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="grid items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="text-[13px] font-semibold tracking-[0.02em] text-[#48B5A5]">
              5-Day Launch Guarantee
            </p>
            <h2
              id="launch-guarantee-heading"
              className="mt-2 font-display text-[clamp(1.9rem,3.2vw,2.75rem)] font-bold leading-[1.12] tracking-[-0.025em] text-white"
            >
              Your New Digital Presence. Ready in 5 Days.
            </h2>
            <p className="mt-4 max-w-[60ch] text-[16px] leading-[1.68] text-white/80">
              We believe getting your care business online shouldn&apos;t take
              months. Our streamlined process is designed to get your digital
              foundation up and running within five working days, subject to
              receiving all required information and approvals.
            </p>
          </div>

          <div className="flex items-end lg:col-span-5 lg:justify-end">
            <div className="flex items-baseline gap-4 border-b border-white/15 pb-3 lg:border-b-0 lg:pb-0">
              <span className="font-display text-[clamp(3.75rem,6vw,5.25rem)] font-bold leading-none tabular-nums tracking-[-0.04em] text-[#48B5A5]">
                5
              </span>
              <span className="text-[15px] font-medium leading-snug text-white/90">
                Working days
                <br />
                from complete brief
              </span>
            </div>
          </div>
        </div>

        {/* Interactive 5-day timeline */}
        <div className="mt-12 border-t border-white/15 pt-8">
          <div
            role="tablist"
            aria-label="Five working day launch process"
            className="grid grid-cols-2 gap-3 sm:grid-cols-5 sm:gap-4"
          >
            {LAUNCH_DAYS.map((step, index) => {
              const isActive = index === activeIndex;
              return (
                <button
                  key={step.day}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-controls={`launch-panel-${step.day}`}
                  onClick={() => setActiveIndex(index)}
                  className={`group flex flex-col items-start rounded-xl border px-4 py-4 text-left transition-all duration-200 ${
                    isActive
                      ? 'border-[#48B5A5] bg-[#1B3B59] text-white'
                      : 'border-white/12 bg-white/[0.03] text-white/75 hover:border-white/30 hover:bg-white/[0.06] hover:text-white'
                  }`}
                >
                  <span
                    className={`font-display text-[22px] font-bold tabular-nums leading-none ${
                      isActive ? 'text-[#48B5A5]' : 'text-white/60 group-hover:text-white/85'
                    }`}
                  >
                    {step.day}
                  </span>
                  <span className="mt-2.5 text-[12px] font-medium text-white/65">
                    {step.label}
                  </span>
                  <span className="mt-1 text-[14px] font-semibold leading-snug">
                    {step.title}
                  </span>
                </button>
              );
            })}
          </div>

          <div
            id={`launch-panel-${currentDay.day}`}
            role="tabpanel"
            className="mt-6 flex flex-col justify-between gap-6 rounded-xl bg-[#0B1E30]/70 p-6 sm:flex-row sm:items-center sm:p-7"
          >
            <div className="max-w-[66ch]">
              <p className="text-[13px] font-semibold text-[#48B5A5]">
                {currentDay.label} · {currentDay.title}
              </p>
              <p className="mt-1.5 text-[15.5px] leading-[1.65] text-white/85">
                {currentDay.detail}
              </p>
            </div>

            <a
              href={MAILTO_GET_STARTED}
              className="group inline-flex min-h-[48px] shrink-0 items-center justify-center gap-2 rounded-lg bg-[#48B5A5] px-6 py-3 text-[15px] font-bold text-[#102A43] transition-colors duration-200 hover:bg-[#5BC5B5] whitespace-nowrap"
            >
              <span>Let&apos;s Get Started</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
