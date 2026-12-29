import React from 'react';
import { Link } from 'react-router-dom';

const STEPS = [
  {
    title: 'Audit',
    body: 'We map current marketing, systems, and data to find the highest-impact opportunities and the leaks.',
  },
  {
    title: 'Research',
    body: 'We study competitors and the market to define how the business can win on search, content, and conversion.',
  },
  {
    title: 'Architect and create',
    body: 'We design and install AI-powered systems for content, SEO, lead generation, and follow-up.',
  },
  {
    title: 'Execute',
    body: 'We launch the systems across the channels that move the needle for that business.',
  },
  {
    title: 'Track and optimize',
    body: 'We measure performance with live dashboards and keep improving what is working.',
  },
];

export default function HomeHowWeWork() {
  return (
    <section
      aria-labelledby="home-how-we-work-heading"
      className="relative overflow-hidden bg-[#0E0E0E] py-16 text-white sm:py-20"
    >
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#BF953F]/50 to-transparent" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="mb-3 text-center font-mono text-xs uppercase tracking-[0.2em] text-[#BF953F]">Process</p>
        <h2 id="home-how-we-work-heading" className="text-center text-3xl font-bold tracking-tight sm:text-4xl">
          How we work
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-center text-base text-white/70">
          We install AI-powered marketing systems inside the business, then keep reporting on what changed.
        </p>
        <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {STEPS.map((step, index) => (
            <li key={step.title} className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
              <p className="font-mono text-sm text-[#BF953F]">0{index + 1}</p>
              <h3 className="mt-2 text-lg font-bold">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/70">{step.body}</p>
            </li>
          ))}
        </ol>
        <div className="mt-8 text-center">
          <Link
            to="/process"
            className="inline-flex min-h-[44px] items-center justify-center rounded-[3px] border border-[#BF953F] px-6 py-3 font-semibold text-[#BF953F] transition-colors hover:bg-[#BF953F] hover:text-[#0b0b0c] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FCF6BA]"
          >
            See the full process
          </Link>
        </div>
      </div>
    </section>
  );
}
