import { useState } from "react";
import { LESSON_PANEL as COPY } from "../content/projects";
import Greeting from "./Greeting";
import OutLink from "./OutLink";

export default function LessonPanel() {
  const [chosen, setChosen] = useState<number>();
  const choice = chosen === undefined ? undefined : COPY.choices[chosen];

  return (
    <div className="demo lesson">
      <Greeting text={COPY.greeting} />
      <h4>{COPY.title}</h4>
      <p className="ask">{COPY.request}</p>
      <p>{COPY.situation}</p>
      <p className="ask" id="lesson-question">
        {COPY.question}
      </p>
      <div className="picks" role="group" aria-labelledby="lesson-question">
        {COPY.choices.map(({ label }, i) => (
          <button key={label} type="button" aria-pressed={i === chosen} onClick={() => setChosen(i)}>
            {label}
          </button>
        ))}
      </div>
      {/* Always present, so a screen reader announces the reply when it arrives. */}
      <div role="status">
        {choice && (
          <ol className="moment">
            <li className={"sound" in choice ? "sound" : undefined}>
              <b>{"sound" in choice ? COPY.soundTitle : COPY.revisitTitle}</b>
              {choice.reply}
            </li>
            <li className="stop">
              <b>{COPY.finding.title}</b>
              {COPY.finding.text}
            </li>
          </ol>
        )}
      </div>
      {choice && (
        <OutLink className="code" href={COPY.next.href + choice.id}>
          {COPY.next.label}
        </OutLink>
      )}
      <p className="note">{COPY.note}</p>
    </div>
  );
}
