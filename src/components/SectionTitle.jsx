export default function SectionTitle({ eyebrow, title, children, align = "left" }) {
  return (
    <div className={`section-title ${align === "center" ? "center" : ""}`}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h1>{title}</h1>
      {children && <p>{children}</p>}
    </div>
  );
}
