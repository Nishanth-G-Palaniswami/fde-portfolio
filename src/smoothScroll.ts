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

// The one running instance, so an image's full view can hold the page still while it is open.
let active: Lenis | null = null;

// Ends a glide where it is and ignores the wheel until resumeSmoothScroll. Hiding the page's
// overflow does not do this: a glide already in flight keeps moving the page. A paused
// instance cancels wheel events, so every pause needs its resume. Under reduced motion no
// instance runs and there is nothing to pause.
export function pauseSmoothScroll(): void {
  active?.stop();
}

export function resumeSmoothScroll(): void {
  active?.start();
}

export function useSmoothScroll(reduce: boolean): void {
  useEffect(() => {
    if (reduce) return undefined;
    const lenis = new Lenis({ autoRaf: true, lerp: SCROLL_LERP, allowNestedScroll: true });
    active = lenis;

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
      if (active === lenis) active = null;
      lenis.destroy();
    };
  }, [reduce]);
}
