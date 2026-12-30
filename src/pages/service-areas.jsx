import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { usePageMeta } from '@/hooks/usePageMeta';
import BookWithKyle from '@/components/shared/BookWithKyle';
import InteractiveMap from '@/components/service-areas/InteractiveMap';
import { SITE_URL, ORG_ID, DARK_BG, PAPER_BG, GOLD_DEEP, breadcrumbTrail, Crumbs, Eyebrow } from '@/components/shared/SeoPageParts';
import { LIVE_CITIES, cityPath, liveByState } from '@/lib/service-areas';

// Service-areas hub: /service-areas. Interactive map of every live city page (click a state to
// zoom in; see InteractiveMap) plus a searchable state-by-state directory (Tyler, 3 Dec 2026).
// Every city link is in the prerendered HTML; the search box only hides entries in the browser.

export default function ServiceAreas() {
    const groups = useMemo(() => liveByState(), []);
    const [q, setQ] = useState('');
    const query = q.trim().toLowerCase();
    const shown = useMemo(
        () =>
            groups.map((g) => ({
                ...g,
                match: query
                    ? g.state.toLowerCase().includes(query)
                        ? g.cities
                        : g.cities.filter((c) => c.name.toLowerCase().includes(query))
                    : g.cities,
            })),
        [groups, query],
    );
    const count = shown.reduce((n, g) => n + g.match.length, 0);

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
                <div className="relative mx-auto max-w-7xl px-[clamp(18px,5vw,24px)]">
                    <div aria-hidden="true" className="pointer-events-none absolute -left-12 -top-12 h-60 w-60 rounded-full bg-[#BF953F]/[0.12] blur-[60px]" />
                    <Crumbs trail={[{ name: 'Service areas', path: '/service-areas' }]} />
                    <h1 className="mt-6 max-w-[18ch] text-[clamp(34px,6.6vw,72px)] font-bold leading-[1.05] tracking-tight">
                        Where we <em className="text-gold-shine italic font-normal">work.</em>
                    </h1>
                    <p className="mt-[18px] max-w-[40rem] text-[clamp(16px,2.2vw,19px)] leading-relaxed text-white/80">
                        We&rsquo;re based in North Salt Lake, Utah, and build AI marketing systems for service businesses across the country: local and AI search, lead follow-up, CRM and automation, set up in your own accounts. Scroll or pinch to zoom, pick a state to jump to it, then open a city for its local market figures.
                    </p>
                    <p className="mt-4 max-w-[40rem] text-[15px] leading-relaxed text-white/70">
                        Start with the <Link to="/service-areas/paterson-nj" className="text-[#BF953F] underline underline-offset-4">AI marketing agency in Paterson, NJ</Link>, the <Link to="/service-areas/boise-id" className="text-[#BF953F] underline underline-offset-4">AI marketing agency in Boise</Link>, <Link to="/service-areas/jersey-city-nj" className="text-[#BF953F] underline underline-offset-4">AI marketing services in Jersey City, NJ</Link>, the <Link to="/service-areas/baton-rouge-la" className="text-[#BF953F] underline underline-offset-4">AI search agency in Baton Rouge, LA</Link>, the <Link to="/service-areas/eugene-or" className="text-[#BF953F] underline underline-offset-4">AI marketing agency in Eugene, OR</Link>, or the <Link to="/service-areas/huntsville-al" className="text-[#BF953F] underline underline-offset-4">AI marketing agency in Huntsville, AL</Link>.
                    </p>
                    <div className="mt-10">
                        <InteractiveMap />
                    </div>
                </div>
            </section>

            {/* ===== DIRECTORY ===== */}
            <section className="py-[clamp(56px,9vw,110px)] text-[#0b0b0c]" style={PAPER_BG}>
                <div className="mx-auto max-w-7xl px-[clamp(18px,5vw,24px)]">
                    <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
                        <div className="max-w-[40rem]">
                            <Eyebrow light>Find your city</Eyebrow>
                            <h2 className="mt-3.5 text-[clamp(28px,4.4vw,48px)] font-bold tracking-tight">Service areas by state.</h2>
                            <p className="mt-4 text-[16px] leading-relaxed text-black/80">
                                Don&rsquo;t see your city? We work with businesses anywhere in the U.S.; these are the cities we&rsquo;ve published pages for so far.{' '}
                                <Link to="/utah" className="font-semibold underline decoration-[#8a6a1f]/60 underline-offset-4 hover:text-[#8a6a1f]">More about Disruptors in Utah</Link>.
                            </p>
                        </div>
                        <label className="block w-full md:max-w-xs">
                            <span className="sr-only">Search cities or states</span>
                            <input
                                type="search"
                                value={q}
                                onChange={(e) => setQ(e.target.value)}
                                placeholder="Search a city or state…"
                                className="w-full rounded-xl border border-black/20 bg-white px-4 py-3 text-[15px] text-[#0b0b0c] placeholder:text-black/45 focus:border-[#8a6a1f] focus:outline-none"
                            />
                        </label>
                    </div>
                    {query && (
                        <p className="mt-6 font-mono text-xs uppercase tracking-[0.14em] text-black/65" aria-live="polite">
                            {count === 0 ? 'No matching cities yet. We still work with businesses there.' : `${count} matching ${count === 1 ? 'city' : 'cities'}`}
                        </p>
                    )}
                    <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                        {shown.map((g) => (
                            <div
                                key={g.state}
                                id={`state-${g.st.toLowerCase()}`}
                                hidden={g.match.length === 0}
                                className="scroll-mt-28 rounded-[18px] border border-black/10 bg-white p-5 shadow-[0_1px_2px_rgba(0,0,0,0.04)]"
                            >
                                <h3 className="flex items-baseline justify-between gap-3 border-b border-black/10 pb-3 text-[18px] font-bold tracking-tight">
                                    {g.state}
                                    <span className="font-mono text-[12px] font-normal text-black/60">
                                        {g.cities.length} {g.cities.length === 1 ? 'city' : 'cities'}
                                    </span>
                                </h3>
                                <ul className="mt-4 flex flex-wrap gap-2">
                                    {g.cities.map((c) => (
                                        <li key={c.slug} hidden={!g.match.includes(c)}>
                                            <Link
                                                to={cityPath(c)}
                                                className="inline-flex rounded-full border border-black/15 bg-[#f6f4ef] px-3 py-1.5 text-[14.5px] font-medium text-[#1a1a1c] transition-colors hover:border-[#8a6a1f] hover:bg-white hover:text-[#8a6a1f]"
                                            >
                                                {c.name}
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                    <p className="mt-8 font-mono text-[11px] uppercase tracking-[0.12em]" style={{ color: GOLD_DEEP }}>
                        City figures: U.S. Census Bureau, 2025 estimates
                    </p>
                </div>
            </section>

            <BookWithKyle source="service_areas_hub" />
        </div>
    );
}
