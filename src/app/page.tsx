import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { SectionGrid } from "@/components/sections/SectionGrid";
import { CTASection } from "@/components/sections/CTASection";
import { Container } from "@/components/ui/Container";
import { CatalogCards } from "@/components/catalog/CatalogCards";
import { HeroSearch } from "@/components/site/HeroSearch";
import { KnowledgeGraphPreview } from "@/components/graph/KnowledgeGraphPreview";
import { GoogleFavorites } from "@/components/home/GoogleFavorites";
import { PhotoOfDay } from "@/components/home/PhotoOfDay";
import { JournalLatest } from "@/components/home/JournalLatest";
import { getAllSections } from "@/lib/content/registry";
import { getHeroImageForEntity } from "@/lib/media/registry";
import { IMAGE_LICENSE_LABELS } from "@/lib/media/types";
import { deepSkyPath, sectionPath, ROUTES } from "@/lib/routes";

/*
 * Regenerate daily so the Astronomy Photo of the Day advances automatically.
 *
 * The effective period is shorter than this. The Journal feed fetched by <JournalLatest /> sets its
 * own, lower revalidate, and Next takes the LOWEST across the route — so the homepage actually
 * regenerates on the feed's schedule (see JOURNAL_FEED_REVALIDATE_SECONDS). That is intended: it is
 * how a newly published article appears here without this project rebuilding. This number stays as
 * the ceiling, and as the answer to "how stale can the rest of the page get".
 */
export const revalidate = 86400;

function pic(entityId: string) {
  const h = getHeroImageForEntity(entityId);
  return h?.url ? { url: h.url, alt: h.alt, blurDataURL: h.blurDataURL, title: h.title, credit: h.credit, license: h.license } : null;
}

function licenseShort(license?: string) {
  return license ? IMAGE_LICENSE_LABELS[license as keyof typeof IMAGE_LICENSE_LABELS] ?? license : "";
}

/** Section header kicker with the NASA-red accent rule. */
function Kicker({ children }: { children: ReactNode }) {
  return (
    <p className="flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-nasa">
      <span aria-hidden className="inline-block h-3 w-1 rounded-full bg-nasa-red" />
      {children}
    </p>
  );
}

// Featured image cards.
const FEATURED = [
  { id: "galaxy:andromeda-galaxy", href: deepSkyPath("messier-31"), cat: "Galaxy", blurb: "The nearest large spiral to the Milky Way, imaged across the spectrum." },
  { id: "nebula:crab-nebula", href: "/explore/entity/nebula/crab-nebula", cat: "Supernova remnant", blurb: "The expanding wreck of a star seen exploding in 1054 CE." },
  { id: "planet:jupiter", href: "/solar-system/jupiter", cat: "Planet", blurb: "The Solar System's largest world and its centuries-old storm." },
  { id: "space_telescope:james-webb-space-telescope", href: "/astronomy/space-telescopes/james-webb-space-telescope", cat: "Space telescope", blurb: "Infrared eyes on the earliest galaxies and forming stars." },
] as const;

const HUB_IMAGE: Record<string, string> = {
  astronomy: "galaxy:whirlpool-galaxy",
  "sky-guide": "moon:the-moon",
  astrology: "constellation:orion",
  calculators: "star:sun",
  encyclopedia: "space_mission:apollo-11",
  observatory: "space_telescope:hubble-space-telescope",
  guides: "nebula:eagle-nebula",
};

export default function HomePage() {
  const sections = getAllSections();

  const hero = pic("galaxy:andromeda-galaxy");

  const hubCards = sections.map((section) => {
    const img = HUB_IMAGE[section.slug] ? pic(HUB_IMAGE[section.slug]) : null;
    return {
      title: section.name,
      description: section.tagline,
      href: sectionPath(section),
      accent: section.accent,
      eyebrow: `${section.categories.length} topics`,
      image: img ? { url: img.url, alt: img.alt, blurDataURL: img.blurDataURL } : undefined,
    };
  });

  return (
    <>
      <section className="sky-intro relative isolate overflow-hidden border-b border-white/10 bg-bg">
        {hero && (
          <div className="sky-image absolute inset-y-0 right-0 -z-10 w-full sm:w-[78%] lg:w-[67%]">
            <Image src={hero.url} alt={hero.alt} fill preload sizes="(min-width:1024px) 67vw, 100vw" className="object-cover" />
            <div className="absolute inset-0 bg-linear-to-r from-black via-black/10 to-transparent" />
            <div className="absolute inset-0 bg-linear-to-t from-black via-black/55 to-transparent sm:via-transparent" />
          </div>
        )}
        <Container className="relative pt-24 pb-16 sm:py-20 lg:py-24">
          <Kicker>Interactive sky atlas</Kicker>
          <h1 className="mt-4 max-w-2xl text-[clamp(3.2rem,6.6vw,6.25rem)] leading-[0.98] font-bold tracking-[-0.045em]">
            Explore the<br /><span>night sky</span>
          </h1>
          <p className="mt-5 max-w-md text-base leading-relaxed text-white/85 sm:text-lg">
            Find a star, trace a constellation or see how a distant galaxy looks through a telescope.
          </p>
          <div className="mt-7 max-w-lg"><HeroSearch /></div>
          <div className="mt-4 flex flex-wrap items-center gap-x-4 text-sm">
            <span className="text-faint">Try</span>
            {[
              ["Sirius", "/astronomy/stars/sirius"],
              ["Andromeda", deepSkyPath("messier-31")],
              ["Orion", "/constellations/orion"],
            ].map(([label, href]) => (
              <Link key={href} href={href} className="py-1 underline decoration-white/40 underline-offset-4 hover:decoration-white">{label}</Link>
            ))}
          </div>
          <GoogleFavorites />
          {hero && <Link href={deepSkyPath("messier-31")} className="sky-credit absolute right-5 bottom-4 text-xs text-faint hover:underline sm:right-8 sm:bottom-7 sm:text-right">
            M31 · Andromeda Galaxy ↗
            <span className="mt-1 hidden text-[11px] text-white/65 sm:block">{hero.credit}</span>
          </Link>}
        </Container>
      </section>
      <Container className="mt-9">
        <div className="mb-5 flex items-center justify-between gap-3">
          <h2 className="text-xl font-bold min-[360px]:text-2xl sm:text-3xl">Browse catalogs</h2>
          <Link href={ROUTES.catalogs} className="shrink-0 py-2 text-sm text-faint hover:underline">All catalogs →</Link>
        </div>
        <CatalogCards />
        <div className="mt-5 flex flex-wrap gap-x-6 text-sm">
          {[[ROUTES.constellations, "Constellations"], [ROUTES.exoplanets, "Exoplanets"], [ROUTES.deepSky, "Deep sky"], [ROUTES.skyAtlas, "Sky atlas"], [ROUTES.learn, "Learning paths"], [ROUTES.gallery, "Image gallery"]].map(([href, label]) => (
            <Link key={href} href={href} className="py-2 text-faint hover:underline">{label} →</Link>
          ))}
        </div>
      </Container>

      {/* ── Featured observations ── */}
      <Container className="mt-16">
        <div className="mb-6 flex items-end justify-between gap-4">
          <div>
            <Kicker>Featured</Kicker>
            <h2 className="mt-1 font-display text-2xl font-bold text-fg sm:text-3xl">Featured observations</h2>
          </div>
          <Link href={ROUTES.gallery} className="hidden shrink-0 text-sm text-muted transition hover:text-fg sm:block">Browse the gallery →</Link>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {FEATURED.map((f) => {
            const img = pic(f.id);
            if (!img) return null;
            return (
              <Link key={f.id} href={f.href} className="featured-card group flex flex-col overflow-hidden rounded-lg border border-silver/12 bg-bg-elevated/80 shadow-[0_16px_60px_rgba(0,0,0,0.22)] transition duration-300 hover:-translate-y-0.5 hover:border-nasa/50">
                <div className="relative aspect-[16/11] overflow-hidden bg-black">
                  <Image src={img.url} alt={img.alt} fill sizes="(min-width: 1280px) 24vw, (min-width: 640px) 50vw, 100vw" placeholder={img.blurDataURL ? "blur" : "empty"} blurDataURL={img.blurDataURL} className="object-cover transition duration-700 group-hover:scale-[1.04]" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                  <span className="absolute left-3 top-3 rounded-full border border-nasa-red/50 on-photo bg-black/55 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-white backdrop-blur-md">{f.cat}</span>
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="font-display text-lg font-semibold text-fg">{img.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{f.blurb}</p>
                  <p className="mt-4 text-[11px] leading-relaxed text-faint">{img.credit} · {licenseShort(img.license)}</p>
                </div>
              </Link>
            );
          })}
        </div>
      </Container>

      {/* ── Knowledge hubs ── */}
      <Container className="mt-20">
        <div className="mb-6">
          <Kicker>Explore the platform</Kicker>
          <h2 className="mt-1 font-display text-2xl font-bold text-fg sm:text-3xl">Explore by subject</h2>
          <p className="mt-2 max-w-2xl text-muted">From physical astronomy and observing to reference, calculators, and the cultural history of the sky.</p>
        </div>
        <SectionGrid items={hubCards} columns={3} />
      </Container>

      {/* ── Astronomy Photo of the Day (changes daily) ── */}
      <Container className="mt-20">
        <PhotoOfDay />
      </Container>

      {/* ── Science vs. tradition ── */}
      <Container className="mt-20">
        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-lg border-l-2 border-nasa/60 bg-bg-elevated/72 p-6">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-nasa">Astronomy is evidence</p>
            <p className="mt-3 leading-relaxed text-muted">Scientific pages are sourced from institutions, observatories, datasets, and peer-reviewed literature. Unknown values stay blank; imagery is real and credited.</p>
          </div>
          <div className="rounded-lg border-l-2 border-nasa/60 bg-bg-elevated/72 p-6">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-nasa">Tradition is labeled</p>
            <p className="mt-3 leading-relaxed text-muted">Mythology and astrology are handled as culture, history, and symbolism — clearly separated, never presented as proven physical science.</p>
          </div>
        </div>
      </Container>

      {/* ── Knowledge graph ── */}
      <Container className="mt-20">
        <div className="mb-6 flex items-end justify-between gap-4">
          <div>
            <Kicker>Connected knowledge</Kicker>
            <h2 className="mt-1 font-display text-2xl font-bold text-fg sm:text-3xl">The knowledge graph</h2>
            <p className="mt-2 max-w-2xl text-muted">Objects, missions, instruments, discoveries and cultural records are linked — without flattening science and tradition into the same claim.</p>
          </div>
          <Link href={ROUTES.explore} className="hidden shrink-0 text-sm text-muted transition hover:text-fg sm:block">Explore all →</Link>
        </div>
        <KnowledgeGraphPreview ids={["star:sirius", "constellation:orion", "space_telescope:james-webb-space-telescope"]} />
      </Container>

      {/* ── Journal ── */}
      <JournalLatest />

      {/* ── Tools ── */}
      <Container className="mt-20">
        <Kicker>Ways to explore</Kicker>
        <h2 className="mt-1 font-display text-2xl font-bold text-fg sm:text-3xl">Observatory tools</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {[
            { href: ROUTES.explore, title: "Explore", desc: "Navigate the graph by topic and connection." },
            { href: ROUTES.gallery, title: "Gallery", desc: "Webb, Hubble & the deep sky — openly-licensed." },
            { href: ROUTES.compare, title: "Compare", desc: "Objects and ideas, side by side." },
            { href: ROUTES.learn, title: "Learn", desc: "Guided paths from beginner to advanced." },
            { href: ROUTES.timelines, title: "Timelines", desc: "The history of astronomy and spaceflight." },
          ].map((item) => (
            <Link key={item.href} href={item.href} className="rounded-lg border border-silver/12 bg-bg-elevated/72 p-5 transition hover:-translate-y-0.5 hover:border-nasa/50 hover:bg-surface/82">
              <h3 className="font-display text-lg font-semibold text-fg">{item.title}</h3>
              <p className="mt-1 text-sm text-muted">{item.desc}</p>
            </Link>
          ))}
        </div>
      </Container>

      <CTASection
        title="Scientific knowledge with editorial discipline."
        description="AsteriaStar is a durable astronomy knowledge system: sourced entries, structured data, real image provenance, and internal links that scale without losing trust."
        actions={[
          { label: "Read our editorial policy", href: ROUTES.editorialPolicy },
          { label: "See our sources", href: ROUTES.sourcesPolicy, variant: "secondary" },
        ]}
      />
    </>
  );
}
