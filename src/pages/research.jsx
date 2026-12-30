import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { usePageMeta } from '@/hooks/usePageMeta';
import { SITE_URL, ORG_ID, DARK_BG, GOLD, breadcrumbTrail, Crumbs, Eyebrow } from '@/components/shared/SeoPageParts';
import { RESEARCH_REPORTS } from '@/data/researchReports';

export default function ResearchHub() {
  usePageMeta({
    title: 'Marketing Research Reports | Disruptors Media',
    description:
      'Public research reports from Disruptors Media, starting with sourced AI search and local marketing statistics for service businesses.',
    path: '/research',
    jsonLd: [
      {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        '@id': `${SITE_URL}/research`,
        name: 'Disruptors Media Research',
        url: `${SITE_URL}/research`,
        about: { '@id': ORG_ID },
        mainEntity: {
          '@type': 'ItemList',
          numberOfItems: RESEARCH_REPORTS.length,
          itemListElement: RESEARCH_REPORTS.map((report, index) => ({
            '@type': 'ListItem',
            position: index + 1,
            name: report.title,
            url: `${SITE_URL}${report.path}`,
          })),
        },
      },
      breadcrumbTrail([{ name: 'Research', path: '/research' }]),
    ],
  });

  return (
    <div className="overflow-hidden font-sans text-[#fafafa]" style={{ backgroundColor: DARK_BG }}>
      <section className="relative pt-[clamp(112px,14vw,152px)] pb-[clamp(40px,6vw,64px)]">
        <div className="relative mx-auto max-w-6xl px-[clamp(18px,5vw,24px)]">
          <div aria-hidden="true" className="pointer-events-none absolute -left-12 -top-12 h-60 w-60 rounded-full bg-[#BF953F]/[0.12] blur-[60px]" />
          <Crumbs trail={[{ name: 'Research', path: '/research' }]} />
          <div className="mt-6">
            <Eyebrow>Research</Eyebrow>
          </div>
          <h1 className="mt-4 max-w-[16ch] text-[clamp(34px,6.6vw,72px)] font-bold leading-[1.05] tracking-tight">
            Reports you can <em className="text-gold-shine italic font-normal inline-block pr-[0.08em] -mr-[0.08em]">cite</em>.
          </h1>
          <p className="mt-[18px] max-w-[40rem] text-[clamp(16px,2.2vw,19px)] leading-relaxed text-white/80">
            This hub collects sourced marketing statistics for service businesses. Each report names the original publisher, year, and link. None of these pages present Disruptors client results as industry data.
          </p>
        </div>
      </section>

      <section className="pb-[clamp(64px,10vw,120px)]">
        <div className="mx-auto max-w-6xl px-[clamp(18px,5vw,24px)]">
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {RESEARCH_REPORTS.map((report) => (
              <article
                key={report.slug}
                className="flex flex-col rounded-2xl border border-white/10 bg-[#0f0f14] p-6 sm:p-8"
              >
                <p className="font-mono text-[11px] uppercase tracking-[0.16em]" style={{ color: GOLD }}>
                  {report.dateLabel}
                </p>
                <h2 className="mt-3 text-[clamp(22px,3vw,30px)] font-bold leading-tight tracking-tight">
                  {report.title}
                </h2>
                <p className="mt-4 flex-1 text-[16px] leading-relaxed text-white/75">{report.summary}</p>
                <Link
                  to={report.path}
                  className="mt-6 inline-flex min-h-[44px] items-center gap-2 font-medium text-[#BF953F] hover:text-[#FCF6BA]"
                >
                  Read the report
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
