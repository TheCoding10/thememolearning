import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

const MAX_HEARTS = 5;

const SLIDES = [
  {
    type: 'theory',
    title: 'What Is an Algorithm? - A Precise Definition ⚙️',
    text: 'An algorithm is a finite, precisely defined sequence of steps that takes some input and produces some output, solving a specific problem. That sounds simple, but every single word in that definition is load-bearing - and this entire course is built on understanding exactly what each one requires.\n\nThe recipe analogy - a useful, everyday algorithm:\n  A recipe for scrambled eggs takes INPUT (eggs, butter, salt), follows a FINITE sequence of\n  STEPS (crack the eggs, whisk, heat the pan, pour, stir, remove from heat), and produces\n  OUTPUT (scrambled eggs). Anyone following the exact same steps with the exact same inputs\n  gets essentially the same result - that repeatability is precisely what makes it an algorithm,\n  not just a vague idea.\n\nA first, simple algorithm, in pseudocode:\n  ALGORITHM FindMax(list)\n      max ← list[0]\n      FOR each element in list:\n          IF element > max:\n              max ← element\n      RETURN max\n  // Input: a list of numbers. Output: the largest one. A finite number of steps. Each step\n  // (compare, assign) is unambiguous and simple enough to actually carry out.\n\nWhy "algorithm" is not the same as "program" or "code":\n  The algorithm above is an ABSTRACT IDEA - a strategy. It could be written in JavaScript,\n  Python, or even pencil and paper, and it would still be the SAME algorithm. The specific\n  JavaScript code that implements it is a PROGRAM; the literal text of that program is CODE.\n  This distinction - covered in depth on the next slide - matters constantly throughout this\n  entire course.',
    bullets: [
      '⚙️ Algorithm: a finite, precisely defined sequence of steps turning input into output',
      '🍳 Recipe analogy: finite steps + specific ingredients (input) + a specific dish (output) = an algorithm',
      '📝 An algorithm is language-independent - the SAME algorithm can be written in pseudocode, JS, Python, or by hand',
      '🆚 Algorithm (the idea) ≠ program (one implementation) ≠ code (the literal text) - covered fully next',
    ],
    tip: 'It is worth sitting with how ordinary this definition actually is: you already use algorithms constantly, in life, without ever calling them that - a recipe, directions to a friend\'s house, the steps to do laundry, even long division learned in school are all algorithms by this exact definition. What this course adds is PRECISION: turning that everyday intuition into something rigorous enough to analyze, compare, and prove correct - which is exactly what the rest of this lesson, and this entire course, builds toward.',
  },
  {
    type: 'theory',
    title: 'The Five Essential Properties of an Algorithm 📋',
    text: 'For a sequence of steps to formally qualify as an algorithm, computer science requires it to satisfy five specific properties. Missing even one disqualifies it - and seeing concrete VIOLATIONS of each property makes the requirement much easier to internalize than the abstract definition alone.\n\n1. FINITENESS - must terminate after a finite number of steps:\n  VIOLATION: "keep flipping a coin until you get tired of flipping it" - no guaranteed stopping\n  point. An algorithm that could, in principle, run forever (an infinite loop with no exit\n  condition) fails this property completely.\n\n2. DEFINITENESS (precision) - every step must be unambiguous, with no room for interpretation:\n  VIOLATION: "add a pinch of salt" - how much, exactly, is a "pinch"? Different people would\n  do this differently. A true algorithmic step must be precise enough that ANYONE (or any\n  machine) following it produces the identical result.\n\n3. INPUT - zero or more well-defined quantities supplied before execution begins:\n  Some algorithms genuinely take zero input (e.g. "print the first 100 prime numbers"), but\n  every input that IS required must be clearly specified - its type, its valid range, and so on.\n\n4. OUTPUT - one or more results, with a clear, well-defined relationship to the input:\n  An algorithm that runs forever and never produces a result violates this - and so does one\n  whose "output" is left ambiguous (e.g., does FindMax return the value, or just print it?\n  A real specification must say which).\n\n5. EFFECTIVENESS - every step must be basic enough to actually be carried out, in principle, by\n   a person with pencil and paper, or a simple machine:\n  VIOLATION: a step like "intuitively know the right answer" is not effective - it cannot be\n  mechanically executed, only basic, well-defined operations (compare, add, assign, etc.) count.\n\nWhy all five properties together matter:\n  Each property closes off a different way an "algorithm" could secretly be useless: finiteness\n  prevents it from running forever; definiteness prevents ambiguous results; effectiveness\n  prevents steps that sound reasonable but cannot actually be performed. Together, they\n  guarantee that anyone, anywhere, following the same algorithm with the same input gets the\n  same, correct, eventually-arriving answer.',
    bullets: [
      '🛑 Finiteness: must terminate - no infinite loops with no exit condition',
      '🎯 Definiteness: every step is unambiguous - "a pinch of salt" fails; "add exactly 2 grams" passes',
      '📥📤 Input/Output: clearly defined quantities in, clearly defined results out',
      '🔧 Effectiveness: every step must be basic enough to actually be carried out, not just "intuited"',
    ],
    tip: 'These five properties were formalized by Donald Knuth in his foundational work "The Art of Computer Programming," and they remain the standard definition used across computer science today. A genuinely useful habit when designing your own algorithms: before considering a design finished, explicitly check it against all five - "does this definitely terminate? Is every step unambiguous? Are the inputs and outputs precisely specified? Could a person mechanically carry out every single step?" Skipping this check is one of the most common sources of subtly broken algorithm designs.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'The property requiring that an algorithm must terminate after a finite number of steps - never running forever, no matter the input - is called __________.',
    codeParts: ['// __________ requires the algorithm to terminate - never run forever:\n\nALGORITHM CountUp(n)\n    i <- 1\n    WHILE i <= n:        // this loop DOES terminate - i eventually exceeds n\n        PRINT i\n        i <- i + 1\n    RETURN              // satisfies ', '\n\nALGORITHM BadLoop()\n    WHILE true:           // ❌ NO exit condition exists - this loop never terminates\n        PRINT "still going"\n    // This violates ', ' - it is NOT a valid algorithm by the formal definition'],
    answer: 'finiteness',
    tiles: ['finiteness', 'infinity', 'definiteness', 'effectiveness'],
  },
  {
    type: 'theory',
    title: 'Algorithm vs Program vs Code - Three Different Layers 💻',
    text: 'These three words get used interchangeably in casual conversation, but they describe three genuinely different things, sitting at three different levels of abstraction - and understanding the distinction directly mirrors the ADT-vs-implementation distinction from the Data Structures course.\n\nThe three layers:\n  ALGORITHM - the abstract STRATEGY or IDEA. Language-independent. Could be described in\n    pseudocode, English, or even drawn as a flowchart. "To sort, repeatedly find the smallest\n    remaining element and move it to the front" is an algorithm - Selection Sort - independent\n    of any programming language.\n  PROGRAM - a CONCRETE implementation of that algorithm, written in a SPECIFIC language. The\n    same Selection Sort algorithm could be a JavaScript program, a Python program, or a C++\n    program - three different programs, implementing the exact SAME algorithm.\n  CODE - the literal TEXT of a program. Two different programmers could write two different\n    JavaScript programs implementing Selection Sort - different variable names, different\n    loop styles - yet both are still valid code for the SAME underlying algorithm.\n\nThe same algorithm, two different programs (same language, even):\n  function findMaxA(list) {                  function findMaxB(list) {\n      let max = list[0];                          return list.reduce((m, x) => x > m ? x : m, list[0]);\n      for (const x of list) {                  }\n          if (x > max) max = x;\n      }                                         // DIFFERENT code, DIFFERENT program style,\n      return max;                               // but the EXACT SAME algorithm: scan once,\n  }                                              // tracking the largest value seen so far.\n\nWhy this distinction matters throughout this entire course:\n  When this course later asks "what is the Big-O of this algorithm?", it is asking about the\n  ABSTRACT STRATEGY\'s inherent cost - not about which specific programming language or coding\n  style happens to implement it. Two wildly different-LOOKING programs can be the exact same\n  algorithm underneath, with identical efficiency, exactly like findMaxA and findMaxB above.',
    bullets: [
      '⚙️ Algorithm: the abstract strategy - language-independent, describable in pseudocode or plain English',
      '💻 Program: one concrete implementation of that strategy, in a specific programming language',
      '📄 Code: the literal text of a program - two different programmers can write different code for the same algorithm',
      '🔁 Mirrors the ADT-vs-implementation distinction from the Data Structures course, applied to procedures instead of structures',
    ],
    tip: 'A practical test for whether two pieces of code implement the "same algorithm": ask whether they perform the SAME fundamental sequence of operations, in the same essential order, regardless of surface-level syntax differences. findMaxA and findMaxB above look quite different (a manual loop versus reduce()), but both scan the list exactly once, comparing each element against a running maximum - the same algorithm, wearing two different syntactic outfits. Later in this course, recognizing "these look different but are actually the same algorithm" (or the reverse - "these look similar but are actually different algorithms with different costs") becomes an essential skill.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'The abstract, language-independent strategy for solving a problem is called an __________ - a specific implementation of it in one particular programming language is instead called a program.',
    codeParts: ['// The abstract strategy is the __________; a specific implementation is a program:\n\n// The ', ' (language-independent - could be pseudocode, English, or a flowchart):\n//   "To find the max, scan the list once, tracking the largest value seen so far."\n\n// TWO different PROGRAMS, implementing the exact SAME ', ':\nfunction findMaxA(list) { /* a manual for-loop version */ }\nfunction findMaxB(list) { /* a reduce() version */ }\n\n// Same ', ', different code - because the underlying STRATEGY never changed, only its expression.'],
    answer: 'algorithm',
    tiles: ['algorithm', 'program', 'code', 'function'],
  },
  {
    type: 'theory',
    title: 'Representing Algorithms - Pseudocode, Flowcharts, and Plain English 📝',
    text: 'Before writing real code, algorithms are usually described in a more flexible, language-independent notation. Three common ways to do this each have their own strengths.\n\nPSEUDOCODE - informal, structured, but NOT tied to any real programming language\'s syntax:\n  ALGORITHM BinarySearch(sortedList, target)\n      low ← 0\n      high ← length(sortedList) - 1\n      WHILE low <= high:\n          mid ← floor((low + high) / 2)\n          IF sortedList[mid] = target: RETURN mid\n          ELSE IF sortedList[mid] < target: low ← mid + 1\n          ELSE: high ← mid - 1\n      RETURN "not found"\n  // Uses familiar control structures (WHILE, IF) and arrows for assignment, but is not valid\n  // syntax in ANY real language - it exists purely to communicate the STRATEGY clearly.\n\nFLOWCHARTS - a visual diagram using boxes, diamonds, and arrows:\n  [Start] → (low=0, high=len-1) → <low <= high?> ─yes→ (mid = ...) → <match?> → ...\n                                        │no\n                                        ▼\n                                     [not found] → [End]\n  // Especially useful for showing BRANCHING logic at a glance - many non-programmers can\n  // follow a flowchart who might struggle reading pseudocode or real code.\n\nPLAIN ENGLISH - the least precise, but the most universally accessible:\n  "Repeatedly check the middle of the remaining range; if the target is smaller, search the\n  left half; if larger, search the right half; stop when found or the range is empty."\n  // Easy to read, but genuinely AMBIGUOUS in places (what exactly counts as "the middle" when\n  // the range has an even number of elements?) - exactly the definiteness property at risk.\n\nWhy pseudocode is the standard choice in textbooks and technical specifications:\n  It strikes the best balance: precise enough to avoid the ambiguity plain English risks,\n  but free of any one language\'s specific syntax quirks (semicolons, brackets, keyword\n  spelling) that would distract from the underlying STRATEGY being communicated.',
    bullets: [
      '📝 Pseudocode: structured, informal notation - precise enough to avoid ambiguity, free of real syntax quirks',
      '📊 Flowcharts: visual boxes/diamonds/arrows - excellent for showing branching logic at a glance',
      '🗣️ Plain English: most accessible, but risks genuine ambiguity (the definiteness property again)',
      '🏆 Pseudocode is the standard in textbooks/specs precisely because it balances precision and readability',
    ],
    tip: 'Writing pseudocode BEFORE writing real code is a genuinely useful habit worth adopting, even for experienced programmers: it forces you to nail down the algorithm\'s STRATEGY (the WHAT and WHY) completely separately from a specific language\'s syntax concerns (the HOW, in code). A pseudocode description that is itself ambiguous or incomplete will produce a buggy program no matter how carefully it is later translated into JavaScript or any other language - pseudocode bugs become code bugs, which is exactly why getting the pseudocode right first pays off.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'The informal, structured notation used to describe an algorithm\'s steps clearly - without being tied to any one real programming language\'s exact syntax - is called __________.',
    codeParts: ['// __________ describes the steps without tying them to a real language\'s syntax:\n\n// Valid ', ' (NOT real JavaScript, NOT real Python - just clear, structured notation):\nALGORITHM FindMax(list)\n    max <- list[0]\n    FOR each element in list:\n        IF element > max:\n            max <- element\n    RETURN max\n\n// Textbooks and technical specs use ', ' because it balances precision with readability,\n// free of any one language\'s specific keyword spelling, brackets, or semicolons.'],
    answer: 'pseudocode',
    tiles: ['pseudocode', 'flowchart', 'syntax', 'comment'],
  },
  {
    type: 'theory',
    title: 'Algorithm Design - From Problem to Solution 🎯',
    text: 'Designing a correct, working algorithm from scratch follows a repeatable process - one first formalized by the mathematician George Polya for problem-solving in general, and directly applicable to algorithm design specifically.\n\nThe four-stage process:\n  1. UNDERSTAND THE PROBLEM PRECISELY - what is the exact input (type, size, valid range)?\n     What is the exact required output? What are the edge cases (empty input, a single element,\n     duplicate values, the largest possible input size)? Skipping this stage is the single most\n     common cause of algorithms that "work" on the easy cases but fail on edge cases.\n  2. DEVISE A PLAN - what general STRATEGY could solve this? Is there a simpler, related problem\n     already solved? Could the problem be broken into smaller pieces? Is there an obvious (even\n     if inefficient) brute-force approach to start from?\n  3. EXPRESS AND EXECUTE THE PLAN - write the strategy as pseudocode (or directly as code),\n     translating the plan into precise, finite, unambiguous steps satisfying all five properties\n     from earlier in this lesson.\n  4. REVIEW AND VERIFY - trace through the algorithm BY HAND on a few representative inputs,\n     including the edge cases identified in stage 1. Does it actually produce the correct\n     output every time? (Formal correctness techniques are covered later in this lesson.)\n\nWhy stage 1 (understanding the problem) is so often the real bottleneck:\n  It is tempting to jump straight to writing code, but a huge fraction of real-world bugs trace\n  back to a MISUNDERSTOOD problem, not a flawed algorithm for the problem the programmer THOUGHT\n  they were solving. "Find the largest number" sounds simple - but does the input list ever\n  contain duplicates? Could it be empty? Could it contain negative numbers? Answering these\n  BEFORE designing the algorithm prevents an entire category of later bugs.',
    bullets: [
      '🔍 Stage 1 - Understand: precise input, output, and edge cases; the most commonly skipped, most costly stage',
      '💡 Stage 2 - Plan: identify a general strategy; consider a simpler related problem, or a brute-force starting point',
      '✍️ Stage 3 - Execute: express the plan as pseudocode satisfying all five algorithm properties',
      '✅ Stage 4 - Review: trace through by hand on representative inputs AND edge cases before trusting the design',
    ],
    tip: 'This four-stage process, adapted from George Polya\'s 1945 book "How to Solve It," was written about mathematical problem-solving in general, decades before modern computer science existed - and it transfers almost perfectly to algorithm design specifically. The fact that a problem-solving framework from mathematics applies so directly here is a useful reminder that algorithm design is, fundamentally, a mathematical and logical discipline wearing a programming costume - the actual coding (stage 3) is often the SHORTEST part of the process, even though it tends to get the most attention.',
  },
  {
    type: 'theory',
    title: 'A Concrete First Algorithm - Finding the Maximum, Fully Worked 🔍',
    text: 'Applying the four-stage process from the previous slide to one genuinely complete example makes everything in this lesson concrete, end to end.\n\nSTAGE 1 - Understand the problem:\n  INPUT: a list of numbers, with at least one element (the empty-list case is explicitly\n    excluded - or, if allowed, the algorithm must define what it returns for an empty list).\n  OUTPUT: the single largest number in that list.\n  EDGE CASES: a list with exactly one element (the answer is just that element); a list where\n    the maximum value appears multiple times (still just one answer - the value itself).\n\nSTAGE 2 - Devise a plan:\n  STRATEGY: scan the list once, keeping track of the largest value seen SO FAR; update that\n  running maximum whenever a larger value is encountered; after the full scan, the running\n  maximum IS the answer.\n\nSTAGE 3 - Express the plan as pseudocode:\n  ALGORITHM FindMax(list)\n      max ← list[0]                  // start with the first element as the initial guess\n      FOR i ← 1 TO length(list) - 1:    // scan every REMAINING element\n          IF list[i] > max:\n              max ← list[i]            // found a new largest value - update\n      RETURN max\n\nSTAGE 4 - Trace through by hand, including an edge case:\n  FindMax([3, 7, 2, 9, 4]):\n    max=3 (initial) → compare 7>3, max=7 → compare 2>7? no → compare 9>7, max=9 → compare 4>9? no\n    RETURN 9   ✅ correct - 9 genuinely is the largest value\n  FindMax([5]):           // the single-element edge case\n    max=5 (initial) → loop runs 0 times (nothing left to scan) → RETURN 5   ✅ correct\n\nWhy tracing the edge case specifically matters:\n  A correct-LOOKING algorithm can still secretly mishandle the single-element case if, for\n  example, it mistakenly assumed the list had at least two elements somewhere in its logic.\n  This trace CONFIRMS the algorithm handles that edge case correctly, rather than just assuming\n  it - precisely the "review and verify" discipline from stage 4 of the design process.',
    bullets: [
      '🔍 FindMax fully worked: understand (input/output/edge cases) → plan (track a running max) → pseudocode → trace',
      '🧮 The strategy: scan once, update the running maximum whenever a larger value appears',
      '✅ Tracing FindMax([3,7,2,9,4]) by hand confirms it correctly returns 9',
      '🎯 Tracing the single-element edge case FindMax([5]) specifically confirms it does not silently break there',
    ],
    tip: 'Notice that this FindMax algorithm is exactly the strategy used inside Heap Sort\'s extraction step, inside the monotonic stack pattern, and inside countless other algorithms throughout this course - "scan once, tracking a running best-so-far value" is one of the single most reusable algorithmic building blocks in all of computer science. Once you have traced through it carefully here, recognizing this exact pattern hiding inside a much more complex-looking algorithm later in the course becomes far easier.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'While scanning the list, FindMax updates its running __________ only when the current element is strictly greater than it - that single comparison, repeated once per element, is the entire strategy.',
    codeParts: ['// FindMax updates its running __________ only when a larger value appears:\n\nALGORITHM FindMax(list)\n    ', ' <- list[0]                 // start with the first element\n    FOR i <- 1 TO length(list) - 1:\n        IF list[i] > ', ':\n            ', ' <- list[i]            // found something bigger - update the running ', "\n    RETURN ", "\n\nFindMax([3, 7, 2, 9, 4]):   // ", " goes 3 -> 7 -> 7 -> 9 -> 9, ending at 9"],
    answer: 'max',
    tiles: ['max', 'min', 'index', 'count'],
  },
  {
    type: 'theory',
    title: 'Correctness - How Do We Know an Algorithm Is Actually Right? ✅',
    text: 'Tracing through a few examples (the previous slide\'s stage 4) builds confidence, but it does NOT formally prove an algorithm is correct for EVERY possible input. A famous quote attributed to Edsger Dijkstra captures the gap precisely: "testing can show the presence of bugs, but never their absence."\n\nWhy a handful of successful traces is not a proof:\n  FindMax worked correctly on [3, 7, 2, 9, 4] and on [5] - but an adversarial or unusual input\n  (a list with all identical values? a list of negative numbers? an empty list, if that was\n  ever allowed?) could still reveal a flaw that ordinary test cases happened not to expose.\n  Tracing builds CONFIDENCE; it does not constitute a PROOF.\n\nLoop invariants - the standard technique for formally proving loop-based algorithms correct:\n  A loop invariant is a condition that is TRUE before the loop starts, remains TRUE after every\n  single iteration, and - combined with the loop\'s exit condition - implies the algorithm is\n  correct once the loop finishes.\n\n  FindMax\'s loop invariant: "at the start of each iteration, max holds the largest value among\n  list[0] through list[i-1]" (everything scanned SO FAR).\n    BASE CASE: before the loop starts, max = list[0], which is trivially the largest value among\n      just list[0] - the invariant holds with zero elements yet scanned beyond the first.\n    INDUCTIVE STEP: assuming the invariant holds before processing list[i], the IF check either\n      updates max to list[i] (if it is bigger) or leaves max unchanged (if it is not) - either\n      way, max correctly remains the largest among list[0] through list[i] afterward.\n    TERMINATION: when the loop ends (i has covered the whole list), the invariant guarantees\n      max is the largest value among ALL elements - exactly the required output.\n\nWhy this matters beyond pure theory:\n  Loop invariants are not just an academic exercise - they are the precise version of the\n  intuitive question every programmer should ask while writing a loop: "what is always true here,\n  every single time through?" Answering that question rigorously is what separates an algorithm\n  you have CHECKED against a few examples from one you can actually TRUST.',
    bullets: [
      '⚠️ A few successful traces builds confidence, but is NOT a proof - testing shows bugs exist, never that none do',
      '🔁 A loop invariant: a condition true before the loop, true after every iteration, that implies correctness at the end',
      '📐 FindMax\'s invariant: "max holds the largest value among everything scanned so far" - true at every single step',
      '🧠 The practical version: always ask "what is always true here, every time through this loop?" while writing one',
    ],
    tip: 'Loop invariants directly connect to the precondition/postcondition/invariant language from the Abstract Data Types lesson in the Data Structures course - there, an invariant described a property a DATA STRUCTURE always maintains (like a BST always satisfying its ordering rule); here, a loop invariant describes a property an ALGORITHM\'s state always maintains while running. The underlying idea - a fact that stays true across every step, used to reason rigorously about correctness - is the exact same technique, just applied to a different kind of "always true" claim.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'A condition that is true before a loop begins, remains true after every single iteration, and implies correctness once the loop finishes is called a loop __________.',
    codeParts: ['// A loop __________ stays true before the loop AND after every single iteration:\n\nALGORITHM FindMax(list)\n    max <- list[0]\n    // ', ': "max holds the largest value among everything scanned so far" - true HERE, before any iteration\n    FOR i <- 1 TO length(list) - 1:\n        IF list[i] > max:\n            max <- list[i]\n        // ', ' still holds: max is now the largest among list[0..i], every single time through\n    RETURN max\n    // when the loop ends, the ', ' guarantees max is the largest value in the ENTIRE list'],
    answer: 'invariant',
    tiles: ['invariant', 'variant', 'constant', 'postcondition'],
  },
  {
    type: 'theory',
    title: 'Why Algorithms Matter - Efficiency and Real-World Impact 🌍',
    text: 'The same problem can almost always be solved by MULTIPLE different algorithms - and choosing well between them, rather than just picking the first one that works, has enormous real-world consequences.\n\nThe same sorting problem, two wildly different algorithms (both covered in depth later in this course):\n  Bubble Sort: roughly n² comparisons for a list of n items - sorting 1,000,000 items could mean\n    roughly 1,000,000,000,000 (one TRILLION) comparisons.\n  Merge Sort: roughly n × log(n) comparisons for the SAME list - sorting that same 1,000,000\n    items means roughly 20,000,000 comparisons - fifty thousand times fewer operations, for the\n    EXACT same task, on the EXACT same data, just by choosing a smarter algorithm.\n\nReal-world systems where algorithm choice has genuine, visible stakes:\n  • GPS NAVIGATION - Dijkstra\'s algorithm (covered in the Graphs lesson) finds shortest routes\n    among millions of road segments in milliseconds; a naive brute-force search of every\n    possible route would never finish in a usable amount of time at that scale.\n  • SEARCH ENGINES - ranking billions of web pages for a query relies on carefully engineered\n    algorithms; a slower approach would make search engines simply unusable at that scale.\n  • CRYPTOGRAPHY - secure online banking and HTTPS rely on algorithms (RSA, AES) whose security\n    depends on certain problems being algorithmically HARD to solve quickly - efficiency,\n    deliberately turned into a SECURITY feature.\n  • COMPRESSION - Huffman coding (previewed in the Binary Trees lesson) reduces file sizes by\n    exploiting character frequency, directly via an algorithm, saving real storage and bandwidth\n    at a massive, planet-wide scale.\n\nThe core lesson for the rest of this course:\n  "Does it work?" is necessary but not sufficient. "How well does it scale, and is there a\n  fundamentally better strategy?" is the question that separates a working solution from a\n  genuinely GOOD one - and answering that question rigorously (Big-O notation, the very next\n  lesson) is the central skill this entire course builds toward.',
    bullets: [
      '⚡ Same problem, different algorithms: Bubble Sort vs Merge Sort on 1,000,000 items - a 50,000x difference in work',
      '🗺️ GPS navigation, search engines, cryptography, and compression all depend critically on algorithm CHOICE, not just correctness',
      '🔐 Cryptography deliberately exploits algorithmic difficulty as a SECURITY feature, not just a performance concern',
      '🎯 "Does it work?" is necessary but not sufficient - "how well does it scale?" is the question the rest of this course answers',
    ],
    tip: 'This slide is the entire course\'s thesis statement, distilled: every single lesson that follows - Big-O notation, sorting algorithms, searching, recursion, dynamic programming, graph algorithms - is, in one way or another, teaching you either a SPECIFIC better algorithm for a specific problem, or a GENERAL technique (divide and conquer, greedy choices, dynamic programming) for discovering better algorithms yourself. The reason any of that effort is worthwhile traces directly back to this slide: the difference between a naive algorithm and a well-designed one is not a minor implementation detail - at real-world scale, it is the difference between "works" and "actually usable."',
  },
  {
    type: 'theory',
    title: 'Algorithm Design Paradigms - A Roadmap for This Course 🗺️',
    text: 'Rather than learning isolated tricks for each individual problem, computer science has identified a small number of general DESIGN PARADIGMS - reusable strategies that apply across many different problems. This course is, in large part, organized around exactly these paradigms.\n\nBRUTE FORCE - try every possibility, exhaustively:\n  The simplest paradigm: enumerate every possible solution and check each one. Always correct,\n  often far too slow for large inputs - but an essential starting point and a useful baseline\n  for comparison against smarter approaches.\n\nDIVIDE AND CONQUER - break the problem into smaller pieces, solve each, combine the results:\n  Merge Sort splits a list in half, sorts each half (recursively), then merges the results.\n  This paradigm is responsible for some of the most efficient algorithms ever discovered.\n\nGREEDY - always make the locally best choice at each step, hoping it leads to a globally best result:\n  Simple and fast, but NOT always correct for every problem - recognizing WHEN a greedy choice\n  is provably safe (versus when it can lead you astray) is itself a key skill this course builds.\n\nDYNAMIC PROGRAMMING - break a problem into overlapping subproblems, and CACHE their results to\n  avoid redundant recomputation:\n  Solves problems that brute force would take exponential time on, by recognizing and reusing\n  shared sub-work - directly building on the memoization idea from the Hash Tables lesson.\n\nBACKTRACKING - explore possible choices one at a time, abandoning ("backtracking" from) any\n  choice the moment it provably cannot lead to a valid solution:\n  Used for puzzles, constraint satisfaction, and combinatorial search - directly connects to\n  the stack-based exploration ideas from the Stacks lesson.\n\nWhy organizing the course around paradigms, rather than individual problems, pays off:\n  Once you recognize "this is a divide-and-conquer problem" or "this is a dynamic programming\n  problem," you are not starting from scratch - you are applying a strategy you already\n  understand deeply to a new specific case. Pattern recognition across paradigms, more than\n  memorizing individual algorithms, is the actual transferable skill this course is building.',
    bullets: [
      '💪 Brute force: try everything - always correct, a useful baseline, often too slow at scale',
      '✂️ Divide and conquer: split, solve each piece, combine - powers Merge Sort and many others',
      '🤑 Greedy: always take the locally best choice - fast, simple, but not always globally correct',
      '🧩 Dynamic programming: cache overlapping subproblem results - avoids redundant exponential recomputation',
      '🔄 Backtracking: explore choices, abandon ones that provably cannot work - used for puzzles and constraint search',
    ],
    tip: 'As you move through the rest of this course, make a habit of explicitly naming which PARADIGM each new algorithm belongs to, rather than treating each one as an isolated, unrelated trick to memorize. "Binary Search is a divide-and-conquer algorithm." "Dijkstra\'s algorithm is, in a sense, a greedy algorithm - it always processes the currently-cheapest known vertex next." Building this habit early turns a long list of seemingly unrelated algorithms into a much smaller, much more manageable list of paradigms, each with many specific applications.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'A design paradigm that always makes the locally best choice available at each step, hoping (but not always guaranteeing) that this leads to the best overall result, is called a __________ algorithm.',
    codeParts: ['// A __________ algorithm always makes the locally best choice at each step:\n\nALGORITHM MakeChange(amount, coins)   // a classic ', ' strategy:\n    result <- []\n    FOR each coin IN coins (largest to smallest):\n        WHILE amount >= coin:\n            result.append(coin)\n            amount <- amount - coin     // always grab the BIGGEST coin that still fits - locally best\n    RETURN result\n\n// This ', ' strategy is fast and simple - but is not ALWAYS globally optimal for every coin system,\n// which is exactly why recognizing when a ', ' choice is provably safe matters so much.'],
    answer: 'greedy',
    tiles: ['greedy', 'dynamic', 'brute', 'random'],
  },
  {
    type: 'complete',
    title: 'Lesson Complete! 🎉',
    text: 'Excellent - you\'ve mastered "What Is an Algorithm?" at full depth!\n\n✅ What is an algorithm - a finite, precisely defined sequence of steps turning input into output; the recipe analogy; language-independent, unlike a program or code\n✅ The five essential properties - finiteness (terminates), definiteness (unambiguous steps), input, output, and effectiveness (every step must be mechanically carryable out); violating any one disqualifies it as a true algorithm\n✅ finiteness - the property requiring an algorithm to terminate after a finite number of steps; an infinite loop with no exit condition violates this\n✅ Algorithm vs program vs code - algorithm is the abstract strategy, program is one specific implementation in a language, code is the literal text; mirrors the ADT-vs-implementation distinction from Data Structures\n✅ algorithm - the abstract, language-independent strategy; two different programs (different code, even different languages) can implement the exact same one\n✅ Representing algorithms - pseudocode (structured but language-free), flowcharts (visual, great for branching), plain English (accessible but often ambiguous)\n✅ pseudocode - the standard notation balancing precision and readability, free of any one real language\'s exact syntax\n✅ Algorithm design process - four stages: understand the problem precisely (including edge cases), devise a plan, express it as pseudocode, review and verify by tracing through examples\n✅ FindMax, fully worked - a complete example applying all four design stages, including tracing both a typical case and the single-element edge case by hand\n✅ max - the running value FindMax updates only when a larger element is found; the entire strategy in one comparison, repeated once per element\n✅ Correctness - tracing examples builds confidence but is not proof; a loop invariant (true before the loop, true after every iteration) is the standard technique for formally proving a loop-based algorithm correct\n✅ invariant - the condition that stays true before a loop and after every single iteration, implying correctness once the loop ends\n✅ Why algorithms matter - the same problem can have wildly different-performing algorithms (Bubble Sort vs Merge Sort: a 50,000x difference at scale); GPS, search engines, cryptography, and compression all depend on algorithm choice\n✅ Design paradigms - brute force, divide and conquer, greedy, dynamic programming, and backtracking; this course is organized around recognizing and applying these reusable strategies\n✅ greedy - the paradigm of always making the locally best choice at each step; fast and simple, but not always globally optimal - recognizing when it is safe is a key skill ahead',
  },
];

function CodeDisplay({ slide, selected, feedback }) {
  if (slide.type !== 'fillblank') return null;
  const parts = slide.codeParts;
  const blankColor = feedback === 'correct' ? '#4ade80'
    : feedback === 'wrong' ? '#f87171'
    : selected ? '#5eead4' : '#94a3b8';
  const borderColor = feedback === 'correct' ? '#4ade80'
    : feedback === 'wrong' ? '#f87171'
    : '#dc2626';

  return (
    <div style={{
      background: '#1a0505', borderRadius: 14, padding: '1.25rem 1.5rem',
      marginBottom: '1.5rem', fontFamily: "'Fira Code','Courier New',monospace",
      fontSize: '0.88rem', lineHeight: 1.8,
      boxShadow: '0 4px 20px rgba(0,0,0,0.2)', whiteSpace: 'pre-wrap',
    }}>
      {parts.map((part, i) => {
        if (i === parts.length - 1) {
          return <span key={i} style={{ color: '#fee2e2' }}>{part}</span>;
        }
        return (
          <span key={i}>
            <span style={{ color: '#fee2e2' }}>{part}</span>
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

export default function AlgoWhatIsAnAlgorithmLessonPage() {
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
    transform: sliding
      ? slideOut ? 'translateX(-32px)' : 'translateX(32px)'
      : 'translateX(0)',
  };

  const accentColor  = '#dc2626';
  const accentDark   = '#b91c1c';
  const accentLight  = '#fef2f2';
  const accentBorder = '#fecaca';

  return (
    <div style={{ minHeight: '100vh', background: '#fef2f2', fontFamily: "'Plus Jakarta Sans',sans-serif", display: 'flex', flexDirection: 'column' }}>

      <header style={{
        background: '#fff', borderBottom: '1px solid #e5e7eb',
        padding: '0.7rem 1.2rem', display: 'flex', alignItems: 'center', gap: '0.9rem',
        position: 'sticky', top: 0, zIndex: 10, boxShadow: '0 1px 4px rgba(0,0,0,0.06)',
      }}>
        <Link to="/courses/cs/algorithms" style={{ color: accentDark, fontWeight: 700, textDecoration: 'none', fontSize: '1.2rem', lineHeight: 1, flexShrink: 0 }}>✕</Link>
        <div style={{ flex: 1, height: 12, background: '#e5e7eb', borderRadius: 999, overflow: 'hidden' }}>
          <div style={{ height: '100%', width: `${progress}%`, background: `linear-gradient(90deg,${accentColor},${accentDark})`, borderRadius: 999, transition: 'width 0.45s ease' }} />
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
                background: accentLight, borderRadius: 10,
                padding: '0.55rem 0.9rem',
                borderLeft: `3px solid ${accentColor}`,
              }}>
                {b}
              </li>
            ))}
          </ul>
        )}

        {slide.tip && (
          <div style={{
            background: accentLight, border: `1.5px solid ${accentBorder}`,
            borderRadius: 12, padding: '0.75rem 1rem',
            marginBottom: '1.2rem', display: 'flex', gap: '0.6rem', alignItems: 'flex-start',
          }}>
            <span style={{ fontSize: '1rem', flexShrink: 0, marginTop: 2 }}>💡</span>
            <p style={{ margin: 0, fontSize: '0.88rem', color: '#7f1d1d', lineHeight: 1.65 }}>{slide.tip}</p>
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
                    border: `2px solid ${isSelected ? accentColor : '#e2e8f0'}`,
                    background: isSelected ? accentLight : '#fff',
                    color: isSelected ? accentDark : '#1e293b',
                    fontWeight: 700, fontSize: '0.93rem', cursor: 'pointer',
                    boxShadow: isSelected ? `0 0 0 3px rgba(220,38,38,0.18)` : '0 2px 4px rgba(0,0,0,0.06)',
                    transition: 'all 0.15s ease',
                    transform: isSelected ? 'scale(1.05)' : 'scale(1)',
                    fontFamily: "'Fira Code',monospace",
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
              background: `linear-gradient(135deg,${accentColor},${accentDark})`,
              color: '#fff', border: 'none', borderRadius: 14,
              fontWeight: 800, fontSize: '1rem', cursor: 'pointer',
              boxShadow: `0 4px 0 #7f1d1d, 0 6px 20px rgba(220,38,38,0.35)`,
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
              background: selected && !feedback
                ? `linear-gradient(135deg,${accentColor},${accentDark})`
                : '#e2e8f0',
              color: selected && !feedback ? '#fff' : '#94a3b8',
              border: 'none', borderRadius: 14,
              fontWeight: 800, fontSize: '1rem',
              cursor: selected && !feedback ? 'pointer' : 'default',
              boxShadow: selected && !feedback
                ? `0 4px 0 #7f1d1d,0 6px 20px rgba(220,38,38,0.35)`
                : 'none',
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
              background: accentLight,
              border: `1.5px solid ${accentBorder}`, borderRadius: 14,
              padding: '1rem 1.2rem', fontSize: '0.87rem', color: '#7f1d1d',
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
              onClick={() => navigate('/courses/cs/algorithms')}
            >
              Back to Algorithms 🎉
            </button>
          </div>
        )}

      </main>
    </div>
  );
}
