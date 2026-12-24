import type { Certificate } from "./types";

// Each row's facts (title, kind, issuer, date) were read from a document the owner supplied
// and from the issuer's validation page: three rows on 2026-12-18, two on 2026-12-21, one on
// 2026-12-23. A kind is shown only where the document prints it. Each description says what
// the course covers and nothing about the owner; it was written from the issuer's public
// course or badge page (five on 2026-12-21, Claude Code in Action's on 2026-12-23). A new
// certificate is one new entry and two image files, the thumbnail and the full view. The list
// has six rows; by the owner's ruling of 2026-12-21 a seventh needs a "Show all" control first.
export const CERTIFICATES: readonly Certificate[] = [
  {
    id: "claude-code-in-action",
    title: "Claude Code in Action",
    kind: "Certificate of completion",
    issuer: "Anthropic Education",
    date: "2026-12-23",
    verifyHref: "https://verify.skilljar.com/c/nd22bm867n9p",
    description:
      "Setting up Claude Code for long, unattended work: CLAUDE.md, permission modes and hooks, scheduled and headless runs, GitHub Actions, verifying the results, and plugins.",
    image: {
      src: "/certificates/claude-code-in-action.webp",
      width: 640,
      height: 485,
      alt: "Document image: Claude Code in Action, Anthropic",
      full: { src: "/certificates/claude-code-in-action-full.webp", width: 1600, height: 1213 },
    },
  },
  {
    id: "claude-code-101",
    title: "Claude Code 101",
    kind: "Certificate of completion",
    issuer: "Anthropic Education",
    date: "2026-12-21",
    verifyHref: "https://verify.skilljar.com/c/5z6s7yvhborv",
    description:
      "Using Claude Code on a codebase: the agentic loop, context and permissions, the explore-plan-code-commit workflow, and customizing it with CLAUDE.md, subagents, skills, MCP and hooks.",
    image: {
      src: "/certificates/claude-code-101.webp",
      width: 640,
      height: 485,
      alt: "Document image: Claude Code 101, Anthropic",
      full: { src: "/certificates/claude-code-101-full.webp", width: 1600, height: 1213 },
    },
  },
  {
    id: "claude-platform-101",
    title: "Claude Platform 101",
    kind: "Certificate of completion",
    issuer: "Anthropic Education",
    date: "2026-12-20",
    verifyHref: "https://verify.skilljar.com/c/3qh3s5mzz4i6",
    description:
      "Building on the Claude API, from a first API call to an agent: choosing a model, the agent loop, tool use, MCP, context management and managed agents.",
    image: {
      src: "/certificates/claude-platform-101.webp",
      width: 640,
      height: 485,
      alt: "Document image: Claude Platform 101, Anthropic",
      full: { src: "/certificates/claude-platform-101-full.webp", width: 1600, height: 1213 },
    },
  },
  {
    id: "ai-fluency-for-builders",
    title: "AI Fluency for Builders",
    kind: "Certificate of completion",
    issuer: "Anthropic Education",
    date: "2026-12-13",
    verifyHref: "https://verify.skilljar.com/c/o6wrz2b6x3u4",
    description:
      "The 4D framework (Delegation, Description, Discernment, Diligence) applied to building products with AI, from framing a problem to shipping. Built with CodePath.",
    image: {
      src: "/certificates/ai-fluency-for-builders.webp",
      width: 640,
      height: 485,
      alt: "Document image: AI Fluency for Builders, Anthropic Education",
      full: { src: "/certificates/ai-fluency-for-builders-full.webp", width: 1600, height: 1213 },
    },
  },
  {
    id: "ai-fluency-capabilities-limitations",
    title: "AI Fluency: AI Capabilities & Limitations",
    kind: "Certificate of completion",
    issuer: "Anthropic Education",
    date: "2026-12-09",
    verifyHref: "https://verify.skilljar.com/c/o2stjis5cde3",
    description:
      "How large language models behave and why: next-token prediction, knowledge, working memory, steerability and context limits.",
    image: {
      src: "/certificates/ai-fluency-capabilities-limitations.webp",
      width: 640,
      height: 485,
      alt: "Document image: AI Fluency: AI Capabilities & Limitations, Anthropic Education",
      full: { src: "/certificates/ai-fluency-capabilities-limitations-full.webp", width: 1600, height: 1213 },
    },
  },
  {
    // No kind: the document does not call itself a certificate of completion.
    id: "mckinsey-forward-program",
    title: "McKinsey.org Forward Program",
    issuer: "McKinsey.org",
    date: "2025-07-07",
    verifyHref:
      "https://www.credly.com/badges/d9323e66-6475-4f86-abe7-f074db4cba63/linked_in_profile",
    description:
      "An online program in McKinsey’s approach to problem solving, communicating with influence, adaptable and resilient mindsets, and a foundational digital toolkit.",
    image: {
      src: "/certificates/mckinsey-forward-program.webp",
      width: 640,
      height: 495,
      alt: "Document image: McKinsey.org Forward Program, McKinsey.org, Jul 07, 2025",
      full: { src: "/certificates/mckinsey-forward-program-full.webp", width: 1600, height: 1236 },
    },
  },
];
