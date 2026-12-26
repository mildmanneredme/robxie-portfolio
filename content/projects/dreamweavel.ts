import type { Project } from "../types";

const styles = ["watercolor", "3d", "clay", "anime", "pixel", "popup", "paper", "crayon", "pencil", "vector", "mixedmedia"];
const styleNames: Record<string, string> = {
  watercolor: "Watercolour",
  "3d": "3D animated",
  clay: "Claymation",
  anime: "Anime",
  pixel: "Pixel art",
  popup: "Pop-up",
  paper: "Paper cut-out",
  crayon: "Crayon",
  pencil: "Pencil",
  vector: "Vector",
  mixedmedia: "Mixed media",
};

const dreamweavel: Project = {
  slug: "dreamweavel",
  name: "Dreamweavel",
  group: "live",
  pitch: "Just dream it: a picture book starring your child, in minutes.",
  summary:
    "Parents enter a child’s name, age and interests, add a custom character if they like, and choose an art style. Dreamweavel writes the story, illustrates every page with consistent characters, and narrates it with read-along highlighting that helps kids learn to read.",
  status: "Live",
  creatorNote: [
    "It’s about creating that sense of magic and connection between my son and reading, and the association with the words as they’re highlighted and spoken.",
    "The ability to bring family members and friends into the story as well really does make it an inclusive and fun experience.",
  ],
  now: "It’s live. Parents who sign in now land on a home page built around their own books, and the library is quicker to recover when something stalls.",
  facts: [
    { label: "Status", value: "Live" },
    { label: "Type", value: "Consumer web app" },
    { label: "Languages", value: "10" },
  ],
  links: [{ label: "Try Dreamweavel", href: "https://dreamweavel.me" }],
  accent: "#7C3AED",
  onAccent: "#FFFFFF",
  cover: {
    src: "/projects/dreamweavel/book-4.webp",
    alt: "Book cover: Elara and the Snow Bear, a girl hugging a polar bear in the snow",
    width: 1200,
    height: 1200,
  },
  loop: { src: "/projects/dreamweavel/loop.mp4", poster: "/projects/dreamweavel/book-4.webp" },
  video: {
    src: "/projects/dreamweavel/feature.mp4",
    poster: "/projects/dreamweavel/feature-poster.webp",
    width: 1280,
    height: 720,
    note: "Recorded from the app with a sample child. The sample book shows a different art style on each page; a real book keeps one.",
    chapters: [
      {
        at: 0,
        title: "Dream it up",
        shows: [
          "Dreamweavel: picture books starring your child",
          "Say who the story is about",
          "Choose a language, and type any idea",
          "Pick an art style",
        ],
      },
      {
        at: 22.9,
        title: "Read it together",
        shows: [
          "Watch the book come together",
          "Open the cover",
          "Let it read aloud, word by word",
          "This sample shows a new style on each page",
        ],
      },
      {
        at: 51.7,
        title: "One idea, many looks",
        shows: [
          "A space race in 3D",
          "A pop-up palace",
          "A day made of clay",
          "A snow bear in soft pencil",
        ],
      },
      {
        at: 62.3,
        title: "How it works",
        shows: [
          "Write: AI writes the whole story first, with a picture plan for each page.",
          "Draw: It draws the hero once, then keeps them looking the same on every page.",
          "Narrate: A voice reads each page, timed to the words.",
          "Bind: A credit is only used once every picture is finished.",
        ],
      },
    ],
  },
  features: [
    "Personalised stories with a character creator and photo upload (moderated)",
    "Consistent characters on every page, from cover to back cover",
    "Eleven illustration styles, from watercolour to claymation",
    "AI narration with karaoke-style read-along",
    "A personal library with a page-flip reader",
    "Credit packs and a monthly plan through Stripe; ten interface languages",
  ],
  stack: ["React 19", "TypeScript", "Vite", "Tailwind", "Firebase", "Vercel Functions", "OpenAI", "Gemini", "Replicate", "Gemini TTS", "Stripe"],
  pipeline: [
    { step: "Outline", detail: "A language model writes the story and per-page image prompts to a strict JSON schema." },
    { step: "Illustrate", detail: "Cover, back cover and pages render in parallel on Replicate image models, with character references for consistency." },
    { step: "Narrate", detail: "Narration audio is prepared in the background while pages render." },
    { step: "Charge", detail: "A credit is only deducted once the book completes, so failed runs cost nothing." },
  ],
  architecture: [
    "Every AI call goes through a server-side proxy that enforces entitlements, rate limits and a cost cap.",
    "Image models are swappable; styles were chosen after side-by-side model reviews.",
    "Unit tests with Vitest and end-to-end tests with Playwright.",
  ],
  next: ["Printed books", "Animated book trailers", "A mobile app"],
  galleryTitle: "Sample books and the eleven art styles",
  gallery: [
    ...["book-1", "book-10", "book-7"].map((b, i) => ({
      src: `/projects/dreamweavel/${b}.webp`,
      alt: ["Book cover: Leo’s Big Space Race", "Book cover: Amara’s Pop-Up Palace", "Book cover: Bennie’s Clay Day"][i],
      width: 1200,
      height: 1200,
    })),
    ...styles.map((s) => ({
      src: `/projects/dreamweavel/styles/preview-${s}.webp`,
      alt: `${styleNames[s]} style preview`,
      width: 600,
      height: 600,
      caption: styleNames[s],
    })),
  ],
};

export default dreamweavel;
