import { getAllSections } from "@/lib/content/registry";
import { LEARNING_PATHS } from "@/lib/learn";
import { sectionPath, learnPath, ROUTES } from "@/lib/routes";

/**
 * Platform navigation model.
 *
 * Drives the premium grouped mega-menu and the mobile menu from one source. The
 * eight platform areas (Explore, Knowledge, Observatory, Learning, Datasets,
 * Community, Developers, Platform) are organized into a small set of header
 * groups so the header stays uncluttered.
 */

export interface NavLink {
  name: string;
  href: string;
  description?: string;
  /**
   * True when the destination is on this hostname but NOT part of this application.
   *
   * `/blog` is served by a separate Netlify project through a proxy rewrite, so it is same-origin and
   * links like any internal path — but it is not in this app's route manifest, and `next/link` would
   * attempt a client-side navigation to a route that does not exist here. Marked entries are rendered
   * as plain anchors, which is a full page load and exactly what crossing between two applications
   * should be.
   */
  external?: boolean;
}

export interface NavColumn {
  title: string;
  links: NavLink[];
}

export interface NavGroup {
  id: string;
  label: string;
  /** A direct link (no panel) when set; otherwise a mega-menu with columns. */
  href?: string;
  /** As `NavLink.external`: a same-origin destination owned by another application. */
  external?: boolean;
  columns?: NavColumn[];
}

export function getNavGroups(): NavGroup[] {
  const sections = getAllSections();
  const hubLinks: NavLink[] = sections.map((s) => ({
    name: s.name,
    href: sectionPath(s),
    description: s.tagline,
  }));
  const half = Math.ceil(hubLinks.length / 2);
  const featuredPaths: NavLink[] = LEARNING_PATHS.slice(0, 3).map((p) => ({
    name: p.title,
    href: learnPath(p.slug),
  }));

  return [
    { id: "catalogs", label: "Catalogs", href: ROUTES.catalogs },
    { id: "stars", label: "Stars", href: ROUTES.stars },
    { id: "galaxies", label: "Galaxies", href: ROUTES.galaxies },
    {
      id: "knowledge",
      label: "Explore",
      columns: [
        {
          title: "Explore",
          links: [
            { name: "All catalogs", href: ROUTES.catalogs },
            { name: "Deep sky", href: ROUTES.deepSky },
            { name: "Solar System", href: ROUTES.solarSystem },
            { name: "Constellations", href: ROUTES.constellations },
            { name: "Zodiac signs", href: ROUTES.zodiacSigns },
            { name: "Sky atlas", href: ROUTES.skyAtlas },
            { name: "Tonight", href: "/live/tonight" },
            { name: "Compare", href: ROUTES.compare },
          ],
        },
        { title: "Hubs", links: hubLinks.slice(0, half) },
        { title: "More hubs", links: hubLinks.slice(half) },
      ],
    },
    {
      id: "learn",
      label: "Learn",
      columns: [
        {
          title: "Guided",
          links: [
            { name: "Learning Paths", href: ROUTES.learn, description: "Structured journeys" },
            { name: "Timelines", href: ROUTES.timelines, description: "Sourced chronologies" },
          ],
        },
        { title: "Featured paths", links: featuredPaths },
      ],
    },
    {
      id: "journal",
      label: "Journal",
      href: "/blog",
      external: true,
    },
    {
      id: "data",
      label: "Data & API",
      columns: [
        {
          title: "Open data",
          links: [
            { name: "Data Portal", href: ROUTES.data, description: "Datasets, exports & API" },
            { name: "Open Data", href: ROUTES.openData, description: "Standards & access" },
            { name: "Datasets", href: ROUTES.datasets, description: "JSON, CSV, JSON-LD" },
            { name: "Exports", href: "/data/exports", description: "Checksummed downloads" },
          ],
        },
        {
          title: "API",
          links: [
            { name: "API Reference", href: ROUTES.developersApi, description: "Read-only v0 endpoints" },
            { name: "OpenAPI", href: "/api/v0/openapi.json", description: "Machine-readable spec" },
            { name: "API Status", href: "/developers/status", description: "Implemented vs planned" },
          ],
        },
        {
          title: "Reference",
          links: [
            { name: "Developers", href: ROUTES.developers, description: "Build on the platform" },
            { name: "Registry", href: ROUTES.registry, description: "Schema & identifiers" },
            { name: "Licensing", href: "/data/licensing", description: "Terms & attribution" },
          ],
        },
      ],
    },
    {
      id: "platform",
      label: "Platform",
      columns: [
        {
          title: "Platform",
          links: [
            { name: "Platform Core", href: ROUTES.platform, description: "Architecture & registries" },
            { name: "Authority", href: ROUTES.authority, description: "Coverage & quality" },
            { name: "Transparency", href: ROUTES.transparency, description: "How it works" },
            { name: "Observatory", href: ROUTES.observatory, description: "Celestial data platform" },
          ],
        },
        {
          title: "Contribute",
          links: [
            { name: "Contribute", href: ROUTES.contribute, description: "Review-first workflow" },
            { name: "How it works", href: "/contribute/how-it-works", description: "The review lifecycle" },
            { name: "Guidelines", href: "/contribute/guidelines", description: "What makes a good proposal" },
            { name: "Proposal templates", href: "/contribute/templates", description: "Copyable, non-submitting" },
          ],
        },
        {
          title: "About",
          links: [
            { name: "Community", href: ROUTES.community },
            { name: "About", href: ROUTES.about },
            { name: "Editorial Policy", href: ROUTES.editorialPolicy },
            { name: "Sources", href: ROUTES.sourcesPolicy },
          ],
        },
      ],
    },
  ];
}

/** A flat list of all nav links, for the mobile menu and link audits. */
export function getNavLinks(): NavLink[] {
  return getNavGroups().flatMap((g) =>
    g.href ? [{ name: g.label, href: g.href, external: g.external }] : (g.columns?.flatMap((c) => c.links) ?? []),
  );
}
