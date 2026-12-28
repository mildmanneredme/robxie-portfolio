"use client";

import { useEffect, useRef, useState } from "react";
import type { FeatureVideo as Video } from "@/content/types";

const clock = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;

/**
 * The walkthrough film at the top of a project page. It plays silently while on screen, unless the
 * visitor prefers reduced motion or has paused it themselves. The control bar sits beneath the
 * footage because the captions are part of the picture.
 */
export function FeatureVideo({ video, name }: { video: Video; name: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [time, setTime] = useState(0);
  const [length, setLength] = useState(0);
  const [full, setFull] = useState(false);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    // The metadata can arrive before React attaches its handlers.
    if (v.duration) setLength(v.duration);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let onScreen = false;
    let pausedByVisitor = false;
    // A pause while the film is still on screen came from the visitor, not from scrolling away.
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

  // The control bar stays behind on the page in full screen, so the browser's own controls take over.
  useEffect(() => {
    const onChange = () => setFull(document.fullscreenElement === ref.current);
    document.addEventListener("fullscreenchange", onChange);
    return () => document.removeEventListener("fullscreenchange", onChange);
  }, []);

  const toggle = () => {
    const v = ref.current;
    if (!v) return;
    if (v.paused) v.play().catch(() => {});
    else v.pause();
  };

  const jumpTo = (at: number) => {
    const v = ref.current;
    if (!v) return;
    v.currentTime = at;
    setTime(at);
    v.play().catch(() => {});
  };
  // A seek can land a hair before the time asked for.
  const current = video.chapters.findLastIndex((c) => time >= c.at - 0.05);

  const fullScreen = () => {
    const v = ref.current as (HTMLVideoElement & { webkitEnterFullscreen?: () => void }) | null;
    if (v?.requestFullscreen) v.requestFullscreen().catch(() => {});
    else v?.webkitEnterFullscreen?.(); // iPhone
  };

  return (
    <figure>
      <div className="panel p-2 sm:p-2.5">
        <video
          ref={ref}
          className="block w-full cursor-pointer rounded-control bg-paper object-contain"
          style={{ aspectRatio: `${video.width} / ${video.height}` }}
          src={video.src}
          poster={video.poster}
          aria-label={`${name}: feature walkthrough video`}
          muted
          playsInline
          preload="metadata"
          controls={full}
          onClick={full ? undefined : toggle}
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          onLoadedMetadata={(e) => setLength(e.currentTarget.duration)}
          onTimeUpdate={(e) => setTime(e.currentTarget.currentTime)}
        />
        <div className="small flex items-center gap-3 pt-2 tabular-nums sm:gap-[1.125rem] sm:pt-2.5">
          <button
            type="button"
            onClick={toggle}
            aria-label={playing ? "Pause video" : "Play video"}
            className="grid h-11 w-11 shrink-0 cursor-pointer place-items-center rounded-control bg-ink text-paper hover:bg-white"
          >
            <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
              <path d={playing ? "M6.5 5h4v14h-4zM13.5 5h4v14h-4z" : "M7 4.5v15l12.5-7.5z"} />
            </svg>
          </button>
          <span>{clock(time)}</span>
          <input
            type="range"
            className="scrubber min-w-0 flex-1"
            aria-label="Position in video"
            aria-valuetext={`${clock(time)} of ${clock(length)}`}
            min={0}
            max={length || 1}
            step={0.1}
            value={time}
            style={{ "--played": `${length ? (time / length) * 100 : 0}%` } as React.CSSProperties}
            onChange={(e) => {
              const t = Number(e.currentTarget.value);
              setTime(t);
              if (ref.current) ref.current.currentTime = t;
            }}
          />
          <span>{clock(length)}</span>
          <button
            type="button"
            onClick={fullScreen}
            aria-label="Full screen"
            className="grid h-11 w-11 shrink-0 cursor-pointer place-items-center rounded-control text-ink-2 hover:text-ink"
          >
            <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
              <path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5" />
            </svg>
          </button>
        </div>
      </div>
      <ol aria-label="Video chapters" className="mt-3 grid gap-x-4 sm:grid-cols-2 lg:flex">
        {video.chapters.map((c, i) => (
          <li key={c.at} className="lg:flex-1">
            <button
              type="button"
              onClick={() => jumpTo(c.at)}
              aria-current={i === current ? "true" : undefined}
              className={`small flex min-h-11 w-full cursor-pointer items-baseline gap-3 border-t py-2.5 text-left transition-colors hover:text-ink ${
                i === current ? "border-ink text-ink" : "border-line text-ink-2"
              }`}
            >
              <span className="tabular-nums">{clock(c.at)}</span>
              <span>{c.title}</span>
            </button>
          </li>
        ))}
      </ol>
      <figcaption className="small mt-4 grid gap-x-16 gap-y-2 text-ink-2 md:grid-cols-2">
        <span className="max-w-xl">{video.note}</span>
        <details className="md:justify-self-end">
          <summary className="cursor-pointer text-ink">What the video shows</summary>
          {video.chapters.map((c) => (
            <div key={c.at} className="mt-3">
              <p className="text-ink">{c.title}</p>
              <ul className="mt-1 space-y-1">
                {c.shows.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
            </div>
          ))}
        </details>
      </figcaption>
    </figure>
  );
}
