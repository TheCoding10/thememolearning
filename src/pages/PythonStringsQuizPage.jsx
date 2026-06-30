import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

const MAX_HEARTS = 5;

const SLIDES = [
  {
    type: 'mcq',
    title: 'Question 1 of 12 🧠',
    question: 'What type of data does a Python string store?',
    code: 'greeting = "Hello!"\nname = \'Python\'\nprint(type(greeting))  # <class \'str\'>',
    answer: 'Text - any characters',
    tiles: ['Only letters', 'Text - any characters', 'Only integers', 'True or False'],
    explanation: 'A string can hold any characters - letters, digits, spaces, punctuation, even emoji. "Hello123!?" is a perfectly valid string. The type() function confirms it as str - Python\'s built-in text type.',
  },
  {
    type: 'mcq',
    title: 'Question 2 of 12 🧠',
    question: 'What will this code output?',
    code: 'print("ha" * 3)',
    answer: 'hahaha',
    tiles: ['ha ha ha', 'ha3', 'Error', 'hahaha'],
    explanation: 'The * operator repeats a string the specified number of times with no spaces or separators. "ha" * 3 gives hahaha directly - not "ha ha ha". This also works for building dividers: print("-" * 40).',
  },
  {
    type: 'mcq',
    title: 'Question 3 of 12 🧠',
    question: 'Complete the blank so the f-string prints the name variable\'s value.',
    code: 'name = "Alice"\nprint(f"Hi, ___!")',
    answer: '{name}',
    tiles: ['name', '{name}', '(name)', '[name]'],
    explanation: 'Inside an f-string, variables must be wrapped in {} curly braces. Python sees {name} and substitutes the variable\'s value at runtime - giving "Hi, Alice!". Without the curly braces, Python treats "name" as plain text and prints it literally.',
  },
  {
    type: 'mcq',
    title: 'Question 4 of 12 🧠',
    question: 'What does this code print?',
    code: 'word = "Python"\nprint(word[0:3])',
    answer: 'Pyt',
    tiles: ['Pyth', 'Pyt', 'ython', 'P'],
    explanation: 'Slicing [start:stop] extracts characters from index start up to (not including) stop. word[0:3] captures indexes 0, 1, 2 - the characters P, y, t - giving "Pyt". Index 3 (\'h\') is excluded because the stop index is always exclusive.',
  },
  {
    type: 'mcq',
    title: 'Question 5 of 12 🧠',
    question: 'Which of these is a valid Python f-string?',
    answer: 'f"Score: {score}"',
    tiles: ['"Score: {score}"', 'f"Score: score"', 'format("Score:", score)', 'f"Score: {score}"'],
    explanation: 'A valid f-string needs both the f prefix before the quote AND curly braces {} around the variable name. Without f, Python prints {score} as literal text. Without {}, the variable name is treated as text and never substituted. format() is an older, less readable alternative.',
  },
  {
    type: 'mcq',
    title: 'Question 6 of 12 🧠',
    question: 'Complete the blank to remove whitespace from both ends of the string.',
    code: 'raw = "  hello  "\nresult = raw.___()\nprint(result)  # hello',
    answer: 'strip',
    tiles: ['trim', 'clean', 'split', 'strip'],
    explanation: 'strip() removes all leading and trailing whitespace - spaces, tabs, and newlines - from both ends of a string. Use lstrip() for the left side only, rstrip() for the right only. strip() is the most essential string-cleaning tool when handling user input or file data.',
  },
  {
    type: 'mcq',
    title: 'Question 7 of 12 🧠',
    question: 'Which line correctly splits "hello world" into a list of words?',
    answer: '"hello world".split()',
    tiles: ['"hello world".join()', '"hello world".find()', '"hello world".split()', '"hello world".strip()'],
    explanation: 'split() with no argument splits on any whitespace and removes extra spaces automatically, giving ["hello", "world"]. split(",") splits on commas specifically. join() does the reverse - it joins a list back into one string. find() searches for a substring and returns an index.',
  },
  {
    type: 'mcq',
    title: 'Question 8 of 12 🧠',
    question: 'What does a negative index like -1 refer to in a Python string?',
    code: 'word = "Python"\nprint(word[-1])  # n',
    answer: 'The last character',
    tiles: ['Index 0', 'The last character', 'An invalid index', 'The middle character'],
    explanation: 'Negative indexing counts from the end of the string. -1 is the last character, -2 is second-to-last, and so on. word[-1] gives \'n\' from "Python" without needing to calculate len(word) - 1. Negative indexing works identically on lists and tuples too.',
  },
  {
    type: 'mcq',
    title: 'Question 9 of 12 🧠',
    question: 'Which of these is NOT a valid Python string method?',
    answer: 'append()',
    tiles: ['count()', 'replace()', 'append()', 'strip()'],
    explanation: 'append() belongs to lists, not strings. Because strings are immutable, there is no method to add characters to the end. Strings have count(), replace(), strip(), split(), upper(), lower(), find(), and many others - but never append(). Trying string.append("x") raises an AttributeError.',
  },
  {
    type: 'mcq',
    title: 'Question 10 of 12 🧠',
    question: 'What will this code output?',
    code: 'text = "Banana"\nprint(text.upper().count("A"))',
    answer: '3',
    tiles: ['0', '1', '3', 'Error'],
    explanation: 'Method chaining applies operations left to right. .upper() converts "Banana" to "BANANA" first. Then .count("A") counts all uppercase A characters - B·A·N·A·N·A - finding 3. Without .upper() first, "Banana".count("A") would return 0, since the lowercase a\'s don\'t match uppercase "A" - strings are case-sensitive.',
  },
  {
    type: 'mcq',
    title: 'Question 11 of 12 🧠',
    question: 'What happens when find() searches for a substring that doesn\'t exist?',
    code: 'text = "hello"\nprint(text.find("z"))',
    answer: 'Returns -1',
    tiles: ['Raises a ValueError', 'Returns None', 'Returns False', 'Returns -1'],
    explanation: 'find() never crashes - it returns -1 when the substring isn\'t found. This is by design: you can safely call find() and check if the result is -1 before using it as an index. In contrast, index() raises a ValueError on a missing target - making find() the safer, more defensive choice.',
  },
  {
    type: 'mcq',
    title: 'Question 12 of 12 🧠',
    question: 'Which correctly counts how many times "a" appears in "banana"?',
    answer: '"banana".count("a")',
    tiles: ['"banana".find("a")', '"banana".index("a")', '"banana".count("a")', 'len("banana", "a")'],
    explanation: 'count("a") returns the total number of matches - "banana" has 3 a\'s, so it returns 3. find("a") returns only the index of the first match (1). index("a") does the same but raises a ValueError if not found. len() takes exactly one argument - len("banana", "a") raises a TypeError.',
  },
  {
    type: 'complete',
    title: 'Quiz Complete! 🎉',
    text: 'Excellent! You\'ve mastered Strings and Text Processing!\n\n✅ Strings store any characters - str is Python\'s text type\n✅ + joins strings; * repeats them\n✅ f-strings embed variables with {curly braces}\n✅ Slicing [start:stop] is exclusive at the stop index\n✅ -1 is always the last character in any sequence\n✅ strip() cleans whitespace; split() / join() are opposites\n✅ find() returns -1 on failure - never crashes\n✅ Strings are immutable - no append(), only new strings',
    code: '# You\'ve mastered Python strings!\nname = "String Expert"\nprint(f"Great work, {name}! 🎉")\nprint(name.upper())',
  },
];

function CodeBlock({ code }) {
  return (
    <div style={{ background: '#1e293b', borderRadius: 14, padding: '1.25rem 1.5rem', marginBottom: '1.25rem', fontFamily: "'Fira Code','Courier New',monospace", fontSize: '0.92rem', lineHeight: 1.75, boxShadow: '0 4px 20px rgba(0,0,0,0.15)', overflowX: 'auto' }}>
      <pre style={{ margin: 0, whiteSpace: 'pre-wrap' }}>
        {code.split('\n').map((line, i) => {
          const isComment = line.trim().startsWith('#');
          if (isComment) return <div key={i} style={{ color: '#6a737d', fontStyle: 'italic' }}>{line}</div>;
          const tokens = line.split(/(\"[^"]*\"|'[^']*'|print|input|len|int|str|float|type|in|not|for|while|if|elif|else|def|return|and|or|True|False|None|\b\d+\b)/g);
          return (
            <div key={i}>
              {tokens.map((tok, j) => {
                if (/^\"[^"]*\"$|^'[^']*'$/.test(tok)) return <span key={j} style={{ color: '#98c379' }}>{tok}</span>;
                if (/^(print|input|len|int|str|float|type|in|not|for|while|if|elif|else|def|return|and|or)$/.test(tok)) return <span key={j} style={{ color: '#c792ea' }}>{tok}</span>;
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

export default function PythonStringsQuizPage() {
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
            {slide.type === 'complete' ? 'Complete' : 'Quiz · Strings and Text Processing'}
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
