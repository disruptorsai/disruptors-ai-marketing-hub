// Glossary — CRM & follow-up (and lead generation). TERMS: terms added 3 Dec 2026. PAGES: page
// content for every term in the group (see src/data/glossary.js).

export const TERMS = [
  {
    slug: 'gohighlevel-vs-hubspot',
    term: 'GoHighLevel vs. HubSpot',
    definition:
      'GoHighLevel and HubSpot are both CRM and marketing platforms. GoHighLevel bundles texting, calendars, funnels, reputation tools and automation in one account and is popular with agencies and local service businesses. HubSpot is a modular platform with separate marketing, sales and service products, popular with B2B companies and larger teams.',
    links: [{ label: 'CRM management', to: '/solutions-crm-management' }],
  },
  {
    slug: 'lead-generation',
    term: 'Lead generation',
    definition:
      'Lead generation is attracting potential customers and capturing their contact details so the business can follow up, through search, ads, social media, referrals, content, events or outbound outreach. A lead is someone who has shown interest; turning leads into customers is the job of follow-up and sales.',
    links: [{ label: 'Lead generation services', to: '/solutions-lead-generation' }],
  },
  {
    slug: 'lead-magnet',
    term: 'Lead magnet',
    definition:
      'A lead magnet is something useful a business offers in exchange for contact details, such as a checklist, guide, quote calculator, free inspection, audit or discount, so visitors who aren\'t ready to buy today can still be followed up with.',
    links: [],
  },
  {
    slug: 'sales-funnel',
    term: 'Sales funnel',
    definition:
      'A sales funnel is the path a buyer takes from first hearing about a business to becoming a customer, usually shown as stages: awareness, interest, consideration, decision and purchase. Fewer people make it through each stage, and measuring the drop-off shows where to improve.',
    links: [],
  },
  {
    slug: 'marketing-automation',
    term: 'Marketing automation',
    definition:
      'Marketing automation is software that runs repetitive marketing tasks automatically, such as sending emails and texts on triggers, segmenting contacts, scoring leads and posting content, so every lead gets timely, relevant follow-up without someone doing it by hand.',
    links: [{ label: 'AI automation', to: '/solutions-ai-automation' }],
  },
  {
    slug: 'sms-marketing',
    term: 'SMS marketing',
    definition:
      'SMS marketing is sending text messages to customers and leads, such as appointment confirmations, follow-ups, offers and review requests. Texts are read quickly, but in the U.S. they require the recipient\'s consent, and business numbers must be registered for A2P 10DLC to send at scale.',
    links: [],
  },
  {
    slug: 'appointment-setting',
    term: 'Appointment setting',
    definition:
      'Appointment setting is the work of contacting leads and booking them into a meeting, estimate, consultation or demo with the person who will sell or deliver the service. It can be done by in-house staff, an outsourced team or an AI appointment setter.',
    links: [],
  },
  {
    slug: 'appointment-reminders',
    term: 'Appointment reminders',
    definition:
      'Appointment reminders are automatic messages, usually texts and emails, sent before a scheduled appointment to confirm it, share details and make rescheduling easy. They reduce no-shows and last-minute cancellations.',
    links: [],
  },
  {
    slug: 'customer-lifetime-value',
    term: 'Customer lifetime value (CLV)',
    definition:
      'Customer lifetime value (CLV or LTV) is the total revenue, or better the gross profit, a business can expect from one customer over the whole relationship, including repeat jobs, maintenance plans and referrals. It sets how much the business can afford to spend to win a customer.',
    links: [],
  },
  {
    slug: 'customer-acquisition-cost',
    term: 'Customer acquisition cost (CAC)',
    definition:
      'Customer acquisition cost (CAC) is what it costs on average to win one new customer: total marketing and sales spend over a period divided by the number of new customers in that period.',
    links: [],
  },
  {
    slug: 'cost-per-lead',
    term: 'Cost per lead (CPL)',
    definition:
      'Cost per lead (CPL) is the average amount spent to generate one lead from a channel or campaign: spend divided by the number of leads. It\'s useful for comparing channels, but only alongside lead quality and how many leads become customers.',
    links: [],
  },
  {
    slug: 'conversion-rate',
    term: 'Conversion rate',
    definition:
      'A conversion rate is the percentage of people who take a desired action out of everyone who had the chance, such as visitors who submit a form, leads who book, or quotes that close. It is calculated as conversions divided by visitors (or leads, or quotes), times 100.',
    links: [],
  },
  {
    slug: 'landing-page',
    term: 'Landing page',
    definition:
      'A landing page is a web page built for one specific goal, usually capturing a lead or a booking, that visitors arrive at from an ad, email or link. It removes distractions and matches the promise that brought the visitor there.',
    links: [],
  },
  {
    slug: 'call-tracking',
    term: 'Call tracking',
    definition:
      'Call tracking assigns different phone numbers to different marketing sources, such as Google Ads, the Business Profile, the website or a mailer, so a business can see which channels make the phone ring, and often record and transcribe the calls.',
    links: [],
  },
];

const G = (slug) => `/glossary/${slug}`;

export const PAGES = {
  crm: {
    sections: [
      ['What a CRM does', `- Stores every contact with their history: calls, texts, emails, quotes and jobs.
- Tracks deals through a [sales pipeline](${G('sales-pipeline')}).
- Assigns leads and tasks so nothing is forgotten.
- Automates follow-up (see [CRM automation](${G('crm-automation')})).
- Reports on lead sources, conversion and revenue.`],
      ['Why small businesses need one', `Without a CRM, leads live in inboxes, phones and memory, and the ones that don't buy right away are usually lost. A CRM makes follow-up systematic and shows which marketing produces customers, so the budget goes where it works.`],
      ['Choosing a CRM', `Pick one your team will actually use, that connects to your phone, calendar, website forms and field-service or invoicing tools, and that can automate texts as well as email. Popular choices include HubSpot, Salesforce, [GoHighLevel](${G('gohighlevel')}), Pipedrive, and industry tools such as ServiceTitan or Jobber for home services. See [GoHighLevel vs. HubSpot](${G('gohighlevel-vs-hubspot')}).`],
    ],
    related: ['crm-automation', 'sales-pipeline', 'gohighlevel', 'lead-nurturing'],
  },
  'crm-automation': {
    sections: [
      ['Common CRM automations', `- New lead → instant text and email, assigned to a salesperson, task created.
- Missed call → [text back](${G('missed-call-text-back')}).
- Quote sent → follow-up sequence until accepted or declined.
- Appointment booked → confirmation and [reminders](${G('appointment-reminders')}).
- Job complete → review request, then a maintenance reminder months later.
- Deal stage changes → team notifications and pipeline updates.`],
      ['What makes it work', `Clean data and clear stages. Automations act on fields and tags, so if leads aren't entered consistently or stages mean different things to different people, the automation fires at the wrong time. Define the pipeline first, then automate.`],
      ['Adding AI', `AI can sit inside CRM workflows: replying to inbound texts, qualifying leads, summarizing calls into notes and suggesting next steps. See [AI lead qualification](${G('ai-lead-qualification')}).`],
    ],
    related: ['crm', 'workflow-automation', 'marketing-automation', 'drip-campaign'],
  },
  'sales-pipeline': {
    sections: [
      ['Example pipeline for a service business', `- New lead: an inquiry arrived.
- Contacted: a conversation has started.
- Appointment booked: estimate or consultation scheduled.
- Quote sent: proposal delivered.
- Won or lost: job booked, or the reason it wasn't.`],
      ['What to measure', `The number of deals at each stage, conversion rate between stages, average time spent in each stage and average deal value. Together they show whether the problem is too few leads, slow follow-up, low close rates or small jobs, and each problem needs a different fix.`],
      ['Pipeline vs. funnel', `A [sales funnel](${G('sales-funnel')}) describes the buyer's journey at a high level; a pipeline tracks actual deals and the team's actions on them. In practice the CRM pipeline is where the funnel becomes measurable.`],
    ],
    related: ['crm', 'sales-funnel', 'conversion-rate', 'lead-scoring'],
  },
  'speed-to-lead': {
    sections: [
      ['Why minutes matter', `A new lead is at peak interest the moment they reach out, and many contact several businesses at once. Research on web-lead response has long found that contacting leads within minutes, rather than hours, makes a business far more likely to reach and qualify them. The first business to respond often gets the job.`],
      ['How to improve it', `- Instant automated acknowledgment by text and email, personalized to the request.
- [Missed call text back](${G('missed-call-text-back')}) for unanswered calls.
- Lead alerts routed to whoever is available, with escalation if nobody responds.
- An [AI agent](${G('ai-agent')}) to start the conversation and book appointments after hours.`],
      ['Measure it', `Track median time from inquiry to first real reply, by source and by time of day. Nights and weekends are usually where the gaps are.`],
    ],
    related: ['missed-call-text-back', 'ai-lead-qualification', 'lead-nurturing', 'ai-appointment-setter'],
  },
  'missed-call-text-back': {
    sections: [
      ['How it works', `When a call to the business number isn't answered, the phone system or CRM detects it and sends a text within seconds, something like "Sorry we missed you, this is [business]. How can we help?" The caller replies by text, and the conversation lands in the shared inbox or with an AI agent that can answer and book.`],
      ['Why it works', `Callers who reach voicemail often hang up and call the next business. A text keeps them engaged with little effort on their part, and many people prefer texting anyway. For businesses that can't answer every call, such as technicians on jobs or busy front desks, it recovers leads that would otherwise be lost.`],
      ['Setting it up well', `Send it only during the right hours or with an after-hours version, make the message sound human, use a number that's registered for business texting (see [SMS marketing](${G('sms-marketing')})), and make sure someone, or an agent, actually replies.`],
    ],
    related: ['speed-to-lead', 'sms-marketing', 'ai-receptionist', 'crm-automation'],
  },
  'lead-nurturing': {
    sections: [
      ['What nurturing looks like', `- Helpful content: guides, tips, answers to common questions.
- Check-ins timed to the buyer's situation ("still planning that project for spring?").
- Reminders of offers, seasonal services or maintenance.
- Proof: reviews, project photos and [case studies](${G('case-study')}).
- Easy ways to take the next step whenever they're ready.`],
      ['Channels', `Email for longer content, text for short timely messages, retargeting ads, and occasional personal calls for high-value leads. The CRM decides who gets what based on their stage and interest (see [drip campaign](${G('drip-campaign')})).`],
      ['Why it pays', `Most leads don't buy on first contact. Without nurturing, those leads drift to whoever contacts them when they're finally ready. With it, the business stays the obvious choice, and the cost of those later sales is close to zero because the lead was already paid for.`],
    ],
    related: ['drip-campaign', 'database-reactivation', 'marketing-automation', 'mql-vs-sql'],
  },
  'drip-campaign': {
    sections: [
      ['Example drip for a quote request', `- Day 0: thank-you text plus the quote and a booking link.
- Day 2: short text asking if they have questions.
- Day 5: email with reviews and photos of similar jobs.
- Day 10: text with a seasonal note or financing option.
- Day 30: final check-in, then move to long-term nurturing.`],
      ['Drip vs. nurture', `"Drip" describes the mechanism (scheduled messages); [lead nurturing](${G('lead-nurturing')}) is the goal. Good drip campaigns stop or branch when the lead replies, books or buys. Nothing annoys a customer like a "still interested?" message after they've paid.`],
      ['Tips', `Keep messages short and personal, mix channels, include one clear next step per message, and review reply and unsubscribe rates to prune what doesn't work.`],
    ],
    related: ['lead-nurturing', 'marketing-automation', 'crm-automation', 'sms-marketing'],
  },
  'database-reactivation': {
    sections: [
      ['How a reactivation campaign works', `- Segment the database: old leads who never bought, past customers due for service, and customers who bought once.
- Write a short, personal message with a reason to reply now, such as a seasonal check, an update or a limited offer.
- Send by text and email, and handle replies quickly, often with an AI agent qualifying and booking.
- Book interested contacts and update the CRM.`],
      ['Why it works', `These contacts already know the business, and acquiring them has already been paid for. Even a modest response rate across a large list can produce booked work quickly, without new ad spend.`],
      ['Do it responsibly', `Only message people who gave consent, honor opt-outs immediately, clean bounced emails and wrong numbers first, and don't blast the whole list at once from a new number, because carriers and inbox providers may filter it. Teams that run this in-house often use [custom app development](/solutions-custom-apps) when the CRM cannot send and track the campaign cleanly.`],
    ],
    related: ['lead-nurturing', 'sms-marketing', 'customer-lifetime-value', 'ai-appointment-setter'],
  },
  'mql-vs-sql': {
    h1: 'MQL vs. SQL: what\'s the difference?',
    sections: [
      ['Side by side', `- MQL: engaged with marketing, for example downloaded a guide, attended a webinar or visited pricing pages. Handled by marketing nurturing.
- SQL: confirmed need, fit and timing, and agreed to talk. Handled by a sales conversation.`],
      ['How a lead moves from MQL to SQL', `Usually through [lead scoring](${G('lead-scoring')}) (enough points from fit and behavior) plus a qualification step, by a person or an AI, that checks the basics: right service, right area, real need, reasonable timeline. Agree on the definition between marketing and sales, or each team will blame the other's numbers.`],
      ['For local service businesses', `The distinction is often simpler: an MQL is someone who downloaded a guide or used a calculator; an SQL is someone who asked for a quote or booked an estimate. The point is the same: treat them differently, and nurture the first group until they become the second.`],
    ],
    related: ['lead-scoring', 'ai-lead-qualification', 'lead-nurturing', 'sales-funnel'],
  },
  'lead-scoring': {
    sections: [
      ['How points are assigned', `- Fit: right service, service area, property or company type, budget.
- Behavior: pages viewed (pricing, services), emails opened, replies, return visits.
- Intent signals: asked for a quote, requested a call, used a calculator.
- Negative points: outside the service area, student, competitor, no response in 60 days.`],
      ['Using the score', `Set thresholds: high scores get an immediate call, medium scores get nurtured, low scores get automated content only. Many CRMs, including HubSpot and GoHighLevel, can score automatically and trigger workflows when a score crosses a line.`],
      ['Keep it honest', `Check scores against what actually closed. If high-scoring leads don't buy more often than low-scoring ones, adjust the weights. A simple score that's maintained beats a complex one that isn't.`],
    ],
    related: ['mql-vs-sql', 'ai-lead-qualification', 'ideal-customer-profile', 'crm-automation'],
  },
  gohighlevel: {
    sections: [
      ['What\'s inside', `- CRM contacts, pipelines and a shared inbox for text, email, Facebook and Instagram messages and more.
- Calendars and online booking.
- Funnels, websites, forms and surveys.
- Workflow automation with triggers and actions.
- Reputation management (review requests and responses), and calling and texting from business numbers.`],
      ['Who uses it', `It's widely used by marketing agencies, which can white-label it for clients, and by local service businesses that want lead capture, texting, booking and follow-up in one system instead of several subscriptions.`],
      ['Things to know', `Its breadth means setup matters: phone numbers must be registered for business texting, workflows need testing, and the account should be owned by the business itself, not only by an agency's sub-account. See [GoHighLevel vs. HubSpot](${G('gohighlevel-vs-hubspot')}).`],
    ],
    related: ['crm', 'gohighlevel-vs-hubspot', 'crm-automation', 'missed-call-text-back'],
  },
  'pay-per-lead-vs-retainer': {
    h1: 'Pay per lead vs. retainer: which is better?',
    sections: [
      ['How each model works', `- Pay per lead: the business pays a set price for each lead (or each booked appointment or job, depending on the deal). Costs scale with results, and the provider carries the risk of campaigns that don't perform.
- Retainer: a fixed monthly fee for agreed work, such as strategy, campaigns, content or automation. Costs are predictable, and the provider is paid for effort and expertise.`],
      ['Questions to ask', `- What counts as a lead, and can bad leads be disputed?
- Are leads exclusive to you, or sold to competitors too?
- Who pays the ad spend, and who owns the ad accounts and data?
- What happens to the system if you stop?`],
      ['Which fits', `Pay per lead suits businesses with clear, high-value jobs that want to test a channel with limited risk. A retainer suits businesses that want to build lasting assets (rankings, content, automations, a CRM) that keep working beyond any single lead. Many use a mix.`],
    ],
    related: ['cost-per-lead', 'customer-acquisition-cost', 'lead-generation', 'local-services-ads'],
  },
  'gohighlevel-vs-hubspot': {
    h1: 'GoHighLevel vs. HubSpot: which is right for you?',
    sections: [
      ['Side by side', `- Best fit: GoHighLevel suits local service businesses and agencies; HubSpot suits B2B companies and growing sales and marketing teams.
- Strengths: GoHighLevel puts texting, calendars, funnels, reviews and automation in one account; HubSpot is polished and deep in marketing, sales and service, with a large app ecosystem.
- Pricing structure: GoHighLevel sells flat-price plans aimed at agencies; HubSpot has a free CRM tier, with paid hubs that scale by tier and seats.
- Learning curve: GoHighLevel is broad, and setup quality varies; HubSpot is easier to start and more structured.`],
      ['How to choose', `If most leads arrive by phone and text, the work is booking appointments, and you want one bill for many tools, GoHighLevel is often the practical choice. If you run a longer B2B sales process with email marketing, content and a growing team, HubSpot usually fits better. Check pricing for your team size and needs directly, since both change their plans.`],
      ['Either way', `The CRM matters less than the setup: a clear pipeline, connected lead sources, automated follow-up and a team that uses it. Make sure the account is in your company's name.`],
    ],
    related: ['gohighlevel', 'crm', 'crm-automation', 'marketing-automation'],
  },
  'lead-generation': {
    sections: [
      ['Inbound vs. outbound', `- Inbound: people find you, through search, maps, AI answers, social content, referrals and reviews. These leads usually convert better because they came looking.
- Outbound: you reach out first, through cold email, calls, direct mail or LinkedIn. It's useful for B2B and for filling gaps, but it needs careful targeting and compliance.`],
      ['Paid vs. organic', `Paid channels ([Google Ads](${G('google-ads')}), [Local Services Ads](${G('local-services-ads')}), [Meta ads](${G('meta-ads')})) produce leads quickly but stop when spending stops. Organic channels ([local SEO](${G('local-seo')}), content, reviews) take longer and keep producing. Most healthy businesses use both.`],
      ['Leads aren\'t the finish line', `The cheapest improvement is often converting more of the leads you already get: faster response, consistent follow-up and better booking. Measure [cost per lead](${G('cost-per-lead')}) alongside cost per customer.`],
    ],
    related: ['cost-per-lead', 'lead-magnet', 'sales-funnel', 'speed-to-lead'],
  },
  'lead-magnet': {
    sections: [
      ['Lead magnets that work for service businesses', `- Instant estimate or cost calculator.
- Free inspection, assessment or audit.
- Checklist ("10 signs your roof needs replacing").
- Buyer's guide comparing options and costs.
- Seasonal offer or maintenance-plan trial.`],
      ['What makes a good one', `It solves a real, specific problem for your ideal customer, is quick to consume, and naturally leads to your service. A calculator that ends with "book an exact quote" is better than a generic ebook.`],
      ['Then what?', `The lead magnet only starts the relationship. Follow it with a [nurture sequence](${G('lead-nurturing')}) by email and text, and route high-intent leads straight to a person.`],
    ],
    related: ['lead-generation', 'landing-page', 'lead-nurturing', 'mql-vs-sql'],
  },
  'sales-funnel': {
    sections: [
      ['Funnel stages and what fills them', `- Awareness: search visibility, social content, ads, referrals.
- Interest: the website, reviews, [lead magnets](${G('lead-magnet')}).
- Consideration: comparisons, case studies, quotes and consultations.
- Decision: proposal, follow-up, financing, guarantees.
- After the sale: reviews, referrals and repeat business.`],
      ['Finding the leak', `Measure the [conversion rate](${G('conversion-rate')}) between each stage. A business with plenty of traffic but few leads has a website problem; plenty of leads but few appointments means a follow-up problem; plenty of quotes but few wins means a sales or pricing problem.`],
      ['Funnel vs. pipeline', `The funnel is the buyer's view; the [sales pipeline](${G('sales-pipeline')}) is the team's tracked list of deals. Both should line up in the CRM.`],
    ],
    related: ['sales-pipeline', 'conversion-rate', 'lead-generation', 'landing-page'],
  },
  'marketing-automation': {
    sections: [
      ['What it typically automates', `- Welcome and follow-up sequences for new leads.
- Segmentation by service interest, location or behavior.
- [Lead scoring](${G('lead-scoring')}) and hand-off to sales.
- Re-engagement of quiet contacts.
- Review requests, referral asks and seasonal reminders.
- Reporting on opens, clicks, replies and conversions.`],
      ['Marketing automation vs. CRM automation', `Marketing automation focuses on attracting and nurturing leads; [CRM automation](${G('crm-automation')}) focuses on managing deals and customers. Platforms like HubSpot and GoHighLevel combine both.`],
      ['The human part', `Automation scales the message, not the judgment. Write sequences that sound like a person, stop them the moment someone replies or books, and review results monthly.`],
    ],
    related: ['crm-automation', 'drip-campaign', 'lead-nurturing', 'workflow-automation'],
  },
  'sms-marketing': {
    sections: [
      ['What businesses send', `- Transactional: confirmations, [reminders](${G('appointment-reminders')}), "technician on the way", invoices.
- Conversational: replies to inquiries, [missed call text back](${G('missed-call-text-back')}), follow-ups.
- Promotional: offers, seasonal reminders, [reactivation](${G('database-reactivation')}).`],
      ['Rules to follow (U.S.)', `- Get consent before texting, and written consent for marketing messages under the TCPA.
- Register business numbers for A2P 10DLC through your texting provider; unregistered traffic is filtered or blocked by carriers.
- Identify the business and honor STOP requests immediately.
- Respect quiet hours, and check state laws, some of which are stricter than federal rules.`],
      ['Making it effective', `Keep messages short, personal and expected; one clear action per text; and a real person or AI agent ready to answer replies, because SMS is a conversation channel, not a broadcast one.`],
    ],
    related: ['missed-call-text-back', 'appointment-reminders', 'drip-campaign', 'database-reactivation'],
  },
  'appointment-setting': {
    sections: [
      ['How it works', `The setter contacts new and existing leads, answers basic questions, qualifies them, and books a time on the right person's calendar, then confirms it. Good setters also re-book no-shows and follow up with people who weren't ready.`],
      ['In-house, outsourced or AI', `- In-house: the most control and product knowledge, but limited hours and capacity.
- Outsourced team: scales up quickly, but quality varies and needs training.
- [AI appointment setter](${G('ai-appointment-setter')}): instant response at any hour, consistent and scalable; needs good setup and a human hand-off.
Many businesses combine AI for first response with people for complex cases.`],
      ['What to measure', `Contact rate, booking rate, show rate and the close rate of booked appointments. A setter who books lots of meetings that don't show or don't close isn't helping.`],
    ],
    related: ['ai-appointment-setter', 'appointment-reminders', 'speed-to-lead', 'ai-lead-qualification'],
  },
  'appointment-reminders': {
    sections: [
      ['A typical reminder sequence', `- At booking: confirmation with date, time, address and what to expect.
- A day before: reminder with an easy confirm or reschedule option.
- A couple of hours before: final reminder, or "technician on the way" for field service.
- After a no-show: an automatic message offering to rebook.`],
      ['Why they matter', `Every no-show is a lost slot, and often a lost customer. Reminders cut no-shows, and the reschedule link turns cancellations into new bookings instead of silence.`],
      ['Tips', `Text is usually the most effective channel; include the name of the person they'll see; let replies reach a real inbox; and make sure reminders update automatically when an appointment changes.`],
    ],
    related: ['appointment-setting', 'sms-marketing', 'crm-automation', 'ai-appointment-setter'],
  },
  'customer-lifetime-value': {
    sections: [
      ['A simple way to estimate it', `Average job value × average number of jobs per customer over the relationship × gross margin. Add the value of referrals if you can track them. For example, a customer worth $400 per visit with two visits a year for five years at 50% margin has a CLV of about $2,000 in gross profit.`],
      ['Why it matters', `CLV sets the ceiling on what you can spend to win a customer. Comparing it with [customer acquisition cost](${G('customer-acquisition-cost')}) shows whether marketing is profitable. Businesses with high CLV, such as those with maintenance plans and repeat services, can outspend competitors for new customers.`],
      ['How to raise it', `Maintenance plans and memberships, follow-up for related services, [review](${G('review-generation')}) and referral programs, and staying in touch through the CRM so past customers come back instead of searching again.`],
    ],
    related: ['customer-acquisition-cost', 'database-reactivation', 'marketing-budget', 'roas'],
  },
  'customer-acquisition-cost': {
    sections: [
      ['How to calculate it', `CAC = (marketing spend + sales costs) ÷ new customers in the same period. Include ad spend, agency and software fees, and the share of salaries spent on marketing and sales for an honest number. Calculate it by channel too, to see which sources are efficient.`],
      ['What a good CAC is', `It depends on what a customer is worth. Compare CAC with [customer lifetime value](${G('customer-lifetime-value')}): if lifetime gross profit is several times CAC, there's room to grow spend; if CAC approaches or exceeds it, the business loses money on growth.`],
      ['How to lower it', `Improve conversion at every stage, from website to follow-up to close; invest in channels that compound, such as SEO, reviews and referrals; and reactivate existing contacts. Faster lead response alone can lower CAC, because more of the leads you already paid for become customers.`],
    ],
    related: ['customer-lifetime-value', 'cost-per-lead', 'roas', 'marketing-budget'],
  },
  'cost-per-lead': {
    sections: [
      ['How to calculate it', `CPL = spend on a channel ÷ leads from that channel in the same period. Count only real leads (actual inquiries), not spam or duplicates, and use [call tracking](${G('call-tracking')}) so phone leads are counted.`],
      ['Why CPL alone misleads', `A channel with a $20 CPL whose leads rarely buy is worse than one at $80 whose leads often do. Always pair CPL with lead-to-customer rate, or go further to cost per booked appointment and [customer acquisition cost](${G('customer-acquisition-cost')}).`],
      ['Lowering it', `Tighter targeting, better ad-to-page match, clearer [landing pages](${G('landing-page')}) and offers, and fixing tracking so budget isn't spent on sources that can't be measured.`],
    ],
    related: ['customer-acquisition-cost', 'conversion-rate', 'cost-per-click', 'pay-per-lead-vs-retainer'],
  },
  'conversion-rate': {
    sections: [
      ['Conversion rates worth tracking', `- Website visitor → lead.
- Lead → contacted.
- Contacted → appointment booked.
- Appointment → quote, and quote → sale.
- Ad click → lead, per campaign.`],
      ['What moves it', `Speed (both page speed and response speed), clarity of the offer, trust signals such as reviews and guarantees, fewer form fields, a visible phone number and booking option, and consistent follow-up. On the sales side: a fast quote, clear options and follow-up until a decision.`],
      ['Testing changes', `Change one thing at a time and give it enough traffic to judge (see [A/B testing](${G('ab-testing')})). Small businesses with low traffic often get more from fixing obvious problems than from fine-grained tests.`],
    ],
    related: ['landing-page', 'sales-funnel', 'ab-testing', 'cost-per-lead'],
  },
  'landing-page': {
    sections: [
      ['What a high-converting landing page has', `- A headline that matches the ad or link that brought the visitor.
- One clear call to action: call, book or request a quote.
- Proof: reviews, ratings, photos, guarantees, licenses.
- The key details: service area, what's included, how it works.
- A short form and a click-to-call number, fast on mobile.`],
      ['Landing page vs. homepage', `A homepage serves many audiences and goals. A landing page serves one, which is why sending paid traffic to a dedicated page usually converts better than sending it to the homepage.`],
      ['Measure it', `Track conversions with [conversion tracking](${G('conversion-tracking')}) and calls with [call tracking](${G('call-tracking')}), and compare versions with [A/B testing](${G('ab-testing')}) when traffic allows.`],
    ],
    related: ['conversion-rate', 'ab-testing', 'lead-magnet', 'ppc'],
  },
  'call-tracking': {
    sections: [
      ['How it works', `Each source gets its own forwarding number, or the website swaps the displayed number by visitor source (dynamic number insertion). Calls ring through to the business as normal, while the system logs the source, caller, duration and often a recording and transcript, and can send the data to Google Ads and the CRM.`],
      ['Why it matters', `For many service businesses, most leads arrive by phone. Without call tracking, those leads are invisible in reporting, so channels that drive calls look like they don't work and budgets get cut in the wrong place.`],
      ['Using the recordings', `Recordings and transcripts show how calls are handled: missed calls, slow answers, lost bookings. AI can now summarize calls, score them and flag missed opportunities automatically.`],
    ],
    related: ['conversion-tracking', 'marketing-attribution', 'cost-per-lead', 'google-business-profile'],
  },
};
