import { researchData } from "../../data/researchData";
import Section from "../common/Section";
import SectionHeading from "../common/SectionHeading";
import { ResearchIcon } from "../../utils/icons.jsx";
import "./Research.css";

export default function Research() {
  return (
    <Section id="research">
      <SectionHeading command="cat ~/research.md" title="Research" />
      <div className="research-list">
        {researchData.map((paper) => (
          <div className="research-panel" key={paper.id}>
            <span className="research-icon" aria-hidden="true">
              <ResearchIcon />
            </span>
            <div className="research-body">
              <h3>{paper.title}</h3>
              <p>{paper.description}</p>
              <div className="research-meta">
                <span>
                  VENUE: <b>{paper.venue}</b>
                </span>
                {paper.location && (
                  <span>
                    LOCATION: <b>{paper.location}</b>
                  </span>
                )}
                <span>
                  AUTHORS: <b>{paper.authors.join(", ")}</b>
                </span>
                {paper.link && (
                  <a href={paper.link} target="_blank" rel="noopener noreferrer" className="research-link">
                    View Paper ↗
                  </a>
                )}
              </div>
            </div>
            <span className="research-badge mono">✓ {paper.presentationInfo}</span>
          </div>
        ))}
      </div>
    </Section>
  );
}
