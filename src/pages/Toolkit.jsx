import SectionTitle from "../components/SectionTitle.jsx";
import { toolkitData } from "../data/toolkitData.js";

export default function Toolkit() {
  return (
    <section className="page-section">
      <div className="container">
        <SectionTitle eyebrow="Digital Resistance Toolkit" title="Practical habits for everyday autonomy">
          These methods turn algorithmic awareness into repeatable behaviour. They are small enough for
          daily use and strong enough to change the shape of a feed over time.
        </SectionTitle>
        <div className="card-grid three">
          {toolkitData.map((tool) => (
            <article className="toolkit-card" key={tool.title}>
              <h2>{tool.title}</h2>
              <p>{tool.body}</p>
              <ul className="pill-list">
                {tool.steps.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
