import Image from "next/image";
import Link from "next/link";
import { getHeroImageForEntity, getImageAsset } from "@/lib/media/registry";
import { ROUTES, deepSkyDiscoveryPath } from "@/lib/routes";

const cards = [
  { title: "Stars", href: ROUTES.stars, image: getImageAsset("trumpler-14-hubble"), hint: "Sirius, Vega & more" },
  { title: "Galaxies", href: ROUTES.galaxies, image: getHeroImageForEntity("galaxy:whirlpool-galaxy"), hint: "Spirals to ellipticals" },
  { title: "Solar System", href: ROUTES.solarSystem, image: getImageAsset("saturn-cassini"), hint: "Planets & moons" },
  { title: "Nebulae", href: deepSkyDiscoveryPath("all-nebulae"), image: getImageAsset("webb-cosmic-cliffs"), hint: "Gas, dust & stellar nurseries" },
];

export function CatalogCards({ eager = false }: { eager?: boolean }) {
  return (
    <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
      {cards.map(({title, href, image, hint}) => (
        <Link key={href} href={href} className="on-photo group relative isolate flex aspect-[4/5] flex-col justify-end overflow-hidden rounded-xl border border-white/15 bg-black p-4 hover:border-white/50 sm:aspect-[5/4] sm:p-5">
          {image?.url && (
            <Image src={image.url} alt={image.alt} title={image.credit} loading={eager ? "eager" : "lazy"} fill sizes="(min-width:1024px) 25vw, 50vw"
              className="absolute -z-20 object-cover transition duration-500 motion-safe:group-hover:scale-105"/>
          )}
          <div className="absolute inset-0 -z-10 bg-linear-to-t from-black via-black/25 to-transparent" />
          <span className="flex items-center justify-between gap-1 font-display text-xl font-bold sm:text-2xl">
            {title}<span aria-hidden className="text-lg font-normal">↗</span>
          </span>
          <span className="mt-1 hidden text-sm text-faint sm:block">{hint}</span>
          <span className="sr-only">{image?.credit}</span>
        </Link>
      ))}
    </div>
  );
}
