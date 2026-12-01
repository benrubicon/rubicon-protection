"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";

function subscribe(onStoreChange: () => void) {
  const media = window.matchMedia("(prefers-reduced-motion: reduce)");
  media.addEventListener("change", onStoreChange);
  return () => media.removeEventListener("change", onStoreChange);
}

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function IndustryVideo({
  slug,
  dir = "industries",
  alt,
}: {
  slug: string;
  dir?: string;
  alt: string;
}) {
  const reducedMotion = useSyncExternalStore(subscribe, prefersReducedMotion, () => true);
  const ref = useRef<HTMLVideoElement>(null);
  const base = `/video/${dir}/${slug}`;

  useEffect(() => {
    const video = ref.current;
    if (!video) {
      return;
    }
    video.muted = true;
    // Only decode video while it is on screen; this keeps phone scrolling smooth.
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          video.play()?.catch(() => {
            /* Autoplay can be blocked; the poster stays visible. */
          });
        } else {
          video.pause();
        }
      },
      { threshold: 0.05 },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, [reducedMotion]);

  return (
    <section className="border-b border-line">
      <div className="mx-auto max-w-6xl px-0 py-0 sm:px-6 sm:py-6">
        <div className="relative aspect-video overflow-hidden bg-black sm:photo-frame lg:aspect-[21/9]">
          {/* Poster is the LCP image; the video uses preload=metadata, not the full file. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`${base}-poster.jpg`}
            alt={alt}
            className="absolute inset-0 h-full w-full object-cover"
            fetchPriority="high"
            decoding="async"
          />
          {reducedMotion ? null : (
            <video
              ref={ref}
              className="absolute inset-0 h-full w-full object-cover"
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              poster={`${base}-poster.jpg`}
              aria-hidden
            >
              <source src={`${base}-sm.mp4`} type="video/mp4" media="(max-width: 640px)" />
              <source src={`${base}.mp4`} type="video/mp4" />
              <source src={`${base}.webm`} type="video/webm" />
            </video>
          )}
        </div>
      </div>
    </section>
  );
}
