// Reusable button/link. Renders an <a> when `href` is given, otherwise a <button>.
export default function Button({
  href,
  onClick,
  variant = "ghost", // "primary" | "ghost"
  type = "button",
  disabled = false,
  target,
  rel,
  children,
  ...rest
}) {
  const className = `btn ${variant === "primary" ? "btn-primary" : "btn-ghost"}`;

  if (href) {
    return (
      <a className={className} href={href} target={target} rel={rel} {...rest}>
        {children}
      </a>
    );
  }

  return (
    <button
      className={className}
      onClick={onClick}
      type={type}
      disabled={disabled}
      {...rest}
    >
      {children}
    </button>
  );
}
