import type { EngagementProps } from "../types";

// Stub: the next coder replaces this file. The anchor contract stays: the article id is
// engagement.id, each SAIL field id is field.anchor, and the data-jump-focus element
// inside each receives keyboard-jump focus.
export default function Engagement({ engagement }: EngagementProps) {
  return (
    <article id={engagement.id} className="scroll-mt-[var(--header-h)]">
      <h3 data-jump-focus tabIndex={-1} className="text-display font-semibold">
        {engagement.company}
      </h3>
      {engagement.layout === "full" &&
        engagement.fields.map((f) => (
          <div
            key={f.id}
            id={f.anchor}
            className="scroll-mt-[calc(var(--header-h)+var(--space-lead))]"
          >
            <h4 data-jump-focus tabIndex={-1} className="text-small text-text-3">
              {f.label}
            </h4>
          </div>
        ))}
    </article>
  );
}
