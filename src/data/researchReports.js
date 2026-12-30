/**
 * Research hub catalog and the 2027 flagship statistics report.
 * Every figure is copied from a public source page. Nothing here is Disruptors
 * client data or an original Disruptors survey.
 */

export const RESEARCH_ACCESSED = 'December 30, 2026';
export const RESEARCH_ACCESSED_ISO = '2026-12-30';

export const FLAGSHIP_SLUG = 'ai-search-and-local-marketing-statistics-2027';
export const FLAGSHIP_PATH = `/research/${FLAGSHIP_SLUG}`;

export const RESEARCH_REPORTS = [
  {
    slug: FLAGSHIP_SLUG,
    path: FLAGSHIP_PATH,
    title: 'AI search and local marketing statistics for service businesses (2027)',
    summary:
      'Forty-four published figures on AI search, Google Business Profile, reviews, paid search, lead follow-up, and mobile websites, each tied to the original source.',
    date: '2026-12-30',
    dateLabel: 'December 30, 2026',
  },
];

export function reportBySlug(slug) {
  return RESEARCH_REPORTS.find((report) => report.slug === slug) || null;
}

const PEW_AI_2026 =
  'https://www.pewresearch.org/internet/2026/06/17/americans-and-ai-2026-chatbots-smart-devices-and-views-on-impact/';
const PEW_AIO_2025 =
  'https://www.pewresearch.org/short-reads/2025/07/22/google-users-are-less-likely-to-click-on-links-when-an-ai-summary-appears-in-the-results/';
const GOOGLE_Q2_2025 =
  'https://blog.google/company-news/inside-google/message-ceo/alphabet-earnings-q2-2025/';
const AHREFS_AIO_2026 = 'https://ahrefs.com/blog/ai-overviews-reduce-clicks-update/';
const BL_LCRS_2026 = 'https://www.brightlocal.com/Research/Local-Consumer-Review-Survey/';
const BL_AI_TRUST = 'https://www.brightlocal.com/research/lcrs-ai-trust/';
const BL_CHANNELS = 'https://www.brightlocal.com/research/consumer-search-behavior-channels/';
const BL_SPEED = 'https://www.brightlocal.com/research/consumer-search-behavior-speed/';
const BL_SMB_GOOGLE = 'https://www.brightlocal.com/research/smb-report-google/';
const GBP_PLAYBOOK =
  'https://services.google.com/fh/files/helpcenter/1_official_gbp_best_practices_playbook_2026.pdf';
const GBP_RANKING = 'https://support.google.com/business/answer/7091?hl=en';
const LOCALIQ_2026 = 'https://localiq.com/blog/search-advertising-benchmarks/';
const HUBSPOT_INSIDESALES =
  'https://53.fs1.hubspotusercontent-na1.net/hubfs/53/HubSpot_InsideSales_ebook.pdf';
const GOOGLE_SPEED_2018 =
  'https://blog.google/products-and-platforms/products/ads/speed-scorecard-impact-calculator/';
const CWV = 'https://developers.google.com/search/docs/appearance/core-web-vitals';
const TWG_MOBILE_STORES =
  'https://www.thinkwithgoogle.com/_qs/documents/620/mobile-search-trends-consumers-to-stores.pdf';

export const REPORT_SECTIONS = [
  {
    id: 'ai-search',
    title: 'AI search and AI Overviews usage',
    takeaway:
      'Treat AI answers as a discovery layer, then make the facts a customer checks next easy to find. Keep your name, services, reviews, and site consistent so a person who starts in ChatGPT or an AI Overview can confirm you on Google and on your website.',
    stats: [
      {
        figure: '49%',
        text: 'About half of U.S. adults (49%) say they ever use AI chatbots like ChatGPT, Gemini, or Copilot, up from 33% in 2024.',
        sourceName: 'Pew Research Center',
        sourceYear: '2026',
        sourceUrl: PEW_AI_2026,
      },
      {
        figure: '44%',
        text: 'A little under half of U.S. adults (44%) now report using ChatGPT, up from 34% the year before.',
        sourceName: 'Pew Research Center',
        sourceYear: '2026',
        sourceUrl: PEW_AI_2026,
      },
      {
        figure: 'About 4 in 10',
        text: 'About four-in-ten U.S. adults say they use chatbots for information searching.',
        sourceName: 'Pew Research Center',
        sourceYear: '2026',
        sourceUrl: PEW_AI_2026,
      },
      {
        figure: '2 billion+',
        text: 'Google said AI Overviews had over 2 billion monthly users across more than 200 countries and territories and 40 languages.',
        sourceName: 'Google',
        sourceYear: '2025',
        sourceUrl: GOOGLE_Q2_2025,
      },
      {
        figure: '18%',
        text: 'About 18% of the Google searches in Pew\'s March 2025 browsing study generated an AI summary.',
        sourceName: 'Pew Research Center',
        sourceYear: '2025',
        sourceUrl: PEW_AIO_2025,
      },
      {
        figure: '8% vs 15%',
        text: 'Users who encountered an AI summary clicked a traditional search result link in 8% of visits. Users who did not encounter an AI summary clicked a search result in 15% of visits.',
        sourceName: 'Pew Research Center',
        sourceYear: '2025',
        sourceUrl: PEW_AIO_2025,
      },
      {
        figure: '1%',
        text: 'Users who encountered an AI summary clicked a link in the summary itself in just 1% of visits to pages with such a summary.',
        sourceName: 'Pew Research Center',
        sourceYear: '2025',
        sourceUrl: PEW_AIO_2025,
      },
      {
        figure: '58%',
        text: 'Ahrefs found that the presence of an AI Overview correlated with a 58% lower average clickthrough rate for the top-ranking page, using December 2025 desktop data.',
        sourceName: 'Ahrefs',
        sourceYear: '2026',
        sourceUrl: AHREFS_AIO_2026,
      },
      {
        figure: '45%',
        text: 'The share of consumers using AI to find local business recommendations climbed from 6% in 2025 to 45% in BrightLocal\'s 2026 survey.',
        sourceName: 'BrightLocal',
        sourceYear: '2026',
        sourceUrl: BL_LCRS_2026,
      },
    ],
  },
  {
    id: 'local-search',
    title: 'Local search and Google Business Profile',
    takeaway:
      'Most local searches still run through Google, often on a phone, and most people check more than one channel. Claim the profile, keep hours and services current, and make the listing complete enough that a searcher can call, get directions, or open the site without hunting.',
    stats: [
      {
        figure: '84%',
        text: 'In the last three months, 84% of consumers searched for a local business online.',
        sourceName: 'BrightLocal',
        sourceYear: '2026',
        sourceUrl: BL_CHANNELS,
      },
      {
        figure: '73%',
        text: 'For 73% of respondents, the latest local business search started on mobile. 19% used a computer, and 8% used a tablet.',
        sourceName: 'BrightLocal',
        sourceYear: '2026',
        sourceUrl: BL_CHANNELS,
      },
      {
        figure: '61%',
        text: '52% of consumers started their most recent local business search on Google Search, with a further 9% starting on Google Maps.',
        sourceName: 'BrightLocal',
        sourceYear: '2026',
        sourceUrl: BL_CHANNELS,
      },
      {
        figure: '71%',
        text: '71% of consumers used Google Search at some point during their most recent local business search.',
        sourceName: 'BrightLocal',
        sourceYear: '2026',
        sourceUrl: BL_CHANNELS,
      },
      {
        figure: '75%',
        text: '75% of consumers used more than one channel during their most recent local business search.',
        sourceName: 'BrightLocal',
        sourceYear: '2026',
        sourceUrl: BL_CHANNELS,
      },
      {
        figure: '85%',
        text: '85% of surveyed small business owners report having a Google Business Profile, and 63% manage it themselves.',
        sourceName: 'BrightLocal',
        sourceYear: '2026',
        sourceUrl: BL_SMB_GOOGLE,
      },
      {
        figure: '35%',
        text: 'Only 35% of those owners said they maintained an active presence on Google Business Profile. 21% said it had been more than three months since they updated the profile.',
        sourceName: 'BrightLocal',
        sourceYear: '2026',
        sourceUrl: BL_SMB_GOOGLE,
      },
      {
        figure: '7x',
        text: 'Google\'s Business Profile playbook states that businesses with complete profiles receive 7x more clicks, and that regularly updated Business Profiles get 5x more views.',
        sourceName: 'Google',
        sourceYear: '2026',
        sourceUrl: GBP_PLAYBOOK,
      },
    ],
  },
  {
    id: 'reviews',
    title: 'Reviews and reputation',
    takeaway:
      'Ask for reviews after every completed job, reply to every review in your own words, and keep new reviews coming in. Shoppers are raising the star-rating bar and paying more attention to how recently a review was written.',
    stats: [
      {
        figure: '97%',
        text: '97% of consumers read reviews for local businesses.',
        sourceName: 'BrightLocal',
        sourceYear: '2026',
        sourceUrl: BL_LCRS_2026,
      },
      {
        figure: '41%',
        text: 'In 2026, 41% of consumers "always" read reviews when browsing for businesses, up from 29% the year before.',
        sourceName: 'BrightLocal',
        sourceYear: '2026',
        sourceUrl: BL_LCRS_2026,
      },
      {
        figure: 'Six sites',
        text: 'The average consumer uses six different review sites when choosing businesses.',
        sourceName: 'BrightLocal',
        sourceYear: '2026',
        sourceUrl: BL_LCRS_2026,
      },
      {
        figure: '47%',
        text: '47% of consumers won\'t use a business that has fewer than 20 reviews, and only 9% are willing to use one with five or fewer.',
        sourceName: 'BrightLocal',
        sourceYear: '2026',
        sourceUrl: BL_LCRS_2026,
      },
      {
        figure: '74%',
        text: '74% of consumers seek reviews written in the last three months.',
        sourceName: 'BrightLocal',
        sourceYear: '2026',
        sourceUrl: BL_LCRS_2026,
      },
      {
        figure: '31%',
        text: '31% of consumers will only use a business with 4.5 stars or more, up from 17% the year before. 68% will only use a business with four or more stars.',
        sourceName: 'BrightLocal',
        sourceYear: '2026',
        sourceUrl: BL_LCRS_2026,
      },
      {
        figure: '89%',
        text: '89% of consumers expect business owners to respond to reviews.',
        sourceName: 'BrightLocal',
        sourceYear: '2026',
        sourceUrl: BL_LCRS_2026,
      },
      {
        figure: '80%',
        text: '80% of consumers say they are likely to use a business that responds to all of its reviews. 42% say they are unlikely to use a business that never replies.',
        sourceName: 'BrightLocal',
        sourceYear: '2026',
        sourceUrl: BL_LCRS_2026,
      },
    ],
  },
  {
    id: 'paid-ads',
    title: 'Paid ads benchmarks for service businesses',
    takeaway:
      'Use industry averages as a check, not a target. Home and legal searches cost more per click than the all-industry average, so track cost per lead and booked jobs, not clicks alone. These figures are WordStream and LocaliQ customer campaign averages, not a quote for your market.',
    stats: [
      {
        figure: '6.64%',
        text: 'The average click-through rate for search advertising in 2026 across industries is 6.64%.',
        sourceName: 'LocaliQ / WordStream',
        sourceYear: '2026',
        sourceUrl: LOCALIQ_2026,
      },
      {
        figure: '$5.42',
        text: 'The average cost per click for search advertising across all industries in 2026 is $5.42.',
        sourceName: 'LocaliQ / WordStream',
        sourceYear: '2026',
        sourceUrl: LOCALIQ_2026,
      },
      {
        figure: '8.18%',
        text: 'The average conversion rate for Google Ads in 2026 across industries is 8.18%.',
        sourceName: 'LocaliQ / WordStream',
        sourceYear: '2026',
        sourceUrl: LOCALIQ_2026,
      },
      {
        figure: '$66.69',
        text: 'The average cost per lead for search advertising in 2026 is $66.69.',
        sourceName: 'LocaliQ / WordStream',
        sourceYear: '2026',
        sourceUrl: LOCALIQ_2026,
      },
      {
        figure: '$8.33',
        text: 'Home and Home Improvement search ads averaged an $8.33 cost per click in the 2026 benchmarks.',
        sourceName: 'LocaliQ / WordStream',
        sourceYear: '2026',
        sourceUrl: LOCALIQ_2026,
      },
      {
        figure: '8.05%',
        text: 'Home and Home Improvement search ads averaged an 8.05% conversion rate in the 2026 benchmarks.',
        sourceName: 'LocaliQ / WordStream',
        sourceYear: '2026',
        sourceUrl: LOCALIQ_2026,
      },
      {
        figure: '$90.92',
        text: 'Home and Home Improvement search ads averaged a $90.92 cost per lead in the 2026 benchmarks. Attorneys and Legal Services averaged $131.63.',
        sourceName: 'LocaliQ / WordStream',
        sourceYear: '2026',
        sourceUrl: LOCALIQ_2026,
      },
    ],
  },
  {
    id: 'speed-to-lead',
    title: 'Speed to lead and follow-up',
    takeaway:
      'Local buyers often decide in minutes and only compare a few businesses. Answer new inquiries while the person is still looking, then follow up more than once. A slow first reply gives the next listing on the shortlist the job.',
    stats: [
      {
        figure: '75%',
        text: '75% of consumers take less than 30 minutes to decide which local business they want to use.',
        sourceName: 'BrightLocal',
        sourceYear: '2026',
        sourceUrl: BL_SPEED,
      },
      {
        figure: '28%',
        text: 'For 28% of people, that local business decision is made in under five minutes.',
        sourceName: 'BrightLocal',
        sourceYear: '2026',
        sourceUrl: BL_SPEED,
      },
      {
        figure: '72%',
        text: '72% of consumers look at three or fewer businesses before making a decision. Only 1% look at more than ten.',
        sourceName: 'BrightLocal',
        sourceYear: '2026',
        sourceUrl: BL_SPEED,
      },
      {
        figure: '100x',
        text: 'A HubSpot and InsideSales.com ebook reports Dr. James Oldroyd\'s finding that if leads were responded to in less than five minutes, the odds of contacting them were 100x higher than waiting 30 minutes.',
        sourceName: 'HubSpot / InsideSales.com',
        sourceYear: 'ebook',
        sourceUrl: HUBSPOT_INSIDESALES,
      },
      {
        figure: '21x',
        text: 'The same ebook reports that the odds of qualifying a lead and bringing it into the sales funnel are 21x higher when the lead is contacted in less than five minutes versus waiting 30 minutes.',
        sourceName: 'HubSpot / InsideSales.com',
        sourceYear: 'ebook',
        sourceUrl: HUBSPOT_INSIDESALES,
      },
      {
        figure: '46h 37m',
        text: 'After auditing over 14,000 companies, the ebook reports that the average company takes 46 hours and 37 minutes to respond to a lead for the first time, and that the average company contacts 27% of its web-generated leads.',
        sourceName: 'HubSpot / InsideSales.com',
        sourceYear: 'ebook',
        sourceUrl: HUBSPOT_INSIDESALES,
      },
    ],
  },
  {
    id: 'conversion-mobile',
    title: 'Website conversion and mobile',
    takeaway:
      'Most local searches start on a phone, and many people open the website after they read reviews. Make the phone number, service area, and contact form obvious on a small screen, and keep the page fast enough that a tap gets a response.',
    stats: [
      {
        figure: '53%',
        text: 'Google reported that 53% of visits are abandoned if a mobile site takes more than three seconds to load, citing Google data from 2016.',
        sourceName: 'Google',
        sourceYear: '2018',
        sourceUrl: GOOGLE_SPEED_2018,
      },
      {
        figure: '2.5s',
        text: 'Google recommends Largest Contentful Paint within the first 2.5 seconds of the page starting to load.',
        sourceName: 'Google Search Central',
        sourceYear: '2025',
        sourceUrl: CWV,
      },
      {
        figure: '200ms',
        text: 'Google recommends an Interaction to Next Paint of less than 200 milliseconds, and a Cumulative Layout Shift score of less than 0.1.',
        sourceName: 'Google Search Central',
        sourceYear: '2025',
        sourceUrl: CWV,
      },
      {
        figure: '40%',
        text: 'BrightLocal reported that just 40% of local businesses have a dedicated website, while 54% of consumers visit a business\'s website after reading positive reviews.',
        sourceName: 'BrightLocal',
        sourceYear: '2026',
        sourceUrl: BL_LCRS_2026,
      },
      {
        figure: '76%',
        text: 'Think with Google reported that 76% of people who search on their smartphones for something nearby visit a business within a day, and 28% of those searches result in a purchase. The cited study is from May 2016.',
        sourceName: 'Think with Google',
        sourceYear: '2016',
        sourceUrl: TWG_MOBILE_STORES,
      },
      {
        figure: '96%',
        text: 'Google\'s Business Profile playbook states that 96% of customers are more likely to visit a business that displays hours of operation, and that 91% of consumers search online before visiting a local business.',
        sourceName: 'Google',
        sourceYear: '2026',
        sourceUrl: GBP_PLAYBOOK,
      },
    ],
  },
];

export const REPORT_FAQS = [
  {
    question: 'Are these Disruptors Media client results?',
    answer:
      'No. Every figure on this page comes from a public third-party source. Disruptors Media compiled the list and linked each number to the original page. We did not run these surveys.',
  },
  {
    question: 'Why do some sources date from 2016 or 2018?',
    answer:
      'A few widely cited Google mobile findings are still published on Google properties with their original study years. We kept those figures only when the current public page still states the number, and we labeled the year next to the source.',
  },
  {
    question: 'Can I cite or embed this report?',
    answer:
      'Yes. Link to this page and name Disruptors Media as the compiler, then cite the original source next to any figure you reuse. A suggested citation is on this page.',
  },
];

export const REPORT_NOTES = [
  'Google Business Profile Help still describes local ranking as mainly based on relevance, distance, and prominence, and notes that more reviews and positive ratings can help local ranking.',
  'BrightLocal found that 97% of AI users sometimes double-check AI recommendations against real reviews, and that ChatGPT was used by 31% of consumers for business recommendations in the last 12 months.',
];

export const SOURCE_LINKS = [
  { name: 'Pew Research Center, Americans and AI 2026', url: PEW_AI_2026 },
  { name: 'Pew Research Center, Google AI summaries and clicks, 2025', url: PEW_AIO_2025 },
  { name: 'Google, Q2 2025 earnings remarks', url: GOOGLE_Q2_2025 },
  { name: 'Ahrefs, AI Overviews reduce clicks by 58%, 2026', url: AHREFS_AIO_2026 },
  { name: 'BrightLocal, Local Consumer Review Survey 2026', url: BL_LCRS_2026 },
  { name: 'BrightLocal, AI recommendations mini-report', url: BL_AI_TRUST },
  { name: 'BrightLocal, Consumer Search Behavior channels, 2026', url: BL_CHANNELS },
  { name: 'BrightLocal, Consumer Search Behavior speed, 2026', url: BL_SPEED },
  { name: 'BrightLocal, small businesses and Google, 2026', url: BL_SMB_GOOGLE },
  { name: 'Google Business Profile Best Practices Playbook 2026', url: GBP_PLAYBOOK },
  { name: 'Google Business Profile Help, local ranking', url: GBP_RANKING },
  { name: 'LocaliQ, 2026 search advertising benchmarks', url: LOCALIQ_2026 },
  { name: 'HubSpot and InsideSales.com lead response ebook', url: HUBSPOT_INSIDESALES },
  { name: 'Google Ads blog, mobile Speed Scorecard, 2018', url: GOOGLE_SPEED_2018 },
  { name: 'Google Search Central, Core Web Vitals', url: CWV },
  { name: 'Think with Google, How Mobile Search Connects Consumers to Stores', url: TWG_MOBILE_STORES },
];

export function allStats() {
  return REPORT_SECTIONS.flatMap((section) => section.stats);
}

export const STAT_COUNT = allStats().length;
