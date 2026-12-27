import { CatalogCards } from "@/components/catalog/CatalogCards";
import { NavItem } from "@/components/site/NavItem";
import { Container } from "@/components/ui/Container";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import { ROUTES } from "@/lib/routes";
import { buildMetadata } from "@/lib/seo/metadata";
import { breadcrumbSchema, collectionPageSchema } from "@/lib/seo/jsonld";
import { directory } from "./directory";

const title = "Astronomy catalogs";
const description = "Browse stars, galaxies, planets and nebulae, find observing charts and mission records, or explore astronomy by subject.";
export const metadata = buildMetadata({ title, description, path: ROUTES.catalogs });

export default function Catalogs() {
  const crumbs = [{ name: "Home", url: "/" }, { name: "Catalogs", url: ROUTES.catalogs }];
  return (
    <Container className="pt-8">
      <JsonLd data={[breadcrumbSchema(crumbs), collectionPageSchema({ name: title, description, url: ROUTES.catalogs })]} />
      <Breadcrumbs crumbs={crumbs} />
      <h1 className="mt-8 mb-7 text-4xl font-bold sm:text-6xl">{title}</h1>
      <CatalogCards eager />
      <nav aria-label="Subject directory" className="mt-12 grid gap-10 md:grid-cols-2 lg:grid-cols-3">
        {directory.map(group => (
          <section key={group.title}>
            <h2 className="mb-3 text-xl font-semibold">{group.title}</h2>
            <ul>
              {group.links.map(link => (
                <li key={link.href} className="border-t border-white/10">
                  <NavItem href={link.href} external={link.external} className="block py-3 text-sm text-faint hover:text-white hover:underline">{link.name}</NavItem>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </nav>
    </Container>
  );
}
