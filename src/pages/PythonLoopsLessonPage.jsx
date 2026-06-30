import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

const MAX_HEARTS = 5;

const SLIDES = [
  {
    type: 'theory',
    title: 'What are Loops? 🔄',
    text: 'By default Python runs every line once from top to bottom - no repetition. Loops change that: they let you repeat a block of code multiple times without writing it over and over.\n\nPython has two kinds of loops:\n🔁 for - repeat a fixed number of times or over a sequence\n⏳ while - keep repeating as long as a condition is True',
    code: '# Without a loop - messy and rigid\nprint("Hello")\nprint("Hello")\nprint("Hello")\n\n# With a loop - clean and flexible\nfor i in range(3):\n    print("Hello")\n\n# Both print "Hello" three times.',
    tip: 'Loops are one of the most powerful ideas in programming. Almost every real program uses them.',
  },
  {
    type: 'theory',
    title: 'The for Loop 🔁',
    text: 'A for loop iterates over a sequence - a list, string, or range of numbers. For each item in the sequence, Python runs the indented block once with that item as the loop variable.\n\nTwo syntax rules you must follow:\n✅ End the for line with a colon :\n✅ Indent the body (4 spaces by convention)',
    code: 'fruits = ["apple", "banana", "cherry"]\n\nfor fruit in fruits:\n    print(fruit)\n\n# apple\n# banana\n# cherry\n\n# "fruit" takes each value in turn.',
    tip: 'The loop variable (fruit here) is created automatically by the for loop - you don\'t need to define it beforehand.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'Fill in the keyword that starts a loop over a sequence.',
    codeParts: ['', ' color in ["red", "green", "blue"]:\n    print(color)'],
    answer: 'for',
    tiles: ['for', 'while', 'if', 'each'],
  },
  {
    type: 'theory',
    title: 'range() Basics 🔢',
    text: 'range() generates a sequence of integers for you to loop over. You never see the sequence directly - the for loop just steps through it.\n\nrange(stop) → 0, 1, 2, … stop-1\nrange(start, stop) → start, start+1, … stop-1\n\nNote: range always stops BEFORE the stop value.',
    code: 'for i in range(5):\n    print(i)\n# 0  1  2  3  4   ← stops before 5\n\nfor i in range(1, 6):\n    print(i)\n# 1  2  3  4  5   ← starts at 1, stops before 6\n\nfor i in range(3, 8):\n    print(i)\n# 3  4  5  6  7',
    tip: 'range(5) starts at 0, not 1. This is called "zero-based" counting and is common in programming.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'Fill in the function that generates a sequence of numbers.',
    codeParts: ['for i in ', '(1, 11):\n    print(i)   # prints 1 through 10'],
    answer: 'range',
    tiles: ['range', 'list', 'count', 'seq'],
  },
  {
    type: 'theory',
    title: 'range() with a Step 📐',
    text: 'range() takes an optional third argument: the step - how much to add each time.\n\nrange(start, stop, step)\n\nStep can be positive (count up) or negative (count down). The loop still stops before the stop value.',
    code: '# Count up by 2\nfor i in range(0, 10, 2):\n    print(i)\n# 0  2  4  6  8\n\n# Count down\nfor i in range(10, 0, -1):\n    print(i)\n# 10  9  8  7  6  5  4  3  2  1\n\n# Every 3rd number\nfor i in range(0, 15, 3):\n    print(i)\n# 0  3  6  9  12',
    tip: 'range(10, 0, -1) is a common way to count down. Notice the stop is 0, so 0 itself is NOT printed.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'Fill in the step value to count every 2 numbers: 0, 2, 4, 6, 8.',
    codeParts: ['for i in range(0, 10, ', '):\n    print(i)'],
    answer: '2',
    tiles: ['2', '1', '3', '0'],
  },
  {
    type: 'theory',
    title: 'The while Loop ⏳',
    text: 'A while loop keeps running its block as long as its condition is True. Each time the block finishes, Python checks the condition again. When it becomes False, the loop stops.\n\nBe careful: if the condition never becomes False, the loop runs forever - this is called an infinite loop and will crash your program.',
    code: 'count = 0\n\nwhile count < 5:\n    print(count)\n    count = count + 1\n\n# 0  1  2  3  4\n# When count reaches 5, condition is False → loop ends.\n\n# Danger - infinite loop!\n# while True:\n#     print("forever")   ← never stops!',
    tip: 'Always make sure the while loop body changes something so the condition will eventually become False - otherwise you get an infinite loop.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'Fill in the keyword for a condition-based loop.',
    codeParts: ['lives = 3\n\n', ' lives > 0:\n    print("Still playing!")\n    lives = lives - 1'],
    answer: 'while',
    tiles: ['while', 'for', 'if', 'loop'],
  },
  {
    type: 'theory',
    title: 'break - Exit Early ⛔',
    text: 'break immediately exits the loop - even if there are more items to iterate over or the condition is still True. Python jumps to the first line after the loop.\n\nbreak is useful when you\'ve found what you were looking for and there\'s no reason to keep looping.',
    code: '# Stop searching once target is found\nnumbers = [3, 7, 12, 5, 9]\n\nfor num in numbers:\n    if num == 12:\n        print("Found it!")\n        break           # exit loop immediately\n    print(num)\n\n# 3\n# 7\n# Found it!\n# (5 and 9 are never reached)',
    tip: 'break only exits the innermost loop. If you have nested loops, break only exits the one it is directly inside.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'Fill in the keyword that exits the loop immediately.',
    codeParts: ['for i in range(100):\n    if i == 10:\n        ', '\n    print(i)'],
    answer: 'break',
    tiles: ['break', 'continue', 'stop', 'return'],
  },
  {
    type: 'theory',
    title: 'continue - Skip an Iteration ⏭️',
    text: 'continue skips the rest of the current iteration and jumps straight back to the top of the loop for the next item. Unlike break, continue does NOT exit the loop.\n\nUse continue when you want to skip certain values but keep looping over the rest.',
    code: '# Skip even numbers, print only odd\nfor i in range(10):\n    if i % 2 == 0:\n        continue        # skip to next i\n    print(i)\n\n# 1  3  5  7  9\n\n# Compare with break:\nfor i in range(10):\n    if i % 2 == 0:\n        break           # stops entirely at first even\nprint(i)   # 0',
    tip: 'continue says "skip THIS one, keep going." break says "stop the whole loop." They\'re easy to mix up - remember: continue ≠ stop.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'Fill in the keyword to skip this iteration and move to the next.',
    codeParts: ['for num in range(10):\n    if num % 2 == 0:\n        ', '    # skip even numbers\n    print(num)'],
    answer: 'continue',
    tiles: ['continue', 'break', 'pass', 'skip'],
  },
  {
    type: 'theory',
    title: 'Looping Over Strings 🔤',
    text: 'You can loop over any iterable in Python - not just lists and ranges. Strings are iterable too: each character becomes the loop variable one at a time.\n\nThis works because a string is a sequence of characters, just like a list is a sequence of items.',
    code: 'word = "Python"\n\nfor letter in word:\n    print(letter)\n\n# P\n# y\n# t\n# h\n# o\n# n\n\n# Count vowels\nvowels = 0\nfor ch in "Hello World":\n    if ch in "aeiouAEIOU":\n        vowels = vowels + 1\nprint(vowels)   # 3',
    tip: 'Anything that can be looped over is called an "iterable". Strings, lists, tuples, and range objects are all iterables.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'Fill in the keyword that says "for each item IN a sequence".',
    codeParts: ['for char ', ' "hello":\n    print(char)'],
    answer: 'in',
    tiles: ['in', 'of', 'from', 'at'],
  },
  {
    type: 'theory',
    title: 'The Accumulator Pattern 📊',
    text: 'One of the most common loop patterns is the accumulator: start a variable at 0 (or []), loop over a sequence, and update the variable each iteration.\n\nThis pattern is how you sum numbers, count items, or build a new list from another.',
    code: '# Sum numbers 1 through 10\ntotal = 0\nfor i in range(1, 11):\n    total = total + i\nprint("Sum:", total)    # Sum: 55\n\n# Count items matching a condition\nscores = [88, 45, 92, 61, 77, 55]\npassing = 0\nfor s in scores:\n    if s >= 60:\n        passing = passing + 1\nprint("Passing:", passing)   # Passing: 4',
    tip: 'total = total + i can also be written as total += i. Both do the same thing - += is just a shorter form.',
  },
  {
    type: 'complete',
    title: 'Lesson Complete! 🎉',
    text: 'You can now use loops to repeat code efficiently!\n\n✅ for - iterates over any sequence (list, string, range)\n✅ range(stop) - generates 0 to stop-1\n✅ range(start, stop) - generates start to stop-1\n✅ range(start, stop, step) - custom step size\n✅ while - loops while condition is True\n✅ break - exits the loop immediately\n✅ continue - skips to the next iteration\n✅ in - the keyword connecting loop variable and sequence\n✅ Accumulator pattern - total = 0, then total += x',
    code: 'total = 0\n\nfor i in range(1, 6):\n    if i == 3:\n        continue    # skip 3\n    total = total + i\n\nprint("Sum:", total)   # Sum: 1+2+4+5 = 12',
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
          const tokens = line.split(/(\"[^"]*\"|'[^']*'|print|input|range|int|float|str|bool|len|for|while|if|elif|else|break|continue|in|def|return|and|or|not|True|False|None|\b\d+\.?\d*\b)/g);
          return (
            <div key={i}>
              {tokens.map((tok, j) => {
                if (/^\"[^"]*\"$|^'[^']*'$/.test(tok)) return <span key={j} style={{ color: '#98c379' }}>{tok}</span>;
                if (/^(print|input|range|int|float|str|bool|len|for|while|if|elif|else|break|continue|in|def|return|and|or|not)$/.test(tok)) return <span key={j} style={{ color: '#c792ea' }}>{tok}</span>;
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

export default function PythonLoopsLessonPage() {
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
              localStorage.setItem('python_loops_done', '1');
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
