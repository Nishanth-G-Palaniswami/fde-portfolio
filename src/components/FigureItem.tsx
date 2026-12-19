import type { Figure } from "../content/types";

export default function FigureItem({ figure }: { figure: Figure }) {
  return (
    <div className="flex flex-col lg:flex-row lg:items-baseline-last lg:gap-5">
      <span className="text-display font-medium tabular-nums text-text lg:min-w-[2.6em]">{figure.value}</span>
      <span className="max-w-[24ch] text-body text-text-2">{figure.label}</span>
    </div>
  );
}
