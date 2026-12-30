import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Copy,
  Loader2,
  Printer,
  Search,
  XCircle,
} from 'lucide-react';
import { usePageMeta, breadcrumb } from '@/hooks/usePageMeta';
import { trackLead } from '@/lib/analytics';
import WhatYouGetList from '@/components/shared/WhatYouGetList';

const WHAT_YOU_GET = [
  'An SEO and AI-search score for the live homepage.',
  'The top issues holding the site back.',
  'A prioritized list of fixes.',
  'Checks for technical SEO, on-page signals, and conversion paths.',
];

const STEPS = [
  'Fetching live website',
  'Technical SEO & Crawlability',
  'On-Page & Conversion Signals',
  'AI Search (GEO) Readiness',
  'Building Your Report',
];

const FIELD =
  'w-full px-4 py-3.5 rounded-lg border border-white/15 bg-black/40 text-white placeholder:text-white/60 focus:outline-none focus:ring-2 focus:ring-[#BF953F] focus:border-[#BF953F]';

function scoreTone(score) {
  if (score >= 80) return '#BF953F';
  if (score >= 60) return '#C9A53B';
  return '#C96F4C';
}

function StatusIcon({ status }) {
  if (status === 'pass') return <CheckCircle2 className="w-4 h-4 text-[#BF953F] shrink-0" />;
  if (status === 'warning') return <AlertTriangle className="w-4 h-4 text-[#C9A53B] shrink-0" />;
  return <XCircle className="w-4 h-4 text-[#C96F4C] shrink-0" />;
}

export default function SeoAuditApp({ path = '/marketing-audit' }) {
  usePageMeta({
    title: 'Free AI SEO Audit | Disruptors Media',
    description:
      'Paste your website URL for a live SEO and AI-search audit. Real crawl signals, real scores, and a prioritized fix list.',
    path,
    jsonLd: breadcrumb('SEO Audit', path),
  });

  const [url, setUrl] = useState('');
  const [phase, setPhase] = useState('hero'); // hero | scanning | report
  const [stepIndex, setStepIndex] = useState(0);
  const [error, setError] = useState('');
  const [report, setReport] = useState(null);
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [website, setWebsite] = useState('');
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [copied, setCopied] = useState(false);

  const runAudit = async (event) => {
    event.preventDefault();
    setError('');
    const trimmed = url.trim();
    if (!trimmed) {
      setError('Enter a website URL to run the audit.');
      return;
    }

    setPhase('scanning');
    setStepIndex(0);
    const timers = [1, 2, 3, 4].map((i) => setTimeout(() => setStepIndex(i), i * 900));

    try {
      const response = await fetch('/api/seo-audit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url: trimmed }),
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) {
        throw new Error(data.error || 'The audit could not be completed.');
      }
      setReport(data);
      setWebsite(data.finalUrl || data.url || trimmed);
      setSent(false);
      setStepIndex(4);
      setPhase('report');
    } catch (err) {
      setError(err.message || 'The audit could not be completed.');
      setPhase('hero');
    } finally {
      timers.forEach(clearTimeout);
    }
  };

  const sendLead = async (event) => {
    event.preventDefault();
    setError('');
    if (!name.trim()) {
      setError('Enter your name.');
      return;
    }
    if (!email.trim()) {
      setError('Enter your email.');
      return;
    }
    setSending(true);
    try {
      const response = await fetch('/api/seo-audit-lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: email.trim(),
          name: name.trim(),
          phone: phone.trim(),
          website: website.trim() || report?.finalUrl || report?.url || url,
          overallScore: report?.overallScore,
        }),
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) {
        throw new Error(data.error || 'Unable to send the request. Try again or book a strategy call.');
      }
      trackLead({ source: 'seo_audit', formName: 'seo_audit_inbox' });
      setSent(true);
    } catch (err) {
      setError(err.message || 'Unable to send the request. Try again or book a strategy call.');
    } finally {
      setSending(false);
    }
  };

  const copyReport = async () => {
    if (!report) return;
    const lines = [
      `SEO & AI Search Audit for ${report.domain}`,
      `Overall score: ${report.overallScore}/100`,
      `Technical SEO: ${report.categories.technical}`,
      `On-Page & Content: ${report.categories.onPage}`,
      `AI Search / GEO: ${report.categories.geo}`,
      `Conversion & Trust: ${report.categories.conversion}`,
      '',
      report.overview,
      '',
      'Fix this first:',
      ...(report.actionPlan || []).map((item) => `${item.priority}. ${item.detail}`),
    ];
    try {
      await navigator.clipboard.writeText(lines.join('\n'));
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-white" style={{ colorScheme: 'dark' }}>
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <AnimatePresence mode="wait">
          {phase === 'hero' && (
            <HeroView
              key="hero"
              url={url}
              setUrl={setUrl}
              error={error}
              onSubmit={runAudit}
            />
          )}
          {phase === 'scanning' && (
            <ScanView key="scan" url={url} stepIndex={stepIndex} />
          )}
          {phase === 'report' && report && (
            <ResultsView
              key="results"
              report={report}
              email={email}
              setEmail={setEmail}
              name={name}
              setName={setName}
              phone={phone}
              setPhone={setPhone}
              website={website}
              setWebsite={setWebsite}
              error={error}
              sending={sending}
              sent={sent}
              onSend={sendLead}
              onCopy={copyReport}
              copied={copied}
              onReset={() => {
                setPhase('hero');
                setReport(null);
                setError('');
                setSent(false);
              }}
            />
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

function HeroView({ url, setUrl, error, onSubmit }) {
  return (
    <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }}>
      <p className="text-center text-sm tracking-[0.2em] uppercase text-[#BF953F] mb-4">Free live-site audit</p>
      <h1 className="text-center text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-5">
        See what search and AI
        <span className="block text-gold-shine">actually find on your site</span>
      </h1>
      <p className="text-center text-lg text-white/70 max-w-2xl mx-auto mb-10">
        Paste your URL. We fetch the live homepage, score technical SEO, on-page signals, AI-search readiness, and conversion paths, then show the issues that are holding the site back.
      </p>

      <form onSubmit={onSubmit} className="max-w-3xl mx-auto bg-[#0f0f14] border border-white/10 rounded-2xl p-4 sm:p-5">
        <label htmlFor="seo-audit-url" className="sr-only">Website URL</label>
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/35" />
            <input
              id="seo-audit-url"
              type="text"
              inputMode="url"
              autoComplete="url"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="https://yourwebsite.com"
              className={`${FIELD} pl-12`}
            />
          </div>
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-[3px] bg-[#BF953F] text-[#0b0b0c] font-semibold hover:bg-[#AA771C] transition-colors whitespace-nowrap"
          >
            Run Free AI SEO Audit
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
        {error && <p className="mt-3 text-sm text-[#C96F4C]">{error}</p>}
        <p className="mt-3 text-xs text-white/45">No questionnaire. Live crawl of your homepage, robots.txt, sitemap.xml, and llms.txt.</p>
      </form>

      <div className="grid sm:grid-cols-3 gap-4 mt-10">
        {[
          ['Technical SEO', 'HTTPS, status, speed, canonical, viewport, robots, sitemap'],
          ['On-page signals', 'Title, meta description, H1, headings, alt text, Open Graph'],
          ['AI search readiness', 'JSON-LD, AI crawlers, llms.txt, entity and local signals'],
        ].map(([title, body]) => (
          <div key={title} className="rounded-2xl border border-white/10 bg-[#0f0f14] p-5">
            <h2 className="font-semibold text-white mb-2">{title}</h2>
            <p className="text-sm text-white/60 leading-relaxed">{body}</p>
          </div>
        ))}
      </div>

      <section className="mx-auto mt-12 max-w-3xl rounded-2xl border border-white/10 bg-[#0f0f14] p-6 text-left">
        <h2 className="text-xl font-bold text-white">What you get</h2>
        <WhatYouGetList items={WHAT_YOU_GET} />
      </section>
    </motion.div>
  );
}

function ScanView({ url, stepIndex }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-xl mx-auto bg-[#0f0f14] border border-white/10 rounded-2xl p-8"
    >
      <div className="flex items-center gap-3 mb-6">
        <Loader2 className="w-6 h-6 text-[#BF953F] animate-spin" />
        <div>
          <h2 className="text-2xl font-bold">Scanning {url.replace(/^https?:\/\//, '')}</h2>
          <p className="text-sm text-white/55">Live fetch in progress. This usually finishes in a few seconds.</p>
        </div>
      </div>
      <ol className="space-y-3">
        {STEPS.map((label, index) => {
          const done = index < stepIndex;
          const active = index === stepIndex;
          return (
            <li
              key={label}
              className={`flex items-center gap-3 rounded-lg border px-4 py-3 ${
                active ? 'border-[#BF953F]/60 bg-[#BF953F]/10' : 'border-white/10 bg-black/20'
              }`}
            >
              <span className={`w-7 h-7 rounded-full flex items-center justify-center text-sm font-semibold ${
                done || active ? 'bg-[#BF953F] text-[#0b0b0c]' : 'bg-white/10 text-white/40'
              }`}>
                {done ? '✓' : index + 1}
              </span>
              <span className={done || active ? 'text-white' : 'text-white/45'}>{label}</span>
            </li>
          );
        })}
      </ol>
    </motion.div>
  );
}

function ResultsView({
  report,
  email,
  setEmail,
  name,
  setName,
  phone,
  setPhone,
  website,
  setWebsite,
  error,
  sending,
  sent,
  onSend,
  onCopy,
  copied,
  onReset,
}) {
  const categories = useMemo(
    () => [
      ['Technical SEO', report.categories.technical],
      ['On-Page & Content', report.categories.onPage],
      ['AI Search / GEO', report.categories.geo],
      ['Conversion & Trust', report.categories.conversion],
    ],
    [report],
  );

  return (
    <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
        <div>
          <p className="text-sm uppercase tracking-[0.18em] text-[#BF953F] mb-2">Live audit</p>
          <h1 className="text-3xl sm:text-4xl font-bold">{report.domain}</h1>
          <p className="text-white/55 mt-1 break-all">{report.finalUrl}</p>
        </div>
        <button
          type="button"
          onClick={onReset}
          className="self-start text-sm text-white/60 hover:text-[#BF953F]"
        >
          Audit another site
        </button>
      </div>

      <div className="grid lg:grid-cols-[220px_1fr] gap-6 bg-[#0f0f14] border border-white/10 rounded-2xl p-6">
        <div className="flex flex-col items-center justify-center">
          <div className="relative w-36 h-36">
            <svg className="w-36 h-36 -rotate-90" viewBox="0 0 144 144">
              <circle cx="72" cy="72" r="60" stroke="rgba(255,255,255,0.12)" strokeWidth="12" fill="none" />
              <circle
                cx="72"
                cy="72"
                r="60"
                stroke={scoreTone(report.overallScore)}
                strokeWidth="12"
                fill="none"
                strokeDasharray={`${(report.overallScore / 100) * 377} 377`}
                strokeLinecap="round"
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-4xl font-bold">{report.overallScore}</span>
              <span className="text-xs text-white/50">Overall</span>
            </div>
          </div>
        </div>
        <div className="space-y-4">
          {categories.map(([label, score]) => (
            <div key={label}>
              <div className="flex justify-between text-sm mb-1.5">
                <span className="text-white/80">{label}</span>
                <span className="font-semibold" style={{ color: scoreTone(score) }}>{score}</span>
              </div>
              <div className="h-2.5 rounded-full bg-white/10 overflow-hidden">
                <div className="h-full rounded-full" style={{ width: `${score}%`, background: scoreTone(score) }} />
              </div>
            </div>
          ))}
        </div>
      </div>

      <section className="bg-[#0f0f14] border border-white/10 rounded-2xl p-6">
        <h2 className="text-2xl font-bold mb-3">What&apos;s holding your site back</h2>
        <p className="text-white/75 leading-relaxed mb-5">{report.overview}</p>
        <h3 className="text-lg font-semibold mb-3">What&apos;s wrong</h3>
        <ul className="space-y-3">
          {(report.topFindings || []).map((finding) => (
            <li key={finding.id} className="flex items-start gap-3 rounded-xl border border-white/10 bg-black/25 p-4">
              <StatusIcon status={finding.status} />
              <div>
                <p className="font-medium">{finding.title}</p>
                <p className="text-sm text-white/65 mt-1">{finding.detail}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="rounded-2xl border border-[#BF953F]/50 bg-[#0f0f14] p-6 sm:p-8">
          <h2 className="text-2xl font-bold mb-2">Want the full report and a free strategy call? Send it to my inbox.</h2>
          <p className="text-white/65 mb-5">Optional. The report on this page stays visible either way.</p>
          {sent ? (
            <p className="text-[#BF953F]">Thanks. Your request is in. We will follow up at the email you entered.</p>
          ) : (
            <form onSubmit={onSend} className="grid sm:grid-cols-2 gap-3">
              <label className="sr-only" htmlFor="seo-audit-lead-name">Name</label>
              <input
                id="seo-audit-lead-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Name"
                autoComplete="name"
                className={FIELD}
              />
              <label className="sr-only" htmlFor="seo-audit-lead-email">Work email</label>
              <input
                id="seo-audit-lead-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Work email"
                autoComplete="email"
                className={FIELD}
              />
              <label className="sr-only" htmlFor="seo-audit-lead-phone">Phone (optional)</label>
              <input
                id="seo-audit-lead-phone"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="Phone (optional)"
                autoComplete="tel"
                className={FIELD}
              />
              <label className="sr-only" htmlFor="seo-audit-lead-website">Website</label>
              <input
                id="seo-audit-lead-website"
                type="text"
                inputMode="url"
                value={website}
                onChange={(e) => setWebsite(e.target.value)}
                placeholder="Website"
                autoComplete="url"
                className={FIELD}
              />
              <button
                type="submit"
                disabled={sending}
                className="sm:col-span-2 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-[3px] bg-[#BF953F] text-[#0b0b0c] font-semibold hover:bg-[#AA771C] disabled:opacity-60"
              >
                {sending ? 'Sending...' : 'Send it to my inbox'}
              </button>
            </form>
          )}
          {error && <p className="mt-3 text-sm text-[#C96F4C]">{error}</p>}
        </section>

        <>
          <section className="bg-[#0f0f14] border border-white/10 rounded-2xl p-6">
            <h2 className="text-2xl font-bold mb-4">Fix this first</h2>
            <ol className="space-y-3">
              {(report.actionPlan || []).map((item) => (
                <li key={`${item.priority}-${item.title}`} className="flex gap-3">
                  <span className="w-7 h-7 rounded-full bg-[#BF953F] text-[#0b0b0c] text-sm font-bold flex items-center justify-center shrink-0">
                    {item.priority}
                  </span>
                  <div>
                    <p className="font-medium">{item.title}</p>
                    <p className="text-sm text-white/65">{item.detail}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          {[
            ['Technical SEO', report.checks.technical],
            ['On-Page & Content', report.checks.onPage],
            ['AI Search / GEO', report.checks.geo],
            ['Conversion & Trust', report.checks.conversion],
          ].map(([label, checks]) => (
            <section key={label} className="bg-[#0f0f14] border border-white/10 rounded-2xl p-6">
              <h2 className="text-xl font-bold mb-4">{label}</h2>
              <ul className="space-y-3">
                {checks.map((item) => (
                  <li key={item.id} className="flex items-start gap-3 border-b border-white/5 pb-3 last:border-0 last:pb-0">
                    <StatusIcon status={item.status} />
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <p className="font-medium">{item.label}</p>
                        <span className="text-[11px] uppercase tracking-wide text-white/40">{item.status}</span>
                      </div>
                      <p className="text-sm text-white/65 mt-1 break-words">{item.detail}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </section>
          ))}

          <section className="rounded-2xl border border-[#BF953F]/35 bg-[#0f0f14] p-6 sm:p-8 text-center">
            <h2 className="text-2xl font-bold mb-3">Want these fixes implemented?</h2>
            <p className="text-white/65 mb-6 max-w-2xl mx-auto">
              Book a free strategy call. We will walk through this report and the first changes worth making.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link
                to="/free-proposal"
                className="px-6 py-3.5 rounded-[3px] bg-[#BF953F] text-[#0b0b0c] font-semibold hover:bg-[#AA771C]"
              >
                Book a free strategy call
              </Link>
              <button
                type="button"
                onClick={onCopy}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-[3px] border border-white/20 text-white font-semibold hover:border-[#BF953F] hover:text-[#BF953F]"
              >
                <Copy className="w-4 h-4" />
                {copied ? 'Copied' : 'Copy report'}
              </button>
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-[3px] border border-white/20 text-white font-semibold hover:border-[#BF953F] hover:text-[#BF953F]"
              >
                <Printer className="w-4 h-4" />
                Print report
              </button>
            </div>
          </section>
        </>
    </motion.div>
  );
}
