import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import STATES from '@/data/service-areas-map.json';
import { LIVE_CITIES, HQ, cityPath, fmt } from '@/lib/service-areas';

// Street-level service-area map for /service-areas, modelled on Tyler's SegPro map
// (segprosolutions.com/cities: Leaflet + OpenStreetMap tiles, pins, searchable city list).
// Mouse wheel / pinch / +− to zoom, drag to move, click a state to zoom to it, click a city dot to
// open its page. The side panel searches and lists cities; the pin button flies the map there.
// Tiles: OpenStreetMap (attribution required, shown bottom-right), toned dark with a CSS filter
// (.dm-dark-tiles in the style block below) to match the site.

const GOLD = '#BF953F';
const LOWER_48 = [[24.4, -124.9], [49.5, -66.9]];
const STATE_ZOOM_MAX = 6.5; // above this, clicking the map no longer selects a state

const baseRadius = (pop) => Math.max(4, Math.min(11, Math.sqrt(pop) / 110));
const radiusAt = (pop, z) => baseRadius(pop) * Math.min(1.8, Math.max(0.85, 0.7 + (z - 4) * 0.18));

export default function InteractiveMap() {
    const navigate = useNavigate();
    const elRef = useRef(null);
    const mapRef = useRef(null);
    const markersRef = useRef(new Map());
    const [selected, setSelected] = useState(null);
    const [query, setQuery] = useState('');

    const stateBySt = useMemo(() => new Map(STATES.features.map((f) => [f.properties.st, f.properties])), []);
    const byState = useMemo(() => {
        const m = new Map();
        for (const c of LIVE_CITIES) {
            if (!m.has(c.st)) m.set(c.st, []);
            m.get(c.st).push(c);
        }
        return m;
    }, []);

    // ---------- map setup (once) ----------
    useEffect(() => {
        const el = elRef.current;
        if (!el || mapRef.current) return undefined;
        const map = L.map(el, {
            zoomControl: false,
            scrollWheelZoom: true,
            wheelPxPerZoomLevel: 90,
            zoomSnap: 0.25,
            zoomDelta: 0.75,
            minZoom: 3,
            maxZoom: 16,
            maxBounds: [[5, -190], [75, -45]],
            maxBoundsViscosity: 0.8,
        });
        mapRef.current = map;
        map.fitBounds(LOWER_48, { padding: [10, 10] });
        L.control.zoom({ position: 'topright' }).addTo(map);
        const tiles = L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
            maxZoom: 19,
            className: 'dm-dark-tiles',
            attribution: '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">OpenStreetMap</a> contributors',
        }).addTo(map);
        tiles.on('tileload', (event) => {
            event.tile.alt = '';
            event.tile.setAttribute('aria-hidden', 'true');
        });

        // State outlines: hover highlight, click to zoom (only while zoomed out).
        const baseStyle = { color: GOLD, weight: 0, opacity: 0, fillColor: GOLD, fillOpacity: 0 };
        const states = L.geoJSON(STATES, {
            style: baseStyle,
            onEachFeature: (f, layer) => {
                layer.on({
                    mouseover: () => {
                        if (map.getZoom() <= STATE_ZOOM_MAX) layer.setStyle({ weight: 1.5, opacity: 0.9, fillOpacity: 0.1 });
                    },
                    mouseout: () => layer.setStyle(baseStyle),
                    click: () => {
                        if (map.getZoom() <= STATE_ZOOM_MAX) {
                            setSelected(f.properties.st);
                            map.flyToBounds(f.properties.bounds, { padding: [24, 24], duration: 0.8 });
                        }
                    },
                });
            },
        }).addTo(map);
        states.bringToBack();

        // City dots.
        const z0 = map.getZoom();
        for (const c of LIVE_CITIES) {
            const m = L.circleMarker([c.lat, c.lon], {
                radius: radiusAt(c.pop, z0),
                color: '#0b0d10',
                weight: 1.2,
                fillColor: GOLD,
                fillOpacity: 0.92,
                bubblingMouseEvents: false,
            })
                .bindTooltip(`<strong>${c.name}, ${c.st}</strong><br/>Pop. ${fmt(c.pop)}`, { direction: 'top', offset: [0, -6], className: 'dm-map-tip' })
                .on('click', () => navigate(cityPath(c)))
                .on('mouseover', function over() {
                    this.setStyle({ fillColor: '#ffffff' });
                })
                .on('mouseout', function out() {
                    this.setStyle({ fillColor: GOLD });
                })
                .addTo(map);
            markersRef.current.set(c.slug, m);
        }

        // Office marker.
        if (HQ) {
            L.circleMarker([HQ.lat, HQ.lon], { radius: 14, color: '#ffffff', weight: 1.5, fill: false, interactive: false })
                .bindTooltip('HQ · North Salt Lake', { permanent: true, direction: 'right', offset: [12, 0], className: 'dm-map-hq' })
                .addTo(map);
        }

        map.on('zoomend', () => {
            const z = map.getZoom();
            for (const c of LIVE_CITIES) markersRef.current.get(c.slug)?.setRadius(radiusAt(c.pop, z));
        });

        // Leaflet measures its box once; re-measure if the layout changes (fonts, panel, rotate).
        const ro = 'ResizeObserver' in window ? new ResizeObserver(() => map.invalidateSize()) : null;
        ro?.observe(el);
        return () => {
            ro?.disconnect();
            map.remove();
            mapRef.current = null;
            markersRef.current.clear();
        };
    }, [navigate]);

    // ---------- panel actions ----------
    const showState = (st) => {
        const s = stateBySt.get(st);
        if (!s) return;
        setSelected(st);
        setQuery('');
        mapRef.current?.flyToBounds(s.bounds, { padding: [24, 24], duration: 0.8 });
    };
    const reset = () => {
        setSelected(null);
        setQuery('');
        mapRef.current?.flyToBounds(LOWER_48, { padding: [10, 10], duration: 0.8 });
    };
    const showCity = (c) => {
        const map = mapRef.current;
        if (!map) return;
        // Regional zoom: dots sit on the Census "internal point" of each city, which for oddly
        // shaped cities (Denver, with its airport arm) isn't downtown, so don't zoom to street level.
        map.flyTo([c.lat, c.lon], 9, { duration: 0.9 });
        map.once('moveend', () => markersRef.current.get(c.slug)?.openTooltip());
        elRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    };

    const q = query.trim().toLowerCase();
    const list = useMemo(() => {
        let cities = selected ? byState.get(selected) || [] : LIVE_CITIES;
        if (q) cities = LIVE_CITIES.filter((c) => `${c.name} ${c.st} ${c.state}`.toLowerCase().includes(q));
        return cities.slice().sort((a, b) => (selected && !q ? b.pop - a.pop : a.name.localeCompare(b.name)));
    }, [selected, q, byState]);
    const sel = selected ? stateBySt.get(selected) : null;

    return (
        <div className="grid grid-cols-1 overflow-hidden rounded-3xl border border-white/10 bg-[#0d0f13] lg:grid-cols-12">
            <style>{`
                .dm-dark-tiles { filter: invert(1) hue-rotate(180deg) brightness(0.9) contrast(0.92) saturate(0.55); }
                .dm-map .leaflet-container { background: #0b0d10; font-family: inherit; }
                .dm-map .leaflet-control-zoom a { background: #0d0f13; color: #fff; border-color: rgba(255,255,255,0.15); }
                .dm-map .leaflet-control-zoom a:hover { color: ${GOLD}; background: #15181d; }
                .dm-map .leaflet-control-attribution { background: rgba(11,13,16,0.75); color: rgba(255,255,255,0.6); }
                .dm-map .leaflet-control-attribution a { color: rgba(255,255,255,0.8); }
                .dm-map-tip { background: #fff; color: #0b0b0c; border: 0; border-radius: 8px; font-size: 13px; padding: 6px 9px; box-shadow: 0 6px 18px rgba(0,0,0,0.35); }
                .dm-map-hq { background: transparent; border: 0; box-shadow: none; color: #fff; font: 600 11px ui-monospace, monospace; letter-spacing: 0.08em; text-shadow: 0 0 3px #000, 0 0 6px #000; }
                .dm-map-hq::before { display: none; }
            `}</style>

            {/* ===== MAP ===== */}
            <div className="dm-map relative lg:col-span-8">
                <div ref={elRef} className="h-[420px] w-full sm:h-[520px] lg:h-[600px]" role="region" aria-label="Map of the cities with a service-area page. Scroll or pinch to zoom, drag to move." />
                {selected && (
                    <button
                        type="button"
                        onClick={reset}
                        className="absolute left-3 top-3 z-[500] rounded-full border border-white/15 bg-[#0d0f13]/95 px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-white hover:border-[#BF953F] hover:text-[#BF953F]"
                    >
                        ← All states
                    </button>
                )}
            </div>

            {/* ===== PANEL ===== */}
            <aside className="flex flex-col border-t border-white/10 lg:col-span-4 lg:h-[600px] lg:border-l lg:border-t-0">
                <div className="border-b border-white/10 p-4">
                    <label className="block">
                        <span className="sr-only">Search a city</span>
                        <input
                            type="search"
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            placeholder="Search a city…"
                            className="w-full rounded-lg border border-white/15 bg-white/[0.06] px-3.5 py-2.5 text-[15px] text-white placeholder:text-white/70 focus:border-[#BF953F] focus:outline-none"
                        />
                    </label>
                    <div className="mt-3 flex flex-wrap items-center gap-2">
                        {sel && !q ? (
                            <>
                                <span className="text-[15px] font-bold text-white">{sel.name}</span>
                                <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-white/60">{list.length} {list.length === 1 ? 'city' : 'cities'}</span>
                                <button type="button" onClick={reset} className="ml-auto font-mono text-[11px] uppercase tracking-[0.12em] text-white/65 hover:text-[#BF953F]">All states</button>
                            </>
                        ) : (
                            ['UT', 'TX', 'CA', 'FL', 'AZ', 'CO']
                                .filter((st) => byState.has(st))
                                .map((st) => (
                                    <button
                                        key={st}
                                        type="button"
                                        onClick={() => showState(st)}
                                        className="rounded-full border border-white/20 px-3 py-1 text-[13px] font-medium text-white/90 hover:border-[#BF953F] hover:text-[#BF953F]"
                                    >
                                        {stateBySt.get(st)?.name}
                                    </button>
                                ))
                        )}
                    </div>
                </div>
                <ul className="max-h-[420px] flex-1 overflow-y-auto lg:max-h-none" aria-live="polite">
                    {list.length === 0 && (
                        <li className="p-4 text-[15px] text-white/70">
                            No page for that city yet, but we work with businesses there.{' '}
                            <a href="#book" className="font-semibold text-[#BF953F] underline underline-offset-4">Book a call with Kyle</a>.
                        </li>
                    )}
                    {list.map((c) => (
                        <li key={c.slug} className="flex items-stretch border-b border-white/[0.07]">
                            <Link to={cityPath(c)} className="flex flex-1 items-baseline gap-2 px-4 py-3 text-[15px] text-white/90 transition-colors hover:bg-white/[0.04] hover:text-[#BF953F]">
                                {c.name}, {c.st}
                                <span className="font-mono text-[11px] text-white/75">{fmt(c.pop)}</span>
                            </Link>
                            <button
                                type="button"
                                onClick={() => showCity(c)}
                                aria-label={`Show ${c.name} on the map`}
                                title="Show on map"
                                className="flex w-12 items-center justify-center border-l border-white/[0.07] text-white/75 transition-colors hover:bg-white/[0.04] hover:text-[#BF953F]"
                            >
                                <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
                                    <path d="M12 2C8.1 2 5 5.1 5 9c0 5.2 7 13 7 13s7-7.8 7-13c0-3.9-3.1-7-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z" />
                                </svg>
                            </button>
                        </li>
                    ))}
                </ul>
            </aside>
        </div>
    );
}
