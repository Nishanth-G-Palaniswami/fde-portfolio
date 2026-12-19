import { DURATION, EASE_OUT_CSS } from "../motion";
import type { MarkerBox } from "../useMarker";

/** The sliding accent line under the current item. Its list must be `relative`. */
export default function Marker({ box, reduce }: { box: MarkerBox; reduce: boolean }) {
  return (
    <span
      aria-hidden="true"
      data-marker
      className="pointer-events-none absolute left-0 top-0 h-0.5 w-[100px] origin-left bg-accent"
      style={{
        transform: `translate(${box.x}px, ${box.y}px) scaleX(${box.width / 100})`,
        transition: reduce ? "none" : `transform ${DURATION.base}s ${EASE_OUT_CSS}`,
      }}
    />
  );
}
