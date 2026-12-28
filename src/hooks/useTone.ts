import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { prefersReducedMotion } from "../lib/reducedMotion";

export type Tone = "cream" | "blue";

const KEY = "tone";
const DARK = "(prefers-color-scheme: dark)";
/** The browser's own bars take the page's background. */
const BAR = { cream: "#f4e7d0", blue: "#183fdb" } as const;

function paint(tone: Tone): void {
  document.documentElement.dataset.tone = tone;
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", BAR[tone]);
}

function hasSavedTone(): boolean {
  // Storage can be blocked; the switch still works, it just isn't remembered.
  try {
    return localStorage.getItem(KEY) !== null;
  } catch {
    return false;
  }
}

/**
 * The page's colour version. The script in index.html sets the first one before anything is
 * drawn: the visitor's saved choice, else the system's light or dark setting, which the page
 * keeps following until the visitor uses the switch.
 */
export function useTone(): [Tone, () => void] {
  const [tone, setTone] = useState<Tone>(() =>
    document.documentElement.dataset.tone === "blue" ? "blue" : "cream",
  );
  const chosen = useRef(false);

  useEffect(() => {
    paint(document.documentElement.dataset.tone === "blue" ? "blue" : "cream");
    chosen.current = hasSavedTone();
    const system = window.matchMedia(DARK);
    const follow = (): void => {
      if (chosen.current) return;
      const next = system.matches ? "blue" : "cream";
      paint(next);
      setTone(next);
    };
    system.addEventListener("change", follow);
    return () => system.removeEventListener("change", follow);
  }, []);

  const toggle = (): void => {
    const next: Tone = tone === "blue" ? "cream" : "blue";
    chosen.current = true;
    try {
      localStorage.setItem(KEY, next);
    } catch {
      // Not remembered; see hasSavedTone.
    }
    const apply = (): void => {
      paint(next);
      flushSync(() => setTone(next));
    };
    // The new version sweeps in along the slope of the N (base.css).
    if (typeof document.startViewTransition === "function" && !prefersReducedMotion()) {
      document.startViewTransition(apply);
    } else {
      apply();
    }
  };

  return [tone, toggle];
}
