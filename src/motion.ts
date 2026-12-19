import type { MotionProps } from "motion/react";

// One motion vocabulary for the whole site: one easing curve, three speeds.
// Ported from nishanth-portfolio at 1b12202 (src/motion.js).
// Framer Motion reads EASE_OUT (cubic-bezier points), Lenis reads easeOutExpo (a function),
// and base.css reads the same curve as --ease-out so every CSS transition matches.
export const EASE_OUT = [0.16, 1, 0.3, 1] as const satisfies readonly [number, number, number, number];
export const EASE_OUT_CSS = "cubic-bezier(0.16, 1, 0.3, 1)";
export const easeOutExpo = (t: number): number => (t >= 1 ? 1 : 1 - 2 ** (-10 * t));
export const DURATION = { fast: 0.25, base: 0.5, slow: 1 } as const;
// Wheel smoothing strength (Lenis lerp); geist.co uses the same value.
export const SCROLL_LERP = 0.1;

// Photos fade in the first time they come into view. Opacity only.
export const fadeInView = (
  reduce: boolean,
): Pick<MotionProps, "initial" | "whileInView" | "viewport" | "transition"> =>
  reduce
    ? {}
    : {
        initial: { opacity: 0 },
        whileInView: { opacity: 1 },
        viewport: { once: true, amount: 0.2 },
        transition: { duration: DURATION.slow, ease: EASE_OUT },
      };
