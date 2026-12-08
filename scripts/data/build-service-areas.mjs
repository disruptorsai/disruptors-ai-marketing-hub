/**
 * Data step (run by hand, not part of `npm run build`): build the service-area city list and
 * the map from U.S. Census Bureau files.
 *
 *   node scripts/data/build-service-areas.mjs <census-dir>
 *
 * <census-dir> must contain (both public, no key needed):
 *   - sub-est2025.csv               Vintage 2025 city & town population estimates
 *     https://www2.census.gov/programs-surveys/popest/datasets/2020-2025/cities/totals/sub-est2025.csv
 *   - 2025_Gaz_place_national.txt   2025 Gazetteer, places (coordinates, land area)
 *     https://www2.census.gov/geo/docs/maps-data/data/gazetteer/2025_Gazetteer/2025_Gaz_place_national.zip
 *
 * Writes:
 *   - src/data/service-areas.json      every city page: Census figures, ranks, nearby cities, wave
 *   - src/data/service-areas-map.json  state outlines as GeoJSON (lon/lat) for the Leaflet map
 *
 * Selection (Camilo, 3 Dec 2026, from Tyler's "service areas map of 250-500 locations"):
 * the 300 largest incorporated US cities by 2025 population, plus every Utah city of 10,000+.
 * Pages launch in waves; `liveWave` in service-areas.json says how many waves are live and is
 * kept when this script is re-run.
 */
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { geoBounds } from 'd3-geo';
import { feature } from 'topojson-client';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const DIR = process.argv[2];
if (!DIR) {
  console.error('usage: node scripts/data/build-service-areas.mjs <census-dir>');
  process.exit(1);
}
const OUT = join(ROOT, 'src', 'data', 'service-areas.json');
const MAP_OUT = join(ROOT, 'src', 'data', 'service-areas-map.json');

const TOP_US = 300;
const UTAH_MIN_POP = 10_000;
const WAVE_SIZE = 100;
const NEARBY = 6;

// ---------- parse ----------
function parseCsv(text) {
  const rows = [];
  for (const line of text.split(/\r?\n/)) {
    if (!line) continue;
    const cells = [];
    let cur = '';
    let q = false;
    for (let i = 0; i < line.length; i++) {
      const c = line[i];
      if (q) {
        if (c === '"' && line[i + 1] === '"') { cur += '"'; i++; } else if (c === '"') q = false; else cur += c;
      } else if (c === '"') q = true;
      else if (c === ',') { cells.push(cur); cur = ''; } else cur += c;
    }
    cells.push(cur);
    rows.push(cells);
  }
  const [head, ...body] = rows;
  return body.map((r) => Object.fromEntries(head.map((h, i) => [h, r[i]])));
}

const pep = parseCsv(readFileSync(join(DIR, 'sub-est2025.csv'), 'latin1'));
const gazLines = readFileSync(join(DIR, '2025_Gaz_place_national.txt'), 'utf8').split(/\r?\n/).filter(Boolean);
const gazHead = gazLines[0].split('|').map((s) => s.trim());
const gaz = new Map(
  gazLines.slice(1).map((l) => {
    const o = Object.fromEntries(l.split('|').map((v, i) => [gazHead[i], v.trim()]));
    return [o.GEOID, o];
  }),
);

const countyName = new Map(pep.filter((r) => r.SUMLEV === '050').map((r) => [`${r.STATE}${r.COUNTY}`, r.NAME]));

// Largest county part of each place (SUMLEV 157 = place within county).
const counties = new Map();
for (const r of pep.filter((x) => x.SUMLEV === '157')) {
  const key = `${r.STATE}${r.PLACE}`;
  const pop = Number(r.POPESTIMATE2025);
  const list = counties.get(key) || [];
  list.push({ name: countyName.get(`${r.STATE}${r.COUNTY}`), pop });
  counties.set(key, list);
}

// ---------- names ----------
const SPECIAL = {
  'Nashville-Davidson metropolitan government (balance)': 'Nashville',
  'Louisville/Jefferson County metro government (balance)': 'Louisville',
  'Lexington-Fayette urban county': 'Lexington',
  'Augusta-Richmond County consolidated government (balance)': 'Augusta',
  'Athens-Clarke County unified government (balance)': 'Athens',
  'Macon-Bibb County': 'Macon',
  'Indianapolis city (balance)': 'Indianapolis',
  'San Buenaventura (Ventura) city': 'Ventura',
  'Boise City city': 'Boise',
  'Urban Honolulu CDP': 'Honolulu',
  'Anchorage municipality': 'Anchorage',
  'Butte-Silver Bow (balance)': 'Butte',
};
function cleanName(name) {
  if (SPECIAL[name]) return SPECIAL[name];
  return name
    .replace(/\s*\(balance\)$/, '')
    .replace(/\s+(city and borough|city|town|village|borough|municipality|charter township|township|plantation|CDP|consolidated government|metro government|metropolitan government|unified government|urban county)$/i, '')
    .trim();
}
const slugify = (s) =>
  s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

// ---------- places ----------
const places = pep
  .filter((r) => r.SUMLEV === '162' && r.FUNCSTAT !== 'F')
  .map((r) => {
    const geoid = `${r.STATE}${r.PLACE}`;
    const g = gaz.get(geoid);
    const pop = Number(r.POPESTIMATE2025);
    const base = Number(r.ESTIMATESBASE2020);
    const parts = (counties.get(geoid) || []).sort((a, b) => b.pop - a.pop);
    return {
      geoid,
      censusName: r.NAME,
      name: cleanName(r.NAME),
      state: r.STNAME,
      st: g?.USPS,
      pop,
      pop2020: base,
      growthPct: base ? Math.round(((pop - base) / base) * 1000) / 10 : null,
      county: parts[0]?.name || null,
      countyCount: parts.length,
      landSqMi: g ? Number(g.ALAND_SQMI) : null,
      lat: g ? Number(g.INTPTLAT) : null,
      lon: g ? Number(g.INTPTLONG) : null,
    };
  })
  .filter((p) => p.st && p.pop > 0)
  .sort((a, b) => b.pop - a.pop);

// National and in-state population ranks (among incorporated places).
places.forEach((p, i) => { p.rankUS = i + 1; });
const stateCounters = new Map();
for (const p of places) {
  const n = (stateCounters.get(p.st) || 0) + 1;
  stateCounters.set(p.st, n);
  p.rankState = n;
}
const placesInState = Object.fromEntries(stateCounters);

const chosen = new Map();
for (const p of places.slice(0, TOP_US)) chosen.set(p.geoid, p);
for (const p of places.filter((x) => x.st === 'UT' && x.pop >= UTAH_MIN_POP)) chosen.set(p.geoid, p);
const list = [...chosen.values()].sort((a, b) => b.pop - a.pop);

// Duplicate names within a state would collide on slug.
const seen = new Set();
for (const p of list) {
  p.slug = `${slugify(p.name)}-${p.st.toLowerCase()}`;
  if (seen.has(p.slug)) throw new Error(`duplicate slug ${p.slug} (${p.censusName})`);
  seen.add(p.slug);
}

// ---------- waves ----------
// Wave 1: North Salt Lake (HQ), the 30 largest Utah cities (home market), then the largest US
// cities, to WAVE_SIZE.
// Later waves: the rest in population order.
const utah = list.filter((p) => p.st === 'UT');
// The office's own city is always in the first wave.
const wave1 = new Set(list.filter((p) => p.st === 'UT' && p.name === 'North Salt Lake').map((p) => p.geoid));
for (const p of utah.slice(0, 30)) wave1.add(p.geoid);
for (const p of list) {
  if (wave1.size >= WAVE_SIZE) break;
  wave1.add(p.geoid);
}
let n = 0;
for (const p of list) {
  if (wave1.has(p.geoid)) p.wave = 1;
  else p.wave = 2 + Math.floor(n++ / WAVE_SIZE);
}

// ---------- nearby ----------
const R = 3958.8;
const rad = (d) => (d * Math.PI) / 180;
function miles(a, b) {
  const dLat = rad(b.lat - a.lat);
  const dLon = rad(b.lon - a.lon);
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.sin(dLon / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}
for (const p of list) {
  // [index into cities, miles]. More than shown: pages keep only neighbours whose wave is live.
  p.nearby = list
    .map((q, i) => [i, q === p ? Infinity : Math.round(miles(p, q))])
    .sort((a, b) => a[1] - b[1])
    .slice(0, NEARBY * 2);
}

// Distance to the office (650 N Main St, North Salt Lake, UT), using the city's Gazetteer point.
const hq = places.find((p) => p.st === 'UT' && p.name === 'North Salt Lake');
if (!hq) throw new Error('North Salt Lake not found');
for (const p of list) p.hqMi = Math.round(miles(p, hq));

// ---------- map ----------
// The /service-areas map is a Leaflet street map (OpenStreetMap tiles), modelled on Tyler's
// SegPro service-area map. It needs real coordinates: cities keep lat/lon, and each state is a
// GeoJSON outline (for hover / click-to-zoom) with its [[south, west], [north, east]] bounds.
const round = (n, d) => Math.round(n * 10 ** d) / 10 ** d;
const us = JSON.parse(readFileSync(join(ROOT, 'node_modules', 'us-atlas', 'states-10m.json'), 'utf8'));
// State FIPS -> USPS code, from the Gazetteer GEOIDs (first two digits).
const fipsToSt = new Map([...gaz.values()].map((g) => [g.GEOID.slice(0, 2), g.USPS]));
// 1 decimal (~10 km): the tiles draw the real borders; these outlines only need to be close enough
// to hover and click, and this keeps the file small.
function simplifyRing(ring) {
  const out = [];
  for (const [x, y] of ring) {
    const pt = [round(x, 1), round(y, 1)];
    const last = out[out.length - 1];
    if (!last || last[0] !== pt[0] || last[1] !== pt[1]) out.push(pt);
  }
  return out.length >= 4 ? out : null;
}
function simplifyGeometry(g) {
  if (g.type === 'Polygon') return { type: 'Polygon', coordinates: g.coordinates.map(simplifyRing).filter(Boolean) };
  return { type: 'MultiPolygon', coordinates: g.coordinates.map((poly) => poly.map(simplifyRing).filter(Boolean)).filter((p) => p.length) };
}
const map = {
  type: 'FeatureCollection',
  features: feature(us, us.objects.states).features.filter((f) => Number(f.id) <= 56).map((f) => {
    let [[w, s], [e, n]] = geoBounds(f);
    if (w > e) w -= 360; // Alaska crosses the antimeridian
    return {
      type: 'Feature',
      properties: {
        st: fipsToSt.get(String(f.id).padStart(2, '0')),
        name: f.properties.name,
        bounds: [[round(s, 2), round(w, 2)], [round(n, 2), round(e, 2)]],
      },
      geometry: simplifyGeometry(f.geometry),
    };
  }),
};

// ---------- write ----------
const liveWave = existsSync(OUT) ? JSON.parse(readFileSync(OUT, 'utf8')).liveWave ?? 1 : 1;
const cities = list.map((p) => ({
  slug: p.slug,
  name: p.name,
  st: p.st,
  state: p.state,
  county: p.county,
  countyCount: p.countyCount,
  pop: p.pop,
  pop2020: p.pop2020,
  growthPct: p.growthPct,
  landSqMi: p.landSqMi,
  rankUS: p.rankUS,
  rankState: p.rankState,
  placesInState: placesInState[p.st],
  lat: round(p.lat, 4),
  lon: round(p.lon, 4),
  hqMi: p.hqMi,
  wave: p.wave,
  nearby: p.nearby,
}));
const out = {
  liveWave,
  updated: existsSync(OUT) ? JSON.parse(readFileSync(OUT, 'utf8')).updated ?? new Date().toISOString().slice(0, 10) : new Date().toISOString().slice(0, 10),
  hq: { lat: round(hq.lat, 4), lon: round(hq.lon, 4) },
  source: 'U.S. Census Bureau, Vintage 2025 population estimates (sub-est2025) and 2025 Gazetteer place file',
  popYear: 2025,
  cities,
};
writeFileSync(OUT, `${JSON.stringify(out)}\n`);
writeFileSync(MAP_OUT, `${JSON.stringify(map)}\n`);

const waves = cities.reduce((m, c) => ({ ...m, [c.wave]: (m[c.wave] || 0) + 1 }), {});
console.log(`[service-areas] ${cities.length} cities (${utah.length} in Utah), waves ${JSON.stringify(waves)}, liveWave ${liveWave}`);
console.log(`[service-areas] map: ${map.features.length} state outlines, ${JSON.stringify(map).length} chars`);
const odd = cities.filter((c) => /county|government|\(|\)/i.test(c.name) || c.lat == null);
if (odd.length) console.log('[service-areas] check:', odd.map((c) => `${c.name}, ${c.st}`).join('; '));
