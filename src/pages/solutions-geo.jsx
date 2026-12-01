import React from 'react';
import ServicePagePro from '../components/solutions/ServicePagePro';

// Generative Engine Optimization on the locked Hybrid template (ServicePagePro).
//
// New page, keyword map row 6 (Rico, SOP-SEO-01, 2026-11-24): primary "generative engine
// optimization services" (3.2K, KD 16; top 10 is service pages and listicles); secondaries
// "generative engine optimization agency", "answer engine optimization agency", "answer engine
// optimization services". Split from /solutions-seo-geo (confirmed by Camilo 2026-11-21): the two
// head terms share only 1 top-10 URL. URL confirmed 2026-11-25.
//
// Claims are limited to what the site already states (SEO & GEO page, GEO and AEO pillar posts):
// no client numbers, no timelines, no guarantees. No stats band and no successStory until there
// is a verified GEO-specific result to show.
const service = {
  title: 'Generative Engine Optimization Services',
  seoTitle: 'Generative Engine Optimization Services | Disruptors Media',
  seoDescription:
    'Generative engine optimization (GEO) services that get your business cited in ChatGPT, Perplexity, Gemini and Google AI Overviews. Also called AEO.',
  eyebrow: 'GEO & AEO Agency',
  headline: 'Generative engine optimization that gets you cited.',
  headlineAccent: 'cited',
  heroImage: 'https://ulfnzcniivkjtfaoxfmi.supabase.co/storage/v1/object/public/site-assets/videos/v1/dmsite/services/seo-geo.jpg',
  subhead:
    'Generative engine optimization (GEO) gets your business named when people ask ChatGPT, Perplexity, Gemini, or Google\'s AI Overviews who to hire. Our GEO services — also called answer engine optimization — make your site readable to AI, structure your content as direct answers, and build the outside signals AI models trust.',

  chips: ['ChatGPT', 'Perplexity', 'Gemini', 'AI Overviews', 'Schema & llms.txt', 'Citations'],

  platform: {
    label: 'The Engine',
    title: 'Written to be quoted.',
    body: 'AI answer engines don\'t send a list of ten links — they write one answer and name a few sources. GEO is the work of becoming one of those sources: pages AI crawlers can reach and read, answers stated plainly, and a reputation that shows up beyond your own website.',
    features: [
      { num: '01', title: 'Readable by AI crawlers', desc: 'We check that AI crawlers can actually reach your pages and read them without running JavaScript, then add schema and an llms.txt so they understand who you are, what you do, and where.', viz: 'terminal' },
      { num: '02', title: 'Answers mapped to questions', desc: 'Every question your buyers ask an AI maps to a page that answers it directly — the service, the location, the price question, the comparison.', viz: 'routing' },
    ],
    mini: [
      { icon: 'rank', title: 'Cited by AI', desc: 'Named in the answer.' },
      { icon: 'answers', title: 'Answer-First Content', desc: 'Written to be quoted.' },
      { icon: 'schema', title: 'Schema & llms.txt', desc: 'Machine-readable trust.' },
      { icon: 'own', title: 'You Own It', desc: 'Assets you keep.' },
    ],
  },

  outcomesEyebrow: '02 · Outcomes',
  outcomesTitle: 'What it changes.',
  outcomes: [
    { icon: 'visible', title: 'Named in AI answers', desc: 'When a buyer asks an AI assistant who to hire, your business is one of the names it gives — not just a link they might never click.' },
    { icon: 'intent', title: 'Win before the click', desc: 'AI answers shortlist businesses before anyone visits a website. Being in that shortlist puts you ahead of competitors who are only optimizing for rankings.' },
    { icon: 'compound', title: 'Authority that compounds', desc: 'Every clear answer, review, and mention adds to the picture AI models have of your business, and that picture keeps working for you.' },
  ],

  processEyebrow: '03 · Process',
  processTitle: 'How we install it.',
  process: [
    { title: 'AI Visibility Audit', description: 'We ask ChatGPT, Perplexity, Gemini, and Google the questions your buyers ask, record who gets named, and find what AI models currently know — and get wrong — about you.' },
    { title: 'Access & Structure', description: 'We make sure AI crawlers can reach and read your site, then add schema and an llms.txt so your services, locations, and contact details are unambiguous.' },
    { title: 'Answers & Authority', description: 'Answer-first service, location, and FAQ pages, plus the outside signals AI models weigh: Google Business Profile, directories, and reviews.' },
    { title: 'Track & Compound', description: 'We re-run the same buyer questions over time, track citations alongside rankings and leads, and double down on what moves.' },
  ],

  explainer: {
    eyebrow: 'The guide',
    title: 'What is generative engine optimization?',
    intro:
      'Generative engine optimization (GEO) is the practice of getting your business referenced inside AI-generated answers from tools like ChatGPT, Perplexity, Google Gemini, and Google AI Overviews. SEO gets you ranked on a results page; GEO gets you cited as a trusted source when an AI answers the question directly.',
    sections: [
      {
        heading: 'GEO vs. AEO vs. SEO',
        body: [
          'The three overlap, and the names are often used loosely. In short:',
        ],
        table: {
          head: ['', 'What it optimizes for', 'What a win looks like'],
          rows: [
            ['SEO', 'Ranking in search engine results', 'Your page earns the click from a results page'],
            ['AEO', 'Being the direct answer to a question (answer engine optimization)', 'Your answer is the one shown or read out — in a featured snippet, voice result, or AI answer'],
            ['GEO', 'Being cited by generative AI tools', 'ChatGPT, Perplexity, Gemini, or AI Overviews name your business as a source or recommendation'],
          ],
        },
      },
      {
        heading: 'The signals AI models rely on',
        list: [
          'Answer-first content: the answer in the first sentence, headings that mirror real questions, specific facts rather than vague claims',
          'Third-party mentions: reviews, directory listings, your Google Business Profile, and press — what the rest of the web says about you',
          'Structured, specific information: schema markup, clear service and location pages, and FAQs',
          'Topical depth and consistency: covering your subject thoroughly and publishing on it regularly',
        ],
      },
      {
        heading: 'What our GEO services include',
        list: [
          'An AI visibility audit across ChatGPT, Perplexity, Gemini, and Google AI Overviews',
          'A crawler access check: robots.txt, firewall bot rules, and whether your pages are readable without JavaScript',
          'Schema markup and an llms.txt file',
          'Answer-first rewrites of your service, location, and FAQ pages',
          'Entity and citation building: Google Business Profile, directories, and reviews',
          'Ongoing tracking of citations alongside rankings and leads',
        ],
      },
      {
        heading: 'GEO doesn\'t replace SEO',
        body: [
          'Generative engine optimization is an extension of SEO, not a replacement. You still need a fast, technically sound site, the right keywords, and links — AI search tools lean heavily on web search results to decide what to cite. Most businesses need both, which is why GEO sits alongside our [AI SEO services](/solutions-seo-geo).',
          'Going deeper: [generative engine optimization explained](/blog/generative-engine-optimization-how-to-get-your-business-cited-by-chatgpt-not-jus), [answer engine optimization](/blog/answer-engine-optimization-the-skill-that-decides-whether-ai-names-you-or-your-c), and [the difference between SEO, AEO, and GEO](/blog/what-is-the-difference-between-seo-aeo-and-geo).',
        ],
      },
    ],
  },

  // successStory intentionally omitted — pending a verified GEO-specific client result.

  faqsEyebrow: '04 · Questions',
  faqsTitle: 'Frequently asked.',
  faqs: [
    {
      question: 'What are generative engine optimization services?',
      answer: 'Generative engine optimization services are the work of getting a business named and cited in AI-generated answers from ChatGPT, Perplexity, Gemini, and Google AI Overviews. They typically cover an AI visibility audit, making the site readable to AI crawlers, schema and llms.txt, answer-first content, building third-party signals like reviews and directory listings, and tracking citations over time.',
    },
    {
      question: 'Is GEO the same as answer engine optimization (AEO)?',
      answer: 'They overlap heavily. Answer engine optimization focuses on being the direct answer to a question, in featured snippets, voice assistants, or AI answers. Generative engine optimization focuses on being cited by generative AI tools specifically. In practice the work is largely the same, and agencies use both names.',
    },
    {
      question: 'Do I still need SEO if I invest in GEO?',
      answer: 'Yes. GEO builds on SEO rather than replacing it. AI tools lean on web search results and on the same signals search engines use — a technically sound site, relevant content, and links. Most businesses need both: rankings for buyers who click, and citations for buyers who take the AI\'s answer.',
    },
    {
      question: 'Can you guarantee ChatGPT will recommend my business?',
      answer: 'No one can guarantee what an AI model will say, and you should be wary of anyone who does. What we can do is fix the things AI models depend on — crawler access, clear answers, structured data, and outside signals — and track whether you are being cited for the questions your buyers ask.',
    },
    {
      question: 'How do you measure GEO results?',
      answer: 'We keep a fixed set of the questions your buyers ask, run them across ChatGPT, Perplexity, Gemini, and Google over time, and record whether and how your business is named. We track that alongside rankings, traffic from AI tools, and the leads it produces.',
    },
  ],

  related: {
    links: [
      { kind: 'Service', label: 'AI SEO services', to: '/solutions-seo-geo', desc: 'Rank on Google and in AI search, with a foundation you own.' },
      { kind: 'Guide', label: 'How to rank in ChatGPT', to: '/blog/how-to-rank-in-chatgpt-the-playbook-for-getting-recommended-by-ai-search', desc: 'The playbook for getting recommended by AI search.' },
      { kind: 'Guide', label: 'SEO vs. AEO vs. GEO', to: '/blog/what-is-the-difference-between-seo-aeo-and-geo', desc: 'What each one is, and how they fit together.' },
    ],
  },

  cta_label: 'Book a Strategy Session',
  cta_link: 'book-strategy-session',
};

export default function SolutionsGeo() {
  return <ServicePagePro service={service} />;
}
