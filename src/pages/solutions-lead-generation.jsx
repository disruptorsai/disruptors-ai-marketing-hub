import React from 'react';
import ServicePagePro from '../components/solutions/ServicePagePro';

// Lead Generation on the locked Hybrid template (ServicePagePro).
// Framing: local SEO, paid ads, landing pages, and automated follow-up that turn
// interest into booked jobs and customer calls. SEO/GEO: "Lead generation" leads
// the subhead's first sentence; FAQs are self-contained, liftable answers.
const INTRO =
  'We help service businesses turn interest into customer conversations. We use local SEO, ads, landing pages, and automated follow-up to get residential home service companies more booked jobs and help other service businesses get more customer calls.';

const service = {
  title: 'Lead Generation',
  seoTitle: 'AI Lead Generation Services | Disruptors Media',
  seoDescription: INTRO,
  eyebrow: 'Lead Generation',
  headline: 'Turn more interest into booked jobs and customer calls.',
  headlineAccent: 'booked jobs',
  heroImage: '/site-assets/videos/dmsite/services/heroes-2026-12-28/solutions-lead-generation.webp',
  heroVideo: '/site-assets/videos/dmsite/services/heroes-2026-12-28/solutions-lead-generation.mp4',
  ogImage: 'https://ulfnzcniivkjtfaoxfmi.supabase.co/storage/v1/object/public/site-assets/videos/v1/dmsite/services/lead-generation.jpg',
  stats: [
    { value: 100, suffix: '%', label: 'Owned by you' },
  ],
  subhead: INTRO,

  chips: ['Local SEO', 'Paid Ads', 'Landing Pages', 'Follow-Up', 'Booked Jobs'],

  platform: {
    label: 'The Engine',
    title: 'One system that brings in customers and follows up.',
    body: 'We help customers find you through search and ads, capture their inquiries, and follow up until they book. Everything runs in your accounts, and you own it.',
    features: [
      { num: '01', title: 'Built around your customers', desc: 'We start with the jobs, services, and areas you want to grow, then build campaigns around them.', viz: 'terminal' },
      { num: '02', title: 'Fast follow-up', desc: 'When a customer calls or fills out a form, your system records the inquiry and starts the follow-up, so your team can focus on booking the work.', viz: 'routing' },
    ],
    mini: [
      { icon: 'visible', title: 'Search and ads', desc: 'Reach people looking for your services.' },
      { icon: 'own', title: 'You own it', desc: 'Campaigns and data stay yours.' },
      { icon: 'followup', title: 'Follow-up', desc: 'Keep every inquiry moving.' },
      { icon: 'report', title: 'Clear reporting', desc: 'See which marketing leads to booked jobs and calls.' },
    ],
  },

  outcomesEyebrow: '02 · Outcomes',
  outcomesTitle: 'What it changes.',
  outcomes: [
    { icon: 'predictable', title: 'More booked jobs', desc: 'For residential home service companies, we focus on getting more jobs onto your schedule.' },
    { icon: 'fastbuild', title: 'More customer calls', desc: 'For other service businesses, we focus on getting more customer calls from people who already want the work.' },
    { icon: 'team', title: 'Less manual follow-up', desc: 'Automated follow-up keeps new inquiries and open estimates from being forgotten.' },
  ],

  processEyebrow: '03 · Process',
  processTitle: 'How we install it.',
  process: [
    { title: 'Set the goal', description: "We agree on the customers you want and how we'll measure success." },
    { title: 'Build the campaign', description: 'We create the search campaigns, ads, and landing pages you need.' },
    { title: 'Launch', description: 'We launch your campaigns and track calls, forms, and bookings.' },
    { title: 'Follow up and improve', description: "We follow up with inquiries and put more effort into what's working." },
  ],

  successStory: {
    metric: 'Drives revenue',
    quote: "Professional, well organized, and knowledgeable. If you're looking for a company that can drive revenue and expand your business success, this is the right place for you.",
    name: 'Chris',
    company: 'Google Review',
  },

  faqsEyebrow: '04 · Questions',
  faqsTitle: 'Frequently asked.',
  faqs: [
    {
      question: 'What does your lead generation service include?',
      answer: 'We use SEO, paid ads, landing pages, and CRM follow-up to help customers find you and take the next step.',
    },
    {
      question: 'Who is this for?',
      answer: 'Residential home service companies that want more booked jobs, and other service businesses that want more customer calls.',
    },
    {
      question: 'What results should I expect?',
      answer: "For residential home services, we measure booked jobs. For other service businesses, we measure customer calls. We'll set a realistic goal together based on your market and budget.",
    },
    {
      question: 'Do you provide the leads or just the system?',
      answer: 'Both. We run the campaigns and build the follow-up system in your accounts, so you keep it after we finish working together.',
    },
  ],

  cta_label: 'Book a free strategy call',
  cta_link: '/free-proposal',
};

export default function LeadGeneration() {
  return <ServicePagePro service={service} />;
}
