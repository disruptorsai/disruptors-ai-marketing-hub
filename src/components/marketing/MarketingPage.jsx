import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { usePageMeta, breadcrumb } from '@/hooks/usePageMeta';

const GOLD = '#BF953F';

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

/**
 * Shared charcoal + gold marketing page used by industry, problem, process,
 * careers, and related landing pages. Layout already supplies header and footer.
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

  return (
    <div className="bg-[#080a0d] text-white">
      <section className="relative overflow-hidden pt-[clamp(96px,16vw,150px)] pb-[clamp(40px,7vw,72px)]">
        <div aria-hidden="true" className="pointer-events-none absolute -left-16 top-10 h-80 w-80 rounded-full blur-3xl" style={{ background: 'radial-gradient(circle, rgba(191,149,63,.16) 0%, transparent 70%)' }} />
        <div className="relative z-10 mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          {crumbs?.length > 0 && (
            <nav aria-label="Breadcrumb" className="mb-6 font-mono text-[11px] uppercase tracking-[0.16em] text-white/40">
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
          <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55 }}>
            {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
            <h1 className="mt-5 text-[clamp(34px,6vw,64px)] font-bold leading-[1.02] tracking-tight text-[#fafafa]">
              {headline}
            </h1>
            {subhead && <p className="mt-6 max-w-3xl text-lg leading-relaxed text-white/65 sm:text-xl">{subhead}</p>}
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/book-strategy-session"
                className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#BF953F] px-6 py-3 text-sm font-semibold text-black hover:bg-[#d4af37]"
              >
                Book a strategy session <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/free-proposal"
                className="inline-flex min-h-[48px] items-center rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-white hover:border-[#BF953F]/70"
              >
                Request a free proposal
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      <div className="mx-auto max-w-5xl px-4 pb-8 sm:px-6 lg:px-8">{children}</div>

      {faqs.length > 0 && (
        <section className="border-t border-white/10 py-16">
          <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
            <Eyebrow>Questions</Eyebrow>
            <h2 className="mt-4 text-3xl font-bold tracking-tight">Frequently asked</h2>
            <div className="mt-8 space-y-3">
              {faqs.map((faq, i) => (
                <div key={faq.question} className="rounded-2xl border border-white/10 bg-white/[0.03]">
                  <button
                    type="button"
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-semibold"
                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                    aria-expanded={openFaq === i}
                  >
                    {faq.question}
                    <span className="text-[#BF953F]">{openFaq === i ? '–' : '+'}</span>
                  </button>
                  <p className={`px-5 pb-5 text-sm leading-relaxed text-white/65 ${openFaq === i ? '' : 'hidden'}`}>{faq.answer}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {related.length > 0 && (
        <section className="border-t border-white/10 py-16">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-bold tracking-tight">Related pages</h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  className="rounded-2xl border border-white/10 p-5 transition-colors hover:border-[#BF953F]/60"
                >
                  {item.kind && <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#BF953F]">{item.kind}</span>}
                  <span className="mt-2 block text-lg font-bold">{item.label}</span>
                  {item.desc && <span className="mt-2 block text-sm text-white/55">{item.desc}</span>}
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="border-t border-white/10 py-16">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
          <h2 className="text-3xl font-bold tracking-tight">{ctaTitle}</h2>
          <p className="mt-4 text-white/60">{ctaBody}</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link to="/book-strategy-session" className="inline-flex min-h-[48px] items-center rounded-full bg-[#BF953F] px-6 py-3 text-sm font-semibold text-black">
              Book a strategy session
            </Link>
            <Link to="/marketing-audit" className="inline-flex min-h-[48px] items-center rounded-full border border-white/20 px-6 py-3 text-sm font-semibold">
              Free marketing audit
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

export function Section({ title, children }) {
  return (
    <section className="border-t border-white/10 py-12">
      <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">{title}</h2>
      <div className="mt-5 space-y-4 text-base leading-relaxed text-white/70">{children}</div>
    </section>
  );
}

export function CardGrid({ items }) {
  return (
    <div className="mt-6 grid gap-4 sm:grid-cols-2">
      {items.map((item) => (
        <div key={item.title} className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
          <h3 className="text-lg font-bold text-white">{item.title}</h3>
          <p className="mt-2 text-sm leading-relaxed text-white/60">{item.body}</p>
        </div>
      ))}
    </div>
  );
}
