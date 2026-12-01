import type { Metadata } from "next";
import { CtaBand } from "@/components/CtaBand";
import { IndustryVideo } from "@/components/IndustryVideo";
import { NationwideBand } from "@/components/NationwideBand";
import { Photo } from "@/components/Photo";
import { photos } from "@/lib/photos";
import { nationwide } from "@/lib/site";
import Link from "next/link";
import { PageJsonLd, serviceCrumbs, serviceVideo } from "@/components/PageJsonLd";


export const metadata: Metadata = {
  title: "National Accounts",
  description:
    "Nationwide coverage for major companies: one call, Rubicon finds appropriate coverage and staffs posts across stores and locations. 833-217-1117.",
};

export default function NationalAccountsPage() {
  return (
    <>
      <PageJsonLd
        crumbs={serviceCrumbs("National Accounts", "/national-accounts")}
        video={serviceVideo(
          "national-accounts",
          "National Accounts",
          "Nationwide coverage for major companies: one call, Rubicon finds appropriate coverage and staffs posts across stores and locations. 833-217-1117.",
          "/national-accounts",
        )}
      />
      <IndustryVideo slug="national-accounts" dir="services" alt="National Accounts video still" />
      <section className="border-b border-line">
        <div className="mx-auto grid max-w-6xl items-center gap-6 px-4 py-8 sm:px-6 lg:gap-10 lg:py-10">
          <div>
            <p className="kicker">{nationwide.kicker}</p>
            <h1 className="display mt-3 text-3xl font-semibold uppercase leading-[0.95] sm:text-5xl">
              National Accounts
            </h1>
            <p className="mt-4 text-base leading-7 text-muted sm:text-lg sm:leading-8">{nationwide.body}</p>
          </div>
        </div>
      </section>

      <section className="border-b border-line max-sm:hidden">
        <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
          <Photo
            {...photos.suitedPost}
            crop="hero"
            sizes="(min-width: 1024px) 42vw, 100vw"
            />
        </div>
      </section>

      <NationwideBand showLink={false} />

      <section className="border-b border-line">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <h2 className="display text-3xl font-semibold uppercase sm:text-4xl">
            How a national program actually runs
          </h2>
          <div className="mt-8 grid gap-8 lg:grid-cols-2">
            <p className="leading-7 text-muted">
              A company with stores or facilities in many cities should not leave
              each manager to find a local guard company. That produces uneven
              posts, uneven people, and a stack of small contracts. The company
              calls Rubicon once. We find appropriate coverage for each site and
              staff the posts.
            </p>
            <p className="leading-7 text-muted">
              If you need a quote, tell us how many sites, what kind of post, and whether
              coverage is armed or unarmed.
            </p>
          </div>
          <ul className="mt-10 grid gap-4 sm:grid-cols-3">
            {[
              {
                t: "One call",
                d: "Corporate security or operations reaches Rubicon. Individual stores do not have to hunt.",
              },
              {
                t: "Many locations",
                d: "Retail floors, warehouses, offices, and related sites can sit on the same program.",
              },
              {
                t: "We staff the posts",
                d: "Appropriate people, for the hours you specify—not a body shop sending whoever is free.",
              },
            ].map((item) => (
              <li key={item.t} className="panel p-5">
                <h3 className="display text-2xl font-semibold uppercase">
                  {item.t}
                </h3>
                <p className="mt-3 text-sm leading-6 text-muted">{item.d}</p>
              </li>
            ))}
          </ul>
          <p className="mt-8 text-sm leading-7 text-muted">
            Related:{" "}
            <Link className="text-white underline" href="/industries/retail">
              Retail
            </Link>
            {", "}
            <Link className="text-white underline" href="/industries/warehouses">
              Warehouses
            </Link>
            {", and "}
            <Link className="text-white underline" href="/security-guards">
              Security Guards
            </Link>
            .
          </p>
        </div>
      </section>

      <CtaBand
        title="Talk through a national program"
        body="How many locations, what kind of post, and whether you need standing coverage, roaming, or both."
      />
    </>
  );
}
