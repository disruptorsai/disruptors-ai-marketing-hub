import React from 'react';
import { Link } from 'react-router-dom';
import { ClipboardList, Search, PenTool, Rocket, LineChart } from 'lucide-react';
import FastVideo from './FastVideo';

const STEPS = [
  {
    title: 'Audit',
    body: 'We map current marketing, systems, and data to find the highest-impact opportunities and the leaks.',
    Icon: ClipboardList,
  },
  {
    title: 'Research',
    body: 'We study competitors and the market to define how the business can win on search, content, and conversion.',
    Icon: Search,
  },
  {
    title: 'Architect and create',
    body: 'We design and install AI-powered systems for content, SEO, lead generation, and follow-up.',
    Icon: PenTool,
  },
  {
    title: 'Execute',
    body: 'We launch the systems across the channels that move the needle for that business.',
    Icon: Rocket,
  },
  {
    title: 'Track and optimize',
    body: 'We measure performance with live dashboards and keep improving what is working.',
    Icon: LineChart,
  },
];

const PROCESS_VIDEO = '/site-videos/blog/hero-michelangelo-painting.mp4';
const PROCESS_POSTER = '/site-videos/dmsite/home/how-we-work-poster.webp';

export default function HomeHowWeWork() {
  return (
    <section
      aria-labelledby="home-how-we-work-heading"
      className="relative overflow-hidden bg-[#0E0E0E] py-16 text-white sm:py-20"
    >
      <div className="absolute inset-0">
        <FastVideo
          src={PROCESS_VIDEO}
          poster={PROCESS_POSTER}
          preset="fullscreen"
          autoplay={true}
          loop={true}
          muted={true}
          playsInline={true}
          preload="none"
          fetchpriority="low"
          lazy={true}
          disableOnMobile={true}
          className="absolute inset-0 h-full w-full object-cover"
          aria-label="How we work background video"
        />
        <div className="absolute inset-0 bg-black/80" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-transparent to-black/70" />
      </div>

      <div className="absolute top-0 left-0 right-0 z-10 h-px bg-gradient-to-r from-transparent via-[#BF953F]/70 to-transparent" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="mb-3 text-center font-mono text-xs uppercase tracking-[0.2em] text-[#BF953F]">Process</p>
        <h2 id="home-how-we-work-heading" className="text-center text-3xl font-bold tracking-tight sm:text-4xl">
          How we work
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-center text-base text-white/80">
          We install AI-powered marketing systems inside the business, then keep reporting on what changed.
        </p>

        <ol className="relative mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-5 lg:gap-4">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-[10%] right-[10%] top-7 hidden h-px bg-gradient-to-r from-[#BF953F]/20 via-[#BF953F] to-[#BF953F]/20 lg:block"
          />
          {STEPS.map((step, index) => {
            const Icon = step.Icon;
            return (
              <li
                key={step.title}
                className="relative rounded-2xl border border-[#BF953F]/25 bg-[#0b0b0c]/80 p-5 shadow-[0_0_0_1px_rgba(191,149,63,0.08)] backdrop-blur-sm"
              >
                <div className="relative z-10 mb-4 flex items-center gap-3">
                  <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border-2 border-[#BF953F] bg-[#12100c] text-lg font-bold text-[#FCF6BA] shadow-[0_0_18px_rgba(191,149,63,0.35)]">
                    0{index + 1}
                  </span>
                  <Icon className="icon-gold-shine h-7 w-7" aria-hidden="true" />
                </div>
                <h3 className="text-lg font-bold text-white">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/80">{step.body}</p>
              </li>
            );
          })}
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
