import { ABOUT, SCHOOLS, SKILLS } from "../content/background";
import { UI } from "../content/site";
import Certificates from "./Certificates";
import PhotoFigure from "./PhotoFigure";
import Text from "./Text";

export function Skills() {
  return (
    <section className="sec" id="skills">
      <div className="wrap">
        <h2 className="title">{UI.skills}</h2>
        <div className="skills">
          {SKILLS.map(({ title, text }) => (
            <div key={title}>
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function Background() {
  return (
    <section className="sec background" id="background">
      <div className="wrap">
        <h2 className="title">{UI.background}</h2>
        <div className="me">
          <div>
            <p className="lead">{ABOUT.lead}</p>
            {ABOUT.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <PhotoFigure photo={ABOUT.photo} />
        </div>
        <div className="school">
          {SCHOOLS.map((school) => (
            <div key={school.id}>
              <img
                src={school.logo.src}
                width="192"
                height="192"
                alt={school.logo.alt}
                loading="lazy"
              />
              <div>
                <h3>{school.degree}</h3>
                <p>{school.period}</p>
                <p>
                  <Text>{school.detail}</Text>
                </p>
              </div>
            </div>
          ))}
        </div>
        <Certificates />
      </div>
    </section>
  );
}
