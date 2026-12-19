import { FIELD_LABELS } from "./site";
import type { Engagement, FullEngagement, ShortEngagement } from "./types";

// Every string below is the live site's text, unchanged (nishanth-portfolio at
// 1b12202), with one exception: the owner set title and employment type on
// 2026-12-19 (role "Software Engineer", employment type "Internship", for SAIL
// and Tagwebs). Which sentence sits under which field follows the brief, section 5.

// Got2eat: only lines already public on the live site. Role, title and publicly
// visible product facts; no figures.
const GOT2EAT: ShortEngagement = {
  layout: "short",
  id: "got2eat",
  company: "Got2eat",
  role: "AI Engineer",
  period: "August 2026 – Present",
  current: true,
  location: "Remote · New York, NY",
  summary: "A community map of complete meals under $15, on the web and iOS.",
  ownedLabel: FIELD_LABELS.owned,
  owned: [
    "Built a server-side LLM assistant turning meal and transit requests into validated app filters with fail-closed rate limits",
    "Engineered GTFS-derived subway + PATH routing and MapLibre layers with door-to-door one-transfer ETAs",
    "Shipped React 19/TypeScript and Deno features for a community map of meals under $15, live at got2eat.app and on iOS (TestFlight)",
    "Developed a B2B partner dashboard for listings, deals, and occupancy; launched a loyalty-card pilot from partner feedback",
  ],
  broughtBackLabel: FIELD_LABELS["brought-back"],
  broughtBack: ["Base44 Accelerator Champions · Top 2 of 44"],
  figures: [],
  stack: "React 19 · TypeScript · Deno · MapLibre GL · GTFS · Capacitor",
  photo: {
    src: "/photos/base44-demo-day.jpg",
    width: 768,
    height: 1024,
    alt: "Holding the Base44 accelerator check outside the Demo Day finale",
    caption: "Base44 Demo Day finale",
    objectPosition: "50% 72%",
  },
  // On the live site the company name is the link; here it sits in the links row.
  links: [{ label: "got2eat.app", href: "https://got2eat.app" }],
};

const SAIL: FullEngagement = {
  layout: "full",
  id: "sail",
  company: "SAIL GTX",
  role: "Software Engineer",
  employmentType: "Internship",
  period: "September 2025 – May 2026",
  summary: "Global Trade Intelligence Platform",
  fields: [
    {
      id: "ask",
      anchor: "sail-ask",
      label: FIELD_LABELS.ask,
      paragraphs: [
        "International-trade teams operate inside a 10,000-category tariff schedule that changes every few weeks. Every revision shifts duty rates and product classifications, but most teams don’t know what changed, and most tools either call external APIs per query or rely on manual lookup. Both are slow, stale, and brittle.",
      ],
      bullets: [],
      figures: [],
    },
    {
      id: "walked-into",
      anchor: "sail-walked-into",
      label: FIELD_LABELS["walked-into"],
      paragraphs: [
        "A deterministic revision engine (Python and SQL over SQLite and Parquet, served through FastAPI) ingests and versions every HTS revision, surfaces normalized changes between any two revisions, and powers downstream duty calculation; golden tests, pytest and GitHub Actions gate every release, and the team’s DuckDB and Supabase layer consumes the output.",
      ],
      bullets: [],
      figures: [{ value: "166", label: "HTS releases tracked, Jan 2018 to May 2026" }],
      // Every string is a fragment of this field's paragraph. The ownership marks follow the
      // "What I owned" paragraph (engine owned end to end, duty-calculation pipeline solely
      // built) and the stack line's "(team platform)".
      flow: {
        source: "Every HTS revision",
        intake: "ingests and versions",
        core: {
          label: "Revision engine",
          detail: "Python and SQL over SQLite and Parquet, served through FastAPI",
          owner: "self",
        },
        gate: { label: "Golden tests, pytest and GitHub Actions", verb: "gate every release" },
        outputs: [
          { verb: "surfaces", label: "Normalized changes between any two revisions" },
          { verb: "powers", label: "Downstream duty calculation", owner: "self" },
          { label: "The team’s DuckDB and Supabase layer", after: "consumes the output", owner: "team" },
        ],
        ownerLabels: { self: FIELD_LABELS.owned, team: "Team platform" },
      },
      stack:
        "Python · SQL · SQLite · Parquet · FastAPI · pytest · GitHub Actions · DuckDB + Supabase (team platform) · R (validation harnesses)",
    },
    {
      id: "owned",
      anchor: "sail-owned",
      label: FIELD_LABELS.owned,
      paragraphs: [
        "Owned the HTS revision engine end to end: schema, ingestion, the full release history, golden tests, normalized change detection. Solely built the duty-calculation pipeline (Python, SQLite, Parquet, FastAPI) and the Product DNA store; co-built (with the CTO) the HTS classification model on top: training data curation, model, inference pipeline, evaluation loops.",
      ],
      bullets: [],
      figures: [],
    },
    {
      id: "brought-back",
      anchor: "sail-brought-back",
      label: FIELD_LABELS["brought-back"],
      paragraphs: [],
      bullets: [
        "A-to-B HTS revision engine at 95% accuracy; 1,000+ changes surfaced per release",
        "97% of scheduled runs complete without manual intervention; golden tests and schema validation catch the rest",
        "Co-built HTS classifier serving production traffic for international-trade customers",
      ],
      figures: [{ value: "97%", label: "Scheduled runs completing without manual intervention" }],
    },
  ],
  photo: {
    src: "/photos/sail-team.jpg",
    width: 1024,
    height: 682,
    alt: "Nishanth and two SAIL teammates holding a SAIL sign",
    caption: "With the SAIL team",
  },
  links: [
    { label: "Visit product", href: "https://sailgtx.ai" },
    { label: "Company", href: "https://www.sailgtx.com/" },
  ],
};

// Figure labels are fragments of the bullets beside them, not new wording.
const TAGWEBS: ShortEngagement = {
  layout: "short",
  id: "tagwebs",
  company: "Tagwebs Technologies",
  role: "Software Engineer",
  employmentType: "Internship",
  period: "April 2023 – May 2024",
  location: "Hybrid · Coimbatore, India",
  ownedLabel: FIELD_LABELS.owned,
  owned: [
    "Built 15+ full-stack Python/Django web projects, including Edliy.com, an EdTech platform; provisioned teacher and class accounts for 500+ schools within 90 days of launch",
    "Automated CI/CD pipelines for 15+ Python/Django + REST API web apps, reducing build time by 25%",
    "Managed AWS EC2/S3 backends with CloudWatch monitoring, sustaining 99% uptime",
  ],
  broughtBackLabel: FIELD_LABELS["brought-back"],
  broughtBack: [],
  figures: [
    { value: "500+", label: "schools within 90 days of launch" },
    { value: "25%", label: "reducing build time" },
    { value: "99%", label: "uptime" },
  ],
  stack: "Python · Django · REST APIs · JavaScript · AWS EC2/S3 · CloudWatch · GitHub Actions",
  links: [],
};

// Current paid work first, then past work.
export const ENGAGEMENTS: readonly Engagement[] = [GOT2EAT, SAIL, TAGWEBS];
