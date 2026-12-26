import type { Project } from "../types";

const nimblip: Project = {
  slug: "nimblip",
  name: "NimBlip",
  group: "dev",
  pitch: "A cozy tycoon game: grow a one-desk AI startup into a courtyard campus.",
  summary:
    "My first Android game. You found an AI lab with $45k and one workstation, shape your model, set prices, and compete with rival labs for a growing market, weighing every hire, office move and investor’s strings against your runway.",
  status: "In development",
  creatorNote: [
    "I just really enjoy tycoon games, but there’s never been a game that looks at the interesting market that has arisen in the AI industry: model development, model use cases, enterprise versus B2C.",
    "These just seem like fun little concepts to be putting into a game.",
  ],
  now: "The game is playable from the first desk to the campus, and it’s being tested privately. Since October it has gained a two-station office radio, sound effects, 14 hairstyles and staff who grow with you.",
  facts: [
    { label: "Status", value: "Private testing · v0.22" },
    { label: "Platform", value: "Android & desktop" },
    { label: "Engine", value: "Godot 4" },
  ],
  links: [],
  accent: "#FF9A86",
  onAccent: "#172944",
  cover: {
    src: "/projects/nimblip/key-art.webp",
    alt: "NimBlip key art: a smiling computer mascot in front of a cozy isometric AI lab",
    width: 1672,
    height: 941,
  },
  loop: { src: "/projects/nimblip/gameplay.mp4", poster: "/projects/nimblip/gameplay-poster.webp", fit: "contain" },
  video: {
    src: "/projects/nimblip/feature.mp4",
    poster: "/projects/nimblip/feature-poster.webp",
    width: 1280,
    height: 720,
    note: "Captured in the game.",
    chapters: [
      {
        at: 0,
        title: "Start small",
        shows: [
          "NimBlip: a cozy game about running an AI startup",
          "You begin with one desk and big ideas",
          "Set how tough the business will be",
        ],
      },
      {
        at: 13,
        title: "Build the business",
        shows: [
          "Hire researchers, engineers and sales",
          "Pick what your AI should get better at",
          "Set a price, a free trial and a plan",
          "See where customers come and go",
          "Furnish the office and watch them settle in",
        ],
      },
      {
        at: 36,
        title: "Handle surprises",
        shows: [
          "Three rivals want the same customers",
          "Then the market shifts",
          "Read what changed, and why",
        ],
      },
      {
        at: 50.2,
        title: "Grow",
        shows: [
          "Raise money, with strings attached",
          "Move into bigger offices",
          "Until one desk becomes a campus",
        ],
      },
      {
        at: 63.6,
        title: "How it works",
        shows: [
          "Simulate: A day-by-day model of customers, rivals, staff and cash runs underneath.",
          "Compete: Rival labs plan, research and launch their own models.",
          "Draw: The office is live 3D, so every hire walks in and takes a desk.",
          "Make: Characters start as concept art, become 3D models, then get tidied by hand.",
          "Test: Automated players run whole companies to check the balance.",
        ],
      },
    ],
  },
  features: [
    "Research across four model attributes: Capability, Speed, Reliability and Efficiency",
    "Four customer segments, and three rival labs with their own strategy AI",
    "Fundraising from Pre-seed to Series B, with investors who remember how you treat them",
    "Own your racks or rent the cloud, with a payback preview",
    "Four office tiers with touch-friendly furniture placement",
    "An office radio with pop and synthwave stations",
    "Little 3D staff who work at their desks and earn their foosball breaks",
  ],
  stack: ["Godot 4", "GDScript", "Blender", "Meshy", "Replicate", "Python tooling", "Git LFS"],
  pipeline: [
    { step: "Reference", detail: "Visual language, cast and UI are explored as reference art first." },
    { step: "Generate", detail: "3D props and character parts come from Meshy; outfit references from Replicate." },
    { step: "Refine", detail: "Assets are cleaned up in Blender and move through staged review folders." },
    { step: "Ship", detail: "Headless tests cover the simulation and game flow before each Android build." },
  ],
  architecture: [
    "A deterministic, seeded simulation, kept separate from the 3D office and the HUD.",
    "Atomic, validated saves across three slots, with migration from older versions.",
    "Custom shaders for live desk monitors; a reduced-motion setting.",
  ],
  next: ["A wider test on Android phones", "Store release"],
  gallery: [
    { src: "/projects/nimblip/offices.webp", alt: "Four office tiers from a tiny lab to a large campus", width: 1536, height: 1024, caption: "Office progression" },
    { src: "/projects/nimblip/cast.webp", alt: "The staff cast: researchers, engineers, sales and finance", width: 1536, height: 1024, caption: "The staff cast" },
    { src: "/projects/nimblip/mobile-ui.webp", alt: "Mobile team panel design", width: 651, height: 1400, caption: "Mobile UI direction" },
    { src: "/projects/nimblip/mascot.webp", alt: "NimBlip mascot, a friendly computer", width: 800, height: 800, caption: "The mascot" },
  ],
};

export default nimblip;
