import { Link } from "react-router-dom";

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-bg" aria-hidden="true" />
      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="eyebrow">Algorithmic Awareness Platform</p>
          <h1>Does Social Media Use You, or Do You Use Social Media?</h1>
          <p>
            An interactive guide to algorithms, influence, and digital resistance for users who want
            to understand how feeds shape attention, beliefs, emotions, behaviour, and public opinion.
          </p>
          <div className="hero-actions">
            <Link className="button primary" to="/algorithms">
              Learn How Algorithms Work
            </Link>
            <Link className="button secondary" to="/shield">
              Explore the SHIELD Framework
            </Link>
          </div>
        </div>
        <div className="hero-panel" aria-label="Behavioural data signals">
          {["Like", "Pause", "Share", "Comment", "Watch time", "Scroll"].map((signal, index) => (
            <span key={signal} style={{ "--delay": `${index * 0.12}s` }}>
              {signal}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
