import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { proposalHrefForLink } from '@/data/helpTopics';
import {
  ArrowUpRight,
  BookOpen,
  Bot,
  Briefcase,
  Building2,
  Calculator,
  Clapperboard,
  Cpu,
  FileText,
  Globe,
  Handshake,
  Mail,
  MapPin,
  Megaphone,
  Mic,
  Palette,
  Search,
  Share2,
  Sparkles,
  Star,
  Target,
  Users,
  Wrench,
} from 'lucide-react';

const PATH_ICONS = {
  '/solutions': Sparkles,
  '/solutions-seo-geo': Search,
  '/solutions-geo': Bot,
  '/solutions-ai-automation': Cpu,
  '/solutions-ai-agents': Bot,
  '/solutions-crm-management': Users,
  '/solutions-custom-apps': Wrench,
  '/solutions-fractional-cmo': Briefcase,
  '/solutions-fractional-caio': Cpu,
  '/solutions-lead-generation': Target,
  '/solutions-paid-advertising': Megaphone,
  '/solutions-social-media': Share2,
  '/solutions-podcasting': Mic,
  '/podcast': Mic,
  '/services/brand-strategy': Palette,
  '/services/email-automation': Mail,
  '/services/video-production': Clapperboard,
  '/services/local-seo': MapPin,
  '/services/website-design': Globe,
  '/services/reputation-management': Star,
  '/services/conversion-rate-optimization': Target,
  '/services/ai-mention-monitoring': Search,
  '/industries': Building2,
  '/service-areas': MapPin,
  '/utah': MapPin,
  '/blog': BookOpen,
  '/glossary': BookOpen,
  '/tools': Wrench,
  '/ai-tools': Wrench,
  '/marketing-audit': Search,
  '/free-proposal': Handshake,
  '/reviews': Star,
  '/work': Briefcase,
  '/work-segpro': Briefcase,
  '/careers': Users,
  '/process': Sparkles,
  '/videos': Clapperboard,
  '/calculator': Calculator,
  '/assessment': FileText,
  '/contact': Mail,
};

const KIND_ICONS = {
  service: Sparkles,
  guide: BookOpen,
  blog: BookOpen,
  article: BookOpen,
  industry: Building2,
  city: MapPin,
  area: MapPin,
  term: BookOpen,
  glossary: BookOpen,
  tool: Wrench,
  offer: Handshake,
  work: Briefcase,
  company: Building2,
  page: FileText,
  local: MapPin,
  geo: Bot,
  crm: Users,
};

function hrefOf(item) {
  return item.to || item.href || item.path || '#';
}

function iconFor(item) {
  if (item.icon) return item.icon;
  const href = hrefOf(item);
  if (PATH_ICONS[href]) return PATH_ICONS[href];
  if (href.startsWith('/blog/')) return BookOpen;
  if (href.startsWith('/glossary/')) return BookOpen;
  if (href.startsWith('/industries/')) return Building2;
  if (href.startsWith('/service-areas/')) return MapPin;
  if (href.startsWith('/tools/')) return Wrench;
  if (href.startsWith('/services/')) return Sparkles;
  if (href.startsWith('/solutions')) return Sparkles;
  const kind = String(item.kind || '').toLowerCase();
  for (const [key, Icon] of Object.entries(KIND_ICONS)) {
    if (kind.includes(key)) return Icon;
  }
  return ArrowUpRight;
}

function oneLine(text) {
  if (!text) return '';
  const clean = String(text).replace(/\s+/g, ' ').trim();
  if (clean.length <= 120) return clean;
  const cut = clean.slice(0, 120);
  const lastSpace = cut.lastIndexOf(' ');
  return (lastSpace > 40 ? cut.slice(0, lastSpace) : cut).trim();
}

/**
 * Visually rich related-link cards. Each item stays a real internal <a href>
 * (via React Router Link) so prerendered HTML keeps the same destinations.
 *
 * items: [{ to|href, label, desc?, kind?, icon? }]
 */
export default function RelatedLinksGrid({
  id,
  eyebrow,
  title,
  headingAs: Heading = 'h2',
  items = [],
  footer,
  ariaLabel,
  className = '',
  contained = true,
  bare = false,
}) {
  const { pathname } = useLocation();
  if (!items.length) return null;

  const headingId = id ? `${id}-heading` : undefined;
  const grid = (
    <ul className={`grid grid-cols-1 gap-4 min-[480px]:grid-cols-2 lg:grid-cols-3 ${title || eyebrow ? 'mt-8' : ''}`}>
      {items.map((item) => {
        const href = hrefOf(item);
        const Icon = iconFor(item);
        const desc = oneLine(item.desc);
        return (
          <li key={`${href}-${item.label}`}>
            <Link
              to={proposalHrefForLink(href, pathname)}
              className="group flex h-full flex-col rounded-[16px] border border-[#BF953F]/25 bg-[#12100c]/90 p-5 shadow-[0_0_0_1px_rgba(191,149,63,0.04)] transition-all duration-300 hover:-translate-y-1 hover:border-[#BF953F] hover:shadow-[0_0_28px_rgba(191,149,63,0.32)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FCF6BA] sm:p-6"
            >
              <span className="flex items-start justify-between gap-3">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#BF953F]/40 bg-[#BF953F]/10 text-[#FCF6BA] transition-colors group-hover:border-[#BF953F] group-hover:bg-[#BF953F]/20">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <ArrowUpRight
                  className="mt-1 h-5 w-5 shrink-0 text-[#BF953F] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </span>
              {item.kind && (
                <span className="mt-4 font-mono text-[11px] uppercase tracking-[0.16em] text-[#BF953F]">
                  {item.kind}
                </span>
              )}
              <span className={`text-lg font-bold tracking-tight text-[#fafafa] transition-colors group-hover:text-[#FCF6BA] ${item.kind ? 'mt-1.5' : 'mt-4'}`}>
                {item.label}
              </span>
              {desc && (
                <span className="mt-2 text-sm leading-relaxed text-white/75">{desc}</span>
              )}
            </Link>
          </li>
        );
      })}
    </ul>
  );

  if (bare) {
    return (
      <div className={className}>
        {(eyebrow || title) && (
          <div className="max-w-3xl">
            {eyebrow && (
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#BF953F]">{eyebrow}</span>
            )}
            {title && (
              <Heading
                id={headingId}
                className="mt-3 text-[clamp(24px,3.4vw,40px)] font-bold tracking-tight text-[#fafafa]"
              >
                {title}
              </Heading>
            )}
          </div>
        )}
        {grid}
        {footer && <div className="mt-8">{footer}</div>}
      </div>
    );
  }

  return (
    <section
      id={id}
      aria-labelledby={title ? headingId : undefined}
      aria-label={!title ? ariaLabel : undefined}
      className={`relative overflow-hidden py-[clamp(48px,8vw,88px)] text-[#fafafa] ${className}`}
      style={{
        backgroundColor: '#0b0a08',
        backgroundImage:
          'radial-gradient(ellipse 80% 60% at 12% 0%, rgba(191,149,63,.16) 0%, transparent 55%), radial-gradient(ellipse 70% 50% at 92% 100%, rgba(252,246,186,.08) 0%, transparent 50%), linear-gradient(180deg, #100e0b 0%, #080a0d 100%)',
      }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.16]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(191,149,63,.16) 1px, transparent 1px), linear-gradient(90deg, rgba(191,149,63,.1) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-16 top-8 h-64 w-64 rounded-full blur-3xl"
        style={{ background: 'radial-gradient(circle, rgba(191,149,63,.2) 0%, transparent 70%)' }}
      />

      <div className={`relative z-10 mx-auto px-4 sm:px-6 lg:px-8 ${contained ? 'max-w-7xl' : 'max-w-6xl'}`}>
        {(eyebrow || title) && (
          <div className="max-w-3xl">
            {eyebrow && (
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#BF953F]">{eyebrow}</span>
            )}
            {title && (
              <Heading
                id={headingId}
                className="mt-3 text-[clamp(24px,3.4vw,40px)] font-bold tracking-tight text-[#fafafa]"
              >
                {title}
              </Heading>
            )}
          </div>
        )}
        {grid}
        {footer && <div className="mt-8">{footer}</div>}
      </div>
    </section>
  );
}

export function cityLinkItem(city, { miles, fromName } = {}) {
  const place = `${city.name}, ${city.st}`;
  const desc = miles != null && fromName
    ? `${miles} miles from ${fromName}. Marketing for service businesses in ${place}.`
    : `Marketing for service businesses in ${place}.`;
  return {
    to: `/service-areas/${city.slug}`,
    label: place,
    desc,
    kind: 'City',
  };
}
