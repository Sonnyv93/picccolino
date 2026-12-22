import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";

// Named agents are listed explicitly so a crawler that ignores the wildcard
// group still finds an allow rule. Nothing is blocked: a 20-page restaurant
// site has nothing worth hiding, and AI answer engines are now a real source
// of "italian restaurant near me" traffic.
const AGENTS = [
  "*",
  // Search
  "Googlebot",
  "Googlebot-Image",
  "Google-Extended", // Gemini / AI Overviews grounding
  "Bingbot",
  "DuckDuckBot",
  "Applebot",
  "Applebot-Extended", // Apple Intelligence / Siri
  "Yandex",
  "Baiduspider",
  // AI answer engines
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "ClaudeBot",
  "Claude-User",
  "Claude-SearchBot",
  "PerplexityBot",
  "Perplexity-User",
  "Amazonbot",
  "meta-externalagent",
  "cohere-ai",
  // Link previews — these render the share cards
  "facebookexternalhit",
  "Twitterbot",
  "LinkedInBot",
  "Slackbot-LinkExpanding",
  "WhatsApp",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: AGENTS.map((userAgent) => ({ userAgent, allow: "/" })),
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL.replace("https://", ""),
  };
}
