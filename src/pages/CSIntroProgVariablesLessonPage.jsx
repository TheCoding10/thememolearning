import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

const MAX_HEARTS = 5;

const SLIDES = [
  {
    type: 'theory',
    title: 'What is a Variable? 📦',
    text: 'A variable is a named container that stores a value in your program. Think of it like a labeled box - you put something inside, give it a name, and can use or change that value whenever you need it.\n\nWithout variables, programs couldn\'t remember anything. Every username, score, price, or piece of text in a real app is stored in a variable.',
    bullets: [
      '📦 A variable has a name and holds a value',
      '= is the assignment operator - it stores a value',
      '🔄 You can change (reassign) a variable\'s value any time',
      '🐍 We\'ll use Python as our example language throughout',
    ],
    tip: 'The = sign in programming does NOT mean "equals" like in math. It means "store this value in this name." So name = "Alice" puts the text Alice into a box called name.',
    code: '# Storing values in variables\nname = "Alice"\nage = 20\nheight = 5.6\nis_student = True\n\nprint(name)    # Alice\nprint(age)     # 20',
  },
  {
    type: 'theory',
    title: 'Naming Your Variables 🏷️',
    text: 'Variable names must follow rules - break them and your program crashes with a SyntaxError.\n\n✅ Start with a letter or underscore (_)\n✅ Can contain letters, digits, underscores\n✅ Case-sensitive: score ≠ Score\n❌ Cannot start with a number\n❌ Cannot have spaces or hyphens\n❌ Cannot be a reserved word (if, for, True…)',
    code: '# Valid names\nuser_score = 100\n_private = "secret"\nitem2 = "chair"\n\n# These would CRASH:\n# 2score = 100   → SyntaxError\n# my-var = "hi"  → SyntaxError\n# for = 5        → SyntaxError',
    tip: 'Convention: use snake_case - all lowercase words joined by underscores. Example: first_name, total_price, is_logged_in. It makes code much easier to read.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'Which of these is a valid variable name?',
    codeParts: ['# Pick the valid variable name\n', ' = 42\nprint("Valid!")'],
    answer: 'user_score',
    tiles: ['user_score', '2fast', 'my-var', 'for'],
  },
  {
    type: 'theory',
    title: 'Data Type 1 - Integers (int) 🔢',
    text: 'An integer is a whole number - no decimal point. Integers are used for counting, scores, ages, positions in a list, or any value that is always a whole amount.\n\nAll the standard arithmetic operators work on integers.',
    code: 'score = 100\ntemperature = -5\nyear = 2024\n\nprint(type(score))   # <class \'int\'>\nprint(10 + 3)        # 13\nprint(10 - 3)        # 7\nprint(10 * 3)        # 30\nprint(10 // 3)       # 3  ← floor division\nprint(10 % 3)        # 1  ← remainder\nprint(2 ** 8)        # 256 ← power',
    tip: 'Notice // (two slashes) for floor division - it gives the whole number result with no remainder. 10 // 3 is 3, not 3.33.',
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
    title: 'Data Type 2 - Floats (float) 🌊',
    text: 'A float is a number with a decimal point. Use floats for prices, measurements, percentages, or any value that can be fractional.\n\nMix an int and a float in arithmetic and the result is always a float.',
    code: 'price = 9.99\npi = 3.14159\ngpa = 3.8\n\nprint(type(price))      # <class \'float\'>\nprint(5 + 2.0)          # 7.0  ← int + float = float\nprint(0.1 + 0.2)        # 0.30000000000000004\nprint(round(0.1 + 0.2, 2))  # 0.3  ← use round()!',
    tip: 'Floats have tiny rounding errors because computers store decimals in binary. Always use round() when displaying money or measurements.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'Which value is a float (has a decimal)?',
    codeParts: ['temperature = ', '\nprint(type(temperature))'],
    answer: '36.6',
    tiles: ['36.6', '36', '"36.6"', 'True'],
  },
  {
    type: 'theory',
    title: 'Data Type 3 - Strings (str) 💬',
    text: 'A string is a sequence of characters - letters, numbers, spaces, punctuation, even emojis. Wrap any text in single \' \' or double " " quotes and it becomes a string.\n\nStrings are used for names, messages, URLs, file paths - basically all text data.',
    code: 'greeting = "Hello, World!"\ncity = \'Paris\'\nusername = "player_1"\n\nprint(type(greeting))   # <class \'str\'>\nprint(len(greeting))    # 13 ← character count\nprint(greeting[0])      # H  ← first character\nprint(greeting.upper()) # HELLO, WORLD!',
    tip: 'Strings are immutable - you can\'t change one character. Instead you create a new string. greeting[0] = "J" would crash - you\'d need to rebuild the string.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'Complete the string assignment to store a username.',
    codeParts: ['username = ', '\nprint(username)'],
    answer: '"Alex"',
    tiles: ['"Alex"', 'Alex', '(Alex)', '#Alex'],
  },
  {
    type: 'theory',
    title: 'Data Type 4 - Booleans (bool) ✅',
    text: 'A boolean holds exactly one of two values: True or False. The capital first letter is required in Python.\n\nBooleans are the result of every comparison and condition - they power if statements, loops, and logic in your programs.',
    code: 'is_logged_in = True\nhas_premium = False\n\n# Comparisons produce booleans\nprint(10 > 5)      # True\nprint(10 == 5)     # False\nprint(10 != 5)     # True\n\nprint(type(True))  # <class \'bool\'>\nprint(int(True))   # 1\nprint(int(False))  # 0',
    tip: 'In Python, True equals 1 and False equals 0 - booleans are actually a subtype of int. This means you can add them: True + True == 2.',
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
    title: 'Checking & Converting Types 🔄',
    text: 'Use type() to inspect any variable\'s type while debugging. Use int(), float(), str(), and bool() to convert between types - this is called type casting.\n\nType casting is essential when reading user input, which always arrives as a string.',
    code: '# Check type\nprint(type(42))       # <class \'int\'>\nprint(type(3.14))     # <class \'float\'>\nprint(type("hi"))     # <class \'str\'>\n\n# Convert types\nage = int("25")        # str → int\nprice = float("9.99") # str → float\nlabel = str(100)       # int → str\n\nprint(bool(0))   # False  ← 0 is falsy\nprint(bool(1))   # True   ← non-zero is truthy',
    tip: 'int("3.14") crashes. Go through float first: int(float("3.14")) → 3.',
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
    type: 'complete',
    title: 'Lesson Complete! 🎉',
    text: 'Great work! You now understand variables and all four core data types.\n\n✅ Variables - named containers that store values\n✅ Naming rules - snake_case, no digits at start, no spaces\n✅ int - whole numbers, all arithmetic operators\n✅ float - decimal numbers, watch for rounding\n✅ str - text in quotes, immutable, indexable\n✅ bool - True or False, powers all conditions\n✅ type() - inspect any variable\'s type\n✅ int(), float(), str(), bool() - convert between types',
    code: '# All four types working together\nname = "Jordan"      # str\nage = 20             # int\ngpa = 3.85           # float\nis_active = True     # bool\n\nprint(type(name), type(age))\nprint(f"{name} is {age} years old")',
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

export default function CSIntroProgVariablesLessonPage() {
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

      <header style={{ background: '#fff', borderBottom: '1px solid #e5e7eb', padding: '0.7rem 1.2rem', display: 'flex', alignItems: 'center', gap: '0.9rem', position: 'sticky', top: 0, zIndex: 10, boxShadow: '0 1px 4px rgba(0,0,0,0.06)' }}>
        <Link to="/courses/cs/intro-to-programming" style={{ color: '#365314', fontWeight: 700, textDecoration: 'none', fontSize: '1.2rem', lineHeight: 1, flexShrink: 0 }}>✕</Link>
        <div style={{ flex: 1, height: 12, background: '#e5e7eb', borderRadius: 999, overflow: 'hidden' }}>
          <div style={{
            height: '100%', width: `${progress}%`,
            background: 'linear-gradient(90deg,#84cc16,#365314)',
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
          <p style={{ fontSize: '0.97rem', color: '#475569', margin: '0 0 1.2rem', lineHeight: 1.75, whiteSpace: 'pre-line' }}>
            {slide.text}
          </p>
        )}

        {slide.bullets && (
          <ul style={{ margin: '0 0 1.2rem', padding: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            {slide.bullets.map((b, i) => (
              <li key={i} style={{
                fontSize: '0.9rem', color: '#334155', lineHeight: 1.55,
                background: '#f1f5f9', borderRadius: 10,
                padding: '0.55rem 0.9rem',
                borderLeft: '3px solid #84cc16',
              }}>
                {b}
              </li>
            ))}
          </ul>
        )}

        {slide.tip && (
          <div style={{
            background: '#f0fdf4', border: '1.5px solid #86efac',
            borderRadius: 12, padding: '0.7rem 1rem',
            marginBottom: '1.2rem', display: 'flex', gap: '0.6rem', alignItems: 'flex-start',
          }}>
            <span style={{ fontSize: '1rem', flexShrink: 0, marginTop: 1 }}>💡</span>
            <p style={{ margin: 0, fontSize: '0.88rem', color: '#166534', lineHeight: 1.6 }}>{slide.tip}</p>
          </div>
        )}

        {(slide.code || slide.codeParts) && (
          <CodeDisplay slide={slide} selected={selected} feedback={feedback} />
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
                    padding: '0.6rem 1.15rem',
                    borderRadius: 10,
                    border: `2px solid ${isSelected ? '#84cc16' : '#e2e8f0'}`,
                    background: isSelected ? '#f7fee7' : '#fff',
                    color: isSelected ? '#365314' : '#1e293b',
                    fontWeight: 700, fontSize: '0.93rem',
                    cursor: 'pointer',
                    fontFamily: "'Fira Code','Courier New',monospace",
                    boxShadow: isSelected ? '0 0 0 3px rgba(132,204,22,0.2)' : '0 2px 4px rgba(0,0,0,0.06)',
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
              background: 'linear-gradient(135deg,#84cc16,#365314)',
              color: '#fff', border: 'none', borderRadius: 14,
              fontWeight: 800, fontSize: '1rem', cursor: 'pointer',
              boxShadow: '0 4px 0 #1a2e05,0 6px 20px rgba(84,130,22,0.3)',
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
              background: selected && !feedback ? 'linear-gradient(135deg,#84cc16,#365314)' : '#e2e8f0',
              color: selected && !feedback ? '#fff' : '#94a3b8',
              border: 'none', borderRadius: 14,
              fontWeight: 800, fontSize: '1rem',
              cursor: selected && !feedback ? 'pointer' : 'default',
              boxShadow: selected && !feedback ? '0 4px 0 #1a2e05,0 6px 20px rgba(84,130,22,0.3)' : 'none',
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
              background: 'linear-gradient(135deg,#84cc16,#365314)',
              color: '#fff', border: 'none', borderRadius: 14,
              fontWeight: 800, fontSize: '1rem', cursor: 'pointer',
              boxShadow: '0 4px 0 #1a2e05,0 6px 20px rgba(84,130,22,0.3)',
              letterSpacing: '0.01em', fontFamily: 'inherit',
            }}
            onClick={() => {
              localStorage.setItem('intro_prog_variables_done', '1');
              navigate('/courses/cs/intro-to-programming');
            }}
          >
            Back to Intro to Programming 🎉
          </button>
        )}

      </main>
    </div>
  );
}
