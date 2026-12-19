import { UI } from "../content/site";
import { SYSTEMS } from "../content/systems";
import BulletList from "./BulletList";
import OutLink from "./OutLink";
import Reveal from "./Reveal";
import SectionBlock from "./SectionBlock";
import StackRow from "./StackRow";

export default function Systems({ reduce }: { reduce: boolean }) {
  return (
    <SectionBlock id="systems" title={UI.sections.systems}>
      <div className="flex flex-col gap-[var(--space-job)]">
        {SYSTEMS.map((s) => (
          <article key={s.id} className="lg:grid lg:grid-cols-12 lg:gap-x-12">
            <div className="lg:col-span-4">
              <p className="text-small text-text-3 lg:pt-3">{s.label}</p>
              <div className="mt-4 hidden lg:block">
                <OutLink href={s.code.href} label={s.code.label} name={s.name} />
              </div>
            </div>
            <Reveal reduce={reduce} className="mt-3 lg:col-span-7 lg:col-start-6 lg:mt-0">
              <h3 id={`${s.id}-title`} className="text-heading font-medium text-text">
                {s.title}
              </h3>
              <OutLink
                href={s.code.href}
                label={s.code.label}
                name={s.name}
                className="mt-2 lg:hidden"
              />
              <p className="mt-6 max-w-[48ch] text-body text-text-2">{s.paragraph}</p>
              <BulletList items={s.bullets} className="mt-6 max-w-[48ch]" />
              <StackRow stack={s.stack} className="mt-6" />
            </Reveal>
          </article>
        ))}
      </div>
    </SectionBlock>
  );
}
