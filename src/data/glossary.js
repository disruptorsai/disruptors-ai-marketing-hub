/**
 * AI marketing glossary — data for /glossary.
 *
 * Source: Rico's glossary research (SOP-SEO-01, glossary-terms.csv, 67 queries, Ahrefs US,
 * 2026-11-21 to 11-24; 50 of the 67 show a Google AI Overview at position 1). Question variants
 * of the same term ("what is X", "how does X work") are merged into one entry. Two entries were
 * added that the service pages rely on (llms.txt, schema markup).
 *
 * Writing rules: answer-first (the first sentence is the definition), plain and factual, no
 * claims about Disruptors' own results. Each entry links to the page that goes deeper.
 * `slug` doubles as the on-page anchor: /glossary#<slug>.
 *
 * 3 Dec 2026 (Tyler: glossary of 100-250 terms, each its own page): every term now also has a
 * page at /glossary/<slug>. The terms added then, the two new groups (local, paid), and every
 * term's page content (sections, related terms) live in src/data/glossary/<group>.js and are
 * merged in below. This file is imported by Node build scripts too, so keep imports relative
 * with explicit extensions and free of Vite aliases.
 */
import * as aiSearch from './glossary/ai-search.js';
import * as local from './glossary/local.js';
import * as aiAutomation from './glossary/ai-automation.js';
import * as fractional from './glossary/fractional.js';
import * as crm from './glossary/crm.js';
import * as paid from './glossary/paid.js';
import * as content from './glossary/content.js';
import { PRACTICE as PRACTICE_A } from './glossary/practice-a.js';
import { PRACTICE as PRACTICE_B } from './glossary/practice-b.js';

export const GLOSSARY_UPDATED = '2026-12-03';

const B = (slug) => `/blog/${slug}`;

const BASE = [
  {
    id: 'ai-search',
    title: 'AI search & SEO',
    terms: [
      {
        slug: 'generative-engine-optimization',
        term: 'Generative engine optimization (GEO)',
        definition:
          'Generative engine optimization (GEO) is the practice of getting a business cited or recommended inside answers written by generative AI tools such as ChatGPT, Perplexity, Gemini and Google AI Overviews. Where SEO aims for a ranking, GEO aims for a mention in the answer itself. It relies on clear, answer-first content, structured data, and a reputation that shows up beyond your own website.',
        links: [
          { label: 'GEO services', to: '/solutions-geo' },
          { label: 'GEO explained', to: B('generative-engine-optimization-how-to-get-your-business-cited-by-chatgpt-not-jus') },
        ],
      },
      {
        slug: 'answer-engine-optimization',
        term: 'Answer engine optimization (AEO)',
        definition:
          'Answer engine optimization (AEO) is structuring content so that search features and AI assistants use it as the direct answer to a question, in featured snippets, voice results and AI-generated answers. In practice it overlaps heavily with GEO, and the two names are often used interchangeably.',
        links: [{ label: 'Answer engine optimization', to: B('answer-engine-optimization-the-skill-that-decides-whether-ai-names-you-or-your-c') }],
      },
      {
        slug: 'seo-vs-aeo-vs-geo',
        term: 'SEO vs. AEO vs. GEO',
        definition:
          'SEO optimizes a page to rank in search results, AEO to be the direct answer to a question, and GEO to be cited by generative AI tools. They share the same foundations: a crawlable site, genuinely useful content and authority. Most businesses need all three rather than choosing one.',
        links: [{ label: 'The difference between SEO, AEO and GEO', to: B('what-is-the-difference-between-seo-aeo-and-geo') }],
      },
      {
        slug: 'ai-seo',
        term: 'AI SEO',
        definition:
          'AI SEO has two meanings: using AI tools to do SEO work (research, writing, technical audits) faster, and optimizing a site so AI search tools can find, understand and recommend it. A complete AI SEO program does both.',
        links: [{ label: 'AI SEO services', to: '/solutions-seo-geo' }],
      },
      {
        slug: 'ai-search-optimization',
        term: 'AI search optimization',
        definition:
          'AI search optimization is making a business visible in AI-powered search, including ChatGPT search, Perplexity, Gemini and Google\'s AI features, so those tools surface and cite it when people ask for recommendations.',
        links: [{ label: 'AI search optimization for service businesses', to: B('ai-search-optimization-for-service-businesses-show-up-when-buyers-ask-ai-who-to-') }],
      },
      {
        slug: 'google-ai-overviews',
        term: 'Google AI Overviews',
        definition:
          'Google AI Overviews are AI-generated summaries that Google shows above the regular results for some searches. They answer the query directly and link to the pages they drew on. Google decides when to show one; pages that already perform well in search and answer the question plainly are the likeliest to be cited.',
        links: [{ label: 'AI SEO services', to: '/solutions-seo-geo' }],
      },
      {
        slug: 'llm-seo',
        term: 'LLM SEO (ChatGPT SEO)',
        definition:
          'LLM SEO is optimizing so that large language model tools like ChatGPT mention your business in their answers. When these tools search the web, they rely on search results and the pages they can read, so the basics are crawlable pages, direct answers and a reputation that appears across the web.',
        links: [{ label: 'How to rank in ChatGPT', to: B('how-to-rank-in-chatgpt-the-playbook-for-getting-recommended-by-ai-search') }],
      },
      {
        slug: 'llms-txt',
        term: 'llms.txt',
        definition:
          'llms.txt is a proposed convention: a plain-text file at a site\'s root (/llms.txt) that gives AI tools a short, structured summary of the site and links to its most important pages. It is not an official standard and support varies between AI tools, but it is quick to add.',
        links: [{ label: 'GEO services', to: '/solutions-geo' }],
      },
      {
        slug: 'schema-markup',
        term: 'Schema markup',
        definition:
          'Schema markup is structured data, usually JSON-LD using the schema.org vocabulary, added to a page so machines can read facts about it: who the business is, what it offers, where it operates, its FAQs. It can make a page eligible for rich results in Google and makes content easier for AI tools to interpret.',
        links: [{ label: 'AI SEO services', to: '/solutions-seo-geo' }],
      },
    ],
  },
  {
    id: 'ai-automation',
    title: 'AI automation & agents',
    terms: [
      {
        slug: 'ai-agent',
        term: 'AI agent',
        definition:
          'An AI agent is software that is given a goal and works toward it on its own: it plans the steps, uses tools such as a CRM or calendar, checks the result and adjusts. Unlike a chatbot, which replies to messages, an agent takes actions.',
        links: [
          { label: 'AI agent development', to: '/solutions-ai-agents' },
          { label: 'The 6 AI agents to deploy first', to: B('the-6-ai-agents-every-service-business-should-deploy-before-the-end-of-the-quart') },
        ],
      },
      {
        slug: 'agentic-ai',
        term: 'Agentic AI',
        definition:
          'Agentic AI describes AI systems that act with some autonomy, planning and carrying out multi-step tasks, rather than only producing a response to a prompt.',
        links: [{ label: 'What "agentic" actually means', to: B('agentic-ai-is-eating-software-what-agentic-actually-means-in-plain-english') }],
      },
      {
        slug: 'agentic-ai-vs-generative-ai',
        term: 'Agentic AI vs. generative AI',
        definition:
          'Generative AI creates content such as text, images and code in response to a prompt. Agentic AI uses that ability to pursue a goal: deciding what to do next and taking actions in other software. Most AI agents are built on generative models.',
        links: [{ label: 'What "agentic" actually means', to: B('agentic-ai-is-eating-software-what-agentic-actually-means-in-plain-english') }],
      },
      {
        slug: 'ai-agent-vs-chatbot',
        term: 'AI agent vs. chatbot',
        definition:
          'A chatbot answers messages inside a chat window. An AI agent is connected to your systems and can act, looking up and updating records, booking meetings, sending follow-ups, as part of completing a task.',
        links: [{ label: 'AI agents aren\'t chatbots', to: B('ai-agents-aren-t-chatbots-what-they-actually-do-and-why-your-competitors-are-alr') }],
      },
      {
        slug: 'ai-automation',
        term: 'AI automation',
        definition:
          'AI automation is using AI to carry out repetitive business tasks without a person doing them by hand: following up with leads, entering data, drafting content, routing requests and reporting. It combines traditional workflow automation with AI models that can read, write and make simple decisions.',
        links: [
          { label: 'What AI automation really is', to: B('what-ai-automation-really-is-and-the-busywork-it-kills-in-your-first-30-days') },
          { label: 'AI automation agency', to: '/solutions-ai-automation' },
        ],
      },
      {
        slug: 'ai-agents-vs-automation',
        term: 'AI agents vs. automation',
        definition:
          'Automation runs the same steps every time a trigger fires, which makes it cheap and predictable. An AI agent decides its next step, which suits work that needs judgment, like reading a reply or choosing what to ask next. Many businesses need automation first and agents for the parts that vary.',
        links: [{ label: 'AI agents vs. automation', to: B('ai-agents-vs-automation-which-one-your-business-actually-needs-and-when-you-need') }],
      },
      {
        slug: 'workflow-automation',
        term: 'Workflow automation',
        definition:
          'Workflow automation connects apps so that a sequence of tasks runs automatically when something happens. For example, a new form submission creates a CRM contact, sends a text and schedules a follow-up. Tools like Zapier, Make, n8n and GoHighLevel are commonly used to build them.',
        links: [{ label: 'Automate your small business', to: B('how-to-automate-your-small-business-without-hiring-a-single-developer') }],
      },
      {
        slug: 'business-process-automation',
        term: 'Business process automation (BPA)',
        definition:
          'Business process automation is automating a repeatable business process end to end, covering approvals, onboarding, invoicing and reporting, to cut manual work and errors. It usually starts with mapping and auditing the process before anything is automated.',
        links: [{ label: 'How to audit your processes first', to: B('business-process-automation-audit-how-to-audit-your-business') }],
      },
      {
        slug: 'ai-receptionist',
        term: 'AI receptionist',
        definition:
          'An AI receptionist is a voice or chat assistant that answers calls and messages, handles common questions, captures the caller\'s details and books appointments, at any hour.',
        links: [{ label: 'What an AI receptionist actually does', to: B('your-best-salesperson-answers-every-call-at-2-am-what-an-ai-receptionist-actuall') }],
      },
      {
        slug: 'mcp',
        term: 'MCP (Model Context Protocol)',
        definition:
          'The Model Context Protocol (MCP) is an open standard, introduced by Anthropic in 2024, for connecting AI models and agents to outside tools and data through one common interface, so a single integration can work across many AI applications.',
        links: [],
      },
      {
        slug: 'rag',
        term: 'RAG (retrieval-augmented generation)',
        definition:
          'Retrieval-augmented generation (RAG) is a technique in which an AI model first retrieves relevant information from documents, a database or the web, and then uses it to write its answer. It grounds responses in specific, current sources rather than only what the model learned in training.',
        links: [],
      },
    ],
  },
  {
    id: 'fractional',
    title: 'Fractional leadership',
    terms: [
      {
        slug: 'fractional-cmo',
        term: 'Fractional CMO',
        definition:
          'A fractional CMO (fractional chief marketing officer) is a senior marketing executive who leads a company\'s marketing part-time or on contract, owning the strategy, budget, team and results without the company making a full-time executive hire.',
        links: [{ label: 'fractional CMO services', to: '/solutions-fractional-cmo' }],
      },
      {
        slug: 'fractional-cmo-cost',
        term: 'Fractional CMO cost',
        definition:
          'A fractional CMO is usually paid a monthly retainer for an agreed amount of time, which costs far less than a full-time executive\'s salary, benefits and equity. The price depends mainly on the time commitment, the scope, and whether hands-on execution is included.',
        links: [
          { label: 'What a fractional CMO really costs', to: B('what-a-fractional-cmo-really-costs-in-2026-and-how-to-tell-if-you-re-overpaying') },
          { label: 'Book a free strategy call', to: '/free-proposal' },
        ],
      },
      {
        slug: 'fractional-cmo-vs-full-time-cmo',
        term: 'Fractional CMO vs. full-time CMO',
        definition:
          'A full-time CMO is an in-house employee with a salary, benefits and often equity. A fractional CMO does the same job part-time, which is usually the better fit until marketing needs a dedicated leader every day.',
        links: [{ label: 'Fractional vs. full-time vs. agency', to: B('fractional-cmo-vs-full-time-vs-agency-which-one-your-business-actually-needs') }],
      },
      {
        slug: 'fractional-executive',
        term: 'Fractional executive',
        definition:
          'A fractional executive is a senior leader, such as a CMO, CFO, COO or CTO, who works for a company part-time, usually for a monthly fee, giving it executive experience without a full-time salary.',
        links: [],
      },
      {
        slug: 'fractional-marketing',
        term: 'Fractional marketing',
        definition:
          'Fractional marketing is getting marketing leadership or a marketing function on a part-time basis, such as a fractional CMO, marketing director or small team, sized to the company\'s stage instead of hired full-time.',
        links: [{ label: 'fractional CMO services', to: '/solutions-fractional-cmo' }],
      },
      {
        slug: 'outsourced-cmo',
        term: 'Outsourced CMO',
        seoTitle: 'Outsourced CMO: What the Role Does and How to Choose',
        seoDescription: 'Understand how an outside marketing leader can guide your team. Compare fractional and interim roles and know the red flags. Book a free strategy call.',
        definition:
          'An outsourced CMO is a chief marketing officer from outside the company, usually working on a fractional or interim basis, rather than a full-time employee.',
        links: [{ label: 'Fractional CMO services', to: '/solutions-fractional-cmo' }],
      },
      {
        slug: 'chief-ai-officer',
        term: 'Chief AI Officer (CAIO)',
        definition:
          'A Chief AI Officer (CAIO) is the executive responsible for a company\'s AI strategy: where AI fits, which projects to run, how AI is used responsibly, and whether it pays off. A fractional CAIO fills the role part-time.',
        links: [
          { label: 'Fractional Chief AI Officer', to: '/solutions-fractional-caio' },
          { label: 'Meet the fractional CAIO', to: B('meet-the-fractional-chief-ai-officer-the-role-every-smb-will-wish-it-hired-first') },
        ],
      },
    ],
  },
  {
    id: 'crm',
    title: 'CRM & follow-up',
    terms: [
      {
        slug: 'crm',
        term: 'CRM',
        definition:
          'A CRM (customer relationship management system) is software that keeps every contact, conversation and deal in one place, so a team can track leads, follow up on time and see its sales pipeline. HubSpot, Salesforce and GoHighLevel are common examples.',
        links: [{ label: 'CRM management', to: '/solutions-crm-management' }],
      },
      {
        slug: 'crm-automation',
        term: 'CRM automation',
        definition:
          'CRM automation is using a CRM\'s workflows to handle routine work automatically, including creating contacts, assigning leads, sending follow-ups and reminders, and moving deals between pipeline stages.',
        links: [{ label: 'CRM management', to: '/solutions-crm-management' }],
      },
      {
        slug: 'sales-pipeline',
        term: 'Sales pipeline',
        definition:
          'A sales pipeline is the set of stages a deal moves through from first contact to closed sale. For example: new lead, contacted, booked, quoted, won. Tracking it shows where deals stall and how much revenue is on the way.',
        links: [],
      },
      {
        slug: 'speed-to-lead',
        term: 'Speed to lead',
        definition:
          'Speed to lead is how quickly a business responds to a new inquiry. It matters because the longer a lead waits, the more likely it is to go cold or contact a competitor.',
        links: [{ label: 'Why slow lead response costs you', to: B('the-5-minute-rule-why-slow-lead-response-is-quietly-killing-your-close-rate') }],
      },
      {
        slug: 'missed-call-text-back',
        term: 'Missed call text back',
        definition:
          'Missed call text back is an automation that texts anyone whose call goes unanswered, so the conversation continues by text instead of the caller moving on to the next business on their list.',
        links: [{ label: 'How missed call text back works', to: B('every-missed-call-is-a-missed-invoice-how-missed-call-text-back-wins-back-lost-j') }],
      },
      {
        slug: 'lead-nurturing',
        term: 'Lead nurturing',
        definition:
          'Lead nurturing is staying in useful contact with leads who aren\'t ready to buy yet, through emails, texts and content, so that you\'re the one they choose when they are.',
        links: [{ label: 'Email sequences that nurture', to: B('the-email-automation-sequences-that-actually-nurture-leads-not-annoy-them') }],
      },
      {
        slug: 'drip-campaign',
        term: 'Drip campaign',
        definition:
          'A drip campaign is a series of messages sent automatically on a schedule or after a trigger. For example, on day 1, day 3 and day 7 after someone signs up.',
        links: [{ label: 'Building a follow-up machine', to: B('set-it-and-forget-it-building-a-follow-up-machine-that-books-jobs-while-you-slee') }],
      },
      {
        slug: 'database-reactivation',
        term: 'Database reactivation',
        seoTitle: 'Database Reactivation Campaigns: How to Win Back Old Leads',
        seoDescription: 'Plan a database reactivation campaign for old leads and past customers in your CRM. Learn how to segment contacts and run the campaign responsibly.',
        definition:
          'Database reactivation is re-engaging old leads and past customers already in your CRM with a targeted campaign, to win back business without paying for new leads.',
        links: [
          { label: 'How to reactivate dead leads', to: B('your-crm-is-a-gold-mine-how-to-reactivate-dead-leads-for-almost-nothing') },
          { label: 'Email automation sequences that nurture leads', to: B('the-email-automation-sequences-that-actually-nurture-leads-not-annoy-them') },
          { label: 'Marketing automation tools in 2026', to: B('the-marketing-automation-tools-worth-paying-for-in-2026-and-the-ones-that-ll-was') },
        ],
      },
      {
        slug: 'mql-vs-sql',
        term: 'MQL vs. SQL',
        definition:
          'A marketing qualified lead (MQL) has shown interest, such as downloading something or filling in a form, but isn\'t ready to talk to sales. A sales qualified lead (SQL) has been vetted and is ready for a sales conversation.',
        links: [],
      },
      {
        slug: 'lead-scoring',
        term: 'Lead scoring',
        definition:
          'Lead scoring assigns points to leads based on who they are and what they do, including budget, job type, pages visited and replies, so a team follows up with the most promising leads first.',
        links: [],
      },
      {
        slug: 'gohighlevel',
        term: 'GoHighLevel',
        definition:
          'GoHighLevel is an all-in-one CRM and marketing platform used by agencies and small businesses. It combines contacts and pipelines, text and email, booking calendars, funnels and automation workflows in one account.',
        links: [{ label: 'CRM management', to: '/solutions-crm-management' }],
      },
      {
        slug: 'pay-per-lead-vs-retainer',
        term: 'Pay per lead vs. retainer',
        definition:
          'These are two ways to pay for marketing. Pay per lead charges for each lead delivered; a retainer is a fixed monthly fee for an agreed scope of work. Pay per lead moves risk to the provider but can reward volume over lead quality.',
        links: [{ label: 'Which lead-gen deal to choose', to: B('pay-per-lead-vs-retainer-vs-pay-on-results-which-lead-gen-deal-won-t-torch-your-') }],
      },
    ],
  },
  {
    id: 'content',
    title: 'Content & social',
    terms: [
      {
        slug: 'content-strategy',
        term: 'Content strategy',
        definition:
          'A content strategy is the plan for what a business publishes, for whom, on which channels and to what end, tied to business goals and judged by results rather than output.',
        links: [],
      },
      {
        slug: 'content-pillars',
        term: 'Content pillars',
        definition:
          'Content pillars are the three to five core topics a brand publishes about again and again. They keep content focused and build a reputation for expertise in those areas.',
        links: [],
      },
      {
        slug: 'content-calendar',
        term: 'Content calendar',
        definition:
          'A content calendar is a schedule of what will be published, where and when, so content goes out consistently instead of in bursts.',
        links: [{ label: 'Building an AI content calendar', to: B('ai-social-media-content-calendar') }],
      },
      {
        slug: 'content-repurposing',
        term: 'Content repurposing',
        definition:
          'Content repurposing is turning one piece of content into several formats. For example, a podcast episode into short clips, a blog post and social posts.',
        links: [],
      },
      {
        slug: 'short-form-content',
        term: 'Short-form content',
        definition:
          'Short-form content is content made to be consumed quickly, typically vertical videos of about a minute or less on TikTok, Instagram Reels and YouTube Shorts, plus short social posts.',
        links: [],
      },
      {
        slug: 'ugc',
        term: 'UGC (user-generated content)',
        definition:
          'UGC is content about a brand made by its customers or by creators rather than by the brand itself, such as reviews, photos and videos. In marketing, "UGC" also refers to creators paid to make authentic-looking videos for a brand\'s own channels and ads.',
        links: [],
      },
      {
        slug: 'ugc-creator',
        term: 'UGC creator',
        definition:
          'A UGC creator is someone paid to make content that a brand publishes on its own channels and ads, rather than content the creator posts to their own audience.',
        links: [],
      },
      {
        slug: 'personal-brand',
        term: 'Personal brand',
        definition:
          'A personal brand is the reputation and audience a person builds around their name and expertise, usually through content on LinkedIn, YouTube, podcasts or social media.',
        links: [],
      },
      {
        slug: 'organic-vs-paid-social',
        term: 'Organic vs. paid social',
        seoTitle: 'Organic vs Paid Social Media: Which Should You Use?',
        seoDescription: 'Compare unpaid posts and paid ads by effort, reach and speed, and learn how the two can work together for your business. Book a free strategy call.',
        definition:
          'Organic social is unpaid posting that reaches your followers and the platforms\' feeds. Paid social is advertising on those platforms to reach audiences you choose.',
        links: [{ label: 'Social media services', to: '/solutions-social-media' }],
      },
      {
        slug: 'social-media-automation',
        term: 'Social media automation',
        definition:
          'Social media automation is using tools to schedule and publish posts across platforms and to handle routine replies and reporting automatically.',
        links: [{ label: 'Automating 80% of your social media', to: B('how-to-automate-80-of-your-social-media-without-sounding-like-a-robot') }],
      },
    ],
  },
];

// Group order on the hub. Each module exports TERMS (terms added on 3 Dec) and PAGES (page
// content for every term in the group, keyed by slug); new groups also export GROUP.
const MODULES = [
  ['ai-search', aiSearch],
  ['local', local],
  ['ai-automation', aiAutomation],
  ['fractional', fractional],
  ['crm', crm],
  ['paid', paid],
  ['content', content],
];

const PRACTICE = { ...PRACTICE_A, ...PRACTICE_B };

export const GLOSSARY = MODULES.map(([id, mod]) => {
  const base = BASE.find((g) => g.id === id) || { id, ...mod.GROUP, terms: [] };
  return {
    ...base,
    terms: [...base.terms, ...(mod.TERMS || [])].map((t) => {
      const page = mod.PAGES?.[t.slug] || {};
      const practice = PRACTICE[t.slug];
      return { ...t, ...page, sections: [...(page.sections || []), ...(practice ? [['In practice', practice]] : [])] };
    }),
  };
});

export const GLOSSARY_TERM_COUNT = GLOSSARY.reduce((n, g) => n + g.terms.length, 0);

const INDEX = new Map(GLOSSARY.flatMap((group) => group.terms.map((term) => [term.slug, { term, group }])));

export const termBySlug = (slug) => INDEX.get(String(slug || '').toLowerCase());
export const termPath = (t) => `/glossary/${t.slug}`;

// Terms whose first word stays capitalized mid-sentence ("What is Google AI Mode?").
const KEEP_CASE = /^(Google|ChatGPT|GoHighLevel|Meta|LinkedIn|IndexNow|HubSpot|Perplexity|Chief|Core|JavaScript|Local)\b/;
const lowerFirst = (s) => (KEEP_CASE.test(s) || /^.[A-Z]/.test(s) ? s : s.charAt(0).toLowerCase() + s.slice(1));

// Grammar for the default "What is …?" heading: an article, or "are" for plural terms.
const ARTICLE = {
  a: ['fractional-cmo', 'large-language-model', 'multi-agent-system', 'webhook', 'vector-database', 'context-window', 'sales-pipeline', 'drip-campaign', 'lead-magnet', 'sales-funnel', 'landing-page', 'featured-snippet', 'knowledge-panel', 'canonical-tag', 'fractional-executive', 'content-calendar', 'content-strategy', 'personal-brand', 'ugc-creator', 'hook', 'case-study', 'marketing-audit', 'marketing-budget', 'marketing-strategy', 'go-to-market-strategy', 'google-business-profile', 'service-area-business', 'conversion-rate', 'chief-ai-officer', 'fractional-caio'],
  an: ['ai-agent', 'ai-receptionist', 'ai-chatbot', 'ai-voice-agent', 'ai-employee', 'api', 'ai-appointment-setter', 'ai-readiness-assessment', 'ai-roadmap', 'ai-hallucination', 'outsourced-cmo', 'ideal-customer-profile', 'xml-sitemap', 'ai-strategy'],
  the: ['local-pack'],
  are: ['ai-citations', 'ai-crawlers', 'google-ai-overviews', 'meta-ads', 'utm-parameters', 'location-pages', 'local-citations', 'local-ranking-factors', 'backlinks', 'core-web-vitals', 'appointment-reminders', 'content-pillars', 'local-services-ads'],
};
const ARTICLE_BY_SLUG = new Map(Object.entries(ARTICLE).flatMap(([a, slugs]) => slugs.map((s) => [s, a])));

/** Page H1: a term-specific question if set, else "What is <term>?". */
export function termHeading(t) {
  if (t.h1) return t.h1;
  const a = ARTICLE_BY_SLUG.get(t.slug);
  const term = lowerFirst(t.term);
  if (a === 'are') return `What are ${term}?`;
  return `What is ${a ? `${a} ` : ''}${term}?`;
}

export function termTitle(t) {
  if (t.seoTitle) return t.seoTitle;
  const q = termHeading(t);
  if (q.length + 19 <= 60) return `${q} | Disruptors Media`;
  if (q.length + 13 <= 60) return `${q} | Disruptors`;
  return q;
}
