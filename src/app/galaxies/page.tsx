import type { Metadata } from "next";
import Link from "next/link";
import { CatalogIntro } from "@/components/catalog/CatalogIntro";
import { Container } from "@/components/ui/Container";
import { JsonLd } from "@/components/seo/JsonLd";
import { GxCards } from "@/components/galaxies/GxCards";
import { engine } from "@/platform/data-engine";
import { buildMetadata } from "@/lib/seo/metadata";
import { breadcrumbSchema, collectionPageSchema, type Crumb } from "@/lib/seo/jsonld";
import { ROUTES, galaxiesDiscoveryPath } from "@/lib/routes";
import { GX_DISCOVERIES } from "@/app/galaxies/discovery";

const DESCRIPTION = "Find galaxies by name, Messier or NGC number. Browse by constellation and shape, compare apparent sizes and brightness, and find observing guides.";

export const metadata: Metadata = buildMetadata({ title: "Galaxy Catalog", description: DESCRIPTION, path: ROUTES.galaxies });

export default function GalaxiesHubPage() {
  const e = engine.galaxies;
  const crumbs: Crumb[] = [
    { name: "Home", url: "/" },
    { name: "Catalogs", url: ROUTES.catalogs },
    { name: "Galaxies", url: ROUTES.galaxies },
  ];
  return (
    <>
      <JsonLd data={[breadcrumbSchema(crumbs), collectionPageSchema({ name: "Galaxy Catalog", description: DESCRIPTION, url: ROUTES.galaxies })]} />
      <CatalogIntro kind="galaxies" crumbs={crumbs} />
      <Container className="mt-8 mb-14 space-y-12">
        <section aria-labelledby="explore-heading">
          <h2 id="explore-heading" className="font-display text-2xl font-bold">Explore the extragalactic universe</h2>
          <ul className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {GX_DISCOVERIES.map((d) => (
              <li key={d.slug} className="flex flex-col scientific-card p-5">
                <Link href={galaxiesDiscoveryPath(d.slug)} className="font-display text-base font-semibold text-fg underline-offset-4 hover:text-white hover:underline">{d.title}</Link>
                <p className="mt-1 flex-1 text-sm text-muted">{d.description}</p>
                <span className="mt-3 text-xs text-faint">{d.get().length} entries</span>
              </li>
            ))}
          </ul>
        </section>
        <section aria-labelledby="morph-heading">
          <h2 id="morph-heading" className="font-display text-2xl font-bold">Galaxy morphology</h2>
          <div className="mt-4"><GxCards records={e.morphologies()} /></div>
        </section>
        <section aria-labelledby="data-heading" className="scientific-card p-5">
          <h2 id="data-heading" className="font-display text-base font-semibold text-fg">Data &amp; provenance</h2>
          <p className="mt-2 text-sm text-muted">Galaxy measurements and identifiers come from OpenNGC (CC BY-SA 4.0). Named profiles and guides to galaxy shapes and active nuclei draw on NASA and ESA sources. See{" "}<Link href="/transparency/source-quality" className="text-white underline-offset-4 hover:underline">source quality</Link>.</p>
        </section>
      </Container>
    </>
  );
}
