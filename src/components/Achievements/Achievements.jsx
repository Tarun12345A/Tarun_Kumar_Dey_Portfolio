import { achievementsData } from "../../data/achievementsData";
import Section from "../common/Section";
import SectionHeading from "../common/SectionHeading";
import { TrophyIcon } from "../../utils/icons.jsx";
import "./Achievements.css";

export default function Achievements() {
  return (
    <Section id="achievements">
      <SectionHeading command="cat ~/achievements.log" title="Achievements" />
      <div className="ach-list">
        {achievementsData.map((item) => (
          <div className="ach-row" key={item.id}>
            <span className="ach-icon" aria-hidden="true">
              <TrophyIcon />
            </span>
            <div className="ach-body">
              <span className="ach-title">
                {item.title} — {item.organization}
              </span>
              <span className="ach-sub mono">
                {item.description} {item.date && `· ${item.date}`}
              </span>
              {item.certificateLink && (
                <a href={item.certificateLink} target="_blank" rel="noopener noreferrer" className="ach-link mono">
                  View certificate ↗
                </a>
              )}
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
