import React from 'react';
import RelatedLinksGrid from '@/components/shared/RelatedLinksGrid';

const LINKS = [
  { to: '/blog', label: 'Blog', desc: 'Marketing and AI articles from the team.' },
  { to: '/tools', label: 'Free tools', desc: 'SEO and AI search tools with no signup.' },
  { to: '/podcast', label: 'Podcast', desc: 'Conversations on AI, marketing, and building businesses that win in search.' },
  { to: '/videos', label: 'Videos', desc: 'Long-form videos and Shorts on AI marketing, leads, and content systems.' },
  { to: '/reviews', label: 'Reviews', desc: 'Client video testimonials and Google reviews.' },
];

export default function HomeResourcesStrip() {
  return (
    <RelatedLinksGrid
      id="home-resources"
      title="Resources"
      items={LINKS}
    />
  );
}
