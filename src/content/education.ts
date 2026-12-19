import type { EducationEntry } from "./types";

// The live site's Education text, unchanged (nishanth-portfolio at 1b12202).
export const EDUCATION: readonly EducationEntry[] = [
  {
    id: "nyu",
    degree: "M.S. Computer Engineering",
    school: "New York University",
    period: "September 2024 – May 2026",
    detail:
      "GPA 3.965/4.0 · NYU Merit Scholarship recipient. VIP Researcher: dynamic NYC mobility map using GIS + community surveys to analyze mobility patterns.",
  },
  {
    id: "psg",
    degree: "B.E. Computer Science",
    school: "PSG College of Technology",
    period: "August 2020 – June 2024",
    detail: "Published research (IEEE ICCCNT 2024). Creative Director, PSG Radio Hub.",
    link: { label: "IEEE Paper", href: "https://ieeexplore.ieee.org/document/10725877" },
  },
];
