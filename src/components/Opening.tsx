import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { SITE, UI } from "../content/site";
import CopyEmail from "./CopyEmail";
import Key from "./Key";
import OutLink from "./OutLink";
import { ARROW_NUDGE, riseOnMount } from "../motion";

// Entrance order: name, role, sentence, actions, availability, then the four key rows.
export default function Opening({ reduce }: { reduce: boolean }) {
  const rise = (index: number) => riseOnMount(reduce, index);
  return (
    <section
      id="top"
      className="scroll-mt-[var(--header-h)] pt-[clamp(64px,40px+6vw,144px)]"
    >
      <motion.h1 className="text-display font-semibold text-text" {...rise(0)}>
        {SITE.name}
      </motion.h1>
      <motion.p className="mt-8 text-heading font-medium text-text lg:mt-10" {...rise(1)}>
        {SITE.role}
      </motion.p>
      <motion.p className="mt-6 max-w-[48ch] text-body text-text-2" {...rise(2)}>
        {SITE.thesis}
      </motion.p>

      <motion.div
        className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4 lg:mt-12"
        {...rise(3)}
      >
        <a
          href={SITE.resumeHref}
          target="_blank"
          rel="noreferrer"
          className="tx group inline-flex min-h-12 items-center gap-2 rounded-md bg-accent px-6 text-body font-medium text-bg hover:bg-[var(--accent-hover)] active:bg-[var(--accent-active)]"
        >
          {UI.resume}
          <ArrowUpRight
            aria-hidden="true"
            size={18}
            className={ARROW_NUDGE}
          />
          <span className="sr-only">{UI.newTab}</span>
        </a>
        <CopyEmail />
        <OutLink href={SITE.linkedinHref} label={UI.linkedin} />
      </motion.div>

      <motion.p
        className="mt-8 flex flex-wrap gap-x-6 gap-y-1 text-small text-text-3"
        {...rise(4)}
      >
        <span>{SITE.availability}</span>
        <span>{SITE.authorization}</span>
      </motion.p>

      <Key reduce={reduce} firstIndex={5} />
    </section>
  );
}
