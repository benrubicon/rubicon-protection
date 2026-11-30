/**
 * Host-conditioned maps for bluelinecourier.com and www.bluelinecourier.com.
 * Every Blue Line request 301s in one hop to https://www.rubiconprotection.com
 * plus a mapped path, or to the homepage when nothing matches.
 * These rules must not apply to rubiconprotection.com.
 */

export const BLUE_LINE_HOSTS = [
  "bluelinecourier.com",
  "www.bluelinecourier.com",
] as const;

export const BLUE_LINE_TARGET_ORIGIN = "https://www.rubiconprotection.com";

export type BlueLineHost = (typeof BLUE_LINE_HOSTS)[number];

/** Exact pathname (no trailing slash) → destination pathname on www. */
export const exactPathMap: Record<string, string> = {
  // Live Rubicon routes (same path)
  "/contact": "/contact",
  "/event-security": "/event-security",
  "/wedding-security": "/wedding-security",
  "/executive-protection": "/executive-protection",
  "/security-guards": "/security-guards",
  "/data-center-penetration-testing": "/data-center-penetration-testing",
  "/threat-monitoring": "/threat-monitoring",
  "/national-accounts": "/national-accounts",
  "/gpo": "/gpo",
  "/industries": "/industries",
  "/rentals": "/rentals",
  "/about": "/about",
  "/port-security": "/port-security",
  "/robots.txt": "/robots.txt",
  "/sitemap.xml": "/sitemap.xml",
  "/favicon.ico": "/favicon.ico",

  // Contact / quote / careers
  "/contact-us-1": "/contact",
  "/contact-us": "/contact",
  "/request-service": "/contact",
  "/requesting-service-form": "/contact",
  "/request-a-quote": "/contact",
  "/get-a-quote": "/contact",
  "/quote": "/contact",
  "/get-started": "/contact",
  "/applicant": "/contact",
  "/career-opportunities": "/contact",
  "/subcontractor-dd-form": "/contact",
  "/careers": "/contact",
  "/jobs": "/contact",
  "/faq": "/contact",
  "/employment": "/contact",

  // Home / about / company
  "/": "/",
  "/home": "/",
  "/home-2": "/",
  "/index.html": "/",
  "/index.php": "/",
  "/about-us": "/about",
  "/why-choose-us": "/",
  "/services": "/",
  "/our-services": "/",
  "/team": "/",
  "/privacy-policy": "/",
  "/privacy": "/",
  "/terms": "/",
  "/articles": "/",
  "/blog": "/",
  "/news": "/",
  "/shop": "/",
  "/cart": "/",
  "/my-account": "/",
  "/testimonials": "/",
  "/reviews": "/",
  "/manifest.webmanifest": "/",
  "/sw.js": "/",

  // Executive protection / bodyguards
  "/bodyguards": "/executive-protection",
  "/arizona-bodyguard": "/executive-protection",
  "/tucson-bodyguard": "/executive-protection",
  "/executive-protection-1": "/executive-protection",
  "/personal-protection-k9s": "/executive-protection",
  "/armed-escorts": "/executive-protection",
  "/protection": "/executive-protection",
  "/bodyguard": "/executive-protection",

  // Event security
  "/event-security-services": "/event-security",
  "/event-security-1": "/event-security",
  "/corporate-event-security": "/event-security",
  "/corporate-event-protection": "/event-security",

  // Security guards
  "/security-guards-1": "/security-guards",
  "/security-company": "/security-guards",
  "/security-companies": "/security-guards",
  "/security-companies-in-arizona": "/security-guards",
  "/security": "/security-guards",
  "/guards": "/security-guards",
  "/off-duty-police": "/security-guards",
  "/site-surveillance": "/security-guards",
  "/overnight-security": "/security-guards",

  // Training
  "/active-shooter-training": "/security-guards",
  "/firearms-training": "/security-guards",
  "/self-defense-training": "/security-guards",
  "/training-programs": "/security-guards",
  "/workplace-violence": "/security-guards",
  "/workplace-violence-prevention": "/security-guards",
  "/workplace-violence-training": "/security-guards",
  "/firearms-academy-near-me": "/security-guards",

  // Coverage / locations
  "/where-we-operate": "/national-accounts",
  "/arizona": "/national-accounts",
  "/washington": "/national-accounts",
  "/oregon": "/national-accounts",
  "/florida": "/national-accounts",
  "/texas": "/national-accounts",
  "/new-mexico": "/national-accounts",
  "/locations": "/national-accounts",
  "/national-accounts-1": "/national-accounts",
};

/** Prefix (including trailing slash or hyphen) → destination. Longer prefixes first. */
export const prefixRules: { prefix: string; dest: string }[] = [
  { prefix: "/body-guards-in-", dest: "/executive-protection" },
  { prefix: "/bodyguards-in-", dest: "/executive-protection" },
  { prefix: "/security-guards-in-", dest: "/security-guards" },
  { prefix: "/bodyguards/", dest: "/executive-protection" },
  { prefix: "/executive-protection/", dest: "/executive-protection" },
  { prefix: "/event-security/", dest: "/event-security" },
  { prefix: "/security-guards/", dest: "/security-guards" },
  { prefix: "/workplace-violence/", dest: "/security-guards" },
  { prefix: "/articles/", dest: "/" },
  { prefix: "/author/", dest: "/" },
  { prefix: "/category/", dest: "/" },
  { prefix: "/logosliderwp/", dest: "/" },
  { prefix: "/theft/", dest: "/" },
];

export function isBlueLineHost(host: string | null | undefined): boolean {
  if (!host) return false;
  const name = host.split(":")[0].toLowerCase();
  return (BLUE_LINE_HOSTS as readonly string[]).includes(name);
}

export function stripTrailingSlash(pathname: string): string {
  if (pathname.length > 1 && pathname.endsWith("/")) {
    return pathname.slice(0, -1);
  }
  return pathname || "/";
}

/** Map a Blue Line pathname to a www.rubiconprotection.com pathname. */
export function mapBlueLinePath(pathname: string): string {
  const normalized = stripTrailingSlash(pathname.split("?")[0] || "/");
  if (Object.prototype.hasOwnProperty.call(exactPathMap, normalized)) {
    return exactPathMap[normalized];
  }
  // Live industry slugs stay on the same path.
  if (normalized === "/industries" || normalized.startsWith("/industries/")) {
    return normalized;
  }
  for (const { prefix, dest } of prefixRules) {
    if (normalized.startsWith(prefix) || `${normalized}/` === prefix) {
      return dest;
    }
  }
  return "/";
}

export function blueLineAbsoluteUrl(pathname: string): string {
  const dest = mapBlueLinePath(pathname);
  if (dest === "/") return `${BLUE_LINE_TARGET_ORIGIN}/`;
  return `${BLUE_LINE_TARGET_ORIGIN}${dest}`;
}
