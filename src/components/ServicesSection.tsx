import {
  Check,
  MonitorSmartphone,
  MessageSquareText,
  Star,
  PhoneMissed,
  Send,
} from 'lucide-react';

const WEBSITE_BENEFITS = [
  'Professional care-sector design',
  'Mobile-friendly experience',
  'Clear service information',
  'Enquiry-focused layouts',
  'Prominent contact options',
];

const SMS_BENEFITS = [
  'Automatic missed-call responses',
  'Faster communication',
  'Reduced lost enquiries',
  'Professional follow-up messages',
  'Better enquiry management',
];

const REVIEW_BENEFITS = [
  'Automated review requests',
  'Simple review collection process',
  'Stronger Google Business Profile presence',
  'Better online credibility',
  'Consistent reputation management',
];

function WebsitePreviewDiagram() {
  return (
    <div
      aria-label="Illustrative layout preview of a mobile-first care provider website across desktop and phone screens"
      className="relative flex h-full min-h-[260px] items-center justify-center rounded-xl bg-[#F0F5F9] p-5 sm:p-7"
    >
      {/* Desktop browser frame */}
      <div className="w-full max-w-[380px] overflow-hidden rounded-xl border border-[#DCE5EE] bg-white shadow-[0_14px_30px_-20px_rgba(16,42,67,0.3)]">
        <div className="flex items-center justify-between border-b border-[#DCE5EE] bg-[#F7FAFC] px-3.5 py-2">
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-[#CBD5E1]" />
            <span className="h-2 w-2 rounded-full bg-[#CBD5E1]" />
            <span className="h-2 w-2 rounded-full bg-[#CBD5E1]" />
          </div>
          <span className="text-[10px] font-medium text-[#627D98]">
            Illustrative Care Website Layout
          </span>
        </div>

        <div className="p-4 sm:p-5">
          {/* Mock nav */}
          <div className="flex items-center justify-between border-b border-[#EEF2F6] pb-3">
            <div className="flex items-center gap-2">
              <span className="h-3.5 w-3.5 rounded bg-[#102A43]" />
              <span className="h-2 w-20 rounded bg-[#102A43]/80" />
            </div>
            <div className="flex items-center gap-2.5">
              <span className="h-1.5 w-8 rounded bg-[#CBD5E1]" />
              <span className="h-1.5 w-8 rounded bg-[#CBD5E1]" />
              <span className="h-5 w-14 rounded bg-[#48B5A5]/25" />
            </div>
          </div>

          {/* Mock hero */}
          <div className="mt-4 grid grid-cols-12 items-center gap-3">
            <div className="col-span-7 space-y-2.5">
              <div className="h-2.5 w-11/12 rounded bg-[#102A43]" />
              <div className="h-2.5 w-4/5 rounded bg-[#102A43]/85" />
              <div className="space-y-1.5 pt-1">
                <div className="h-1.5 w-full rounded bg-[#CBD5E1]" />
                <div className="h-1.5 w-5/6 rounded bg-[#CBD5E1]" />
              </div>
              <div className="flex gap-2 pt-1.5">
                <span className="inline-flex h-6 items-center rounded bg-[#102A43] px-2.5 text-[9px] font-semibold text-white">
                  Book a Visit
                </span>
                <span className="inline-flex h-6 items-center rounded border border-[#DCE5EE] px-2.5 text-[9px] font-medium text-[#486581]">
                  Our Care
                </span>
              </div>
            </div>
            <div className="col-span-5 aspect-[4/3] rounded-lg bg-gradient-to-br from-[#102A43] via-[#1B3B59] to-[#48B5A5]/80" />
          </div>

          {/* Mock services strip */}
          <div className="mt-4 grid grid-cols-3 gap-2 border-t border-[#EEF2F6] pt-3">
            <div className="h-9 rounded-md bg-[#F7FAFC] p-2">
              <div className="h-1.5 w-2/3 rounded bg-[#48B5A5]" />
              <div className="mt-1.5 h-1.5 w-full rounded bg-[#DCE5EE]" />
            </div>
            <div className="h-9 rounded-md bg-[#F7FAFC] p-2">
              <div className="h-1.5 w-2/3 rounded bg-[#48B5A5]" />
              <div className="mt-1.5 h-1.5 w-full rounded bg-[#DCE5EE]" />
            </div>
            <div className="h-9 rounded-md bg-[#F7FAFC] p-2">
              <div className="h-1.5 w-2/3 rounded bg-[#48B5A5]" />
              <div className="mt-1.5 h-1.5 w-full rounded bg-[#DCE5EE]" />
            </div>
          </div>
        </div>
      </div>

      {/* Overlapping mobile phone frame */}
      <div className="hidden sm:flex -ml-10 mt-16 w-[112px] shrink-0 flex-col overflow-hidden rounded-[18px] border-2 border-[#102A43] bg-white shadow-[0_18px_35px_-18px_rgba(16,42,67,0.45)]">
        <div className="flex justify-center pt-1.5 pb-1">
          <span className="h-1 w-8 rounded-full bg-[#DCE5EE]" />
        </div>
        <div className="space-y-2 p-2.5 pt-1">
          <div className="aspect-[16/10] w-full rounded bg-gradient-to-br from-[#102A43] to-[#339183]" />
          <div className="h-2 w-5/6 rounded bg-[#102A43]" />
          <div className="h-1.5 w-full rounded bg-[#CBD5E1]" />
          <div className="h-1.5 w-2/3 rounded bg-[#CBD5E1]" />
          <div className="flex h-6 w-full items-center justify-center rounded bg-[#48B5A5] text-[8px] font-bold text-[#102A43]">
            Contact Team
          </div>
        </div>
      </div>
    </div>
  );
}

function SmsFlowPreview() {
  return (
    <div
      aria-label="Illustrative example of an automatic missed-call text-back message"
      className="mt-6 rounded-xl bg-[#F0F5F9] p-4"
    >
      <div className="flex items-center gap-2 text-[12px] font-medium text-[#486581]">
        <PhoneMissed className="h-3.5 w-3.5 text-[#102A43]" aria-hidden="true" />
        <span>Unanswered incoming call</span>
        <span aria-hidden="true" className="text-[#486581]/45">·</span>
        <span>Instant SMS sent</span>
      </div>
      <div className="mt-3 rounded-lg bg-[#102A43] px-3.5 py-2.5 text-[12.5px] leading-[1.5] text-white/95">
        &ldquo;Hello, sorry we missed your call. Our team is currently supporting
        families—please reply with a convenient time and we will call you back.&rdquo;
      </div>
    </div>
  );
}

function ReviewFlowPreview() {
  return (
    <div
      aria-label="Illustrative example of a structured Google review request"
      className="mt-6 rounded-xl bg-[#F0F5F9] p-4"
    >
      <div className="flex items-center justify-between gap-2 text-[12px] font-medium text-[#486581]">
        <span>Structured review request</span>
        <span className="inline-flex items-center gap-0.5" aria-hidden="true">
          {[1, 2, 3, 4, 5].map((n) => (
            <Star
              key={n}
              className="h-3.5 w-3.5 fill-[#48B5A5] text-[#48B5A5]"
            />
          ))}
        </span>
      </div>
      <div className="mt-3 flex items-center justify-between gap-3 rounded-lg border border-[#DCE5EE] bg-white px-3.5 py-2.5">
        <span className="text-[12.5px] text-[#102A43]">
          Simple direct link to your Google Business Profile
        </span>
        <Send className="h-3.5 w-3.5 shrink-0 text-[#267368]" aria-hidden="true" />
      </div>
    </div>
  );
}

export function ServicesSection() {
  return (
    <section
      id="services"
      className="border-t border-[#DCE5EE] bg-white py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="max-w-[680px]">
          <p className="text-[13px] font-semibold tracking-[0.01em] text-[#267368]">
            What We Deliver
          </p>
          <h2 className="mt-2 font-display text-[clamp(1.85rem,3vw,2.65rem)] font-bold leading-[1.15] tracking-[-0.025em] text-[#102A43]">
            Everything Your Care Business Needs to Stand Out Online.
          </h2>
          <p className="mt-4 text-[16px] leading-[1.68] text-[#486581]">
            Three practical digital solutions designed to help your care business
            attract attention, respond faster, and build credibility.
          </p>
        </div>

        {/* Balanced asymmetric bento grid: Row 1 marquee spans 2 cols, Row 2 pair sits side-by-side */}
        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          {/* Card 1: Mobile-First Care Websites (Flagship full-width bento card) */}
          <article
            id="service-websites"
            className="group rounded-2xl border border-[#DCE5EE] bg-[#F7FAFC] p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#48B5A5]/60 sm:p-8 lg:col-span-2"
          >
            <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
              <div className="lg:col-span-6">
                <div className="flex items-center gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#102A43] text-[#48B5A5] shrink-0">
                    <MonitorSmartphone className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="text-[13px] font-semibold tabular-nums text-[#486581]">
                    01
                  </span>
                </div>

                <h3 className="mt-5 font-display text-[24px] font-bold leading-[1.25] tracking-[-0.02em] text-[#102A43]">
                  Mobile-First Care Websites
                </h3>

                <p className="mt-3 text-[15.5px] leading-[1.65] text-[#486581]">
                  Give families, prospective clients, and referral partners a
                  professional first impression. We create responsive websites
                  that communicate your services, showcase your care standards,
                  and make contacting your organisation effortless.
                </p>

                <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
                  {WEBSITE_BENEFITS.map((benefit) => (
                    <li
                      key={benefit}
                      className="flex items-start gap-2.5 text-[14.5px] leading-[1.45] text-[#102A43]"
                    >
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#267368]"
                        aria-hidden="true"
                      />
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="lg:col-span-6">
                <WebsitePreviewDiagram />
              </div>
            </div>
          </article>

          {/* Card 2: Instant Missed-Call SMS Text-Back */}
          <article
            id="service-sms"
            className="group flex flex-col justify-between rounded-2xl border border-[#DCE5EE] bg-[#F7FAFC] p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#48B5A5]/60 sm:p-8"
          >
            <div>
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#102A43] text-[#48B5A5] shrink-0">
                  <MessageSquareText className="h-5 w-5" aria-hidden="true" />
                </span>
                <span className="text-[13px] font-semibold tabular-nums text-[#486581]">
                  02
                </span>
              </div>

              <h3 className="mt-5 font-display text-[22px] font-bold leading-[1.25] tracking-[-0.02em] text-[#102A43]">
                Instant Missed-Call SMS Text-Back
              </h3>

              <p className="mt-3 text-[15.5px] leading-[1.65] text-[#486581]">
                Never let an unanswered call become a missed opportunity.
                Automatically send a friendly text message when your business
                misses a call, helping potential clients reconnect with your
                team.
              </p>

              <ul className="mt-6 space-y-2.5">
                {SMS_BENEFITS.map((benefit) => (
                  <li
                    key={benefit}
                    className="flex items-start gap-2.5 text-[14.5px] leading-[1.45] text-[#102A43]"
                  >
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#267368]"
                      aria-hidden="true"
                    />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>

            <SmsFlowPreview />
          </article>

          {/* Card 3: 5-Star Google Review System */}
          <article
            id="service-reviews"
            className="group flex flex-col justify-between rounded-2xl border border-[#DCE5EE] bg-[#F7FAFC] p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#48B5A5]/60 sm:p-8"
          >
            <div>
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#102A43] text-[#48B5A5] shrink-0">
                  <Star className="h-5 w-5" aria-hidden="true" />
                </span>
                <span className="text-[13px] font-semibold tabular-nums text-[#486581]">
                  03
                </span>
              </div>

              <h3 className="mt-5 font-display text-[22px] font-bold leading-[1.25] tracking-[-0.02em] text-[#102A43]">
                5-Star Google Review System
              </h3>

              <p className="mt-3 text-[15.5px] leading-[1.65] text-[#486581]">
                Make it easier for satisfied clients and families to share their
                experiences. We help implement a structured review-request system
                that encourages genuine feedback and strengthens your online
                reputation.
              </p>

              <ul className="mt-6 space-y-2.5">
                {REVIEW_BENEFITS.map((benefit) => (
                  <li
                    key={benefit}
                    className="flex items-start gap-2.5 text-[14.5px] leading-[1.45] text-[#102A43]"
                  >
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#267368]"
                      aria-hidden="true"
                    />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>

            <ReviewFlowPreview />
          </article>
        </div>
      </div>
    </section>
  );
}
