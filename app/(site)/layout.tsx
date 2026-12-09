import type { Metadata, Viewport } from "next";
import { Amiri, Cormorant_Garamond, Manrope } from "next/font/google";
import "../globals.css";
import { GoogleTag } from "@/components/Analytics";
import SiteChrome from "@/components/SiteChrome";
import { imageUrl } from "@/lib/images";
import { site } from "@/lib/site";

/**
 * Root layout of the English site (the (site) route group). The Urdu section
 * has its own root layout in app/(ur) so it can set <html lang="ur" dir="rtl">;
 * with multiple root layouts there is no app/layout.tsx, and moving between the
 * two sections is a full page load - which the language switcher relies on.
 */

// Display serif: headings only, never prices (figures are set in the sans).
const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

// Variable font: every weight from one file.
const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

// Arabic duas and the talbiyah. Not preloaded: most pages show little Arabic.
const amiri = Amiri({
  subsets: ["arabic"],
  weight: ["400", "700"],
  variable: "--font-amiri",
  display: "swap",
  preload: false,
});

// 55 characters, so search results show it whole.
const defaultTitle = "Umrah Packages from Pakistan 2026-27 | Muhammad Travels";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: defaultTitle,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  openGraph: {
    type: "website",
    locale: site.locale,
    siteName: site.name,
    url: site.url,
    title: defaultTitle,
    description: site.description,
    images: [{ url: imageUrl("kaabaCourtyard", 1200), width: 1200 }],
  },
  twitter: { card: "summary_large_image", title: defaultTitle, description: site.description },
  robots: { index: true, follow: true },
  alternates: {
    canonical: "/",
    // The homepage exists in Urdu at /ur/ - say so to search engines (hreflang).
    languages: { "en-PK": "/", ur: "/ur/", "x-default": "/" },
  },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#06120f",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang={site.language} className={`${cormorant.variable} ${manrope.variable} ${amiri.variable}`}>
      <head>
        {/* Every photo comes from Unsplash's CDN; connecting early takes a round trip off the homepage's main image on phones. */}
        <link rel="preconnect" href="https://images.unsplash.com" />
        <GoogleTag />
      </head>
      <body>
        <SiteChrome>{children}</SiteChrome>
      </body>
    </html>
  );
}
