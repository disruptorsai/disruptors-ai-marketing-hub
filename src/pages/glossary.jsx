import React, { useEffect, useMemo, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { usePageMeta, breadcrumb } from '@/hooks/usePageMeta';
import { optimizeSupabaseImage } from '@/utils/supabase-media-optimizer';
import { GLOSSARY, GLOSSARY_TERM_COUNT, termPath } from '@/data/glossary';

// AI marketing glossary — /glossary.
// Built from Rico's glossary research (Tyler asked for a glossary; 50 of the 67 researched
// queries show a Google AI Overview at position 1, so short, quotable definitions are the
// format AI answers pull from). Each term has its own anchor (/glossary#<slug>) and is
// published as a DefinedTerm in a DefinedTermSet. Since 3 Dec 2026 every term also has its own
// page (/glossary/<slug>, src/pages/glossary-term.jsx); the cards link there. Every definition is in the prerendered HTML;
// the search box only hides non-matching entries in the browser.

const SITE_URL = 'https://disruptorsmedia.com';
const GOLD = '#BF953F';
const GOLD_DEEP = '#8a6a1f';
const PAPER_BG = {
    backgroundColor: '#efece5',
    backgroundImage: `url(${optimizeSupabaseImage('https://ulfnzcniivkjtfaoxfmi.supabase.co/storage/v1/object/public/site-assets/images/disruptors-media/ui/backgrounds/main-bg.jpg', { width: 1600, height: 1600, quality: 70 })})`,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
};

function matches(entry, q) {
    if (!q) return true;
    const hay = `${entry.term} ${entry.definition}`.toLowerCase();
    return q.toLowerCase().split(/\s+/).filter(Boolean).every((w) => hay.includes(w));
}

export default function Glossary() {
    const [query, setQuery] = useState('');
    const { hash } = useLocation();

    usePageMeta({
        title: 'AI Marketing Glossary: GEO, AI Agents & More | Disruptors',
        description: `Plain-English definitions of ${GLOSSARY_TERM_COUNT} AI marketing terms: generative engine optimization, AI agents, fractional CMO, CRM automation and more.`,
        path: '/glossary',
        jsonLd: [
            {
                '@context': 'https://schema.org',
                '@type': 'DefinedTermSet',
                '@id': `${SITE_URL}/glossary`,
                name: 'AI Marketing Glossary',
                description: 'Definitions of AI search, automation, fractional leadership, CRM and content marketing terms.',
                hasDefinedTerm: GLOSSARY.flatMap((g) => g.terms.map((t) => ({
                    '@type': 'DefinedTerm',
                    name: t.term,
                    description: t.definition,
                    url: `${SITE_URL}${termPath(t)}`,
                    inDefinedTermSet: `${SITE_URL}/glossary`,
                }))),
            },
            breadcrumb('Glossary', '/glossary'),
        ],
    });

    // Deep links (/glossary#ai-agent): React replaces the prerendered markup on load, which
    // loses the browser's own jump-to-anchor, so scroll once the entry exists.
    useEffect(() => {
        if (!hash) return;
        const el = document.getElementById(decodeURIComponent(hash.slice(1)));
        if (el) requestAnimationFrame(() => el.scrollIntoView({ block: 'start' }));
    }, [hash]);

    const visible = useMemo(
        () => GLOSSARY.map((g) => ({ ...g, shown: g.terms.filter((t) => matches(t, query)) })),
        [query],
    );
    const shownCount = visible.reduce((n, g) => n + g.shown.length, 0);

    return (
        <div className="overflow-hidden font-sans text-[#fafafa]" style={{ backgroundColor: '#080a0d' }}>
            {/* ===== HERO ===== */}
            <section className="relative pt-[clamp(112px,14vw,152px)] pb-[clamp(40px,6vw,64px)]">
                <div className="relative mx-auto max-w-6xl px-[clamp(18px,5vw,24px)]">
                    <div aria-hidden="true" className="pointer-events-none absolute -left-12 -top-12 h-60 w-60 rounded-full bg-[#BF953F]/[0.12] blur-[60px]" />
                    <span className="font-mono text-xs uppercase tracking-[0.2em]" style={{ color: GOLD }}>Glossary</span>
                    <h1 className="mt-4 max-w-[18ch] text-[clamp(34px,6.6vw,72px)] font-bold leading-[1.05] tracking-tight">
                        AI marketing <em className="text-gold-shine italic font-normal inline-block pr-[0.08em] -mr-[0.08em]">glossary</em>.
                    </h1>
                    <p className="mt-[18px] max-w-[36rem] text-[clamp(16px,2.2vw,18px)] leading-relaxed text-white/70">
                        Plain-English definitions of {GLOSSARY_TERM_COUNT} terms you&rsquo;ll hear in AI marketing — from generative engine optimization to AI agents, fractional leadership and CRM automation.
                    </p>

                    <div className="mt-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                        <label className="relative block w-full md:max-w-sm">
                            <span className="sr-only">Search the glossary</span>
                            <input
                                type="search"
                                value={query}
                                onChange={(e) => setQuery(e.target.value)}
                                placeholder="Search terms…"
                                className="w-full rounded-[10px] border border-white/15 bg-white/[0.04] px-4 py-3 text-[15px] text-white placeholder:text-white/40 focus:border-[#BF953F]/70 focus:outline-none"
                            />
                        </label>
                        <nav aria-label="Glossary sections" className="-mx-[clamp(18px,5vw,24px)] flex gap-2 overflow-x-auto px-[clamp(18px,5vw,24px)] md:mx-0 md:flex-wrap md:justify-end md:overflow-visible md:px-0">
                            {GLOSSARY.map((g) => (
                                <a key={g.id} href={`#${g.id}`} className="flex-shrink-0 rounded-full border border-white/10 px-3.5 py-2 font-mono text-[11px] uppercase tracking-[0.08em] text-white/70 transition-colors hover:border-[#BF953F] hover:text-[#BF953F]">
                                    {g.title}
                                </a>
                            ))}
                        </nav>
                    </div>
                    <div className="mt-10 h-px w-full bg-gradient-to-r from-[#BF953F]/50 via-white/10 to-transparent" />
                </div>
            </section>

            {/* ===== TERMS ===== */}
            <section className="border-t border-black/10 py-[clamp(48px,8vw,96px)] text-[#0b0b0c]" style={PAPER_BG}>
                <div className="mx-auto max-w-6xl px-[clamp(18px,5vw,24px)]">
                    {query && (
                        <p className="mb-8 font-mono text-xs uppercase tracking-[0.14em] text-black/55" aria-live="polite">
                            {shownCount === 0 ? 'No terms match.' : `${shownCount} of ${GLOSSARY_TERM_COUNT} terms`}
                        </p>
                    )}
                    <div className="space-y-[clamp(40px,6vw,72px)]">
                        {visible.map((g) => (
                            <div key={g.id} id={g.id} hidden={g.shown.length === 0} className="scroll-mt-32">
                                <h2 className="text-[clamp(24px,3.4vw,38px)] font-bold tracking-tight">{g.title}</h2>
                                <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
                                    {g.terms.map((t) => (
                                        <article
                                            key={t.slug}
                                            id={t.slug}
                                            hidden={!g.shown.includes(t)}
                                            className="scroll-mt-32 rounded-[18px] border border-black/10 bg-white/55 p-[clamp(20px,3.5vw,28px)] backdrop-blur-sm target:border-[#8a6a1f]/60"
                                        >
                                            <h3 className="text-[19px] font-bold tracking-tight">
                                                <Link to={termPath(t)} className="underline decoration-black/20 underline-offset-4 hover:text-[#8a6a1f] hover:decoration-[#8a6a1f]">{t.term}</Link>
                                            </h3>
                                            <p className="mt-2.5 text-[15px] leading-relaxed text-black/70">{t.definition}</p>
                                            {t.links.length > 0 && (
                                                <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
                                                    {t.links.map((l) => (
                                                        <Link key={l.to} to={l.to} className="font-mono text-[11px] uppercase tracking-[0.1em] hover:underline" style={{ color: GOLD_DEEP }}>
                                                            {l.label} →
                                                        </Link>
                                                    ))}
                                                </div>
                                            )}
                                        </article>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
            <div className="h-6" />
        </div>
    );
}
