import Image from "next/image";
import Link from "next/link";
import { CtaBand } from "@/components/CtaBand";
import { NationwideBand } from "@/components/NationwideBand";
import { industries } from "@/lib/industries";
import { services } from "@/lib/site";

/** Homepage body below the hero. */
export function HomeBelowHero() {
  return (
    <>
      <section className="border-b border-line">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <p className="kicker">How we support clients</p>
          <h2 className="display mt-3 text-3xl font-semibold uppercase sm:text-4xl">
            We staff the post within 24 hours
          </h2>
          <p className="mt-4 max-w-3xl text-muted leading-7">
            Commercial clients call Rubicon when they have a need. We staff the
            post within 24 hours, armed or unarmed, with people who are ready
            for the site.
          </p>
        </div>
      </section>

      <section className="border-b border-line">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <p className="kicker">Services</p>
          <h2 className="display mt-3 text-3xl font-semibold uppercase sm:text-4xl">
            How we cover the work
          </h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((service, index) => (
              <Link
                key={service.href}
                href={service.href}
                className="panel flex flex-col p-6"
              >
                <span className="kicker">0{index + 1}</span>
                <h3 className="display mt-3 text-2xl font-semibold uppercase">
                  {service.title}
                </h3>
                <p className="mt-3 flex-1 text-sm leading-6 text-muted">
                  {service.summary}
                </p>
                <span className="link-more mt-6">View service</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <NationwideBand />

      <section className="border-b border-line">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <p className="kicker">Industries</p>
          <h2 className="display mt-3 text-3xl font-semibold uppercase sm:text-4xl">
            Coverage by site type
          </h2>
          <p className="mt-4 max-w-3xl leading-7 text-muted">
            From construction sites to international programs, each industry page
            explains how we staff that kind of work.
          </p>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {industries.map((industry) => {
              const hero = industry.photos[0];
              return (
                <li key={industry.href}>
                  <Link
                    href={industry.href}
                    className="panel flex h-full flex-col"
                  >
                    <figure className="relative max-sm:hidden aspect-[16/10] overflow-hidden border-b border-line">
                      <Image
                        src={hero.src}
                        alt={hero.alt}
                        fill
                        sizes="(min-width: 1024px) 20vw, (min-width: 640px) 50vw, 100vw"
                        className="object-cover"
                      />
                    </figure>
                    <span className="display p-3 text-sm font-semibold uppercase">
                      {industry.title}
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section>
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <p className="kicker">Why Rubicon</p>
          <h2 className="display mt-3 max-w-3xl text-3xl font-semibold uppercase sm:text-4xl">
            We hire people with the experience the post actually requires
          </h2>
          <div className="mt-8 grid gap-8 lg:grid-cols-2">
            <p className="text-muted leading-7">
              Rubicon is the right choice for hard security problems because we
              hire for law enforcement, military, and private-sector experience
              with global reach. That mix matters when a concert gate, a casino
              floor, a warehouse dock, or a traveling principal cannot be covered
              by whoever happens to be available that night.
            </p>
            <ul className="space-y-4 text-sm leading-6">
              <li className="border-l border-accent pl-4">
                Armed and unarmed uniformed guards for businesses and government
                sites.
              </li>
              <li className="border-l border-accent pl-4">
                Executive protection professionals able to work worldwide, with
                insurance that covers those operations.
              </li>
              <li className="border-l border-accent pl-4">
                Event teams selected through a real interview process—not a
                staffing agency sending anyone who will show up.
              </li>
            </ul>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
