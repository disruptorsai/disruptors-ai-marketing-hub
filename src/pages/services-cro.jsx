import React from 'react';
import ServicePagePro from '../components/solutions/ServicePagePro';

const service = {
  title: 'Conversion Rate Optimization',
  seoTitle: 'Conversion Rate Optimization Services | Disruptors Media',
  seoDescription:
    'Conversion rate optimization for service businesses: landing pages, CTAs, forms, speed, and follow-up so more visits become calls and booked jobs.',
  eyebrow: 'CRO',
  headline: 'Conversion rate optimization that turns visits into leads.',
  headlineAccent: 'leads',
  heroImage: '/site-assets/videos/dmsite/services/heroes-2026-12-28/services-conversion-rate-optimization.webp',
  heroVideo: '/site-assets/videos/dmsite/services/heroes-2026-12-28/services-conversion-rate-optimization.mp4',
  ogImage: 'https://ulfnzcniivkjtfaoxfmi.supabase.co/storage/v1/object/public/site-assets/videos/v1/dmsite/services/seo-geo.jpg',
  subhead:
    'Conversion rate optimization finds the leaks between a visit and a call, form, or booked job. We fix the pages, offers, and follow-up that decide whether traffic becomes pipeline.',
  chips: ['Landing pages', 'CTAs', 'Forms', 'Mobile', 'Speed', 'Follow-up'],
  platform: {
    label: 'The work',
    title: 'Fix the path, then measure the lead.',
    body: 'CRO is not a button-color contest. For home service and construction companies, the path is usually search or ads to a service page to a call or estimate request. We inspect that path and change what blocks the lead.',
    features: [
      { num: '01', title: 'Page and offer review', desc: 'We look at the pages that already get traffic and the action each page asks for.', viz: 'terminal' },
      { num: '02', title: 'Friction removal', desc: 'Forms, tap-to-call, proof, and mobile layout get tightened so the next step is obvious.', viz: 'routing' },
    ],
    mini: [
      { icon: 'visible', title: 'Clear CTAs', desc: 'Call, book, or request an estimate.' },
      { icon: 'intent', title: 'Message match', desc: 'The page matches the search or ad.' },
      { icon: 'compound', title: 'Measured leads', desc: 'Calls and forms, not vanity clicks.' },
      { icon: 'own', title: 'You Own It', desc: 'Changes live on your site.' },
    ],
  },
  outcomes: [
    { icon: 'visible', title: 'More leads from current traffic', desc: 'Improve the pages you already pay to fill before buying more visits.' },
    { icon: 'intent', title: 'Better-fit inquiries', desc: 'Clear services and CTAs attract people who want the work you sell.' },
    { icon: 'compound', title: 'A site that keeps converting', desc: 'Tracking and iteration keep the path honest after launch.' },
  ],
  process: [
    { title: 'Audit the path', description: 'Landing pages, CTAs, forms, speed, and what happens after a lead arrives.' },
    { title: 'Prioritize leaks', description: 'Fix the few issues that block calls and forms first.' },
    { title: 'Ship and measure', description: 'Change the live pages and watch calls, forms, and booked conversations.' },
    { title: 'Iterate', description: 'Keep the winners and drop changes that do not move leads.' },
  ],
  faqs: [
    { question: 'What is conversion rate optimization?', answer: 'CRO is the work of turning a higher share of website visitors into a desired action, such as a call, form, or booking. It uses page changes, clearer offers, and measurement.' },
    { question: 'Do you only change the website?', answer: 'The website is the core. Follow-up matters too: a form that sits unanswered is still a lost lead.' },
    { question: 'Is CRO only for large traffic sites?', answer: 'No. Service businesses with modest traffic still lose jobs when the mobile page is slow or the phone number is hard to tap.' },
    { question: 'How do we start?', answer: 'Book a free strategy call or request a proposal. We review the current path from visit to lead before recommending a rebuild.' },
  ],
  related: {
    links: [
      { kind: 'Page', label: 'Traffic not converting', to: '/website-traffic-not-converting', desc: 'When visits arrive and leads do not.' },
      { kind: 'Service', label: 'Lead generation', to: '/solutions-lead-generation', desc: 'Search, ads, and follow-up for booked jobs and calls.' },
      { kind: 'Offer', label: 'Free proposal', to: '/free-proposal', desc: 'Request a proposal for CRO and related work.' },
    ],
  },
};

export default function ConversionRateOptimization() {
  return <ServicePagePro service={service} />;
}
