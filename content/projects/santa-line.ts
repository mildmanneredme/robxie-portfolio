import type { Project } from "../types";

const santaLine: Project = {
  slug: "santa-line",
  name: "Santa Line",
  group: "live",
  pitch: "A real two-way phone call with Santa, booked by a parent.",
  summary:
    "A parent books a time, tells Santa a little about their child, and stays close by while the phone rings. Santa answers live, knows the child’s name and their good news from the year, and listens to what they have to say. Bookings open each December.",
  status: "Live · seasonal",
  now: "Santa has hung up for this year. The site stays online and bookings open again on 1 December 2027.",
  facts: [
    { label: "Status", value: "Live · reopens 1 Dec 2027" },
    { label: "Type", value: "Seasonal web app" },
    { label: "For", value: "Parents and young children" },
  ],
  links: [{ label: "Visit santa-line.com", href: "https://santa-line.com" }],
  accent: "#C8372D",
  onAccent: "#FFFFFF",
  cover: {
    src: "/projects/santa-line/cover.webp",
    alt: "Three Santa Line screens: notes for Santa, an incoming call from Santa Claus, and a confirmed booking",
    width: 1440,
    height: 960,
  },
  video: {
    src: "/projects/santa-line/feature.mp4",
    poster: "/projects/santa-line/feature-poster.webp",
    width: 1280,
    height: 720,
    note: "Recorded from the app with a made-up child and family.",
    chapters: [
      "Open Santa Line: a real phone call with Santa, booked by a parent",
      "Say who it’s for",
      "Tell Santa what matters",
      "Pick a time",
      "Give your consent",
      "It’s booked",
      "The phone rings",
      "They talk with Santa",
      "Or call for a special moment",
    ],
  },
  features: [
    "A live voice conversation in the browser, with nothing to install",
    "Personal details from the parent, such as wishes, pets and proud moments",
    "Calls for other occasions, such as feeling poorly or a big day ahead",
    "A choice of Santa voices",
    "Santa never promises a specific present",
    "Parental consent before booking, and private sign-in by email code",
  ],
  stack: ["Next.js", "TypeScript", "ElevenLabs Agents", "Upstash Redis", "Resend", "Stripe", "Vitest", "Vercel"],
  pipeline: [
    { step: "Book", detail: "A parent gives consent, adds a few details and picks a time." },
    { step: "Prepare", detail: "Those details become a short private brief for that one call." },
    { step: "Ring", detail: "The call screen opens and the child taps to answer." },
    { step: "Talk", detail: "A voice agent listens and replies in real time, within a set call length." },
  ],
  architecture: [
    "Designed around the grown-up: a parent books, consents and stays with the child for the call.",
    "Only the signed-in parent can see their bookings and calls.",
    "One seasonal switch opens and closes bookings, so the site rests politely for the rest of the year.",
  ],
  gallery: [
    { src: "/projects/santa-line/b1b.webp", alt: "Booking step asking who Santa is calling, filled in for a made-up child named Oliver", width: 600, height: 1298, caption: "Who is Santa calling?" },
    { src: "/projects/santa-line/b3.webp", alt: "Booking step with a choice of days and times", width: 600, height: 1298, caption: "Pick a time" },
  ],
};

export default santaLine;
