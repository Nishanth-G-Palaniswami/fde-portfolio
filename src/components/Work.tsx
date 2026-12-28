import { UI } from "../content/site";
import type { BookingOutcome, TitledText } from "../content/types";
import { GOT2EAT, SAIL, TAGWEBS } from "../content/work";
import Figures from "./Figures";
import JobHead from "./JobHead";
import OwnedList from "./OwnedList";
import PhotoFigure from "./PhotoFigure";
import Text from "./Text";

function BookingOutcomes({ outcomes }: { outcomes: readonly BookingOutcome[] }) {
  return (
    <div className="paths">
      <h3>{GOT2EAT.outcomesTitle}</h3>
      <ul>
        {outcomes.map(({ title, steps, result }) => (
          <li key={title}>
            <h4>{title}</h4>
            <ol className="line">
              {steps.map(({ label, state }) => (
                <li key={label} data-s={state}>
                  {label}
                </li>
              ))}
            </ol>
            <p>{result}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** A time someone outside the team changed what was built. */
function Story({ story }: { story: TitledText }) {
  return (
    <div className="story">
      <h3>{story.title}</h3>
      <p>{story.text}</p>
    </div>
  );
}

function SystemDiagram() {
  const { title, input, core, outputs, gate } = SAIL.flow;
  return (
    <>
      <h3 className="sub">{title}</h3>
      <div className="flow">
        <p className="box">{input}</p>
        <i className="wire" />
        <p className="box core">
          <strong>{core.title}</strong>
          {core.text}
        </p>
        <i className="wire" />
        <ul className="outs">
          {outputs.map((output) => (
            <li key={output} className="box">
              {output}
            </li>
          ))}
        </ul>
      </div>
      <p className="gate">{gate}</p>
    </>
  );
}

export default function Work() {
  return (
    <>
      <section className="sec" id="work">
        <div className="wrap">
          <JobHead job={GOT2EAT.heading} id="got2eat" />
          <div className="split">
            <div>
              <p className="lead">{GOT2EAT.lead}</p>
              <p>{GOT2EAT.text}</p>
              <BookingOutcomes outcomes={GOT2EAT.outcomes} />
              <Story story={GOT2EAT.story} />
            </div>
            <PhotoFigure photo={GOT2EAT.photo} />
          </div>
          <OwnedList id="got2eat-owned" items={GOT2EAT.owned} show={3} />
          <p className="stack">{GOT2EAT.stack}</p>
        </div>
      </section>

      <section className="band" id="sail">
        <div className="wrap">
          <JobHead job={SAIL.heading} />
          <Figures items={SAIL.figures} />
          <div className="split">
            <div>
              <p className="lead">{SAIL.lead}</p>
              <p>{SAIL.text}</p>
              <Story story={SAIL.story} />
            </div>
            <PhotoFigure photo={SAIL.photo} />
          </div>
          <SystemDiagram />
          <OwnedList id="sail-owned" items={SAIL.owned} show={2} two />
          <p className="stack">{SAIL.stack}</p>
        </div>
      </section>

      <section className="sec" id="tagwebs">
        <div className="wrap">
          <JobHead job={TAGWEBS.heading} />
          <div className="split even">
            <div>
              <h3 className="owned-title">{UI.owned}</h3>
              <ul className="dots">
                {TAGWEBS.owned.map((line, i) => (
                  <li key={i}>
                    <Text>{line}</Text>
                  </li>
                ))}
              </ul>
            </div>
            <Figures items={TAGWEBS.figures} two />
          </div>
        </div>
      </section>
    </>
  );
}
