import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

const MAX_HEARTS = 5;

const SLIDES = [
  {
    type: 'theory',
    title: 'What is a List? 📋',
    text: 'A list stores multiple values in one variable, in a specific order. Lists use square brackets [] and items are separated by commas. They can hold any mix of types - numbers, strings, booleans, even other lists.',
    code: 'fruits = ["apple", "banana", "cherry"]\nnumbers = [1, 2, 3, 4, 5]\nmixed = ["hello", 42, True]\n\nprint(fruits)\n# ["apple", "banana", "cherry"]\nprint(len(fruits))   # 3',
    tip: 'Lists are the most-used data structure in Python. Any time you need a group of related items in order, a list is usually the right choice.',
  },
  {
    type: 'theory',
    title: 'Zero-Based Indexing 🔢',
    text: 'Every item in a list has a position called an index. Python counts from 0 - the first item is at index 0, the second at index 1, and so on. This is called zero-based indexing.\n\nTrying to access an index that doesn\'t exist raises an IndexError.',
    code: 'colors = ["red", "green", "blue"]\n\nprint(colors[0])   # red    ← first item\nprint(colors[1])   # green  ← second item\nprint(colors[2])   # blue   ← third item\n\n# colors[3]  ← IndexError! only 0,1,2 exist',
    tip: 'A list with 3 items has indexes 0, 1, and 2 - there is no index 3. Always subtract 1 when thinking about the last valid index.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'Fill in the index to get the first item in the list.',
    codeParts: ['names = ["Alice", "Bob", "Carol"]\nprint(names[', '])   # Alice'],
    answer: '0',
    tiles: ['0', '1', '-1', 'first'],
  },
  {
    type: 'theory',
    title: 'Negative Indexes 🔄',
    text: 'Python lets you index from the end using negative numbers. -1 is always the last item, -2 is second-to-last, and so on. This works no matter how long the list is - you don\'t need to know the length.',
    code: 'fruits = ["apple", "banana", "cherry", "mango"]\n\nprint(fruits[-1])   # mango   ← last\nprint(fruits[-2])   # cherry  ← second to last\nprint(fruits[-4])   # apple   ← same as [0]',
    tip: 'fruits[-1] is more reliable than fruits[3] because -1 always means "the last item" even if you later add or remove items and the length changes.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'Fill in the index to get the last item in the list.',
    codeParts: ['colors = ["red", "green", "blue"]\nprint(colors[', '])   # blue'],
    answer: '-1',
    tiles: ['-1', '0', '2', 'last'],
  },
  {
    type: 'theory',
    title: 'Adding Items - append() and insert() ➕',
    text: 'append() adds a single item to the END of the list. insert() adds an item at a specific index, shifting everything after it one position to the right.\n\nBoth methods modify the list in place - they don\'t return a new list.',
    code: 'items = ["pen", "book"]\n\nitems.append("ruler")       # adds to end\nprint(items)\n# ["pen", "book", "ruler"]\n\nitems.insert(1, "pencil")   # adds at index 1\nprint(items)\n# ["pen", "pencil", "book", "ruler"]',
    tip: 'append() is the most common way to add items. Use insert() when position matters. Note: there is no add() method on lists - that\'s a common mistake.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'Fill in the method that adds an item to the end of the list.',
    codeParts: ['cart = ["milk", "eggs"]\ncart.', '("bread")\nprint(cart)'],
    answer: 'append',
    tiles: ['append', 'add', 'push', 'insert'],
  },
  {
    type: 'theory',
    title: 'Removing Items - remove() and pop() ➖',
    text: 'remove() deletes the first occurrence of a specific value from the list. pop() removes and returns the item at a given index - or the last item if no index is given.\n\nBoth modify the list in place.',
    code: 'fruits = ["apple", "banana", "apple", "cherry"]\n\nfruits.remove("apple")   # removes first "apple"\nprint(fruits)\n# ["banana", "apple", "cherry"]\n\nlast = fruits.pop()      # removes & returns last\nprint(last)              # cherry\nprint(fruits)            # ["banana", "apple"]',
    tip: 'remove() raises a ValueError if the value isn\'t in the list. Use the in operator to check first: if "apple" in fruits: fruits.remove("apple")',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'Fill in the method that removes an item by value.',
    codeParts: ['guests = ["Alice", "Bob", "Carol"]\nguests.', '("Bob")\nprint(guests)   # ["Alice", "Carol"]'],
    answer: 'remove',
    tiles: ['remove', 'delete', 'pop', 'discard'],
  },
  {
    type: 'theory',
    title: 'len(), sort(), and reverse() 📊',
    text: 'len() returns how many items are in the list. sort() rearranges the list ascending (A→Z or 0→9). reverse() flips the order.\n\nImportant: sort() and reverse() modify the original list in place and return None - they do not return a new list.',
    code: 'nums = [3, 1, 4, 1, 5, 9]\n\nprint(len(nums))   # 6 - item count\nnums.sort()\nprint(nums)        # [1, 1, 3, 4, 5, 9]\nnums.reverse()\nprint(nums)        # [9, 5, 4, 3, 1, 1]',
    tip: 'A common mistake: result = nums.sort() then using result - it\'s None! sort() changes the list directly. Use sorted(nums) if you need a new sorted copy.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'Fill in the function that returns the number of items.',
    codeParts: ['scores = [88, 95, 72, 61]\nprint(', '(scores))   # 4'],
    answer: 'len',
    tiles: ['len', 'size', 'count', 'num'],
  },
  {
    type: 'theory',
    title: 'Looping Over a List 🔄',
    text: 'A for loop processes every item in a list one by one. This is one of the most common patterns in Python - summing values, checking conditions, or transforming items.\n\nThe in keyword also works for membership checks outside of loops.',
    code: 'grades = [85, 92, 78, 96, 88]\ntotal = 0\n\nfor grade in grades:\n    total = total + grade\n\naverage = total / len(grades)\nprint("Average:", average)   # Average: 87.8\n\n# "in" for membership check:\nprint("apple" in ["apple", "banana"])   # True',
    tip: 'The in keyword does two jobs: (1) in a for loop it means "iterate over", and (2) used with a value it checks membership - "apple" in fruits returns True or False.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'Fill in the keyword to loop over every item in the list.',
    codeParts: ['numbers = [1, 2, 3, 4, 5]\n\n', ' n in numbers:\n    print(n * 2)'],
    answer: 'for',
    tiles: ['for', 'while', 'each', 'loop'],
  },
  {
    type: 'theory',
    title: 'What is a Tuple? 📦',
    text: 'A tuple is like a list - ordered and indexable - but immutable: once created, you cannot add, remove, or change its items. Tuples use parentheses () instead of square brackets.\n\nTuples are used for data that should never change: coordinates, RGB values, database rows.',
    code: 'coordinates = (40.7128, -74.0060)\nrgb = (255, 128, 0)\ndays = ("Mon", "Tue", "Wed")\n\nprint(coordinates[0])   # 40.7128\nprint(days[-1])         # Wed\nprint(len(days))        # 3',
    tip: 'You can read (index) a tuple exactly like a list. You just can\'t write to it - no appending, removing, or changing items after creation.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'Fill in the value that correctly creates a tuple.',
    codeParts: ['# Create a tuple with two numbers\npoint = ', '\nprint(point)   # (10, 20)'],
    answer: '(10, 20)',
    tiles: ['(10, 20)', '[10, 20]', '{10, 20}', '10, 20'],
  },
  {
    type: 'theory',
    title: 'Lists vs Tuples ⚖️',
    text: 'Lists [ ] are mutable - you can change them after creation. Tuples ( ) are immutable - any attempt to modify them raises a TypeError or AttributeError.\n\nUse a list when the data will change. Use a tuple when the data is fixed - it\'s slightly faster, uses less memory, and signals to readers that the data is intentionally constant.',
    code: '# List - mutable\nscores = [10, 20, 30]\nscores[0] = 99        # OK!\nscores.append(40)     # OK!\n\n# Tuple - immutable\ncolors = ("red", "green", "blue")\n# colors[0] = "pink"      ← TypeError!\n# colors.append("purple") ← AttributeError!',
    tip: 'When you see a tuple in code, treat it as a signal: "this data is intentionally fixed." It\'s not a mistake - it\'s a deliberate design choice.',
  },
  {
    type: 'complete',
    title: 'Lesson Complete! 🎉',
    text: 'You now know how to work with lists and tuples!\n\n✅ Lists [] - ordered, mutable collections\n✅ Indexes start at 0; -1 is the last item\n✅ append() - add to the end\n✅ insert() - add at a specific index\n✅ remove() - delete by value\n✅ pop() - remove and return by index\n✅ len() - count of items\n✅ sort() / reverse() - modify in place\n✅ in - check if a value is in a list\n✅ Tuples () - ordered, immutable\n✅ Lists for changing data, tuples for fixed data',
    code: 'fruits = ["apple", "banana", "cherry"]\nfruits.append("mango")\n\nfor fruit in fruits:\n    print(fruit.upper())',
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

export default function PythonListsTuplesLessonPage() {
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
              localStorage.setItem('python_lists_tuples_done', '1');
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
