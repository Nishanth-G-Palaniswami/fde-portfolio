import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { UI } from "../../content/site";

const TARGET_ID = "header-strip";

type Props = { inside: boolean; current: number; total: number; label: string };

// The phone strip: where the reader is among the fields, shown under the header.
export default function StepStrip({ inside, current, total, label }: Props) {
  const [target, setTarget] = useState<HTMLElement | null>(null);

  useEffect(() => {
    const el = document.getElementById(TARGET_ID);
    if (!el) throw new Error(`StepStrip: no element with id ${TARGET_ID}`);
    setTarget(el);
  }, []);

  if (!target || !inside) return null;
  return createPortal(
    <div
      aria-hidden="true"
      className="flex h-9 items-center gap-3 border-b border-line bg-bg px-[var(--space-page)] text-small text-text-2 lg:hidden"
    >
      <span className="tabular-nums text-text">
        {current + 1} {UI.stepOf} {total}
      </span>
      <span className="truncate">{label}</span>
    </div>,
    target,
  );
}
