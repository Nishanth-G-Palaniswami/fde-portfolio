import { useLayoutEffect, useState } from "react";
import type { RefObject } from "react";

// Whether an engagement's left column may be pinned. A column taller than the window would
// have its last rows cut off while pinned, so it pins only when the header, the lead space
// and the column's own height fit in the window. The column's height is measured, never its
// position, so the answer does not depend on whether it is pinned at the moment.

function px(name: string): number {
  const value = parseFloat(getComputedStyle(document.documentElement).getPropertyValue(name));
  if (!Number.isFinite(value)) throw new Error(`usePinFits: ${name} is not a pixel value`);
  return value;
}

export function usePinFits(ref: RefObject<HTMLElement | null>): boolean {
  const [fits, setFits] = useState(true);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) throw new Error("usePinFits: the column element is not mounted");
    const measure = (): void => {
      const need = px("--header-h") + px("--space-lead") + el.getBoundingClientRect().height;
      const next = need <= window.innerHeight;
      setFits((prev) => (prev === next ? prev : next));
    };
    measure();
    window.addEventListener("resize", measure);
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => {
      window.removeEventListener("resize", measure);
      observer.disconnect();
    };
  }, [ref]);

  return fits;
}
