import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

const MAX_HEARTS = 5;

const SLIDES = [
  {
    type: 'theory',
    title: 'What is a String? 🔤',
    text: 'A string is a sequence of characters - letters, numbers, spaces, and symbols - wrapped in quotes.\n\nStrings are immutable: once created, individual characters cannot be changed in place. To "modify" a string, you create a new one.',
    code: 'greeting = "Hello, World!"\nname = \'Python\'\nmulti = """This spans\nmultiple lines"""\n\nprint(type(greeting))  # <class \'str\'>\nprint(len(greeting))   # 13',
    tip: 'Both single quotes and double quotes create strings - Python treats them identically. Triple quotes (""" or \'\'\') are for strings that span multiple lines.',
  },
  {
    type: 'theory',
    title: 'Concatenation & Repetition ➕',
    text: 'Use + to join (concatenate) strings together.\n\nUse * to repeat a string a set number of times. These two operators give you a lot of power without needing any methods.',
    code: 'first = "Hello"\nlast = "World"\nfull = first + ", " + last + "!"\nprint(full)           # Hello, World!\n\nprint("ha" * 3)       # hahaha\nprint("-" * 20)       # --------------------',
    tip: '+ only works between two strings. To join a string and a number, convert the number first: "Score: " + str(42)',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'Complete the operator that joins two strings together.',
    codeParts: ['first = "Good"\nlast = "Morning"\nprint(first ', ' " " + last)  # Good Morning'],
    answer: '+',
    tiles: ['+', '*', '-', '/'],
  },
  {
    type: 'theory',
    title: 'Indexing and Slicing ✂️',
    text: 'Strings are sequences - each character has an index starting at 0. Negative indices count from the end (-1 is the last character).\n\nSlicing uses [start:stop] to extract a substring. The start index is included; the stop index is excluded.',
    code: 'word = "Python"\n\nprint(word[0])      # P\nprint(word[-1])     # n\nprint(word[0:3])    # Pyt\nprint(word[2:])     # thon\nprint(word[::-1])   # nohtyP',
    tip: 'word[::-1] reverses a string using a step of -1. This is a classic Python trick - no extra function or loop needed!',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'Complete the slice to extract the first 5 characters.',
    codeParts: ['text = "Learning Python"\nprint(text[', '])  # Learn'],
    answer: '0:5',
    tiles: ['0:5', '1:5', '0:4', ':6'],
  },
  {
    type: 'theory',
    title: 'f-Strings: Embed Variables 🏷️',
    text: 'f-strings let you embed variables and expressions directly inside a string. Prefix the string with f and wrap the variable name in curly braces {}.',
    code: 'name = "Alice"\nage = 25\n\nprint(f"Hello, {name}!")            # Hello, Alice!\nprint(f"{name} is {age} years old")  # Alice is 25 years old\nprint(f"2 + 2 = {2 + 2}")            # 2 + 2 = 4',
    tip: 'f-strings are the modern, preferred way to format strings in Python 3.6+. They\'re faster and more readable than joining with + or using the older .format() method.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'Complete the prefix that makes this an f-string.',
    codeParts: ['city = "Paris"\nprint(', '"Welcome to {city}!")  # Welcome to Paris!'],
    answer: 'f',
    tiles: ['f', 's', 'r', 'b'],
  },
  {
    type: 'theory',
    title: 'Case Methods 🔡',
    text: 'Python has built-in methods to transform the case of a string.\n\nThese always return a new string - the original string is never modified.',
    code: 'msg = "hello world"\n\nprint(msg.upper())      # HELLO WORLD\nprint(msg.lower())      # hello world\nprint(msg.capitalize()) # Hello world\nprint(msg.title())      # Hello World',
    tip: 'title() capitalizes the first letter of every word - perfect for formatting names. capitalize() only capitalizes the very first character of the entire string.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'Complete the method that converts all characters to uppercase.',
    codeParts: ['text = "good morning"\nprint(text.', '())  # GOOD MORNING'],
    answer: 'upper',
    tiles: ['upper', 'lower', 'title', 'capitalize'],
  },
  {
    type: 'theory',
    title: 'strip(), split(), and join() 🔧',
    text: 'strip() removes whitespace from both ends of a string.\n\nsplit() breaks a string into a list. join() does the opposite - it merges a list of strings into one string using a separator.',
    code: 'raw = "  hello world  "\nprint(raw.strip())           # "hello world"\n\nwords = "one,two,three".split(",")\nprint(words)                 # ["one", "two", "three"]\n\nprint(" ".join(words))       # one two three',
    tip: 'split() and join() are opposites. They\'re essential when processing CSV data or building sentences from word lists - split to separate, join to combine.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'Complete the method that splits a string into a list of words.',
    codeParts: ['sentence = "I love Python"\nwords = sentence.', '()\nprint(words)'],
    answer: 'split',
    tiles: ['split', 'join', 'strip', 'slice'],
  },
  {
    type: 'theory',
    title: 'find() and replace() 🔍',
    text: 'find() searches for a substring and returns the index of the first match, or -1 if not found.\n\nreplace() swaps every occurrence of one substring with another, returning a brand new string.',
    code: 'text = "I love cats and cats"\n\nprint(text.find("cats"))        # 7\nprint(text.find("dogs"))        # -1\n\nnew = text.replace("cats", "dogs")\nprint(new)  # I love dogs and dogs',
    tip: 'find() returns -1 (not an error) when the target isn\'t found. Always check for -1 before using the index. replace() changes ALL occurrences by default.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'Complete the method that swaps one substring for another.',
    codeParts: ['msg = "Hello World"\nnew_msg = msg.', '("World", "Python")\nprint(new_msg)  # Hello Python'],
    answer: 'replace',
    tiles: ['replace', 'find', 'swap', 'change'],
  },
  {
    type: 'theory',
    title: 'count() - How Many Times? 🔢',
    text: 'count() returns the number of times a substring appears in a string.\n\nIt\'s case-sensitive - "a" and "A" are counted separately.',
    code: 'word = "banana"\nprint(word.count("a"))      # 3\nprint(word.count("an"))     # 2\n\ntext = "Hello World Hello"\nprint(text.count("Hello"))  # 2\nprint(text.count("hello"))  # 0  (case-sensitive)',
    tip: 'count() is perfect for text analysis - counting vowels, words, or how many times a name appears. Pair it with .lower() first to ignore case differences.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'Complete the method that counts how many times a substring appears.',
    codeParts: ['text = "mississippi"\nprint(text.', '("s"))  # 4'],
    answer: 'count',
    tiles: ['count', 'find', 'len', 'index'],
  },
  {
    type: 'theory',
    title: 'Checking String Content 🧪',
    text: 'Python has handy methods to test what a string contains - they all return True or False.\n\nin is the most flexible: it checks whether any substring exists anywhere in the string.',
    code: 'text = "Hello123"\n\nprint(text.isalpha())           # False (has digits)\nprint(text.isdigit())           # False (has letters)\nprint(text.startswith("Hello")) # True\nprint(text.endswith("3"))       # True\nprint("lo" in text)             # True',
    tip: 'in is the most common check - use it to test if a word appears in a sentence or if "@" is in an email address. It works on any sequence, not just strings.',
  },
  {
    type: 'complete',
    title: 'Lesson Complete! 🎉',
    text: 'You can now process and manipulate text in Python!\n\n✅ Concatenation (+) and repetition (*)\n✅ Indexing, slicing, and word[::-1] reversal\n✅ f-strings: f"Hello, {name}!"\n✅ upper() lower() capitalize() title()\n✅ strip() split() join()\n✅ find() replace() count()\n✅ startswith() endswith() in',
    code: 'name = input("Your name: ").strip().title()\nprint(f"Welcome, {name}!")\nprint(f"Name has {len(name)} letters")\nprint(f"Uppercase: {name.upper()}")',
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
          const tokens = line.split(/(\"[^"]*\"|'[^']*'|print|input|len|int|str|float|in|not|for|while|if|elif|else|def|return|and|or|True|False|None|\b\d+\.?\d*\b)/g);
          return (
            <div key={i}>
              {tokens.map((tok, j) => {
                if (/^\"[^"]*\"$|^'[^']*'$/.test(tok)) return <span key={j} style={{ color: '#98c379' }}>{tok}</span>;
                if (/^(print|input|len|int|str|float|in|not|for|while|if|elif|else|def|return|and|or)$/.test(tok)) return <span key={j} style={{ color: '#c792ea' }}>{tok}</span>;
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

export default function PythonStringsLessonPage() {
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
              localStorage.setItem('python_strings_done', '1');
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
