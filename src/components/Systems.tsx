import { UI } from "../content/site";
import { SYSTEMS } from "../content/systems";
import BulletList from "./BulletList";
import OutLink from "./OutLink";
import SectionBlock from "./SectionBlock";

export default function Systems() {
  return (
    <SectionBlock id="systems" title={UI.sections.systems}>
      <div className="flex flex-col gap-24 lg:gap-32">
        {SYSTEMS.map((s) => (
          <article key={s.id} className="lg:grid lg:grid-cols-12 lg:gap-x-12">
            <p className="text-small text-text-3 lg:col-span-3 lg:pt-3">{s.label}</p>
            <div className="mt-3 lg:col-span-7 lg:mt-0">
              <h3 id={`${s.id}-title`} className="text-heading font-medium text-text">
                {s.title}
              </h3>
              <OutLink
                href={s.code.href}
                label={s.code.label}
                name={s.name}
                className="mt-2 lg:hidden"
              />
              <p className="mt-6 max-w-[70ch] text-body text-text-2">{s.paragraph}</p>
              <BulletList items={s.bullets} className="mt-6 max-w-[70ch]" />
              <p className="mt-6 text-small text-text-3">{s.stack}</p>
            </div>
            <div className="hidden lg:col-span-2 lg:flex lg:items-start lg:justify-end lg:pt-3">
              <OutLink href={s.code.href} label={s.code.label} name={s.name} />
            </div>
          </article>
        ))}
      </div>
    </SectionBlock>
  );
}
