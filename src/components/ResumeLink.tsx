import { SITE, UI } from "../content/site";
import { downloadOnTouch } from "../lib/downloadOnTouch";

export default function ResumeLink({ className }: { className: string }) {
  return (
    <a className={className} href={SITE.resumeHref} onClick={downloadOnTouch}>
      {UI.resume}
      <span className="sr">{UI.resumeFormat}</span>
    </a>
  );
}
