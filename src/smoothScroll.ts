import { useEffect } from "react";
import Lenis from "lenis";
import { DURATION, SCROLL_LERP, easeOutExpo } from "./motion";

// Ported from nishanth-portfolio at 1b12202 (src/smoothScroll.js).
// Wheel scrolling glides to a stop on desktop (touch stays native), and in-page links
// glide to their section in about a second. Lenis moves the window's real scroll
// position, so the fixed header, the section tracker and the observers keep working.
// A jump started from the keyboard moves focus to the section's heading (the element
// marked data-jump-focus, else the target itself), as a native anchor jump would.
// Under reduced motion none of this runs: Lenis's own reduced-motion mode still
// eases each wheel step over about 100ms, so the browser's scrolling is used instead.
export function useSmoothScroll(reduce: boolean): void {
  useEffect(() => {
    if (reduce) return undefined;
    const lenis = new Lenis({ autoRaf: true, lerp: SCROLL_LERP, allowNestedScroll: true });

    const onClick = (event: MouseEvent): void => {
      if (event.defaultPrevented || event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      if (!(event.target instanceof Element)) return;
      const link = event.target.closest('a[href^="#"]');
      if (!link) return;
      const hash = link.getAttribute("href");
      if (hash === null) return;
      // The skip link keeps the browser's own instant jump, which also moves focus into main.
      if (hash === "#main") return;
      const target = hash.length > 1 ? document.getElementById(hash.slice(1)) : null;
      if (!target) return;
      event.preventDefault();
      const fromKeyboard = event.detail === 0;
      lenis.scrollTo(target, {
        duration: DURATION.slow,
        easing: easeOutExpo,
        onComplete: () => {
          if (!fromKeyboard) return;
          const focusTarget = target.querySelector<HTMLElement>("[data-jump-focus]") ?? target;
          if (!focusTarget.hasAttribute("tabindex")) focusTarget.setAttribute("tabindex", "-1");
          focusTarget.focus({ preventScroll: true });
        },
      });
      // Keeps shareable URLs and the Back button, which native anchor clicks gave us.
      if (window.location.hash !== hash) history.pushState(null, "", hash);
    };
    document.addEventListener("click", onClick);

    return () => {
      document.removeEventListener("click", onClick);
      lenis.destroy();
    };
  }, [reduce]);
}
