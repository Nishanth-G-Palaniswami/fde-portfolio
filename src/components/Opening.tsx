import { useLayoutEffect, useRef } from "react";
import { OPENING, UI } from "../content/site";
import ResumeLink from "./ResumeLink";

/** On narrow screens the coloured slab starts partway down the card, whatever its height. */
function useSlabHeight() {
  const section = useRef<HTMLElement>(null);
  const card = useRef<HTMLElement>(null);
  const slab = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const [open, bug, shape] = [section.current, card.current, slab.current];
    if (!open || !bug || !shape) throw new Error("Opening: an element is missing");
    const fit = (): void => {
      const below = open.getBoundingClientRect().bottom - bug.getBoundingClientRect().top;
      // The slope takes 7% of the width (--slant in base.css).
      shape.style.setProperty("--slab-h", `${below + window.innerWidth * 0.07 + 14}px`);
    };
    const sizes = new ResizeObserver(fit);
    sizes.observe(open);
    return () => sizes.disconnect();
  }, []);

  return { section, card, slab };
}

export default function Opening() {
  const { section, card, slab } = useSlabHeight();
  const { headline, lede, facts, bug } = OPENING;
  return (
    <section className="open" id="top" ref={section}>
      <div className="slab" ref={slab} />
      <div className="wrap">
        <div>
          <h1>{headline}</h1>
          <p className="lede">{lede}</p>
          <div className="ways">
            <ResumeLink className="button" />
            <a className="button quiet" href="#contact">
              {UI.contactMe}
            </a>
          </div>
          <dl className="facts">
            {facts.map(({ title, text }) => (
              <div key={title}>
                <dt>{title}</dt>
                <dd>{text}</dd>
              </div>
            ))}
          </dl>
        </div>
        <article className="card" ref={card}>
          <p>{bug.kicker}</p>
          <h2>{bug.question}</h2>
          <p className="one">
            <strong>{bug.figure.value}</strong> {bug.figure.label}
          </p>
          <ol className="trace">
            {bug.trace.map(({ title, text }) => (
              <li key={title}>
                <strong>{title}</strong>
                {text}
              </li>
            ))}
          </ol>
          <a href={bug.link.href}>{bug.link.label}</a>
        </article>
      </div>
    </section>
  );
}
