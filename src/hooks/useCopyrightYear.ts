import { useLayoutEffect, useState } from "react";
import { RIGHTS } from "../content/site";

/**
 * The year in the footer, so it never needs changing by hand.
 *
 * The HTML is made at build time, so the first render has to say the same year as that. The
 * current one is read before the browser paints. A clock set in the past is ignored.
 */
export function useCopyrightYear(): number {
  const [year, setYear] = useState<number>(RIGHTS.firstYear);
  useLayoutEffect(() => setYear(Math.max(RIGHTS.firstYear, new Date().getFullYear())), []);
  return year;
}
