import type { Project } from "../types";

const formwalk: Project = {
  slug: "formwalk",
  name: "Formwalk",
  group: "live",
  pitch: "Walk through a property before you visit it.",
  summary:
    "Formwalk turns floor plans and photos into a 3D home that buyers can walk around in a normal web browser. Agents and developers send one link, and people can look around each room, take the stairs and see the whole layout at once.",
  status: "Live",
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
    note: "Recorded from the walkthrough. The example home is reconstructed, so some details are estimated.",
    chapters: [
      "Open Formwalk: walk through a home from your browser",
      "Step inside",
      "Look around each room",
      "Take the stairs to the lower floor",
      "Get a feel for the bedroom",
      "Turn the furniture off",
      "And see the bare space",
      "Step out to the terrace",
      "See the whole home at once",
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
