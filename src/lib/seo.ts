// ── SEO: canonical host, page metadata, structured data ───────────────────
// The single source for everything search engines read. Every fact is
// derived from src/data/site.ts and the real menus, so the markup cannot
// drift from what visitors see. Nothing is invented: no ratings, reviews,
// awards, capacities or policies the restaurant has not actually given us.

import type { Metadata } from "next";
import { site } from "@/data/site";

export const SITE_URL = "https://www.piccolinoitaliankitchen.com";

/** The image search engines and social cards use. 1200×630. */
export const OG_IMAGE = `${SITE_URL}/og/piccolino-storefront.jpg`;

// ── Opening hours ─────────────────────────────────────────────────────────

/** "12:30 PM" -> "12:30", "5:00 PM" -> "17:00" */
function to24(t: string): string {
  const m = t.trim().match(/^(\d{1,2}):(\d{2})\s*(AM|PM)$/i);
  // Fail loudly at build time: wrong hours markup is worse than none.
  if (!m) throw new Error(`Unparseable hours value: ${t}`);
  let h = Number(m[1]) % 12;
  if (m[3].toUpperCase() === "PM") h += 12;
  return `${String(h).padStart(2, "0")}:${m[2]}`;
}

const DAY_GROUPS: Record<string, string[]> = {
  "Monday – Friday": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
  Saturday: ["Saturday"],
  Sunday: ["Sunday"],
};

// Built from site.hours so the markup cannot drift from the visible hours.
// Closed days (time "—") are omitted, per Google's local business guidance.
const openingHoursSpecification = site.hours
  .filter((h) => h.time.includes("–"))
  .map((h) => {
    const [open, close] = h.time.split("–");
    return {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: DAY_GROUPS[h.days],
      opens: to24(open),
      closes: to24(close),
      name: h.label,
    };
  });

// ── Restaurant ────────────────────────────────────────────────────────────

export const restaurantJsonLd = {
  "@context": "https://schema.org",
  "@type": "Restaurant",
  "@id": `${SITE_URL}/#restaurant`,
  name: site.name,
  url: `${SITE_URL}/`,
  telephone: site.phoneHref.replace("tel:", ""),
  description:
    "Family-owned Italian restaurant on Fischer Blvd in Toms River, New Jersey, serving lunch and dinner to Ocean County and the Jersey Shore. Handmade pasta, seafood specials, catering and private parties.",
  servesCuisine: ["Italian", "Seafood"],
  // Derived from the published menu (entrées $26–$46), not invented.
  priceRange: "$$",
  currenciesAccepted: "USD",
  acceptsReservations: true,
  address: {
    "@type": "PostalAddress",
    streetAddress: site.address.street,
    addressLocality: site.address.city,
    addressRegion: site.address.state,
    postalCode: site.address.zip,
    addressCountry: "US",
  },
  openingHoursSpecification,
  image: [OG_IMAGE],
  logo: OG_IMAGE,
  hasMap: site.mapLink,
  hasMenu: `${SITE_URL}/menu`,
  sameAs: site.socials.map((s) => s.href),
  areaServed: [
    { "@type": "City", name: "Toms River" },
    { "@type": "AdministrativeArea", name: "Ocean County" },
  ],
  // Online ordering goes through Toast — unchanged.
  potentialAction: {
    "@type": "OrderAction",
    target: {
      "@type": "EntryPoint",
      urlTemplate: site.orderUrl,
      inLanguage: "en-US",
      actionPlatform: [
        "https://schema.org/DesktopWebPlatform",
        "https://schema.org/MobileWebPlatform",
      ],
    },
    deliveryMethod: [
      "https://schema.org/OnSitePickup",
      "https://schema.org/ParcelService",
    ],
  },
};

// ── Reusable graphs ───────────────────────────────────────────────────────

export function breadcrumb(trail: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map((t, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: t.name,
      item: `${SITE_URL}${t.path}`,
    })),
  };
}

export function faqSchema(qs: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: qs.map((x) => ({
      "@type": "Question",
      name: x.q,
      acceptedAnswer: { "@type": "Answer", text: x.a },
    })),
  };
}

// ── Page metadata ─────────────────────────────────────────────────────────

/**
 * Next replaces (does not merge) a parent's `openGraph`, so every page builds
 * its card here — including the image, which would otherwise be lost.
 */
export function pageMetadata(opts: {
  title: string;
  description: string;
  path: string; // e.g. "/catering"
  ogTitle?: string;
  ogDescription?: string;
}): Metadata {
  return {
    title: { absolute: `${opts.title} | ${site.name}` },
    description: opts.description,
    alternates: { canonical: opts.path },
    openGraph: {
      type: "website",
      locale: "en_US",
      siteName: site.name,
      title: opts.ogTitle ?? opts.title,
      description: opts.ogDescription ?? opts.description,
      url: opts.path,
      images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: site.name }],
    },
  };
}
