import type { Project } from "../types";

const hostfall: Project = {
  slug: "hostfall",
  name: "Hostfall",
  group: "dev",
  pitch: "Command thousands of soldiers, right in a browser tab.",
  summary:
    "A real-time strategy game that plays in the browser, on a computer or a phone. You give orders to whole squads instead of single units, and win through position, supply and formation. Hostfall is a working title, and the first playable version has one of three planned factions.",
  status: "In development",
  now: "The first playable version is online, with one faction and full-size battles. It’s early, and plenty will change.",
  facts: [
    { label: "Status", value: "First playable · working title" },
    { label: "Platform", value: "Browser · desktop & phone" },
    { label: "Scale", value: "Built for up to 10,000 soldiers" },
  ],
  links: [
    { label: "Try the early build", href: "https://hostfall.vercel.app" },
    { label: "See the code", href: "https://github.com/mildmanneredme/hostfall" },
  ],
  accent: "#D9A441",
  onAccent: "#17120A",
  cover: {
    src: "/projects/hostfall/cover.webp",
    alt: "Blue and red armies closing on each other across a grassy field, seen from above",
    width: 1280,
    height: 720,
  },
  video: {
    src: "/projects/hostfall/feature.mp4",
    poster: "/projects/hostfall/feature-poster.webp",
    width: 1280,
    height: 720,
    note: "In-game footage, sped up. It was recorded frame by frame, so it doesn’t show the game’s real frame rate.",
    chapters: [
      {
        at: 0,
        title: "Start a match",
        shows: [
          "Hostfall: a strategy game that runs in a browser tab",
          "Choose the rival, the map and the army",
        ],
      },
      {
        at: 11.6,
        title: "Lead squads",
        shows: [
          "You start with a fortress. Train a squad",
          "Select a few squads and send them out",
        ],
      },
      {
        at: 24.3,
        title: "Fight a battle",
        shows: [
          "Every order goes to a whole squad",
          "The enemy line comes into view",
          "Then the two armies meet",
          "Zoom in to see each soldier",
          "Pull back to read the whole field",
          "It’s built for up to 10,000 soldiers",
          "The same game fits on a phone",
        ],
      },
      {
        at: 50.1,
        title: "How it works",
        shows: [
          "Order: A tap or drag becomes one command for a whole squad.",
          "Simulate: A separate worker advances the battle ten times a second.",
          "Draw: Armies are drawn in batches, with motion smoothed in between.",
          "Replay: Only your orders are saved. Run them again and you get the same battle.",
          "Grow: Two more factions are planned, and each breaks a different rule.",
        ],
      },
    ],
  },
  features: [
    "Orders go to squads, which keep their own formation",
    "Three planned factions that play differently: supply lines, painted tides and hot-running machines",
    "Touch, mouse and foldable-phone controls",
    "Saves and full battle replays",
    "Installs from the browser as an app",
  ],
  stack: ["TypeScript", "three.js", "WebGL2", "Web Workers", "Preact Signals", "Vite", "Vitest", "Playwright"],
  pipeline: [
    { step: "Order", detail: "A tap or drag becomes a command for a squad." },
    { step: "Simulate", detail: "A separate worker advances the battle ten times a second." },
    { step: "Share", detail: "Each step is handed to the screen without copying the data." },
    { step: "Draw", detail: "The renderer smooths between steps and draws the armies in batches." },
  ],
  architecture: [
    "The battle is deterministic, so the same orders always give the same result. That is what makes replays small.",
    "Keeping the simulation off the main thread leaves the controls free to respond.",
    "Game rules, drawing and interface are separate, so each can be tested alone.",
  ],
  next: ["The second and third factions", "Speed testing on real phones", "A proper name"],
};

export default hostfall;
