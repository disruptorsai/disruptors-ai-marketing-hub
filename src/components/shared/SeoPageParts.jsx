import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { optimizeSupabaseImage } from '@/utils/supabase-media-optimizer';

// Shared pieces for the programmatic SEO pages (service areas, glossary terms), styled to match
// ServicePagePro and /glossary: dark hero, paper content sections, gold accents.

export const SITE_URL = 'https://disruptorsmedia.com';
export const ORG_ID = `${SITE_URL}/#organization`;
export const GOLD = '#BF953F';
export const GOLD_DEEP = '#8a6a1f';
export const DARK_BG = '#080a0d';
// Light sections: a plain warm off-white. The textured plaster image used elsewhere on the site
// made the city lists and small text hard to read on these pages (Tyler, 3 Dec 2026).
export const PAPER_BG = { backgroundColor: '#f1eee7' };
// The textured version, kept for reference / other uses.
export const PAPER_TEXTURE_BG = {
    backgroundColor: '#efece5',
    backgroundImage: `url(${optimizeSupabaseImage('https://ulfnzcniivkjtfaoxfmi.supabase.co/storage/v1/object/public/site-assets/images/disruptors-media/ui/backgrounds/main-bg.jpg', { width: 1600, height: 1600, quality: 70 })})`,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
};

/** BreadcrumbList for any depth: trail = [{ name, path }, ...] after Home. */
export function breadcrumbTrail(trail) {
    return {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [{ name: 'Home', path: '/' }, ...trail].map((t, i) => ({
            '@type': 'ListItem',
            position: i + 1,
            name: t.name,
            item: `${SITE_URL}${t.path}`,
        })),
    };
}

export function faqSchema(faqs) {
    return {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.question, acceptedAnswer: { '@type': 'Answer', text: f.answer } })),
    };
}

/** Visible breadcrumb row for the hero. */
export function Crumbs({ trail }) {
    return (
        <nav aria-label="Breadcrumb" className="font-mono text-[11px] uppercase tracking-[0.14em] text-white/50">
            <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
                <li><Link to="/" className="hover:text-[#BF953F]">Home</Link></li>
                {trail.map((t, i) => (
                    <li key={t.path} className="flex items-center gap-2">
                        <span aria-hidden="true">/</span>
                        {i === trail.length - 1 ? <span aria-current="page" className="text-white/75">{t.name}</span> : <Link to={t.path} className="hover:text-[#BF953F]">{t.name}</Link>}
                    </li>
                ))}
            </ol>
        </nav>
    );
}

export function Eyebrow({ children, light = false }) {
    return <span className="font-mono text-xs uppercase tracking-[0.2em]" style={{ color: light ? GOLD_DEEP : GOLD }}>{children}</span>;
}

/** FAQ accordion on a dark background. Answers stay in the DOM (prerendered for crawlers). */
export function FaqList({ faqs, eyebrow = 'Questions', title = 'Frequently asked.' }) {
    const [open, setOpen] = useState(0);
    return (
        <section className="py-[clamp(56px,9vw,110px)] text-[#fafafa]" style={{ backgroundColor: DARK_BG }}>
            <div className="mx-auto max-w-6xl px-[clamp(18px,5vw,24px)]">
                <Eyebrow>{eyebrow}</Eyebrow>
                <h2 className="mt-3.5 text-[clamp(28px,4.4vw,48px)] font-bold tracking-tight">{title}</h2>
                <div className="mt-9 border-t border-white/10">
                    {faqs.map((faq, i) => {
                        const isOpen = open === i;
                        return (
                            <div key={faq.question} className="border-b border-white/10">
                                <button onClick={() => setOpen(isOpen ? -1 : i)} aria-expanded={isOpen} className="group flex w-full items-center justify-between gap-5 py-[22px] text-left">
                                    <h3 className="text-[clamp(16px,2.2vw,21px)] font-bold tracking-tight transition-colors group-hover:text-[#BF953F]">{faq.question}</h3>
                                    <span className="flex-shrink-0 text-2xl leading-none text-[#BF953F] transition-transform duration-300" style={{ transform: isOpen ? 'rotate(45deg)' : 'none' }}>+</span>
                                </button>
                                <motion.div
                                    initial={false}
                                    animate={isOpen ? { height: 'auto', opacity: 1 } : { height: 0, opacity: 0 }}
                                    transition={{ duration: 0.3 }}
                                    className="overflow-hidden"
                                    aria-hidden={!isOpen}
                                >
                                    <p className="max-w-[46rem] pb-6 text-[15px] leading-relaxed text-white/70">{faq.answer}</p>
                                </motion.div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}

/** Grid of link cards on paper. links: [{ to, label, desc?, kind? }] */
export function LinkCards({ links, columns = 3 }) {
    const cols = columns === 2 ? 'sm:grid-cols-2' : 'sm:grid-cols-2 lg:grid-cols-3';
    return (
        <div className={`grid grid-cols-1 gap-4 ${cols}`}>
            {links.map((l) => (
                <Link
                    key={l.to}
                    to={l.to}
                    className="group flex flex-col rounded-[16px] border border-black/10 bg-white p-6 transition-colors hover:border-[#8a6a1f]/60"
                >
                    {l.kind && <span className="font-mono text-[11px] uppercase tracking-[0.16em]" style={{ color: GOLD_DEEP }}>{l.kind}</span>}
                    <span className="mt-1 text-lg font-bold tracking-tight text-[#0b0b0c] transition-colors group-hover:text-[#8a6a1f]">{l.label}</span>
                    {l.desc && <span className="mt-2 text-sm leading-relaxed text-black/75">{l.desc}</span>}
                </Link>
            ))}
        </div>
    );
}
