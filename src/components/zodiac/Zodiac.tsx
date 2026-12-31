import Link from "next/link";
import { ROUTES, constellationDiscoveryPath, constellationPath, constellationStarsPath } from "@/lib/routes";
import { zodiacSigns, type ZodiacSign } from "@/lib/zodiac";
import { SignSymbol } from "./SignSymbol";

const link = "inline-flex min-h-11 items-center text-sm text-faint underline-offset-4 hover:text-white hover:underline";
const panel = "sign-panel border-white/15 bg-radial-[at_25%_30%] from-slate-400/10 to-slate-950/20 text-silver";

function FeaturedStar() {
  return (
    <span className="ml-1.5 inline-flex align-middle text-nasa">
      <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
        <polygon points="12,1 15.2,8.2 23,9 17.2,14.4 18.8,22 12,18.1 5.2,22 6.8,14.4 1,9 8.8,8.2" />
      </svg>
      <span className="sr-only"> Featured sign</span>
    </span>
  );
}

export function ZodiacDirectory({ hub = false }: { hub?: boolean }) {
  return (
    <nav aria-label="Zodiac signs" className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-x-4">
        <div>
          {hub && <h2 className="mb-1 text-2xl font-bold"><Link href={ROUTES.zodiacSigns}>Zodiac signs →</Link></h2>}
          <p className="text-sm text-faint">Approximate dates in the Western tropical zodiac</p>
        </div>
        <Link href={constellationDiscoveryPath("zodiac")} className={link}>View zodiac constellations →</Link>
      </div>
      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
        {zodiacSigns().map(({ entry, featured, dates }) => (
          <li key={entry.slug}>
            <Link href={entry.path} prefetch={false}
              className={`flex h-full flex-col items-center justify-center gap-2 rounded-xl border px-2 py-4 transition hover:border-white/60 sm:py-5 xl:flex-row xl:justify-start xl:gap-4 xl:px-5 ${panel}`}>
              <SignSymbol slug={entry.slug} />
              <span className="text-center xl:text-left">
                <span className="block font-display text-lg font-bold">{entry.title}{featured && <FeaturedStar />}</span>
                <span className="mt-1 block text-xs text-faint sm:text-sm">{dates}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export function SignGuide({ sign, previous, next }: {
  sign: ZodiacSign;
  previous: string;
  next: string;
}) {
  const { entry, sky, featured, dates } = sign;
  return (
    <nav aria-label="Explore the zodiac" className={`mb-6 rounded-xl border px-4 sm:px-6 ${panel}`}>
      <div className="flex flex-wrap items-center gap-x-6 py-3">
        <div className="flex items-center gap-3">
          <SignSymbol slug={entry.slug} />
          <div>
            <p className="font-display text-lg font-semibold">{entry.title}{featured && <FeaturedStar />}</p>
            <p className="text-sm text-faint">Around {dates}</p>
          </div>
        </div>
        <div className="flex flex-wrap gap-x-5 sm:ml-auto">
          <Link className={link} href={constellationPath(sky.slug)}>{sky.name} constellation ↗</Link>
          <Link className={link} href={constellationStarsPath(sky.slug)}>Stars in {sky.name} ↗</Link>
        </div>
      </div>
      <div className="flex items-center justify-between gap-2 border-t border-white/15 text-center">
        <Link href={previous} rel="prev" className={link}>← Previous</Link>
        <Link href={ROUTES.zodiacSigns} className={link}>All 12 signs</Link>
        <Link href={next} rel="next" className={link}>Next →</Link>
      </div>
    </nav>
  );
}
