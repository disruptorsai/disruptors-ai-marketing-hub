import React from 'react';
import { Link } from 'react-router-dom';
import { INDUSTRY_BY_SLUG } from '@/data/industries';

const FEATURED_SLUGS = [
  'home-services',
  'construction',
  'hvac',
  'roofing',
  'healthcare-and-wellness',
  'financial-and-insurance',
  'legal-and-professional-services',
  'real-estate-and-property-management',
  'senior-care',
  'b2b-and-technology',
  'cleaning-janitorial',
  'security-alarm',
];

export default function HomeIndustries() {
  const featured = FEATURED_SLUGS.map((slug) => INDUSTRY_BY_SLUG[slug]).filter(Boolean);
  return (
    <section
      aria-labelledby="home-industries-heading"
      className="relative overflow-hidden bg-[#121212] py-16 text-white sm:py-20"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 bottom-0 h-72 w-72 rounded-full blur-3xl"
        style={{ background: 'radial-gradient(circle, rgba(191,149,63,.14) 0%, transparent 70%)' }}
      />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="mb-3 text-center font-mono text-xs uppercase tracking-[0.2em] text-[#BF953F]">Industries</p>
        <h2 id="home-industries-heading" className="text-center text-3xl font-bold tracking-tight sm:text-4xl">
          Industries we serve
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-center text-base text-white/70">
          We work with service businesses of every kind: home services, construction, clinics, professional firms, and local or B2B companies.
        </p>
        <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((item) => (
            <Link
              key={item.slug}
              to={`/industries/${item.slug}`}
              className="rounded-[16px] border border-white/10 bg-[#0f0f14] px-5 py-4 transition-colors hover:border-[#BF953F]/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#BF953F]"
            >
              <h3 className="text-base font-bold tracking-tight text-white">{item.name}</h3>
              <p className="mt-1 text-sm text-white/60">{item.menuDesc}</p>
            </Link>
          ))}
        </div>
        <div className="mt-8 text-center">
          <Link
            to="/industries"
            className="inline-flex min-h-[44px] items-center justify-center rounded-[3px] bg-[#BF953F] px-6 py-3 font-semibold text-[#0b0b0c] transition-colors hover:bg-[#AA771C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FCF6BA]"
          >
            See all industries
          </Link>
        </div>
      </div>
    </section>
  );
}
