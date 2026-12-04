import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import MAP from '@/data/service-areas-map.json';
import { LIVE_CITIES, HQ, cityPath, fmt } from '@/lib/service-areas';

// Interactive U.S. map for /service-areas (Tyler, 3 Dec 2026: "make the map so they zoom in and
// select a certain area"). Click a state (or pick one from the list) to zoom to it and list its
// cities; +/− and drag to explore; Reset to see the whole country. Shapes and city positions are
// pre-projected (Albers USA, 975×610) by scripts/data/build-service-areas.mjs.

const W = MAP.width;
const H = MAP.height;
const FULL = [0, 0, W, H];
const GOLD = '#BF953F';
const MIN_W = 60; // most zoomed-in: ~16x

const radius = (pop) => Math.max(2.6, Math.min(9, Math.sqrt(pop) / 140));
const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);

// `ar` = the map box's width/height: W/H on desktop, square on phones so a zoomed state fills the
// screen instead of a thin strip.
const MOBILE_AR = 1;
function fullFor(ar) {
    return ar >= W / H ? FULL : [0, (H - W / ar) / 2, W, W / ar];
}

function fitBox([x0, y0, x1, y1], ar, padRatio = 0.18) {
    const pad = Math.max(x1 - x0, y1 - y0) * padRatio;
    let w = x1 - x0 + pad * 2;
    let h = y1 - y0 + pad * 2;
    if (w / h > ar) h = w / ar;
    else w = h * ar;
    if (w < MIN_W * 1.6) {
        w = MIN_W * 1.6;
        h = w / ar;
    }
    const cx = (x0 + x1) / 2;
    const cy = (y0 + y1) / 2;
    return [cx - w / 2, cy - h / 2, w, h];
}

export default function InteractiveMap() {
    const navigate = useNavigate();
    const svgRef = useRef(null);
    const boxRef = useRef(null);
    const [ar, setAr] = useState(W / H);
    const arRef = useRef(W / H);
    const [view, setView] = useState(FULL);
    const viewRef = useRef(FULL);
    const anim = useRef(0);
    const drag = useRef(null);
    const [selected, setSelected] = useState(null);
    const [hoverSt, setHoverSt] = useState(null);
    const [hoverCity, setHoverCity] = useState(null);

    const byState = useMemo(() => {
        const m = new Map();
        for (const c of LIVE_CITIES) {
            if (!m.has(c.st)) m.set(c.st, []);
            m.get(c.st).push(c);
        }
        return m;
    }, []);
    const shapes = MAP.stateShapes;
    const shapeBySt = useMemo(() => new Map(shapes.map((s) => [s.st, s])), [shapes]);
    const liveStates = useMemo(
        () => shapes.filter((s) => byState.has(s.st)).sort((a, b) => a.name.localeCompare(b.name)),
        [shapes, byState],
    );
    const dots = useMemo(() => LIVE_CITIES.filter((c) => c.x != null).slice().sort((a, b) => b.pop - a.pop), []);

    const apply = (v) => {
        viewRef.current = v;
        setView(v);
    };

    const animateTo = useCallback((target, ms = 550) => {
        cancelAnimationFrame(anim.current);
        const from = viewRef.current;
        const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
        if (reduce) {
            apply(target);
            return;
        }
        const t0 = performance.now();
        const step = (now) => {
            const t = Math.min(1, (now - t0) / ms);
            const k = ease(t);
            apply(from.map((f, i) => f + (target[i] - f) * k));
            if (t < 1) anim.current = requestAnimationFrame(step);
        };
        anim.current = requestAnimationFrame(step);
    }, []);

    useEffect(() => () => cancelAnimationFrame(anim.current), []);

    const selectedRef = useRef(null);
    useEffect(() => {
        selectedRef.current = selected;
    }, [selected]);

    // Square map on narrow screens; re-fit the current view when the shape changes.
    useEffect(() => {
        const el = boxRef.current;
        if (!el || !('ResizeObserver' in window)) return undefined;
        const ro = new ResizeObserver(([entry]) => {
            const next = entry.contentRect.width < 640 ? MOBILE_AR : W / H;
            if (next === arRef.current) return;
            arRef.current = next;
            setAr(next);
            cancelAnimationFrame(anim.current);
            const s = selectedRef.current && shapeBySt.get(selectedRef.current);
            apply(s ? fitBox(s.bbox, next) : fullFor(next));
        });
        ro.observe(el);
        return () => ro.disconnect();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const selectState = useCallback(
        (st) => {
            const s = shapeBySt.get(st);
            if (!s) return;
            setSelected(st);
            animateTo(fitBox(s.bbox, arRef.current));
        },
        [shapeBySt, animateTo],
    );

    const reset = () => {
        setSelected(null);
        animateTo(fullFor(arRef.current));
    };

    const zoomBy = (f) => {
        const [x, y, w, h] = viewRef.current;
        const nw = Math.min(W, Math.max(MIN_W, w / f));
        const nh = nw / arRef.current;
        const cx = x + w / 2;
        const cy = y + h / 2;
        animateTo(nw >= W ? fullFor(arRef.current) : [cx - nw / 2, cy - nh / 2, nw, nh], 300);
    };

    // Drag to pan (only once zoomed in). A drag of more than a few pixels doesn't count as a click.
    const onPointerDown = (e) => {
        if (viewRef.current[2] >= W - 1) return;
        drag.current = { x: e.clientX, y: e.clientY, view: viewRef.current, moved: false, id: e.pointerId };
    };
    const onPointerMove = (e) => {
        const d = drag.current;
        if (!d) return;
        const dx = e.clientX - d.x;
        const dy = e.clientY - d.y;
        if (!d.moved && Math.hypot(dx, dy) < 5) return;
        if (!d.moved) {
            d.moved = true;
            svgRef.current?.setPointerCapture?.(d.id);
            cancelAnimationFrame(anim.current);
        }
        const rect = svgRef.current.getBoundingClientRect();
        const k = d.view[2] / rect.width;
        const [x, y, w, h] = d.view;
        apply([Math.min(W - w * 0.3, Math.max(-w * 0.7, x - dx * k)), Math.min(H - h * 0.3, Math.max(-h * 0.7, y - dy * k)), w, h]);
    };
    const endDrag = () => {
        const d = drag.current;
        drag.current = null;
        if (d?.moved) {
            // swallow the click that follows a drag
            const stop = (ev) => {
                ev.stopPropagation();
                ev.preventDefault();
            };
            window.addEventListener('click', stop, { capture: true, once: true });
            setTimeout(() => window.removeEventListener('click', stop, { capture: true }), 0);
        }
    };

    const scale = W / view[2];
    const zoomed = scale > 1.05;
    const dotR = (c) => radius(c.pop) / scale ** 0.75;
    const inView = (c) => c.x >= view[0] && c.x <= view[0] + view[2] && c.y >= view[1] && c.y <= view[1] + view[3];
    // City labels once zoomed: largest cities first, skipping any label that would overlap one
    // already placed, so clusters like the Wasatch Front stay readable and fill in as you zoom.
    const labelled = useMemo(() => {
        if (scale < 2.5) return [];
        const fs = 12 / scale;
        const placed = [];
        const out = [];
        const pool = dots
            .filter(inView)
            .filter((c) => !selected || c.st === selected || scale >= 5)
            .slice()
            .sort((a, b) => b.pop - a.pop);
        for (const c of pool) {
            const x0 = c.x + dotR(c) + 3 / scale;
            const box = [x0 - 1 / scale, c.y - fs * 0.8, x0 + c.name.length * fs * 0.56, c.y + fs * 0.45];
            const hit = placed.some((b) => box[0] < b[2] && box[2] > b[0] && box[1] < b[3] && box[3] > b[1]);
            if (hit) continue;
            placed.push(box);
            out.push(c);
            if (out.length >= 40) break;
        }
        return out;
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [scale, view, selected, dots]);

    const sel = selected ? shapeBySt.get(selected) : null;
    const selCities = selected ? byState.get(selected) || [] : [];

    return (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* ===== MAP ===== */}
            <div className="lg:col-span-8">
                <div ref={boxRef} className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.02]">
                    <svg
                        ref={svgRef}
                        viewBox={view.map((n) => n.toFixed(2)).join(' ')}
                        className={`block h-auto w-full select-none ${zoomed ? 'cursor-grab active:cursor-grabbing' : ''}`}
                        style={{ touchAction: zoomed ? 'none' : 'pan-y', aspectRatio: `${ar}` }}
                        role="img"
                        aria-labelledby="sa-map-title"
                        onPointerDown={onPointerDown}
                        onPointerMove={onPointerMove}
                        onPointerUp={endDrag}
                        onPointerCancel={endDrag}
                        onMouseLeave={() => setHoverSt(null)}
                    >
                        <title id="sa-map-title">
                            Interactive map of the {LIVE_CITIES.length} U.S. cities with a Disruptors Media service-area page. Select a state to zoom in.
                        </title>
                        {shapes.map((s) => {
                            const has = byState.has(s.st);
                            const isSel = s.st === selected;
                            const fill = isSel ? 'rgba(191,149,63,0.16)' : hoverSt === s.st ? 'rgba(255,255,255,0.10)' : has ? 'rgba(255,255,255,0.055)' : 'rgba(255,255,255,0.02)';
                            return (
                                <path
                                    key={s.st}
                                    d={s.d}
                                    fill={fill}
                                    stroke={isSel ? GOLD : 'rgba(255,255,255,0.26)'}
                                    strokeWidth={(isSel ? 1.4 : 0.7) / scale}
                                    strokeLinejoin="round"
                                    className="cursor-pointer transition-[fill] duration-150"
                                    onMouseEnter={() => setHoverSt(s.st)}
                                    onClick={() => selectState(s.st)}
                                >
                                    <title>{s.name}</title>
                                </path>
                            );
                        })}
                        {dots.map((c) => {
                            const active = hoverCity === c;
                            return (
                                <a
                                    key={c.slug}
                                    href={cityPath(c)}
                                    onClick={(e) => {
                                        e.preventDefault();
                                        e.stopPropagation();
                                        navigate(cityPath(c));
                                    }}
                                    onMouseEnter={() => setHoverCity(c)}
                                    onMouseLeave={() => setHoverCity((h) => (h === c ? null : h))}
                                    onFocus={() => setHoverCity(c)}
                                    onBlur={() => setHoverCity(null)}
                                    aria-label={`${c.name}, ${c.st}`}
                                >
                                    <circle
                                        cx={c.x}
                                        cy={c.y}
                                        r={dotR(c) * (active ? 1.35 : 1)}
                                        fill={active ? '#ffffff' : GOLD}
                                        fillOpacity={active ? 1 : 0.82}
                                        stroke="#080a0d"
                                        strokeWidth={0.8 / scale}
                                        className="cursor-pointer"
                                    />
                                </a>
                            );
                        })}
                        {labelled.map((c) => (
                            <text
                                key={`l-${c.slug}`}
                                x={c.x + (dotR(c) + 3 / scale)}
                                y={c.y + 4 / scale}
                                fontSize={12 / scale}
                                fontWeight="600"
                                fill="#ffffff"
                                stroke="#080a0d"
                                strokeWidth={3 / scale}
                                paintOrder="stroke"
                                pointerEvents="none"
                            >
                                {c.name}
                            </text>
                        ))}
                        {HQ && (
                            <g pointerEvents="none">
                                <circle cx={HQ.x} cy={HQ.y} r={12 / scale ** 0.75} fill="none" stroke="#ffffff" strokeOpacity="0.9" strokeWidth={1.3 / scale} />
                                {scale < 2.5 && (
                                    <text x={HQ.x + 16 / scale} y={HQ.y - 11 / scale} fill="#ffffff" fontSize={11 / scale} fontFamily="ui-monospace, monospace" letterSpacing={1 / scale} stroke="#080a0d" strokeWidth={3 / scale} paintOrder="stroke">
                                        HQ · NORTH SALT LAKE
                                    </text>
                                )}
                            </g>
                        )}
                        {hoverCity && (
                            <g pointerEvents="none">
                                <rect
                                    x={hoverCity.x + 8 / scale}
                                    y={hoverCity.y - 32 / scale}
                                    width={196 / scale}
                                    height={24 / scale}
                                    rx={6 / scale}
                                    fill="#ffffff"
                                />
                                <text x={hoverCity.x + 16 / scale} y={hoverCity.y - 15.5 / scale} fill="#0b0b0c" fontSize={12.5 / scale} fontWeight="700">
                                    {hoverCity.name}, {hoverCity.st} · {fmt(hoverCity.pop)}
                                </text>
                            </g>
                        )}
                    </svg>

                    {/* Controls */}
                    <div className="absolute right-3 top-3 flex flex-col gap-1.5">
                        <button type="button" onClick={() => zoomBy(1.8)} aria-label="Zoom in" className="h-9 w-9 rounded-lg border border-white/15 bg-[#0d0f13]/90 text-lg font-bold text-white hover:border-[#BF953F] hover:text-[#BF953F]">+</button>
                        <button type="button" onClick={() => zoomBy(1 / 1.8)} aria-label="Zoom out" className="h-9 w-9 rounded-lg border border-white/15 bg-[#0d0f13]/90 text-lg font-bold text-white hover:border-[#BF953F] hover:text-[#BF953F]">−</button>
                    </div>
                    {(zoomed || selected) && (
                        <button
                            type="button"
                            onClick={reset}
                            className="absolute left-3 top-3 rounded-full border border-white/15 bg-[#0d0f13]/90 px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-white hover:border-[#BF953F] hover:text-[#BF953F]"
                        >
                            ← All states
                        </button>
                    )}
                    <p className="pointer-events-none absolute bottom-3 left-4 hidden font-mono text-[10.5px] uppercase tracking-[0.12em] text-white/55 sm:block">
                        {zoomed ? 'Drag to move · click a city to open its page' : 'Click a state to zoom in'}
                    </p>
                </div>
                <label className="mt-4 flex items-center gap-3">
                    <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-white/60">Jump to a state</span>
                    <select
                        value={selected || ''}
                        onChange={(e) => (e.target.value ? selectState(e.target.value) : reset())}
                        className="min-w-0 flex-1 rounded-lg border border-white/15 bg-[#0d0f13] px-3 py-2 text-[15px] text-white focus:border-[#BF953F] focus:outline-none sm:max-w-xs"
                    >
                        <option value="">All states</option>
                        {liveStates.map((s) => (
                            <option key={s.st} value={s.st}>
                                {s.name} ({byState.get(s.st).length})
                            </option>
                        ))}
                    </select>
                </label>
            </div>

            {/* ===== PANEL ===== */}
            <aside className="lg:col-span-4" aria-live="polite">
                <div className="h-full rounded-3xl border border-white/10 bg-[#0d0f13] p-6">
                    {sel ? (
                        <>
                            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#BF953F]">Selected state</span>
                            <h3 className="mt-2 text-[28px] font-bold leading-tight tracking-tight text-white">{sel.name}</h3>
                            {selCities.length > 0 ? (
                                <>
                                    <p className="mt-2 text-[15px] text-white/75">
                                        {selCities.length} {selCities.length === 1 ? 'city' : 'cities'} with a page. Pick one to see its local market figures.
                                    </p>
                                    <ul className="mt-5 flex max-h-[360px] flex-wrap gap-2 overflow-y-auto pr-1">
                                        {selCities.map((c) => (
                                            <li key={c.slug}>
                                                <Link
                                                    to={cityPath(c)}
                                                    onMouseEnter={() => setHoverCity(c)}
                                                    onMouseLeave={() => setHoverCity(null)}
                                                    className="inline-flex rounded-full border border-white/20 bg-white/[0.04] px-3.5 py-1.5 text-[14.5px] font-medium text-white transition-colors hover:border-[#BF953F] hover:text-[#BF953F]"
                                                >
                                                    {c.name}
                                                </Link>
                                            </li>
                                        ))}
                                    </ul>
                                </>
                            ) : (
                                <p className="mt-3 text-[15px] leading-relaxed text-white/75">
                                    We don&rsquo;t have city pages in {sel.name} yet, but we work with businesses there remotely.{' '}
                                    <a href="#book" className="font-semibold text-[#BF953F] underline underline-offset-4">Book a call with Kyle</a>.
                                </p>
                            )}
                            <button type="button" onClick={reset} className="mt-6 font-mono text-[11px] uppercase tracking-[0.14em] text-white/60 hover:text-[#BF953F]">
                                ← Back to all states
                            </button>
                        </>
                    ) : (
                        <>
                            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#BF953F]">Explore the map</span>
                            <h3 className="mt-2 text-[26px] font-bold leading-tight tracking-tight text-white">Select a state to zoom in.</h3>
                            <p className="mt-3 text-[15px] leading-relaxed text-white/75">
                                {LIVE_CITIES.length} cities across {liveStates.length} states, run from our office in North Salt Lake, Utah. Circle size shows each city&rsquo;s population.
                            </p>
                            <div className="mt-5 flex flex-wrap gap-2">
                                {['UT', 'TX', 'CA', 'FL', 'AZ', 'CO']
                                    .filter((st) => byState.has(st))
                                    .map((st) => (
                                        <button
                                            key={st}
                                            type="button"
                                            onClick={() => selectState(st)}
                                            className="rounded-full border border-white/20 bg-white/[0.04] px-3.5 py-1.5 text-[14.5px] font-medium text-white hover:border-[#BF953F] hover:text-[#BF953F]"
                                        >
                                            {shapeBySt.get(st)?.name}
                                        </button>
                                    ))}
                            </div>
                        </>
                    )}
                </div>
            </aside>
        </div>
    );
}
