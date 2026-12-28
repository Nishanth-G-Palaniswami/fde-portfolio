import { UI } from "../content/site";
import type { Project } from "../content/types";
import Icon from "./Icon";

export default function SourceLink({ project }: { project: Project }) {
  return (
    <a className="code" href={project.codeHref}>
      <Icon name="github" />
      {UI.sourceCode}
      <span className="sr"> for {project.name}</span>
    </a>
  );
}
