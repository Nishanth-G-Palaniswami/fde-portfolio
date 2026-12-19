import { ArrowDown } from "lucide-react";
import { KEY_STEPS } from "../content/site";

export default function Key() {
  return (
    <ol className="mt-24 flex flex-col gap-6 lg:mt-36 lg:gap-8">
      {KEY_STEPS.map((step, i) => (
        <li key={step.href} className="lg:grid lg:grid-cols-12 lg:gap-x-12">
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
              className="tx size-[0.7em] shrink-0 text-text-3 group-hover:text-accent group-focus-visible:text-accent"
            />
          </a>
        </li>
      ))}
    </ol>
  );
}
