import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { usePageMeta, breadcrumb } from '@/hooks/usePageMeta';
import { optimizeSupabaseImage } from '@/utils/supabase-media-optimizer';
import HeroBackground from '@/components/shared/HeroBackground';
import DecorativeHeroVideo from '@/components/shared/DecorativeHeroVideo';
import { heroForService } from '@/data/serviceHeroVideos';

const GOLD = '#BF953F';
const GOLD_DEEP = '#8a6a1f';

function Eyebrow({ children }) {
  return (
    <span className="inline-flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.2em] text-gold-shine">
      <span className="h-1.5 w-1.5 animate-pulse rounded-full" style={{ backgroundColor: GOLD }} />
      {children}
    </span>
  );
}

function faqSchema(faqs) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: { '@type': 'Answer', text: f.answer },
    })),
  };
}

const PAPER_BG = {
  backgroundColor: '#efece5',
  backgroundImage: `url(${optimizeSupabaseImage('https://ulfnzcniivkjtfaoxfmi.supabase.co/storage/v1/object/public/site-assets/images/disruptors-media/ui/backgrounds/main-bg.jpg', { width: 1600, height: 1600, quality: 70 })})`,
  backgroundSize: 'cover',
  backgroundPosition: 'center',
};

/**
 * Shared marketing page using the same charcoal, gold, type, and CTA language
 * as Work and ServicePagePro. Layout already supplies header and footer.
 */
export default function MarketingPage({
  title,
  description,
  path,
  eyebrow,
  headline,
  subhead,
  crumbs,
  serviceName,
  faqs = [],
  related = [],
  children,
  ctaTitle = 'Ready to talk through your market?',
  ctaBody = 'Book a free strategy session, request a proposal, or start with a marketing audit.',
  heroVideo,
  heroPoster,
}) {
  const [openFaq, setOpenFaq] = useState(null);
  const jsonLd = [
    breadcrumb(crumbs?.[crumbs.length - 1]?.name || title, path),
    ...(serviceName
      ? [{
          '@context': 'https://schema.org',
          '@type': 'Service',
          name: serviceName,
          description,
          provider: { '@type': 'Organization', name: 'Disruptors Media', url: 'https://disruptorsmedia.com' },
          areaServed: { '@type': 'Country', name: 'United States' },
          url: `https://disruptorsmedia.com${path}`,
        }]
      : []),
    ...(faqs.length ? [faqSchema(faqs)] : []),
  ];

  usePageMeta({ title, description, path, jsonLd });
  const serviceHero = heroForService(path);

  return (
    <div className="overflow-hidden bg-[#080a0d] font-sans text-[#fafafa]">
      <section className="relative overflow-hidden pt-[clamp(112px,14vw,152px)] pb-[clamp(40px,7vw,72px)]">
        {serviceHero ? (
          <div aria-hidden="true" className="absolute inset-0 z-0">
            <DecorativeHeroVideo
              src={serviceHero.src}
              poster={serviceHero.poster}
              className="h-full w-full object-cover opacity-[0.75] grayscale-[.3] contrast-105"
            />
            <div
              className="absolute inset-0"
              style={{ background: 'linear-gradient(180deg, rgba(8,10,13,.32) 0%, rgba(8,10,13,.68) 58%, #080a0d 100%)' }}
            />
          </div>
        ) : (
          (heroVideo || heroPoster) && <HeroBackground src={heroVideo} poster={heroPoster} />
        )}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-[0.35]" style={{ backgroundImage: 'radial-gradient(circle, rgba(255,255,255,.07) 1px, transparent 1px)', backgroundSize: '22px 22px' }} />
        <div aria-hidden="true" className="pointer-events-none absolute -left-16 top-10 h-80 w-80 rounded-full blur-3xl" style={{ background: 'radial-gradient(circle, rgba(191,149,63,.14) 0%, transparent 70%)' }} />
        <div className="relative z-10 mx-auto max-w-6xl px-[clamp(18px,5vw,24px)]">
          {crumbs?.length > 0 && (
            <nav aria-label="Breadcrumb" className="mb-6 font-mono text-[11px] uppercase tracking-[0.16em] text-white/70">
              {crumbs.map((c, i) => (
                <span key={c.path}>
                  {i > 0 && <span className="mx-2 text-white/25">/</span>}
                  {i === crumbs.length - 1 ? (
                    <span className="text-white/70">{c.name}</span>
                  ) : (
                    <Link to={c.path} className="hover:text-[#BF953F]">{c.name}</Link>
                  )}
                </span>
              ))}
            </nav>
          )}
          <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55 }} className="max-w-3xl">
            {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
            <h1 className="mt-5 text-[clamp(34px,6vw,64px)] font-bold leading-[1.02] tracking-tight text-[#fafafa]">
              {headline}
            </h1>
            {subhead && <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/80 sm:text-xl">{subhead}</p>}
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/book-strategy-session"
                className="rounded-[3px] bg-[#BF953F] px-7 py-3.5 text-center font-medium text-[#0b0b0c] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#AA771C]"
              >
                Book a strategy session
              </Link>
              <Link
                to="/free-proposal"
                className="rounded-[3px] border border-white/20 px-7 py-3.5 text-center font-medium text-white transition-colors hover:border-[#BF953F] hover:text-[#BF953F]"
              >
                Request a free proposal
              </Link>
            </div>
          </motion.div>
        </div>
        <div className="relative z-[2] mt-11 h-px w-full bg-gradient-to-r from-[#BF953F]/50 via-white/10 to-transparent" />
      </section>

      {children}

      {faqs.length > 0 && (
        <section className="py-[clamp(56px,9vw,110px)]">
          <div className="mx-auto max-w-6xl px-[clamp(18px,5vw,24px)]">
            <Eyebrow>Questions</Eyebrow>
            <h2 className="mt-3.5 text-[clamp(28px,4.4vw,54px)] font-bold tracking-tight">Frequently asked</h2>
            <div className="mt-9 border-t border-white/10">
              {faqs.map((faq, i) => {
                const isOpen = openFaq === i;
                return (
                  <div key={faq.question} className="border-b border-white/10">
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : i)}
                      aria-expanded={isOpen}
                      className="group flex w-full items-center justify-between gap-5 py-[22px] text-left"
                    >
                      <h3 className="text-[clamp(16px,2.2vw,22px)] font-bold tracking-tight text-[#fafafa] transition-colors group-hover:text-[#BF953F]">{faq.question}</h3>
                      <span className="flex-shrink-0 text-2xl leading-none text-[#BF953F] transition-transform duration-300" style={{ transform: isOpen ? 'rotate(45deg)' : 'none' }}>+</span>
                    </button>
                    <p className={`max-w-[46rem] pb-6 text-[15px] leading-relaxed text-white/70 ${isOpen ? '' : 'hidden'}`}>{faq.answer}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {related.length > 0 && (
        <section className="pb-[clamp(48px,8vw,90px)]">
          <div className="mx-auto max-w-6xl px-[clamp(18px,5vw,24px)]">
            <Eyebrow>Keep reading</Eyebrow>
            <h2 className="mt-3.5 text-[clamp(24px,3.2vw,34px)] font-bold tracking-tight">Related services and guides</h2>
            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3">
              {related.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  className="group flex flex-col rounded-[16px] border border-white/10 p-6 transition-colors hover:border-[#BF953F]/60 hover:bg-white/[0.02]"
                >
                  {item.kind && <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#BF953F]">{item.kind}</span>}
                  <span className="mt-2 text-lg font-bold tracking-tight text-[#fafafa] transition-colors group-hover:text-[#BF953F]">{item.label}</span>
                  {item.desc && <span className="mt-2 text-sm leading-relaxed text-white/60">{item.desc}</span>}
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="py-[clamp(56px,9vw,110px)] text-[#0b0b0c]" style={PAPER_BG}>
        <div className="mx-auto max-w-3xl px-[clamp(18px,5vw,24px)] text-center">
          <h2 className="text-[clamp(28px,4.4vw,44px)] font-bold tracking-tight">{ctaTitle}</h2>
          <p className="mt-4 text-black/65">{ctaBody}</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link to="/book-strategy-session" className="rounded-[3px] bg-[#BF953F] px-7 py-3.5 font-medium text-[#0b0b0c] hover:bg-[#AA771C]">
              Book a strategy session
            </Link>
            <Link to="/marketing-audit" className="rounded-[3px] border border-black/20 px-7 py-3.5 font-medium text-[#0b0b0c] hover:border-[#8a6a1f]" style={{ color: GOLD_DEEP }}>
              Free marketing audit
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

export function Section({ title, eyebrow, children, paper = false }) {
  return (
    <section
      className={paper
        ? 'py-[clamp(56px,9vw,110px)] text-[#0b0b0c]'
        : 'py-[clamp(40px,7vw,80px)]'}
      style={paper ? PAPER_BG : undefined}
    >
      <div className="mx-auto max-w-6xl px-[clamp(18px,5vw,24px)]">
        {eyebrow && (
          paper ? (
            <span className="font-mono text-xs uppercase tracking-[0.2em]" style={{ color: GOLD_DEEP }}>{eyebrow}</span>
          ) : (
            <Eyebrow>{eyebrow}</Eyebrow>
          )
        )}
        <h2 className={`mt-3.5 text-[clamp(24px,3.2vw,34px)] font-bold tracking-tight ${paper ? 'text-[#0b0b0c]' : 'text-[#fafafa]'}`}>{title}</h2>
        <div className={`mt-5 space-y-4 text-[15px] leading-relaxed ${paper ? 'text-black/70' : 'text-white/70'}`}>{children}</div>
      </div>
    </section>
  );
}

export function CardGrid({ items, paper = false }) {
  return (
    <div className="mt-6 grid gap-4 sm:grid-cols-2">
      {items.map((item) => (
        <div
          key={item.title}
          className={paper
            ? 'rounded-[16px] border border-black/10 bg-white/50 p-6'
            : 'rounded-[16px] border border-white/10 bg-[#0f0f14] p-6'}
        >
          <h3 className={`text-lg font-bold tracking-tight ${paper ? 'text-[#0b0b0c]' : 'text-white'}`}>{item.title}</h3>
          <p className={`mt-2 text-sm leading-relaxed ${paper ? 'text-black/60' : 'text-white/60'}`}>{item.body}</p>
        </div>
      ))}
    </div>
  );
}
