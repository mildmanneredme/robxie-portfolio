import type { Project } from "../types";

const majorityReport: Project = {
  slug: "majority-report",
  name: "Majority Report",
  group: "dev",
  pitch: "Making data something you explore, not just read.",
  summary:
    "A concept for more creative ways to show a data set. The first one asks where you should live and work: 75 cities become towers on a 3D globe, and they grow, shrink and reorder as you say what matters to you. The same towers then walk into a ranked street, or settle into a chart.",
  status: "Concept",
  now: "The first data set works from start to finish on phones and computers. It isn’t open to the public yet, so the pictures and video here use made-up numbers.",
  facts: [
    { label: "Status", value: "Working concept" },
    { label: "First data set", value: "75 cities, 15 measures" },
    { label: "Platform", value: "Web, in 3D" },
  ],
  links: [],
  accent: "#7A4A86",
  onAccent: "#FFFFFF",
  cover: {
    src: "/projects/majority-report/cover.webp",
    alt: "A 3D globe with a coloured tower on each city, between a panel of priorities and a ranked list, using made-up numbers",
    width: 1440,
    height: 900,
  },
  video: {
    src: "/projects/majority-report/feature.mp4",
    poster: "/projects/majority-report/feature-poster.webp",
    width: 1280,
    height: 720,
    note: "Recorded in the real app with made-up numbers, so the rankings don’t say anything about the actual cities.",
    chapters: [
      {
        at: 0,
        title: "Say what matters",
        shows: [
          "Majority Report: a data set you can walk around in",
          "Answer a few either-or questions",
          "Or pick a priority, and watch it rearrange",
          "Turn any single measure up or down",
        ],
      },
      {
        at: 24.7,
        title: "See it three ways",
        shows: [
          "Fly in on one region",
          "Line every city up as one street",
          "Watch the towers become a chart",
          "Swap what the chart compares",
        ],
      },
      {
        at: 43.7,
        title: "Dig into one city",
        shows: [
          "Open a city to see why it ranks there",
          "Put it next to another",
          "Send someone your exact view",
        ],
      },
      {
        at: 59.7,
        title: "How it works",
        shows: [
          "Score: Each city gets a score out of 100 on fifteen measures.",
          "Weigh: Your answers set how much each measure counts.",
          "Stack: The weighted scores stack into a tower, coloured by theme.",
          "Move: The same towers fly between views, so you never lose your place.",
        ],
      },
    ],
  },
  features: [
    "A globe where each city’s height is how well it fits you, and its colours show why",
    "A skyline that lines every city up from best match to worst",
    "A trade-offs chart that picks out the cities nobody beats on both measures",
    "Eight either-or questions for people who don’t know where to start",
    "City cards with every number, a side-by-side comparison and the most similar cities",
    "A guided tour, and a link that shares your exact set-up",
  ],
  stack: ["JavaScript", "three.js", "WebGL", "SVG", "Node test runner"],
  pipeline: [
    { step: "Ask", detail: "Pick a preset, set 15 priorities yourself, or answer the either-or questions." },
    { step: "Rank", detail: "Each measure becomes a score from 0 to 100, weighted by what you said matters." },
    { step: "Move", detail: "The same 75 towers travel to their new places, so you can follow any city." },
    { step: "Look closer", detail: "Open a city to see what lifts it, what holds it back and what it’s like." },
  ],
  architecture: [
    "One set of 75 towers is shared by every view and never rebuilt, which is why a globe can turn into a street and then a chart.",
    "The ranking is kept apart from the 3D, so it can be tested on its own.",
    "Missing numbers are left out, never guessed, and a city with too few of them isn’t ranked.",
    "If 3D can’t start, the ranking still works as a plain list.",
  ],
  gallery: [
    { src: "/projects/majority-report/skyline.webp", alt: "75 stacked coloured bars in a row from the best match to the worst", width: 1440, height: 900, caption: "Skyline, with made-up numbers" },
    { src: "/projects/majority-report/trade-offs.webp", alt: "Scatter chart of pay against time off with a line joining the unbeaten cities", width: 1440, height: 900, caption: "Trade-offs, with made-up numbers" },
    { src: "/projects/majority-report/city.webp", alt: "A city card with its rank, strengths, weaknesses and a comparison with another city", width: 1440, height: 900, caption: "One city, compared with another" },
    { src: "/projects/majority-report/quiz.webp", alt: "An either-or question about pay or time off", width: 1440, height: 900, caption: "An either-or question" },
  ],
};

export default majorityReport;
