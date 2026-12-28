export type Media = {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption?: string;
  /** CSS object-position for when the image is cropped, e.g. "left top" for page screenshots. */
  position?: string;
};

export type Loop = {
  src: string;
  poster: string;
  /** Preserve the full frame for gameplay or other informative footage. */
  fit?: "cover" | "contain";
};

/** Captioned walkthrough of the product, shown at the top of its project page. */
export type FeatureVideo = {
  src: string;
  poster: string;
  width: number;
  height: number;
  /** How it was recorded, in plain words, e.g. that the data is made up. */
  note: string;
  /** The film's sections, in order. Visitors can jump to one, and `shows` is the text version. */
  chapters: VideoChapter[];
};

export type VideoChapter = {
  /** Start time in seconds. */
  at: number;
  title: string;
  /** What happens on screen, one line per scene. */
  shows: string[];
};

export type Group = "live" | "dev" | "paused" | "writing";

export type Project = {
  slug: string;
  name: string;
  group: Group;
  /** One-line pitch shown on cards and page heroes. */
  pitch: string;
  /** Two or three sentences: what the user does, what they get. */
  summary: string;
  /** Short status label, e.g. "Live", "Draft 4". */
  status: string;
  /** A note from Robert, in their own words, one string per paragraph. Never write one on their behalf. */
  creatorNote?: string[];
  /** Where the project stands today, in a sentence or two. */
  now: string;
  /** Facts shown in the hero strip. */
  facts: { label: string; value: string }[];
  links: { label: string; href: string }[];
  /** Brand accent, used as --accent on the project page and card. */
  accent: string;
  /** Text colour that reads on top of the accent. */
  onAccent: string;
  cover: Media;
  loop?: Loop;
  video: FeatureVideo;
  features: string[];
  stack: string[];
  pipeline?: { step: string; detail: string }[];
  architecture: string[];
  next?: string[];
  gallery?: Media[];
  galleryTitle?: string;
  audio?: { title: string; src: string }[];
};
