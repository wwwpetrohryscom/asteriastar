"use client";

import { useState } from "react";
import Link from "next/link";
import { constellationPath, constellationStarsPath } from "@/lib/routes";

type SkyRegion = {
  slug: string;
  name: string;
  abbr: string;
  genitive: string;
  meaning?: string;
  sign?: string;
};

function normalize(text: string) {
  return text.toLowerCase().normalize("NFD").replace(/\p{M}/gu, "").trim();
}

export function ConstellationFinder({ regions }: { regions: SkyRegion[] }) {
  const [query, setQuery] = useState("");
  const q = normalize(query);
  const hits = q ? regions.filter((c) =>
    [c.name, c.abbr, c.genitive, c.meaning, c.sign].some((term) => term && normalize(term).includes(q))
  ) : [];

  return (
    <section aria-label="Constellation finder">
      <label htmlFor="find-sky" className="block font-display text-xl font-bold">Find a constellation</label>
      <input id="find-sky" type="search" value={query} onChange={(e) => setQuery(e.target.value)}
        placeholder="Name or abbreviation, e.g. Aries or Ori"
        className="mt-3 w-full rounded-lg border border-white/25 bg-white/5 px-4 py-3 text-base placeholder:text-white/60" />
      <p role="status" className="mt-2 text-sm text-faint">
        {q && (hits.length ? `${hits.length} of ${regions.length} constellations` : "No matches. Try a shorter name or a three-letter abbreviation.")}
      </p>
      {hits.length > 0 && (
        <ul className="mt-2 grid gap-x-6 md:grid-cols-2">
          {hits.map((c) => (
            <li key={c.slug} className="flex items-center justify-between gap-3 border-t border-white/15">
              <Link href={constellationPath(c.slug)} prefetch={false} className="grow py-3 font-semibold hover:underline">
                {c.name} <span className="ml-1 font-mono text-xs font-normal text-faint">{c.abbr}</span>
                {c.meaning && <span className="block text-xs font-normal text-faint">{c.meaning}</span>}
              </Link>
              <Link href={constellationStarsPath(c.slug)} prefetch={false} className="shrink-0 py-3 text-sm text-faint hover:underline">
                Stars<span className="sr-only"> in {c.name}</span> →
              </Link>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
