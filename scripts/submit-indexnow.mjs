#!/usr/bin/env node
/**
 * Submit Labour Switzerland URLs to IndexNow.
 *
 * The verification key is public. It lives in public/<key>.txt and is served
 * at https://labourswitzerland.com/<key>.txt. No API secret is required at
 * build time or at run time.
 *
 * Usage:
 *   node scripts/submit-indexnow.mjs
 *   node scripts/submit-indexnow.mjs --dry-run
 *   node scripts/submit-indexnow.mjs --dry-run https://labourswitzerland.com/permits/b-permit-switzerland
 *
 * With no URLs, the script reads https://labourswitzerland.com/sitemap.xml.
 * Pass --dry-run to print the JSON body without posting it.
 */

import { readdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const HOST = "labourswitzerland.com";
const SITE = `https://${HOST}`;
const ENDPOINT = "https://api.indexnow.org/indexnow";
const SITEMAP = `${SITE}/sitemap.xml`;

const FALLBACK_PATHS = [
  "/",
  "/permits",
  "/permits/b-permit-switzerland",
  "/permits/c-permit-switzerland",
  "/permits/l-permit-switzerland",
  "/permits/g-permit-switzerland",
  "/wages",
  "/wages/minimum-wage-switzerland",
  "/wages/13th-month-salary-switzerland",
  "/wages/software-engineer-salary-switzerland",
  "/wages/mechanical-engineer-salary-switzerland",
  "/wages/financial-analyst-salary-switzerland",
  "/wages/registered-nurse-salary-switzerland",
  "/wages/cleaner-salary-switzerland",
  "/wages/cook-salary-switzerland",
  "/wages/waiter-salary-switzerland",
  "/wages/hotel-worker-salary-switzerland",
  "/wages/kitchen-helper-salary-switzerland",
  "/wages/construction-worker-salary-switzerland",
  "/wages/electrician-salary-switzerland",
  "/wages/security-guard-salary-switzerland",
  "/wages/warehouse-worker-salary-switzerland",
  "/wages/retail-salesperson-salary-switzerland",
  "/wages/truck-driver-salary-switzerland",
  "/wages/care-assistant-salary-switzerland",
  "/calculator",
  "/cantons",
  "/methodology",
  "/about",
  "/disclaimer",
  "/privacy",
  "/contact",
  "/advertise",
];

const root = join(dirname(fileURLToPath(import.meta.url)), "..");

function loadKey() {
  const publicDir = join(root, "public");
  const matches = readdirSync(publicDir).filter((name) => {
    if (!/^[A-Za-z0-9-]{8,128}\.txt$/.test(name)) return false;
    const key = name.slice(0, -4);
    const body = readFileSync(join(publicDir, name), "utf8").trim();
    return body === key;
  });

  if (matches.length !== 1) {
    throw new Error(
      `Expected exactly one IndexNow key file in public/ (name and contents are the key). Found ${matches.length}.`
    );
  }

  return matches[0].slice(0, -4);
}

function urlsFromSitemap(xml) {
  return [...xml.matchAll(/<loc>\s*([^<\s]+)\s*<\/loc>/g)]
    .map((match) => match[1].trim())
    .filter((url) => url.startsWith(`${SITE}/`) || url === SITE);
}

async function resolveUrls(explicitUrls, dryRun) {
  if (explicitUrls.length > 0) {
    return explicitUrls;
  }

  try {
    const response = await fetch(SITEMAP, {
      signal: AbortSignal.timeout(15000),
      headers: { accept: "application/xml,text/xml" },
    });
    if (!response.ok) {
      throw new Error(`Sitemap request failed with HTTP ${response.status}`);
    }
    const urls = urlsFromSitemap(await response.text());
    if (urls.length === 0) {
      throw new Error("Sitemap did not contain any Labour Switzerland URLs");
    }
    return urls;
  } catch (error) {
    const reason = error instanceof Error ? error.message : String(error);
    if (!dryRun) {
      throw new Error(
        `Could not read ${SITEMAP} (${reason}). Pass explicit URLs, or rerun with --dry-run to preview the fallback list.`
      );
    }
    console.warn(`Sitemap unavailable (${reason}). Dry run is using the built-in path list.`);
    return FALLBACK_PATHS.map((path) => (path === "/" ? SITE : `${SITE}${path}`));
  }
}

function parseArgs(argv) {
  const dryRun = argv.includes("--dry-run");
  const urls = argv.filter((arg) => arg !== "--dry-run");
  for (const url of urls) {
    let parsed;
    try {
      parsed = new URL(url);
    } catch {
      throw new Error(`Not a valid URL: ${url}`);
    }
    if (parsed.protocol !== "https:" || parsed.host !== HOST) {
      throw new Error(`Only https://${HOST} URLs can be submitted. Received: ${url}`);
    }
  }
  return { dryRun, urls };
}

async function main() {
  const { dryRun, urls: explicitUrls } = parseArgs(process.argv.slice(2));
  const key = loadKey();
  const urlList = await resolveUrls(explicitUrls, dryRun);
  const body = {
    host: HOST,
    key,
    keyLocation: `${SITE}/${key}.txt`,
    urlList,
  };

  if (dryRun) {
    console.log(JSON.stringify(body, null, 2));
    console.log(`Dry run: ${urlList.length} URL(s). Nothing was submitted.`);
    return;
  }

  const response = await fetch(ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(20000),
  });
  const text = await response.text();

  if (response.status !== 200 && response.status !== 202) {
    throw new Error(
      `IndexNow responded HTTP ${response.status}${text ? `: ${text.slice(0, 500)}` : ""}`
    );
  }

  console.log(
    `Submitted ${urlList.length} URL(s) to IndexNow (HTTP ${response.status}). Key file: ${body.keyLocation}`
  );
}

main().catch((error) => {
  console.error(error instanceof Error ? error.message : error);
  process.exitCode = 1;
});
