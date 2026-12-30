import { GUARD_PANEL } from "../content/projects";
import { GUARDRAILS_SOURCE, checkBash } from "../demos/guardrails";
import OutLink from "./OutLink";

export default function GuardPanel() {
  return (
    <div className="demo">
      <h4>{GUARD_PANEL.title}</h4>
      <div className="acts">
        {GUARD_PANEL.actions.map(({ name, command }) => {
          const boundary = checkBash(command);
          return (
            // A shared name lets the browser keep only one of them open.
            <details key={name} name="guard">
              <summary>
                <span>{name}</span>
                <strong data-v={boundary ? "no" : "yes"}>
                  {boundary ? GUARD_PANEL.blocked : GUARD_PANEL.allowed}
                </strong>
              </summary>
              <div>
                <code>{command}</code>
                <p>
                  {boundary
                    ? // "B5 never push/merge/deploy" is boundary 5.
                      GUARD_PANEL.whyBlocked(boundary.charAt(1))
                    : GUARD_PANEL.whyAllowed}{" "}
                  <OutLink href={GUARDRAILS_SOURCE}>{GUARD_PANEL.rulesLink}</OutLink>
                </p>
              </div>
            </details>
          );
        })}
      </div>
      <p className="note">{GUARD_PANEL.note}</p>
    </div>
  );
}
