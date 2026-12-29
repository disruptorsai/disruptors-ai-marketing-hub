/** Original print/download-ready checklists for /free-resources. No fabricated results. */

export const FREE_CHECKLISTS = [
  {
    slug: 'home-services-local-seo-gbp',
    title: 'Home Services Local SEO & GBP Checklist',
    metaTitle: 'Home Services Local SEO Checklist | Disruptors Media',
    metaDescription:
      'Printable checklist for Google Business Profile, reviews, service pages, and local tracking for home service businesses.',
    category: 'local-seo',
    description: 'A practical checklist for Google Business Profile, reviews, service pages, and local tracking.',
    intro:
      'Use this list when you want local search and your Google Business Profile to match the jobs you actually sell. Print it, work top to bottom, and keep the same name, address, and phone on the site and the profile.',
    items: [
      'Confirm the business name, address or service area, phone, and hours match the website.',
      'Set the primary Google Business Profile category and accurate secondary categories.',
      'List the real services you sell, not a generic catch-all.',
      'Add recent job photos you have permission to publish.',
      'Ask for reviews after completed jobs. Use real feedback only, and do not gate who gets asked.',
      'Publish service pages for the jobs you want more of.',
      'Make the phone number tap-to-call on mobile.',
      'Track calls and form leads separately from raw traffic.',
    ],
  },
  {
    slug: 'ai-search-aeo-readiness',
    title: 'AI Search / AEO Readiness Checklist',
    metaTitle: 'AI Search Readiness Checklist | Disruptors Media',
    metaDescription:
      'Printable checklist for making a service business easier for Google and AI answers to understand and cite.',
    category: 'ai-search',
    description: 'A checklist for making a service business easier for Google and AI answers to understand and cite.',
    intro:
      'Use this list to check whether a buyer, Google, or an AI answer can tell who you are, what you do, and where you work. Keep the language plain and the business details consistent.',
    items: [
      'State who you are, what you do, and where you work in plain language on the homepage and about page.',
      'Give each core service its own page with a clear answer-first opening.',
      'Add FAQs that match questions buyers actually ask.',
      'Keep name, address, phone, and service area consistent across the site and profiles.',
      'Add LocalBusiness or HomeAndConstructionBusiness schema where it fits.',
      'Publish an llms.txt file that lists key services and URLs.',
      'Make sure important pages are crawlable and have unique titles and descriptions.',
      'Check whether ChatGPT, Gemini, Perplexity, or AI Overviews mention the brand today.',
    ],
  },
  {
    slug: 'contractor-website-conversion',
    title: 'Contractor Website Conversion Checklist',
    metaTitle: 'Contractor Conversion Checklist | Disruptors Media',
    metaDescription:
      'Printable checklist for turning contractor and home-service website visits into calls and estimate requests.',
    category: 'conversion',
    description: 'A checklist for turning contractor and home-service website visits into calls and estimate requests.',
    intro:
      'Use this list on a phone first. The goal is a visitor who can call or request an estimate without hunting for the next step.',
    items: [
      'Put the phone number and primary CTA above the fold on mobile.',
      'Match the landing page to the ad or search that sent the visitor.',
      'Show real project photos, licenses, and reviews near the CTA.',
      'Keep forms short: name, phone, and the job type are usually enough to start.',
      'Separate emergency calls from estimate requests when both exist.',
      'Send missed-call and form follow-up the same day.',
      'Test the site on a phone, not only on a desktop.',
      'Measure calls and forms, not just sessions.',
    ],
  },
  {
    slug: 'marketing-reporting-checklist',
    title: 'Marketing Reporting Checklist',
    metaTitle: 'Marketing Reporting Checklist | Disruptors Media',
    metaDescription:
      'Printable questions a service business can use to tell whether marketing reporting is actually useful.',
    category: 'reporting',
    description: 'Questions a service business can use to tell whether marketing reporting is actually useful.',
    intro:
      'Use these questions on the next report you receive. If a line cannot be answered from the report, that is the gap to fix.',
    items: [
      'Does the report show calls, forms, and qualified leads, not only impressions?',
      'Can you see which pages or campaigns produced those leads?',
      'Do you have access to the website, ad accounts, analytics, and Google Business Profile?',
      'Is ad spend listed separately from agency fees?',
      'Are next actions written down, including what will stop?',
      'Can you compare this month with last month on the same metrics?',
      'Are offline jobs or estimates connected back to the lead source when you track them?',
      'If a channel is not working, is that said plainly?',
    ],
  },
];

export function checklistBySlug(slug) {
  return FREE_CHECKLISTS.find((item) => item.slug === slug) || null;
}

export function checklistText(checklist) {
  return [
    checklist.title,
    '',
    checklist.description,
    '',
    ...checklist.items.map((item, i) => `${i + 1}. ${item}`),
    '',
    `Printable page: https://disruptorsmedia.com/free-resources/${checklist.slug}`,
    'From Disruptors Media: https://disruptorsmedia.com/free-resources',
  ].join('\n');
}
