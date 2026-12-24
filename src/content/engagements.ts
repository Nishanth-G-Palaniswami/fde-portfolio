import { FIELD_LABELS } from "./site";
import type { Engagement, FullEngagement, ShortEngagement } from "./types";

// The Work copy comes from the content pass the owner approved on 2026-12-19. Some
// lines are the live site's text (nishanth-portfolio at 1b12202): SAIL's existing
// paragraphs, its figures and bullets, and Tagwebs's bullets and figures. The owner
// also set title and employment type on 2026-12-19 (role "Software Engineer",
// employment type "Internship", for SAIL and Tagwebs), and Got2eat's employment type
// ("Internship") and location ("Hybrid · New York, NY"). On 2026-12-21 he replaced the
// second paragraph of SAIL's first step with a shorter one in his own words.
// On 2026-12-24 the steps took one format (an opening line or results, then prose) and
// Work lost its bulleted lists: SAIL's "What I owned" paragraphs and diagram, the two
// "What I brought back" fields and Tagwebs's "What I owned" changed, in words the owner
// chose that day. The live site's bullets named above survive only as those sentences.

// Got2eat: four fields. The Base44 photo belongs to "What I brought back".
const GOT2EAT: FullEngagement = {
  layout: "full",
  id: "got2eat",
  company: "Got2eat",
  role: "AI Engineer",
  employmentType: "Internship",
  period: "August 2026 – Present",
  current: true,
  location: "Hybrid · New York, NY",
  summary: "A community map of complete meals under $15, on the web and iOS.",
  backing: [{ text: "Backed by Base44’s inaugural accelerator", href: "https://base44.com/accelerator" }],
  fields: [
    {
      id: "walked-into",
      anchor: "got2eat-walked-into",
      label: FIELD_LABELS["walked-into"],
      lead: "The open problem was reliability: turning a conversational request into actions that stay correct across availability, table holds and payments.",
      paragraphs: [
        "A live discovery app on a hosted app platform, and an early booking system the team had started, running in test mode only.",
      ],
      ask: {
        label: FIELD_LABELS.ask,
        text: "Take a restaurant discovery product further: a diner says what they want in plain language, restaurants answer within limits they set, and a booking moves from request to a confirmed table and a paid bill.",
      },
      bullets: [],
      figures: [],
    },
    {
      id: "owned",
      anchor: "got2eat-owned",
      label: FIELD_LABELS.owned,
      paragraphs: [],
      areas: [
        {
          label: "Conversational AI",
          text: "Built a server-side LLM assistant for natural-language meal and transit discovery, with application-level validation of generated filters. Developed rule-based conversational booking with availability-aware time suggestions.",
        },
        {
          label: "Agent workflow automation",
          text: "Implemented the booking lifecycle following a match, from restaurant acceptance and seat holds through diner confirmation, seating and payment.",
        },
        {
          label: "Agent permissions and MCP",
          text: "Built consent and access controls enabling members to authorize and revoke external AI agents through the Model Context Protocol (MCP).",
        },
        {
          label: "Reliability and guardrails",
          text: "Implemented idempotent booking confirmations and concurrency controls to protect against duplicate orders and conflicting cancellation requests. Added regression tests for each failure scenario.",
        },
        {
          label: "Product engineering and integrations",
          text: "Developed restaurant dashboards, in-app and pay-at-table workflows, sandbox-validated POS integrations, and an iOS app shell with push notifications and native authentication.",
        },
      ],
      bullets: [],
      figures: [],
      stack: "React 19 · TypeScript · Deno · MapLibre GL · GTFS · Capacitor",
    },
    {
      id: "had-to-solve",
      anchor: "got2eat-had-to-solve",
      label: FIELD_LABELS["had-to-solve"],
      lead: "A restaurant could accept a booking and reserve seats, but an interrupted operation could leave the diner waiting indefinitely.",
      paragraphs: [
        "I implemented recovery logic that restores diner confirmation for valid table holds, releases expired holds and guards against duplicate actions, with regression tests covering timing and concurrency failures. It was caught and fixed in testing, before any restaurant was live.",
      ],
      bullets: [],
      figures: [],
    },
    {
      id: "brought-back",
      anchor: "got2eat-brought-back",
      label: FIELD_LABELS["brought-back"],
      lead: "Base44 Accelerator Champions · Top 2 of 44",
      paragraphs: [
        "Live at got2eat.app and on iOS through TestFlight. Booking, cancellation and recovery workflows covered by regression tests, with the core paths walked on a hosted test build.",
      ],
      bullets: [],
      figures: [],
      photo: {
        src: "/photos/base44-demo-day.jpg",
        width: 768,
        height: 1024,
        alt: "Holding the Base44 accelerator check outside the Demo Day finale",
        caption: "Base44 Demo Day finale",
        objectPosition: "50% 72%",
      },
    },
  ],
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
  backing: [
    { text: "A Cornell Tech Runway-backed startup", href: "https://tech.cornell.edu/built/sail/" },
    { text: "Cornell Tech Startup Award winner ($100K)", href: "https://tech.cornell.edu/news/sail-cornell-tech/" },
  ],
  fields: [
    {
      id: "walked-into",
      anchor: "sail-walked-into",
      label: FIELD_LABELS["walked-into"],
      lead: "International-trade teams operate inside a 10,000-category tariff schedule that changes every few weeks.",
      paragraphs: [
        "Every revision shifts duty rates and product classifications, but most teams don’t know what changed, and most tools either call external APIs per query or rely on manual lookup. Both are slow, stale, and brittle.",
        "I started building the HTS revision engine in September 2025. In spring 2026, I also began contributing to the team’s existing rate tracker.",
      ],
      ask: {
        label: FIELD_LABELS.ask,
        text: "The first need was exact: show what changed between any two revisions, in a form the product could act on. The next was to turn the schedule into a duty-rate calculation.",
      },
      bullets: [],
      figures: [],
    },
    {
      id: "owned",
      anchor: "sail-owned",
      label: FIELD_LABELS.owned,
      lead: "Owned the HTS revision engine end to end: schema, ingestion, the full release history, golden tests, normalized change detection.",
      paragraphs: [
        "Solely built the duty-calculation pipeline (Python, SQLite, Parquet, FastAPI) and the Product DNA store.",
        "Co-built (with the CTO) the HTS classification model on top: training data curation, model, inference pipeline, evaluation loops. It serves production traffic for international-trade customers.",
        "In the team’s rate tracker: validation harnesses and golden cases for tariff stacking, written in the team’s R stack.",
      ],
      bullets: [],
      figures: [],
      // Every string is a fragment of the flow's description, ignoring letter case. The
      // diagram carries no ownership marks since the owner's redraw of 2026-12-24.
      flow: {
        description:
          "A deterministic revision engine (Python and SQL over SQLite and Parquet, served through FastAPI) ingests and versions every HTS revision, surfaces normalized changes between any two revisions, and powers downstream duty calculation; golden tests, pytest and GitHub Actions gate every release, and the team’s DuckDB and Supabase layer consumes the output.",
        core: "Revision engine",
        does: [
          "ingests and versions every HTS revision",
          "surfaces normalized changes between any two revisions",
          "powers downstream duty calculation",
        ],
        lines: [
          "Golden tests, pytest and GitHub Actions gate every release",
          "The team’s DuckDB and Supabase layer consumes the output",
        ],
      },
      stack:
        "Python · SQL · SQLite · Parquet · FastAPI · pytest · GitHub Actions · DuckDB + Supabase (team platform) · R (validation harnesses)",
    },
    {
      id: "had-to-solve",
      anchor: "sail-had-to-solve",
      label: FIELD_LABELS["had-to-solve"],
      lead: "Chose a deterministic engine over a model: the same two revisions must give the same answer every time, and every change must trace to its source rows.",
      paragraphs: [
        "In the team’s rate tracker, a tariff lookup incorrectly applied a 25% metals duty to a computer processor. I traced the error to a four-digit number incorrectly extracted from a PDF table, corrected the affected data and tightened the parsing logic.",
      ],
      bullets: [],
      figures: [],
    },
    {
      id: "brought-back",
      anchor: "sail-brought-back",
      label: FIELD_LABELS["brought-back"],
      paragraphs: [],
      // The figure labels are made from the live site's impact lines; the owner set the 95%
      // label on 2026-12-19. A number shown large is not repeated in a line below. The
      // classifier line moved into "What I owned" on 2026-12-24, so this step is numbers only.
      bullets: [],
      figures: [
        { value: "166", label: "HTS releases tracked, Jan 2018 to May 2026" },
        { value: "95%", label: "HTS revision engine accuracy" },
        { value: "1,000+", label: "Changes surfaced per release" },
        { value: "97%", label: "Scheduled runs completing without manual intervention" },
      ],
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

// Figure labels are the number clauses cut from the lines beside them. The 25% label was
// reworded by the owner on 2026-12-21 ("reduction in" for "reducing"). On 2026-12-24 the
// four "What I owned" lines became an opening line and one paragraph; the paragraph says
// "their" where the second line repeated "15+ Python/Django + REST API web apps".
const TAGWEBS: ShortEngagement = {
  layout: "short",
  id: "tagwebs",
  company: "Tagwebs Technologies",
  role: "Software Engineer",
  employmentType: "Internship",
  period: "April 2023 – May 2024",
  location: "Hybrid · Coimbatore, India",
  summary: "A web agency in Coimbatore building for clients in the US, UK, Canada, Germany and India.",
  ownedLabel: FIELD_LABELS.owned,
  ownedLead: "Built 15+ full-stack Python/Django web projects, including Edliy.com, an EdTech platform.",
  owned: [
    "Automated their CI/CD pipelines and managed the AWS EC2/S3 backends with CloudWatch monitoring, sustaining 99% uptime. On Edliy the client’s team drove sales; the technical onboarding was mine: school, teacher and class accounts.",
  ],
  broughtBackLabel: FIELD_LABELS["brought-back"],
  broughtBack: [],
  figures: [
    { value: "500+", label: "schools within 90 days of launch" },
    { value: "25%", label: "reduction in build time" },
  ],
  stack: "Python · Django · REST APIs · JavaScript · AWS EC2/S3 · CloudWatch · GitHub Actions",
  links: [{ label: "edliy.com", href: "https://edliy.com" }],
};

// Current paid work first, then past work.
export const ENGAGEMENTS: readonly Engagement[] = [GOT2EAT, SAIL, TAGWEBS];
