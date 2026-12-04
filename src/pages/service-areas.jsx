import React, { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { usePageMeta } from '@/hooks/usePageMeta';
import BookWithKyle from '@/components/shared/BookWithKyle';
import { SITE_URL, ORG_ID, DARK_BG, PAPER_BG, GOLD, GOLD_DEEP, breadcrumbTrail, Crumbs, Eyebrow } from '@/components/shared/SeoPageParts';
import MAP from '@/data/service-areas-map.json';
import { LIVE_CITIES, HQ, cityPath, liveByState, fmt } from '@/lib/service-areas';

// Service-areas hub: /service-areas. A map of every live city page plus a state-by-state
// directory (Tyler, 3 Dec 2026: "build out a service areas map"). The map outline is
// pre-projected (Albers USA) by scripts/data/build-service-areas.mjs; nothing loads at runtime.

const radius = (pop) => Math.max(2.6, Math.min(9, Math.sqrt(pop) / 140));

function ServiceMap() {
    const navigate = useNavigate();
    const [hover, setHover] = useState(null);
    // Smallest on top so big circles don't hide them.
    const dots = useMemo(() => LIVE_CITIES.filter((c) => c.x != null).slice().sort((a, b) => b.pop - a.pop), []);

    return (
        <figure className="relative">
            <svg viewBox={`0 0 ${MAP.width} ${MAP.height}`} className="h-auto w-full" role="img" aria-labelledby="map-title">
                <title id="map-title">Map of the {LIVE_CITIES.length} U.S. cities with a Disruptors Media service-area page</title>
                <path d={MAP.nation} fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.28)" strokeWidth="1" />
                <path d={MAP.states} fill="none" stroke="rgba(255,255,255,0.14)" strokeWidth="0.7" strokeLinejoin="round" />
                {dots.map((c) => (
                    <a
                        key={c.slug}
                        href={cityPath(c)}
                        onClick={(e) => { e.preventDefault(); navigate(cityPath(c)); }}
                        onMouseEnter={() => setHover(c)}
                        onMouseLeave={() => setHover((h) => (h === c ? null : h))}
                        onFocus={() => setHover(c)}
                        onBlur={() => setHover(null)}
                        aria-label={`${c.name}, ${c.st}`}
                    >
                        <circle
                            cx={c.x}
                            cy={c.y}
                            r={radius(c.pop)}
                            fill={hover === c ? '#ffffff' : GOLD}
                            fillOpacity={hover === c ? 1 : 0.72}
                            stroke="#080a0d"
                            strokeWidth="0.8"
                            className="cursor-pointer transition-[fill] duration-150"
                        />
                    </a>
                ))}
                {HQ && (
                    <g aria-hidden="true">
                        <circle cx={HQ.x} cy={HQ.y} r="13" fill="none" stroke="#ffffff" strokeOpacity="0.85" strokeWidth="1.4" />
                        <text x={HQ.x + 17} y={HQ.y - 12} fill="#ffffff" fontSize="12" fontFamily="ui-monospace, monospace" letterSpacing="1">HQ · NORTH SALT LAKE</text>
                    </g>
                )}
                {hover && (
                    <g pointerEvents="none">
                        <rect x={Math.min(hover.x + 10, MAP.width - 190)} y={hover.y - 34} width="180" height="26" rx="6" fill="#ffffff" />
                        <text x={Math.min(hover.x + 20, MAP.width - 180)} y={hover.y - 16} fill="#0b0b0c" fontSize="13" fontWeight="700">
                            {hover.name}, {hover.st} · {fmt(hover.pop)}
                        </text>
                    </g>
                )}
            </svg>
            <figcaption className="mt-3 font-mono text-[11px] uppercase tracking-[0.12em] text-white/45">
                Circle size = city population (U.S. Census Bureau, 2025 estimates). Click a city to open its page.
            </figcaption>
        </figure>
    );
}

export default function ServiceAreas() {
    const groups = useMemo(() => liveByState(), []);
    const utahCount = LIVE_CITIES.filter((c) => c.st === 'UT').length;

    usePageMeta({
        title: 'AI Marketing Service Areas Across the U.S. | Disruptors',
        description: `Disruptors Media works with service businesses in ${LIVE_CITIES.length} cities across ${groups.length} states, from our base in North Salt Lake, Utah. Find your city.`,
        path: '/service-areas',
        jsonLd: [
            {
                '@context': 'https://schema.org',
                '@type': 'CollectionPage',
                '@id': `${SITE_URL}/service-areas`,
                name: 'Service areas',
                url: `${SITE_URL}/service-areas`,
                about: { '@id': ORG_ID },
                mainEntity: {
                    '@type': 'ItemList',
                    numberOfItems: LIVE_CITIES.length,
                    itemListElement: LIVE_CITIES.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: `${c.name}, ${c.st}`, url: `${SITE_URL}${cityPath(c)}` })),
                },
            },
            breadcrumbTrail([{ name: 'Service areas', path: '/service-areas' }]),
        ],
    });

    return (
        <div className="overflow-hidden font-sans text-[#fafafa]" style={{ backgroundColor: DARK_BG }}>
            {/* ===== HERO + MAP ===== */}
            <section className="relative pt-[clamp(112px,14vw,152px)] pb-[clamp(48px,7vw,80px)]">
                <div className="relative mx-auto max-w-6xl px-[clamp(18px,5vw,24px)]">
                    <div aria-hidden="true" className="pointer-events-none absolute -left-12 -top-12 h-60 w-60 rounded-full bg-[#BF953F]/[0.12] blur-[60px]" />
                    <Crumbs trail={[{ name: 'Service areas', path: '/service-areas' }]} />
                    <h1 className="mt-6 max-w-[18ch] text-[clamp(34px,6.6vw,72px)] font-bold leading-[1.05] tracking-tight">
                        Where we <em className="text-gold-shine italic font-normal inline-block pr-[0.08em] -mr-[0.08em]">work</em>.
                    </h1>
                    <p className="mt-[18px] max-w-[38rem] text-[clamp(16px,2.2vw,19px)] leading-relaxed text-white/70">
                        We&rsquo;re based in North Salt Lake, Utah, and build AI marketing systems for service businesses across the country: local and AI search, lead follow-up, CRM and automation, set up in your own accounts. Each city below has a page with its local market figures.
                    </p>
                    <div className="mt-10 rounded-3xl border border-white/10 bg-white/[0.02] p-[clamp(10px,2.5vw,28px)]">
                        <ServiceMap />
                    </div>
                    <div className="mt-6 flex flex-wrap gap-x-8 gap-y-2 font-mono text-xs uppercase tracking-[0.12em] text-white/60">
                        <span><strong className="text-[#BF953F]">{LIVE_CITIES.length}</strong> cities</span>
                        <span><strong className="text-[#BF953F]">{groups.length}</strong> states</span>
                        <span><strong className="text-[#BF953F]">{utahCount}</strong> in Utah</span>
                    </div>
                </div>
            </section>

            {/* ===== DIRECTORY (paper) ===== */}
            <section className="py-[clamp(56px,9vw,110px)] text-[#0b0b0c]" style={PAPER_BG}>
                <div className="mx-auto max-w-6xl px-[clamp(18px,5vw,24px)]">
                    <Eyebrow light>Find your city</Eyebrow>
                    <h2 className="mt-3.5 text-[clamp(28px,4.4vw,48px)] font-bold tracking-tight">Service areas by state.</h2>
                    <p className="mt-4 max-w-[40rem] text-[16px] leading-relaxed text-black/70">
                        Don&rsquo;t see your city? We work with businesses anywhere in the U.S.; these are the cities we&rsquo;ve published pages for so far. <Link to="/utah" className="font-semibold underline decoration-[#8a6a1f]/50 underline-offset-4 hover:text-[#8a6a1f]">More about Disruptors in Utah</Link>.
                    </p>
                    <div className="mt-10 columns-1 gap-8 sm:columns-2 lg:columns-3">
                        {groups.map((g) => (
                            <div key={g.state} id={`state-${g.st.toLowerCase()}`} className="mb-8 break-inside-avoid">
                                <h3 className="border-b border-black/15 pb-2 text-[17px] font-bold tracking-tight">
                                    {g.state} <span className="font-mono text-[11px] font-normal text-black/45">{g.cities.length}</span>
                                </h3>
                                <ul className="mt-3 space-y-1.5">
                                    {g.cities.map((c) => (
                                        <li key={c.slug}>
                                            <Link to={cityPath(c)} className="text-[15px] text-black/75 hover:text-[#8a6a1f] hover:underline">
                                                {c.name}
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                    <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.12em]" style={{ color: GOLD_DEEP }}>
                        City figures: U.S. Census Bureau
                    </p>
                </div>
            </section>

            <BookWithKyle source="service_areas_hub" />
        </div>
    );
}
