// Glossary — Content & social. TERMS: terms added 3 Dec 2026. PAGES: page content for every
// term in the group (see src/data/glossary.js).

export const TERMS = [
  {
    slug: 'video-marketing',
    term: 'Video marketing',
    definition:
      'Video marketing is using video to attract, inform and convert customers, through short social clips, YouTube videos, ads, website explainers, testimonials and behind-the-scenes footage. Video shows the people and quality of work behind a business in a way text and photos can\'t.',
    links: [{ label: 'Social media services', to: '/solutions-social-media' }],
  },
  {
    slug: 'podcast-marketing',
    term: 'Podcast marketing',
    definition:
      'Podcast marketing is using a podcast, either your own show or guest appearances on others, to build authority and relationships with an audience. One recorded conversation can also be repurposed into short clips, articles and social posts.',
    links: [{ label: 'Podcast production', to: '/solutions-podcasting' }],
  },
  {
    slug: 'ai-content',
    term: 'AI content',
    seoTitle: 'What Is AI Content? Uses, Limits and Google\'s Rules',
    seoDescription: 'AI content is text, images, audio or video made with generative AI. See where it helps, where it fails and how to review it before publishing.',
    definition:
      'AI content is text, images, audio or video created with generative AI tools, usually from a prompt or source material. Used well, AI speeds up drafting and repurposing; published without human editing and fact-checking, it tends to be generic and can contain errors.',
    links: [],
  },
  {
    slug: 'brand-voice',
    term: 'Brand voice',
    definition:
      'Brand voice is the consistent personality and style a business uses in everything it writes and says, such as plain-spoken, expert, warm or bold, so that its website, ads, emails, social posts and even AI assistants sound like the same company.',
    links: [],
  },
  {
    slug: 'thought-leadership',
    term: 'Thought leadership',
    definition:
      'Thought leadership is content in which a business or its leaders share original expertise, opinions and insights from their own experience, aimed at being seen as a trusted authority in their field rather than at promoting a specific offer.',
    links: [],
  },
  {
    slug: 'linkedin-marketing',
    term: 'LinkedIn marketing',
    seoTitle: 'LinkedIn Marketing: Reach Buyers and Start Conversations',
    seoDescription: 'Learn what to post on LinkedIn, when its ads make sense and how to reach out respectfully to start conversations with buyers. Book a free strategy call.',
    definition:
      'LinkedIn marketing is using LinkedIn to reach business buyers, partners and hires, through a company page, posts from founders and employees, direct outreach and LinkedIn Ads. It is most valuable for B2B businesses and professional services.',
    links: [],
  },
  {
    slug: 'social-proof',
    term: 'Social proof',
    seoTitle: 'What Is Social Proof? Examples and Where to Use Them',
    seoDescription: 'Social proof includes reviews, ratings, testimonials and case studies. See examples, learn where to show them and how to keep them honest.',
    definition:
      'Social proof is evidence that other people trust and choose a business, such as reviews, ratings, testimonials, case studies, customer counts, logos and awards. Buyers lean on it to reduce risk when choosing between options they can\'t easily judge.',
    links: [],
  },
  {
    slug: 'case-study',
    term: 'Case study',
    definition:
      'A case study is a detailed story of how a business solved a specific customer\'s problem: the situation, what was done, and the measurable result. It is one of the most persuasive forms of proof because it shows real work rather than claims.',
    links: [],
  },
  {
    slug: 'evergreen-content',
    term: 'Evergreen content',
    definition:
      'Evergreen content is content that stays useful and relevant for a long time, such as how-to guides, cost explainers and answers to common questions, as opposed to news or trends. It keeps attracting search traffic for years with occasional updates.',
    links: [],
  },
  {
    slug: 'content-distribution',
    term: 'Content distribution',
    definition:
      'Content distribution is getting content in front of the right people after it\'s published, through search, social platforms, email, partners, communities and paid promotion. Without distribution, even excellent content goes unseen.',
    links: [],
  },
  {
    slug: 'hook',
    term: 'Hook',
    definition:
      'A hook is the opening of a piece of content, usually the first one to three seconds of a video or the first line of a post, designed to stop someone scrolling and make them want to keep watching or reading.',
    links: [],
  },
  {
    slug: 'influencer-marketing',
    term: 'Influencer marketing',
    definition:
      'Influencer marketing is partnering with people who have an engaged audience, from celebrities to local creators with a few thousand followers, to promote a business through their own content. Paid partnerships must be clearly disclosed under FTC rules.',
    links: [],
  },
];

const G = (slug) => `/glossary/${slug}`;

export const PAGES = {
  'content-strategy': {
    sections: [
      ['What a content strategy defines', `- Audience: who the content is for (see [ideal customer profile](${G('ideal-customer-profile')})).
- Goals: what it should achieve, such as search visibility, leads, trust or recruiting.
- Topics: [content pillars](${G('content-pillars')}) tied to what you sell and what buyers ask.
- Formats and channels: articles, video, social, email, podcast.
- Process: who creates, approves and publishes, on what [calendar](${G('content-calendar')}).
- Measurement: the numbers that show whether it's working.`],
      ['Why many content efforts fail', `Publishing without a plan produces random posts with no audience and no link to revenue. The common fixes are fewer topics covered in more depth, content that answers real customer questions, and [distribution](${G('content-distribution')}) planned from the start.`],
      ['Content strategy and AI search', `AI tools quote content that answers specific questions clearly and comes from a credible source. A strategy built around the questions buyers actually ask serves both search engines and AI answers (see [answer engine optimization](${G('answer-engine-optimization')})).`],
    ],
    related: ['content-pillars', 'content-calendar', 'content-distribution', 'topical-authority'],
  },
  'content-pillars': {
    sections: [
      ['How to choose them', `Find where three things overlap: what you sell, what your customers care about, and what you can speak about with real authority. A roofing company might choose roof health and maintenance, repair vs. replacement, storm damage and insurance, and behind-the-scenes on the job.`],
      ['How pillars are used', `Each pillar becomes a category of ongoing content: in-depth guides on the website, regular social posts, videos and emails. On the website, a pillar page covers the topic broadly and links to supporting articles, building [topical authority](${G('topical-authority')}).`],
      ['Keep the mix balanced', `Mix educational, proof (results, reviews, [case studies](${G('case-study')})), personality (team, culture) and promotional content across the pillars. Pure promotion gets ignored; pure education never asks for the sale.`],
    ],
    related: ['content-strategy', 'topical-authority', 'content-calendar', 'evergreen-content'],
  },
  'content-calendar': {
    sections: [
      ['What it includes', `For each piece: publish date, channel, topic and [pillar](${G('content-pillars')}), format, owner, status (idea, draft, approved, scheduled) and any related campaign or promotion.`],
      ['Plan around the business', `Build seasonality in. An HVAC company leans into cooling content before summer and heating before winter; tax advisors plan around filing deadlines. Leave room for timely posts, and batch production so the calendar doesn't depend on daily inspiration.`],
      ['Tools', `A shared spreadsheet works fine; project tools like Notion, Asana or Trello, or the planners inside scheduling platforms, add workflows and approvals. [Social media automation](${G('social-media-automation')}) then handles publishing.`],
    ],
    related: ['content-strategy', 'content-pillars', 'social-media-automation', 'content-repurposing'],
  },
  'content-repurposing': {
    sections: [
      ['Example: one recording, many pieces', `- A 30-minute podcast or video interview.
- Five to ten [short-form clips](${G('short-form-content')}) for Reels, TikTok and Shorts.
- A blog article and an email newsletter built from the transcript.
- Quote graphics and LinkedIn posts.
- FAQ answers for the website.`],
      ['Why it works', `Creating original material is the expensive part. Repurposing multiplies its reach across platforms where different people spend time, and repetition helps the core message stick. AI tools now make transcribing, clipping and drafting much faster.`],
      ['Do it well', `Adapt each piece to the platform (vertical video, a strong [hook](${G('hook')}), native captions) rather than posting the same file everywhere, and edit AI drafts so they keep your [brand voice](${G('brand-voice')}).`],
    ],
    related: ['short-form-content', 'podcast-marketing', 'content-distribution', 'ai-content'],
  },
  'short-form-content': {
    sections: [
      ['Why it matters', `Short vertical video is the main format on TikTok, Instagram and YouTube Shorts, and the platforms show it to non-followers based on how well it holds attention. A small business can reach thousands of local people without a large following, which is rarely possible with other formats.`],
      ['What works for service businesses', `- Before-and-after transformations.
- Quick tips and answers to common customer questions.
- Day-in-the-life and behind-the-scenes clips.
- Customer reactions and testimonials.
- The owner explaining prices, myths or mistakes to avoid.`],
      ['The craft', `A strong [hook](${G('hook')}) in the first seconds, captions for silent viewing, one idea per video, and consistency. Posting regularly matters more than polish. [Repurposing](${G('content-repurposing')}) longer recordings is the most efficient way to keep up.`],
    ],
    related: ['hook', 'video-marketing', 'content-repurposing', 'ugc'],
  },
  ugc: {
    h1: 'What is UGC (user-generated content)?',
    sections: [
      ['Two meanings', `- Organic UGC: content customers create on their own, such as reviews, tagged photos, unboxing or before-and-after posts.
- Creator UGC: videos made by paid [UGC creators](${G('ugc-creator')}) in an authentic, customer-style format, which the brand posts and runs as ads.`],
      ['Why it works', `People trust other customers more than brand advertising. UGC-style video also tends to look native on social feeds, so it often outperforms polished brand creative in ads. It's a form of [social proof](${G('social-proof')}).`],
      ['Using it properly', `Ask permission before reposting customer content and credit them; for paid creators, agree in writing on usage rights and how long the brand may run the content in ads. Endorsements must be honest and disclosed according to FTC guidance.`],
    ],
    related: ['ugc-creator', 'social-proof', 'short-form-content', 'influencer-marketing'],
  },
  'ugc-creator': {
    sections: [
      ['UGC creator vs. influencer', `An [influencer](${G('influencer-marketing')}) is paid for access to their audience; the content runs on their channels. A UGC creator is paid for the content itself; the brand publishes it, usually as ads, and the creator's follower count matters little.`],
      ['What brands get', `Short, authentic-looking videos such as testimonials, demos, reactions and how-tos, made quickly and at lower cost than a production shoot, plus many variations for [A/B testing](${G('ab-testing')}) ad creative.`],
      ['Briefing a UGC creator', `Explain the audience, the main problem and benefit, must-say points and claims to avoid, the required [hook](${G('hook')}) variations, format and length, and usage rights. Leave room for the creator's natural style; that authenticity is the point.`],
    ],
    related: ['ugc', 'influencer-marketing', 'meta-ads', 'short-form-content'],
  },
  'personal-brand': {
    sections: [
      ['Why it matters for business owners', `People buy from people. A founder or owner who shares expertise and personality builds trust before the first call, attracts customers, partners and hires, and gives the business a human face. For service businesses and professional firms, the owner's reputation often is the brand.`],
      ['How to build one', `- Pick the topics you know best and that your buyers care about.
- Choose one or two platforms where those buyers spend time (often LinkedIn for B2B, Instagram or YouTube for consumers).
- Share consistently: lessons, opinions, behind-the-scenes, answers to common questions.
- Use [content repurposing](${G('content-repurposing')}) so one recording feeds many posts.`],
      ['Personal brand and AI search', `AI tools draw on what's published about people as well as companies. An expert with articles, podcast appearances and interviews that tie their name to a topic gives those tools a clear reason to cite them and their business. See [thought leadership](${G('thought-leadership')}).`],
    ],
    related: ['thought-leadership', 'linkedin-marketing', 'podcast-marketing', 'eeat'],
  },
  'organic-vs-paid-social': {
    h1: 'Organic vs. paid social: what\'s the difference?',
    sections: [
      ['Side by side', `- Cost: organic costs time and creation; paid costs ad spend plus creative.
- Reach: organic reaches followers, plus whoever the algorithm chooses; paid reaches any audience you target.
- Speed: organic builds slowly and compounds; paid is immediate and stops when spending stops.
- Best for: organic suits community, trust and testing ideas; paid suits leads, offers, launches and [retargeting](${G('retargeting')}).`],
      ['How they work together', `Organic posts show what resonates; the best performers become paid ads. Paid campaigns bring new people to a profile whose organic content then builds trust. Businesses that run ads with an empty or inactive profile lose credibility at the moment it matters.`],
      ['Where to start', `Post consistently enough that your profile looks alive and useful, then put a modest paid budget behind your best offers and retarget website visitors. Scale whichever produces leads at an acceptable [cost per lead](${G('cost-per-lead')}).`],
    ],
    related: ['meta-ads', 'social-media-automation', 'short-form-content', 'retargeting'],
  },
  'social-media-automation': {
    sections: [
      ['What can be automated', `- Scheduling and publishing posts across platforms.
- Recycling evergreen posts.
- First replies to common DMs and comments, and routing leads to the CRM.
- Reporting on reach, engagement and clicks.
- Drafting captions and repurposing clips with AI.`],
      ['What shouldn\'t be', `Genuine conversation. Replies to complaints, nuanced questions and community engagement need a person, or at least a person's review. Automated replies that sound robotic do more harm than a slower human answer.`],
      ['Tools', `Scheduling tools such as Buffer, Hootsuite, Later and Meta Business Suite, plus CRM inboxes that pull social DMs into one place. Combine them with a [content calendar](${G('content-calendar')}) so automation publishes a plan rather than filler.`],
    ],
    related: ['content-calendar', 'content-repurposing', 'organic-vs-paid-social', 'marketing-automation'],
  },
  'video-marketing': {
    sections: [
      ['Types of video that drive business', `- [Short-form](${G('short-form-content')}) social clips for reach.
- YouTube videos answering common questions, which are also searchable.
- Testimonials and [case studies](${G('case-study')}) for proof.
- Website videos: an about-us, a service explainer, "what to expect".
- Video ads on YouTube, Meta and other platforms.`],
      ['Why it works', `Video builds trust faster than any other format: people see who will show up at their home or office and hear how they explain things. YouTube is also a search engine, and video results appear in Google, so helpful videos keep finding new viewers.`],
      ['Making it sustainable', `Batch-record several videos in one session, repurpose each into multiple formats, use simple setups (good audio matters more than cameras), and track which topics and [hooks](${G('hook')}) lead to inquiries.`],
    ],
    related: ['short-form-content', 'content-repurposing', 'hook', 'podcast-marketing'],
  },
  'podcast-marketing': {
    sections: [
      ['Two ways to use podcasts', `- Host your own show: build an audience around your expertise and invite guests who are potential customers, partners or referral sources.
- Guest on other shows: borrow established audiences, earn backlinks and mentions, and build credibility quickly.`],
      ['What a podcast produces', `Beyond the episode itself, each recording becomes clips, articles, newsletter content and quotes (see [content repurposing](${G('content-repurposing')})), and every guest conversation builds a relationship. For B2B businesses, inviting prospects as guests is a respected way to start conversations.`],
      ['Set realistic expectations', `Audiences grow slowly. Judge a podcast on relationships, content output and authority, not just downloads. Consistency, good audio and a clear topic matter more than a fancy studio.`],
    ],
    related: ['content-repurposing', 'thought-leadership', 'personal-brand', 'video-marketing'],
  },
  'ai-content': {
    sections: [
      ['Where AI helps', `- Research and outlines.
- First drafts that an expert then edits.
- Repurposing: turning transcripts into articles, posts and clips.
- Variations for ads and [A/B testing](${G('ab-testing')}).
- Image and video assets for testing.
- Clearer [prompt engineering](${G('prompt-engineering')}) so drafts start closer to the brief.
- [AI social media marketing services](/solutions-social-media) that turn approved drafts into videos, carousels and captions.`],
      ['Where it falls short', `AI writes the average of what already exists. It lacks first-hand experience, local detail and original data, which are exactly what search engines, AI answer engines and readers value (see [E-E-A-T](${G('eeat')})). It can also state wrong facts confidently (see [AI hallucination](${G('ai-hallucination')})).`],
      ['Google\'s position', `Google has said it rewards helpful, reliable content regardless of how it's produced, but that using automation to mass-produce pages mainly to manipulate rankings violates its spam policies. The safe approach: use AI to work faster, and have an expert add experience, check facts and own the result. Pages still have to get through [crawling and indexing](${G('crawling-and-indexing')}) before they can rank.`],
    ],
    related: ['generative-ai', 'eeat', 'brand-voice', 'content-repurposing'],
  },
  'brand-voice': {
    sections: [
      ['How to define it', `Describe the voice in three or four traits, each with "this, not that" guidance. For example: "direct, not blunt", "expert, not jargon-heavy", "friendly, not jokey". Add words you use and avoid, sample phrases, and before-and-after rewrites.`],
      ['Why it matters', `Consistency builds recognition and trust. When the website sounds formal, the ads sound hype-driven and the texts sound robotic, customers sense they're dealing with different companies. Voice is also part of [positioning](${G('positioning')}).`],
      ['Brand voice and AI', `With more writing done by AI, a written voice guide becomes essential: it goes into the prompts for content tools, chatbots and AI agents so everything they produce sounds like your business, not like generic AI.`],
    ],
    related: ['positioning', 'ai-content', 'content-strategy', 'personal-brand'],
  },
  'thought-leadership': {
    sections: [
      ['What makes it thought leadership', `It says something others don't: a clear opinion, a lesson learned the hard way, original data from your own work, or a prediction you can defend. Generic advice anyone could write, or that AI produces in seconds, isn't thought leadership.`],
      ['Formats', `Opinion articles, LinkedIn posts from leaders, podcast appearances, conference talks, research reports, and detailed breakdowns of real projects.`],
      ['Why it pays off', `It builds the authority that shortens sales cycles, earns media mentions and links, and supports [E-E-A-T](${G('eeat')}). In AI search, distinctive expert perspectives are more likely to be cited than content that repeats what's already everywhere.`],
    ],
    related: ['personal-brand', 'linkedin-marketing', 'eeat', 'podcast-marketing'],
  },
  'linkedin-marketing': {
    sections: [
      ['What works on LinkedIn', `- Posts from founders and leaders, which typically reach further than company-page posts.
- Practical lessons, opinions and stories from real work.
- Document-style carousels and short native videos.
- Consistent engagement: commenting thoughtfully on others' posts.
- Personalized outreach to well-defined prospects.`],
      ['LinkedIn Ads', `LinkedIn's ad platform targets by job title, company, industry and seniority, which is precise for B2B and usually costs more per click than other platforms. It suits high-value offers where reaching the right decision-maker justifies the cost.`],
      ['Outreach etiquette', `Lead with relevance, not a pitch; keep connection requests and messages short; and respect LinkedIn's limits on automation, since aggressive tools can get accounts restricted.`],
    ],
    related: ['personal-brand', 'thought-leadership', 'content-distribution', 'ideal-customer-profile'],
  },
  'social-proof': {
    sections: [
      ['Forms of social proof', `- Reviews and star ratings, especially on Google.
- Testimonials with names, photos or video.
- [Case studies](${G('case-study')}) with real results, including [Disruptors Media client case studies](/work).
- Numbers: jobs completed, years in business, customers served.
- Certifications, awards, licenses and association memberships.
- Recognizable clients or partners.`],
      ['Where to show it', `Next to every decision point: on service pages, beside forms and booking buttons, in ads, in follow-up emails and in sales proposals, not only on a separate reviews page. A clear answer page can also earn a [featured snippet](${G('featured-snippet')}) when the question matches how buyers search.`],
      ['Keep it real', `Use genuine, verifiable proof with permission. Fake or unsubstantiated reviews and testimonials are illegal under FTC rules, and buyers increasingly spot them. Specific beats generic: "fixed our AC the same afternoon" persuades more than "great service".`],
    ],
    related: ['review-generation', 'case-study', 'ugc', 'eeat'],
  },
  'case-study': {
    sections: [
      ['The structure', `- The customer and their situation: who they are and what problem they faced.
- What was done: the approach, the work and any obstacles.
- The result: measured outcomes, before and after, ideally with numbers.
- The customer's own words: a quote or video.`],
      ['Making it credible', `Use real names and details with the customer's permission, real figures, and photos or screenshots. Explain what made the result possible; that teaches readers something and shows expertise.`],
      ['Where case studies work', `On service pages, in sales follow-up, as source material for social posts and videos, and as evidence for AI tools looking for proof of what a business has actually done. Third-party verification, such as reviews that mention the same project, strengthens it further.`],
    ],
    related: ['social-proof', 'eeat', 'thought-leadership', 'lead-nurturing'],
  },
  'evergreen-content': {
    sections: [
      ['Examples', `- "How much does a new furnace cost?"
- "Repair or replace: how to decide."
- "What to expect during a kitchen remodel."
- Glossaries and FAQs.
- Checklists and maintenance guides.`],
      ['Why it\'s valuable', `Evergreen pages earn traffic month after month from the same effort, build [topical authority](${G('topical-authority')}), and are the kind of stable reference AI tools cite. They also make useful links in sales follow-up and [nurture sequences](${G('lead-nurturing')}).`],
      ['Keep it evergreen', `Review key pages at least yearly: update prices, rules and examples, refresh the date only when you actually change the content, and merge overlapping pages rather than writing new ones on the same question.`],
    ],
    related: ['content-strategy', 'topical-authority', 'content-pillars', 'keyword-research'],
  },
  'content-distribution': {
    sections: [
      ['Owned, earned and paid', `- Owned: your website, email list, social profiles and SMS.
- Earned: shares, press, guest appearances, links and mentions by others.
- Paid: boosted posts, ads and sponsored placements.`],
      ['A simple distribution checklist', `For every major piece: optimize it for search, send it to the email list, cut it into [short-form clips](${G('short-form-content')}) and posts, share it in relevant communities, use it in sales follow-up, pitch it to partners or publications, and consider a small paid boost for the best performers.`],
      ['The 80/20 to aim for', `Many businesses spend all their effort creating and almost none distributing. Creating less and distributing more usually produces better results from the same time.`],
    ],
    related: ['content-strategy', 'content-repurposing', 'organic-vs-paid-social', 'backlinks'],
  },
  hook: {
    sections: [
      ['Hooks that work', `- A bold claim or contrarian take ("Most water heaters don't need replacing").
- A question the viewer wants answered.
- A visual surprise or transformation in the first frame.
- A specific number or result.
- Calling out the viewer ("If you own an older home…").`],
      ['Why it matters', `Social platforms decide how widely to show a video largely by how many people keep watching. If the first seconds don't earn attention, the rest of the content never gets seen, however good it is.`],
      ['Test it', `The same video with different hooks can perform very differently. Record a few openings, post or run them as ad variations, and keep a list of the patterns that work for your audience. See [A/B testing](${G('ab-testing')}).`],
    ],
    related: ['short-form-content', 'video-marketing', 'ab-testing', 'ugc-creator'],
  },
  'influencer-marketing': {
    sections: [
      ['Types of influencers', `- Mega and macro: very large audiences, high cost, broad reach.
- Micro: roughly 10,000 to 100,000 followers in a niche, often with high engagement.
- Nano and local: smaller audiences, but trusted in a specific community or city. These are often the best fit for local service businesses.`],
      ['How to choose', `Look at whether their audience matches your customers (location, interests), their engagement and comments rather than just follower counts, the quality and tone of their content, and past brand partnerships.`],
      ['Rules', `The FTC requires clear disclosure of paid or gifted partnerships, such as "#ad" or the platform's paid-partnership label, placed where people will see it. Agree in writing on deliverables, timelines, payment and whether you can reuse the content in ads. See also [UGC creator](${G('ugc-creator')}).`],
    ],
    related: ['ugc-creator', 'ugc', 'social-proof', 'organic-vs-paid-social'],
  },
};
