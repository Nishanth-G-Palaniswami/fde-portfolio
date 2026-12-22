import type { EducationEntry } from "./types";

// The live site's Education text (nishanth-portfolio at 1b12202). Each row's line is
// split at its own sentence break into `highlight` and `detail`; no word is changed
// (owner's review, 2026-12-19).
export const EDUCATION: readonly EducationEntry[] = [
  {
    id: "nyu",
    degree: "M.S. Computer Engineering",
    school: "New York University",
    period: "September 2024 – May 2026",
    highlight: "GPA 3.965/4.0 · NYU Merit Scholarship recipient.",
    detail:
      "VIP Researcher: dynamic NYC mobility map using GIS + community surveys to analyze mobility patterns.",
  },
  {
    id: "psg",
    degree: "B.E. Computer Science",
    school: "PSG College of Technology",
    period: "August 2020 – June 2024",
    highlight: "Published research (IEEE ICCCNT 2024).",
    detail: "Creative Director, PSG Radio Hub.",
    link: { label: "IEEE Paper", href: "https://ieeexplore.ieee.org/document/10725877" },
  },
];
