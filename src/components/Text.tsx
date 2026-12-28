import type { RichText } from "../content/types";

/** A line of text with its links. */
export default function Text({ children }: { children: RichText }) {
  if (typeof children === "string") return children;
  return children.map((part) =>
    typeof part === "string" ? (
      part
    ) : (
      <a key={part.href} href={part.href}>
        {part.label}
      </a>
    ),
  );
}
