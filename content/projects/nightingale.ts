import type { Project } from "../types";

const nightingale: Project = {
  slug: "nightingale",
  name: "Nightingale",
  group: "dev",
  pitch: "Telehealth where AI makes it fast, and a doctor makes it safe.",
  summary:
    "A concept for affordable, on-demand consultations. An AI agent handles the intake conversation and prepares a clinical summary, and a credentialed doctor reviews, amends or rejects it before anything reaches the patient. Aimed at people who wait weeks for a GP, including rural Australia and Southeast Asia.",
  status: "Concept & early build",
  creatorNote: [
    "Nightingale was my first foray into developing specialized agents focused on a specific context and knowledge base, one that’s publicly available but highly usable for individuals.",
    "Lots of interesting learnings, including how to identify and handle cutoffs and disruptions, and trying to generate true real-time conversations.",
  ],
  now: "The interface and the clinical safety rules are designed, and an early version of the web app and its server exist. No real patients or doctors use it.",
  facts: [
    { label: "Status", value: "Concept · early build" },
    { label: "Type", value: "Health service" },
    { label: "Market", value: "Australia first" },
  ],
  links: [],
  accent: "#1F6F66",
  onAccent: "#FFFFFF",
  cover: {
    src: "/projects/nightingale/card.webp",
    alt: "Illustration: a phone showing a voice waveform beside a cup of tea, with a nightingale perched on the cup",
    width: 1536,
    height: 1024,
  },
  video: {
    src: "/projects/nightingale/feature.mp4",
    poster: "/projects/nightingale/feature-poster.webp",
    width: 1280,
    height: 720,
    note: "Recorded from the early web app with made-up data. The patient, doctor and conversation are fictional.",
    chapters: [
      {
        at: 0,
        title: "The patient calls in",
        shows: [
          "Nightingale: see a doctor from home",
          "Start when you need to",
          "Talk it through, or type instead",
          "An AI assistant asks the usual questions",
          "It takes notes as you speak",
          "Add a photo if it helps",
        ],
      },
      {
        at: 29.9,
        title: "A doctor decides",
        shows: [
          "A doctor sees who is waiting",
          "They read the notes and the transcript",
          "The AI has drafted a reply",
          "The doctor changes it, then sends",
        ],
      },
      {
        at: 52.8,
        title: "The answer arrives",
        shows: [
          "Only then does the patient hear back",
          "With clear next steps",
          "Doctors choose their hours and daily limit",
        ],
      },
      {
        at: 66.7,
        title: "How it works",
        shows: [
          "Listen: A live AI voice runs the interview and watches for emergencies.",
          "Protect: Names and contact details are removed before the AI reads the case.",
          "Draft: It writes clinical notes, possible causes and a reply.",
          "Approve: Nothing reaches a patient until a doctor signs it off.",
          "Record: Every decision goes into a log that can’t be edited.",
        ],
      },
    ],
  },
  features: [
    "An AI voice and video intake, with photo upload where it helps",
    "An auto-generated clinical summary and draft plan for the doctor",
    "A mandatory doctor approval step: nothing is sent without it",
    "A clinician queue designed for two- to five-minute reviews",
  ],
  stack: ["Next.js", "React 19", "TypeScript", "AWS Cognito", "TanStack Query", "Vitest", "Playwright"],
  pipeline: [
    { step: "Consult", detail: "The patient talks to an AI intake agent for five to ten minutes." },
    { step: "Summarise", detail: "A structured clinical summary and draft response are prepared." },
    { step: "Review", detail: "A credentialed doctor approves, amends or rejects." },
    { step: "Respond", detail: "The patient receives doctor-approved advice, typically within hours." },
  ],
  architecture: [
    "Human-in-the-loop by design: the approval gate is an architectural rule, not a setting.",
    "Specified end to end before building: clinical scope, safety rules, compliance and data governance.",
  ],
  next: ["Clinical partners", "Regulatory pathway", "MVP build"],
  gallery: [
    { src: "/projects/nightingale/site-desktop.webp", alt: "Nightingale prototype homepage: Healthcare that feels human", width: 1440, height: 900, caption: "Prototype, desktop" },
    { src: "/projects/nightingale/site-mobile.webp", alt: "Nightingale prototype on a phone", width: 600, height: 1298, caption: "Prototype, mobile" },
  ],
};

export default nightingale;
