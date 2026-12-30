import { useRef } from "react";
import { NAV_ITEMS, SITE, UI } from "../content/site";
import { useCurrentSection } from "../hooks/useCurrentSection";
import { useHeaderGlide } from "../hooks/useHeaderGlide";
import { downloadOnTouch } from "../lib/downloadOnTouch";
import Icon from "./Icon";
import NMark from "./NMark";
import OutLink from "./OutLink";
import ToneSwitch from "./ToneSwitch";

const SECTIONS = NAV_ITEMS.map((item) => item.href);

export default function Header() {
  const header = useRef<HTMLElement>(null);
  const current = useCurrentSection(SECTIONS);
  useHeaderGlide(header);

  return (
    <header className="head" ref={header}>
      <div className="wrap">
        <a className="brand" href="#top" data-glide>
          <NMark />
          <span>{SITE.name}</span>
        </a>
        <nav aria-label={UI.mainNav}>
          {NAV_ITEMS.map(({ label, href }) => (
            <a
              key={href}
              href={href}
              aria-current={href === current ? "true" : undefined}
              data-glide
            >
              {label}
            </a>
          ))}
          <OutLink
            className="resume"
            href={SITE.resumeHref}
            onClick={downloadOnTouch}
            data-glide
          >
            {UI.resume}
          </OutLink>
        </nav>
        <div className="social" data-glide>
          <div>
            <OutLink href={SITE.githubHref}>
              <Icon name="github" />
              <span className="name">
                <span>{UI.github}</span>
              </span>
            </OutLink>
            <OutLink href={SITE.linkedinHref}>
              <Icon name="linkedin" />
              <span className="name">
                <span>{UI.linkedin}</span>
              </span>
            </OutLink>
          </div>
        </div>
        <ToneSwitch />
      </div>
    </header>
  );
}
