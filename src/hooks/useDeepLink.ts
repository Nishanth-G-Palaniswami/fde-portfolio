import { useEffect } from "react";

const SIGNALS = ["wheel", "touchstart", "keydown", "pointerdown"] as const;

/**
 * The browser looks for a shared link's section before React has drawn it, so the page would
 * open at the top. This goes there once after the first render, without a long scroll, and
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
