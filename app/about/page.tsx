import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand } from "@/components/CtaBand";
import { Photo } from "@/components/Photo";
import { photos } from "@/lib/photos";
import { breadcrumbJsonLd, siteUrl } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "About Rubicon Protection: leadership, credentials, and the kinds of work we staff. 833-217-1117.",
};

const aboutJsonLd = {
  "@context": "https://schema.org",
  "@type": "AboutPage",
  name: "About Us",
  url: `${siteUrl}/about`,
  isPartOf: { "@id": `${siteUrl}/#website` },
  about: { "@id": `${siteUrl}/#organization` },
};

const credentials = [
  "Washington Private Security Guard Company license (the number is in the footer)",
  "Service-Disabled Veteran-Owned Small Business (SDVOSB)",
  "SAM.gov active",
  "Every officer is fully licensed before starting",
  "TWIC-credentialed officers",
  "Marked patrol vehicle",
  "Armed 24/7 call-out pool",
  "Integrated GPS timeclock, onboarding, and reporting system",
] as const;

const work = [
  {
    t: "Ports and marine terminals",
    d: "Port and marine park security under multi-year contracts, including TWIC-credentialed work on port property.",
    href: "/port-security",
    label: "Port Security",
  },
  {
    t: "Tribal enterprises",
    d: "Armed security for a tribal nation and its enterprises since 2018.",
  },
  {
    t: "Event venue security",
    d: "Venue security staffing at a large amphitheater, 2016 through June 2022 (the 2020 season was cancelled for COVID).",
    href: "/event-security#event-venue-security",
    label: "Event Venue Security",
  },
  {
    t: "Concerts and events",
    d: "Selective event staffing and concert security since 2016, from small events to large amphitheaters.",
    href: "/event-security",
    label: "Event Security",
  },
  {
    t: "Executive protection",
    d: "Close-protection details for home, business, vehicles, family, and travel, including worldwide work.",
    href: "/executive-protection",
    label: "Executive Protection",
  },
] as const;

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={[
          aboutJsonLd,
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "About Us", path: "/about" },
          ]),
        ]}
      />
      <section className="border-b border-line">
        <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:py-10">
          <p className="kicker">Rubicon Protection</p>
          <h1 className="display mt-3 max-w-4xl text-3xl font-semibold uppercase leading-[0.95] sm:text-5xl">
            About Us
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-7 text-muted sm:text-lg sm:leading-8">
            Rubicon Protection is a security company with worldwide reach.
            The company is founded and led by retired law enforcement.
          </p>
        </div>
      </section>

      <section className="border-b border-line">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <h2 className="display text-3xl font-semibold uppercase">
            Leadership
          </h2>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            <article className="panel p-6">
              <h3 className="display text-2xl font-semibold uppercase">
                Ben LaFountaine
              </h3>
              <p className="mt-1 text-sm tracking-wide text-accent">
                Co-Founder and CEO
              </p>
              <p className="mt-4 leading-7 text-muted">
                Retired sheriff&apos;s deputy.
              </p>
            </article>
            <article className="panel p-6">
              <h3 className="display text-2xl font-semibold uppercase">
                Joe Tagliarino
              </h3>
              <p className="mt-1 text-sm tracking-wide text-accent">
                Co-Founder
              </p>
              <p className="mt-4 leading-7 text-muted">
                Retired sheriff&apos;s deputy.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="border-b border-line">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <h2 className="display text-3xl font-semibold uppercase">
            Credentials
          </h2>
          <ul className="mt-6 space-y-4 text-sm leading-6 sm:text-base sm:leading-7">
            {credentials.map((item) => (
              <li key={item} className="border-l border-accent pl-4 text-muted">
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-b border-line">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <h2 className="display text-3xl font-semibold uppercase">
            Work history
          </h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {work.map((item) => (
              <article key={item.t} className="panel p-6">
                <h3 className="display text-2xl font-semibold uppercase">
                  {item.t}
                </h3>
                <p className="mt-3 leading-7 text-muted">{item.d}</p>
                {"href" in item && item.href ? (
                  <p className="mt-4 text-sm leading-7 text-muted">
                    <Link className="text-white underline" href={item.href}>
                      {item.label}
                    </Link>
                  </p>
                ) : null}
              </article>
            ))}
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <Photo
              {...photos.teslaRear}
              fit="contain"
              sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            />
            <Photo
              {...photos.ioniqFront}
              fit="contain"
              sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            />
            <Photo
              {...photos.teslaSide}
              fit="contain"
              className="sm:col-span-2 lg:col-span-1"
              sizes="(min-width: 1024px) 33vw, 100vw"
            />
          </div>
        </div>
      </section>

      <CtaBand
        title="Want to talk about a post?"
        body="Tell us the site, the dates, and the risk. We will put experienced people on it."
      />
    </>
  );
}
