import Link from "next/link";

const options = [
  { id: "a", href: "/hero-a", label: "A" },
  { id: "b", href: "/hero-b", label: "B" },
  { id: "c", href: "/hero-c", label: "C" },
] as const;

export function HeroPreviewChrome({
  current,
}: {
  current: "a" | "b" | "c";
}) {
  return (
    <nav
      aria-label="Hero preview options"
      className="hero-preview-chrome fixed bottom-4 right-4 z-40 rounded-sm border border-white/20 bg-black/80 px-3 py-2 text-white shadow-lg backdrop-blur-sm"
    >
      <p className="text-[0.62rem] font-semibold uppercase tracking-[0.16em] text-zinc-400">
        Preview only — not live
      </p>
      <div className="mt-1.5 flex items-center gap-1">
        {options.map((option) => (
          <Link
            key={option.id}
            href={option.href}
            className={`display min-w-8 px-2 py-1 text-center text-sm font-semibold uppercase ${
              current === option.id
                ? "bg-accent text-black"
                : "text-white hover:bg-white/10"
            }`}
            aria-current={current === option.id ? "page" : undefined}
          >
            {option.label}
          </Link>
        ))}
      </div>
    </nav>
  );
}
