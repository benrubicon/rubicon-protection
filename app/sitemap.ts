import type { MetadataRoute } from "next";
import { industries } from "@/lib/industries";
import { siteUrl } from "@/lib/seo";

/** Last meaningful content change per path, updated when the current videos and SEO schema shipped to production (America/Phoenix). */
const lastModified: Record<string, string> = {
  "": "2026-12-01T10:39:45-07:00",
  "/executive-protection": "2026-12-01T10:39:45-07:00",
  "/event-security": "2026-12-01T10:39:45-07:00",
  "/wedding-security": "2026-12-01T10:39:45-07:00",
  "/security-guards": "2026-12-01T10:39:45-07:00",
  "/port-security": "2026-12-01T10:39:45-07:00",
  "/about": "2026-12-01T10:39:45-07:00",
  "/data-center-penetration-testing": "2026-12-01T10:39:45-07:00",
  "/threat-monitoring": "2026-12-01T10:39:45-07:00",
  "/national-accounts": "2026-12-01T10:39:45-07:00",
  "/gpo": "2026-12-01T10:39:45-07:00",
  "/industries": "2026-12-01T10:39:45-07:00",
  "/industries/construction": "2026-12-01T10:39:45-07:00",
  "/industries/office-buildings": "2026-12-01T10:39:45-07:00",
  "/industries/parking-garages": "2026-12-01T10:39:45-07:00",
  "/industries/retail": "2026-12-01T10:39:45-07:00",
  "/industries/warehouses": "2026-12-01T10:39:45-07:00",
  "/industries/healthcare": "2026-12-01T10:39:45-07:00",
  "/industries/casinos": "2026-12-01T10:39:45-07:00",
  "/industries/government": "2026-12-01T10:39:45-07:00",
  "/industries/concerts-venues": "2026-12-01T10:39:45-07:00",
  "/industries/international": "2026-12-01T10:39:45-07:00",
  "/rentals": "2026-12-01T10:39:45-07:00",
  "/contact": "2026-12-01T10:39:45-07:00",
};

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "",
    "/executive-protection",
    "/event-security",
    "/wedding-security",
    "/security-guards",
    "/port-security",
    "/about",
    "/data-center-penetration-testing",
    "/threat-monitoring",
    "/national-accounts",
    "/gpo",
    "/industries",
    ...industries.map((i) => i.href),
    "/rentals",
    "/contact",
  ];
  return paths.map((p) => ({
    url: `${siteUrl}${p}`,
    lastModified: lastModified[p] ?? "2026-11-12T06:35:00-07:00",
    changeFrequency: "monthly",
    priority: p === "" ? 1 : 0.7,
  }));
}
