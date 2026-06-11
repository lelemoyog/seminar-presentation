import SectionTitle from "../components/SectionTitle.jsx";
import { theoryData } from "../data/theoryData.js";

export default function Theories() {
  return (
    <section className="page-section">
      <div className="container">
        <SectionTitle eyebrow="Theories" title="Academic lenses for algorithmic influence">
          These theories help explain why algorithmic influence is not random. It is computationally
          structured, continuously optimised, and systemically reinforced.
        </SectionTitle>
        <div className="theory-grid">
          {theoryData.map((theory) => (
            <article className="theory-card" key={theory.title}>
              <span>{theory.tag}</span>
              <h2>{theory.title}</h2>
              <p>{theory.body}</p>
            </article>
          ))}
        </div>
        <div className="callout wide">
          <p className="eyebrow">Strong Statement</p>
          <h2>
            Influence on social media is not random. It is computationally structured, continuously
            optimised, and systemically reinforced.
          </h2>
        </div>
      </div>
    </section>
  );
}
