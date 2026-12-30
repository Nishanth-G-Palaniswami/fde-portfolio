// Shapes for everything the page renders. Components never write sentences of their own.

export type ExternalLink = { label: string; href: string };

/** A line of text that may hold links. */
export type RichText = string | readonly (string | ExternalLink)[];

export type Photo = {
  src: string;
  width: number;
  height: number;
  alt: string;
  /** Shown large above the caption. */
  title?: string;
  caption: string;
};

/** A result shown large once, with its meaning beside it. */
export type Figure = { value: string; label: string };

export type TitledText = { title: string; text: string };

export type JobHeading = {
  company: string;
  summary: RichText;
  role: string;
  period: string;
};

/** "done": went to plan. "cut": the interruption. "end": the booking ends here. */
export type OutcomeStep = { label: string; state: "done" | "cut" | "end" };

export type BookingOutcome = {
  title: string;
  steps: readonly OutcomeStep[];
  result: string;
};

export type Project = {
  name: string;
  summary: string;
  bullets: readonly string[];
  stack: string;
  /** Where the project's button leads: its public code, or its own site. */
  link: { to: "code" | "site"; href: string };
  /** Its details show without a click. */
  startsOpen?: true;
};

export type Certificate = {
  id: string;
  title: string;
  issuer: string;
  /** ISO date, YYYY-MM-DD. Cards sort on it, newest first. */
  date: string;
  verifyHref: string;
  image: { src: string; width: number; height: number };
};

export type School = {
  id: string;
  degree: string;
  period: string;
  detail: RichText;
  logo: { src: string; alt: string };
};

export type NavItem = {
  label: string;
  /** Fragment link to a section, for example "#work". */
  href: `#${string}`;
};
