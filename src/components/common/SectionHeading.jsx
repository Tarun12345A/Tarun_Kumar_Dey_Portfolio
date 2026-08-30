import { useScrollReveal } from "../../hooks/useScrollReveal";

// `command` is a small terminal-flavored eyebrow line, e.g. "ls ~/projects".
export default function SectionHeading({ command, title }) {
  const [ref, isVisible] = useScrollReveal();
  return (
    <div ref={ref} className={`reveal ${isVisible ? "in" : ""}`}>
      <div className="sec-label">
        <span className="mono">{command}</span>
      </div>
      <h2 className="sec-title">{title}</h2>
    </div>
  );
}
