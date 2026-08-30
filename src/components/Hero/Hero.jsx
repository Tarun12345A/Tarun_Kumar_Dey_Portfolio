import { useEffect, useRef, useState } from "react";
import { personalData } from "../../data/personalData";
import { socialLinks } from "../../data/socialLinks";
import Button from "../common/Button";
import { IconByKey, DownloadIcon, ExternalLinkIcon } from "../../utils/icons.jsx";
import { scrollToSection } from "../../utils/scrollTo";
import { asset } from "../../utils/assetPath";
import "./Hero.css";

// Rotating/typing headline effect, cycling through personalData.rotatingTitles.
function useTypingEffect(words, typingSpeed = 65, pauseTime = 1400) {
  const [text, setText] = useState("");
  const [wordIndex, setWordIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) {
      setText(words[0] || "");
      return;
    }

    const current = words[wordIndex % words.length];
    let timeout;

    if (!deleting && text.length < current.length) {
      timeout = setTimeout(() => setText(current.slice(0, text.length + 1)), typingSpeed);
    } else if (!deleting && text.length === current.length) {
      timeout = setTimeout(() => setDeleting(true), pauseTime);
    } else if (deleting && text.length > 0) {
      timeout = setTimeout(() => setText(current.slice(0, text.length - 1)), typingSpeed / 2);
    } else if (deleting && text.length === 0) {
      setDeleting(false);
      setWordIndex((i) => (i + 1) % words.length);
    }

    return () => clearTimeout(timeout);
  }, [text, deleting, wordIndex, words, typingSpeed, pauseTime]);

  return text;
}

// Animated node-graph visualization in the hero, echoing the routing/graph
// theory research project — a genuine "signature" visual tied to real content.
function GraphVisual() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    let W, H;
    const DPR = Math.min(window.devicePixelRatio || 1, 2);
    let raf;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    function resize() {
      const rect = canvas.getBoundingClientRect();
      W = rect.width;
      H = 260;
      canvas.width = W * DPR;
      canvas.height = H * DPR;
      ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    }

    const labels = ["Java", "Python", "SQL", "REST API", "React", "Git", "JSP", "DSA", "Node.js"];
    const nodes = labels.map((_, i) => {
      const angle = (i / labels.length) * Math.PI * 2;
      // Seed positions in a loose ring around the center so the hub-and-spoke
      // shape reads clearly before the gentle drift animation kicks in.
      const radius = 0.32;
      return {
        x: 0.5 + Math.cos(angle) * radius + (Math.random() - 0.5) * 0.06,
        y: 0.5 + Math.sin(angle) * radius * 0.85 + (Math.random() - 0.5) * 0.06,
        vx: (Math.random() - 0.5) * 0.0005,
        vy: (Math.random() - 0.5) * 0.0005,
      };
    });

    const hub = { x: 0.5, y: 0.5 };
    // Every skill routes back to the hub — a small personal "logo" node —
    // rather than a generic random-looking tech graph.
    const highlightIdx = [0, 3]; // Java and REST API called out as the amber path

    resize();
    window.addEventListener("resize", resize);

    const styles = getComputedStyle(document.documentElement);
    function colors() {
      return {
        amber: styles.getPropertyValue("--amber").trim(),
        teal: styles.getPropertyValue("--teal").trim(),
        line: styles.getPropertyValue("--line").trim(),
        muted: styles.getPropertyValue("--muted").trim(),
        bg: styles.getPropertyValue("--bg").trim(),
      };
    }

    let pulse = 0;

    function draw() {
      const c = colors();
      if (!reduceMotion) {
        nodes.forEach((n) => {
          n.x += n.vx;
          n.y += n.vy;
          if (n.x < 0.08 || n.x > 0.92) n.vx *= -1;
          if (n.y < 0.14 || n.y > 0.86) n.vy *= -1;
        });
        pulse += 0.02;
      }
      ctx.clearRect(0, 0, W, H);

      const hubX = hub.x * W;
      const hubY = hub.y * H;

      nodes.forEach((n, i) => {
        const isHighlight = highlightIdx.includes(i);
        ctx.beginPath();
        ctx.moveTo(hubX, hubY);
        ctx.lineTo(n.x * W, n.y * H);
        ctx.strokeStyle = isHighlight ? c.amber : c.line;
        ctx.lineWidth = isHighlight ? 2 : 1;
        ctx.stroke();
      });

      nodes.forEach((n, i) => {
        const isHighlight = highlightIdx.includes(i);
        const x = n.x * W,
          y = n.y * H;
        ctx.beginPath();
        ctx.arc(x, y, isHighlight ? 5.5 : 4, 0, Math.PI * 2);
        ctx.fillStyle = isHighlight ? c.amber : c.teal;
        ctx.fill();

        ctx.font = "10px JetBrains Mono, monospace";
        ctx.fillStyle = isHighlight ? c.amber : c.muted;
        ctx.textAlign = x > W * 0.75 ? "right" : "left";
        ctx.fillText(labels[i], x > W * 0.75 ? x - 9 : x + 9, y + 3);
      });

      // Central hub: a small personal "logo" mark, gently pulsing, that
      // every skill node routes back to — the graph's branded anchor point.
      const glow = reduceMotion ? 0 : Math.sin(pulse) * 2;
      ctx.beginPath();
      ctx.arc(hubX, hubY, 15 + glow, 0, Math.PI * 2);
      ctx.strokeStyle = c.amber;
      ctx.globalAlpha = 0.35;
      ctx.lineWidth = 1.5;
      ctx.stroke();
      ctx.globalAlpha = 1;

      const grad = ctx.createLinearGradient(hubX - 11, hubY - 11, hubX + 11, hubY + 11);
      grad.addColorStop(0, c.amber);
      grad.addColorStop(1, c.teal);
      ctx.beginPath();
      ctx.roundRect ? ctx.roundRect(hubX - 11, hubY - 11, 22, 22, 6) : ctx.rect(hubX - 11, hubY - 11, 22, 22);
      ctx.fillStyle = grad;
      ctx.fill();

      ctx.font = "bold 9px JetBrains Mono, monospace";
      ctx.fillStyle = c.bg;
      ctx.textAlign = "center";
      ctx.fillText("TD", hubX, hubY + 3);

      raf = requestAnimationFrame(draw);
    }
    raf = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <div className="hero-visual">
      <div className="vis-head mono">
        <span>graph_routing.viz</span>
        <div className="traffic">
          <span></span>
          <span></span>
          <span></span>
        </div>
      </div>
      <canvas ref={canvasRef} className="hero-canvas" />
      <div className="vis-caption mono">
        Every skill routes back to one hub — the same shortest-path logic behind
        my evacuation-modeling research.
      </div>
    </div>
  );
}

const CORE_TECH = ["Java", "React", "Python", "SQL", "REST APIs"];

export default function Hero() {
  const typedText = useTypingEffect(personalData.rotatingTitles);
  const [imgFailed, setImgFailed] = useState(false);
  const showImage = !!personalData.profileImage && !imgFailed;

  // Reserve enough width for the longest rotating title up front, so the
  // typing/deleting animation never shifts the CTA buttons or layout below
  // it as shorter and longer words cycle through.
  const longestTitleLen = Math.max(...personalData.rotatingTitles.map((t) => t.length));
  const typedMinWidth = `min(${longestTitleLen + 1}ch, 100%)`;

  return (
    <section id="home" className="hero">
      <div className="container hero-inner">
        <div className="hero-content">
          <div className="hero-eyebrow mono">
            {personalData.availability}
            <span className="cursor" />
          </div>

          <div className="hero-avatar">
            <div className="hero-avatar-inner">
              {showImage ? (
                <img
                  src={asset(personalData.profileImage)}
                  alt={`Portrait of ${personalData.name}`}
                  onError={() => setImgFailed(true)}
                />
              ) : (
                <span aria-hidden="true">{personalData.initials}</span>
              )}
            </div>
            <span className="hero-status-dot" title="Open to opportunities" aria-hidden="true" />
          </div>

          <h1 className="hero-title">
            Hi, I&apos;m <span className="accent">{personalData.name}</span>
          </h1>
          <p className="hero-typed mono" aria-live="polite" style={{ minWidth: typedMinWidth }}>
            {typedText}
            <span className="type-cursor" aria-hidden="true" />
          </p>
          <p className="hero-lede">{personalData.shortIntro}</p>

          <div className="hero-tech-row" aria-label="Core technologies">
            {CORE_TECH.map((tech) => (
              <span key={tech} className="hero-tech-chip mono">
                {tech}
              </span>
            ))}
          </div>

          <div className="hero-ctas">
            <Button href={asset(personalData.resume)} target="_blank" rel="noopener noreferrer">
              <ExternalLinkIcon /> View Resume
            </Button>
            <Button
              href={asset(personalData.resume)}
              download="Tarun_Kumar_Dey_Resume.pdf"
              rel="noopener noreferrer"
            >
              <DownloadIcon /> Download
            </Button>
            <Button variant="primary" onClick={() => scrollToSection("projects")}>
              View Projects
            </Button>
            <Button onClick={() => scrollToSection("contact")}>Contact Me</Button>
          </div>

          <div className="hero-socials">
            {socialLinks.map((link) => (
              <a
                key={link.id}
                href={link.url}
                target={link.url.startsWith("http") ? "_blank" : undefined}
                rel="noopener noreferrer"
                aria-label={link.label}
                title={link.label}
                className="hero-social-link"
              >
                <IconByKey name={link.icon} />
              </a>
            ))}
          </div>

          <div className="hero-stats">
            {personalData.quickStats.map((stat) => (
              <div key={stat.label}>
                <span className="stat-num">{stat.value}</span>
                <span className="stat-label mono">{stat.label.toUpperCase()}</span>
              </div>
            ))}
          </div>
        </div>

        <GraphVisual />
      </div>
    </section>
  );
}
