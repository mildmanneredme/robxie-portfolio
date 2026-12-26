// Mild Mannered Studios: the public pages the App Store and Google Play link to.
// The studio name must match the developer name on Google Play. Change it, or the email, here only.
export const studio = {
  name: "Mild Mannered Studios",
  owner: "Robert Xie",
  email: "robert.s.xie@gmail.com",
  policyDate: "26 December 2026",
};

export type StudioApp = {
  slug: string;
  name: string;
  pitch: string;
  /** Hat colour of the app's mark, from the studio style guide. */
  hat: string;
  /** Pages under /studio/<slug>/, in the order they are listed. */
  pages: { path: string; label: string }[];
};

// To add an app, add it here and create its pages under app/studio/<slug>/.
export const studioApps: StudioApp[] = [
  {
    slug: "newme",
    name: "NewMe",
    pitch: "A private workout and meal companion that keeps your training on your phone.",
    hat: "#ec8a68",
    pages: [{ path: "privacy", label: "Privacy policy" }],
  },
  {
    slug: "otherwise",
    name: "Otherwise",
    pitch: "A gym for your thinking. Take a position, spar with an AI coach and get scored on how you think.",
    hat: "#9cbf5a",
    pages: [
      { path: "privacy", label: "Privacy policy" },
      { path: "delete-account", label: "Delete your account" },
    ],
  },
];

export const studioRoutes = [
  "/studio",
  "/studio/support",
  ...studioApps.flatMap((a) => a.pages.map((p) => `/studio/${a.slug}/${p.path}`)),
];
