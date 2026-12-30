import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { ArrowRight, Mail, Phone, MapPin, Instagram, Linkedin, Shield } from 'lucide-react';
import { proposalHrefForPath } from '@/data/helpTopics';

const SERVICES = [
  { name: 'AI SEO & Local SEO', path: 'solutions-seo-geo' },
  { name: 'GEO (AI Search)', path: 'solutions-geo' },
  { name: 'Paid Advertising', path: 'solutions-paid-advertising' },
  { name: 'Website Design', path: 'services/website-design' },
  { name: 'Brand Strategy', path: 'services/brand-strategy' },
  { name: 'Email Automation', path: 'services/email-automation' },
  { name: 'Video Production', path: 'services/video-production' },
  { name: 'AI Automation', path: 'solutions-ai-automation' },
  { name: 'Fractional CMO', path: 'solutions-fractional-cmo' },
  { name: 'All Services →', path: 'solutions' },
];

const COMPANY = [
  { name: 'About Us', path: 'about' },
  { name: 'Contact', path: 'contact' },
  { name: 'Careers', path: 'careers' },
  { name: 'Our Work', path: 'work' },
  { name: 'Industries', path: 'industries' },
  { name: 'Reviews', path: 'reviews' },
  { name: 'Blog', path: 'blog' },
  { name: 'Videos', path: 'videos' },
  { name: 'Podcast', path: 'podcast' },
  { name: 'Service Areas', path: 'service-areas' },
  { name: 'AI Tools', path: 'ai-tools' },
  { name: 'Free Resources', path: 'free-resources' },
  { name: 'Research', path: 'research' },
  { name: 'Agency not delivering?', path: 'marketing-agency-not-delivering' },
];

const SOCIALS = [
  {
    name: 'Instagram',
    href: 'https://www.instagram.com/disruptorsmedia_/',
    Icon: Instagram,
  },
  {
    name: 'LinkedIn',
    href: 'https://www.linkedin.com/company/disruptors-media',
    Icon: Linkedin,
  },
];

function FooterLink({ to, children }) {
  return (
    <Link
      to={createPageUrl(to)}
      className="inline-flex min-h-[24px] items-center font-montreal text-[13px] leading-5 text-[#C7C7C7] hover:text-[#FFD700] transition-colors"
    >
      {children}
    </Link>
  );
}

function ColumnHeading({ children }) {
  return (
    <h3 className="font-supply text-[11px] font-semibold uppercase tracking-[0.18em] text-gold-shine mb-3">
      {children}
    </h3>
  );
}

export default function Footer() {
  const { pathname } = useLocation();
  const proposalTo = proposalHrefForPath(pathname);
  return (
    <footer className="relative overflow-hidden bg-[#0A0A0A]">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#BF953F] to-transparent" />

      <div className="relative z-10 mx-auto w-[90%] max-w-6xl pt-8 pb-5 sm:pt-10 sm:pb-6">
        <div className="grid grid-cols-2 gap-x-6 gap-y-7 lg:grid-cols-12 lg:gap-8">
          <div className="col-span-2 lg:col-span-3">
            <Link to={createPageUrl('')} className="inline-block">
              <img
                src="/images/gold-logo-banner.webp"
                alt="Disruptors Media"
                width="520"
                height="297"
                loading="lazy"
                className="h-10 w-auto"
              />
            </Link>
            <p className="mt-3 max-w-xs font-montreal text-[13px] leading-5 text-[#A3A3A3]">
              AI-first marketing for service businesses. Search, ads, sites, and automation you own.
            </p>
          </div>

          <div className="lg:col-span-3">
            <ColumnHeading>Services</ColumnHeading>
            <ul className="space-y-1.5">
              {SERVICES.map((item) => (
                <li key={item.path}>
                  <FooterLink to={item.path}>{item.name}</FooterLink>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <ColumnHeading>Company</ColumnHeading>
            <ul className="space-y-1.5">
              {COMPANY.map((item) => (
                <li key={item.path}>
                  <FooterLink to={item.path}>{item.name}</FooterLink>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-span-2 lg:col-span-3">
            <ColumnHeading>Get in Touch</ColumnHeading>
            <ul className="space-y-2">
              <li>
                <a
                  href="tel:+14352648667"
                  className="inline-flex min-h-[24px] items-center gap-2 font-montreal text-[13px] leading-5 text-[#C7C7C7] hover:text-[#FFD700] transition-colors"
                >
                  <Phone className="h-3.5 w-3.5 flex-shrink-0 text-[#BF953F]" aria-hidden="true" />
                  (435) 264-8667
                </a>
              </li>
              <li>
                <a
                  href="mailto:support@disruptorsmedia.com"
                  className="inline-flex min-h-[24px] items-center gap-2 font-montreal text-[13px] leading-5 text-[#C7C7C7] hover:text-[#FFD700] transition-colors"
                >
                  <Mail className="h-3.5 w-3.5 flex-shrink-0 text-[#BF953F]" aria-hidden="true" />
                  support@disruptorsmedia.com
                </a>
              </li>
              <li className="flex items-start gap-2 font-montreal text-[13px] leading-5 text-[#C7C7C7]">
                <MapPin className="mt-0.5 h-3.5 w-3.5 flex-shrink-0 text-[#BF953F]" aria-hidden="true" />
                <Link to={createPageUrl('contact')} className="inline-flex min-h-[24px] items-center hover:text-[#FFD700] transition-colors">
                  650 N Main St, North Salt Lake, UT 84054
                </Link>
              </li>
              <li className="flex items-center gap-2 font-montreal text-[13px] leading-5 text-[#C7C7C7]">
                <Shield className="h-3.5 w-3.5 flex-shrink-0 text-[#BF953F]" aria-hidden="true" />
                Disruptors Media LLC is an insured business
              </li>
            </ul>

            <div className="mt-3 flex items-center gap-2">
              {SOCIALS.map(({ name, href, Icon }) => (
                <a
                  key={name}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={name}
                  className="inline-flex h-11 w-11 items-center justify-center rounded border border-white/10 bg-white/5 text-white/80 transition-colors hover:border-[#BF953F] hover:text-[#FFD700]"
                >
                  <Icon className="h-3.5 w-3.5" />
                </a>
              ))}
            </div>

            <Link
              to={proposalTo}
              className="mt-4 inline-flex min-h-[44px] items-center gap-2 rounded-sm bg-gradient-to-r from-[#BF953F] via-[#FCF6BA] to-[#B38728] px-3.5 py-2 font-montreal text-[13px] font-semibold text-black transition-shadow hover:shadow-[0_0_18px_rgba(191,149,63,0.45)]"
            >
              Book a free strategy call
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>

        <div className="mt-7 flex flex-col items-start justify-between gap-2 border-t border-white/10 pt-4 sm:mt-8 sm:flex-row sm:items-center">
          <div className="flex flex-col gap-1">
            <p className="font-montreal text-xs text-[#A3A3A3]">
              © 2027 Disruptors Media LLC
            </p>
            <p className="inline-flex items-center gap-1.5 font-montreal text-xs text-[#A3A3A3]">
              <Shield className="h-3 w-3 flex-shrink-0 text-[#BF953F]" aria-hidden="true" />
              Insured business
            </p>
          </div>
          <div className="flex items-center gap-4">
            <Link
              to={createPageUrl('privacy')}
              className="inline-flex min-h-[24px] items-center font-montreal text-xs text-[#A3A3A3] hover:text-[#FFD700] transition-colors"
            >
              Privacy
            </Link>
            <Link
              to={createPageUrl('terms')}
              className="inline-flex min-h-[24px] items-center font-montreal text-xs text-[#A3A3A3] hover:text-[#FFD700] transition-colors"
            >
              Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
