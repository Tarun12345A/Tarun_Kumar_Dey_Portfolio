import { personalData } from "../../data/personalData";
import { socialLinks } from "../../data/socialLinks";
import { scrollToSection } from "../../utils/scrollTo";
import { IconByKey } from "../../utils/icons.jsx";
import "./Footer.css";

const QUICK_LINKS = [
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <span className="mono footer-name">{personalData.name}</span>
          <span className="footer-loc">{personalData.location}</span>
        </div>

        <nav className="footer-links" aria-label="Footer">
          {QUICK_LINKS.map((link) => (
            <button key={link.id} onClick={() => scrollToSection(link.id)}>
              {link.label}
            </button>
          ))}
        </nav>

        <div className="footer-socials">
          {socialLinks
            .filter((l) => l.icon === "github" || l.icon === "linkedin")
            .map((link) => (
              <a key={link.id} href={link.url} target="_blank" rel="noopener noreferrer" aria-label={link.label}>
                <IconByKey name={link.icon} />
              </a>
            ))}
        </div>
      </div>
      <p className="footer-copy mono">
        © {year} {personalData.name}. All rights reserved. · Built with React &amp; Vite
      </p>
    </footer>
  );
}
