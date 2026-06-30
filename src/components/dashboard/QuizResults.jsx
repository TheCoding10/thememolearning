import { UI_ICONS } from '../../data/constants.js';

export default function QuizResults({ score, total, xpEarned, passed, onRetry }) {
  const pct = Math.round((score / total) * 100);

  let emoji, msg;
  if (pct === 100)    { emoji = UI_ICONS.trophy; msg = "Perfect score! You've truly mastered this lesson."; }
  else if (pct >= 67) { emoji = UI_ICONS.party;  msg = 'Great work! You have a solid grasp of this topic.'; }
  else if (pct >= 50) { emoji = UI_ICONS.thumbsUp; msg = 'Good effort! Review the explanations to solidify your understanding.'; }
  else                { emoji = UI_ICONS.books;  msg = 'Keep going! Read the explanations carefully and try again to earn full XP.'; }

  const stars = pct === 100
    ? UI_ICONS.star.repeat(3)
    : pct >= 67
    ? UI_ICONS.star.repeat(2)
    : UI_ICONS.star;

  return (
    <div className="lp-complete-screen">
      <div className="lp-complete-emoji">{emoji}</div>
      <div className="lp-complete-stars">{stars}</div>
      <h3 className="lp-complete-title">{passed ? 'Lesson Complete!' : 'Nice Try!'}</h3>
      <div className="lp-complete-score-row">
        <span className="lp-complete-score">{score}/{total} correct</span>
        <span className="lp-complete-pct">{pct}%</span>
      </div>
      <div className={`lp-complete-xp${passed ? '' : ' lp-xp-dim'}`}>
        +{xpEarned} <span>XP earned</span>
      </div>
      <p className="lp-complete-msg">{msg}</p>
      <button className="lp-retry-btn" onClick={onRetry}>
        {UI_ICONS.retry} Try Again
      </button>
    </div>
  );
}
