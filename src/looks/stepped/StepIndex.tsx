import { useRef } from "react";
import Marker from "../../components/Marker";
import { useMarker } from "../../useMarker";

type Props = {
  /** DOM id of the engagement's heading, which names the navigation. */
  titleId: string;
  steps: readonly { anchor: string; label: string }[];
  current: number;
  reduce: boolean;
};

// The pinned index beside an engagement: one link per step, the current one marked.
export default function StepIndex({ titleId, steps, current, reduce }: Props) {
  const listRef = useRef<HTMLElement>(null);
  const marker = useMarker(listRef, current);
  return (
    <nav
      ref={listRef}
      data-step-index
      aria-labelledby={titleId}
      className="relative mt-10 hidden lg:block"
    >
      <ol className="text-body">
        {steps.map((s, i) => (
          <li key={s.anchor}>
            <a
              href={`#${s.anchor}`}
              aria-current={i === current ? "step" : undefined}
              className={`tx flex min-h-11 items-center gap-4 ${
                i === current ? "font-medium text-text" : "text-text-3 hover:text-text"
              }`}
            >
              <span className={`w-6 shrink-0 tabular-nums ${i === current ? "text-accent" : ""}`}>
                {i + 1}
              </span>{" "}
              <span data-marker-item>{s.label}</span>
            </a>
          </li>
        ))}
      </ol>
      {marker && <Marker box={marker} reduce={reduce} />}
    </nav>
  );
}
