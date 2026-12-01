import React from 'react';
import ServicePagePro from '../components/solutions/ServicePagePro';

// AI Automation on the locked Hybrid template (ServicePagePro).
// Framing: outcome-led — automate the busywork across the whole business (marketing, sales,
// ops, support); revenue is a downstream outcome, not the headline. Positioning: fractional
// Chief AI Officer, systems built in + owned by the client. SEO/GEO: "AI automation" leads the
// subhead's first sentence; FAQs are self-contained, liftable answers.
//
// Keyword map row 4 (Rico, SOP-SEO-01, 2026-11-24): primary "ai automation agency" (3.3K, KD 6);
// secondaries "ai automation services", "ai automation agency services", "ai automation
// consulting services". The definition query "what is ai automation" belongs to the blog post
// /blog/what-ai-automation-really-is-…, so this page leads with the agency/service angle and
// links to that post instead of competing with it.
const service = {
  title: 'AI Automation Agency Services',
  seoTitle: 'AI Automation Agency & Services | Disruptors Media',
  seoDescription:
    'Disruptors Media is an AI automation agency: we find the repetitive work in your business, automate it, and install it in your own accounts so you own it.',
  eyebrow: 'AI Automation Agency',
  headline: 'An AI automation agency that builds systems you own.',
  headlineAccent: 'own',
  heroImage: 'https://ulfnzcniivkjtfaoxfmi.supabase.co/storage/v1/object/public/site-assets/videos/v1/dmsite/services/ai-automation.jpg',
  // heroVideo omitted — no ai-automation.mp4 exists (404 on Supabase); uses the poster image.
  stats: [
    { value: 24, suffix: '/7', label: 'Always-on operation' },
    { display: '10 – 30', suffix: ' hrs', label: 'Reclaimed / week' },
    { display: '4 – 8', suffix: ' wks', label: 'To full deployment' },
    { value: 100, suffix: '%', label: 'Owned by you' },
  ],
  subhead:
    'We\'re an AI automation agency: we find the repetitive, manual work across your marketing, sales, operations, and support, build automations that handle it, and install them in your own accounts — so your team spends time on the work that moves the business forward, and you own everything we build.',

  chips: ['Marketing', 'Sales', 'Operations', 'Customer Support', 'Content', 'Reporting'],

  platform: {
    label: 'The Engine',
    title: 'One system for the whole business.',
    body: "Whatever eats your team's time — follow-ups, data entry, content, reporting — we automate it. One connected system that scales with you, and you keep everything we build.",
    features: [
      { num: '01', title: 'Live in weeks', desc: 'Pre-built templates get your automations running fast — signup to working system in a fraction of the usual time.', viz: 'terminal' },
      { num: '02', title: 'Intelligent Routing', desc: 'Send anything to the right place — leads, tickets, tasks — based on intent, priority, and context. Nothing slips.', viz: 'routing' },
    ],
    mini: [
      { icon: 'sync', title: 'Real-time Sync', desc: 'Bi-directional CRM updates.' },
      { icon: 'own', title: 'You Own It', desc: 'Infrastructure you keep.' },
      { icon: 'alwayson', title: '24/7 Operation', desc: 'Runs while you sleep.' },
      { icon: 'handoff', title: 'Full Handoff', desc: 'Docs + training included.' },
    ],
  },

  outcomesEyebrow: '02 · Outcomes',
  outcomesTitle: 'What it changes.',
  outcomes: [
    { icon: 'timeback', title: 'Get your time back', desc: 'Automate the repetitive work and reclaim 10–30 hours a week for the things only your team can do.' },
    { icon: 'team', title: 'Scale without hiring', desc: 'Handle more volume with the same team. The system absorbs the work that would otherwise force you to add headcount.' },
    { icon: 'growth', title: 'Grow, measurably', desc: 'Faster response and consistent follow-up convert more of what you already have — and it compounds over time.' },
  ],

  processEyebrow: '03 · Process',
  processTitle: 'How we install it.',
  process: [
    { title: 'Discovery & Audit', description: "We map where your team's time goes and where the biggest wins are." },
    { title: 'Strategy & Design', description: 'We design automation around your workflows and the tools you already use.' },
    { title: 'Build & Integration', description: 'Built into your stack — GoHighLevel, n8n, CRM, custom AI — validated end to end.' },
    { title: 'Optimize & Hand Off', description: 'Documented and transferred. It keeps working — and compounding — without us.' },
  ],

  successStory: {
    metric: 'Beyond forecast',
    quote: 'They optimized our go-to-market strategy, overdelivering beyond forecasts by large margins.',
    name: 'Alde Nguyen',
    company: 'Google Review',
  },

  explainer: {
    eyebrow: 'The guide',
    title: 'What our AI automation services include.',
    intro:
      'An AI automation agency designs, builds, and maintains automations for your business. That\'s different from a software vendor, which sells you a tool and leaves the setup to you, and from doing it yourself, which costs your team the time you were trying to save. If you\'re new to the topic, start with [what AI automation is](/blog/what-ai-automation-really-is-and-the-busywork-it-kills-in-your-first-30-days).',
    sections: [
      {
        heading: 'AI automation services we build',
        list: [
          'Lead follow-up and speed to lead: instant replies to new inquiries and missed calls, then timed follow-up',
          'CRM updates: new leads, notes, and pipeline stages entered automatically, not by hand',
          'Booking and reminders: scheduling, confirmations, and no-show reminders',
          'Lead routing: every lead, ticket, or task sent to the right person based on intent and priority',
          'Content production and publishing workflows',
          'Reporting: the numbers you check every week, pulled together automatically',
        ],
      },
      {
        heading: 'AI automation consulting, then done for you',
        body: [
          'Every engagement starts with the consulting part: we audit where your team\'s time goes and rank what to automate by impact. You don\'t need to arrive with a plan.',
          'Then we build it. Automations are wired into the tools you already use (GoHighLevel, n8n, Make, Zapier, your CRM, and custom AI models), tested end to end, documented, and handed over with training.',
        ],
      },
      {
        heading: 'Why ownership matters',
        body: [
          'Many agencies build automations inside their own accounts, so the day you stop paying, the system stops running. We build inside your accounts. If the engagement ends, the automations, the data, and the documentation stay with you.',
        ],
      },
      {
        heading: 'How to choose an AI automation agency',
        body: [
          'Ask whose accounts the systems will live in, what the first 30 days deliver, which tools they build on, and what happens when something breaks. We wrote a full checklist: [how to choose an AI automation agency](/blog/how-to-vet-an-ai-automation-agency-before-you-hand-over-50k).',
          'Not sure whether you need simple automation or an AI agent that makes decisions? See [AI agents vs. automation](/blog/ai-agents-vs-automation-which-one-your-business-actually-needs-and-when-you-need).',
        ],
      },
    ],
  },

  related: {
    links: [
      { kind: 'Service', label: 'AI agent development', to: '/solutions-ai-agents', desc: 'Custom AI agents that take multi-step action inside your tools.' },
      { kind: 'Service', label: 'CRM automation', to: '/solutions-crm-management', desc: 'CRM setup, automated follow-up, and a live pipeline.' },
      { kind: 'Guide', label: 'How to choose an AI automation agency', to: '/blog/how-to-vet-an-ai-automation-agency-before-you-hand-over-50k', desc: 'The questions to ask before you sign.' },
    ],
  },

  faqsEyebrow: '04 · Questions',
  faqsTitle: 'Frequently asked.',
  faqs: [
    {
      question: 'What is AI automation, exactly?',
      answer: "It's intelligent software that runs repetitive business tasks — things like lead follow-up, data entry, content, scheduling, and reporting — without anyone doing them by hand. It works across marketing, sales, operations, and support, so your team can focus on the work that needs a human.",
    },
    {
      question: "I'm not sure what I'd even automate. Can you help?",
      answer: "That's exactly what the first call is for. We audit where your team's time goes, then show you the highest-impact things to automate first. You don't need to arrive with a plan — that's our job.",
    },
    {
      question: 'How is this different from hiring a marketing agency?',
      answer: 'A traditional agency rents you services and keeps the systems. We act as your fractional Chief AI Officer and build the infrastructure inside your business — you own everything we install. That means full-agency output without the ongoing retainer or dependency.',
    },
    {
      question: 'What tools do you work with, and how long does it take?',
      answer: 'GoHighLevel, n8n, Make, and Zapier, plus custom integrations and AI models. Simple workflows go live in 1–2 weeks; a full system typically takes 4–8 weeks depending on scope.',
    },
    {
      question: 'Do I need technical skills to run it?',
      answer: 'No. We build for non-technical teams and include full documentation and training. You own the system and are never locked in.',
    },
  ],

  cta_label: 'Book a Strategy Session',
  cta_link: 'book-strategy-session',
};

export default function AiAutomation() {
  return <ServicePagePro service={service} />;
}
