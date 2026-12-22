import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";

// Every real, indexable page. No lastModified: there is no trustworthy
// per-page date, and a wrong one is worse than none.
export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", "/menu", "/catering", "/private-parties", "/faq"].map((p) => ({
    url: `${SITE_URL}${p}`,
  }));
}
