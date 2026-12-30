import type { MouseEvent } from "react";
import { SITE } from "../content/site";

/**
 * A computer opens the resume in a tab, where the browser shows its own download button.
 * Phones and tablets show the bare page with no way to save it, so there the link downloads
 * the file instead.
 */
export function downloadOnTouch(event: MouseEvent<HTMLAnchorElement>): void {
  if (window.matchMedia("(pointer: coarse)").matches) {
    event.currentTarget.download = SITE.resumeFileName;
    event.currentTarget.removeAttribute("target");
  }
}
