import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

const MAX_HEARTS = 5;

const SLIDES = [
  {
    type: 'theory',
    title: 'What Is Control Flow? 🔀',
    text: 'By default, a computer executes a program\'s instructions one line at a time, from top to bottom - this is called sequential execution. Control flow is every mechanism that changes that default order.\n\nWithout control flow, programs could only do exactly the same thing every time they ran. Control flow gives programs the ability to:\n• Make decisions - do different things based on conditions\n• Repeat actions - loop over data or retry until success\n• Handle errors - gracefully respond to unexpected situations\n• Skip ahead - jump past irrelevant code\n\nThe three fundamental types of control flow:\n1. SELECTION (Branching) - execute different code paths based on a condition\n   if/elif/else, match/case, ternary expressions\n2. ITERATION (Looping) - repeat a block of code multiple times\n   for loops, while loops, list comprehensions\n3. EXCEPTION HANDLING - redirect flow when an error occurs\n   try/except/finally, raise\n\nControl flow is so fundamental that every programming language ever created provides all three. The syntax differs - Python uses indentation where Java uses curly braces - but the underlying concepts are universal.',
    bullets: [
      '📋 Sequential: line 1 → line 2 → line 3. Control flow breaks this default order.',
      '🔀 Selection: "if it rains, take an umbrella; otherwise, wear sunglasses"',
      '🔄 Iteration: "stir the soup 20 times" or "stir until it boils"',
      '🛡️  Exception handling: "try to open the file; if it doesn\'t exist, show an error"',
    ],
    tip: 'Every program you have ever used is a web of control flow. A login screen: if credentials match → go to dashboard, else → show error. A video player: while playing → decode next frame. A download: try to fetch file → if network error → retry. Understanding control flow is understanding how programs think.',
  },
  {
    type: 'theory',
    title: 'Boolean Conditions - The Gate of All Control Flow 🚦',
    text: 'Every selection and iteration statement depends on a condition - an expression that evaluates to True or False. Mastering conditions is mastering control flow.\n\nSimple conditions (comparison expressions):\n  age >= 18\n  name == "Alice"\n  temperature < 0\n  score != previous_score\n\nCompound conditions (logical operators):\n  age >= 18 and has_id           # AND: both must be True\n  is_weekend or is_holiday       # OR: at least one True\n  not is_banned                  # NOT: flip the truth value\n\nChained comparisons (Python only):\n  0 <= score <= 100              # True if score is between 0 and 100\n  a < b < c                      # True if b is strictly between a and c\n\nTruthy and falsy values - any expression can be a condition:\n  Falsy: False, None, 0, 0.0, "", [], {}, set(), ()\n  Truthy: everything else\n\n  if items:              # True if list is not empty\n  if username:           # True if string is not empty\n  if connection:         # True if connection object exists\n\nPrecedence in conditions:\n  not  >  and  >  or\n  not a and b or c  =  ((not a) and b) or c\n  Use parentheses to make compound conditions unambiguous.',
    bullets: [
      '🔢 Any expression is a valid condition - Python checks its truthiness automatically',
      '⚡ Short-circuit: False and x → x is NEVER evaluated; True or x → x NEVER evaluated',
      '🔗 Python chaining: 1 < x < 10 is syntactic sugar for (1 < x) and (x < 10)',
      '⚠️  Common bug: if x = 5 is a SyntaxError in Python (use == not = in conditions)',
    ],
    tip: 'Short-circuit evaluation is a safety feature, not just an optimization. "if user is not None and user.is_admin" is safe - if user is None, the second part is never evaluated, preventing an AttributeError. Writing it as "if user.is_admin and user is not None" would crash when user is None. Order matters in compound conditions.',
  },
  {
    type: 'theory',
    title: 'if / elif / else - The Fundamental Conditional 🌿',
    text: 'The if statement is the most basic form of selection. It executes a block of code only when a condition is True.\n\nSyntax and structure:\n  if condition:\n      # runs when condition is True\n  elif another_condition:\n      # runs when first is False AND this is True\n  else:\n      # runs when ALL conditions above are False\n\nFull example:\n  def classify_score(score):\n      if score >= 90:\n          return "A"\n      elif score >= 80:\n          return "B"\n      elif score >= 70:\n          return "C"\n      elif score >= 60:\n          return "D"\n      else:\n          return "F"\n\nKey rules:\n• Exactly ONE branch executes - as soon as a condition is True, the rest are skipped\n• elif and else are optional - a bare if is valid\n• You can have as many elif branches as needed (0 to unlimited)\n• Conditions are checked in order - first True wins\n• The else branch has NO condition - it is the default fallback\n\nImplication of order:\n  if score >= 60:    # this would match A, B, C, D, AND F scores >= 60\n      return "Pass"  # ORDER MATTERS - put most specific condition first',
    bullets: [
      '🏆 Only ONE branch ever runs - the first whose condition is True',
      '📐 Python uses indentation (4 spaces) to define the block - no curly braces',
      '⚠️  elif is NOT the same as multiple ifs - multiple ifs all get checked independently',
      '🔢 elif saves time: once matched, remaining elifs are skipped entirely',
    ],
    tip: 'A chain of if/elif/else is different from a chain of plain if statements. With elif, as soon as one branch runs, all the rest are skipped. With separate if statements, every condition is checked every time. Use elif when conditions are mutually exclusive. Use separate ifs when multiple conditions can all be true simultaneously.',
  },
  {
    type: 'theory',
    title: 'Nested Conditionals and the Pyramid of Doom ⚠️',
    text: 'Conditionals can be nested - an if block can contain another if block inside it. But deep nesting quickly becomes unreadable.\n\nLegitimate nested conditional:\n  if has_ticket:\n      if age >= 18:\n          print("Welcome to the show")\n      else:\n          print("Must be 18+ to attend")\n  else:\n      print("No ticket - cannot enter")\n\nThe Pyramid of Doom - deeply nested code:\n  if user:\n      if user.is_active:\n          if user.has_permission:\n              if not user.is_banned:\n                  if request.is_valid:\n                      process(request)   # actual work buried 5 levels deep!\n\nProblems with deep nesting:\n• Hard to read - must track which else belongs to which if\n• Hard to test - many code paths to cover\n• Easy to introduce bugs - small indentation error changes meaning\n\nFlatten with early returns (guard clauses):\n  def process_user_request(user, request):\n      if not user:             return "No user"\n      if not user.is_active:   return "Inactive"\n      if not user.has_permission: return "No permission"\n      if user.is_banned:       return "Banned"\n      if not request.is_valid: return "Invalid request"\n      process(request)         # clean - no nesting!',
    bullets: [
      '📏 Rule of thumb: more than 2 levels of nesting is a sign to refactor',
      '🔄 Early return (guard clause) pattern: check failure conditions upfront and return',
      '🧩 Extract nested blocks into helper functions with descriptive names',
      '🏗️  Flat code is easier to read, test, and maintain than deeply nested code',
    ],
    tip: 'The early return / guard clause pattern is one of the most effective refactoring tools. Instead of "if valid: do everything", write "if not valid: return early". This keeps the happy path (main logic) at the outermost level, unindented and easy to read. Senior programmers write flat code; beginners write pyramids.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'In an if/elif/else chain, only __________ branch ever executes - the first one whose condition evaluates to True.',
    codeParts: ['def grade(score):\n    if score >= 90:    return "A"   # checked first\n    elif score >= 80:  return "B"   # only if above is False\n    elif score >= 70:  return "C"\n    else:              return "F"\n\n# Only __________ branch runs per call\nbranches_that_run = "', '"\nprint(grade(85))  # "B" - only the elif score>=80 branch ran'],
    answer: 'one',
    tiles: ['one', 'all', 'two', 'every'],
  },
  {
    type: 'theory',
    title: 'The Ternary Expression - Inline Conditionals ❓',
    text: 'A ternary expression (conditional expression) is a compact one-line if/else that produces a value. It is an expression, not a statement - it can be used anywhere a value is expected.\n\nPython syntax:\n  value_if_true  if  condition  else  value_if_false\n\nExamples:\n  status = "adult" if age >= 18 else "minor"\n  label  = "even"  if n % 2 == 0 else "odd"\n  result = x if x > y else y          # manual max\n  safe   = value if value is not None else 0\n\nUsed inside other expressions:\n  print("Pass" if score >= 50 else "Fail")\n  items = [x * 2 if x > 0 else 0 for x in data]  # in list comprehension\n  name = user.name if user else "Guest"            # in function argument\n\nOther languages:\n  JavaScript/Java/C:  condition ? value_if_true : value_if_false\n  age >= 18 ? "adult" : "minor"\n\nNested ternary - use with extreme caution:\n  grade = "A" if s>=90 else "B" if s>=80 else "C" if s>=70 else "F"\n  # Technically works but is very hard to read - use if/elif instead\n\nWhen to use ternary vs if/elif:\n  ✅ Ternary: simple two-way selection of a value, fits on one line clearly\n  ❌ Ternary: complex conditions, side effects, more than two options',
    bullets: [
      '📝 Python reads naturally: "status = \'adult\' if age >= 18 else \'minor\'"',
      '⚠️  Nested ternaries are almost always harder to read than if/elif - avoid them',
      '💡 Ternary is an EXPRESSION (produces a value); if is a STATEMENT (controls flow)',
      '🔄 JavaScript: condition ? a : b - the original ternary, used in C, Java, JavaScript',
    ],
    tip: 'A useful ternary pattern: value = expensive_default if cache is None else cache. This defers the expensive computation to only when it is needed. Another: display_name = user.display_name or user.username or user.email - the "or" chain as cascading fallbacks for the first truthy value.',
  },
  {
    type: 'theory',
    title: 'match / case - Structural Pattern Matching 🎯',
    text: 'Python 3.10 introduced match/case - a powerful structural pattern matching construct. It is far more expressive than a simple switch statement.\n\nBasic value matching:\n  def http_status(code):\n      match code:\n          case 200: return "OK"\n          case 404: return "Not Found"\n          case 500: return "Server Error"\n          case _:   return "Unknown"   # _ is the wildcard / default\n\nMatching with OR patterns:\n  match command:\n      case "quit" | "exit" | "q":  print("Goodbye")\n      case "help" | "?":           print("Commands: ...")\n\nMatching sequences (lists/tuples):\n  match point:\n      case (0, 0):          print("Origin")\n      case (0, y):          print(f"On Y-axis at {y}")\n      case (x, 0):          print(f"On X-axis at {x}")\n      case (x, y):          print(f"Point at ({x},{y})")\n\nMatching with guards (added conditions):\n  match score:\n      case n if n >= 90:   return "A"\n      case n if n >= 80:   return "B"\n      case _:              return "C or below"\n\nMatching class instances (structural):\n  match shape:\n      case Circle(radius=r):          area = PI * r**2\n      case Rectangle(w=w, h=h):       area = w * h\n      case Triangle(base=b, height=h): area = b*h/2',
    bullets: [
      '🆕 match/case was added in Python 3.10 (2021) - requires Python 3.10+',
      '🃏 _ (underscore) is the wildcard pattern - matches everything like else',
      '🔗 | in patterns means OR: case "yes" | "y" matches either',
      '🏗️  Structural matching: matches based on the SHAPE and content of objects',
    ],
    tip: 'match/case in Python is not like switch in C/Java. Python\'s match performs structural pattern matching - it can destructure lists, tuples, and objects and bind their parts to names in one step. It also doesn\'t "fall through" between cases (no need for break). It is inspired by pattern matching in Rust, Haskell, and Scala.',
  },
  {
    type: 'theory',
    title: 'while Loops - Condition-Controlled Iteration 🔄',
    text: 'A while loop repeats a block of code as long as a condition remains True. It is used when you don\'t know in advance how many iterations are needed.\n\nSyntax:\n  while condition:\n      # body - runs repeatedly while condition is True\n\nSimple countdown:\n  count = 5\n  while count > 0:\n      print(count)\n      count -= 1       # MUST update - or infinite loop!\n  print("Blastoff!")\n\nInput validation loop:\n  while True:          # deliberate infinite loop\n      age = int(input("Enter your age: "))\n      if 0 <= age <= 120:\n          break        # valid input - exit the loop\n      print("Please enter a valid age (0–120)")\n\nSearching with while:\n  index = 0\n  while index < len(data) and data[index] != target:\n      index += 1\n  found = index < len(data)   # True if we didn\'t exhaust the list\n\nLoop invariants - a key concept:\nA loop invariant is a condition that is True before the loop starts, maintained after every iteration, and still True when the loop ends. Proving an invariant proves the loop is correct.\n\nCommon while loop patterns:\n• Sentinel: loop until a special "sentinel" value is encountered\n• Count-controlled: while count < n - iterate a fixed number of times\n• Event-controlled: while not done - iterate until an event occurs\n• Retry: while attempts < max_retries - retry on failure',
    bullets: [
      '⚠️  Infinite loop: forgetting to update the condition variable runs forever',
      '🔁 while True + break is the standard pattern for "loop until valid input"',
      '📐 A for loop can always be rewritten as a while loop (but not always vice versa)',
      '🔬 Loop invariants: the formal proof technique that guarantees loop correctness',
    ],
    tip: 'The while True: / break pattern is intentional and idiomatic for input validation, game loops, and server event loops. A web server\'s core is literally: while True: request = accept_connection(); handle(request). The break exit makes the loop\'s exit condition explicit and readable, unlike a complex while condition that must be evaluated mentally.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'A while loop that runs forever until a break statement exits it uses the condition __________.',
    codeParts: ['# Retry loop - runs until success or max attempts\nattempts = 0\nmax_attempts = 3\n\nwhile ', ':\n    result = try_connect()\n    if result.success:\n        break\n    attempts += 1\n    if attempts >= max_attempts:\n        raise ConnectionError("Failed after 3 attempts")'],
    answer: 'True',
    tiles: ['True', 'False', '1 == 1', 'not False'],
  },
  {
    type: 'theory',
    title: 'for Loops - Sequence Iteration 🔁',
    text: 'A for loop iterates over the items in any iterable - a sequence (list, tuple, string), a range, a file, or any object that produces values one by one.\n\nIterating over sequences:\n  for fruit in ["apple", "banana", "cherry"]:\n      print(fruit)          # prints each fruit\n\n  for char in "Python":\n      print(char)           # prints P, y, t, h, o, n\n\nrange() - generate sequences of numbers:\n  range(n)        → 0, 1, 2, ..., n-1\n  range(a, b)     → a, a+1, ..., b-1\n  range(a, b, s)  → a, a+s, a+2s, ... (step s)\n  range(10, 0, -1)→ 10, 9, 8, ..., 1 (countdown)\n\nenumerate() - index AND value together:\n  for i, name in enumerate(["Alice","Bob","Carol"]):\n      print(f"{i}: {name}")    # 0:Alice, 1:Bob, 2:Carol\n  for i, name in enumerate(names, start=1):\n      print(f"{i}. {name}")    # 1-based numbering\n\nzip() - iterate multiple sequences in parallel:\n  names  = ["Alice", "Bob", "Carol"]\n  scores = [95, 87, 92]\n  for name, score in zip(names, scores):\n      print(f"{name}: {score}")  # Alice:95, Bob:87, Carol:92\n\nreversed() and sorted():\n  for item in reversed(my_list):  # iterate in reverse\n  for item in sorted(my_list):    # iterate in sorted order',
    bullets: [
      '🔢 range(10) produces 0–9. range(1,11) produces 1–10. range(10) never includes 10.',
      '📋 enumerate() is always preferred over manual index tracking with range(len(x))',
      '🔗 zip() stops at the shortest sequence. zip_longest() from itertools pads with None.',
      '🐍 Any object implementing __iter__ and __next__ is iterable - the iterator protocol',
    ],
    tip: 'Never use range(len(items)) when you only need the values - use "for item in items" directly. Use range(len(items)) only when you need the index. Use enumerate(items) when you need BOTH index and value. Using range(len(items)) when you just need values is considered non-Pythonic and flags you as a beginner.',
  },
  {
    type: 'theory',
    title: 'Loop Control - break, continue, and else 🛑',
    text: 'Three special statements give you fine-grained control over loop execution beyond simple conditions.\n\nbreak - exit the loop immediately:\n  for n in range(100):\n      if n * n > 50:\n          break         # exit as soon as n² > 50\n  print(n)              # prints 8 (8² = 64 > 50)\n\ncontinue - skip to the next iteration:\n  for n in range(10):\n      if n % 2 == 0:\n          continue      # skip even numbers\n      print(n)          # prints 1, 3, 5, 7, 9\n\nelse on loops - runs if loop completed WITHOUT a break:\n  for item in inventory:\n      if item.id == target_id:\n          print("Found!")\n          break\n  else:\n      print("Item not found")  # only runs if break never fired\n\nThis else pattern elegantly replaces the "found flag" anti-pattern:\n  # Anti-pattern (found flag):\n  found = False\n  for item in inventory:\n      if item.id == target_id:\n          found = True\n          break\n  if not found:\n      print("Not found")\n\npass - do nothing (placeholder):\n  for item in data:\n      pass   # valid empty loop - used as a placeholder during development\n  if condition:\n      pass   # TODO: implement this branch later',
    bullets: [
      '🛑 break exits the ENTIRE loop - not just the current iteration',
      '⏭️  continue skips the rest of the current iteration - jumps to the next',
      '✅ for/else and while/else: else runs when loop finishes normally (no break)',
      '📝 pass is syntactically required when a block would otherwise be empty',
    ],
    tip: 'The for/else (and while/else) construct is unique to Python. It answers "did the loop complete without finding what it was looking for?" elegantly. Many Python beginners never learn it and use clunky "found" flag variables instead. Whenever you see a boolean "found = False" before a loop that sets "found = True" on success, it can almost always be replaced with for/else.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'The loop control statement that skips the rest of the current iteration and immediately moves to the next one is __________.',
    codeParts: ['# Print only odd numbers 1-20\nfor n in range(1, 21):\n    if n % 2 == 0:\n        ', '          # skip even numbers - go to next iteration\n    print(n)              # only reached for odd n\n\n# Output: 1, 3, 5, 7, 9, 11, 13, 15, 17, 19'],
    answer: 'continue',
    tiles: ['continue', 'break', 'pass', 'skip'],
  },
  {
    type: 'theory',
    title: 'Nested Loops - Loops Inside Loops 🔲',
    text: 'A nested loop is a loop inside another loop. The inner loop completes all its iterations for every single iteration of the outer loop.\n\nMatrix traversal (2D grid):\n  matrix = [[1,2,3],[4,5,6],[7,8,9]]\n  for row in matrix:\n      for value in row:\n          print(value, end=" ")  # prints all 9 values\n      print()                    # newline after each row\n\nMultiplication table:\n  for i in range(1, 6):\n      for j in range(1, 6):\n          print(f"{i*j:4}", end="")\n      print()\n\nTime complexity - the critical implication:\n  n = len(data)\n  for i in range(n):        # outer: n iterations\n      for j in range(n):    # inner: n iterations each\n          ...               # total: n × n = n² operations → O(n²)\n\nThree levels of nesting → O(n³). This gets expensive fast:\n  n=100:  n²=10,000   - fast\n  n=1000: n²=1,000,000 - acceptable\n  n=10000: n²=100,000,000 - slow (fraction of a second)\n  n=100000: n²=10,000,000,000 - very slow (minutes)\n\nBreaking out of nested loops:\n  for i in range(rows):\n      for j in range(cols):\n          if grid[i][j] == target:\n              found = (i, j)\n              break         # only breaks INNER loop!\n      else:\n          continue          # only runs if inner didn\'t break\n      break                 # breaks OUTER loop if inner broke',
    bullets: [
      '⚠️  break only exits the INNERMOST loop - not all loops at once',
      '🔢 Two nested loops over n elements = O(n²) - three levels = O(n³)',
      '🏗️  The for/else/continue/break pattern is the Pythonic way to break nested loops',
      '🏃 Alternative: extract inner loop into a function and use return to exit both levels',
    ],
    tip: 'In Python, there is no goto or labeled break (like Java has) to break out of multiple loop levels at once. The cleanest solution is to extract the nested loop logic into a function and use return. When you need to exit multiple loops, "refactor into a function" is almost always the right answer.',
  },
  {
    type: 'theory',
    title: 'List Comprehensions - Pythonic Loop Expressions 📋',
    text: 'A list comprehension is a concise, expressive way to create a list from a loop and optional filter - all in a single expression. It is one of Python\'s most distinctive and loved features.\n\nBasic syntax:\n  [expression  for  item  in  iterable]\n  [expression  for  item  in  iterable  if  condition]\n\nExamples:\n  squares  = [x**2 for x in range(10)]\n  # [0, 1, 4, 9, 16, 25, 36, 49, 64, 81]\n\n  evens    = [x for x in range(20) if x % 2 == 0]\n  # [0, 2, 4, 6, 8, 10, 12, 14, 16, 18]\n\n  words    = ["hello", "world", "python"]\n  upper    = [w.upper() for w in words]\n  # ["HELLO", "WORLD", "PYTHON"]\n\n  pairs    = [(x,y) for x in [1,2,3] for y in [1,2,3] if x != y]\n  # all (x,y) pairs where x ≠ y - nested comprehension\n\nComparison with equivalent for loop:\n  # Traditional:\n  result = []\n  for x in range(10):\n      if x % 2 == 0:\n          result.append(x**2)\n\n  # Comprehension:\n  result = [x**2 for x in range(10) if x % 2 == 0]\n\nOther comprehension types:\n  {x**2 for x in range(10)}              # set comprehension\n  {k: v for k, v in pairs}               # dict comprehension\n  (x**2 for x in range(10))             # generator expression (lazy)',
    bullets: [
      '⚡ List comprehensions are ~30% faster than equivalent for + append loops in CPython',
      '📖 Readability rule: if it doesn\'t fit cleanly on one line, use a regular for loop',
      '🔧 Dict comprehension: {word: len(word) for word in words} - build dict in one line',
      '🌀 Set comprehension: {x % 3 for x in range(9)} → {0, 1, 2} - unique remainders',
    ],
    tip: 'Comprehensions execute the "if" filter BEFORE the expression. [expensive(x) for x in data if is_valid(x)] - is_valid(x) is checked first; expensive(x) only runs for valid items. This is more efficient than [x for x in [expensive(y) for y in data] if is_valid(x)] which would compute expensive() for every item before filtering.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'Complete the list comprehension that creates a list of squares of even numbers from 0 to 19.',
    codeParts: ['# List comprehension with filter\n# Traditional loop:\nresult = []\nfor x in range(20):\n    if x % 2 == 0:\n        result.append(x ** 2)\n\n# Comprehension equivalent:\nresult = [x**2 for x in range(20) if x % 2 == ', ']\n# [0, 4, 16, 36, 64, 100, 144, 196, 256, 324]'],
    answer: '0',
    tiles: ['0', '1', '2', 'True'],
  },
  {
    type: 'theory',
    title: 'Generator Expressions - Lazy Evaluation 💤',
    text: 'A generator expression looks like a list comprehension but uses parentheses instead of brackets. The critical difference: it is lazy - it produces values one at a time, on demand, rather than building the entire list in memory at once.\n\nSyntax:\n  (expression for item in iterable if condition)\n\nComparison:\n  list_comp = [x**2 for x in range(1_000_000)]  # creates 1M integers in RAM now\n  gen_expr  = (x**2 for x in range(1_000_000))  # creates nothing yet - lazy\n\nMemory difference:\n  import sys\n  sys.getsizeof([x**2 for x in range(1000)])  → ~8,056 bytes  (stores all 1000 values)\n  sys.getsizeof(x**2 for x in range(1000))    → 208 bytes     (just the generator object)\n\nUsing generators:\n  total = sum(x**2 for x in range(1_000_000)) # sum without building list - O(1) memory\n  first = next(gen)                            # get one value at a time\n  for val in gen: ...                          # iterate like any sequence\n\nPractical use cases:\n  # Process a 10GB log file without loading it all:\n  errors = sum(1 for line in open("huge.log") if "ERROR" in line)\n\n  # Find first match - stops as soon as found:\n  first_even = next(x for x in data if x % 2 == 0)\n\nGenerators are exhausted - once all values are consumed, they are empty:\n  gen = (x for x in range(3))\n  list(gen)  → [0, 1, 2]\n  list(gen)  → []   # already consumed!',
    bullets: [
      '💾 Generator: O(1) memory regardless of input size - only holds current item',
      '🔢 List comprehension: O(n) memory - holds all n results simultaneously',
      '⚡ sum(), min(), max(), any(), all() accept generators directly - no list needed',
      '🔄 Generator objects are iterators - once exhausted, they cannot be reset',
    ],
    tip: 'Use a generator expression when you are immediately passing the result to sum(), min(), max(), any(), all(), or iterating once. Use a list comprehension when you need to: index into the results, iterate multiple times, check len(), or pass to a function that needs a list. The rule: if you immediately consume it once, prefer a generator.',
  },
  {
    type: 'theory',
    title: 'Exception Handling - try / except / else / finally 🛡️',
    text: 'Exceptions are unexpected events that interrupt normal program flow. Exception handling lets you detect and respond to these events gracefully instead of crashing.\n\nFull try/except/else/finally syntax:\n  try:\n      result = int(input("Enter a number: "))\n      quotient = 10 / result\n  except ValueError:\n      print("That\'s not a valid integer!")  # catches int() failure\n  except ZeroDivisionError:\n      print("Cannot divide by zero!")       # catches division by zero\n  except (TypeError, OverflowError) as e:\n      print(f"Unexpected error: {e}")       # multiple exceptions, bind to e\n  else:\n      print(f"Result: {quotient}")          # runs if NO exception occurred\n  finally:\n      print("This ALWAYS runs")             # runs regardless of exception\n\nBuilt-in exception hierarchy (partial):\n  BaseException\n  └── Exception\n      ├── ValueError    - invalid value (int("abc"))\n      ├── TypeError     - wrong type (len(5))\n      ├── KeyError      - dict key not found\n      ├── IndexError    - list index out of range\n      ├── AttributeError- attribute doesn\'t exist\n      ├── ZeroDivisionError\n      ├── FileNotFoundError\n      ├── ImportError\n      └── RuntimeError',
    bullets: [
      '✅ else block: runs only when NO exception was raised - means "success path"',
      '🔒 finally block: ALWAYS runs - used for cleanup (close files, release locks)',
      '⚠️  Never use bare except: - always specify the exception type(s)',
      '🏗️  Catch the most specific exception first; Exception base class last as a fallback',
    ],
    tip: 'The else clause on try blocks is under-used but powerful. It separates "code that might throw" from "code that runs on success." Without else, both go in the try block - but then catching ValueError in the try block might accidentally catch a ValueError from the success-path code, not the risky code. The else block has no such ambiguity.',
  },
  {
    type: 'theory',
    title: 'Raising Exceptions - Signaling Errors 🚨',
    text: 'You can raise exceptions yourself to signal that something has gone wrong. This is how you communicate errors to callers of your functions.\n\nRaising built-in exceptions:\n  def divide(a, b):\n      if b == 0:\n          raise ZeroDivisionError("Divisor cannot be zero")\n      return a / b\n\n  def set_age(age):\n      if not isinstance(age, int):\n          raise TypeError(f"Age must be int, got {type(age).__name__}")\n      if age < 0 or age > 150:\n          raise ValueError(f"Age {age} is out of valid range (0–150)")\n      self.age = age\n\nCreating custom exception classes:\n  class InsufficientFundsError(Exception):\n      def __init__(self, balance, amount):\n          self.balance = balance\n          self.amount  = amount\n          super().__init__(f"Cannot withdraw {amount}: balance is only {balance}")\n\n  def withdraw(self, amount):\n      if amount > self.balance:\n          raise InsufficientFundsError(self.balance, amount)\n\nRe-raising exceptions:\n  try:\n      risky_operation()\n  except SomeError as e:\n      log_error(e)    # do something with the error\n      raise           # re-raise the SAME exception - don\'t swallow it\n\nException chaining:\n  try:\n      connect_to_db()\n  except ConnectionError as e:\n      raise RuntimeError("Service unavailable") from e  # preserves original cause',
    bullets: [
      '📢 raise without arguments re-raises the current exception - preserves traceback',
      '🏗️  Custom exceptions should inherit from Exception (not BaseException directly)',
      '🔗 "raise X from Y" chains exceptions - both appear in the traceback',
      '🧹 raise ValueError("message") - always include a helpful error message',
    ],
    tip: 'The "raise from" syntax is used when you catch one exception and raise a different one. It chains the exceptions so the traceback shows both: "During handling of the above exception, another exception occurred." Without "from", re-raising a different exception hides the original cause, making debugging much harder in production.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'The try/except block section that runs ONLY when no exception was raised - representing the "success path" - is the __________ clause.',
    codeParts: ['try:\n    value = int(user_input)\n    result = 100 / value\nexcept ValueError:\n    print("Not a valid number")\nexcept ZeroDivisionError:\n    print("Cannot be zero")\n', ':\n    print(f"Success! Result = {result}")  # only runs if no exception\nfinally:\n    print("Always runs - cleanup here")'],
    answer: 'else',
    tiles: ['else', 'then', 'success', 'finally'],
  },
  {
    type: 'theory',
    title: 'Context Managers - the with Statement 🗂️',
    text: 'A context manager is an object that manages setup and teardown around a block of code. The with statement guarantees that teardown (cleanup) happens even if an exception occurs.\n\nThe most common use - file handling:\n  # Without context manager (risky):\n  f = open("data.txt", "r")\n  data = f.read()      # if this raises, f.close() is never called!\n  f.close()            # file handle leaked on exception\n\n  # With context manager (safe):\n  with open("data.txt", "r") as f:\n      data = f.read()  # file is GUARANTEED to close when block exits\n  # f is automatically closed here - even if an exception was raised\n\nHow context managers work:\nThe with statement calls __enter__ on entry and __exit__ on exit.\n  with manager as resource:\n      use(resource)\n  # equivalent to:\n  resource = manager.__enter__()\n  try:  use(resource)\n  finally: manager.__exit__(type, value, traceback)\n\nCommon context manager uses:\n  with open(path) as f:                # file I/O\n  with sqlite3.connect(db) as conn:    # database connection\n  with threading.Lock() as lock:       # mutex / thread lock\n  with requests.Session() as session:  # HTTP session\n  with tempfile.TemporaryDirectory():  # temp dir, auto-deleted\n\nCreating your own with contextlib.contextmanager:\n  from contextlib import contextmanager\n  @contextmanager\n  def timer():\n      start = time.time()\n      yield                    # body of the with block runs here\n      print(f"Elapsed: {time.time()-start:.3f}s")',
    bullets: [
      '🔒 with guarantees __exit__ runs - even if an exception crashes the block',
      '📁 File handles not closed = resource leak - with fixes this automatically',
      '🧵 threading.Lock() as context manager: acquires on entry, releases on exit',
      '🏗️  Multiple context managers: with open(a) as f, open(b) as g - both managed',
    ],
    tip: 'Context managers are the Pythonic solution to the "always cleanup" problem. Database connections, file handles, network sockets, and locks must all be released - even when exceptions occur. The with statement is a guarantee, not a hope. Using with for resources is considered mandatory in production Python code.',
  },
  {
    type: 'theory',
    title: 'Short-Circuit Evaluation as Control Flow ⚡',
    text: 'Short-circuit evaluation is not just an optimization - it is a legitimate control flow technique used deliberately in professional Python code.\n\nand short-circuits on False:\n  condition and action()        # action() only runs if condition is True\n  user and user.process()       # process() only called if user is not None\n\nor short-circuits on True:\n  value or default              # default used only if value is falsy\n  cache or expensive_compute()  # compute() only called if cache is empty\n\nReal patterns in production code:\n  # Guard and execute (and):\n  is_admin and send_report()    # only send if is_admin is True\n\n  # Provide a default (or):\n  name = user.name or "Anonymous"\n  port = os.environ.get("PORT") or 8080\n  config = loaded_config or default_config\n\n  # Chained fallbacks:\n  display = user.nickname or user.full_name or user.email or "Unknown"\n\nDifference from if statements:\n  if condition: action()          # explicit, clear, readable\n  condition and action()          # concise but less obvious\n\nWhen to use short-circuit vs if:\n  ✅ Use short-circuit for: simple default values, chained fallbacks, guard expressions\n  ✅ Use if for: multi-line logic, side effects, anything complex\n  ❌ Avoid short-circuit when: the intent isn\'t immediately obvious to a reader',
    bullets: [
      '⚡ and returns first falsy value, or last value: False and x → False, 1 and 2 → 2',
      '⚡ or returns first truthy value, or last value: None or "hi" → "hi", 0 or 0 → 0',
      '🔒 Safe navigation: obj and obj.method() - prevents AttributeError on None',
      '📝 value = a or b is idiomatic Python for "use a if truthy, else b"',
    ],
    tip: '"or" and "and" do NOT return True/False - they return one of their operands. 3 and 5 returns 5 (not True). 0 or 7 returns 7 (not True). This is what makes "name = user.name or \'Anonymous\'" work - it returns the actual value, not a boolean. This behavior is intentional and is part of Python\'s design.',
  },
  {
    type: 'theory',
    title: 'Guard Clauses and Early Returns - Flat Is Better 🏔️',
    text: 'Guard clauses are a refactoring pattern that eliminates deep nesting by handling invalid or edge cases at the top of a function, returning immediately.\n\nThe pyramid of doom (deeply nested, hard to read):\n  def process_payment(user, cart, card):\n      if user is not None:\n          if user.is_active:\n              if not cart.is_empty:\n                  if card.is_valid:\n                      if card.has_sufficient_funds(cart.total):\n                          execute_payment(user, cart, card)\n                          return "Success"\n                      else:\n                          return "Insufficient funds"\n                  else:\n                      return "Invalid card"\n              else:\n                  return "Empty cart"\n          else:\n              return "Inactive user"\n      else:\n          return "No user"\n\nRefactored with guard clauses (flat, readable):\n  def process_payment(user, cart, card):\n      if user is None:                        return "No user"\n      if not user.is_active:                  return "Inactive user"\n      if cart.is_empty:                       return "Empty cart"\n      if not card.is_valid:                   return "Invalid card"\n      if not card.has_sufficient_funds(cart.total): return "Insufficient funds"\n\n      execute_payment(user, cart, card)       # happy path is obvious\n      return "Success"\n\nBenefits:\n• Main logic is at the lowest indentation level - easy to see\n• Each guard clause is self-contained and independently understandable\n• Adding or removing a validation condition doesn\'t restructure the whole function',
    bullets: [
      '📏 "Fail fast" principle: validate inputs at the start, not buried inside logic',
      '🏗️  Guard clauses are how clean code practitioners write modern Python and Go',
      '🧪 Each guard clause is independently testable - one condition, one return',
      '👓 Flat code at indentation level 1 is ~3× more readable than code at level 5',
    ],
    tip: '"Flat is better than nested" is principle #5 of the Zen of Python (import this). The guard clause pattern embodies this directly. In Go, this pattern is mandatory - the language community enforces it in code reviews. In Rust, the ? operator automates early returns for error cases. It is universally recognized as superior to deep nesting.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'The refactoring pattern that eliminates deep nesting by returning early at the top of a function for invalid cases is called a __________ clause.',
    codeParts: ['# Flat code using guard clauses\ndef send_email(user, message):\n    if not user:         return "No user"      # ', ' clause\n    if not user.email:   return "No email"     # ', ' clause\n    if not message:      return "Empty msg"    # ', ' clause\n    actually_send(user.email, message)         # happy path'],
    answer: 'guard',
    tiles: ['guard', 'safety', 'early', 'check'],
  },
  {
    type: 'theory',
    title: 'Control Flow Across Paradigms 🌐',
    text: 'Control flow looks different depending on the programming paradigm. Understanding these differences makes you a more versatile programmer.\n\nImperative (Python, C, Java - explicit control flow):\n  result = []\n  for x in data:\n      if x > 0:\n          result.append(x * 2)\n  Explicit loops and conditions - you describe HOW to compute.\n\nFunctional (Haskell, Python map/filter, JavaScript arrow fns):\n  result = list(map(lambda x: x*2, filter(lambda x: x>0, data)))\n  # OR more Pythonically:\n  result = [x*2 for x in data if x > 0]\n  No explicit loop - describe WHAT to compute. Higher-order functions replace loops.\n\nDeclarative (SQL):\n  SELECT value * 2 FROM data WHERE value > 0\n  No loop, no if - describe the desired result.\n\nEvent-driven (JavaScript, GUI frameworks):\n  button.addEventListener("click", () => {\n      if (input.value) processForm();\n  });\n  Control flow triggered by external events, not linear execution.\n\nControl flow in Python\'s functional tools:\n  filter(predicate, iterable)  → replaces: for x in y if condition\n  map(function, iterable)      → replaces: [f(x) for x in y]\n  any(condition(x) for x in data)   → True if any element matches\n  all(condition(x) for x in data)   → True if all elements match\n  next(x for x in data if cond, default)  → first match or default',
    bullets: [
      '🐍 Python\'s comprehensions blend imperative (for/if) and functional (expression) styles',
      '🎯 any() short-circuits: stops at first True. all() short-circuits: stops at first False.',
      '🔄 next(gen, default) is a functional guard: return first match or a default value',
      '📊 SQL\'s WHERE clause is declarative control flow - no explicit loop needed',
    ],
    tip: 'any() and all() are among the most underused Python built-ins. any(x > 0 for x in data) returns True as soon as it finds a positive number - no need to write a loop with a found flag. all(x > 0 for x in data) returns False as soon as it finds a non-positive number. Both short-circuit and work with generators for O(1) memory.',
  },
  {
    type: 'complete',
    title: 'Lesson Complete! 🎉',
    text: 'Outstanding - you\'ve mastered Control Flow from every angle!\n\n✅ What is control flow - sequential vs selection vs iteration vs exception handling\n✅ Boolean conditions - truthy/falsy; compound conditions; precedence; short-circuit safety\n✅ if / elif / else - single branch executes; order matters; elif vs separate ifs\n✅ Nested conditionals - pyramid of doom; flatten with early returns\n✅ Ternary expression - value_if_true if condition else value_if_false; when to use\n✅ match / case - Python 3.10 structural pattern matching; wildcards; guards; OR patterns\n✅ while loops - condition-controlled; while True + break; loop invariants; sentinel\n✅ for loops - sequence iteration; range(); enumerate(); zip(); reversed(); sorted()\n✅ Loop control - break (exit loop); continue (skip iteration); for/else (ran without break)\n✅ Nested loops - O(n²) complexity; breaking nested loops; for/else/continue pattern\n✅ List comprehensions - [expr for x in iter if cond]; 30% faster than append loops\n✅ Generator expressions - lazy, O(1) memory; when to use vs list comprehension\n✅ try / except / else / finally - full exception handling; exception hierarchy\n✅ Raising exceptions - raise ValueError; custom exception classes; re-raise; chaining\n✅ Context managers - with statement; guaranteed cleanup; files, locks, connections\n✅ Short-circuit as control flow - and/or for guards, defaults, and fallback chains\n✅ Guard clauses - early return pattern; flat code; fail-fast; "flat is better than nested"\n✅ Control flow across paradigms - imperative, functional, declarative, event-driven',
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
              display: 'inline-block', minWidth: 88, padding: '1px 10px',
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

export default function CSControlFlowLessonPage() {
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
