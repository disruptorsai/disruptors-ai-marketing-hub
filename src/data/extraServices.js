/**
 * Dedicated service pages that did not already have their own route.
 * Existing pages such as /solutions-seo-geo, /solutions-crm-management,
 * /solutions-custom-apps, and /podcast stay the canonical routes for those offers.
 */

export const EXTRA_SERVICES = [
  {
    slug: 'local-seo',
    path: '/services/local-seo',
    name: 'Local SEO & Google Business Profile',
    menuDesc: 'Maps, GBP, and nearby search visibility.',
    seoTitle: 'Local SEO & Google Business Profile | Disruptors Media',
    seoDescription: 'Local SEO and Google Business Profile work for service businesses: categories, services, reviews, location pages, and tracking you own.',
    eyebrow: 'Local SEO',
    headline: 'Local SEO and Google Business Profile that get you found nearby.',
    subhead: 'Nearby buyers search Maps, reviews, and local results before they call. We clean up Google Business Profile, build location and service pages, and track the calls and forms those searches produce.',
    heroKey: 'seoGeo',
    sections: [
      {
        title: 'What this work covers',
        body: [
          'Local SEO is the work of showing up when someone searches for a service in a city or near them. That includes Google Business Profile, location and service pages, consistent business facts, and reviews from real customers.',
          'This page is the dedicated local and Maps offer. Broader Google and AI search work lives on the AI SEO page.',
        ],
      },
      {
        title: 'What we install',
        body: [
          'We review categories, services, photos, and Q&A on the profile, align name, address, and phone across the site and listings, and publish pages for the services and cities you actually cover. Review requests use real customer feedback only.',
        ],
      },
    ],
    faqs: [
      { question: 'Is this different from AI SEO?', answer: 'Yes. AI SEO covers broader Google and AI search. This page is specifically local SEO and Google Business Profile. Many businesses need both.' },
      { question: 'Do you guarantee map-pack rankings?', answer: 'No. We improve the profile, pages, and facts those results use. Rankings depend on the market and the competition.' },
      { question: 'Do we own the profile?', answer: 'Yes. The Google Business Profile and website stay in accounts the business owns.' },
    ],
    related: [
      { kind: 'Service', label: 'AI SEO & local SEO', to: '/solutions-seo-geo', desc: 'Broader Google and AI search work.' },
      { kind: 'Service', label: 'Reputation management', to: '/services/reputation-management', desc: 'Review requests and response process.' },
      { kind: 'Offer', label: 'Free proposal', to: '/free-proposal', desc: 'Schedule a call to map the work.' },
    ],
  },
  {
    slug: 'website-design',
    path: '/services/website-design',
    name: 'Website Design & Development',
    menuDesc: 'Marketing sites built to convert and rank.',
    seoTitle: 'Website Design & Development | Disruptors Media',
    seoDescription: 'Website design and development for service businesses: clear offers, service pages, mobile CTAs, and tracking in accounts you own.',
    eyebrow: 'Websites',
    headline: 'Website design and development built to convert.',
    subhead: 'A service business website has to explain the offer, prove the work, and make the next step obvious on a phone. We design and build marketing sites the business owns.',
    heroKey: 'customApps',
    sections: [
      {
        title: 'What this work covers',
        body: [
          'This is marketing website design and development: structure, pages, copy, mobile layout, forms, and tracking. Custom software and internal tools live on the Custom Apps page.',
        ],
      },
      {
        title: 'What we install',
        body: [
          'We plan the pages around the services you sell, write clear CTAs, connect forms and calls to tracking, and keep the site in accounts you control. Search and conversion work can sit on the same site after launch.',
        ],
      },
    ],
    faqs: [
      { question: 'Is this the same as custom apps?', answer: 'No. Website design is the public marketing site. Custom apps are internal tools or customer-facing software.' },
      { question: 'Do we own the website?', answer: 'Yes. The site, domain access, and accounts stay with the business.' },
      { question: 'Can you rebuild an existing site?', answer: 'Yes. We audit what is live, keep what already converts, and fix the pages and tracking that leak leads.' },
    ],
    related: [
      { kind: 'Service', label: 'Custom apps', to: '/solutions-custom-apps', desc: 'Internal tools and customer-facing software.' },
      { kind: 'Service', label: 'Conversion rate optimization', to: '/services/conversion-rate-optimization', desc: 'Turn more visits into calls and forms.' },
      { kind: 'Offer', label: 'Free proposal', to: '/free-proposal', desc: 'Schedule a call to map the work.' },
    ],
  },
  {
    slug: 'brand-strategy',
    path: '/services/brand-strategy',
    name: 'Brand Strategy & Creative',
    menuDesc: 'Positioning, messaging, and creative direction.',
    seoTitle: 'Brand Strategy & Creative | Disruptors Media',
    seoDescription: 'Brand strategy and creative for service businesses: positioning, messaging, and visual direction that support search, ads, and sales conversations.',
    eyebrow: 'Brand',
    headline: 'Brand strategy and creative that make the offer clear.',
    subhead: 'Buyers cannot hire a company they cannot tell apart. We clarify positioning, messaging, and creative direction so the website, ads, and sales conversations say the same thing.',
    heroKey: 'gallery',
    sections: [
      {
        title: 'What this work covers',
        body: [
          'Brand strategy is the work of deciding who the business is for, what it should be known for, and how that shows up in words and visuals. Creative then carries that into the site, campaigns, and sales materials.',
        ],
      },
      {
        title: 'What we install',
        body: [
          'We document positioning and messaging the team can reuse, then apply it to the pages and campaigns that already need to convert. We do not invent awards or market claims.',
        ],
      },
    ],
    faqs: [
      { question: 'Is brand work only a logo?', answer: 'No. The useful part is positioning and messaging the rest of the marketing can follow. Visual identity supports that.' },
      { question: 'Can brand work connect to the website?', answer: 'Yes. Messaging should show up on the pages buyers actually read.' },
      { question: 'Do you invent brand claims?', answer: 'No. Positioning stays within facts the business can support.' },
    ],
    related: [
      { kind: 'Service', label: 'Website design', to: '/services/website-design', desc: 'Marketing sites built around the offer.' },
      { kind: 'Service', label: 'Video production', to: '/services/video-production', desc: 'Brand, proof, and campaign video.' },
      { kind: 'Service', label: 'Social media', to: '/solutions-social-media', desc: 'Organic social that supports real demand.' },
      { kind: 'Work', label: 'SegPro Solutions', to: '/work-segpro', desc: 'Published cost segregation case study.' },
    ],
  },
  {
    slug: 'video-production',
    path: '/services/video-production',
    name: 'Video Production',
    menuDesc: 'Brand, proof, and campaign video.',
    seoTitle: 'Video Production Services | Disruptors Media',
    seoDescription: 'Video production for service businesses: brand, proof, and campaign video the company can use on its site, ads, and social channels.',
    eyebrow: 'Video',
    headline: 'Video production for proof, brand, and campaigns.',
    subhead: 'Service buyers trust what they can see. We produce video the business can use on its website, ads, and social channels. Podcast recording and the show live on the Podcasting page.',
    heroKey: 'podcasting',
    sections: [
      {
        title: 'What this work covers',
        body: [
          'Video production here means brand, proof, and campaign video: explainers, testimonials the client agrees to publish, and clips for ads or social. Podcast studio work is a separate offer.',
        ],
      },
      {
        title: 'What we install',
        body: [
          'We plan the videos around the pages and campaigns that need proof, produce the cuts, and place them where they help a buyer take the next step. The business keeps the files.',
        ],
      },
    ],
    faqs: [
      { question: 'Is this the same as podcasting?', answer: 'No. Podcasting is studio recording, production, and the show. This page is brand, proof, and campaign video.' },
      { question: 'Do we own the footage?', answer: 'Yes. Finished files stay with the business.' },
      { question: 'Can video go on the website and ads?', answer: 'Yes. That is the usual use: proof on the site and cuts for campaigns.' },
    ],
    related: [
      { kind: 'Service', label: 'Podcasting', to: '/podcast', desc: 'Studio recording, production, and the show.' },
      { kind: 'Work', label: 'Client reviews', to: '/reviews', desc: 'Published client video testimonials.' },
      { kind: 'Service', label: 'Social media', to: '/solutions-social-media', desc: 'Organic social that supports real demand.' },
    ],
  },
  {
    slug: 'email-automation',
    path: '/services/email-automation',
    name: 'Email & CRM Automation',
    menuDesc: 'Nurture, reminders, and follow-up sequences.',
    seoTitle: 'Email & CRM Automation | Disruptors Media',
    seoDescription: 'Email and CRM automation for service businesses: nurture sequences, reminders, and follow-up that run in systems you own.',
    eyebrow: 'Automation',
    headline: 'Email and CRM automation that keeps follow-up moving.',
    subhead: 'Leads go cold when nobody follows up. We build email and CRM sequences for reminders, nurture, and next steps inside the systems the business already owns. Day-to-day CRM setup and hygiene live on the CRM Management page.',
    heroKey: 'crm',
    sections: [
      {
        title: 'What this work covers',
        body: [
          'Email and CRM automation is the sequence work: inquiry follow-up, appointment reminders, nurture, and reactivation. CRM Management covers pipeline setup, hygiene, and ongoing system care.',
        ],
      },
      {
        title: 'What we install',
        body: [
          'We map the moments a lead needs a message, write the sequences from facts the business can support, and connect them to the CRM so replies and bookings are visible. The business owns the lists and the automations.',
        ],
      },
    ],
    faqs: [
      { question: 'Is this the same as CRM management?', answer: 'No. CRM management sets up and keeps the pipeline clean. This page is the email and follow-up sequences that run on top of that system.' },
      { question: 'Do we own the automations?', answer: 'Yes. Sequences, lists, and CRM workflows stay in accounts the business owns.' },
      { question: 'Can this work with GoHighLevel or HubSpot?', answer: 'Yes. We build in the CRM the business already uses when that system can support the sequences.' },
    ],
    related: [
      { kind: 'Service', label: 'CRM management', to: '/solutions-crm-management', desc: 'Pipeline setup, hygiene, and reporting.' },
      { kind: 'Service', label: 'Brand strategy', to: '/services/brand-strategy', desc: 'Positioning and messaging the rest of the marketing can follow.' },
      { kind: 'Service', label: 'Lead generation', to: '/solutions-lead-generation', desc: 'Fill the pipeline with people ready to buy.' },
      { kind: 'Service', label: 'AI automation', to: '/solutions-ai-automation', desc: 'Automate repetitive work in systems you own.' },
    ],
  },
  {
    slug: 'reputation-management',
    path: '/services/reputation-management',
    name: 'Reputation & Review Management',
    menuDesc: 'Real reviews, requests, and responses.',
    seoTitle: 'Reputation & Review Management | Disruptors Media',
    seoDescription: 'Reputation and review management for service businesses: real review requests, response process, and proof the company can publish.',
    eyebrow: 'Reputation',
    headline: 'Reputation and review management built on real feedback.',
    subhead: 'Service buyers read reviews before they call. We set up a request process, a response habit, and proof the business can publish. We do not write fake reviews or invent ratings.',
    heroKey: 'handshake',
    sections: [
      {
        title: 'What this work covers',
        body: [
          'Reputation work is the process of asking real customers for honest feedback, responding to reviews, and putting published proof where buyers already look. It supports local SEO and conversion. It is not a review-buying service.',
        ],
      },
      {
        title: 'What we install',
        body: [
          'We set the ask after a completed job or visit, give the team a simple response process, and connect reviews to the profile and site. Published testimonials on this site stay limited to real client feedback.',
        ],
      },
    ],
    faqs: [
      { question: 'Do you write or buy reviews?', answer: 'No. We only help the business ask real customers for honest feedback.' },
      { question: 'Does this help local SEO?', answer: 'Real reviews and a complete Google Business Profile support nearby search. They do not replace the rest of local SEO.' },
      { question: 'Can reviews appear on the website?', answer: 'Yes, when the business has permission to publish them.' },
    ],
    related: [
      { kind: 'Service', label: 'Local SEO & Google Business Profile', to: '/services/local-seo', desc: 'Maps and nearby search visibility.' },
      { kind: 'Work', label: 'Client reviews', to: '/reviews', desc: 'Published video testimonials and Google reviews.' },
      { kind: 'Offer', label: 'Free proposal', to: '/free-proposal', desc: 'Schedule a call to map the work.' },
    ],
  },
];

export const EXTRA_SERVICE_BY_SLUG = Object.fromEntries(EXTRA_SERVICES.map((item) => [item.slug, item]));
