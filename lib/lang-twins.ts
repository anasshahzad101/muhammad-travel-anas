import { getPackage } from "./packages";

/**
 * English <-> Urdu twin pages. Used for the hreflang alternates (lib/metadata.ts)
 * and by the visible language switch (components/LangSwitch.tsx), so a visitor
 * who switches language lands on the same page, not the other homepage.
 *
 * "/" -> /ur/, "/guides/" -> /ur/guides/, "/guides/<slug>/" -> /ur/guides/<slug>/
 * and a package page -> /ur/umrah-packages/<slug>/. Category pages under
 * /umrah-packages/ have no Urdu twin, so they stay English-only. Adding a new
 * Urdu page = adding its mapping here.
 *
 * Client-safe (no server-only imports): the language switch runs in the browser.
 */
const UR_TOP: Record<string, string> = { "/": "/ur/", "/guides/": "/ur/guides/", "/umrah-packages/": "/ur/umrah-packages/" };

/** The Urdu twin of an English path, or undefined if it has none. */
export function urTwin(path: string): string | undefined {
  if (UR_TOP[path]) return UR_TOP[path];
  if (path.startsWith("/guides/")) {
    const slug = path.slice("/guides/".length).replace(/\/$/, "");
    return slug ? `/ur/guides/${slug}/` : undefined;
  }
  if (path.startsWith("/umrah-packages/")) {
    const slug = path.slice("/umrah-packages/".length).replace(/\/$/, "");
    return slug && getPackage(slug) ? `/ur/umrah-packages/${slug}/` : undefined;
  }
  return undefined;
}

/** The English twin of an Urdu path. Every Urdu page has one; anything unknown goes to "/". */
export function enTwin(path: string): string {
  if (!path.startsWith("/ur/")) return "/";
  const en = path.slice("/ur".length);
  return urTwin(en) === path ? en : "/";
}

/** usePathname() may drop the trailing slash; every route on the site ends with one. */
export function withSlash(path: string): string {
  return path.endsWith("/") ? path : `${path}/`;
}
