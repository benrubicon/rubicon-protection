"use client";

import { useEffect, useRef, useState } from "react";
import { HeroMedia } from "@/components/HeroMedia";
import { photos } from "@/lib/photos";
import { HeroCtas } from "@/components/hero-options/HeroCtas";
import { ScrollCue } from "@/components/hero-options/ScrollCue";
import { heroPhrases } from "@/components/hero-options/phrases";
import { usePrefersReducedMotion } from "@/components/hero-options/usePrefersReducedMotion";

const INTRO_START_MS = 700;
const CHAR_MS = 70;
const LINE_GAP_MS = 160;
const HOLD_MS = 1100;
const FADE_MS = 850;
const PHRASE_MS = 7000;
const SLOGAN = ["ONE CALL.", "EVERY POST COVERED."] as const;

export function HeroOptionA() {
  const reducedMotion = usePrefersReducedMotion();
  const [intro, setIntro] = useState<"on" | "fading" | "off">("on");
  const [lines, setLines] = useState(["", ""]);
  const [active, setActive] = useState(0);
  const [leaving, setLeaving] = useState<number | null>(null);
  const doneRef = useRef(false);
  const timers = useRef<number[]>([]);

  const skip = () => {
    if (doneRef.current) return;
    doneRef.current = true;
    timers.current.forEach((id) => window.clearTimeout(id));
    timers.current = [];
    setIntro("fading");
    const id = window.setTimeout(() => setIntro("off"), FADE_MS);
    timers.current.push(id);
  };

  useEffect(() => {
    doneRef.current = false;

    if (reducedMotion) {
      doneRef.current = true;
      const id = window.setTimeout(() => setIntro("off"), 0);
      timers.current.push(id);
      return () => {
        timers.current.forEach((tid) => window.clearTimeout(tid));
      };
    }

    document.documentElement.classList.add("hero-opt-lock");
    const later = (ms: number, fn: () => void) => {
      const id = window.setTimeout(fn, ms);
      timers.current.push(id);
    };

    later(INTRO_START_MS, () => {
      let t = 0;
      SLOGAN.forEach((line, lineIndex) => {
        line.split("").forEach((_, charIndex) => {
          later(t, () => {
            setLines((prev) => {
              const next = [...prev];
              next[lineIndex] = line.slice(0, charIndex + 1);
              return next;
            });
          });
          t += CHAR_MS;
        });
        t += LINE_GAP_MS;
      });
      later(t + HOLD_MS, skip);
    });

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape" || event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        skip();
      }
    };
    window.addEventListener("keydown", onKey);

    return () => {
      document.documentElement.classList.remove("hero-opt-lock");
      timers.current.forEach((id) => window.clearTimeout(id));
      window.removeEventListener("keydown", onKey);
    };
  }, [reducedMotion]);

  useEffect(() => {
    if (intro !== "off") {
      document.documentElement.classList.add("hero-opt-lock");
    } else {
      document.documentElement.classList.remove("hero-opt-lock");
    }
    return () => document.documentElement.classList.remove("hero-opt-lock");
  }, [intro]);

  useEffect(() => {
    if (intro !== "off" || reducedMotion) return;
    const timeouts: number[] = [];
    const id = window.setInterval(() => {
      setActive((current) => {
        setLeaving(current);
        timeouts.push(
          window.setTimeout(() => setLeaving(null), 700),
        );
        return (current + 1) % heroPhrases.length;
      });
    }, PHRASE_MS);
    return () => {
      window.clearInterval(id);
      timeouts.forEach((t) => window.clearTimeout(t));
    };
  }, [intro, reducedMotion]);

  const showIntro = intro !== "off";

  return (
    <section className="hero hero-opt hero-opt-a relative isolate overflow-hidden border-b border-line bg-black">
      <HeroMedia />
      <div className="hero-opt-shade absolute inset-0" aria-hidden />

      <div className="hero-opt-a__stage relative z-10 flex min-h-[inherit] items-center justify-center px-4 text-center sm:px-6">
        <div className="w-full max-w-5xl">
          <h1 className="sr-only">
            One Call. Every Post Covered.
          </h1>
          <div className="hero-opt-phrases" aria-hidden={showIntro}>
            {heroPhrases.map((phrase, index) => {
              const state =
                index === active
                  ? "is-active"
                  : index === leaving
                    ? "is-leaving"
                    : "";
              return (
                <p
                  key={`${phrase.lead}-${phrase.accent}`}
                  className={`hero-opt-phrase display ${state}`}
                >
                  <span>{phrase.lead}</span>{" "}
                  <em>{phrase.accent}</em>
                </p>
              );
            })}
          </div>
          <HeroCtas className={`hero-opt-a__ctas mt-8 justify-center${intro === "off" ? " is-shown" : ""}`} />
        </div>
      </div>
      <ScrollCue />

      {showIntro ? (
        <div
          className={`hero-opt-intro ${intro === "fading" ? "is-done" : ""}`}
          onClick={skip}
          role="dialog"
          aria-label="Rubicon introduction. Click or press Escape to skip."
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
            <div className="hero-opt-intro__slogan" aria-hidden>
              {SLOGAN.map((full, index) => (
                <p key={full} className="hero-opt-intro__line display">
                  {lines[index]}
                  {index === (lines[1] ? 1 : 0) && intro === "on" ? (
                    <span className="hero-opt-intro__caret" />
                  ) : null}
                </p>
              ))}
            </div>
            <p className="hero-opt-intro__skip">Click or press Esc to skip</p>
          </div>
        </div>
      ) : null}
    </section>
  );
}
