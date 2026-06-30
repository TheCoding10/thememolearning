import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

const MAX_HEARTS = 5;

const SLIDES = [
  {
    type: 'theory',
    title: 'Why Work with Files? 📁',
    text: 'Programs lose all their data the moment they stop running. Files let you save data permanently - read from them, write to them, and share information between programs and users.\n\nFiles are how programs communicate with the outside world: saving game progress, logging events, reading config settings, or processing CSV data.',
    code: '# Without files - data disappears at shutdown\nscores = [95, 87, 72]\n# When the program ends, scores are gone!\n\n# With files - data persists across runs:\n# Save  → write scores to scores.txt\n# Load  → read it back next run',
    tip: 'Almost every real program uses files. Learning file I/O unlocks tasks like saving user data, processing spreadsheets, and reading configuration from disk.',
  },
  {
    type: 'theory',
    title: 'Opening Files with open() 📂',
    text: 'The open() function opens a file and returns a file object. The second argument is the mode:\n\n"r" - read (default, file must already exist)\n"w" - write (creates new file or overwrites existing)\n"a" - append (adds to end, keeps existing content)\n"x" - create new (fails if file already exists)',
    code: '# Open for reading\nfile = open("notes.txt", "r")\n\n# Open for writing (erases existing content!)\nfile = open("output.txt", "w")\n\n# Open for appending\nfile = open("log.txt", "a")',
    tip: 'If you omit the mode, Python defaults to "r". Always be careful with "w" - it silently erases the entire file the moment you open it, before you write anything.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'Complete the mode string to open a file for reading.',
    codeParts: ['file = open("data.txt", ', ')\nprint("File opened!")'],
    answer: '"r"',
    tiles: ['"r"', '"w"', '"a"', '"x"'],
  },
  {
    type: 'theory',
    title: 'Reading File Contents 📖',
    text: 'Once a file is open, three methods let you read its content:\n\nread() - returns the entire file as one string\nreadline() - returns one line at a time\nreadlines() - returns all lines as a list\n\nAlways close the file with close() when done manually.',
    code: 'file = open("notes.txt", "r")\n\ncontent = file.read()       # entire file as string\nprint(content)\n\nfile.close()                # always close manually!\n\n# readlines() gives a list:\nlines = open("notes.txt").readlines()\nprint(lines)  # [\'Line 1\\n\', \'Line 2\\n\']',
    tip: 'read() loads the entire file into memory at once - fine for small files. For large files (logs, datasets), loop directly: for line in file: reads one line at a time.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'Complete the method that reads the entire file as one string.',
    codeParts: ['file = open("story.txt", "r")\ntext = file.', '()\nprint(text)\nfile.close()'],
    answer: 'read',
    tiles: ['read', 'readlines', 'readline', 'get'],
  },
  {
    type: 'theory',
    title: 'The with Statement 🔒',
    text: 'The with statement is the best way to work with files. It automatically closes the file when the block ends - even if an error occurs inside the block.\n\nNo need to call close() yourself - Python handles it.',
    code: 'with open("notes.txt", "r") as file:\n    content = file.read()\n    print(content)\n# file is automatically closed here\n\n# Even if an error occurs inside the block,\n# the file is still closed safely.',
    tip: 'Always use with for file operations. Forgetting close() is one of the most common bugs - unclosed files can cause data corruption or resource leaks, especially in long-running programs.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'Complete the keyword that auto-closes the file after use.',
    codeParts: ['', ' open("data.txt", "r") as f:\n    print(f.read())'],
    answer: 'with',
    tiles: ['with', 'open', 'try', 'use'],
  },
  {
    type: 'theory',
    title: 'Looping Over File Lines 🔄',
    text: 'The most memory-efficient way to read a file is to loop over it directly. Python reads one line at a time - no matter how large the file.\n\nEach line includes a trailing \\n newline character. Use strip() to remove it.',
    code: 'with open("scores.txt", "r") as f:\n    for line in f:\n        print(line.strip())   # removes trailing \\n\n\n# Build a cleaned list:\nwith open("scores.txt", "r") as f:\n    lines = [line.strip() for line in f]\nprint(lines)',
    tip: 'for line in f is the professional way to read files. It works on files of any size - even multi-gigabyte logs - because it never loads the whole thing into memory.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'Complete the method that removes the trailing newline from each line.',
    codeParts: ['with open("names.txt") as f:\n    for line in f:\n        print(line.', '())'],
    answer: 'strip',
    tiles: ['strip', 'split', 'read', 'remove'],
  },
  {
    type: 'theory',
    title: 'Writing to Files ✍️',
    text: 'Open a file in "w" mode to write to it.\n\n⚠️ "w" erases all existing content the moment the file is opened. Use write() to save text, and always include \\n to create new lines.',
    code: 'with open("output.txt", "w") as file:\n    file.write("Hello, file!\\n")\n    file.write("Second line\\n")\n\n# output.txt now contains:\n# Hello, file!\n# Second line',
    tip: 'write() does NOT add a newline automatically - you must include \\n yourself. To write a number, convert it first: file.write(str(score) + "\\n")',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'Complete the mode to open a file for writing.',
    codeParts: ['with open("log.txt", ', ') as f:\n    f.write("Started!")'],
    answer: '"w"',
    tiles: ['"w"', '"r"', '"a"', '"x"'],
  },
  {
    type: 'theory',
    title: 'Appending to Files ➕',
    text: 'Use "a" mode to add content to the end of an existing file without erasing it.\n\nThis is perfect for logs, journals, and any data that grows over time. If the file doesn\'t exist yet, "a" creates it automatically.',
    code: '# First run - creates the file\nwith open("log.txt", "w") as f:\n    f.write("Run 1\\n")\n\n# Second run - adds to the file\nwith open("log.txt", "a") as f:\n    f.write("Run 2\\n")\n\n# log.txt now has both lines',
    tip: '"a" always writes to the END - you cannot insert content in the middle of a file with open(). For restructuring file content, read it all, modify in memory, then write it back.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'Complete the mode that adds to a file without erasing it.',
    codeParts: ['with open("diary.txt", ', ') as f:\n    f.write("Another entry\\n")'],
    answer: '"a"',
    tiles: ['"a"', '"w"', '"r"', '"add"'],
  },
  {
    type: 'theory',
    title: 'Writing a List to a File 📝',
    text: 'To write many lines at once, loop over a list and write each item. Always add \\n after each item so they appear on separate lines in the file.',
    code: 'students = ["Alice", "Bob", "Carol"]\n\nwith open("class.txt", "w") as f:\n    for name in students:\n        f.write(name + "\\n")\n\n# class.txt contains:\n# Alice\n# Bob\n# Carol',
    tip: 'writelines() can write a list of strings in one call - but it still does not add newlines for you. It\'s equivalent to calling write() for each item. Always add "\\n" yourself.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'Complete the method that saves a line of text to the file.',
    codeParts: ['with open("log.txt", "w") as f:\n    f.', '("Hello, file!\\n")'],
    answer: 'write',
    tiles: ['write', 'save', 'put', 'add'],
  },
  {
    type: 'theory',
    title: 'Handling Missing Files 🔒',
    text: 'If you open a file that doesn\'t exist in "r" mode, Python raises a FileNotFoundError.\n\nAlways wrap file reads in try/except to handle this gracefully - especially when the filename comes from user input.',
    code: 'try:\n    with open("missing.txt", "r") as f:\n        content = f.read()\nexcept FileNotFoundError:\n    print("File not found!")\n    content = ""\n\nprint("Program continues safely")',
    tip: '"w" and "a" modes create the file if it doesn\'t exist - only "r" raises FileNotFoundError. Combining what you learned in the Errors lesson with file I/O makes your programs robust.',
  },
  {
    type: 'complete',
    title: 'Lesson Complete! 🎉',
    text: 'You can now read and write files in Python!\n\n✅ open() - opens a file with a given mode\n✅ "r" read · "w" write · "a" append · "x" create\n✅ read() · readline() · readlines() - read file content\n✅ for line in f: - memory-efficient line-by-line reading\n✅ write() - save text (add \\n manually)\n✅ with - auto-closes the file safely\n✅ FileNotFoundError - handle missing files with try/except',
    code: 'students = ["Alice: 95", "Bob: 87", "Carol: 92"]\n\nwith open("scores.txt", "w") as f:\n    for line in students:\n        f.write(line + "\\n")\n\nwith open("scores.txt", "r") as f:\n    for line in f:\n        print(line.strip())',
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
          const tokens = line.split(/(\"[^"]*\"|'[^']*'|print|input|open|len|str|int|with|as|for|while|if|elif|else|def|return|try|except|finally|in|and|or|not|True|False|None|\b\d+\.?\d*\b)/g);
          return (
            <div key={i}>
              {tokens.map((tok, j) => {
                if (/^\"[^"]*\"$|^'[^']*'$/.test(tok)) return <span key={j} style={{ color: '#98c379' }}>{tok}</span>;
                if (/^(print|input|open|len|str|int|with|as|for|while|if|elif|else|def|return|try|except|finally|in|and|or|not)$/.test(tok)) return <span key={j} style={{ color: '#c792ea' }}>{tok}</span>;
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

export default function PythonFilesLessonPage() {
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
              localStorage.setItem('python_files_done', '1');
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
