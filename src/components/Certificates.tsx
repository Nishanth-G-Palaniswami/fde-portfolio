import { CERTIFICATES } from "../content/certificates";
import { UI } from "../content/site";
import { formatDate } from "../lib/formatDate";
import RecordRow from "./RecordRow";
import Reveal from "./Reveal";
import SectionBlock from "./SectionBlock";

// Newest first; undated last. ISO dates compare correctly as strings.
const SORTED = [...CERTIFICATES].sort((a, b) => {
  if (a.date === undefined && b.date === undefined) return 0;
  if (a.date === undefined) return 1;
  if (b.date === undefined) return -1;
  return a.date < b.date ? 1 : a.date > b.date ? -1 : 0;
});

export default function Certificates({ reduce }: { reduce: boolean }) {
  return (
    <SectionBlock id="certificates" title={UI.sections.certificates}>
      <Reveal reduce={reduce}>
        <ul>
          {SORTED.map((c) => (
            <li key={c.id}>
              <RecordRow
                reduce={reduce}
                image={c.image}
                title={c.title}
                byline={c.issuer}
                meta={[c.kind, c.date === undefined ? undefined : formatDate(c.date)].filter(
                  (m): m is string => m !== undefined,
                )}
                description={c.description}
                link={{ href: c.verifyHref, label: UI.verify, name: c.title }}
              />
            </li>
          ))}
        </ul>
      </Reveal>
    </SectionBlock>
  );
}
