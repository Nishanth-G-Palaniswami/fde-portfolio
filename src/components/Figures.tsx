import type { Figure } from "../content/types";

export default function Figures({ items, two }: { items: readonly Figure[]; two?: boolean }) {
  return (
    <dl className={two ? "nums two" : "nums"}>
      {items.map(({ value, label }) => (
        <div key={label}>
          <dt>{label}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  );
}
