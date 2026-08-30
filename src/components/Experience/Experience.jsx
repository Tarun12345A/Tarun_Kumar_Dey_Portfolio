import { experienceData } from "../../data/experienceData";
import Section from "../common/Section";
import SectionHeading from "../common/SectionHeading";
import Badge from "../common/Badge";
import { BriefcaseIcon } from "../../utils/icons.jsx";
import "./Experience.css";

export default function Experience() {
  return (
    <Section id="experience">
      <SectionHeading command="ls ~/experience" title="Experience" />
      <div className="timeline">
        {experienceData.map((exp) => (
          <div className="tl-item" key={exp.id}>
            <div className="tl-head">
              <div>
                <span className="tl-role">
                  <BriefcaseIcon className="tl-icon" aria-hidden="true" />
                  {exp.role}
                </span>
                <span className="tl-org mono">
                  @{" "}
                  {exp.companyUrl ? (
                    <a href={exp.companyUrl} target="_blank" rel="noopener noreferrer">
                      {exp.company}
                    </a>
                  ) : (
                    exp.company
                  )}
                </span>
              </div>
              <span className="tl-date mono">
                {exp.employmentType} · {exp.startDate} – {exp.endDate}
              </span>
            </div>
            {exp.location && <p className="tl-cgpa mono">{exp.location}</p>}
            <ul>
              {exp.responsibilities.map((point, i) => (
                <li key={i}>{point}</li>
              ))}
            </ul>
            <div className="tag-row tl-tech-row">
              {exp.technologies.map((tech) => (
                <Badge key={tech}>{tech}</Badge>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
