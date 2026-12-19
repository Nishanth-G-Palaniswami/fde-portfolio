import type { ReactNode } from "react";

type Props = { id: string; title: string; className?: string; children?: ReactNode };

export default function SectionBlock({ id, title, className = "", children }: Props) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={`scroll-mt-[var(--header-h)] pt-[var(--space-lead)] mt-[calc(var(--space-section)-var(--space-lead))] ${className}`}
    >
      <h2
        id={`${id}-title`}
        data-jump-focus
        tabIndex={-1}
        className="text-body font-medium text-text-2"
      >
        {title}
      </h2>
      <div className="mt-8 lg:mt-12">{children}</div>
    </section>
  );
}
