import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

const MAX_HEARTS = 5;

const SLIDES = [
  {
    type: 'mcq',
    title: 'Question 1 of 12 🧠',
    question: 'What is Python syntax?',
    answer: 'The rules that define how Python code must be written',
    tiles: [
      'The speed at which Python runs programs',
      'The rules that define how Python code must be written',
      'The way Python is installed on your computer',
      'The library Python uses for math',
    ],
    explanation: 'Syntax is the complete set of rules that define valid Python code structure. Break a syntax rule and Python raises a SyntaxError - it cannot even begin to run your program. Think of it like grammar rules for a language.',
  },
  {
    type: 'mcq',
    title: 'Question 2 of 12 🧠',
    question: 'How does Python define code blocks (like the body of an if statement)?',
    code: 'if score > 50:\n    print("Pass")\n    print("Well done")',
    answer: 'Using indentation (whitespace)',
    tiles: [
      'Using curly braces {}',
      'Using semicolons ;',
      'Using indentation (whitespace)',
      'Using parentheses ()',
    ],
    explanation: 'Unlike C, Java, or JavaScript, Python uses indentation to group lines into blocks. Every line in a block must share the same indent level. This forces readable, well-structured code - but requires you to be consistent.',
  },
  {
    type: 'mcq',
    title: 'Question 3 of 12 🧠',
    question: 'According to PEP 8, how many spaces per indentation level does Python recommend?',
    answer: '4',
    tiles: ['2', '4', '6', '8'],
    explanation: 'PEP 8 - Python\'s official style guide - recommends exactly 4 spaces per indentation level. While Python accepts any consistent amount, 4 spaces is the universal standard that makes your code readable to every Python developer.',
  },
  {
    type: 'mcq',
    title: 'Question 4 of 12 🧠',
    question: 'What error does Python raise when indentation is incorrect?',
    code: 'if True:\nprint("Missing indent!")',
    answer: 'IndentationError',
    tiles: ['TypeError', 'SyntaxError', 'IndentationError', 'NameError'],
    explanation: 'Python raises an IndentationError specifically for whitespace problems. This is unique to Python - languages that use {} braces don\'t care about whitespace. Always be consistent: use either spaces or tabs, never mix them.',
  },
  {
    type: 'mcq',
    title: 'Question 5 of 12 🧠',
    question: 'Which of these is a Python keyword?',
    answer: 'pass',
    tiles: ['output', 'score', 'pass', 'result'],
    explanation: 'pass is one of Python\'s 35 reserved keywords - words with special built-in meaning. Other keywords include if, for, while, def, return, True, False, and None. Keywords cannot be used as variable names.',
  },
  {
    type: 'mcq',
    title: 'Question 6 of 12 🧠',
    question: 'What happens if you use a keyword as a variable name?',
    code: 'for = 10\nprint(for)',
    answer: 'SyntaxError - for is a reserved keyword',
    tiles: [
      'Python stores 10 in a variable called "for"',
      'Python treats it as a loop',
      'SyntaxError - for is a reserved keyword',
      'Python automatically renames the variable',
    ],
    explanation: 'Keywords are reserved by Python\'s grammar - they cannot be identifiers. Trying to assign to a keyword raises a SyntaxError before the program even runs. Python\'s 35 keywords form the core of the language\'s structure.',
  },
  {
    type: 'mcq',
    title: 'Question 7 of 12 🧠',
    question: 'Which variable name follows Python\'s recommended snake_case convention?',
    answer: 'first_name',
    tiles: ['firstName', 'FirstName', 'first-name', 'first_name'],
    explanation: 'PEP 8 recommends snake_case for variables and functions: all lowercase with underscores separating words. firstName is camelCase (JavaScript style), FirstName is PascalCase (used for Python classes), and first-name is invalid - the hyphen is the minus operator.',
  },
  {
    type: 'mcq',
    title: 'Question 8 of 12 🧠',
    question: 'Is Python case-sensitive?',
    code: 'score = 100\nScore = 200\nprint(score)',
    answer: 'Yes - score and Score are two different variables',
    tiles: [
      'No - score and Score refer to the same variable',
      'Yes - score and Score are two different variables',
      'Only keywords are case-sensitive, not user variables',
      'Only class names are case-sensitive',
    ],
    explanation: 'Python is fully case-sensitive. score, Score, SCORE, and sCORE are four separate, unrelated names. print(score) outputs 100 because score was defined separately from Score. This catches many beginners off guard.',
  },
  {
    type: 'mcq',
    title: 'Question 9 of 12 🧠',
    question: 'What will this code output?',
    code: 'Language = "Python"\nprint(language)',
    answer: 'NameError',
    tiles: ['Python', 'Language', 'NameError', 'None'],
    explanation: 'Language (capital L) and language (lowercase l) are completely different names. The variable Language was defined, but print() refers to language - which was never created. Python raises a NameError because it doesn\'t know what language is.',
  },
  {
    type: 'mcq',
    title: 'Question 10 of 12 🧠',
    question: 'What does the pass statement do in Python?',
    code: 'def my_function():\n    pass',
    answer: 'Acts as a placeholder - does nothing',
    tiles: [
      'Returns None from the function immediately',
      'Exits the function and skips to the next call',
      'Acts as a placeholder - does nothing',
      'Skips only the next statement',
    ],
    explanation: 'pass is a no-op: it runs but does absolutely nothing. It\'s required when Python\'s syntax needs a statement but you have no code to write yet - like an empty function body, an empty if branch, or a class stub you plan to fill in later.',
  },
  {
    type: 'mcq',
    title: 'Question 11 of 12 🧠',
    question: 'How do you continue a long statement across two lines in Python?',
    code: 'total = 100 + 200 + 300 \\\n        + 400 + 500',
    answer: 'Place a backslash \\ at the end of the first line',
    tiles: [
      'Place a semicolon ; at the end of the first line',
      'Place a backslash \\ at the end of the first line',
      'Add an extra indent on the second line',
      'End the first line with a colon :',
    ],
    explanation: 'A backslash \\ tells Python the statement continues on the next line. You can also use implicit continuation by wrapping the expression in parentheses () - Python keeps reading until the closing paren. The backslash must be the very last character with no spaces after it.',
  },
  {
    type: 'mcq',
    title: 'Question 12 of 12 🧠',
    question: 'Which of these is a valid Python identifier (variable name)?',
    answer: '_result',
    tiles: ['2fast', 'my-variable', '_result', 'class'],
    explanation: 'Identifiers must start with a letter or underscore and contain only letters, digits, and underscores. 2fast is invalid (starts with a digit), my-variable is invalid (hyphen is the minus operator), and class is a reserved keyword. _result is valid - a leading underscore conventionally signals a private or internal name.',
  },
  {
    type: 'complete',
    title: 'Quiz Complete! 🎉',
    text: "Outstanding! You've mastered Python Syntax & Program Structure!\n\n✅ Indentation defines code blocks - use 4 spaces per level\n✅ Wrong indentation raises an IndentationError\n✅ Python has 35 reserved keywords you cannot use as names\n✅ Variables follow snake_case convention (e.g., my_variable)\n✅ Python is fully case-sensitive - score ≠ Score\n✅ pass is a placeholder statement that does nothing\n✅ Use \\ or parentheses to continue long statements",
    code: '# Clean, well-structured Python!\nuser_name = "Python Learner"\n\ndef greet(name):\n    pass  # placeholder\n\nif user_name:\n    print("Welcome,", user_name)',
  },
];

function CodeBlock({ code }) {
  return (
    <div style={{ background: '#1e293b', borderRadius: 14, padding: '1.25rem 1.5rem', marginBottom: '1.25rem', fontFamily: "'Fira Code','Courier New',monospace", fontSize: '0.92rem', lineHeight: 1.75, boxShadow: '0 4px 20px rgba(0,0,0,0.15)', overflowX: 'auto' }}>
      <pre style={{ margin: 0, whiteSpace: 'pre-wrap' }}>
        {code.split('\n').map((line, i) => {
          const isComment = line.trim().startsWith('#');
          if (isComment) return <div key={i} style={{ color: '#6a737d', fontStyle: 'italic' }}>{line}</div>;
          const tokens = line.split(/(\"[^"]*\"|'[^']*'|print|input|int|str|def|if|elif|else|for|while|return|pass|True|False|None|\b\d+\b)/g);
          return (
            <div key={i}>
              {tokens.map((tok, j) => {
                if (/^\"[^"]*\"$|^'[^']*'$/.test(tok)) return <span key={j} style={{ color: '#98c379' }}>{tok}</span>;
                if (/^(print|input|int|str|def|if|elif|else|for|while|return|pass)$/.test(tok)) return <span key={j} style={{ color: '#c792ea' }}>{tok}</span>;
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

export default function PythonSyntaxQuizPage() {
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

        {/* Badge */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.6rem' }}>
          <span style={{ fontSize: '0.72rem', fontWeight: 700, color: '#7c3aed', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
            {slide.type === 'complete' ? 'Complete' : 'Quiz · Python Syntax & Program Structure'}
          </span>
        </div>

        <h2 style={{ fontSize: '1.45rem', fontWeight: 800, color: '#0f172a', margin: '0 0 1rem', letterSpacing: '-0.02em', lineHeight: 1.2 }}>
          {slide.title}
        </h2>

        {/* MCQ question */}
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

        {/* Optional code block */}
        {slide.code && <CodeBlock code={slide.code} />}

        {/* Theory / complete text */}
        {slide.text && (
          <p style={{ fontSize: '0.97rem', color: '#475569', margin: '0 0 1.4rem', lineHeight: 1.75, whiteSpace: 'pre-line' }}>
            {slide.text}
          </p>
        )}

        {/* Feedback banner */}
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

        {/* MCQ options */}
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

        {/* Check / Continue button */}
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
