import type { BookingOutcome, Figure, JobHeading, Photo, RichText, TitledText } from "./types";

export const GOT2EAT = {
  heading: {
    company: "Got2eat",
    summary: [
      "MealClub is an invite-only dining club built on AI agents. Members tell its agent, Dosa, what they want for dinner, in the app or over iMessage, and restaurants’ agents answer with a table at a member price. It grew out of Got2eat’s map of meals under $15 and is now starting its pilot in San Francisco. ",
      { label: "Visit got2eat.app", href: "https://got2eat.app" },
    ],
    role: "AI Engineer (Internship)",
    period: "August 2026 to present, New York",
  } satisfies JobHeading,
  lead: "A restaurant could accept a booking and reserve seats, but an interrupted operation could leave the diner waiting indefinitely.",
  text: "I built recovery logic that restores the diner’s confirmation while the table hold is still valid, releases expired holds and blocks duplicate actions, with regression tests covering timing and concurrency failures. It was caught and fixed in testing, before any restaurant was live.",
  outcomesTitle: "How a booking recovers",
  outcomes: [
    {
      title: "Nothing goes wrong",
      steps: [
        { label: "Restaurant accepts", state: "done" },
        { label: "Seats held", state: "done" },
        { label: "Diner confirms", state: "done" },
        { label: "Seated", state: "done" },
        { label: "Paid", state: "done" },
      ],
      result: "The booking runs straight through. A repeated request can’t create a duplicate.",
    },
    {
      title: "Interrupted while the hold is valid",
      steps: [
        { label: "Restaurant accepts", state: "done" },
        { label: "Seats held", state: "done" },
        { label: "Interrupted", state: "cut" },
        { label: "Confirmation restored", state: "done" },
        { label: "Booking continues", state: "done" },
      ],
      result: "The table is still held, so the diner gets the confirmation step back.",
    },
    {
      title: "Interrupted and the hold expires",
      steps: [
        { label: "Restaurant accepts", state: "done" },
        { label: "Seats held", state: "done" },
        { label: "Interrupted", state: "cut" },
        { label: "Hold released", state: "end" },
      ],
      result: "The seats are freed, and the diner isn’t left waiting on a table that is gone.",
    },
  ] satisfies readonly BookingOutcome[],
  story: {
    title: "What a restaurant changed",
    text: "One restaurant worried that free bookings would let diners reserve five places and pick one later, leaving its tables empty. So we designed a cancellation rule: free until two hours before the booking, then a small fee.",
  } satisfies TitledText,
  photo: {
    src: "/photos/base44-demo-day.jpg",
    width: 768,
    height: 1024,
    alt: "Nishanth holding the Base44 accelerator check outside the Demo Day finale",
    title: "Top 2 of 44",
    caption: "Base44 Accelerator Champions, at the Demo Day finale",
  } satisfies Photo,
  owned: [
    {
      title: "Booking agent",
      text: "Dosa works out the party size, time and cuisine from a chat message, checks them against restaurants’ available times, and asks when something is unclear. The diner confirms every booking.",
    },
    {
      title: "Agent permissions and MCP",
      text: "Members can connect their own AI assistant through the Model Context Protocol and disconnect it at any time. It can request a table, but only the member can pay.",
    },
    {
      title: "Bookings and payments",
      text: "Restaurant acceptance, seat holds, diner confirmation, seating and paying at the table. A double tap creates one order, and a duplicate charge is refunded. The project has 3,400+ automated tests.",
    },
    {
      title: "Meal search assistant",
      text: "A server-side LLM assistant that turns meal and transit requests into validated app filters, with rate limits that fail closed.",
    },
    {
      title: "Subway and PATH routing",
      text: "Routing built from GTFS transit data, with door-to-door, one-transfer arrival times shown on the map.",
    },
    {
      title: "Restaurant tools",
      text: "A partner dashboard for listings, deals and occupancy, pay-at-table workflows, a Square POS integration and a loyalty-card pilot.",
    },
    {
      title: "Web and iOS delivery",
      text: "React, TypeScript and Deno features live at got2eat.app, and an iOS app on TestFlight with push notifications and native sign-in.",
    },
  ] satisfies readonly TitledText[],
  stack: "Built with React 19, TypeScript, Deno, MapLibre GL, GTFS and Capacitor.",
};

export const SAIL = {
  heading: {
    company: "SAIL GTX",
    summary: [
      "An AI trade compliance platform that classifies products, calculates duties and tracks tariff changes. Backed by ",
      { label: "Cornell Tech Runway", href: "https://tech.cornell.edu/built/sail/" },
      " and winner of a ",
      {
        label: "$100K Cornell Tech Startup Award",
        href: "https://tech.cornell.edu/news/sail-cornell-tech/",
      },
      ".",
    ],
    role: "Software Engineer (Internship)",
    period: "September 2025 to May 2026",
  } satisfies JobHeading,
  figures: [
    { value: "5M+", label: "Tariff records versioned" },
    { value: "166", label: "Harmonized Tariff Schedule (HTS) releases tracked, January 2018 to May 2026" },
    { value: "95%", label: "HTS classifier accuracy, tested on brokers’ past filings held out from training" },
    { value: "97%", label: "Scheduled runs completing without manual intervention" },
  ] satisfies readonly Figure[],
  lead: "International-trade teams work inside a 10,000-category tariff schedule that changes every few weeks. Finding what changed is hard.",
  text: "I chose a deterministic engine over a model: the same two revisions must give the same answer every time, and every change must trace to its source rows.",
  story: {
    title: "What a demo changed",
    text: "The first version of my duty calculator charged every product its standard duty. When I demoed it to brokers and other companies, one of them told me that isn’t how it works: each metal inside a product has its own duty rate, so the answer depends on which metals it contains and how much of each. Within a week I had a first version that asks whether a product contains metal, then takes each metal’s share of the weight. We kept refining it from there.",
  } satisfies TitledText,
  photo: {
    src: "/photos/sail-team.jpg",
    width: 1024,
    height: 682,
    alt: "Nishanth and two SAIL teammates holding a SAIL sign",
    caption: "With the SAIL team",
  } satisfies Photo,
  flow: {
    title: "How the system fits together",
    input: "Every HTS revision",
    core: {
      title: "Revision engine",
      text: "Ingests and versions each release. Built and owned by me.",
    },
    outputs: [
      "Normalized changes between any two revisions",
      "Duty calculation, built by me",
      "The team’s DuckDB and Supabase layer",
    ],
    gate: "Golden tests, pytest and GitHub Actions gate every release.",
  },
  owned: [
    {
      title: "HTS revision engine, owned end to end",
      text: "Schema, ingestion, the full release history, golden tests and normalized change detection, surfacing 1,000+ changes per release.",
    },
    {
      title: "HTS classifier, co-built with the CTO",
      text: "Training data curation, model, inference pipeline and evaluation loops. It serves production traffic for international-trade customers.",
    },
    {
      title: "Duty-calculation pipeline, built solo",
      text: "Python, SQLite, Parquet and FastAPI. Separately from the metals bug above, I found that the government’s source data showed a flat 25% for China that was wrong for some products, and caught it before a customer saw it.",
    },
    {
      title: "Rate tracker validation",
      text: "Validation harnesses and golden cases for tariff stacking, written in the team’s R stack.",
    },
  ] satisfies readonly TitledText[],
  stack: "Built with Python, SQL, SQLite, Parquet, FastAPI, pytest and GitHub Actions.",
};

export const TAGWEBS = {
  heading: {
    company: "Tagwebs Technologies",
    summary: "A web agency building for clients in the US, UK, Canada, Germany and India.",
    role: "Software Engineer (Internship)",
    period: "April 2023 to May 2024, Coimbatore",
  } satisfies JobHeading,
  owned: [
    "Handled Edliy’s technical onboarding: school, teacher and class accounts",
    [
      "Built 15+ full-stack Python/Django web projects, including ",
      { label: "Edliy.com", href: "https://edliy.com" },
      ", an EdTech platform",
    ],
    "Automated CI/CD pipelines for Python/Django and REST API web apps",
    "Managed AWS EC2/S3 backends with CloudWatch monitoring",
  ] satisfies readonly RichText[],
  figures: [
    { value: "500+", label: "Schools on Edliy within 90 days of launch" },
    { value: "25%", label: "Reduction in build time" },
  ] satisfies readonly Figure[],
};
