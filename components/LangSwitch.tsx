"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { enTwin, urTwin, withSlash } from "@/lib/lang-twins";

/**
 * The visible English/Urdu switch. It links to the same page in the other
 * language (lib/lang-twins.ts), not to the other homepage: hreflang tells
 * search engines about the pair, and this gives visitors the same pairing.
 * English pages without an Urdu twin (the category pages) go to /ur/.
 *
 * Moving between the English and Urdu root layouts is always a full page load,
 * which is what makes the <html lang dir> switch take effect.
 */
export default function LangSwitch({
  to,
  className,
  style,
  children,
  "aria-label": ariaLabel,
}: {
  to: "ur" | "en";
  className?: string;
  style?: React.CSSProperties;
  children: React.ReactNode;
  "aria-label"?: string;
}) {
  const path = withSlash(usePathname() ?? "/");
  const href = to === "ur" ? (urTwin(path) ?? "/ur/") : enTwin(path);
  return (
    <Link
      href={href}
      hrefLang={to === "ur" ? "ur" : "en-PK"}
      lang={to === "ur" ? "ur" : "en"}
      aria-label={ariaLabel}
      className={className}
      style={style}
    >
      {children}
    </Link>
  );
}
