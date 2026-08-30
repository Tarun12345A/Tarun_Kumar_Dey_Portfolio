import Button from "../common/Button";
import { scrollToSection } from "../../utils/scrollTo";
import "./CTA.css";

// A single, uncrowded closing call-to-action, sitting between Contact and
// the Footer — a last nudge for a recruiter who scrolled the whole page.
export default function CTA() {
  return (
    <section className="cta-band" aria-label="Call to action">
      <div className="container cta-inner">
        <h3>Interested in working together?</h3>
        <p>I'm actively looking for internships and SDE roles — let's talk.</p>
        <div className="cta-actions">
          <Button variant="primary" onClick={() => scrollToSection("contact")}>
            Contact Me
          </Button>
          <Button onClick={() => scrollToSection("projects")}>View Projects</Button>
        </div>
      </div>
    </section>
  );
}
