import React from 'react';
import { Link } from 'react-router-dom';
import {
  Home,
  HardHat,
  Thermometer,
  Warehouse,
  HeartPulse,
  Landmark,
  Scale,
  Building2,
  HeartHandshake,
  Cpu,
  Sparkles,
  Shield,
} from 'lucide-react';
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

const INDUSTRY_ICONS = {
  'home-services': Home,
  construction: HardHat,
  hvac: Thermometer,
  roofing: Warehouse,
  'healthcare-and-wellness': HeartPulse,
  'financial-and-insurance': Landmark,
  'legal-and-professional-services': Scale,
  'real-estate-and-property-management': Building2,
  'senior-care': HeartHandshake,
  'b2b-and-technology': Cpu,
  'cleaning-janitorial': Sparkles,
  'security-alarm': Shield,
};

export default function HomeIndustries() {
  const featured = FEATURED_SLUGS.map((slug) => INDUSTRY_BY_SLUG[slug]).filter(Boolean);
  return (
    <section
      aria-labelledby="home-industries-heading"
      className="relative overflow-hidden bg-[#14110c] py-16 text-white sm:py-20"
    >
      <img
        src="/site-videos/dmsite/home/industries-bg.webp"
        alt=""
        aria-hidden="true"
        width="960"
        height="960"
        loading="lazy"
        decoding="async"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-35"
      />
      <div className="absolute inset-0 bg-gradient-to-br from-[#1a140c]/90 via-[#0f0d0a]/88 to-[#1c160e]/92" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.18]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(191,149,63,.18) 1px, transparent 1px), linear-gradient(90deg, rgba(191,149,63,.12) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-16 top-10 h-72 w-72 rounded-full blur-3xl"
        style={{ background: 'radial-gradient(circle, rgba(191,149,63,.22) 0%, transparent 70%)' }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 bottom-0 h-72 w-72 rounded-full blur-3xl"
        style={{ background: 'radial-gradient(circle, rgba(252,246,186,.12) 0%, transparent 70%)' }}
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="mb-3 text-center font-mono text-xs uppercase tracking-[0.2em] text-[#BF953F]">Industries</p>
        <h2 id="home-industries-heading" className="text-center text-3xl font-bold tracking-tight sm:text-4xl">
          Industries we serve
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-center text-base text-white/80">
          We work with service businesses of every kind: home services, construction, clinics, professional firms, and local or B2B companies.
        </p>
        <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((item) => {
            const Icon = INDUSTRY_ICONS[item.slug] || Home;
            return (
              <Link
                key={item.slug}
                to={`/industries/${item.slug}`}
                className="group flex items-start gap-4 rounded-[16px] border border-[#BF953F]/20 bg-[#0f0d0a]/80 px-5 py-4 transition-all duration-300 hover:border-[#BF953F] hover:shadow-[0_0_24px_rgba(191,149,63,0.35)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#BF953F]"
              >
                <span className="mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#BF953F]/40 bg-[#BF953F]/10 text-[#FCF6BA] transition-colors group-hover:border-[#BF953F] group-hover:bg-[#BF953F]/20">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <span>
                  <h3 className="text-base font-bold tracking-tight text-white group-hover:text-[#FCF6BA]">{item.name}</h3>
                  <p className="mt-1 text-sm text-white/75">{item.menuDesc}</p>
                </span>
              </Link>
            );
          })}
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
