/**
 * The site's own public origin, used for canonical metadata, OpenGraph image
 * URLs, robots.txt and sitemap.xml.
 *
 * These have to be absolute URLs, so hardcoding localhost meant every deployed
 * page advertised http://localhost:3000 to crawlers and social scrapers.
 *
 * Resolution order:
 *  1. NEXT_PUBLIC_SITE_URL  — set this once you attach a custom domain.
 *  2. VERCEL_PROJECT_PRODUCTION_URL — the project's stable production domain.
 *     Preferred over VERCEL_URL, which is unique per deployment and would make
 *     canonical URLs churn on every push.
 *  3. VERCEL_URL — preview/branch deployments.
 *  4. localhost for local development.
 */
export function siteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL;
  if (explicit) return normalize(explicit);

  const production = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  if (production) return normalize(production);

  const deployment = process.env.VERCEL_URL;
  if (deployment) return normalize(deployment);

  return "http://localhost:3000";
}

/** Accepts "example.com" or "https://example.com/" and returns "https://example.com". */
function normalize(value: string): string {
  const trimmed = value.trim().replace(/\/+$/, "");
  if (/^https?:\/\//.test(trimmed)) return trimmed;
  // Vercel's env vars are bare hostnames, and they are always served over TLS.
  return `https://${trimmed}`;
}
