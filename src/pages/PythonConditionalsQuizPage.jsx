import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

const MAX_HEARTS = 5;

const SLIDES = [
  {
    type: 'mcq',
    title: 'Question 1 of 12 🧠',
    question: 'What does an if statement do in Python?',
    code: 'age = 20\n\nif age >= 18:\n    print("You can vote!")',
    answer: 'Runs code when condition is True',
    tiles: [
      'Runs code when condition is True',
      'Repeats code until False',
      'Defines a function',
      'Imports a module',
    ],
    explanation: 'The if statement checks a condition and runs its indented block only when that condition is True. If it\'s False, the entire block is skipped and Python moves on. It\'s the most fundamental decision-making tool in Python - every program that behaves differently based on data uses if.',
  },
  {
    type: 'mcq',
    title: 'Question 2 of 12 🧠',
    question: 'What will this code output?',
    code: 'x = 3\n\nif x > 10:\n    print("Big")\nelse:\n    print("Small")',
    answer: 'Small',
    tiles: ['Big', 'Small', 'Nothing', 'Error'],
    explanation: 'x is 3, and 3 > 10 is False, so the if block is skipped. Python jumps directly to the else block and prints "Small". The if and else are mutually exclusive - only one branch ever runs, never both.',
  },
  {
    type: 'mcq',
    title: 'Question 3 of 12 🧠',
    question: 'Which keyword fills the blank to add a fallback block?',
    code: 'if is_raining:\n    print("Take an umbrella")\n___:\n    print("Enjoy the sun")',
    answer: 'else',
    tiles: ['elif', 'else', 'default', 'end'],
    explanation: 'else is the fallback - it runs only when the if condition (and all previous elif conditions) are False. It takes no condition of its own; the colon is all you need. Together, if and else guarantee exactly one branch always runs.',
  },
  {
    type: 'mcq',
    title: 'Question 4 of 12 🧠',
    question: 'What will this code output?',
    code: 'score = 85\n\nif score >= 90:\n    print("A")\nelif score >= 80:\n    print("B")\nelif score >= 70:\n    print("C")\nelse:\n    print("F")',
    answer: 'B',
    tiles: ['A', 'B', 'C', 'F'],
    explanation: 'Python checks conditions top to bottom. score >= 90 is False (85 < 90), but score >= 80 is True (85 ≥ 80), so "B" prints immediately. Python exits the entire chain at the first True match - it never checks the remaining elif or the else.',
  },
  {
    type: 'mcq',
    title: 'Question 5 of 12 🧠',
    question: 'Which of these is a valid if statement in Python?',
    answer: 'if x > 5:',
    tiles: ['if x > 5', 'if: x > 5', 'if x > 5;', 'if x > 5:'],
    explanation: 'A valid if statement needs a condition followed by a colon - if x > 5:. Without the colon Python raises a SyntaxError. A semicolon (;) ends a statement but doesn\'t open a block. Putting the colon before the condition (if: x > 5) is also a SyntaxError.',
  },
  {
    type: 'mcq',
    title: 'Question 6 of 12 🧠',
    question: 'Which operator fills the blank to check if two values are equal?',
    code: 'if password ___ "secret123":\n    print("Access granted")',
    answer: '==',
    tiles: ['=', '==', '!=', ':='],
    explanation: '== is the equality comparison operator - it tests whether two values are the same and returns True or False. A single = is the assignment operator and causes a SyntaxError inside a condition. != means "not equal", and := is the walrus operator (a different feature entirely).',
  },
  {
    type: 'mcq',
    title: 'Question 7 of 12 🧠',
    question: 'Which of these is a valid elif clause?',
    answer: 'elif score >= 80:',
    tiles: [
      'elseif score >= 80:',
      'else if score >= 80:',
      'elif score >= 80:',
      'elif score >= 80',
    ],
    explanation: 'The correct keyword is elif - a single word, not two. elseif and else if are how other languages (PHP, JavaScript) write it, but they are SyntaxErrors in Python. The colon at the end is also required - dropping it is a SyntaxError just like with if.',
  },
  {
    type: 'mcq',
    title: 'Question 8 of 12 🧠',
    question: 'In what order does Python evaluate an if/elif/elif chain?',
    code: 'if score >= 90:\n    print("A")\nelif score >= 80:\n    print("B")\nelif score >= 70:\n    print("C")\nelse:\n    print("F")',
    answer: 'Top to bottom, stops at first True',
    tiles: ['All at once', 'Bottom to top', 'Top to bottom, stops at first True', 'Randomly'],
    explanation: 'Python reads each condition from top to bottom and runs the block of the very first condition that is True - then skips all the rest. This order matters: if you put score >= 70 first, a score of 95 would print "C" instead of "A" because the first True condition wins.',
  },
  {
    type: 'mcq',
    title: 'Question 9 of 12 🧠',
    question: 'Which of these is NOT a valid logical operator in Python?',
    answer: 'xor',
    tiles: ['and', 'or', 'not', 'xor'],
    explanation: 'Python has three logical operators: and, or, and not. xor (exclusive or) exists in other languages but not as a keyword in Python. Python does support bitwise XOR with the ^ symbol, but that\'s an operator for bits, not boolean logic. and, or, and not are all reserved keywords.',
  },
  {
    type: 'mcq',
    title: 'Question 10 of 12 🧠',
    question: 'What will this code output?',
    code: 'is_raining = True\nhas_umbrella = False\n\nif is_raining and not has_umbrella:\n    print("Get wet!")\nelse:\n    print("Stay dry")',
    answer: 'Get wet!',
    tiles: ['Stay dry', 'Get wet!', 'Nothing', 'Error'],
    explanation: 'is_raining is True. not has_umbrella is not False, which is True. So the condition is True and True - which is True - and "Get wet!" prints. not flips False to True, giving you a clean way to say "if it\'s raining AND I don\'t have an umbrella".',
  },
  {
    type: 'mcq',
    title: 'Question 11 of 12 🧠',
    question: 'What happens if no condition in an if/elif chain is True and there is no else?',
    code: 'score = 50\n\nif score >= 90:\n    print("A")\nelif score >= 80:\n    print("B")',
    answer: 'Nothing - the block is silently skipped',
    tiles: [
      'Python raises a SyntaxError',
      'Python prints None',
      'Nothing - the block is silently skipped',
      'Python raises a ValueError',
    ],
    explanation: 'else is optional. If no condition is True and there is no else, Python simply skips the entire if/elif chain and continues with the next line after it. No error is raised, nothing is printed - the chain just does nothing. This is perfectly valid Python.',
  },
  {
    type: 'mcq',
    title: 'Question 12 of 12 🧠',
    question: 'Which of these correctly checks that age is 18 or over AND has_id is True?',
    answer: 'if age >= 18 and has_id:',
    tiles: [
      'if age >= 18 or has_id:',
      'if age >= 18 and has_id:',
      'if age >= 18, has_id:',
      'if age >= 18 & has_id:',
    ],
    explanation: 'and combines two conditions and requires both to be True. or only needs one to be True - wrong here. A comma between conditions is a SyntaxError in an if statement. & is the bitwise AND operator which works on integers at the bit level, not booleans - use and for logical conditions.',
  },
  {
    type: 'complete',
    title: 'Quiz Complete! 🎉',
    text: "Outstanding! You've mastered Python Control Flow!\n\n✅ if runs its block only when the condition is True\n✅ else is the fallback - no condition, just a colon\n✅ elif checks more conditions; first True match wins\n✅ if/elif/else evaluates top to bottom, stops at the first True\n✅ if x > 5: needs a colon - missing it is a SyntaxError\n✅ == checks equality; = is assignment - never mix them\n✅ elif is one word - elseif and else if are SyntaxErrors\n✅ and needs both True; or needs one; not flips the value\n✅ xor is not a Python keyword - use ^ for bitwise XOR\n✅ No else + no match = silent skip, not an error",
    code: 'score = int(input("Your score: "))\nname = input("Your name: ") or "Student"\n\nif score >= 90:\n    print(f"{name}: Excellent!")\nelif score >= 70:\n    print(f"{name}: Good job!")\nelse:\n    print(f"{name}: Keep practicing!")',
  },
];

function CodeBlock({ code }) {
  return (
    <div style={{ background: '#1e293b', borderRadius: 14, padding: '1.25rem 1.5rem', marginBottom: '1.25rem', fontFamily: "'Fira Code','Courier New',monospace", fontSize: '0.92rem', lineHeight: 1.75, boxShadow: '0 4px 20px rgba(0,0,0,0.15)', overflowX: 'auto' }}>
      <pre style={{ margin: 0, whiteSpace: 'pre-wrap' }}>
        {code.split('\n').map((line, i) => {
          const isComment = line.trim().startsWith('#');
          if (isComment) return <div key={i} style={{ color: '#6a737d', fontStyle: 'italic' }}>{line}</div>;
          const tokens = line.split(/(\"[^"]*\"|'[^']*'|print|input|int|float|str|bool|if|elif|else|for|while|def|return|and|or|not|True|False|None|\b\d+\.?\d*\b)/g);
          return (
            <div key={i}>
              {tokens.map((tok, j) => {
                if (/^\"[^"]*\"$|^'[^']*'$/.test(tok)) return <span key={j} style={{ color: '#98c379' }}>{tok}</span>;
                if (/^(print|input|int|float|str|bool|if|elif|else|for|while|def|return|and|or|not)$/.test(tok)) return <span key={j} style={{ color: '#c792ea' }}>{tok}</span>;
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

export default function PythonConditionalsQuizPage() {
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
            {slide.type === 'complete' ? 'Complete' : 'Quiz · Control Flow (Conditionals)'}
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
