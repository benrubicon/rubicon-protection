import type { Metadata } from "next";
import { HomeBelowHero } from "@/components/HomeBelowHero";
import { HeroPreviewChrome } from "@/components/hero-options/HeroPreviewChrome";
import { HeroOptionA } from "@/components/hero-options/HeroOptionA";

export const metadata: Metadata = {
  title: "Hero option a (preview)",
  description: "Internal preview of a homepage opening treatment. Not for indexing.",
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: { index: false, follow: false, noimageindex: true, noarchive: true },
  },
};

export default function HeroOptionAPage() {
  return (
    <>
      <HeroOptionA />
      <HomeBelowHero />
      <HeroPreviewChrome current="a" />
    </>
  );
}
