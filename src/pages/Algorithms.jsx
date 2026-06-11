import SectionTitle from "../components/SectionTitle.jsx";
import InfoCard from "../components/InfoCard.jsx";
import FlowDiagram from "../components/FlowDiagram.jsx";

const concepts = [
  ["Visibility", "Algorithmic visibility decides which posts are easy to see and which remain hidden below the surface."],
  ["Ranking", "Engagement ranking predicts which content is most likely to hold attention and places it higher."],
  ["Personalisation", "Personalisation changes the feed for each user based on behaviour, interests, location, and inferred preferences."],
  ["Profiling", "Predictive profiling estimates what a user may click, watch, believe, buy, or share next."],
  ["Feedback", "Feedback loops strengthen patterns when the user repeatedly reacts to similar topics or emotions."],
  ["Filter Bubbles", "Filter bubbles occur when repeated personalisation narrows exposure to competing information."],
  ["Amplification", "Emotional amplification pushes content that creates strong reactions, especially anger, fear, shock, or belonging."],
];

const process = [
  "User behaviour is tracked",
  "Data is converted into signals",
  "The platform predicts attention",
  "Content is ranked",
  "A personalised feed appears",
  "The user reacts again",
];

export default function Algorithms() {
  return (
    <section className="page-section">
      <div className="container">
        <SectionTitle eyebrow="How Algorithms Work" title="A feed is a prediction machine.">
          Social media algorithms rank content by estimating what will keep a user engaged. The result is not
          neutral chronology; it is a personalised information environment shaped by prediction and optimisation.
        </SectionTitle>
        <div className="card-grid three">
          {concepts.map(([title, body], index) => (
            <InfoCard key={title} icon={String(index + 1).padStart(2, "0")} title={title}>
              {body}
            </InfoCard>
          ))}
        </div>
      </div>
      <div className="container section">
        <SectionTitle eyebrow="Process" title="The ranking loop" align="center">
          The system keeps learning because every response becomes another data point.
        </SectionTitle>
        <FlowDiagram steps={process} numbered />
      </div>
      <div className="container">
        <div className="callout wide">
          <p className="eyebrow">Engagement = Visibility</p>
          <h2>Content that creates strong emotional reactions often gets more visibility.</h2>
          <p>
            This does not mean every viral post is false. It means visibility can be driven by predicted
            engagement rather than public importance, factual quality, or civic value.
          </p>
        </div>
      </div>
    </section>
  );
}
