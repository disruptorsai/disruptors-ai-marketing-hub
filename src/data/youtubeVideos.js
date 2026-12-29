/**
 * Kyle Painter long-form YouTube videos for /videos.
 *
 * Source: https://www.youtube.com/@Kyle_theDisruptor/videos
 * Channel ID: UCyW3bygHpT7LSgUDsqDZNyg
 *
 * Refresh later:
 *   1. yt-dlp --flat-playlist -J https://www.youtube.com/@Kyle_theDisruptor/videos
 *   2. For each id, pull title, description, upload date, duration, thumbnail
 *      from the watch page or yt-dlp -J.
 *   3. Keep kind: 'long' for Videos-tab uploads. Shorts belong in this same
 *      file later with kind: 'short'. Do not mix Shorts into the long-form list.
 *   4. Skip upcoming premieres, scheduled lives, and anything under about 3 minutes.
 *
 * Use only real YouTube fields. Do not invent titles, dates, or descriptions.
 */

export const YOUTUBE_CHANNEL = {
  handle: '@Kyle_theDisruptor',
  name: 'Kyle Painter | AI for Business',
  channelId: 'UCyW3bygHpT7LSgUDsqDZNyg',
  url: 'https://www.youtube.com/@Kyle_theDisruptor',
  videosUrl: 'https://www.youtube.com/@Kyle_theDisruptor/videos',
};

/** @typedef {'long' | 'short'} YoutubeVideoKind */

export const YOUTUBE_VIDEOS = [
  {
    id: "D94OPHN5l7o",
    kind: "long",
    title: "I Built 11 AI Agents That Run My Entire Content Team",
    description: "I used to spend about 10 hours a week on content. Now it's 3 to 4, and the results are better. Here's the exact Grokbot setup behind it: 11 AI agents, one Notion board, and exactly what I still do myself.\n\n🎁 FREE: The map of my whole AI content team (all 11 agents, what each one does, and how to add them)\n👉 https://ai-content-team-iota.vercel.app/\n\n📚 My free lead magnet library (every guide from my videos)\n👉 https://ai-playbook-teal.vercel.app/\n\n🤝 Want my team to install this for you, edit your content and help you grow an audience you can monetize? Book a call with me:\n👉 https://api.leadconnectorhq.com/widget/bookings/meeting-with-the-disruptors\n\n📺 The video I mention on how I grew 10,000 followers in 90 days (the foundations):\n👉 https://www.youtube.com/watch?v=WaF_4bUFT24&t=204s\n\nMost people think you have to pick a side with content: the purist who makes everything by hand, or the automation enthusiast who lets AI do it all. I think both are wrong. The fix is to split the work by type: AI takes everything repeatable, and I keep everything that needs human taste. That one rule helped me grow 33,000 followers across five platforms in the last five months, without giving up the parts of content I actually enjoy.\n\nIn this video:\n→ The one Notion board my agents run on (Idea, Scripting, To Film, To Edit, Posted)\n→ The Idea Scout, which finds outlier posts in your niche\n→ The Rough Draft Scripting agent: same bones, my words\n→ The Script Scorer, which grades every script against what has worked for ME\n→ The Lead Magnet Harvester + Builder: a unique keyword and free guide for every video\n→ The Short-form Written agent, Carousel Bot, Postman and Content Schedule agent: one video, posted everywhere\n→ The Content Coach, which tells me what worked and what to film next\n→ What's left for me: my 5 quality checks\n\n⏱️ CHAPTERS\n0:00 10 hours a week down to 3-4\n0:49 The purist vs. the automation enthusiast\n1:46 Split the work by type\n2:16 33,000 followers in 5 months\n3:05 The Notion board everything runs on\n3:22 Agent 1: Idea Scout\n3:56 Agent 2: Rough Draft Scripting\n4:33 A real card from my board\n6:09 Agent 3: Script Scorer\n6:44 My 4-part winning formula\n8:50 Lead magnets: a keyword for every video\n10:06 FREE: the map of my AI content team\n10:38 Posting everywhere: written posts + carousels\n11:15 The Postman + Content Schedule agent\n11:57 The Content Coach\n12:39 What's actually left for me\n13:02 My 5 checks: hooks, accuracy, voice, claims, CTAs\n14:11 What's NOT on my list anymore\n14:30 Recap\n15:07 Want this installed for you?\n\n🛠️ TOOLS MENTIONED\n• Grokbot (by xAI): the agents\n• Notion: the content board\n• Postiz: free, open-source scheduling, on GitHub: https://github.com/gitroomhq/postiz-app\n\n💬 Comment \"SCRIPTING\" if you want to see how I rewrite AI drafts to match my voice and audience.\n\nIf this was useful, like, subscribe and share it with a friend.\nLeverage AI, but stay human.\n\n#Grokbot #AIAgents #ContentCreation #ContentStrategy #AIForBusiness",
    uploadDate: "2026-11-30T22:56:15+00:00",
    durationSeconds: 940,
    thumbnailUrl: "https://i.ytimg.com/vi_webp/D94OPHN5l7o/mqdefault.webp",
    thumbnailFallbackUrl: "https://i.ytimg.com/vi/D94OPHN5l7o/mqdefault.jpg",
    thumbnailWidth: 320,
    thumbnailHeight: 180,
  },
  {
    id: "3kpXsv5ZR1A",
    kind: "long",
    title: "I Built an AI That Books My Leads While I Sleep",
    description: "Free AI Audit: https://audit.disruptorsmedia.com/?utm_source=linkinbio&utm_medium=social&utm_campaign=link_in_bio&utm_content=ai_audit\nFree Resources here: https://ai-playbook-teal.vercel.app/\n\nMost businesses take hours, sometimes days, to answer a new lead. By then it’s gone, they already hired whoever replied first. So I built an AI system that texts every new lead back in under 60 seconds, qualifies them, and books the call before a competitor ever picks up the phone.\n\nSpeed to lead isn’t a sales skill, it’s a response-time problem, and it’s fixable. In this video I break down the exact AI system we use to answer, qualify, and book every lead automatically, every tool and automation in the order I built them. The businesses that reply in the first 60 seconds convert up to 5X more of their leads, and all of this runs on the cost of a couple monthly softwares.\n\nI’m Kyle, founder at Disruptors Media, a Chief AI Officer service that installs automation systems for service businesses (contractors, medical practices, law firms). We run this exact speed-to-lead setup for clients, like [client + real result], so they stop losing deals to slow follow-up.\n\n⏱️ TIMESTAMPS:\n0:00 Intro: why you’re losing leads you already paid for\n0:35 It’s not a volume problem (the 5X math)\n1:10 The 3-system game plan\n1:30 System 1: AI text-back that holds a real conversation\n2:50 The stack: any CRM works (GoHighLevel + calendar)\n4:40 Live demo: a lead booked on a Sunday at 8:47 PM\n5:20 System 2: the AI phone agent (consent first)\n6:00 System 3: outbound reply alerts + direct mail\n7:50 Why closing still stays human\n8:40 Recap: the whole system start to finish\n9:20 The 60-second rule and your next step\n\n🛠️ TOOLS MENTIONED\nGoHighLevel (CRM + workflows, my pick)\nn8n (lead qualification, the brain)\nHubSpot / Salesforce (any CRM works)\nAI phone agent (voice follow-up, consent first)\nLob (direct mail postcards by API)\n\nIf this was useful, hit like so more AI forward entrepreneurs see it, and subscribe. I put out one of these every week on how to actually use this stuff, not the hype version.\n\n━━━━━━━━━━━━━━━━━━━━\n🔗 All my links: https://disruptorsai.github.io/links/\n🚀 Work with Kyle/Disruptors Media: https://disruptorsmedia.com/\n\nConnect with Kyle:\n📸 Instagram: https://instagram.com/kyle.disruptor\n💼 LinkedIn: https://linkedin.com/in/kyle-painter16\n🎵 TikTok: https://tiktok.com/@kyle.s.painter\n\n📧 Sponsorship inquiries: kyle@disruptorsmedia.com\n━━━━━━━━━━━━━━━━━━━━\n\n#SpeedToLead #AIautomation #LeadGeneration #GoHighLevel #n8n #SalesAutomation #AIforBusiness #DisruptorsMedia",
    uploadDate: "2026-11-01T04:34:17+00:00",
    durationSeconds: 612,
    thumbnailUrl: "https://i.ytimg.com/vi_webp/3kpXsv5ZR1A/mqdefault.webp",
    thumbnailFallbackUrl: "https://i.ytimg.com/vi/3kpXsv5ZR1A/mqdefault.jpg",
    thumbnailWidth: 320,
    thumbnailHeight: 180,
  },
  {
    id: "ZGXtSt006Eg",
    kind: "long",
    title: "Your Website Works 24/7",
    description: "What if your website could learn from your market, create content, improve itself, and attract customers 24/7?\n\nThat’s the idea behind an Agentic Website.\n\nIn this video, I break down what an agentic website is, how it’s built, and how you can turn your website from a static digital brochure into an AI-powered asset that continuously compounds over time.\n\nWe’ll cover:\n\n- What an agentic website actually is\n- Why AI search is changing how people discover businesses\n- How to build a website you can edit using plain English\n- Why you should own your website code and infrastructure\n- How Claude, GitHub, Vercel, and Cloudflare work together\n- How to connect Google Analytics and Search Console\n- How AI can research keywords and build keyword clusters\n- How to create content around questions your customers are actually asking\n- How AI can help automate your review-generation process\n- How internal linking and external authority can support SEO\n- How the entire system can run as a continuous growth loop\n\nThe goal isn't to replace your team with AI.\n\nIt's to give your business a system that can learn faster, create faster, and improve continuously while you stay in control.\n\n🚀 BUILD YOUR OWN AGENTIC WEBSITE\nI've put together a free step-by-step Agentic Website Build Guide, including the Claude skills I use for design and functionality.\n\nYou'll learn how to set up the account, build your context brief, use AI design skills, deploy your website, connect your domain, add booking functionality, and connect tools like GA4 and Google Search Console.\n\nHere's the guide: https://ai-playbook-teal.vercel.app/agentic-website/\n━━━━━━━━━━━━━━━━━━━━\n🔗 All my links: https://vist.ly/5qfjz\n🚀 Work with Kyle / Disruptors Media: https://vist.ly/5qfk4\n\nConnect with Kyle:\n📸 Instagram: https://vist.ly/5qfj2\n💼 LinkedIn: https://vist.ly/5qfjv\n🎵 TikTok: https://vist.ly/5qfk3\n\n📧 Sponsorship inquiries: kyle@disruptorsmedia.com\n━━━━━━━━━━━━━━━━━━━━\n\n#AgenticAI #AgenticWebsite #AISEO #SEO #GEO #AEO #AIForBusiness #AIAutomation #ClaudeAI #BusinessGrowth",
    uploadDate: "2026-10-28T23:04:16+00:00",
    durationSeconds: 1084,
    thumbnailUrl: "https://i.ytimg.com/vi_webp/ZGXtSt006Eg/mqdefault.webp",
    thumbnailFallbackUrl: "https://i.ytimg.com/vi/ZGXtSt006Eg/mqdefault.jpg",
    thumbnailWidth: 320,
    thumbnailHeight: 180,
  },
  {
    id: "WaF_4bUFT24",
    kind: "long",
    title: "How I Grew 10K Followers in 90 Days (Full AI Workflow)",
    description: "Ninety days ago this account had under 1,000 followers. Today it is past 10,000 with about 1.5 million views, and I did it by deleting Instagram off my phone in month one.\n\nContent isn't a consistency problem, it's an input problem. In this video I break down the exact system I used to grow, every tool and every automation in the order I built them, so a much higher percentage of what you post actually works. All of it runs on the cost of a couple monthly softwares.\n\nI'm Kyle, founder at Disruptors Media, a Chief AI Officer service that installs automation systems for service businesses (contractors, medical practices, law firms). We run this same content system for clients, like a solo therapist we grew to 21K Instagram followers in 6 months, and a chiropractor we got 6.7M TikTok views within 45 days of launch.\n\n⬇️FREE SETUP GUIDE: https://disruptors-viral-engine.vercel.app/\n⬇️ Notion OS: https://app.notion.com/p/Blank-Content-OS-27b680bea1b282ffac6d01c966095fc2\n\n⏱️ TIMESTAMPS:\n0:00 Intro: 10K followers and 1.5M views in 90 days\n1:55 System 1: Build your audience bullseye\n3:22 System 2: The leaders list and daily outlier feed\n6:37 System 3: The content OS (one Notion board)\n8:03 Auto-capture ideas with n8n, Apify and Telegram\n9:50 System 4: Film a week of content in one hour\n11:50 Recap and free setup guide\n\n🛠️ TOOLS MENTIONED\nClaude (Audience Bullseye skill)\nSandcastles.ai (leaders list + outlier feed + MCP)\nNotion (content OS board)\nn8n + Apify + Telegram (idea-capture automation)\nDropbox (raw footage)\n\nIf this was useful, hit like so more AI forward entrepreneurs see it, and subscribe. I put out one of these every week on how to actually use this stuff, not the hype version.\n\n━━━━━━━━━━━━━━━━━━━━\n🔗 All my links: https://disruptorsai.github.io/links/\n🚀 Work with Kyle / Disruptors Media: https://disruptorsmedia.com/\n\nConnect with Kyle:\n📸 Instagram: https://instagram.com/kyle.disruptor\n💼 LinkedIn: https://linkedin.com/in/kyle-painter16\n🎵 TikTok: https://tiktok.com/@kyle.s.painter\n\n📧 Sponsorship inquiries: kyle@disruptorsmedia.com\n━━━━━━━━━━━━━━━━━━━━\n\n#AIautomation #ContentSystem #Claude #n8n #SocialMediaGrowth #ContentCreation #AIforBusiness #DisruptorsMedia",
    uploadDate: "2026-08-13T23:30:14+00:00",
    durationSeconds: 793,
    thumbnailUrl: "https://i.ytimg.com/vi_webp/WaF_4bUFT24/mqdefault.webp",
    thumbnailFallbackUrl: "https://i.ytimg.com/vi/WaF_4bUFT24/mqdefault.jpg",
    thumbnailWidth: 320,
    thumbnailHeight: 180,
  },
  {
    id: "Q3FTpkUgIvM",
    kind: "long",
    title: "The AI Bubble Is Real (And You're Not Ready)",
    description: "The AI bubble is real, and it may be the biggest financial bubble in modern history. The United States has made one giant bet on AI, and the entire economy is riding on it. In this video I break down exactly how we got here, why the risk is bigger than almost anyone admits, and what you can actually do to prepare.\n\nSeven AI-related companies now make up more than a third of the S&P 500 and drove over half of last year's gains. With nearly $40 trillion in national debt and a government deregulating to protect the bet, there is almost no cushion left if it breaks. I walk through what legends like Jeremy Grantham and Michael Burry are warning about, what the BIS data shows, and how to keep your eyes open without panicking.\n\n🔗 All my links: https://disruptorsai.github.io/links/\n🚀 Work with Kyle / Disruptors Media: https://disruptorsmedia.com/\n\nConnect with Kyle:\n📸 Instagram: https://www.instagram.com/kyle.disruptor/\n💼 LinkedIn: https://www.linkedin.com/in/kyle-painter16/\n🎵 TikTok: https://www.tiktok.com/@kyle.s.painter\n\n📧 Sponsorship inquiries: kyle@disruptorsmedia.com\n\nTimestamps:\n00:00 - The biggest bet in human history\n01:20 - How 7 companies took over the S&P 500\n02:50 - The $40 trillion debt problem\n04:30 - What Grantham is warning\n06:20 - Burry's bet and the BIS data\n08:10 - Why this crash would be different\n10:00 - What the deregulation really means\n12:00 - How to prepare (your agency)\n14:30 - The choice ahead of you\n16:20 - Eyes open. Stay building.\n\n#AIBubble #AIStocks #Investing #ArtificialIntelligence #StockMarket",
    uploadDate: "2026-07-29T23:45:58+00:00",
    durationSeconds: 1020,
    thumbnailUrl: "https://i.ytimg.com/vi_webp/Q3FTpkUgIvM/mqdefault.webp",
    thumbnailFallbackUrl: "https://i.ytimg.com/vi/Q3FTpkUgIvM/mqdefault.jpg",
    thumbnailWidth: 320,
    thumbnailHeight: 180,
  },
  {
    id: "C3up5JWnbfs",
    kind: "long",
    title: "My Second Brain Makes AI 8x Cheaper",
    description: "I turned on my AI's \"second brain\" and my token usage dropped by a factor of 8. Same models, same subscription, 8x cheaper. In this video I show you the actual receipts and give you the exact steps to build one for yourself in about 15 minutes.\n\nMost advice tells you to give AI MORE to read: longer prompts, more files, vector databases. I did the opposite. My AI reads less than yours does, and that's exactly why it costs less and answers better. As a Chief AI Officer for small businesses, this is the system I run my entire operation on every day.\n\n📘 FREE Second Brain Guide (both prompts + live map demo): https://disruptors-second-brain-guide.vercel.app/\n🔗 All my links & free resources: https://disruptorsai.github.io/links/\n🚀 Work with Kyle/Disruptors Media: https://disruptorsmedia.com/\n\nCredit where it's due, the original toolkit author is Jay from Robo Nuggets. He benchmarked 78.6% less token usage and 84.5% less time vs. a default session. Go subscribe to him: https://www.youtube.com/@RoboNuggets\n\nConnect with Kyle:\n📸 Instagram: https://www.instagram.com/kyle.disruptor/\n💼 LinkedIn: https://www.linkedin.com/in/kyle-painter16/\n🎵 TikTok: https://www.tiktok.com/@kyle.s.painter\n\n📧 Sponsorship inquiries: kyle@disruptorsmedia.com\n\nTimestamps:\n00:00 - The 8x drop (what you're seeing)\n00:50 - What a \"second brain\" actually is\n02:30 - Reads less, not more: the core mechanic\n04:00 - Benefit 1: the bill drops\n05:20 - Benefit 2: it shows its work (the pricing catch)\n06:40 - Benefit 3: it improves itself\n07:50 - Benefit 4: finally see what your AI can touch\n08:40 - Step 0: what you need\n09:20 - Step 1: paste the master prompt\n10:40 - Step 2: add the map\n11:10 - Outro\n\n#ClaudeAI #ClaudeCode #AIAutomation #AIForBusiness #SecondBrain",
    uploadDate: "2026-07-23T22:30:12+00:00",
    durationSeconds: 698,
    thumbnailUrl: "https://i.ytimg.com/vi_webp/C3up5JWnbfs/mqdefault.webp",
    thumbnailFallbackUrl: "https://i.ytimg.com/vi/C3up5JWnbfs/mqdefault.jpg",
    thumbnailWidth: 320,
    thumbnailHeight: 180,
  },
];

export function videosByKind(kind) {
  return YOUTUBE_VIDEOS
    .filter((video) => video.kind === kind)
    .slice()
    .sort((a, b) => (a.uploadDate < b.uploadDate ? 1 : a.uploadDate > b.uploadDate ? -1 : 0));
}

export function longFormVideos() {
  return videosByKind('long');
}

export function shortFormVideos() {
  return videosByKind('short');
}

export function formatDuration(totalSeconds) {
  const seconds = Math.max(0, Math.round(Number(totalSeconds) || 0));
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const rest = seconds % 60;
  if (hours) return `${hours}:${String(minutes).padStart(2, '0')}:${String(rest).padStart(2, '0')}`;
  return `${minutes}:${String(rest).padStart(2, '0')}`;
}

export function isoDuration(totalSeconds) {
  const seconds = Math.max(0, Math.round(Number(totalSeconds) || 0));
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const rest = seconds % 60;
  let out = 'PT';
  if (hours) out += `${hours}H`;
  if (minutes) out += `${minutes}M`;
  if (rest || (!hours && !minutes)) out += `${rest}S`;
  return out;
}

export function watchUrl(id) {
  return `https://www.youtube.com/watch?v=${id}`;
}

export function embedUrl(id) {
  return `https://www.youtube-nocookie.com/embed/${id}`;
}

export function descriptionExcerpt(description, maxLength = 160) {
  const text = String(description || '')
    .split(/\n+/)
    .map((line) => line.trim())
    .find((line) => line && !/^https?:\/\//i.test(line) && !line.startsWith('#'));
  if (!text) return '';
  if (text.length <= maxLength) return text;
  const cut = text.slice(0, maxLength);
  const lastSpace = cut.lastIndexOf(' ');
  return `${(lastSpace > 40 ? cut.slice(0, lastSpace) : cut).trim()}...`;
}
