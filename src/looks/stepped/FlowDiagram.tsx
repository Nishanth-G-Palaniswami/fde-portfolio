import type { ReactNode } from "react";
import { motion } from "motion/react";
import type { Variants } from "motion/react";
import { ArrowDown, ArrowRight, CornerDownRight } from "lucide-react";
import type { Flow, FlowOutput } from "../../content/types";
import { DURATION, EASE_OUT } from "../../motion";

const STAGGER = 0.07;
// An icon column and a text column, so every row's text starts on one edge.
const ICON_ROW = "grid grid-cols-[1.25rem_1fr] gap-x-3";
// Every row has a hairline above and the same padding.
const ROW_CLASS = "border-t border-line py-4";
// Output rows: icon, verb, name, ownership mark. The verb column (4.5em) fits the longest
// verb, and is kept even when a row has no verb, so all three names share one left edge.
const OUTPUT_GRID =
  "grid grid-cols-[1.25rem_4.5em_minmax(0,1fr)] items-start gap-x-3 sm:grid-cols-[1.25rem_4.5em_minmax(0,1fr)_auto]";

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

function labelClass(owner: FlowOutput["owner"]): string {
  if (owner === "self") return "font-medium text-text";
  if (owner === "team") return "text-text-2";
  return "text-text";
}

// Every string is a fragment of the flow's description, which is in the page for screen
// readers, so the diagram is hidden from assistive technology.
export default function FlowDiagram({
  flow,
  reduce,
  className: extra = "",
}: {
  flow: Flow;
  reduce: boolean;
  className?: string;
}) {
  const { source, intake, core, gate, outputs, ownerLabels } = flow;
  const body = (
    <>
      <Row reduce={reduce} className={ROW_CLASS}>
        <p className="text-text">{source}</p>
        <p className={`${ICON_ROW} mt-2 items-start text-text-3`}>
          <IconCell>
            <ArrowDown size={16} />
          </IconCell>
          <span>{intake}</span>
        </p>
      </Row>
      <Row reduce={reduce} className={ROW_CLASS}>
        <div className="flex flex-wrap items-baseline justify-between gap-x-6">
          <span className="font-medium text-text">{core.label}</span>
          {core.owner && <span className="text-text-2">{ownerLabels[core.owner]}</span>}
        </div>
        <p className={`${ICON_ROW} mt-2 items-start`}>
          <IconCell>
            <CornerDownRight size={16} />
          </IconCell>
          <span>
            <span className="text-text-2">{gate.label}</span>{" "}
            <span className="text-text-3">{gate.verb}</span>
          </span>
        </p>
      </Row>
      {outputs.map((o, i) => (
        <Row
          key={o.label}
          reduce={reduce}
          className={`${ROW_CLASS} ${i === outputs.length - 1 ? "pb-0" : ""}`}
        >
          <div className={OUTPUT_GRID}>
            <IconCell>
              <ArrowRight size={16} />
            </IconCell>
            <span className="text-text-3">{o.verb}</span>
            <span className="min-w-0">
              <span className={labelClass(o.owner)}>{o.label}</span>
              {o.after && <span className="text-text-3"> {o.after}</span>}
            </span>
            {o.owner && (
              <span
                className={`col-start-3 sm:col-start-4 ${
                  o.owner === "self" ? "text-text-2" : "text-text-3"
                }`}
              >
                {ownerLabels[o.owner]}
              </span>
            )}
          </div>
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
