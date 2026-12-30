import React from 'react';
import { Link, useParams } from 'react-router-dom';
import MarketingPage, { Section } from '@/components/marketing/MarketingPage';
import { INDUSTRY_BY_SLUG, INDUSTRY_RELATED, INDUSTRIES } from '@/data/industries';
import { heroForIndustry } from '@/data/heroVideos';
import NotFound from './404.jsx';

const INDUSTRY_KEEP_CASE = /^(HVAC|B2B|SaaS|SEO|AI|CRM|GBP|CAIO|CMO|AEO|GEO)$/;

/** Lowercase an industry name for mid-sentence use, keeping acronyms like HVAC, B2B, and SaaS. */
export function industryNameInSentence(name) {
  return String(name || '').replace(/[A-Za-z0-9]+/g, (word) => {
    if (word === 'SaaS' || word.toUpperCase() === 'SAAS') return 'SaaS';
    if (INDUSTRY_KEEP_CASE.test(word) || /^[A-Z0-9]{2,}$/.test(word)) return word;
    return word.toLowerCase();
  });
}

export default function IndustryDetail({ slug: slugProp }) {
  const params = useParams();
  const slug = slugProp || params.slug;
  const industry = INDUSTRY_BY_SLUG[slug];
  if (!industry) return <NotFound />;

  const path = `/industries/${industry.slug}`;
  const others = INDUSTRIES.filter((item) => item.slug !== industry.slug).slice(0, 4);
  const hero = heroForIndustry(industry.slug);
  const industryLabel = industryNameInSentence(industry.name);

  return (
    <MarketingPage
      title={industry.seoTitle}
      description={industry.seoDescription}
      path={path}
      eyebrow={industry.eyebrow}
      headline={industry.headline}
      subhead={industry.subhead}
      crumbs={[
        { name: 'Home', path: '/' },
        { name: 'Industries', path: '/industries' },
        { name: industry.name, path },
      ]}
      serviceName={`${industry.name} marketing`}
      heroVideo={hero.src}
      heroPoster={hero.poster}
      faqs={industry.faqs}
      related={[
        ...INDUSTRY_RELATED,
        { kind: 'Work', label: industry.proof.label, to: industry.proof.to, desc: industry.proof.body },
        ...others.map((item) => ({ kind: 'Industry', label: item.name, to: `/industries/${item.slug}`, desc: item.menuDesc })),
      ]}
    >
      <Section eyebrow="01 · Fit" title={`Where ${industryLabel} marketing usually stalls`}>
        <div className="grid gap-4 sm:grid-cols-2">
          {industry.pairs.map((card) => (
            <div key={card.problem} className="rounded-[16px] border border-white/10 bg-[#0f0f14] p-6">
              <h3 className="text-lg font-bold tracking-tight text-white">{card.problem}</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/60">{card.solution}</p>
            </div>
          ))}
        </div>
      </Section>

      {industry.howWeGetLeads?.length ? (
        <Section eyebrow="02 · Leads" title="How we get you leads">
          {industry.howWeGetLeads.map((para) => (
            <p key={para}>{para}</p>
          ))}
        </Section>
      ) : null}

      <Section eyebrow="03 · Deliverables" title={`What we build for ${industryLabel} companies`}>
        <p>
          Paid advertising and SEO come first. Those are the channels that put {industryLabel} companies in front of people who are ready to call, book, or request an estimate. Website, tracking, and follow-up work sit after that so the leads get answered.
        </p>
        <div className="mt-2 border-t border-white/10">
          {industry.deliverables.map((item, i) => (
            <div key={item} className="grid grid-cols-12 items-baseline gap-x-4 gap-y-2 border-b border-white/10 py-5">
              <div className="col-span-12 font-mono text-sm text-[#BF953F] sm:col-span-2">{String(i + 1).padStart(2, '0')}</div>
              <p className="col-span-12 text-[15px] text-white/70 sm:col-span-10">{item}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section paper eyebrow="04 · Market" title="How this industry buys and searches">
        {industry.landscape.map((para) => (
          <p key={para}>{para}</p>
        ))}
      </Section>

      <Section eyebrow="05 · Proof" title="Verified Disruptors work">
        <p>{industry.proof.body}</p>
        <p>
          <Link to={industry.proof.to} className="text-[#BF953F] underline underline-offset-4">{industry.proof.label}</Link>
          {' · '}
          <Link to="/work" className="text-[#BF953F] underline underline-offset-4">Our Work</Link>
          {' · '}
          <Link to="/service-areas" className="text-[#BF953F] underline underline-offset-4">Service areas</Link>
        </p>
      </Section>

      <Section eyebrow="Other service businesses" title="We help all service-based businesses">
        <p>
          This page covers {industryLabel}. Disruptors Media also works with other service businesses, including professional services, clinics, and local or B2B service companies that need paid advertising, SEO, websites, lead generation, and follow-up.
        </p>
        <p>
          <Link to="/industries" className="text-[#BF953F] underline underline-offset-4">See all industries</Link>
          {' · '}
          <Link to="/free-proposal?help=seo-local" className="text-[#BF953F] underline underline-offset-4">Book a free strategy call</Link>
        </p>
      </Section>
    </MarketingPage>
  );
}
