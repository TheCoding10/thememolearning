import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

const MAX_HEARTS = 5;

const SLIDES = [
  {
    type: 'theory',
    title: 'What Is Iteration? ♾️',
    text: 'Iteration is the process of repeatedly executing a block of code - either a fixed number of times, over a collection of items, or until a condition changes. It is one of the three pillars of programming (alongside variables and conditionals) because almost every real program processes collections of data.\n\nWhy iteration is essential:\n• Process every item in a list, file, or database table\n• Repeat a task until success (retry logic, user input validation)\n• Generate sequences of values (counting, mathematical series)\n• Search through data to find a match\n• Accumulate a result across many values (sum, max, average)\n\nThe two fundamental loop types in Python:\n1. for loop - iterates over a finite sequence of items. Use when you know WHAT to iterate over.\n2. while loop - repeats while a condition is True. Use when you know WHEN to stop.\n\nUnder the hood, ALL iteration in Python uses the Iterator Protocol - a pair of methods (__iter__ and __next__) that any object can implement to make itself iterable. Lists, strings, files, ranges, generators - they all work with for loops because they all implement this protocol.\n\nIterable vs Iterator:\n  Iterable - an object you can iterate over: list, str, tuple, dict, set, range, file\n  Iterator - an object that produces the NEXT value on demand: returned by iter()',
    bullets: [
      '🔄 Every for loop calls iter() on the iterable, then repeatedly calls next()',
      '📋 Iterables can be iterated many times; iterators are exhausted after one pass',
      '🌍 Python\'s for loop works on ANY iterable - not just lists or arrays',
      '⚡ Iteration is so central that Python built a whole protocol around it',
    ],
    tip: 'The key question when choosing a loop type: "Do I know what I\'m iterating over (a sequence, a collection)?" → use for. "Do I know when to stop (a condition)?" → use while. If both apply, for is usually cleaner. If neither applies clearly, think harder about your algorithm before you start coding.',
  },
  {
    type: 'theory',
    title: 'The Iterator Protocol - How Loops Work Internally 🔬',
    text: 'Understanding the iterator protocol explains why every Python loop works the same way, regardless of whether you\'re looping over a list, a file, a network stream, or a custom object.\n\nTwo core methods:\n  __iter__(self) → returns the iterator object (often self)\n  __next__(self) → returns the next value; raises StopIteration when exhausted\n\nWhat Python\'s for loop actually does:\n  for item in my_list:\n      process(item)\n\n  # Is exactly equivalent to:\n  _iterator = iter(my_list)         # calls my_list.__iter__()\n  while True:\n      try:\n          item = next(_iterator)    # calls _iterator.__next__()\n          process(item)\n      except StopIteration:\n          break                     # loop ends when StopIteration is raised\n\nBuilt-in iter() and next():\n  it = iter([10, 20, 30])\n  next(it)         → 10\n  next(it)         → 20\n  next(it)         → 30\n  next(it)         → StopIteration raised\n  next(it, "end")  → "end"  (default value instead of exception)\n\nMaking a custom iterable class:\n  class Countdown:\n      def __init__(self, n):  self.n = n\n      def __iter__(self):     self.current = self.n; return self\n      def __next__(self):\n          if self.current < 0: raise StopIteration\n          val = self.current; self.current -= 1; return val\n\n  for n in Countdown(5):  print(n)  # 5, 4, 3, 2, 1, 0',
    bullets: [
      '🔁 iter(obj) returns an iterator; next(it) fetches the next value',
      '🛑 StopIteration is the signal that tells the for loop to stop - not an error',
      '📂 Files are iterators: for line in open("file.txt") calls next() for each line',
      '🏗️  Any class implementing __iter__ and __next__ works with every Python loop tool',
    ],
    tip: 'The separation between "iterable" and "iterator" is a design decision. A list is iterable but NOT an iterator - you can loop over it many times, and calling iter(my_list) each time gives a fresh iterator starting from index 0. An iterator IS an iterable (iter(it) returns self), but is exhausted after one pass. Generators are iterators - once consumed, they\'re empty.',
  },
  {
    type: 'theory',
    title: 'for Loops - Complete Deep Dive 🔁',
    text: 'The for loop is Python\'s primary iteration tool. It iterates over any iterable - producing one item per iteration - until the sequence is exhausted.\n\nIterating over different types:\n  # List:\n  for fruit in ["apple","banana","cherry"]:  print(fruit)\n\n  # Tuple (same as list):\n  for coord in (10, 20, 30):  print(coord)\n\n  # String (each character):\n  for char in "Python":  print(char)   # P, y, t, h, o, n\n\n  # Dictionary keys (default):\n  d = {"a":1, "b":2, "c":3}\n  for key in d:            print(key)          # a, b, c\n  for val in d.values():   print(val)          # 1, 2, 3\n  for k, v in d.items():   print(k, "=", v)    # a=1, b=2, c=3\n\n  # Set (unordered - no guaranteed order):\n  for item in {1, 2, 3}:   print(item)\n\n  # File lines (very memory-efficient - reads one line at a time):\n  for line in open("data.txt"):  print(line.strip())\n\nThe loop variable after the loop:\n  for i in range(5):  pass\n  print(i)   # 4 - the loop variable persists after the loop ends!\n             # (only if loop ran at least once; NameError if iterable was empty)',
    bullets: [
      '🗂️  dict iteration: for key in d iterates keys; use d.items() for key+value pairs',
      '⚠️  Loop variable persists after loop - can be used but also causes subtle name collision bugs',
      '📂 for line in file: reads lazily - never loads the whole file into RAM at once',
      '🔀 Set iteration order is not guaranteed - never rely on it being sorted or insertion-ordered',
    ],
    tip: 'When iterating over a dictionary and modifying it at the same time, Python raises RuntimeError: dictionary changed size during iteration. The solution: iterate over a copy - for key in list(d.keys()): or for key in dict(d):. Always snapshot the collection if you need to modify it while iterating.',
  },
  {
    type: 'theory',
    title: 'range() - The Complete Reference 📐',
    text: 'range() is a built-in function that generates a sequence of integers on demand. It is immutable, memory-efficient (always O(1) space), and supports membership testing in O(1).\n\nThree forms:\n  range(stop)          → 0, 1, 2, ..., stop-1\n  range(start, stop)   → start, start+1, ..., stop-1\n  range(start, stop, step)  → start, start+step, ...\n\nExamples:\n  range(5)          → 0, 1, 2, 3, 4\n  range(1, 6)       → 1, 2, 3, 4, 5\n  range(0, 20, 5)   → 0, 5, 10, 15\n  range(10, 0, -1)  → 10, 9, 8, 7, 6, 5, 4, 3, 2, 1  (countdown)\n  range(0, -10, -2) → 0, -2, -4, -6, -8\n  range(5, 5)       → empty (start == stop)\n  range(5, 1)       → empty (positive step, start > stop)\n\nKey properties:\n  len(range(1, 101))         → 100  (O(1) computation)\n  99 in range(1, 1_000_000)  → True (O(1) membership test - no loop!)\n  range(10)[3]               → 3    (O(1) indexing)\n  range(10)[-1]              → 9    (negative indexing works)\n  range(10)[2:7]             → range(2, 7)  (slicing returns a range)\n\nCommon patterns:\n  range(len(items))          → indices 0 to len-1\n  range(0, n, 2)             → even indices\n  range(n-1, -1, -1)         → reverse indices (n-1 down to 0)\n  list(range(1, 11))         → [1,2,3,4,5,6,7,8,9,10]',
    bullets: [
      '⚡ range() stores only start/stop/step - O(1) memory regardless of size',
      '🔢 range(10**18) is valid - a range of 1 quintillion values uses only a few bytes!',
      '📐 range() supports slicing, indexing, len(), in - all in O(1)',
      '⚠️  range(stop) stops BEFORE stop: range(10) gives 0-9, never 10',
    ],
    tip: 'Never write for i in range(len(items)): just to access items[i]. If you only need values, write for item in items:. If you need both index and value, write for i, item in enumerate(items):. range(len(x)) should only appear when you need the index for something other than accessing the current element - like comparing adjacent elements.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'To generate a countdown from 10 down to 1 using range(), you need three arguments: range(10, 0, __________) - a negative step.',
    codeParts: ['# Countdown from 10 to 1\nfor n in range(10, 0, ', '):\n    print(n, end=" ")\n# Output: 10 9 8 7 6 5 4 3 2 1\n\n# range(10, 0, -1) means:\n# start=10, stop=0 (exclusive), step=-1'],
    answer: '-1',
    tiles: ['-1', '1', '-2', '0'],
  },
  {
    type: 'theory',
    title: 'while Loops - Complete Deep Dive 🔁',
    text: 'A while loop repeats its body as long as its condition is True. Use it when the number of iterations is not known in advance.\n\nAnatomy of a while loop:\n  while condition:    # evaluated BEFORE each iteration\n      body            # executed if condition is True\n                      # condition re-evaluated after each iteration\n\nFour classic while patterns:\n\n1. Count-controlled (but for is better here):\n  i = 0\n  while i < 10:\n      print(i)\n      i += 1\n\n2. Sentinel-controlled (run until a special "stop" value):\n  total = 0\n  value = int(input("Enter number (0 to stop): "))\n  while value != 0:\n      total += value\n      value = int(input("Enter number (0 to stop): "))\n\n3. Event-controlled (run until some event occurs):\n  while not game.is_over():\n      player.take_turn()\n      game.update()\n\n4. Infinite loop with break (clearest form for retry/poll):\n  while True:\n      data = fetch_data()\n      if data.is_valid(): break\n      time.sleep(1)      # retry every second\n\nDo-while simulation (Python has no do-while):\n  while True:\n      action = input("Command: ")\n      if action == "quit": break\n  # Guarantees at least one execution',
    bullets: [
      '⚠️  If condition never becomes False and there\'s no break: infinite loop → hang/crash',
      '📐 The loop body MUST change something that can make the condition False',
      '🔄 Python has no do-while - simulate with while True: ... if done: break',
      '🧮 Loop invariant: a property that is true before, during, and after every iteration',
    ],
    tip: 'Infinite loops are not bugs when intentional. A web server\'s core is a while True loop that handles requests forever. An OS event loop never stops. A game loop runs until the player quits. In these contexts, "loop forever" is the correct behavior. The key is having a clear, reachable break condition - or a kill signal from the OS.',
  },
  {
    type: 'theory',
    title: 'Loop Variables, Scope, and Common Pitfalls 🎯',
    text: 'Loop variables have behaviors that differ subtly from what beginners expect - understanding them prevents a whole class of bugs.\n\nLoop variable persistence:\n  for i in range(5): pass\n  print(i)    # 4 - loop variable LIVES ON after the loop!\n  # This is unlike C/Java where loop variables are scoped to the loop\n\nEmpty iterable edge case:\n  for i in range(0): pass\n  print(i)    # NameError - if loop never ran, i was never assigned!\n\nLate binding in closures (classic Python gotcha):\n  fns = [lambda: i for i in range(5)]\n  fns[0]()    # 4 - NOT 0!\n  fns[2]()    # 4 - NOT 2!\n  # ALL lambdas capture the VARIABLE i, not its value at creation time\n  # When called, i is 4 (its final value)\n\n  # Fix - capture the VALUE by using a default argument:\n  fns = [lambda x=i: x for i in range(5)]\n  fns[0]()    # 0 ✓\n  fns[2]()    # 2 ✓\n\nMutating a list while iterating it:\n  items = [1, 2, 3, 4, 5]\n  for item in items:\n      if item % 2 == 0:\n          items.remove(item)  # BUG - skips elements!\n  # Fix: iterate over a copy\n  for item in items[:]:       # items[:] creates a copy\n      if item % 2 == 0:\n          items.remove(item)  # safe - iterating the copy',
    bullets: [
      '⚠️  Loop variables persist after the loop - name them carefully to avoid shadowing',
      '🔒 Loop variable scope in Python is the enclosing function, not the loop itself',
      '🐛 The closure/late-binding bug is one of the most common Python interview questions',
      '🔄 Never remove from a list while iterating it - iterate a copy or use list comp',
    ],
    tip: 'The late-binding closure bug bites most Python developers at least once. The fix - using a default argument (lambda x=i: x) - works because default argument values are evaluated at function definition time, not call time. Alternatively, use a list comprehension or map() which don\'t have this problem. Knowing this bug separates intermediate from beginner Python developers.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'To safely iterate over a list while removing elements from it, you should iterate over a __________ of the list so the original can be modified without affecting the loop.',
    codeParts: ['# Safe mutation during iteration\ndata = [1, 2, 3, 4, 5, 6]\n\n# SAFE: iterate over a copy\nfor item in data[:]:\n    if item % 2 == 0:\n        data.remove(item)\n\n# data[:] creates a shallow __________ of the list\nprint(data)  # [1, 3, 5]'],
    answer: 'copy',
    tiles: ['copy', 'list', 'slice', 'view'],
  },
  {
    type: 'theory',
    title: 'enumerate() - Indices and Values Together 🔢',
    text: 'enumerate() wraps any iterable and yields (index, value) pairs. It is the correct, Pythonic way to loop when you need both the position and the value.\n\nSyntax:\n  enumerate(iterable, start=0)\n\nBasic use:\n  fruits = ["apple", "banana", "cherry"]\n  for i, fruit in enumerate(fruits):\n      print(f"{i}: {fruit}")\n  # 0: apple\n  # 1: banana\n  # 2: cherry\n\nCustom start index:\n  for i, fruit in enumerate(fruits, start=1):\n      print(f"{i}. {fruit}")    # 1-based numbering\n  # 1. apple\n  # 2. banana\n  # 3. cherry\n\nWhat enumerate() actually returns:\n  list(enumerate(["a","b","c"]))  → [(0,"a"), (1,"b"), (3,"c")]\n  it = enumerate(["a","b","c"])\n  next(it)   → (0, "a")\n  next(it)   → (1, "b")\n\nCommon use cases:\n  # Update list at index:\n  for i, val in enumerate(numbers):\n      if val < 0: numbers[i] = 0    # needs index to modify in-place\n\n  # Find first match with index:\n  for i, item in enumerate(items):\n      if item == target: return i   # return position of found item\n\n  # Track position in output:\n  for i, chapter in enumerate(chapters, 1):\n      print(f"Chapter {i}: {chapter.title}")',
    bullets: [
      '✅ Always use enumerate() instead of range(len(x)) when you need index + value',
      '🔢 enumerate() is lazy - it produces (index, value) pairs one at a time, O(1) memory',
      '📋 enumerate() works on any iterable: lists, tuples, strings, generators, files',
      '🔄 Unpacking: for i, val in enumerate(x) - tuple unpacking in the for clause',
    ],
    tip: 'The enumerate(iterable, start=N) parameter is underused. When printing a top-10 list, enumerate(items, start=1) gives you 1-based numbering directly - no need to write i+1 every time. When processing data with a known offset (like processing rows starting from row 2 of a spreadsheet), start=2 eliminates the mental arithmetic.',
  },
  {
    type: 'theory',
    title: 'zip() - Parallel Iteration Over Multiple Sequences 🤐',
    text: 'zip() takes two or more iterables and produces tuples of corresponding elements - iterating all sequences in parallel, step by step.\n\nBasic use:\n  names  = ["Alice", "Bob",   "Carol"]\n  scores = [95,      87,      92]\n  grades = ["A",     "B+",    "A-"]\n\n  for name, score, grade in zip(names, scores, grades):\n      print(f"{name}: {score} ({grade})")\n  # Alice: 95 (A)\n  # Bob: 87 (B+)\n  # Carol: 92 (A-)\n\nzip() stops at the shortest iterable:\n  list(zip([1,2,3], [10,20]))  → [(1,10),(2,20)]  # 3 is dropped!\n\nHandling unequal lengths with zip_longest:\n  from itertools import zip_longest\n  list(zip_longest([1,2,3], [10,20], fillvalue=0))\n  → [(1,10), (2,20), (3,0)]  # missing values filled with 0\n\nUnzipping - transposing a list of tuples:\n  pairs = [(1,"a"), (2,"b"), (3,"c")]\n  nums, letters = zip(*pairs)   # unzip using * (splat) operator\n  nums    → (1, 2, 3)\n  letters → ("a", "b", "c")\n\nPractical patterns:\n  # Pairwise comparison:\n  for a, b in zip(seq, seq[1:]):   # compare each item with the next\n      if a > b: print(f"Decrease: {a} → {b}")\n\n  # Build dictionary from two lists:\n  d = dict(zip(keys, values))     # elegant one-liner',
    bullets: [
      '⚠️  zip() silently drops extra elements from longer iterables - use zip_longest if needed',
      '🔄 zip(*matrix) transposes a 2D list: rows become columns, columns become rows',
      '📦 dict(zip(keys, values)) - most Pythonic way to create a dict from two lists',
      '⚡ zip() is lazy - produces tuples on demand, no memory overhead for large sequences',
    ],
    tip: 'The "pairwise" pattern zip(seq, seq[1:]) is a classic idiom for comparing adjacent elements - finding increases, decreases, or changes in a sequence. For example, detecting if a list is sorted: all(a <= b for a, b in zip(seq, seq[1:])). Python 3.10 added itertools.pairwise(seq) as a built-in for exactly this pattern.',
  },
  {
    type: 'theory',
    title: 'Loop Control - break, continue, else, pass in Full 🛑',
    text: 'Four keywords give fine-grained control over loop execution beyond the loop condition itself.\n\nbr eak - immediately exits the entire loop:\n  for n in range(1, 1000):\n      if n * n > 100:\n          break\n  print(n)    # 11 (first n where n²>100)\n  # In a while loop:\n  while True:\n      line = input("> ")\n      if line == "exit": break\n      process(line)\n\ncontinue - skip rest of current iteration, jump to next:\n  for n in range(20):\n      if n % 3 == 0: continue   # skip multiples of 3\n      if n % 5 == 0: continue   # skip multiples of 5\n      print(n)                  # only prints numbers NOT divisible by 3 or 5\n\nelse - runs ONLY if loop completed without hitting break:\n  # Classic search pattern - replaces "found" flag:\n  for user in users:\n      if user.id == target_id:\n          print("Found:", user)\n          break\n  else:\n      print("User not found")   # runs if break never fired\n\n  # Also works on while:\n  while attempts < max:\n      if try_connect(): break\n      attempts += 1\n  else:\n      raise ConnectionError("All attempts exhausted")\n\npass - syntactic placeholder (do nothing):\n  for item in data:\n      pass    # valid but empty - used when skeleton is needed',
    bullets: [
      '🛑 break exits the CLOSEST enclosing loop only - not outer loops',
      '⏭️  continue skips to the NEXT ITERATION of the closest enclosing loop',
      '✅ for/else and while/else: else fires when the loop body never hit break',
      '📝 pass is required because Python blocks cannot be empty - it means "intentionally empty"',
    ],
    tip: 'The for/else pattern eliminates the "found flag" anti-pattern that clutters code with boolean tracking variables. Any time you see found = False before a loop, a break inside the loop, and if not found: after the loop - that is a textbook candidate for refactoring into for/else. It is shorter, clearer, and more Pythonic.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'The for loop\'s __________ clause runs only when the loop finishes completely - without ever hitting a break statement - making it perfect for "not found" logic.',
    codeParts: ['# Search without a "found" flag\ndef find_prime(numbers):\n    for n in numbers:\n        if is_prime(n):\n            print(f"First prime: {n}")\n            break\n    ', ':\n        print("No prime found in list")\n\n# The __________ clause fires only if break was never hit'],
    answer: 'else',
    tiles: ['else', 'finally', 'default', 'except'],
  },
  {
    type: 'theory',
    title: 'Nested Loops - Patterns, Complexity, and Techniques 🔲',
    text: 'A nested loop is a loop inside another loop. The inner loop completes ALL its iterations for every SINGLE iteration of the outer loop - multiplicative behavior.\n\nTotal iterations:\n  outer loops n times × inner loops m times = n × m total iterations\n  Two loops of n → O(n²).  Three loops → O(n³).  k loops → O(nᵏ).\n\nMatrix traversal - the canonical nested loop:\n  rows, cols = 3, 4\n  for r in range(rows):\n      for c in range(cols):\n          print(f"({r},{c})", end=" ")\n      print()\n  # (0,0)(0,1)(0,2)(0,3)\n  # (1,0)(1,1)(1,2)(1,3)\n  # (2,0)(2,1)(2,2)(2,3)\n\nTriangle patterns:\n  for i in range(1, 6):\n      for j in range(i):\n          print("*", end="")\n      print()\n  # *\n  # **\n  # ***\n  # ****\n  # *****\n\nBreaking out of nested loops:\n  # Method 1 - for/else/continue/break:\n  for i in range(rows):\n      for j in range(cols):\n          if grid[i][j] == target:\n              result = (i, j); break\n      else: continue   # inner didn\'t break\n      break            # outer breaks because inner broke\n\n  # Method 2 - extract to function (cleanest):\n  def find_in_grid(grid, target):\n      for i, row in enumerate(grid):\n          for j, val in enumerate(row):\n              if val == target: return (i, j)\n      return None   # not found',
    bullets: [
      '⚠️  n=1000 with two nested loops = 1,000,000 iterations - think before you nest',
      '🏗️  Extract inner loop to a function to use return for clean multi-level exit',
      '🔢 Inner loop variable j is reset every time outer variable i advances',
      '📊 Matrix multiplication is O(n³) - three nested loops over n×n matrices',
    ],
    tip: 'Deeply nested loops are usually a signal that a data structure change could simplify things. If you\'re doing O(n²) work to find matching pairs, consider building a set or dict first (O(n)) and then doing O(1) lookups. Two-Sum problem: naïve nested loop is O(n²); hash-set approach is O(n). Algorithms > brute force.',
  },
  {
    type: 'theory',
    title: 'List Comprehensions - The Complete Guide 📋',
    text: 'List comprehensions are Python\'s most iconic feature - a concise, readable, and efficient way to create lists from any iterable with optional filtering and transformation.\n\nFull syntax:\n  [expression  for  var  in  iterable  if  condition]\n\nSingle loop examples:\n  squares       = [x**2 for x in range(10)]\n  evens         = [x for x in range(20) if x%2==0]\n  words_upper   = [w.upper() for w in sentence.split()]\n  lengths       = [len(w) for w in words]\n  filtered      = [x for x in data if x is not None]\n\nNested loops in comprehensions:\n  pairs = [(x,y) for x in range(3) for y in range(3)]\n  # [(0,0),(0,1),(0,2),(1,0),(1,1),(1,2),(2,0),(2,1),(2,2)]\n  # Equivalent to two nested for loops\n\n  flat  = [n for row in matrix for n in row]  # flatten 2D → 1D\n\nConditional expression inside comprehension:\n  adjusted = [x if x>0 else 0 for x in data]  # replace negatives with 0\n  labels   = ["even" if x%2==0 else "odd" for x in range(6)]\n  # ["even","odd","even","odd","even","odd"]\n\nNested comprehension (2D list creation):\n  identity = [[1 if i==j else 0 for j in range(n)] for i in range(n)]\n  # n×n identity matrix\n\nWhen to use a comprehension vs a regular loop:\n  ✅ Use comprehension: simple transformation, fits on one line, no side effects\n  ❌ Use for loop: multiple statements in body, side effects, complex logic, debugging',
    bullets: [
      '⚡ Comprehensions are ~35% faster than for+append due to CPython optimization',
      '📐 Nested for in comprehension: leftmost for is outermost loop',
      '🔀 Conditional EXPRESSION (ternary) vs conditional FILTER: both are valid, different positions',
      '🧪 Comprehensions create a new list - they don\'t modify the original iterable',
    ],
    tip: 'The two positions of "if" in a list comprehension do completely different things. [x for x in data if x>0] - the if FILTERS (only includes positives). [x if x>0 else 0 for x in data] - the if TRANSFORMS every element (replaces negatives with 0). You can even combine both: [x*2 if x>0 else 0 for x in data if x is not None] - filter None, then transform.',
  },
  {
    type: 'theory',
    title: 'Dictionary and Set Comprehensions 🗂️',
    text: 'Python extends the comprehension syntax to dictionaries and sets, following identical structure.\n\nDictionary comprehensions:\n  {key_expr: value_expr  for  var  in  iterable  if  condition}\n\n  # Word lengths:\n  words = ["cat", "elephant", "fox"]\n  lengths = {w: len(w) for w in words}\n  # {"cat": 3, "elephant": 8, "fox": 3}\n\n  # Invert a dictionary (swap keys and values):\n  original = {"a": 1, "b": 2, "c": 3}\n  inverted = {v: k for k, v in original.items()}\n  # {1: "a", 2: "b", 3: "c"}\n\n  # Filter a dictionary:\n  scores = {"Alice": 95, "Bob": 60, "Carol": 82}\n  passing = {name: s for name, s in scores.items() if s >= 70}\n  # {"Alice": 95, "Carol": 82}\n\n  # Transform values:\n  doubled = {k: v*2 for k, v in scores.items()}\n\nSet comprehensions:\n  {expression  for  var  in  iterable  if  condition}\n\n  # Unique squares:\n  unique_sq = {x**2 for x in range(-5, 6)}\n  # {0, 1, 4, 9, 16, 25} - duplicates automatically removed\n\n  # Unique first letters:\n  firsts = {w[0].lower() for w in words}\n\n  # Unique remainders:\n  remainders = {x % 7 for x in range(100)}\n  # {0,1,2,3,4,5,6}',
    bullets: [
      '📖 Dict comprehension: {k: v for ...} - curly braces + colon separates key and value',
      '🔗 Set comprehension: {expr for ...} - curly braces, no colon, duplicates removed',
      '⚠️  {} is an empty dict, NOT an empty set. Empty set: set(). Empty dict: {} or dict()',
      '🔄 Inverting a dict with comprehension assumes values are unique - duplicates overwrite',
    ],
    tip: 'Dictionary comprehensions are incredibly practical for data transformation pipelines. {user.id: user for user in users} builds an O(1) lookup table from a list. {k: v for k, v in d.items() if v is not None} strips None values. These one-liners replace 4–6 line for loops and are immediately understandable to any Python developer.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'A __________ comprehension uses curly braces with a colon (key: value) to build a mapping from an iterable in a single expression.',
    codeParts: ['# Build a lookup: word → its length\nwords = ["python", "java", "rust", "go"]\n\n# __________ comprehension:\nlengths = {word: len(word) for word in words}\n\nprint(type(lengths))     # <class \'', '\'>  \nprint(lengths["python"]) # 6'],
    answer: 'dict',
    tiles: ['dict', 'set', 'list', 'tuple'],
  },
  {
    type: 'theory',
    title: 'Generators and the yield Keyword 🌊',
    text: 'A generator function uses yield instead of return to produce a sequence of values lazily - one at a time, on demand - without building the entire sequence in memory.\n\nGenerator function example:\n  def count_up(n):\n      i = 0\n      while i < n:\n          yield i      # suspends here, returns i to caller\n          i += 1       # resumes here when next() is called again\n\n  gen = count_up(5)\n  next(gen)    → 0    # runs until first yield\n  next(gen)    → 1    # resumes, runs until next yield\n  next(gen)    → 2\n  list(gen)    → [3, 4]   # consume the rest\n\nHow yield works:\nWhen a function contains yield, calling it returns a generator object without executing any of its code. Each call to next() resumes execution from where it last paused at yield, running until the next yield (or until the function returns, which raises StopIteration).\n\nGenerator function vs list:\n  def gen_squares(n):     return (x**2 for x in range(n))  # generator\n  def list_squares(n):    return [x**2 for x in range(n)]   # list\n\n  # gen_squares(10**9) → fine (O(1) memory)\n  # list_squares(10**9) → MemoryError (needs ~8GB RAM)\n\nPractical generator - infinite sequence:\n  def fibonacci():\n      a, b = 0, 1\n      while True:\n          yield a\n          a, b = b, a + b\n  fib = fibonacci()\n  [next(fib) for _ in range(10)]  → [0,1,1,2,3,5,8,13,21,34]',
    bullets: [
      '💤 yield suspends the function - local variables are preserved between calls',
      '💾 A generator of 1 billion items uses the same ~200 bytes as a generator of 10',
      '🔄 Generators are iterators - they implement __iter__ and __next__ automatically',
      '⚡ yield from sub_gen: delegate to another generator (used in coroutines)',
    ],
    tip: 'Generators are the foundation of Python\'s async/await model. An async coroutine is essentially a generator that yields control back to an event loop instead of returning a value. When you use "await" in an async function, Python is implementing cooperative multitasking using the same generator-suspension mechanism as yield. Generators are not just a memory optimization - they are a programming model.',
  },
  {
    type: 'theory',
    title: 'itertools - The Power Tools of Iteration 🔧',
    text: 'The itertools module provides a collection of fast, memory-efficient tools for working with iterators. They are implemented in C and run significantly faster than equivalent Python loops.\n\nInfinite iterators:\n  count(start, step)  → start, start+step, start+2*step, ... (infinite)\n  cycle(iterable)     → cycles through the iterable forever\n  repeat(value, n)    → yields value exactly n times (or forever if n omitted)\n\nTerminating iterators:\n  chain(a, b, c)      → concatenates iterables: yields all of a, then b, then c\n  islice(it, stop)    → like slicing but for any iterator (no list needed)\n  takewhile(pred, it) → yields while predicate is True; stops at first False\n  dropwhile(pred, it) → drops while predicate is True; yields from first False\n  filterfalse(pred,it)→ yields items where predicate is False\n  starmap(fn, pairs)  → like map() but unpacks each tuple as arguments\n  zip_longest(...)    → zip but pads shorter iterables with fillvalue\n  accumulate(it, fn)  → running totals: [1,2,3] → [1,3,6]\n\nCombinatorial generators:\n  product(a, b)       → cartesian product (nested loops replacement)\n  permutations(it,r)  → all ordered arrangements of r items\n  combinations(it,r)  → all unordered selections of r items\n  combinations_with_replacement(it,r)\n\nExamples:\n  list(chain([1,2],[3,4],[5,6]))  → [1,2,3,4,5,6]\n  list(islice(count(10), 5))     → [10,11,12,13,14]\n  list(accumulate([1,2,3,4]))    → [1,3,6,10]\n  list(combinations("ABC",2))    → [("A","B"),("A","C"),("B","C")]',
    bullets: [
      '⚡ itertools functions are implemented in C - faster than equivalent Python loops',
      '🔗 chain(*lists) flattens one level: chain(*[[1,2],[3,4]]) → 1,2,3,4',
      '🧮 accumulate([1,2,3,4]) → running totals [1,3,6,10] - prefix sums',
      '🎲 combinations(range(52), 5) generates all 2.6M poker hands without storing them',
    ],
    tip: 'itertools.chain() is the fastest way to iterate over multiple lists as if they were one, without creating a new combined list. Instead of combined = list1 + list2 + list3 (creates new list), use itertools.chain(list1, list2, list3) (lazy, O(1) memory). For a list of lists: chain.from_iterable(lists) flattens one level lazily.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'The itertools function that produces running cumulative totals from a sequence - turning [1, 2, 3, 4] into [1, 3, 6, 10] - is called __________.',
    codeParts: ['from itertools import ', '\n\n# Running totals (prefix sums)\nsales = [100, 250, 175, 320]\ncumulative = list(', '(sales))\nprint(cumulative)  # [100, 350, 525, 845]'],
    answer: 'accumulate',
    tiles: ['accumulate', 'chain', 'compress', 'reduce'],
  },
  {
    type: 'theory',
    title: 'Common Iteration Patterns - The Essential Toolkit 🛠️',
    text: 'Most loops fall into one of a small number of canonical patterns. Recognizing them lets you write cleaner code faster.\n\n1. ACCUMULATE - build up a result across all elements:\n  total   = sum(prices)\n  maximum = max(scores)\n  product = 1\n  for n in numbers: product *= n\n  combined = " ".join(words)\n\n2. SEARCH - find an element or its position:\n  result = next((x for x in data if x.id == target), None)\n  index  = next((i for i,x in enumerate(data) if x>10), -1)\n\n3. TRANSFORM - map every element to a new value:\n  doubled   = [x*2 for x in data]\n  formatted = [f"{x:.2f}" for x in prices]\n\n4. FILTER - keep only elements meeting a condition:\n  passing  = [s for s in scores if s >= 60]\n  non_null = list(filter(None, values))\n\n5. PARTITION - split into two groups:\n  evens, odds = [], []\n  for n in numbers:\n      (evens if n%2==0 else odds).append(n)\n\n6. GROUP - organize by a key:\n  from collections import defaultdict\n  by_grade = defaultdict(list)\n  for student in students:\n      by_grade[student.grade].append(student)\n\n7. SLIDING WINDOW - process consecutive subsequences:\n  window = 3\n  for i in range(len(data) - window + 1):\n      chunk = data[i : i+window]\n      process(chunk)',
    bullets: [
      '🧮 Accumulate: sum(), max(), min() are optimized built-ins - use them over manual loops',
      '🔍 Search: next(generator, default) finds first match with O(1) memory',
      '🪟 Sliding window: itertools.pairwise() for window=2; manual slice for larger windows',
      '🗂️  Group: collections.defaultdict(list) is the standard "group by" pattern',
    ],
    tip: 'The "search with next()" pattern is the most under-used Python idiom: first_even = next((x for x in data if x%2==0), None). It finds the first matching element and stops immediately (no wasted iteration), uses O(1) memory (generator), and handles the "not found" case cleanly via the default argument. It replaces 5 lines of loop code with 1.',
  },
  {
    type: 'theory',
    title: 'Iteration Performance - Speed and Memory Trade-offs ⚡',
    text: 'Different iteration approaches have measurably different performance characteristics. For most code it doesn\'t matter - but for hot loops over large data it is critical.\n\nSpeed ranking (approximate, CPython 3.12):\n  1. Built-ins (sum, max, min, any, all) - implemented in C, fastest possible\n  2. List comprehension / generator expression - compiled to bytecode, very fast\n  3. map() / filter() with built-in functions - C-level function application\n  4. Regular for loop - standard Python bytecode, solid baseline\n  5. while loop - slightly slower than for (more bytecode per iteration)\n  6. Recursive function calls - function call overhead adds up\n\nMemory:\n  List comprehension: O(n) - builds entire list at once\n  Generator expression: O(1) - one value at a time\n  map()/filter(): O(1) - lazy iterators\n\nPractical measurements on 10 million integers:\n  sum(range(10**7))                     ≈ 0.2s   (built-in, C)\n  sum(x for x in range(10**7))         ≈ 0.6s   (generator)\n  total = 0; for x in range(10**7): total+=x  ≈ 0.7s (for loop)\n\nAvoid these slow patterns:\n  # Slow: string concatenation in loop (O(n²))\n  s = ""\n  for word in words: s += word   # creates new string every iteration!\n  # Fast: join once at end (O(n))\n  s = "".join(words)\n\n  # Slow: repeated list.index() inside loop (O(n²) total)\n  # Fast: build a dict first for O(1) lookups (O(n) total)',
    bullets: [
      '🏆 sum()/max()/min()/any()/all() beat hand-written loops - always prefer them',
      '💾 Generator saves memory: sum(x**2 for x in range(10**9)) vs OOM list comp',
      '🐌 String += in loop: O(n²) total - use "".join(parts) for O(n)',
      '📊 "".join() is 5–10× faster than repeated string concatenation for large strings',
    ],
    tip: 'The single biggest performance win in Python loops is avoiding Python-level iteration altogether. NumPy vectorization replaces Python for loops with C-level array operations: np.sum(arr) is 100× faster than sum(arr) for large arrays. Pandas does the same for tabular data. For serious numerical computing, "avoid Python loops, use NumPy/Pandas" is the golden rule.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'Building a string by using += in a loop is O(n²) and slow. The efficient O(n) approach is to collect pieces in a list and call "".__________(parts) at the end.',
    codeParts: ['# SLOW: O(n²) string concatenation\nresult = ""\nfor word in words:\n    result += word + " "    # new string created every iteration!\n\n# FAST: O(n) - collect then join once\nparts = []\nfor word in words:\n    parts.append(word)\nresult = " ".',  '(parts)   # one allocation at the end\n\n# Even faster with list comprehension:\nresult = " ".join(word for word in words)'],
    answer: 'join',
    tiles: ['join', 'concat', 'merge', 'combine'],
  },
  {
    type: 'theory',
    title: 'Functional Iteration - map(), filter(), reduce() 🧩',
    text: 'Python provides functional-style iteration tools that treat functions as first-class values and apply them over sequences.\n\nmap(function, iterable) - apply a function to every element:\n  numbers = [1, 2, 3, 4, 5]\n  squared = list(map(lambda x: x**2, numbers))   # [1,4,9,16,25]\n  strings = list(map(str, numbers))              # ["1","2","3","4","5"]\n  # map() with multiple iterables:\n  sums = list(map(lambda x,y: x+y, [1,2,3], [10,20,30]))  # [11,22,33]\n\nfilter(function, iterable) - keep only elements where function returns True:\n  evens = list(filter(lambda x: x%2==0, range(10)))  # [0,2,4,6,8]\n  words = list(filter(None, ["a","","b",None,"c"]))   # removes falsy\n\nfunctools.reduce(function, iterable) - accumulate to single value:\n  from functools import reduce\n  product = reduce(lambda a,b: a*b, [1,2,3,4,5])  # 120 (5!)\n  maximum = reduce(lambda a,b: a if a>b else b, data)\n\nmap() vs list comprehension:\n  list(map(str, nums))          # functional style\n  [str(n) for n in nums]        # comprehension style (more Pythonic in Python 3)\n  # Both produce the same result; comprehension is usually more readable\n\nmap() advantage with built-in functions:\n  list(map(int, ["1","2","3"]))  # faster than [int(x) for x in ...]\n  # When function is a built-in C function, map() is slightly faster',
    bullets: [
      '🔄 map() and filter() return lazy iterators - wrap in list() to materialize',
      '🐍 Python community prefers comprehensions over map/filter for readability',
      '🔢 reduce() is powerful but hard to read - use sum(), max(), min() when applicable',
      '⚡ map(int, strings) with a built-in is slightly faster than equivalent comprehension',
    ],
    tip: 'Guido van Rossum (Python\'s creator) actually wanted to remove map() and filter() from Python 3 in favor of list comprehensions. The Python community pushed back, so they stayed - but were changed to return lazy iterators instead of lists. This is why you need list(map(...)) in Python 3. For most use cases, comprehensions are considered more idiomatic.',
  },
  {
    type: 'complete',
    title: 'Lesson Complete! 🎉',
    text: 'Incredible - you\'ve mastered Loops and Iteration at the deepest level!\n\n✅ What is iteration - iterables vs iterators; the iterator protocol; why it matters\n✅ Iterator protocol - __iter__, __next__, StopIteration; how for loops work internally\n✅ for loops complete - all iterable types; dict.items(); file iteration; loop variable persistence\n✅ range() complete - all three forms; negative step countdown; O(1) membership; slicing\n✅ while loops complete - four patterns: count, sentinel, event, while True + break\n✅ Loop variable scope - persistence after loop; late-binding closure bug; mutation during iteration\n✅ enumerate() - (index, value) pairs; custom start; always prefer over range(len())\n✅ zip() - parallel iteration; stops at shortest; zip_longest; unzipping with *; pairwise\n✅ Loop control - break (exit); continue (skip); for/else (no-break path); pass (placeholder)\n✅ Nested loops - O(n²) complexity; breaking nested; for/else/continue pattern; extract to function\n✅ List comprehensions - filter vs transform if; nested loops; conditional expression\n✅ Dict and set comprehensions - {k:v for ...}; {expr for ...}; invert dict; filter dict\n✅ Generator functions - yield; lazy evaluation; infinite sequences; yield from\n✅ Generator expressions - O(1) memory; exhaustion; when to use vs list comprehension\n✅ itertools - accumulate, chain, islice, takewhile, product, permutations, combinations\n✅ Common patterns - accumulate, search, transform, filter, partition, group, sliding window\n✅ Iteration performance - built-ins > comprehensions > for > while; "".join() vs +=\n✅ Functional iteration - map(), filter(), reduce(); when to use vs comprehensions',
  },
];

function CodeDisplay({ slide, selected, feedback }) {
  if (slide.type !== 'fillblank') return null;
  const parts = slide.codeParts;
  const blankColor = feedback === 'correct' ? '#4ade80'
    : feedback === 'wrong' ? '#f87171'
    : selected ? '#c4b5fd' : '#94a3b8';
  const borderColor = feedback === 'correct' ? '#4ade80'
    : feedback === 'wrong' ? '#f87171'
    : '#7c3aed';

  return (
    <div style={{
      background: '#1e293b', borderRadius: 14, padding: '1.25rem 1.5rem',
      marginBottom: '1.5rem', fontFamily: "'Fira Code','Courier New',monospace",
      fontSize: '0.88rem', lineHeight: 1.8,
      boxShadow: '0 4px 20px rgba(0,0,0,0.15)', whiteSpace: 'pre-wrap',
    }}>
      {parts.map((part, i) => {
        if (i === parts.length - 1) {
          return <span key={i} style={{ color: '#e2e8f0' }}>{part}</span>;
        }
        return (
          <span key={i}>
            <span style={{ color: '#e2e8f0' }}>{part}</span>
            <span style={{
              display: 'inline-block', minWidth: 96, padding: '1px 10px',
              borderBottom: `2.5px solid ${borderColor}`,
              color: blankColor, fontWeight: 700, textAlign: 'center',
              transition: 'color 0.2s, border-color 0.2s', verticalAlign: 'middle',
            }}>
              {selected || '       '}
            </span>
          </span>
        );
      })}
    </div>
  );
}

export default function CSLoopsIterationLessonPage() {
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
      setTimeout(() => { setFeedback(null); setSelected(null); }, 900);
    }
  }

  const contentStyle = {
    transition: 'opacity 0.28s ease, transform 0.28s ease',
    opacity: sliding ? 0 : 1,
    transform: sliding ? (slideOut ? 'translateX(-32px)' : 'translateX(32px)') : 'translateX(0)',
  };

  return (
    <div style={{ minHeight: '100vh', background: '#f8fafc', fontFamily: "'Plus Jakarta Sans',sans-serif", display: 'flex', flexDirection: 'column' }}>

      <header style={{
        background: '#fff', borderBottom: '1px solid #e5e7eb',
        padding: '0.7rem 1.2rem', display: 'flex', alignItems: 'center', gap: '0.9rem',
        position: 'sticky', top: 0, zIndex: 10, boxShadow: '0 1px 4px rgba(0,0,0,0.06)',
      }}>
        <Link to="/courses/cs/intro-to-computer-science" style={{ color: '#1d4ed8', fontWeight: 700, textDecoration: 'none', fontSize: '1.2rem', lineHeight: 1, flexShrink: 0 }}>✕</Link>
        <div style={{ flex: 1, height: 12, background: '#e5e7eb', borderRadius: 999, overflow: 'hidden' }}>
          <div style={{ height: '100%', width: `${progress}%`, background: 'linear-gradient(90deg,#0369a1,#1d4ed8)', borderRadius: 999, transition: 'width 0.45s ease' }} />
        </div>
        <div style={{ display: 'flex', gap: 3, flexShrink: 0 }}>
          {Array.from({ length: MAX_HEARTS }, (_, i) => (
            <span key={i} style={{ fontSize: '1.05rem', opacity: i < hearts ? 1 : 0.18, transition: 'opacity 0.3s' }}>❤️</span>
          ))}
        </div>
      </header>

      <main style={{ flex: 1, maxWidth: 640, margin: '0 auto', width: '100%', padding: '2rem 1.5rem 2.5rem', display: 'flex', flexDirection: 'column', ...contentStyle }}>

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
          <p style={{ fontSize: '0.94rem', color: '#334155', margin: '0 0 1.2rem', lineHeight: 1.82, whiteSpace: 'pre-line' }}>
            {slide.text}
          </p>
        )}

        {slide.bullets && (
          <ul style={{ margin: '0 0 1.2rem', padding: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            {slide.bullets.map((b, i) => (
              <li key={i} style={{
                fontSize: '0.89rem', color: '#334155', lineHeight: 1.55,
                background: '#f0f9ff', borderRadius: 10,
                padding: '0.55rem 0.9rem',
                borderLeft: '3px solid #0369a1',
              }}>
                {b}
              </li>
            ))}
          </ul>
        )}

        {slide.tip && (
          <div style={{
            background: '#f0f9ff', border: '1.5px solid #bae6fd',
            borderRadius: 12, padding: '0.75rem 1rem',
            marginBottom: '1.2rem', display: 'flex', gap: '0.6rem', alignItems: 'flex-start',
          }}>
            <span style={{ fontSize: '1rem', flexShrink: 0, marginTop: 2 }}>💡</span>
            <p style={{ margin: 0, fontSize: '0.88rem', color: '#0c4a6e', lineHeight: 1.65 }}>{slide.tip}</p>
          </div>
        )}

        {slide.codeParts && (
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
            {feedback === 'correct' ? '✅ Correct! Well done!' : '❌ Not quite - try again!'}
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
                    border: `2px solid ${isSelected ? '#0369a1' : '#e2e8f0'}`,
                    background: isSelected ? '#e0f2fe' : '#fff',
                    color: isSelected ? '#0369a1' : '#1e293b',
                    fontWeight: 700, fontSize: '0.93rem', cursor: 'pointer',
                    boxShadow: isSelected ? '0 0 0 3px rgba(3,105,161,0.15)' : '0 2px 4px rgba(0,0,0,0.06)',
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
              background: 'linear-gradient(135deg,#0369a1,#1d4ed8)',
              color: '#fff', border: 'none', borderRadius: 14,
              fontWeight: 800, fontSize: '1rem', cursor: 'pointer',
              boxShadow: '0 4px 0 #075985, 0 6px 20px rgba(3,105,161,0.3)',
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
              background: selected && !feedback ? 'linear-gradient(135deg,#0369a1,#1d4ed8)' : '#e2e8f0',
              color: selected && !feedback ? '#fff' : '#94a3b8',
              border: 'none', borderRadius: 14,
              fontWeight: 800, fontSize: '1rem',
              cursor: selected && !feedback ? 'pointer' : 'default',
              boxShadow: selected && !feedback ? '0 4px 0 #075985,0 6px 20px rgba(3,105,161,0.3)' : 'none',
              transition: 'all 0.2s ease', letterSpacing: '0.01em', fontFamily: 'inherit',
            }}
            onClick={checkAnswer}
            disabled={!selected || !!feedback}
          >
            Check Answer
          </button>
        )}

        {slide.type === 'complete' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <div style={{
              background: 'linear-gradient(135deg,#e0f2fe,#dbeafe)',
              border: '1.5px solid #bae6fd', borderRadius: 14,
              padding: '1rem 1.2rem', fontSize: '0.87rem', color: '#0c4a6e',
              lineHeight: 1.78, whiteSpace: 'pre-line',
            }}>
              {slide.text}
            </div>
            <button
              style={{
                width: '100%', padding: '0.95rem',
                background: 'linear-gradient(135deg,#059669,#047857)',
                color: '#fff', border: 'none', borderRadius: 14,
                fontWeight: 800, fontSize: '1rem', cursor: 'pointer',
                boxShadow: '0 4px 0 #065f46,0 6px 20px rgba(5,150,105,0.3)',
                letterSpacing: '0.01em', fontFamily: 'inherit',
              }}
              onClick={() => navigate('/courses/cs/intro-to-computer-science')}
            >
              Back to Intro to CS 🎉
            </button>
          </div>
        )}

      </main>
    </div>
  );
}
