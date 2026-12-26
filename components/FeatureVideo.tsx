"use client";

import { useEffect, useRef } from "react";
import type { FeatureVideo as Video } from "@/content/types";

/**
 * The walkthrough film at the top of a project page. It plays silently while on screen, unless the
 * visitor prefers reduced motion or has paused it themselves; the native controls always work.
 */
export function FeatureVideo({ video, name }: { video: Video; name: string }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = ref.current;
    if (!v || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let onScreen = false;
    let pausedByVisitor = false;
    // A pause while the film is still on screen came from the controls, not from scrolling away.
    const onPause = () => {
      if (onScreen && !v.ended) pausedByVisitor = true;
    };
    const onPlay = () => {
      pausedByVisitor = false;
    };
    const io = new IntersectionObserver(
      ([entry]) => {
        onScreen = entry.isIntersecting;
        if (!onScreen) v.pause();
        else if (!pausedByVisitor && !v.ended) v.play().catch(() => {});
      },
      { threshold: 0.35 },
    );
    v.addEventListener("pause", onPause);
    v.addEventListener("play", onPlay);
    io.observe(v);
    return () => {
      io.disconnect();
      v.removeEventListener("pause", onPause);
      v.removeEventListener("play", onPlay);
    };
  }, []);

  return (
    <figure>
      <video
        ref={ref}
        className="block w-full rounded-2xl bg-paper-2 ring-1 ring-line"
        style={{ aspectRatio: `${video.width} / ${video.height}`, objectFit: "contain" }}
        src={video.src}
        poster={video.poster}
        aria-label={`${name}: feature walkthrough video`}
        controls
        muted
        playsInline
        preload="metadata"
      />
      <figcaption className="mt-4 flex flex-col gap-2 text-ink-2 md:flex-row md:justify-between md:gap-10">
        <span className="max-w-xl">{video.note}</span>
        <details className="shrink-0 md:max-w-md">
          <summary className="cursor-pointer text-ink underline decoration-line underline-offset-4 hover:decoration-ink">
            What the video shows
          </summary>
          <ol className="mt-3 list-decimal space-y-1 pl-5">
            {video.chapters.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ol>
        </details>
      </figcaption>
    </figure>
  );
}
