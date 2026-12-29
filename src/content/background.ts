import type { Photo, School, TitledText } from "./types";

export const SKILLS: readonly TitledText[] = [
  {
    title: "AI and agents",
    text: "PyTorch, Hugging Face Transformers, LoRA, RAG, LLM evaluation, MCP, Claude Agent SDK",
  },
  {
    title: "Backend and data",
    text: "Python, SQL, FastAPI, Django, PostgreSQL, PySpark, Dagster, dbt, DuckDB",
  },
  {
    title: "Product engineering",
    text: "TypeScript, React, Next.js, Node.js, Deno, MapLibre GL, Capacitor",
  },
  {
    title: "Testing and cloud",
    text: "pytest, golden tests, Playwright, GitHub Actions, AWS (EC2, S3, CloudWatch)",
  },
];

export const ABOUT = {
  lead: "I like owning the layers that make software trustworthy.",
  paragraphs: [
    "That means data pipelines with versioned ingestion, agentic systems with tested guardrails, and the golden tests and CI that catch regressions before users do.",
    "I’m based in New York City and open to relocation. Away from the keyboard, I hike, kayak and ski.",
  ],
  photo: {
    src: "/photos/roosevelt-island.jpg",
    width: 1024,
    height: 768,
    alt: "Nishanth on the Roosevelt Island waterfront with the Queensboro Bridge behind him",
    caption: "Roosevelt Island, New York",
  } satisfies Photo,
};

export const SCHOOLS: readonly School[] = [
  {
    id: "nyu",
    degree: "M.S. Computer Engineering",
    period: "New York University, September 2024 to May 2026",
    detail:
      "GPA 3.965/4.0 and NYU Merit Scholarship recipient. Researcher in NYU’s Vertically Integrated Projects program, mapping student mobility and belonging in New York with GIS and surveys.",
    logo: { src: "/logos/nyu.png", alt: "New York University torch" },
  },
  {
    id: "psg",
    degree: "B.E. Computer Science and Engineering",
    period: "PSG College of Technology, August 2020 to June 2024",
    detail: [
      "Co-authored ",
      {
        label: "American Sign Language Alphabet Recognition Using Teachable Machine",
        href: "https://ieeexplore.ieee.org/document/10725877",
      },
      ", IEEE ICCCNT 2024. Creative Director, PSG Radio Hub.",
    ],
    logo: { src: "/logos/psg.png", alt: "PSG College of Technology crest" },
  },
];
