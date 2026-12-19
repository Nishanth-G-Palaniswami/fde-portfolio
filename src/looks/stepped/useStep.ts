import { useLayoutEffect, useRef, useState } from "react";
import type { RefObject } from "react";
import { useMotionValueEvent, useScroll } from "motion/react";

type StepState = { current: number; inside: boolean };

// Which of an engagement's fields is in view. The reading line sits 40% down the
// viewport. `inside` is true while the article straddles that line. `current` is the
// last field whose top has reached it, or the first field before any has.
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
    const line = window.innerHeight * 0.4;
    const box = article.getBoundingClientRect();
    const inside = box.top <= line && box.bottom > line;
    let current = 0;
    anchorsRef.current.forEach((anchor, i) => {
      const el = document.getElementById(anchor);
      if (!el) throw new Error(`useStep: no element with id ${anchor}`);
      if (el.getBoundingClientRect().top <= line) current = i;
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
