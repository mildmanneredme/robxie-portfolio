import type { Project } from "../types";

const groovessa: Project = {
  slug: "groovessa",
  name: "Groovessa",
  group: "dev",
  pitch: "A mixing lab where the DJ plans its own set.",
  summary:
    "An early experiment in letting software mix music by itself. Pick a length and an energy shape, and it plans a set, lines up two decks and blends from one groove to the next. You can step in at any time, then rate each blend.",
  status: "Early experiment",
  creatorNote: [
    "Groovessa was something I collaborated on with a colleague who is quite an active DJ.",
    "We were looking at the idea of developing simple mixing capabilities that enable restaurant owners to curate their playlists in a much more fluid manner.",
  ],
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
    note: "Recorded from the prototype. This video has no sound.",
    chapters: [
      {
        at: 0,
        title: "Set it up",
        shows: [
          "Groovessa: a DJ that plans its own set",
          "Here’s the whole lab, on one page",
          "Pick a length and the shape of the night",
          "Turn the energy up or down",
        ],
      },
      {
        at: 14.8,
        title: "Let it play",
        shows: [
          "Then press start",
          "Deck A opens the set",
          "Deck B comes in, right on the beat",
        ],
      },
      {
        at: 29.9,
        title: "Step in",
        shows: [
          "Tell it how the blend felt",
          "Skip ahead, and it finds the next phrase",
          "See every track it has lined up",
          "And why each handoff happened when it did",
          "Or take over the decks yourself",
        ],
      },
      {
        at: 46.7,
        title: "How it works",
        shows: [
          "Plan: It draws an energy curve, then picks a groove for each part of it.",
          "Line up: The next groove waits on the other deck, matched to the beat.",
          "Blend: One deck fades down as the other rises, over a whole phrase.",
          "Learn: Your ratings stay in the browser, ready to compare.",
        ],
      },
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
