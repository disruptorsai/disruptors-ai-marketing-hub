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
  heroImage: 'https://ulfnzcniivkjtfaoxfmi.supabase.co/storage/v1/object/public/site-assets/videos/v1/dmsite/services/seo-geo.jpg',
  heroVideo: '/site-assets/videos/dmsite/services/seo-geo.mp4',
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
      '"AI SEO" means two things, and you need both. It\'s using AI to do SEO work faster and more consistently, and it\'s optimizing your site so AI search tools can find, understand, and recommend you. Our AI SEO services cover both, built inside your own accounts.',
    sections: [
      {
        heading: 'What\'s included',
        list: [
          'Technical SEO audit and fixes: crawlability, indexing, page speed, and making sure search engines and AI crawlers can read every page',
          'Keyword research mapped to pages: one primary search term per page, so your pages don\'t compete with each other',
          'On-page optimization: titles, headings, internal links, and answer-first copy',
          'An AI-assisted content system that publishes consistently around the questions your buyers ask',
          'Schema markup and llms.txt, so machines can read who you are and what you do',
          'Local SEO: Google Business Profile, location pages, and "near me" signals',
          'Tracking: rankings, AI citations, and the leads they produce',
        ],
      },
      {
        heading: 'AI SEO agency vs. a traditional SEO agency',
        body: [
          'A traditional SEO agency optimizes for blue links and keeps the playbook in its own accounts. An AI SEO agency optimizes for Google and for AI answers, uses AI to produce and update content at a pace a manual team can\'t match, and — with us — builds everything in your accounts so you keep it.',
        ],
      },
      {
        heading: 'Where generative engine optimization fits',
        body: [
          'Ranking on Google and being cited by ChatGPT draw on different signals. If being named in AI answers is your main goal, our [generative engine optimization services](/solutions-geo) go deeper on citations, answer-first content, and the outside signals AI models trust.',
          'For the background, see [the difference between SEO, AEO, and GEO](/blog/what-is-the-difference-between-seo-aeo-and-geo) and [how to rank in ChatGPT](/blog/how-to-rank-in-chatgpt-the-playbook-for-getting-recommended-by-ai-search).',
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
  faqsTitle: 'Frequently asked.',
  faqs: [
    {
      question: 'What are AI SEO services?',
      answer: 'AI SEO services combine traditional search engine optimization with optimization for AI search. That means fixing your site\'s technical foundation, targeting the terms your buyers search, publishing answer-first content consistently, and adding structured data, so your business ranks on Google and gets named when someone asks ChatGPT, Perplexity, Gemini, or Google AI Overviews for a recommendation.',
    },
    {
      question: 'What is GEO, and how is it different from SEO?',
      answer: 'GEO — Generative Engine Optimization — is the practice of getting your business referenced inside AI-generated answers from tools like ChatGPT, Perplexity, Google Gemini, and Google AI Overviews. SEO gets you ranked on a search results page; GEO gets you cited as the trusted source when an AI answers the question directly. Both matter now, because buyers split their time between clicking links on Google and taking the first answer an AI hands them.',
    },
    {
      question: 'Why should I care about being cited by AI search?',
      answer: 'More people now ask ChatGPT or Perplexity a question and act on the single answer they get back, without ever scrolling a results page. If your business is the source that AI quotes, you win the recommendation before a competitor is even seen. That is the modern edge — and most businesses have not optimized for it yet, so the window to get ahead is open right now.',
    },
    {
      question: 'How is this different from a traditional agency?',
      answer: 'A traditional agency rents you rankings and keeps the playbook. We act as your fractional Chief AI Officer — applying an AI lens to your search strategy and building the content, schema, and assets inside your business, which you own outright. You get full-agency SEO and GEO output without the endless retainer or the dependency, and everything we create stays yours.',
    },
    {
      question: 'Do you do local SEO for businesses in Utah?',
      answer: 'Yes. We optimize your Google Business Profile, local landing pages, and location signals so you dominate map results and "near me" searches across Utah — from Salt Lake City to Provo and beyond. We also structure that local content so AI answers surface you when someone asks an assistant to recommend a business in your area.',
    },
    {
      question: 'How long does it take to see results?',
      answer: 'Early traction usually shows within 3 to 4 months, with meaningful, compounding growth by 6 to 12 months. SEO and GEO are long-term plays: unlike paid ads that stop the moment you stop spending, ranked pages and AI citations keep working and building on each other for years after the work is done.',
    },
  ],

  cta_label: 'Book a Strategy Session',
  cta_link: 'book-strategy-session',
};

export default function SeoGeo() {
  return <ServicePagePro service={service} />;
}
