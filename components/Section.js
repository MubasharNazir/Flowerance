export default function Heading({ eyebrow, title, children, center }) {
  return (
    <div className={`heading${center ? " center" : ""}`}>
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      <h2>{title}</h2>
      {children && <p className="lead">{children}</p>}
    </div>
  );
}
