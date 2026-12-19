import { useRef } from "react";
import type { ReactNode } from "react";
import type { EngagementProps } from "../types";
import type { Field, Figure, FullEngagement, Photo, ShortEngagement } from "../../content/types";
import BulletList from "../../components/BulletList";
import FigureItem from "../../components/FigureItem";
import OutLink from "../../components/OutLink";
import PhotoFrame from "../../components/PhotoFrame";
import StepStrip from "./StepStrip";
import { useStep } from "./useStep";

type Base = FullEngagement | ShortEngagement;

function Figures({ figures }: { figures: readonly Figure[] }) {
  if (figures.length === 0) return null;
  return (
    <div
      className={`grid gap-x-6 gap-y-8 lg:grid-cols-1 lg:gap-y-6 ${figures.length > 1 ? "grid-cols-2" : ""}`}
    >
      {figures.map((f) => (
        <FigureItem key={f.value} figure={f} />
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
        <span>{engagement.period}</span>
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

function FieldBody({ field }: { field: Field }) {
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
      <h4 data-jump-focus tabIndex={-1} className="text-small text-text-3">
        {field.label}
      </h4>
      <div className="mt-4 flex flex-col gap-6">
        {lead && <p className="max-w-[26ch] text-heading font-medium text-text">{lead}</p>}
        {firstRest && <p className="max-w-[48ch] text-body text-text-2">{firstRest}</p>}
        {others.map((p) => (
          <p key={p} className="max-w-[48ch] text-body text-text-2">
            {p}
          </p>
        ))}
        <Figures figures={field.figures} />
        {field.bullets.length > 0 && <BulletList items={field.bullets} className="max-w-[48ch]" />}
        {field.stack && <p className="max-w-[72ch] text-small text-text-3">{field.stack}</p>}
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
  const currentField = fields[current];
  if (!currentField) throw new Error(`Engagement ${engagement.id}: no field at step ${current}`);

  return (
    <article
      ref={ref}
      id={engagement.id}
      className="scroll-mt-[var(--header-h)] lg:grid lg:grid-cols-12 lg:gap-x-12"
    >
      <Pinned engagement={engagement}>
        <nav data-step-index aria-labelledby={`${engagement.id}-title`} className="mt-10 hidden lg:block">
          <ol className="text-small">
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
                  </span>
                  <span>{f.label}</span>
                </a>
              </li>
            ))}
          </ol>
        </nav>
      </Pinned>
      <div className="mt-12 lg:col-span-7 lg:col-start-6 lg:mt-0">
        <div className="flex flex-col gap-[var(--space-step)]">
          {fields.map((f) => (
            <div
              key={f.id}
              id={f.anchor}
              className="scroll-mt-[calc(var(--header-h)+var(--space-lead)+2.25rem)] lg:scroll-mt-[calc(var(--header-h)+var(--space-lead))]"
            >
              <FieldBody field={f} />
            </div>
          ))}
        </div>
        {engagement.photo && (
          <div className="mt-[var(--space-step)]">
            <PhotoBlock photo={engagement.photo} reduce={reduce} />
          </div>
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
        <div>
          <h4 className="text-small text-text-3">{engagement.ownedLabel}</h4>
          <div className="mt-4">
            <BulletList items={engagement.owned} className="max-w-[48ch]" />
            <p className="mt-6 max-w-[72ch] text-small text-text-3">{engagement.stack}</p>
          </div>
        </div>
        <div>
          <h4 className="text-small text-text-3">{engagement.broughtBackLabel}</h4>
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
        </div>
      </div>
    </article>
  );
}

export default function Engagement({ engagement, reduce }: EngagementProps) {
  if (engagement.layout === "full") return <FullLayout engagement={engagement} reduce={reduce} />;
  return <ShortLayout engagement={engagement} reduce={reduce} />;
}
