import type { Project } from "../types";

const newme: Project = {
  slug: "newme",
  name: "NewMe",
  group: "dev",
  pitch: "A private workout and meal companion that stays on your phone.",
  summary:
    "Answer six quick questions and NewMe builds a weekly training plan around your days and your equipment. It walks you through each exercise, suggests the next weight, and keeps track of meals and strength. There’s no account, and the app doesn’t even ask for internet access.",
  status: "In development",
  creatorNote: [
    "The ability to do tracking is great, but what really mattered to me was understanding your progress at a muscle level, and then using that progress to determine what adjustments need to be made.",
    "The workout plan should fit around your progress, not the other way around.",
  ],
  now: "Plans, guided workouts, meals and progress all work, and it’s still changing fast. For now it’s a test build, so it isn’t in an app store yet.",
  facts: [
    { label: "Status", value: "Test build · v1.49" },
    { label: "Platform", value: "Android" },
    { label: "Privacy", value: "No account, no internet access" },
  ],
  links: [],
  accent: "#B5432A",
  onAccent: "#FFFFFF",
  cover: {
    src: "/projects/newme/cover.webp",
    alt: "Three NewMe screens: a guided goblet squat, today’s workout, and a 3D body coloured by strength gained",
    width: 1440,
    height: 960,
  },
  video: {
    src: "/projects/newme/feature.mp4",
    poster: "/projects/newme/feature-poster.webp",
    width: 1280,
    height: 720,
    note: "Made from screens of a test build, with sample workouts and meals.",
    chapters: [
      {
        at: 0,
        title: "Build a plan",
        shows: [
          "NewMe: a workout and meal companion that keeps everything on your phone.",
          "Start with a goal",
          "Fit it to your week",
          "It builds your plan",
          "Swap anything you don’t like",
        ],
      },
      {
        at: 24.1,
        title: "Train",
        shows: [
          "Open it and go",
          "Follow each exercise",
          "It works out the plates",
          "Machine taken?",
          "Only got 30 minutes?",
          "See what you lifted",
        ],
      },
      {
        at: 52,
        title: "Eat and progress",
        shows: [
          "Log what you ate",
          "Or pick a recipe",
          "Set a target that’s safe",
          "See where you’re stronger",
          "And follow every lift",
        ],
      },
      {
        at: 76.9,
        title: "How it works",
        shows: [
          "Plan: Rules on the phone match exercises to your days, kit and goals.",
          "Coach: Hit the top of the rep range on every set, and it adds a little weight.",
          "Watch: Log sets and rest from your wrist.",
          "Private: No account and no server. Your history stays on the phone.",
        ],
      },
    ],
  },
  features: [
    "Weekly plans for two to six days, built from your goal, time and equipment",
    "Guided workouts with pictures, a rest timer and personal bests",
    "A coach that suggests each set’s weight and reps, and says why",
    "Rest countdown and set logging from the lock screen",
    "Meals with calorie and protein targets, and 112 recipes to pick from",
    "A 3D body that colours in as each muscle group gets stronger, with a time-lapse to share",
  ],
  stack: ["Kotlin", "Jetpack Compose", "SQLite", "Health Connect", "Robolectric", "GitHub Actions"],
  pipeline: [
    { step: "Ask", detail: "Six questions cover your goal, shape, experience, days, equipment and anything to go easy on." },
    { step: "Plan", detail: "The phone picks a split, matches exercises to your kit and sets the reps and rest." },
    { step: "Train", detail: "Every set is saved as you go, so you can leave mid-workout and pick it up again." },
    { step: "Review", detail: "A weekly review looks at training, food and sleep, then suggests one change." },
  ],
  architecture: [
    "Everything is worked out and stored on the phone. Nothing leaves it unless you export or share it.",
    "Plans, coaching and strength scores follow written rules, so the app can always explain a suggestion.",
    "Automated tests drive the real screens and save pictures of each one before a new version is built.",
  ],
  next: ["Wider testing on Android phones", "App store release"],
  gallery: [
    { src: "/projects/newme/plan.webp", alt: "A four-day upper and lower body plan with swap buttons", width: 600, height: 1299, caption: "A plan built from six answers" },
    { src: "/projects/newme/summary.webp", alt: "Workout summary with total weight lifted and a new personal best", width: 600, height: 1299, caption: "After a workout" },
    { src: "/projects/newme/meals.webp", alt: "Meals screen with calorie and protein bars", width: 600, height: 1299, caption: "Meals and targets" },
    { src: "/projects/newme/timelapse.webp", alt: "3D body coloured by strength gained over nine weeks", width: 600, height: 1299, caption: "Strength time-lapse" },
  ],
};

export default newme;
