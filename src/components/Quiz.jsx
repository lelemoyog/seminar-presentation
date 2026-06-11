import { useMemo, useState } from "react";
import { quizQuestions } from "../data/quizQuestions.js";

function feedback(score) {
  if (score <= 2) return "Low awareness: begin with See It, Halt, and Inspect before reacting.";
  if (score <= 4) return "Moderate awareness: you understand the basics and can strengthen daily habits.";
  return "Strong digital resistance: you are reading the feed as a system, not just as content.";
}

export default function Quiz() {
  const [answers, setAnswers] = useState({});
  const complete = Object.keys(answers).length === quizQuestions.length;
  const score = useMemo(
    () => quizQuestions.reduce((total, question, index) => total + (answers[index] === question.answer ? 1 : 0), 0),
    [answers]
  );

  return (
    <section className="tool-panel" aria-labelledby="quiz-title">
      <div className="tool-heading">
        <span className="tool-number">01</span>
        <div>
          <h2 id="quiz-title">Algorithm Awareness Quiz</h2>
          <p>Test whether you can identify ranking, repetition, emotional engagement, and verification risks.</p>
        </div>
      </div>
      <div className="question-stack">
        {quizQuestions.map((question, index) => (
          <fieldset key={question.question} className="question-card">
            <legend>{question.question}</legend>
            {question.options.map((option, optionIndex) => (
              <label key={option}>
                <input
                  type="radio"
                  name={`question-${index}`}
                  checked={answers[index] === optionIndex}
                  onChange={() => setAnswers((current) => ({ ...current, [index]: optionIndex }))}
                />
                <span>{option}</span>
              </label>
            ))}
          </fieldset>
        ))}
      </div>
      <div className="result-box" aria-live="polite">
        <strong>{complete ? `${score}/${quizQuestions.length}` : `${Object.keys(answers).length}/${quizQuestions.length} answered`}</strong>
        <p>{complete ? feedback(score) : "Answer every question to receive your digital resistance level."}</p>
      </div>
    </section>
  );
}
