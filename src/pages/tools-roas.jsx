import React, { useMemo, useState } from 'react';
import MarketingPage, { Section } from '@/components/marketing/MarketingPage';

const money = (n) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(Number.isFinite(n) ? n : 0);

export default function RoasCalculator() {
  const [spend, setSpend] = useState(3000);
  const [cpc, setCpc] = useState(12);
  const [leadRate, setLeadRate] = useState(8);
  const [closeRate, setCloseRate] = useState(30);
  const [jobValue, setJobValue] = useState(2500);

  const result = useMemo(() => {
    const clicks = cpc > 0 ? spend / cpc : 0;
    const leads = clicks * (leadRate / 100);
    const jobs = leads * (closeRate / 100);
    const revenue = jobs * jobValue;
    const roas = spend > 0 ? revenue / spend : 0;
    const cpl = leads > 0 ? spend / leads : 0;
    return { clicks, leads, jobs, revenue, roas, cpl };
  }, [spend, cpc, leadRate, closeRate, jobValue]);

  return (
    <MarketingPage
      title="Ad Spend ROAS Calculator | Disruptors Media"
      description="Free ROAS calculator. Enter monthly ad spend, cost per click, lead conversion rate, close rate, and average job value to model revenue and ROAS."
      path="/tools/roas-calculator"
      eyebrow="Free tool"
      headline="Ad-spend ROAS calculator"
      subhead="Model projected revenue and return on ad spend from monthly spend, click cost, lead conversion, close rate, and average job value. This is a planning model, not a guarantee."
      crumbs={[{ name: 'Home', path: '/' }, { name: 'Tools', path: '/tools' }, { name: 'ROAS calculator', path: '/tools/roas-calculator' }]}
    >
      <Section title="Inputs">
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block text-sm">Monthly ad spend ($)
            <input type="number" min="0" value={spend} onChange={(e) => setSpend(Number(e.target.value))} className="mt-1 w-full rounded-xl border border-white/15 bg-black/40 px-4 py-3" />
          </label>
          <label className="block text-sm">Average cost per click ($)
            <input type="number" min="0" step="0.01" value={cpc} onChange={(e) => setCpc(Number(e.target.value))} className="mt-1 w-full rounded-xl border border-white/15 bg-black/40 px-4 py-3" />
          </label>
          <label className="block text-sm">Lead conversion rate (%)
            <input type="number" min="0" max="100" value={leadRate} onChange={(e) => setLeadRate(Number(e.target.value))} className="mt-1 w-full rounded-xl border border-white/15 bg-black/40 px-4 py-3" />
          </label>
          <label className="block text-sm">Close rate (%)
            <input type="number" min="0" max="100" value={closeRate} onChange={(e) => setCloseRate(Number(e.target.value))} className="mt-1 w-full rounded-xl border border-white/15 bg-black/40 px-4 py-3" />
          </label>
          <label className="block text-sm sm:col-span-2">Average job value ($)
            <input type="number" min="0" value={jobValue} onChange={(e) => setJobValue(Number(e.target.value))} className="mt-1 w-full rounded-xl border border-white/15 bg-black/40 px-4 py-3" />
          </label>
        </div>
        <p className="text-sm text-white/50">Cost per click is included so spend can be turned into estimated clicks. Change the defaults to match your own account numbers.</p>
      </Section>
      <Section title="Projected results">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[
            ['Estimated clicks', result.clicks.toFixed(0)],
            ['Estimated leads', result.leads.toFixed(1)],
            ['Estimated jobs', result.jobs.toFixed(1)],
            ['Projected revenue', money(result.revenue)],
            ['Cost per lead', money(result.cpl)],
            ['ROAS', `${result.roas.toFixed(2)}x`],
          ].map(([label, value]) => (
            <div key={label} className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
              <div className="text-sm text-white/50">{label}</div>
              <div className="mt-2 text-2xl font-bold">{value}</div>
            </div>
          ))}
        </div>
        <p className="text-sm text-white/50">ROAS here is projected revenue divided by ad spend. It does not include agency fees, cost of goods, or jobs that close later.</p>
      </Section>
    </MarketingPage>
  );
}
