import type { Metadata } from "next";

export const SITE_URL = "https://labourswitzerland.com";
export const SITE_NAME = "Labour Switzerland";

/** ISO date of the editorial check cited on the permit and wage pages. */
export const CONTENT_UPDATED = "2026-12-03";

export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

/**
 * Document titles use the root template (`%s | Labour Switzerland`) only
 * while the full title stays within TITLE_MAX characters. Longer page titles
 * are emitted without the brand suffix so search results do not cut them off.
 * Social titles do not use the template: Next.js applies `title.template`
 * only to the document title, so Open Graph and Twitter titles include the
 * brand once.
 */
export const TITLE_MAX = 60;
export const OG_IMAGE = {
  url: "/og-image.png",
  width: 1200,
  height: 630,
  alt: "Labour Switzerland — Swiss residence permits, wages, and tax rights",
  type: "image/png" as const,
};

type PageMetadataInput = {
  title: string;
  description: string;
  path: string;
  type?: "website" | "article";
};

export function buildPageMetadata({
  title,
  description,
  path,
  type = "website",
}: PageMetadataInput): Metadata {
  const url = path === "/" ? SITE_URL : `${SITE_URL}${path}`;
  const socialTitle = `${title} | ${SITE_NAME}`;

  return {
    title: socialTitle.length > TITLE_MAX ? { absolute: title } : title,
    description,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: socialTitle,
      description,
      url,
      siteName: SITE_NAME,
      locale: "en_CH",
      type,
      images: [OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description,
      images: [OG_IMAGE],
    },
  };
}
