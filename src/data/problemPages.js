/** Problem-based landing pages. Written for service businesses, with home services and construction examples. */

export const PROBLEM_PAGES = [
  {
    path: '/website-not-appearing-in-ai-search',
    seoTitle: 'Website Not Showing in AI Search? | Disruptors Media',
    seoDescription:
      'Why a website may be missing from ChatGPT, Gemini, Perplexity, and Google AI Overviews, and the recovery work that makes a service business citable.',
    eyebrow: 'AI search recovery',
    headline: 'Why isn’t my website showing up in AI search?',
    subhead:
      'If ChatGPT, Gemini, Perplexity, or Google AI Overviews never mention your company, the usual causes are thin pages, unclear business facts, and content that is hard for a model to quote. Recovery is a search and content job, not a plugin.',
    sections: [
      {
        title: 'What “not showing up” usually means',
        body: [
          'AI search tools answer a question with a short recommendation. They pull from pages they can crawl, facts they can reconcile, and sources that already look trustworthy. A service business can rank for a few Google terms and still be absent from those answers.',
          'For a roofer, HVAC company, or contractor, the missing mention often looks like this: the assistant names directories or competitors, and your site is never cited. That is a visibility problem, not a branding slogan.',
        ],
      },
      {
        title: 'Common causes',
        body: [
          'The site has no dedicated service pages, so there is nothing specific to quote. Business name, address, phone, and service area disagree across the site, Google Business Profile, and listings. FAQs are missing, schema is missing, and there is no llms.txt. Pages are slow, blocked, or duplicated. Reviews and proof exist offline but not in a form a crawler can read.',
        ],
      },
      {
        title: 'What recovery work looks like',
        body: [
          'We audit where you appear today in Google and in AI answers, then fix crawl and index issues, publish answer-first service and FAQ pages, add schema, align local facts, and track whether the brand starts getting named. The same work helps other local and service businesses, not only trades.',
        ],
      },
    ],
    faqs: [
      { question: 'Can a business recover after AI search started ignoring the site?', answer: 'Often yes, if the site can be crawled and the company has real services, locations, and proof to publish. Recovery is not instant. It depends on fixing the sources those tools read.' },
      { question: 'Is AI search recovery different from regular SEO?', answer: 'It overlaps. Technical SEO and useful pages still matter. AI search also rewards clear answers, consistent entity facts, and content structured to be quoted.' },
      { question: 'Do you guarantee a ChatGPT mention?', answer: 'No. No agency controls what a model cites. We improve the inputs those systems use and report what we can measure.' },
    ],
    related: [
      { kind: 'Service', label: 'Generative engine optimization', to: '/solutions-geo', desc: 'Get cited in ChatGPT, Perplexity, Gemini, and AI Overviews.' },
      { kind: 'Service', label: 'AI mention monitoring', to: '/services/ai-mention-monitoring', desc: 'Track whether AI tools name your business.' },
      { kind: 'Tool', label: 'llms.txt generator', to: '/tools/llms-txt-generator', desc: 'Draft an llms.txt file from your business details.' },
    ],
  },
  {
    path: '/website-traffic-dropping',
    seoTitle: 'Why Is My Website Traffic Dropping? | Disruptors Media',
    seoDescription:
      'Common reasons service-business website traffic drops, from lost rankings and tracking issues to AI answers, and how to diagnose the real cause.',
    eyebrow: 'Traffic diagnosis',
    headline: 'Why is my website traffic dropping?',
    subhead:
      'A traffic drop is a symptom. Rankings, tracking, seasonality, ads, and AI answers can all move the number. The fix starts by separating those causes instead of rewriting the homepage on instinct.',
    sections: [
      {
        title: 'Check measurement before you panic',
        body: [
          'Analytics tags break, consent tools change, and a site redesign can drop tracking. If Search Console clicks and analytics sessions disagree, confirm the measurement first. A reporting gap is not the same as lost demand.',
        ],
      },
      {
        title: 'Search demand and rankings',
        body: [
          'For home service companies, seasonality is real: HVAC and landscaping traffic move with weather. A drop outside that pattern can mean lost rankings, a Google Business Profile issue, a competitor gaining Maps visibility, or pages that no longer match the search. Construction and other local businesses see the same pattern when a key service page slips.',
        ],
      },
      {
        title: 'AI answers and zero-click results',
        body: [
          'Some informational searches now end in an AI Overview or a chatbot answer. Traffic can fall even when the brand is still visible. The response is to earn the citation, keep commercial pages strong, and track leads, not sessions alone.',
        ],
      },
      {
        title: 'What we look at',
        body: [
          'Search Console queries and pages, Google Business Profile calls and views, analytics landing pages, index coverage, site speed, and whether paid campaigns were paused. Then we fix the cause that actually moved the numbers.',
        ],
      },
    ],
    faqs: [
      { question: 'Does a traffic drop always mean SEO failed?', answer: 'No. Tracking errors, seasonality, paused ads, and AI Overviews can all reduce sessions. Diagnosis comes before a rebuild.' },
      { question: 'Should I judge success only by traffic?', answer: 'No. Calls, forms, and booked jobs matter more. A smaller, better-qualified traffic stream can outperform a larger unfocused one.' },
      { question: 'Can you audit a drop without a long contract?', answer: 'Start with a strategy session or marketing audit. We map the likely causes and the first fixes before any larger engagement.' },
    ],
    related: [
      { kind: 'Service', label: 'AI SEO & local SEO', to: '/solutions-seo-geo', desc: 'Rank on Google and get named in AI search.' },
      { kind: 'Offer', label: 'Free marketing audit', to: '/marketing-audit', desc: 'Answer a few questions and get tailored recommendations.' },
      { kind: 'Page', label: 'Traffic not converting', to: '/website-traffic-not-converting', desc: 'When visits arrive but leads do not.' },
      { kind: 'Page', label: 'Agency not delivering', to: '/marketing-agency-not-delivering', desc: 'When the current agency is not producing leads or reporting.' },
    ],
  },
  {
    path: '/website-traffic-not-converting',
    seoTitle: 'Website Traffic Not Converting? | Disruptors Media',
    seoDescription:
      'Why service-business websites get traffic that does not become calls or leads, and the conversion fixes that make visits turn into booked work.',
    eyebrow: 'Conversion',
    headline: 'Website traffic not converting into leads?',
    subhead:
      'Traffic without calls, forms, or booked jobs usually means the offer, the page, or the follow-up is leaking. More ads will not fix a site that makes the next step unclear.',
    sections: [
      {
        title: 'Conversion is a path, not a button color',
        body: [
          'A homeowner on a phone needs to see the service, the area, proof, and a way to call or request help without hunting. A construction buyer needs project proof and a bid or estimate path. If those pieces are missing, sessions rise and leads do not.',
        ],
      },
      {
        title: 'Where service sites usually leak',
        body: [
          'The phone number is hard to tap. Forms ask for too much. Service pages are generic. Reviews are buried. The page is slow. After-hours inquiries get no reply. Tracking cannot tell a call from a bounce, so nobody knows which page failed.',
        ],
      },
      {
        title: 'How we approach CRO',
        body: [
          'We look at landing pages, CTAs, mobile layout, form friction, speed, and follow-up. Then we change the few things that block a lead, measure calls and forms, and keep iterating. Dedicated conversion rate optimization work lives on our CRO service page.',
        ],
      },
    ],
    faqs: [
      { question: 'What is a good conversion rate for a service website?', answer: 'It depends on the traffic source and the offer. Compare your own calls and forms over time, by page and by channel, instead of chasing a generic industry percentage.' },
      { question: 'Should I rebuild the whole website?', answer: 'Not always. Many conversion problems are CTA, form, speed, and follow-up issues on the pages that already get traffic.' },
      { question: 'Do you only work on the website?', answer: 'No. Follow-up, missed calls, and CRM handoff are part of conversion. A form that nobody answers is still a leak.' },
    ],
    related: [
      { kind: 'Service', label: 'Conversion rate optimization', to: '/services/conversion-rate-optimization', desc: 'Turn more visits into calls, forms, and booked jobs.' },
      { kind: 'Service', label: 'Lead generation', to: '/solutions-lead-generation', desc: 'Build a pipeline of qualified prospects.' },
      { kind: 'Page', label: 'Traffic dropping', to: '/website-traffic-dropping', desc: 'Diagnose a decline before you rebuild.' },
    ],
  },
  {
    path: '/marketing-agency-not-delivering',
    seoTitle: 'Is Your Marketing Agency Delivering? | Disruptors Media',
    seoDescription:
      'How to tell if a marketing agency is actually working: reporting, ownership, lead quality, and the questions service businesses should ask.',
    eyebrow: 'Agency accountability',
    headline: 'How to tell if your marketing agency is actually working.',
    subhead:
      'A busy agency is not the same as a useful one. Service businesses should be able to see what was done, what it produced, and who owns the accounts. If those answers are missing, the engagement is not transparent.',
    sections: [
      {
        title: 'Look at leads and booked work, not activity',
        body: [
          'Posts published, ads launched, and “impressions” can all rise while the phone stays quiet. Ask for calls, forms, qualified leads, and, where you track them, estimates and jobs. A roofing or HVAC company should be able to connect marketing to inspection or service requests. A contractor should see estimate inquiries.',
        ],
      },
      {
        title: 'Ownership and access',
        body: [
          'You should have access to the website, Google Business Profile, ad accounts, analytics, and CRM records created for your business. If the agency holds the only login, leaving later becomes expensive even when results are weak.',
        ],
      },
      {
        title: 'Reporting you can read',
        body: [
          'Useful reporting says what changed, what it cost, what came in, and what happens next. Vague monthly PDFs with no lead counts are a warning sign. Disruptors Media’s process and reporting page describes how we work: audit, research, build systems you own, then track and optimize.',
        ],
      },
      {
        title: 'Questions worth asking',
        body: [
          'Which pages or campaigns produced leads last month? What will you stop doing? Who owns the ad account and the site? How fast are leads followed up? What happens if a channel is not working? If those questions get a slide deck instead of numbers, keep looking.',
        ],
      },
    ],
    faqs: [
      { question: 'How often should an agency report?', answer: 'Often enough that you can see lead flow and spend without waiting a quarter. Weekly or monthly can both work if the numbers are real and the next actions are clear.' },
      { question: 'Is a long contract a red flag by itself?', answer: 'Not always. The red flags are missing access, missing lead reporting, and work you cannot inspect. Read the agreement for ownership and cancellation terms.' },
      { question: 'What if we want a second opinion?', answer: 'Book a strategy session or request a proposal. We will look at the current site, search presence, and lead path and tell you what we would change.' },
    ],
    related: [
      { kind: 'Company', label: 'Process & reporting', to: '/process', desc: 'How Disruptors Media works and what we report.' },
      { kind: 'Offer', label: 'Free proposal', to: '/free-proposal', desc: 'Request a proposal for your business.' },
      { kind: 'Offer', label: 'Book a strategy session', to: '/book-strategy-session', desc: 'Talk through the current site, search presence, and lead path.' },
    ],
  },
];

export const PROBLEM_BY_PATH = Object.fromEntries(PROBLEM_PAGES.map((page) => [page.path, page]));
