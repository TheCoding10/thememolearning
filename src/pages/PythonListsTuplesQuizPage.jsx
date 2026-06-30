import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

const MAX_HEARTS = 5;

const SLIDES = [
  {
    type: 'mcq',
    title: 'Question 1 of 12 🧠',
    question: 'What does a Python list store?',
    code: 'fruits = ["apple", "banana", "cherry"]',
    answer: 'Multiple values in order',
    tiles: ['A single value', 'Multiple values in order', 'Key-value pairs', 'Only numbers'],
    explanation: 'A list stores multiple values in a specific order inside one variable. The items can be any type - strings, numbers, booleans, or even other lists. Lists use square brackets [].',
  },
  {
    type: 'mcq',
    title: 'Question 2 of 12 🧠',
    question: 'What will this code output?',
    code: 'colors = ["red", "green", "blue"]\nprint(colors[0])',
    answer: 'red',
    tiles: ['"red"', 'green', '0', 'red'],
    explanation: 'List indexes start at 0, not 1. So colors[0] is the first item - "red". The output is red without quotes because print() displays the value, not the surrounding quote characters.',
  },
  {
    type: 'mcq',
    title: 'Question 3 of 12 🧠',
    question: 'Which index fills in the ___ to print "Alice"?',
    code: 'names = ["Alice", "Bob", "Carol"]\nprint(names[___])',
    answer: '0',
    tiles: ['1', '-1', 'first', '0'],
    explanation: 'Python uses zero-based indexing - the first item is at index 0. So names[0] is "Alice". names[1] is "Bob" and names[-1] is "Carol" (the last item using a negative index).',
  },
  {
    type: 'mcq',
    title: 'Question 4 of 12 🧠',
    question: 'What does this code output?',
    code: 'fruits = ["apple", "banana", "cherry"]\nprint(fruits[-1])',
    answer: 'cherry',
    tiles: ['apple', '-1', 'banana', 'cherry'],
    explanation: 'Negative indexes count from the end. -1 is always the last item regardless of list length. So fruits[-1] is "cherry". This is useful when you need the last item but don\'t know the list\'s length.',
  },
  {
    type: 'mcq',
    title: 'Question 5 of 12 🧠',
    question: 'Which of these is a valid Python list?',
    answer: '[1, 2, 3]',
    tiles: ['(1, 2, 3)', '{1, 2, 3}', '[1, 2, 3]', '"1, 2, 3"'],
    explanation: 'Lists use square brackets []. Parentheses () create a tuple. Curly braces {} create a set or dictionary. A quoted string "1, 2, 3" is just text - not a list at all.',
  },
  {
    type: 'mcq',
    title: 'Question 6 of 12 🧠',
    question: 'Which method fills in the ___ to add "bread" to the end?',
    code: 'cart = ["milk", "eggs"]\ncart.___("bread")',
    answer: 'append',
    tiles: ['add', 'push', 'insert', 'append'],
    explanation: 'append() is the method that adds a single item to the END of a list. There is no add() or push() method on Python lists - calling either raises an AttributeError. insert() requires a position index as the first argument.',
  },
  {
    type: 'mcq',
    title: 'Question 7 of 12 🧠',
    question: 'Which correctly adds "mango" to the end of the list?',
    answer: 'fruits.append("mango")',
    tiles: ['fruits.add("mango")', 'fruits.insert("mango")', 'fruits.append("mango")', 'fruits.push("mango")'],
    explanation: 'append() adds to the end. add() doesn\'t exist on lists (it\'s a set method). insert() needs a position index: insert(2, "mango"). push() is not a Python list method at all.',
  },
  {
    type: 'mcq',
    title: 'Question 8 of 12 🧠',
    question: 'In what order does a for loop process the items in a list?',
    code: 'for fruit in ["apple", "banana", "cherry"]:\n    print(fruit)',
    answer: 'First to last, in order',
    tiles: ['Randomly', 'Alphabetically', 'Last to first', 'First to last, in order'],
    explanation: 'A for loop processes list items strictly from first (index 0) to last, in the order they appear. It visits every item exactly once. If you need reverse order, use reversed() or iterate with a negative step.',
  },
  {
    type: 'mcq',
    title: 'Question 9 of 12 🧠',
    question: 'Which of these is NOT a valid Python list method?',
    answer: 'add',
    tiles: ['append', 'remove', 'add', 'pop'],
    explanation: 'add() is not a list method - it belongs to sets (set.add()). The correct list methods for adding/removing are: append(), insert(), remove(), pop(), and del. Calling .add() on a list raises an AttributeError.',
  },
  {
    type: 'mcq',
    title: 'Question 10 of 12 🧠',
    question: 'What does this code output?',
    code: 'total = 0\nfor n in [1, 2, 3, 4]:\n    total += n\nprint(total)',
    answer: '10',
    tiles: ['4', '24', '1234', '10'],
    explanation: 'The loop adds each item to total one by one: 0+1=1, 1+2=3, 3+3=6, 6+4=10. This is the accumulator pattern - start at 0, loop over the list, add each value. The final result is 10.',
  },
  {
    type: 'mcq',
    title: 'Question 11 of 12 🧠',
    question: 'What happens when you try to change an item in a tuple?',
    code: 'point = (10, 20)\npoint[0] = 99',
    answer: 'Raises a TypeError',
    tiles: ['point becomes (99, 20)', 'Nothing happens', 'Raises a TypeError', 'Creates a new tuple'],
    explanation: 'Tuples are immutable - they cannot be changed after creation. Trying to assign a new value to a tuple index raises TypeError: "tuple object does not support item assignment". This is the key difference between lists and tuples.',
  },
  {
    type: 'mcq',
    title: 'Question 12 of 12 🧠',
    question: 'Which correctly checks if "banana" is in the list?',
    answer: '"banana" in fruits',
    tiles: ['fruits.has("banana")', 'fruits.contains("banana")', '"banana" == fruits', '"banana" in fruits'],
    explanation: 'The in operator checks membership and returns True or False. Python lists have no has() or contains() methods - those belong to other data structures in other languages. "banana" in fruits is the idiomatic Python way.',
  },
  {
    type: 'complete',
    title: 'Quiz Complete! 🎉',
    text: 'Excellent! You\'ve mastered the Lists and Tuples quiz!\n\n✅ Lists [] - store multiple values in order\n✅ Index from 0; -1 is always the last item\n✅ append() - add to end (not add() or push())\n✅ remove() - delete by value; pop() - by index\n✅ for loop processes list first to last\n✅ add() is NOT a list method - it\'s a set method\n✅ in - membership check: "x" in my_list\n✅ Tuples () - immutable; changing them raises TypeError',
    code: '# Lists and Tuples mastered!\nfruits = ["apple", "banana", "cherry"]\nfruits.append("mango")\nprint("mango" in fruits)   # True\nprint(fruits[-1])          # mango\n\npoint = (10, 20)           # immutable tuple\nprint(point[0])            # 10',
  },
];

function CodeBlock({ code }) {
  return (
    <div style={{ background: '#1e293b', borderRadius: 14, padding: '1.25rem 1.5rem', marginBottom: '1.25rem', fontFamily: "'Fira Code','Courier New',monospace", fontSize: '0.92rem', lineHeight: 1.75, boxShadow: '0 4px 20px rgba(0,0,0,0.15)', overflowX: 'auto' }}>
      <pre style={{ margin: 0, whiteSpace: 'pre-wrap' }}>
        {code.split('\n').map((line, i) => {
          const isComment = line.trim().startsWith('#');
          if (isComment) return <div key={i} style={{ color: '#6a737d', fontStyle: 'italic' }}>{line}</div>;
          const tokens = line.split(/(\"[^"]*\"|'[^']*'|print|input|len|range|int|float|str|bool|sorted|def|return|for|while|if|elif|else|in|not|and|or|append|remove|pop|sort|reverse|insert|True|False|None|\b\d+\.?\d*\b)/g);
          return (
            <div key={i}>
              {tokens.map((tok, j) => {
                if (/^\"[^"]*\"$|^'[^']*'$/.test(tok)) return <span key={j} style={{ color: '#98c379' }}>{tok}</span>;
                if (/^(print|input|len|range|int|float|str|bool|sorted|def|return|for|while|if|elif|else|in|not|and|or|append|remove|pop|sort|reverse|insert)$/.test(tok)) return <span key={j} style={{ color: '#c792ea' }}>{tok}</span>;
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

export default function PythonListsTuplesQuizPage() {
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
            {slide.type === 'complete' ? 'Complete' : 'Quiz · Lists and Tuples'}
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
