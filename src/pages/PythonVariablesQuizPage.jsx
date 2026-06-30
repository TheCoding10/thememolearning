import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

const MAX_HEARTS = 5;

const SLIDES = [
  {
    type: 'mcq',
    title: 'Question 1 of 12 🧠',
    question: 'What does this code create?',
    code: 'score = 100',
    answer: 'A variable named score that holds 100',
    tiles: [
      'A constant that can never change',
      'A variable named score that holds 100',
      'A function called score',
      'A comment that Python ignores',
    ],
    explanation: 'score = 100 creates a variable - a named container in memory - and stores the value 100 inside it. The = sign is the assignment operator; it puts the right-side value into the left-side name. You can read or change score any time after this line.',
  },
  {
    type: 'mcq',
    title: 'Question 2 of 12 🧠',
    question: 'Which of these is a valid Python variable name?',
    answer: 'first_name',
    tiles: ['1score', 'first-name', 'first_name', 'for'],
    explanation: 'Variable names must start with a letter or underscore and can only contain letters, digits, and underscores. 1score starts with a digit, first-name uses a hyphen (the minus operator), and for is a reserved keyword. first_name is valid and follows the snake_case convention recommended by PEP 8.',
  },
  {
    type: 'mcq',
    title: 'Question 3 of 12 🧠',
    question: 'What will this code output?',
    code: 'x = 42\nprint(type(x))',
    answer: "<class 'int'>",
    tiles: ["42", "int", "<class 'int'>", "<class 'number'>"],
    explanation: 'type() returns a type object - when printed it shows <class \'int\'>. The word "class" tells you Python\'s types are all implemented as classes. 42 has no decimal point, so Python assigns it the int (integer) type automatically.',
  },
  {
    type: 'mcq',
    title: 'Question 4 of 12 🧠',
    question: 'What will this code output?',
    code: 'price = 9.99\nprint(type(price))',
    answer: "<class 'float'>",
    tiles: ["<class 'int'>", "<class 'double'>", "<class 'float'>", "<class 'decimal'>"],
    explanation: 'Any number written with a decimal point becomes a float. Python has no "double" or "decimal" type - all decimal numbers use float (64-bit double precision internally). type(price) prints <class \'float\'>.',
  },
  {
    type: 'mcq',
    title: 'Question 5 of 12 🧠',
    question: 'What will this code output?',
    code: 'word = "hello"\nprint(type(word))',
    answer: "<class 'str'>",
    tiles: ["<class 'char'>", "<class 'text'>", "<class 'str'>", "<class 'string'>"],
    explanation: 'Text wrapped in quotes is a str (string). Python has no separate "char" type for single characters - even a single letter like "h" is still a str. The type name is str, so type() prints <class \'str\'>.',
  },
  {
    type: 'mcq',
    title: 'Question 6 of 12 🧠',
    question: 'What will this code output?',
    code: 'print(10 > 5)',
    answer: 'True',
    tiles: ['10', '5', 'True', '1'],
    explanation: 'Comparison operators like > return a boolean - either True or False. 10 is greater than 5, so the expression evaluates to True (capital T). Note that printing True gives the word True, not the number 1, even though bool is a subclass of int.',
  },
  {
    type: 'mcq',
    title: 'Question 7 of 12 🧠',
    question: 'Which line will cause a NameError?',
    code: 'is_active = True\nIs_Active = False\nprint(is_active)',
    answer: 'Nothing - print(is_active) outputs True',
    tiles: [
      'Nothing - print(is_active) outputs True',
      'NameError - True must be lowercase',
      'NameError - is_active and Is_Active are the same',
      'SyntaxError - cannot use underscore in names',
    ],
    explanation: 'Python is case-sensitive: is_active and Is_Active are two completely separate variables. is_active was set to True, so print(is_active) outputs True without error. No NameError occurs here - both variables exist, they just hold different values.',
  },
  {
    type: 'mcq',
    title: 'Question 8 of 12 🧠',
    question: 'What will this code output?',
    code: 'result = int("25")\nprint(result)',
    answer: '25',
    tiles: ['"25"', '25', '25.0', 'Error'],
    explanation: 'int() converts a value to an integer. int("25") strips the string\'s quotes and gives back the whole number 25. This is type casting - essential when handling user input, since input() always returns a string and you need to cast it before doing math.',
  },
  {
    type: 'mcq',
    title: 'Question 9 of 12 🧠',
    question: 'What will this code output?',
    code: 'result = float(5)\nprint(result)',
    answer: '5.0',
    tiles: ['5', '5.0', '"5.0"', 'Error'],
    explanation: 'float() converts an integer to a floating-point number. float(5) becomes 5.0 - Python adds the decimal to show it\'s now a float. This matters when you need decimal math: 5 / 2 already gives 2.5 in Python 3, but explicitly using float makes the intended type clear.',
  },
  {
    type: 'mcq',
    title: 'Question 10 of 12 🧠',
    question: 'What will this code output?',
    code: 'label = str(100)\nprint(type(label))',
    answer: "<class 'str'>",
    tiles: ["<class 'int'>", "<class 'float'>", "<class 'str'>", "Error"],
    explanation: 'str() converts any value into its string form. str(100) turns the integer 100 into the string "100". This is necessary whenever you want to join a number with text using + - without str(), Python raises a TypeError because you can\'t add an int and a str directly.',
  },
  {
    type: 'mcq',
    title: 'Question 11 of 12 🧠',
    question: 'What will this code output?',
    code: 'x = 5\nx = 20\nprint(x)',
    answer: '20',
    tiles: ['5', '20', '25', 'Error'],
    explanation: 'Variables can be reassigned - each new assignment simply replaces the old value. x starts at 5, then gets overwritten with 20. When print(x) runs, x holds 20, so that\'s what gets printed. The original value 5 is gone.',
  },
  {
    type: 'mcq',
    title: 'Question 12 of 12 🧠',
    question: 'What will this code output?',
    code: 'a = b = c = 0\nprint(a, b, c)',
    answer: '0 0 0',
    tiles: ['0', '0 0 0', 'a b c', 'Error'],
    explanation: 'Python allows chained assignment: a = b = c = 0 sets all three variables to 0 in a single line. Python evaluates the right side (0) first, then assigns it to each name from right to left. print(a, b, c) prints all three separated by spaces: 0 0 0.',
  },
  {
    type: 'complete',
    title: 'Quiz Complete! 🎉',
    text: "Outstanding! You've mastered Python Variables & Data Types!\n\n✅ Variables are named containers - created with the = operator\n✅ int holds whole numbers, float holds decimals\n✅ str holds text in quotes, bool holds True or False\n✅ Python is case-sensitive - score and Score are different\n✅ type() shows the data type of any value\n✅ int(), float(), str() cast between types\n✅ Variables can be reassigned - the old value is replaced\n✅ Chained assignment: a = b = c = 0 sets all three at once",
    code: '# All four types in action\nname = "Jordan"      # str\nage = 20             # int\ngpa = 3.85           # float\nis_active = True     # bool\n\nprint(type(name))    # <class \'str\'>\nprint(int("30"))     # 30\nprint(float(7))      # 7.0\na = b = c = 0\nprint(a, b, c)       # 0 0 0',
  },
];

function CodeBlock({ code }) {
  return (
    <div style={{ background: '#1e293b', borderRadius: 14, padding: '1.25rem 1.5rem', marginBottom: '1.25rem', fontFamily: "'Fira Code','Courier New',monospace", fontSize: '0.92rem', lineHeight: 1.75, boxShadow: '0 4px 20px rgba(0,0,0,0.15)', overflowX: 'auto' }}>
      <pre style={{ margin: 0, whiteSpace: 'pre-wrap' }}>
        {code.split('\n').map((line, i) => {
          const isComment = line.trim().startsWith('#');
          if (isComment) return <div key={i} style={{ color: '#6a737d', fontStyle: 'italic' }}>{line}</div>;
          const tokens = line.split(/(\"[^"]*\"|'[^']*'|print|input|type|int|float|str|bool|len|isinstance|def|if|elif|else|for|while|return|pass|True|False|None|\b\d+\.?\d*\b)/g);
          return (
            <div key={i}>
              {tokens.map((tok, j) => {
                if (/^\"[^"]*\"$|^'[^']*'$/.test(tok)) return <span key={j} style={{ color: '#98c379' }}>{tok}</span>;
                if (/^(print|input|type|int|float|str|bool|len|isinstance|def|if|elif|else|for|while|return|pass)$/.test(tok)) return <span key={j} style={{ color: '#c792ea' }}>{tok}</span>;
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

export default function PythonVariablesQuizPage() {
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

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.6rem' }}>
          <span style={{ fontSize: '0.72rem', fontWeight: 700, color: '#7c3aed', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
            {slide.type === 'complete' ? 'Complete' : 'Quiz · Variables and Data Types'}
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
