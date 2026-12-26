import type { Project } from "../types";

const concept = (slug: string, name: string, desc: string) => ({
  src: `/projects/hellosoi/concept-${slug}.webp`,
  alt: `${name}: ${desc}`,
  width: 1440,
  height: 900,
  caption: `${name} · illustrative concept`,
});

const hellosoi: Project = {
  slug: "hellosoi",
  name: "HelloSoi",
  group: "live",
  pitch: "Beautiful multilingual websites for Bangkok’s independent restaurants.",
  summary:
    "A small studio offer: distinctive, affordable restaurant websites that greet guests in their own language. The site pairs Bangkok street imagery with a background film and a gallery of fully designed concept restaurants, each with its own layout and personality.",
  status: "Live",
  creatorNote: [
    "I started Hellosoi purely because I had one or two people who were interested in building a next-gen restaurant site with genuine AI chatbot capabilities on site.",
  ],
  now: "The site and its concept restaurants are online. It isn’t taking orders yet.",
  facts: [
    { label: "Status", value: "Live · pre-launch" },
    { label: "Type", value: "Service business" },
    { label: "Languages", value: "16 demonstrated" },
  ],
  links: [{ label: "Visit hellosoi", href: "https://hellosoi.vercel.app" }],
  accent: "#F4A62A",
  onAccent: "#1B2A22",
  cover: {
    src: "/projects/hellosoi/site-desktop.webp",
    alt: "HelloSoi homepage: Let the world find your table, over a Bangkok night scene",
    width: 1440,
    height: 900,
  },
  video: {
    src: "/projects/hellosoi/feature.mp4",
    poster: "/projects/hellosoi/feature-poster.webp",
    width: 1280,
    height: 720,
    note: "Recorded from the site. The restaurants are illustrative concepts.",
    chapters: [
      {
        at: 0,
        title: "What a restaurant gets",
        shows: [
          "HelloSoi: websites for Bangkok’s independent restaurants",
          "A website that feels like the restaurant",
          "With menus, booking links and local search",
          "Made for guests from everywhere",
        ],
      },
      {
        at: 17.3,
        title: "A menu for every guest",
        shows: [
          "One menu, ready in 16 languages",
        ],
      },
      {
        at: 27.6,
        title: "Step inside the concepts",
        shows: [
          "Look through the concept restaurants",
          "A beach bar matches drinks to your mood",
          "Its menu switches to Thai in place",
          "Booking goes wherever the owner prefers",
          "An ice-cream shop gets loud and playful",
          "A charcoal kitchen stays dark and quiet",
          "And a taverna feels like a holiday",
        ],
      },
      {
        at: 61.2,
        title: "How it’s made",
        shows: [
          "Direct: Each concept starts with a written art direction.",
          "Generate: The photography is made with AI, to a fixed budget.",
          "Build: Pages are hand-written and simple, so they load quickly.",
          "Check: A script checks every link and image before it goes online.",
        ],
      },
    ],
  },
  features: [
    "Menus and booking flows with English/Thai switching and right-to-left support",
    "Six concept restaurants, each with a different layout: side menus, floating nav, paint-splat boards",
    "Restrained parallax and a silent background film with a pause control",
    "Respects reduced-motion settings; checked down to 320px wide",
  ],
  stack: ["HTML", "CSS", "JavaScript", "Replicate", "Vercel"],
  pipeline: [
    { step: "Direct", detail: "Each concept starts from a written art direction and image prompts." },
    { step: "Generate", detail: "Imagery is generated locally on Replicate under a fixed media budget." },
    { step: "Build", detail: "Hand-written static pages with no build step and no runtime API calls." },
    { step: "Check", detail: "A validation script checks entry points, asset links and syntax before deploy." },
  ],
  architecture: [
    "Zero-dependency static site: fast, cheap to host and easy to hand over.",
    "Generated media stays local; the deployed site never touches an API key.",
  ],
  next: ["Confirm name and domain", "First restaurant clients"],
  galleryTitle: "Concept restaurants",
  gallery: [
    concept("morning-on-soi", "Morning on Soi", "a Japanese-inspired matcha kitchen"),
    concept("swirl-riot", "Swirl Riot", "a loud, playful ice-cream shop"),
    concept("sesame-yard", "Blue Hour Taverna", "Aegean seafood"),
    concept("lantern-lagoon", "Lantern Lagoon", "an island-escape bar"),
  ],
};

export default hellosoi;
