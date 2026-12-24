import { useRef } from "react";
import type { ReactNode, RefObject } from "react";
import type { EngagementProps } from "../types";
import type { Field, Figure, FullEngagement, Photo, ShortEngagement } from "../../content/types";
import BulletList from "../../components/BulletList";
import OutLink from "../../components/OutLink";
import PhotoFrame from "../../components/PhotoFrame";
import Reveal from "../../components/Reveal";
import StackRow from "../../components/StackRow";
import FlowDiagram from "./FlowDiagram";
import StepIndex from "./StepIndex";
import StepStrip from "./StepStrip";
import { usePinFits } from "./usePinFits";
import { useStep } from "./useStep";

type Base = FullEngagement | ShortEngagement;

// Results, one figure per row with the labels on one edge. Two or more figures are ruled
// into a ledger, where the labels share one edge; a single figure stands without rules.
function Figures({ figures }: { figures: readonly Figure[] }) {
  if (figures.length === 0) return null;
  const last = figures.length - 1;
  const [only] = figures;
  if (figures.length === 1 && only) {
    return (
      <div className="max-w-[48ch] text-body">
        <div className="flex items-baseline-last gap-5">
          <span className="shrink-0 text-display font-medium tabular-nums text-text">{only.value}</span>
          <span className="max-w-[24ch] text-body text-text-2">{only.label}</span>
        </div>
      </div>
    );
  }
  // The number column is as wide as the widest number, never narrower than 2.6 display ems,
  // and each row takes both columns as a subgrid, so every label starts on one edge.
  return (
    <div className="grid max-w-[48ch] grid-cols-[minmax(calc(var(--text-display)_*_2.6),max-content)_minmax(0,1fr)] gap-x-5 text-body">
      {figures.map((f, i) => (
        <div
          key={f.value}
          className={`col-span-2 grid grid-cols-subgrid items-baseline-last border-t border-line py-5 ${
            i === last ? "border-b" : ""
          }`}
        >
          <span className="text-display font-medium tabular-nums text-text">{f.value}</span>
          <span className="max-w-[24ch] text-body text-text-2">{f.label}</span>
        </div>
      ))}
    </div>
  );
}

// Scroll margin of a step's top, so a jump lands it below the header (and the step strip).
// The strip shows below 1024px, and at every width when the column is not pinned.
const STEP_SCROLL_MARGIN_PINNED =
  "scroll-mt-[calc(var(--header-h)+var(--space-lead)+2.25rem)] lg:scroll-mt-[calc(var(--header-h)+var(--space-lead))]";
const STEP_SCROLL_MARGIN_UNPINNED = "scroll-mt-[calc(var(--header-h)+var(--space-lead)+2.25rem)]";

function StepHeading({ number, label }: { number: number; label: string }) {
  return (
    <h4
      data-jump-focus
      tabIndex={-1}
      className="flex items-baseline gap-4 text-body font-semibold text-text"
    >
      <span className="tabular-nums text-text-3">{number}</span> <span>{label}</span>
    </h4>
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
// It is pinned only while it fits in the window.
function Pinned({
  engagement,
  pinned,
  ref,
  children,
}: {
  engagement: Base;
  pinned: boolean;
  ref: RefObject<HTMLDivElement | null>;
  children?: ReactNode;
}) {
  const backing = engagement.backing ?? [];
  return (
    <div
      ref={ref}
      data-sticky
      data-pinned={pinned ? "true" : "false"}
      className={`lg:col-span-4 lg:self-start ${
        pinned ? "lg:sticky lg:top-[calc(var(--header-h)+var(--space-lead))]" : ""
      }`}
    >
      <Heading engagement={engagement} />
      {engagement.employmentType && (
        <p className="mt-1 text-small text-text-2">{engagement.employmentType}</p>
      )}
      {engagement.summary && <p className="mt-4 text-body text-text-2">{engagement.summary}</p>}
      {backing.length > 0 && (
        <div data-backing className="mt-3 flex flex-col gap-1">
          {backing.map((line) => (
            <p key={line.text} className="text-balance text-body text-text">
              {line.href ? <OutLink href={line.href} label={line.text} tone="plain" wrap /> : line.text}
            </p>
          ))}
        </div>
      )}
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
  const lead = field.lead ?? null;
  return (
    <>
      <StepHeading number={number} label={field.label} />
      <div className="mt-4 flex flex-col gap-6">
        {lead === null && <Figures figures={field.figures} />}
        {lead && (
          // The cap sits on a body-size wrapper: ch is measured on the element's own font size.
          <div className="max-w-[48ch]">
            <p className="text-lead font-medium text-text">{lead}</p>
          </div>
        )}
        {/* The photo follows the opening line, so an award line is read with its picture before the prose. */}
        {field.photo && <PhotoBlock photo={field.photo} reduce={reduce} />}
        {field.paragraphs.map((p) => (
          <p key={p} className="max-w-[48ch] text-body text-text-2">
            {p}
          </p>
        ))}
        {field.ask && (
          <dl data-ask className="max-w-[48ch]">
            <div>
              <dt className="text-body font-medium text-text">{field.ask.label}</dt>
              <dd className="mt-1 text-body text-text-2">{field.ask.text}</dd>
            </div>
          </dl>
        )}
        {lead !== null && <Figures figures={field.figures} />}
        {/* mt-4 makes 40px above the diagram with the gap; -mb-2 leaves 16px to the Stack row's rule, as every row has. */}
        {field.flow && <FlowDiagram flow={field.flow} reduce={reduce} className="mt-4 -mb-2" />}
        {field.areas && field.areas.length > 0 && (
          <dl data-areas className="flex max-w-[48ch] flex-col gap-6">
            {field.areas.map((a) => (
              <div key={a.label}>
                <dt className="text-body font-medium text-text">{a.label}</dt>
                <dd className="mt-1 text-body text-text-2">{a.text}</dd>
              </div>
            ))}
          </dl>
        )}
        {field.bullets.length > 0 && <BulletList items={field.bullets} className="max-w-[48ch]" />}
        {field.stack && <StackRow stack={field.stack} />}
      </div>
    </>
  );
}

function FullLayout({ engagement, reduce }: { engagement: FullEngagement; reduce: boolean }) {
  const ref = useRef<HTMLElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const pinned = usePinFits(pinRef);
  const stepMargin = pinned ? STEP_SCROLL_MARGIN_PINNED : STEP_SCROLL_MARGIN_UNPINNED;
  const { fields } = engagement;
  const { current, inside } = useStep(
    ref,
    fields.map((f) => f.anchor),
  );
  const currentField = fields[current];
  if (!currentField) throw new Error(`Engagement ${engagement.id}: no field at step ${current}`);

  return (
    <article
      ref={ref}
      id={engagement.id}
      className="scroll-mt-[var(--header-h)] lg:grid lg:grid-cols-12 lg:gap-x-12"
    >
      <Pinned engagement={engagement} pinned={pinned} ref={pinRef}>
        <StepIndex
          titleId={`${engagement.id}-title`}
          steps={fields}
          current={current}
          reduce={reduce}
        />
      </Pinned>
      <div className="mt-12 lg:col-span-7 lg:col-start-6 lg:mt-0">
        <div className="flex flex-col gap-[var(--space-step)]">
          {fields.map((f, i) => (
            <div key={f.id} id={f.anchor} className={stepMargin}>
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
      <StepStrip inside={inside} current={current} total={fields.length} label={currentField.label} company={engagement.company} wide={!pinned} />
    </article>
  );
}

function ShortLayout({ engagement, reduce }: { engagement: ShortEngagement; reduce: boolean }) {
  const hasBrought = engagement.broughtBack.length > 0;
  const ref = useRef<HTMLElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const pinned = usePinFits(pinRef);
  const stepMargin = pinned ? STEP_SCROLL_MARGIN_PINNED : STEP_SCROLL_MARGIN_UNPINNED;
  const steps = [
    { anchor: `${engagement.id}-owned`, label: engagement.ownedLabel },
    { anchor: `${engagement.id}-brought-back`, label: engagement.broughtBackLabel },
  ];
  const { current, inside } = useStep(
    ref,
    steps.map((s) => s.anchor),
  );
  const currentStep = steps[current];
  if (!currentStep) throw new Error(`Engagement ${engagement.id}: no step at ${current}`);
  const [owned, broughtBack] = steps;
  if (!owned || !broughtBack) throw new Error(`Engagement ${engagement.id}: steps missing`);
  return (
    <article
      ref={ref}
      id={engagement.id}
      className="scroll-mt-[var(--header-h)] lg:grid lg:grid-cols-12 lg:gap-x-12"
    >
      <Pinned engagement={engagement} pinned={pinned} ref={pinRef}>
        <StepIndex
          titleId={`${engagement.id}-title`}
          steps={steps}
          current={current}
          reduce={reduce}
        />
      </Pinned>
      <div className="mt-12 flex flex-col gap-[var(--space-step)] lg:col-span-7 lg:col-start-6 lg:mt-0">
        <div id={owned.anchor} className={stepMargin}>
          <Reveal reduce={reduce}>
            <StepHeading number={1} label={owned.label} />
            <div className="mt-4 flex flex-col gap-6">
              <div className="max-w-[48ch]">
                <p className="text-lead font-medium text-text">{engagement.ownedLead}</p>
              </div>
              {engagement.owned.map((p) => (
                <p key={p} className="max-w-[48ch] text-body text-text-2">
                  {p}
                </p>
              ))}
              <StackRow stack={engagement.stack} />
            </div>
          </Reveal>
        </div>
        <div id={broughtBack.anchor} className={stepMargin}>
          <Reveal reduce={reduce}>
            <StepHeading number={2} label={broughtBack.label} />
            <div className="mt-4">
              {engagement.broughtBack.map((line) => (
                <div key={line} className="max-w-[48ch]">
                  <p className="text-lead font-medium text-text">{line}</p>
                </div>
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
      </div>
      <StepStrip inside={inside} current={current} total={steps.length} label={currentStep.label} company={engagement.company} wide={!pinned} />
    </article>
  );
}

export default function Engagement({ engagement, reduce }: EngagementProps) {
  if (engagement.layout === "full") return <FullLayout engagement={engagement} reduce={reduce} />;
  return <ShortLayout engagement={engagement} reduce={reduce} />;
}
