import { CONTACT, SITE, UI } from "../content/site";
import CopyEmail from "./CopyEmail";
import OutLink from "./OutLink";
import Reveal from "./Reveal";
import SectionBlock from "./SectionBlock";

export default function Contact({ reduce }: { reduce: boolean }) {
  return (
    <SectionBlock id="contact" title={UI.sections.contact} className="pb-[var(--space-section)]">
      <div className="lg:grid lg:grid-cols-12 lg:gap-x-12">
        <Reveal reduce={reduce} className="lg:col-span-7 lg:col-start-6">
          <div className="text-heading font-medium">
            <CopyEmail />
          </div>
          <p className="mt-6 max-w-[48ch] text-body text-text-2">{CONTACT.note}</p>
          <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2">
            <OutLink href={SITE.resumeHref} label={UI.resume} />
            <OutLink href={SITE.linkedinHref} label={UI.linkedin} />
            <OutLink href={SITE.githubHref} label={UI.github} />
          </div>
        </Reveal>
      </div>
    </SectionBlock>
  );
}
