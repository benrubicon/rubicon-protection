import { eventVenueSecurity } from "@/lib/event-venue-security";

export function EventVenueSecurity() {
  const { heading, intro, seasons } = eventVenueSecurity;

  return (
    <section id="event-venue-security" className="border-b border-line">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <p className="kicker">Ridgefield, Washington</p>
        <h2 className="display mt-3 text-3xl font-semibold uppercase sm:text-4xl">
          {heading}
        </h2>
        <p className="mt-4 max-w-3xl text-sm leading-7 text-muted sm:text-base sm:leading-8">
          {intro}
        </p>
        <ol className="mt-10 space-y-0">
          {seasons.map((season) => (
            <li
              key={season.year}
              className="border-t border-line py-6 first:border-t sm:grid sm:grid-cols-[7rem_1fr] sm:gap-8 sm:py-7"
            >
              <h3 className="display text-2xl font-semibold uppercase">
                {season.year}
              </h3>
              <div className="mt-3 sm:mt-0">
                {"note" in season && season.note ? (
                  <p className="text-sm leading-7 text-muted">{season.note}</p>
                ) : null}
                {season.artists.length > 0 ? (
                  <p
                    className={
                      "note" in season && season.note
                        ? "mt-2 text-sm leading-7 text-white sm:text-base sm:leading-8"
                        : "text-sm leading-7 text-white sm:text-base sm:leading-8"
                    }
                  >
                    {season.artists.join(" · ")}
                  </p>
                ) : null}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
