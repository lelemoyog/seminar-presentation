import Hero from "../components/Hero.jsx";
import SectionTitle from "../components/SectionTitle.jsx";
import FlowDiagram from "../components/FlowDiagram.jsx";
import InfoCard from "../components/InfoCard.jsx";

const homeFlow = [
  "User interacts",
  "Data is collected",
  "Algorithm analyses",
  "Content is ranked",
  "Personalised feed appears",
  "User reacts again",
];

export default function Home() {
  return (
    <>
      <Hero />
      <section className="section">
        <div className="container split-layout">
          <SectionTitle eyebrow="Core Message" title="Every action becomes behavioural data.">
            Every like, share, pause, comment, watch time, and scroll becomes a signal. Social media
            platforms do not fully control users, but they structure choices, influence attention,
            amplify selected narratives, and create conditions where behaviour can be predicted and shaped.
          </SectionTitle>
          <InfoCard icon="!" kicker="Key Claim" title="A filtered reality">
            What you see online is not a shared reality. It is a filtered version of reality, personalised
            through ranking systems that learn from behaviour.
          </InfoCard>
        </div>
      </section>
      <section className="section tinted">
        <div className="container">
          <SectionTitle eyebrow="Attention Loop" title="From interaction to influence" align="center">
            The feed is a cycle: behaviour trains ranking, ranking changes exposure, and exposure shapes future behaviour.
          </SectionTitle>
          <FlowDiagram steps={homeFlow} />
        </div>
      </section>
    </>
  );
}
