import { siteUrl } from "@/data/site";
import { servicePaths } from "@/data/servicePages";
import { buildSitemapXml } from "@/lib/seo/buildSitemap";

const PUBLIC_PATHS = ["/", ...servicePaths] as const;
// Home content and service-page links changed with the express service launch.
const CONTENT_UPDATED_AT = new Date("2026-12-16T00:00:00.000Z");

export function GET() {
  return new Response(buildSitemapXml(siteUrl, PUBLIC_PATHS, CONTENT_UPDATED_AT), {
    headers: { "Content-Type": "application/xml; charset=utf-8" }
  });
}
