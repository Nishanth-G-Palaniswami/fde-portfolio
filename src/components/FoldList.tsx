import { useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { UI } from "../content/site";

type Props = {
  id: string;
  className: string;
  /** How many items stay visible while the list is folded. */
  show: number;
  items: readonly { key: string; content: ReactNode }[];
};

/**
 * A list whose items past `show` wait behind a "Show more" button. A list that is short
 * enough has no button. base.css decides where folding applies: certificates fold at every
 * width, "What I owned" on phones only.
 */
export default function FoldList({ id, className, show, items }: Props) {
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  const pressed = useRef(false);
  const hidden = items.length - show;

  // The button moves when the list changes height; keep it in view.
  useLayoutEffect(() => {
    if (pressed.current) button.current?.scrollIntoView({ block: "nearest" });
  }, [open]);

  return (
    <>
      <ul className={className} id={id}>
        {items.map(({ key, content }, index) => (
          <li key={key} className={index >= show && !open ? "extra" : undefined}>
            {content}
          </li>
        ))}
      </ul>
      {hidden > 0 && (
        <button
          ref={button}
          type="button"
          className="more"
          aria-expanded={open}
          aria-controls={id}
          onClick={() => {
            pressed.current = true;
            setOpen(!open);
          }}
        >
          {open ? UI.showLess : UI.showMore(hidden)}
        </button>
      )}
    </>
  );
}
