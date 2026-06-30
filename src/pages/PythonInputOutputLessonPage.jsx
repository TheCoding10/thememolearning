import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

const MAX_HEARTS = 5;

const SLIDES = [
  {
    type: 'theory',
    title: 'Displaying Output with print() 🖨️',
    text: 'print() is Python\'s built-in function for sending output to the screen. It\'s the most-used function in the language - essential for showing results, debugging, and communicating with users.\n\nYou can pass text, numbers, variables, or a mix of all three. When you pass multiple arguments separated by commas, print() joins them with a space automatically.',
    code: 'print("Hello, World!")     # Hello, World!\nprint(42)                  # 42\nprint(3.14)                # 3.14\nprint("The answer is", 42) # The answer is 42\nname = "Alice"\nprint("Hi,", name)         # Hi, Alice',
    tip: 'print() automatically adds a newline at the end of every call. That\'s why each print() starts on a new line.',
  },
  {
    type: 'theory',
    title: 'Customising the Separator - sep 🔀',
    text: 'By default, print() puts a space between each item you pass. The sep keyword argument lets you change that separator to anything you want - a dash, a comma, an empty string, or even nothing at all.',
    code: 'print("a", "b", "c")            # a b c  (default)\nprint("a", "b", "c", sep="-")   # a-b-c\nprint("a", "b", "c", sep=", ")  # a, b, c\nprint("a", "b", "c", sep="")    # abc\n\n# Useful for building paths or formatted output\nprint("2024", "05", "20", sep="/")  # 2024/05/20',
    tip: 'sep must be a string. print(1, 2, sep=0) crashes - write sep="0" instead.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'Complete the sep argument to produce the output: red-green-blue',
    codeParts: ['print("red", "green", "blue", sep=', ')'],
    answer: '"-"',
    tiles: ['"-"', '" "', '","', '""'],
  },
  {
    type: 'theory',
    title: 'Customising the Line Ending - end ⏎',
    text: 'By default, print() adds a newline (\\n) at the end so the next output starts on a fresh line. The end keyword argument lets you replace that newline with anything - keeping output on the same line, adding a custom terminator, or adding extra blank lines.',
    code: '# Default: each print starts a new line\nprint("Step 1")\nprint("Step 2")         # Step 1 \\n Step 2\n\n# Custom end - stays on same line\nprint("Loading", end="...")\nprint("Done")           # Loading...Done\n\n# No end at all\nprint("A", end="")\nprint("B", end="")\nprint("C")              # ABC',
    tip: 'end="" (empty string) is the trick for printing multiple things on one line across separate print() calls.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'Fill in end so the two prints appear on the same line: Hello World',
    codeParts: ['print("Hello", end=', ')\nprint("World")'],
    answer: '" "',
    tiles: ['" "', '"\\n"', '""', '"-"'],
  },
  {
    type: 'theory',
    title: 'Getting User Input with input() ⌨️',
    text: 'input() pauses your program and waits for the user to type something and press Enter. Whatever the user types is returned as a value your program can store and use.\n\nYou can pass a prompt string to input() so the user knows what to type. The prompt is displayed but not included in the returned value.',
    code: 'name = input("What is your name? ")\nprint("Hello,", name)\n\ncity = input("Which city? ")\nprint(f"You live in {city}.")\n\n# input() with no prompt - just waits silently\nresponse = input()',
    tip: 'Always include a helpful prompt - input("Enter your age: ") is far clearer than a blank input() that leaves the user guessing.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'Complete the function call that reads text from the user.',
    codeParts: ['answer = ', '("What is 2 + 2? ")\nprint("You said:", answer)'],
    answer: 'input',
    tiles: ['input', 'print', 'read', 'get'],
  },
  {
    type: 'theory',
    title: 'input() Always Returns a String 🔤',
    text: 'This is one of the most important rules in Python: input() ALWAYS returns a string - even when the user types a number.\n\nIf you try to do math with the raw result of input(), Python will raise a TypeError. You must convert it first using int() or float().',
    code: '# What input() actually gives you\nraw = input("Enter a number: ")\nprint(type(raw))     # <class \'str\'> - always!\n\n# Wrong - crashes with TypeError\n# result = raw + 10\n\n# Correct - convert first\nnum = int(raw)\nresult = num + 10\nprint(result)        # works!\n\n# One-liner version\nage = int(input("Your age: "))',
    tip: 'A common bug: forgetting to convert input and then wondering why "5" + 1 raises a TypeError. Always cast with int() or float() before doing arithmetic.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'Convert the input string to an integer so the math works.',
    codeParts: ['score = ', '(input("Enter score: "))\nprint(score + 10)'],
    answer: 'int',
    tiles: ['int', 'str', 'float', 'bool'],
  },
  {
    type: 'theory',
    title: 'f-Strings - Clean Variable Output ✨',
    text: 'An f-string (formatted string literal) lets you embed variables and expressions directly inside a string. Put f before the opening quote, then place any variable or expression inside curly braces { }.\n\nf-strings are the modern, recommended way to build strings in Python - cleaner than concatenation with + and easier to read.',
    code: 'name = "Jordan"\nage = 21\n\n# Old way - concatenation (messy)\nprint("My name is " + name + " and I am " + str(age))\n\n# f-string (clean)\nprint(f"My name is {name} and I am {age} years old.")\n# My name is Jordan and I am 21 years old.\n\ncity = "Paris"\nprint(f"{name} lives in {city}.")',
    tip: 'f-strings were added in Python 3.6. They\'re faster than both % formatting and .format() - always prefer f-strings in modern Python code.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'Add the correct prefix to make this an f-string.',
    codeParts: ['name = "Sam"\nprint(', '"Hello, {name}!")'],
    answer: 'f',
    tiles: ['f', 's', 'r', 'b'],
  },
  {
    type: 'theory',
    title: 'f-String Expressions 🧮',
    text: 'Inside the { } of an f-string, you can put any valid Python expression - not just variable names. Python evaluates the expression and inserts the result into the string.\n\nThis means you can do arithmetic, call methods, or use any operation directly inside the string.',
    code: 'price = 9.99\nqty = 3\n\nprint(f"Total: ${price * qty}")   # Total: $29.97\n\nname = "alice"\nprint(f"Hello, {name.upper()}!")  # Hello, ALICE!\n\nyear = 2004\nprint(f"Age: {2024 - year}")      # Age: 20\n\npi = 3.14159\nprint(f"Pi rounded: {round(pi, 2)}")  # Pi rounded: 3.14',
    tip: 'You can even put if/else (ternary) expressions inside f-strings: f"Status: {\'on\' if active else \'off\'}"',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'Complete the f-string to embed the variable inside it.',
    codeParts: ['score = 95\nprint(f"Your score is ', '")'],
    answer: '{score}',
    tiles: ['{score}', 'score', '(score)', '#score'],
  },
  {
    type: 'theory',
    title: 'String Concatenation with + 🔗',
    text: 'Before f-strings, programmers joined strings using the + operator. You can still do this today, but there\'s a catch: + only works between strings. If you want to include a number, you must convert it to a string first with str().\n\nThis is why f-strings are preferred - they handle the conversion automatically.',
    code: 'name = "Alex"\nscore = 42\n\n# This crashes! Cannot add str + int\n# print("Score: " + score)\n\n# Correct: convert int to str first\nprint("Score: " + str(score))   # Score: 42\nprint("Hi, " + name + "!")      # Hi, Alex!\n\n# f-string does it automatically\nprint(f"Hi, {name}! Score: {score}")',
    tip: 'If you forget str() and do "Value: " + 10, Python raises: TypeError: can only concatenate str (not "int") to str.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'Convert the number so the concatenation works.',
    codeParts: ['points = 50\nprint("Points: " + ', '(points))'],
    answer: 'str',
    tiles: ['str', 'int', 'float', 'print'],
  },
  {
    type: 'theory',
    title: 'Putting It All Together 🔗',
    text: 'A typical Python program follows three steps: read input, process it, then print output. Here\'s a complete mini-program that uses everything from this lesson - input(), int() conversion, arithmetic, f-strings, and print() with sep and end.',
    code: 'name = input("Your name: ")\nbirth_year = int(input("Birth year: "))\nage = 2024 - birth_year\n\nprint(f"Hi, {name}!", end=" ")\nprint(f"You are about {age} years old.")\n\n# Bonus: formatted receipt style\nitem = "Python Book"\nprice = 29.99\nprint("Item", "Price", sep=" | ")\nprint(item, f"${price}", sep=" | ")',
    tip: 'Real programs always validate input. If a user types "abc" when you call int(input()), Python raises a ValueError. You\'ll learn how to handle that with try/except in a later lesson.',
  },
  {
    type: 'complete',
    title: 'Lesson Complete! 🎉',
    text: 'You can now handle all input and output in Python!\n\n✅ print() displays output - passes multiple args, auto-spaced\n✅ sep= changes the separator between print() items\n✅ end= changes the line ending (default is \\n)\n✅ input() reads user text and always returns a string\n✅ int() / float() convert input strings to numbers\n✅ f-strings embed variables and expressions with { }\n✅ + concatenation works only between strings - use str() to convert\n✅ A full program: read → process → print',
    code: 'name = input("Your name: ")\nage = int(input("Your age: "))\n\nprint(f"Hi, {name}!", end=" ")\nprint(f"Next year you\'ll be {age + 1}.")\nprint("Born in", 2024 - age)',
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
          const tokens = line.split(/(\"[^"]*\"|'[^']*'|print|input|int|float|str|bool|len|round|type|def|if|elif|else|for|while|return|import|from|True|False|None|\b\d+\.?\d*\b)/g);
          return (
            <div key={i}>
              {tokens.map((tok, j) => {
                if (/^\"[^"]*\"$|^'[^']*'$/.test(tok)) return <span key={j} style={{ color: '#98c379' }}>{tok}</span>;
                if (/^(print|input|int|float|str|bool|len|round|type|def|if|elif|else|for|while|return|import|from)$/.test(tok)) return <span key={j} style={{ color: '#c792ea' }}>{tok}</span>;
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

export default function PythonInputOutputLessonPage() {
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
              localStorage.setItem('python_input_output_done', '1');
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
