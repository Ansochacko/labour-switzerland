import { MetadataRoute } from "next";

/**
 * Named AI search and answer crawlers are allowed explicitly.
 * A specific user-agent group does not inherit the wildcard group,
 * so each bot gets its own Allow rule. The wildcard still allows
 * every other crawler, including Googlebot and Bingbot.
 */
const AI_SEARCH_CRAWLERS = [
  "OAI-SearchBot",
  "ChatGPT-User",
  "PerplexityBot",
  "ClaudeBot",
  "Applebot",
  "Google-Extended",
] as const;

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      ...AI_SEARCH_CRAWLERS.map((userAgent) => ({
        userAgent,
        allow: "/",
      })),
      {
        userAgent: "*",
        allow: "/",
      },
    ],
    sitemap: "https://labourswitzerland.com/sitemap.xml",
    host: "https://labourswitzerland.com",
  };
}
