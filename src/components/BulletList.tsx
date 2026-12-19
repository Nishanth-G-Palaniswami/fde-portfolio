type Props = { items: readonly string[]; className?: string };

export default function BulletList({ items, className = "" }: Props) {
  return (
    <ul className={`flex flex-col gap-3 text-body text-text-2 ${className}`}>
      {items.map((item) => (
        <li key={item} className="flex gap-3">
          <span aria-hidden="true" className="mt-[0.7em] size-1.5 shrink-0 rounded-full bg-text-3" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}
