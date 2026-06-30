import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

const MAX_HEARTS = 5;

const SLIDES = [
  {
    type: 'mcq',
    title: 'Question 1 of 12 🧠',
    question: 'What does the print() function do in Python?',
    code: 'print("Hello, World!")',
    answer: 'Displays output on the screen',
    tiles: ['Reads text from the user', 'Displays output on the screen', 'Creates a new variable', 'Imports a module'],
    explanation: 'print() is a built-in function that sends output directly to the screen. It\'s the most commonly used function for showing results and is essential for debugging your code.',
  },
  {
    type: 'mcq',
    title: 'Question 2 of 12 🧠',
    question: 'What will this code output?',
    code: 'print("Python")',
    answer: 'Python',
    tiles: ['"Python"', 'print', 'Nothing', 'Python'],
    explanation: 'print() displays the text content without the surrounding quotes. The quotes are just how you write a string in code - they don\'t appear in the actual output.',
  },
  {
    type: 'mcq',
    title: 'Question 3 of 12 🧠',
    question: 'Which operator assigns a value to a variable?',
    code: 'score ___ 10\nprint(score)',
    answer: '=',
    tiles: ['==', ':=', '->', '='],
    explanation: '= is the assignment operator - it stores the value on the right into the variable on the left. == is used for comparison (checking if two values are equal), not for storing a value.',
  },
  {
    type: 'mcq',
    title: 'Question 4 of 12 🧠',
    question: 'What does this line store in the variable name?',
    code: 'name = "Alice"',
    answer: '"Alice"',
    tiles: ['name', 'Nothing', 'name = "Alice"', '"Alice"'],
    explanation: 'The = operator assigns the value on the right ("Alice") to the variable on the left (name). After this line, name holds the string "Alice" - not the word "name" itself.',
  },
  {
    type: 'mcq',
    title: 'Question 5 of 12 🧠',
    question: 'Which of these is a valid string in Python?',
    answer: '"Hello"',
    tiles: ['Hello', '(Hello)', '#Hello', '"Hello"'],
    explanation: 'Strings must be wrapped in quotes - single (\') or double (") quotes both work. Without quotes, Python treats Hello as a variable name. #Hello would be interpreted as a comment and ignored entirely.',
  },
  {
    type: 'mcq',
    title: 'Question 6 of 12 🧠',
    question: 'Which symbol starts a comment in Python?',
    code: '# This is a comment\nprint("Code still runs")',
    answer: '#',
    tiles: ['//', '--', '#', '/*'],
    explanation: '# is Python\'s comment symbol - everything after it on that line is ignored when the program runs. // belongs to JavaScript, /* */ to C and Java, and -- to SQL.',
  },
  {
    type: 'mcq',
    title: 'Question 7 of 12 🧠',
    question: 'Which line is a valid Python comment?',
    answer: '# Great code ahead',
    tiles: ['// Great code ahead', '/* Great code ahead */', '# Great code ahead', '-- Great code ahead'],
    explanation: 'Only # creates a comment in Python. Using //, /* */, or -- will cause a SyntaxError because those comment styles belong to other programming languages.',
  },
  {
    type: 'mcq',
    title: 'Question 8 of 12 🧠',
    question: 'In Python, code is executed in what order?',
    code: 'print("Step 1")\nprint("Step 2")\nprint("Step 3")',
    answer: 'Top to bottom',
    tiles: ['Bottom to top', 'Randomly', 'Top to bottom', 'Only even lines'],
    explanation: 'Python is an interpreted language - it reads and runs each line sequentially, top to bottom. This means variables must be defined before they are used, or Python won\'t know what they are.',
  },
  {
    type: 'mcq',
    title: 'Question 9 of 12 🧠',
    question: 'Which of these is NOT a valid Python variable name?',
    answer: '1score',
    tiles: ['my_score', 'score1', '_score', '1score'],
    explanation: 'Variable names cannot start with a number. 1score is invalid. Names must start with a letter or underscore, and can then contain letters, digits, and underscores (e.g. score1, my_score, _score).',
  },
  {
    type: 'mcq',
    title: 'Question 10 of 12 🧠',
    question: 'What will this code output?',
    code: 'print("Score:", 10)',
    answer: 'Score: 10',
    tiles: ['Score:', '"Score:" 10', 'Error', 'Score: 10'],
    explanation: 'print() accepts multiple arguments separated by commas and joins them with a space. So print("Score:", 10) outputs Score: 10 - the string and the number are displayed together.',
  },
  {
    type: 'mcq',
    title: 'Question 11 of 12 🧠',
    question: 'What happens if you use a variable before defining it?',
    code: 'print(score)\nscore = 10',
    answer: 'Python raises a NameError',
    tiles: ['It prints 0', 'Python raises a NameError', 'It prints None', 'It skips the line'],
    explanation: 'Because Python runs top to bottom, using score on line 1 before it\'s defined on line 2 causes a NameError - Python doesn\'t know what score refers to yet. Always define variables before using them.',
  },
  {
    type: 'mcq',
    title: 'Question 12 of 12 🧠',
    question: 'Which of these correctly creates a variable storing the text "Python"?',
    answer: 'language = "Python"',
    tiles: ['language == "Python"', '"Python" = language', 'language = Python', 'language = "Python"'],
    explanation: 'Variable names go on the LEFT of =, and values go on the RIGHT. The value needs quotes to be a string. == is for comparison; Python without quotes would mean a variable named Python, not the text.',
  },
  {
    type: 'complete',
    title: 'Quiz Complete! 🎉',
    text: 'Outstanding! You\'ve mastered the Introduction to Python quiz!\n\n✅ print() displays output to the screen\n✅ = assigns values to variables\n✅ # starts a comment in Python\n✅ Strings must be wrapped in quotes\n✅ Code runs top to bottom, line by line\n✅ Variable names cannot start with a number\n✅ print() accepts multiple comma-separated arguments',
    code: '# You now know Python basics!\nname = "Python Learner"\nprint("Great work,", name, "🐍")',
  },
];

function CodeBlock({ code }) {
  return (
    <div style={{ background: '#1e293b', borderRadius: 14, padding: '1.25rem 1.5rem', marginBottom: '1.25rem', fontFamily: "'Fira Code','Courier New',monospace", fontSize: '0.92rem', lineHeight: 1.75, boxShadow: '0 4px 20px rgba(0,0,0,0.15)', overflowX: 'auto' }}>
      <pre style={{ margin: 0, whiteSpace: 'pre-wrap' }}>
        {code.split('\n').map((line, i) => {
          const isComment = line.trim().startsWith('#');
          if (isComment) return <div key={i} style={{ color: '#6a737d', fontStyle: 'italic' }}>{line}</div>;
          const tokens = line.split(/(\"[^"]*\"|'[^']*'|print|input|int|str|def|if|elif|else|for|while|return|True|False|None|\b\d+\b)/g);
          return (
            <div key={i}>
              {tokens.map((tok, j) => {
                if (/^\"[^"]*\"$|^'[^']*'$/.test(tok)) return <span key={j} style={{ color: '#98c379' }}>{tok}</span>;
                if (/^(print|input|int|str|def|if|elif|else|for|while|return)$/.test(tok)) return <span key={j} style={{ color: '#c792ea' }}>{tok}</span>;
                if (/^(True|False|None)$/.test(tok)) return <span key={j} style={{ color: '#f78c6c' }}>{tok}</span>;
                if (/^\d+$/.test(tok)) return <span key={j} style={{ color: '#f78c6c' }}>{tok}</span>;
                return <span key={j} style={{ color: '#e2e8f0' }}>{tok}</span>;
              })}
            </div>
          );
        })}
      </pre>
    </div>
  );
}

export default function PythonIntroQuizPage() {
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

      {/* Header */}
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

      {/* Slide */}
      <main style={{ flex: 1, maxWidth: 620, margin: '0 auto', width: '100%', padding: '2rem 1.5rem 2.5rem', display: 'flex', flexDirection: 'column', ...contentStyle }}>

        {/* Badge */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.6rem' }}>
          <span style={{ fontSize: '0.72rem', fontWeight: 700, color: '#7c3aed', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
            {slide.type === 'complete' ? 'Complete' : 'Quiz · Introduction to Python'}
          </span>
        </div>

        <h2 style={{ fontSize: '1.45rem', fontWeight: 800, color: '#0f172a', margin: '0 0 1rem', letterSpacing: '-0.02em', lineHeight: 1.2 }}>
          {slide.title}
        </h2>

        {/* MCQ question */}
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

        {/* Optional code block */}
        {slide.code && <CodeBlock code={slide.code} />}

        {/* Theory / complete text */}
        {slide.text && (
          <p style={{ fontSize: '0.97rem', color: '#475569', margin: '0 0 1.4rem', lineHeight: 1.75, whiteSpace: 'pre-line' }}>
            {slide.text}
          </p>
        )}

        {/* Feedback banner */}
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

        {/* MCQ options */}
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

        {/* Check / Continue button */}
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
