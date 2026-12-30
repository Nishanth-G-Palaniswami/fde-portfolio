import { useEffect, useRef, useState } from "react";
import { CONTACT, RIGHTS, SITE, UI } from "../content/site";
import ResumeLink from "./ResumeLink";
import OutLink from "./OutLink";

const MESSAGE_MS = 2000;

function CopyEmail() {
  const [message, setMessage] = useState("");
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const copy = async (): Promise<void> => {
    window.clearTimeout(timer.current);
    try {
      await navigator.clipboard.writeText(SITE.email);
      setMessage(UI.copied);
    } catch (error) {
      // The reader sees what to do instead; the reason goes to the console.
      console.error("Copying the email address failed", error);
      setMessage(UI.copyFailed);
    }
    timer.current = window.setTimeout(() => setMessage(""), MESSAGE_MS);
  };

  return (
    <>
      <button className="button" type="button" onClick={() => void copy()}>
        {message || UI.copy}
      </button>
      <span className="sr" role="status">
        {message}
      </span>
    </>
  );
}

export default function Contact() {
  return (
    <section className="end" id="contact">
      <div className="wrap">
        <h2>{CONTACT.title}</h2>
        <a className="mail" href={`mailto:${SITE.email}`}>
          {SITE.email}
        </a>
        <p className="lede">{CONTACT.note}</p>
        <div className="ways">
          <CopyEmail />
          <ResumeLink className="button quiet" />
        </div>
        <footer>
          <div className="rights">
            <p>
              © {RIGHTS.year} {SITE.fullName}. {RIGHTS.reserved}
            </p>
            <p>{RIGHTS.note}</p>
          </div>
          <div className="links">
            <OutLink href={SITE.linkedinHref}>{UI.linkedin}</OutLink>
            <OutLink href={SITE.githubHref}>{UI.github}</OutLink>
          </div>
        </footer>
      </div>
    </section>
  );
}
