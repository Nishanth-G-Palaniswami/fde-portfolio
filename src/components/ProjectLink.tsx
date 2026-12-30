import { UI } from "../content/site";
import type { Project } from "../content/types";
import Icon from "./Icon";

export default function ProjectLink({ project }: { project: Project }) {
  const { to, href } = project.link;
  return (
    <a className="code" href={href}>
      {to === "code" && <Icon name="github" />}
      {to === "code" ? UI.sourceCode : UI.visitSite}
      <span className="sr"> for {project.name}</span>
    </a>
  );
}
