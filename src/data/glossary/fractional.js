// Glossary — Fractional leadership (& strategy). TERMS: terms added 3 Dec 2026. PAGES: page
// content for every term in the group (see src/data/glossary.js). No prices: we don't publish
// fractional rates, so cost pages explain what drives price instead.

export const TERMS = [
  {
    slug: 'fractional-caio',
    term: 'Fractional Chief AI Officer',
    definition:
      'A fractional Chief AI Officer (fractional CAIO) is an experienced AI leader who sets and runs a company\'s AI strategy part-time: choosing where AI will pay off, overseeing the build of AI systems, setting rules for responsible use and measuring results, without a full-time executive hire.',
    links: [{ label: 'fractional Chief AI Officer services', to: '/solutions-fractional-caio' }],
  },
  {
    slug: 'fractional-cmo-vs-agency',
    term: 'Fractional CMO vs. marketing agency',
    definition:
      'A fractional CMO is a part-time marketing executive who owns strategy, budget and results and directs the people doing the work. A marketing agency is a team that executes specific services, such as ads, SEO or content. Many companies use a fractional CMO to set direction and manage one or more agencies.',
    links: [{ label: 'Fractional CMO services', to: '/solutions-fractional-cmo' }],
  },
  {
    slug: 'when-to-hire-a-fractional-cmo',
    term: 'When to hire a fractional CMO',
    definition:
      'A company usually benefits from a fractional CMO when marketing has outgrown the founder or a junior marketer, spend is rising without clear results, or a growth push needs a plan, but the business isn\'t ready for the cost of a full-time CMO.',
    links: [{ label: 'Fractional CMO services', to: '/solutions-fractional-cmo' }],
  },
  {
    slug: 'ai-strategy',
    term: 'AI strategy',
    definition:
      'An AI strategy is a company\'s plan for where and how it will use AI: which problems are worth solving, which tools and systems to adopt or build, what data and skills are needed, how risks are managed, and how success will be measured.',
    links: [{ label: 'Fractional CAIO', to: '/solutions-fractional-caio' }],
  },
  {
    slug: 'ai-readiness-assessment',
    term: 'AI readiness assessment',
    definition:
      'An AI readiness assessment is a review of how prepared a business is to use AI effectively: its processes, data, tools, team skills and risk controls. It ends with a prioritized list of opportunities and the gaps to close first.',
    links: [{ label: 'AI automation consulting', to: '/solutions-ai-automation' }],
  },
  {
    slug: 'ai-roadmap',
    term: 'AI roadmap',
    definition:
      'An AI roadmap is the sequenced plan for putting an AI strategy into action: which AI projects happen in what order, who owns them, what each costs and what result it should deliver, usually starting with quick, measurable wins.',
    links: [{ label: 'Fractional CAIO', to: '/solutions-fractional-caio' }],
  },
  {
    slug: 'ai-governance',
    term: 'AI governance',
    definition:
      'AI governance is the set of policies and controls for how a company uses AI: which tools are approved, what data may be shared with them, who reviews AI output, how customers are told when they\'re dealing with AI, and how risks and mistakes are handled.',
    links: [],
  },
  {
    slug: 'marketing-strategy',
    term: 'Marketing strategy',
    seoTitle: 'Marketing Strategies: A One-Page Plan for Your Business',
    seoDescription: 'See how to build a marketing strategy around your customers, offer and channels, use a one-page planning format, and separate strategy from tactics.',
    definition:
      'A marketing strategy is the plan for how a business will win customers: who it targets, what it offers them and why they should choose it, which channels it uses to reach them, how much it spends, and how it measures results.',
    links: [{ label: 'Fractional CMO services', to: '/solutions-fractional-cmo' }],
  },
  {
    slug: 'go-to-market-strategy',
    term: 'Go-to-market strategy',
    definition:
      'A go-to-market (GTM) strategy is the plan for bringing a product, service or business into a market: the target customer, the offer and pricing, the message, the channels for reaching buyers and the sales process for converting them.',
    links: [],
  },
  {
    slug: 'marketing-audit',
    term: 'Marketing audit',
    definition:
      'A marketing audit is a structured review of everything a business does to attract and convert customers, including its website, search visibility, ads, reviews, CRM, follow-up and reporting, to find what\'s working, what\'s wasting money and what to fix first.',
    links: [{ label: 'Free marketing audit', to: '/marketing-audit' }],
  },
  {
    slug: 'ideal-customer-profile',
    term: 'Ideal customer profile (ICP)',
    definition:
      'An ideal customer profile (ICP) is a description of the type of customer that gets the most value from a business and is most valuable to it, defined by traits such as industry, size, location, need and budget. It guides targeting, messaging and which leads to prioritize.',
    links: [],
  },
  {
    slug: 'positioning',
    term: 'Positioning',
    definition:
      'Positioning is the place a business wants to hold in its customers\' minds compared with the alternatives: who it\'s for, what it does best and why that matters. Clear positioning makes marketing easier because every message reinforces the same reason to choose you.',
    links: [],
  },
  {
    slug: 'marketing-budget',
    term: 'Marketing budget',
    definition:
      'A marketing budget is the money a business sets aside for attracting and keeping customers, covering ad spend, tools, content, agencies and people, usually planned as a share of revenue or worked back from growth targets and the cost of acquiring a customer.',
    links: [],
  },
];

const G = (slug) => `/glossary/${slug}`;

export const PAGES = {
  'fractional-cmo': {
    sections: [
      ['What a fractional CMO does', `- Sets the marketing strategy: who to target, what to offer, which channels to use.
- Owns the budget and decides where each dollar goes.
- Builds or directs the team, whether employees, freelancers or agencies.
- Sets up measurement, so leads, cost per lead and revenue are tracked.
- Reports to the owner or leadership team on results, and adjusts.`],
      ['How it works', `A fractional CMO typically commits a set amount of time each month (often a few days a week or less) on a retainer, joins leadership meetings, and runs marketing like an executive would, just not full-time. Some focus purely on strategy and management; others also do hands-on work or bring an execution team.`],
      ['Who it\'s for', `Growing businesses, often with a few million to tens of millions in revenue, that need senior marketing judgment but can't justify a full-time executive. See [when to hire a fractional CMO](${G('when-to-hire-a-fractional-cmo')}) and [what it costs](${G('fractional-cmo-cost')}).`],
    ],
    related: ['fractional-cmo-cost', 'when-to-hire-a-fractional-cmo', 'fractional-cmo-vs-agency', 'fractional-cmo-vs-full-time-cmo'],
  },
  'fractional-cmo-cost': {
    h1: 'How much does a fractional CMO cost?',
    sections: [
      ['What drives the price', `- Time commitment: hours or days per month is the biggest factor.
- Scope: strategy and oversight only, or hands-on execution too.
- Experience and specialty: industry depth, company stage, track record.
- Whether a team comes with it: some fractional CMOs bring designers, media buyers or automation specialists.
- Engagement length: a short project vs. an ongoing retainer.`],
      ['How to compare it', `Compare against the full cost of a full-time CMO (salary, bonus, benefits, payroll taxes, equity and recruiting time), not just the salary. Also compare against what's being wasted now: ad spend without tracking, agencies without direction, and leads without follow-up.`],
      ['Getting value from it', `Agree on outcomes and reporting up front: the metrics that matter (leads, cost per lead, booked jobs, revenue), a 90-day plan, and a regular review. A fractional CMO should be judged on business results, not activity.`],
    ],
    related: ['fractional-cmo', 'fractional-cmo-vs-full-time-cmo', 'marketing-budget', 'pay-per-lead-vs-retainer'],
  },
  'fractional-cmo-vs-full-time-cmo': {
    h1: 'Fractional CMO vs. full-time CMO: which do you need?',
    sections: [
      ['Side by side', `- Cost: fractional is a monthly retainer; full-time means salary, benefits, bonus and often equity.
- Time: fractional is part-time on a set schedule; full-time is every day, fully embedded.
- Speed to start: fractional usually starts within weeks; full-time searches often take months.
- Breadth: a fractional CMO brings patterns from many companies; a full-time CMO builds deep company-specific knowledge.
- Commitment: fractional is easy to scale up, down or end; full-time is harder to change.`],
      ['When fractional fits better', `When marketing needs senior direction but not a full-time leader, when the budget can't support an executive salary, or when you want to prove the plan before building a department.`],
      ['When it\'s time for full-time', `When the marketing team is large enough to need daily leadership, when marketing is the core growth engine with a large budget, or when the fractional CMO's hours keep growing. Many companies use a fractional CMO to build the function and then help hire their full-time successor.`],
    ],
    related: ['fractional-cmo', 'fractional-cmo-cost', 'when-to-hire-a-fractional-cmo', 'fractional-executive'],
  },
  'fractional-executive': {
    sections: [
      ['Common fractional roles', `- [Fractional CMO](${G('fractional-cmo')}): marketing strategy and team.
- Fractional CFO: finance, forecasting and fundraising.
- Fractional COO: operations, systems and scaling.
- Fractional CTO: technology and product.
- [Fractional CAIO](${G('fractional-caio')}): AI strategy and implementation.`],
      ['Why companies use them', `Small and mid-sized companies need executive-level judgment before they can afford, or fill, every executive seat. Fractional leaders bring experience from many companies, start quickly, and can be scaled up or down as needs change.`],
      ['Making it work', `Give them real authority over their area, include them in leadership meetings, agree on clear outcomes and time commitments, and make sure the systems they build stay in the company's own accounts and documentation.`],
    ],
    related: ['fractional-cmo', 'fractional-caio', 'outsourced-cmo', 'fractional-marketing'],
  },
  'fractional-marketing': {
    sections: [
      ['What it can look like', `- A [fractional CMO](${G('fractional-cmo')}) setting strategy and managing vendors.
- A fractional marketing director or manager running day-to-day execution.
- A fractional team: strategist, content, ads and automation specialists sharing a retainer.`],
      ['Why businesses choose it', `It matches spend to stage. A business doing a few million a year rarely needs, or can keep busy, a full in-house team of specialists, but it does need the skills. Fractional marketing provides them part-time and can grow with the business.`],
      ['How it differs from an agency', `Agencies typically sell defined services. Fractional marketing usually takes ownership of the whole marketing function and its results, working as part of the company rather than as a vendor. The line blurs, so ask who owns the strategy and the numbers. See [fractional CMO vs. agency](${G('fractional-cmo-vs-agency')}).`],
    ],
    related: ['fractional-cmo', 'fractional-cmo-vs-agency', 'outsourced-cmo', 'marketing-strategy'],
  },
  'outsourced-cmo': {
    sections: [
      ['Outsourced vs. fractional vs. interim', `- Fractional: part-time on an ongoing basis.
- Interim: full-time for a fixed period, often to cover a gap or a transition.
- Outsourced: the umbrella term for any CMO who isn't an employee, which includes both of the above.`],
      ['What to look for', `Experience with companies of your size and type, a clear view of how they'll spend their time, examples of plans and reporting, comfort managing agencies and tools, and a commitment to building systems the company keeps if the engagement ends.`],
      ['Red flags', `Vague deliverables, no defined metrics, insistence on running everything through their own accounts, or a plan that's mostly "more content" without tying it to leads and revenue.`],
    ],
    related: ['fractional-cmo', 'fractional-executive', 'fractional-cmo-vs-agency', 'fractional-marketing'],
  },
  'chief-ai-officer': {
    sections: [
      ['What a CAIO is responsible for', `- [AI strategy](${G('ai-strategy')}): where AI should and shouldn't be used.
- Prioritizing projects by return and risk, in an [AI roadmap](${G('ai-roadmap')}).
- Choosing tools and partners, and overseeing builds.
- [AI governance](${G('ai-governance')}): policies, data protection and review.
- Training the team and measuring results.`],
      ['What CAIO means', `CAIO stands for Chief AI Officer. The role emerged as AI moved from experiments to core operations; large organizations, including U.S. federal agencies under a 2024 government directive, have named CAIOs to own AI adoption and risk.`],
      ['CAIO vs. CTO', `A CTO owns the technology stack overall. A CAIO focuses on where AI creates business value and how it's used responsibly across every department, including marketing, sales and operations, not only engineering. In smaller companies a [fractional CAIO](${G('fractional-caio')}) covers the role part-time.`],
    ],
    related: ['fractional-caio', 'ai-strategy', 'ai-governance', 'ai-roadmap'],
  },
  'fractional-caio': {
    sections: [
      ['What a fractional CAIO does', `- Runs an [AI readiness assessment](${G('ai-readiness-assessment')}) to find the best opportunities.
- Builds the [AI roadmap](${G('ai-roadmap')}) and prioritizes projects by payoff.
- Oversees the build of agents and automations, or builds them with a team.
- Sets [AI governance](${G('ai-governance')}): approved tools, data rules, review steps.
- Trains staff and reports results to leadership.`],
      ['Who it\'s for', `Small and mid-sized businesses that know AI could save time or grow revenue but don't have anyone senior to own it. A part-time leader avoids two common failures: scattered tool subscriptions nobody uses, and expensive projects with no clear return.`],
      ['Advisor or builder?', `Some fractional CAIOs only advise. Others also implement, building the automations and agents themselves. Ask which you're getting, and make sure anything built lives in your own accounts.`],
    ],
    related: ['chief-ai-officer', 'ai-strategy', 'ai-readiness-assessment', 'fractional-executive'],
  },
  'fractional-cmo-vs-agency': {
    h1: 'Fractional CMO vs. marketing agency: what\'s the difference?',
    sections: [
      ['Side by side', `- Role: a fractional CMO is a leader who decides what to do; an agency is a team that does specific work.
- Scope: a fractional CMO covers the whole marketing function; an agency covers its services, such as ads, SEO or content.
- Accountability: a fractional CMO answers for business results (leads, revenue); an agency answers for its deliverables and channel metrics.
- Point of view: a fractional CMO is channel-neutral; an agency naturally recommends what it sells.`],
      ['Which one you need', `If you know exactly what needs doing and need hands, hire an agency. If you're not sure where to spend, or you have several vendors and no one connecting their work to revenue, you need leadership first. A fractional CMO can then choose and manage agencies.`],
      ['Using both', `This is the most common setup for growing businesses: the fractional CMO sets strategy, budget and targets, and agencies or freelancers execute, with one owner of the numbers.`],
    ],
    related: ['fractional-cmo', 'fractional-marketing', 'when-to-hire-a-fractional-cmo', 'marketing-strategy'],
  },
  'when-to-hire-a-fractional-cmo': {
    h1: 'When should you hire a fractional CMO?',
    sections: [
      ['Signs it\'s time', `- The owner is still making every marketing decision and it's taking time from running the business.
- Marketing spend is growing but nobody can say which channels produce customers.
- You're juggling agencies and freelancers with no one directing them.
- A growth goal, new market or new service needs a real plan.
- You've hired junior marketers who need senior guidance.`],
      ['When it\'s too early', `If there's no budget to execute the plan, or the business hasn't yet found a repeatable offer that sells, a strategist may have little to work with. Fixing the basics (a clear offer, a working website, lead follow-up) often comes first.`],
      ['How to hire one', `Look for experience with businesses like yours, ask for sample plans and reports, check references, agree on scope, hours and the metrics they'll own, and start with a defined first 90 days. Make sure all accounts and data stay in your company's name.`],
    ],
    related: ['fractional-cmo', 'fractional-cmo-cost', 'fractional-cmo-vs-full-time-cmo', 'marketing-audit'],
  },
  'ai-strategy': {
    sections: [
      ['What a good AI strategy covers', `- Goals: the business outcomes AI should move, such as response time, capacity, cost or revenue.
- Use cases: specific processes where AI helps, ranked by value and feasibility.
- Build vs. buy: off-the-shelf tools vs. custom agents and automations.
- Data and systems: what must be cleaned up or connected first.
- People: who owns it, and training for the team.
- Guardrails: [AI governance](${G('ai-governance')}) and review.`],
      ['Common mistakes', `Starting with tools instead of problems, running scattered pilots that never reach production, and measuring activity ("we use ChatGPT") instead of outcomes ("we answer every lead in under a minute").`],
      ['For small businesses', `The best AI strategy is usually short: two or three high-value workflows, often lead response, follow-up and admin, done well and measured, then expanded. See [AI roadmap](${G('ai-roadmap')}).`],
    ],
    related: ['ai-roadmap', 'ai-readiness-assessment', 'chief-ai-officer', 'ai-governance'],
  },
  'ai-readiness-assessment': {
    sections: [
      ['What it reviews', `- Processes: where time goes, what's repetitive, where leads or tasks fall through.
- Data: whether customer and operational data is in a CRM or scattered across inboxes and spreadsheets.
- Tools: what's in use, what has [APIs](${G('api')}), and what overlaps.
- People: skills, appetite for change, who would own AI work.
- Risk: sensitive data, compliance needs, customer-facing exposure.`],
      ['What you get', `A short list of AI opportunities ranked by value and effort, the prerequisites for each (for example "get leads into one CRM first"), and a recommended starting point. That feeds the [AI roadmap](${G('ai-roadmap')}).`],
      ['Why do one first', `It prevents buying tools that don't fit and automating broken processes. Often the assessment shows the biggest win is basic automation, not advanced AI.`],
    ],
    related: ['ai-strategy', 'ai-roadmap', 'marketing-audit', 'business-process-automation'],
  },
  'ai-roadmap': {
    sections: [
      ['How a roadmap is structured', `- Now (first 30–90 days): quick wins with clear metrics, such as missed-call text back, instant lead response or automated review requests.
- Next: larger projects that build on those, such as AI agents for qualification and booking, or reporting automation.
- Later: bigger bets once data and processes are ready.
Each item names an owner, a cost, a success metric and its dependencies.`],
      ['Keeping it honest', `Review it quarterly. Kill projects that don't hit their metric, double down on those that do, and update for new tools; AI capabilities change fast, so a roadmap longer than a year should be loose at the end.`],
      ['Who builds it', `Usually a [Chief AI Officer](${G('chief-ai-officer')}), a fractional one, or an AI consultant, working with the owner and department leads.`],
    ],
    related: ['ai-strategy', 'ai-readiness-assessment', 'fractional-caio', 'ai-automation'],
  },
  'ai-governance': {
    sections: [
      ['What a small-business AI policy covers', `- Approved tools and accounts (business accounts, not personal).
- What data must never go into AI tools: customer financial details, health information, passwords and the like.
- When AI output needs a human check before use (see [human in the loop](${G('human-in-the-loop')})).
- Disclosure: when customers should be told they're talking to AI.
- Who owns AI decisions and how problems are reported.`],
      ['Why it matters', `Without rules, staff use whatever tools they like with whatever data they have. Governance protects customer data, keeps AI-generated content accurate, and helps the business meet regulations that increasingly apply to AI use, including rules on AI phone calls and on data privacy.`],
      ['Keep it practical', `A two-page policy people actually follow beats a long document nobody reads. Review it as tools and laws change.`],
    ],
    related: ['ai-strategy', 'human-in-the-loop', 'chief-ai-officer', 'ai-hallucination'],
  },
  'marketing-strategy': {
    sections: [
      ['The core questions', `- Who exactly are we for? (see [ideal customer profile](${G('ideal-customer-profile')}))
- Why should they choose us over the alternatives? (see [positioning](${G('positioning')}))
- Where do they look when they need us: search, AI tools, referrals, social?
- What's the path from first contact to customer, and where does it leak?
- How much can we spend to win a customer, and how will we measure it?`],
      ['Strategy vs. tactics', `Strategy is the choices: target, message, channels, budget. Tactics are the execution: the ads, posts, emails and pages. Most marketing problems come from jumping to tactics without the choices, which shows up as busy activity with unclear results.`],
      ['A practical format', `One page: target customer, positioning, three priority channels, the funnel and follow-up, budget, and the five numbers that will be tracked monthly. The page should also say how you will use [AI content](${G('ai-content')}), keep [internal linking](${G('internal-linking')}) clear, and measure results in [Google Analytics 4 (GA4)](${G('google-analytics-4')}). Revisit it every quarter.`],
    ],
    related: ['go-to-market-strategy', 'ideal-customer-profile', 'positioning', 'marketing-budget'],
  },
  'go-to-market-strategy': {
    sections: [
      ['The parts of a GTM plan', `- Market and [ideal customer profile](${G('ideal-customer-profile')}).
- Offer and pricing, and how they compare with the alternatives.
- Message: the problem you solve and why you're the better choice.
- Channels: how buyers will discover you.
- Sales motion: how leads become customers (self-serve, consultative, field sales).
- Targets: what success looks like in the first months.`],
      ['When you need one', `Launching a new business, service line or location; entering a new customer segment; or relaunching after a pivot. Service businesses expanding to a new city need a mini GTM plan too: which services, which neighborhoods, which channels.`],
      ['GTM vs. marketing strategy', `A [marketing strategy](${G('marketing-strategy')}) is ongoing; a GTM strategy is focused on a specific launch or expansion and includes sales and pricing decisions alongside marketing.`],
    ],
    related: ['marketing-strategy', 'ideal-customer-profile', 'positioning', 'sales-funnel'],
  },
  'marketing-audit': {
    sections: [
      ['What a thorough audit covers', `- Website: speed, clarity of offer, calls to action, conversion paths.
- Search: rankings, [Google Business Profile](${G('google-business-profile')}), [technical SEO](${G('technical-seo')}) and AI visibility.
- Reviews and reputation across platforms.
- Paid ads: targeting, spend efficiency, [conversion tracking](${G('conversion-tracking')}).
- Lead handling: response time, follow-up, CRM use.
- Measurement: whether the business can tell which channels produce customers.`],
      ['What you should get', `A ranked list of fixes with the expected impact and effort for each, not just a list of problems. The best audits find a few high-impact issues, such as leads going unanswered or ads running without tracking.`],
      ['How often', `A full audit yearly, or before a big change in budget or direction, with lighter monthly checks of the key numbers.`],
    ],
    related: ['marketing-strategy', 'ai-readiness-assessment', 'technical-seo', 'conversion-rate'],
  },
  'ideal-customer-profile': {
    sections: [
      ['How to define one', `Start from your best existing customers: the ones who pay well, buy again, refer others and are easy to serve. Note what they have in common: job type, property type, location, company size, how they found you, what triggered the purchase. That pattern is your ICP.`],
      ['ICP vs. buyer persona', `An ICP describes the type of customer or company to target. A buyer persona describes the person making the decision: their role, worries and how they research. B2B businesses usually use both; consumer service businesses often focus on customer and job type.`],
      ['How it\'s used', `- Choosing which keywords, ads and channels to invest in.
- Writing messages that speak to the right problems.
- Qualifying and [scoring leads](${G('lead-scoring')}).
- Deciding which customers to say no to.`],
    ],
    related: ['positioning', 'marketing-strategy', 'lead-scoring', 'go-to-market-strategy'],
  },
  positioning: {
    sections: [
      ['A simple positioning statement', `For [target customer] who [need or problem], we are the [category] that [key benefit], unlike [alternative], because [proof]. For example: for homeowners with older houses who need electrical upgrades, we're the electricians who specialize in panel and wiring replacement, with fixed quotes before work starts.`],
      ['Signs of weak positioning', `- Your website could belong to any competitor if you swapped the logo.
- You compete mostly on price.
- Your team describes the business differently every time.
- AI tools and customers can't say what you're best at.`],
      ['Why it matters more with AI search', `When an AI assistant recommends businesses, it summarizes what each is known for. A clear, consistent specialty stated on your site and echoed in reviews and listings gives it something specific to say about you.`],
    ],
    related: ['ideal-customer-profile', 'marketing-strategy', 'brand-voice', 'go-to-market-strategy'],
  },
  'marketing-budget': {
    sections: [
      ['Two ways to set one', `- Percent of revenue: a fixed share of current or target revenue. It's simple, but disconnected from what growth actually costs.
- Goal-based: work back from the target. New customers needed × [customer acquisition cost](${G('customer-acquisition-cost')}) = budget, plus tools and people. This is more accurate once you know your numbers.`],
      ['What it should cover', `Ad spend, software (CRM, scheduling, reporting), content and creative, agency or freelancer fees, any in-house marketing staff, and a test budget for new channels.`],
      ['Spending it well', `Put most of the budget into proven channels, keep a slice for experiments, and review monthly against cost per lead and cost per customer. Fixing follow-up and conversion first often does more than raising spend, because it makes every dollar you already spend work harder.`],
    ],
    related: ['customer-acquisition-cost', 'roas', 'marketing-strategy', 'fractional-cmo-cost'],
  },
};
