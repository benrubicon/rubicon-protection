import { HeroMedia } from "@/components/HeroMedia";
import { site } from "@/lib/site";
import { HeroCtas } from "@/components/hero-options/HeroCtas";
import { ScrollCue } from "@/components/hero-options/ScrollCue";

export function HeroOptionB() {
  return (
    <section className="hero hero-opt hero-opt-b relative isolate overflow-hidden border-b border-line bg-black">
      <HeroMedia />
      <div className="hero-opt-shade absolute inset-0" aria-hidden />

      <div className="hero-opt-b__copy is-animated relative z-10 mx-auto flex w-full max-w-5xl flex-col items-center px-4 text-center sm:px-6">
        <p className="hero-opt-b__kicker kicker">{site.tagline}</p>
        <h1 className="hero-opt-b__title display font-bold uppercase leading-[0.9]">
          <span className="hero-opt-b__line hero-opt-b__line--1">One Call.</span>
          <span className="hero-opt-b__line hero-opt-b__line--2">
            Every Post <em>Covered.</em>
          </span>
        </h1>
        <span className="hero-opt-b__rule" aria-hidden />
        <p className="hero-opt-b__lead mt-6 max-w-2xl text-base leading-7 text-zinc-200 sm:text-lg sm:leading-8">
          Rubicon Protection is the prime contractor for security work across
          the country. One contract, one point of contact, and we staff every
          post in every city with vetted armed and unarmed officers, event
          teams, and executive protection details.
        </p>
        <HeroCtas className="hero-opt-b__ctas mt-8 justify-center" />
      </div>
      <ScrollCue />
    </section>
  );
}
