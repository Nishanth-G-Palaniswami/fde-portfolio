import type { ReactNode } from "react";
import { CENSUS, FDE_GUY, INTERVOICE, MORE_PROJECTS, SECOND_BRAIN } from "../content/projects";
import { UI } from "../content/site";
import type { Project } from "../content/types";
import CallPanel from "./CallPanel";
import CensusPanel from "./CensusPanel";
import GuardPanel from "./GuardPanel";
import LessonPanel from "./LessonPanel";
import ProjectLink from "./ProjectLink";

function Bullets({ project }: { project: Project }) {
  return (
    <ul className="dots">
      {project.bullets.map((bullet) => (
        <li key={bullet}>{bullet}</li>
      ))}
    </ul>
  );
}

/** A project with its working panel beside it. */
function Featured({ project, children }: { project: Project; children: ReactNode }) {
  return (
    <article className="feat">
      <div>
        <h3>{project.name}</h3>
        <p>{project.summary}</p>
        <Bullets project={project} />
        <p className="stack">{project.stack}</p>
        <ProjectLink project={project} />
      </div>
      {children}
    </article>
  );
}

function ProjectRow({ project }: { project: Project }) {
  return (
    <details>
      <summary>
        <h3>{project.name}</h3>
        <p>{project.summary}</p>
      </summary>
      <div className="body">
        <div>
          <p>{project.stack}</p>
          <ProjectLink project={project} />
        </div>
        <div>
          <Bullets project={project} />
        </div>
      </div>
    </details>
  );
}

export default function Projects() {
  return (
    <section className="sec sheet" id="projects">
      <div className="wrap">
        <h2 className="title">{UI.projects}</h2>
        <Featured project={FDE_GUY}>
          <LessonPanel />
        </Featured>
        <Featured project={SECOND_BRAIN}>
          <GuardPanel />
        </Featured>
        <Featured project={INTERVOICE}>
          <CallPanel />
        </Featured>
        <Featured project={CENSUS}>
          <CensusPanel />
        </Featured>
        <h3 className="sub">{UI.moreProjects}</h3>
        <div className="rows projects">
          {MORE_PROJECTS.map((project) => (
            <ProjectRow key={project.name} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
