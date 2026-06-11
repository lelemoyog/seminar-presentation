import { useState } from "react";

export default function ShieldCard({ item, defaultOpen = false }) {
  const [open, setOpen] = useState(defaultOpen);
  const contentId = `shield-${item.letter}`;

  return (
    <article className={`shield-card ${open ? "open" : ""}`}>
      <button type="button" onClick={() => setOpen((value) => !value)} aria-expanded={open} aria-controls={contentId}>
        <span className="shield-letter">{item.letter}</span>
        <span>
          <strong>{item.title}</strong>
          <small>{item.subtitle}</small>
        </span>
        <span className="expand-symbol" aria-hidden="true">
          {open ? "-" : "+"}
        </span>
      </button>
      <div id={contentId} className="shield-content" hidden={!open}>
        <p>{item.meaning}</p>
        <blockquote>{item.question}</blockquote>
        <ul className="check-list">
          {item.actions.map((action) => (
            <li key={action}>{action}</li>
          ))}
        </ul>
      </div>
    </article>
  );
}
