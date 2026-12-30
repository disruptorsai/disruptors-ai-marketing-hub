/**
 * Service-area pages (/service-areas, /service-areas/<city>-<st>).
 *
 * Data: src/data/service-areas.json, built by scripts/data/build-service-areas.mjs from U.S.
 * Census Bureau files (Vintage 2025 population estimates + 2025 Gazetteer). Every figure shown
 * on a city page comes from there; nothing on these pages claims local clients or results.
 *
 * Pages go live in waves (Camilo, 3 Dec 2026) to limit doorway-page risk: a city is live when
 * its `wave` <= `liveWave`. To release the next wave, raise `liveWave` (and `updated`) in the
 * JSON; the router, sitemap, prerender and Worker route list all follow it.
 */
import DATA from '@/data/service-areas.json';

export const LIVE_WAVE = DATA.liveWave;
export const UPDATED = DATA.updated;
export const POP_YEAR = DATA.popYear;
export const SOURCE = DATA.source;
export const HQ = DATA.hq;
export const CITIES = DATA.cities;
export const LIVE_CITIES = CITIES.filter((c) => c.wave <= LIVE_WAVE);
const BY_SLUG = new Map(LIVE_CITIES.map((c) => [c.slug, c]));

export const cityBySlug = (slug) => BY_SLUG.get(String(slug || '').toLowerCase());
export const cityPath = (c) => `/service-areas/${c.slug}`;
export const fmt = (n) => Math.round(n).toLocaleString('en-US');

/** Nearest live cities, closest first. */
export function nearbyLive(city, n = 6) {
    return city.nearby
        .map(([i, mi]) => ({ city: CITIES[i], mi }))
        .filter((x) => x.city.wave <= LIVE_WAVE)
        .slice(0, n);
}

/** Other live cities in the same state, largest first. */
export function sameStateLive(city, n = 8) {
    return LIVE_CITIES.filter((c) => c.st === city.st && c.slug !== city.slug).slice(0, n);
}

const byPop = (a, b) => b.pop - a.pop || a.slug.localeCompare(b.slug);
const LIVE_BY_POP = [...LIVE_CITIES].sort(byPop);

// States with this many live cities already cross-link through sameStateLive. Everywhere else,
// the largest live city has almost no inbound links (Chicago, Portland, Jacksonville, …), so
// city pages share a short rotating slice of that set. Built only from LIVE_CITIES, so a city
// in a later wave can never appear.
const MAJOR_STATE_MIN = 5;
const MAJOR_POOL = (() => {
    const bySt = new Map();
    for (const c of LIVE_BY_POP) {
        if (!bySt.has(c.st)) bySt.set(c.st, []);
        bySt.get(c.st).push(c);
    }
    return [...bySt.values()]
        .filter((cities) => cities.length < MAJOR_STATE_MIN)
        .map((cities) => cities[0])
        .sort(byPop);
})();

function ring(list, start, n) {
    if (!list.length || n <= 0) return [];
    const take = Math.min(n, list.length);
    const s = ((start % list.length) + list.length) % list.length;
    const out = [];
    for (let i = 0; i < take; i++) out.push(list[(s + i) % list.length]);
    return out;
}

function excludeSet(city, excludeSlugs) {
    const exclude = new Set(excludeSlugs || []);
    exclude.add(city.slug);
    return exclude;
}

/** Extra same-state chips, past the largest 8. Plus MAJOR_CITY_LINKS, at most 12 added links. */
export const MORE_SAME_STATE_LINKS = 4;
/** Rotating major-city chips. See majorCitiesLive. */
export const MAJOR_CITY_LINKS = 8;

/**
 * Smaller live cities in the same state, past the largest `skip` that sameStateLive already
 * returns. Rotated by rank in the state, so a town like Logan is linked from other in-state
 * pages instead of only the eight largest. Live cities only.
 */
export function moreSameStateLive(city, n = MORE_SAME_STATE_LINKS, skip = 8, excludeSlugs) {
    const exclude = excludeSet(city, excludeSlugs);
    const inState = LIVE_BY_POP.filter((c) => c.st === city.st);
    const tail = inState.filter((c) => c.slug !== city.slug).slice(skip).filter((c) => !exclude.has(c.slug));
    const idx = Math.max(0, inState.findIndex((c) => c.slug === city.slug));
    return ring(tail, idx, n);
}

/**
 * A handful of the largest live cities in states that have few live pages of their own.
 * Each page shows a different slice (rotated by population rank) so the block stays short and
 * the links spread across that set, including cities like Portland that a fixed top-eight would
 * miss. Never returns a city above the current live wave.
 */
export function majorCitiesLive(city, n = MAJOR_CITY_LINKS, excludeSlugs) {
    const exclude = excludeSet(city, excludeSlugs);
    const pool = MAJOR_POOL.filter((c) => !exclude.has(c.slug));
    const idx = LIVE_BY_POP.findIndex((c) => c.slug === city.slug);
    return ring(pool, idx < 0 ? 0 : idx, n);
}

export function density(c) {
    return c.landSqMi ? c.pop / c.landSqMi : null;
}

const ordinal = (n) => {
    const s = ['th', 'st', 'nd', 'rd'];
    const v = n % 100;
    return `${n}${s[(v - 20) % 10] || s[v] || s[0]}`;
};

/** Key figures for the stat grid. */
export function cityStats(c) {
    const d = density(c);
    const change = c.pop - c.pop2020;
    return [
        { label: `Population (${POP_YEAR} est.)`, value: fmt(c.pop) },
        {
            label: 'Change since 2020',
            value: `${c.growthPct > 0 ? '+' : ''}${c.growthPct}%`,
            note: `${change >= 0 ? '+' : '−'}${fmt(Math.abs(change))} people`,
        },
        { label: `Largest city in ${c.state}`, value: ordinal(c.rankState), note: `of ${fmt(c.placesInState)} cities and towns` },
        { label: 'Largest city in the U.S.', value: ordinal(c.rankUS) },
        ...(d ? [{ label: 'People per square mile', value: fmt(d), note: `${fmt(c.landSqMi)} sq mi of land` }] : []),
        {
            label: c.countyCount > 1 ? 'Counties' : 'County',
            value: c.countyCount > 1 ? `${c.countyCount}` : c.county,
            note: c.countyCount > 1 ? `largest share in ${c.county}` : undefined,
        },
    ];
}

/**
 * Plain-language read of what the figures mean for a local service business. Each paragraph is
 * chosen by the city's own numbers, so the analysis differs from city to city; the claims are
 * about how local search works, never about results Disruptors has had there.
 */
export function cityInsights(c) {
    const out = [];
    const d = density(c);
    const change = c.pop - c.pop2020;

    // Size and competition
    if (c.rankUS <= 25) {
        out.push(`${c.name} is one of the 25 largest cities in the country, with about ${fmt(c.pop)} residents. In a market this size, national brands, franchises and well-funded local companies all compete for the same searches, so ranking on effort alone rarely works. The businesses that win are usually the ones with the strongest review profile, the clearest website and the fastest response when a lead comes in.`);
    } else if (c.rankState === 1) {
        out.push(`${c.name} is the largest city in ${c.state}, with about ${fmt(c.pop)} residents, which makes it the most competitive local market in the state for most services. Buyers here compare several businesses before they call, often on Google Maps and increasingly by asking an AI assistant for a recommendation.`);
    } else if (c.pop >= 250000) {
        out.push(`With about ${fmt(c.pop)} residents, ${c.name} is a big-city market: there are enough customers for many businesses in every category, and enough competitors that getting picked comes down to visibility, reviews and speed. It is the ${ordinal(c.rankState)} largest city in ${c.state}.`);
    } else if (c.pop >= 100000) {
        out.push(`${c.name} has about ${fmt(c.pop)} residents, the ${ordinal(c.rankState)} largest city in ${c.state}. Markets this size are big enough to support a lot of competitors but small enough that a business with a strong Google Business Profile and steady reviews can become the name people see first.`);
    } else {
        out.push(`${c.name} has about ${fmt(c.pop)} residents. In a city this size, Google's map results show the same few businesses for most searches, and much of word of mouth now happens in online reviews, so a complete profile and a steady flow of reviews carry a lot of weight.`);
    }

    // Growth since 2020
    if (c.growthPct >= 15) {
        out.push(`It is also one of the fastest-growing cities on our list: up ${c.growthPct}% since 2020, roughly ${fmt(change)} new residents. New arrivals don't have a go-to plumber, dentist or accountant yet. Many of them search for one, which means a steady stream of first-time buyers for businesses that show up, and new competitors arriving to chase them.`);
    } else if (c.growthPct >= 5) {
        out.push(`The population grew ${c.growthPct}% between 2020 and ${POP_YEAR}, about ${fmt(change)} more people. Growth brings new households looking for providers for the first time, and without a neighbor to ask, many of them start with Google or an AI assistant.`);
    } else if (c.growthPct >= -1) {
        out.push(`The population has been roughly steady since 2020 (${c.growthPct > 0 ? '+' : ''}${c.growthPct}%). In a stable market, growth comes from winning customers who would otherwise call a competitor: being found first, answering first and following up when others don't.`);
    } else {
        out.push(`The population has fallen ${Math.abs(c.growthPct)}% since 2020, about ${fmt(Math.abs(change))} fewer residents. When a market isn't growing, every new customer is won from a competitor, so response time, reviews and staying in touch with past customers matter more than ever.`);
    }

    // Density and how customers search
    if (d && d >= 8000) {
        out.push(`At roughly ${fmt(d)} people per square mile, ${c.name} is dense. Google weighs distance when it ranks local results, so in a city like this the map results can change from one neighborhood to the next, and a business needs a strong profile to show up beyond the blocks around its address.`);
    } else if (d && d < 1500) {
        out.push(`${c.name} spreads over about ${fmt(c.landSqMi)} square miles at roughly ${fmt(d)} people per square mile. For service-area businesses that travel to customers, that means setting the service area correctly in Google Business Profile and having pages that make clear which parts of the city you cover.`);
    } else if (d) {
        out.push(`At about ${fmt(d)} people per square mile across ${fmt(c.landSqMi)} square miles, customers in ${c.name} usually have several options within a short drive, so the deciding factors are reviews, photos, response time and whether your business is the one an AI assistant names when they ask.`);
    }

    if (c.countyCount > 1) {
        out.push(`The city spans ${c.countyCount} counties (the largest share is in ${c.county}), which is worth reflecting in your Google Business Profile service areas and location pages so you show up across all of them.`);
    }
    return out;
}

// Owner-approved title and meta description overrides (2026-12-28). Other cities keep the
// generated defaults below. H1s and body copy are unchanged.
const CITY_SEO = {
    'huntsville-al': {
        title: 'AI Marketing Agency in Huntsville, AL | Disruptors Media',
        description: 'Huntsville service businesses can work with Disruptors Media to get found on Google and in AI answers and automate follow-up with new leads.',
    },
    'baton-rouge-la': {
        title: 'AI Search Agency Baton Rouge, LA | Disruptors Media',
        description: 'Find out how Disruptors Media helps Baton Rouge service businesses appear on Google and in AI assistants, and follows up with new leads automatically.',
    },
    'ogden-ut': {
        title: 'Northern Utah AI Advertising for Ogden Service Businesses',
        description: 'Connect with customers in Ogden and Northern Utah through AI marketing, local SEO and automated lead follow-up. Book a free strategy call.',
    },
    'paterson-nj': {
        title: 'AI Marketing Agency NJ | Paterson, NJ | Disruptors Media',
        description: 'Disruptors Media helps Paterson and New Jersey service businesses get found on Google and in AI search, and automates follow-up with new leads.',
    },
    'boise-id': {
        title: 'AI Marketing Agency Boise | SEO & Lead Follow-Up',
        description: 'Disruptors Media helps Boise, ID service businesses get found on Google and in AI answers, respond to leads and automate follow-up in their own accounts.',
    },
    'st-louis-mo': {
        title: 'AI Marketing Company St. Louis, MO | Disruptors Media',
        description: 'Help St. Louis customers find your service business and make sure new inquiries get a response with local SEO and lead automation.',
    },
    'toledo-oh': {
        title: 'Marketing Automation Agency Toledo, OH: Better Follow-Up',
        description: 'Respond to Toledo leads, book appointments and keep every inquiry in one place with automation built in your own accounts. Book a free strategy call.',
    },
    'jersey-city-nj': {
        title: 'AI Marketing Services New Jersey | Jersey City, NJ',
        description: 'Disruptors Media offers Jersey City, NJ businesses local SEO, AI search visibility, lead follow-up and automation, built in your own accounts.',
    },
    'eugene-or': {
        title: 'Artificial Intelligence Marketing in Eugene, OR',
        description: 'Disruptors Media brings artificial intelligence marketing to Eugene, OR businesses: local SEO, AI search visibility, lead follow-up and automation.',
    },
    'salt-lake-city-ut': {
        title: 'AI Marketing Agency Salt Lake City | Disruptors Media',
        description: 'Salt Lake City AI marketing agency and fractional CMO for local service businesses: local SEO, AI search visibility, ads and automated lead follow-up.',
    },
};

export function cityTitle(c) {
    if (CITY_SEO[c.slug]?.title) return CITY_SEO[c.slug].title;
    const base = `AI Marketing Agency in ${c.name}, ${c.st}`;
    if (base.length + 19 <= 60) return `${base} | Disruptors Media`;
    if (base.length + 13 <= 60) return `${base} | Disruptors`;
    return base;
}

export function cityDescription(c) {
    if (CITY_SEO[c.slug]?.description) return CITY_SEO[c.slug].description;
    return `AI marketing for ${c.name}, ${c.st} businesses: local SEO, AI search visibility, and lead follow-up in accounts you own. Book a call.`;
}

export function cityHasCustomSeo(c) {
    return Boolean(CITY_SEO[c.slug]);
}

/** Live cities grouped by state (states A–Z, cities largest first). */
export function liveByState() {
    const groups = new Map();
    for (const c of LIVE_CITIES) {
        if (!groups.has(c.state)) groups.set(c.state, []);
        groups.get(c.state).push(c);
    }
    return [...groups.entries()].sort(([a], [b]) => a.localeCompare(b)).map(([state, cities]) => ({ state, st: cities[0].st, cities }));
}
