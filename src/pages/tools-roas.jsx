import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import MarketingPage, { Section } from '@/components/marketing/MarketingPage';
import { HERO_VIDEOS } from '@/data/heroVideos';

const DEFAULTS = {
  adSpend: 3000,
  cpl: 50,
  showRate: 65,
  closeRate: 30,
  avgJobValue: 5000,
};

const PRESETS = [
  {
    id: 'home-services',
    label: 'Home Services',
    values: { adSpend: 3000, cpl: 45, showRate: 70, closeRate: 35, avgJobValue: 4500 },
  },
  {
    id: 'medical-clinic',
    label: 'Medical / Clinic',
    values: { adSpend: 4000, cpl: 80, showRate: 75, closeRate: 40, avgJobValue: 2500 },
  },
  {
    id: 'b2b-high-ticket',
    label: 'B2B / High-Ticket',
    values: { adSpend: 8000, cpl: 150, showRate: 60, closeRate: 20, avgJobValue: 15000 },
  },
];

const FAQS = [
  {
    question: 'What is ROAS for a service business?',
    answer:
      'ROAS (return on ad spend) is expected revenue divided by ad spend. A 19.5x ROAS means the model projects $19.50 in revenue for every $1 spent on ads. It does not subtract labor, materials, overhead, or agency fees.',
  },
  {
    question: 'How does this calculator turn ad spend into revenue?',
    answer:
      'Leads equal monthly ad spend divided by cost per lead. Shows equal leads times show rate. Closes equal shows times close rate. Expected monthly revenue equals closes times average job or client value. Projected ROAS equals that revenue divided by ad spend.',
  },
  {
    question: 'Why do show rate and close rate matter as much as CPL?',
    answer:
      'CPL only buys a lead. Show rate decides how many of those leads become appointments that actually happen. Close rate decides how many of those appointments become paying jobs. The three rates multiply, so a weak show rate or close rate can erase a cheap CPL.',
  },
  {
    question: 'Are the industry presets typical results?',
    answer:
      'No. Home Services, Medical / Clinic, and B2B / High-Ticket are example starting values so you can see how the math moves. Replace them with your own spend, CPL, show rate, close rate, and job value.',
  },
  {
    question: 'Does a high ROAS mean the campaign is profitable?',
    answer:
      'Not by itself. ROAS ignores cost of delivery. A high-margin service can profit at a lower ROAS than a low-margin one. Use this page as a planning model, then compare it with your real booked revenue and gross margin.',
  },
];

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

function parseNumber(raw) {
  if (raw === '' || raw === '-' || raw === '.') return null;
  const n = Number(raw);
  return Number.isFinite(n) ? n : null;
}

function formatMoney(n, digits = 0) {
  if (!Number.isFinite(n)) return 'n/a';
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  }).format(n);
}

function formatCompactMoney(n) {
  if (!Number.isFinite(n)) return 'n/a';
  const abs = Math.abs(n);
  if (abs >= 1000) {
    const thousands = n / 1000;
    const digits = Math.abs(thousands) >= 100 ? 0 : 1;
    return `$${thousands.toFixed(digits)}K`;
  }
  return formatMoney(n, abs >= 100 ? 0 : 0);
}

function formatCount(n, digits = 1) {
  if (!Number.isFinite(n)) return 'n/a';
  if (digits === 0) return String(Math.round(n));
  return n.toFixed(digits);
}

function formatRoas(n) {
  if (!Number.isFinite(n) || n <= 0) return 'n/a';
  return `${n.toFixed(1)}x`;
}

function Field({
  id,
  label,
  hint,
  value,
  onChange,
  min,
  max,
  step,
  prefix,
  suffix,
  editable = true,
}) {
  const [draft, setDraft] = useState(null);
  const display = draft ?? String(value);

  const commit = (raw) => {
    const parsed = parseNumber(raw);
    if (parsed === null) {
      setDraft(null);
      return;
    }
    onChange(clamp(parsed, min, max));
    setDraft(null);
  };

  return (
    <div className="rounded-2xl border border-white/10 bg-black/30 p-4 sm:p-5">
      <div className="flex items-start justify-between gap-3">
        <label htmlFor={id} className="text-sm font-semibold text-white">
          {label}
        </label>
        {editable ? (
          <div className="flex items-center gap-1 rounded-lg border border-white/15 bg-black/50 px-2 py-1">
            {prefix && <span className="text-sm text-white/50">{prefix}</span>}
            <input
              id={`${id}-input`}
              type="number"
              inputMode="decimal"
              min={min}
              max={max}
              step={step}
              value={display}
              onChange={(e) => {
                setDraft(e.target.value);
                const parsed = parseNumber(e.target.value);
                if (parsed !== null) onChange(clamp(parsed, min, max));
              }}
              onBlur={(e) => commit(e.target.value)}
              className="w-[5.5rem] bg-transparent text-right text-sm font-semibold tabular-nums text-white outline-none"
              aria-label={`${label} value`}
            />
            {suffix && <span className="text-sm text-white/50">{suffix}</span>}
          </div>
        ) : (
          <span className="text-sm font-semibold tabular-nums text-[#BF953F]">
            {prefix}
            {value}
            {suffix}
          </span>
        )}
      </div>
      {hint && <p className="mt-1 text-xs text-white/50">{hint}</p>}
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => {
          setDraft(null);
          onChange(Number(e.target.value));
        }}
        className="mt-4 h-2 w-full cursor-pointer appearance-none rounded-full bg-white/15 accent-[#BF953F]"
        aria-valuemin={min}
        aria-valuemax={max}
        aria-valuenow={value}
      />
      <div className="mt-1 flex justify-between text-[11px] uppercase tracking-[0.12em] text-white/35">
        <span>
          {prefix}
          {min}
          {suffix}
        </span>
        <span>
          {prefix}
          {max}
          {suffix}
        </span>
      </div>
    </div>
  );
}

export default function RoasCalculator() {
  const [adSpend, setAdSpend] = useState(DEFAULTS.adSpend);
  const [cpl, setCpl] = useState(DEFAULTS.cpl);
  const [showRate, setShowRate] = useState(DEFAULTS.showRate);
  const [closeRate, setCloseRate] = useState(DEFAULTS.closeRate);
  const [avgJobValue, setAvgJobValue] = useState(DEFAULTS.avgJobValue);
  const [activePreset, setActivePreset] = useState(null);

  const applyPreset = (preset) => {
    setAdSpend(preset.values.adSpend);
    setCpl(preset.values.cpl);
    setShowRate(preset.values.showRate);
    setCloseRate(preset.values.closeRate);
    setAvgJobValue(preset.values.avgJobValue);
    setActivePreset(preset.id);
  };

  const markCustom = (setter) => (value) => {
    setter(value);
    setActivePreset(null);
  };

  const result = useMemo(() => {
    const leads = cpl > 0 ? adSpend / cpl : 0;
    const shows = leads * (showRate / 100);
    const closes = shows * (closeRate / 100);
    const revenue = closes * avgJobValue;
    const roas = adSpend > 0 ? revenue / adSpend : 0;
    const costPerClose = closes > 0 ? adSpend / closes : null;
    const netRevenue = revenue - adSpend;
    return { leads, shows, closes, revenue, roas, costPerClose, netRevenue };
  }, [adSpend, cpl, showRate, closeRate, avgJobValue]);

  return (
    <MarketingPage
      title="ROAS Calculator for Service Businesses | Disruptors Media"
      description="Free ROAS calculator for service businesses. Model leads, shows, closes, revenue, and return on ad spend from CPL, show rate, close rate, and job value."
      path="/tools/roas-calculator"
      eyebrow="Free tool"
      headline="ROAS calculator"
      subhead="Plug in monthly ad spend, cost per lead, show rate, close rate, and average job value. The funnel math updates as you move the sliders. These are planning estimates, not a guarantee."
      crumbs={[
        { name: 'Home', path: '/' },
        { name: 'Tools', path: '/tools' },
        { name: 'ROAS calculator', path: '/tools/roas-calculator' },
      ]}
      heroVideo={HERO_VIDEOS.paidAdvertising.src}
      heroPoster={HERO_VIDEOS.paidAdvertising.poster}
      faqs={FAQS}
      related={[
        { kind: 'Service', label: 'Paid advertising', to: '/solutions-paid-advertising', desc: 'Campaigns judged by cost per lead, booked jobs, and revenue.' },
        { kind: 'Guide', label: 'ROAS glossary entry', to: '/glossary/roas', desc: 'How return on ad spend is calculated and how it differs from ROI.' },
        { kind: 'Tool', label: 'All free tools', to: '/tools', desc: 'SEO, AI search, and planning tools with no signup.' },
      ]}
      ctaTitle="Want us to map this math to your market?"
      ctaBody="Share your offer, service area, and current numbers. We will walk through the funnel with you on a strategy call."
    >
      <Section title="Plan the funnel" eyebrow="Calculator">
        <p>
          Example starting presets fill realistic numbers you can edit. They are illustrations, not industry guarantees.
        </p>
        <div className="flex flex-wrap gap-2" role="group" aria-label="Example starting presets">
          {PRESETS.map((preset) => (
            <button
              key={preset.id}
              type="button"
              onClick={() => applyPreset(preset)}
              aria-pressed={activePreset === preset.id}
              className={`rounded-full px-4 py-2 text-sm ${
                activePreset === preset.id
                  ? 'bg-[#BF953F] text-black'
                  : 'border border-white/20 text-white hover:border-[#BF953F]/60'
              }`}
            >
              {preset.label}
            </button>
          ))}
        </div>

        <div className="mt-8 grid items-start gap-6 lg:grid-cols-2">
          <div className="space-y-4">
            <Field
              id="ad-spend"
              label="Monthly ad spend"
              hint="What you plan to spend on ads this month."
              value={adSpend}
              onChange={markCustom(setAdSpend)}
              min={500}
              max={50000}
              step={500}
              prefix="$"
            />
            <Field
              id="cpl"
              label="Cost per lead (CPL)"
              hint="Average ad cost to generate one lead."
              value={cpl}
              onChange={markCustom(setCpl)}
              min={5}
              max={250}
              step={5}
              prefix="$"
            />
            <Field
              id="show-rate"
              label="Show rate (booked → shows)"
              hint="Share of booked appointments that actually happen."
              value={showRate}
              onChange={markCustom(setShowRate)}
              min={10}
              max={100}
              step={1}
              suffix="%"
              editable
            />
            <Field
              id="close-rate"
              label="Close rate (shows → closes)"
              hint="Share of shows that become paying jobs or clients."
              value={closeRate}
              onChange={markCustom(setCloseRate)}
              min={5}
              max={100}
              step={1}
              suffix="%"
              editable
            />
            <Field
              id="job-value"
              label="Average job / client value"
              hint="Average revenue from one closed job or client."
              value={avgJobValue}
              onChange={markCustom(setAvgJobValue)}
              min={250}
              max={50000}
              step={250}
              prefix="$"
            />
          </div>

          <aside className="rounded-2xl border border-[#BF953F]/35 bg-[#0f0f14] p-6 lg:sticky lg:top-28">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#BF953F]">Live results</p>
            <h3 className="mt-2 text-2xl font-bold tracking-tight text-white">Projected monthly math</h3>

            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              <div className="rounded-xl border border-white/10 bg-black/30 p-4 sm:col-span-2">
                <div className="text-sm text-white/55">Expected monthly revenue</div>
                <div data-testid="roas-revenue" className="mt-1 text-4xl font-bold tabular-nums text-[#BF953F]">
                  {formatCompactMoney(result.revenue)}
                </div>
              </div>
              <div className="rounded-xl border border-white/10 bg-black/30 p-4">
                <div className="text-sm text-white/55">Projected ROAS</div>
                <div data-testid="roas-multiple" className="mt-1 text-3xl font-bold tabular-nums text-white">
                  {formatRoas(result.roas)}
                </div>
              </div>
              <div className="rounded-xl border border-white/10 bg-black/30 p-4">
                <div className="text-sm text-white/55">Net revenue after ad spend</div>
                <div data-testid="roas-net" className="mt-1 text-2xl font-bold tabular-nums text-white">
                  {formatMoney(result.netRevenue)}
                </div>
              </div>
            </div>

            <dl className="mt-5 divide-y divide-white/10 rounded-xl border border-white/10">
              {[
                ['Leads / mo', formatCount(result.leads, Number.isInteger(result.leads) ? 0 : 1), 'roas-leads'],
                ['Shows / mo', formatCount(result.shows, 1), 'roas-shows'],
                ['Closes / mo', formatCount(result.closes, 1), 'roas-closes'],
                [
                  'Cost per closed deal',
                  result.costPerClose === null ? 'n/a' : formatMoney(result.costPerClose, result.costPerClose >= 100 ? 0 : 2),
                  'roas-cpa',
                ],
              ].map(([label, value, testId]) => (
                <div key={label} className="flex items-center justify-between gap-4 px-4 py-3">
                  <dt className="text-sm text-white/60">{label}</dt>
                  <dd data-testid={testId} className="text-lg font-semibold tabular-nums text-white">
                    {value}
                  </dd>
                </div>
              ))}
            </dl>

            <p className="mt-5 text-sm leading-relaxed text-white/55">
              These figures are planning estimates based on the inputs you entered. Actual results depend on market,
              audience, competition, offer, and sales follow-up.
            </p>

            <div className="mt-6 rounded-xl border border-white/10 bg-black/40 p-5">
              <h3 className="text-lg font-bold text-white">Want us to map this math to your market?</h3>
              <p className="mt-2 text-sm text-white/60">
                Bring your CPL, show rate, and close rate. We will map the same funnel to your offer and service area.
              </p>
              <Link
                to="/free-proposal"
                className="mt-4 inline-flex rounded-[3px] bg-[#BF953F] px-6 py-3 font-medium text-[#0b0b0c] hover:bg-[#AA771C]"
              >
                Book a free strategy call
              </Link>
            </div>
          </aside>
        </div>
      </Section>

      <Section title="How service-business ROAS works" eyebrow="The math">
        <p>
          Paid ads buy attention. For a service business, that attention only matters if it becomes a lead, the lead
          books, the appointment shows, and the show closes. ROAS is the last step of that chain: expected revenue
          divided by the ad spend that produced it.
        </p>
        <p>
          The calculator uses five inputs. Monthly ad spend and cost per lead set how many leads you can buy.
          Show rate and close rate decide how many of those leads become revenue. Average job or client value turns
          closed deals into dollars.
        </p>
        <div className="grid gap-4 sm:grid-cols-2">
          {[
            ['Leads / mo', 'Ad spend ÷ cost per lead'],
            ['Shows / mo', 'Leads × show rate'],
            ['Closes / mo', 'Shows × close rate'],
            ['Expected revenue', 'Closes × average job value'],
            ['Projected ROAS', 'Expected revenue ÷ ad spend'],
            ['Cost per closed deal', 'Ad spend ÷ closes'],
          ].map(([title, body]) => (
            <div key={title} className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
              <h3 className="text-lg font-bold text-white">{title}</h3>
              <p className="mt-2 text-sm text-white/60">{body}</p>
            </div>
          ))}
        </div>
        <p>
          Because the rates multiply, a cheaper CPL cannot rescue a funnel that does not show or close. Raising show
          rate from 50% to 65%, or close rate from 20% to 30%, changes revenue without changing ad spend. Use your own
          CRM numbers whenever you have them.
        </p>
      </Section>
    </MarketingPage>
  );
}
