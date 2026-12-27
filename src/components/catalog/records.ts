import { entities, entityGraphPath, getScienceRelations } from "@/knowledge-graph";
import { CONSTELLATIONS } from "@/knowledge-graph/data/star-catalog/constellations";
import { STAR_CATEGORY_LABELS } from "@/knowledge-graph/data/star-catalog/types";
import { starCatalogNumbers } from "@/knowledge-graph/data/star-catalog";
import { deepSkyClassLabel } from "@/knowledge-graph/data/deep-sky-catalog";
import { engine } from "@/platform/data-engine";
import { deepSkyPath, starPath } from "@/lib/routes";
import type { Catalog, RecordRow } from "./filter";

const sky = new Map(CONSTELLATIONS.map(c => ["constellation:" + c.slug, c.name]));

// The ingestion jobs deliberately skip curated stars. Keep their primary
// URLs and only show measurements actually present in the source catalog.
export function catalogRows(kind: Catalog): RecordRow[] {
  const stars = kind === "stars";
  const objects = stars ? engine.star.all() : engine.deepSky.byType("galaxy");
  const covered = new Set(objects.flatMap(r => [r.id, (stars ? "star:" : "galaxy:") + r.slug]));
  const profiles: RecordRow[] = entities
    .filter(e => e.type === (stars ? "star" : "galaxy") && !covered.has(e.id) && (stars || !engine.deepSky.get(e.id)))
    .map(e => {
      const area = getScienceRelations(e.id).find(r => r.from === e.id && sky.has(r.to));
      return {
        name: e.name, href: e.entryPath ?? entityGraphPath(e),
        constellation: area && sky.get(area.to), type: "Editorial profile",
        aliases: e.aliases ?? [],
      };
    });
  const measured: RecordRow[] = objects.map(r => {
    const common = {
      name: r.name, constellation: sky.get(r.constellation), magnitude: r.apparentMagnitude,
    };
    if ("entityType" in r) {
      return {
        ...common, href: deepSkyPath(r.slug), type: deepSkyClassLabel(r),
        aliases: [...Object.values(r.ids), r.slug], size: r.sizeMajorArcmin,
      };
    }
    return {
      ...common, href: starPath(r.slug), type: r.category ? STAR_CATEGORY_LABELS[r.category] : "Unclassified",
      aliases: [...starCatalogNumbers(r), r.scientificName, r.variableDesignation].filter((v): v is string => !!v),
      distance: r.distanceLy,
    };
  });
  const featured = stars
    ? ["Sirius", "Betelgeuse", "Vega", "Polaris", "Proxima Centauri", "The Sun"]
    : ["Andromeda Galaxy", "Whirlpool Galaxy", "The Milky Way", "Triangulum Galaxy", "Sombrero Galaxy", "Large Magellanic Cloud"];
  const rank = (r: RecordRow) => {
    const i = featured.indexOf(r.name);
    return i < 0 ? featured.length : i;
  };
  return [...measured, ...profiles].sort((a,b) => rank(a) - rank(b));
}
