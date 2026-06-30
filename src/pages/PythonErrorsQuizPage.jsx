import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

const MAX_HEARTS = 5;

const SLIDES = [
  {
    type: 'mcq',
    title: 'Question 1 of 12 🧠',
    question: 'Which type of error crashes a Python program while it is running?',
    code: '# Syntax error  - broken rules, caught before running\n# Runtime error  - crashes during execution\n# Logic error    - runs but gives wrong results',
    answer: 'Runtime error',
    tiles: ['Syntax error', 'Runtime error', 'Logic error', 'Import error'],
    explanation: 'A runtime error happens after Python successfully starts your code - valid syntax, but something goes wrong during execution (dividing by zero, accessing a missing index, undefined variable). Syntax errors are caught before the program runs at all. Logic errors run silently and produce wrong answers without crashing.',
  },
  {
    type: 'mcq',
    title: 'Question 2 of 12 🧠',
    question: 'What will this code output?',
    code: 'try:\n    print(10 / 2)\nexcept ZeroDivisionError:\n    print("Error!")',
    answer: '5.0',
    tiles: ['Error!', '5', 'Nothing', '5.0'],
    explanation: '10 / 2 = 5.0 - division with / always returns a float in Python 3. Because no ZeroDivisionError occurs, the except block is skipped entirely. The try block completes successfully and prints 5.0. If the divisor were 0, only then would Python jump to the except block.',
  },
  {
    type: 'mcq',
    title: 'Question 3 of 12 🧠',
    question: 'Complete the blank so Python catches the error instead of crashing.',
    code: 'try:\n    x = int("hello")\n___ ValueError:\n    print("Invalid!")',
    answer: 'except',
    tiles: ['catch', 'except', 'handle', 'else'],
    explanation: 'except is the Python keyword that intercepts errors after try. Python checks whether the raised error matches the listed type - here, ValueError - and if it does, runs the except block instead of crashing. catch is the equivalent keyword in Java and JavaScript, but it does not exist in Python.',
  },
  {
    type: 'mcq',
    title: 'Question 4 of 12 🧠',
    question: 'What does this code print?',
    code: 'try:\n    result = 10 / 0\nexcept ZeroDivisionError:\n    print("Cannot divide by zero")',
    answer: 'Cannot divide by zero',
    tiles: ['0', 'Error', 'None', 'Cannot divide by zero'],
    explanation: '10 / 0 raises a ZeroDivisionError. Python immediately jumps to the matching except block - printing "Cannot divide by zero". Everything after the error line inside the try block is skipped. The program continues normally after the except block finishes.',
  },
  {
    type: 'mcq',
    title: 'Question 5 of 12 🧠',
    question: 'Which correctly catches two different exception types in one block?',
    answer: 'except (ValueError, TypeError):',
    tiles: ['except ValueError, TypeError:', 'except [ValueError, TypeError]:', 'except ValueError or TypeError:', 'except (ValueError, TypeError):'],
    explanation: 'Wrap multiple exception types in a tuple with parentheses to catch all of them in one block. The comma-only syntax (except ValueError, TypeError:) is Python 2 style and raises a SyntaxError in Python 3. Brackets and or are not valid here - only a parenthesized tuple works.',
  },
  {
    type: 'mcq',
    title: 'Question 6 of 12 🧠',
    question: 'Complete the blank so the cleanup code always runs.',
    code: 'try:\n    f = open("data.txt")\nexcept FileNotFoundError:\n    print("Not found")\n___:\n    print("Done")',
    answer: 'finally',
    tiles: ['else', 'end', 'always', 'finally'],
    explanation: 'finally always executes - whether the try block succeeded, raised a caught exception, or raised an uncaught one. It is the safest place for cleanup like closing files or releasing connections. Even if your program crashes with an unhandled error, finally still runs before Python exits.',
  },
  {
    type: 'mcq',
    title: 'Question 7 of 12 🧠',
    question: 'Which line correctly raises an exception with a custom message?',
    answer: 'raise ValueError("Too small")',
    tiles: ['throw ValueError("Too small")', 'error("Too small")', 'raise ValueError("Too small")', 'except ValueError("Too small")'],
    explanation: 'raise is Python\'s keyword for triggering exceptions manually. Follow it with the exception class and an optional message string in parentheses. throw belongs to JavaScript and Java. error() and except are not used to raise exceptions in Python. raise makes your functions communicate failure clearly instead of returning silent bad values.',
  },
  {
    type: 'mcq',
    title: 'Question 8 of 12 🧠',
    question: 'In a Python traceback, which line should you read first?',
    code: '# Traceback (most recent call last):\n#   File "app.py", line 5, in <module>\n#     print(scores[10])\n# IndexError: list index out of range',
    answer: 'The bottom - error type and message',
    tiles: ['The top - the file name', 'The middle - the line number', 'The bottom - error type and message', 'The longest line'],
    explanation: 'Tracebacks are read from the bottom up. The very last line tells you the error type (IndexError) and the exact message (list index out of range) - what went wrong and why. Once you know the type, look up one line to see which line of code triggered it, then trace back through the call stack above to understand how you got there.',
  },
  {
    type: 'mcq',
    title: 'Question 9 of 12 🧠',
    question: 'Which of these is NOT a valid Python exception handling keyword?',
    answer: 'catch',
    tiles: ['try', 'except', 'finally', 'catch'],
    explanation: 'catch is used in Java and JavaScript - it does not exist in Python. Python\'s complete exception handling toolkit is: try, except, else, finally, and raise. Writing catch in Python causes a SyntaxError. This is the single most common mistake developers make when switching to Python from another language.',
  },
  {
    type: 'mcq',
    title: 'Question 10 of 12 🧠',
    question: 'What will this code print?',
    code: 'try:\n    result = 10 / 2\nexcept ZeroDivisionError:\n    print("Error")\nelse:\n    print("Result:", result)',
    answer: 'Result: 5.0',
    tiles: ['Error', 'Result: 5', 'Nothing', 'Result: 5.0'],
    explanation: 'No exception occurs (10 / 2 = 5.0), so the except block is skipped. The else block runs only when the try block completes without raising any exception - printing "Result: 5.0". Division with / always returns a float in Python 3, so result is 5.0 not 5. If the divisor were 0, else would be skipped and "Error" would print instead.',
  },
  {
    type: 'mcq',
    title: 'Question 11 of 12 🧠',
    question: 'What happens when you try to use a variable before it is defined?',
    code: 'print(score)\nscore = 10',
    answer: 'Raises a NameError',
    tiles: ['Prints 0', 'Raises a NameError', 'Prints None', 'Skips the line'],
    explanation: 'Python runs strictly top to bottom - when it reaches print(score) on line 1, score has not been assigned yet, so Python raises NameError: name \'score\' is not defined. Defining score on line 2 is too late. Always assign variables before using them. This error can be caught with except NameError: if needed.',
  },
  {
    type: 'mcq',
    title: 'Question 12 of 12 🧠',
    question: 'Which correctly stores a caught exception\'s message in a variable?',
    answer: 'except ValueError as e:',
    tiles: ['except ValueError, e:', 'except ValueError(e):', 'except ValueError = e:', 'except ValueError as e:'],
    explanation: 'as is the keyword that binds the exception object to a variable. except ValueError as e: stores the full exception in e - you can then print(e) or log it to see the exact message Python generated. The comma syntax (except ValueError, e:) is Python 2 only and raises a SyntaxError in Python 3. The parentheses and equals forms are simply invalid syntax.',
  },
  {
    type: 'complete',
    title: 'Quiz Complete! 🎉',
    text: 'Outstanding! You\'ve mastered Errors, Debugging, and Exceptions!\n\n✅ Syntax, runtime, and logic - three distinct error categories\n✅ try / except - catch errors before they crash your program\n✅ except (ValueError, TypeError): - catch multiple types at once\n✅ except ValueError as e: - capture the exact error message\n✅ else - runs only when no exception occurred\n✅ finally - always runs, even through uncaught errors\n✅ raise - trigger your own exceptions with clear messages\n✅ Tracebacks: read from the bottom up\n✅ catch is not Python - the keyword is except',
    code: 'def safe_divide(a, b):\n    try:\n        result = a / b\n    except ZeroDivisionError as e:\n        return f"Error: {e}"\n    else:\n        return result\n    finally:\n        print("divide() called")\n\nprint(safe_divide(10, 2))   # 5.0\nprint(safe_divide(10, 0))   # Error: division by zero',
  },
];

function CodeBlock({ code }) {
  return (
    <div style={{ background: '#1e293b', borderRadius: 14, padding: '1.25rem 1.5rem', marginBottom: '1.25rem', fontFamily: "'Fira Code','Courier New',monospace", fontSize: '0.92rem', lineHeight: 1.75, boxShadow: '0 4px 20px rgba(0,0,0,0.15)', overflowX: 'auto' }}>
      <pre style={{ margin: 0, whiteSpace: 'pre-wrap' }}>
        {code.split('\n').map((line, i) => {
          const isComment = line.trim().startsWith('#');
          if (isComment) return <div key={i} style={{ color: '#6a737d', fontStyle: 'italic' }}>{line}</div>;
          const tokens = line.split(/(\"[^"]*\"|'[^']*'|print|input|int|str|open|try|except|else|finally|raise|def|return|if|elif|for|while|and|or|not|in|as|with|True|False|None|\b\d+\b)/g);
          return (
            <div key={i}>
              {tokens.map((tok, j) => {
                if (/^\"[^"]*\"$|^'[^']*'$/.test(tok)) return <span key={j} style={{ color: '#98c379' }}>{tok}</span>;
                if (/^(print|input|int|str|open|try|except|else|finally|raise|def|return|if|elif|for|while|and|or|not|in|as|with)$/.test(tok)) return <span key={j} style={{ color: '#c792ea' }}>{tok}</span>;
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

export default function PythonErrorsQuizPage() {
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
            {slide.type === 'complete' ? 'Complete' : 'Quiz · Errors, Debugging, and Exceptions'}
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
