import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

const MAX_HEARTS = 5;

const SLIDES = [
  {
    type: 'theory',
    title: 'What is Python Syntax? 📜',
    text: 'Syntax is the complete set of rules Python requires your code to follow.\n\nBreak a syntax rule and Python refuses to run - it throws a SyntaxError and points to exactly which line is wrong.',
    bullets: [
      '📖  "Syntax" means grammar rules - like punctuation in English',
      `🐍  Python\'s syntax is intentionally minimal and readable`,
      `❌  SyntaxError = Python couldn\'t understand your code at all`,
      '🔍  Python checks ALL syntax before running even line 1',
    ],
    tip: 'The code below is perfectly valid Python. Notice how clean and English-like it looks - this readability is by design. Every rule you learn in this lesson enforces that clean style.',
    code: '# Perfect Python syntax - clean and readable\nname = "Alice"\nage = 25\nprint(name, "is", age, "years old")',
  },
  {
    type: 'theory',
    title: 'Indentation: Python\'s Superpower 📐',
    text: 'Python uses indentation - spaces at the start of a line - to define blocks of code.\n\nMost languages use curly braces { }. Python uses whitespace. This forces clean, readable structure by design.',
    bullets: [
      '📏  Standard: 4 spaces per indentation level (PEP 8 style guide)',
      '🚫  Mixing tabs and spaces causes IndentationError - pick one!',
      '🧱  Every line inside a block MUST have the same indentation',
      '➡️  Each nested block adds 4 more spaces (8 total for 2 levels)',
    ],
    tip: 'The fill-blank below has an if block. Everything inside is indented 4 spaces. The blank is the function that displays text on screen - the same one used on the very first day of Python.',
    code: 'if True:\n    print("I am inside the block")   # 4 spaces\n    print("Still inside the block")  # 4 spaces\nprint("Outside - no indent needed")',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'Complete the indented line inside the if block to display a message.',
    codeParts: ['if True:\n    ', '("Python uses indentation!")'],
    answer: 'print',
    tiles: ['print', 'input', 'def', 'show'],
  },
  {
    type: 'theory',
    title: 'Python Keywords 🔑',
    text: 'Keywords are reserved words that Python has already claimed for its own use. They control your program\'s logic and structure.\n\nPython 3 has 35 keywords. You cannot use them as variable names - Python will throw a SyntaxError if you try.',
    bullets: [
      '🚦  Control flow: if, elif, else, for, while, break, continue',
      '🔧  Functions & classes: def, return, class, lambda, yield',
      '🔗  Logic operators: and, or, not, in, is',
      '📦  Other essentials: import, from, pass, with, try, except, raise',
    ],
    tip: 'The fill-blank below starts a conditional check - it evaluates whether a condition is True or False, then decides what code to run. Which keyword begins every conditional statement in Python?',
    code: '# Keywords control your program\'s flow\nif score > 90:\n    print("Excellent!")\nelif score > 70:\n    print("Good job!")\nelse:\n    print("Keep practicing!")',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'Complete the keyword that begins a conditional block.',
    codeParts: ['', ' score > 90:\n    print("Excellent!")'],
    answer: 'if',
    tiles: ['if', 'def', 'for', 'while'],
  },
  {
    type: 'theory',
    title: 'Identifiers & Naming Rules 🏷️',
    text: 'An identifier is any name you create - for a variable, function, or class. Python enforces strict rules about what counts as a valid name.',
    bullets: [
      '✅  Must start with a letter (a–z, A–Z) or underscore _',
      '🔢  Can contain letters, numbers, and underscores - nothing else',
      '🚫  Cannot start with a number: 1score ❌  - but score1 is fine ✅',
      '🐍  Python convention: snake_case - words joined by underscores',
    ],
    tip: 'The code below shows perfectly named Python identifiers. Notice how snake_case (underscores between words) makes every name instantly readable - user_name is clearer than userName or username.',
    code: '# Valid snake_case identifiers\nuser_name = "Alice"\ntotal_score = 100\nis_active = True\n\n# These would cause SyntaxError:\n# 1name = "Alice"      ← starts with a number\n# user-name = "Alice"  ← hyphen is not allowed',
  },
  {
    type: 'theory',
    title: 'Python is Case-Sensitive 🔡',
    text: 'In Python, capitalization matters completely. A variable called name is a different variable from Name or NAME - Python treats each as its own unique identifier.\n\nThis applies to everything: variable names, function names, and keywords.',
    bullets: [
      '⚠️  print() works ✅  Print() → NameError ❌  PRINT() → NameError ❌',
      `🔤  True, False, None must be capitalized exactly - they\'re keywords`,
      '🐛  Wrong capitalization is one of the most common beginner bugs',
      '🏷️  Best practice: keep all variables and functions in lowercase',
    ],
    tip: 'Python\'s built-in output function is entirely lowercase - all 5 characters. The fill-blank below has 4 options with different capitalizations. Only one is valid Python.',
    code: 'language = "Python"   # lowercase variable\nLanguage = "Java"    # completely different!\n\nprint(language)   # Python\nprint(Language)   # Java\n\n# Only ONE of these works:\n# print("hello") ✅   Print("hello") ❌',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'Type the correctly capitalized Python output function.',
    codeParts: ['', '("Case-sensitive Python!")'],
    answer: 'print',
    tiles: ['print', 'Print', 'PRINT', 'pRiNt'],
  },
  {
    type: 'theory',
    title: 'Comments: Explain Your Code 💬',
    text: 'Comments are notes inside your code that Python completely ignores when running. They exist purely for humans.\n\nGood comments explain WHY your code does something - not just what it does. Future you will be grateful.',
    bullets: [
      '# Single-line comment - the # symbol starts it',
      '📌  Inline comments appear after code on the same line',
      '"""Triple quotes""" - used for multi-line docstrings on functions',
      '🔧  "Comment out" code temporarily while debugging - very common',
    ],
    tip: 'A single character tells Python to ignore everything that follows it on that line. It\'s also used before every line of instruction text in the code below. Can you spot it?',
    code: '# This is a single-line comment\nwidth = 10   # inline: width in meters\nheight = 5   # height in meters\n\n"""This is a\nmulti-line docstring"""\n\narea = width * height\nprint(area)  # outputs: 50',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'What single character starts a Python comment?',
    codeParts: ['', ' Calculate total price\ntotal = 100 + 50\nprint(total)'],
    answer: '#',
    tiles: ['#', '//', '/*', '--'],
  },
  {
    type: 'theory',
    title: 'Statements & Line Structure 📋',
    text: 'A statement is a single complete instruction. Python expects one statement per line - this is what keeps Python code clean and scannable.\n\nFor very long statements, you can continue across lines using parentheses or a backslash \\.',
    bullets: [
      '1️⃣  One statement per line - the standard, clean Python way',
      '(   Wrap in parentheses to continue a statement on the next line',
      '\\  A backslash at end of line also continues to the next line',
      '⚠️  Semicolons (x=1; y=2) technically work but are bad style',
    ],
    tip: 'The fill-blank below creates a variable called total. You need the operator that stores a value into a variable - the single character that means "assign this value here," not check equality.',
    code: 'x = 10        # statement 1\ny = 20        # statement 2\nz = x + y     # statement 3\n\n# Long statement broken with parentheses:\nresult = (100 +\n          200 +\n          300)\nprint(result)  # 600',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'Assign the value 75 to a variable called total.',
    codeParts: ['total ', ' 75\nprint(total)'],
    answer: '=',
    tiles: ['=', '==', ':=', '+='],
  },
  {
    type: 'theory',
    title: 'Code Blocks & the pass Statement 🧱',
    text: 'A code block is a group of indented statements that belong together - the body of an if, for, while, or def.\n\nEvery block must contain at least one statement. When you want an empty block as a placeholder while coding, use pass.',
    bullets: [
      '🧱  Blocks always start with a colon : after the keyword',
      '⬅️  A block ends when indentation returns to the outer level',
      '⏳  pass = "do nothing here" - keeps the block syntactically valid',
      '🔀  Nested blocks add 4 more spaces per level (8, 12, 16…)',
    ],
    tip: 'Look at the code below - the function body uses pass as a placeholder, and the nested for loop is indented 8 spaces (two levels). The colon after every keyword signals "a block starts here."',
    code: 'def my_function():\n    pass  # valid empty function - fill in later\n\nif True:\n    for i in range(3):  # nested block\n        print(i)          # 8 spaces\n    print("Loop done")    # 4 spaces - back out',
  },
  {
    type: 'complete',
    title: 'Lesson Complete! 🎉',
    text: 'Outstanding! You\'ve mastered Python syntax and program structure.\n\n✅ SyntaxError stops Python before it runs a single line\n✅ Indentation (4 spaces per level) defines code blocks - no curly braces\n✅ Python has 35 reserved keywords you can\'t reuse as names\n✅ Identifiers use snake_case - letters, numbers, and underscores only\n✅ Python is fully case-sensitive - print ≠ Print ≠ PRINT\n✅ Comments start with # and are completely ignored by Python\n✅ One statement per line - parentheses allow line continuation\n✅ pass fills empty blocks as a syntactically valid placeholder',
    code: '# A+ Python syntax!\ndef greet(name):\n    pass  # placeholder\n\nif True:\n    score = 100  # assignment\n    print(score)  # 100\n# Clean, structured, correct!',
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
          const tokens = line.split(/(\"[^"]*\"|'[^']*'|print|input|def|if|elif|else|for|while|return|import|from|pass|True|False|None|\b\d+\b)/g);
          return (
            <div key={i}>
              {tokens.map((tok, j) => {
                if (/^\"[^"]*\"$|^'[^']*'$/.test(tok)) return <span key={j} style={{ color: '#98c379' }}>{tok}</span>;
                if (/^(print|input|def|if|elif|else|for|while|return|import|from|pass)$/.test(tok)) return <span key={j} style={{ color: '#c792ea' }}>{tok}</span>;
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

export default function PythonSyntaxLessonPage() {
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

        {/* Step counter */}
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

        {/* Body text */}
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
                fontFamily: b.startsWith('"') || b.startsWith("'") || b.startsWith('#') ? "'Fira Code','Courier New',monospace" : 'inherit',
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

        <div style={{ flex: 1 }} />

        {/* Continue button */}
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

        {/* Check answer button */}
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

        {/* Complete button */}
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
              localStorage.setItem('python_syntax_done', '1');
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
