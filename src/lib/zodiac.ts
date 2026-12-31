import { getEntriesByCategory } from "@/content/entries";
import { CONSTELLATIONS } from "@/knowledge-graph/data/star-catalog/constellations";

// Sign names differ from the IAU constellation names in these two cases.
const skyNames: Record<string, string> = { scorpio: "scorpius", capricorn: "capricornus" };

export function zodiacSigns() {
  return getEntriesByCategory("astrology", "zodiac-signs").map((entry) => {
    const slug = skyNames[entry.slug] ?? entry.slug;
    const sky = CONSTELLATIONS.find((c) => c.slug === slug);
    if (!sky) throw new Error(`Missing constellation for ${entry.slug}`);
    const dates = entry.facts?.find((f) => f.label === "Dates")?.value;
    return {
      entry,
      sky,
      dates: dates?.replace(/^Approximately /, "").replace(/([A-Z][a-z]{2})[a-z]+/g, "$1"),
      featured: entry.slug === "aries",
    };
  });
}

export type ZodiacSign = ReturnType<typeof zodiacSigns>[number];
