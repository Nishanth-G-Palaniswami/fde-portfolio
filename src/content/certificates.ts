import type { Certificate } from "./types";

// Each entry's title, issuer and date were read from a document the owner supplied and from
// the issuer's validation page. Two titles are shortened on the card: the documents say
// "AI Fluency: AI Capabilities & Limitations" and "McKinsey.org Forward Program".
// A new certificate is one new entry and one thumbnail, 640px wide. The first six show; any
// after that wait behind a "Show more" button.
export const CERTIFICATES: readonly Certificate[] = [
  {
    id: "claude-code-in-action",
    title: "Claude Code in Action",
    issuer: "Anthropic Education",
    date: "2026-12-23",
    verifyHref: "https://verify.skilljar.com/c/nd22bm867n9p",
    image: { src: "/certificates/claude-code-in-action.webp", width: 640, height: 485 },
  },
  {
    id: "claude-code-101",
    title: "Claude Code 101",
    issuer: "Anthropic Education",
    date: "2026-12-21",
    verifyHref: "https://verify.skilljar.com/c/5z6s7yvhborv",
    image: { src: "/certificates/claude-code-101.webp", width: 640, height: 485 },
  },
  {
    id: "claude-platform-101",
    title: "Claude Platform 101",
    issuer: "Anthropic Education",
    date: "2026-12-20",
    verifyHref: "https://verify.skilljar.com/c/3qh3s5mzz4i6",
    image: { src: "/certificates/claude-platform-101.webp", width: 640, height: 485 },
  },
  {
    id: "ai-fluency-for-builders",
    title: "AI Fluency for Builders",
    issuer: "Anthropic Education",
    date: "2026-12-13",
    verifyHref: "https://verify.skilljar.com/c/o6wrz2b6x3u4",
    image: { src: "/certificates/ai-fluency-for-builders.webp", width: 640, height: 485 },
  },
  {
    id: "ai-fluency-capabilities-limitations",
    title: "AI Capabilities & Limitations",
    issuer: "Anthropic Education",
    date: "2026-12-09",
    verifyHref: "https://verify.skilljar.com/c/o2stjis5cde3",
    image: {
      src: "/certificates/ai-fluency-capabilities-limitations.webp",
      width: 640,
      height: 485,
    },
  },
  {
    id: "mckinsey-forward-program",
    title: "Forward Program",
    issuer: "McKinsey.org",
    date: "2025-07-07",
    verifyHref:
      "https://www.credly.com/badges/d9323e66-6475-4f86-abe7-f074db4cba63/linked_in_profile",
    image: { src: "/certificates/mckinsey-forward-program.webp", width: 640, height: 495 },
  },
];
