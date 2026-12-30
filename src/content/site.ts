import type { NavItem } from "./types";

// Wording changes are the owner's to approve.
export const SITE = {
  name: "Nishanth G Palaniswami",
  /** As on the resume, so a search for either form finds the site. */
  fullName: "Nishanth Ganapathy Palaniswami",
  email: "ng3124@nyu.edu",
  /** public/resume.pdf. `npm run resume` pulls the latest copy from Google Drive. */
  resumeHref: "/resume.pdf",
  /** The name a downloaded copy is saved under. */
  resumeFileName: "Nishanth-G-Palaniswami-Resume.pdf",
  linkedinHref: "https://www.linkedin.com/in/nishanth-g-palaniswami",
  githubHref: "https://github.com/Nishanth-G-Palaniswami",
} as const;

export const NAV_ITEMS: readonly NavItem[] = [
  { label: "Work", href: "#work" },
  { label: "Projects", href: "#projects" },
  { label: "Background", href: "#background" },
  { label: "Contact", href: "#contact" },
];

export const OPENING = {
  headline: "AI engineering for systems that have to be right.",
  lede: "I’m Nishanth. I build reliable AI agents, auditable data pipelines and production systems. I’m an AI Engineer at Got2eat, previously at SAIL GTX.",
  facts: [
    { title: "Based in", text: "New York City, NYU M.S. Computer Engineering ’26" },
    { title: "Open to", text: "Full-time Forward Deployed, AI and Software Engineering roles" },
    { title: "US work", text: "Authorized on F-1 OPT, STEM-OPT eligible" },
  ],
  // One four-digit number was misread, not four digits.
  bug: {
    kicker: "A bug I traced at SAIL GTX",
    question: "Why was a computer processor charged a metals duty?",
    figure: { value: "20%", label: "metals duty, applied in error" },
    trace: [
      {
        title: "What I found",
        text: "A four-digit number had been extracted incorrectly from a PDF table.",
      },
      {
        title: "What I changed",
        text: "I corrected the affected data and tightened the parsing logic.",
      },
    ],
    link: { label: "See the SAIL GTX work", href: "#sail" },
  },
} as const;

export const CONTACT = {
  title: "Email me",
  note: "Open to full-time roles as a Forward Deployed Engineer, AI Engineer, or Software Engineer. Happy to chat about agentic systems, audit-ready data pipelines, or making models behave reliably in production.",
} as const;

// The LICENSE file has the details. The request not to copy is in public/robots.txt, not on the page.
export const RIGHTS = {
  /** The year the site was first published. The footer shows the current year from then on. */
  firstYear: 2026,
  reserved: "All rights reserved.",
} as const;

// Interface labels. These are controls and assistive text, not claims.
export const UI = {
  skipLink: "Skip to content",
  mainNav: "Main",
  resume: "Resume",
  /** Read after "Resume" by assistive technology. */
  resumeFormat: " (PDF)",
  contactMe: "Contact me",
  linkedin: "LinkedIn",
  github: "GitHub",
  tone: "Blue version",
  toBlue: "Switch to the blue version",
  toCream: "Switch to the light version",
  sourceCode: "View source code",
  visitSite: "Visit the site",
  newTab: "(opens in a new tab)",
  showMore: (count: number) => `Show ${count} more`,
  showLess: "Show less",
  copy: "Copy email",
  copied: "Email copied",
  copyFailed: "Couldn’t copy, select it above",
  /** Read after a certificate's name by assistive technology. */
  verify: ", verify",
  owned: "What I owned",
  projects: "Projects",
  moreProjects: "More projects",
  skills: "Skills",
  background: "Background",
  certificates: "Certificates",
} as const;
