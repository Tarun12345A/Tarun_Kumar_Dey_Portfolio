import { useEffect, useRef } from "react";
import { CloseIcon } from "../../utils/icons.jsx";
import "./Lightbox.css";

// Reusable accessible lightbox for viewing a single image larger.
// - Escape closes it
// - Click on the backdrop closes it
// - Focus moves to the close button on open, and is trapped inside while open
// - Background scroll is locked while open
export default function Lightbox({ src, alt, onClose }) {
  const closeBtnRef = useRef(null);
  const panelRef = useRef(null);

  useEffect(() => {
    if (!src) return;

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
  }, [src, onClose]);

  if (!src) return null;

  return (
    <div
      className="lightbox-backdrop"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={alt || "Image preview"}
    >
      <div className="lightbox-panel" ref={panelRef} onClick={(e) => e.stopPropagation()}>
        <button
          ref={closeBtnRef}
          className="lightbox-close"
          onClick={onClose}
          aria-label="Close image preview"
        >
          <CloseIcon />
        </button>
        <img src={src} alt={alt || ""} className="lightbox-image" />
      </div>
    </div>
  );
}
