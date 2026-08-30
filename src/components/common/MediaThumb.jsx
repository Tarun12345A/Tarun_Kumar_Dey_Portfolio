import { useState } from "react";
import { ImageOffIcon } from "../../utils/icons.jsx";
import "./MediaThumb.css";

// Displays an image with a fixed aspect ratio, lazy loading, and a graceful
// fallback (icon + label) when no image is supplied or it fails to load.
// If `onExpand` is passed, the thumb becomes clickable to open a lightbox.
export default function MediaThumb({ src, alt, label, onExpand, ratio = "16/9" }) {
  const [failed, setFailed] = useState(false);
  const showImage = !!src && !failed;
  const clickable = showImage && typeof onExpand === "function";

  const content = showImage ? (
    <img
      src={src}
      alt={alt || label || ""}
      loading="lazy"
      onError={() => setFailed(true)}
      className="media-thumb-img"
    />
  ) : (
    <div className="media-thumb-fallback">
      <ImageOffIcon />
      {label && <span className="mono">{label}</span>}
    </div>
  );

  if (clickable) {
    return (
      <button
        type="button"
        className="media-thumb media-thumb-btn"
        style={{ aspectRatio: ratio }}
        onClick={() => onExpand(src, alt)}
        aria-label={`View larger image: ${alt || label || "preview"}`}
      >
        {content}
      </button>
    );
  }

  return (
    <div className="media-thumb" style={{ aspectRatio: ratio }}>
      {content}
    </div>
  );
}
