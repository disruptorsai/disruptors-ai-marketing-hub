import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import MarketingPage, { Section } from '@/components/marketing/MarketingPage';
import GhlCalendarEmbed from '@/components/shared/GhlCalendarEmbed';

const EMAIL = 'tyler@disruptorsmedia.com';

export default function FreeProposal() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    website: '',
    industry: '',
    details: '',
  });

  const update = (field) => (e) => setForm((prev) => ({ ...prev, [field]: e.target.value }));

  const mailto = () => {
    const subject = encodeURIComponent(`Free proposal request from ${form.company || form.name || 'website'}`);
    const body = encodeURIComponent(
      [
        `Name: ${form.name}`,
        `Email: ${form.email}`,
        `Phone: ${form.phone}`,
        `Company: ${form.company}`,
        `Website: ${form.website}`,
        `Industry: ${form.industry}`,
        '',
        form.details,
      ].join('\n'),
    );
    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
  };

  const canSend = form.name.trim() && form.email.trim() && form.details.trim();

  return (
    <MarketingPage
      title="Free Marketing Proposal | Disruptors Media"
      description="Request a free proposal from Disruptors Media. Send the business details by email or book a strategy session on the live calendar."
      path="/free-proposal"
      eyebrow="Free proposal"
      headline="Request a free proposal."
      subhead="Tell us about the business, the market, and what you want marketing to produce. The form opens an email to the team. You can also book a strategy session on the same calendar used across the site."
      crumbs={[{ name: 'Home', path: '/' }, { name: 'Free proposal', path: '/free-proposal' }]}
      faqs={[
        { question: 'Is the proposal free?', answer: 'Yes. Requesting a proposal does not obligate you to hire Disruptors Media.' },
        { question: 'How does the form submit?', answer: 'The request opens your email app with the details filled in and addressed to tyler@disruptorsmedia.com. Booking a strategy session uses the live GoHighLevel calendar already on the site.' },
        { question: 'What should I include?', answer: 'Company name, website, industry, service area, current marketing, and the result you want, such as more booked jobs or better local visibility.' },
      ]}
      related={[
        { kind: 'Offer', label: 'Book a strategy session', to: '/book-strategy-session', desc: 'Pick a time on the live calendar.' },
        { kind: 'Offer', label: 'Marketing audit', to: '/marketing-audit', desc: 'A guided questionnaire if you want recommendations first.' },
        { kind: 'Company', label: 'Pricing', to: '/pricing', desc: 'Published monthly plans.' },
      ]}
    >
      <Section title="Proposal request">
        <form
          className="grid gap-4"
          onSubmit={(e) => {
            e.preventDefault();
            if (canSend) mailto();
          }}
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block text-sm">Name<input required value={form.name} onChange={update('name')} className="mt-1 w-full rounded-xl border border-white/15 bg-black/40 px-4 py-3" /></label>
            <label className="block text-sm">Email<input required type="email" value={form.email} onChange={update('email')} className="mt-1 w-full rounded-xl border border-white/15 bg-black/40 px-4 py-3" /></label>
            <label className="block text-sm">Phone<input value={form.phone} onChange={update('phone')} className="mt-1 w-full rounded-xl border border-white/15 bg-black/40 px-4 py-3" /></label>
            <label className="block text-sm">Company<input value={form.company} onChange={update('company')} className="mt-1 w-full rounded-xl border border-white/15 bg-black/40 px-4 py-3" /></label>
            <label className="block text-sm">Website<input value={form.website} onChange={update('website')} className="mt-1 w-full rounded-xl border border-white/15 bg-black/40 px-4 py-3" /></label>
            <label className="block text-sm">Industry<input value={form.industry} onChange={update('industry')} className="mt-1 w-full rounded-xl border border-white/15 bg-black/40 px-4 py-3" placeholder="Roofing, HVAC, other service business…" /></label>
          </div>
          <label className="block text-sm">What do you want the proposal to cover?
            <textarea required value={form.details} onChange={update('details')} rows={5} className="mt-1 w-full rounded-xl border border-white/15 bg-black/40 px-4 py-3" />
          </label>
          <button type="submit" disabled={!canSend} className="w-fit rounded-full bg-[#BF953F] px-6 py-3 text-sm font-semibold text-black disabled:opacity-40">
            Email this proposal request
          </button>
          <p className="text-sm text-white/50">
            Prefer to talk first? Use the calendar below or <Link to="/book-strategy-session" className="text-[#BF953F] underline underline-offset-4">book a strategy session</Link>.
          </p>
        </form>
      </Section>
      <Section title="Book a strategy session">
        <div className="overflow-hidden rounded-2xl border border-white/10 bg-white p-2">
          <GhlCalendarEmbed source="free_proposal" />
        </div>
      </Section>
    </MarketingPage>
  );
}
