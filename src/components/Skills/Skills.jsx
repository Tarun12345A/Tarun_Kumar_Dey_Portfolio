import { skillsData } from "../../data/skillsData";
import Section from "../common/Section";
import SectionHeading from "../common/SectionHeading";
import Badge from "../common/Badge";
import "./Skills.css";

export default function Skills() {
  return (
    <Section id="skills">
      <SectionHeading command="cat ~/skills.json" title="Skills" />
      <div className="skills-grid">
        {skillsData.map((group) => (
          <div className="skill-card" key={group.category}>
            <h4 className="mono">{group.category}</h4>
            <div className="skill-tags">
              {group.skills.map((skill) => (
                <Badge key={skill.name} className="skill-badge">
                  {skill.name}
                  {skill.level && <span className="skill-level"> · {skill.level}</span>}
                </Badge>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
