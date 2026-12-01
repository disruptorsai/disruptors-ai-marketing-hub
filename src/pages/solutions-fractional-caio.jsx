import React from 'react';
import ServicePagePro from '../components/solutions/ServicePagePro';

// Fractional Chief AI Officer on the locked Hybrid template (ServicePagePro).
//
// New page, keyword map row 8 (Rico, SOP-SEO-01, 2026-11-24): primary "fractional chief ai
// officer" (300, KD 0; top 10 is fractional CAIO service pages plus explainers); secondaries
// "fractional caio", "chief ai officer", "what is caio". Confirmed by Camilo 2026-11-21; URL
// confirmed 2026-11-25. The site's positioning ("a fractional Chief AI Officer & CMO service")
// had no page of its own until now. The blog post "The Role of a Chief AI Officer" 301s to
// "Meet the Fractional Chief AI Officer", which links here.
//
// Copy is drawn from those two posts and the existing service pages. Client results from the
// posts are deliberately not repeated here (no stats band, no successStory) until each is
// confirmed for use on a service page.
const service = {
  title: 'Fractional Chief AI Officer',
  seoTitle: 'Fractional Chief AI Officer (CAIO) | Disruptors Media',
  seoDescription:
    'A fractional Chief AI Officer (CAIO) is part-time, senior AI leadership that installs AI systems across your marketing, sales and operations.',
  eyebrow: 'Fractional CAIO',
  headline: 'A fractional Chief AI Officer who builds, not advises.',
  headlineAccent: 'builds',
  heroImage: 'https://ulfnzcniivkjtfaoxfmi.supabase.co/storage/v1/object/public/site-assets/images/v1/dmsite/services/fractional-cmo.jpg',
  subhead:
    'A fractional Chief AI Officer (CAIO) is a senior AI and marketing operator who works inside your business part-time, month to month. Instead of a strategy deck, you get AI systems installed in your own stack — content and SEO, lead follow-up, booking, and CRM — and a leader who trains your team to run them.',

  chips: ['AI Strategy', 'Content & SEO', 'Speed to Lead', 'Lead Triage', 'Booking', 'Team Training'],

  platform: {
    label: 'The Operator',
    title: 'An executive who installs, not just advises.',
    body: 'Most businesses already pay for tools they barely use. A fractional CAIO decides where AI will actually pay off, builds those systems inside your accounts, and stays on to run and improve them — one owner for AI across marketing, sales, and operations.',
    features: [
      { num: '01', title: 'An AI roadmap tied to revenue', desc: 'We find where leads, time, and revenue are leaking, then rank AI use cases by return — so the first thing we build is the one that pays back fastest.', viz: 'terminal' },
      { num: '02', title: 'Systems in your own stack', desc: 'Every system is connected to your CRM, website, calendar, and inbox, in your accounts. If the engagement ends, it keeps running.', viz: 'routing' },
    ],
    mini: [
      { icon: 'revenue', title: 'Revenue Focus', desc: 'Every system tied to pipeline.' },
      { icon: 'own', title: 'You Own It', desc: 'Infrastructure you keep.' },
      { icon: 'handoff', title: 'Team Training', desc: 'Your people can run it.' },
      { icon: 'execreport', title: 'Exec Reporting', desc: 'Clear numbers, every month.' },
    ],
  },

  outcomesEyebrow: '02 · Outcomes',
  outcomesTitle: 'What it changes.',
  outcomes: [
    { icon: 'direction', title: 'One owner for AI', desc: 'Instead of scattered tools and one-off experiments, one senior leader decides what to build, in what order, and why.' },
    { icon: 'alwayson', title: 'Systems that run every day', desc: 'Content, follow-up, booking, and lead routing keep working around the clock, not only when someone remembers.' },
    { icon: 'team', title: 'A team that can run it', desc: 'We train your people on every system we install, so the capability stays in your business.' },
  ],

  processEyebrow: '03 · Process',
  processTitle: 'How we lead it.',
  process: [
    { title: 'Audit', description: 'We map your lead flow, response times, tools, and the manual work eating your team\'s week to find where AI will pay off first.' },
    { title: 'Roadmap', description: 'A prioritized AI plan tied to revenue goals — what we build first, what comes next, and how we will measure it.' },
    { title: 'Install', description: 'We build the systems inside your accounts and connect them to the tools you already use.' },
    { title: 'Train & Optimize', description: 'Your team learns to run each system, and we report monthly and refine what is working.' },
  ],

  explainer: {
    eyebrow: 'The guide',
    title: 'What is a Chief AI Officer?',
    intro:
      'A Chief AI Officer (CAIO) is the executive responsible for a company\'s AI strategy: deciding where AI fits the business, overseeing the projects that put it to work, making sure it is used responsibly, and measuring whether it pays off. "CAIO" simply stands for Chief AI Officer.',
    sections: [
      {
        heading: 'What makes it fractional',
        body: [
          'Large companies hire a full-time CAIO. Small and mid-size businesses rarely need one full-time, but they need the same decisions made well. A fractional Chief AI Officer gives you that leadership part-time, month to month, without a full-time executive salary, an equity negotiation, or a months-long search.',
          'The model works because AI has changed what one senior operator can deploy: work that used to take a team — content production, lead qualification, booking, follow-up, reporting — can now run as systems.',
        ],
      },
      {
        heading: 'What a fractional CAIO installs',
        list: [
          'AI content and SEO systems that publish around what your customers search for',
          'Speed-to-lead: 24/7 AI receptionists and instant text follow-up, so every inquiry gets a fast reply',
          'Lead prioritization: high-value work routed to the right person and follow-up sequence automatically',
          'Automated intake and booking that collects project details before the call',
          'Structured follow-up cadences, so no estimate or bid goes quiet',
          'All of it inside your own CRM, website, and accounts',
        ],
      },
      {
        heading: 'Fractional CAIO vs. fractional CMO',
        table: {
          head: ['', 'Fractional CAIO', 'Fractional CMO'],
          rows: [
            ['Focus', 'AI systems across marketing, sales, and operations', 'Marketing strategy, team, and channels'],
            ['Main output', 'Installed automations, agents, and content systems', 'A marketing plan, priorities, and an aligned team'],
            ['Best when', 'You lose leads to slow follow-up, manual work, or tools nobody uses', 'Marketing isn\'t producing predictable revenue and needs a leader'],
          ],
        },
        body: [
          'The two roles overlap, but they solve different problems, and many businesses need some of both. Our [fractional CMO services](/solutions-fractional-cmo) cover the marketing-leadership side.',
        ],
      },
      {
        heading: 'Do you need a fractional CAIO?',
        body: ['You probably do if:'],
        list: [
          'You generate leads but lose them to slow responses or no follow-up system',
          'You pay for marketing but can\'t clearly trace what\'s working',
          'Your CRM isn\'t used properly, or at all',
          'Your team spends hours on data entry, confirmations, and scheduling',
          'You rely on referrals with no second lead source',
        ],
      },
      {
        heading: 'You might not need one yet if',
        list: [
          'You\'re at capacity and not focused on growth right now',
          'You already have an in-house team with clear ownership of AI systems',
        ],
      },
      {
        heading: 'Read more',
        wide: true,
        body: [
          'For the longer version, with what the role looks like inside a real business, read [meet the fractional Chief AI Officer](/blog/meet-the-fractional-chief-ai-officer-the-role-every-smb-will-wish-it-hired-first).',
        ],
      },
    ],
  },

  faqsEyebrow: '04 · Questions',
  faqsTitle: 'Frequently asked.',
  faqs: [
    {
      question: 'What does a fractional Chief AI Officer do?',
      answer: 'A fractional Chief AI Officer leads AI across your business on a part-time, month-to-month basis. They audit where leads, time, and revenue are leaking, build a prioritized AI roadmap, install the systems inside your own accounts — content and SEO, lead follow-up, booking, CRM — train your team to run them, and report on results.',
    },
    {
      question: 'What does CAIO stand for?',
      answer: 'CAIO stands for Chief AI Officer: the executive responsible for a company\'s AI strategy and its implementation. A fractional CAIO fills that role part-time for businesses that need the leadership but not a full-time executive.',
    },
    {
      question: 'How is a Chief AI Officer different from a CTO?',
      answer: 'Both roles focus on technology, but a Chief Technology Officer oversees the company\'s whole technology landscape, while a Chief AI Officer concentrates on AI strategy and implementation: where AI fits, what to build, and whether it pays off.',
    },
    {
      question: 'Do we own what you build?',
      answer: 'Yes. Every system is built in your accounts — your CRM, your website, your tools — and stays yours whether or not you keep working with us.',
    },
    {
      question: 'How is a fractional CAIO priced?',
      answer: 'Pricing is monthly, with no long-term contracts. Current packages are listed on our pricing page, and the first call is where we scope what your business actually needs.',
    },
  ],

  related: {
    links: [
      { kind: 'Service', label: 'Fractional CMO services', to: '/solutions-fractional-cmo', desc: 'Executive marketing leadership, part-time.' },
      { kind: 'Service', label: 'AI automation agency', to: '/solutions-ai-automation', desc: 'Automations for the repetitive work across your business.' },
      { kind: 'Service', label: 'AI agent development', to: '/solutions-ai-agents', desc: 'Custom AI agents that act inside your tools.' },
    ],
  },

  cta_label: 'Book a Strategy Session',
  cta_link: 'book-strategy-session',
};

export default function SolutionsFractionalCaio() {
  return <ServicePagePro service={service} />;
}
