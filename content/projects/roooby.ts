import type { Project } from "../types";

const roooby: Project = {
  slug: "roooby",
  name: "Roooby",
  group: "dev",
  pitch: "A pocket voice companion with a face.",
  summary:
    "A small round gadget you can talk to. Tap it or say “Hey Roooby”, ask something, and it answers out loud while its eyes react to the conversation. It has spoken its first replies on the real device, and testing out of the house comes next.",
  status: "In development",
  creatorNote: [
    "Roooby is my first foray into designing a physical product from the ground up. It’s still a personal project, and something that’s very close to my heart.",
    "The intention is to build a really personal AI agent with a real personality and real memories, ideally mimicking real emotions and feelings.",
  ],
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
    width: 2560,
    height: 1440,
    note: "The faces are drawn on a computer by the device’s own display code, at a higher resolution than its screen. The phone screens are redrawn from the app. There’s no sound, and the questions, memories and readings are examples.",
    chapters: [
      {
        at: 0,
        title: "Wake it up",
        shows: [
          "Roooby: a pocket voice companion with a face",
        ],
      },
      {
        at: 4.6,
        title: "Have a conversation",
        shows: [
          "Tap and ask",
          "It thinks",
          "It answers out loud",
          "Keep chatting, hands-free",
        ],
      },
      {
        at: 26.1,
        title: "Get things done",
        shows: [
          "“Will it rain tonight?”",
          "“What’s next today?”",
          "“Ask Claude to plan my trip”",
        ],
      },
      {
        at: 45.4,
        title: "It remembers",
        shows: [
          "“Remember that Mia loves pottery”",
          "See what it knows",
          "Lost it? Cut it off",
          "Pick its voice",
        ],
      },
      {
        at: 64.8,
        title: "Look after it",
        shows: [
          "Swipe down to check on it",
          "Charge it up",
          "It naps between chats",
          "Turn it off with a wink",
        ],
      },
      {
        at: 82.6,
        title: "How it works",
        shows: [
          "Pair: An Android app sets up the Wi-Fi over Bluetooth, once.",
          "Listen: Your voice streams to a small online service that guards the keys.",
          "Reply: A live voice model answers, and the sound streams straight back.",
          "Remember: Facts you ask it to keep are there in the next conversation.",
          "Update: New software arrives over Wi-Fi, and only if its signature checks out.",
        ],
      },
    ],
  },
  features: [
    "Tap to talk, or go hands-free and take your time",
    "Looks up news, weather and prices, and reads your Google Calendar",
    "Hands longer jobs to Claude, only after you say yes",
    "Remembers what you ask it to, with every memory listed in the app",
    "A choice of 14 voices",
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
  gallery: [
    {
      src: "/projects/roooby/concept.webp",
      alt: "Roooby as a small round silver gadget with a smiling face on its screen, on a wooden desk beside an earbuds case",
      width: 2000,
      height: 1125,
      caption: "The design for Roooby, next to an earbuds case. This is a concept image made with AI, not a photo.",
    },
  ],
  galleryTitle: "The design",
  next: ["Testing battery life and noisy places", "Wake phrase reliability", "A case that survives a pocket"],
};

export default roooby;
