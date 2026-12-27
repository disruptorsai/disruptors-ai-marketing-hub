import React from 'react';
import { Link } from 'react-router-dom';
import MarketingPage, { Section, CardGrid } from '@/components/marketing/MarketingPage';

export default function ProcessPage() {
  return (
    <MarketingPage
      title="Process & Reporting | Disruptors Media"
      description="How Disruptors Media works: audit, competitor research, AI systems you own, and reporting tied to leads and performance. Published plans start at $850 a month."
      path="/process"
      eyebrow="Process"
      headline="How we work, and what we report."
      subhead="Disruptors Media installs AI-powered marketing systems inside the business. The process is the same four-to-five step path already described on the site: audit, research, build, execute, and keep optimizing with live reporting."
      crumbs={[{ name: 'Home', path: '/' }, { name: 'Process', path: '/process' }]}
      faqs={[
        { question: 'Do we own the systems you build?', answer: 'Yes. Pages, content, schema, tracking, and accounts set up for the business stay with the business.' },
        { question: 'How do we get started?', answer: 'Book a free strategy session. We audit current marketing, identify the highest-impact opportunities, and map the systems to install.' },
        { question: 'Where is pricing published?', answer: 'The pricing page lists Agency ($850/month), Growth ($1,500/month), Executive ($3,500/month), and Enterprise ($5,000+/month) plans.' },
      ]}
      related={[
        { kind: 'Company', label: 'Pricing', to: '/pricing', desc: 'Four published monthly plans.' },
        { kind: 'Offer', label: 'Free proposal', to: '/free-proposal', desc: 'Request a proposal for the work.' },
        { kind: 'Service', label: 'All services', to: '/solutions', desc: 'SEO, GEO, ads, automation, and more.' },
      ]}
    >
      <Section title="The phases">
        <div className="space-y-4">
          {[
            { title: '1. Audit', deliver: 'We map current marketing, systems, and data to find the highest-impact opportunities and the leaks.', need: 'Access to the website, analytics, Google Business Profile, and a clear picture of current lead flow.' },
            { title: '2. Research', deliver: 'We study competitors and the market to define how the business can win on search, content, and conversion.', need: 'Your service list, service area, and any offers or constraints we should not invent around.' },
            { title: '3. Architect and create', deliver: 'We design and install AI-powered systems for content, SEO, lead generation, and follow-up.', need: 'Brand facts, real photos, logins for accounts you own, and timely feedback on drafts.' },
            { title: '4. Execute', deliver: 'We launch the systems across the channels that move the needle for that business.', need: 'Approval to publish, a person who can answer leads, and confirmation of hours and service area.' },
            { title: '5. Track and optimize', deliver: 'We measure performance with live dashboards and keep improving what is working.', need: 'Honest close or job outcomes when you track them, and a regular review of what to keep or stop.' },
          ].map((phase) => (
            <div key={phase.title} className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
              <h3 className="text-lg font-bold">{phase.title}</h3>
              <p className="mt-3 text-sm text-white/70"><span className="font-semibold text-white">What we deliver. </span>{phase.deliver}</p>
              <p className="mt-2 text-sm text-white/70"><span className="font-semibold text-white">What we need from you. </span>{phase.need}</p>
            </div>
          ))}
        </div>
      </Section>
      <Section title="What reporting covers">
        <p>
          Reporting is meant to show what changed and what it produced. Depending on the plan, that includes campaign performance, SEO and local visibility, lead flow, and the next actions. Executive and Enterprise plans add fuller funnel and KPI tracking, as described on the pricing page.
        </p>
        <ul className="list-disc space-y-2 pl-5">
          <li>Agency Plan: monthly AI performance snapshots, SEO and SEM execution, landing page optimization.</li>
          <li>Growth Plan: cross-channel strategy, funnel and KPI mapping, weekly leadership syncs.</li>
          <li>Executive Plan: full-funnel growth strategy, revenue tracking, and CRO-style KPI tracking.</li>
          <li>Enterprise Plan: custom reporting, forecast modeling, and embedded CMO oversight.</li>
        </ul>
        <p>
          See <Link to="/pricing" className="text-[#BF953F] underline underline-offset-4">pricing</Link> for the full plan lists. We do not publish invented ranking counts or client scoreboards.
        </p>
      </Section>
      <Section title="What you keep">
        <p>
          The FAQ on the homepage states the same point: systems are installed inside the business, with transparency, so the company stays in control of the growth work.
        </p>
      </Section>
    </MarketingPage>
  );
}
