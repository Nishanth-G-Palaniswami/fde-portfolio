import type { ComponentProps } from "react";
import { UI } from "../content/site";

// A link that leaves the page. It opens in a new tab, so the portfolio stays where it was.
export default function OutLink({ children, ...props }: ComponentProps<"a">) {
  return (
    <a {...props} target="_blank" rel="noopener">
      {children}
      <span className="sr"> {UI.newTab}</span>
    </a>
  );
}
