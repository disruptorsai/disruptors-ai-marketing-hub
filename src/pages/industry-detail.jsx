import React from 'react';
import { Link, useParams } from 'react-router-dom';
import MarketingPage, { Section } from '@/components/marketing/MarketingPage';
import { INDUSTRY_BY_SLUG, INDUSTRY_RELATED, INDUSTRIES } from '@/data/industries';
import NotFound from './404.jsx';

export default function IndustryDetail({ slug: slugProp }) {
  const params = useParams();
  const slug = slugProp || params.slug;
  const industry = INDUSTRY_BY_SLUG[slug];
  if (!industry) return <NotFound />;

  const path = `/industries/${industry.slug}`;
  const others = INDUSTRIES.filter((item) => item.slug !== industry.slug).slice(0, 4);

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
      faqs={industry.faqs}
      related={[
        ...INDUSTRY_RELATED,
        { kind: 'Work', label: industry.proof.label, to: industry.proof.to, desc: industry.proof.body },
        ...others.map((item) => ({ kind: 'Industry', label: item.name, to: `/industries/${item.slug}`, desc: item.menuDesc })),
      ]}
    >
      <Section title={`Why ${industry.name.toLowerCase()} companies choose this work`}>
        <div className="grid gap-4 sm:grid-cols-2">
          {industry.pairs.map((card) => (
            <div key={card.problem} className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
              <h3 className="text-lg font-bold text-white">{card.problem}</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/60">{card.solution}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section title={`What we build for ${industry.name.toLowerCase()} companies`}>
        <ul className="space-y-3">
          {industry.deliverables.map((item) => (
            <li key={item} className="flex gap-3 rounded-xl border border-white/10 px-4 py-3 text-sm text-white/75">
              <span className="text-[#BF953F]">✓</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </Section>

      <Section title="What is different in this market">
        {industry.landscape.map((para) => (
          <p key={para}>{para}</p>
        ))}
      </Section>

      <Section title="Verified Disruptors proof">
        <p>{industry.proof.body}</p>
        <p>
          <Link to={industry.proof.to} className="text-[#BF953F] underline underline-offset-4">{industry.proof.label}</Link>
          {' · '}
          <Link to="/work" className="text-[#BF953F] underline underline-offset-4">Our Work</Link>
          {' · '}
          <Link to="/service-areas" className="text-[#BF953F] underline underline-offset-4">Service areas</Link>
        </p>
      </Section>
    </MarketingPage>
  );
}
