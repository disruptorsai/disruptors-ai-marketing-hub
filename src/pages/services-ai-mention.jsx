import React from 'react';
import ServicePagePro from '../components/solutions/ServicePagePro';

const service = {
  title: 'AI Mention Monitoring',
  seoTitle: 'AI Mention Monitoring Services | Disruptors Media',
  seoDescription:
    'AI mention monitoring across ChatGPT, Gemini, Perplexity, Grok, and Google AI Overviews so you can see whether those tools name your business.',
  eyebrow: 'AI visibility',
  headline: 'AI mention monitoring across the tools buyers now ask.',
  headlineAccent: 'buyers',
  heroImage: '/site-assets/videos/dmsite/services/heroes-2026-12-28/services-ai-mention-monitoring.webp',
  heroVideo: '/site-assets/videos/dmsite/services/heroes-2026-12-28/services-ai-mention-monitoring.mp4',
  ogImage: 'https://disruptorsmedia.com/site-assets/images/dmsite/services/geo.jpg',
  subhead:
    'AI mention monitoring tracks whether ChatGPT, Gemini, Perplexity, Grok, and Google AI Overviews name your business when people ask who to hire. Visibility work without measurement is guesswork.',
  chips: ['ChatGPT', 'Gemini', 'Perplexity', 'Grok', 'AI Overviews', 'Reporting'],
  platform: {
    label: 'The work',
    title: 'Watch the answers, then fix the sources.',
    body: 'Buyers ask assistants for recommendations. We check whether those answers mention your company, which competitors appear, and which pages or facts are missing. Then GEO and SEO work can target the gaps.',
    features: [
      { num: '01', title: 'Prompt set', desc: 'We define the questions a real buyer would ask in your market and service area.', viz: 'terminal' },
      { num: '02', title: 'Mention tracking', desc: 'We record whether the brand is named, cited, or absent across the major AI surfaces.', viz: 'routing' },
    ],
    mini: [
      { icon: 'visible', title: 'Named or not', desc: 'See if the brand appears.' },
      { icon: 'answers', title: 'Competitor context', desc: 'Who gets recommended instead.' },
      { icon: 'schema', title: 'Source gaps', desc: 'Pages and facts to fix.' },
      { icon: 'own', title: 'You Own It', desc: 'Findings stay with you.' },
    ],
  },
  outcomes: [
    { icon: 'visible', title: 'Know where you stand', desc: 'Replace anecdotes with a repeatable check of AI answers.' },
    { icon: 'intent', title: 'Prioritize GEO work', desc: 'Fix the pages and facts that keep the brand out of answers.' },
    { icon: 'compound', title: 'Track change over time', desc: 'See whether new content and schema start earning mentions.' },
  ],
  process: [
    { title: 'Define the questions', description: 'Buyer prompts for your services, cities, and comparison searches.' },
    { title: 'Check the engines', description: 'ChatGPT, Gemini, Perplexity, Grok, and Google AI Overviews.' },
    { title: 'Report the gaps', description: 'Mentions, citations, competitors, and missing source pages.' },
    { title: 'Improve and recheck', description: 'Pair monitoring with GEO and SEO work, then check again.' },
  ],
  faqs: [
    { question: 'Which AI tools do you monitor?', answer: 'ChatGPT, Gemini, Perplexity, Grok, and Google AI Overviews. Those are the surfaces named for this service.' },
    { question: 'Is monitoring the same as GEO?', answer: 'No. Monitoring measures whether you are named. Generative engine optimization is the work of becoming a source those tools cite.' },
    { question: 'Do you guarantee mentions?', answer: 'No. Models change and no agency controls their answers. Monitoring shows what is happening so the next work is grounded.' },
    { question: 'Who is this for?', answer: 'Service businesses, including home services and construction companies, that want to know whether AI search recommends them.' },
  ],
  related: {
    links: [
      { kind: 'Service', label: 'Generative engine optimization', to: '/solutions-geo', desc: 'Get cited in AI answers.' },
      { kind: 'Page', label: 'Not appearing in AI search', to: '/website-not-appearing-in-ai-search', desc: 'Why a site may be missing from AI answers.' },
      { kind: 'Tool', label: 'llms.txt generator', to: '/tools/llms-txt-generator', desc: 'Draft an llms.txt file for AI crawlers.' },
    ],
  },
};

export default function AiMentionMonitoring() {
  return <ServicePagePro service={service} />;
}
