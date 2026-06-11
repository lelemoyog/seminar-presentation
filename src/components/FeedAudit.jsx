import { useMemo, useState } from "react";

const checks = [
  "My feed often makes me angry.",
  "I see many posts from accounts I do not follow.",
  "I lose track of time while scrolling.",
  "I often believe stories before verifying them.",
  "I see the same opinions repeated.",
  "I interact with content that upsets me.",
  "I rarely use Not Interested or Hide.",
];

function auditResult(count) {
  if (count >= 5) return "Your feed may be shaping your perception strongly.";
  if (count >= 3) return "Your feed has moderate influence.";
  return "You are actively managing your digital environment.";
}

export default function FeedAudit() {
  const [selected, setSelected] = useState([]);
  const result = useMemo(() => auditResult(selected.length), [selected]);

  function toggle(item) {
    setSelected((current) => (current.includes(item) ? current.filter((value) => value !== item) : [...current, item]));
  }

  return (
    <section className="tool-panel" aria-labelledby="audit-title">
      <div className="tool-heading">
        <span className="tool-number">02</span>
        <div>
          <h2 id="audit-title">Feed Audit Checklist</h2>
          <p>Identify whether your feed is narrowing attention, intensifying emotion, or repeating one worldview.</p>
        </div>
      </div>
      <div className="checkbox-grid">
        {checks.map((item) => (
          <label key={item} className="checkbox-card">
            <input type="checkbox" checked={selected.includes(item)} onChange={() => toggle(item)} />
            <span>{item}</span>
          </label>
        ))}
      </div>
      <div className="result-box" aria-live="polite">
        <strong>{selected.length} signals selected</strong>
        <p>{result}</p>
      </div>
    </section>
  );
}
