import { industries } from "@/lib/industries";
import { serviceNav } from "@/lib/site";

export const HERO_HEADLINE_LEAD = "One Call, ";
export const HERO_HEADLINE_ACCENT = "We Cover Everything";
export const HERO_HEADLINE = `${HERO_HEADLINE_LEAD}${HERO_HEADLINE_ACCENT}`;

function heroCase(label: string) {
  return label
    .split(" ")
    .map((word, index) => {
      if (index > 0 && word.toLowerCase() === "and") return "and";
      return word.charAt(0).toUpperCase() + word.slice(1);
    })
    .join(" ");
}


/**
 * Existing site offerings only. "Security Guards" is listed as armed and
 * unarmed, which that page already covers. Event Venue Security is included
 * now that the section is on /event-security.
 */
export const heroServices: string[] = [
  ...serviceNav.flatMap((item) =>
    item.label === "Security Guards"
      ? ["Armed Security Guards", "Unarmed Security Guards"]
      : item.label === "Event Security"
        ? ["Event Security", "Event Venue Security"]
        : [item.label],
  ),
  ...industries.map((industry) => heroCase(industry.title)),
];
