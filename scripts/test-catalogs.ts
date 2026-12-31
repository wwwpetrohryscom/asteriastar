import assert from "node:assert/strict";
import sitemap from "../src/app/sitemap";
import { catalogRows } from "../src/components/catalog/records";
import { defaults, filterRows } from "../src/components/catalog/filter";
import { zodiacSigns } from "@/lib/zodiac";
import { engine } from "@/platform/data-engine";
import { ROUTES, constellationPath, constellationStarsPath, deepSkyPath } from "@/lib/routes";

const pages = sitemap();
const paths = new Set(pages.map(page => new URL(page.url).pathname));
assert.equal(paths.size, pages.length, "Duplicate sitemap URLs");
assert(pages.every(p => !/[?#]/.test(p.url)));
assert(!paths.has(ROUTES.search));
assert(paths.has(ROUTES.catalogs));
const signs = zodiacSigns();
assert.equal(signs.length, 12);
assert.deepEqual(signs.filter(s => s.featured).map(s => s.entry.slug), ["aries"]);
assert.deepEqual(new Set(signs.map(s => s.sky.slug)), new Set(engine.constellations.zodiac().map(c => c.slug)));
assert(paths.has(ROUTES.zodiacSigns));
for (const { entry, sky, dates } of signs) {
  assert(dates?.includes("–"), entry.title);
  assert(paths.has(entry.path), entry.path);
  assert(paths.has(constellationPath(sky.slug)), sky.name);
  assert(paths.has(constellationStarsPath(sky.slug)), sky.name);
}
const stars = catalogRows("stars");
const galaxies = catalogRows("galaxies");
for (const rows of [stars, galaxies]) {
  const links = new Set(rows.map(r => r.href));
  assert.equal(links.size, rows.length);
  for (const href of links) assert(paths.has(href), href);
}
assert.equal(engine.star.constellations().reduce((n, c) => n + c.count, 0), engine.star.count);
for (const { def } of engine.star.constellations()) assert(paths.has(constellationStarsPath(def.slug)));
for (const q of ["Andromeda", "M31", "M 31", "Messier 31", "NGC-224"]) {
  assert.equal(filterRows(galaxies, { ...defaults, q })[0]?.href, deepSkyPath("messier-31"));
}
assert(pages.find(p => p.url.endsWith("/deep-sky/messier-31"))?.images?.length);
assert.equal(filterRows(stars, { ...defaults, q: "Sirius" })[0]?.href, "/astronomy/stars/sirius");
assert.equal(filterRows(stars, { ...defaults, q: "HIP71683" })[0]?.href, "/stars/rigil-kentaurus");
const matches = filterRows(stars, { ...defaults, type: "Red giant", constellation: "Orion", order: "distance" });
assert(matches.length > 1);
assert(matches.every((r, i) => r.constellation === "Orion" && r.type === "Red giant" &&
  (!i || (matches[i-1].distance ?? Infinity) <= (r.distance ?? Infinity))));
console.log(`Verified ${stars.length} star and ${galaxies.length} galaxy links across ${paths.size} sitemap URLs.`);
