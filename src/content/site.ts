import type { NavItem } from "./types";

// Opening text is the live site's (nishanth-portfolio at 1b12202), with two changes by
// the owner: he removed "ON AIR" on 2026-12-19, and on 2026-12-24 he chose a new last
// clause for the sentence ("and tests built from real failures"; the live site's reads
// "and the tests that keep both honest"). index.html's no-script fallback holds the same
// sentence.
export const SITE = {
  name: "Nishanth G Palaniswami",
  role: "AI Engineer · LLM Agents & Data Pipelines",
  thesis:
    "I build systems that have to be right, not just impressive: agentic AI systems, audit-ready data pipelines, and tests built from real failures. NYU MSCE '26 · AI Engineer @ got2eat · previously SAIL GTX.",
  availability: "Open to full-time roles",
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

// Contact's second sentence is the live site's (nishanth-portfolio at 1b12202, src/App.jsx
// lines 1790-1792; the GitHub address is line 45). The first sentence is the owner's own
// wording of 2026-12-21 and names three job titles, which the live site's does not.
export const CONTACT = {
  note: "Open to full-time roles as a Forward Deployed Engineer, AI Engineer, or Software Engineer. Happy to chat about agentic systems, audit-ready data pipelines, or making models behave reliably in production.",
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
  // Read by assistive technology on the button that opens an image's full view, before its name.
  enlarge: "Enlarge image",
  close: "Close",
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

// Working field names, rendered as each field's heading; not approved copy. "ask" labels the
// ask line inside the first field and is not a step heading.
export const FIELD_LABELS = {
  ask: "The ask",
  "walked-into": "What I walked into",
  owned: "What I owned",
  "brought-back": "What I brought back",
  "had-to-solve": "What I had to solve",
} as const;
