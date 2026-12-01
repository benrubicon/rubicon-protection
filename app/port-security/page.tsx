import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand } from "@/components/CtaBand";
import { IndustryVideo } from "@/components/IndustryVideo";
import { Photo } from "@/components/Photo";
import { photos } from "@/lib/photos";
import { PageJsonLd, serviceCrumbs, serviceVideo } from "@/components/PageJsonLd";


export const metadata: Metadata = {
  title: "Port Security",
  description:
    "Port and marine terminal security: access control, TWIC escort, randomized night patrols, and MTSA support under the Facility Security Plan. 833-217-1117.",
};

const access = [
  "Credential checks at gates and access points",
  "TWIC inspection for validity, expiration, and photo match, with readers where the Facility Security Plan requires them",
  "Escort of non-TWIC personnel, with sign-in and sign-out logs",
] as const;

const patrols = [
  "Randomized night patrols with no pattern: start times, direction, and sequence change",
  "Perimeters, gates, fences, lighting, buildings, and equipment",
  "Gate and lock checks, and trespass notice",
] as const;

const mtsa = [
  "Work under the Facility Security Officer and the Facility Security Plan per 33 CFR Part 105",
  "Officers trained on the FSP duties that apply to them",
  "FSP contents handled as Sensitive Security Information per 49 CFR Part 1520",
  "Personnel, vehicle, and cargo screening by MARSEC level",
] as const;

const marsec = [
  "Armed TWIC officers added at MARSEC 2 or 3, or when armed security is required",
  "Increased screening and patrol frequency",
  "Any added posts the Facility Security Plan requires",
] as const;

const reporting = [
  "Nightly activity summaries",
  "Written incident reports within 24 hours, with photos",
  "An immediate call for serious incidents",
  "Coordination with local police, the sheriff, WSP, the U.S. Coast Guard, CBP, and other federal agencies",
  "Scene preservation and evidence for investigations and prosecution",
] as const;

const transition = [
  "Offer to retain current on-site staff, subject to Rubicon licensing and background standards",
  "Site survey and post orders",
  "FSP training and ride-alongs",
  "Call-out test before go-live",
] as const;

function Bullets({ items }: { items: readonly string[] }) {
  return (
    <ul className="mt-5 space-y-3 text-sm leading-6 text-muted sm:text-base sm:leading-7">
      {items.map((item) => (
        <li key={item} className="border-l border-accent pl-4">
          {item}
        </li>
      ))}
    </ul>
  );
}

export default function PortSecurityPage() {
  return (
    <>
      <PageJsonLd
        crumbs={serviceCrumbs("Port Security", "/port-security")}
        video={serviceVideo(
          "port-security",
          "Port Security",
          "Port and marine terminal security: access control, TWIC escort, randomized night patrols, and MTSA support under the Facility Security Plan. 833-217-1117.",
          "/port-security",
        )}
      />
      <IndustryVideo slug="port-security" dir="services" alt="Port Security video still" />
      <section className="border-b border-line">
        <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:py-10">
          <p className="kicker">Ports and marine terminals</p>
          <h1 className="display mt-3 max-w-4xl text-3xl font-semibold uppercase leading-[0.95] sm:text-5xl">
            Port Security
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-7 text-muted sm:text-lg sm:leading-8">
            Rubicon staffs ports and marine terminals with TWIC-credentialed
            officers for access control, night patrols, and MTSA terminal
            support.
          </p>
          <p className="mt-4 max-w-3xl text-sm leading-7 text-muted">
            Credentials and leadership:{" "}
            <Link className="text-white underline" href="/about">
              About Us
            </Link>
            .
          </p>
        </div>
      </section>

      <section className="border-b border-line">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <h2 className="display text-3xl font-semibold uppercase">
            Access control and TWIC escort
          </h2>
          <Bullets items={access} />
        </div>
      </section>

      <section className="border-b border-line">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <h2 className="display text-3xl font-semibold uppercase">
            Randomized patrols
          </h2>
          <Bullets items={patrols} />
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

      <section className="border-b border-line">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-2">
          <div>
            <h2 className="display text-3xl font-semibold uppercase">
              MTSA and FSP support
            </h2>
            <Bullets items={mtsa} />
          </div>
          <div>
            <h2 className="display text-3xl font-semibold uppercase">
              MARSEC scale-up
            </h2>
            <Bullets items={marsec} />
          </div>
        </div>
      </section>

      <section className="border-b border-line">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <h2 className="display text-3xl font-semibold uppercase">
            Reporting and law enforcement coordination
          </h2>
          <Bullets items={reporting} />
        </div>
      </section>

      <section>
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <h2 className="display text-3xl font-semibold uppercase">
            Takeover and transition
          </h2>
          <Bullets items={transition} />
        </div>
      </section>

      <CtaBand
        title="Need port or terminal coverage?"
        body="Tell us the site, the hours, and whether the post is armed or unarmed. We will staff it with TWIC-credentialed officers."
      />
    </>
  );
}
