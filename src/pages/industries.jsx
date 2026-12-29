import React from 'react';
import { Link } from 'react-router-dom';
import MarketingPage, { Section, CardGrid } from '@/components/marketing/MarketingPage';
import { HOME_SERVICE_TRADE_INDUSTRIES, CONSTRUCTION_REMODEL_INDUSTRIES, PROFESSIONAL_INDUSTRY_PAGES } from '@/data/industries';
import { HERO_VIDEOS } from '@/data/heroVideos';

export default function IndustriesHub() {
  return (
    <MarketingPage
      title="Industry Ads & SEO for Leads | Disruptors Media"
      description="Paid advertising and SEO for service businesses: Google Ads, Local Services Ads, Meta, local SEO, and follow-up that turns searches into booked calls."
      path="/industries"
      eyebrow="Industries"
      headline="Marketing for all service-based businesses."
      subhead="We run paid advertising and SEO for service businesses of every kind: home services, construction, professional services, clinics, and local or B2B service companies. Home services and construction have dedicated playbooks. Ads, search, websites, and follow-up apply across service industries."
      crumbs={[{ name: 'Home', path: '/' }, { name: 'Industries', path: '/industries' }]}
      heroVideo={HERO_VIDEOS.handshake.src}
      heroPoster={HERO_VIDEOS.handshake.poster}
      faqs={[
        { question: 'Does Disruptors Media only work with contractors?', answer: 'No. We help all service-based businesses. Home services and construction have dedicated pages because those buyers search and book in a specific way. Clinics, professional practices, and other local or B2B service companies use the same core systems.' },
        { question: 'Which industries have dedicated pages?', answer: 'Home services, construction, roofing, HVAC, plumbing, electrical, general contractors, landscaping, pest control, windows and doors, solar, deck builders, handyman, flooring, pool builders, painting, concrete and masonry, garage doors, healthcare and wellness, financial and insurance, legal and professional services, real estate and property management, senior care, veterinary clinics, commercial services, automotive and local services, education and schools, B2B and technology, cleaning and janitorial, and security and alarm.' },
        { question: 'What if my business is not listed?', answer: 'Book a strategy call. If you sell a service and need to be found, convert inquiries, and follow up, we can map the work to your market even without a dedicated industry page.' },
        { question: 'What services do industry clients usually need?', answer: 'Paid advertising, SEO, Google Business Profile, AI search visibility, a converting website, lead generation, and follow-up. The mix depends on the business.' },
        { question: 'Do you run paid ads as well as SEO?', answer: 'Yes. We run paid advertising and SEO so service businesses can get leads from Google, Maps, social, and AI search, then follow up fast enough to book the call.' },
      ]}
      related={[
        { kind: 'Service', label: 'Paid advertising', to: '/solutions-paid-advertising', desc: 'Google, Meta, and other paid ads tied to booked leads.' },
        { kind: 'Service', label: 'AI SEO & local SEO', to: '/solutions-seo-geo', desc: 'Rank on Google and get named in AI search.' },
        { kind: 'Offer', label: 'Free proposal', to: '/free-proposal', desc: 'Schedule a call for your market.' },
        { kind: 'Company', label: 'Service areas', to: '/service-areas', desc: 'Cities with a Disruptors Media service-area page.' },
      ]}
    >
      <Section eyebrow="All service businesses" title="If you sell a service, we can help you get found and followed up with">
        <p>
          Service buyers compare a short list, look for proof, and contact whoever is easy to reach. That pattern shows up for contractors, clinics, professional practices, and other local or B2B service companies. We run paid advertising and SEO so those businesses show up, then we connect the clicks and calls to a website and follow-up path that books the work.
        </p>
        <CardGrid
          items={[
            { title: 'Home services and construction', body: 'Google Ads, Local Services Ads, Meta, and local SEO for the trades we know best, from emergency calls to bids and replacements.' },
            { title: 'Professional and local services', body: 'Clinics, practices, and other appointment-based businesses that need ads, SEO, reviews, and fast follow-up, with tracking that respects the rules of the field.' },
            { title: 'B2B service companies', body: 'Firms that win work through credibility, Google and LinkedIn ads, SEO, and a sales path that does not leak inquiries.' },
            { title: 'Systems you own', body: 'Ad accounts, pages, and tracking stay with the business, whatever service you sell.' },
          ]}
        />
      </Section>

      <Section eyebrow="How we get you leads" title="Paid ads and SEO that feed booked calls">
        <p>
          We run paid advertising and SEO for service businesses. Google Search, Local Services Ads, Performance Max, Meta and Instagram, retargeting, and LinkedIn where B2B buyers actually spend time. Local SEO, Google Business Profile, on-page work, content, technical SEO, and AI search visibility so the company can rank when someone is ready to hire.
        </p>
        <p>
          Ads and SEO both send people to a page that can capture the lead. Calls, forms, and booked appointments go into follow-up the business can see, so a missed call does not become a lost job.
        </p>
      </Section>

      <Section eyebrow="Home services and trades" title="Home services and trades">
        <p>
          Home service buyers search locally, compare a short list, and call whoever looks credible and answers. Paid ads and SEO cover that buying pattern, then follow-up books the job.
        </p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {HOME_SERVICE_TRADE_INDUSTRIES.map((item) => (
            <Link key={item.slug} to={`/industries/${item.slug}`} className="group rounded-[16px] border border-[#BF953F]/40 bg-[#0f0f14] p-6 transition-colors hover:border-[#BF953F]">
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#BF953F]">{item.eyebrow}</span>
              <h3 className="mt-2 text-xl font-bold tracking-tight group-hover:text-[#BF953F]">{item.name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/60">{item.menuDesc}</p>
            </Link>
          ))}
        </div>
      </Section>

      <Section eyebrow="Construction and remodeling" title="Construction and remodeling">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {CONSTRUCTION_REMODEL_INDUSTRIES.map((item) => (
            <Link key={item.slug} to={`/industries/${item.slug}`} className="group rounded-[16px] border border-white/10 p-6 transition-colors hover:border-[#BF953F]/60 hover:bg-white/[0.02]">
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#BF953F]">{item.eyebrow}</span>
              <h3 className="mt-2 text-lg font-bold tracking-tight group-hover:text-[#BF953F]">{item.name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/75">{item.menuDesc}</p>
            </Link>
          ))}
        </div>
      </Section>

      <Section eyebrow="Professional, medical, and commercial" title="Professional, medical, and commercial">
        <p>
          Disruptors Media also works with clinics, professional firms, commercial service companies, schools, and B2B or technology businesses. These pages cover those buyers.
        </p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {PROFESSIONAL_INDUSTRY_PAGES.map((item) => (
            <Link key={item.slug} to={`/industries/${item.slug}`} className="group rounded-[16px] border border-white/10 p-6 transition-colors hover:border-[#BF953F]/60 hover:bg-white/[0.02]">
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#BF953F]">{item.eyebrow}</span>
              <h3 className="mt-2 text-lg font-bold tracking-tight group-hover:text-[#BF953F]">{item.name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/75">{item.menuDesc}</p>
            </Link>
          ))}
        </div>
      </Section>

      <Section paper eyebrow="All service-based businesses" title="Work in another service business?">
        <p>
          If you run a clinic, professional practice, local service company, B2B service firm, or another business that depends on being found and followed up with, the same systems apply. Book a strategy call and we will map the work to your market.
        </p>
        <CardGrid
          paper
          items={[
            { title: 'Paid advertising', body: 'Google Ads, Local Services Ads, Performance Max, Meta, retargeting, and LinkedIn where the buyer is a business.' },
            { title: 'SEO and AI visibility', body: 'Local SEO, Google Business Profile, on-page work, and pages structured so Google and AI tools can understand the business.' },
            { title: 'Websites and conversion', body: 'Service pages, proof, and CTAs that turn visits into calls and forms.' },
            { title: 'Lead generation', body: 'Paid and organic demand connected to follow-up you can see.' },
          ]}
        />
        <p className="flex flex-wrap gap-4">
          <Link to="/free-proposal" className="font-medium underline decoration-[#8a6a1f]/50 underline-offset-[3px] hover:text-[#8a6a1f]">Book a strategy call</Link>
          <Link to="/solutions" className="font-medium underline decoration-[#8a6a1f]/50 underline-offset-[3px] hover:text-[#8a6a1f]">See all services</Link>
        </p>
      </Section>
    </MarketingPage>
  );
}
