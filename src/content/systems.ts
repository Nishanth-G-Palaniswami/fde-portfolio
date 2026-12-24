import type { SystemEntry } from "./types";

// Builds outside his jobs, in the live site's order and, except where noted here, its
// wording (nishanth-portfolio at 1b12202). None was built at Got2eat, SAIL or Tagwebs.
// InterVoiceAI is a hackathon team build and RoBERTa + LoRA an NYU group project, as
// their paragraphs say. voicebot's second to fourth lines and RoBERTa + LoRA's second
// and third lines were in the old site's source but never shown on the live page; the
// owner approved showing them on 2026-12-19. On 2026-12-21 he cut one clause from
// Second Brain's paragraph (the guardrail count, the retrieval and draft-only), which
// its lines below already state. On 2026-12-22 he chose three changes: Second Brain
// gains a third line on the retrieval eval (its facts are in the public repo's README)
// and its Stack row loses MCP, which the repo does not use; RoBERTa + LoRA's paragraph
// loses its comparison with a full fine-tune, which that repo's README says was not run.
// On 2026-12-23 he asked for Right on Cue as its own entry. It is not on the live site:
// he approved its wording (three result lines, the take-home sentence that names the role
// and not the company) and its place, second, after the lines were measured on the page.
// Each sentence is backed by the README or docs/report.md of the repo its Code link opens.
// The same day he asked for the last two entries at a larger, standard text size, so
// voicebot and RoBERTa + LoRA are full entries too; no entry uses the compact row now.
export const SYSTEMS: readonly SystemEntry[] = [
  {
    id: "second-brain",
    name: "Second Brain",
    label: "Agentic AI · 2026",
    descriptor: "Personal Agentic Co-Pilot",
    paragraph:
      "A permissioned local agent over Gmail, Slack, Calendar and GitHub, with context persisted as Markdown in an Obsidian vault. Open-sourced as a starter kit.",
    bullets: [
      "19 deterministic guardrails across 5 permission boundaries, CI-regression-tested after a prompt-injection bypass",
      "Hybrid local RAG over an Obsidian vault: sqlite-vec + SQLite FTS5 with local ONNX embeddings (fastembed); credentials never enter the LLM context",
      "A retrieval eval (30 dev questions, 15 held out) caught three bugs before any score could be trusted; each fix has a regression test",
      "Diff-gated scheduler runs every 30 min during work hours and invokes the LLM only on new signal",
      "Advisor mode: every outbound artifact lands in drafts/active/ for review; the agent never sends, pushes or deletes",
    ],
    stack: "Python · Claude Agent SDK · sqlite-vec · fastembed (ONNX)",
    code: { label: "Code", href: "https://github.com/Nishanth-G-Palaniswami/second-brain" },
    layout: "full",
  },
  {
    id: "right-on-cue",
    name: "Right on Cue",
    label: "LLM Evaluation · 2026",
    descriptor: "Next-Turn Evaluation of a Virtual Recruiter",
    paragraph:
      "Gives three models the same partial recruiter call, has each write the recruiter's next reply, and shows the evidence behind every score. Built as a take-home for a forward-deployed engineer role; it ends in a report that recommends a model and prompt to pilot.",
    bullets: [
      "Each case's expected behaviour was committed before any reply was generated, held-out cases included",
      "A fixed LLM judge scores four dimensions; code checks every quote it gives against the reply and transcript, and makes the pass/fail decision",
      "The report states its limits: AI-assisted labels from one reviewer, two samples per model per case, and judge revisions tested and not adopted",
    ],
    stack: "Python · OpenAI and Gemini APIs · Streamlit · pytest",
    code: {
      label: "Code",
      href: "https://github.com/Nishanth-G-Palaniswami/take2-right-on-cue",
    },
    layout: "full",
  },
  {
    id: "intervoiceai",
    name: "InterVoiceAI",
    label: "Hackathon · Winning team · 2026",
    descriptor: "Resume-Grounded Phone Interviewer",
    paragraph:
      "Phone interviewer that asks questions drawn from the caller's resume and writes a recruiter-only record with integrity signals. Team of three, one evening, on the Take2 hackathon starter; I built the interviewer and the call record.",
    bullets: [
      "Interview rules live in code, not the prompt: no answer is recorded until the agent asks an unscripted follow-up",
    ],
    stack: "Python · LiveKit Agents · FastAPI · pytest",
    code: { label: "Code", href: "https://github.com/Nishanth-G-Palaniswami/InterVoiceAI" },
    layout: "full",
  },
  {
    id: "census-trade-warehouse",
    name: "Census Trade Warehouse",
    label: "Data Engineering · 2026",
    descriptor: "Orchestrated ELT",
    paragraph:
      "Scheduled ELT pipeline turning monthly U.S. Census import data into an analytics-ready DuckDB warehouse: Dagster assets feed dbt staging and marts, producing ranked trading-partner and product-category tables.",
    bullets: [
      "12 dbt data tests + pytest run in CI on every push",
      "Idempotent ingestion: re-running a month never duplicates rows",
      "Clones and runs offline via a bundled sample, no API key required",
      "Monthly schedule ingests the latest published Census month automatically",
    ],
    stack: "Dagster · dbt · DuckDB · Python · GitHub Actions",
    code: {
      label: "Code",
      href: "https://github.com/Nishanth-G-Palaniswami/census-trade-warehouse",
    },
    layout: "full",
  },
  {
    id: "voicebot",
    name: "voicebot",
    label: "Local ML · 2026",
    descriptor: "Local Push-to-Talk Dictation",
    paragraph:
      "Fully offline dictation tool: hold a key, speak, release, and cleaned text is typed into whatever app has focus. Whisper STT + a local LLM cleanup pass, both on-device; nothing leaves the machine.",
    bullets: [
      "~2.5s end-to-end within ~2.5 GB VRAM on a 4 GB laptop GPU (GTX 1650 Ti)",
      "int8 over FP16: ~4× faster STT on GTX 16-series",
      "Boot-time CUDA compute-probe with automatic CPU fallback",
      "LLM cleanup fails safe: pastes the raw transcript rather than dropping your words",
    ],
    stack: "Python · faster-whisper (int8) · Ollama · CUDA",
    code: { label: "Code", href: "https://github.com/Nishanth-G-Palaniswami/voicebot" },
    layout: "full",
  },
  {
    id: "roberta-lora",
    name: "RoBERTa + LoRA",
    label: "Fine-tuning · 2025",
    descriptor: "Parameter-Efficient Text Classification",
    paragraph:
      "Fine-tuned RoBERTa-base for 4-way news topic classification (AG News) using LoRA adapters, training under 1% of the model's weights. NYU Deep Learning group project.",
    bullets: [
      "94.8% test accuracy on the AG News test split",
      "999K of 125.6M parameters trained (0.80%)",
      "~4 MB of adapter weights vs a ~500 MB full checkpoint",
    ],
    stack: "PyTorch · Hugging Face Transformers · PEFT (LoRA)",
    code: {
      label: "Code",
      href: "https://github.com/Nishanth-G-Palaniswami/lora-roberta-agnews",
    },
    layout: "full",
  },
];
