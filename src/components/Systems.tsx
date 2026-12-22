import { UI } from "../content/site";
import { SYSTEMS } from "../content/systems";
import type { SystemEntry } from "../content/types";
import BulletList from "./BulletList";
import OutLink from "./OutLink";
import Reveal from "./Reveal";
import SectionBlock from "./SectionBlock";
import StackRow from "./StackRow";

function Entry({ entry: s, reduce }: { entry: SystemEntry; reduce: boolean }) {
  const compact = s.layout === "compact";
  return (
    <article
      data-layout={s.layout}
      className={
        compact
          ? "border-t border-line py-6 lg:grid lg:grid-cols-12 lg:items-baseline lg:gap-x-12 lg:py-8"
          : "lg:grid lg:grid-cols-12 lg:items-baseline lg:gap-x-12"
      }
    >
      <div className="lg:col-span-4">
        <h3
          id={`${s.id}-title`}
          className={compact ? "text-body font-medium text-text" : "text-heading font-medium text-text"}
        >
          {s.name}
        </h3>
        <p className="mt-1 text-small text-text-3">{s.label}</p>
        <OutLink
          href={s.code.href}
          label={s.code.label}
          name={s.name}
          className={compact ? "mt-2" : "mt-3"}
        />
      </div>
      <Reveal
        reduce={reduce}
        className={
          compact
            ? "mt-3 lg:col-span-7 lg:col-start-6 lg:mt-0"
            : "mt-4 lg:col-span-7 lg:col-start-6 lg:mt-0"
        }
      >
        {compact ? (
          <p className="max-w-[48ch] text-body font-medium text-text">{s.descriptor}</p>
        ) : (
          <div className="max-w-[48ch]">
            <p className="text-lead font-medium text-text">{s.descriptor}</p>
          </div>
        )}
        <p className={compact ? "mt-3 max-w-[48ch] text-body text-text-2" : "mt-6 max-w-[48ch] text-body text-text-2"}>
          {s.paragraph}
        </p>
        <BulletList items={s.bullets} className={compact ? "mt-4 max-w-[48ch]" : "mt-6 max-w-[48ch]"} />
        <StackRow stack={s.stack} className={compact ? "mt-4" : "mt-6"} />
      </Reveal>
    </article>
  );
}

export default function Systems({ reduce }: { reduce: boolean }) {
  const full = SYSTEMS.filter((s) => s.layout === "full");
  const compact = SYSTEMS.filter((s) => s.layout === "compact");
  return (
    <SectionBlock id="systems" title={UI.sections.systems}>
      <div className="flex flex-col gap-[var(--space-job)]">
        {full.map((s) => (
          <Entry key={s.id} entry={s} reduce={reduce} />
        ))}
      </div>
      {compact.length > 0 && (
        <ul className="mt-[var(--space-job)]">
          {compact.map((s) => (
            <li key={s.id}>
              <Entry entry={s} reduce={reduce} />
            </li>
          ))}
        </ul>
      )}
    </SectionBlock>
  );
}
