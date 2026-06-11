import SectionTitle from "../components/SectionTitle.jsx";
import FlowDiagram from "../components/FlowDiagram.jsx";
import { caseStudyData, evidenceCards } from "../data/caseStudyData.js";

export default function CaseStudy() {
  return (
    <section className="page-section">
      <div className="container">
        <SectionTitle eyebrow="Case Study" title="Cambridge Analytica: From Data to Influence">
          The case shows how user data, algorithmic profiling, and targeted influence can combine to
          shape information exposure, perception, and public decision-making.
        </SectionTitle>
        <FlowDiagram steps={["User Data", "Algorithmic Profiling", "Targeted Influence"]} />
      </div>
      <div className="container section split-layout">
        <div>
          <p className="eyebrow">What Happened</p>
          <h2>Personal data became a political targeting resource.</h2>
          <p>
            User data was harvested through app permissions, converted into behavioural and psychographic
            inferences, and used to target political messages. The core democratic concern was not only
            privacy loss, but the ability to pre-filter political reality for different people.
          </p>
          <p>
            Psychographic profiling attempted to classify users by traits and vulnerabilities. Micro-targeted
            messages could then speak to specific fears, identities, frustrations, and motivations.
          </p>
        </div>
        <div className="timeline">
          {caseStudyData.map((event) => (
            <article key={event.year}>
              <span>{event.year}</span>
              <h3>{event.title}</h3>
              <p>{event.body}</p>
            </article>
          ))}
        </div>
      </div>
      <div className="container section">
        <SectionTitle eyebrow="Evidence" title="What the case proves" align="center">
          Cambridge Analytica remains important because it connected data extraction, predictive targeting,
          platform visibility, and political persuasion in one public controversy.
        </SectionTitle>
        <div className="card-grid three">
          {evidenceCards.map((card) => (
            <article className="evidence-card" key={card.title}>
              <h3>{card.title}</h3>
              <ul className="check-list">
                {card.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
        <div className="callout wide">
          <h2>
            Algorithms are not merely content-delivery tools. They can become mechanisms of behavioural
            influence capable of shaping information exposure, perception, and public decision-making.
          </h2>
        </div>
      </div>
    </section>
  );
}
