import { site } from "@/src/config/site";

/*
 * Served at /sitemap.xml. Top-level pages come from the nav in
 * site.js — add anything else (blog posts, [slug] pages) below.
 */
export default function sitemap() {
  // Only real pages on this site: skip anchors (/#listen), external
  // links and anything without an href yet.
  const pages = site.nav
    .filter((link) => link.href && !link.external && !link.href.includes("#"))
    .map((link) => ({
    url: new URL(link.href, site.url).href,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: link.href === "/" ? 1 : 0.8,
    }));

  return [...pages];
}
