"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { HeroMedia } from "@/components/HeroMedia";
import { photos } from "@/lib/photos";
import { HERO_INTRO_STORAGE_KEY } from "@/lib/hero-intro";
import { HeroCtas } from "@/components/hero-options/HeroCtas";
import { ScrollCue } from "@/components/hero-options/ScrollCue";
import {
  HERO_HEADLINE,
  HERO_HEADLINE_ACCENT,
  HERO_HEADLINE_LEAD,
  heroServices,
} from "@/components/hero-options/phrases";
import { usePrefersReducedMotion } from "@/components/hero-options/usePrefersReducedMotion";

const INTRO_START_MS = 700;
const CHAR_MS = 70;
const HOLD_MS = 1100;
const FADE_MS = 850;
const SERVICE_MS = 1100;
const SERVICE_FADE_MS = 200;

type Intro = "on" | "fading" | "off";

function markIntroSeen() {
  try {
    sessionStorage.setItem(HERO_INTRO_STORAGE_KEY, "1");
  } catch {
    /* Private mode or blocked storage: the splash may run again next visit. */
  }
}

function shouldSkipIntro() {
  if (document.documentElement.classList.contains("hero-intro-skip")) {
    return true;
  }
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return true;
  }
  try {
    return sessionStorage.getItem(HERO_INTRO_STORAGE_KEY) === "1";
  } catch {
    return true;
  }
}

export function Hero() {
  const reducedMotion = usePrefersReducedMotion();
  // SSR and first hydration always include the splash in the DOM. A blocking
  // <head> script hides it with .hero-intro-skip when it should not play.
  const [intro, setIntro] = useState<Intro>("on");
  const [typed, setTyped] = useState("");
  const [revealed, setRevealed] = useState(false);
  const [active, setActive] = useState(0);
  const [leaving, setLeaving] = useState<number | null>(null);
  const doneRef = useRef(false);
  const timers = useRef<number[]>([]);

  const skip = () => {
    if (doneRef.current) return;
    doneRef.current = true;
    timers.current.forEach((id) => window.clearTimeout(id));
    timers.current = [];
    markIntroSeen();
    setRevealed(true);
    setIntro("fading");
    window.setTimeout(() => {
      document.documentElement.classList.remove("hero-opt-lock");
      document.documentElement.classList.add("hero-intro-skip");
      setIntro("off");
    }, FADE_MS);
  };

  useLayoutEffect(() => {
    if (shouldSkipIntro()) {
      doneRef.current = true;
      document.documentElement.classList.add("hero-intro-skip");
      document.documentElement.classList.remove("hero-opt-lock");
      const hide = window.setTimeout(() => {
        setRevealed(true);
        setIntro("off");
      }, 0);
      return () => window.clearTimeout(hide);
    }

    document.documentElement.classList.add("hero-opt-lock");

    const later = (ms: number, fn: () => void) => {
      const id = window.setTimeout(fn, ms);
      timers.current.push(id);
    };

    later(INTRO_START_MS, () => {
      HERO_HEADLINE.split("").forEach((_, charIndex) => {
        later(charIndex * CHAR_MS, () => {
          setTyped(HERO_HEADLINE.slice(0, charIndex + 1));
        });
      });
      later(HERO_HEADLINE.length * CHAR_MS + HOLD_MS, skip);
    });

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape" || event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        skip();
      }
    };
    window.addEventListener("keydown", onKey);

    return () => {
      timers.current.forEach((id) => window.clearTimeout(id));
      window.removeEventListener("keydown", onKey);
    };
    // skip is stable for this mount-only intro run
  }, []);

  useEffect(() => {
    if (intro !== "off" || reducedMotion) return;
    const timeouts: number[] = [];
    const id = window.setInterval(() => {
      setActive((current) => {
        setLeaving(current);
        timeouts.push(window.setTimeout(() => setLeaving(null), SERVICE_FADE_MS));
        return (current + 1) % heroServices.length;
      });
    }, SERVICE_MS);
    return () => {
      window.clearInterval(id);
      timeouts.forEach((t) => window.clearTimeout(t));
    };
  }, [intro, reducedMotion]);

  const fading = intro === "fading";
  const typedLead = typed.slice(0, HERO_HEADLINE_LEAD.length);
  const typedAccent = typed.slice(HERO_HEADLINE_LEAD.length);

  return (
    <section className="hero hero-opt hero-opt-a relative isolate overflow-hidden border-b border-line bg-black">
      <HeroMedia />
      <div className="hero-opt-shade absolute inset-0" aria-hidden />

      <div className="hero-opt-a__stage relative z-10 flex items-center justify-center px-4 text-center sm:px-6">
        <div
          className={`hero-opt-copy w-full max-w-5xl${revealed ? " is-revealed" : ""}`}
        >
          <h1 className="hero-opt-title display">
            <span>{HERO_HEADLINE_LEAD}</span>
            <em>{HERO_HEADLINE_ACCENT}</em>
          </h1>
          <div className="hero-opt-services" aria-hidden="true">
            {heroServices.map((service, index) => {
              const state =
                index === active
                  ? "is-active"
                  : index === leaving
                    ? "is-leaving"
                    : "";
              return (
                <p
                  key={service}
                  className={`hero-opt-service display ${state}`}
                >
                  {service}
                </p>
              );
            })}
          </div>
          <HeroCtas className="hero-opt-a__ctas mt-8 justify-center" />
        </div>
      </div>
      <ScrollCue />

      {intro !== "off" ? (
        <div
          className={`hero-opt-intro${fading ? " is-done" : ""}`}
          onClick={skip}
          role="dialog"
          aria-label="Introduction"
        >
          <div className="hero-opt-intro__inner">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/rubicon-brand-photos/logo-lion-360.png"
              alt={photos.logo.alt}
              width={360}
              height={360}
              className="hero-opt-intro__logo"
            />
            <p className="hero-opt-intro__name display">RUBICON</p>
            <p className="hero-opt-intro__line display" aria-hidden>
              {typedLead ? <span>{typedLead}</span> : null}
              {typedAccent ? <em>{typedAccent}</em> : null}
              {intro === "on" ? <span className="hero-opt-intro__caret" /> : null}
            </p>
          </div>
        </div>
      ) : null}
    </section>
  );
}
