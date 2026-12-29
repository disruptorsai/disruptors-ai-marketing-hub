import React from 'react';
import { Link } from 'react-router-dom';

const LINKS = [
  { to: '/blog', label: 'Blog', desc: 'Marketing and AI articles from the team.' },
  { to: '/tools', label: 'Free tools', desc: 'SEO and AI search tools with no signup.' },
  { to: '/podcast', label: 'Podcast', desc: 'Conversations on AI, marketing, and building businesses that win in search.' },
  { to: '/videos', label: 'Videos', desc: 'Long-form videos and Shorts on AI marketing, leads, and content systems.' },
  { to: '/reviews', label: 'Reviews', desc: 'Client video testimonials and Google reviews.' },
];

export default function HomeResourcesStrip() {
  return (
    <section
      aria-labelledby="home-resources-heading"
      className="relative overflow-hidden bg-[#0b0b0c] py-14 text-white sm:py-16"
    >
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 id="home-resources-heading" className="text-center text-2xl font-bold tracking-tight sm:text-3xl">
          Resources
        </h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {LINKS.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 transition-colors hover:border-[#BF953F]/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#BF953F]"
            >
              <h3 className="text-lg font-bold text-[#BF953F]">{item.label}</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/70">{item.desc}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
