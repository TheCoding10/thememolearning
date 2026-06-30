import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

const MAX_HEARTS = 5;

const SLIDES = [
  {
    type: 'theory',
    title: 'Why Design Before Coding? 📐',
    text: 'Jumping straight into writing code is one of the most common and costly beginner mistakes. Professional programmers spend significant time planning before touching the keyboard - because fixing a design mistake on paper takes minutes, while fixing the same mistake in 500 lines of running code can take days.\n\nProgram design is the process of thinking through what your program needs to do, how to break the problem apart, and what the steps are - before writing a single line of code.',
    bullets: [
      '📉 A bug found in design costs ~1x to fix',
      '📈 The same bug found after coding costs ~10–100x more',
      '🗺️ Design gives you a map before you start the journey',
      '🧩 Forces you to understand the problem fully before solving it',
      '👥 Makes collaboration possible - others can read your plan',
    ],
    tip: '"Always design on paper first. Paper is cheap. Runtime errors are not." - a piece of advice every experienced developer eventually learns the hard way.',
    code: '# Without design - common result:\ndef do_stuff(data):\n    # 200 lines of tangled logic...\n    # Hard to read, debug, or change\n    pass\n\n# With design - each piece is clear:\ndef validate_input(data): pass\ndef process_data(data):   pass\ndef format_output(result): pass\n\n# Design reveals the structure before code exists',
  },
  {
    type: 'theory',
    title: 'What is an Algorithm? 🗺️',
    text: 'An algorithm is a finite, ordered sequence of unambiguous steps that solves a specific problem or accomplishes a task. Every program you write is an implementation of one or more algorithms.\n\nAlgorithms exist everywhere - not just in computers. A recipe, GPS directions, and a morning routine are all algorithms.',
    bullets: [
      '📋 Finite - it must eventually stop',
      '🎯 Unambiguous - every step has exactly one clear meaning',
      '📥 Input - takes zero or more inputs',
      '📤 Output - produces at least one output',
      '✅ Effective - every step is simple enough to actually carry out',
    ],
    tip: 'An algorithm is language-independent. The same algorithm for sorting a list can be written in Python, Java, C++, or described in plain English. The language is just the tool for expressing the algorithm - the logic is universal.',
    code: '# Algorithm: find the largest number in a list\n# 1. Start with the first number as the current best\n# 2. Look at each remaining number one at a time\n# 3. If it is larger than the current best, it becomes the new best\n# 4. After examining all numbers, the current best is the answer\n\n# Same algorithm in Python:\ndef find_max(numbers):\n    best = numbers[0]\n    for n in numbers[1:]:\n        if n > best:\n            best = n\n    return best\n\nprint(find_max([3, 9, 1, 7, 4]))  # 9',
  },
  {
    type: 'theory',
    title: 'What is Pseudocode? 📝',
    text: 'Pseudocode is an informal, human-readable description of an algorithm. It uses plain English mixed with programming-like structure - keywords, indentation, and logic - but it\'s not tied to any real language and has no strict syntax rules.\n\nThe purpose is to think through your logic clearly before committing to a language\'s specific rules. You can focus entirely on WHAT the program does, not HOW to express it in Python.',
    bullets: [
      '📖 Readable by anyone - no coding experience needed to understand it',
      '🔓 No syntax rules - it won\'t "crash"',
      '🌍 Language-independent - translates to any programming language',
      '🔗 Bridge between problem description and actual code',
      '📝 Used in interviews, textbooks, design documents, and whiteboards',
    ],
    tip: 'There is no single "correct" pseudocode style - different textbooks, courses, and companies use different conventions. What matters is that it is clear, unambiguous, and captures the full logic of your algorithm.',
    code: '# Problem: Check if a number is even or odd\n\n# Pseudocode:\n# INPUT number\n# IF number MOD 2 = 0 THEN\n#     OUTPUT "Even"\n# ELSE\n#     OUTPUT "Odd"\n# ENDIF\n\n# Translated to Python:\nnumber = int(input("Enter a number: "))\nif number % 2 == 0:\n    print("Even")\nelse:\n    print("Odd")',
  },
  {
    type: 'theory',
    title: 'Pseudocode Conventions 📏',
    text: 'Although pseudocode has no enforced rules, following consistent conventions makes it much easier to read and translate into real code. These are the most widely used conventions - you\'ll see variations in different courses and textbooks.',
    bullets: [
      'KEYWORDS in UPPERCASE - SET, IF, THEN, ELSE, ENDIF, FOR, WHILE, DO, ENDWHILE, INPUT, OUTPUT, RETURN',
      'Indentation - show which lines belong inside a block',
      'SET x ← value - assign a value to a variable',
      'INPUT name - read a value from the user',
      'OUTPUT message - display something',
      '← (arrow) for assignment, = for comparison',
    ],
    tip: 'Some styles use ← for assignment (to distinguish from = comparison), others just use =. Some use PRINT instead of OUTPUT. Pick one style and stay consistent within a document - mixing styles makes pseudocode harder to follow.',
    code: '# Common pseudocode keywords and their Python equivalents:\n#\n# SET total ← 0          →  total = 0\n# INPUT name             →  name = input()\n# OUTPUT "Hello"         →  print("Hello")\n# IF x > 0 THEN          →  if x > 0:\n# ELSE                   →  else:\n# ENDIF                  →  (end of indented block)\n# FOR i FROM 1 TO 10     →  for i in range(1, 11):\n# ENDFOR                 →  (end of indented block)\n# WHILE x > 0 DO        →  while x > 0:\n# ENDWHILE               →  (end of indented block)\n# RETURN value           →  return value',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'In pseudocode, which keyword is used to display something to the user?',
    codeParts: ['# To display text in pseudocode you write:\n# ', ' "Hello, World!"\n#\n# This translates to print() in Python'],
    answer: 'OUTPUT',
    tiles: ['OUTPUT', 'PRINT', 'DISPLAY', 'SHOW'],
  },
  {
    type: 'theory',
    title: 'Variables & Assignment in Pseudocode 📦',
    text: 'Variables in pseudocode work exactly like variables in any programming language - they store values. The SET keyword (or ← arrow) is used to assign a value. You can use descriptive names with no restrictions on length or style.',
    bullets: [
      'SET name ← value     - assign value to name',
      'SET count ← count + 1  - increment a counter',
      'SET total ← 0          - initialise before a loop',
      'No type declarations needed - pseudocode is loosely typed',
      'Names should be descriptive: totalPrice, not tp',
    ],
    tip: 'Initialising variables before a loop is a classic source of bugs. Always include SET total ← 0 or SET count ← 0 before any loop that accumulates - it\'s a good habit in both pseudocode and real code.',
    code: '# Pseudocode: calculate total price with tax\n# SET price ← 49.99\n# SET tax_rate ← 0.08\n# SET tax ← price * tax_rate\n# SET total ← price + tax\n# OUTPUT "Total: $" + total\n\n# Translated to Python:\nprice = 49.99\ntax_rate = 0.08\ntax = price * tax_rate\ntotal = price + tax\nprint(f"Total: ${total:.2f}")',
  },
  {
    type: 'theory',
    title: 'Conditionals in Pseudocode ❓',
    text: 'Conditionals in pseudocode express decision-making logic. They use IF/THEN/ELSE/ENDIF. The THEN keyword signals the start of the block that runs when the condition is true, and ENDIF marks where the conditional ends.',
    bullets: [
      'IF condition THEN - opens the true branch',
      'ELSE              - opens the false branch (optional)',
      'ELSE IF condition THEN - additional condition check',
      'ENDIF             - closes the entire if block',
      '⚠️ Always close every block - IF needs ENDIF, FOR needs ENDFOR',
    ],
    tip: 'Writing ENDIF and ENDWHILE explicitly in pseudocode is a habit that pays off when writing real code. Forgetting to close a block (missing a colon or wrong indentation in Python) is a very common syntax error.',
    code: '# Pseudocode: grade classifier\n# INPUT score\n# IF score >= 90 THEN\n#     OUTPUT "A"\n# ELSE IF score >= 80 THEN\n#     OUTPUT "B"\n# ELSE IF score >= 70 THEN\n#     OUTPUT "C"\n# ELSE\n#     OUTPUT "F"\n# ENDIF\n\n# Python:\nscore = int(input("Score: "))\nif score >= 90:\n    print("A")\nelif score >= 80:\n    print("B")\nelif score >= 70:\n    print("C")\nelse:\n    print("F")',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'What keyword closes an IF block in pseudocode?',
    codeParts: ['# IF age >= 18 THEN\n#     OUTPUT "Adult"\n# ELSE\n#     OUTPUT "Minor"\n# ', '\n#\n# Without this closing keyword the block is never terminated'],
    answer: 'ENDIF',
    tiles: ['ENDIF', 'END', 'CLOSE', 'STOP'],
  },
  {
    type: 'theory',
    title: 'Loops in Pseudocode 🔁',
    text: 'Pseudocode has two main loop constructs, mirroring the for/while loops in real languages. FOR loops are used when you know how many iterations are needed. WHILE loops are used when you repeat until a condition changes.',
    bullets: [
      'FOR i FROM start TO end - count-controlled loop',
      'FOR EACH item IN collection - iterate over a list',
      'WHILE condition DO - condition-controlled loop',
      'ENDFOR / ENDWHILE - close each loop block',
      'REPEAT / UNTIL - like while but checks at the end (do-while)',
    ],
    tip: 'The FOR loop in pseudocode is usually inclusive on both ends: FOR i FROM 1 TO 5 means i takes values 1, 2, 3, 4, 5. Python\'s range(1, 6) is equivalent. Watch out for this off-by-one difference when translating.',
    code: '# FOR loop pseudocode:\n# SET total ← 0\n# FOR i FROM 1 TO 10\n#     SET total ← total + i\n# ENDFOR\n# OUTPUT total\n\n# Python:\ntotal = 0\nfor i in range(1, 11):\n    total += i\nprint(total)   # 55\n\n# WHILE loop pseudocode:\n# SET attempts ← 0\n# WHILE attempts < 3 DO\n#     INPUT guess\n#     SET attempts ← attempts + 1\n# ENDWHILE',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'Complete the pseudocode keyword that starts a count-controlled loop.',
    codeParts: ['# Count from 1 to 5:\n# ', ' i FROM 1 TO 5\n#     OUTPUT i\n# ENDFOR'],
    answer: 'FOR',
    tiles: ['FOR', 'LOOP', 'REPEAT', 'WHILE'],
  },
  {
    type: 'theory',
    title: 'Procedures & Functions in Pseudocode 🔧',
    text: 'Pseudocode supports the concept of named sub-routines - reusable blocks of logic. A PROCEDURE performs an action (no return value). A FUNCTION computes and returns a value. Defining them in pseudocode before coding makes it much easier to plan how a program fits together.',
    bullets: [
      'PROCEDURE name(param1, param2) - action, no return value',
      'ENDPROCEDURE - closes the procedure block',
      'FUNCTION name(param) RETURNS type - computes a value',
      'RETURN value - sends a value back from a function',
      'ENDFUNCTION - closes the function block',
      'CALL name(args) - invoke a procedure',
    ],
    tip: 'Planning your functions in pseudocode first reveals how data flows through your program. If a function needs too many parameters or returns too many values, it\'s a sign it\'s doing too much - split it into smaller pieces.',
    code: '# FUNCTION pseudocode:\n# FUNCTION calculate_area(width, height)\n#     SET area ← width * height\n#     RETURN area\n# ENDFUNCTION\n#\n# PROCEDURE print_greeting(name)\n#     OUTPUT "Hello, " + name\n# ENDPROCEDURE\n#\n# Main program:\n# CALL print_greeting("Alice")\n# SET room_area ← calculate_area(5, 4)\n# OUTPUT "Area: " + room_area\n\n# Python:\ndef calculate_area(width, height):\n    return width * height\n\ndef print_greeting(name):\n    print(f"Hello, {name}")\n\nprint_greeting("Alice")\nprint("Area:", calculate_area(5, 4))',
  },
  {
    type: 'theory',
    title: 'Flowcharts - Visual Design 🔷',
    text: 'A flowchart is a visual diagram of an algorithm using standardised shapes connected by arrows. Each shape represents a different type of step. Flowcharts are especially useful for visualising branching logic and loops - the flow of execution is literally drawn as lines and arrows.',
    bullets: [
      '⬭ Oval / Rounded Rectangle - START or END (terminal)',
      '▭ Rectangle - PROCESS (calculation, assignment)',
      '◇ Diamond - DECISION (yes/no question, branch point)',
      '▱ Parallelogram - INPUT or OUTPUT',
      '→ Arrow - shows direction of flow',
      '⭕ Circle - CONNECTOR (jump to elsewhere on the diagram)',
    ],
    tip: 'Flowcharts become unwieldy for complex programs. They\'re most useful for visualising a small algorithm (5–20 steps) or explaining logic to a non-technical audience. For larger programs, pseudocode or structure diagrams are more practical.',
    code: '# Flowchart for: is a number positive, negative, or zero?\n#\n#        [START]\n#           ↓\n#     [INPUT number]\n#           ↓\n#    ◇ number > 0? ◇ ──Yes──→ [OUTPUT "Positive"]\n#           ↓ No                        ↓\n#    ◇ number < 0? ◇ ──Yes──→ [OUTPUT "Negative"]\n#           ↓ No                        ↓\n#   [OUTPUT "Zero"]                     ↓\n#           ↓ ←──────────────────────────\n#         [END]',
  },
  {
    type: 'theory',
    title: 'Decomposition - Divide & Conquer 🧩',
    text: 'Decomposition is the process of breaking a large, complex problem into smaller, simpler sub-problems that are easier to understand, design, and implement independently. It is the single most important design skill in programming.\n\nEach sub-problem becomes a function or module. You solve each piece in isolation, then assemble them into the full solution.',
    bullets: [
      '🔪 Split the problem until each piece is simple enough to code directly',
      '📦 Each piece does ONE thing and does it well',
      '🔗 Pieces communicate through well-defined inputs and outputs',
      '🧪 Each piece can be tested independently',
      '♻️ Pieces can be reused in other programs',
    ],
    tip: 'A good rule of thumb: if you can\'t describe a function in one sentence, it\'s doing too much. Split it. Functions that are 5–15 lines long are almost always better than functions that are 50–200 lines.',
    code: '# Problem: process a student\'s exam results\n# Without decomposition - one giant block (hard to manage)\n\n# With decomposition - clear sub-problems:\n#\n# 1. GET_SCORES()       - collect the marks\n# 2. CALCULATE_AVERAGE(scores) - compute the mean\n# 3. ASSIGN_GRADE(average)     - determine A/B/C/F\n# 4. DISPLAY_REPORT(name, avg, grade) - format output\n#\n# Main:\n# scores = GET_SCORES()\n# avg    = CALCULATE_AVERAGE(scores)\n# grade  = ASSIGN_GRADE(avg)\n# DISPLAY_REPORT("Alice", avg, grade)',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'Breaking a large problem into smaller, manageable sub-problems is called _____.',
    codeParts: ['# The design technique of splitting a problem into smaller pieces:\n# ', '\n#\n# Each sub-problem becomes a function or module.'],
    answer: 'decomposition',
    tiles: ['decomposition', 'abstraction', 'iteration', 'refactoring'],
  },
  {
    type: 'theory',
    title: 'Top-Down Design 🏔️',
    text: 'Top-down design (also called stepwise refinement) starts with the big picture and progressively breaks it into finer detail. You begin with a single high-level statement of the problem, then expand each step into sub-steps, then expand those, until every step is a single line of code.\n\nThis produces a natural hierarchy - the program structure mirrors the problem structure.',
    bullets: [
      'Level 1: one sentence - "Process student results"',
      'Level 2: 3–5 steps - "get input → calculate → display"',
      'Level 3: 10–20 steps - each step expanded in detail',
      'Level N: single statements - ready to code directly',
      '📐 Each level is more specific than the one above it',
    ],
    tip: 'Top-down design naturally produces modular code. Each Level-2 step becomes a function; each Level-3 step becomes the body of that function. The hierarchy in your design maps directly to the call structure of your code.',
    code: '# Top-down for a simple ATM withdrawal:\n#\n# Level 1:\n#   Process withdrawal\n#\n# Level 2:\n#   1. Authenticate user\n#   2. Get withdrawal amount\n#   3. Validate amount\n#   4. Dispense cash and update balance\n#\n# Level 3 (step 3 expanded):\n#   3.1 IF amount > balance THEN error\n#   3.2 IF amount <= 0 THEN error\n#   3.3 IF amount MOD 20 ≠ 0 THEN error  (bills)\n#   3.4 RETURN valid',
  },
  {
    type: 'theory',
    title: 'Problem → Pseudocode → Code 🔄',
    text: 'The full design workflow takes a written problem statement and transforms it into running code through a series of refinement steps. Each step makes the solution more concrete without losing the big picture.\n\nThis is not a rigid waterfall - you iterate. Discovering a flaw at step 3 sends you back to step 2. That\'s normal and expected.',
    bullets: [
      '1️⃣ Understand - read the problem; identify inputs, outputs, constraints',
      '2️⃣ Decompose - identify the sub-problems',
      '3️⃣ Design - write pseudocode for each sub-problem',
      '4️⃣ Trace - manually walk through pseudocode with sample data',
      '5️⃣ Translate - convert pseudocode to real code line-by-line',
      '6️⃣ Test - run the code; compare results to your trace',
    ],
    tip: 'Step 4 (tracing) is skipped most often and regretted most often. A 5-minute manual trace with pencil and paper catches 80% of logic errors before you write a single line of code. Always trace first.',
    code: '# Problem: "Find the sum of all even numbers from 1 to N"\n#\n# Step 1 - Inputs: N   Outputs: sum of even numbers\n#\n# Step 2 - Sub-problems: loop through numbers, filter evens, add\n#\n# Step 3 - Pseudocode:\n# FUNCTION sum_evens(n)\n#   SET total ← 0\n#   FOR i FROM 1 TO n\n#     IF i MOD 2 = 0 THEN\n#       SET total ← total + i\n#     ENDIF\n#   ENDFOR\n#   RETURN total\n# ENDFUNCTION\n\n# Step 5 - Python code:\ndef sum_evens(n):\n    total = 0\n    for i in range(1, n + 1):\n        if i % 2 == 0:\n            total += i\n    return total\n\nprint(sum_evens(10))   # 30  (2+4+6+8+10)',
  },
  {
    type: 'theory',
    title: 'Trace Tables - Testing Your Design 📊',
    text: 'A trace table is a hand-drawn table that simulates running your pseudocode with a specific input. You create a column for each variable and each row represents one step of execution. Tracing reveals logic errors before any code is written.\n\nThis is called "desk checking" - checking your algorithm at your desk, with paper, before running it on a computer.',
    bullets: [
      'Columns: one per variable + one for OUTPUT',
      'Rows: one per step (or per loop iteration)',
      'Fill in each cell as the variable changes',
      '🔍 Compare final values to expected output',
      '✅ If trace matches expected → pseudocode is likely correct',
    ],
    tip: 'Always trace with at least three test cases: a normal case, an edge case (empty list, zero, boundary value), and an invalid/error case. One passing trace proves nothing - you need multiple to build confidence.',
    code: '# Trace table for: sum_evens(6)\n#\n# Step          | i  | total | condition\n# --------------|----+-------+-----------\n# SET total ← 0 | -  |   0   |\n# i = 1         | 1  |   0   | 1%2=1 (skip)\n# i = 2         | 2  |   2   | 2%2=0 (add)\n# i = 3         | 3  |   2   | 3%2=1 (skip)\n# i = 4         | 4  |   6   | 4%2=0 (add)\n# i = 5         | 5  |   6   | 5%2=1 (skip)\n# i = 6         | 6  |  12   | 6%2=0 (add)\n# RETURN 12\n#\n# Expected: 2+4+6 = 12 ✅',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'Manually simulating pseudocode with a table to find logic errors is called _____ checking.',
    codeParts: ['# Manually walking through an algorithm on paper\n# by filling in a table of variable values is called:\n# ', ' checking\n#\n# It catches logic errors before you write any real code.'],
    answer: 'desk',
    tiles: ['desk', 'table', 'trace', 'manual'],
  },
  {
    type: 'theory',
    title: 'Common Algorithm Patterns 🧰',
    text: 'Many programs are built from the same recurring patterns. Recognising these patterns means you don\'t have to design from scratch - you just plug in the right template.\n\nLearning to spot which pattern a problem needs is one of the fastest ways to become a better programmer.',
    bullets: [
      '➕ Accumulator - SET total ← 0, add each item in a loop',
      '🔍 Linear search - check each item until you find the target',
      '📊 Count occurrences - increment a counter when condition is met',
      '🏆 Find min/max - track best seen so far as you iterate',
      '🚩 Flag pattern - SET found ← FALSE, flip to TRUE when found',
      '🔄 Swap - need a temp variable: temp←a, a←b, b←temp',
    ],
    tip: 'The accumulator pattern is the foundation of most data processing: initialise to 0 (or []), loop through data, update. Once you can write this in your sleep you can solve sum, average, count, product, and many more problems instantly.',
    code: '# Accumulator: sum all positive numbers\n# SET total ← 0\n# FOR EACH n IN numbers\n#     IF n > 0 THEN\n#         SET total ← total + n\n#     ENDIF\n# ENDFOR\n\n# Flag: check if any item passes a test\n# SET found ← FALSE\n# FOR EACH item IN items\n#     IF item = target THEN\n#         SET found ← TRUE\n#     ENDIF\n# ENDFOR\n\n# Min/max: find smallest\n# SET best ← first item\n# FOR EACH item IN items\n#     IF item < best THEN\n#         SET best ← item\n#     ENDIF\n# ENDFOR',
  },
  {
    type: 'theory',
    title: 'Good Design Principles 🏗️',
    text: 'Beyond just writing pseudocode, good program design follows principles that make code easier to read, maintain, test, and extend. These are universal - they apply whether you\'re designing pseudocode, writing Python, or building a full application.',
    bullets: [
      '🚫 DRY - Don\'t Repeat Yourself. If logic appears twice, make it a function.',
      '🎯 SRP - Single Responsibility. Each function does ONE thing.',
      '📖 Clarity over cleverness - readable beats "smart" every time.',
      '🔢 Magic numbers - name your constants: MAX_SCORE = 100, not 100.',
      '📏 Small functions - if a function is over 20 lines, consider splitting it.',
      '📝 Naming - good names remove the need for most comments.',
    ],
    tip: '"Programs must be written for people to read, and only incidentally for machines to execute." - Abelson & Sussman, Structure and Interpretation of Computer Programs. A program that runs but nobody can understand is a liability, not an asset.',
    code: '# ❌ Violates DRY - same logic repeated\ndef area_of_room1(): return 5 * 4\ndef area_of_room2(): return 3 * 6\n\n# ✅ DRY - one function, different arguments\ndef area(w, h): return w * h\n\n# ❌ Magic numbers\nif score >= 50:    # What does 50 mean?\n    pass\n\n# ✅ Named constant\nPASS_MARK = 50\nif score >= PASS_MARK:   # Clear!\n    pass\n\n# ❌ Unclear name\ndef f(x, y): return x * y / 2\n\n# ✅ Self-documenting name\ndef triangle_area(base, height): return base * height / 2',
  },
  {
    type: 'complete',
    title: 'Lesson Complete! 🎉',
    text: 'Brilliant work! You now have a professional understanding of program design and pseudocode.\n\n✅ Why design first - errors caught in design cost far less to fix\n✅ Algorithm - finite, unambiguous, effective sequence of steps\n✅ Pseudocode - informal, language-independent algorithm description\n✅ Conventions - SET ←, IF/THEN/ENDIF, FOR/ENDFOR, WHILE/ENDWHILE\n✅ Variables - SET name ← value; initialise before loops\n✅ Conditionals - IF / ELSE IF / ELSE / ENDIF\n✅ Loops - FOR i FROM start TO end, WHILE condition DO\n✅ Procedures & Functions - PROCEDURE (action) vs FUNCTION (returns)\n✅ Flowcharts - oval, rectangle, diamond, parallelogram\n✅ Decomposition - split big problems into small, focused pieces\n✅ Top-down design - refine from high-level to line-level detail\n✅ Workflow - understand → decompose → design → trace → code → test\n✅ Trace tables - desk-check pseudocode with sample data before coding\n✅ Algorithm patterns - accumulator, search, flag, min/max, swap\n✅ Design principles - DRY, SRP, named constants, small functions',
    code: '# Full design workflow - quick example\n# Problem: "Find all words longer than 4 characters in a sentence"\n#\n# Pseudocode:\n# FUNCTION long_words(sentence)\n#   SET words ← SPLIT sentence BY " "\n#   SET result ← empty list\n#   FOR EACH word IN words\n#     IF LENGTH(word) > 4 THEN\n#       APPEND word TO result\n#     ENDIF\n#   ENDFOR\n#   RETURN result\n# ENDFUNCTION\n\n# Python (direct translation):\ndef long_words(sentence):\n    words = sentence.split()\n    result = [word for word in words if len(word) > 4]\n    return result\n\nprint(long_words("The quick brown fox jumps over the lazy dog"))\n# [\'quick\', \'brown\', \'jumps\']',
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
          minWidth: 90, padding: '1px 10px',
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
          if (isComment) {
            const isPseudo = /^\# (SET|INPUT|OUTPUT|IF|ELSE|ENDIF|FOR|ENDFOR|WHILE|ENDWHILE|FUNCTION|PROCEDURE|ENDFUNCTION|ENDPROCEDURE|RETURN|CALL|APPEND|THEN|DO|REPEAT|UNTIL)\b/.test(line)
              || /^\# (Level|Step|Problem|Pseudocode|Flowchart|Top-down|Trace|Main|Inputs|Outputs|Sub-problems|Columns|Rows)/.test(line)
              || /^\#\s+(SET|INPUT|OUTPUT|IF|ELSE|ENDIF|FOR|ENDFOR|WHILE|ENDWHILE|FUNCTION|PROCEDURE|ENDFUNCTION|ENDPROCEDURE|RETURN|CALL)\b/.test(line)
              || /←/.test(line);
            return (
              <div key={i} style={{ color: isPseudo ? '#e5c07b' : '#6a737d', fontStyle: 'italic' }}>{line}</div>
            );
          }
          const tokens = line.split(/(f"[^"]*"|f'[^']*'|\"[^"]*\"|'[^']*'|print|input|len|type|int|float|str|bool|range|list|split|append|def|return|if|elif|else|for|while|and|or|not|in|True|False|None|pass|\b\d+\.?\d*\b)/g);
          return (
            <div key={i}>
              {tokens.map((tok, j) => {
                if (/^f["']/.test(tok)) return <span key={j} style={{ color: '#98c379' }}>{tok}</span>;
                if (/^\"[^"]*\"$|^'[^']*'$/.test(tok)) return <span key={j} style={{ color: '#98c379' }}>{tok}</span>;
                if (/^(print|input|len|type|int|float|str|bool|range|list|split|append)$/.test(tok)) return <span key={j} style={{ color: '#61afef' }}>{tok}</span>;
                if (/^(def|return|if|elif|else|for|while|and|or|not|in|pass)$/.test(tok)) return <span key={j} style={{ color: '#c792ea' }}>{tok}</span>;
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

export default function CSIntroProgDesignLessonPage() {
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
                    fontWeight: 700, fontSize: '0.9rem',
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
              localStorage.setItem('intro_prog_design_done', '1');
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
