import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

const MAX_HEARTS = 5;

const SLIDES = [
  {
    type: 'theory',
    title: 'What is a Variable? 📦',
    text: 'A variable is a named container that stores a value in memory. When you write code, you constantly need to hold onto data - a username, a score, a price - and variables let you do that.\n\nIn Python, you create a variable by writing a name, the = sign, and a value. Python automatically tracks the type.',
    code: 'name = "Alice"\nage = 25\nheight = 5.6\nis_student = True\n\nprint(name)   # Alice\nprint(age)    # 25',
    bullets: [
      '📦 Variables store data in memory',
      '= is the assignment operator (not equality)',
      '🐍 Python figures out the type automatically',
    ],
  },
  {
    type: 'theory',
    title: 'Variable Naming Rules 🏷️',
    text: 'Python has strict rules for valid variable names - break them and you get a SyntaxError.\n\n✅ Must start with a letter or underscore (_)\n✅ Can contain letters, digits, and underscores\n✅ Case-sensitive: score ≠ Score\n❌ Cannot start with a digit\n❌ Cannot contain spaces or hyphens\n❌ Cannot be a Python keyword (if, for, True…)',
    code: '# Valid names\nuser_score = 100\n_private = "secret"\nitem2 = "chair"\n\n# Invalid names (would crash)\n# 2score = 100    → SyntaxError\n# my-var = "hi"  → SyntaxError\n# for = 5        → SyntaxError',
    tip: 'Convention: use snake_case for variables (words separated by underscores). PEP 8 - Python\'s style guide - recommends it.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'Which of these is a valid Python variable name?',
    codeParts: ['# Pick the valid variable name\n', ' = 42\nprint("Valid!")'],
    answer: 'user_score',
    tiles: ['user_score', '2fast', 'my-var', 'class'],
  },
  {
    type: 'theory',
    title: 'Integers - int 🔢',
    text: 'An integer is a whole number with no decimal point. Python\'s int type can hold any size integer - there is no overflow like in other languages.\n\nIntegers support all arithmetic: + - * // (floor division) ** (power) % (remainder).',
    code: 'score = 100\ntemperature = -5\nyear = 2024\nbig = 1_000_000  # underscores for readability\n\nprint(type(score))     # <class \'int\'>\nprint(10 // 3)         # 3  (floor division)\nprint(10 % 3)          # 1  (remainder)\nprint(2 ** 8)          # 256',
    tip: 'Python integers never overflow - they grow as big as your memory allows. Try 2 ** 100 in the console!',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'Store the integer 42 in a variable called answer.',
    codeParts: ['answer = ', '\nprint(type(answer))  # <class \'int\'>'],
    answer: '42',
    tiles: ['42', '"42"', '42.0', 'True'],
  },
  {
    type: 'theory',
    title: 'Floats - float 🌊',
    text: 'A float is a number with a decimal point. Use floats when you need precision - prices, measurements, percentages, or any calculation that produces a fraction.\n\nBe aware: floats have tiny rounding errors due to how computers store binary decimals.',
    code: 'price = 9.99\npi = 3.14159\ngpa = 3.8\nbody_temp = 98.6\n\nprint(type(price))     # <class \'float\'>\nprint(0.1 + 0.2)       # 0.30000000000000004\nprint(round(0.1 + 0.2, 2))  # 0.3  ← use round()',
    tip: 'float + int arithmetic always produces a float. Example: 5 + 2.0 → 7.0, not 7.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'Which value is a float (decimal number)?',
    codeParts: ['temperature = ', '\nprint(type(temperature))'],
    answer: '36.6',
    tiles: ['36.6', '36', '"36.6"', 'True'],
  },
  {
    type: 'theory',
    title: 'Strings - str 💬',
    text: 'A string is a sequence of characters - letters, numbers, symbols, spaces, even emojis. Wrap any text in single \' \' or double " " quotes and Python treats it as a string.\n\nStrings are immutable - you cannot change individual characters in place.',
    code: 'greeting = "Hello, World!"\ncity = \'Paris\'\nemoji = "🐍"\nmultiline = "Line 1\\nLine 2"\n\nprint(type(greeting))  # <class \'str\'>\nprint(len(greeting))   # 13  ← length\nprint(greeting[0])     # H   ← indexing\nprint(greeting.upper())# HELLO, WORLD!',
    tip: 'Strings have dozens of built-in methods: .upper(), .lower(), .strip(), .replace(), .split(). You\'ll learn them in a dedicated lesson.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'Complete the string assignment for a username.',
    codeParts: ['username = ', '\nprint(username)'],
    answer: '"Alex"',
    tiles: ['"Alex"', 'Alex', '(Alex)', '#Alex'],
  },
  {
    type: 'theory',
    title: 'Booleans - bool ✅',
    text: 'A boolean holds exactly one of two values: True or False (capital first letter - that\'s required in Python).\n\nBooleans are the result of comparisons and conditions. They power every if statement and while loop in your programs.',
    code: 'is_logged_in = True\nhas_premium = False\n\n# Comparisons produce booleans\nprint(10 > 5)     # True\nprint(10 == 5)    # False\nprint(10 != 5)    # True\n\nprint(type(True)) # <class \'bool\'>\nprint(int(True))  # 1  ← booleans are ints!',
    tip: 'In Python, True equals 1 and False equals 0. This means True + True == 2. Booleans are actually a subtype of int.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'Set is_raining to the correct boolean for "yes, it is raining".',
    codeParts: ['is_raining = ', '\nprint(is_raining)'],
    answer: 'True',
    tiles: ['True', 'False', '"True"', '1'],
  },
  {
    type: 'theory',
    title: 'Checking Types with type() 🔍',
    text: 'The built-in type() function returns the data type of any value or variable. It\'s essential for debugging when you\'re not sure what you\'re working with - especially after reading user input or loading data from files.',
    code: 'x = 10\ny = 3.14\nz = "hello"\nw = False\n\nprint(type(x))   # <class \'int\'>\nprint(type(y))   # <class \'float\'>\nprint(type(z))   # <class \'str\'>\nprint(type(w))   # <class \'bool\'>\n\n# Use isinstance() for checks in real code\nprint(isinstance(x, int))  # True',
    tip: 'type() is for inspection. In production code, use isinstance(x, int) instead - it handles subclasses correctly.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'Which function reveals the data type of a variable?',
    codeParts: ['result = ', '(3.14)\nprint(result)  # <class \'float\'>'],
    answer: 'type',
    tiles: ['type', 'print', 'input', 'str'],
  },
  {
    type: 'theory',
    title: 'Type Conversion - Casting 🔄',
    text: 'Python lets you convert between types using built-in functions: int(), float(), str(), and bool().\n\nThis is called type casting or type conversion. It\'s crucial when reading user input (always a string) or mixing int and float math.',
    code: '# str → int / float\nage = int("25")        # 25\nprice = float("9.99")  # 9.99\n\n# number → str\nlabel = str(100)       # "100"\n\n# number → bool\nprint(bool(0))   # False  ← 0 is falsy\nprint(bool(1))   # True   ← non-zero is truthy\nprint(bool(""))  # False  ← empty string is falsy\nprint(bool("hi")) # True',
    tip: 'int("3.14") crashes - you must go through float first: int(float("3.14")) → 3.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'Convert the string "42" into an integer.',
    codeParts: ['number = ', '("42")\nprint(type(number))  # <class \'int\'>'],
    answer: 'int',
    tiles: ['int', 'str', 'float', 'bool'],
  },
  {
    type: 'theory',
    title: 'Multiple Assignment & Reassignment 🔁',
    text: 'Variables are not fixed - you can reassign them as many times as you like. The old value is simply replaced.\n\nPython also supports multiple assignment in one line, and chaining.',
    code: '# Reassignment\nx = 10\nx = 20      # x is now 20, not 10\nx = x + 5   # x is now 25\n\n# Multiple assignment (same value)\na = b = c = 0\nprint(a, b, c)  # 0 0 0\n\n# Unpacking (different values)\nfirst, second, third = 1, 2, 3\nprint(first, second, third)  # 1 2 3\n\n# Swap without a temp variable\nfirst, second = second, first',
    tip: 'The swap trick (a, b = b, a) is pure Python - no temp variable needed. It\'s one of the language\'s most elegant features.',
  },
  {
    type: 'complete',
    title: 'Lesson Complete! 🎉',
    text: 'You now have a solid understanding of Python variables and all four core data types!\n\n✅ Variables store data - use snake_case names\n✅ int - whole numbers (no decimal, no overflow)\n✅ float - decimal numbers (watch for rounding)\n✅ str - text in quotes, immutable, indexable\n✅ bool - True or False, powers all conditions\n✅ type() - inspect any value\'s type\n✅ int(), float(), str(), bool() - convert between types\n✅ Variables can be reassigned; Python supports tuple unpacking',
    code: '# All types working together\nname = "Jordan"      # str\nage = 20             # int\ngpa = 3.85           # float\nis_active = True     # bool\n\nprint(type(name), type(age))\nprint(f"{name} is {age} years old")',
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
      <div style={{ background: '#1e293b', borderRadius: 14, padding: '1.25rem 1.5rem', marginBottom: '1.5rem', fontFamily: "'Fira Code','Courier New',monospace", fontSize: '1rem', lineHeight: 1.8, boxShadow: '0 4px 20px rgba(0,0,0,0.15)', whiteSpace: 'pre-wrap' }}>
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
          {selected || '    '}
        </span>
        <span style={{ color: '#e2e8f0' }}>{after}</span>
      </div>
    );
  }

  return (
    <div style={{ background: '#1e293b', borderRadius: 14, padding: '1.25rem 1.5rem', marginBottom: '1.5rem', fontFamily: "'Fira Code','Courier New',monospace", fontSize: '0.92rem', lineHeight: 1.75, boxShadow: '0 4px 20px rgba(0,0,0,0.15)', overflowX: 'auto' }}>
      <pre style={{ margin: 0, whiteSpace: 'pre-wrap' }}>
        {slide.code.split('\n').map((line, i) => {
          const isComment = line.trim().startsWith('#');
          if (isComment) return <div key={i} style={{ color: '#6a737d', fontStyle: 'italic' }}>{line}</div>;
          const tokens = line.split(/(\"[^"]*\"|'[^']*'|print|input|type|int|float|str|bool|len|round|isinstance|def|if|elif|else|for|while|return|import|from|True|False|None|\b\d+\.?\d*\b)/g);
          return (
            <div key={i}>
              {tokens.map((tok, j) => {
                if (/^\"[^"]*\"$|^'[^']*'$/.test(tok)) return <span key={j} style={{ color: '#98c379' }}>{tok}</span>;
                if (/^(print|input|type|int|float|str|bool|len|round|isinstance|def|if|elif|else|for|while|return|import|from)$/.test(tok)) return <span key={j} style={{ color: '#c792ea' }}>{tok}</span>;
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

export default function PythonVariablesLessonPage() {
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

        <div style={{ fontSize: '0.72rem', fontWeight: 700, color: '#94a3b8', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '0.6rem' }}>
          {slide.type === 'complete' ? 'Complete' : `Step ${slideIdx + 1} of ${SLIDES.length}`}
        </div>

        <h2 style={{ fontSize: '1.55rem', fontWeight: 800, color: '#0f172a', margin: '0 0 0.75rem', letterSpacing: '-0.02em', lineHeight: 1.2 }}>
          {slide.title}
        </h2>

        {slide.instruction && (
          <p style={{ fontSize: '1rem', color: '#475569', margin: '0 0 1.25rem', lineHeight: 1.65 }}>
            {slide.instruction}
          </p>
        )}

        {slide.text && (
          <p style={{ fontSize: '0.97rem', color: '#475569', margin: '0 0 1.4rem', lineHeight: 1.75, whiteSpace: 'pre-line' }}>
            {slide.text}
          </p>
        )}

        {(slide.code || slide.codeParts) && (
          <CodeDisplay slide={slide} selected={selected} feedback={feedback} />
        )}

        {slide.tip && (
          <div style={{ background: '#fffbeb', border: '1.5px solid #fde68a', borderRadius: 12, padding: '0.7rem 1rem', marginBottom: '1.25rem', fontSize: '0.87rem', color: '#92400e', lineHeight: 1.55 }}>
            💡 <strong>Tip:</strong> {slide.tip}
          </div>
        )}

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

        {slide.type === 'fillblank' && (
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem', marginBottom: '1.75rem' }}>
            {slide.tiles.map(tile => {
              const isSelected = selected === tile;
              return (
                <button
                  key={tile}
                  style={{
                    padding: '0.6rem 1.15rem', borderRadius: 10,
                    border: `2px solid ${isSelected ? '#4f46e5' : '#e2e8f0'}`,
                    background: isSelected ? '#eef2ff' : '#fff',
                    color: isSelected ? '#4f46e5' : '#1e293b',
                    fontWeight: 700, fontSize: '0.93rem', cursor: 'pointer',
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

        <div style={{ flex: 1 }} />

        {slide.type === 'theory' && (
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
              transition: 'all 0.2s ease', letterSpacing: '0.01em', fontFamily: 'inherit',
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
              localStorage.setItem('python_variables_done', '1');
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
