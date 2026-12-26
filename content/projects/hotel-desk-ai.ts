import type { Project } from "../types";

const hotelDeskAi: Project = {
  slug: "hotel-desk-ai",
  name: "Hotel Desk AI",
  group: "dev",
  pitch: "Hotel decisions, one swipe at a time.",
  summary:
    "A demo of how a duty manager could run a busy shift from a phone. The AI drafts the next action and shows its evidence, and a person approves, rejects or changes it with a swipe. The hotel and its guests are fictional, and nothing is ever sent.",
  status: "Fictional simulation",
  now: "The demo is finished enough to play with, on the web or Android. It isn’t connected to any real hotel.",
  facts: [
    { label: "Status", value: "Fictional simulation · v0.10" },
    { label: "Platform", value: "Android & web" },
    { label: "Setting", value: "Ambergrove House, an invented hotel" },
  ],
  links: [{ label: "Try the demo", href: "https://hotel-ai-seven-blue.vercel.app" }],
  accent: "#0F4A3E",
  onAccent: "#FFFFFF",
  cover: {
    src: "/projects/hotel-desk-ai/cover.webp",
    alt: "Three Hotel Desk AI screens: a queue of actions, a suggested late check-out, and a log of decisions",
    width: 1440,
    height: 960,
  },
  video: {
    src: "/projects/hotel-desk-ai/feature.mp4",
    poster: "/projects/hotel-desk-ai/feature-poster.webp",
    width: 1280,
    height: 720,
    note: "Recorded from the demo. The hotel and guests are fictional.",
    chapters: [
      "Open Hotel Desk AI: run a hotel shift from your phone",
      "Start with what’s urgent",
      "See what will happen",
      "Check the evidence",
      "Swipe right to approve",
      "Look back at any time",
    ],
  },
  features: [
    "One queue for guests, housekeeping, reviews and events",
    "Swipe right to approve, left to reject, down to ask for a rewrite",
    "Each suggestion shows the evidence behind it",
    "Every decision is logged and can be undone",
    "Works offline",
  ],
  stack: ["Android", "JavaScript", "Progressive web app", "Vercel"],
  architecture: [
    "A person makes every decision. The AI only drafts and explains.",
    "The demo runs entirely on the phone with invented data, so it is safe to hand to anyone.",
  ],
  gallery: [
    { src: "/projects/hotel-desk-ai/today.webp", alt: "Overview of a hotel shift with nine decisions waiting", width: 600, height: 1298, caption: "Today" },
    { src: "/projects/hotel-desk-ai/decisions.webp", alt: "A log of decisions with an undo button", width: 600, height: 1298, caption: "Decisions" },
  ],
};

export default hotelDeskAi;
