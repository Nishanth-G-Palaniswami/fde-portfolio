import type { RichText } from "../content/types";
import OutLink from "./OutLink";

/** A line of text with its links. */
export default function Text({ children }: { children: RichText }) {
  if (typeof children === "string") return children;
  return children.map((part) =>
    typeof part === "string" ? (
      part
    ) : (
      <OutLink key={part.href} href={part.href}>
        {part.label}
      </OutLink>
    ),
  );
}
