import type { Metadata } from "next";
import { HomeBelowHero } from "@/components/HomeBelowHero";
import { HeroPreviewChrome } from "@/components/hero-options/HeroPreviewChrome";
import { HeroOptionC } from "@/components/hero-options/HeroOptionC";

export const metadata: Metadata = {
  title: "Hero option c (preview)",
  description: "Internal preview of a homepage opening treatment. Not for indexing.",
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: { index: false, follow: false, noimageindex: true, noarchive: true },
  },
};

export default function HeroOptionCPage() {
  return (
    <>
      <HeroOptionC />
      <HomeBelowHero />
      <HeroPreviewChrome current="c" />
    </>
  );
}
