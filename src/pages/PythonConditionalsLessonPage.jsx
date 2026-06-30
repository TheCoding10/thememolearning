import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

const MAX_HEARTS = 5;

const SLIDES = [
  {
    type: 'theory',
    title: 'What is Control Flow? 🔀',
    text: 'By default Python runs every line top to bottom - no skipping, no choosing. Control flow is what lets your program make decisions: run this block only if a condition is True, or pick one path over another.\n\nConditionals are the foundation of logic in any program. Without them, every program would do the exact same thing every time it runs.',
    code: '# Without control flow - always runs all three\nprint("Line 1")\nprint("Line 2")\nprint("Line 3")\n\n# With control flow - only one branch runs\nscore = 85\nif score >= 90:\n    print("A grade")\nelse:\n    print("Not an A")',
    tip: 'The condition after if must evaluate to True or False. Python uses that boolean to decide which block to execute.',
  },
  {
    type: 'theory',
    title: 'The if Statement ❓',
    text: 'An if statement runs its indented block only when the condition is True. If the condition is False, the block is skipped entirely and Python moves on.\n\nTwo syntax rules you must follow:\n✅ End the condition line with a colon :\n✅ Indent the block (4 spaces by convention)',
    code: 'age = 20\n\nif age >= 18:\n    print("You can vote!")\n    print("Register at your local office.")\n\nprint("Program continues here regardless.")',
    tip: 'The indented lines are called the "body" of the if. All lines at the same indent level belong to the same block.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'Fill in the keyword that starts a conditional block.',
    codeParts: ['', ' score >= 90:\n    print("Grade: A")'],
    answer: 'if',
    tiles: ['if', 'for', 'def', 'while'],
  },
  {
    type: 'theory',
    title: 'The else Clause 🔄',
    text: 'An else block runs when the if condition is False. Together, if and else guarantee exactly one of the two blocks always runs - never both, never neither.\n\nelse has no condition of its own - it\'s the catch-all for "everything that isn\'t True".',
    code: 'temperature = 15\n\nif temperature > 20:\n    print("Wear a t-shirt")   # runs if True\nelse:\n    print("Bring a jacket")   # runs if False\n\n# Only ONE of the two lines prints - never both.',
    tip: 'else is always optional. An if without else simply does nothing when the condition is False.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'Fill in the keyword for the fallback block.',
    codeParts: ['if is_logged_in:\n    print("Welcome back!")\n', ':\n    print("Please log in.")'],
    answer: 'else',
    tiles: ['else', 'elif', 'end', 'default'],
  },
  {
    type: 'theory',
    title: 'The elif Chain 📋',
    text: 'elif (short for "else if") lets you check multiple conditions in sequence. Python evaluates each condition top to bottom and runs the first block whose condition is True - then skips all the rest.\n\nYou can have as many elif clauses as you need. The final else is the fallback if nothing matched.',
    code: 'score = 75\n\nif score >= 90:\n    print("A")\nelif score >= 80:\n    print("B")\nelif score >= 70:\n    print("C")   # ← this runs, score is 75\nelif score >= 60:\n    print("D")\nelse:\n    print("F")\n\n# Only "C" prints - Python stops after the first match.',
    tip: 'Once one elif (or if) condition matches, Python exits the entire if/elif/else chain. The remaining conditions are never checked.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'Fill in the keyword to check a second condition.',
    codeParts: ['if speed > 120:\n    print("Too fast")\n', ' speed > 60:\n    print("Normal speed")\nelse:\n    print("Too slow")'],
    answer: 'elif',
    tiles: ['elif', 'else', 'elseif', 'if'],
  },
  {
    type: 'theory',
    title: 'Comparison Operators 🔍',
    text: 'Conditions are built using comparison operators. Every comparison returns exactly True or False - nothing else.\n\n==   equal to (two equals signs!)\n!=   not equal to\n>    greater than\n<    less than\n>=   greater than or equal to\n<=   less than or equal to',
    code: 'x = 10\n\nprint(x == 10)   # True  - equal\nprint(x != 10)   # False - not equal\nprint(x > 5)     # True  - greater than\nprint(x < 5)     # False - less than\nprint(x >= 10)   # True  - greater or equal\nprint(x <= 9)    # False - less or equal',
    tip: '= is assignment (stores a value). == is comparison (checks equality). Using = inside an if condition is a SyntaxError.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'Fill in the operator that checks if username equals "admin".',
    codeParts: ['if username ', ' "admin":\n    print("Access granted")'],
    answer: '==',
    tiles: ['==', '=', '!=', '>='],
  },
  {
    type: 'theory',
    title: 'Logical Operator: and 🔗',
    text: 'The and operator combines two conditions. The result is True only when BOTH sides are True. If either side is False, the whole expression is False.\n\nPython uses short-circuit evaluation: if the left side is already False, it doesn\'t even check the right side.',
    code: 'age = 20\nhas_id = True\n\nif age >= 18 and has_id:\n    print("Entry allowed")     # both True → runs\n\ntemperature = 22\nis_sunny = False\n\nif temperature > 20 and is_sunny:\n    print("Beach day!")        # one False → skipped\n\n# and truth table:\n# True  and True  → True\n# True  and False → False\n# False and True  → False\n# False and False → False',
    tip: 'Think of and like a locked gate: both locks must be open for you to pass.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'Fill in the operator so BOTH conditions must be True.',
    codeParts: ['if is_weekend ', ' is_sunny:\n    print("Go to the beach!")'],
    answer: 'and',
    tiles: ['and', 'or', 'not', '+'],
  },
  {
    type: 'theory',
    title: 'Logical Operators: or and not 🔀',
    text: 'or returns True when at least one side is True. It only returns False when BOTH sides are False.\n\nnot flips a boolean - not True is False, not False is True. Use it to check the opposite of a condition.',
    code: 'age = 10\n\n# or - at least one must be True\nif age < 13 or age > 65:\n    print("Discounted ticket")  # age < 13 is True → runs\n\n# not - flips the boolean\nis_banned = False\n\nif not is_banned:\n    print("Welcome!")           # not False = True → runs\n\n# not is_banned is cleaner than: is_banned == False',
    tip: 'not is_banned reads almost like English: "if the user is not banned". Prefer not x over x == False - it\'s more Pythonic.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'Fill in the operator so at least one condition being True is enough.',
    codeParts: ['if has_cash ', ' has_card:\n    print("Can pay")'],
    answer: 'or',
    tiles: ['or', 'and', 'not', '||'],
  },
  {
    type: 'theory',
    title: 'Nested if Statements 🪆',
    text: 'You can place an if statement inside another if block - this is called nesting. The inner if only runs when the outer condition is already True.\n\nNesting is useful for checking multiple layers of logic, but too many levels make code hard to read.',
    code: 'is_member = True\npoints = 150\n\nif is_member:\n    print("Member access granted")\n    if points >= 100:\n        print("Gold status!")    # inner - only if member AND 100+\n    else:\n        print("Keep earning points.")\nelse:\n    print("Please sign up first.")',
    tip: 'Each level of nesting adds 4 more spaces of indentation. If you\'re beyond 3 levels deep, consider restructuring with and/or instead.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'Fill in the keyword for the inner conditional.',
    codeParts: ['if is_admin:\n    ', ' action == "delete":\n        print("Deleted.")'],
    answer: 'if',
    tiles: ['if', 'elif', 'else', 'def'],
  },
  {
    type: 'theory',
    title: 'Truthy and Falsy Values 💡',
    text: 'In Python, any value can be used as a condition - not just True and False. Python treats some values as "truthy" (behave like True) and others as "falsy" (behave like False).\n\nFalsy values: False, 0, 0.0, "" (empty string), [] (empty list), None\nEverything else is truthy.',
    code: 'name = ""\n\nif name:                      # empty string is falsy\n    print("Hello,", name)\nelse:\n    print("No name given")    # ← this runs\n\nscore = 0\nif score:                     # 0 is falsy\n    print("You scored!")\nelse:\n    print("Zero score")       # ← this runs\n\nitems = ["apple", "banana"]\nif items:                     # non-empty list is truthy\n    print("Cart has items")   # ← this runs',
    tip: 'if name: is the Pythonic way to check "is this variable set to something meaningful?" - much cleaner than if name != "".',
  },
  {
    type: 'complete',
    title: 'Lesson Complete! 🎉',
    text: 'You can now control the flow of any Python program!\n\n✅ if - runs a block only when a condition is True\n✅ else - fallback when the condition is False\n✅ elif - check multiple conditions; first True wins\n✅ == != > < >= <= - comparison operators\n✅ and - both conditions must be True\n✅ or - at least one condition must be True\n✅ not - flips True to False and vice versa\n✅ Nested if - one if inside another\n✅ Truthy/falsy - any value can act as a condition',
    code: 'score = int(input("Your score: "))\nname = input("Your name: ")\n\nif not name:\n    name = "Student"\n\nif score >= 90:\n    print(f"{name}: Excellent!")\nelif score >= 70:\n    print(f"{name}: Good job!")\nelse:\n    print(f"{name}: Keep practicing!")',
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

export default function PythonConditionalsLessonPage() {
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
              localStorage.setItem('python_conditionals_done', '1');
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
