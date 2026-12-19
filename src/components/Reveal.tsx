import type { ReactNode } from "react";
import { motion } from "motion/react";
import { riseInView } from "../motion";

type Props = { reduce: boolean; delay?: number; className?: string; children: ReactNode };

/** A block that rises into place the first time it is seen. A plain div when motion is reduced. */
export default function Reveal({ reduce, delay = 0, className, children }: Props) {
  if (reduce) return <div className={className}>{children}</div>;
  return (
    <motion.div className={className} {...riseInView(reduce, delay)}>
      {children}
    </motion.div>
  );
}
