import React from 'react';
import { Link } from 'react-router-dom';
import MarketingPage, { Section, CardGrid } from '@/components/marketing/MarketingPage';
import { CORE_INDUSTRIES, TRADE_INDUSTRIES } from '@/data/industries';

export default function IndustriesHub() {
  return (
    <MarketingPage
      title="Industries We Serve | Disruptors Media"
      description="Disruptors Media specializes in home services and construction marketing, and also serves local and service businesses across industries."
      path="/industries"
      eyebrow="Industries"
      headline="Home services and construction first. Local businesses welcome."
      subhead="Our core specialty is marketing for home services and construction: roofing, HVAC, plumbing, electrical, general contractors, landscaping, windows and doors, solar, decks, handyman, flooring, and pool builders. We also work with other local and service businesses that need search, websites, lead generation, and follow-up."
      crumbs={[{ name: 'Home', path: '/' }, { name: 'Industries', path: '/industries' }]}
      faqs={[
        { question: 'Does Disruptors Media only work with contractors?', answer: 'No. Home services and construction are the core specialty. The homepage and the rest of the site stay broad because we also serve other local and service businesses.' },
        { question: 'Which trades have dedicated pages?', answer: 'Home services, construction, roofing, HVAC, plumbing, electrical, general contractors, landscaping, windows and doors, solar, deck builders, handyman, flooring, and pool builders.' },
        { question: 'What services do industry clients usually need?', answer: 'Local SEO, Google Business Profile, AI search visibility, a converting website, lead generation, and follow-up. The mix depends on the business.' },
      ]}
      related={[
        { kind: 'Service', label: 'AI SEO & local SEO', to: '/solutions-seo-geo', desc: 'Rank on Google and get named in AI search.' },
        { kind: 'Offer', label: 'Free proposal', to: '/free-proposal', desc: 'Request a proposal for your market.' },
        { kind: 'Company', label: 'Service areas', to: '/service-areas', desc: 'Cities with a Disruptors Media service-area page.' },
      ]}
    >
      <Section title="Core specialty">
        <p>
          Home service and construction buyers search locally, compare a short list, and call whoever looks credible and answers. The pages below cover that buying pattern for the trades we know best.
        </p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {CORE_INDUSTRIES.map((item) => (
            <Link key={item.slug} to={`/industries/${item.slug}`} className="rounded-2xl border border-[#BF953F]/40 bg-white/[0.03] p-6 hover:border-[#BF953F]">
              <h3 className="text-xl font-bold">{item.name}</h3>
              <p className="mt-2 text-sm text-white/60">{item.subhead}</p>
            </Link>
          ))}
        </div>
      </Section>

      <Section title="Trade pages">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {TRADE_INDUSTRIES.map((item) => (
            <Link key={item.slug} to={`/industries/${item.slug}`} className="rounded-2xl border border-white/10 p-5 hover:border-[#BF953F]/60">
              <h3 className="text-lg font-bold">{item.name}</h3>
              <p className="mt-2 text-sm text-white/55">{item.seoDescription}</p>
            </Link>
          ))}
        </div>
      </Section>

      <Section title="Other local and service businesses">
        <p>
          If you run a clinic, professional practice, local retail or service company, or another business that depends on being found and followed up with, the same systems apply. Start with the services hub or book a strategy session and we will map the work to your market.
        </p>
        <CardGrid
          items={[
            { title: 'Search and AI visibility', body: 'Local SEO, Google Business Profile, and pages structured so Google and AI tools can understand the business.' },
            { title: 'Websites and conversion', body: 'Service pages, proof, and CTAs that turn visits into calls and forms.' },
            { title: 'Lead generation', body: 'Paid and organic demand connected to follow-up you can see.' },
            { title: 'Systems you own', body: 'Accounts, pages, and tracking stay with the business.' },
          ]}
        />
        <p>
          <Link to="/solutions" className="text-[#BF953F] underline underline-offset-4">See all services</Link>
        </p>
      </Section>
    </MarketingPage>
  );
}
