import { useEffect } from "react";
import { useReducedMotion } from "motion/react";
import Certificates from "./components/Certificates";
import Contact from "./components/Contact";
import Education from "./components/Education";
import LookSwitch from "./components/LookSwitch";
import Nav from "./components/Nav";
import Opening from "./components/Opening";
import SectionBlock from "./components/SectionBlock";
import Systems from "./components/Systems";
import { UI } from "./content/site";
import { ENGAGEMENTS } from "./content/engagements";
import { LOOKS } from "./looks";
import type { Look } from "./looks/types";
import { useSmoothScroll } from "./smoothScroll";

function readLook(): Look {
  const value = new URLSearchParams(window.location.search).get("look");
  if (value === null || value === "stepped") return "stepped";
  if (value === "still") return "still";
  throw new Error(`Unknown look "${value}". Valid values are "still" and "stepped".`);
}

export default function App() {
  const look = readLook();
  const reduce = useReducedMotion() ?? false;
  useSmoothScroll(reduce);

  // Deep links: the browser scrolls to the fragment before React has rendered the
  // target, so a shared link lands at the top. Scroll once after the first render,
  // instantly, so the section arrives without a long glide. (From nishanth-portfolio
  // at 1b12202, src/App.jsx.)
  //
  // The web font can arrive after that and change the height of everything above the
  // target. The browser does not always hold the place (a block that is still rising in
  // switches scroll anchoring off), so land once more when the fonts are in, unless the
  // reader has already started to scroll.
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (!id) return;
    const target = document.getElementById(id);
    if (!target) return;
    const land = (): void => {
      const root = document.documentElement;
      const previous = root.style.scrollBehavior;
      root.style.scrollBehavior = "auto";
      target.scrollIntoView();
      root.style.scrollBehavior = previous;
    };
    land();
    let waiting = true;
    const stop = (): void => {
      waiting = false;
    };
    const signals = ["wheel", "touchstart", "keydown", "pointerdown"] as const;
    signals.forEach((type) => window.addEventListener(type, stop, { once: true, passive: true }));
    void document.fonts.ready.then(() => {
      if (waiting) land();
      stop();
    });
    return () => {
      stop();
      signals.forEach((type) => window.removeEventListener(type, stop));
    };
  }, []);

  const Engagement = LOOKS[look];

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-accent focus:px-4 focus:py-3 focus:text-small focus:font-medium focus:text-bg"
      >
        {UI.skipLink}
      </a>
      <Nav reduce={reduce} />
      <main id="main" tabIndex={-1} className="pt-[var(--header-h)]">
        <div className="mx-auto max-w-[120rem] px-[var(--space-page)]">
          <Opening reduce={reduce} />
          <SectionBlock id="work" title={UI.sections.work}>
            <div className="flex flex-col gap-[var(--space-job)]">
              {ENGAGEMENTS.map((e) => (
                <Engagement key={e.id} engagement={e} reduce={reduce} />
              ))}
            </div>
          </SectionBlock>
          <Systems reduce={reduce} />
          <Certificates reduce={reduce} />
          <Education reduce={reduce} />
          <Contact reduce={reduce} />
        </div>
      </main>
      <LookSwitch current={look} />
    </>
  );
}
