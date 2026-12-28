import { useEffect, type RefObject } from "react";
import { prefersReducedMotion } from "../lib/reducedMotion";

// Must equal --ease in base.css.
const TIMING = { duration: 550, easing: "cubic-bezier(.22,.8,.3,1)" } as const;
/** How long after a resize the parts can still be moving: a glide, or a CSS transition. */
const SETTLE_MS = 700;

/**
 * When the window's width moves the menu to its second row and back, or takes the profile
 * links away, every part marked data-glide slides from where it was last seen to its new
 * place. The layout itself is all CSS.
 */
export function useHeaderGlide(header: RefObject<HTMLElement | null>): void {
  useEffect(() => {
    const head = header.current;
    const nav = head?.querySelector("nav");
    const brand = head?.querySelector<HTMLElement>(".brand");
    if (!head || !nav || !brand) throw new Error("useHeaderGlide: a part is missing");
    const parts = [...head.querySelectorAll<HTMLElement>("[data-glide]")];

    // Must equal the width in base.css where the profile links leave the header.
    const phone = window.matchMedia("(max-width: 520px)");

    const layout = (): string => {
      const twoRows = nav.offsetTop > brand.offsetTop + 10;
      return `${twoRows} ${phone.matches}`;
    };
    const places = () => ({
      height: head.offsetHeight,
      at: parts.map((part) => part.getBoundingClientRect()),
    });

    let shape = layout();
    let last = places();
    let glides: Animation[] = [];
    let until = 0;
    let frame = 0;

    // Keeps the last seen places current while anything is still moving.
    const track = (): void => {
      last = places();
      frame = performance.now() < until ? requestAnimationFrame(track) : 0;
    };

    const onResize = (): void => {
      const now = layout();
      if (now !== shape) {
        shape = now;
        glides.forEach((glide) => glide.cancel());
        glides = [];
        if (!prefersReducedMotion()) {
          const to = places();
          parts.forEach((part, i) => {
            const a = last.at[i];
            const b = to.at[i];
            if (!a || !b) return;
            const from = `${a.left - b.left}px ${a.top - b.top}px`;
            glides.push(part.animate([{ translate: from }, { translate: "0 0" }], TIMING));
          });
          const heights = [{ height: `${last.height}px` }, { height: `${to.height}px` }];
          glides.push(head.animate(heights, TIMING));
        }
      }
      until = performance.now() + SETTLE_MS;
      cancelAnimationFrame(frame);
      track();
    };

    window.addEventListener("resize", onResize);
    // The web fonts change the widths once they arrive.
    void document.fonts.ready.then(() => {
      shape = layout();
      last = places();
    });
    return () => {
      window.removeEventListener("resize", onResize);
      cancelAnimationFrame(frame);
      glides.forEach((glide) => glide.cancel());
    };
  }, [header]);
}
