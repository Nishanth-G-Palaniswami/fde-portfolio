import { useLayoutEffect, useState } from "react";
import type { RefObject } from "react";

export type MarkerBox = { x: number; y: number; width: number };

// Gap between the bottom of a label and the marker line.
const GAP = 6;

// Where the marker goes: under the active item's label, measured from the list's own
// top-left corner. Items are the elements marked data-marker-item, in document order.
export function useMarker(
  listRef: RefObject<HTMLElement | null>,
  activeIndex: number,
): MarkerBox | null {
  const [box, setBox] = useState<MarkerBox | null>(null);

  useLayoutEffect(() => {
    if (activeIndex < 0) {
      setBox(null);
      return;
    }
    const list = listRef.current;
    if (!list) throw new Error("useMarker: the list element is not mounted");
    const measure = (): void => {
      const item = list.querySelectorAll<HTMLElement>("[data-marker-item]")[activeIndex];
      if (!item) throw new Error(`useMarker: no marker item at index ${activeIndex}`);
      const listRect = list.getBoundingClientRect();
      const rect = item.getBoundingClientRect();
      const next: MarkerBox = {
        x: rect.left - listRect.left,
        y: rect.bottom - listRect.top + GAP,
        width: rect.width,
      };
      setBox((prev) =>
        prev && prev.x === next.x && prev.y === next.y && prev.width === next.width ? prev : next,
      );
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(list);
    // A late web font changes label widths without resizing the list.
    let live = true;
    void document.fonts.ready.then(() => {
      if (live) measure();
    });
    return () => {
      live = false;
      observer.disconnect();
    };
  }, [listRef, activeIndex]);

  return activeIndex < 0 ? null : box;
}
