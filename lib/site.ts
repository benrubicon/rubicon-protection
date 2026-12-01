export const site = {
  name: "Rubicon Protection",
  legalName: "Rubicon Protection",
  tagline: "Arizona Based Worldwide Reach",
  phoneDisplay: "833-217-1117",
  phoneTel: "+18332171117",
  email: "info@rubiconprotection.com",
  licenses: {
    guard: "AZ DPS Security Guard Company #1732763",
    investigator: "AZ DPS Private Investigator #1732762",
    washington: "WA License #1076",
  },
} as const;

export const nationwide = {
  kicker: "National commercial accounts",
  title: "One call. We staff the posts.",
  body: "Nationwide coverage for major companies. Instead of each store or location figuring out who to hire, the company calls Rubicon once and Rubicon finds appropriate coverage. One contract, many sites—we staff the posts.",
} as const;

export const serviceNav = [
  { href: "/executive-protection", label: "Executive Protection" },
  { href: "/event-security", label: "Event Security" },
  { href: "/wedding-security", label: "Wedding Security" },
  { href: "/security-guards", label: "Security Guards" },
  { href: "/port-security", label: "Port Security" },
  {
    href: "/data-center-penetration-testing",
    label: "Data Center Penetration Testing",
  },
  { href: "/threat-monitoring", label: "Threat Monitoring" },
  { href: "/national-accounts", label: "National Accounts" },
  { href: "/gpo", label: "GPO Security" },
  { href: "/rentals", label: "Jet & Yacht Rentals" },
] as const;

export const services = [
  {
    href: "/executive-protection",
    title: "Executive Protection",
    summary:
      "Close-protection details of any size for home, business, vehicles, family, and travel—able to operate worldwide.",
  },
  {
    href: "/event-security",
    title: "Event Security",
    summary:
      "Screening, staffing, and venue control from 100-person weddings to 18,000-person amphitheaters. Selective hiring, not a body shop.",
  },
  {
    href: "/security-guards",
    title: "Security Guards",
    summary:
      "Uniformed armed and unarmed officers for businesses and government: checkpoints, secure areas, and workplace-violence support.",
  },
  {
    href: "/port-security",
    title: "Port Security",
    summary:
      "TWIC-credentialed officers for ports and marine terminals: randomized night patrols, MTSA coverage, and an armed 24/7 call-out pool.",
  },
  {
    href: "/national-accounts",
    title: "National Accounts",
    summary:
      "One call from the company. Rubicon finds appropriate coverage and staffs posts across stores and locations.",
  },
  {
    href: "/gpo",
    title: "GPO Security",
    summary:
      "GPOs and their members make one call. Rubicon staffs posts at one site or many across the US, Canada, the UK, Europe, and parts of Africa.",
  },
  {
    href: "/wedding-security",
    title: "Wedding Security",
    summary:
      "Guest list check-in, security where alcohol is served, and staffing to the venue's security requirements.",
  },
  {
    href: "/data-center-penetration-testing",
    title: "Data Center Penetration Testing",
    summary:
      "Physical security penetration testing of data centers. Rubicon has tested dozens of facilities over 5 years and does the work itself.",
  },
  {
    href: "/threat-monitoring",
    title: "Threat Monitoring",
    summary:
      "Daily review of public online content about the people we protect, so the detail knows about a problem before it shows up in person.",
  },
  {
    href: "/rentals",
    title: "Jet & Yacht Rentals",
    summary:
      "Private jet, yacht, helicopter, and ground transport through partner Advent Jets, with Rubicon security available on request.",
  },
] as const;

export const serviceOptions = [
  "Executive Protection",
  "Event Security",
  "Wedding Security",
  "Security Guards",
  "Port Security",
  "Data Center Penetration Testing",
  "Threat Monitoring",
  "National Accounts",
  "GPO Security",
  "Jet & Yacht Rentals",
  "Other",
] as const;
