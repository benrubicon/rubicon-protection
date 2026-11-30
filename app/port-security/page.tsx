import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand } from "@/components/CtaBand";
import { IndustryVideo } from "@/components/IndustryVideo";
import { Photo } from "@/components/Photo";
import { photos } from "@/lib/photos";

export const metadata: Metadata = {
  title: "Port Security",
  description:
    "Port and marine terminal security: TWIC-credentialed officers, randomized night patrols, and MTSA coverage under the Facility Security Plan. 833-217-1117.",
};

const mtsa = [
  {
    t: "Facility Security Plan",
    d: "Rubicon works under the Facility Security Officer and the Facility Security Plan per 33 CFR Part 105. Officers are trained on the FSP duties that apply to them. FSP contents are handled as Sensitive Security Information per 49 CFR Part 1520.",
  },
  {
    t: "TWIC inspection",
    d: "Officers inspect each TWIC for validity, expiration, and photo match, and use TWIC readers where the Facility Security Plan requires them.",
  },
  {
    t: "Screening by MARSEC level",
    d: "Personnel, vehicle, and cargo screening follows the rates and frequency the Facility Security Plan sets for each MARSEC level.",
  },
  {
    t: "Escorts",
    d: "Non-TWIC personnel in secure and restricted areas are escorted under the ratios and monitoring methods in the Facility Security Plan, with sign-in and sign-out logs.",
  },
  {
    t: "MARSEC 2 and 3",
    d: "At MARSEC 2 or 3, or when armed security is required, Rubicon adds armed TWIC officers, increases screening and patrol frequency, and staffs any added posts the Facility Security Plan requires.",
  },
  {
    t: "Breach reporting",
    d: "Security breaches and suspicious activity are reported at once to the Facility Security Officer, and to the National Response Center and the U.S. Coast Guard as the Facility Security Plan directs.",
  },
] as const;

const reporting = [
  {
    t: "Nightly summaries",
    d: "A nightly activity summary lists patrol times, findings, and any open items.",
  },
  {
    t: "Incident reports",
    d: "Written incident reports are delivered within 24 hours of a reportable incident, with photos.",
  },
  {
    t: "Serious incidents",
    d: "Serious incidents get an immediate call so the site is informed as the situation develops.",
  },
] as const;

const technology = [
  "GPS-verified clock-in and clock-out, and GPS-tracked patrols",
  "Automated reports",
  "License and TWIC expiration tracking, so no officer works a post on an expired credential",
  "Invoices built from verified hours",
] as const;

const transition = [
  {
    t: "Retain current staff",
    d: "Offer to retain current on-site security staff, subject to Rubicon licensing and background standards.",
  },
  {
    t: "Site survey and post orders",
    d: "Survey the property, agree the route, and prepare post orders for the site.",
  },
  {
    t: "FSP training and ride-alongs",
    d: "Train assigned officers on the Facility Security Plan duties that apply to them, and run ride-alongs on the route.",
  },
  {
    t: "Call-out test",
    d: "Test the call-out roster before go-live.",
  },
] as const;

export default function PortSecurityPage() {
  return (
    <>
      <IndustryVideo slug="port-security" dir="services" />
      <section className="border-b border-line">
        <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:py-10">
          <p className="kicker">Ports and marine terminals</p>
          <h1 className="display mt-3 max-w-4xl text-3xl font-semibold uppercase leading-[0.95] sm:text-5xl">
            Port Security
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-7 text-muted sm:text-lg sm:leading-8">
            Rubicon provides uniformed unarmed and armed officers for ports and
            marine terminals. Posts are staffed with TWIC-credentialed officers
            who have port and terminal TWIC experience. Every officer is fully
            licensed before starting.
          </p>
          <p className="mt-4 max-w-3xl text-base leading-7 text-muted sm:text-lg sm:leading-8">
            The company is founded and led by retired law
            enforcement&mdash;retired sheriff&apos;s deputies&mdash;and is a
            Service-Disabled Veteran-Owned Small Business (SDVOSB), registered
            in SAM. Coverage includes a marked patrol vehicle and an armed 24/7
            call-out pool.
          </p>
          <p className="mt-4 max-w-3xl text-sm leading-7 text-muted">
            Standing commercial posts:{" "}
            <Link className="text-white underline" href="/security-guards">
              Security Guards
            </Link>
            .
          </p>
        </div>
      </section>

      <section className="border-b border-line">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <h2 className="display text-3xl font-semibold uppercase">
            Randomized night patrols
          </h2>
          <p className="mt-4 max-w-3xl leading-7 text-muted">
            Officers run randomized night patrols with no pattern: start times,
            direction, and sequence change so the route cannot be predicted.
            Coverage includes perimeters, gates, fences, lighting, buildings and
            equipment, gate and lock checks, and trespass notice. Officers
            document the contact and call law enforcement when a person refuses
            to leave or a crime is in progress.
          </p>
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
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <h2 className="display text-3xl font-semibold uppercase">
            MTSA terminal security
          </h2>
          <p className="mt-4 max-w-3xl leading-7 text-muted">
            Marine terminal work is staffed to the Maritime Transportation
            Security Act requirements that apply at the facility.
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {mtsa.map((item) => (
              <article key={item.t} className="panel p-6">
                <h3 className="display text-2xl font-semibold uppercase">
                  {item.t}
                </h3>
                <p className="mt-3 leading-7 text-muted">{item.d}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-line">
        <div className="mx-auto grid max-w-6xl gap-6 px-4 py-14 sm:px-6 lg:grid-cols-3">
          {reporting.map((item) => (
            <article key={item.t} className="panel p-6">
              <h2 className="display text-2xl font-semibold uppercase">
                {item.t}
              </h2>
              <p className="mt-3 leading-7 text-muted">{item.d}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="border-b border-line">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-2">
          <div>
            <h2 className="display text-3xl font-semibold uppercase">
              Technology
            </h2>
            <p className="mt-4 leading-7 text-muted">
              Rubicon runs its workforce on an integrated GPS timeclock,
              onboarding, and reporting system. Patrols and hours are verified,
              not just reported.
            </p>
            <ul className="mt-6 space-y-4 text-sm leading-6">
              {technology.map((item) => (
                <li key={item} className="border-l border-accent pl-4">
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="display text-3xl font-semibold uppercase">
              Law enforcement coordination
            </h2>
            <p className="mt-4 leading-7 text-muted">
              Officers coordinate with local police, the sheriff, WSP, the U.S.
              Coast Guard, CBP, and other federal agencies. They preserve
              scenes, identify witnesses, brief arriving officers, and provide
              reports, photos, and video for investigations and prosecution.
            </p>
          </div>
        </div>
      </section>

      <section>
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <h2 className="display text-3xl font-semibold uppercase">
            Transition
          </h2>
          <p className="mt-4 max-w-3xl leading-7 text-muted">
            When Rubicon takes over a port or marine terminal post, the handoff
            is planned before the first shift.
          </p>
          <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {transition.map((step, index) => (
              <li key={step.t} className="panel p-5">
                <p className="kicker">0{index + 1}</p>
                <h3 className="display mt-2 text-2xl font-semibold uppercase">
                  {step.t}
                </h3>
                <p className="mt-2 text-sm leading-6 text-muted">{step.d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <CtaBand
        title="Need port or terminal coverage?"
        body="Tell us the site, the hours, and whether the post is armed or unarmed. We will staff it with licensed, TWIC-credentialed officers."
      />
    </>
  );
}
