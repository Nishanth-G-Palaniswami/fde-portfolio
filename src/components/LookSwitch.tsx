import type { Look } from "../looks/types";

const OPTIONS: readonly { look: Look; label: string }[] = [
  { look: "still", label: "A · Still" },
  { look: "stepped", label: "B · Stepped" },
];

// Review aid, removed once a layout is chosen.
export default function LookSwitch({ current }: { current: Look }) {
  return (
    <div
      data-review-aid
      className="fixed bottom-4 right-4 z-40 flex items-center gap-4 border border-line bg-surface px-4 text-small"
    >
      {OPTIONS.map((o) => (
        <a
          key={o.look}
          href={`?look=${o.look}${window.location.hash}`}
          // The hash moves as the reader jumps around, so read it again at the click.
          onClick={(event) => {
            event.currentTarget.href = `?look=${o.look}${window.location.hash}`;
          }}
          aria-current={o.look === current ? "true" : undefined}
          className={`tx inline-flex min-h-11 items-center hover:text-text ${
            o.look === current ? "text-text" : "text-text-2"
          }`}
        >
          {o.label}
        </a>
      ))}
    </div>
  );
}
