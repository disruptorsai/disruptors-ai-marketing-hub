import React from 'react';
import { useLocation } from 'react-router-dom';
import MarketingPage, { Section } from '@/components/marketing/MarketingPage';
import { PROBLEM_BY_PATH } from '@/data/problemPages';
import NotFound from './404.jsx';

export default function ProblemPage() {
  const { pathname } = useLocation();
  const page = PROBLEM_BY_PATH[pathname];
  if (!page) return <NotFound />;

  return (
    <MarketingPage
      title={page.seoTitle}
      description={page.seoDescription}
      path={page.path}
      eyebrow={page.eyebrow}
      headline={page.headline}
      subhead={page.subhead}
      crumbs={[{ name: 'Home', path: '/' }, { name: page.headline, path: page.path }]}
      faqs={page.faqs}
      related={page.related}
    >
      {page.sections.map((section) => (
        <Section key={section.title} title={section.title}>
          {section.body.map((para) => (
            <p key={para}>{para}</p>
          ))}
        </Section>
      ))}
    </MarketingPage>
  );
}
