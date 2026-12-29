import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { usePageMeta, truncateDescription } from '@/hooks/usePageMeta';
import NotFound from './404.jsx';
import BookWithKyle from '@/components/shared/BookWithKyle';
import { SITE_URL, ORG_ID, DARK_BG, PAPER_BG, GOLD_DEEP, breadcrumbTrail, faqSchema, Crumbs, Eyebrow, FaqList, LinkCards } from '@/components/shared/SeoPageParts';
import {
    cityBySlug, cityPath, cityStats, cityInsights, cityTitle, cityDescription, cityHasCustomSeo, nearbyLive, sameStateLive,
    moreSameStateLive, majorCitiesLive, MORE_SAME_STATE_LINKS, MAJOR_CITY_LINKS, SOURCE, POP_YEAR,
} from '@/lib/service-areas';
import { CITY_BLOG_LINKS } from '@/lib/blog-public';

// One page per city: /service-areas/<city>-<st>. See src/lib/service-areas.js for the data,
// the wave rollout and the rules for what these pages may claim.

function services(c) {
    return [
        { to: '/solutions-seo-geo', kind: 'Local & AI SEO', label: 'Get found on Google', desc: `Rank in Google's map results and organic search for the services ${c.name} customers look for.` },
        { to: '/solutions-geo', kind: 'GEO', label: 'Get named by AI assistants', desc: `Show up when people in ${c.name} ask ChatGPT, Gemini or Google's AI Overviews who to hire.` },
        { to: '/solutions-ai-automation', kind: 'AI automation', label: 'Answer every lead', desc: 'Missed-call text back, instant replies to form leads and follow-up that runs without anyone remembering to do it.' },
        { to: '/solutions-ai-agents', kind: 'AI agents', label: 'Book jobs around the clock', desc: 'AI agents that answer questions, qualify leads and book appointments in your calendar, nights and weekends included.' },
        { to: '/solutions-crm-management', kind: 'CRM', label: 'One pipeline for every lead', desc: 'Every call, form and message in one place, with reminders, review requests and reactivation of past customers.' },
        { to: '/solutions-fractional-cmo', kind: 'Fractional leadership', label: 'Senior marketing leadership', desc: 'A fractional CMO or Chief AI Officer to set the plan and run it, without a full-time executive salary.' },
    ];
}

function where(c) {
    if (c.hqMi <= 5) return `Our office is right here in the area, at 650 N Main St in North Salt Lake, so meeting in person is easy.`;
    if (c.hqMi <= 75) return `Our office is in North Salt Lake, about ${c.hqMi} miles from ${c.name}, so we can meet in person as well as on video.`;
    return `We're based in North Salt Lake, Utah, and work with ${c.name} businesses remotely, on video calls and in shared dashboards.`;
}

function faqs(c) {
    const local = c.hqMi <= 75;
    return [
        {
            question: `Do you work with businesses in ${c.name}?`,
            answer: `Yes. ${where(c)} Everything we build is set up in your own accounts, so the work doesn't depend on where we sit.`,
        },
        {
            question: `Do I need a marketing agency based in ${c.name}?`,
            answer: `Not necessarily. Whether ${c.name} customers find and choose you comes down to your Google Business Profile, your reviews, your website and how fast you respond, not where your agency's office is. We work on all of those directly. What a local agency adds is meeting in person${local ? ', and we can do that too' : '; we cover that with video calls'}.`,
        },
        {
            question: 'What kinds of businesses do you work with?',
            answer: `Mostly service businesses that run on calls and booked appointments: home services and trades, professional services and other local providers. If customers in ${c.name} find you on Google, on Maps or by asking an AI assistant, the work applies.`,
        },
        {
            question: 'How long does it take to see results?',
            answer: 'It depends on the work. Lead follow-up, missed-call text back and reactivating past customers start working as soon as they are switched on. Local SEO and AI search visibility build over months, and nobody can honestly guarantee rankings. On a strategy call we will tell you which applies to your business.',
        },
        {
            question: 'Who owns what you build?',
            answer: 'You do. Accounts, automations, content and data are created in your business\'s name and stay yours whether or not we keep working together.',
        },
    ];
}

export default function ServiceArea() {
    const { slug } = useParams();
    const c = cityBySlug(slug);
    const path = c ? cityPath(c) : '/404';
    const faqList = c ? faqs(c) : [];

    usePageMeta(
        c
            ? {
                title: cityTitle(c),
                description: cityHasCustomSeo(c) ? cityDescription(c) : truncateDescription(cityDescription(c)),
                path,
                jsonLd: [
                    {
                        '@context': 'https://schema.org',
                        '@type': 'Service',
                        '@id': `${SITE_URL}${path}#service`,
                        name: `AI marketing services in ${c.name}, ${c.st}`,
                        serviceType: 'AI marketing',
                        url: `${SITE_URL}${path}`,
                        provider: { '@id': ORG_ID },
                        areaServed: { '@type': 'City', name: `${c.name}, ${c.state}`, containedInPlace: { '@type': 'State', name: c.state } },
                    },
                    faqSchema(faqList),
                    breadcrumbTrail([{ name: 'Service areas', path: '/service-areas' }, { name: `${c.name}, ${c.st}`, path }]),
                ],
            }
            : { title: 'Page not found | Disruptors Media', path: '/404', noindex: true },
    );

    if (!c) return <NotFound />;

    const stats = cityStats(c);
    const insights = cityInsights(c);
    const nearby = nearbyLive(c, 6);
    const nearbySlugs = new Set(nearby.map((n) => n.city.slug));
    const sameState = sameStateLive(c, 8).filter((x) => !nearbySlugs.has(x.slug));
    // Both lists are live cities only. The caps add up to 12 links beyond nearby + same-state.
    const shown = new Set([c.slug, ...nearbySlugs, ...sameState.map((x) => x.slug)]);
    const moreInState = moreSameStateLive(c, MORE_SAME_STATE_LINKS, 8, shown);
    for (const x of moreInState) shown.add(x.slug);
    const majors = majorCitiesLive(c, MAJOR_CITY_LINKS, shown);
    const hasNear = nearby.length > 0 || sameState.length > 0;
    const hasMore = moreInState.length > 0;
    const hasMajors = majors.length > 0;

    return (
        <div className="overflow-hidden font-sans text-[#fafafa]" style={{ backgroundColor: DARK_BG }}>
            {/* ===== HERO ===== */}
            <section className="relative pt-[clamp(112px,14vw,152px)] pb-[clamp(48px,7vw,80px)]">
                <div className="relative mx-auto max-w-6xl px-[clamp(18px,5vw,24px)]">
                    <div aria-hidden="true" className="pointer-events-none absolute -left-12 -top-12 h-60 w-60 rounded-full bg-[#BF953F]/[0.12] blur-[60px]" />
                    <Crumbs trail={[{ name: 'Service areas', path: '/service-areas' }, { name: `${c.name}, ${c.st}`, path }]} />
                    <h1 className="mt-6 max-w-[20ch] text-[clamp(34px,6.4vw,72px)] font-bold leading-[1.04] tracking-tight">
                        AI marketing agency in <em className="text-gold-shine italic font-normal inline-block pr-[0.08em] -mr-[0.08em]">{c.name}</em>, {c.st}.
                    </h1>
                    <p className="mt-[18px] max-w-[38rem] text-[clamp(16px,2.2vw,19px)] leading-relaxed text-white/70">
                        We help {c.name} businesses get found on Google and in AI answers, respond to every lead, and automate the follow-up, all built in your own accounts. {where(c)}
                    </p>
                    <div className="mt-8 flex flex-wrap gap-3">
                        <a href="#book" className="rounded-full bg-[#BF953F] px-6 py-3 text-sm font-bold text-black transition-colors hover:bg-[#d4ab55]">Book a call with Kyle</a>
                        <Link to="/solutions" className="rounded-full border border-white/20 px-6 py-3 text-sm font-bold text-white transition-colors hover:border-[#BF953F] hover:text-[#BF953F]">See all services</Link>
                    </div>
                </div>
            </section>

            {/* ===== THE MARKET (paper) ===== */}
            <section className="py-[clamp(56px,9vw,110px)] text-[#0b0b0c]" style={PAPER_BG}>
                <div className="mx-auto max-w-6xl px-[clamp(18px,5vw,24px)]">
                    <Eyebrow light>The local market</Eyebrow>
                    <h2 className="mt-3.5 text-[clamp(28px,4.4vw,48px)] font-bold tracking-tight">{c.name} at a glance.</h2>
                    <dl className="mt-9 grid grid-cols-2 gap-3 md:grid-cols-3">
                        {stats.map((s) => (
                            <div key={s.label} className="rounded-[16px] border border-black/10 bg-white p-5">
                                <dt className="font-mono text-[11px] uppercase tracking-[0.1em] text-black/65">{s.label}</dt>
                                <dd className="mt-2 text-[clamp(20px,3vw,30px)] font-bold leading-tight tracking-tight">{s.value}</dd>
                                {s.note && <dd className="mt-1 text-[13.5px] text-black/65">{s.note}</dd>}
                            </div>
                        ))}
                    </dl>
                    <p className="mt-4 text-[13px] text-black/60">Source: {SOURCE}. Figures are {POP_YEAR} estimates; ranks are among incorporated cities and towns.</p>

                    <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-12">
                        <h2 className="text-[clamp(24px,3.2vw,36px)] font-bold leading-tight tracking-tight lg:col-span-4">What it means for your marketing.</h2>
                        <div className="space-y-5 text-[16.5px] leading-relaxed text-black/85 lg:col-span-8">
                            {insights.map((p) => <p key={p.slice(0, 40)}>{p}</p>)}
                        </div>
                    </div>
                </div>
            </section>

            {/* ===== SERVICES (paper, continued) ===== */}
            <section className="border-t border-black/10 pb-[clamp(56px,9vw,110px)] pt-[clamp(48px,7vw,80px)] text-[#0b0b0c]" style={PAPER_BG}>
                <div className="mx-auto max-w-6xl px-[clamp(18px,5vw,24px)]">
                    <Eyebrow light>What we build</Eyebrow>
                    <h2 className="mt-3.5 max-w-[24ch] text-[clamp(28px,4.4vw,48px)] font-bold tracking-tight">Marketing systems for {c.name} businesses.</h2>
                    <div className="mt-9">
                        <LinkCards links={services(c)} />
                    </div>
                </div>
            </section>

            {/* ===== FAQ (dark) ===== */}
            <FaqList faqs={faqList} title={`Working with ${c.name} businesses.`} />

            <section className="py-[clamp(40px,6vw,72px)] text-[#0b0b0c]" style={PAPER_BG}>
                <div className="mx-auto max-w-6xl px-[clamp(18px,5vw,24px)]">
                    <Eyebrow light>From the blog</Eyebrow>
                    <h2 className="mt-3.5 text-[clamp(24px,3.2vw,36px)] font-bold tracking-tight">Guides for {c.name} service businesses.</h2>
                    <ul className="mt-6 space-y-3">
                        {CITY_BLOG_LINKS.map((item) => (
                            <li key={item.href}>
                                <Link to={item.href} className="text-[16.5px] font-semibold underline-offset-4 hover:underline" style={{ color: GOLD_DEEP }}>
                                    {item.label}
                                </Link>
                            </li>
                        ))}
                    </ul>
                    <p className="mt-5 text-[15px]">
                        <Link to="/blog" className="font-mono text-[12px] uppercase tracking-[0.12em] hover:underline" style={{ color: GOLD_DEEP }}>All articles →</Link>
                    </p>
                </div>
            </section>

            {/* ===== NEARBY + OTHER LIVE CITIES (paper) ===== */}
            {(hasNear || hasMore || hasMajors) && (
                <section className="py-[clamp(48px,7vw,80px)] text-[#0b0b0c]" style={PAPER_BG}>
                    <div className="mx-auto max-w-6xl px-[clamp(18px,5vw,24px)]">
                        {hasNear && (
                            <>
                                <Eyebrow light>Nearby</Eyebrow>
                                <h2 className="mt-3.5 text-[clamp(24px,3.2vw,36px)] font-bold tracking-tight">Other cities we serve near {c.name}.</h2>
                                <ul className="mt-7 flex flex-wrap gap-2.5">
                                    {nearby.map(({ city: n, mi }) => (
                                        <li key={n.slug}>
                                            <Link to={cityPath(n)} className="inline-flex items-baseline gap-2 rounded-full border border-black/15 bg-white px-4 py-2 text-[15px] font-semibold transition-colors hover:border-[#8a6a1f]">
                                                {n.name}, {n.st} <span className="font-mono text-[11px] font-normal text-black/50">{mi} mi</span>
                                            </Link>
                                        </li>
                                    ))}
                                    {sameState.map((n) => (
                                        <li key={n.slug}>
                                            <Link to={cityPath(n)} className="inline-flex rounded-full border border-black/15 bg-white px-4 py-2 text-[15px] font-semibold transition-colors hover:border-[#8a6a1f]">
                                                {n.name}, {n.st}
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            </>
                        )}
                        {hasMore && (
                            <div className={hasNear ? 'mt-10' : ''}>
                                <h3 className="text-[clamp(20px,2.6vw,28px)] font-bold tracking-tight">More cities in {c.state}.</h3>
                                <ul className="mt-5 flex flex-wrap gap-2.5">
                                    {moreInState.map((n) => (
                                        <li key={n.slug}>
                                            <Link to={cityPath(n)} className="inline-flex rounded-full border border-black/15 bg-white px-4 py-2 text-[15px] font-semibold transition-colors hover:border-[#8a6a1f]">
                                                {n.name}, {n.st}
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        )}
                        {hasMajors && (
                            <div className={hasNear || hasMore ? 'mt-10' : ''}>
                                {hasNear || hasMore ? (
                                    <h3 className="text-[clamp(20px,2.6vw,28px)] font-bold tracking-tight">Major cities we serve.</h3>
                                ) : (
                                    <>
                                        <Eyebrow light>Also serving</Eyebrow>
                                        <h2 className="mt-3.5 text-[clamp(24px,3.2vw,36px)] font-bold tracking-tight">Major cities we serve.</h2>
                                    </>
                                )}
                                <ul className={`${hasNear || hasMore ? 'mt-5' : 'mt-7'} flex flex-wrap gap-2.5`}>
                                    {majors.map((n) => (
                                        <li key={n.slug}>
                                            <Link to={cityPath(n)} className="inline-flex rounded-full border border-black/15 bg-white px-4 py-2 text-[15px] font-semibold transition-colors hover:border-[#8a6a1f]">
                                                {n.name}, {n.st}
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        )}
                        <p className="mt-6 text-[15px]">
                            <Link to="/service-areas" className="font-mono text-[12px] uppercase tracking-[0.12em] hover:underline" style={{ color: GOLD_DEEP }}>All service areas →</Link>
                            {c.st === 'UT' && (
                                <>
                                    <span className="mx-3 text-black/30">·</span>
                                    <Link to="/utah" className="font-mono text-[12px] uppercase tracking-[0.12em] hover:underline" style={{ color: GOLD_DEEP }}>Disruptors in Utah →</Link>
                                </>
                            )}
                        </p>
                    </div>
                </section>
            )}

            <BookWithKyle
                source="service_area"
                heading={`Grow your ${c.name} business. Talk it through with Kyle.`}
            />
        </div>
    );
}
