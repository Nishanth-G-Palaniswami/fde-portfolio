import { ArrowUpRight } from "lucide-react";
import { UI } from "../content/site";
import { ARROW_NUDGE } from "../motion";

type Props = { href: string; label: string; name?: string; className?: string };

/** A link that leaves the site. Opens in a new tab and says so. */
export default function OutLink({ href, label, name, className = "" }: Props) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label={name ? `${label}: ${name} ${UI.newTab}` : undefined}
      className={`tx group inline-flex min-h-11 items-center gap-1 whitespace-nowrap text-accent underline decoration-transparent decoration-1 underline-offset-[6px] hover:decoration-current active:text-[color:var(--accent-active)] lg:min-h-0 ${className}`}
    >
      {label}
      <ArrowUpRight
        aria-hidden="true"
        size={16}
        className={ARROW_NUDGE}
      />
      <span className="sr-only">{UI.newTab}</span>
    </a>
  );
}
