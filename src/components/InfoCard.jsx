export default function InfoCard({ kicker, title, children, icon = "+" }) {
  return (
    <article className="info-card">
      <div className="card-icon" aria-hidden="true">
        {icon}
      </div>
      <div>
        {kicker && <p className="card-kicker">{kicker}</p>}
        <h3>{title}</h3>
        <p>{children}</p>
      </div>
    </article>
  );
}
