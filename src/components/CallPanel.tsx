import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { CALL_PANEL as COPY, PLAN, SCRIPT } from "../content/interview";
import { playScript, type Answer, type Frame } from "../demos/interviewGate";

const FRAMES = playScript(SCRIPT, PLAN);
const LAST = FRAMES.length;

/** How long a line stays before the next one: longer for more words, longest for a refusal. */
function pauseAfter({ step, refused }: Frame): number {
  if (refused) return 2600;
  if (step.kind === "tool") return 1300;
  return Math.min(3800, 900 + 14 * step.text.length);
}

function describe({ step, state, refused }: Frame): { title: string; text: string } {
  if (step.kind !== "tool") {
    return { title: step.kind === "agent" ? COPY.agent : COPY.caller, text: step.text };
  }
  switch (step.fn) {
    case "claim_by_name":
      return COPY.found;
    case "record_answer": {
      const number = PLAN.findIndex((q) => q.id === step.questionId) + 1;
      const { title, text } = refused ? COPY.refused : COPY.recorded;
      return { title, text: text(number) };
    }
    case "finish_interview": {
      const recorded = state.answers.filter((a) => a.recorded).length;
      const { title, text } = COPY.saved;
      return { title, text: text(recorded, state.answers.length, state.outcome ?? "") };
    }
  }
}

function statusOf(answer: Answer | undefined): keyof typeof COPY.status {
  if (answer?.recorded) return "saved";
  return answer?.followUpRequested ? "asked" : "open";
}

function Replay() {
  // The first line is always there.
  const [shown, setShown] = useState(1);
  const [playing, setPlaying] = useState(false);
  const log = useRef<HTMLDivElement>(null);
  const done = shown >= LAST;
  const current = FRAMES[shown - 1];

  useEffect(() => {
    if (!playing || !current) return;
    if (done) {
      setPlaying(false);
      return;
    }
    const timer = window.setTimeout(() => setShown(shown + 1), pauseAfter(current));
    return () => window.clearTimeout(timer);
  }, [playing, shown, current, done]);

  useLayoutEffect(() => {
    if (log.current) log.current.scrollTop = log.current.scrollHeight;
  }, [shown]);

  const play = (): void => {
    setShown(done ? 2 : shown + 1);
    setPlaying(true);
  };

  return (
    // Opening the replay starts it; closing it stops the timer.
    <details
      className="full"
      onToggle={(event) => {
        if (!event.currentTarget.open) setPlaying(false);
        else if (!playing && shown === 1) play();
      }}
    >
      <summary>{COPY.replay}</summary>
      <div className="picks">
        <button className="go" type="button" onClick={playing ? () => setPlaying(false) : play}>
          {playing ? COPY.pause : done ? COPY.replayAgain : COPY.play}
        </button>
        <button
          type="button"
          // Not `disabled`: a keyboard reader who reaches the last line would lose their place.
          aria-disabled={done}
          onClick={() => {
            setPlaying(false);
            if (!done) setShown(shown + 1);
          }}
        >
          {COPY.next}
        </button>
        <button
          type="button"
          onClick={() => {
            setPlaying(false);
            setShown(1);
          }}
        >
          {COPY.restart}
        </button>
      </div>
      <ol className="plan">
        {PLAN.map((question, i) => {
          const status = statusOf(current?.state.answers[i]);
          return (
            <li key={question.id} data-s={status}>
              {COPY.question(i + 1)}
              <span className="sr">{COPY.status[status]}</span>
            </li>
          );
        })}
      </ol>
      <div className="log" role="log" tabIndex={0} aria-label={COPY.transcript} ref={log}>
        <ol>
          {FRAMES.slice(0, shown).map((frame, i) => {
            const { title, text } = describe(frame);
            const tool = frame.step.kind === "tool";
            return (
              <li
                key={i}
                className={tool ? "rule" : undefined}
                data-v={tool ? (frame.refused ? "no" : "yes") : undefined}
              >
                <b>{title}</b>
                {text}
              </li>
            );
          })}
        </ol>
      </div>
    </details>
  );
}

export default function CallPanel() {
  return (
    <div className="demo">
      <h4>{COPY.title}</h4>
      <ol className="moment">
        {COPY.moment.map((beat) => (
          <li key={beat.title} className={"refused" in beat ? "stop" : undefined}>
            <b>{beat.title}</b>
            {beat.text}
          </li>
        ))}
      </ol>
      <Replay />
      <p className="note">{COPY.note}</p>
    </div>
  );
}
