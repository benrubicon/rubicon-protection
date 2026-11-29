import type { Metadata } from "next";
import { HomeBelowHero } from "@/components/HomeBelowHero";
import { HeroPreviewChrome } from "@/components/hero-options/HeroPreviewChrome";
import { HeroOptionB } from "@/components/hero-options/HeroOptionB";

export const metadata: Metadata = {
  title: "Hero option b (preview)",
  description: "Internal preview of a homepage opening treatment. Not for indexing.",
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: { index: false, follow: false, noimageindex: true, noarchive: true },
  },
};

export default function HeroOptionBPage() {
  return (
    <>
      <HeroOptionB />
      <HomeBelowHero />
      <HeroPreviewChrome current="b" />
    </>
  );
}
