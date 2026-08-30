import { educationData } from "../../data/educationData";
import Section from "../common/Section";
import SectionHeading from "../common/SectionHeading";
import { GraduationCapIcon } from "../../utils/icons.jsx";
import "./Education.css";

export default function Education() {
  return (
    <Section id="education">
      <SectionHeading command="ls ~/education" title="Education" />
      <div className="timeline">
        {educationData.map((edu) => (
          <div className="tl-item" key={edu.id}>
            <div className="tl-head">
              <div>
                <span className="tl-role">
                  <GraduationCapIcon className="tl-icon" aria-hidden="true" />
                  {edu.degree} — {edu.department}
                </span>
                <span className="tl-org mono">@ {edu.institution}</span>
              </div>
              <span className="tl-date mono">
                {edu.startYear} – {edu.endYear}
              </span>
            </div>
            {edu.cgpa && <p className="tl-cgpa mono">CGPA / Status: {edu.cgpa}</p>}
            {edu.description && <p className="tl-desc">{edu.description}</p>}
          </div>
        ))}
      </div>
    </Section>
  );
}
