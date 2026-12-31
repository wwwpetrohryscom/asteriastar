import Image from "next/image";
import Link from "next/link";
import { getHeroImageForEntity, getImageAsset } from "@/lib/media/registry";
import { Container } from "@/components/ui/Container";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ROUTES, deepSkyDiscoveryPath, starDiscoveryPath } from "@/lib/routes";
import type { Crumb } from "@/lib/seo/jsonld";
import { CatalogFinder } from "@/components/search/CatalogFinder";
import { catalogRows } from "./records";
import { pageSize, type Catalog } from "./filter";

export function CatalogIntro({ kind, crumbs }: { kind: Catalog; crumbs: Crumb[] }) {
  const stars = kind === "stars";
  const rows = catalogRows(kind);
  const image = stars ? getImageAsset("trumpler-14-hubble") : getHeroImageForEntity("galaxy:sombrero-galaxy");
  const links = stars ? [
    ["Brightest", starDiscoveryPath("brightest")],
    ["Nearest", starDiscoveryPath("nearest")],
    ["Variable stars", starDiscoveryPath("variable")],
    ["By constellation", "#constellations-heading"],
    ["Galaxies", ROUTES.galaxies],
  ] : [
    ["Largest on sky", deepSkyDiscoveryPath("largest-galaxies")],
    ["OpenNGC table", deepSkyDiscoveryPath("all-galaxies")],
    ["Galaxy shapes", "#morph-heading"],
    ["Deep sky", ROUTES.deepSky],
    ["Stars", ROUTES.stars],
  ];
  return (
    <>
      <div className="catalog-intro relative isolate overflow-hidden bg-bg">
        {image?.url && (
          <div className="catalog-image absolute inset-y-0 right-0 -z-10 w-full opacity-50 sm:w-[58%] sm:opacity-100">
            <Image src={image.url} alt={image.alt} fill preload sizes="(min-width:640px) 58vw, 100vw" className="object-cover" />
            <div className="absolute inset-0 bg-linear-to-r from-black via-black/20 to-transparent" />
            <div className="absolute inset-0 bg-linear-to-t from-black via-transparent to-transparent" />
          </div>
        )}
        <Container className="pt-6 pb-8">
          <Breadcrumbs crumbs={crumbs} />
          <h1 className="mt-9 text-4xl font-bold sm:text-6xl">{stars ? "Star catalog" : "Galaxy catalog"}</h1>
          <p className="mt-4 max-w-lg text-base leading-relaxed text-faint">
            {stars ? "Look up a star by name or catalog number. Compare its brightness and distance with other stars in the same constellation."
              : "Find a galaxy by name, Messier or NGC number. Compare shapes and apparent sizes, then open a record for observing tips."}
          </p>
          <nav aria-label="Related catalogs" className="mt-4 flex flex-wrap gap-x-5 text-sm font-medium">
            {links.map(([label,href]) => <Link key={href} href={href} className="py-2 underline decoration-white/40 underline-offset-4 hover:decoration-white">{label}</Link>)}
          </nav>
          {image && <p className="catalog-credit mt-2 text-xs text-faint sm:absolute sm:right-8 sm:bottom-5">{stars ? "Trumpler 14" : "Sombrero Galaxy"} · {image.credit}</p>}
        </Container>
      </div>
      <Container>
        <CatalogFinder key={kind} kind={kind} initial={rows.slice(0,pageSize)} total={rows.length} />
        <details className="mt-6 border-y border-white/15 py-4">
          <summary className="cursor-pointer font-semibold">Named profiles outside the measurement table</summary>
          <ul className="mt-3 grid grid-cols-2 gap-x-4 sm:grid-cols-4">
            {rows.filter(r => r.type === "Editorial profile").sort((a,b) => a.name.localeCompare(b.name, "en")).map(r => (
              <li key={r.href}><Link className="inline-block py-2 text-sm text-faint hover:underline" prefetch={false} href={r.href}>{r.name}</Link></li>
            ))}
          </ul>
        </details>
      </Container>
    </>
  );
}
