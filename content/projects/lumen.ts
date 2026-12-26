import type { Project } from "../types";

const lumen: Project = {
  slug: "lumen",
  name: "Lumen",
  group: "writing",
  pitch: "A techno-thriller about the day democracy finally becomes real.",
  summary:
    "Adrian Marsh helped build Silicon Valley, then walked away to teach ethics. When his name surfaces in a conspiracy he knows nothing about, he is pulled into a covert network of specialists (Tallinn, Berlin, Geneva, Reykjavik, Davos, Washington) building a single weapon: total, irreversible transparency. Hunting them are a council of billionaires and a meticulous contract killer.",
  status: "Private reading room",
  creatorNote: [
    "Lumen is a project I’ve been working on for many years, but I never had the opportunity to really bring it to life until I was able to use AI to help with planning the story, generating the concepts, and then eventually implementing them.",
  ],
  now: "The latest full draft is about 138,000 words. Invited readers can read or listen in a private reading room.",
  facts: [
    { label: "Access", value: "Reading room · access code required" },
    { label: "Genre", value: "Techno-thriller" },
    { label: "Length", value: "~138,000 words" },
  ],
  links: [{ label: "Visit reading room (access code required)", href: "https://lumen-phi-five.vercel.app/" }],
  accent: "#C9A227",
  onAccent: "#14120E",
  cover: {
    src: "/projects/lumen/cover.webp",
    alt: "Lumen cover: gold threads of light spreading across a dark city at night",
    width: 1024,
    height: 1536,
  },
  loop: { src: "/projects/lumen/loop.mp4", poster: "/projects/lumen/art.webp" },
  video: {
    src: "/projects/lumen/feature.mp4",
    poster: "/projects/lumen/feature-poster.webp",
    width: 1280,
    height: 720,
    note: "Recorded from the reading room. The text on the page is a stand-in, so there are no spoilers.",
    chapters: [
      {
        at: 0,
        title: "The story",
        shows: [
          "Lumen: a novel, and a room to read it in",
          "One man walked away from Silicon Valley",
          "Until someone starts to shape his story",
        ],
      },
      {
        at: 12.2,
        title: "Read and listen",
        shows: [
          "Come in with an access code",
          "Press play and the words light up",
          "The painting changes with the scene",
          "Click any sentence to hear it",
        ],
      },
      {
        at: 38,
        title: "Make it yours",
        shows: [
          "Move between 89 chapters",
          "Bigger text, or a different narrator",
          "Hide the art and just read",
          "Or take it with you",
        ],
      },
      {
        at: 61,
        title: "How it’s made",
        shows: [
          "Plan: A living plan and a style guide come first, like a spec for software.",
          "Draft: Each draft is reviewed and revised, and every version is kept.",
          "Narrate: AI voices read the book, and each sentence is timed to the sound.",
          "Paint: Each scene gets a painting, matched to its place in the story.",
          "Protect: The text and audio stay private and open only with a code.",
        ],
      },
    ],
  },
  features: [
    "Democracy versus oligarchy",
    "Technology as both oppressor and liberator",
    "The ethics of doing terrible things for noble causes",
    "Betrayal, loyalty, and transparency as a weapon",
  ],
  stack: ["Markdown drafts", "Claude Code", "Custom feedback skill", "Python build script"],
  pipeline: [
    { step: "Plan", detail: "A living novel plan, research, and an author study of the genre." },
    { step: "Voice", detail: "A style guide calibrated from my own earlier essays, with numbered rewrite directives." },
    { step: "Draft", detail: "Versioned manuscript drafts, developed through successive revision passes." },
    { step: "Revise", detail: "Inline feedback markers are sorted by a Claude Code skill I wrote and applied consistently across plan, style guide and draft." },
    { step: "Compile", detail: "A Python script builds the manuscript into a formatted Word file." },
  ],
  architecture: [
    "Writing a novel like software: versioned drafts, a spec (the plan), a style guide, and review passes.",
    "Editorial critiques and consistency checks between drafts catch drift in names, plot and voice.",
  ],
  galleryTitle: "Cover studies",
  gallery: [
    { src: "/projects/lumen/study-b.webp", alt: "Cover study: a lone figure in a vast dark server hall under a shaft of gold light", width: 1024, height: 1536, caption: "Alternate cover study" },
  ],
};

export default lumen;
