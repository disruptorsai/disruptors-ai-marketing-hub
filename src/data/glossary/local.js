// Glossary — Local SEO & reviews (group added 3 Dec 2026). See src/data/glossary.js.

export const GROUP = { title: 'Local SEO & reviews' };

export const TERMS = [
  {
    slug: 'local-seo',
    term: 'Local SEO',
    definition:
      'Local SEO is optimizing a business to show up when people nearby search for what it offers, in Google\'s map results, the local pack and organic results for searches like "electrician near me" or "dentist in Provo". It centers on the Google Business Profile, reviews, location pages and consistent business listings.',
    links: [{ label: 'Local & AI SEO services', to: '/solutions-seo-geo' }],
  },
  {
    slug: 'google-business-profile',
    term: 'Google Business Profile',
    definition:
      'A Google Business Profile (formerly Google My Business) is the free listing that controls how a business appears in Google Maps and the local results: its name, categories, hours, services, photos, reviews and contact options. It is the single most important asset in local SEO.',
    links: [{ label: 'Local & AI SEO services', to: '/solutions-seo-geo' }],
  },
  {
    slug: 'local-pack',
    term: 'Local pack (map pack)',
    definition:
      'The local pack, or map pack, is the block of usually three business listings with a map that Google shows for searches with local intent. Listings show the rating, review count, hours and buttons to call, get directions or visit the website.',
    links: [],
  },
  {
    slug: 'local-ranking-factors',
    term: 'Local ranking factors',
    definition:
      'Google says local results are ranked mainly on three things: relevance (how well a profile matches the search), distance (how far the business is from the searcher or the location searched) and prominence (how well known the business is, including reviews, links and articles).',
    links: [],
  },
  {
    slug: 'nap-consistency',
    term: 'NAP consistency',
    definition:
      'NAP consistency means a business\'s name, address and phone number appear exactly the same on its website, Google Business Profile, directories and social profiles. Mismatches confuse search engines and AI tools about which details are correct.',
    links: [],
  },
  {
    slug: 'local-citations',
    term: 'Local citations',
    seoTitle: 'Local Citations: Keep Your Business Details Consistent',
    seoDescription: 'Make your business name, address and phone number consistent across the web. Learn where citations come from and which ones matter. Book a free strategy call.',
    definition:
      'Local citations are mentions of a business\'s name, address and phone number on other websites, such as Yelp, Bing Places, Apple Business Connect, the BBB, industry directories and the local chamber. They confirm the business is real and where it operates.',
    links: [],
  },
  {
    slug: 'review-generation',
    term: 'Review generation',
    definition:
      'Review generation is a system for consistently asking happy customers to leave reviews, usually by text or email right after the job, with a direct link to the review form. Review count, recency and rating all influence local rankings and whether buyers call.',
    links: [{ label: 'CRM & automation', to: '/solutions-crm-management' }],
  },
  {
    slug: 'responding-to-reviews',
    term: 'Responding to reviews',
    definition:
      'Responding to reviews means replying publicly to customer reviews, positive and negative, on Google and other platforms. Thoughtful replies show future customers how the business treats people, and Google lists responding to reviews among its recommendations for local businesses.',
    links: [],
  },
  {
    slug: 'local-services-ads',
    term: 'Local Services Ads',
    seoTitle: 'What Are LSA Ads? Google Local Services Ads Explained',
    seoDescription: 'LSA ads are Google Local Services Ads, where service businesses pay per lead after Google screens them. See how they work and differ from Google Ads.',
    h1: 'What are Local Services Ads?',
    definition:
      'Local Services Ads (LSAs) are Google ads for service businesses that appear at the very top of some local searches. Advertisers go through Google\'s screening, can earn a "Google Guaranteed" or "Google Screened" badge, and pay per lead (a call, message or booking) rather than per click.',
    links: [{ label: 'Paid advertising', to: '/solutions-paid-advertising' }],
  },
  {
    slug: 'service-area-business',
    term: 'Service-area business',
    seoTitle: 'What Is a Service Area Business? Local SEO Basics',
    seoDescription: 'A service area business travels to its customers. Learn how to set up its Google Business Profile and show the cities it serves on its website.',
    definition:
      'A service-area business is one that travels to its customers, such as a plumber, cleaner or mobile mechanic, rather than serving them at its own address. On Google Business Profile it can hide its street address and list the cities or areas it serves instead.',
    links: [],
  },
  {
    slug: 'near-me-searches',
    term: '"Near me" searches',
    seoTitle: 'What Are Near Me Searches? How Google Chooses Results',
    seoDescription: '"Near me" searches are local searches using "near me" or "nearby". Learn how Google answers them and why your business profile and reputation matter.',
    definition:
      '"Near me" searches are local searches that include words like "near me" or "nearby", such as "roofers near me". Google uses the searcher\'s location to answer them, so the business\'s profile, proximity and prominence matter far more than having "near me" on the website.',
    links: [],
  },
  {
    slug: 'location-pages',
    term: 'Location pages',
    definition:
      'Location pages are pages on a business\'s website dedicated to a specific city or area it serves, describing its services there. Done well, with genuinely local detail, they help the business rank for searches in those places; near-identical pages with only the city name swapped can be treated as doorway pages.',
    links: [],
  },
];

const G = (slug) => `/glossary/${slug}`;

export const PAGES = {
  'local-seo': {
    sections: [
      ['What local SEO includes', `- A complete, accurate [Google Business Profile](${G('google-business-profile')}): right categories, services, hours, photos and regular updates.
- A steady flow of reviews and replies (see [review generation](${G('review-generation')})).
- Consistent name, address and phone across the web ([NAP consistency](${G('nap-consistency')}) and [local citations](${G('local-citations')})).
- Service and [location pages](${G('location-pages')}) on your website that match what people search.
- Local links: sponsorships, associations, local press.`],
      ['How it\'s different from regular SEO', `Local results are ranked on [relevance, distance and prominence](${G('local-ranking-factors')}). Distance is outside your control, which is why a business a few miles away can outrank a bigger one, and why reviews and profile completeness carry so much weight. Most local searches also end in a call or direction request from the listing, not a website visit.`],
      ['Local SEO and AI search', `When people ask AI tools for local recommendations, the tools lean on the same signals: Google and Bing business data, review sites and local directories. A strong local SEO foundation is also the foundation for showing up in AI answers.`],
    ],
    related: ['google-business-profile', 'local-pack', 'local-ranking-factors', 'review-generation', 'location-pages'],
  },
  'google-business-profile': {
    sections: [
      ['What to get right', `- Primary category: the single most important relevance signal. Choose the one that matches your main service, then add secondary categories.
- Business name: your real name, with no keywords stuffed in, which breaks Google's guidelines.
- Services, hours (including holiday hours), service areas and a link to the matching page on your site.
- Photos of real work, team and vehicles, added regularly.
- Reviews and responses, plus Q&A where available.`],
      ['What it drives', `Calls, direction requests, website clicks and messages straight from Google Search and Maps. Many customers never visit your website; the profile is the whole first impression. Its performance report shows those actions, which is a better measure of local visibility than website traffic alone.`],
      ['Keep it protected', `Verify ownership, add teammates as managers rather than sharing a login, and check it regularly: anyone can suggest edits to a public listing, and Google sometimes applies them.`],
    ],
    related: ['local-seo', 'local-pack', 'service-area-business', 'responding-to-reviews'],
  },
  'local-pack': {
    sections: [
      ['When it appears', `For searches with local intent: a service plus a place ("HVAC repair Sandy"), "near me" searches, or service searches where Google infers the person wants something nearby ("emergency plumber"). Ads (including [Local Services Ads](${G('local-services-ads')})) can appear above it.`],
      ['How listings are chosen', `By Google's [local ranking factors](${G('local-ranking-factors')}): relevance, distance and prominence. Because distance depends on where the searcher is, a business can rank first a mile from its office and not appear across town. Rank-tracking tools that check a grid of points across a city show this clearly.`],
      ['How to improve your position', `Complete and categorize your [Google Business Profile](${G('google-business-profile')}) precisely, earn reviews steadily, keep listings consistent, build a strong website page for each core service, and earn local links and mentions. There's no shortcut for distance, but prominence can widen the area where you show up.`],
    ],
    related: ['local-seo', 'local-ranking-factors', 'near-me-searches', 'zero-click-search'],
  },
  'local-ranking-factors': {
    sections: [
      ['Relevance', `How well a Business Profile matches the search: categories, services, the business description and the content of the linked website. Choosing the right primary category is the most direct lever.`],
      ['Distance', `How far the business is from the searcher's location, or from the place named in the search. It's the factor you can least change. Moving an address for SEO is rarely worth it, and fake addresses violate Google's rules.`],
      ['Prominence', `How well known the business is, online and off: review count and rating, links and articles about it, [local citations](${G('local-citations')}) and its overall position in regular search results. Google says the number of reviews and positive ratings can improve local ranking. This is where most local SEO work goes.`],
    ],
    related: ['local-pack', 'local-seo', 'google-business-profile', 'review-generation'],
  },
  'nap-consistency': {
    sections: [
      ['Why it matters', `Search engines and AI tools build their picture of a business from many sources. If your phone number differs between Google, Yelp and your website, or an old address lingers in directories, they're less certain which is right, and customers may call a disconnected number. AI assistants can repeat outdated details they find.`],
      ['How to fix inconsistencies', `- Decide the exact canonical format: legal or trading name, suite numbers, phone format.
- Match it on your website (footer and contact page) and in [schema markup](${G('schema-markup')}).
- Update the major data sources first: Google Business Profile, Bing Places, Apple Business Connect, Yelp, Facebook.
- Then the industry and local directories where you're listed (see [local citations](${G('local-citations')})).`],
      ['After a move or rebrand', `Update everything at once and search for the old address and phone to catch listings you forgot. Leftover duplicates are a common cause of rankings dropping after a move.`],
    ],
    related: ['local-citations', 'entity-seo', 'google-business-profile', 'local-seo'],
  },
  'local-citations': {
    sections: [
      ['Where citations come from', `- Core data platforms: Google, Bing Places, Apple Business Connect, Yelp, Facebook.
- Industry directories: for example Angi, HomeAdvisor or Houzz for home services, Avvo for lawyers, Healthgrades for medical practices.
- Local sources: chamber of commerce, city business directories, local news sites.`],
      ['How much they matter today', `Citations matter less for rankings than they did a decade ago; reviews, relevance and the website count for more. But consistent listings on the platforms that matter in your industry still support trust, and they're increasingly where AI tools find facts and recommendations about local businesses.`],
      ['Quality over quantity', `A complete, accurate listing on the twenty sources that matter beats hundreds of thin ones on directories nobody visits. Keep them consistent (see [NAP consistency](${G('nap-consistency')})) and remove duplicates.`],
    ],
    related: ['nap-consistency', 'local-seo', 'backlinks', 'entity-seo'],
  },
  'review-generation': {
    sections: [
      ['How a review system works', `- Trigger: a job is marked complete in the CRM or field-service software.
- Ask: an automatic text or email, ideally from the technician or owner by name, with a direct link to the review form.
- Reminder: one polite follow-up a few days later if there's no review.
- Response: every review gets a reply (see [responding to reviews](${G('responding-to-reviews')})).`],
      ['What\'s not allowed', `Google prohibits offering incentives for reviews, writing reviews for yourself, and "review gating": asking only happy customers, or routing unhappy ones away before they can review. Asking every customer is both compliant and more credible.`],
      ['Why steady matters more than bursts', `Recency counts with customers and ranking systems alike. Ten reviews a month, every month, reads as a healthy busy business; fifty in one week and then nothing looks odd. Automating the ask through [CRM automation](${G('crm-automation')}) makes it consistent.`],
    ],
    related: ['responding-to-reviews', 'local-ranking-factors', 'crm-automation', 'social-proof'],
  },
  'responding-to-reviews': {
    sections: [
      ['Replying to positive reviews', `Thank the person by name, mention the specific job if you can ("glad the new water heater is keeping up with the family"), and keep it short. Naturally mentioning the service and area reinforces what the business does, but stuffing keywords reads as spam.`],
      ['Replying to negative reviews', `- Reply promptly and calmly; the audience is future customers, not just the reviewer.
- Acknowledge the experience without arguing details in public.
- Offer a direct line to resolve it, then follow through.
- Never share private customer details in a reply.
If a review breaks the platform's policies (fake, off-topic, abusive), report it rather than debating it.`],
      ['Making it a habit', `Set notifications for new reviews and a target response time, such as two business days. Many CRMs can surface new reviews in the same inbox as other messages so replies don't slip.`],
    ],
    related: ['review-generation', 'google-business-profile', 'social-proof', 'local-seo'],
  },
  'local-services-ads': {
    sections: [
      ['How they work', `The business applies, passes Google's screening (license, insurance and background checks vary by trade and location), sets a weekly budget and service area, and appears in the LSA unit for matching searches. Rankings depend on factors like proximity, reviews, responsiveness and business hours. Charges apply per valid lead, and leads that don't fit (wrong service or area) can be disputed.`],
      ['LSAs vs. Google Ads', `- Pricing: LSAs charge per lead; [Google Ads](${G('google-ads')}) charge per click.
- Placement: LSAs sit at the very top for many service searches.
- Control: LSAs offer less control over targeting and ad copy; search ads offer more.
- Trust: LSAs show the badge, review rating and a call button.
Many service businesses run both.`],
      ['Making LSAs pay off', `Answer calls fast (responsiveness affects ranking), keep reviews flowing, dispute invalid leads, and track which leads become booked jobs, so you know the real [cost per lead](${G('cost-per-lead')}) and return.`],
    ],
    related: ['google-ads', 'ppc', 'cost-per-lead', 'local-pack'],
  },
  'service-area-business': {
    sections: [
      ['Setting up the profile', `Google's guidelines say a business that serves customers at their locations and doesn't serve them at its own address should hide the address and set service areas instead. Hybrid businesses (a showroom plus field service) can show the address and add service areas.`],
      ['The ranking challenge', `Google still uses the business's verified location for distance, so a service-area business tends to rank best near its base and weaker at the edges of its territory. Strong prominence (reviews, links, mentions) and clear website pages for the main areas served help extend that reach.`],
      ['What helps on the website', `A service-area page listing where you work, [location pages](${G('location-pages')}) for the largest markets with genuinely local content, and [schema markup](${G('schema-markup')}) that states the areaServed.`],
    ],
    related: ['google-business-profile', 'location-pages', 'local-ranking-factors', 'local-seo'],
  },
  'near-me-searches': {
    h1: "What are \"near me\" searches?",
    sections: [
      ['How Google handles them', `Google treats "near me" as a signal to use the searcher's location, then ranks nearby businesses using its [local ranking factors](${G('local-ranking-factors')}). Results change as the person moves, which is why the same search shows different businesses in different neighborhoods.`],
      ['Don\'t stuff "near me" into pages', `Writing "best plumber near me" across a website doesn't make the business nearer. Focus instead on a complete [Google Business Profile](${G('google-business-profile')}), reviews, and pages that clearly state your services and the areas you cover.`],
      ['Near me in AI tools', `People now ask AI assistants the same question ("who's a good electrician near me?"). The tools use location along with business listings, reviews and web mentions, so the same local fundamentals apply.`],
    ],
    related: ['local-pack', 'local-seo', 'local-ranking-factors', 'google-business-profile'],
  },
  'location-pages': {
    sections: [
      ['What makes a location page useful', `- Real local information: the neighborhoods you cover, typical jobs there, local regulations or permit notes, and project photos from that area.
- Specifics that differ from page to page: local figures, staff who cover the area, testimonials from customers there.
- Clear service details and a way to book.
- Links to nearby areas and the main service pages.`],
      ['The doorway-page risk', `Google's spam policies describe doorway pages as pages created to rank for similar searches that funnel users elsewhere, giving the example of many pages targeting different cities with essentially the same content. Large sets of templated city pages can drag down a site's overall quality. Building them in stages and watching how they're indexed lowers that risk.`],
      ['How many to build', `Start with the places that matter most to the business: where most customers are, or where you want to grow. Add more only when you can make each one genuinely useful.`],
    ],
    related: ['service-area-business', 'local-seo', 'internal-linking', 'keyword-cannibalization'],
  },
};
