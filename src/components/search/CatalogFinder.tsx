"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { defaults, filterRows, pageSize, type Catalog, type RecordRow } from "@/components/catalog/filter";

const field = "h-12 w-full min-w-0 rounded-lg border border-white/20 bg-[var(--field-bg)] px-3 text-sm text-white hover:border-white/40";

export function CatalogFinder({ kind, initial, total }: { kind: Catalog; initial: RecordRow[]; total: number }) {
  const [rows, setRows] = useState(initial);
  const [failed, setFailed] = useState(false);
  const [filters, setFilters] = useState(defaults);
  const [limit, setLimit] = useState(pageSize);
  const stars = kind === "stars";

  // Keep the HTML small. Each hub has real links before hydration, including
  // a complete static directory below the finder, independent of this request.
  useEffect(() => {
    const controller = new AbortController();
    fetch(kind === "stars" ? "/catalogs/stars.json" : "/catalogs/galaxies.json", {
      signal: controller.signal, mode: "same-origin", credentials: "omit",
    })
      .then(async response => {
        if (!response.ok) throw new Error("Cannot load catalog");
        const data: RecordRow[] = await response.json();
        if (!Array.isArray(data) || !data.length) throw new Error("Empty catalog");
        if (!controller.signal.aborted) setRows(data);
      })
      .catch(() => { if (!controller.signal.aborted) setFailed(true); });
    return () => controller.abort();
  }, [kind]);

  // Fragment state keeps filtered views shareable without crawlable query permutations.
  useEffect(() => {
    function restore() {
      const params = new URLSearchParams(location.hash.slice(1));
      setFilters({
        q: params.get("q") || "", type: params.get("type") || "",
        constellation: params.get("constellation") || "", order: params.get("order") || "",
      });
      setLimit(Math.min(total, Math.max(pageSize, Number(params.get("limit")) || pageSize)));
    }
    restore();
    window.addEventListener("hashchange", restore);
    return () => window.removeEventListener("hashchange", restore);
  }, [total]);

  function update(change: Partial<typeof defaults>, count = pageSize) {
    const next = { ...filters, ...change };
    setFilters(next);
    setLimit(count);
    const params = new URLSearchParams();
    for (const [k,v] of Object.entries(next)) if (v) params.set(k, v);
    if (count > pageSize) params.set("limit", String(count));
    history.replaceState(history.state, "", location.pathname + location.search + (params.size ? "#" + params : ""));
  }

  const types = useMemo(() => Array.from(new Set(rows.map(r => r.type))).sort(), [rows]);
  const constellations = useMemo(() => Array.from(new Set(rows.map(r => r.constellation).filter(Boolean))).sort(), [rows]);
  const hits = useMemo(() => filterRows(rows, filters), [rows, filters]);
  const loading = !failed && rows === initial;
  const number = (n: number) => n.toLocaleString("en-US");

  return (
    <section aria-label="Object finder">
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-[2fr_1fr_1fr_1fr]">
        <label className="relative col-span-2 min-w-0 lg:col-span-1">
          <span className="sr-only">Search {kind}</span>
          <svg aria-hidden="true" className="absolute left-4 top-4" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/></svg>
          <input type="search" value={filters.q} onChange={e => update({ q: e.target.value })}
            placeholder={stars ? "Sirius, Orion, HIP 71683…" : "Andromeda, M31, NGC 224…"}
            className={field + " pl-11 placeholder:text-white/60"} />
        </label>
        <select className={field} aria-label="Object type" value={filters.type} onChange={e => update({ type: e.target.value })}>
          <option value="">All types</option>
          {types.map(t => <option key={t}>{t}</option>)}
        </select>
        <select className={field} aria-label="Constellation" value={filters.constellation} onChange={e => update({ constellation: e.target.value })}>
          <option value="">All constellations</option>
          {constellations.map(c => <option key={c}>{c}</option>)}
        </select>
        <select className={field + " col-span-2 sm:col-span-1"} aria-label="Sort results" value={filters.order} onChange={e => update({ order: e.target.value })}>
          <option value="">Best match</option>
          <option value="name">Name A–Z</option>
          <option value="magnitude">Brightest first</option>
          {stars ? <option value="distance">Nearest first</option> : <option value="size">Largest on sky</option>}
        </select>
      </div>
      <div className="flex min-h-14 items-center justify-between gap-2 text-sm text-faint">
        <p role="status">{failed ? "Full search unavailable. Browse the links below." : loading ? "Loading catalog…" :
          `Showing ${number(Math.min(limit, hits.length))} of ${number(hits.length)} ${hits.length === 1 ? (stars ? "star" : "galaxy") : kind}`}</p>
        {Object.values(filters).some(Boolean) && <button className="shrink-0 py-3 underline underline-offset-4" onClick={() => update(defaults)}>Reset filters</button>}
      </div>
      {!hits.length && !loading && <p className="rounded-lg border border-white/15 p-5">No matches. Try a shorter name or remove a filter.</p>}
      <ul className="grid gap-x-6 sm:grid-cols-2 lg:grid-cols-3">
        {hits.slice(0, limit).map(r => (
          <li key={r.href} className="min-w-0 border-t border-white/15">
            <Link href={r.href} prefetch={false} className="group flex h-full items-center justify-between gap-3 py-4 hover:bg-white/5">
              <div className="min-w-0">
                <h3 className="text-lg font-semibold group-hover:underline">{r.name}</h3>
                <p className="mt-1 text-sm text-faint">{[r.type, r.constellation].filter(Boolean).join(" · ")}</p>
                <p className="mt-1 text-xs text-white/65">
                  {[r.aliases.find(a => a !== r.name && !a.startsWith("messier-")),
                    r.magnitude != null && `Mag ${r.magnitude}`,
                    r.distance != null && `${number(r.distance)} ly`,
                    r.size != null && `${r.size}′`].filter(Boolean).join("  ·  ")}
                </p>
              </div>
              <span aria-hidden className="pr-2 text-xl text-white/60 group-hover:text-white">↗</span>
            </Link>
          </li>
        ))}
      </ul>
      {hits.length > limit && <button onClick={() => update({}, limit + 24)} className="mt-3 rounded-lg border border-white/25 px-5 py-3 text-sm hover:bg-white/10">Show more {kind} ↓</button>}
      <p className="mt-4 max-w-3xl text-sm leading-relaxed text-faint">
        Lower magnitudes mean brighter objects. {stars ? "Distances are in light-years (ly)." : "Apparent sizes are in arcminutes (′)."} Objects without a measurement appear last when sorting by it.
      </p>
    </section>
  );
}
