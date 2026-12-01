import { Hero } from "@/components/Hero";
import { HomeBelowHero } from "@/components/HomeBelowHero";
import { PageJsonLd } from "@/components/PageJsonLd";

export default function HomePage() {
  return (
    <>
      <PageJsonLd
        video={{
          name: "Rubicon Protection",
          description:
            "Arizona based security company with worldwide reach. Executive protection, event security, and armed or unarmed guards for commercial clients.",
          contentUrl: "/video/hero.mp4",
          thumbnailUrl: "/video/hero-poster.jpg",
          pagePath: "/",
        }}
      />
      <Hero />
      <HomeBelowHero />
    </>
  );
}
