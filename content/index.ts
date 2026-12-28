import type { Group, Project } from "./types";
import santaLine from "./projects/santa-line.ts";
import formwalk from "./projects/formwalk.ts";
import vacaywise from "./projects/vacaywise.ts";
import pipschatter from "./projects/pipschatter.ts";
import dreamweavel from "./projects/dreamweavel.ts";
import heardvine from "./projects/heardvine.ts";
import hellosoi from "./projects/hellosoi.ts";
import otherwise from "./projects/otherwise.ts";
import newme from "./projects/newme.ts";
import majorityReport from "./projects/majority-report.ts";
import hostfall from "./projects/hostfall.ts";
import roooby from "./projects/roooby.ts";
import groovessa from "./projects/groovessa.ts";
import hotelDeskAi from "./projects/hotel-desk-ai.ts";
import nimblip from "./projects/nimblip.ts";
import nightingale from "./projects/nightingale.ts";
import lumen from "./projects/lumen.ts";

export const projects: Project[] = [
  santaLine,
  dreamweavel,
  formwalk,
  pipschatter,
  vacaywise,
  heardvine,
  hellosoi,
  otherwise,
  newme,
  majorityReport,
  nimblip,
  hostfall,
  roooby,
  nightingale,
  hotelDeskAi,
  groovessa,
  lumen,
];

export const groups: { id: Group; title: string; blurb: string }[] = [
  { id: "live", title: "Live products", blurb: "Shipped and in people’s hands." },
  { id: "dev", title: "In development", blurb: "Being built right now." },
  { id: "paused", title: "Paused", blurb: "On hold for now, and still here to explore." },
  { id: "writing", title: "Writing", blurb: "Long-form fiction, built with the same discipline." },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);

export const site = {
  name: "Robert Xie",
  title: "Robert Xie — AI products, from idea to launch",
  description:
    "A showcase of what Robert Xie is building: AI-powered products, games and a novel, taken from idea to launch.",
  github: "https://github.com/mildmanneredme",
};
