import { useState } from 'react';
import { UI_ICONS } from '../../data/constants.js';

export default function QuizView({ quiz, quizIdx, onAnswer }) {
  const [answered, setAnswered] = useState(false);
  const [selectedIdx, setSelectedIdx] = useState(null);

  const q = quiz[quizIdx];
  const pct = Math.round((quizIdx / quiz.length) * 100);
  const isLast = quizIdx === quiz.length - 1;

  function handleSelect(optIdx) {
    if (answered) return;
    setAnswered(true);
    setSelectedIdx(optIdx);
  }

  function handleNext() {
    const correct = selectedIdx === q.correct;
    setAnswered(false);
    setSelectedIdx(null);
    onAnswer(correct);
  }

  // Reset local state when quizIdx changes
  if (!answered && selectedIdx !== null) {
    setSelectedIdx(null);
  }

  const isCorrect = answered && selectedIdx === q.correct;

  return (
    <>
      <div className="lp-qz-top">
        <div className="lp-qz-counter">{quizIdx + 1} <span>/ {quiz.length}</span></div>
        <div className="lp-qz-prog-track">
          <div className="lp-qz-prog-fill" style={{ width: `${pct}%` }}></div>
        </div>
      </div>
      <div className="lp-qz-label">Question {quizIdx + 1}</div>
      <div className="lp-qz-question">{q.q}</div>
      <div className="lp-qz-options">
        {q.options.map((opt, i) => (
          <button
            key={i}
            className={`lp-qz-opt${answered && i === q.correct ? ' lp-qz-correct' : ''}${answered && i === selectedIdx && i !== q.correct ? ' lp-qz-wrong' : ''}`}
            disabled={answered}
            onClick={() => handleSelect(i)}
          >
            {opt}
          </button>
        ))}
      </div>
      {answered && (
        <div className="lp-qz-feedback">
          <div className={`lp-qz-result-tag ${isCorrect ? 'tag-correct' : 'tag-wrong'}`}>
            {isCorrect
              ? `${UI_ICONS.checkCircle} Correct!`
              : `${UI_ICONS.cross} Not quite - the answer is: ${q.options[q.correct]}`}
          </div>
          <p className="lp-qz-explain">{q.explanation}</p>
        </div>
      )}
      {answered && (
        <div className="lp-footer" style={{ padding: '0', marginTop: '1rem' }}>
          <button
            className="btn btn-primary btn-full btn-lg"
            style={{ background: isCorrect ? 'var(--emerald-600)' : 'var(--rose-500)' }}
            onClick={handleNext}
          >
            {isLast ? `See Results ${UI_ICONS.arrowRight}` : `Next Question ${UI_ICONS.arrowRight}`}
          </button>
        </div>
      )}
      {!answered && (
        <div className="lp-footer" style={{ padding: '0', marginTop: '1rem' }}>
          <button className="btn btn-primary btn-full btn-lg" disabled>
            Choose an answer above
          </button>
        </div>
      )}
    </>
  );
}
