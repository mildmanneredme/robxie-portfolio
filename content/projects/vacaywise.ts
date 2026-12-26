import type { Project } from "../types";

const vacaywise: Project = {
  slug: "vacaywise",
  name: "VacayWise",
  group: "dev",
  pitch: "An AI travel adviser that helps travellers and hotels understand each other.",
  summary:
    "Describe your Phuket trip in plain words and VacayWise asks a couple of useful questions, then recommends one stay with its reasons, the catches and ideas for each day. It is free to use and needs no sign-up.",
  status: "Pilot test",
  creatorNote: [
    "VacayWise is really about exploring a true agent-to-agent marketplace for travel. Lots of interesting opportunities can be created through real-time agentic conversations between two agents, each representing a different side.",
    "There’s also a much more comprehensive and meaningful feedback loop, to hotel providers as well as to customers themselves, on what is available, with proprietary information that can be gathered over time based on requests from users.",
  ],
  now: "It’s in a pilot test with Phuket as the first destination. The site is open and free to try.",
  facts: [
    { label: "Status", value: "Pilot test · Phuket first" },
    { label: "Type", value: "AI travel adviser" },
    { label: "Made for", value: "Travellers in Australia" },
  ],
  links: [{ label: "Visit vacaywise.net", href: "https://www.vacaywise.net" }],
  accent: "#0F6F66",
  onAccent: "#FFFFFF",
  cover: {
    src: "/projects/vacaywise/cover.webp",
    alt: "VacayWise homepage: Phuket, planned around you, over a misty green bay",
    width: 1440,
    height: 855,
  },
  video: {
    src: "/projects/vacaywise/feature.mp4",
    poster: "/projects/vacaywise/feature-poster.webp",
    width: 1280,
    height: 720,
    note: "Recorded from the app with an example trip, scripted replies and made-up hotels.",
    chapters: [
      {
        at: 0,
        title: "Start planning",
        shows: [
          "VacayWise: an AI travel adviser for Phuket",
          "Say who’s coming along",
          "One conversation, one stay that fits",
          "Not sure yet? Start with a feeling",
        ],
      },
      {
        at: 19.1,
        title: "Talk to the adviser",
        shows: [
          "Describe your trip in plain words",
          "It asks only what it needs to know",
        ],
      },
      {
        at: 32.2,
        title: "See your trip",
        shows: [
          "Then it gives you one clear pick",
          "With its reasons, and what to watch for",
          "See what else came close",
          "And get ideas for each day",
          "Change the details whenever you like",
        ],
      },
      {
        at: 50.7,
        title: "How it works",
        shows: [
          "Listen: It turns your message into a trip: who, when and what matters.",
          "Narrow: Each answer shrinks the shortlist, and it explains the trade-offs.",
          "Check: Claims about a hotel are checked against what the hotel publishes.",
          "Explain: You get the reasons, the catches and a day-by-day plan.",
          "Every step is explained on the site",
        ],
      },
    ],
  },
  features: [
    "A conversation instead of a search form",
    "One recommendation with its reasons, plus two alternatives",
    "Honest catches, such as rough seas on the west coast in July",
    "Day-by-day ideas shaped by who’s travelling",
    "Hotel claims checked against what each hotel publishes",
    "Hotels can’t pay for a place in the results",
  ],
  stack: ["Node", "Postgres", "OpenAI Agents SDK", "Zod", "JavaScript", "Playwright", "Vercel"],
  pipeline: [
    { step: "Listen", detail: "The adviser picks out who is going, when, and what matters." },
    { step: "Narrow", detail: "It compares stays that fit and asks only what would change the answer." },
    { step: "Recommend", detail: "One pick comes back with its reasons and its trade-offs." },
    { step: "Plan", detail: "Day ideas fill in around the stay, and the traveller can change their mind." },
  ],
  architecture: [
    "The AI writes the conversation, while hotel facts come from a store of dated, sourced research.",
    "Spending limits and a kill switch sit on the server, outside the AI’s reach.",
    "Chats are anonymised, and the whole flow is tested offline with scripted replies.",
  ],
  gallery: [
    { src: "/projects/vacaywise/pick.webp", alt: "An example conversation beside a recommended stay for a family of four", width: 1440, height: 855, caption: "Example trip" },
    { src: "/projects/vacaywise/feel.webp", alt: "Mood cards such as family beach days, quiet hideaway and island hopping", width: 1440, height: 855, caption: "Start with a feeling" },
    { src: "/projects/vacaywise/trust.webp", alt: "Page explaining that the adviser is independent, checked and personal", width: 1440, height: 855, caption: "How it earns trust" },
  ],
};

export default vacaywise;
