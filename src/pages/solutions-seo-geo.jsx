import React from 'react';
import ServicePagePro from '../components/solutions/ServicePagePro';

// SEO & GEO on the locked Hybrid template (ServicePagePro).
// Framing: outcome-led — get found where buyers actually search now, which is Google AND
// AI answers (ChatGPT, Perplexity, Gemini, Google AI Overviews). GEO — being the source AI
// cites — is the modern edge. Positioning: fractional Chief AI Officer applying an AI lens to
// search. SEO/GEO: "SEO and GEO" leads the subhead's first sentence; Utah long-tail woven in;
// FAQs are self-contained, liftable answers.
//
// Keyword map row 5 (Rico, SOP-SEO-01, 2026-11-24): primary "ai seo services" (5.3K, KD 15);
// secondaries "ai seo agency", "ai search optimization services", "ai search optimization agency".
// "ai seo services" and "generative engine optimization services" share only 1 top-10 URL, so
// GEO now has its own page (/solutions-geo) and this page links to it rather than targeting it.
// URL kept as /solutions-seo-geo to preserve existing links and rankings.
const service = {
  title: 'AI SEO Services',
  seoTitle: 'AI SEO Services for Google & AI Search | Disruptors Media',
  seoDescription:
    'AI SEO services that rank your business on Google and get it named in AI search: technical fixes, keyword-mapped pages, answer-first content, schema.',
  eyebrow: 'AI SEO Agency',
  headline: 'AI SEO services that get you found.',
  headlineAccent: 'found',
  heroImage: '/site-assets/videos/dmsite/services/heroes-2026-12-28/solutions-seo-geo.webp',
  heroVideo: '/site-assets/videos/dmsite/services/heroes-2026-12-28/solutions-seo-geo.mp4',
  ogImage: 'https://ulfnzcniivkjtfaoxfmi.supabase.co/storage/v1/object/public/site-assets/videos/v1/dmsite/services/seo-geo.jpg',
  stats: [
    { value: 3, suffix: '-4 mo', label: 'First traction' },
    { display: '6 – 12', suffix: ' mo', label: 'Compounding growth' },
    { value: 4, suffix: 'x', label: 'AI surfaces to win' },
    { value: 100, suffix: '%', label: 'Owned by you' },
  ],
  subhead:
    'Our AI SEO services get your business ranked on Google and named in AI search — ChatGPT, Perplexity, Gemini, and Google AI Overviews. Buyers ask a question and pick from what shows up. We fix the foundation, build pages around what they actually search, and make sure that answer is you.',

  chips: ['Traditional SEO', 'Generative Engine Optimization', 'AI Overviews', 'Local & Utah Search', 'Content', 'Schema'],

  platform: {
    label: 'The Engine',
    title: 'Built to be the answer, not just a link.',
    body: "Ranking on Google still matters — but more people now ask an AI and take the first answer it gives. We optimize for both: pages that rank, and content structured so AI models quote you as the source and send that trust back to your brand.",
    features: [
      { num: '01', title: 'Cited by AI', desc: 'We structure your content the way AI models read it — clear claims, sources, and answer-first formatting — so ChatGPT, Perplexity, and AI Overviews quote you by name.', viz: 'terminal' },
      { num: '02', title: 'Intent Routing', desc: 'Every question maps to the right page — informational, local, or ready-to-buy — so searchers in Utah and beyond land where they convert. Nothing gets wasted.', viz: 'routing' },
    ],
    mini: [
      { icon: 'rank', title: 'Rank & Get Cited', desc: 'Google plus AI answers.' },
      { icon: 'answers', title: 'Answer-First Content', desc: 'Written to be quoted.' },
      { icon: 'schema', title: 'Schema & llms.txt', desc: 'Machine-readable trust.' },
      { icon: 'own', title: 'You Own It', desc: 'Assets you keep.' },
    ],
  },

  outcomesEyebrow: '02 · Outcomes',
  outcomesTitle: 'What it changes.',
  outcomes: [
    { icon: 'visible', title: 'Show up where buyers look', desc: 'Rank on Google and get named inside AI answers — so you win the click and the recommendation, not just one of them.' },
    { icon: 'intent', title: 'Attract intent, not noise', desc: 'Content built around real questions pulls in qualified leads who are ready to act, not casual traffic that never converts.' },
    { icon: 'compound', title: 'Authority that compounds', desc: 'Every ranked page and AI citation stacks on the last, building a search presence that keeps paying off long after the work.' },
  ],

  processEyebrow: '03 · Process',
  processTitle: 'How we install it.',
  process: [
    { title: 'Audit & Research', description: 'We map where you show up today across Google and AI answers, size the gaps, and find the winnable, high-intent keywords.' },
    { title: 'Strategy & Roadmap', description: 'A single plan targeting traditional search and Generative Engine Optimization — built around how your buyers actually ask.' },
    { title: 'Build & Optimize', description: 'Technical fixes, schema, answer-first content, and local Utah signals — all structured so both Google and AI can trust it.' },
    { title: 'Track & Compound', description: 'We monitor rankings, citations, and conversions, then double down on what moves — and hand you the assets you keep.' },
  ],

  // successStory intentionally omitted — pending a real SEO/GEO-specific client story (do not reuse another page's review).

  explainer: {
    eyebrow: 'The guide',
    title: 'What our AI SEO services include.',
    intro:
      '"AI SEO" means two things, and you need both: using AI to do SEO work faster, and optimizing so AI search tools can find and recommend you.',
    sections: [
      {
        heading: 'What\'s included',
        list: [
          'Technical fixes: crawlability, indexing, speed, readable by AI crawlers',
          'Keyword map: one target search per page, so pages don\'t compete',
          'On-page: titles, headings, internal links, answer-first copy',
          'Content system: steady publishing around your buyers\' questions',
          'Schema & llms.txt: machine-readable facts about your business',
          'Local SEO: Google Business Profile and location pages',
          'Tracking: rankings, AI citations and the leads they bring',
        ],
      },
      {
        heading: 'AI SEO vs. traditional SEO',
        table: {
          head: ['', 'Traditional SEO agency', 'AI SEO (us)'],
          rows: [
            ['Optimizes for', 'Google rankings', 'Google rankings and AI answers'],
            ['Content', 'Written by hand, as budget allows', 'AI-assisted, published consistently'],
            ['Where it lives', 'Often the agency\'s accounts', 'Your accounts'],
          ],
        },
      },
      {
        heading: 'Where GEO fits',
        body: [
          'Ranking on Google and being cited by ChatGPT use different signals. If being named in AI answers is the main goal, our [generative engine optimization services](/solutions-geo) go deeper.',
          'Background reading: [SEO vs. AEO vs. GEO](/blog/what-is-the-difference-between-seo-aeo-and-geo) and [how to rank in ChatGPT](/blog/how-to-rank-in-chatgpt-the-playbook-for-getting-recommended-by-ai-search).',
        ],
      },
    ],
  },

  related: {
    links: [
      { kind: 'Service', label: 'Generative engine optimization (GEO)', to: '/solutions-geo', desc: 'Get named and cited in ChatGPT, Perplexity, Gemini and AI Overviews.' },
      { kind: 'Guide', label: 'AI search optimization for service businesses', to: '/blog/ai-search-optimization-for-service-businesses-show-up-when-buyers-ask-ai-who-to-', desc: 'Show up when buyers ask AI who to hire.' },
      { kind: 'Guide', label: 'How to rank in ChatGPT', to: '/blog/how-to-rank-in-chatgpt-the-playbook-for-getting-recommended-by-ai-search', desc: 'The playbook for getting recommended by AI search.' },
    ],
  },

  faqsEyebrow: '04 · Questions',
  faqsTitle: 'Working with us.',
  faqs: [
    {
      question: 'Why should I care about being cited by AI search?',
      answer: 'More people now ask ChatGPT or Perplexity a question and act on the single answer they get back, without ever scrolling a results page. If your business is the source that AI quotes, you win the recommendation before a competitor is even seen. That is the modern edge — and most businesses have not optimized for it yet, so the window to get ahead is open right now.',
    },
    {
      question: 'How long does it take to see results?',
      answer: 'Early traction usually shows within 3 to 4 months, with meaningful, compounding growth by 6 to 12 months. SEO and GEO are long-term plays: unlike paid ads that stop the moment you stop spending, ranked pages and AI citations keep working and building on each other for years after the work is done.',
    },
    {
      question: 'Do you do local SEO for businesses in Utah?',
      answer: 'Yes. We optimize your Google Business Profile, local landing pages, and location signals so you dominate map results and "near me" searches across Utah — from Salt Lake City to Provo and beyond. We also structure that local content so AI answers surface you when someone asks an assistant to recommend a business in your area.',
    },
    {
      question: 'Do we own the pages and content you create?',
      answer: 'Yes. The pages, content, schema, and tracking we set up live in your own accounts and stay yours, whether or not you keep working with us.',
    },
  ],

  cta_label: 'Book a Strategy Session',
  cta_link: 'book-strategy-session',
};

export default function SeoGeo() {
  return <ServicePagePro service={service} />;
}
