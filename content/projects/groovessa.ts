import type { Project } from "../types";

const groovessa: Project = {
  slug: "groovessa",
  name: "Groovessa",
  group: "dev",
  pitch: "A mixing lab where the DJ plans its own set.",
  summary:
    "An early experiment in letting software mix music by itself. Pick a length and an energy shape, and it plans a set, lines up two decks and blends from one groove to the next. You can step in at any time, then rate each blend.",
  status: "Early experiment",
  now: "A small working lab that’s online to try. It’s here because it’s fun, not because it’s finished.",
  facts: [
    { label: "Status", value: "Early experiment · v0.2" },
    { label: "Type", value: "Browser music lab" },
    { label: "Music", value: "Grooves made in the browser" },
  ],
  links: [{ label: "Try the lab", href: "https://groovessa.vercel.app" }],
  accent: "#3657E3",
  onAccent: "#FFFFFF",
  cover: {
    src: "/projects/groovessa/cover.webp",
    alt: "Groovessa mixing lab: Hear one groove become the next, above the set controls",
    width: 1440,
    height: 855,
  },
  video: {
    src: "/projects/groovessa/feature.mp4",
    poster: "/projects/groovessa/feature-poster.webp",
    width: 1280,
    height: 720,
    note: "Recorded from the live prototype. This video has no sound.",
    chapters: [
      "Open Groovessa: a DJ that plans its own set",
      "Choose a length and an energy, then start",
      "It mixes from one deck to the other",
      "Tell it how the blend felt",
      "See what’s coming up in the set",
    ],
  },
  features: [
    "Plans a whole set around an energy curve",
    "Blends between two decks on the beat",
    "Skip ahead, take over or stop at any time",
    "Rate each handoff as smooth or rough",
    "Every sound is generated in the browser, and ratings stay there too",
  ],
  stack: ["JavaScript", "Web Audio", "HTML", "CSS", "Vercel"],
  architecture: [
    "Handoffs are scheduled ahead on the audio clock, so a busy page doesn’t knock the beat out.",
    "Using simple generated grooves keeps the question narrow: can the planning and blending feel right?",
  ],
  next: ["Learn from the ratings", "Decide if it deserves to become a product"],
  gallery: [
    { src: "/projects/groovessa/plan.webp", alt: "The planned order of grooves in the set", width: 1440, height: 855, caption: "The set plan" },
    { src: "/projects/groovessa/rate.webp", alt: "Buttons for rating a handoff as smooth or rough", width: 1440, height: 855, caption: "Rating a handoff" },
  ],
};

export default groovessa;
