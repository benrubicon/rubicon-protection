import Link from "next/link";
import { CredentialStrip } from "@/components/CredentialStrip";
import { LogoMark } from "@/components/LogoMark";
import { industries } from "@/lib/industries";
import { serviceNav, site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="site-footer mt-auto border-t border-line bg-charcoal">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-3">
            <LogoMark
              width={96}
              height={96}
              className="h-24 w-24 object-contain"
            />
            <div>
              <p className="display text-sm font-semibold uppercase tracking-[0.16em]">
                Rubicon Protection
              </p>
              <p className="mt-1 text-sm text-muted">{site.tagline}</p>
            </div>
          </div>
          <p className="mt-4 max-w-sm text-sm leading-6 text-muted">
            Executive protection, event security, and uniformed guards for
            commercial clients. Arizona based. Worldwide reach.
          </p>
        </div>

        <div>
          <p className="kicker">Contact</p>
          <ul className="mt-3 space-y-2 text-sm">
            <li>
              <a className="text-white hover:underline" href={`tel:${site.phoneTel}`}>
                {site.phoneDisplay}
              </a>
            </li>
            <li>
              <a
                className="text-white hover:underline"
                href={`mailto:${site.email}`}
              >
                {site.email}
              </a>
            </li>
            <li>
              <Link className="text-white hover:underline" href="/about">
                About Us
              </Link>
            </li>
            <li>
              <Link className="text-white hover:underline" href="/contact">
                Get a Quote
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <p className="kicker">Services</p>
          <ul className="mt-3 space-y-2 text-sm">
            {serviceNav.map((item) => (
              <li key={item.href}>
                <Link className="text-white hover:underline" href={item.href}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="kicker">Industries</p>
          <ul className="mt-3 space-y-2 text-sm">
            <li>
              <Link className="text-white hover:underline" href="/industries">
                All industries
              </Link>
            </li>
            {industries.map((item) => (
              <li key={item.href}>
                <Link className="text-white hover:underline" href={item.href}>
                  {item.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <CredentialStrip className="border-t" />
      <div className="border-t border-line">
        <div className="mx-auto max-w-6xl px-4 py-5 text-xs leading-5 text-muted sm:px-6 sm:text-sm">
          <p>
            © {new Date().getFullYear()} {site.legalName}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
