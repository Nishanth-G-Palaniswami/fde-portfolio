import { ArrowUpRight } from "lucide-react";
import { UI } from "../content/site";
import { ARROW_NUDGE } from "../motion";

type Props = {
  href: string;
  label: string;
  name?: string;
  className?: string;
  /** "accent" is the orange link; "plain" matches the email link beside it. */
  tone?: "accent" | "plain";
  /** The label may wrap onto more lines; the last word stays with the arrow. */
  wrap?: boolean;
};

/** A link that leaves the site. Opens in a new tab and says so. */
export default function OutLink({
  href,
  label,
  name,
  className = "",
  tone = "accent",
  wrap = false,
}: Props) {
  const colour =
    tone === "accent" ? "text-accent active:text-[color:var(--accent-active)]" : "text-text";
  const arrowTone = tone === "plain" ? `${ARROW_NUDGE} text-text-3` : ARROW_NUDGE;
  const aria = name ? `${label}: ${name} ${UI.newTab}` : undefined;
  const single = wrap ? "" : "gap-1 whitespace-nowrap ";
  const common = `tx group inline-flex min-h-11 items-center ${single}${colour} underline decoration-transparent decoration-1 underline-offset-[6px] hover:decoration-current lg:min-h-0 ${className}`;

  if (wrap) {
    const cut = label.lastIndexOf(" ");
    const head = label.slice(0, cut + 1);
    const tail = label.slice(cut + 1);
    return (
      <a href={href} target="_blank" rel="noreferrer" aria-label={aria} className={common}>
        <span>
          {head}
          <span className="whitespace-nowrap">
            {tail}
            <ArrowUpRight
              aria-hidden="true"
              size={16}
              className={`${arrowTone} ml-1 inline align-baseline`}
            />
          </span>
        </span>
        <span className="sr-only">{UI.newTab}</span>
      </a>
    );
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label={aria}
      className={common}
    >
      {label}
      <ArrowUpRight aria-hidden="true" size={16} className={arrowTone} />
      <span className="sr-only">{UI.newTab}</span>
    </a>
  );
}
