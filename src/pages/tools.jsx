import React from 'react';
import { Link } from 'react-router-dom';
import MarketingPage, { Section } from '@/components/marketing/MarketingPage';
import { HERO_VIDEOS } from '@/data/heroVideos';

const FREE_TOOLS = [
  { to: '/marketing-audit', title: 'Free AI SEO audit', desc: 'Paste a URL. We fetch the live homepage and score technical SEO, on-page signals, AI-search readiness, and conversion paths.' },
  { to: '/tools/llms-txt-generator', title: 'llms.txt generator', desc: 'Build a clean llms.txt file from your business details, services, and key URLs. Copy or download it. No signup.' },
  { to: '/tools/schema-markup-generator', title: 'Schema markup generator', desc: 'Generate JSON-LD for LocalBusiness, HomeAndConstructionBusiness, Service, and FAQPage, then copy and validate it.' },
  { to: '/tools/serp-snippet-preview', title: 'SERP snippet preview', desc: 'Preview Google title and meta description on desktop and mobile, with character and pixel-width guidance.' },
  { to: '/tools/on-page-seo-checker', title: 'On-page SEO checker', desc: 'Paste HTML or enter title, meta, headings, and body text to get a weighted score and a checklist.' },
  { to: '/tools/roas-calculator', title: 'ROAS calculator', desc: 'Model leads, shows, closes, revenue, and ROAS from ad spend, CPL, show rate, close rate, and job value.' },
  { to: '/calculator', title: 'ROI calculator', desc: 'Estimate the revenue impact of marketing automation on leads, conversion, and sales velocity.' },
  { to: '/assessment', title: 'AI marketing assessment', desc: 'Answer a short set of questions and get a 90-day pilot plan outline.' },
];

export default function Tools() {
  return (
    <MarketingPage
      title="Free SEO & AI Search Tools | Disruptors Media"
      description="Free SEO and AI search tools with no signup: llms.txt generator, schema markup, SERP preview, on-page checker, ROAS calculator, and assessment."
      path="/tools"
      eyebrow="Free tools"
      headline="Free SEO and AI search tools. No signup."
      subhead="Use these tools in the browser. Nothing here requires an account. When you want the work installed for you, book a strategy session or request a proposal."
      crumbs={[{ name: 'Home', path: '/' }, { name: 'Tools', path: '/tools' }]}
      heroVideo={HERO_VIDEOS.customApps.src}
      heroPoster={HERO_VIDEOS.customApps.poster}
      related={[
        { kind: 'Service', label: 'AI SEO & local SEO', to: '/solutions-seo-geo', desc: 'Have the team implement the fixes these tools surface.' },
        { kind: 'Offer', label: 'Free marketing audit', to: '/marketing-audit', desc: 'Paste a URL for a live SEO and AI-search audit.' },
        { kind: 'Page', label: 'AI tools', to: '/ai-tools', desc: 'Tools Disruptors Media builds for content, images, and automation.' },
      ]}
    >
      <Section title="Self-serve tools">
        <div className="grid gap-4 sm:grid-cols-2">
          {FREE_TOOLS.map((tool) => (
            <Link key={tool.to} to={tool.to} className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 hover:border-[#BF953F]/60">
              <h3 className="text-xl font-bold">{tool.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/60">{tool.desc}</p>
            </Link>
          ))}
        </div>
      </Section>
      <Section title="Also useful">
        <p>
          The <Link to="/marketing-audit" className="text-[#BF953F] underline underline-offset-4">marketing audit</Link> and{' '}
          <Link to="/glossary/llms-txt" className="text-[#BF953F] underline underline-offset-4">llms.txt glossary entry</Link> sit next to these tools.
          Need a content writer or other signed-in apps? Those live in the client workspace after you log in.
        </p>
      </Section>
    </MarketingPage>
  );
}
