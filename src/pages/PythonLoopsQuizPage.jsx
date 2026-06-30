import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

const MAX_HEARTS = 5;

const SLIDES = [
  {
    type: 'mcq',
    title: 'Question 1 of 12 🧠',
    question: 'What does a for loop do in Python?',
    code: 'for fruit in ["apple", "banana"]:\n    print(fruit)',
    answer: 'Iterates over a sequence',
    tiles: ['Repeats while condition is True', 'Iterates over a sequence', 'Defines a function', 'Checks a condition once'],
    explanation: 'A for loop iterates over every item in a sequence - a list, string, or range - running the indented body once per item. A while loop is different: it repeats as long as a condition is True.',
  },
  {
    type: 'mcq',
    title: 'Question 2 of 12 🧠',
    question: 'What will this code output?',
    code: 'for i in range(3):\n    print(i)',
    answer: '0, 1, 2',
    tiles: ['1, 2, 3', '0, 1, 2, 3', '3', '0, 1, 2'],
    explanation: 'range(3) generates 0, 1, 2 - it starts at 0 and stops BEFORE 3. So the loop prints 0, then 1, then 2. range never includes the stop value itself.',
  },
  {
    type: 'mcq',
    title: 'Question 3 of 12 🧠',
    question: 'Which function fills in the ___ to generate numbers for the loop?',
    code: 'for i in ___(5):\n    print(i)',
    answer: 'range',
    tiles: ['list', 'count', 'range', 'seq'],
    explanation: 'range() is the built-in function that generates a sequence of integers. range(5) gives 0, 1, 2, 3, 4. Without range(), Python would have no sequence to iterate over.',
  },
  {
    type: 'mcq',
    title: 'Question 4 of 12 🧠',
    question: 'What does this code output?',
    code: 'for i in range(1, 4):\n    print(i)',
    answer: '1, 2, 3',
    tiles: ['0, 1, 2, 3', '1, 2, 3, 4', '1, 2, 3', '1, 4'],
    explanation: 'range(1, 4) starts at 1 and stops before 4, so it generates 1, 2, 3. The stop value (4) is never included - range always stops one short.',
  },
  {
    type: 'mcq',
    title: 'Question 5 of 12 🧠',
    question: 'Which of these is a valid for loop?',
    answer: 'for i in range(5):',
    tiles: ['for i range(5):', 'for i in range(5)', 'for i in range(5):', 'for (i) in range(5):'],
    explanation: 'A for loop requires: the for keyword, a variable, the in keyword, an iterable, and a colon at the end. Missing in or the colon are the two most common syntax errors.',
  },
  {
    type: 'mcq',
    title: 'Question 6 of 12 🧠',
    question: 'Which keyword fills in the ___ to create a condition-based loop?',
    code: 'count = 0\n___ count < 3:\n    count += 1',
    answer: 'while',
    tiles: ['for', 'if', 'loop', 'while'],
    explanation: 'while starts a condition-based loop - it keeps running the body as long as the condition is True. for is used to iterate over sequences; while is used when you need to repeat until a condition changes.',
  },
  {
    type: 'mcq',
    title: 'Question 7 of 12 🧠',
    question: 'Which of these is a valid while loop?',
    answer: 'while x > 0:',
    tiles: ['while x > 0', 'while: x > 0:', 'while x > 0:', 'while (x > 0)'],
    explanation: 'A while loop needs the while keyword, a condition, and a colon. The colon is mandatory - missing it causes a SyntaxError. Parentheses around the condition are not required in Python.',
  },
  {
    type: 'mcq',
    title: 'Question 8 of 12 🧠',
    question: 'When does Python check a while loop\'s condition?',
    code: 'x = 5\nwhile x > 0:\n    x -= 1',
    answer: 'Before every iteration',
    tiles: ['Only once at the start', 'Before every iteration', 'After every iteration', 'Randomly'],
    explanation: 'Python checks the condition before every single iteration. If it\'s True, the body runs, then Python checks again. This continues until the condition is False - or a break is hit.',
  },
  {
    type: 'mcq',
    title: 'Question 9 of 12 🧠',
    question: 'Which of these is NOT a valid Python loop keyword?',
    answer: 'loop',
    tiles: ['break', 'continue', 'loop', 'for'],
    explanation: 'loop is not a Python keyword - it simply does not exist in Python. The valid loop keywords are for and while. break and continue are loop control keywords used inside loops.',
  },
  {
    type: 'mcq',
    title: 'Question 10 of 12 🧠',
    question: 'What does this code output?',
    code: 'for i in range(5):\n    if i == 3:\n        break\n    print(i)',
    answer: '0, 1, 2',
    tiles: ['0, 1, 2, 3', '1, 2', '0, 1, 2', '0, 1, 2, 3, 4'],
    explanation: 'break exits the loop immediately when i equals 3. So 0, 1, 2 are printed - when i reaches 3 the break fires before print(i) can run. The values 3 and 4 are never reached.',
  },
  {
    type: 'mcq',
    title: 'Question 11 of 12 🧠',
    question: 'What happens if a while loop\'s condition never becomes False?',
    code: '# What goes wrong here?\nwhile True:\n    print("running")',
    answer: 'The loop runs forever',
    tiles: ['Raises a TypeError', 'Runs once, then stops', 'The loop runs forever', 'Python skips the loop'],
    explanation: 'If the condition never becomes False, the loop never stops - this is called an infinite loop. Python will keep running until you force-quit the program. Always make sure something inside the loop changes the condition.',
  },
  {
    type: 'mcq',
    title: 'Question 12 of 12 🧠',
    question: 'Which correctly prints 0, 2, 4, 6, 8?',
    answer: 'for i in range(0, 10, 2):',
    tiles: ['for i in range(0, 10, 1):', 'for i in range(2, 10):', 'for i in range(0, 10, 2):', 'for i in range(0, 2, 10):'],
    explanation: 'range(start, stop, step) with step=2 counts up by 2: 0, 2, 4, 6, 8. range(0, 10, 1) would print every number 0–9, and range(0, 2, 10) would only produce 0 since 10 jumps past the stop value of 2.',
  },
  {
    type: 'complete',
    title: 'Quiz Complete! 🎉',
    text: 'Excellent! You\'ve mastered the Loops and Iteration quiz!\n\n✅ for - iterates over a sequence, one item at a time\n✅ range(stop) - generates 0 to stop-1\n✅ range(start, stop) - starts at start, stops before stop\n✅ range(start, stop, step) - custom step size\n✅ while - repeats as long as the condition is True\n✅ Condition checked before every iteration\n✅ break - exits the loop immediately\n✅ continue - skips to the next iteration\n✅ Infinite loop - what happens when condition never becomes False',
    code: '# Loops mastered!\ntotal = 0\nfor i in range(1, 6):\n    total += i\nprint("Sum 1–5:", total)   # Sum 1–5: 15',
  },
];

function CodeBlock({ code }) {
  return (
    <div style={{ background: '#1e293b', borderRadius: 14, padding: '1.25rem 1.5rem', marginBottom: '1.25rem', fontFamily: "'Fira Code','Courier New',monospace", fontSize: '0.92rem', lineHeight: 1.75, boxShadow: '0 4px 20px rgba(0,0,0,0.15)', overflowX: 'auto' }}>
      <pre style={{ margin: 0, whiteSpace: 'pre-wrap' }}>
        {code.split('\n').map((line, i) => {
          const isComment = line.trim().startsWith('#');
          if (isComment) return <div key={i} style={{ color: '#6a737d', fontStyle: 'italic' }}>{line}</div>;
          const tokens = line.split(/(\"[^"]*\"|'[^']*'|print|input|range|int|float|str|bool|len|for|while|if|elif|else|break|continue|in|def|return|and|or|not|True|False|None|\b\d+\.?\d*\b)/g);
          return (
            <div key={i}>
              {tokens.map((tok, j) => {
                if (/^\"[^"]*\"$|^'[^']*'$/.test(tok)) return <span key={j} style={{ color: '#98c379' }}>{tok}</span>;
                if (/^(print|input|range|int|float|str|bool|len|for|while|if|elif|else|break|continue|in|def|return|and|or|not)$/.test(tok)) return <span key={j} style={{ color: '#c792ea' }}>{tok}</span>;
                if (/^(True|False|None)$/.test(tok)) return <span key={j} style={{ color: '#f78c6c' }}>{tok}</span>;
                if (/^\d+\.?\d*$/.test(tok)) return <span key={j} style={{ color: '#f78c6c' }}>{tok}</span>;
                return <span key={j} style={{ color: '#e2e8f0' }}>{tok}</span>;
              })}
            </div>
          );
        })}
      </pre>
    </div>
  );
}

export default function PythonLoopsQuizPage() {
  const navigate = useNavigate();
  const [slideIdx, setSlideIdx] = useState(0);
  const [hearts, setHearts] = useState(MAX_HEARTS);
  const [selected, setSelected] = useState(null);
  const [feedback, setFeedback] = useState(null);
  const [sliding, setSliding] = useState(false);
  const [slideOut, setSlideOut] = useState(false);

  const slide = SLIDES[slideIdx];
  const progress = Math.round((slideIdx / (SLIDES.length - 1)) * 100);

  function goNext() {
    setSlideOut(true);
    setSliding(true);
    setTimeout(() => {
      setSlideIdx(i => i + 1);
      setSelected(null);
      setFeedback(null);
      setSlideOut(false);
      window.scrollTo(0, 0);
      setTimeout(() => setSliding(false), 320);
    }, 280);
  }

  function checkAnswer() {
    if (!selected || feedback) return;
    if (selected === slide.answer) {
      setFeedback('correct');
    } else {
      setFeedback('wrong');
      setHearts(h => Math.max(0, h - 1));
      setTimeout(() => {
        setFeedback(null);
        setSelected(null);
      }, 1200);
    }
  }

  const contentStyle = {
    transition: 'opacity 0.28s ease, transform 0.28s ease',
    opacity: sliding ? 0 : 1,
    transform: sliding
      ? slideOut ? 'translateX(-32px)' : 'translateX(32px)'
      : 'translateX(0)',
  };

  const OPTION_LETTERS = ['A', 'B', 'C', 'D'];

  return (
    <div style={{ minHeight: '100vh', background: '#f8fafc', fontFamily: "'Plus Jakarta Sans',sans-serif", display: 'flex', flexDirection: 'column' }}>

      <header style={{ background: '#fff', borderBottom: '1px solid #e5e7eb', padding: '0.7rem 1.2rem', display: 'flex', alignItems: 'center', gap: '0.9rem', position: 'sticky', top: 0, zIndex: 10, boxShadow: '0 1px 4px rgba(0,0,0,0.06)' }}>
        <Link to="/dashboard" style={{ color: '#4f46e5', fontWeight: 700, textDecoration: 'none', fontSize: '1.2rem', lineHeight: 1, flexShrink: 0 }}>✕</Link>
        <div style={{ flex: 1, height: 12, background: '#e5e7eb', borderRadius: 999, overflow: 'hidden' }}>
          <div style={{
            height: '100%', width: `${progress}%`,
            background: 'linear-gradient(90deg,#4f46e5,#7c3aed)',
            borderRadius: 999, transition: 'width 0.45s ease',
          }} />
        </div>
        <div style={{ display: 'flex', gap: 3, flexShrink: 0 }}>
          {Array.from({ length: MAX_HEARTS }, (_, i) => (
            <span key={i} style={{ fontSize: '1.05rem', opacity: i < hearts ? 1 : 0.18, transition: 'opacity 0.3s' }}>❤️</span>
          ))}
        </div>
      </header>

      <main style={{ flex: 1, maxWidth: 620, margin: '0 auto', width: '100%', padding: '2rem 1.5rem 2.5rem', display: 'flex', flexDirection: 'column', ...contentStyle }}>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.6rem' }}>
          <span style={{ fontSize: '0.72rem', fontWeight: 700, color: '#7c3aed', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
            {slide.type === 'complete' ? 'Complete' : 'Quiz · Loops and Iteration'}
          </span>
        </div>

        <h2 style={{ fontSize: '1.45rem', fontWeight: 800, color: '#0f172a', margin: '0 0 1rem', letterSpacing: '-0.02em', lineHeight: 1.2 }}>
          {slide.title}
        </h2>

        {slide.type === 'mcq' && (
          <div style={{
            background: '#fff', border: '2px solid #e2e8f0', borderRadius: 14,
            padding: '1rem 1.25rem', marginBottom: '1.25rem',
            fontSize: '1rem', fontWeight: 600, color: '#1e293b', lineHeight: 1.55,
            boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
          }}>
            {slide.question}
          </div>
        )}

        {slide.code && <CodeBlock code={slide.code} />}

        {slide.text && (
          <p style={{ fontSize: '0.97rem', color: '#475569', margin: '0 0 1.4rem', lineHeight: 1.75, whiteSpace: 'pre-line' }}>
            {slide.text}
          </p>
        )}

        {feedback && (
          <div style={{
            padding: '0.85rem 1rem', borderRadius: 12, marginBottom: '1rem',
            background: feedback === 'correct' ? '#dcfce7' : '#fee2e2',
            color: feedback === 'correct' ? '#166534' : '#991b1b',
            border: `1.5px solid ${feedback === 'correct' ? '#bbf7d0' : '#fecaca'}`,
          }}>
            <div style={{ fontWeight: 700, fontSize: '0.92rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              {feedback === 'correct' ? '✅ Correct!' : '❌ Not quite - try again!'}
            </div>
            {feedback === 'correct' && slide.explanation && (
              <p style={{ margin: '0.45rem 0 0', fontSize: '0.87rem', fontWeight: 400, lineHeight: 1.6, color: '#14532d' }}>
                {slide.explanation}
              </p>
            )}
          </div>
        )}

        {slide.type === 'mcq' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem', marginBottom: '1.75rem' }}>
            {slide.tiles.map((tile, idx) => {
              const isSelected = selected === tile;
              const letter = OPTION_LETTERS[idx];
              return (
                <button
                  key={`${tile}-${idx}`}
                  style={{
                    padding: '0.8rem 1rem', borderRadius: 12, textAlign: 'left',
                    border: `2px solid ${isSelected ? '#4f46e5' : '#e2e8f0'}`,
                    background: isSelected ? '#eef2ff' : '#fff',
                    color: isSelected ? '#3730a3' : '#1e293b',
                    fontWeight: 600, fontSize: '0.93rem', cursor: 'pointer',
                    display: 'flex', alignItems: 'center', gap: '0.75rem',
                    boxShadow: isSelected ? '0 0 0 3px rgba(79,70,229,0.15)' : '0 2px 4px rgba(0,0,0,0.06)',
                    transition: 'all 0.15s ease',
                    fontFamily: 'inherit',
                  }}
                  onClick={() => !feedback && setSelected(isSelected ? null : tile)}
                >
                  <span style={{
                    width: 28, height: 28, borderRadius: '50%', flexShrink: 0,
                    background: isSelected ? '#4f46e5' : '#e2e8f0',
                    color: isSelected ? '#fff' : '#64748b',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: '0.75rem', fontWeight: 800,
                  }}>
                    {letter}
                  </span>
                  {tile}
                </button>
              );
            })}
          </div>
        )}

        <div style={{ flex: 1 }} />

        {slide.type === 'mcq' && feedback !== 'correct' && (
          <button
            style={{
              width: '100%', padding: '0.95rem',
              background: selected && !feedback ? 'linear-gradient(135deg,#4f46e5,#7c3aed)' : '#e2e8f0',
              color: selected && !feedback ? '#fff' : '#94a3b8',
              border: 'none', borderRadius: 14,
              fontWeight: 800, fontSize: '1rem',
              cursor: selected && !feedback ? 'pointer' : 'default',
              boxShadow: selected && !feedback ? '0 4px 0 #3730a3,0 6px 20px rgba(79,70,229,0.3)' : 'none',
              transition: 'all 0.2s ease', letterSpacing: '0.01em', fontFamily: 'inherit',
            }}
            onClick={checkAnswer}
            disabled={!selected || !!feedback}
          >
            Check Answer
          </button>
        )}

        {slide.type === 'mcq' && feedback === 'correct' && (
          <button
            style={{
              width: '100%', padding: '0.95rem',
              background: 'linear-gradient(135deg,#4f46e5,#7c3aed)',
              color: '#fff', border: 'none', borderRadius: 14,
              fontWeight: 800, fontSize: '1rem', cursor: 'pointer',
              boxShadow: '0 4px 0 #3730a3,0 6px 20px rgba(79,70,229,0.3)',
              letterSpacing: '0.01em', fontFamily: 'inherit',
            }}
            onClick={goNext}
          >
            Continue →
          </button>
        )}

        {slide.type === 'complete' && (
          <button
            style={{
              width: '100%', padding: '0.95rem',
              background: 'linear-gradient(135deg,#059669,#047857)',
              color: '#fff', border: 'none', borderRadius: 14,
              fontWeight: 800, fontSize: '1rem', cursor: 'pointer',
              boxShadow: '0 4px 0 #065f46,0 6px 20px rgba(5,150,105,0.3)',
              letterSpacing: '0.01em', fontFamily: 'inherit',
            }}
            onClick={() => navigate('/dashboard')}
          >
            Back to Python Path 🎉
          </button>
        )}

      </main>
    </div>
  );
}
