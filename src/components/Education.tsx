import { EDUCATION } from "../content/education";
import { UI } from "../content/site";
import RecordRow from "./RecordRow";
import Reveal from "./Reveal";
import SectionBlock from "./SectionBlock";

export default function Education({ reduce }: { reduce: boolean }) {
  return (
    <SectionBlock id="education" title={UI.sections.education}>
      <Reveal reduce={reduce}>
        <ul>
          {EDUCATION.map((e) => (
            <li key={e.id}>
              <RecordRow
                reduce={reduce}
                title={e.degree}
                meta={[e.school, e.period]}
                highlight={e.highlight}
                detail={e.detail}
                link={e.link && { href: e.link.href, label: e.link.label, name: e.degree }}
              />
            </li>
          ))}
        </ul>
      </Reveal>
    </SectionBlock>
  );
}
