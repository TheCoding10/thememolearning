import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

const MAX_HEARTS = 5;

const SLIDES = [
  {
    type: 'theory',
    title: 'Three Types of Errors 🐛',
    text: 'Python reports three categories of problems:\n\nSyntax errors - broken language rules, caught before the program runs.\nRuntime errors - valid syntax but crashes during execution.\nLogic errors - runs without crashing but produces the wrong answer.',
    code: '# SYNTAX ERROR - Python won\'t run at all\n# print("hello"   ← missing closing bracket\n\n# RUNTIME ERROR - crashes mid-run\n# print(10 / 0)   ← ZeroDivisionError\n\n# LOGIC ERROR - runs but gives wrong answer\nprice = 100\ndiscount = price - 20  # meant price * 0.20',
    tip: 'Logic errors are the hardest to catch - Python doesn\'t know your intent, so it can\'t warn you. Always test with known inputs and compare against expected outputs.',
  },
  {
    type: 'theory',
    title: 'Common Python Errors 🗂️',
    text: 'Python has many built-in exception types. The four you\'ll see most often are:\n\nNameError - using a variable that was never defined\nTypeError - wrong type for an operation\nIndexError - accessing a list index that doesn\'t exist\nKeyError - looking up a dict key that doesn\'t exist',
    code: 'print(score)         # NameError: score not defined\nresult = "5" + 5     # TypeError: str + int\n\nmy_list = [1, 2, 3]\nprint(my_list[10])   # IndexError: out of range\n\ndata = {"a": 1}\nprint(data["b"])     # KeyError: "b"',
    tip: 'The error type tells you WHAT went wrong. The message tells you WHY. Read both - don\'t just look at the line number and start guessing.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'Complete the error type raised when using a variable that hasn\'t been defined.',
    codeParts: ['print(score)\n# ', ': name \'score\' is not defined'],
    answer: 'NameError',
    tiles: ['NameError', 'ValueError', 'TypeError', 'KeyError'],
  },
  {
    type: 'theory',
    title: 'try and except 🛡️',
    text: 'Wrap risky code in a try block. If an error occurs, Python jumps to the except block instead of crashing.\n\nCode after the error line in the try block is skipped - the except block runs in its place.',
    code: 'try:\n    number = int(input("Enter a number: "))\n    print("You entered:", number)\nexcept:\n    print("That was not a valid number!")',
    tip: 'A bare except: catches every possible error - useful for quick tests but avoid it in real code. Always name the specific exception type so you know exactly what you\'re handling.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'Complete the keyword that wraps risky code.',
    codeParts: ['', ':\n    result = 10 / 0\nexcept:\n    print("Cannot divide by zero!")'],
    answer: 'try',
    tiles: ['try', 'catch', 'check', 'safe'],
  },
  {
    type: 'theory',
    title: 'Catching Specific Exceptions 🎯',
    text: 'Name the specific exception type after except to handle different errors differently.\n\nYou can chain multiple except blocks - Python checks them in order and runs the first one that matches.',
    code: 'try:\n    age = int(input("Your age: "))\n    print(10 / age)\nexcept ValueError:\n    print("Please enter a number")\nexcept ZeroDivisionError:\n    print("Age cannot be zero")',
    tip: 'Put more specific exceptions first and more general ones last. Once a matching except block runs, Python skips all the remaining except blocks.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'Complete the exception type raised when converting invalid text to int.',
    codeParts: ['try:\n    x = int("hello")\nexcept ', ':\n    print("Invalid conversion!")'],
    answer: 'ValueError',
    tiles: ['ValueError', 'TypeError', 'NameError', 'IndexError'],
  },
  {
    type: 'theory',
    title: 'Capturing the Error Message 📋',
    text: 'Add "as e" after the exception type to store the error message in a variable.\n\nThis lets you print exactly what went wrong - essential for debugging and showing clear messages to users.',
    code: 'try:\n    result = int("hello")\nexcept ValueError as e:\n    print("Error:", e)\n# Error: invalid literal for int() with base 10: \'hello\'\n\ntry:\n    x = 1 / 0\nexcept ZeroDivisionError as e:\n    print("Caught:", e)  # Caught: division by zero',
    tip: 'Always log or print the exception message (e) during development - it tells you exactly what value caused the crash. Don\'t just swallow errors silently.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'Complete the keyword that captures the exception\'s message in a variable.',
    codeParts: ['try:\n    x = int("abc")\nexcept ValueError ', 'e:\n    print("Details:", e)'],
    answer: 'as',
    tiles: ['as', 'in', 'to', 'is'],
  },
  {
    type: 'theory',
    title: 'else and finally 🔚',
    text: 'else runs only if the try block completed with NO exception.\n\nfinally always runs - whether an error happened or not. It\'s used for cleanup like closing files or database connections.',
    code: 'try:\n    result = 10 / 2\nexcept ZeroDivisionError:\n    print("Error!")\nelse:\n    print("Success:", result)  # only if no error\nfinally:\n    print("Done.")             # always runs',
    tip: 'finally is perfect for cleanup - it runs even if an uncaught exception crashes your program. Releasing resources in finally means they\'re always freed, no matter what.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'Complete the keyword for a block that always runs.',
    codeParts: ['try:\n    print("Trying...")\nexcept:\n    print("Error!")\n', ':\n    print("Always runs.")'],
    answer: 'finally',
    tiles: ['finally', 'always', 'else', 'end'],
  },
  {
    type: 'theory',
    title: 'Raising Exceptions with raise 🚨',
    text: 'Use raise to trigger your own exceptions on purpose - this enforces rules in your code and communicates exactly what went wrong to the caller.',
    code: 'def set_age(age):\n    if age < 0:\n        raise ValueError("Age cannot be negative")\n    return age\n\ntry:\n    set_age(-5)\nexcept ValueError as e:\n    print("Error:", e)\n# Error: Age cannot be negative',
    tip: 'raise keeps your functions honest. Instead of silently returning a wrong value, you loudly signal that something invalid was passed in - making bugs much easier to find early.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'Complete the keyword that triggers an exception manually.',
    codeParts: ['def check_score(score):\n    if score > 100:\n        ', ' ValueError("Score too high")\n    return score'],
    answer: 'raise',
    tiles: ['raise', 'throw', 'error', 'except'],
  },
  {
    type: 'theory',
    title: 'Reading Tracebacks 🔍',
    text: 'When Python crashes, it prints a traceback - a trail showing exactly where the error occurred.\n\nAlways read a traceback from the BOTTOM up: the last line gives you the error type and the exact message.',
    code: '# Example traceback:\n# Traceback (most recent call last):\n#   File "app.py", line 4, in <module>\n#     print(scores[10])\n# IndexError: list index out of range\n\n# Bottom line = error type + message\n# Line above  = exactly which line caused it',
    tip: 'Most developers read the very last line first: "IndexError: list index out of range" tells you the type and cause immediately. Then look up to find the file and line number.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'Complete the keyword that handles (catches) an exception.',
    codeParts: ['try:\n    x = int("oops")\n', ' ValueError:\n    print("Caught it!")'],
    answer: 'except',
    tiles: ['except', 'catch', 'handle', 'else'],
  },
  {
    type: 'theory',
    title: 'When to Use try/except 🤔',
    text: 'Use try/except at the boundaries where your code meets the outside world: user input, file reading, network calls, and type conversions.\n\nDon\'t wrap every single line - only code that can genuinely fail from external causes.',
    code: '# GOOD - user input can always be wrong:\ntry:\n    n = int(input("Enter number: "))\nexcept ValueError:\n    n = 0  # safe fallback\n\n# GOOD - file might not exist:\ntry:\n    with open("data.txt") as f:\n        content = f.read()\nexcept FileNotFoundError:\n    content = ""',
    tip: 'If you\'re writing try/except to hide a bug in your own logic, that\'s a red flag - fix the logic instead. Exception handling is for failures you genuinely can\'t control.',
  },
  {
    type: 'complete',
    title: 'Lesson Complete! 🎉',
    text: 'You can now handle errors gracefully in Python!\n\n✅ Syntax, runtime, and logic errors\n✅ Common errors: NameError, TypeError, IndexError, KeyError\n✅ try / except - catch and handle errors\n✅ except ExceptionType as e - capture the message\n✅ else - runs only when no exception occurred\n✅ finally - always runs, perfect for cleanup\n✅ raise - trigger your own exceptions\n✅ Tracebacks: always read from the bottom up',
    code: 'def safe_divide(a, b):\n    try:\n        result = a / b\n    except ZeroDivisionError:\n        return "Cannot divide by zero"\n    else:\n        return result\n    finally:\n        print("divide() called")\n\nprint(safe_divide(10, 2))   # 5.0\nprint(safe_divide(10, 0))   # Cannot divide by zero',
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
          minWidth: 80, padding: '1px 10px',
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
          const tokens = line.split(/(\"[^"]*\"|'[^']*'|print|input|int|str|open|try|except|else|finally|raise|def|return|if|elif|for|while|and|or|not|in|as|with|True|False|None|\b\d+\.?\d*\b)/g);
          return (
            <div key={i}>
              {tokens.map((tok, j) => {
                if (/^\"[^"]*\"$|^'[^']*'$/.test(tok)) return <span key={j} style={{ color: '#98c379' }}>{tok}</span>;
                if (/^(print|input|int|str|open|try|except|else|finally|raise|def|return|if|elif|for|while|and|or|not|in|as|with)$/.test(tok)) return <span key={j} style={{ color: '#c792ea' }}>{tok}</span>;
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

export default function PythonErrorsLessonPage() {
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
              localStorage.setItem('python_errors_done', '1');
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
