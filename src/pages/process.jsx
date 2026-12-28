import React from 'react';
import { Link } from 'react-router-dom';
import MarketingPage, { Section } from '@/components/marketing/MarketingPage';
import { HERO_VIDEOS } from '@/data/heroVideos';

export default function ProcessPage() {
  return (
    <MarketingPage
      title="Process & Reporting | Disruptors Media"
      description="How Disruptors Media works: audit, competitor research, AI systems you own, and reporting tied to leads and performance."
      path="/process"
      eyebrow="Process"
      headline="How we work, and what we report."
      subhead="Disruptors Media installs AI-powered marketing systems inside the business. The process is the same four-to-five step path already described on the site: audit, research, build, execute, and keep optimizing with live reporting."
      crumbs={[{ name: 'Home', path: '/' }, { name: 'Process', path: '/process' }]}
      heroVideo={HERO_VIDEOS.gallery.src}
      heroPoster={HERO_VIDEOS.gallery.poster}
      faqs={[
        { question: 'Do we own the systems you build?', answer: 'Yes. Pages, content, schema, tracking, and accounts set up for the business stay with the business.' },
        { question: 'How do we get started?', answer: 'Book a free strategy session. We audit current marketing, identify the highest-impact opportunities, and map the systems to install.' },
        { question: 'How is the work scoped?', answer: 'We scope the work on a strategy session or proposal call, based on the market, the current marketing, and the systems the business needs. Book a call and we will map it with you.' },
      ]}
      related={[
        { kind: 'Offer', label: 'Free proposal', to: '/free-proposal', desc: 'Schedule a call to map the work.' },
        { kind: 'Offer', label: 'Book a strategy session', to: '/book-strategy-session', desc: 'Pick a time on the live calendar.' },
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
          Reporting is meant to show what changed and what it produced. Depending on the engagement, that includes campaign performance, SEO and local visibility, lead flow, and the next actions. Fuller funnel and KPI tracking is scoped on the call.
        </p>
        <ul className="list-disc space-y-2 pl-5">
          <li>Monthly performance snapshots, SEO and SEM execution, and landing page optimization.</li>
          <li>Cross-channel strategy, funnel and KPI mapping, and regular leadership syncs.</li>
          <li>Full-funnel growth strategy, revenue tracking, and conversion KPI tracking.</li>
          <li>Custom reporting, forecast modeling, and embedded marketing oversight when the engagement calls for it.</li>
        </ul>
        <p>
          <Link to="/free-proposal" className="text-[#BF953F] underline underline-offset-4">Schedule a proposal call</Link> to map reporting to the business. We do not publish invented ranking counts or client scoreboards.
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
