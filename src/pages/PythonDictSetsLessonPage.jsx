import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

const MAX_HEARTS = 5;

const SLIDES = [
  {
    type: 'theory',
    title: 'What is a Dictionary? 📖',
    text: 'A dictionary stores data as key-value pairs - like a real dictionary where a word (key) maps to its definition (value). You look up values by key, not by position.\n\nDictionaries use curly braces {} with a colon separating each key from its value.',
    code: 'person = {\n    "name": "Alice",\n    "age": 25,\n    "city": "London"\n}\n\nprint(person["name"])   # Alice\nprint(person["age"])    # 25',
    tip: 'Lists use positional indexes (0, 1, 2…). Dictionaries use meaningful keys ("name", "age") - much more readable when data has labels.',
  },
  {
    type: 'theory',
    title: 'Accessing Values by Key 🔑',
    text: 'Access any value using its key inside square brackets. If the key doesn\'t exist, Python raises a KeyError - it won\'t silently return 0 or None.\n\nUse .get(key) for safe access: it returns None instead of crashing, or a default value if you supply one.',
    code: 'car = {"brand": "Toyota", "year": 2020}\n\nprint(car["brand"])          # Toyota\nprint(car["year"])           # 2020\n\n# Safe access - no crash if key missing:\nprint(car.get("color"))      # None\nprint(car.get("color", "unknown"))  # unknown',
    tip: 'Always use .get() when you\'re not sure a key exists. car["color"] on a missing key crashes with KeyError; car.get("color") returns None safely.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'Fill in the key to access the student\'s grade.',
    codeParts: ['student = {"name": "Sam", "grade": "A"}\nprint(student[', '])   # A'],
    answer: '"grade"',
    tiles: ['"name"', 'grade', '"grade"', '0'],
  },
  {
    type: 'theory',
    title: 'Adding and Updating Values ✏️',
    text: 'Adding a new key-value pair and updating an existing one use the exact same syntax: assign to the key with =.\n\nIf the key already exists, the value is overwritten. If the key is new, it\'s created. Python handles both cases automatically.',
    code: 'profile = {"user": "alex", "score": 50}\n\nprofile["score"] = 99       # UPDATE existing key\nprint(profile["score"])     # 99\n\nprofile["level"] = "gold"   # ADD new key\nprint(profile["level"])     # gold\n\nprint(profile)\n# {"user": "alex", "score": 99, "level": "gold"}',
    tip: 'dict[key] = value is a single operation that adds OR updates. There\'s no separate "add" method for dicts - unlike lists which use append().',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'Fill in the keyword to remove a key from the dictionary.',
    codeParts: ['data = {"x": 10, "y": 20}\n', ' data["y"]\nprint(data)   # {"x": 10}'],
    answer: 'del',
    tiles: ['del', 'remove', 'pop', 'delete'],
  },
  {
    type: 'theory',
    title: 'Checking Keys with in 🔍',
    text: 'The in operator checks whether a key exists in a dictionary. It returns True or False and never raises a KeyError.\n\nThis is the safest way to check before accessing a key - always prefer it over assuming the key is there.',
    code: 'person = {"name": "Alice", "age": 25}\n\nprint("name" in person)     # True\nprint("city" in person)     # False\nprint("age" not in person)  # False\n\n# Safe pattern before accessing:\nif "city" in person:\n    print(person["city"])\nelse:\n    print("No city listed")',
    tip: 'in checks keys, not values. To check if a value exists, use: "Alice" in person.values()',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'Fill in the operator to check if the key exists.',
    codeParts: ['settings = {"theme": "dark", "lang": "en"}\nprint("theme" ', ' settings)   # True'],
    answer: 'in',
    tiles: ['in', '==', 'has', 'not'],
  },
  {
    type: 'theory',
    title: 'Dictionary Methods 🛠️',
    text: 'Three essential methods let you loop over different parts of a dictionary:\n\n.keys() → all keys\n.values() → all values\n.items() → all key-value pairs as tuples\n\nAll three return view objects that update automatically if the dict changes.',
    code: 'scores = {"Alice": 95, "Bob": 87, "Carol": 92}\n\nprint(scores.keys())    # dict_keys(["Alice","Bob","Carol"])\nprint(scores.values())  # dict_values([95, 87, 92])\nprint(scores.items())   # dict_items([("Alice",95)…])\nprint(len(scores))      # 3',
    tip: '.items() is the most useful for loops - it gives you both the key and value at the same time without any extra lookups.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'Fill in the method that gives both key and value for looping.',
    codeParts: ['menu = {"coffee": 3, "tea": 2}\nfor item, price in menu.', '():\n    print(item, price)'],
    answer: 'items',
    tiles: ['items', 'keys', 'values', 'pairs'],
  },
  {
    type: 'theory',
    title: 'Looping Over a Dictionary 🔄',
    text: 'Looping directly over a dictionary gives you the keys. Use .items() to get both key and value in the same loop. Use f-strings to format the output cleanly.',
    code: 'inventory = {"apples": 10, "bananas": 5, "oranges": 8}\n\n# Loop over keys only:\nfor item in inventory:\n    print(item)              # apples, bananas, oranges\n\n# Loop over key + value:\nfor item, qty in inventory.items():\n    print(f"{item}: {qty}")\n# apples: 10\n# bananas: 5\n# oranges: 8',
    tip: 'for key in my_dict loops over keys. for key, val in my_dict.items() loops over both. Forgetting .items() is the most common dict loop mistake.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'Fill in the keyword to loop over the dictionary.',
    codeParts: ['prices = {"apple": 1.2, "banana": 0.5}\n\n', ' fruit in prices:\n    print(fruit)'],
    answer: 'for',
    tiles: ['for', 'while', 'each', 'in'],
  },
  {
    type: 'theory',
    title: 'What is a Set? 🗃️',
    text: 'A set is an unordered collection of unique items - duplicates are removed automatically. Sets use curly braces {} like dicts, but with no colons.\n\nBecause sets are unordered, you cannot index them (no set[0]). They\'re used for membership testing and deduplication.',
    code: 'colors = {"red", "green", "blue", "red"}\nprint(colors)\n# {"red", "green", "blue"}  ← duplicate removed\n\nnums = {1, 2, 3, 4, 5}\nprint(len(nums))   # 5\n\n# To create an EMPTY set - must use set():\nempty = set()      # NOT {} - that creates an empty dict!',
    tip: '{} creates an empty dictionary, not an empty set. Always use set() to create an empty set.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'Fill in the method that adds an item to a set.',
    codeParts: ['tags = {"python", "code"}\ntags.', '("learning")\nprint(tags)'],
    answer: 'add',
    tiles: ['add', 'append', 'insert', 'push'],
  },
  {
    type: 'theory',
    title: 'Sets Remove Duplicates 🚫',
    text: 'Sets automatically discard any duplicate value when it\'s added. This makes them perfect for deduplication - converting a list with repeats into a set gives you only unique values.\n\nSets are also unordered, so you cannot predict or rely on the display order.',
    code: '# Quick deduplication trick:\nvotes = ["Alice", "Bob", "Alice", "Carol", "Bob", "Alice"]\nunique = set(votes)\nprint(unique)        # {"Alice", "Bob", "Carol"}\nprint(len(unique))   # 3\n\n# Adding a duplicate does nothing:\nmy_set = {1, 2, 3}\nmy_set.add(2)        # already there - ignored\nprint(my_set)        # {1, 2, 3}',
    tip: 'list → set removes duplicates, set → list converts back. list(set(my_list)) is a one-liner to deduplicate any list.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'Fill in the operator to check if an item exists in the set.',
    codeParts: ['fruits = {"apple", "banana", "mango"}\nprint("apple" ', ' fruits)   # True'],
    answer: 'in',
    tiles: ['in', '==', 'not', 'has'],
  },
  {
    type: 'theory',
    title: 'Set Operations ⚙️',
    text: 'Sets support mathematical operations directly with operators:\n\n| (pipe) → union: all items from either set\n& (ampersand) → intersection: only items in BOTH\n- (minus) → difference: items in first but NOT second\n\nThese make it easy to compare groups of data.',
    code: 'a = {1, 2, 3, 4}\nb = {3, 4, 5, 6}\n\nprint(a | b)   # union:        {1, 2, 3, 4, 5, 6}\nprint(a & b)   # intersection: {3, 4}\nprint(a - b)   # difference:   {1, 2}\n\nprint(3 in a)  # True\nprint(9 in a)  # False',
    tip: 'Think of | as "everything from either side" and & as "only what\'s shared." These operations are much faster on sets than on lists.',
  },
  {
    type: 'complete',
    title: 'Lesson Complete! 🎉',
    text: 'You can now use dictionaries and sets in Python!\n\n✅ Dict {} - key-value pairs; access by key not index\n✅ dict[key] = value - adds OR updates\n✅ .get(key) - safe access, no KeyError\n✅ in - check if key exists in a dict\n✅ .keys() .values() .items() - loop helpers\n✅ Set {} - unique, unordered collection\n✅ set() - creates empty set ({} makes empty dict)\n✅ .add() - adds to a set (not append)\n✅ | union, & intersection, - difference',
    code: 'inventory = {"apples": 10, "bananas": 5}\ninventory["oranges"] = 8\n\nfor item, qty in inventory.items():\n    print(f"{item}: {qty}")',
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
          const tokens = line.split(/(\"[^"]*\"|'[^']*'|print|input|len|int|float|str|bool|set|dict|list|def|return|for|while|if|elif|else|del|in|not|and|or|True|False|None|\b\d+\.?\d*\b)/g);
          return (
            <div key={i}>
              {tokens.map((tok, j) => {
                if (/^\"[^"]*\"$|^'[^']*'$/.test(tok)) return <span key={j} style={{ color: '#98c379' }}>{tok}</span>;
                if (/^(print|input|len|int|float|str|bool|set|dict|list|def|return|for|while|if|elif|else|del|in|not|and|or)$/.test(tok)) return <span key={j} style={{ color: '#c792ea' }}>{tok}</span>;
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

export default function PythonDictSetsLessonPage() {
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
              localStorage.setItem('python_dicts_sets_done', '1');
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
