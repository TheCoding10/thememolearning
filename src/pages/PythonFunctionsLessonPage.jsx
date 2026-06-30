import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

const MAX_HEARTS = 5;

const SLIDES = [
  {
    type: 'theory',
    title: 'What is a Function? 🔧',
    text: 'By default, you\'d have to copy the same code every time you need it. A function solves this: define the code once with a name, then call it by that name as many times as you want.\n\nFunctions make programs shorter, easier to fix (change one place not ten), and easier to understand.',
    code: '# Without functions - repeated code\nprint("Hello, Alice!")\nprint("Hello, Bob!")\nprint("Hello, Carol!")\n\n# With a function - define once, use many times\ndef greet(name):\n    print("Hello,", name)\n\ngreet("Alice")\ngreet("Bob")\ngreet("Carol")',
    tip: 'If you find yourself writing the same logic twice, that\'s a signal it belongs in a function.',
  },
  {
    type: 'theory',
    title: 'Defining a Function with def ✍️',
    text: 'Use def to define a function. The full syntax has four required parts:\n1️⃣  def - the keyword\n2️⃣  function name - follows variable naming rules\n3️⃣  () - parentheses (parameters go inside)\n4️⃣  : - colon at the end\n\nThe indented body beneath runs only when you call the function.',
    code: 'def say_hello():         # 1.def  2.name  3.()  4.:\n    print("Hello!")      # indented body\n\n# Defining it does NOT run the body.\n# Calling it does:\nsay_hello()              # Hello!\nsay_hello()              # Hello!',
    tip: 'Defining a function and calling a function are two separate things. The body only executes when you actually call the function by name.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'Fill in the keyword that defines a function.',
    codeParts: ['', ' welcome():\n    print("Welcome to Python!")'],
    answer: 'def',
    tiles: ['def', 'fun', 'func', 'define'],
  },
  {
    type: 'theory',
    title: 'Parameters - Inputs to Your Function 📥',
    text: 'A parameter is a variable placeholder in the function definition - it\'s how the function receives input. An argument is the actual value you pass when you call the function.\n\nInside the function body, the parameter works exactly like a normal variable that holds whatever argument was passed in.',
    code: 'def greet(name):          # name is the parameter\n    print("Hello,", name)\n\ngreet("Jordan")           # "Jordan" is the argument\ngreet("Sam")              # "Sam" is the argument\n\n# parameter → placeholder in the definition\n# argument  → actual value in the call',
    tip: 'Parameter and argument are related but different. Parameter is the placeholder; argument is the real value that fills it when you call the function.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'Fill in the argument to pass "Python" to the function.',
    codeParts: ['def show_language(lang):\n    print("I love", lang)\n\nshow_language(', ')'],
    answer: '"Python"',
    tiles: ['"Python"', 'Python', 'lang', '(Python)'],
  },
  {
    type: 'theory',
    title: 'The return Statement 📤',
    text: 'return sends a value back to whoever called the function. The function stops immediately when return runs - no code after it in the same block executes.\n\nThe returned value can be stored in a variable, used in an expression, or passed directly to print(). If you don\'t use the returned value, it\'s discarded.',
    code: 'def add(a, b):\n    return a + b         # sends a + b back\n\nresult = add(3, 7)       # result = 10\nprint(result)            # 10\n\nprint(add(10, 20))       # 30 - use directly\ntotal = add(5, 5) * 2    # 20 - use in expression',
    tip: 'return is how a function communicates its result. Without it the function can print things, but it can\'t give you a value to use elsewhere in your code.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'Fill in the keyword that sends the result back from the function.',
    codeParts: ['def square(n):\n    ', ' n * n\n\nprint(square(5))   # 25'],
    answer: 'return',
    tiles: ['return', 'print', 'give', 'output'],
  },
  {
    type: 'theory',
    title: 'No return → None 🕳️',
    text: 'If a function has no return statement - or just return with no value - Python automatically returns None.\n\nNone is Python\'s way of saying "no value here." It\'s not an error. A common mistake is calling a function expecting a value, but the function only uses print() instead of return.',
    code: 'def say_hi():\n    print("Hi!")         # prints but returns nothing\n\nresult = say_hi()        # Hi! (print runs)\nprint(result)            # None - no return value\n\n# Contrast with return:\ndef get_greeting():\n    return "Hi!"         # gives back a string\n\nmessage = get_greeting()\nprint(message)           # Hi!',
    tip: 'print() sends text to the screen. return gives a value back to the caller. They do different jobs - don\'t confuse them.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'Fill in the function name to call it and store the result.',
    codeParts: ['def double(n):\n    return n * 2\n\nresult = ', '(6)\nprint(result)   # 12'],
    answer: 'double',
    tiles: ['double', 'return', 'def', 'n'],
  },
  {
    type: 'theory',
    title: 'Default Parameters 🎯',
    text: 'You can give a parameter a default value using = in the definition. If the caller doesn\'t provide that argument, the default is used. If they do provide it, the provided value overrides the default.\n\nDefault parameters must come AFTER any non-default parameters - putting them first is a SyntaxError.',
    code: 'def greet(name, greeting="Hello"):\n    print(greeting + ",", name)\n\ngreet("Alice")              # Hello, Alice  (uses default)\ngreet("Bob", "Hey")         # Hey, Bob      (overrides)\ngreet("Carol", "Hi")        # Hi, Carol\n\n# Default MUST come after non-default:\n# def bad(greeting="Hi", name):  ← SyntaxError!',
    tip: 'Default parameters make functions flexible. Callers only need to provide values that differ from the common case - everything else uses the sensible default.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'Fill in the operator that sets a default value for a parameter.',
    codeParts: ['def power(base, exp', '2):\n    return base ** exp\n\nprint(power(3))    # 9'],
    answer: '=',
    tiles: ['=', '==', ':', '+'],
  },
  {
    type: 'theory',
    title: 'Multiple Parameters 🔗',
    text: 'Functions can take as many parameters as you need, separated by commas. Arguments are matched to parameters by position - first argument goes to first parameter, second to second, and so on.\n\nThis is called positional matching, and the order you pass arguments in matters.',
    code: 'def describe(name, age, city):\n    print(f"{name} is {age} years old")\n    print(f"Lives in {city}")\n\ndescribe("Maya", 22, "London")\n# Maya is 22 years old\n# Lives in London\n\n# Order matters - this is wrong:\n# describe("London", "Maya", 22)\n# → London is Maya years old',
    tip: 'Python matches arguments to parameters purely by position. If you pass arguments in the wrong order, Python won\'t warn you - you\'ll just get wrong values.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'Fill in the keyword to define a function with two parameters.',
    codeParts: ['', ' multiply(x, y):\n    return x * y\n\nprint(multiply(4, 5))  # 20'],
    answer: 'def',
    tiles: ['def', 'fun', 'return', 'class'],
  },
  {
    type: 'theory',
    title: 'Variable Scope 🔭',
    text: 'Variables created inside a function are local - they only exist while that function is running and cannot be accessed from outside.\n\nVariables created outside any function are global. Functions can read global variables, but local variables with the same name as globals create a separate local copy - they don\'t change the global.',
    code: 'def calculate():\n    result = 100         # local variable\n    return result\n\ntotal = calculate()\nprint(total)             # 100 - got it via return\n\n# print(result)          ← NameError! result is local\n\nx = 10                   # global variable\ndef show():\n    print(x)             # can READ globals\nshow()                   # 10',
    tip: 'If you need a value created inside a function, use return to send it out. Local variables vanish the moment the function finishes running.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'Fill in the keyword to make the local variable accessible outside.',
    codeParts: ['def get_score():\n    score = 95\n    ', ' score\n\nmy_score = get_score()\nprint(my_score)  # 95'],
    answer: 'return',
    tiles: ['return', 'print', 'pass', 'send'],
  },
  {
    type: 'theory',
    title: 'Functions Calling Functions 🧩',
    text: 'One function can call another function inside its body. This lets you build programs from small, focused pieces that each do one thing well.\n\nWhen Python sees a function call inside a function body, it runs the called function, gets its return value, and continues with that result.',
    code: 'def square(n):\n    return n * n\n\ndef sum_of_squares(a, b):\n    return square(a) + square(b)   # calls square twice\n\nprint(sum_of_squares(3, 4))   # 9 + 16 = 25\nprint(sum_of_squares(2, 5))   # 4 + 25 = 29',
    tip: 'Breaking your program into small, single-purpose functions and combining them is the core of good design. Each function should do ONE thing clearly.',
  },
  {
    type: 'complete',
    title: 'Lesson Complete! 🎉',
    text: 'You can now write and use functions in Python!\n\n✅ def - defines a reusable function\n✅ Parameters - placeholders in the definition\n✅ Arguments - actual values passed at the call\n✅ return - sends a value back; function stops immediately\n✅ No return → function returns None\n✅ Default parameters - fallback values using =\n✅ Multiple parameters - matched by position\n✅ Local scope - variables inside functions are local\n✅ Functions can call other functions',
    code: 'def calculate_tip(bill, rate=0.18):\n    tip = bill * rate\n    return round(tip, 2)\n\nprint(calculate_tip(50))        # 9.0\nprint(calculate_tip(80, 0.2))   # 16.0',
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
          const tokens = line.split(/(\"[^"]*\"|'[^']*'|print|input|range|int|float|str|bool|round|len|def|return|if|elif|else|for|while|and|or|not|None|True|False|\b\d+\.?\d*\b)/g);
          return (
            <div key={i}>
              {tokens.map((tok, j) => {
                if (/^\"[^"]*\"$|^'[^']*'$/.test(tok)) return <span key={j} style={{ color: '#98c379' }}>{tok}</span>;
                if (/^(print|input|range|int|float|str|bool|round|len|def|return|if|elif|else|for|while|and|or|not)$/.test(tok)) return <span key={j} style={{ color: '#c792ea' }}>{tok}</span>;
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

export default function PythonFunctionsLessonPage() {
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
              localStorage.setItem('python_functions_done', '1');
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
