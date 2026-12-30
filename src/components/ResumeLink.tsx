import { SITE, UI } from "../content/site";
import { downloadOnTouch } from "../lib/downloadOnTouch";
import OutLink from "./OutLink";

export default function ResumeLink({ className }: { className: string }) {
  return (
    <OutLink className={className} href={SITE.resumeHref} onClick={downloadOnTouch}>
      {UI.resume}
      <span className="sr">{UI.resumeFormat}</span>
    </OutLink>
  );
}
