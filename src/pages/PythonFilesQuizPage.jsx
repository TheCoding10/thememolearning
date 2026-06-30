import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

const MAX_HEARTS = 5;

const SLIDES = [
  {
    type: 'mcq',
    title: 'Question 1 of 12 🧠',
    question: 'What does the open() function return in Python?',
    code: '# "r"  read    - file must already exist\n# "w"  write   - creates or overwrites\n# "a"  append  - adds to end\n# "x"  create  - fails if file exists',
    answer: 'A file object',
    tiles: ['A string', 'A file object', 'A list of lines', 'The file name'],
    explanation: 'open() returns a file object - not the file\'s content. The file object gives you methods like read(), write(), and readlines() to actually work with the data. You then call those methods on the file object to read or write content.',
  },
  {
    type: 'mcq',
    title: 'Question 2 of 12 🧠',
    question: 'What will this code output?',
    code: 'with open("test.txt", "w") as f:\n    f.write("Hello")\n\nwith open("test.txt", "r") as f:\n    print(f.read())',
    answer: 'Hello',
    tiles: ['"Hello"', 'Hello', 'Nothing', 'Error'],
    explanation: 'write("Hello") saves the string to the file - no newline, since we didn\'t include \\n. read() returns the full file content as a plain string. print() displays it without surrounding quotes - so the output is Hello. If we had written f.write(\'"Hello"\'), the literal quote characters would appear in the output.',
  },
  {
    type: 'mcq',
    title: 'Question 3 of 12 🧠',
    question: 'Complete the blank so the file closes automatically when the block ends.',
    code: '___ open("notes.txt", "r") as f:\n    content = f.read()',
    answer: 'with',
    tiles: ['open', 'try', 'use', 'with'],
    explanation: 'with is Python\'s context manager keyword - it automatically calls close() on the file when the block exits, even if an exception occurs inside. Without with, you must call f.close() manually. Forgetting close() causes resource leaks that can corrupt data or prevent other programs from accessing the file.',
  },
  {
    type: 'mcq',
    title: 'Question 4 of 12 🧠',
    question: 'What type of value does readlines() return?',
    code: 'with open("data.txt") as f:\n    result = f.readlines()\nprint(result)',
    answer: 'A list of strings',
    tiles: ['One long string', 'A list of strings', 'A file object', 'A number'],
    explanation: 'readlines() reads the entire file and returns a list where each element is one line - including the trailing \\n. For example: ["Alice\\n", "Bob\\n"]. By contrast, read() returns the whole file as one big string. readline() returns only the next single line per call.',
  },
  {
    type: 'mcq',
    title: 'Question 5 of 12 🧠',
    question: 'Which correctly opens a file for appending?',
    answer: 'open("log.txt", "a")',
    tiles: ['open("log.txt", "add")', 'open("log.txt", "w+")', 'open("log.txt", "append")', 'open("log.txt", "a")'],
    explanation: 'The append mode is the single character "a" - just like "r" for read and "w" for write. "add" and "append" are not valid Python file modes and raise ValueError: invalid mode. "w+" opens for both reading and writing, but it still overwrites existing content just like "w".',
  },
  {
    type: 'mcq',
    title: 'Question 6 of 12 🧠',
    question: 'Complete the blank to add to the file without erasing existing content.',
    code: 'with open("diary.txt", ___) as f:\n    f.write("New entry\\n")',
    answer: '"a"',
    tiles: ['"w"', '"r"', '"add"', '"a"'],
    explanation: '"a" (append) mode places the write cursor at the very end of existing content - so every write() call adds after what\'s already there. "w" erases the entire file the instant it opens. "r" is read-only - calling write() on it raises an UnsupportedOperation error. "add" is not a valid Python file mode.',
  },
  {
    type: 'mcq',
    title: 'Question 7 of 12 🧠',
    question: 'Which correctly uses the with statement to open a file?',
    answer: 'with open("data.txt") as f:',
    tiles: ['use open("data.txt") as f:', 'with open("data.txt", f):', 'open("data.txt") with as f:', 'with open("data.txt") as f:'],
    explanation: 'The correct syntax is with open(filename) as variable: - in exactly that order. use is not a Python keyword. open(..., f) passes the variable f as the mode argument, not as the variable name. Reversing with and open swaps the syntax entirely and causes a SyntaxError. The mode is optional and defaults to "r".',
  },
  {
    type: 'mcq',
    title: 'Question 8 of 12 🧠',
    question: 'In Python, code inside a with block runs in what order?',
    code: 'with open("log.txt", "w") as f:\n    f.write("Line 1\\n")\n    f.write("Line 2\\n")\n# file closes here automatically',
    answer: 'Top to bottom, then file auto-closes',
    tiles: ['Randomly', 'File closes first', 'Top to bottom, then file auto-closes', 'Bottom to top'],
    explanation: 'Python executes with block code top to bottom, just like all other code. write("Line 1") runs first, then write("Line 2"). When the block ends, Python automatically calls close() on the file - that\'s the whole point of with. Lines written first appear first in the file.',
  },
  {
    type: 'mcq',
    title: 'Question 9 of 12 🧠',
    question: 'Which of these is NOT a valid Python file mode?',
    answer: '"edit"',
    tiles: ['"r"', '"w"', '"a"', '"edit"'],
    explanation: 'Python\'s file modes are "r" (read), "w" (write), "a" (append), "x" (create new - fails if exists), and combinations like "rb" (read binary) or "r+". "edit" is not recognized - using it raises ValueError: invalid mode. There is no "edit", "modify", or "update" mode in Python.',
  },
  {
    type: 'mcq',
    title: 'Question 10 of 12 🧠',
    question: 'What will this code print?',
    code: 'names = ["Alice", "Bob"]\nwith open("names.txt", "w") as f:\n    for name in names:\n        f.write(name + "\\n")\n\nwith open("names.txt", "r") as f:\n    print(len(f.readlines()))',
    answer: '2',
    tiles: ['0', '1', '2', 'Error'],
    explanation: 'The loop calls write() twice - once for "Alice\\n" and once for "Bob\\n". readlines() reads the file back as a list: ["Alice\\n", "Bob\\n"]. len() of a 2-item list is 2. The first with block closes the file before the second opens it, so the second read starts cleanly from the beginning.',
  },
  {
    type: 'mcq',
    title: 'Question 11 of 12 🧠',
    question: 'What happens the moment you open an existing file in "w" mode?',
    code: 'with open("report.txt", "w") as f:\n    f.write("New content")',
    answer: 'All previous content is erased',
    tiles: ['Content is backed up', 'All previous content is erased', 'New content is added after', 'Nothing changes yet'],
    explanation: '"w" truncates (erases) the file immediately on open - before a single write() is called. Even if you open with "w" and close without writing anything, the file is now empty. Python never creates automatic backups. To keep existing content, use "a" mode. To edit without losing data, read it all first, modify in memory, then write back.',
  },
  {
    type: 'mcq',
    title: 'Question 12 of 12 🧠',
    question: 'Which correctly reads all lines of a file into a list?',
    answer: 'f.readlines()',
    tiles: ['f.read()', 'f.readline()', 'f.readall()', 'f.readlines()'],
    explanation: 'readlines() returns every line as a list of strings, each including the trailing \\n - e.g. ["Alice\\n", "Bob\\n"]. read() returns the whole file as one long string. readline() returns one line per call, not all at once. readall() does not exist in Python - calling it raises an AttributeError.',
  },
  {
    type: 'complete',
    title: 'Quiz Complete! 🎉',
    text: 'Outstanding! You\'ve mastered Files and Basic I/O!\n\n✅ open() returns a file object - not the content itself\n✅ "r" read · "w" write · "a" append · "x" create\n✅ "w" erases all content the instant the file opens\n✅ with open(...) as f: - auto-closes the file safely\n✅ read() → one string · readlines() → list of lines\n✅ "a" appends to the end - never erases\n✅ with block runs top to bottom, then auto-closes\n✅ "r" raises FileNotFoundError if the file is missing\n✅ "edit" is not a valid Python file mode',
    code: 'students = ["Alice: 95", "Bob: 87", "Carol: 92"]\n\nwith open("scores.txt", "w") as f:\n    for line in students:\n        f.write(line + "\\n")\n\nwith open("scores.txt", "r") as f:\n    for line in f:\n        print(line.strip())',
  },
];

function CodeBlock({ code }) {
  return (
    <div style={{ background: '#1e293b', borderRadius: 14, padding: '1.25rem 1.5rem', marginBottom: '1.25rem', fontFamily: "'Fira Code','Courier New',monospace", fontSize: '0.92rem', lineHeight: 1.75, boxShadow: '0 4px 20px rgba(0,0,0,0.15)', overflowX: 'auto' }}>
      <pre style={{ margin: 0, whiteSpace: 'pre-wrap' }}>
        {code.split('\n').map((line, i) => {
          const isComment = line.trim().startsWith('#');
          if (isComment) return <div key={i} style={{ color: '#6a737d', fontStyle: 'italic' }}>{line}</div>;
          const tokens = line.split(/(\"[^"]*\"|'[^']*'|print|input|open|len|str|int|with|as|for|while|if|elif|else|def|return|try|except|finally|in|and|or|not|True|False|None|\b\d+\b)/g);
          return (
            <div key={i}>
              {tokens.map((tok, j) => {
                if (/^\"[^"]*\"$|^'[^']*'$/.test(tok)) return <span key={j} style={{ color: '#98c379' }}>{tok}</span>;
                if (/^(print|input|open|len|str|int|with|as|for|while|if|elif|else|def|return|try|except|finally|in|and|or|not)$/.test(tok)) return <span key={j} style={{ color: '#c792ea' }}>{tok}</span>;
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

export default function PythonFilesQuizPage() {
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
            {slide.type === 'complete' ? 'Complete' : 'Quiz · Files and Basic I/O'}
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
