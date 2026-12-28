import { SITE, UI } from "../content/site";

export default function ResumeLink({ className }: { className: string }) {
  return (
    <a className={className} href={SITE.resumeHref}>
      {UI.resume}
      <span className="sr">{UI.resumeFormat}</span>
    </a>
  );
}
