import React from 'react';
import { Link, Navigate, useLocation } from 'react-router-dom';
import { ArrowRight, Printer } from 'lucide-react';
import { usePageMeta } from '@/hooks/usePageMeta';
import { FREE_CHECKLISTS, checklistBySlug } from '@/data/freeChecklists';

const SITE_URL = 'https://disruptorsmedia.com';

export default function FreeResourceDetail() {
  const { pathname } = useLocation();
  const slug = pathname.replace(/\/+$/, '').split('/').pop();
  const checklist = checklistBySlug(slug);

  if (!checklist) {
    return <Navigate to="/free-resources" replace />;
  }

  return <ChecklistPage checklist={checklist} />;
}

function ChecklistPage({ checklist }) {
  const path = `/free-resources/${checklist.slug}`;
  usePageMeta({
    title: checklist.metaTitle,
    description: checklist.metaDescription,
    path,
    jsonLd: [
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Free Resources', item: `${SITE_URL}/free-resources` },
          { '@type': 'ListItem', position: 3, name: checklist.title, item: `${SITE_URL}${path}` },
        ],
      },
      {
        '@context': 'https://schema.org',
        '@type': 'HowTo',
        name: checklist.title,
        description: checklist.description,
        step: checklist.items.map((item, i) => ({
          '@type': 'HowToStep',
          position: i + 1,
          text: item,
        })),
      },
    ],
  });

  return (
    <div className="overflow-x-hidden bg-[#080a0d] text-[#fafafa] print:bg-white print:text-black">
      <article className="mx-auto max-w-3xl px-4 pb-20 pt-[clamp(112px,14vw,152px)] sm:px-6">
        <nav aria-label="Breadcrumb" className="mb-6 font-mono text-[11px] uppercase tracking-[0.16em] text-white/70 print:text-black/70">
          <Link to="/" className="hover:text-[#BF953F]">Home</Link>
          <span className="mx-2 text-white/25">/</span>
          <Link to="/free-resources" className="hover:text-[#BF953F]">Free Resources</Link>
          <span className="mx-2 text-white/25">/</span>
          <span>{checklist.title}</span>
        </nav>

        <p className="font-mono text-xs uppercase tracking-[0.2em] text-gold-shine print:text-[#7d611c]">Free checklist</p>
        <h1 className="mt-4 text-[clamp(30px,5vw,48px)] font-bold leading-[1.08] tracking-tight">{checklist.title}</h1>
        <p className="mt-5 text-lg leading-relaxed text-white/80 print:text-black/80">{checklist.description}</p>
        <p className="mt-4 text-base leading-relaxed text-white/70 print:text-black/70">{checklist.intro}</p>

        <div className="mt-8 flex flex-wrap gap-3 print:hidden">
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-[3px] border border-[#BF953F] px-5 py-3 font-medium text-gold-shine hover:bg-[#BF953F]/10"
          >
            <Printer className="h-4 w-4" aria-hidden="true" />
            Print this checklist
          </button>
          <a
            href={`/free-resources/${checklist.slug}.txt`}
            className="inline-flex min-h-[44px] items-center rounded-[3px] border border-white/20 px-5 py-3 font-medium text-white/85 hover:border-[#BF953F]/60"
          >
            Download plain text
          </a>
        </div>

        <section className="mt-10 rounded-2xl border border-[#BF953F]/30 bg-[#0f0f14] p-6 sm:p-8 print:border-black/20 print:bg-white">
          <h2 className="text-xl font-semibold">Checklist</h2>
          <ol className="mt-6 space-y-4">
            {checklist.items.map((item, index) => (
              <li key={item} className="flex gap-4">
                <span className="mt-0.5 flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full border border-[#BF953F]/50 font-mono text-sm text-[#BF953F] print:border-black/30 print:text-black">
                  {index + 1}
                </span>
                <span className="pt-1 leading-relaxed text-white/90 print:text-black">{item}</span>
              </li>
            ))}
          </ol>
        </section>

        <section className="mt-10 rounded-2xl border border-white/10 bg-[#0f0f14] p-6 sm:p-8 print:hidden">
          <h2 className="text-2xl font-semibold">Want this applied to your site?</h2>
          <p className="mt-3 text-white/75">
            Book a free strategy call and we will walk through the checklist against your market, pages, and follow-up.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              to="/free-proposal"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-[3px] bg-[#BF953F] px-6 py-3 font-medium text-[#0b0b0c] hover:bg-[#AA771C]"
            >
              Book a free strategy call
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              to="/marketing-audit"
              className="inline-flex min-h-[44px] items-center rounded-[3px] border border-[#BF953F] px-6 py-3 font-medium text-gold-shine hover:bg-[#BF953F]/10"
            >
              Run the free AI SEO audit
            </Link>
          </div>
        </section>

        <p className="mt-10 text-sm text-white/60 print:text-black/60">
          More checklists:{' '}
          {FREE_CHECKLISTS.filter((item) => item.slug !== checklist.slug).map((item, i, arr) => (
            <span key={item.slug}>
              <Link to={`/free-resources/${item.slug}`} className="text-[#BF953F] underline underline-offset-4">
                {item.title}
              </Link>
              {i < arr.length - 1 ? ', ' : '.'}
            </span>
          ))}
        </p>
      </article>
    </div>
  );
}
