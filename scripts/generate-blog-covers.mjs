/**
 * Render publication-grade 1600x900 obsidian-and-gold editorial covers
 * with headless Chromium so type, strokes, and glass panels stay sharp.
 */
import { chromium } from 'playwright';
import { mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const OUT = join(ROOT, 'public', 'blog-images', 'generated');
const W = 1600;
const H = 900;

const COVERS = [
  { slug: 'the-practice-growth-playbook-turning-clicks-into-booked-chairs-for-dental-and-me', kicker: 'Practice growth', title: 'Clicks into booked chairs', art: 'booking' },
  { slug: 'autonomous-ai-agents-separating-the-770-growth-hype-from-what-actually-ships-tod', kicker: 'AI agents', title: 'Hype versus what ships', art: 'nodes' },
  { slug: 'stop-buying-shared-solar-leads-a-smarter-way-to-fill-your-installer-pipeline', kicker: 'Solar installers', title: 'Fill the pipeline without shared leads', art: 'solar' },
  { slug: 'hipaa-safe-patient-acquisition-how-behavioral-health-practices-fill-caseloads-wi', kicker: 'Behavioral health', title: 'HIPAA-safe caseload growth', art: 'shield' },
  { slug: 'the-email-automation-sequences-that-actually-nurture-leads-not-annoy-them', kicker: 'Email automation', title: 'Sequences that nurture leads', art: 'email' },
  { slug: 'how-to-automate-your-small-business-without-hiring-a-single-developer', kicker: 'No-code ops', title: 'Automate without a developer', art: 'blocks' },
  { slug: 'pay-per-lead-vs-retainer-vs-pay-on-results-which-lead-gen-deal-won-t-torch-your-', kicker: 'Lead-gen deals', title: 'Pay-per-lead, retainer, or results', art: 'deals' },
  { slug: 'how-to-vet-a-marketing-agency-the-questions-the-pitch-deck-hopes-you-never-ask', kicker: 'Agency vetting', title: 'Questions the pitch deck skips', art: 'checklist' },
  { slug: 'meet-the-fractional-chief-ai-officer-the-role-every-smb-will-wish-it-hired-first', kicker: 'Fractional CAIO', title: 'The AI officer SMBs will wish they hired', art: 'officer' },
  { slug: 'how-to-vet-an-ai-automation-agency-before-you-hand-over-50k', kicker: 'Automation agencies', title: 'Vet the partner before $50K', art: 'vet' },
  { slug: 'ai-search-optimization-for-service-businesses-show-up-when-buyers-ask-ai-who-to-', kicker: 'AI search', title: 'Show up when buyers ask AI', art: 'search' },
  { slug: 'the-home-services-lead-machine-how-contractors-book-more-jobs-without-buying-sha', kicker: 'Home services', title: 'Book more jobs without shared leads', art: 'home' },
  { slug: 'off-the-shelf-won-t-cut-it-how-to-build-custom-ai-automations-around-your-actual', kicker: 'Custom automation', title: 'Build around the real workflow', art: 'puzzle' },
  { slug: 'what-a-fractional-cmo-really-costs-in-2026-and-how-to-tell-if-you-re-overpaying', kicker: 'Fractional CMO', title: 'What the role really costs in 2026', art: 'bars' },
  { slug: 'every-missed-call-is-a-missed-invoice-how-missed-call-text-back-wins-back-lost-j', kicker: 'Missed-call text-back', title: 'Every missed call is a missed invoice', art: 'phone' },
  { slug: 'kill-the-phone-tag-how-automated-booking-fills-your-calendar-while-you-work', kicker: 'Automated booking', title: 'Fill the calendar while you work', art: 'calendar' },
  { slug: 'your-crm-is-a-gold-mine-how-to-reactivate-dead-leads-for-almost-nothing', kicker: 'CRM reactivation', title: 'Dead leads are a gold mine', art: 'crm' },
  { slug: 'mastering-digital-marketing-essential-strategies-for-small-business-success', kicker: 'Digital marketing', title: 'Essential strategies for small business', art: 'target' },
  { slug: 'fractional-cmo-vs-full-time-vs-agency-which-one-your-business-actually-needs', kicker: 'Marketing leadership', title: 'Fractional, full-time, or agency', art: 'columns' },
  { slug: 'automate-the-boring-80-a-no-bs-business-automation-playbook-for-service-owners', kicker: 'Service owners', title: 'Automate the boring 80%', art: 'donut' },
  { slug: 'set-it-and-forget-it-building-a-follow-up-machine-that-books-jobs-while-you-slee', kicker: 'Follow-up systems', title: 'Book jobs while you sleep', art: 'trend' },
  { slug: 'answer-engine-optimization-the-skill-that-decides-whether-ai-names-you-or-your-c', kicker: 'AEO', title: 'Whether AI names you or a competitor', art: 'answer' },
  { slug: 'the-marketing-tasks-you-should-never-do-manually-again', kicker: 'Marketing ops', title: 'Tasks you should never do by hand', art: 'tasks' },
  { slug: 'why-post-more-content-won-t-fix-your-lead-problem-here-s-what-actually-does', kicker: 'Lead generation', title: 'Posting more will not fix leads', art: 'myth' },
  { slug: 'the-5-minute-rule-why-slow-lead-response-is-quietly-killing-your-close-rate', kicker: 'Speed to lead', title: 'The 5-minute rule', art: 'clock' },
  { slug: 'what-is-the-difference-between-seo-aeo-and-geo', kicker: 'Search strategy', title: 'SEO vs AEO vs GEO', art: 'trio' },
  { slug: 'your-best-salesperson-answers-every-call-at-2-am-what-an-ai-receptionist-actuall', kicker: 'AI receptionist', title: 'The salesperson who answers at 2 AM', art: 'night' },
  { slug: 'ai-agents-are-quietly-doing-your-marketing-team-s-busywork-here-s-what-that-actu', kicker: 'Marketing agents', title: 'Busywork, handled quietly', art: 'tiles' },
  { slug: 'geo-vs-seo-why-ranking-1-on-google-won-t-save-you-in-the-ai-search-era', kicker: 'AI search era', title: 'Ranking #1 is no longer enough', art: 'split' },
  { slug: 'the-role-of-a-chief-ai-officer-what-every-business-owner-needs-to-know', kicker: 'Leadership', title: 'What a Chief AI Officer actually does', art: 'badge' },
  { slug: 'generative-engine-optimization-how-to-get-your-business-cited-by-chatgpt-not-jus', kicker: 'GEO', title: 'Get cited by ChatGPT', art: 'cite' },
  { slug: 'ai-agents-aren-t-chatbots-what-they-actually-do-and-why-your-competitors-are-alr', kicker: 'Agents vs chatbots', title: 'Agents do the work', art: 'agentchat' },
  { slug: 'the-marketing-automation-tools-worth-paying-for-in-2026-and-the-ones-that-ll-was', kicker: 'Tool stack 2026', title: 'Keep, cut, and stop wasting budget', art: 'tools' },
  { slug: 'how-to-rank-in-chatgpt-the-playbook-for-getting-recommended-by-ai-search', kicker: 'AI recommendations', title: 'The playbook for ranking in ChatGPT', art: 'rank' },
  { slug: 'what-a-fractional-cmo-actually-does-and-why-founders-are-skipping-the-full-time-', kicker: 'Fractional CMO', title: 'What the role actually does', art: 'orbit' },
  { slug: 'the-6-ai-agents-every-service-business-should-deploy-before-the-end-of-the-quart', kicker: 'Service businesses', title: 'Six agents to deploy this quarter', art: 'six' },
  { slug: 'lead-generation-is-broken-for-service-businesses-here-s-the-system-that-actually', kicker: 'Pipeline systems', title: 'Lead gen is broken. The system is not.', art: 'funnel' },
  { slug: 'agentic-ai-is-eating-software-what-agentic-actually-means-in-plain-english', kicker: 'Agentic AI', title: 'What agentic actually means', art: 'agentic' },
  { slug: 'why-ai-automation-is-transforming-small-businesses-in-2026', kicker: 'Small business 2026', title: 'Why automation is rewriting SMB ops', art: 'rise' },
];

const GLOWS = [
  { x: 78, y: 28 },
  { x: 86, y: 62 },
  { x: 70, y: 74 },
  { x: 90, y: 40 },
  { x: 64, y: 22 },
];

function glass(x, y, w, h, r = 28) {
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="rgba(18,17,14,0.72)" stroke="rgba(212,175,55,0.55)" stroke-width="1.5"/>
    <rect x="${x + 1}" y="${y + 1}" width="${w - 2}" height="${h - 2}" rx="${r - 1}" fill="none" stroke="rgba(243,208,120,0.12)" stroke-width="1"/>`;
}

const ART = {
  booking: `
    ${glass(48, 36, 544, 608, 36)}
    <text x="88" y="92" fill="#F3D078" font-size="18" font-family="Inter" font-weight="600" letter-spacing="3.2">THIS WEEK</text>
    <g transform="translate(392 58)">
      <rect x="0" y="0" width="156" height="42" rx="21" fill="rgba(212,175,55,0.12)" stroke="rgba(212,175,55,0.55)" stroke-width="1.25"/>
      <path d="M28 14.5c0-4.2 2.8-7.2 6.4-7.2 1.5 0 2.7.6 3.6 1.6.9-1 2.1-1.6 3.6-1.6 3.6 0 6.4 3 6.4 7.2 0 3.4-1.5 5.6-3.2 7.4-.8.9-1.3 2.2-1.5 3.6-.2 1.3-.8 2.1-1.7 2.1s-1.4-.8-1.6-2.1c-.2-1.4-.7-2.7-1.5-3.6-1.7-1.8-3.2-4-3.2-7.4z" fill="none" stroke="#F3D078" stroke-width="1.4"/>
      <text x="58" y="27" fill="#F3D078" font-size="13" font-family="Inter" font-weight="600" letter-spacing="1.2">MED SPA</text>
    </g>
    ${['Mon  9:00', 'Tue 11:30', 'Wed  2:00', 'Thu  4:30'].map((label, i) => {
      const y = 128 + i * 108;
      const on = i !== 2;
      return `<rect x="88" y="${y}" width="464" height="88" rx="18" fill="${on ? 'rgba(212,175,55,0.16)' : 'rgba(255,255,255,0.03)'}" stroke="${on ? '#D4AF37' : 'rgba(212,175,55,0.28)'}" stroke-width="1.5"/>
        <circle cx="128" cy="${y + 44}" r="11" fill="${on ? '#D4AF37' : 'none'}" stroke="#D4AF37" stroke-width="1.5"/>
        <text x="160" y="${y + 54}" fill="#F7F1DE" font-size="28" font-family="Inter" font-weight="600">${label}</text>
        <text x="500" y="${y + 52}" text-anchor="end" fill="${on ? '#F3D078' : '#8A8170'}" font-size="16" font-family="Inter" font-weight="600" letter-spacing="1.4">${on ? 'BOOKED' : 'OPEN'}</text>`;
    }).join('')}
  `,
  nodes: `
    ${glass(48, 48, 544, 584, 36)}
    <text x="88" y="108" fill="#F3D078" font-size="16" font-family="Inter" font-weight="600" letter-spacing="2.8">AGENT GRAPH</text>
    <g stroke="rgba(212,175,55,0.5)" stroke-width="1.6" fill="none">
      <path d="M150 250 L320 168 L490 248"/>
      <path d="M150 250 L214 430 L426 430 L490 248"/>
      <path d="M320 168 L320 318 L214 430"/>
      <path d="M320 318 L426 430"/>
      <path d="M150 250 L320 318 L490 248"/>
    </g>
    ${[[150, 250, 18], [320, 168, 26], [490, 248, 18], [214, 430, 18], [426, 430, 18], [320, 318, 22]].map(([x, y, r], i) =>
      `<circle cx="${x}" cy="${y}" r="${r + 10}" fill="rgba(212,175,55,${i === 1 ? 0.16 : 0.06})"/>
       <circle cx="${x}" cy="${y}" r="${r}" fill="${i === 1 || i === 5 ? '#D4AF37' : '#16140F'}" stroke="#F3D078" stroke-width="2"/>`
    ).join('')}
    <text x="320" y="176" text-anchor="middle" fill="#0B0B0D" font-size="13" font-family="Inter" font-weight="700">AI</text>
    ${[['PLAN', 150, 292], ['SHIP', 490, 290], ['ACT', 214, 472], ['LEARN', 426, 472]].map(([label, x, y]) =>
      `<text x="${x}" y="${y}" text-anchor="middle" fill="#CDB98A" font-size="14" font-family="Inter" font-weight="600" letter-spacing="1.6">${label}</text>`
    ).join('')}
    <rect x="188" y="530" width="264" height="52" rx="26" fill="rgba(212,175,55,0.12)" stroke="rgba(243,208,120,0.45)" stroke-width="1.25"/>
    <text x="320" y="563" text-anchor="middle" fill="#F3D078" font-size="16" font-family="Inter" font-weight="600" letter-spacing="2.4">SHIPS TODAY</text>
  `,
  solar: `
    ${glass(40, 40, 560, 600, 36)}
    <path d="M182 338 A138 138 0 0 1 458 338" fill="none" stroke="rgba(243,208,120,0.28)" stroke-width="1.5"/>
    <path d="M210 338 A110 110 0 0 1 430 338" fill="none" stroke="#D4AF37" stroke-width="2"/>
    <circle cx="320" cy="132" r="24" fill="#D4AF37"/>
    <circle cx="320" cy="132" r="36" fill="none" stroke="rgba(243,208,120,0.55)" stroke-width="1.5"/>
    ${[-48, -24, 0, 24, 48].map((deg) => {
      const a = ((deg - 90) * Math.PI) / 180;
      const x1 = 320 + Math.cos(a) * 46;
      const y1 = 132 + Math.sin(a) * 46;
      const x2 = 320 + Math.cos(a) * 60;
      const y2 = 132 + Math.sin(a) * 60;
      return `<line x1="${x1.toFixed(2)}" y1="${y1.toFixed(2)}" x2="${x2.toFixed(2)}" y2="${y2.toFixed(2)}" stroke="#F3D078" stroke-width="2" stroke-linecap="round"/>`;
    }).join('')}
    ${[0, 1, 2].map((r) => [0, 1, 2, 3].map((c) => {
      const x = 136 + c * 96;
      const y = 392 + r * 74;
      return `<rect x="${x}" y="${y}" width="80" height="64" rx="10" fill="rgba(212,175,55,0.08)" stroke="#D4AF37" stroke-width="1.4"/>
        <path d="M${x + 14} ${y + 22} H${x + 66} M${x + 14} ${y + 32} H${x + 66} M${x + 14} ${y + 42} H${x + 66}" stroke="rgba(243,208,120,0.35)" stroke-width="1"/>`;
    }).join('')).join('')}
  `,
  shield: `
    ${glass(90, 80, 480, 520, 36)}
    <path d="M330 150 L470 210 L450 390 Q330 500 210 390 L190 210 Z" fill="rgba(212,175,55,0.08)" stroke="#D4AF37" stroke-width="2"/>
    <rect x="292" y="300" width="76" height="64" rx="12" fill="#D4AF37"/>
    <path d="M308 300 V278 a22 22 0 0 1 44 0 V300" fill="none" stroke="#F3D078" stroke-width="4"/>
    <circle cx="330" cy="332" r="7" fill="#0B0B0D"/>
  `,
  email: `
    ${glass(70, 56, 500, 568, 36)}
    ${[0, 1, 2].map((i) => {
      const y = 96 + i * 168;
      return `<rect x="110" y="${y}" width="420" height="140" rx="20" fill="rgba(18,17,14,0.72)" stroke="rgba(212,175,55,0.55)" stroke-width="1.5"/>
        <path d="M134 ${y + 28} L320 ${y + 74} L506 ${y + 28}" fill="none" stroke="#D4AF37" stroke-width="1.5"/>
        <text x="134" y="${y + 116}" fill="#F3D078" font-size="18" font-family="Inter" font-weight="600" letter-spacing="1.6">SEQUENCE 0${i + 1}</text>`;
    }).join('')}
  `,
  blocks: `
    ${[['FORM', 90, 120], ['CRM', 340, 120], ['SMS', 90, 340], ['BOOK', 340, 340]].map(([label, x, y]) => `
      ${glass(x, y, 210, 160, 24)}
      <text x="${x + 36}" y="${y + 92}" fill="#F3D078" font-size="28" font-family="Inter" font-weight="700">${label}</text>
    `).join('')}
    <path d="M300 200 H340 M195 280 V340 M445 280 V340" stroke="#D4AF37" stroke-width="1.5"/>
  `,
  deals: `
    ${[['PPL', 'Per lead'], ['RET', 'Retainer'], ['POR', 'Results']].map((item, i) => `
      ${glass(70 + i * 175, 140, 160, 400, 28)}
      <circle cx="${150 + i * 175}" cy="280" r="42" fill="none" stroke="#D4AF37" stroke-width="2"/>
      <text x="${150 + i * 175}" y="290" text-anchor="middle" fill="#F3D078" font-size="22" font-family="Inter" font-weight="700">${item[0]}</text>
      <text x="${150 + i * 175}" y="400" text-anchor="middle" fill="#F7F1DE" font-size="18" font-family="Inter">${item[1]}</text>
    `).join('')}
  `,
  checklist: `
    ${glass(80, 90, 500, 500, 32)}
    ${['Who owns the ads?', 'What is the CAC?', 'Can I see raw data?', 'What if we pause?'].map((q, i) => `
      <circle cx="140" cy="${180 + i * 95}" r="16" fill="none" stroke="#D4AF37" stroke-width="2"/>
      <text x="180" y="${188 + i * 95}" fill="#F7F1DE" font-size="24" font-family="Inter">${q}</text>
    `).join('')}
  `,
  officer: `
    ${glass(100, 80, 460, 520, 36)}
    <circle cx="330" cy="280" r="78" fill="none" stroke="#D4AF37" stroke-width="2"/>
    <path d="M210 470 Q330 360 450 470" fill="none" stroke="#D4AF37" stroke-width="2"/>
    <rect x="150" y="500" width="120" height="48" rx="12" fill="rgba(212,175,55,0.14)" stroke="#D4AF37"/>
    <rect x="390" y="500" width="120" height="48" rx="12" fill="rgba(212,175,55,0.14)" stroke="#D4AF37"/>
    <text x="210" y="532" text-anchor="middle" fill="#F3D078" font-size="18" font-family="Inter" font-weight="700">CAIO</text>
    <text x="450" y="532" text-anchor="middle" fill="#F3D078" font-size="18" font-family="Inter" font-weight="700">SMB</text>
  `,
  vet: `
    ${glass(90, 90, 480, 500, 36)}
    <path d="M330 160 L500 470 H160 Z" fill="none" stroke="#D4AF37" stroke-width="2"/>
    <text x="330" y="340" text-anchor="middle" fill="#F3D078" font-size="54" font-family="Inter" font-weight="700">$50K</text>
    <text x="330" y="400" text-anchor="middle" fill="#F7F1DE" font-size="18" font-family="Inter" letter-spacing="2">BEFORE YOU SIGN</text>
  `,
  search: `
    ${glass(70, 90, 520, 120, 28)}
    <text x="110" y="162" fill="#F7F1DE" font-size="24" font-family="Inter">Who should I hire near me?</text>
    <circle cx="530" cy="150" r="16" fill="none" stroke="#D4AF37" stroke-width="2"/>
    ${['Disruptors', 'Competitor A', 'Competitor B'].map((name, i) => `
      ${glass(100, 250 + i * 110, 460, 88, 20)}
      <text x="140" y="${304 + i * 110}" fill="${i === 0 ? '#F3D078' : '#F7F1DE'}" font-size="24" font-family="Inter" font-weight="600">${name}</text>
    `).join('')}
  `,
  home: `
    ${glass(80, 90, 500, 500, 36)}
    <circle cx="330" cy="186" r="28" fill="none" stroke="#F3D078" stroke-width="2"/>
    <path d="M190 366 L330 232 L470 366" fill="none" stroke="#D4AF37" stroke-width="2.5"/>
    <rect x="226" y="366" width="208" height="156" fill="rgba(212,175,55,0.08)" stroke="#D4AF37" stroke-width="2"/>
    <rect x="304" y="426" width="52" height="96" fill="#0B0B0D" stroke="#F3D078" stroke-width="1.5"/>
  `,
  puzzle: `
    ${glass(80, 120, 230, 230, 28)}
    ${glass(340, 120, 230, 230, 28)}
    ${glass(210, 340, 230, 200, 28)}
    <circle cx="325" cy="235" r="28" fill="#0B0B0D" stroke="#D4AF37" stroke-width="2"/>
  `,
  bars: `
    ${glass(80, 90, 500, 500, 32)}
    ${[['FT', 180], ['Frac', 300], ['Agency', 240], ['Hybrid', 160]].map((item, i) => `
      <rect x="${130 + i * 110}" y="${500 - item[1]}" width="64" height="${item[1]}" rx="10" fill="${i === 1 ? '#D4AF37' : 'rgba(212,175,55,0.28)'}"/>
      <text x="${162 + i * 110}" y="532" text-anchor="middle" fill="#F7F1DE" font-size="16" font-family="Inter">${item[0]}</text>
    `).join('')}
  `,
  phone: `
    ${glass(180, 70, 280, 540, 40)}
    <rect x="214" y="130" width="212" height="360" rx="12" fill="rgba(255,255,255,0.03)" stroke="rgba(212,175,55,0.3)"/>
    <circle cx="320" cy="540" r="16" fill="none" stroke="#D4AF37" stroke-width="2"/>
    <text x="320" y="330" text-anchor="middle" fill="#F3D078" font-size="28" font-family="Inter" font-weight="700">MISSED</text>
    <path d="M286 168 H354" stroke="rgba(243,208,120,0.55)" stroke-width="2" stroke-linecap="round"/>
  `,
  calendar: `
    ${glass(80, 90, 500, 500, 32)}
    <rect x="80" y="90" width="500" height="80" rx="32" fill="rgba(212,175,55,0.16)"/>
    <text x="120" y="142" fill="#F3D078" font-size="24" font-family="Inter" font-weight="700">THIS WEEK</text>
    ${['M', 'T', 'W', 'T', 'F'].map((d, i) => `<text x="${140 + i * 85}" y="220" fill="#D4AF37" font-size="20" font-family="Inter" font-weight="700">${d}</text>`).join('')}
    ${[0, 1, 2].map((r) => [0, 1, 2, 3, 4].map((c) => {
      const on = (r + c) % 2 === 0;
      return `<rect x="${118 + c * 85}" y="${250 + r * 95}" width="56" height="56" rx="12" fill="${on ? '#D4AF37' : 'rgba(255,255,255,0.04)'}" stroke="rgba(212,175,55,0.35)"/>`;
    }).join('')).join('')}
  `,
  crm: `
    ${glass(90, 90, 480, 500, 36)}
    <path d="M180 430 L330 170 L480 430 Z" fill="rgba(212,175,55,0.12)" stroke="#D4AF37" stroke-width="2"/>
    <circle cx="330" cy="390" r="28" fill="#F3D078"/>
    <text x="330" y="500" text-anchor="middle" fill="#F3D078" font-size="20" font-family="Inter" font-weight="700" letter-spacing="2">REACTIVATE</text>
  `,
  target: `
    ${glass(90, 90, 480, 500, 36)}
    <circle cx="330" cy="330" r="150" fill="none" stroke="#D4AF37" stroke-width="2"/>
    <circle cx="330" cy="330" r="96" fill="none" stroke="#F3D078" stroke-width="2"/>
    <circle cx="330" cy="330" r="28" fill="#D4AF37"/>
    <path d="M330 330 L500 180" stroke="#F3D078" stroke-width="2"/>
  `,
  columns: `
    ${[['Fractional', true], ['Full-time', false], ['Agency', false]].map((item, i) => `
      ${glass(70 + i * 175, 130, 160, 420, 28)}
      <text x="${150 + i * 175}" y="350" text-anchor="middle" fill="${item[1] ? '#F3D078' : '#F7F1DE'}" font-size="20" font-family="Inter" font-weight="700">${item[0]}</text>
    `).join('')}
  `,
  donut: `
    ${glass(90, 90, 480, 500, 36)}
    <circle cx="330" cy="330" r="140" fill="none" stroke="rgba(212,175,55,0.2)" stroke-width="28"/>
    <circle cx="330" cy="330" r="140" fill="none" stroke="#D4AF37" stroke-width="28" stroke-dasharray="700 880" transform="rotate(-90 330 330)"/>
    <text x="330" y="345" text-anchor="middle" fill="#F3D078" font-size="54" font-family="Inter" font-weight="700">80%</text>
  `,
  trend: `
    ${glass(70, 100, 520, 480, 32)}
    <path d="M120 460 L210 380 L300 400 L400 280 L530 200" fill="none" stroke="#D4AF37" stroke-width="3"/>
    ${[[120, 460], [210, 380], [300, 400], [400, 280], [530, 200]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="8" fill="#F3D078"/>`).join('')}
    <rect x="360" y="470" width="180" height="56" rx="14" fill="#D4AF37"/>
    <text x="450" y="506" text-anchor="middle" fill="#0B0B0D" font-size="20" font-family="Inter" font-weight="700">BOOKED</text>
  `,
  answer: `
    ${glass(70, 110, 520, 160, 28)}
    <text x="110" y="205" fill="#F7F1DE" font-size="24" font-family="Inter">Answer: hire a local specialist</text>
    ${glass(110, 340, 440, 140, 24)}
    <text x="330" y="425" text-anchor="middle" fill="#F3D078" font-size="28" font-family="Inter" font-weight="700">CITED BY AI</text>
  `,
  tasks: `
    ${['Copy-paste reports', 'Chase invoices', 'Repost content', 'Update sheets'].map((t, i) => `
      ${glass(80, 90 + i * 120, 500, 96, 20)}
      <line x1="120" y1="${138 + i * 120}" x2="500" y2="${138 + i * 120}" stroke="#D4AF37" stroke-width="1.5"/>
      <text x="120" y="${148 + i * 120}" fill="#F7F1DE" font-size="24" font-family="Inter">${t}</text>
    `).join('')}
  `,
  myth: `
    ${glass(70, 150, 230, 360, 28)}
    ${glass(340, 150, 230, 360, 28)}
    <text x="185" y="340" text-anchor="middle" fill="#F7F1DE" font-size="28" font-family="Inter" font-weight="700">MORE POSTS</text>
    <text x="455" y="340" text-anchor="middle" fill="#F3D078" font-size="28" font-family="Inter" font-weight="700">MORE LEADS?</text>
    <line x1="300" y1="200" x2="360" y2="280" stroke="#C45C4A" stroke-width="4"/>
  `,
  clock: `
    ${glass(90, 90, 480, 500, 36)}
    <circle cx="330" cy="330" r="160" fill="none" stroke="#D4AF37" stroke-width="3"/>
    <line x1="330" y1="330" x2="330" y2="210" stroke="#F3D078" stroke-width="4"/>
    <line x1="330" y1="330" x2="430" y2="330" stroke="#D4AF37" stroke-width="4"/>
    <circle cx="330" cy="330" r="8" fill="#F3D078"/>
    <text x="330" y="430" text-anchor="middle" fill="#F3D078" font-size="28" font-family="Inter" font-weight="700">5 MIN</text>
  `,
  trio: `
    ${[['SEO', 'Rank pages'], ['AEO', 'Win answers'], ['GEO', 'Get cited']].map((item, i) => `
      ${glass(80, 100 + i * 160, 500, 130, 24)}
      <text x="120" y="${178 + i * 160}" fill="#D4AF37" font-size="32" font-family="Inter" font-weight="700">${item[0]}</text>
      <text x="250" y="${176 + i * 160}" fill="#F7F1DE" font-size="24" font-family="Inter">${item[1]}</text>
    `).join('')}
  `,
  night: `
    ${glass(90, 80, 480, 520, 36)}
    <rect x="250" y="148" width="160" height="56" rx="18" fill="rgba(212,175,55,0.12)" stroke="rgba(243,208,120,0.45)" stroke-width="1.25"/>
    <text x="330" y="185" text-anchor="middle" fill="#F3D078" font-size="24" font-family="Inter" font-weight="700">2 AM</text>
    <circle cx="330" cy="318" r="68" fill="none" stroke="#D4AF37" stroke-width="2"/>
    <path d="M214 518 Q330 398 446 518" fill="none" stroke="#D4AF37" stroke-width="2"/>
  `,
  tiles: `
    ${[0, 1, 2, 3, 4, 5].map((i) => {
      const x = 80 + (i % 3) * 170;
      const y = 100 + Math.floor(i / 3) * 230;
      return `${glass(x, y, 150, 190, 22)}
        <rect x="${x + 24}" y="${y + 40}" width="100" height="8" rx="4" fill="rgba(212,175,55,0.45)"/>
        <rect x="${x + 24}" y="${y + 68}" width="72" height="8" rx="4" fill="#D4AF37"/>
        <rect x="${x + 24}" y="${y + 96}" width="88" height="8" rx="4" fill="rgba(212,175,55,0.28)"/>`;
    }).join('')}
  `,
  split: `
    ${glass(60, 130, 250, 420, 28)}
    ${glass(340, 130, 250, 420, 28)}
    <text x="185" y="340" text-anchor="middle" fill="#F7F1DE" font-size="36" font-family="Inter" font-weight="700">SEO #1</text>
    <text x="465" y="340" text-anchor="middle" fill="#F3D078" font-size="36" font-family="Inter" font-weight="700">GEO cited</text>
  `,
  badge: `
    ${glass(90, 90, 480, 500, 36)}
    <path d="M330 150 L500 250 L450 470 L210 470 L160 250 Z" fill="none" stroke="#D4AF37" stroke-width="2"/>
    <text x="330" y="340" text-anchor="middle" fill="#F3D078" font-size="28" font-family="Inter" font-weight="700">AI OFFICER</text>
  `,
  cite: `
    ${glass(40, 70, 560, 540, 36)}
    <text x="88" y="248" fill="#F3D078" font-size="24" font-family="Inter" font-weight="700">ChatGPT</text>
    <text x="88" y="338" fill="#F7F1DE" font-size="26" font-family="Inter">Recommended:</text>
    <text x="88" y="388" fill="#F3D078" font-size="26" font-family="Inter" font-weight="700">Disruptors Media</text>
    <circle cx="468" cy="340" r="62" fill="none" stroke="#D4AF37" stroke-width="2"/>
    <circle cx="468" cy="340" r="18" fill="#D4AF37"/>
  `,
  agentchat: `
    ${glass(60, 180, 230, 280, 28)}
    ${glass(360, 120, 240, 400, 28)}
    <text x="175" y="330" text-anchor="middle" fill="#F7F1DE" font-size="28" font-family="Inter" font-weight="700">CHAT</text>
    <text x="480" y="330" text-anchor="middle" fill="#F3D078" font-size="28" font-family="Inter" font-weight="700">AGENT</text>
  `,
  tools: `
    ${[['Keep', true], ['Keep', true], ['Cut', false], ['Keep', true]].map((item, i) => {
      const x = 80 + (i % 2) * 250;
      const y = 120 + Math.floor(i / 2) * 240;
      return `${glass(x, y, 220, 200, 24)}
        <text x="${x + 110}" y="${y + 115}" text-anchor="middle" fill="${item[1] ? '#F3D078' : '#E7B2A8'}" font-size="32" font-family="Inter" font-weight="700">${item[0]}</text>`;
    }).join('')}
  `,
  rank: `
    ${['01', '02', '03', '04'].map((n, i) => `
      ${glass(80, 90 + i * 125, 500, 100, 20)}
      <text x="120" y="${152 + i * 125}" fill="#D4AF37" font-size="28" font-family="Inter" font-weight="700">${n}</text>
      <text x="200" y="${150 + i * 125}" fill="#F7F1DE" font-size="24" font-family="Inter">Playbook step</text>
    `).join('')}
  `,
  orbit: `
    ${glass(80, 80, 500, 520, 36)}
    <circle cx="330" cy="340" r="46" fill="#0B0B0D" stroke="#F3D078" stroke-width="2"/>
    ${[['Offer', 330, 176], ['Funnel', 486, 340], ['Team', 330, 504], ['Score', 174, 340]].map(([lab, x, y]) => `
      <circle cx="${x}" cy="${y}" r="42" fill="rgba(212,175,55,0.14)" stroke="#D4AF37" stroke-width="1.5"/>
      <text x="${x}" y="${y + 6}" text-anchor="middle" fill="#F3D078" font-size="14" font-family="Inter" font-weight="700">${lab}</text>
    `).join('')}
  `,
  six: `
    ${['Intake', 'Follow-up', 'Reviews', 'SEO', 'Ads', 'CRM'].map((name, i) => {
      const x = 70 + (i % 3) * 175;
      const y = 120 + Math.floor(i / 3) * 230;
      return `${glass(x, y, 160, 190, 22)}
        <text x="${x + 80}" y="${y + 108}" text-anchor="middle" fill="#F3D078" font-size="20" font-family="Inter" font-weight="700">${name}</text>`;
    }).join('')}
  `,
  funnel: `
    ${glass(80, 90, 500, 500, 36)}
    <path d="M160 170 H500 L420 300 V470 H240 V300 Z" fill="rgba(212,175,55,0.08)" stroke="#D4AF37" stroke-width="2"/>
    <circle cx="330" cy="390" r="28" fill="#D4AF37"/>
  `,
  agentic: `
    ${glass(60, 180, 220, 280, 28)}
    ${glass(370, 120, 230, 400, 28)}
    <text x="170" y="330" text-anchor="middle" fill="#F7F1DE" font-size="28" font-family="Inter" font-weight="700">APP</text>
    <text x="485" y="330" text-anchor="middle" fill="#F3D078" font-size="28" font-family="Inter" font-weight="700">AGENT</text>
    <path d="M290 320 H360" stroke="#D4AF37" stroke-width="2"/>
  `,
  rise: `
    ${glass(80, 90, 500, 500, 36)}
    <rect x="150" y="360" width="90" height="160" rx="10" fill="rgba(212,175,55,0.28)"/>
    <rect x="270" y="260" width="90" height="260" rx="10" fill="#D4AF37"/>
    <path d="M400 520 L470 180 L540 520" fill="rgba(243,208,120,0.2)" stroke="#F3D078" stroke-width="2"/>
    <text x="150" y="180" fill="#F3D078" font-size="36" font-family="Inter" font-weight="700">2026</text>
  `,
};

function escapeHtml(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function coverHtml(spec, index) {
  const glow = GLOWS[index % GLOWS.length];
  const grid = index % 2 === 0 ? 'grid' : 'dots';
  return `<!doctype html>
<html>
<head>
<meta charset="utf-8"/>
<style>
  @font-face { font-family: Inter; src: url('file:///usr/share/fonts/truetype/macos/Inter-Regular.ttf'); font-weight: 400; }
  @font-face { font-family: Inter; src: url('file:///usr/share/fonts/truetype/macos/Inter-Medium.ttf'); font-weight: 500; }
  @font-face { font-family: Inter; src: url('file:///usr/share/fonts/truetype/macos/Inter-SemiBold.ttf'); font-weight: 600; }
  @font-face { font-family: Inter; src: url('file:///usr/share/fonts/truetype/macos/Inter-Bold.ttf'); font-weight: 700; }
  html, body { margin: 0; width: ${W}px; height: ${H}px; overflow: hidden; background: #0B0B0D; }
  .card {
    position: relative; width: ${W}px; height: ${H}px; overflow: hidden;
    background:
      radial-gradient(ellipse 70% 80% at ${glow.x}% ${glow.y}%, rgba(212,175,55,0.22), transparent 58%),
      radial-gradient(ellipse 40% 50% at 18% 88%, rgba(243,208,120,0.08), transparent 60%),
      linear-gradient(135deg, #0B0B0D 0%, #12110E 100%);
    color: #F7F1DE;
    font-family: Inter, sans-serif;
  }
  .pattern {
    position: absolute; inset: 0; opacity: 0.28; pointer-events: none;
    background-image: ${grid === 'grid'
      ? 'linear-gradient(rgba(212,175,55,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(212,175,55,0.08) 1px, transparent 1px)'
      : 'radial-gradient(rgba(243,208,120,0.35) 1px, transparent 1.2px)'};
    background-size: ${grid === 'grid' ? '48px 48px' : '28px 28px'};
    mask-image: radial-gradient(ellipse 80% 80% at 50% 50%, #000 30%, transparent 78%);
  }
  .hairline { position: absolute; left: 0; top: 0; bottom: 0; width: 3px; background: linear-gradient(#F3D078, #D4AF37 40%, transparent); }
  .copy {
    position: absolute; left: 88px; top: 50%; width: 760px;
    transform: translateY(-58%);
  }
  .kicker {
    display: inline-flex; align-items: center; gap: 10px;
    padding: 9px 16px; border-radius: 999px;
    border: 1px solid rgba(212,175,55,0.5);
    background: rgba(212,175,55,0.1);
    color: #F3D078; font-size: 17px; font-weight: 600; letter-spacing: 0.16em; text-transform: uppercase;
  }
  h1 {
    margin: 28px 0 0; max-width: 700px;
    font-size: 78px; line-height: 0.96; font-weight: 700; letter-spacing: -0.04em;
    color: #F7F1DE;
  }
  .brand {
    position: absolute; left: 88px; bottom: 72px;
    display: flex; align-items: center; gap: 14px;
    color: #F3D078; font-size: 18px; font-weight: 600; letter-spacing: 0.18em;
  }
  .dot { width: 8px; height: 8px; border-radius: 50%; background: #D4AF37; box-shadow: 0 0 16px rgba(212,175,55,0.8); }
  .rule { width: 72px; height: 1px; background: rgba(212,175,55,0.55); }
  .art { position: absolute; right: 48px; top: 110px; width: 640px; height: 680px; }
</style>
</head>
<body>
  <div class="card">
    <div class="pattern"></div>
    <div class="hairline"></div>
    <div class="copy">
      <div class="kicker">${escapeHtml(spec.kicker)}</div>
      <h1>${escapeHtml(spec.title)}</h1>
    </div>
    <div class="brand"><span class="dot"></span><span class="rule"></span>DISRUPTORS MEDIA</div>
    <svg class="art" viewBox="0 0 640 680" fill="none" xmlns="http://www.w3.org/2000/svg">${ART[spec.art]}</svg>
  </div>
</body>
</html>`;
}

async function main() {
  mkdirSync(OUT, { recursive: true });
  const browser = await chromium.launch({
    executablePath: process.env.CHROME_PATH || '/usr/local/bin/google-chrome',
    args: ['--no-sandbox', '--disable-dev-shm-usage', '--font-render-hinting=none'],
  });
  const only = (process.argv.find((arg) => arg.startsWith('--only=')) || '')
    .slice('--only='.length)
    .split(',')
    .map((slug) => slug.trim())
    .filter(Boolean);
  const selected = only.length ? COVERS.filter((spec) => only.includes(spec.slug)) : COVERS;
  if (only.length && selected.length !== only.length) {
    throw new Error(`Unknown cover slug in --only: ${only.filter((slug) => !COVERS.some((spec) => spec.slug === slug)).join(', ')}`);
  }
  const page = await browser.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 2 });
  for (const spec of selected) {
    const index = COVERS.indexOf(spec);
    await page.setContent(coverHtml(spec, index), { waitUntil: 'load' });
    await page.evaluate(() => document.fonts.ready);
    const layout = await page.evaluate(() => {
      const h1 = document.querySelector('h1');
      const brand = document.querySelector('.brand');
      const art = document.querySelector('.art');
      const lineHeight = parseFloat(getComputedStyle(h1).lineHeight);
      const lines = Math.round(h1.getBoundingClientRect().height / lineHeight);
      const h1Box = h1.getBoundingClientRect();
      const brandBox = brand.getBoundingClientRect();
      const artBox = art.getBoundingClientRect();
      return {
        lines,
        overflowArt: h1Box.right > artBox.left - 24,
        overflowBrand: h1Box.bottom > brandBox.top - 28,
        text: h1.textContent,
      };
    });
    if (layout.lines < 1 || layout.lines > 3 || layout.overflowArt || layout.overflowBrand) {
      throw new Error(`Headline layout failed for ${spec.slug}: ${JSON.stringify(layout)}`);
    }
    const path = join(OUT, `${spec.slug}.png`);
    const hiRes = await page.screenshot({ type: 'png' });
    const { default: sharp } = await import('sharp');
    await sharp(hiRes).resize(W, H, { kernel: 'lanczos3' }).png().toFile(path);
    console.log(`wrote ${spec.slug}.png`);
  }
  await browser.close();
  console.log(`generated ${selected.length} covers at ${W}x${H}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
