import type { Project, TitledText } from "./types";

const GITHUB = "https://github.com/Nishanth-G-Palaniswami";

// The projects with a panel beside them.
export const FDE_GUY: Project = {
  name: "The FDE Guy",
  summary:
    "Free interactive lessons on forward deployed engineering, which I design, write and run.",
  bullets: [
    "Each lesson opens with a customer’s report: you decide what to look at, choose a fix and test it again",
    "A weak fix plays out too, so you can see why it falls short",
    "Then the cause changes, and you use the same thinking on a new case",
    "Technical claims are checked against published sources",
  ],
  stack: "Astro, Supabase, Netlify",
  link: { to: "site", href: "https://thefdeguy.me" },
};

export const SECOND_BRAIN: Project = {
  name: "Second Brain",
  summary:
    "A permissioned local agent over Gmail, Slack, Calendar and GitHub, open-sourced as a starter kit.",
  bullets: [
    "19 deterministic guardrails across 5 permission boundaries, with regression tests in CI that cover prompt-injection bypasses",
    "Found that unattended agents weren’t loading the security hook, then gave them an allowlist that refuses any call if the guard fails, with regression tests in CI",
    "Hybrid local RAG over an Obsidian vault; credentials never enter the LLM context",
    "Hybrid search returned the correct note in the top five for 25 of 30 development questions (83.3%). The evaluation uncovered three bugs, each now covered by a regression test",
    "Every outbound message lands in drafts for review; the agent never sends, pushes or deletes",
  ],
  stack: "Python, Claude Agent SDK, sqlite-vec, fastembed",
  link: { to: "code", href: `${GITHUB}/second-brain` },
};

export const INTERVOICE: Project = {
  name: "InterVoiceAI",
  summary:
    "A phone interviewer that asks questions drawn from the caller’s resume. Built by a winning hackathon team of three in one evening.",
  bullets: [
    "I built the interviewer and the call record, on the Take2 hackathon starter",
    "Interview rules live in code, not the prompt: no answer is recorded until the agent asks an unscripted follow-up",
  ],
  stack: "Python, LiveKit Agents, FastAPI, pytest",
  link: { to: "code", href: `${GITHUB}/InterVoiceAI` },
};

export const CENSUS: Project = {
  name: "Census Trade Warehouse",
  summary:
    "A scheduled pipeline that turns monthly U.S. Census import data into an analytics-ready DuckDB warehouse.",
  bullets: [
    "12 dbt data tests and pytest run in CI on every push",
    "Idempotent ingestion: re-running a month never duplicates rows",
    "Produces ranked trading-partner and product-category tables",
    "Clones and runs offline via a bundled sample, no API key required",
  ],
  stack: "Dagster, dbt, DuckDB, Python, GitHub Actions",
  link: { to: "code", href: `${GITHUB}/census-trade-warehouse` },
};

export const MORE_PROJECTS: readonly Project[] = [
  {
    name: "Right on Cue",
    summary: "An evaluation of how three models write a recruiter’s next reply on a call",
    bullets: [
      "Built as a take-home for a forward-deployed engineer role; it ends in a report that recommends a model and prompt to pilot",
      "Each case’s expected behavior was committed before any reply was generated, held-out cases included",
      "A fixed LLM judge scores four dimensions; code checks every quote it gives and makes the pass/fail decision",
      "The report states its limits: AI-assisted labels from one reviewer, and two samples per model per case",
    ],
    stack: "Python, OpenAI and Gemini APIs, Streamlit, pytest",
    link: { to: "code", href: `${GITHUB}/take2-right-on-cue` },
  },
  {
    name: "voicebot",
    summary:
      "Dictation that runs entirely on your own computer: hold a key, speak, let go, and clean text appears in the app you’re using",
    bullets: [
      "One local model writes down what you said; a second removes the “ums” and fixes punctuation",
      "It follows corrections: “ship it Tuesday, no wait, Wednesday” becomes “ship it Wednesday”",
      "Short phrases take about 2.5 s on a 4 GB laptop graphics card, and it switches to the processor if the card can’t be used",
      "If the cleanup fails, it types the raw transcript, so your words aren’t lost",
    ],
    stack: "Python, faster-whisper (int8), Ollama, CUDA",
    link: { to: "code", href: `${GITHUB}/voicebot` },
  },
  {
    name: "RoBERTa + LoRA",
    summary:
      "Teaching an existing language model to sort news into world, sports, business and technology by training under 1% of it",
    bullets: [
      "LoRA leaves the original model untouched and trains small add-on layers: 999K of 125.6M parameters (0.80%)",
      "94.8% accuracy on the 7,600 test articles in the AG News dataset",
      "The trained part is about 4 MB, against roughly 500 MB for a full copy of the model",
      "NYU Deep Learning group project",
    ],
    stack: "PyTorch, Hugging Face Transformers, PEFT",
    link: { to: "code", href: `${GITHUB}/lora-roberta-agnews` },
  },
  {
    name: "MetroScan",
    summary: "NYC subway ridership analysis across 110 million raw MTA rows",
    bullets: [
      "110M raw rows engineered into a 16M-row hourly feature table, in a two-person team",
      "Gradient-boosted trees reached an RMSE of 104 on hourly ridership, against 117 for linear regression",
      "Stations clustered into usage types, with rolling-window detection of disruptions",
    ],
    stack: "PySpark, Spark MLlib, Parquet",
    link: { to: "code", href: `${GITHUB}/metroscan-nyc-subway-ridership` },
  },
  {
    name: "Drug-target interaction",
    summary:
      "One model that predicts how strongly a drug binds to a protein and which side effects it may cause",
    bullets: [
      "It reads each drug two ways: a Transformer reads its structure written as text (SMILES), and a CNN looks at a drawing of it",
      "Both readings feed two predictions, one for binding strength and one for side effects",
      "Training them together helped the side-effect predictions but made binding slightly worse, because the two goals pulled the model in different directions",
      "Two-person NYU course project",
    ],
    stack: "PyTorch, RDKit, BindingDB, SIDER",
    link: { to: "code", href: `${GITHUB}/Multi-Modal-Deep-Learning-for-Joint-Prediction-of-Drug-Target-Interaction-and-Side-Effects` },
  },
];

// The opening decision of one lesson, in the lesson's own words. Every choice leads to the same finding.
export const LESSON_PANEL = {
  title: "Try a decision",
  request: "“One more thing! An AI that writes the pickup list!”",
  situation:
    "Every evening, Ria at the front desk of a rental company makes a list of the machines that customers pick up the next day. It takes her an hour. Pip, the manager, wants an AI to write it.",
  question: "What do you do first?",
  choices: [
    {
      label: "Build a first version of the AI, so that Pip can try it",
      reply:
        "A quick version can teach you a lot. But you don’t know yet why the list takes an hour, so you would be guessing what to build.",
    },
    {
      label: "Sit with Ria while she makes tonight’s list",
      sound: true,
      reply:
        "Good start. She does this every day, so she can show you what no request would mention.",
    },
    {
      label: "Ask Pip to write down exactly what the AI should do",
      reply:
        "Pip decides what matters to the company, so do talk to him. But he has never made the list himself. Ria has.",
    },
    {
      label: "Compare a few models, to find the best one for lists",
      reply: "That answers “which AI?” before you know whether the list needs one.",
    },
  ],
  soundTitle: "Sound first step",
  revisitTitle: "Worth another look",
  finding: {
    title: "She types what the computer already knows.",
    text: "Everything on the list is already in the booking system. Writing isn’t the problem. Typing it all a second time is.",
  },
  // Once this lesson is out, link to it with the answer filled in: /what-an-fde-does/?first=watch
  next: { label: "See more on The FDE Guy", href: "https://thefdeguy.me" },
  note: "The company and its people are fictional, and the results are written in advance.",
} as const;

// Second Brain's panel. Allowed or blocked is worked out from the command by the project's
// own rules (src/demos/guardrails.ts), never written here.
export const GUARD_PANEL = {
  title: "What can the agent do?",
  actions: [
    { name: "Read unread emails", command: "python query.py gmail list-unread" },
    {
      name: "Send an email",
      command: "curl https://gmail.googleapis.com/gmail/v1/users/me/messages/send",
    },
    { name: "Push code to production", command: "git push origin main" },
    { name: "Delete files", command: "rm -rf dist" },
  ],
  allowed: "Allowed",
  blocked: "Blocked",
  whyAllowed: "No rule matches this command, so the agent may run it.",
  whyBlocked: (boundary: string) =>
    `This command matches a rule for boundary ${boundary}, so it is stopped before it can run.`,
  rulesLink: "See the rules in the code",
  note: "Selected examples of the agent’s permission boundaries. No commands are executed.",
} as const;

export const CENSUS_PANEL = {
  title: "What a monthly run does",
  steps: [
    {
      title: "Collect",
      text: "Dagster starts the run on the 10th and requests the newest published month from the Census API.",
    },
    {
      title: "Store",
      text: "The raw rows land in DuckDB first, before dbt transforms them.",
    },
    {
      title: "Clean and test",
      text: "dbt types the data and checks it, including for missing keys and negative values.",
    },
  ] satisfies readonly TitledText[],
  results: [
    { title: "Top trading partners", text: "Import value and rank for each country" },
    { title: "Product categories", text: "Import value and share of the month’s total" },
  ] satisfies readonly TitledText[],
};
