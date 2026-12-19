import type { KeyStep, NavItem } from "./types";

// Opening text is the live site's, unchanged (nishanth-portfolio at 1b12202).
export const SITE = {
  name: "Nishanth G Palaniswami",
  role: "AI Engineer · LLM Agents & Data Pipelines",
  thesis:
    "I build systems that have to be right, not just impressive: agentic AI systems, audit-ready data pipelines, and the tests that keep both honest. NYU MSCE '26 · AI Engineer @ got2eat · previously SAIL GTX.",
  availability: "ON AIR · open to full-time roles",
  authorization: "US work-authorized · F-1 OPT, STEM-OPT eligible",
  email: "ng3124@nyu.edu",
  resumeHref: "https://nishanthgp.me/resume.pdf",
  linkedinHref: "https://www.linkedin.com/in/nishanth-g-palaniswami",
  githubHref: "https://github.com/Nishanth-G-Palaniswami",
} as const;

export const NAV_ITEMS: readonly NavItem[] = [
  { label: "Work", href: "#work" },
  { label: "Systems", href: "#systems" },
  { label: "Certificates", href: "#certificates" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];

// His four phrases, word for word (2026-12-18). Each links to the SAIL field that
// proves it, following the engagement template in the brief (section 4.3).
export const KEY_STEPS: readonly KeyStep[] = [
  { phrase: "communication", href: "#sail-ask" },
  { phrase: "taking ownership", href: "#sail-owned" },
  { phrase: "going into the client's infra and working on it", href: "#sail-walked-into" },
  { phrase: "bringing back results", href: "#sail-brought-back" },
];

// Contact text is the live site's, unchanged (nishanth-portfolio at 1b12202,
// src/App.jsx lines 1790-1792; the GitHub address is line 45).
export const CONTACT = {
  note: "Open to full-time AI engineering and software roles across agents, data, and backend. Happy to chat about agentic systems, audit-ready data pipelines, or making models behave reliably in production.",
} as const;

// Interface labels. These are controls and assistive text, not claims.
export const UI = {
  skipLink: "Skip to content",
  resume: "Resume (PDF)",
  linkedin: "LinkedIn",
  github: "GitHub",
  copy: "Copy",
  copied: "Copied",
  copyFailed: "Couldn't copy. The address is ng3124@nyu.edu",
  copiedStatus: "Email address copied",
  verify: "Verify",
  stack: "Stack",
  menu: "Menu",
  closeMenu: "Close menu",
  newTab: "(opens in a new tab)",
  // Joins a step count, as in "2 of 4".
  stepOf: "of",
  sections: {
    work: "Work",
    systems: "Systems",
    certificates: "Certificates",
    education: "Education",
    contact: "Contact",
  },
} as const;

// Working field names, rendered as each field's heading; not approved copy.
export const FIELD_LABELS = {
  ask: "The ask",
  "walked-into": "What I walked into",
  owned: "What I owned",
  "brought-back": "What I brought back",
} as const;
