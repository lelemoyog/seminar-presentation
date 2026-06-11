import SectionTitle from "../components/SectionTitle.jsx";
import ShieldCard from "../components/ShieldCard.jsx";
import { shieldData } from "../data/shieldData.js";

export default function Shield() {
  return (
    <section className="page-section">
      <div className="container">
        <SectionTitle eyebrow="Practical Framework" title="The SHIELD Framework">
          A framework for digital resistance and algorithmic awareness. It helps users recognise,
          interrupt, and resist algorithmic influence while reclaiming control over their digital environments.
        </SectionTitle>
        <div className="shield-intro">
          <p>
            The SHIELD Framework equips users with practical and reflective tools for reclaiming control
            over digital behaviours and informational experiences. Expand each letter to build a resistance habit.
          </p>
        </div>
        <div className="shield-grid">
          {shieldData.map((item, index) => (
            <ShieldCard key={item.letter} item={item} defaultOpen={index === 0} />
          ))}
        </div>
      </div>
    </section>
  );
}
