import { personalData } from "../../data/personalData";
import { educationData } from "../../data/educationData";
import { projectsData } from "../../data/projectsData";
import { experienceData } from "../../data/experienceData";
import Section from "../common/Section";
import SectionHeading from "../common/SectionHeading";
import "./About.css";

export default function About() {
  const latestEducation = educationData[0];

  const infoCards = [
    { label: "Location", value: personalData.location },
    {
      label: "Education",
      value: `${latestEducation.degree} — ${latestEducation.department}`,
    },
    { label: "Experience", value: `${experienceData.length} internships` },
    { label: "Projects Completed", value: `${projectsData.length}` },
  ];

  return (
    <Section id="about">
      <SectionHeading command="cat ~/about.md" title="About" />
      <div className="about-grid">
        <div className="about-text">
          {personalData.aboutParagraphs.map((para, i) => (
            <p key={i}>{para}</p>
          ))}
        </div>

        <div className="about-cards">
          {infoCards.map((card) => (
            <div className="about-card" key={card.label}>
              <span className="about-card-label mono">{card.label.toUpperCase()}</span>
              <span className="about-card-value">{card.value}</span>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
