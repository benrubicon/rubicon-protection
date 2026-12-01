import { site } from "@/lib/site";

export const siteUrl = "https://www.rubiconprotection.com";

export const orgJsonLd = {
  "@context": "https://schema.org",
  "@type": ["Organization", "ProfessionalService"],
  "@id": `${siteUrl}/#organization`,
  name: site.name,
  url: siteUrl,
  founder: [
    {
      "@type": "Person",
      name: "Ben LaFountaine",
      jobTitle: "Co-Founder and CEO",
    },
    {
      "@type": "Person",
      name: "Joe Tagliarino",
      jobTitle: "Co-Founder",
    },
  ],
  logo: `${siteUrl}/logo-lion.png`,
  image: `${siteUrl}/logo-lion.png`,
  telephone: site.phoneTel,
  email: site.email,
  slogan: site.tagline,
  description:
    "Rubicon Protection is an Arizona based security company providing executive protection, event security, and armed or unarmed security guards for commercial and government clients, with nationwide one-call coverage and worldwide reach.",
  areaServed: [
    { "@type": "State", name: "Arizona" },
    { "@type": "Country", name: "United States" },
    "Worldwide executive protection",
  ],
  knowsAbout: [
    "Executive protection",
    "Event security",
    "Event venue security",
    "Wedding security",
    "Data center penetration testing",
    "Physical security penetration testing",
    "Threat monitoring",
    "Protective intelligence",
    "Armed security guards",
    "Unarmed security guards",
    "Port security",
    "Marine terminal security",
    "Construction site security",
    "Retail security",
    "Healthcare security",
    "Government security",
    "Office building security",
    "Parking garage security",
    "Warehouse security",
    "Casino security",
    "Concert and venue security",
    "International security",
    "National accounts",
    "GPO security",
    "Group purchasing organizations",
    "Jet and yacht rentals",
  ],
  hasCredential: [
    site.licenses.guard,
    site.licenses.investigator,
    site.licenses.washington,
  ].map((name) => ({
    "@type": "EducationalOccupationalCredential",
    credentialCategory: "license",
    name,
  })),
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Security services",
    itemListElement: [
      ["Executive Protection", "/executive-protection"],
      ["Event Security", "/event-security"],
      ["Wedding Security", "/wedding-security"],
      ["Security Guards", "/security-guards"],
      ["Port Security", "/port-security"],
      [
        "Data Center Penetration Testing",
        "/data-center-penetration-testing",
      ],
      ["Threat Monitoring", "/threat-monitoring"],
      ["National Accounts", "/national-accounts"],
      ["GPO Security", "/gpo"],
      ["Jet and Yacht Rentals", "/rentals"],
    ].map(([name, path]) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", name, url: `${siteUrl}${path}` },
    })),
  },
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "sales",
    telephone: site.phoneTel,
    email: site.email,
    availableLanguage: "English",
  },
};

export const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${siteUrl}/#website`,
  name: site.name,
  url: siteUrl,
  publisher: { "@id": `${siteUrl}/#organization` },
};

export type Crumb = { name: string; path: string };

export function breadcrumbJsonLd(items: Crumb[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.path === "/" ? siteUrl : `${siteUrl}${item.path}`,
    })),
  };
}

export function videoObjectJsonLd({
  name,
  description,
  contentUrl,
  thumbnailUrl,
  uploadDate,
  pagePath,
}: {
  name: string;
  description: string;
  contentUrl: string;
  thumbnailUrl: string;
  uploadDate: string;
  pagePath: string;
}) {
  const abs = (path: string) =>
    path.startsWith("http") ? path : `${siteUrl}${path}`;
  return {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    name,
    description,
    thumbnailUrl: abs(thumbnailUrl),
    contentUrl: abs(contentUrl),
    uploadDate,
    publisher: { "@id": `${siteUrl}/#organization` },
    isFamilyFriendly: true,
    mainEntityOfPage: abs(pagePath === "/" ? "/" : pagePath),
  };
}

/** Date the current hero and page videos went live on production. */
export const videoUploadDate = "2026-12-01";
