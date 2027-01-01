import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/contact";
import { getSiteGroups } from "@/lib/site-map";

// Insights come from live data, so the list is rebuilt at most hourly.
export const revalidate = 3600;

/** The same pages as /site-map, minus links to the sister sites. */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const links = (await getSiteGroups()).flatMap((g) => g.items).filter((l) => l.href.startsWith("/"));
  return links.map(({ href, lastModified }) => ({ url: new URL(href, siteUrl).href, lastModified }));
}
