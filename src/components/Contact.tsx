import { UI } from "../content/site";
import SectionBlock from "./SectionBlock";

// Intentionally empty in this pass. The height lets the page scroll the title under the header.
export default function Contact() {
  return (
    <SectionBlock id="contact" title={UI.sections.contact} className="pb-[20vh]">
      <div className="min-h-[40vh]" />
    </SectionBlock>
  );
}
