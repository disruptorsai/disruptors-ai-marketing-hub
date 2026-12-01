import React from 'react';
import ServicePagePro from '../components/solutions/ServicePagePro';

// AI Agents / Agentic AI on the locked Hybrid template (ServicePagePro).
// New page (added per keyword research: "ai agents" ~60.5K/mo +15% YoY and "agentic ai"
// ~110K/mo +39% YoY are the two highest-volume on-trend terms in the site's validated
// keyword set, and previously had zero dedicated content — closest existing coverage was
// solutions-ai-automation, which is framed as "automation" rather than "agents").
// Framing: agents that take multi-step action inside real tools, not single-turn chatbots.
// No successStory — every real, verified testimonial on file is already assigned to another
// service page; omitting rather than reusing/fabricating one (successStory is optional in
// ServicePagePro — solutions-seo-geo and solutions-fractional-cmo already ship without one).
//
// Keyword map row 10 (Rico, SOP-SEO-01, 2026-11-24): primary "ai agent development agency"
// (250, KD 11; top 10 is development-company service pages); secondaries "ai agent agency",
// "custom ai agents for business". The broad "ai agents for business" SERP is BCG/Deloitte/
// Microsoft/IBM with no agency pages, so this page no longer chases it. "what is agentic ai"
// and "ai agent vs chatbot" belong to blog posts, which this page links to.
const service = {
  title: 'AI Agent Development',
  seoTitle: 'AI Agent Development Agency | Disruptors Media',
  seoDescription:
    'AI agent development agency: we design, build and deploy custom AI agents that qualify leads, follow up and update your CRM, inside your own tools.',
  eyebrow: 'AI Agent Development',
  headline: 'AI agent development that puts agents to work.',
  headlineAccent: 'work',
  heroImage: 'https://ulfnzcniivkjtfaoxfmi.supabase.co/storage/v1/object/public/site-assets/videos/v1/dmsite/services/ai-automation.jpg',
  stats: [
    { value: 24, suffix: '/7', label: 'Always-on operation' },
    { display: '10 – 30', suffix: ' hrs', label: 'Reclaimed / week' },
    { display: '2 – 6', suffix: ' wks', label: 'To first agent live' },
    { value: 100, suffix: '%', label: 'Owned by you' },
  ],
  subhead:
    'We\'re an AI agent development agency. We design, build, and deploy custom AI agents that reason, decide, and take multi-step action inside your real tools — qualifying leads, following up, updating your CRM, and escalating to a person only when one is actually needed.',

  chips: ['Lead Qualification', 'Follow-Up', 'Scheduling', 'CRM Updates', 'Support Triage', 'Reporting'],

  platform: {
    label: 'The Agent Stack',
    title: 'Agents that act, not just chat.',
    body: "Most \"AI chatbots\" just answer questions. Our agents are connected to your actual tools — CRM, calendar, inbox — so they can qualify a lead, book the call, and update the record end to end, without a human relaying information between systems.",
    features: [
      { num: '01', title: 'Reasons through multi-step tasks', desc: 'Agents break a goal into steps, use tools to complete each one, and adapt when something changes — not a single-turn reply.', viz: 'terminal' },
      { num: '02', title: 'Routes to the right system', desc: 'Every event — a new lead, a support ticket, a booking — gets picked up and routed to the right tool or person automatically.', viz: 'routing' },
    ],
    mini: [
      { icon: 'tools', title: 'Tool-Connected', desc: 'Acts inside your real stack.' },
      { icon: 'own', title: 'You Own It', desc: 'Infrastructure you keep.' },
      { icon: 'alwayson', title: '24/7 Operation', desc: 'Works nights and weekends.' },
      { icon: 'handoff', title: 'Full Handoff', desc: 'Docs + training included.' },
    ],
  },

  outcomesEyebrow: '02 · Outcomes',
  outcomesTitle: 'What it changes.',
  outcomes: [
    { icon: 'reliable', title: 'Nothing falls through', desc: 'An agent follows up on every lead and every task, every time — not just when someone remembers to.' },
    { icon: 'team', title: 'Scale without hiring', desc: 'One agent can carry the repetitive parts of several roles at once, freeing your team for the judgment calls.' },
    { icon: 'speed', title: 'Faster response, more revenue', desc: 'Agents respond in seconds instead of hours — consistently the single biggest lever on conversion.' },
  ],

  processEyebrow: '03 · Process',
  processTitle: 'How we install it.',
  process: [
    { title: 'Map the workflow', description: 'We identify which real workflow — lead follow-up, intake, scheduling — is the best first agent to build.' },
    { title: 'Design the agent', description: 'We define exactly what it can decide on its own, and where it hands off to a person.' },
    { title: 'Connect your tools', description: 'The agent is wired into your CRM, calendar, and inbox so it can actually take action, not just chat.' },
    { title: 'Launch & monitor', description: "It goes live, we monitor its decisions closely at first, and hand off full documentation once it's proven out." },
  ],

  explainer: {
    eyebrow: 'The guide',
    title: 'How AI agent development works.',
    intro:
      'An AI agent development agency turns one of your real workflows into software that can carry it out: it gets a goal, uses your tools to complete each step, and knows when to hand off to a person. Here\'s what that involves and where agents make sense.',
    sections: [
      {
        heading: 'Custom AI agents for business: common first builds',
        list: [
          'Lead qualification: asks the right questions and scores the lead before your team spends time on it',
          'Follow-up: keeps every lead and estimate moving with timed, personalized messages',
          'Scheduling: books, confirms, and reschedules appointments on your calendar',
          'CRM updates: records every conversation and moves deals through the pipeline',
          'Support triage: answers routine questions and routes the rest to the right person',
          'Reporting: pulls the numbers together and flags what needs attention',
        ],
      },
      {
        heading: 'What we build vs. what you get off the shelf',
        body: [
          'Off-the-shelf chatbots answer questions in a chat window. A custom agent is connected to your CRM, calendar, and inbox, so it can act on what it learns. We design it around how your business already works rather than forcing you into a vendor\'s template — the difference between [an AI agent and a chatbot](/blog/ai-agents-aren-t-chatbots-what-they-actually-do-and-why-your-competitors-are-alr).',
        ],
      },
      {
        heading: 'Guardrails and human handoff',
        body: [
          'Before an agent goes live, we agree with you on exactly what it can decide on its own and what it must escalate. Judgment calls, price exceptions, and sensitive situations go to your team. We watch its decisions closely after launch and tighten the rules where needed.',
        ],
      },
      {
        heading: 'Agent or automation?',
        body: [
          'If a task follows the same steps every time, plain automation is cheaper and more predictable. Agents earn their place when the work needs judgment: reading a reply, deciding what to ask next, choosing which tool to use. More on that in [AI agents vs. automation](/blog/ai-agents-vs-automation-which-one-your-business-actually-needs-and-when-you-need), or see our [AI automation agency](/solutions-ai-automation) services.',
        ],
      },
    ],
  },

  related: {
    links: [
      { kind: 'Service', label: 'AI automation agency', to: '/solutions-ai-automation', desc: 'Automations for the repetitive work across your business.' },
      { kind: 'Guide', label: 'AI agents for small business', to: '/blog/the-6-ai-agents-every-service-business-should-deploy-before-the-end-of-the-quart', desc: 'The six agents every service business should deploy first.' },
      { kind: 'Guide', label: 'What is agentic AI?', to: '/blog/agentic-ai-is-eating-software-what-agentic-actually-means-in-plain-english', desc: 'What "agentic" actually means, in plain English.' },
    ],
  },

  faqsEyebrow: '04 · Questions',
  faqsTitle: 'Frequently asked.',
  faqs: [
    {
      question: 'What is an AI agent, really?',
      answer: "An AI agent is software that can take a goal, break it into steps, use tools (like your CRM or calendar) to complete them, and adjust when something changes — instead of just replying to one message at a time. It's \"agentic\" because it can act, not just respond.",
    },
    {
      question: 'Is this different from a chatbot?',
      answer: 'Yes. A chatbot answers a question in a chat window. An agent is connected to your actual systems, so it can look up a record, update it, book a meeting, or escalate to a person — all as part of completing a task.',
    },
    {
      question: 'What can an agent do on its own, versus needing a human?',
      answer: 'That boundary is something we define with you up front. Common pattern: agents qualify and route leads, draft follow-ups, and handle scheduling on their own, while anything involving a judgment call, a price exception, or a sensitive situation gets escalated to your team.',
    },
    {
      question: 'How is this different from hiring a marketing agency?',
      answer: 'A traditional agency rents you services and keeps the systems. We act as your fractional Chief AI Officer and build the agent infrastructure inside your business — you own everything we install.',
    },
    {
      question: 'How long does it take to get an agent live?',
      answer: 'A single, well-scoped agent (like lead follow-up) is typically live in 2–4 weeks. A multi-agent system spanning several workflows takes 4–8 weeks depending on how many tools it needs to connect to.',
    },
  ],

  cta_label: 'Book a Strategy Session',
  cta_link: 'book-strategy-session',
};

export default function AiAgents() {
  return <ServicePagePro service={service} />;
}
