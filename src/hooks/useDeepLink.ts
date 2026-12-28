import { useEffect } from "react";

const SIGNALS = ["wheel", "touchstart", "keydown", "pointerdown"] as const;

/**
 * Takes a shared link to its section once after the first render, without a long scroll, and
 * once more when the fonts are in, since they change the height of everything above. The
 * second landing is skipped if the reader has already started to scroll.
 */
export function useDeepLink(): void {
  useEffect(() => {
    const id = window.location.hash.slice(1);
    const target = id ? document.getElementById(id) : null;
    if (!target) return;
    const land = (): void => target.scrollIntoView({ behavior: "instant" });
    let waiting = true;
    const stop = (): void => {
      waiting = false;
    };
    land();
    SIGNALS.forEach((type) => window.addEventListener(type, stop, { once: true, passive: true }));
    void document.fonts.ready.then(() => {
      if (waiting) land();
    });
    return () => {
      stop();
      SIGNALS.forEach((type) => window.removeEventListener(type, stop));
    };
  }, []);
}
