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

// Photos fade in the first time they come into view. Opacity only. Blocks rise 12px (riseInView).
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

// A block rises 12px and fades in the first time it comes into view. It starts once its top
// edge is 72px inside the window, whatever its height, so a tall block never shows as a gap.
export const riseInView = (
  reduce: boolean,
  delay = 0,
): Pick<MotionProps, "initial" | "whileInView" | "viewport" | "transition"> =>
  reduce
    ? {}
    : {
        initial: { opacity: 0, y: 12 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, amount: "some", margin: "0px 0px -72px 0px" },
        transition: { duration: DURATION.base, ease: EASE_OUT, delay },
      };

// The opening's lines appear on mount, one after another, whatever the scroll position.
export const OPENING_STEP = 0.07;
export const riseOnMount = (
  reduce: boolean,
  index: number,
): Pick<MotionProps, "initial" | "animate" | "transition"> =>
  reduce
    ? {}
    : {
        initial: { opacity: 0, y: 12 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: DURATION.base, ease: EASE_OUT, delay: index * OPENING_STEP },
      };

// The arrow of a link that leaves the site shifts 2px up and right on hover, only where
// motion is allowed. The link carries the `group` class.
export const ARROW_NUDGE =
  "transition-transform duration-[250ms] ease-out motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5";
