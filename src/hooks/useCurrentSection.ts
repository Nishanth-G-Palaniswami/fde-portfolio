import { useEffect, useState } from "react";

/** The fragment of the last listed section whose top has passed 40% of the window's height. */
export function useCurrentSection(hrefs: readonly string[]): string | null {
  const [current, setCurrent] = useState<string | null>(null);

  useEffect(() => {
    const mark = (): void => {
      const line = window.innerHeight * 0.4;
      const passed = hrefs.filter((href) => {
        const section = document.getElementById(href.slice(1));
        if (!section) throw new Error(`No section for the menu link ${href}`);
        return section.getBoundingClientRect().top < line;
      });
      setCurrent(passed.at(-1) ?? null);
    };
    mark();
    window.addEventListener("scroll", mark, { passive: true });
    window.addEventListener("resize", mark);
    return () => {
      window.removeEventListener("scroll", mark);
      window.removeEventListener("resize", mark);
    };
  }, [hrefs]);

  return current;
}
