import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

const MAX_HEARTS = 5;

const SLIDES = [
  {
    type: 'mcq',
    title: 'Question 1 of 12 🧠',
    question: 'What does the print() function do in Python?',
    code: 'print("Hello, World!")',
    answer: 'Displays output on the screen',
    tiles: [
      'Reads text from the user',
      'Displays output on the screen',
      'Creates a new variable',
      'Saves data to a file',
    ],
    explanation: 'print() is Python\'s built-in function for sending output to the screen. It\'s the most-used function in the language - essential for showing results, debugging, and communicating with the user. You can pass strings, numbers, variables, or a mix of all three.',
  },
  {
    type: 'mcq',
    title: 'Question 2 of 12 🧠',
    question: 'What will this code output?',
    code: 'print("Hello", "World")',
    answer: 'Hello World',
    tiles: ['HelloWorld', 'Hello,World', 'Hello World', '"Hello" "World"'],
    explanation: 'When print() receives multiple arguments separated by commas, it joins them with a space by default. That default is equivalent to sep=" ". So print("Hello", "World") outputs Hello World - one space between them, no quotes.',
  },
  {
    type: 'mcq',
    title: 'Question 3 of 12 🧠',
    question: 'Which keyword argument fills the blank to produce 2024/01/15?',
    code: 'print("2024", "01", "15", ___ = "/")',
    answer: 'sep',
    tiles: ['end', 'sep', 'join', 'split'],
    explanation: 'sep is the keyword argument that controls what goes between items. sep="/" replaces the default space with a forward slash, producing 2024/01/15. The end keyword controls what comes after the last item - not between items.',
  },
  {
    type: 'mcq',
    title: 'Question 4 of 12 🧠',
    question: 'Which keyword argument fills the blank to keep both prints on the same line?',
    code: 'print("Loading", ___ = "...")\nprint("Done")',
    answer: 'end',
    tiles: ['sep', 'stop', 'end', 'join'],
    explanation: 'end controls what print() puts after its last item. By default it\'s a newline (\\n), which starts a new line. Setting end="..." replaces that newline with "...", so Done from the second print() follows immediately on the same line: Loading...Done.',
  },
  {
    type: 'mcq',
    title: 'Question 5 of 12 🧠',
    question: 'What type does input() always return?',
    code: 'x = input("Enter a number: ")\nprint(type(x))',
    answer: 'str',
    tiles: ['int', 'float', 'str', 'bool'],
    explanation: 'input() always returns a str - every single time, with no exceptions. Even if the user types 42, Python hands back the string "42", not the integer 42. That\'s why type(x) always prints <class \'str\'> regardless of what was typed.',
  },
  {
    type: 'mcq',
    title: 'Question 6 of 12 🧠',
    question: 'If the user types 25, what does age hold after this line?',
    code: 'age = input("How old are you? ")',
    answer: '"25"',
    tiles: ['25', '"25"', 'int(25)', 'None'],
    explanation: 'input() always returns a string. Even though the user typed the number 25, age holds the string "25" - not the integer 25. This is one of the most common beginner mistakes: trying to do math with age immediately and getting a TypeError.',
  },
  {
    type: 'mcq',
    title: 'Question 7 of 12 🧠',
    question: 'What happens when this code runs?',
    code: 'age = input("Enter age: ")\nprint(age + 1)',
    answer: 'TypeError',
    tiles: ['Prints age + 1', 'Prints 1', 'TypeError', 'NameError'],
    explanation: 'age is a str because input() always returns a string. Python cannot add a str and an int - "20" + 1 is meaningless. This raises a TypeError: can only concatenate str (not "int") to str. The fix is int(input("Enter age: ")) to convert to an integer first.',
  },
  {
    type: 'mcq',
    title: 'Question 8 of 12 🧠',
    question: 'The user types 20. What does this code print?',
    code: 'age = int(input("Enter age: "))\nprint(age + 1)',
    answer: '21',
    tiles: ['201', '20', '21', 'TypeError'],
    explanation: 'int() converts the string "20" that input() returns into the integer 20. Then age + 1 is 20 + 1 = 21, which print() outputs. Wrapping input() with int() is the correct pattern for reading whole numbers from the user.',
  },
  {
    type: 'mcq',
    title: 'Question 9 of 12 🧠',
    question: 'Which of these correctly embeds a variable inside a string?',
    answer: 'f"Hi, {name}"',
    tiles: ['"Hi, {name}"', 'f"Hi, (name)"', 'f"Hi, name"', 'f"Hi, {name}"'],
    explanation: 'An f-string requires two things: the f prefix before the opening quote, and the variable wrapped in curly braces { }. Without the f prefix the braces are treated as literal characters. Without the braces, the variable name is just plain text.',
  },
  {
    type: 'mcq',
    title: 'Question 10 of 12 🧠',
    question: 'What will this code output?',
    code: 'name = "Jordan"\nprint(f"Hi, {name}!")',
    answer: 'Hi, Jordan!',
    tiles: ['Hi, {name}!', 'Hi, name!', 'Hi, Jordan!', 'Error'],
    explanation: 'Python sees the f prefix, finds {name} inside the string, looks up the value of name ("Jordan"), and substitutes it in. The output is Hi, Jordan! - not the word "name" and not the literal {name}. Without the f, it would print Hi, {name}! unchanged.',
  },
  {
    type: 'mcq',
    title: 'Question 11 of 12 🧠',
    question: 'What will this code output?',
    code: 'x = 10\nprint(f"Double: {x * 2}")',
    answer: 'Double: 20',
    tiles: ['Double: x * 2', 'Double: {x * 2}', 'Double: 20', 'Error'],
    explanation: 'Anything inside { } in an f-string is a Python expression - not just variable names. x * 2 evaluates to 20, which gets embedded in the string. The output is Double: 20. This makes f-strings more powerful than simple variable substitution.',
  },
  {
    type: 'mcq',
    title: 'Question 12 of 12 🧠',
    question: 'Which of these correctly prints Score: 99 without an error?',
    code: 'score = 99',
    answer: 'print(f"Score: {score}")',
    tiles: [
      'print("Score: " + score)',
      'print(f"Score: {score}")',
      'print("Score: score")',
      'print(Score: + score)',
    ],
    explanation: 'print("Score: " + score) crashes because you cannot concatenate a str and an int with +. print("Score: score") prints the literal text "Score: score" without the value. print(f"Score: {score}") is correct - the f-string automatically converts score to a string and embeds it.',
  },
  {
    type: 'complete',
    title: 'Quiz Complete! 🎉',
    text: "Outstanding! You've mastered Python Input and Output!\n\n✅ print() displays output to the screen\n✅ sep= changes the separator between items (default is a space)\n✅ end= changes what comes after the last item (default is \\n)\n✅ input() reads user text and ALWAYS returns a string\n✅ int() / float() convert that string to a number for math\n✅ f-strings use the f prefix and { } to embed variables\n✅ Expressions like {x * 2} work inside f-string braces\n✅ + concatenation needs both sides to be strings",
    code: 'name = input("Your name: ")\nage = int(input("Your age: "))\n\nprint(f"Hi, {name}!", end=" ")\nprint(f"Next year you\'ll be {age + 1}.")\nprint("2024", "05", "20", sep="/")',
  },
];

function CodeBlock({ code }) {
  return (
    <div style={{ background: '#1e293b', borderRadius: 14, padding: '1.25rem 1.5rem', marginBottom: '1.25rem', fontFamily: "'Fira Code','Courier New',monospace", fontSize: '0.92rem', lineHeight: 1.75, boxShadow: '0 4px 20px rgba(0,0,0,0.15)', overflowX: 'auto' }}>
      <pre style={{ margin: 0, whiteSpace: 'pre-wrap' }}>
        {code.split('\n').map((line, i) => {
          const isComment = line.trim().startsWith('#');
          if (isComment) return <div key={i} style={{ color: '#6a737d', fontStyle: 'italic' }}>{line}</div>;
          const tokens = line.split(/(\"[^"]*\"|'[^']*'|print|input|int|float|str|bool|len|type|def|if|elif|else|for|while|return|pass|True|False|None|\b\d+\.?\d*\b)/g);
          return (
            <div key={i}>
              {tokens.map((tok, j) => {
                if (/^\"[^"]*\"$|^'[^']*'$/.test(tok)) return <span key={j} style={{ color: '#98c379' }}>{tok}</span>;
                if (/^(print|input|int|float|str|bool|len|type|def|if|elif|else|for|while|return|pass)$/.test(tok)) return <span key={j} style={{ color: '#c792ea' }}>{tok}</span>;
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

export default function PythonInputOutputQuizPage() {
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
            {slide.type === 'complete' ? 'Complete' : 'Quiz · Input and Output'}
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
