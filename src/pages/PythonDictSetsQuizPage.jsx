import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

const MAX_HEARTS = 5;

const SLIDES = [
  {
    type: 'mcq',
    title: 'Question 1 of 12 🧠',
    question: 'What does a Python dictionary store?',
    code: 'person = {"name": "Alice", "age": 25}',
    answer: 'Key-value pairs',
    tiles: ['Ordered numbers', 'Key-value pairs', 'Unique items only', 'A single value'],
    explanation: 'A dictionary maps each key to a value - like a word in a real dictionary mapping to its definition. You look up values by key (a meaningful label), not by position like a list.',
  },
  {
    type: 'mcq',
    title: 'Question 2 of 12 🧠',
    question: 'What will this code output?',
    code: 'person = {"name": "Alice", "age": 25}\nprint(person["name"])',
    answer: 'Alice',
    tiles: ['"Alice"', '25', 'name', 'Alice'],
    explanation: 'person["name"] looks up the value stored under the key "name", which is "Alice". print() displays the value without surrounding quotes - the output is Alice, not "Alice".',
  },
  {
    type: 'mcq',
    title: 'Question 3 of 12 🧠',
    question: 'Which key fills in the ___ to print "A"?',
    code: 'student = {"name": "Sam", "grade": "A"}\nprint(student[___])',
    answer: '"grade"',
    tiles: ['"name"', 'grade', '0', '"grade"'],
    explanation: 'Dictionary keys are strings here, so they need quotes inside the brackets. student["grade"] fetches "A". Without quotes, grade would be a variable name - causing a NameError since no variable named grade exists.',
  },
  {
    type: 'mcq',
    title: 'Question 4 of 12 🧠',
    question: 'What does this code output?',
    code: 'car = {"brand": "Toyota"}\nprint(car.get("color", "unknown"))',
    answer: 'unknown',
    tiles: ['None', 'Error', 'color', 'unknown'],
    explanation: '.get(key, default) returns the default value when the key doesn\'t exist - it never raises a KeyError. Since "color" isn\'t in the dict, it returns the fallback "unknown". Without a default, .get() would return None.',
  },
  {
    type: 'mcq',
    title: 'Question 5 of 12 🧠',
    question: 'Which of these is a valid Python dictionary?',
    answer: '{"name": "Alice"}',
    tiles: ['["name": "Alice"]', '("name", "Alice")', '{"name": "Alice"}', '"name" = "Alice"'],
    explanation: 'Dictionaries use curly braces {} with a colon : between each key and its value. Square brackets [] create a list. Parentheses () create a tuple. "name" = "Alice" is invalid syntax entirely.',
  },
  {
    type: 'mcq',
    title: 'Question 6 of 12 🧠',
    question: 'Which method fills in the ___ to loop over both keys and values?',
    code: 'scores = {"Alice": 95, "Bob": 87}\nfor name, score in scores.___():\n    print(name, score)',
    answer: 'items',
    tiles: ['keys', 'values', 'pairs', 'items'],
    explanation: '.items() returns each key-value pair as a tuple that unpacks into two loop variables (name and score). .keys() gives only keys, .values() gives only values, and .pairs() does not exist - it raises an AttributeError.',
  },
  {
    type: 'mcq',
    title: 'Question 7 of 12 🧠',
    question: 'Which correctly loops over both keys and values?',
    answer: 'for k, v in data.items():',
    tiles: ['for k, v in data.pairs():', 'for k, v in data.entries():', 'for k, v in data.items():', 'for k, v in data.all():'],
    explanation: '.items() is the only valid method that returns key-value pairs for looping. .pairs(), .entries(), and .all() do not exist on Python dictionaries - calling any of them raises an AttributeError.',
  },
  {
    type: 'mcq',
    title: 'Question 8 of 12 🧠',
    question: 'How does Python find a value in a dictionary?',
    code: 'person = {"name": "Alice", "age": 25}\nprint(person["age"])',
    answer: 'By the key name directly',
    tiles: ['Searches every key in order', 'By the key name directly', 'By position - "age" is index 1', 'Alphabetically by key'],
    explanation: 'Dictionaries use hash tables internally - when you write person["age"], Python computes a hash of "age" and jumps straight to the value. It does not scan positions. This makes dict lookups extremely fast regardless of size.',
  },
  {
    type: 'mcq',
    title: 'Question 9 of 12 🧠',
    question: 'Which of these is NOT a valid dictionary method?',
    answer: 'append()',
    tiles: ['keys()', 'values()', 'append()', 'items()'],
    explanation: 'append() is a list method, not a dictionary method. Calling .append() on a dict raises AttributeError. To add a new key-value pair to a dict, assign directly: dict[key] = value. No special method is needed.',
  },
  {
    type: 'mcq',
    title: 'Question 10 of 12 🧠',
    question: 'What does this code output?',
    code: 'nums = {1, 2, 2, 3, 3, 3}\nprint(len(nums))',
    answer: '3',
    tiles: ['6', '1', '3', 'Error'],
    explanation: 'This creates a set, which automatically removes duplicates. {1, 2, 2, 3, 3, 3} becomes {1, 2, 3} - only the three unique values are kept. len() counts those unique items, so the output is 3, not 6.',
  },
  {
    type: 'mcq',
    title: 'Question 11 of 12 🧠',
    question: 'What happens when you access a key that doesn\'t exist?',
    code: 'data = {"x": 10}\nprint(data["y"])',
    answer: 'Raises a KeyError',
    tiles: ['Prints None', 'Prints 0', 'Raises a KeyError', 'Creates key "y"'],
    explanation: 'Accessing a missing key with [] always raises a KeyError - Python never silently returns None or creates the key. The safe alternatives are data.get("y") which returns None, or data.get("y", 0) to supply a default value.',
  },
  {
    type: 'mcq',
    title: 'Question 12 of 12 🧠',
    question: 'Which correctly creates an empty set?',
    answer: 'empty = set()',
    tiles: ['empty = {}', 'empty = []', 'empty = set()', 'empty = ()'],
    explanation: '{} creates an empty dictionary, not an empty set - Python assumes {} means dict when there are no items inside. To create an empty set you must call set() explicitly. [] makes a list and () makes a tuple.',
  },
  {
    type: 'complete',
    title: 'Quiz Complete! 🎉',
    text: 'Outstanding! You\'ve mastered Dictionaries and Sets!\n\n✅ Dicts store key-value pairs - access by key, not position\n✅ dict["key"] - direct access; raises KeyError if missing\n✅ dict.get("key", default) - safe access, no crash\n✅ dict[key] = value - adds OR updates the key\n✅ .keys() .values() .items() - loop helpers\n✅ for k, v in dict.items() - loop over both\n✅ Sets {} - unique, unordered; duplicates removed\n✅ set() - creates empty set ({} makes empty dict!)\n✅ Missing key with [] → always KeyError',
    code: '# Dicts and Sets mastered!\nperson = {"name": "Alice", "age": 25}\nprint(person.get("city", "unknown"))  # unknown\n\nfor key, val in person.items():\n    print(f"{key}: {val}")\n\nunique = set([1, 2, 2, 3, 3])  # {1, 2, 3}',
  },
];

function CodeBlock({ code }) {
  return (
    <div style={{ background: '#1e293b', borderRadius: 14, padding: '1.25rem 1.5rem', marginBottom: '1.25rem', fontFamily: "'Fira Code','Courier New',monospace", fontSize: '0.92rem', lineHeight: 1.75, boxShadow: '0 4px 20px rgba(0,0,0,0.15)', overflowX: 'auto' }}>
      <pre style={{ margin: 0, whiteSpace: 'pre-wrap' }}>
        {code.split('\n').map((line, i) => {
          const isComment = line.trim().startsWith('#');
          if (isComment) return <div key={i} style={{ color: '#6a737d', fontStyle: 'italic' }}>{line}</div>;
          const tokens = line.split(/(\"[^"]*\"|'[^']*'|print|input|len|int|float|str|bool|set|dict|list|def|return|for|while|if|elif|else|del|in|not|and|or|True|False|None|\b\d+\.?\d*\b)/g);
          return (
            <div key={i}>
              {tokens.map((tok, j) => {
                if (/^\"[^"]*\"$|^'[^']*'$/.test(tok)) return <span key={j} style={{ color: '#98c379' }}>{tok}</span>;
                if (/^(print|input|len|int|float|str|bool|set|dict|list|def|return|for|while|if|elif|else|del|in|not|and|or)$/.test(tok)) return <span key={j} style={{ color: '#c792ea' }}>{tok}</span>;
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

export default function PythonDictSetsQuizPage() {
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
            {slide.type === 'complete' ? 'Complete' : 'Quiz · Dictionaries and Sets'}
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
