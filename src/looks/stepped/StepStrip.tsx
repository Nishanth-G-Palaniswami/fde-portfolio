import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { UI } from "../../content/site";

const TARGET_ID = "header-strip";

type Props = {
  inside: boolean;
  current: number;
  total: number;
  label: string;
  company: string;
  /** Shown from 1024px too, for a window too short to pin the column. */
  wide: boolean;
};

// The step strip: where the reader is among the fields, shown under the header on phones,
// and at every width when the left column is not pinned.
export default function StepStrip({ inside, current, total, label, company, wide }: Props) {
  const [target, setTarget] = useState<HTMLElement | null>(null);

  useEffect(() => {
    const el = document.getElementById(TARGET_ID);
    if (!el) throw new Error(`StepStrip: no element with id ${TARGET_ID}`);
    setTarget(el);
  }, []);

  if (!target || !inside) return null;
  return createPortal(
    <div aria-hidden="true" className={`border-b border-line bg-bg ${wide ? "" : "lg:hidden"}`}>
      <div className="mx-auto flex h-9 max-w-[120rem] items-center gap-3 px-[var(--space-page)] text-small text-text-2">
        <span className="shrink-0 font-medium text-text">{company}</span>
        <span className="shrink-0 tabular-nums text-text">
          {current + 1} {UI.stepOf} {total}
        </span>
        <span className="min-w-0 truncate">{label}</span>
      </div>
    </div>,
    target,
  );
}
