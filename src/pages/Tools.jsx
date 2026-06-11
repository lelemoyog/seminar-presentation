import SectionTitle from "../components/SectionTitle.jsx";
import Quiz from "../components/Quiz.jsx";
import FeedAudit from "../components/FeedAudit.jsx";
import PersonalPlanBuilder from "../components/PersonalPlanBuilder.jsx";

export default function Tools() {
  return (
    <section className="page-section">
      <div className="container">
        <SectionTitle eyebrow="Interactive Tools" title="Measure the feed before it measures you.">
          Use these frontend-only tools to test awareness, audit feed influence, and build a personal
          SHIELD action plan. No data leaves your browser.
        </SectionTitle>
        <div className="tool-stack">
          <Quiz />
          <FeedAudit />
          <PersonalPlanBuilder />
        </div>
      </div>
    </section>
  );
}
