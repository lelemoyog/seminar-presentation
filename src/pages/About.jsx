import SectionTitle from "../components/SectionTitle.jsx";

export default function About() {
  return (
    <section className="page-section">
      <div className="container about-layout">
        <SectionTitle eyebrow="About" title="An academic public-awareness project">
          SHIELD is a final-year style awareness platform about social media, algorithmic influence,
          and digital resistance. It explains how recommender systems structure attention and gives users
          a practical framework for responding with reflection rather than reflex.
        </SectionTitle>
        <div className="about-panel">
          <h2>Project position</h2>
          <p>
            The site does not claim that platforms fully control users. Its argument is more precise:
            platforms structure visibility, reward engagement, personalise exposure, and build conditions
            where behaviour can be predicted and shaped.
          </p>
          <p>
            The purpose is sensitisation. By making algorithmic influence visible, users become better
            equipped to question recommendations, verify information, manage emotional triggers, and defend
            informational autonomy.
          </p>
        </div>
      </div>
    </section>
  );
}
