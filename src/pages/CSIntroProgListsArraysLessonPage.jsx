import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

const MAX_HEARTS = 5;

const SLIDES = [
  {
    type: 'theory',
    title: 'What is a List? 📋',
    text: 'A list is an ordered collection of items stored under a single variable name. Instead of creating ten separate variables for ten values, you put them all in one list and work with them together.\n\nLists are one of the most used data structures in all of programming. Almost every real application - a social feed, a shopping cart, search results - is built on lists.',
    bullets: [
      '📋 Ordered - items stay in the position you put them',
      '🔄 Mutable - you can add, remove, and change items after creation',
      '🎨 Mixed types - one list can hold ints, strings, booleans, even other lists',
      '0️⃣ Zero-indexed - the first item is at position 0, not 1',
    ],
    tip: 'In Python, a "list" is what many other languages call an "array" - but more flexible. True arrays (like in numpy) are fixed-type and faster for math. For everyday programming, Python lists are what you want.',
    code: '# A list of numbers\nscores = [95, 82, 78, 91, 88]\n\n# A list of strings\nfruits = ["apple", "banana", "cherry"]\n\n# A mixed-type list - totally valid in Python\nprofile = ["Alice", 25, True, 5.6]\n\n# Even a list of lists\nmatrix = [[1, 2], [3, 4], [5, 6]]',
  },
  {
    type: 'theory',
    title: 'Creating a List 🛠️',
    text: 'The most common way to create a list is with square brackets [ ] containing comma-separated values. You can also create an empty list and add items later, or use list() to convert another sequence into a list.',
    bullets: [
      '[ ] - square bracket literal syntax',
      '[] - empty list, ready to be filled',
      'list() - converts any iterable to a list',
      'list(range(5)) - creates [0, 1, 2, 3, 4]',
    ],
    tip: 'Prefer [] over list() for creating a list from scratch - it\'s faster and more readable. Use list() when converting something else, like list(range(10)) or list("hello") → [\'h\',\'e\',\'l\',\'l\',\'o\'].',
    code: '# Literal - most common way\ncolors = ["red", "green", "blue"]\n\n# Empty list - add items later\ncart = []\n\n# From range\ncounting = list(range(1, 6))   # [1, 2, 3, 4, 5]\n\n# From a string - each character becomes an item\nletters = list("hello")        # [\'h\',\'e\',\'l\',\'l\',\'o\']\n\nprint(colors)    # [\'red\', \'green\', \'blue\']\nprint(counting)  # [1, 2, 3, 4, 5]',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'Create a list of three numbers assigned to a variable called nums.',
    codeParts: ['nums = ', '1, 2, 3]\nprint(nums)'],
    answer: '[',
    tiles: ['[', '{', '(', 'list'],
  },
  {
    type: 'theory',
    title: 'Indexing - Accessing Items 🎯',
    text: 'Each item in a list has a position number called its index. Python uses zero-based indexing - the first item is at index 0, the second at index 1, and so on.\n\nAccessing an index that doesn\'t exist raises an IndexError. Always remember: a list of length n has valid indices 0 through n-1.',
    bullets: [
      'list[0] - first item',
      'list[1] - second item',
      'list[n-1] - last item (if length is n)',
      '❌ list[n] → IndexError - out of range',
    ],
    tip: 'Zero-based indexing is used in almost every programming language (C, Java, JavaScript, Python). The reason: index represents an offset from the start - the first item is 0 steps from the beginning.',
    code: 'fruits = ["apple", "banana", "cherry", "date"]\n#          index 0   index 1    index 2   index 3\n\nprint(fruits[0])   # apple\nprint(fruits[1])   # banana\nprint(fruits[2])   # cherry\nprint(fruits[3])   # date\n\n# fruits[4] → IndexError: list index out of range\n\n# len() gives the total count\nprint(len(fruits))  # 4',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'Access the first item in the list (index 0).',
    codeParts: ['animals = ["cat", "dog", "bird"]\nprint(animals[', '])  # cat'],
    answer: '0',
    tiles: ['0', '1', '-1', 'first'],
  },
  {
    type: 'theory',
    title: 'Negative Indexing 🔄',
    text: 'Python lets you count from the end of a list using negative indices. Index -1 is always the last item, -2 is second to last, and so on - no matter how long the list is.\n\nThis saves you from having to write list[len(list)-1] every time you want the last element.',
    bullets: [
      'list[-1] - last item',
      'list[-2] - second to last',
      'list[-n] - nth item from the end',
      '🐍 Very common and idiomatic Python pattern',
    ],
    tip: 'list[-1] is equivalent to list[len(list) - 1] but much cleaner. You\'ll use -1 constantly to grab the most recently added item, the last result in a search, or the current end of a buffer.',
    code: 'scores = [85, 92, 78, 96, 88]\n\nprint(scores[-1])   # 88  ← last\nprint(scores[-2])   # 96  ← second to last\nprint(scores[-5])   # 85  ← same as scores[0]\n\n# Useful: get the last item without knowing length\nhistory = ["login", "search", "buy", "logout"]\nlast_action = history[-1]\nprint(last_action)  # logout',
  },
  {
    type: 'theory',
    title: 'Slicing - Extracting a Portion ✂️',
    text: 'A slice extracts a sub-list from start up to (but not including) stop. You can also add a step to skip elements. All three values are optional - omitting start defaults to 0, omitting stop defaults to end of list.',
    bullets: [
      'list[start:stop]       - items from start up to stop',
      'list[start:stop:step]  - every step-th item',
      'list[:3]               - first three items',
      'list[2:]               - from index 2 to end',
      'list[::2]              - every other item',
      'list[::-1]             - entire list reversed',
    ],
    tip: 'Slicing always returns a NEW list - it never modifies the original. list[:] is a common way to make a shallow copy of a list.',
    code: 'nums = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9]\n\nprint(nums[2:6])    # [2, 3, 4, 5]\nprint(nums[:4])     # [0, 1, 2, 3]\nprint(nums[6:])     # [6, 7, 8, 9]\nprint(nums[::2])    # [0, 2, 4, 6, 8]  every other\nprint(nums[::-1])   # [9, 8, 7, 6, 5, 4, 3, 2, 1, 0]  reversed\nprint(nums[1:8:3])  # [1, 4, 7]',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'Extract the first three items from the list using slicing.',
    codeParts: ['items = [10, 20, 30, 40, 50]\nfirst_three = items[', '3]\nprint(first_three)  # [10, 20, 30]'],
    answer: ':',
    tiles: [':', '0:', '0,', '::'],
  },
  {
    type: 'theory',
    title: 'Modifying Lists - Mutability ✏️',
    text: 'Lists are mutable - you can change, add, or remove items after creation. Assign to an index to update a value. Use append() to add one item to the end, or insert() to add at a specific position.',
    bullets: [
      'list[i] = value     - replace item at index i',
      'list.append(value)  - add one item to the end',
      'list.insert(i, v)   - insert v before index i',
      'list.extend(other)  - add all items from another list',
      'list += [v]         - shorthand for extend with one item',
    ],
    tip: 'append() is O(1) - very fast regardless of list size. insert(0, v) is O(n) - it shifts every existing element right. If you need fast inserts at both ends, use collections.deque instead.',
    code: 'fruits = ["apple", "banana"]\n\n# Change an item\nfruits[0] = "avocado"\nprint(fruits)   # [\'avocado\', \'banana\']\n\n# Add to end\nfruits.append("cherry")\nprint(fruits)   # [\'avocado\', \'banana\', \'cherry\']\n\n# Insert at position\nfruits.insert(1, "blueberry")\nprint(fruits)   # [\'avocado\', \'blueberry\', \'banana\', \'cherry\']\n\n# Extend with another list\nfruits.extend(["date", "elderberry"])\nprint(len(fruits))  # 6',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'Add the number 99 to the end of the list.',
    codeParts: ['numbers = [1, 2, 3]\nnumbers.', '(99)\nprint(numbers)  # [1, 2, 3, 99]'],
    answer: 'append',
    tiles: ['append', 'add', 'push', 'insert'],
  },
  {
    type: 'theory',
    title: 'Removing Items 🗑️',
    text: 'Python gives you several ways to remove items from a list. Each is suited to a different situation depending on whether you know the value, the index, or both.',
    bullets: [
      'list.remove(v) - removes FIRST occurrence of value v',
      'list.pop()     - removes & returns the LAST item',
      'list.pop(i)    - removes & returns item at index i',
      'del list[i]    - deletes item at index i (no return)',
      'list.clear()   - removes ALL items, leaving an empty list',
    ],
    tip: 'remove() raises ValueError if the value isn\'t in the list. Always check with the in operator first if you\'re not sure: if v in my_list: my_list.remove(v)',
    code: 'items = ["a", "b", "c", "d", "e"]\n\n# Remove by value - first occurrence\nitems.remove("c")\nprint(items)       # [\'a\', \'b\', \'d\', \'e\']\n\n# Pop last item (and use it)\nlast = items.pop()\nprint(last)        # e\nprint(items)       # [\'a\', \'b\', \'d\']\n\n# Pop at specific index\nsecond = items.pop(1)\nprint(second)      # b\nprint(items)       # [\'a\', \'d\']\n\n# Delete by index\ndel items[0]\nprint(items)       # [\'d\']',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'Remove the value "banana" from the list by its value.',
    codeParts: ['basket = ["apple", "banana", "cherry"]\nbasket.', '("banana")\nprint(basket)  # [\'apple\', \'cherry\']'],
    answer: 'remove',
    tiles: ['remove', 'delete', 'pop', 'discard'],
  },
  {
    type: 'theory',
    title: 'Sorting & Searching 🔍',
    text: 'Python makes it easy to sort a list or find items within it. sort() modifies the list in place. sorted() returns a new sorted list and leaves the original unchanged - choose based on whether you want to keep the original order.',
    bullets: [
      'list.sort()           - sort in place, ascending',
      'list.sort(reverse=True) - sort in place, descending',
      'sorted(list)          - return new sorted list',
      'list.index(v)         - return index of first v (ValueError if missing)',
      'list.count(v)         - count occurrences of v',
      'v in list             - True if v exists anywhere',
    ],
    tip: 'sorted() is non-destructive - it never changes the original list. Use it when you need the sorted version for display but want to keep the insertion order intact. sort() is slightly faster when you don\'t need the original.',
    code: 'nums = [3, 1, 4, 1, 5, 9, 2, 6]\n\n# Sort in place\nnums.sort()\nprint(nums)             # [1, 1, 2, 3, 4, 5, 6, 9]\n\n# Non-destructive sort\noriginal = [3, 1, 4, 1, 5]\nranked = sorted(original, reverse=True)\nprint(original)         # [3, 1, 4, 1, 5]  unchanged\nprint(ranked)           # [5, 4, 3, 1, 1]\n\n# Search\nprint(nums.index(5))    # 5  ← position of value 5\nprint(nums.count(1))    # 2  ← appears twice\nprint(4 in nums)        # True',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'Which function returns a NEW sorted list without changing the original?',
    codeParts: ['prices = [9.99, 4.50, 14.00, 2.99]\ncheapest_first = ', '(prices)\nprint(prices)           # unchanged\nprint(cheapest_first)   # sorted'],
    answer: 'sorted',
    tiles: ['sorted', 'sort', 'order', 'arrange'],
  },
  {
    type: 'theory',
    title: 'Iterating Over a List 🔁',
    text: 'The most natural way to process every item in a list is with a for loop. Python gives you three common patterns: iterate over values, iterate over indices, or iterate over both at once using enumerate().',
    bullets: [
      'for item in list        - clean, direct access to values',
      'for i in range(len(l))  - when you need the index too',
      'for i, v in enumerate(l)- index AND value together',
      '🐍 enumerate() is the Pythonic choice over range(len())',
    ],
    tip: 'enumerate(list) returns pairs of (index, value). You can even set a start: enumerate(list, start=1) to number items from 1 instead of 0.',
    code: 'fruits = ["apple", "banana", "cherry"]\n\n# Simple - just values\nfor fruit in fruits:\n    print(fruit)\n\n# With index using range\nfor i in range(len(fruits)):\n    print(i, fruits[i])\n\n# Best of both - enumerate\nfor i, fruit in enumerate(fruits):\n    print(i, fruit)\n# 0 apple\n# 1 banana\n# 2 cherry',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'Complete the for loop to iterate over each item in the list.',
    codeParts: ['colors = ["red", "green", "blue"]\n\nfor color ', ' colors:\n    print(color)'],
    answer: 'in',
    tiles: ['in', 'of', 'from', ':'],
  },
  {
    type: 'theory',
    title: 'List Comprehensions ⚡',
    text: 'A list comprehension is a compact, one-line way to create a new list by transforming or filtering another list. It replaces a for loop + append pattern with a single readable expression.\n\nSyntax: [expression for item in iterable if condition]',
    bullets: [
      '[x*2 for x in nums]         - double every number',
      '[x for x in nums if x > 0]  - keep only positives',
      '[x**2 for x in range(5)]    - squares of 0–4',
      '🐍 Faster than an equivalent for loop + append',
    ],
    tip: 'Comprehensions are great for one transformation or one filter. If the logic is more complex - multiple conditions, nested loops, or side effects - a regular for loop is more readable. Clarity beats cleverness.',
    code: 'nums = [1, 2, 3, 4, 5, 6]\n\n# Double every item\ndoubled = [n * 2 for n in nums]\nprint(doubled)          # [2, 4, 6, 8, 10, 12]\n\n# Keep only even numbers\nevens = [n for n in nums if n % 2 == 0]\nprint(evens)            # [2, 4, 6]\n\n# Squares of 1–5\nsquares = [n**2 for n in range(1, 6)]\nprint(squares)          # [1, 4, 9, 16, 25]\n\n# Convert strings to uppercase\nwords = ["hello", "world"]\nupper = [w.upper() for w in words]\nprint(upper)            # [\'HELLO\', \'WORLD\']',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'Complete the list comprehension to square each number.',
    codeParts: ['nums = [1, 2, 3, 4]\nsquares = [n', ' for n in nums]\nprint(squares)  # [1, 4, 9, 16]'],
    answer: '**2',
    tiles: ['**2', '*2', '^2', '+2'],
  },
  {
    type: 'theory',
    title: 'Nested Lists - 2D Grids 🗂️',
    text: 'A list can contain other lists as its items. This creates a nested list - commonly used to represent grids, tables, matrices, and game boards. Access elements with two indices: outer[row][col].',
    bullets: [
      'grid[0]     - the entire first row (a list)',
      'grid[0][0]  - first row, first column',
      'grid[r][c]  - row r, column c',
      '🔁 Use nested for loops to iterate every cell',
    ],
    tip: 'A 3×3 grid is a list of 3 lists, each containing 3 items. Think of the first index as selecting the row, and the second as selecting the column within that row.',
    code: '# 3x3 grid\ngrid = [\n    [1, 2, 3],\n    [4, 5, 6],\n    [7, 8, 9]\n]\n\nprint(grid[0])       # [1, 2, 3]  ← row 0\nprint(grid[1][2])    # 6          ← row 1, col 2\nprint(grid[2][0])    # 7          ← row 2, col 0\n\n# Iterate every cell\nfor row in grid:\n    for cell in row:\n        print(cell, end=" ")\n    print()   # newline after each row',
  },
  {
    type: 'theory',
    title: 'Useful Built-ins for Lists 🧰',
    text: 'Python has several built-in functions that work directly on lists. These save you from writing common loops by hand and are faster than equivalent Python code.',
    bullets: [
      'len(list)      - number of items',
      'sum(list)      - total of all numbers',
      'min(list)      - smallest value',
      'max(list)      - largest value',
      'list.reverse() - reverse in place',
      'list.copy()    - shallow copy (separate list, same items)',
    ],
    tip: 'list2 = list1 does NOT copy the list - both variables point to the same object. Changing list2 changes list1 too. Use list1.copy() or list1[:] to get an independent copy.',
    code: 'scores = [85, 92, 78, 96, 88]\n\nprint(len(scores))      # 5\nprint(sum(scores))      # 439\nprint(min(scores))      # 78\nprint(max(scores))      # 96\nprint(sum(scores)/len(scores))  # 87.8  average\n\n# Copy safely\na = [1, 2, 3]\nb = a.copy()    # independent copy\nb.append(4)\nprint(a)        # [1, 2, 3]  unchanged\nprint(b)        # [1, 2, 3, 4]',
  },
  {
    type: 'theory',
    title: 'Lists vs Arrays 🆚',
    text: 'In Python, "list" and "array" are often used interchangeably, but they\'re different things. A Python list is dynamic and flexible. A true array (from the array module or NumPy) is fixed-type and much faster for large-scale numerical work.\n\nIn other languages (Java, C, C++), "array" means a fixed-size, fixed-type container - very different from Python\'s list.',
    bullets: [
      '🐍 Python list - dynamic size, mixed types, general purpose',
      '📐 array module - fixed type (all ints or all floats), more memory-efficient',
      '🔢 NumPy array - for maths/data science, vectorised operations',
      '☕ Java/C array - fixed size at creation, single type',
    ],
    tip: 'For this course and most beginner Python work, always use lists. Only switch to NumPy arrays when you\'re doing matrix math, data science, or need performance on millions of numbers.',
    code: '# Python list - flexible, general purpose\nmy_list = [1, "hello", True, 3.14]\n\n# Python array module - single type only\nimport array\nint_array = array.array("i", [1, 2, 3, 4])\n# int_array.append("hello")  → TypeError\n\n# Both support indexing, slicing, and for loops\n# Lists are fine for almost everything you\'ll build',
  },
  {
    type: 'complete',
    title: 'Lesson Complete! 🎉',
    text: 'Fantastic work! You now have a deep understanding of lists - one of the most important data structures in programming.\n\n✅ List - ordered, mutable, zero-indexed collection\n✅ Creating - [ ], [], list(), list(range())\n✅ Indexing - list[0], list[-1] (negative = from end)\n✅ Slicing - list[start:stop:step], list[::-1]\n✅ Modifying - list[i]=v, append(), insert(), extend()\n✅ Removing - remove(v), pop(), pop(i), del list[i]\n✅ Sorting - sort() in-place, sorted() non-destructive\n✅ Searching - index(), count(), in operator\n✅ Iterating - for item in list, enumerate()\n✅ Comprehensions - [expr for x in list if cond]\n✅ Nested lists - grid[row][col], nested for loops\n✅ Built-ins - len(), sum(), min(), max(), .copy()\n✅ Lists vs Arrays - Python lists are dynamic; arrays are typed',
    code: '# Lists in action\nstudents = ["Alice", "Bob", "Carol", "David"]\nscores = [88, 95, 72, 91]\n\n# Pair names with scores\npaired = list(zip(students, scores))\n\n# Find top scorer\nbest_score = max(scores)\nbest_idx = scores.index(best_score)\nprint("Top:", students[best_idx], best_score)\n\n# Students who passed (>= 80)\npassed = [students[i] for i, s in enumerate(scores)\n          if s >= 80]\nprint("Passed:", passed)',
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
      <div style={{ background: '#1e293b', borderRadius: 14, padding: '1.25rem 1.5rem', marginBottom: '1.5rem', fontFamily: "'Fira Code','Courier New',monospace", fontSize: '0.95rem', lineHeight: 1.8, boxShadow: '0 4px 20px rgba(0,0,0,0.15)', whiteSpace: 'pre-wrap' }}>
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
    <div style={{ background: '#1e293b', borderRadius: 14, padding: '1.25rem 1.5rem', marginBottom: '1.5rem', fontFamily: "'Fira Code','Courier New',monospace", fontSize: '0.83rem', lineHeight: 1.75, boxShadow: '0 4px 20px rgba(0,0,0,0.15)', overflowX: 'auto' }}>
      <pre style={{ margin: 0, whiteSpace: 'pre-wrap' }}>
        {slide.code.split('\n').map((line, i) => {
          const isComment = line.trim().startsWith('#');
          if (isComment) return <div key={i} style={{ color: '#6a737d', fontStyle: 'italic' }}>{line}</div>;
          const tokens = line.split(/(\"[^"]*\"|'[^']*'|print|input|len|sum|min|max|range|list|sorted|enumerate|zip|type|int|float|str|bool|append|insert|extend|remove|pop|sort|reverse|index|count|copy|clear|def|return|if|elif|else|for|while|break|continue|import|and|or|not|in|True|False|None|\b\d+\.?\d*\b)/g);
          return (
            <div key={i}>
              {tokens.map((tok, j) => {
                if (/^\"[^"]*\"$|^'[^']*'$/.test(tok)) return <span key={j} style={{ color: '#98c379' }}>{tok}</span>;
                if (/^(print|input|len|sum|min|max|range|list|sorted|enumerate|zip|type|int|float|str|bool)$/.test(tok)) return <span key={j} style={{ color: '#61afef' }}>{tok}</span>;
                if (/^(append|insert|extend|remove|pop|sort|reverse|index|count|copy|clear)$/.test(tok)) return <span key={j} style={{ color: '#56b6c2' }}>{tok}</span>;
                if (/^(def|return|if|elif|else|for|while|break|continue|import|and|or|not|in)$/.test(tok)) return <span key={j} style={{ color: '#c792ea' }}>{tok}</span>;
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

export default function CSIntroProgListsArraysLessonPage() {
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
        <Link to="/courses/cs/intro-to-programming" style={{ color: '#365314', fontWeight: 700, textDecoration: 'none', fontSize: '1.2rem', lineHeight: 1, flexShrink: 0 }}>✕</Link>
        <div style={{ flex: 1, height: 12, background: '#e5e7eb', borderRadius: 999, overflow: 'hidden' }}>
          <div style={{
            height: '100%', width: `${progress}%`,
            background: 'linear-gradient(90deg,#84cc16,#365314)',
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
          <p style={{ fontSize: '0.97rem', color: '#475569', margin: '0 0 1.2rem', lineHeight: 1.75, whiteSpace: 'pre-line' }}>
            {slide.text}
          </p>
        )}

        {slide.bullets && (
          <ul style={{ margin: '0 0 1.2rem', padding: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
            {slide.bullets.map((b, i) => (
              <li key={i} style={{
                fontSize: '0.87rem', color: '#334155', lineHeight: 1.5,
                background: '#f1f5f9', borderRadius: 10,
                padding: '0.5rem 0.9rem',
                borderLeft: '3px solid #84cc16',
                fontFamily: /^(list\[|list\.|sorted|enumerate|append|remove|pop|sort|len|sum|min|max|\[)/.test(b.trim())
                  ? "'Fira Code','Courier New',monospace" : 'inherit',
              }}>
                {b}
              </li>
            ))}
          </ul>
        )}

        {slide.tip && (
          <div style={{
            background: '#f0fdf4', border: '1.5px solid #86efac',
            borderRadius: 12, padding: '0.7rem 1rem',
            marginBottom: '1.2rem', display: 'flex', gap: '0.6rem', alignItems: 'flex-start',
          }}>
            <span style={{ fontSize: '1rem', flexShrink: 0, marginTop: 1 }}>💡</span>
            <p style={{ margin: 0, fontSize: '0.87rem', color: '#166534', lineHeight: 1.6 }}>{slide.tip}</p>
          </div>
        )}

        {(slide.code || slide.codeParts) && (
          <CodeDisplay slide={slide} selected={selected} feedback={feedback} />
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
                    padding: '0.6rem 1.15rem',
                    borderRadius: 10,
                    border: `2px solid ${isSelected ? '#84cc16' : '#e2e8f0'}`,
                    background: isSelected ? '#f7fee7' : '#fff',
                    color: isSelected ? '#365314' : '#1e293b',
                    fontWeight: 700, fontSize: '0.93rem',
                    cursor: 'pointer',
                    fontFamily: "'Fira Code','Courier New',monospace",
                    boxShadow: isSelected ? '0 0 0 3px rgba(132,204,22,0.2)' : '0 2px 4px rgba(0,0,0,0.06)',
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
              background: 'linear-gradient(135deg,#84cc16,#365314)',
              color: '#fff', border: 'none', borderRadius: 14,
              fontWeight: 800, fontSize: '1rem', cursor: 'pointer',
              boxShadow: '0 4px 0 #1a2e05,0 6px 20px rgba(84,130,22,0.3)',
              letterSpacing: '0.01em', fontFamily: 'inherit',
              transition: 'transform 0.1s',
            }}
            onClick={goNext}
            onMouseDown={e => e.currentTarget.style.transform = 'translateY(2px)'}
            onMouseUp={e => e.currentTarget.style.transform = ''}
          >
            Continue →
          </button>
        )}

        {slide.type === 'fillblank' && (
          <button
            style={{
              width: '100%', padding: '0.95rem',
              background: selected && !feedback ? 'linear-gradient(135deg,#84cc16,#365314)' : '#e2e8f0',
              color: selected && !feedback ? '#fff' : '#94a3b8',
              border: 'none', borderRadius: 14,
              fontWeight: 800, fontSize: '1rem',
              cursor: selected && !feedback ? 'pointer' : 'default',
              boxShadow: selected && !feedback ? '0 4px 0 #1a2e05,0 6px 20px rgba(84,130,22,0.3)' : 'none',
              transition: 'all 0.2s ease',
              letterSpacing: '0.01em', fontFamily: 'inherit',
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
              background: 'linear-gradient(135deg,#84cc16,#365314)',
              color: '#fff', border: 'none', borderRadius: 14,
              fontWeight: 800, fontSize: '1rem', cursor: 'pointer',
              boxShadow: '0 4px 0 #1a2e05,0 6px 20px rgba(84,130,22,0.3)',
              letterSpacing: '0.01em', fontFamily: 'inherit',
            }}
            onClick={() => {
              localStorage.setItem('intro_prog_lists_arrays_done', '1');
              navigate('/courses/cs/intro-to-programming');
            }}
          >
            Back to Intro to Programming 🎉
          </button>
        )}

      </main>
    </div>
  );
}
