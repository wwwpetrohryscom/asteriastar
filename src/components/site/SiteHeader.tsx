import { ThemeToggle } from "@/components/site/ThemeToggle";
import { Logo } from "@/components/site/Logo";
import { MobileNav } from "@/components/site/MobileNav";
import { PlatformNav } from "@/components/site/PlatformNav";
import { GlobalSearch } from "@/components/search/GlobalSearch";
import { getNavGroups } from "@/lib/navigation";

/**
 * Sticky, translucent platform header. It sticks BELOW the HELPERG ecosystem
 * bar rather than at the viewport top: both offsets come from the shared
 * `--ecosystem-bar-height` / `--site-header-height` tokens in globals.css, so
 * the two stack correctly and neither can drift from the other.
 *
 * Desktop shows the grouped mega-menu
 * (PlatformNav) and the global search trigger; small screens collapse into the
 * grouped MobileNav with search still reachable. Rendered once in the root
 * layout, so search is available from every page without navigating to one.
 */
export function SiteHeader() {
  const groups = getNavGroups();

  return (
    <header className="sticky z-50 border-b border-silver/12 bg-bg/82 backdrop-blur-xl [top:var(--ecosystem-bar-height)]">
      <div className="mx-auto flex h-[var(--site-header-height)] max-w-7xl items-center justify-between gap-1 px-2 min-[360px]:px-4 sm:gap-3 sm:px-8">
        <Logo />

        <PlatformNav groups={groups} />

        <div className="flex shrink-0 items-center sm:gap-1">
          <ThemeToggle />
          <GlobalSearch />
          <MobileNav groups={groups} />
        </div>
      </div>
    </header>
  );
}
