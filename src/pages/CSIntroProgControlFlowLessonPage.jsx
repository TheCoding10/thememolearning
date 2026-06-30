import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

const MAX_HEARTS = 5;

const SLIDES = [
  {
    type: 'theory',
    title: 'What is Control Flow? 🔀',
    text: 'By default, a program runs every line from top to bottom, exactly once. Control flow lets you break that rule - choosing which lines execute, how many times, and under what conditions.\n\nWithout control flow, programs could never make decisions or repeat tasks. Every "if you\'re logged in, show the dashboard" or "send a reminder every day" is control flow.',
    bullets: [
      '❓ Conditionals - run code only when a condition is true',
      '🔁 Loops - repeat code multiple times',
      '⏹️ break / continue - exit or skip inside a loop',
      '🐍 Python uses indentation (4 spaces) to mark code blocks - no curly braces',
    ],
    tip: 'The three tools of control flow - if/elif/else, while, and for - are the same in almost every programming language. Master them in Python and you\'ll recognise them everywhere.',
    code: '# Without control flow - always runs all 3 lines\nprint("Line 1")\nprint("Line 2")\nprint("Line 3")\n\n# With control flow - line 2 only runs sometimes\nif score > 50:\n    print("You passed!")',
  },
  {
    type: 'theory',
    title: 'if Statements ❓',
    text: 'An if statement runs a block of code only when its condition is True. The condition is any expression that evaluates to True or False.\n\nThe colon (:) opens the block. Everything indented underneath belongs to that block.',
    bullets: [
      'Syntax: if <condition>:',
      '🔵 The indented block only runs when condition is True',
      '⏭️ If condition is False, Python skips the block entirely',
      '🧱 The block ends when indentation returns to the original level',
    ],
    tip: 'A common beginner mistake: forgetting the colon after the condition. if age > 18 → SyntaxError. It must be if age > 18:',
    code: 'age = 20\n\nif age >= 18:\n    print("You are an adult")\n    print("You can vote")\n\nprint("This always runs")  # not indented = outside the if',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'Complete the if statement to check if temperature is above 30.',
    codeParts: ['temperature = 35\n\n', ' temperature > 30:\n    print("It\'s hot!")'],
    answer: 'if',
    tiles: ['if', 'when', 'check', 'for'],
  },
  {
    type: 'theory',
    title: 'else & elif 🔄',
    text: 'else runs when the if condition is False - it\'s the fallback. elif (short for "else if") lets you check a second condition before falling to else.\n\nPython checks them in order and runs only the first block whose condition is True. The rest are skipped.',
    bullets: [
      'if → checked first',
      'elif → only checked if if was False',
      'else → runs if nothing above matched',
      '⚠️ You can have many elif, but only one else',
    ],
    tip: 'Think of if/elif/else like a multiple-choice test. Python reads the options from top to bottom and picks the first one that is True - then stops, even if later ones would also be True.',
    code: 'score = 75\n\nif score >= 90:\n    print("A")\nelif score >= 80:\n    print("B")\nelif score >= 70:\n    print("C")   # ← this runs\nelse:\n    print("F")',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'Fill in the keyword that checks a second condition when the first is False.',
    codeParts: ['if temp > 30:\n    print("Hot")\n', ' temp > 15:\n    print("Warm")\nelse:\n    print("Cold")'],
    answer: 'elif',
    tiles: ['elif', 'else if', 'elseif', 'or if'],
  },
  {
    type: 'theory',
    title: 'Comparison Operators ⚖️',
    text: 'Conditions are built from comparison operators. They compare two values and return True or False.\n\nThe trickiest one: == (double equals) checks equality. A single = is assignment - using it in a condition is a common mistake.',
    bullets: [
      '== equal to          (5 == 5 → True)',
      '!= not equal to      (5 != 3 → True)',
      '<  less than         (3 < 5  → True)',
      '>  greater than      (5 > 3  → True)',
      '<= less than or equal (5 <= 5 → True)',
      '>= greater than or equal (5 >= 6 → False)',
    ],
    tip: 'Remember: = assigns, == compares. Writing if x = 5: is a SyntaxError in Python (and a silent logic bug in some other languages). Always double the equals when comparing.',
    code: 'x = 10\n\nprint(x == 10)   # True\nprint(x != 10)   # False\nprint(x > 5)     # True\nprint(x < 5)     # False\nprint(x >= 10)   # True\nprint(x <= 9)    # False',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'Which operator checks if two values are equal?',
    codeParts: ['if username ', ' "admin":\n    print("Welcome back!")'],
    answer: '==',
    tiles: ['==', '=', '!=', '>='],
  },
  {
    type: 'theory',
    title: 'Logical Operators 🧠',
    text: 'Logical operators combine multiple conditions into one. They let you express complex rules like "must be over 18 AND have a valid ID" or "is an admin OR a moderator".',
    bullets: [
      'and → True only if BOTH sides are True',
      'or  → True if AT LEAST ONE side is True',
      'not → flips True to False (and vice versa)',
      '🔢 Evaluation order: not → and → or',
    ],
    tip: 'Short-circuit evaluation: Python stops checking as soon as the result is certain. In False and ..., Python skips the right side. In True or ..., Python also skips the right side. This matters when the right side has side effects.',
    code: 'age = 20\nhas_id = True\nis_vip = False\n\n# and - both must be True\nif age >= 18 and has_id:\n    print("Entry allowed")   # ✅ runs\n\n# or - at least one True\nif is_vip or age >= 18:\n    print("Access granted")  # ✅ runs\n\n# not - flips the boolean\nif not is_vip:\n    print("Not a VIP")       # ✅ runs',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'Fill in the logical operator so BOTH conditions must be true.',
    codeParts: ['if score >= 50 ', ' attempts <= 3:\n    print("Passed!")'],
    answer: 'and',
    tiles: ['and', 'or', 'not', '+'],
  },
  {
    type: 'theory',
    title: 'while Loops 🔁',
    text: 'A while loop repeats its block for as long as its condition stays True. Python checks the condition before each pass - the moment it becomes False, the loop stops and the program moves on.\n\nThe most important rule: something inside the loop must eventually make the condition False, or the loop runs forever (an infinite loop).',
    bullets: [
      'Syntax: while <condition>:',
      '🔄 Checks condition before every iteration',
      '🔢 The loop variable must change each pass',
      '♾️ Forgetting to update the variable = infinite loop',
    ],
    tip: 'Use while when you don\'t know how many iterations you need in advance - for example, "keep asking for input until the user types quit." For a known count, a for loop is cleaner.',
    code: 'count = 1\n\nwhile count <= 5:\n    print("Count:", count)\n    count = count + 1   # ← must update!\n\nprint("Done!")  # runs after loop ends\n\n# Output:\n# Count: 1\n# Count: 2 ... Count: 5\n# Done!',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'Complete the keyword that starts a loop running while a condition is true.',
    codeParts: ['n = 0\n\n', ' n < 3:\n    print(n)\n    n = n + 1'],
    answer: 'while',
    tiles: ['while', 'repeat', 'loop', 'for'],
  },
  {
    type: 'theory',
    title: 'for Loops & range() 🔢',
    text: 'A for loop iterates over a sequence - visiting each item one at a time. The most common sequence for counting is range(), which generates a series of integers.\n\nrange() has three forms depending on how many arguments you pass.',
    bullets: [
      'range(5)         → 0, 1, 2, 3, 4  (stop only)',
      'range(1, 6)      → 1, 2, 3, 4, 5  (start, stop)',
      'range(0, 10, 2)  → 0, 2, 4, 6, 8  (start, stop, step)',
      '📌 The stop value is always EXCLUDED',
    ],
    tip: 'range() starts at 0 by default and excludes the stop value. range(5) gives 0–4, not 1–5. Think of it as "up to but not including 5."',
    code: '# Count 0 to 4\nfor i in range(5):\n    print(i)       # 0 1 2 3 4\n\n# Count 1 to 5\nfor i in range(1, 6):\n    print(i)       # 1 2 3 4 5\n\n# Even numbers 0–8\nfor i in range(0, 10, 2):\n    print(i)       # 0 2 4 6 8\n\n# Loop over a list\nfor fruit in ["apple", "banana", "cherry"]:\n    print(fruit)',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'Complete the for loop to iterate 5 times (0 through 4).',
    codeParts: ['for i in ', '(5):\n    print(i)'],
    answer: 'range',
    tiles: ['range', 'list', 'count', 'loop'],
  },
  {
    type: 'theory',
    title: 'break & continue ⏹️',
    text: 'Two keywords give you precise control inside any loop:\n\nbbreak exits the loop immediately - the remaining iterations are cancelled and Python jumps to the code after the loop.\n\ncontinue skips the rest of the current iteration - Python jumps back to the top of the loop for the next pass.',
    bullets: [
      'break   → exit the loop entirely, right now',
      'continue → skip to the next iteration',
      '🔍 break is used to stop searching once you find something',
      '🚫 continue is used to skip items that don\'t meet a condition',
    ],
    tip: 'A for/while loop can have an else block - it runs only if the loop finished normally (not exited by break). This is a rare but useful Python feature for search patterns.',
    code: '# break - stop when found\nfor n in range(10):\n    if n == 5:\n        break          # exits loop\n    print(n)           # prints 0 1 2 3 4\n\n# continue - skip even numbers\nfor n in range(6):\n    if n % 2 == 0:\n        continue       # skip even\n    print(n)           # prints 1 3 5',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'Fill in the keyword that exits a loop immediately.',
    codeParts: ['for i in range(100):\n    if i == 3:\n        ', '\nprint("Stopped at", i)'],
    answer: 'break',
    tiles: ['break', 'stop', 'exit', 'continue'],
  },
  {
    type: 'theory',
    title: 'Nesting - if Inside Loops 🪆',
    text: 'You can nest control flow structures inside each other - an if inside a for, a while inside an if, a for inside a for. Each level adds more indentation (4 spaces per level).\n\nNesting is where all the pieces come together to build real logic.',
    bullets: [
      '🪆 Each new block adds 4 more spaces of indentation',
      '✅ if inside a for → filter items as you iterate',
      '🔁 for inside a for → nested loops (e.g., grid coordinates)',
      '⚠️ Deep nesting (4+ levels) is a sign to refactor into functions',
    ],
    tip: 'Read nested code by tracing the indentation levels. The outermost block is level 0. Each indented block is one level deeper - it only runs while its parent condition holds.',
    code: '# Print only even numbers that are also > 4\nfor n in range(10):\n    if n % 2 == 0:      # ← inside the for\n        if n > 4:       # ← nested another level\n            print(n)    # prints 6, 8\n\n# Find first negative number\nnumbers = [3, 7, -2, 5, -8]\nfor num in numbers:\n    if num < 0:\n        print("First negative:", num)  # -2\n        break',
  },
  {
    type: 'complete',
    title: 'Lesson Complete! 🎉',
    text: 'Excellent! You now understand all the core tools of control flow.\n\n✅ if - runs a block only when condition is True\n✅ elif / else - handle additional and fallback cases\n✅ Comparison operators - ==  !=  <  >  <=  >=\n✅ Logical operators - and, or, not\n✅ while - repeats while condition stays True\n✅ for + range() - iterates over a sequence\n✅ break - exits a loop immediately\n✅ continue - skips to the next iteration\n✅ Nesting - combining structures for complex logic',
    code: '# Control flow all together\npassword = "secret"\nattempts = 0\n\nwhile attempts < 3:\n    guess = "wrong"   # simulating input\n    attempts += 1\n    if guess == password:\n        print("Access granted!")\n        break\n    elif attempts < 3:\n        print("Wrong - try again")\n    else:\n        print("Locked out")',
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
      <div style={{ background: '#1e293b', borderRadius: 14, padding: '1.25rem 1.5rem', marginBottom: '1.5rem', fontFamily: "'Fira Code','Courier New',monospace", fontSize: '0.95rem', lineHeight: 1.8, boxShadow: '0 4px 20px rgba(0,0,0,0.15)', whiteSpace: 'pre-wrap' }}>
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
    <div style={{ background: '#1e293b', borderRadius: 14, padding: '1.25rem 1.5rem', marginBottom: '1.5rem', fontFamily: "'Fira Code','Courier New',monospace", fontSize: '0.88rem', lineHeight: 1.75, boxShadow: '0 4px 20px rgba(0,0,0,0.15)', overflowX: 'auto' }}>
      <pre style={{ margin: 0, whiteSpace: 'pre-wrap' }}>
        {slide.code.split('\n').map((line, i) => {
          const isComment = line.trim().startsWith('#');
          if (isComment) return <div key={i} style={{ color: '#6a737d', fontStyle: 'italic' }}>{line}</div>;
          const tokens = line.split(/(\"[^"]*\"|'[^']*'|print|input|type|int|float|str|bool|len|range|if|elif|else|for|while|break|continue|return|import|and|or|not|in|True|False|None|\b\d+\.?\d*\b)/g);
          return (
            <div key={i}>
              {tokens.map((tok, j) => {
                if (/^\"[^"]*\"$|^'[^']*'$/.test(tok)) return <span key={j} style={{ color: '#98c379' }}>{tok}</span>;
                if (/^(print|input|type|int|float|str|bool|len|range)$/.test(tok)) return <span key={j} style={{ color: '#61afef' }}>{tok}</span>;
                if (/^(if|elif|else|for|while|break|continue|return|import|and|or|not|in)$/.test(tok)) return <span key={j} style={{ color: '#c792ea' }}>{tok}</span>;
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

export default function CSIntroProgControlFlowLessonPage() {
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
                fontSize: '0.88rem', color: '#334155', lineHeight: 1.55,
                background: '#f1f5f9', borderRadius: 10,
                padding: '0.55rem 0.9rem',
                borderLeft: '3px solid #84cc16',
                fontFamily: /^(range|and|or|not|break|continue|if|elif|else|for|while|==|!=|<=|>=)/.test(b.trim())
                  ? "'Fira Code','Courier New',monospace" : 'inherit',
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
              localStorage.setItem('intro_prog_control_flow_done', '1');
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
