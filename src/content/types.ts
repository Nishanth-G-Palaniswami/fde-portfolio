// Shapes for everything the page renders. The Work copy comes from the content pass the
// owner approved on 2026-12-19; the other sections still hold the live site's text.
// Components never write sentences of their own.

export type ExternalLink = {
  label: string;
  href: string;
};

/** A line on who stands behind the company. With an address the whole line is the outbound link. */
export type BackingLine = { text: string; href?: string };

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

/** Who a part of a system belongs to, where the page's own sentences say so. */
export type FlowOwner = "self" | "team";
export type FlowOutput = {
  /** What the core does to this output; shown before its name. */
  verb?: string;
  label: string;
  /** Words that follow the name, when the output is the subject of the source sentence. */
  after?: string;
  owner?: FlowOwner;
};
/** A small system diagram. Every string is a fragment of its description. */
export type Flow = {
  /** The sentence the diagram draws; read by screen readers in place of the diagram. */
  description: string;
  source: string;
  intake: string;
  core: { label: string; owner?: FlowOwner };
  gate: { label: string; verb: string };
  outputs: readonly FlowOutput[];
  ownerLabels: Readonly<Record<FlowOwner, string>>;
};

export type FieldId = "walked-into" | "owned" | "had-to-solve" | "brought-back";

/** A label with one line of text. */
export type LabelledLine = { label: string; text: string };

/** A labelled line of what was owned. */
export type OwnedArea = LabelledLine;

/** One of the fixed fields of a full engagement. */
export type Field = {
  id: FieldId;
  /** DOM id, the target of a link in the step index. */
  anchor: string;
  /** Working label, rendered as the field's heading; not approved copy. */
  label: string;
  /** The opening line, chosen by hand and shown at lead size; a field without one has none. */
  lead?: string;
  paragraphs: readonly string[];
  /** The ask, shown as one labelled line after the paragraphs. */
  ask?: LabelledLine;
  /** Labelled ownership lines. */
  areas?: readonly OwnedArea[];
  bullets: readonly string[];
  figures: readonly Figure[];
  /** A photo that belongs to this field, shown beside its claim. */
  photo?: Photo;
  /** The stack line, where the plan places it in this field. */
  stack?: string;
  /** A small system diagram, shown after the paragraphs; its description is read by screen readers. */
  flow?: Flow;
};

type EngagementBase = {
  /** DOM id of the engagement. */
  id: string;
  company: string;
  role: string;
  /** How the role was held when it was not a regular position, for example "Internship". Shown small under the role. */
  employmentType?: string;
  period: string;
  /** The engagement is ongoing; drawn as a small mark beside the dates. */
  current?: boolean;
  location?: string;
  /** One line on what the company or product is. */
  summary?: string;
  /** Who stands behind the company, shown under the summary. Absent when there is nothing to state. */
  backing?: readonly BackingLine[];
  photo?: Photo;
  /** Outbound proof links. Empty when the live site has none. */
  links: readonly ExternalLink[];
};

/** Four fields: walked into, owned, had to solve, brought back. */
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

export type SystemEntry = {
  id: string;
  /** Short name, shown as the entry's heading; it also names the Code link. */
  name: string;
  label: string;
  /** What the project is, shown first on the right. */
  descriptor: string;
  paragraph: string;
  bullets: readonly string[];
  stack: string;
  code: ExternalLink;
  /** "full": the large layout. "compact": a ruled row with the name at body size. */
  layout: "full" | "compact";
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
  /** What the course covers, in a sentence or two. Says nothing about the holder. */
  description?: string;
  image?: {
    src: string;
    width: number;
    height: number;
    alt: string;
    /** The larger file the full view shows. Without it the full view shows the row's own file. */
    full?: { src: string; width: number; height: number };
  };
};

export type EducationEntry = {
  id: string;
  degree: string;
  school: string;
  period: string;
  /** The row's distinction, shown at body size in the main text colour. */
  highlight: string;
  /** The rest of the live site's line, shown small on the next line. */
  detail: string;
  link?: ExternalLink;
};

export type NavItem = {
  label: string;
  /** Fragment link to a section, for example "#work". */
  href: string;
};
