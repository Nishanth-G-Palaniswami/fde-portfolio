import type { Project, TitledText } from "./types";

const GITHUB = "https://github.com/Nishanth-G-Palaniswami";

// The three projects with a panel beside them.
export const SECOND_BRAIN: Project = {
  name: "Second Brain",
  summary:
    "A permissioned local agent over Gmail, Slack, Calendar and GitHub, open-sourced as a starter kit.",
  bullets: [
    "19 deterministic guardrails across 5 permission boundaries, with regression tests in CI that cover prompt-injection bypasses",
    "Found that unattended agents weren’t loading the security hook, then gave them an allowlist that refuses any call if the guard fails, with regression tests in CI",
    "Hybrid local RAG over an Obsidian vault; credentials never enter the LLM context",
    "A retrieval eval (30 dev questions, 15 held out) caught three bugs before any score could be trusted; each fix has a regression test. Hybrid search now finds the right note in its top five for 83.3% of the dev questions",
    "Every outbound message lands in drafts for review; the agent never sends, pushes or deletes",
  ],
  stack: "Python, Claude Agent SDK, sqlite-vec, fastembed",
  codeHref: `${GITHUB}/second-brain`,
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
  codeHref: `${GITHUB}/InterVoiceAI`,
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
  codeHref: `${GITHUB}/census-trade-warehouse`,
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
    codeHref: `${GITHUB}/take2-right-on-cue`,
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
    codeHref: `${GITHUB}/voicebot`,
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
    codeHref: `${GITHUB}/lora-roberta-agnews`,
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
    codeHref: `${GITHUB}/metroscan-nyc-subway-ridership`,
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
    codeHref: `${GITHUB}/Multi-Modal-Deep-Learning-for-Joint-Prediction-of-Drug-Target-Interaction-and-Side-Effects`,
  },
];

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
