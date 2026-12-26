import type { Project } from "../types";

const otherwise: Project = {
  slug: "otherwise",
  name: "Otherwise",
  group: "dev",
  pitch: "A gym for your thinking. Argue, get scored, get sharper.",
  summary:
    "Take a position on a tricky question and defend it against an AI coach that plays devil’s advocate. After three exchanges you get a score on six thinking skills, one thing you did well, and one thing to try next time.",
  status: "In development",
  creatorNote: [
    "As we use AI more and more, I feel what’s actually critical is the ability to make the right decisions: critical thinking, reasoning a decision through logically, making the best decision possible with the data available, and knowing which data should be made available in the first place.",
    "This is what matters in the age of AI.",
  ],
  now: "The main loop works from start to finish: take a stand, defend it, get scored. A small private preview is running on Android.",
  facts: [
    { label: "Status", value: "Private preview · v0.5" },
    { label: "Platform", value: "Android" },
    { label: "Practice", value: "120 offline exercises" },
  ],
  links: [],
  accent: "#1F5A41",
  onAccent: "#FFFFFF",
  cover: {
    src: "/projects/otherwise/cover.webp",
    alt: "Three Otherwise screens: a debate with the coach, today’s challenge, and a score of 23 out of 30",
    width: 1440,
    height: 960,
  },
  video: {
    src: "/projects/otherwise/feature.mp4",
    poster: "/projects/otherwise/feature-poster.webp",
    width: 1280,
    height: 720,
    note: "Recorded from the app with sample answers and scores.",
    chapters: [
      {
        at: 0,
        title: "Take a stand",
        shows: [
          "Otherwise: a gym for your thinking.",
          "Pick your opponent",
          "Choose a question",
          "Take a stand",
        ],
      },
      {
        at: 21.1,
        title: "Defend it",
        shows: [
          "The coach finds the weak spot",
          "Answer, and it digs deeper",
          "Three rounds in all",
          "Say where you land",
        ],
      },
      {
        at: 44.6,
        title: "Get better",
        shows: [
          "Get your score",
          "Know what to try next",
          "Watch yourself improve",
          "Learn between spars",
        ],
      },
      {
        at: 68.2,
        title: "How it works",
        shows: [
          "Stand: Your position and your confidence are the starting point.",
          "Spar: An AI coach looks for the weakest link and presses on it.",
          "Land: You revise your view, and how sure you are of it.",
          "Score: The reply follows a strict format, so every score adds up.",
        ],
      },
    ],
  },
  features: [
    "Three opponents: a partner, a critic or a hostile one",
    "Six skills scored out of five, from clear claims to calibration",
    "Replay your weakest reply and try again",
    "Live voice sparring as well as typing",
    "A guided path of lessons, plus a track for communicating well",
    "Streaks and badges, with a journal that stays on the phone",
  ],
  stack: ["Android", "JavaScript", "Node", "OpenAI Responses", "OpenAI Realtime", "Upstash Redis", "Vercel"],
  pipeline: [
    { step: "Stand", detail: "You write a position and say how confident you are." },
    { step: "Spar", detail: "The coach finds the weakest point and presses on it, three times." },
    { step: "Land", detail: "You revise your view and your confidence." },
    { step: "Score", detail: "Six skills are marked, with one strength and one next step for each." },
  ],
  architecture: [
    "The app works offline for exercises and lessons, and only needs a connection to spar.",
    "Asking for your confidence before and after makes changing your mind part of the score.",
    "Coach replies follow a strict format, so the app never has to guess at a score.",
  ],
  next: ["Wider testing on Android phones", "Google Play release"],
  gallery: [
    { src: "/projects/otherwise/home.webp", alt: "Otherwise home screen with today’s challenge", width: 600, height: 1298, caption: "Today’s challenge" },
    { src: "/projects/otherwise/skills.webp", alt: "Scores for six thinking skills with feedback", width: 600, height: 1298, caption: "Six skills, scored" },
    { src: "/projects/otherwise/path.webp", alt: "A path of short lessons", width: 600, height: 1298, caption: "The lesson path" },
  ],
};

export default otherwise;
