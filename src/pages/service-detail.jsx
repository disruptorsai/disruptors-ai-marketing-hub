import React, { lazy, Suspense } from 'react';
import { useParams } from 'react-router-dom';
import MarketingPage, { Section } from '@/components/marketing/MarketingPage';
import { EXTRA_SERVICE_BY_SLUG } from '@/data/extraServices';

import { heroForService } from '@/data/serviceHeroVideos';
import NotFound from './404.jsx';

const VideoProductionShowcase = lazy(() => import('@/components/solutions/VideoProductionShowcase'));

export default function ServiceDetail({ slug: slugProp }) {
  const params = useParams();
  const slug = slugProp || params.slug;
  const service = EXTRA_SERVICE_BY_SLUG[slug];
  if (!service) return <NotFound />;

  const hero = heroForService(service.path) || {};

  return (
    <MarketingPage
      title={service.seoTitle}
      description={service.seoDescription}
      path={service.path}
      eyebrow={service.eyebrow}
      headline={service.headline}
      subhead={service.subhead}
      crumbs={[
        { name: 'Home', path: '/' },
        { name: 'Services', path: '/solutions' },
        { name: service.name, path: service.path },
      ]}
      serviceName={service.name}
      heroVideo={hero.src}
      heroPoster={hero.poster}
      faqs={service.faqs}
      related={service.related}
    >
      {service.sections.map((section) => (
        <Section key={section.title} title={section.title}>
          {section.body.map((para) => (
            <p key={para}>{para}</p>
          ))}
          {slug === 'video-production' && section.title === 'What this work covers' ? (
            <Suspense fallback={<div className="min-h-[280px]" aria-hidden="true" />}>
              <VideoProductionShowcase />
            </Suspense>
          ) : null}
        </Section>
      ))}
    </MarketingPage>
  );
}
