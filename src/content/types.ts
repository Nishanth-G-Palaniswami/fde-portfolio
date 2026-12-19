// Shapes for everything the page renders. Content files hold the live site's text
// unchanged; components never write sentences of their own.

export type ExternalLink = {
  label: string;
  href: string;
};

export type Photo = {
  src: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
  /** CSS object-position for a cropped frame. Omit to use the browser default. */
  objectPosition?: string;
};

/** A result shown large once, with its meaning beside it. */
export type Figure = {
  value: string;
  label: string;
};

export type FieldId = "ask" | "walked-into" | "owned" | "brought-back";

/** One of the four fixed fields of a full engagement. */
export type Field = {
  id: FieldId;
  /** DOM id, the target of a link in the key. */
  anchor: string;
  /** Working label. Rendered dimmed; not approved copy. */
  label: string;
  paragraphs: readonly string[];
  bullets: readonly string[];
  figures: readonly Figure[];
  /** The stack line, where the plan places it in this field. */
  stack?: string;
};

type EngagementBase = {
  /** DOM id of the engagement. */
  id: string;
  company: string;
  role: string;
  /** How the role was held when it was not a regular position, for example "Internship". Shown small under the role. */
  employmentType?: string;
  period: string;
  location?: string;
  /** One line on what the company or product is. */
  summary?: string;
  photo?: Photo;
  /** Outbound proof links. Empty when the live site has none. */
  links: readonly ExternalLink[];
};

/** All four fields are filled from existing text. */
export type FullEngagement = EngagementBase & {
  layout: "full";
  fields: readonly [Field, Field, Field, Field];
};

/** Heading, what he owned, what he brought back. */
export type ShortEngagement = EngagementBase & {
  layout: "short";
  ownedLabel: string;
  owned: readonly string[];
  broughtBackLabel: string;
  /** Result lines that are not figures, such as an award. */
  broughtBack: readonly string[];
  figures: readonly Figure[];
  stack: string;
};

export type Engagement = FullEngagement | ShortEngagement;

/** A step in the key: one of his four phrases, linked to its proof. */
export type KeyStep = {
  phrase: string;
  /** Fragment link to the field that proves it, for example "#sail-ask". */
  href: string;
};

export type SystemEntry = {
  id: string;
  /** Short name, used to give the Code link a distinct accessible name. */
  name: string;
  label: string;
  title: string;
  paragraph: string;
  bullets: readonly string[];
  stack: string;
  code: ExternalLink;
};

export type Certificate = {
  id: string;
  title: string;
  /** What the document calls itself. Omitted when the document does not say. */
  kind?: string;
  issuer?: string;
  /** ISO date, YYYY-MM-DD. Rows sort on it, newest first; undated rows go last. */
  date?: string;
  verifyHref: string;
  image?: {
    src: string;
    width: number;
    height: number;
    alt: string;
  };
};

export type EducationEntry = {
  id: string;
  degree: string;
  school: string;
  period: string;
  detail: string;
  link?: ExternalLink;
};

export type NavItem = {
  label: string;
  /** Fragment link to a section, for example "#work". */
  href: string;
};
