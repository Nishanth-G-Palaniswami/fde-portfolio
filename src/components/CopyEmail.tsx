import { useEffect, useRef, useState } from "react";
import { SITE, UI } from "../content/site";

type CopyState = "idle" | "copied" | "failed";

const COPIED_MS = 2000;

export default function CopyEmail() {
  const [state, setState] = useState<CopyState>("idle");
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const at = SITE.email.indexOf("@");
  if (at < 1) throw new Error("SITE.email must contain an @ after a local part");
  const local = SITE.email.slice(0, at);
  const domain = SITE.email.slice(at);

  const copy = async (): Promise<void> => {
    window.clearTimeout(timer.current);
    try {
      await navigator.clipboard.writeText(SITE.email);
    } catch (error) {
      // The reader sees the failure message; the reason goes to the console.
      console.error("Copying the email address failed", error);
      setState("failed");
      return;
    }
    setState("copied");
    timer.current = window.setTimeout(() => setState("idle"), COPIED_MS);
  };

  return (
    <span className="inline-flex flex-wrap items-center gap-x-3">
      <a
        href={`mailto:${SITE.email}`}
        className="tx inline-flex min-h-11 items-center text-text underline decoration-transparent decoration-1 underline-offset-[6px] hover:decoration-current lg:min-h-0"
      >
        {local}
        <wbr />
        {domain}
      </a>
      <button
        type="button"
        onClick={() => void copy()}
        className="tx min-h-11 cursor-pointer rounded-md bg-surface px-4 text-small font-medium text-text hover:bg-[var(--surface-hover)] active:bg-[var(--surface-active)] lg:min-h-9"
      >
        {state === "copied" ? UI.copied : UI.copy}
      </button>
      <span
        role="status"
        aria-live="polite"
        className={state === "failed" ? "text-small text-text-2" : "sr-only"}
      >
        {state === "copied" ? UI.copiedStatus : state === "failed" ? UI.copyFailed : ""}
      </span>
    </span>
  );
}
