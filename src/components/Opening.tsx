import { ArrowUpRight } from "lucide-react";
import { SITE, UI } from "../content/site";
import CopyEmail from "./CopyEmail";
import Key from "./Key";
import OutLink from "./OutLink";

export default function Opening() {
  return (
    <section
      id="top"
      className="scroll-mt-[var(--header-h)] pt-[clamp(64px,40px+6vw,144px)]"
    >
      <h1 className="text-display font-semibold text-text">{SITE.name}</h1>
      <p className="mt-8 text-heading font-medium text-text lg:mt-10">{SITE.role}</p>
      <p className="mt-6 max-w-[48ch] text-body text-text-2">{SITE.thesis}</p>

      <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4 lg:mt-12">
        <a
          href={SITE.resumeHref}
          target="_blank"
          rel="noreferrer"
          className="tx inline-flex min-h-12 items-center gap-2 rounded-md bg-accent px-6 text-body font-medium text-bg hover:bg-[var(--accent-hover)] active:bg-[var(--accent-active)]"
        >
          {UI.resume}
          <ArrowUpRight aria-hidden="true" size={18} />
          <span className="sr-only">{UI.newTab}</span>
        </a>
        <CopyEmail />
        <OutLink href={SITE.linkedinHref} label={UI.linkedin} />
      </div>

      <p className="mt-8 flex flex-wrap gap-x-6 gap-y-1 text-small text-text-3">
        <span>{SITE.availability}</span>
        <span>{SITE.authorization}</span>
      </p>

      <Key />
    </section>
  );
}
