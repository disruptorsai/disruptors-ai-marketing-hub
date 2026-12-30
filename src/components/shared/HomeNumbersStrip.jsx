import React from 'react';
import { GOOGLE_RATING, GOOGLE_REVIEW_COUNT } from '@/data/googleReviews';

const FIGURES = [
  { value: GOOGLE_RATING, label: `${GOOGLE_REVIEW_COUNT} Google reviews` },
  { value: '$24M', label: 'Annual ad spend' },
  { value: '100+', label: 'Content pieces a day' },
  { value: '10x', label: 'Faster' },
];

export default function HomeNumbersStrip() {
  return (
    <section
      aria-label="Company figures"
      className="relative overflow-hidden border-y border-[#BF953F]/20 bg-[#080a0d] text-[#fafafa]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.22]"
        style={{
          backgroundImage: 'radial-gradient(circle, rgba(255,255,255,.07) 1px, transparent 1px)',
          backgroundSize: '22px 22px',
        }}
      />
      <div className="relative mx-auto grid max-w-6xl grid-cols-2 gap-px bg-[#BF953F]/15 lg:grid-cols-4">
        {FIGURES.map((item) => (
          <div
            key={item.label}
            className="flex min-h-[5.75rem] flex-col items-center justify-center bg-[#080a0d] px-3 py-5 text-center sm:min-h-[6.5rem] sm:px-4"
          >
            <p className="font-sans text-2xl font-bold tracking-tight text-[#BF953F] sm:text-3xl">{item.value}</p>
            <p className="mt-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-white/65 sm:text-[11px]">
              {item.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
