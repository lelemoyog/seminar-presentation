import SectionTitle from "../components/SectionTitle.jsx";
import InfoCard from "../components/InfoCard.jsx";
import FlowDiagram from "../components/FlowDiagram.jsx";

const actors = [
  ["Advertisers", "Optimise messages for attention, conversion, and measurable behavioural response."],
  ["Influencers", "Study platform rewards and adapt style, timing, emotion, and identity signals."],
  ["Political actors", "Frame issues for targeted audiences and repeat narratives through segmented campaigns."],
  ["Media organisations", "Package stories for visibility while competing in high-speed attention markets."],
  ["Interest groups", "Coordinate messages around specific values, fears, identities, or policy goals."],
  ["Platform owners", "Set ranking rules, interface defaults, monetisation incentives, and data access boundaries."],
];

const influenceSteps = [
  "Study the algorithm",
  "Create emotional or simplified content",
  "Algorithm amplifies high-engagement content",
  "Narrative spreads through repetition",
];

export default function Influence() {
  return (
    <section className="page-section">
      <div className="container">
        <SectionTitle eyebrow="How Influence Is Created" title="Actors design content for the system.">
          The algorithm itself is not the only issue. Different actors design messages that perform well
          inside algorithmic environments. They may not directly control the algorithm, but they design
          messages that fit what the algorithm rewards.
        </SectionTitle>
        <div className="actor-grid">
          {actors.map(([title, body]) => (
            <InfoCard key={title} icon="+" title={title}>
              {body}
            </InfoCard>
          ))}
        </div>
      </div>
      <div className="container section">
        <SectionTitle eyebrow="Influence Model" title="From content strategy to narrative power" align="center">
          Influence grows when persuasive content, platform incentives, and repetition reinforce one another.
        </SectionTitle>
        <FlowDiagram steps={influenceSteps} numbered />
      </div>
    </section>
  );
}
