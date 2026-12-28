import { CENSUS_PANEL } from "../content/projects";

export default function CensusPanel() {
  return (
    <div className="demo">
      <h4>{CENSUS_PANEL.title}</h4>
      <ol className="run">
        {CENSUS_PANEL.steps.map(({ title, text }) => (
          <li key={title}>
            <b>{title}</b>
            {text}
          </li>
        ))}
        <li className="two">
          {CENSUS_PANEL.results.map(({ title, text }) => (
            <p key={title}>
              <b>{title}</b>
              {text}
            </p>
          ))}
        </li>
      </ol>
    </div>
  );
}
