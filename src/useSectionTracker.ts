import { useLayoutEffect, useRef, useState } from "react";
import { useMotionValueEvent, useScroll } from "motion/react";
import type { NavItem } from "./content/types";

// Ported from nishanth-portfolio at 1b12202 (src/App.jsx). The rail's `fill` motion
// value is dropped: this site has no rail.
// Which section the reader is in. The active section is the last one whose top has
// crossed the activation line (header height + 32px); the last one wins at the end of
// the page so short closing sections still light up. -1 means above the first section.
export function useSectionTracker(items: readonly NavItem[]): { active: number } {
  const { scrollY } = useScroll();
  const [active, setActive] = useState(-1);
  const activation = useRef<number[]>([]);

  const update = (y: number): void => {
    const act = activation.current;
    const n = act.length;
    if (n === 0) return;
    const doc = document.documentElement;
    const atEnd = y + window.innerHeight >= doc.scrollHeight - 2;
    let idx = -1;
    act.forEach((a, i) => {
      if (y >= a) idx = i;
    });
    if (atEnd) idx = n - 1;
    setActive((prev) => (prev === idx ? prev : idx));
  };

  useLayoutEffect(() => {
    const measure = (): void => {
      const header = document.querySelector("header");
      const offset = (header ? header.offsetHeight : 0) + 32;
      const tops = items.map((item) => {
        const el = document.querySelector(item.href);
        return el ? el.getBoundingClientRect().top + window.scrollY - offset : 0;
      });
      const ascending = tops.every((t, i) => {
        const prev = tops[i - 1];
        return prev === undefined || t > prev;
      });
      activation.current = ascending ? tops : [];
      update(window.scrollY);
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(document.body);
    return () => ro.disconnect();
  }, [items]);

  useMotionValueEvent(scrollY, "change", update);

  return { active };
}
