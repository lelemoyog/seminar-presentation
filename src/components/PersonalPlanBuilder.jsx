import { useState } from "react";

const actions = [
  "Disable autoplay",
  "Turn off non-essential notifications",
  "Use chronological feeds",
  "Verify before sharing",
  "Reduce outrage engagement",
  "Follow diverse sources",
  "Set app time limits",
  "Read long-form sources weekly",
];

export default function PersonalPlanBuilder() {
  const [selected, setSelected] = useState(["Verify before sharing", "Reduce outrage engagement"]);

  function toggle(action) {
    setSelected((current) =>
      current.includes(action) ? current.filter((item) => item !== action) : [...current, action]
    );
  }

  return (
    <section className="tool-panel" aria-labelledby="plan-title">
      <div className="tool-heading">
        <span className="tool-number">03</span>
        <div>
          <h2 id="plan-title">Personal SHIELD Plan</h2>
          <p>Select practical resistance actions and generate a clear plan for the next seven days.</p>
        </div>
      </div>
      <div className="checkbox-grid">
        {actions.map((action) => (
          <label key={action} className="checkbox-card">
            <input type="checkbox" checked={selected.includes(action)} onChange={() => toggle(action)} />
            <span>{action}</span>
          </label>
        ))}
      </div>
      <div className="plan-output" aria-live="polite">
        <h3>Your seven-day action plan</h3>
        {selected.length ? (
          <ol>
            {selected.map((action) => (
              <li key={action}>{action} and review whether the change reduces automatic engagement.</li>
            ))}
          </ol>
        ) : (
          <p>Select at least one action to build a plan.</p>
        )}
      </div>
    </section>
  );
}
