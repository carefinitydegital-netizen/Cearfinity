import { useState } from 'react';
import { ArrowRight, Check, Copy, Mail } from 'lucide-react';
import {
  BUSINESS_EMAIL,
  MAILTO_BOOK_CALL,
  MAILTO_CONTACT,
} from '../lib/contact';

export function ContactCtaSection() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(BUSINESS_EMAIL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative overflow-hidden bg-[#102A43] py-20 text-white sm:py-24 lg:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-28 left-1/2 h-[340px] w-[620px] -translate-x-1/2 rounded-full bg-[#48B5A5]/14 blur-[110px]"
      />

      <div className="relative mx-auto max-w-[760px] px-5 text-center sm:px-8">
        <p className="text-[13px] font-semibold tracking-[0.02em] text-[#48B5A5]">
          Book an Introductory Call
        </p>

        <h2
          id="contact-heading"
          className="mt-3 font-display text-[clamp(1.95rem,3.6vw,3rem)] font-bold leading-[1.12] tracking-[-0.025em] text-white"
        >
          Let&apos;s Help More People Discover Your Care Services.
        </h2>

        <p className="mx-auto mt-5 max-w-[58ch] text-[16px] leading-[1.68] text-white/80 sm:text-[17px]">
          Your next enquiry could begin with a better website, a faster
          response, or a stronger online reputation. Let&apos;s discuss how
          Carefinity Digital can help.
        </p>

        <div className="mt-9 flex flex-col items-center justify-center gap-4">
          <a
            href={MAILTO_BOOK_CALL}
            className="group inline-flex min-h-[54px] items-center justify-center gap-2.5 rounded-lg bg-[#48B5A5] px-8 py-3.5 text-[16px] font-bold text-[#102A43] transition-colors duration-200 hover:bg-[#5BC5B5] whitespace-nowrap"
          >
            <span>Book a Free 10-Min Call</span>
            <ArrowRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </a>

          <a
            href={MAILTO_CONTACT}
            className="inline-flex min-h-[40px] items-center gap-2 text-[14.5px] font-medium text-white/85 underline decoration-white/30 underline-offset-4 transition-colors hover:text-white hover:decoration-[#48B5A5]"
          >
            <Mail className="h-4 w-4 text-[#48B5A5]" aria-hidden="true" />
            <span>Prefer email? Contact our team.</span>
          </a>
        </div>

        <div className="mt-10 inline-flex flex-wrap items-center justify-center gap-3 border-t border-white/15 pt-6 text-[13.5px] text-white/75">
          <span className="break-all text-white/90">{BUSINESS_EMAIL}</span>
          <button
            type="button"
            onClick={handleCopyEmail}
            className="inline-flex min-h-[34px] items-center gap-1.5 rounded-md border border-white/20 bg-white/5 px-3 py-1 text-[12.5px] font-medium text-white transition-colors hover:bg-white/12 whitespace-nowrap"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 text-[#48B5A5]" aria-hidden="true" />
                <span>Copied</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5 text-white/75" aria-hidden="true" />
                <span>Copy email</span>
              </>
            )}
          </button>
        </div>
      </div>
    </section>
  );
}
