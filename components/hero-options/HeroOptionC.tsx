"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { HeroMedia } from "@/components/HeroMedia";
import { photos } from "@/lib/photos";
import { site } from "@/lib/site";
import { HeroCtas } from "@/components/hero-options/HeroCtas";
import { usePrefersReducedMotion } from "@/components/hero-options/usePrefersReducedMotion";

const stills = [photos.officer, photos.teslaRear, photos.ioniqFront] as const;

export function HeroOptionC() {
  const reducedMotion = usePrefersReducedMotion();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!reducedMotion) {
      document.documentElement.classList.add("hero-opt-cover");
    }
    const delay = reducedMotion ? 0 : 720;
    const id = window.setTimeout(() => {
      document.documentElement.classList.remove("hero-opt-cover");
      setOpen(true);
    }, delay);
    return () => {
      window.clearTimeout(id);
      document.documentElement.classList.remove("hero-opt-cover");
    };
  }, [reducedMotion]);

  const state = open ? (reducedMotion ? "is-static" : "is-open") : "is-closed";

  return (
    <section
      className={`hero hero-opt hero-opt-c relative isolate overflow-hidden border-b border-line bg-black ${state}`}
    >
      <div className="hero-opt-c__media absolute inset-0">
        <HeroMedia />
        <div className="hero-opt-shade absolute inset-0" aria-hidden />
      </div>

      <div className="hero-opt-c__logo-hold" aria-hidden={open}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/rubicon-brand-photos/logo-lion-360.png"
          alt=""
          width={360}
          height={360}
          className="hero-opt-c__logo"
        />
      </div>

      <div className="hero-opt-c__copy relative z-10 mx-auto flex w-full max-w-6xl flex-col justify-end px-4 pb-12 sm:px-6 sm:pb-16 lg:flex-row lg:items-end lg:justify-between lg:gap-10">
        <div className="max-w-3xl">
          <p className="hero-opt-c__kicker kicker">{site.tagline}</p>
          <h1 className="hero-opt-c__title display mt-4 font-bold uppercase leading-[0.9]">
            One Call. Every Post Covered.
          </h1>
          <p className="hero-opt-c__lead mt-6 max-w-2xl text-base leading-7 text-zinc-200 sm:text-lg sm:leading-8">
            Rubicon Protection is the prime contractor for security work across
            the country. One contract, one point of contact, and we staff every
            post in every city.
          </p>
          <HeroCtas className="hero-opt-c__ctas mt-8" />
        </div>

        <ul className="hero-opt-c__stills mt-8 hidden max-w-xs flex-col gap-3 lg:flex">
          {stills.map((photo) => (
            <li key={photo.src} className="hero-opt-c__still">
              <Image
                src={photo.src}
                alt={photo.alt}
                width={photo.width}
                height={photo.height}
                sizes="(min-width: 1024px) 16vw, 30vw"
                className="h-full w-full object-cover"
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
