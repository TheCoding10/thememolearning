import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

const MAX_HEARTS = 5;

const SLIDES = [
  {
    type: 'mcq',
    title: 'Question 1 of 12 🧠',
    question: 'What does the def keyword do in Python?',
    code: 'def greet():\n    print("Hello!")',
    answer: 'Defines a function',
    tiles: ['Calls a function', 'Defines a function', 'Returns a value', 'Imports a module'],
    explanation: 'def is the keyword that creates a function. It registers the function with a name so you can call it later - it does NOT run the body. The body only runs when you actually call the function.',
  },
  {
    type: 'mcq',
    title: 'Question 2 of 12 🧠',
    question: 'What will this code output?',
    code: 'def greet(name):\n    print("Hello,", name)\n\ngreet("Alex")',
    answer: 'Hello, Alex',
    tiles: ['"Hello, Alex"', 'name', 'greet', 'Hello, Alex'],
    explanation: 'greet("Alex") calls the function with name="Alex". Inside, print("Hello,", name) outputs the string and the variable separated by a space. The output is Hello, Alex - no quotes.',
  },
  {
    type: 'mcq',
    title: 'Question 3 of 12 🧠',
    question: 'Which keyword fills in the ___ to define a function?',
    code: '___ square(n):\n    return n * n',
    answer: 'def',
    tiles: ['fun', 'func', 'def', 'function'],
    explanation: 'def is the only keyword in Python for defining a function. fun, func, and function are not Python keywords - using any of them causes a SyntaxError.',
  },
  {
    type: 'mcq',
    title: 'Question 4 of 12 🧠',
    question: 'What does this code output?',
    code: 'def add(a, b):\n    return a + b\n\nprint(add(4, 6))',
    answer: '10',
    tiles: ['4', '6', '46', '10'],
    explanation: 'add(4, 6) calls the function with a=4 and b=6. The function returns 4 + 6 = 10. print() then displays 10. The return value is passed directly to print().',
  },
  {
    type: 'mcq',
    title: 'Question 5 of 12 🧠',
    question: 'Which of these is a valid function definition?',
    answer: 'def greet():',
    tiles: ['def greet()', 'def: greet():', 'function greet():', 'def greet():'],
    explanation: 'A valid function definition needs: def, a name, parentheses (), and a colon : at the end. Missing the colon or using function instead of def both cause a SyntaxError.',
  },
  {
    type: 'mcq',
    title: 'Question 6 of 12 🧠',
    question: 'Which keyword fills in the ___ to send the result back?',
    code: 'def double(n):\n    ___ n * 2\n\nprint(double(5))   # 10',
    answer: 'return',
    tiles: ['print', 'give', 'return', 'send'],
    explanation: 'return is the keyword that sends a value back to whoever called the function. Without it, the function runs but the result is lost - the caller receives None instead of 10.',
  },
  {
    type: 'mcq',
    title: 'Question 7 of 12 🧠',
    question: 'Which correctly calls the function?',
    code: 'def greet(name):\n    print("Hi,", name)',
    answer: 'greet("Alice")',
    tiles: ['greet', 'def greet("Alice")', 'greet("Alice")', 'greet("Alice"):'],
    explanation: 'To call a function, write its name followed by parentheses containing any arguments. No def - that\'s for defining. No colon - that belongs on the definition line only.',
  },
  {
    type: 'mcq',
    title: 'Question 8 of 12 🧠',
    question: 'When does a function\'s body run?',
    code: 'def say_hi():\n    print("Hi!")\n\nsay_hi()',
    answer: 'When the function is called',
    tiles: ['When defined with def', 'Only once at program start', 'When the function is called', 'Automatically every line'],
    explanation: 'Defining a function with def does NOT run the body. The body only runs each time you call the function by name. This is why you can define a function at the top of a file and call it much later.',
  },
  {
    type: 'mcq',
    title: 'Question 9 of 12 🧠',
    question: 'Which of these is NOT a valid Python keyword for functions?',
    answer: 'func',
    tiles: ['def', 'return', 'func', 'lambda'],
    explanation: 'func is not a Python keyword at all - it\'s just a name used in some other languages. In Python, def defines regular functions and lambda creates anonymous one-line functions. return sends values back.',
  },
  {
    type: 'mcq',
    title: 'Question 10 of 12 🧠',
    question: 'What does this code output?',
    code: 'def greet(name, greeting="Hello"):\n    print(greeting + ", " + name)\n\ngreet("Sam")',
    answer: 'Hello, Sam',
    tiles: ['Sam', 'greeting, Sam', 'Hello, Sam', 'Hello'],
    explanation: 'greeting has a default value of "Hello". Since greet("Sam") doesn\'t pass a second argument, the default is used. The output is Hello, Sam - the default greeting joined with the name.',
  },
  {
    type: 'mcq',
    title: 'Question 11 of 12 🧠',
    question: 'What does a function return if it has no return statement?',
    code: 'def say_hi():\n    print("Hi!")\n\nresult = say_hi()\nprint(result)',
    answer: 'None',
    tiles: ['0', '""', 'None', 'Error'],
    explanation: 'If a function has no return statement, Python automatically returns None. None is Python\'s "no value" object. A common mistake is expecting a value from a function that only uses print() instead of return.',
  },
  {
    type: 'mcq',
    title: 'Question 12 of 12 🧠',
    question: 'Which correctly defines a function with a default parameter?',
    answer: 'def power(n, exp=2):',
    tiles: ['def power(n, exp==2):', 'def power(2=exp, n):', 'def power(n, exp=2):', 'def power(n, exp: 2):'],
    explanation: 'Default parameters use a single = to assign the fallback value. == is for comparison, not assignment. : is for type hints. Default parameters must also come AFTER non-default ones - putting 2=exp first is a SyntaxError.',
  },
  {
    type: 'complete',
    title: 'Quiz Complete! 🎉',
    text: 'Fantastic! You\'ve mastered the Functions quiz!\n\n✅ def - defines a function; body does NOT run until called\n✅ Parameters - placeholders in the definition\n✅ Arguments - actual values passed at the call\n✅ return - sends a value back; function stops immediately\n✅ No return → function returns None\n✅ Default parameters - set with = in the definition\n✅ Positional matching - argument order matters\n✅ func is NOT a Python keyword - def is',
    code: '# Functions mastered!\ndef calculate_tip(bill, rate=0.18):\n    return round(bill * rate, 2)\n\nprint(calculate_tip(50))        # 9.0\nprint(calculate_tip(80, 0.2))   # 16.0',
  },
];

function CodeBlock({ code }) {
  return (
    <div style={{ background: '#1e293b', borderRadius: 14, padding: '1.25rem 1.5rem', marginBottom: '1.25rem', fontFamily: "'Fira Code','Courier New',monospace", fontSize: '0.92rem', lineHeight: 1.75, boxShadow: '0 4px 20px rgba(0,0,0,0.15)', overflowX: 'auto' }}>
      <pre style={{ margin: 0, whiteSpace: 'pre-wrap' }}>
        {code.split('\n').map((line, i) => {
          const isComment = line.trim().startsWith('#');
          if (isComment) return <div key={i} style={{ color: '#6a737d', fontStyle: 'italic' }}>{line}</div>;
          const tokens = line.split(/(\"[^"]*\"|'[^']*'|print|input|range|int|float|str|bool|round|len|def|return|if|elif|else|for|while|and|or|not|lambda|True|False|None|\b\d+\.?\d*\b)/g);
          return (
            <div key={i}>
              {tokens.map((tok, j) => {
                if (/^\"[^"]*\"$|^'[^']*'$/.test(tok)) return <span key={j} style={{ color: '#98c379' }}>{tok}</span>;
                if (/^(print|input|range|int|float|str|bool|round|len|def|return|if|elif|else|for|while|and|or|not|lambda)$/.test(tok)) return <span key={j} style={{ color: '#c792ea' }}>{tok}</span>;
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

export default function PythonFunctionsQuizPage() {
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
            {slide.type === 'complete' ? 'Complete' : 'Quiz · Functions'}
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
