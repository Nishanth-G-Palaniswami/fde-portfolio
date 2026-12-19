import type { SystemEntry } from "./types";

// Own-time builds, in the live site's order and wording (nishanth-portfolio at
// 1b12202). Neither was built at Got2eat, SAIL or Tagwebs.
export const SYSTEMS: readonly SystemEntry[] = [
  {
    id: "second-brain",
    name: "Second Brain",
    label: "Agentic AI · 2026",
    title: "Second Brain · Personal Agentic Co-Pilot",
    paragraph:
      "A permissioned local agent over Gmail, Slack, Calendar and GitHub: 19 regression-tested guardrails, hybrid local retrieval, and draft-only outbound actions, with context persisted as Markdown in an Obsidian vault. Open-sourced as a starter kit.",
    bullets: [
      "19 deterministic guardrails across 5 permission boundaries, CI-regression-tested after a prompt-injection bypass",
      "Hybrid local RAG over an Obsidian vault: sqlite-vec + SQLite FTS5 with local ONNX embeddings (fastembed); credentials never enter the LLM context",
      "Diff-gated scheduler runs every 30 min during work hours and invokes the LLM only on new signal",
      "Advisor mode: every outbound artifact lands in drafts/active/ for review; the agent never sends, pushes or deletes",
    ],
    stack: "Python · Claude Agent SDK · MCP · sqlite-vec · fastembed (ONNX)",
    code: { label: "Code", href: "https://github.com/Nishanth-G-Palaniswami/second-brain" },
  },
  {
    id: "intervoiceai",
    name: "InterVoiceAI",
    label: "Hackathon · Winning team · 2026",
    title: "InterVoiceAI · Resume-Grounded Phone Interviewer",
    paragraph:
      "Phone interviewer that asks questions drawn from the caller's resume and writes a recruiter-only record with integrity signals. Team of three, one evening, on the Take2 hackathon starter; I built the interviewer and the call record.",
    bullets: [
      "Interview rules live in code, not the prompt: no answer is recorded until the agent asks an unscripted follow-up",
    ],
    stack: "Python · LiveKit Agents · FastAPI · pytest",
    code: { label: "Code", href: "https://github.com/Nishanth-G-Palaniswami/InterVoiceAI" },
  },
];
