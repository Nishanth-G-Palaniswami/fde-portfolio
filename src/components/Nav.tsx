import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { ARROW_NUDGE } from "../motion";
import { useMarker } from "../useMarker";
import Marker from "./Marker";
import { NAV_ITEMS, SITE, UI } from "../content/site";
import { useSectionTracker } from "../useSectionTracker";
import NMark from "./NMark";

const MENU_ID = "nav-menu";

export default function Nav({ reduce }: { reduce: boolean }) {
  const { active } = useSectionTracker(NAV_ITEMS);
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLElement>(null);
  const list = useRef<HTMLElement>(null);
  const marker = useMarker(list, active);

  useEffect(() => {
    if (open) panel.current?.querySelector<HTMLElement>("a")?.focus();
  }, [open]);

  const onKeyDown = (event: React.KeyboardEvent): void => {
    if (event.key === "Escape" && open) {
      setOpen(false);
      button.current?.focus();
    }
  };

  const current = active >= 0 ? NAV_ITEMS[active] : undefined;

  return (
    <header
      onKeyDown={onKeyDown}
      className="fixed left-0 right-(--scroll-lock) top-0 z-30 border-b border-line bg-bg"
    >
      <div className="mx-auto flex h-[var(--header-h)] max-w-[120rem] items-center justify-between px-[var(--space-page)]">
        <a
          href="#top"
          className="tx flex min-h-11 min-w-0 items-center gap-3 text-text underline decoration-transparent decoration-1 underline-offset-[6px] hover:decoration-current"
        >
          <NMark />
          <span className="truncate text-small font-medium">{SITE.name}</span>
        </a>

        <nav ref={list} aria-label="Primary" className="relative hidden items-center gap-8 lg:flex">
          {NAV_ITEMS.map((item, i) => {
            const isCurrent = i === active;
            return (
              <a
                key={item.href}
                href={item.href}
                aria-current={isCurrent ? "location" : undefined}
                className={`tx text-small underline underline-offset-8 hover:text-text ${
                  isCurrent
                    ? "font-medium text-text decoration-transparent decoration-1"
                    : "text-text-2 decoration-transparent decoration-1"
                }`}
              >
                <span data-marker-item>{item.label}</span>
              </a>
            );
          })}
          <a
            href={SITE.resumeHref}
            target="_blank"
            rel="noreferrer"
            className="tx group inline-flex items-center gap-1 text-small text-text-2 underline decoration-transparent decoration-1 underline-offset-8 hover:text-text hover:decoration-current"
          >
            {UI.resume}
            <ArrowUpRight
              aria-hidden="true"
              size={16}
              className={ARROW_NUDGE}
            />
            <span className="sr-only">{UI.newTab}</span>
          </a>
          {marker && <Marker box={marker} reduce={reduce} />}
        </nav>

        <div className="flex items-center gap-2 lg:hidden">
          {current && <span className="text-small text-text-2">{current.label}</span>}
          <button
            ref={button}
            type="button"
            aria-expanded={open}
            aria-controls={MENU_ID}
            aria-label={open ? UI.closeMenu : UI.menu}
            onClick={() => setOpen((o) => !o)}
            className="tx flex size-11 cursor-pointer items-center justify-center rounded-md text-text hover:bg-[var(--surface-hover)] active:bg-[var(--surface-active)]"
          >
            {open ? <X aria-hidden="true" size={24} /> : <Menu aria-hidden="true" size={24} />}
          </button>
        </div>
      </div>

      <nav
        ref={panel}
        id={MENU_ID}
        aria-label="Primary"
        hidden={!open}
        className="border-b border-line bg-bg px-[var(--space-page)] pb-4 lg:hidden"
      >
        <ul>
          {NAV_ITEMS.map((item, i) => (
            <li key={item.href}>
              <a
                href={item.href}
                aria-current={i === active ? "location" : undefined}
                onClick={() => setOpen(false)}
                className={`tx flex min-h-12 items-center text-body hover:text-text ${
                  i === active ? "text-text" : "text-text-2"
                }`}
              >
                {item.label}
              </a>
            </li>
          ))}
          <li>
            <a
              href={SITE.resumeHref}
              target="_blank"
              rel="noreferrer"
              onClick={() => setOpen(false)}
              className="tx flex min-h-12 items-center gap-1 text-body text-text-2 hover:text-text"
            >
              {UI.resume}
              <ArrowUpRight aria-hidden="true" size={18} />
              <span className="sr-only">{UI.newTab}</span>
            </a>
          </li>
        </ul>
      </nav>

      <div id="header-strip" className="absolute left-0 right-0 top-full" />
    </header>
  );
}
