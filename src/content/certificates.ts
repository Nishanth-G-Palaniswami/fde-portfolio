import type { Certificate } from "./types";

// Every word here was read from a document the owner supplied on 2026-12-18: two
// certificate PDFs with their validation pages, and one badge image. Nothing is
// added from memory. A new certificate is one new entry and one image file.
export const CERTIFICATES: readonly Certificate[] = [
  {
    id: "ai-fluency-for-builders",
    title: "AI Fluency for Builders",
    kind: "Certificate of completion",
    issuer: "Anthropic Education",
    date: "2026-12-13",
    verifyHref: "https://verify.skilljar.com/c/o6wrz2b6x3u4",
    image: {
      src: "/certificates/ai-fluency-for-builders.webp",
      width: 640,
      height: 485,
      alt: "Document image: AI Fluency for Builders, Anthropic Education",
    },
  },
  {
    id: "ai-fluency-capabilities-limitations",
    title: "AI Fluency: AI Capabilities & Limitations",
    kind: "Certificate of completion",
    issuer: "Anthropic Education",
    date: "2026-12-09",
    verifyHref: "https://verify.skilljar.com/c/o2stjis5cde3",
    image: {
      src: "/certificates/ai-fluency-capabilities-limitations.webp",
      width: 640,
      height: 485,
      alt: "Document image: AI Fluency: AI Capabilities & Limitations, Anthropic Education",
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
    image: {
      src: "/certificates/mckinsey-forward-program.webp",
      width: 640,
      height: 495,
      alt: "Document image: McKinsey.org Forward Program, McKinsey.org, Jul 07, 2025",
    },
  },
];
