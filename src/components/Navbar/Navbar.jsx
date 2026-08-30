import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { personalData } from "../../data/personalData";
import { useActiveSection } from "../../hooks/useActiveSection";
import { scrollToSection } from "../../utils/scrollTo";
import { asset } from "../../utils/assetPath";
import {
  SunIcon,
  MoonIcon,
  MenuIcon,
  CloseIcon,
  HomeIcon,
  UserIcon,
  CodeIcon,
  GraduationCapIcon,
  BriefcaseIcon,
  FolderIcon,
  ResearchIcon,
  TrophyIcon,
  CertificateIcon,
  MailIcon,
  DownloadIcon,
} from "../../utils/icons.jsx";
import "./Navbar.css";

const NAV_ITEMS = [
  { id: "home", label: "Home", Icon: HomeIcon },
  { id: "about", label: "About", Icon: UserIcon },
  { id: "skills", label: "Skills", Icon: CodeIcon },
  { id: "education", label: "Education", Icon: GraduationCapIcon },
  { id: "experience", label: "Experience", Icon: BriefcaseIcon },
  { id: "projects", label: "Projects", Icon: FolderIcon },
  { id: "research", label: "Research", Icon: ResearchIcon },
  { id: "achievements", label: "Achievements", Icon: TrophyIcon },
  { id: "certificates", label: "Certificates", Icon: CertificateIcon },
  { id: "contact", label: "Contact", Icon: MailIcon },
];

// The mobile drawer + backdrop are rendered through this portal, straight
// into document.body. This is required, not cosmetic: the navbar uses
// backdrop-filter for its glass effect, and per the CSS spec, an element
// with backdrop-filter (like transform/filter/perspective) becomes the
// containing block for any position:fixed descendants. Without the portal,
// the drawer's "height: 100%" resolves against the ~66px navbar instead of
// the viewport, crushing the nav links into an invisible sliver.
function MobileDrawer({ open, onClose, activeId, onNavClick, theme, toggleTheme }) {
  const drawerRef = useRef(null);
  const firstLinkRef = useRef(null);

  useEffect(() => {
    if (!open) return;
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    firstLinkRef.current?.focus();

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        onClose();
        return;
      }
      if (e.key === "Tab" && drawerRef.current) {
        const focusable = drawerRef.current.querySelectorAll(
          'button, [href], input, [tabindex]:not([tabindex="-1"])'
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
      document.body.style.overflow = originalOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, onClose]);

  return createPortal(
    <>
      <div
        className={`drawer-backdrop ${open ? "open" : ""}`}
        onClick={onClose}
        aria-hidden={!open}
      />
      <aside
        ref={drawerRef}
        className={`mobile-drawer ${open ? "open" : ""}`}
        role="dialog"
        aria-modal="true"
        aria-label="Site navigation"
        aria-hidden={!open}
      >
        <div className="mobile-drawer-head">
          <span className="mono">
            {personalData.initials}
            <span className="dot">.</span>dev
          </span>
          <button className="close-btn" onClick={onClose} aria-label="Close menu">
            <CloseIcon />
          </button>
        </div>

        <nav className="mobile-drawer-links" aria-label="Primary mobile">
          {NAV_ITEMS.map((item, i) => (
            <button
              key={item.id}
              ref={i === 0 ? firstLinkRef : undefined}
              className={`mobile-drawer-link mono ${activeId === item.id ? "active" : ""}`}
              onClick={() => onNavClick(item.id)}
            >
              <item.Icon className="navbar-link-icon" aria-hidden="true" />
              <span>{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="mobile-drawer-foot">
          <a
            className="btn btn-primary mobile-resume-btn"
            href={asset(personalData.resume)}
            target="_blank"
            rel="noopener noreferrer"
          >
            <DownloadIcon /> Download Resume
          </a>
          <button className="theme-toggle mobile-theme-toggle" onClick={toggleTheme}>
            {theme === "dark" ? <SunIcon /> : <MoonIcon />}
            <span>{theme === "dark" ? "Light mode" : "Dark mode"}</span>
          </button>
        </div>
      </aside>
    </>,
    document.body
  );
}

export default function Navbar({ theme, toggleTheme }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const activeId = useActiveSection(NAV_ITEMS.map((n) => n.id));

  const linksRef = useRef(null);
  const [indicator, setIndicator] = useState({ left: 0, width: 0, opacity: 0 });

  useLayoutEffect(() => {
    const container = linksRef.current;
    if (!container) return;
    const activeEl = container.querySelector(`[data-sec="${activeId}"]`);
    if (!activeEl) {
      setIndicator((s) => ({ ...s, opacity: 0 }));
      return;
    }
    const containerRect = container.getBoundingClientRect();
    const rect = activeEl.getBoundingClientRect();
    setIndicator({ left: rect.left - containerRect.left, width: rect.width, opacity: 1 });
  }, [activeId]);

  useEffect(() => {
    const handleResize = () => {
      const container = linksRef.current;
      if (!container) return;
      const activeEl = container.querySelector(`[data-sec="${activeId}"]`);
      if (!activeEl) return;
      const containerRect = container.getBoundingClientRect();
      const rect = activeEl.getBoundingClientRect();
      setIndicator({ left: rect.left - containerRect.left, width: rect.width, opacity: 1 });
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [activeId]);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (id) => {
    setMobileOpen(false);
    scrollToSection(id);
  };

  return (
    <header className={`navbar ${scrolled ? "scrolled" : ""}`}>
      <div className="container navbar-inner">
        <button
          className="navbar-logo mono"
          onClick={() => handleNavClick("home")}
          aria-label="Go to top"
        >
          <span className="logo-mark">{personalData.initials}</span>
          <span className="logo-full">dev</span>
        </button>

        <nav className="navbar-links" aria-label="Primary" ref={linksRef}>
          <span
            className="nav-indicator"
            style={{
              transform: `translateX(${indicator.left}px)`,
              width: `${indicator.width}px`,
              opacity: indicator.opacity,
            }}
            aria-hidden="true"
          />
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              data-sec={item.id}
              className={`navbar-link mono ${activeId === item.id ? "active" : ""}`}
              onClick={() => handleNavClick(item.id)}
            >
              <item.Icon className="navbar-link-icon" aria-hidden="true" />
              <span>{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="navbar-actions">
          <a
            className="navbar-resume-btn mono"
            href={asset(personalData.resume)}
            target="_blank"
            rel="noopener noreferrer"
            title="View resume"
          >
            <DownloadIcon />
            <span>Resume</span>
          </a>
          <button
            className="theme-toggle"
            onClick={toggleTheme}
            aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
            title="Toggle theme"
          >
            {theme === "dark" ? <SunIcon /> : <MoonIcon />}
          </button>
          <button
            className="burger"
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
            aria-expanded={mobileOpen}
          >
            <MenuIcon />
          </button>
        </div>
      </div>

      <MobileDrawer
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        activeId={activeId}
        onNavClick={handleNavClick}
        theme={theme}
        toggleTheme={toggleTheme}
      />
    </header>
  );
}
