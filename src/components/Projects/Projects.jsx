import { useEffect, useMemo, useRef, useState } from "react";
import { projectsData, projectCategories } from "../../data/projectsData";
import Section from "../common/Section";
import SectionHeading from "../common/SectionHeading";
import Badge from "../common/Badge";
import Button from "../common/Button";
import MediaThumb from "../common/MediaThumb";
import Lightbox from "../common/Lightbox";
import { ExternalLinkIcon, GithubIcon, CloseIcon, SearchIcon } from "../../utils/icons.jsx";
import { asset } from "../../utils/assetPath";
import "./Projects.css";

const FEATURED_LIMIT = 3;

function FeaturedCard({ project, onOpen, onExpandImage }) {
  return (
    <div className="featured-card">
      <MediaThumb
        src={project.image ? asset(project.image) : ""}
        alt={`${project.title} preview`}
        label={project.category}
        onExpand={project.image ? onExpandImage : undefined}
        ratio="16/10"
      />
      <div className="featured-body">
        <span className="featured-title">{project.title}</span>
        <p className="featured-desc">{project.description}</p>
        {project.highlights?.length > 0 && (
          <ul className="featured-highlights">
            {project.highlights.slice(0, 3).map((h, i) => (
              <li key={i}>{h}</li>
            ))}
          </ul>
        )}
        <div className="tag-row">
          {project.technologies.map((tech) => (
            <Badge key={tech}>{tech}</Badge>
          ))}
        </div>
        <div className="featured-actions">
          {project.github && (
            <Button href={project.github} target="_blank" rel="noopener noreferrer">
              <GithubIcon /> Source
            </Button>
          )}
          {project.liveDemo ? (
            <Button
              variant="primary"
              href={project.liveDemo}
              target="_blank"
              rel="noopener noreferrer"
            >
              <ExternalLinkIcon /> Live Demo
            </Button>
          ) : (
            <span className="demo-unavailable-chip mono">Demo unavailable</span>
          )}
          <button className="proj-details-btn mono" onClick={() => onOpen(project)}>
            View Details →
          </button>
        </div>
      </div>
    </div>
  );
}

function ProjectCard({ project, onOpen, onExpandImage }) {
  return (
    <div className="proj-card">
      <MediaThumb
        src={project.image ? asset(project.image) : ""}
        alt={`${project.title} preview`}
        label={project.category}
        onExpand={project.image ? onExpandImage : undefined}
        ratio="16/9"
      />
      <div className="proj-card-body">
        <div className="proj-top">
          <span className="proj-title">{project.title}</span>
        </div>
        <p className="proj-desc">{project.description}</p>
        <div className="tag-row">
          {project.technologies.map((tech) => (
            <Badge key={tech}>{tech}</Badge>
          ))}
        </div>
        <div className="proj-actions">
          <button className="proj-details-btn mono" onClick={() => onOpen(project)}>
            Details →
          </button>
          <div className="proj-links">
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View ${project.title} source on GitHub`}
              >
                <GithubIcon />
              </a>
            )}
            {project.liveDemo ? (
              <a
                href={project.liveDemo}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View ${project.title} live demo`}
              >
                <ExternalLinkIcon />
              </a>
            ) : (
              <span className="demo-unavailable-chip mono" title="No live deployment for this project">
                Demo unavailable
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function ProjectModal({ project, onClose }) {
  const panelRef = useRef(null);
  const closeBtnRef = useRef(null);

  useEffect(() => {
    if (!project) return;
    const previouslyFocused = document.activeElement;
    closeBtnRef.current?.focus();
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        onClose();
        return;
      }
      if (e.key === "Tab" && panelRef.current) {
        const focusable = panelRef.current.querySelectorAll(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = originalOverflow;
      if (previouslyFocused instanceof HTMLElement) previouslyFocused.focus();
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div className="modal-backdrop" onClick={onClose} role="presentation">
      <div
        className="modal-panel"
        ref={panelRef}
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
      >
        <div className="modal-head">
          <span className="modal-title" id="project-modal-title">
            {project.title}
          </span>
          <button
            ref={closeBtnRef}
            className="close-btn"
            onClick={onClose}
            aria-label="Close project details"
          >
            <CloseIcon />
          </button>
        </div>
        <p className="modal-meta mono">
          {project.category} · {project.date}
        </p>
        <p className="modal-desc">{project.description}</p>

        {(project.problem || project.solution || project.outcome) && (
          <div className="modal-case-study">
            {project.problem && (
              <div className="case-block">
                <span className="case-label mono">Problem</span>
                <p>{project.problem}</p>
              </div>
            )}
            {project.solution && (
              <div className="case-block">
                <span className="case-label mono">Solution</span>
                <p>{project.solution}</p>
              </div>
            )}
            {project.highlights?.length > 0 && (
              <div className="case-block">
                <span className="case-label mono">Key Features</span>
                <ul className="modal-highlights">
                  {project.highlights.map((h, i) => (
                    <li key={i}>{h}</li>
                  ))}
                </ul>
              </div>
            )}
            {project.outcome && (
              <div className="case-block">
                <span className="case-label mono">Outcome</span>
                <p>{project.outcome}</p>
              </div>
            )}
          </div>
        )}

        {!(project.problem || project.solution || project.outcome) &&
          project.highlights?.length > 0 && (
            <ul className="modal-highlights">
              {project.highlights.map((h, i) => (
                <li key={i}>{h}</li>
              ))}
            </ul>
          )}

        <div className="tag-row" style={{ marginBottom: 20 }}>
          {project.technologies.map((tech) => (
            <Badge key={tech}>{tech}</Badge>
          ))}
        </div>
        <div className="modal-actions">
          {project.github && (
            <Button href={project.github} target="_blank" rel="noopener noreferrer">
              <GithubIcon /> View Source
            </Button>
          )}
          {project.liveDemo ? (
            <Button
              variant="primary"
              href={project.liveDemo}
              target="_blank"
              rel="noopener noreferrer"
            >
              <ExternalLinkIcon /> Live Demo
            </Button>
          ) : (
            <span className="demo-unavailable mono">Live demo not available</span>
          )}
        </div>
      </div>
    </div>
  );
}

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [query, setQuery] = useState("");
  const [openProject, setOpenProject] = useState(null);
  const [lightboxImg, setLightboxImg] = useState(null);

  const featured = useMemo(
    () => projectsData.filter((p) => p.featured).slice(0, FEATURED_LIMIT),
    []
  );

  const filtered = useMemo(() => {
    let list = projectsData;
    if (activeCategory === "Featured") {
      list = list.filter((p) => p.featured);
    } else if (activeCategory !== "All") {
      list = list.filter((p) => p.category === activeCategory);
    }
    if (query.trim()) {
      const q = query.trim().toLowerCase();
      list = list.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.technologies.some((t) => t.toLowerCase().includes(q))
      );
    }
    return list;
  }, [activeCategory, query]);

  const openLightbox = (src, alt) => setLightboxImg({ src, alt });

  return (
    <Section id="projects">
      <SectionHeading command="ls ~/projects" title="Projects" />

      {featured.length > 0 && (
        <div className="featured-block">
          <h3 className="featured-heading mono">★ Featured Projects</h3>
          <div className="featured-grid">
            {featured.map((project) => (
              <FeaturedCard
                key={project.id}
                project={project}
                onOpen={setOpenProject}
                onExpandImage={openLightbox}
              />
            ))}
          </div>
        </div>
      )}

      <div className="proj-toolbar">
        <div className="filter-row">
          {["Featured", ...projectCategories].map((cat) => (
            <button
              key={cat}
              className={`filter-btn mono ${activeCategory === cat ? "active" : ""}`}
              onClick={() => setActiveCategory(cat)}
              aria-pressed={activeCategory === cat}
            >
              {cat}
            </button>
          ))}
        </div>
        <label className="proj-search">
          <SearchIcon aria-hidden="true" />
          <input
            type="search"
            placeholder="Search projects, tech, category…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Search projects"
          />
        </label>
      </div>

      {filtered.length === 0 ? (
        <p className="proj-empty">No projects match that search or filter. Try clearing it.</p>
      ) : (
        <div className="proj-grid">
          {filtered.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onOpen={setOpenProject}
              onExpandImage={openLightbox}
            />
          ))}
        </div>
      )}

      <ProjectModal project={openProject} onClose={() => setOpenProject(null)} />
      <Lightbox
        src={lightboxImg?.src}
        alt={lightboxImg?.alt}
        onClose={() => setLightboxImg(null)}
      />
    </Section>
  );
}
