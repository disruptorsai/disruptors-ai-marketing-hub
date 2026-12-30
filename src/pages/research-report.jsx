import { Link, Navigate, useLocation } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { usePageMeta } from '@/hooks/usePageMeta';
import { faqSchema } from '@/components/shared/SeoPageParts';
import {
  FLAGSHIP_PATH,
  FLAGSHIP_SLUG,
  REPORT_FAQS,
  REPORT_NOTES,
  REPORT_SECTIONS,
  RESEARCH_ACCESSED,
  RESEARCH_ACCESSED_ISO,
  SOURCE_LINKS,
  STAT_COUNT,
  reportBySlug,
} from '@/data/researchReports';

const SITE_URL = 'https://disruptorsmedia.com';

export default function ResearchReport() {
  const { pathname } = useLocation();
  const slug = pathname.replace(/\/+$/, '').split('/').pop();
  const report = reportBySlug(slug);

  if (!report || slug !== FLAGSHIP_SLUG) {
    return <Navigate to="/research" replace />;
  }

  return <FlagshipReport report={report} />;
}

function FlagshipReport({ report }) {
  const pageUrl = `${SITE_URL}${FLAGSHIP_PATH}`;
  const citation = `Disruptors Media. "${report.title}." ${report.dateLabel}. ${pageUrl}`;

  usePageMeta({
    title: 'AI Search and Local Marketing Stats 2027 | Disruptors',
    description:
      'Sourced 2027 statistics on AI search, local SEO, reviews, paid ads, lead follow-up, and mobile websites for service businesses.',
    path: FLAGSHIP_PATH,
    type: 'article',
    article: {
      publishedTime: RESEARCH_ACCESSED_ISO,
      modifiedTime: RESEARCH_ACCESSED_ISO,
      section: 'Research',
    },
    jsonLd: [
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Research', item: `${SITE_URL}/research` },
          { '@type': 'ListItem', position: 3, name: report.title, item: pageUrl },
        ],
      },
      {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: report.title,
        description: report.summary,
        datePublished: RESEARCH_ACCESSED_ISO,
        dateModified: RESEARCH_ACCESSED_ISO,
        author: { '@type': 'Organization', name: 'Disruptors Media', url: SITE_URL },
        publisher: { '@type': 'Organization', name: 'Disruptors Media', url: SITE_URL },
        url: pageUrl,
        mainEntityOfPage: pageUrl,
      },
      {
        '@context': 'https://schema.org',
        '@type': 'Dataset',
        name: report.title,
        description: `${STAT_COUNT} published statistics on AI search and local marketing for service businesses, compiled from public sources.`,
        url: pageUrl,
        creator: { '@type': 'Organization', name: 'Disruptors Media', url: SITE_URL },
        dateModified: RESEARCH_ACCESSED_ISO,
        license: `${SITE_URL}/terms`,
        isBasedOn: SOURCE_LINKS.map((source) => source.url),
      },
      faqSchema(REPORT_FAQS),
    ],
  });

  return (
    <div className="overflow-x-hidden bg-[#080a0d] text-[#fafafa]">
      <article className="mx-auto max-w-3xl px-4 pb-20 pt-[clamp(112px,14vw,152px)] sm:px-6">
        <nav aria-label="Breadcrumb" className="mb-6 font-mono text-[11px] uppercase tracking-[0.16em] text-white/70">
          <Link to="/" className="hover:text-[#BF953F]">Home</Link>
          <span className="mx-2 text-white/25">/</span>
          <Link to="/research" className="hover:text-[#BF953F]">Research</Link>
          <span className="mx-2 text-white/25">/</span>
          <span>2027 statistics</span>
        </nav>

        <p className="font-mono text-xs uppercase tracking-[0.2em] text-gold-shine">Research report</p>
        <h1 className="mt-4 text-[clamp(30px,5vw,48px)] font-bold leading-[1.08] tracking-tight">
          {report.title}
        </h1>
        <p className="mt-4 font-mono text-sm text-white/60">Published {report.dateLabel}. Sources accessed {RESEARCH_ACCESSED}.</p>
        <p className="mt-5 text-lg leading-relaxed text-white/80">
          This report gathers {STAT_COUNT} statistics that service business owners can use when they plan search, reviews, ads, follow-up, and their website. Every figure is quoted from a public page. Disruptors Media compiled the list. We did not run these studies, and none of the numbers are Disruptors client results.
        </p>
        <p className="mt-4 text-base leading-relaxed text-white/70">
          If a source page no longer shows the same figure, treat the original publisher as the authority and check the link. Older Google mobile findings are included only when a current Google page still states the number, and the study year is labeled.
        </p>

        <nav aria-label="Table of contents" className="mt-10 rounded-2xl border border-[#BF953F]/30 bg-[#0f0f14] p-6">
          <h2 className="text-lg font-semibold">Table of contents</h2>
          <ol className="mt-4 list-decimal space-y-2 pl-5 text-[15px] leading-relaxed text-white/80">
            {REPORT_SECTIONS.map((section) => (
              <li key={section.id}>
                <a href={`#${section.id}`} className="text-[#BF953F] underline-offset-4 hover:underline">
                  {section.title}
                </a>
              </li>
            ))}
            <li>
              <a href="#cite" className="text-[#BF953F] underline-offset-4 hover:underline">
                Embed or cite this report
              </a>
            </li>
            <li>
              <a href="#faq" className="text-[#BF953F] underline-offset-4 hover:underline">
                Questions
              </a>
            </li>
          </ol>
        </nav>

        {REPORT_SECTIONS.map((section) => (
          <section key={section.id} id={section.id} className="mt-14 scroll-mt-28">
            <h2 className="text-[clamp(24px,3.4vw,34px)] font-bold tracking-tight">{section.title}</h2>
            <ol className="mt-6 space-y-5">
              {section.stats.map((stat) => (
                <li key={stat.text} className="rounded-2xl border border-white/10 bg-[#0f0f14] p-5 sm:p-6">
                  <p className="font-mono text-2xl font-semibold text-[#BF953F]">{stat.figure}</p>
                  <p className="mt-3 text-[16px] leading-relaxed text-white/85">{stat.text}</p>
                  <p className="mt-3 text-sm leading-relaxed text-white/60">
                    Source:{' '}
                    <a
                      href={stat.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#BF953F] underline underline-offset-4"
                    >
                      {stat.sourceName}, {stat.sourceYear}
                    </a>
                  </p>
                </li>
              ))}
            </ol>
            <div className="mt-6 rounded-2xl border border-[#BF953F]/25 bg-[#BF953F]/[0.06] p-5">
              <h3 className="font-semibold text-[#FCF6BA]">How to use these stats</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-white/80">{section.takeaway}</p>
            </div>
          </section>
        ))}

        <section className="mt-14">
          <h2 className="text-[clamp(24px,3.4vw,34px)] font-bold tracking-tight">Notes on related findings</h2>
          <ul className="mt-5 list-disc space-y-3 pl-5 text-[16px] leading-relaxed text-white/80">
            {REPORT_NOTES.map((note) => (
              <li key={note}>{note}</li>
            ))}
          </ul>
          <p className="mt-4 text-sm leading-relaxed text-white/60">
            Local ranking factors:{' '}
            <a
              href="https://support.google.com/business/answer/7091?hl=en"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#BF953F] underline underline-offset-4"
            >
              Google Business Profile Help
            </a>
            . AI fact-checking:{' '}
            <a
              href="https://www.brightlocal.com/research/lcrs-ai-trust/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#BF953F] underline underline-offset-4"
            >
              BrightLocal, 2026
            </a>
            .
          </p>
        </section>

        <section id="cite" className="mt-14 scroll-mt-28 rounded-2xl border border-[#BF953F]/30 bg-[#0f0f14] p-6 sm:p-8">
          <h2 className="text-xl font-semibold">Embed or cite this report</h2>
          <p className="mt-3 text-[16px] leading-relaxed text-white/80">
            You may quote these figures if you link to this page and keep the original source next to the number. Suggested citation:
          </p>
          <p className="mt-4 rounded-xl border border-white/10 bg-black/30 p-4 font-mono text-sm leading-relaxed text-white/85">
            {citation}
          </p>
          <p className="mt-4 text-sm leading-relaxed text-white/65">
            Suggested HTML link:{' '}
            <code className="break-all text-[#FCF6BA]">{`<a href="${pageUrl}">${report.title}</a>`}</code>
          </p>
        </section>

        <section id="faq" className="mt-14 scroll-mt-28">
          <h2 className="text-[clamp(24px,3.4vw,34px)] font-bold tracking-tight">Questions</h2>
          <div className="mt-6 space-y-4">
            {REPORT_FAQS.map((faq) => (
              <div key={faq.question} className="rounded-2xl border border-white/10 bg-[#0f0f14] p-5">
                <h3 className="font-semibold">{faq.question}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-white/75">{faq.answer}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-14 rounded-2xl border border-white/10 bg-[#0f0f14] p-6 sm:p-8">
          <h2 className="text-xl font-semibold">Want a read on your own search and follow-up?</h2>
          <p className="mt-3 text-[16px] leading-relaxed text-white/75">
            If these figures raise questions about your listings, reviews, ads, or reply time, we can look at the public picture of your business and talk through next steps.
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <Link
              to="/free-proposal"
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-sm bg-gradient-to-r from-[#BF953F] via-[#FCF6BA] to-[#B38728] px-5 py-3 font-semibold text-black"
            >
              Book a free strategy call
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              to="/marketing-audit"
              className="inline-flex min-h-[44px] items-center justify-center rounded-sm border border-[#BF953F] px-5 py-3 font-medium text-gold-shine hover:bg-[#BF953F]/10"
            >
              Run a marketing audit
            </Link>
          </div>
        </section>
      </article>
    </div>
  );
}
