import { useRef } from "react";
import type { ReactNode } from "react";
import type { EngagementProps } from "../types";
import type { Field, Figure, FullEngagement, Photo, ShortEngagement } from "../../content/types";
import BulletList from "../../components/BulletList";
import Marker from "../../components/Marker";
import OutLink from "../../components/OutLink";
import PhotoFrame from "../../components/PhotoFrame";
import Reveal from "../../components/Reveal";
import StackRow from "../../components/StackRow";
import { useMarker } from "../../useMarker";
import FlowDiagram from "./FlowDiagram";
import StepStrip from "./StepStrip";
import { useStep } from "./useStep";

type Base = FullEngagement | ShortEngagement;

// Results, one figure per row with the labels on one edge. Two or more figures are ruled
// into a ledger, where the labels share one edge; a single figure stands without rules.
function Figures({ figures }: { figures: readonly Figure[] }) {
  if (figures.length === 0) return null;
  const last = figures.length - 1;
  const ruled = figures.length > 1;
  return (
    <div className="max-w-[48ch] text-body">
      {figures.map((f, i) => (
        <div
          key={f.value}
          className={`flex items-baseline-last gap-5 ${
            ruled ? `border-t border-line py-5 ${i === last ? "border-b" : ""}` : ""
          }`}
        >
          <span
            className={`${ruled ? "min-w-[2.6em] " : ""}shrink-0 text-display font-medium tabular-nums text-text`}
          >
            {f.value}
          </span>
          <span className="max-w-[24ch] text-body text-text-2">{f.label}</span>
        </div>
      ))}
    </div>
  );
}

function PhotoBlock({ photo, reduce }: { photo: Photo; reduce: boolean }) {
  return (
    <PhotoFrame
      photo={photo}
      reduce={reduce}
      aspectRatio={photo.height > photo.width ? "4 / 3" : undefined}
      className="w-full max-w-[26rem]"
    />
  );
}

function Heading({ engagement }: { engagement: Base }) {
  return (
    <h3 id={`${engagement.id}-title`} data-jump-focus tabIndex={-1}>
      <span className="block text-heading font-semibold text-text">{engagement.company}</span>
      <span className="mt-3 block text-body font-medium text-text">{engagement.role}</span>
    </h3>
  );
}

// Every engagement's name stays beside its content from 1024px, full layout or short.
function Pinned({ engagement, children }: { engagement: Base; children?: ReactNode }) {
  return (
    <div
      data-sticky
      className="lg:sticky lg:top-[calc(var(--header-h)+var(--space-lead))] lg:col-span-4 lg:self-start"
    >
      <Heading engagement={engagement} />
      {engagement.employmentType && (
        <p className="mt-1 text-small text-text-2">{engagement.employmentType}</p>
      )}
      {engagement.summary && <p className="mt-4 text-body text-text-2">{engagement.summary}</p>}
      <p className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-small text-text-2">
        <span>
          {engagement.current && (
            <span aria-hidden="true" className="mr-2 inline-block size-2 rounded-full bg-accent align-middle" />
          )}
          {engagement.period}
        </span>
        {engagement.location && <span>{engagement.location}</span>}
      </p>
      {engagement.links.length > 0 && (
        <div className="mt-2 flex flex-wrap gap-x-6 lg:mt-4">
          {engagement.links.map((l) => (
            <OutLink key={l.href} href={l.href} label={l.label} />
          ))}
        </div>
      )}
      {children}
    </div>
  );
}

function FieldBody({ field, number, reduce }: { field: Field; number: number; reduce: boolean }) {
  const [first, ...others] = field.paragraphs;
  let lead: string | null = null;
  let firstRest: string | null = first ?? null;
  if (first !== undefined) {
    const cut = first.indexOf(". ");
    if (cut >= 0 && cut + 1 <= 140) {
      lead = first.slice(0, cut + 1);
      const rest = first.slice(cut + 1).trim();
      firstRest = rest.length > 0 ? rest : null;
    }
  }
  return (
    <>
      <h4
        data-jump-focus
        tabIndex={-1}
        className="flex items-baseline gap-4 text-body font-medium text-text"
      >
        <span className="tabular-nums text-text-3">{number}</span>{" "}
        <span>{field.label}</span>
      </h4>
      <div className="mt-4 flex flex-col gap-6">
        {lead === null && <Figures figures={field.figures} />}
        {lead && <p className="max-w-[26ch] text-heading font-medium text-text">{lead}</p>}
        {firstRest && <p className="max-w-[48ch] text-body text-text-2">{firstRest}</p>}
        {others.map((p) => (
          <p key={p} className="max-w-[48ch] text-body text-text-2">
            {p}
          </p>
        ))}
        {lead !== null && <Figures figures={field.figures} />}
        {/* mt-4 makes 40px above the diagram with the gap; -mb-2 leaves 16px to the Stack row's rule, as every row has. */}
        {field.flow && <FlowDiagram flow={field.flow} reduce={reduce} className="mt-4 -mb-2" />}
        {field.bullets.length > 0 && <BulletList items={field.bullets} className="max-w-[48ch]" />}
        {field.stack && <StackRow stack={field.stack} />}
      </div>
    </>
  );
}

function FullLayout({ engagement, reduce }: { engagement: FullEngagement; reduce: boolean }) {
  const ref = useRef<HTMLElement>(null);
  const { fields } = engagement;
  const { current, inside } = useStep(
    ref,
    fields.map((f) => f.anchor),
  );
  const listRef = useRef<HTMLElement>(null);
  const marker = useMarker(listRef, current);
  const currentField = fields[current];
  if (!currentField) throw new Error(`Engagement ${engagement.id}: no field at step ${current}`);

  return (
    <article
      ref={ref}
      id={engagement.id}
      className="scroll-mt-[var(--header-h)] lg:grid lg:grid-cols-12 lg:gap-x-12"
    >
      <Pinned engagement={engagement}>
        <nav
          ref={listRef}
          data-step-index
          aria-labelledby={`${engagement.id}-title`}
          className="relative mt-10 hidden lg:block"
        >
          <ol className="text-body">
            {fields.map((f, i) => (
              <li key={f.id}>
                <a
                  href={`#${f.anchor}`}
                  aria-current={i === current ? "step" : undefined}
                  className={`tx flex min-h-11 items-center gap-4 ${
                    i === current ? "font-medium text-text" : "text-text-3 hover:text-text"
                  }`}
                >
                  <span
                    className={`w-6 shrink-0 tabular-nums ${i === current ? "text-accent" : ""}`}
                  >
                    {i + 1}
                  </span>{" "}
                  <span data-marker-item>{f.label}</span>
                </a>
              </li>
            ))}
          </ol>
          {marker && <Marker box={marker} reduce={reduce} />}
        </nav>
      </Pinned>
      <div className="mt-12 lg:col-span-7 lg:col-start-6 lg:mt-0">
        <div className="flex flex-col gap-[var(--space-step)]">
          {fields.map((f, i) => (
            <div
              key={f.id}
              id={f.anchor}
              className="scroll-mt-[calc(var(--header-h)+var(--space-lead)+2.25rem)] lg:scroll-mt-[calc(var(--header-h)+var(--space-lead))]"
            >
              <Reveal reduce={reduce}>
                <FieldBody field={f} number={i + 1} reduce={reduce} />
              </Reveal>
            </div>
          ))}
        </div>
        {engagement.photo && (
          <Reveal reduce={reduce} className="mt-[var(--space-step)]">
            <PhotoBlock photo={engagement.photo} reduce={reduce} />
          </Reveal>
        )}
      </div>
      <StepStrip inside={inside} current={current} total={fields.length} label={currentField.label} />
    </article>
  );
}

function ShortLayout({ engagement, reduce }: { engagement: ShortEngagement; reduce: boolean }) {
  const hasBrought = engagement.broughtBack.length > 0;
  return (
    <article
      id={engagement.id}
      className="scroll-mt-[var(--header-h)] lg:grid lg:grid-cols-12 lg:gap-x-12"
    >
      <Pinned engagement={engagement} />
      <div className="mt-12 flex flex-col gap-[var(--space-step)] lg:col-span-7 lg:col-start-6 lg:mt-0">
        <Reveal reduce={reduce}>
          <h4 className="text-body font-medium text-text">{engagement.ownedLabel}</h4>
          <div className="mt-4">
            <BulletList items={engagement.owned} className="max-w-[48ch]" />
            <StackRow stack={engagement.stack} className="mt-6" />
          </div>
        </Reveal>
        <Reveal reduce={reduce}>
          <h4 className="text-body font-medium text-text">{engagement.broughtBackLabel}</h4>
          <div className="mt-4">
            {engagement.broughtBack.map((line) => (
              <p key={line} className="max-w-[24ch] text-heading font-medium text-text">
                {line}
              </p>
            ))}
            {engagement.figures.length > 0 && (
              <div className={hasBrought ? "mt-6" : ""}>
                <Figures figures={engagement.figures} />
              </div>
            )}
            {engagement.photo && (
              <div className="mt-8">
                <PhotoBlock photo={engagement.photo} reduce={reduce} />
              </div>
            )}
          </div>
        </Reveal>
      </div>
    </article>
  );
}

export default function Engagement({ engagement, reduce }: EngagementProps) {
  if (engagement.layout === "full") return <FullLayout engagement={engagement} reduce={reduce} />;
  return <ShortLayout engagement={engagement} reduce={reduce} />;
}
