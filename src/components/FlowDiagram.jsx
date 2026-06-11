export default function FlowDiagram({ steps, numbered = false }) {
  return (
    <ol className={`flow-diagram ${numbered ? "numbered" : ""}`} aria-label="Process flow">
      {steps.map((step, index) => (
        <li key={step}>
          <span>{numbered ? index + 1 : "->"}</span>
          <strong>{step}</strong>
        </li>
      ))}
    </ol>
  );
}
