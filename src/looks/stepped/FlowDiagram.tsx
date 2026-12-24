import type { ReactNode } from "react";
import { motion } from "motion/react";
import type { Variants } from "motion/react";
import { ArrowRight } from "lucide-react";
import type { Flow } from "../../content/types";
import { DURATION, EASE_OUT } from "../../motion";

const STAGGER = 0.07;
// An icon column and a text column, so the phrases under the name start on one edge. The
// name and the full lines sit on the row's own edge.
const ICON_ROW = "grid grid-cols-[1.25rem_1fr] gap-x-3";
// Every row has a hairline above and the same padding.
const ROW_CLASS = "border-t border-line py-4";

// The icon sits in a box one line tall, so it is centred on the first text line.
function IconCell({ children }: { children: ReactNode }) {
  return <span className="flex h-[1.5em] items-center text-text-3">{children}</span>;
}

const WRAPPER: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: STAGGER } },
};

const ROW: Variants = {
  hidden: { opacity: 0, y: 8 },
  show: { opacity: 1, y: 0, transition: { duration: DURATION.base, ease: EASE_OUT } },
};

function Row({
  reduce,
  className,
  children,
}: {
  reduce: boolean;
  className?: string;
  children: ReactNode;
}) {
  if (reduce) return <div className={className}>{children}</div>;
  return (
    <motion.div className={className} variants={ROW}>
      {children}
    </motion.div>
  );
}

// Ruled rows of text: the engine's name with the phrases that read on from it, then one
// row for each full line. Every string is a fragment of the flow's description, ignoring
// letter case; the description is in the page for screen readers, so the diagram is hidden
// from assistive technology.
export default function FlowDiagram({
  flow,
  reduce,
  className: extra = "",
}: {
  flow: Flow;
  reduce: boolean;
  className?: string;
}) {
  const { core, does, lines } = flow;
  const body = (
    <>
      <Row reduce={reduce} className={ROW_CLASS}>
        <p className="font-medium text-text">{core}</p>
        {does.map((phrase) => (
          <p key={phrase} className={`${ICON_ROW} mt-2 items-start`}>
            <IconCell>
              <ArrowRight size={16} />
            </IconCell>
            <span className="text-text">{phrase}</span>
          </p>
        ))}
      </Row>
      {lines.map((line, i) => (
        <Row
          key={line}
          reduce={reduce}
          className={`${ROW_CLASS} ${i === lines.length - 1 ? "pb-0" : ""}`}
        >
          <p className="text-text">{line}</p>
        </Row>
      ))}
    </>
  );
  const className = `max-w-[72ch] text-small ${extra}`;
  const description = <p className="sr-only">{flow.description}</p>;
  if (reduce) {
    return (
      <>
        {description}
        <div aria-hidden="true" data-flow className={className}>
          {body}
        </div>
      </>
    );
  }
  return (
    <>
      {description}
      <motion.div
        aria-hidden="true"
        data-flow
        className={className}
        variants={WRAPPER}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.3 }}
      >
        {body}
      </motion.div>
    </>
  );
}
