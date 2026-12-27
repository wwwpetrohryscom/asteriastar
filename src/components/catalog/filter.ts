import { foldId } from "@/lib/search/match";

export type Catalog = "stars" | "galaxies";
export type RecordRow = {
  name: string;
  href: string;
  type: string;
  aliases: string[];
  constellation?: string;
  magnitude?: number;
  distance?: number;
  size?: number;
};

export const defaults = { q: "", type: "", constellation: "", order: "" };
export const pageSize = 12;

export function filterRows(rows: RecordRow[], filters: typeof defaults) {
  const { type, constellation, order } = filters;
  const query = foldId(filters.q);
  const hits = rows.filter(r =>
    (!type || r.type === type) &&
    (!constellation || r.constellation === constellation) &&
    (!query || [r.name, ...r.aliases, r.constellation ?? ""].some(value => foldId(value).includes(query)))
  );
  if (order === "name") return hits.sort((a,b) => a.name.localeCompare(b.name, "en", {numeric: true}));
  if (order === "distance" || order === "magnitude" || order === "size") {
    const direction = order === "size" ? -1 : 1;
    const value = (r: RecordRow) => r[order] == null ? Infinity : direction * r[order];
    return hits.sort((a,b) => value(a) - value(b));
  }
  if (query) {
    const rank = (r: RecordRow) => [r.name, ...r.aliases].some(v => foldId(v) === query) ? 0
      : foldId(r.name).startsWith(query) ? 1 : 2;
    hits.sort((a,b) => rank(a) - rank(b));
  }
  return hits;
}
