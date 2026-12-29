import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { usePageMeta, truncateDescription } from '@/hooks/usePageMeta';
import NotFound from './404.jsx';
import BookWithKyle from '@/components/shared/BookWithKyle';
import { SITE_URL, DARK_BG, PAPER_BG, GOLD_DEEP, breadcrumbTrail, Crumbs, Eyebrow, LinkCards } from '@/components/shared/SeoPageParts';
import { termBySlug, termHeading, termTitle, termPath } from '@/data/glossary';

// One page per glossary term: /glossary/<slug> (Tyler, 3 Dec 2026: glossary terms as separate
// pages). Content lives in src/data/glossary/<group>.js; the hub at /glossary lists every term.

// Inline links in copy: "[anchor](/path)". Internal paths use the router.
const INLINE_LINK = /\[([^\]]+)\]\(([^)\s]+)\)/g;
function RichText({ text }) {
    const out = [];
    let last = 0;
    for (const m of text.matchAll(INLINE_LINK)) {
        if (m.index > last) out.push(text.slice(last, m.index));
        const [, label, to] = m;
        out.push(
            to.startsWith('/') ? (
                <Link key={m.index} to={to} className="font-semibold underline decoration-[#8a6a1f]/50 underline-offset-4 hover:text-[#8a6a1f]">{label}</Link>
            ) : (
                <a key={m.index} href={to} target="_blank" rel="noopener noreferrer" className="font-semibold underline decoration-[#8a6a1f]/50 underline-offset-4 hover:text-[#8a6a1f]">{label}</a>
            ),
        );
        last = m.index + m[0].length;
    }
    if (last < text.length) out.push(text.slice(last));
    return out;
}

/** A section body: runs of lines starting "- " become a list; other lines form paragraphs
 * (a blank line or a list starts a new one). */
function Body({ text }) {
    const blocks = [];
    for (const raw of text.split('\n')) {
        const l = raw.trim();
        const last = blocks[blocks.length - 1];
        if (!l) {
            if (last) last.closed = true;
        } else if (l.startsWith('- ')) {
            if (last?.list && !last.closed) last.lines.push(l);
            else blocks.push({ list: true, lines: [l] });
        } else if (last && !last.list && !last.closed) last.lines.push(l);
        else blocks.push({ list: false, lines: [l] });
    }
    return blocks.map(({ list, lines }, i) => {
        if (list) {
            return (
                <ul key={i} className="space-y-2.5">
                    {lines.map((l) => {
                        const item = l.slice(2);
                        const m = item.match(/^([^:[\]()]{2,40}):\s(.+)$/);
                        return (
                            <li key={l} className="flex gap-3">
                                <span aria-hidden="true" className="mt-[0.6em] h-1.5 w-1.5 flex-shrink-0 rounded-full bg-[#8a6a1f]" />
                                <span>{m ? <><strong className="font-semibold text-[#0b0b0c]">{m[1]}:</strong> <RichText text={m[2]} /></> : <RichText text={item} />}</span>
                            </li>
                        );
                    })}
                </ul>
            );
        }
        return <p key={i}><RichText text={lines.join(' ')} /></p>;
    });
}

export default function GlossaryTerm() {
    const { slug } = useParams();
    const hit = termBySlug(slug);
    const t = hit?.term;
    const group = hit?.group;
    const path = t ? termPath(t) : '/404';

    usePageMeta(
        t
            ? {
                title: termTitle(t),
                description: t.seoDescription || truncateDescription(t.definition),
                path,
                type: 'article',
                jsonLd: [
                    {
                        '@context': 'https://schema.org',
                        '@type': 'DefinedTerm',
                        '@id': `${SITE_URL}${path}`,
                        name: t.term,
                        description: t.definition,
                        url: `${SITE_URL}${path}`,
                        inDefinedTermSet: { '@type': 'DefinedTermSet', '@id': `${SITE_URL}/glossary`, name: 'AI Marketing Glossary' },
                    },
                    breadcrumbTrail([{ name: 'Glossary', path: '/glossary' }, { name: t.term, path }]),
                ],
            }
            : { title: 'Page not found | Disruptors Media', path: '/404', noindex: true },
    );

    if (!t) return <NotFound />;

    const related = (t.related || []).map((s) => termBySlug(s)?.term).filter(Boolean);
    const siblings = group.terms.filter((x) => x.slug !== t.slug);

    return (
        <div className="overflow-hidden font-sans text-[#fafafa]" style={{ backgroundColor: DARK_BG }}>
            {/* ===== HERO: the answer first ===== */}
            <section className="relative pt-[clamp(112px,14vw,152px)] pb-[clamp(48px,7vw,80px)]">
                <div className="relative mx-auto max-w-4xl px-[clamp(18px,5vw,24px)]">
                    <div aria-hidden="true" className="pointer-events-none absolute -left-12 -top-12 h-60 w-60 rounded-full bg-[#BF953F]/[0.12] blur-[60px]" />
                    <Crumbs trail={[{ name: 'Glossary', path: '/glossary' }, { name: t.term, path }]} />
                    <div className="mt-6"><Eyebrow>{group.title}</Eyebrow></div>
                    <h1 className="mt-3 text-[clamp(32px,5.6vw,60px)] font-bold leading-[1.06] tracking-tight">{termHeading(t)}</h1>
                    <div className="mt-8 rounded-r-[14px] border-l-[3px] border-[#BF953F] bg-white/[0.04] px-[clamp(18px,3vw,28px)] py-5">
                        <p className="text-[clamp(17px,2.3vw,20px)] leading-relaxed text-white/85">{t.definition}</p>
                    </div>
                </div>
            </section>

            {/* ===== BODY (paper) ===== */}
            <section className="py-[clamp(56px,9vw,100px)] text-[#0b0b0c]" style={PAPER_BG}>
                <article className="mx-auto max-w-4xl space-y-12 px-[clamp(18px,5vw,24px)]">
                    {(t.sections || []).map(([heading, text]) => (
                        <div key={heading}>
                            <h2 className="text-[clamp(22px,3vw,32px)] font-bold tracking-tight">{heading}</h2>
                            <div className="mt-4 space-y-4 text-[16.5px] leading-relaxed text-black/85">
                                <Body text={text} />
                            </div>
                        </div>
                    ))}

                    {t.links?.length > 0 && (
                        <div>
                            <h2 className="text-[clamp(20px,2.6vw,26px)] font-bold tracking-tight">Go deeper</h2>
                            <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
                                {t.links.map((l) => (
                                    <li key={l.to}>
                                        <Link to={l.to} className="font-mono text-[12px] uppercase tracking-[0.1em] hover:underline" style={{ color: GOLD_DEEP }}>{l.label} →</Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    )}
                </article>
            </section>

            {/* ===== RELATED TERMS (paper) ===== */}
            {related.length > 0 && (
                <section className="border-t border-black/10 py-[clamp(48px,7vw,80px)] text-[#0b0b0c]" style={PAPER_BG}>
                    <div className="mx-auto max-w-6xl px-[clamp(18px,5vw,24px)]">
                        <Eyebrow light>Related terms</Eyebrow>
                        <div className="mt-6">
                            <LinkCards links={related.map((r) => ({ to: termPath(r), label: r.term, desc: truncateDescription(r.definition, 120) }))} />
                        </div>
                        <div className="mt-10">
                            <h2 className="text-[17px] font-bold tracking-tight">More in {group.title}</h2>
                            <ul className="mt-3 flex flex-wrap gap-2">
                                {siblings.map((s) => (
                                    <li key={s.slug}>
                                        <Link to={termPath(s)} className="inline-flex rounded-full border border-black/15 bg-white px-3.5 py-1.5 text-[14px] transition-colors hover:border-[#8a6a1f] hover:text-[#8a6a1f]">{s.term}</Link>
                                    </li>
                                ))}
                            </ul>
                            <p className="mt-6">
                                <Link to="/glossary" className="font-mono text-[12px] uppercase tracking-[0.12em] hover:underline" style={{ color: GOLD_DEEP }}>Full glossary →</Link>
                            </p>
                        </div>
                    </div>
                </section>
            )}

            <BookWithKyle source="glossary_term" heading="Put it to work. Talk it through with Kyle." />
        </div>
    );
}
