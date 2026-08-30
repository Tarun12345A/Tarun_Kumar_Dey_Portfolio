export default function Card({ children, className = "", as: As = "div", ...rest }) {
  return (
    <As className={`card ${className}`} {...rest}>
      {children}
    </As>
  );
}
