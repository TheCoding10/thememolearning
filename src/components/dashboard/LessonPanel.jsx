import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../../context/AppContext.jsx';
import { UI_ICONS } from '../../data/constants.js';
import QuizView from './QuizView.jsx';
import QuizResults from './QuizResults.jsx';

function getSubjectGrad(subject) {
  const map = {
    math: 'var(--grad-math)', physics: 'var(--grad-physics)',
    cs: 'var(--grad-cs)', finance: 'var(--grad-finance)'
  };
  return map[subject] || 'var(--grad-primary)';
}

export default function LessonPanel() {
  const navigate = useNavigate();
  const { state, closeLessonPanel, completeNode } = useAppContext();
  const { activeLessonNode, activeSubject, subjectData } = state;

  const [view, setView] = useState('overview'); // 'overview' | 'quiz' | 'results'
  const [quizIdx, setQuizIdx] = useState(0);
  const [quizScore, setQuizScore] = useState(0);

  useEffect(() => {
    if (activeLessonNode) {
      setView('overview');
      setQuizIdx(0);
      setQuizScore(0);
    }
  }, [activeLessonNode]);

  useEffect(() => {
    if (activeLessonNode) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [activeLessonNode]);

  if (!activeLessonNode) return null;

  const node = activeLessonNode;
  const grad = getSubjectGrad(activeSubject);

  // External lesson redirect
  if (node.externalLesson) {
    const handleExternalStart = () => {
      // Save active subject before navigating
      try {
        const raw = localStorage.getItem('memolearning_progress_v1');
        const data = raw ? JSON.parse(raw) : { subjects: {} };
        data.activeSubject = activeSubject;
        localStorage.setItem('memolearning_progress_v1', JSON.stringify(data));
      } catch (_) {}
      closeLessonPanel();
      navigate(node.externalLesson.src);
    };

    return (
      <div className="lesson-panel-overlay external-open open" onClick={e => { if (e.target === e.currentTarget) closeLessonPanel(); }}>
        <div className="lesson-panel lesson-panel-embed">
          <div className="lp-header">
            <span className="lp-title">{node.externalLesson.title}</span>
            <div className="lp-close" onClick={closeLessonPanel}>✕</div>
          </div>
          <div className="lp-body">
            <div className="lp-embed-shell">
              <div className="lp-embed-bar">
                <div>
                  <div className="lp-embed-kicker">External Lesson</div>
                  <div className="lp-embed-title">{node.externalLesson.title}</div>
                </div>
              </div>
              <div className="lp-embed-note">Click below to open this interactive lesson.</div>
            </div>
          </div>
          <div className="lp-footer">
            <button className="btn btn-primary btn-full btn-lg" onClick={handleExternalStart}>
              Open Lesson →
            </button>
          </div>
        </div>
      </div>
    );
  }

  const LESSON_PAGE_ROUTES = {
    'Linear Functions': '/courses/math/algebra-1/linear-functions',
  };

  function handleStartLesson() {
    const dedicatedRoute = LESSON_PAGE_ROUTES[node.name];
    if (dedicatedRoute) {
      closeLessonPanel();
      navigate(dedicatedRoute);
      return;
    }
    setQuizIdx(0);
    setQuizScore(0);
    setView('quiz');
  }

  function handleAnswer(correct) {
    const newScore = quizScore + (correct ? 1 : 0);
    setQuizScore(newScore);
    const isLast = quizIdx === node.quiz.length - 1;
    if (isLast) {
      const total = node.quiz.length;
      const pct = Math.round((newScore / total) * 100);
      const xpEarned = Math.round(node.xp * (0.5 + 0.5 * (newScore / total)));
      const passed = pct >= 50;
      if (passed) {
        const nodeIndex = subjectData[activeSubject].nodes.indexOf(node);
        if (nodeIndex >= 0) completeNode(activeSubject, nodeIndex, xpEarned);
      }
      setView({ type: 'results', score: newScore, total, xpEarned, passed });
    } else {
      setQuizIdx(quizIdx + 1);
    }
  }

  return (
    <div
      className="lesson-panel-overlay open"
      id="lessonPanelOverlay"
      onClick={e => { if (e.target === e.currentTarget) closeLessonPanel(); }}
    >
      <div className="lesson-panel" id="lessonPanel">
        <div className="lp-header">
          <span className="lp-title">{node.name.replace(/&amp;/g, '&')}</span>
          <div className="lp-close" onClick={closeLessonPanel}>✕</div>
        </div>

        <div className="lp-body" id="lpBody">
          {view === 'overview' && (
            <>
              <div className="lp-icon" style={{ background: grad }}>
                {node.state === 'done' ? UI_ICONS.checkCircle : node.icon}
              </div>
              <div className="lp-lesson-title">{node.name}</div>
              <p className="lp-lesson-desc">{node.desc}</p>
              <div className="lp-stats">
                <div className="lp-stat-card">
                  <div className="lp-stat-val">+{node.xp}</div>
                  <div className="lp-stat-lbl">XP Reward</div>
                </div>
                <div className="lp-stat-card">
                  <div className="lp-stat-val">{node.q}</div>
                  <div className="lp-stat-lbl">Questions</div>
                </div>
              </div>
              <div className="lp-topics">
                <h4>Topics Covered</h4>
                {node.topics.map((t, i) => (
                  <div key={i} className="lp-topic-item">
                    <span className={node.topicsDone[i] ? 'lp-topic-check' : 'lp-topic-lock'}>
                      {node.topicsDone[i] ? UI_ICONS.check : UI_ICONS.openCircle}
                    </span>
                    {t.replace(/&amp;/g, '&')}
                  </div>
                ))}
              </div>
            </>
          )}

          {view === 'quiz' && (
            <QuizView
              quiz={node.quiz}
              quizIdx={quizIdx}
              onAnswer={handleAnswer}
            />
          )}

          {view?.type === 'results' && (
            <QuizResults
              score={view.score}
              total={view.total}
              xpEarned={view.xpEarned}
              passed={view.passed}
              onRetry={() => { setQuizIdx(0); setQuizScore(0); setView('quiz'); }}
            />
          )}
        </div>

        <div className="lp-footer">
          {view === 'overview' && (
            <button className="btn btn-primary btn-full btn-lg" onClick={handleStartLesson}>
              {node.state === 'done' ? `${UI_ICONS.refresh} Practice Again` : `Start Lesson ${UI_ICONS.arrowRight}`}
            </button>
          )}
          {view?.type === 'results' && (
            <button
              className="btn btn-primary btn-full btn-lg"
              style={{ background: view.passed ? 'var(--emerald-600)' : '' }}
              onClick={closeLessonPanel}
            >
              {UI_ICONS.arrowLeft} Back to Dashboard
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
