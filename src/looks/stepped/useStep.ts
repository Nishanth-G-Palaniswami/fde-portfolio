import { useLayoutEffect, useRef, useState } from "react";
import type { RefObject } from "react";
import { useMotionValueEvent, useScroll } from "motion/react";

type StepState = { current: number; inside: boolean };

// Room kept between the reading line and the next field's top after a jump.
const CLEARANCE = 24;

// Which of an engagement's fields is in view. The reading line sits 40% down the
// viewport. A jump to a field lands its top at the field's scroll margin, and the next
// field must still be below the line then, so on a tall viewport the line is held just
// above where the next field would sit after a jump to the shortest field. `inside` is
// true while the article straddles the line. `current` is the last field whose top has
// reached it, or the first field before any has.
export function useStep(
  articleRef: RefObject<HTMLElement | null>,
  anchors: readonly string[],
): StepState {
  const { scrollY } = useScroll();
  const [state, setState] = useState<StepState>({ current: 0, inside: false });
  const anchorsRef = useRef(anchors);
  anchorsRef.current = anchors;

  const update = (): void => {
    const article = articleRef.current;
    if (!article) throw new Error("useStep: the article element is not mounted");
    const fields = anchorsRef.current.map((anchor) => {
      const el = document.getElementById(anchor);
      if (!el) throw new Error(`useStep: no element with id ${anchor}`);
      return el;
    });
    const first = fields[0];
    if (!first) throw new Error("useStep: no anchors given");
    const landing = parseFloat(getComputedStyle(first).scrollMarginTop);
    if (!Number.isFinite(landing)) {
      throw new Error(`useStep: scroll-margin-top of ${first.id} is not a number`);
    }
    const tops = fields.map((el) => el.getBoundingClientRect().top);
    // The shortest distance from one field's top to the next field's top.
    let pitch = Infinity;
    tops.forEach((top, i) => {
      const next = tops[i + 1];
      if (next !== undefined) pitch = Math.min(pitch, next - top);
    });
    const line = Math.min(window.innerHeight * 0.4, landing + pitch - CLEARANCE);
    const box = article.getBoundingClientRect();
    const inside = box.top <= line && box.bottom > line;
    let current = 0;
    tops.forEach((top, i) => {
      if (top <= line) current = i;
    });
    setState((prev) =>
      prev.current === current && prev.inside === inside ? prev : { current, inside },
    );
  };

  useLayoutEffect(() => {
    update();
    const onResize = (): void => update();
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  useMotionValueEvent(scrollY, "change", update);

  return state;
}
