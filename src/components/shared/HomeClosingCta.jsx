import React from 'react';
import { Link } from 'react-router-dom';

export default function HomeClosingCta() {
  return (
    <section
      aria-labelledby="home-closing-cta-heading"
      className="relative overflow-hidden bg-[#0b0b0c] py-16 text-white sm:py-20"
    >
      <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
        <h2 id="home-closing-cta-heading" className="text-3xl font-bold tracking-tight sm:text-4xl">
          Let&apos;s find out where your business can grow.
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-base text-white/75 sm:text-lg">
          Book a free 30-minute call. We&apos;ll look at your current marketing and tell you what we&apos;d do first.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link
            to="/free-proposal"
            className="inline-flex min-h-[48px] w-full max-w-sm items-center justify-center rounded-[3px] bg-[#BF953F] px-6 py-3 font-semibold text-[#0b0b0c] transition-colors hover:bg-[#AA771C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FCF6BA] sm:w-auto"
          >
            Book a free strategy call
          </Link>
          <a
            href="tel:+14352648667"
            className="inline-flex min-h-[48px] w-full max-w-sm items-center justify-center rounded-[3px] border border-[#BF953F] px-6 py-3 font-semibold text-[#BF953F] transition-colors hover:bg-[#BF953F] hover:text-[#0b0b0c] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FCF6BA] sm:w-auto"
          >
            Call (435) 264-8667
          </a>
        </div>
      </div>
    </section>
  );
}
