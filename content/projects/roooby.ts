import type { Project } from "../types";

const roooby: Project = {
  slug: "roooby",
  name: "Roooby",
  group: "dev",
  pitch: "A pocket voice companion with a face.",
  summary:
    "A small round gadget you can talk to. Tap it or say “Hey Roooby”, ask something, and it answers out loud while its eyes react to the conversation. It has spoken its first replies on the real device, and testing out of the house comes next.",
  status: "In development",
  now: "It has spoken its first replies on the real device. Next it has to work away from the desk.",
  facts: [
    { label: "Status", value: "Working prototype" },
    { label: "Type", value: "Voice gadget & Android app" },
    { label: "Screen", value: "Round, 466 × 466" },
  ],
  links: [],
  accent: "#F2C94C",
  onAccent: "#1A1405",
  cover: {
    src: "/projects/roooby/cover.webp",
    alt: "Roooby’s round face smiling, with two bright eyes on a black screen",
    width: 1440,
    height: 960,
  },
  video: {
    src: "/projects/roooby/feature.mp4",
    poster: "/projects/roooby/feature-poster.webp",
    width: 1280,
    height: 720,
    note: "Recorded from a browser simulator of the round display, not the device itself.",
    chapters: [
      "Open Roooby: a pocket voice companion with a face",
      "Wake it up",
      "Ask it anything",
      "It thinks",
      "It answers out loud",
      "It reacts to you",
      "Then it naps",
    ],
  },
  features: [
    "Tap to talk, or go hands-free",
    "A “Hey Roooby” wake phrase that is heard on the device itself (beta)",
    "A face that listens, thinks, talks, smiles and sleeps",
    "Setup over Bluetooth from an Android app",
    "Signed updates over Wi-Fi",
  ],
  stack: ["C", "ESP-IDF", "FreeRTOS", "ESP32-S3", "Kotlin · Compose", "Node", "OpenAI Realtime", "Vercel"],
  pipeline: [
    { step: "Wake", detail: "A tap or the wake phrase starts a conversation." },
    { step: "Stream", detail: "Speech goes to a small gateway, which keeps the keys off the device." },
    { step: "Reply", detail: "A realtime voice model answers and the audio streams back." },
    { step: "React", detail: "The face follows along, so you always know what it’s doing." },
  ],
  architecture: [
    "Four parts work together: firmware, an Android companion app, a voice gateway and a face simulator.",
    "The simulator draws the same faces as the device, so expressions can be designed in a browser first.",
    "The device only accepts updates that carry a valid signature.",
  ],
  next: ["Testing battery life and noisy places", "Wake phrase reliability", "A case that survives a pocket"],
};

export default roooby;
