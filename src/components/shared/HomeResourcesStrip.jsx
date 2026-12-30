import React from 'react';
import RelatedLinksGrid from '@/components/shared/RelatedLinksGrid';

const LINKS = [
  { to: '/blog', label: 'Blog', desc: 'Marketing and AI articles from the team.' },
  { to: '/tools', label: 'Free tools', desc: 'SEO and AI search tools with no signup.' },
  { to: '/podcast', label: 'Podcast', desc: 'Conversations on AI, marketing, and building businesses that win in search.' },
  { to: '/videos', label: 'Videos', desc: 'Long-form videos and Shorts on AI marketing, leads, and content systems.' },
  { to: '/reviews', label: 'Reviews', desc: 'Client video testimonials and Google reviews.' },
  { to: '/glossary/marketing-strategy', label: 'how to build a marketing strategy', desc: 'A one-page plan for customers, offer, channels and measurement.' },
  { to: '/glossary/how-to-rank-in-chatgpt', label: 'how to rank in ChatGPT', desc: 'Steps to get a service business named and linked in ChatGPT.' },
  { to: '/glossary/database-reactivation', label: 'database reactivation campaigns', desc: 'How to win back old leads and past customers already in the CRM.' },
  { to: '/solutions-fractional-caio', label: 'fractional Chief AI Officer', desc: 'Part-time senior AI leadership that installs systems the business owns.' },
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
