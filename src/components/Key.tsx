import { motion } from "motion/react";
import { ArrowDown } from "lucide-react";
import { KEY_STEPS } from "../content/site";
import { riseOnMount } from "../motion";

type Props = {
  reduce: boolean;
  /** Position in the opening's entrance order of the first key row. */
  firstIndex: number;
};

export default function Key({ reduce, firstIndex }: Props) {
  return (
    <ol className="mt-24 flex flex-col gap-6 lg:mt-36 lg:gap-8">
      {KEY_STEPS.map((step, i) => {
        const content = (
          <>
            <span className="block text-small tabular-nums text-text-3 lg:col-span-1 lg:col-start-5 lg:pt-3 lg:text-right">
              {String(i + 1).padStart(2, "0")}
            </span>
            <a
              href={step.href}
              className="group tx inline-flex min-h-11 items-center gap-3 text-heading font-medium text-text underline decoration-transparent decoration-1 underline-offset-[6px] hover:decoration-current lg:col-span-7 lg:col-start-6"
            >
              <span>{step.phrase}</span>
              <ArrowDown
                aria-hidden="true"
                className="size-[0.7em] shrink-0 text-text-3 transition-[color,translate] duration-[250ms] ease-out group-hover:text-accent group-focus-visible:text-accent motion-safe:group-hover:translate-y-0.5"
              />
            </a>
          </>
        );
        const className = "lg:grid lg:grid-cols-12 lg:gap-x-12";
        if (reduce) {
          return (
            <li key={step.href} className={className}>
              {content}
            </li>
          );
        }
        return (
          <motion.li key={step.href} className={className} {...riseOnMount(reduce, firstIndex + i)}>
            {content}
          </motion.li>
        );
      })}
    </ol>
  );
}
