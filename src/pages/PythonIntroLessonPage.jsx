import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

const MAX_HEARTS = 5;

const SLIDES = [
  {
    type: 'theory',
    title: 'What is Python? 🐍',
    text: 'Python is one of the world\'s most popular programming languages, created by Guido van Rossum in 1991.\n\nIt\'s designed to be easy to read and write - the code looks almost like plain English!',
    bullets: [
      '🏆 Used by Google, Netflix, NASA, and Instagram',
      '📦 Over 300,000 libraries available to extend it',
      '🆓 Free and open-source forever',
      '🔄 Python 3 is the current version (what we use here)',
    ],
    tip: 'The code below runs print() - a built-in function that displays text on screen. This is the very first thing most Python programmers learn!',
    code: '# Your first Python program\nprint("Hello, World!")',
  },
  {
    type: 'theory',
    title: 'The print() Function 🖨️',
    text: 'print() is a built-in function that displays output on the screen.\n\nAnything inside the parentheses gets shown - text must be wrapped in quotes so Python knows it\'s a string, not a command.',
    bullets: [
      '🖨️  print("text") - displays text to the screen',
      '🔢  print(42) - prints numbers (no quotes needed)',
      '📋  print("a", "b") - prints multiple values with a space between',
      '🐛  Developers use print() constantly to debug their code',
    ],
    tip: 'In the exercise below, the blank is the function name that makes text appear on screen. You\'ve already seen it used above!',
    code: 'print("Hello, World!")\nprint(42)\nprint("Name:", "Alice")',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'Complete the code to display "Hello, World!" on screen.',
    codeParts: ['', '("Hello, World!")'],
    answer: 'print',
    tiles: ['print', 'input', 'show', 'display'],
  },
  {
    type: 'theory',
    title: 'Why Learn Python?',
    text: 'Python reads almost like plain English - no confusing symbols everywhere.\n\nIt\'s one of the most versatile languages in the world, powering projects from simple scripts to cutting-edge AI.',
    bullets: [
      '🌐 Web Development - using Django or Flask frameworks',
      '🤖 Artificial Intelligence & Machine Learning',
      '📊 Data Science & Analytics',
      '⚙️  Automation - let Python do repetitive tasks for you',
      '🎮 Game Development with libraries like Pygame',
    ],
    tip: 'Notice the code below uses variables like name and age to store data, then passes them directly into print(). Variables let you reuse values throughout your program!',
    code: 'name = "Alex"\nage = 20\nprint("Hello,", name)\nprint("You are", age, "years old")',
  },
  {
    type: 'theory',
    title: 'Variables & Assignment 📦',
    text: 'A variable stores a value in memory - like a labeled box that holds something.\n\nYou create one with the = sign (the assignment operator). The name goes on the left, the value on the right.',
    bullets: [
      '✏️  Variable names are case-sensitive: score ≠ Score',
      '🔤  Names can use letters, numbers, and underscores _',
      '🚫  Names cannot start with a number (1score is invalid)',
      '♻️  You can reassign a variable any time to change its value',
    ],
    tip: 'The = here is NOT the same as "equals" in math! It means "take the value on the right and store it in the name on the left."',
    code: 'language = "Python"\nversion = 3\nready = True\nprint(language, version)',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'Store the number 10 in a variable called score.',
    codeParts: ['score ', ' 10\nprint(score)'],
    answer: '=',
    tiles: ['=', '==', '+', '->'],
  },
  {
    type: 'theory',
    title: 'Python Runs Top to Bottom ⬇️',
    text: 'Python is an interpreted language - it reads and executes your code one line at a time, from top to bottom.\n\nThis means the order you write code matters. Each line runs before the next one begins.',
    bullets: [
      '1️⃣  Line 1 always runs first',
      '⬇️  Each line waits for the previous one to finish',
      '⚠️  Using a variable before defining it causes an error',
      `📖  Reading code top-to-bottom helps you trace what\'s happening`,
    ],
    tip: 'Think of your program like a recipe - each step must happen in the right order or the result will be wrong!',
    code: 'print("Step 1: Start")\nprint("Step 2: Middle")\nprint("Step 3: Done!")',
  },
  {
    type: 'theory',
    title: 'Comments & the # Symbol 💬',
    text: 'Comments are notes you leave in your code - for yourself or other programmers. Python completely ignores them when running the program.\n\nA comment starts with the # symbol. Everything after it on that line is skipped.',
    bullets: [
      '# This whole line is a comment - Python skips it',
      '📝  Comments explain what your code does and WHY',
      '🔧  Developers use comments to temporarily disable lines of code',
      '🚫  // and /* */ are NOT Python comments - those are JavaScript/C syntax',
    ],
    tip: 'In the exercise below, you need the single character that tells Python to ignore the rest of the line. It\'s shown in the example above!',
    code: '# Calculate the total price\ntotal = 100 + 50   # add tax\nprint(total)       # outputs: 150',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'What character starts a Python comment?',
    codeParts: ['', ' This is a comment\nprint("Code still runs")'],
    answer: '#',
    tiles: ['#', '//', '/*', '--'],
  },
  {
    type: 'theory',
    title: 'Strings in Python 🔤',
    text: 'A string is a piece of text in Python. Strings must be wrapped in quotes - either single (\') or double (") quotes work.\n\nThe quotes tell Python "this is text data, not a variable name or command."',
    bullets: [
      '"Hello" - double quotes ✅',
      `\'Hello\' - single quotes also work ✅`,
      'Hello - no quotes ❌ (Python looks for a variable named Hello)',
      '📏  Strings can include spaces, symbols, and numbers: "Hello World 123!"',
    ],
    tip: 'Forgetting quotes around text is one of the most common beginner mistakes in Python. If you see a NameError, check your quotes!',
    code: 'message = "Hello"\ngreeting = \'Hi there!\'\nprint(message)\nprint(greeting)',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'Complete the string assignment so message holds "Hello".',
    codeParts: ['message = ', '\nprint(message)'],
    answer: '"Hello"',
    tiles: ['"Hello"', 'Hello', '#Hello', '(Hello)'],
  },
  {
    type: 'complete',
    title: 'Lesson Complete! 🎉',
    text: 'Amazing work! You\'ve learned the foundations of Python.\n\n✅ What Python is and why it\'s popular\n✅ How to use print() to display output\n✅ How to store values in variables with =\n✅ How Python runs code top to bottom\n✅ How to write comments with #\n✅ How to create strings with quotes',
    code: '# You now know Python basics!\nprint("I can code in Python! 🐍")',
  },
];

function CodeDisplay({ slide, selected, feedback }) {
  if (slide.type === 'fillblank') {
    const [before, after] = slide.codeParts;
    const blankColor = feedback === 'correct' ? '#4ade80'
      : feedback === 'wrong' ? '#f87171'
      : selected ? '#c4b5fd' : '#94a3b8';
    const borderColor = feedback === 'correct' ? '#4ade80'
      : feedback === 'wrong' ? '#f87171'
      : '#7c3aed';

    return (
      <div style={{ background: '#1e293b', borderRadius: 14, padding: '1.25rem 1.5rem', marginBottom: '1.5rem', fontFamily: "'Fira Code','Courier New',monospace", fontSize: '1rem', lineHeight: 1.8, boxShadow: '0 4px 20px rgba(0,0,0,0.15)' }}>
        <span style={{ color: '#e2e8f0' }}>{before}</span>
        <span style={{
          display: 'inline-block',
          minWidth: 72, padding: '1px 10px',
          borderBottom: `2.5px solid ${borderColor}`,
          color: blankColor,
          fontWeight: 700, textAlign: 'center',
          transition: 'color 0.2s, border-color 0.2s',
          verticalAlign: 'middle',
        }}>
          {selected || '    '}
        </span>
        <span style={{ color: '#e2e8f0', whiteSpace: 'pre-wrap' }}>{after}</span>
      </div>
    );
  }

  return (
    <div style={{ background: '#1e293b', borderRadius: 14, padding: '1.25rem 1.5rem', marginBottom: '1.5rem', fontFamily: "'Fira Code','Courier New',monospace", fontSize: '0.92rem', lineHeight: 1.75, boxShadow: '0 4px 20px rgba(0,0,0,0.15)', overflowX: 'auto' }}>
      <pre style={{ margin: 0, whiteSpace: 'pre-wrap' }}>
        {slide.code.split('\n').map((line, i) => {
          const isComment = line.trim().startsWith('#');
          if (isComment) return <div key={i} style={{ color: '#6a737d', fontStyle: 'italic' }}>{line}</div>;
          const tokens = line.split(/(\"[^"]*\"|'[^']*'|print|input|def|if|elif|else|for|while|return|import|from|True|False|None|\b\d+\b)/g);
          return (
            <div key={i}>
              {tokens.map((tok, j) => {
                if (/^\"[^"]*\"$|^'[^']*'$/.test(tok)) return <span key={j} style={{ color: '#98c379' }}>{tok}</span>;
                if (/^(print|input|def|if|elif|else|for|while|return|import|from)$/.test(tok)) return <span key={j} style={{ color: '#c792ea' }}>{tok}</span>;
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

export default function PythonIntroLessonPage() {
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
      setTimeout(goNext, 1000);
    } else {
      setFeedback('wrong');
      setHearts(h => Math.max(0, h - 1));
      setTimeout(() => {
        setFeedback(null);
        setSelected(null);
      }, 900);
    }
  }

  const contentStyle = {
    transition: 'opacity 0.28s ease, transform 0.28s ease',
    opacity: sliding ? 0 : 1,
    transform: sliding
      ? slideOut ? 'translateX(-32px)' : 'translateX(32px)'
      : 'translateX(0)',
  };

  return (
    <div style={{ minHeight: '100vh', background: '#f8fafc', fontFamily: "'Plus Jakarta Sans',sans-serif", display: 'flex', flexDirection: 'column' }}>

      {/* Header */}
      <header style={{ background: '#fff', borderBottom: '1px solid #e5e7eb', padding: '0.7rem 1.2rem', display: 'flex', alignItems: 'center', gap: '0.9rem', position: 'sticky', top: 0, zIndex: 10, boxShadow: '0 1px 4px rgba(0,0,0,0.06)' }}>
        <Link to="/dashboard" style={{ color: '#4f46e5', fontWeight: 700, textDecoration: 'none', fontSize: '1.2rem', lineHeight: 1, flexShrink: 0 }}>✕</Link>
        {/* Progress bar */}
        <div style={{ flex: 1, height: 12, background: '#e5e7eb', borderRadius: 999, overflow: 'hidden' }}>
          <div style={{
            height: '100%', width: `${progress}%`,
            background: 'linear-gradient(90deg,#4f46e5,#7c3aed)',
            borderRadius: 999, transition: 'width 0.45s ease',
          }} />
        </div>
        {/* Hearts */}
        <div style={{ display: 'flex', gap: 3, flexShrink: 0 }}>
          {Array.from({ length: MAX_HEARTS }, (_, i) => (
            <span key={i} style={{ fontSize: '1.05rem', opacity: i < hearts ? 1 : 0.18, transition: 'opacity 0.3s' }}>❤️</span>
          ))}
        </div>
      </header>

      {/* Slide */}
      <main style={{ flex: 1, maxWidth: 620, margin: '0 auto', width: '100%', padding: '2rem 1.5rem 2.5rem', display: 'flex', flexDirection: 'column', ...contentStyle }}>

        {/* Slide counter */}
        <div style={{ fontSize: '0.72rem', fontWeight: 700, color: '#94a3b8', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '0.6rem' }}>
          {slide.type === 'complete' ? 'Complete' : `Step ${slideIdx + 1} of ${SLIDES.length}`}
        </div>

        {/* Title */}
        <h2 style={{ fontSize: '1.55rem', fontWeight: 800, color: '#0f172a', margin: '0 0 0.75rem', letterSpacing: '-0.02em', lineHeight: 1.2 }}>
          {slide.title}
        </h2>

        {/* Instruction (fill-blank) */}
        {slide.instruction && (
          <p style={{ fontSize: '1rem', color: '#475569', margin: '0 0 1.25rem', lineHeight: 1.65 }}>
            {slide.instruction}
          </p>
        )}

        {/* Text (theory/complete) */}
        {slide.text && (
          <p style={{ fontSize: '0.97rem', color: '#475569', margin: '0 0 1.2rem', lineHeight: 1.75, whiteSpace: 'pre-line' }}>
            {slide.text}
          </p>
        )}

        {/* Bullet points */}
        {slide.bullets && (
          <ul style={{ margin: '0 0 1.2rem', padding: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            {slide.bullets.map((b, i) => (
              <li key={i} style={{
                fontSize: '0.9rem', color: '#334155', lineHeight: 1.55,
                background: '#f1f5f9', borderRadius: 10,
                padding: '0.55rem 0.9rem',
                borderLeft: '3px solid #7c3aed',
                fontFamily: b.startsWith('"') || b.startsWith("'") ? "'Fira Code','Courier New',monospace" : 'inherit',
              }}>
                {b}
              </li>
            ))}
          </ul>
        )}

        {/* Tip callout */}
        {slide.tip && (
          <div style={{
            background: '#fffbeb', border: '1.5px solid #fcd34d',
            borderRadius: 12, padding: '0.7rem 1rem',
            marginBottom: '1.2rem', display: 'flex', gap: '0.6rem', alignItems: 'flex-start',
          }}>
            <span style={{ fontSize: '1rem', flexShrink: 0, marginTop: 1 }}>💡</span>
            <p style={{ margin: 0, fontSize: '0.88rem', color: '#78350f', lineHeight: 1.6 }}>{slide.tip}</p>
          </div>
        )}

        {/* Code block */}
        {(slide.code || slide.codeParts) && (
          <CodeDisplay slide={slide} selected={selected} feedback={feedback} />
        )}

        {/* Feedback banner */}
        {feedback && (
          <div style={{
            padding: '0.75rem 1rem', borderRadius: 12, marginBottom: '1rem',
            background: feedback === 'correct' ? '#dcfce7' : '#fee2e2',
            color: feedback === 'correct' ? '#166534' : '#991b1b',
            fontWeight: 700, fontSize: '0.92rem',
            display: 'flex', alignItems: 'center', gap: '0.5rem',
            border: `1.5px solid ${feedback === 'correct' ? '#bbf7d0' : '#fecaca'}`,
          }}>
            {feedback === 'correct' ? '✅ Correct! Nice work!' : '❌ Not quite - try again!'}
          </div>
        )}

        {/* Word tiles (fill-blank) */}
        {slide.type === 'fillblank' && (
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem', marginBottom: '1.75rem' }}>
            {slide.tiles.map(tile => {
              const isSelected = selected === tile;
              return (
                <button
                  key={tile}
                  style={{
                    padding: '0.6rem 1.15rem',
                    borderRadius: 10,
                    border: `2px solid ${isSelected ? '#4f46e5' : '#e2e8f0'}`,
                    background: isSelected ? '#eef2ff' : '#fff',
                    color: isSelected ? '#4f46e5' : '#1e293b',
                    fontWeight: 700, fontSize: '0.93rem',
                    cursor: 'pointer',
                    fontFamily: "'Fira Code','Courier New',monospace",
                    boxShadow: isSelected ? '0 0 0 3px rgba(79,70,229,0.15)' : '0 2px 4px rgba(0,0,0,0.06)',
                    transition: 'all 0.15s ease',
                    transform: isSelected ? 'scale(1.05)' : 'scale(1)',
                  }}
                  onClick={() => !feedback && setSelected(isSelected ? null : tile)}
                >
                  {tile}
                </button>
              );
            })}
          </div>
        )}

        {/* Spacer */}
        <div style={{ flex: 1 }} />

        {/* Action button */}
        {slide.type === 'theory' && (
          <button
            style={{
              width: '100%', padding: '0.95rem',
              background: 'linear-gradient(135deg,#4f46e5,#7c3aed)',
              color: '#fff', border: 'none', borderRadius: 14,
              fontWeight: 800, fontSize: '1rem', cursor: 'pointer',
              boxShadow: '0 4px 0 #3730a3, 0 6px 20px rgba(79,70,229,0.3)',
              letterSpacing: '0.01em', fontFamily: 'inherit',
              transition: 'transform 0.1s, box-shadow 0.1s',
            }}
            onClick={goNext}
            onMouseDown={e => e.currentTarget.style.transform = 'translateY(2px)'}
            onMouseUp={e => e.currentTarget.style.transform = ''}
          >
            Continue →
          </button>
        )}

        {slide.type === 'fillblank' && (
          <button
            style={{
              width: '100%', padding: '0.95rem',
              background: selected && !feedback ? 'linear-gradient(135deg,#4f46e5,#7c3aed)' : '#e2e8f0',
              color: selected && !feedback ? '#fff' : '#94a3b8',
              border: 'none', borderRadius: 14,
              fontWeight: 800, fontSize: '1rem',
              cursor: selected && !feedback ? 'pointer' : 'default',
              boxShadow: selected && !feedback ? '0 4px 0 #3730a3,0 6px 20px rgba(79,70,229,0.3)' : 'none',
              transition: 'all 0.2s ease',
              letterSpacing: '0.01em', fontFamily: 'inherit',
            }}
            onClick={checkAnswer}
            disabled={!selected || !!feedback}
          >
            Check Answer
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
            onClick={() => {
              localStorage.setItem('python_intro_done', '1');
              navigate('/dashboard');
            }}
          >
            Back to Python Path 🎉
          </button>
        )}

      </main>
    </div>
  );
}
