import type { Project } from "../types";

const heardvine: Project = {
  slug: "heardvine",
  name: "Heardvine",
  group: "live",
  pitch: "The news, as heard on podcasts. Every headline is playable evidence.",
  summary:
    "A fully automated news site whose only sources are podcasts. Each day it listens to finance, travel, tech and AI shows, pulls out what’s newsworthy, and publishes a front page where every headline links to the exact moment it was said.",
  status: "Live",
  now: "The site is online, with more than 50 past editions to read. The show list has grown to over 125 and there’s a new Travel section. New editions have been less regular since the daily run moved to a new scheduler in October.",
  facts: [
    { label: "Status", value: "Live" },
    { label: "Type", value: "Automated publication" },
    { label: "Sources", value: "125+ podcasts" },
  ],
  links: [{ label: "Read heardvine", href: "https://heardvine.vercel.app" }],
  accent: "#8B5CF6",
  onAccent: "#FFFFFF",
  cover: {
    src: "/projects/heardvine/site-desktop.webp",
    alt: "Heardvine front page with a lead story and a wire of timestamped headlines",
    width: 1440,
    height: 900,
    position: "left top",
  },
  video: {
    src: "/projects/heardvine/feature.mp4",
    poster: "/projects/heardvine/feature-poster.webp",
    width: 1280,
    height: 720,
    note: "Recorded from the site with a demo edition. The shows, people and quotes are made up.",
    chapters: [
      "Open Heardvine: the news, as heard on podcasts",
      "Play the quote behind a headline",
      "Skim the other sections",
      "Open a story to see who said it",
      "Read an edition for one topic",
      "Browse every show it listens to",
      "And follow the ones you like",
    ],
  },
  features: [
    "A daily front page, fully automated with no human approval step",
    "Punchy but strictly factual headlines, each backed by an attributed quote",
    "Timestamp deep links into the source episode",
    "Sections for Finance, Travel, Tech and AI; categories are data, not code",
    "A browsable directory of every show it follows",
  ],
  stack: ["Python", "uv", "ffmpeg", "yt-dlp", "LLM extraction", "Next.js", "Supabase Postgres", "Render", "Vercel"],
  pipeline: [
    { step: "Ingest", detail: "Poll a registry of verified podcast RSS feeds for new episodes." },
    { step: "Transcribe", detail: "A transcript ladder tries free sources first and falls back to paid speech-to-text." },
    { step: "Extract", detail: "An LLM pulls newsworthy items, quotes and timestamps from each episode." },
    { step: "Edit", detail: "A second LLM pass acts as front-page editor, ranking and writing headlines." },
    { step: "Publish", detail: "The site and newsletter update from Postgres." },
  ],
  architecture: [
    "Two deployables in one repo: a scheduled Python pipeline and a Next.js reader site.",
    "Each episode commits independently, so one bad transcript never sinks the day’s edition.",
    "Output health is monitored separately from process exit codes.",
  ],
  next: ["Getting back to a new edition every day", "Smaller, cheaper audio processing", "More categories"],
  gallery: [
    { src: "/projects/heardvine/site-mobile.webp", alt: "Heardvine front page on a phone", width: 600, height: 1298, caption: "Mobile front page" },
  ],
};

export default heardvine;
