import SectionTitle from "../components/SectionTitle.jsx";
import { resourcesData } from "../data/resourcesData.js";

export default function Resources() {
  return (
    <section className="page-section">
      <div className="container">
        <SectionTitle eyebrow="Resources" title="References for deeper research">
          A starting bibliography for academic theory, investigative reporting, digital literacy, and
          platform transparency research.
        </SectionTitle>
        <div className="resource-grid">
          {resourcesData.map((group) => (
            <article className="resource-card" key={group.category}>
              <h2>{group.category}</h2>
              <ul>
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
