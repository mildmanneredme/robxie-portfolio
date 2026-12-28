import type { Project } from "../types";

const formwalk: Project = {
  slug: "formwalk",
  name: "Formwalk",
  group: "live",
  pitch: "Walk through a property before you visit it.",
  summary:
    "Formwalk turns floor plans and photos into a 3D home that buyers can walk around in a normal web browser. Agents and developers send one link, and people can look around each room, take the stairs and see the whole layout at once.",
  status: "Live",
  creatorNote: [
    "For Formwalk, I was really testing and understanding the capabilities of generating walkthrough models for real estate agents and property developers.",
    "Of course, this capability already exists, but testing the models and seeing their accuracy, and their speed to accuracy, was quite enlightening. But clearly a workflow is still needed to refine and review the outputs from the AI.",
  ],
  now: "The site and its example home are online, and it’s aimed at agents and developers in Bangkok first.",
  facts: [
    { label: "Status", value: "Live · Bangkok first" },
    { label: "Type", value: "Service for agents & developers" },
    { label: "Works in", value: "Any modern browser" },
  ],
  links: [{ label: "Visit formwalk.app", href: "https://www.formwalk.app" }],
  accent: "#2B4BE0",
  onAccent: "#FFFFFF",
  cover: {
    src: "/projects/formwalk/cover.webp",
    alt: "Eye-level view across a 3D living room towards a timber kitchen and dining area",
    width: 1280,
    height: 720,
  },
  video: {
    src: "/projects/formwalk/feature.mp4",
    poster: "/projects/formwalk/feature-poster.webp",
    width: 1280,
    height: 720,
    note: "Recorded from the site and the walkthrough. The example home is reconstructed, so some details are estimated.",
    chapters: [
      {
        at: 0,
        title: "Open the link",
        shows: [
          "Formwalk: property, made explorable",
          "Browse the photos, then step inside",
        ],
      },
      {
        at: 13.4,
        title: "Walk around",
        shows: [
          "Walk in at eye level",
          "Look around each room",
          "Take the stairs down",
          "See if the bedroom feels right",
          "Step out onto the terrace",
        ],
      },
      {
        at: 29.5,
        title: "Look closer",
        shows: [
          "Jump straight to a room",
          "Take the furniture out",
          "Turn the whole home around",
          "Or look at one floor at a time",
        ],
      },
      {
        at: 51.9,
        title: "How it works",
        shows: [
          "Gather: It starts with floor plans, photos and a few measurements.",
          "Model: The home is rebuilt to scale in 3D, with estimates marked.",
          "Light: Daylight is worked out ahead of time, so it runs in a browser.",
          "Check: Every stage is compared with the photos before it moves on.",
          "Share: The client gets one private link, to a numbered version.",
        ],
      },
    ],
  },
  features: [
    "Walk at eye level through connected rooms and floors",
    "Switch to a model view to see the whole layout",
    "Turn furniture on and off to judge the bare space",
    "Saved views for the rooms buyers ask about first",
    "Invite-only client area with a versioned history of each release",
  ],
  stack: ["three.js", "Blender", "Python", "Cloudflare Workers", "Hono", "D1 · Drizzle", "R2", "Better Auth"],
  pipeline: [
    { step: "Gather", detail: "Plans, photos and measurements for the property are collected." },
    { step: "Model", detail: "The home is rebuilt to scale in Blender, with estimated details marked." },
    { step: "Review", detail: "Each stage is checked against the source photos before it moves on." },
    { step: "Release", detail: "The client gets a private link to a numbered version." },
  ],
  architecture: [
    "The viewer is a web page, so buyers need no app, headset or account.",
    "A local studio tool runs the production steps in order and keeps a review at each stage.",
    "Lighting is baked into the model ahead of time to keep the browser’s work light.",
  ],
  gallery: [
    { src: "/projects/formwalk/model.webp", alt: "Cutaway 3D model of the example home with a terrace", width: 1280, height: 720, caption: "Model view" },
    { src: "/projects/formwalk/bedroom.webp", alt: "Bedroom in the 3D walkthrough", width: 1280, height: 720, caption: "Walking the lower floor" },
    { src: "/projects/formwalk/site-mobile.webp", alt: "Formwalk website on a phone", width: 600, height: 1298, caption: "The website" },
  ],
};

export default formwalk;
