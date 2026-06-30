import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

const MAX_HEARTS = 5;

const SLIDES = [
  {
    type: 'theory',
    title: 'What Is Recursion? - A Function That Calls Itself 🔄',
    text: 'Recursion is a technique where a function solves a problem by calling ITSELF on a smaller version of that same problem, until reaching a case simple enough to answer directly. Binary Search, Merge Sort, and Quick Sort all already used this technique - this lesson steps back to study recursion itself, as a general tool.\n\nEvery correct recursive function needs exactly two ingredients:\n  1. A BASE CASE - the simplest possible version of the problem, answered directly, with NO\n     further recursive call. Without this, the function would call itself forever.\n  2. A RECURSIVE CASE - calls itself on a SMALLER version of the problem, making genuine\n     progress toward the base case every single time.\n\nThe classic first example - factorial:\n  n! = n × (n-1) × (n-2) × ... × 1,  with the special case 0! = 1\n\n  function factorial(n) {\n      if (n === 0) return 1;            // BASE CASE - the simplest possible input\n      return n * factorial(n - 1);        // RECURSIVE CASE - smaller problem, genuine progress\n  }\n\nTracing factorial(4):\n  factorial(4) = 4 * factorial(3)\n               = 4 * (3 * factorial(2))\n               = 4 * (3 * (2 * factorial(1)))\n               = 4 * (3 * (2 * (1 * factorial(0))))\n               = 4 * (3 * (2 * (1 * 1)))\n               = 24\n\nWhy this directly satisfies the finiteness property from "What Is an Algorithm?":\n  Each recursive call passes a STRICTLY SMALLER argument (n-1, not n) - guaranteeing the base\n  case (n===0) is reached eventually, for any non-negative starting value. A recursive function\n  missing this guaranteed progress toward its base case would violate finiteness entirely -\n  exactly the same five-properties checklist from that earlier lesson, applied here to recursion\n  specifically.',
    bullets: [
      '🔄 Recursion: a function calls itself on a smaller version of the same problem',
      '🏁 Every correct recursive function needs a BASE CASE (answered directly) and a RECURSIVE CASE (genuine progress)',
      '🧮 factorial(n) = n * factorial(n-1), with factorial(0) = 1 as the base case',
      '✅ Guaranteed progress toward the base case is exactly the finiteness property, applied to recursion specifically',
    ],
    tip: 'Binary Search, Merge Sort, and Quick Sort already demonstrated this exact two-ingredient structure without it being named explicitly: Binary Search\'s base case was an empty range (low > high) or a direct match; Merge Sort\'s base case was a single-element array; Quick Sort\'s base case was low >= high. Recognizing "what is the base case, and what is the recursive case making progress toward it?" as the FIRST question to ask about any recursive function - new or already-seen - is the single most useful habit this lesson can build.',
  },
  {
    type: 'theory',
    title: 'The Call Stack, Revisited - How Recursion Actually Executes 📚',
    text: 'Recursion is not magic - every recursive call is managed by the exact same call stack mechanism covered in the Stacks lesson, with each call pushing a new stack frame and each return popping one.\n\nTracing factorial(4) through the call stack explicitly:\n  PUSH factorial(4)              // waiting on: 4 * factorial(3)\n    PUSH factorial(3)            // waiting on: 3 * factorial(2)\n      PUSH factorial(2)          // waiting on: 2 * factorial(1)\n        PUSH factorial(1)        // waiting on: 1 * factorial(0)\n          PUSH factorial(0)      // BASE CASE - returns 1 immediately, no further push\n          POP  factorial(0) -> 1\n        POP  factorial(1) -> 1 * 1 = 1\n      POP  factorial(2) -> 2 * 1 = 2\n    POP  factorial(3) -> 3 * 2 = 6\n  POP  factorial(4) -> 4 * 6 = 24\n  // FIVE frames pushed, in order 4,3,2,1,0 - then popped in the EXACT REVERSE order - the\n  // same LIFO unwinding pattern from the Stacks lesson, now visible inside recursion itself.\n\nWhy "unwinding" is the right word for what happens after the base case:\n  Every multiplication (n * factorial(n-1)) only actually HAPPENS as each frame pops - the\n  intermediate values (4, 3, 2, 1) sit PAUSED on the call stack, each waiting for its own\n  recursive call to finish, until the base case finally returns and the chain of waiting\n  multiplications "unwinds" back up to the original call.\n\nThe stack-overflow risk, recapped directly:\n  A recursive function with no reachable base case (or one that recurses too deep for the\n  available call stack) throws the exact same "RangeError: Maximum call stack size exceeded"\n  from the Stacks lesson - recursion depth is, quite literally, call-stack depth.',
    bullets: [
      '📚 Every recursive call pushes a real stack frame; every return pops one - exactly the Stacks lesson\'s mechanism',
      '⏸️ Intermediate values sit PAUSED on the stack, waiting for their own recursive call to finish',
      '⬆️ "Unwinding": the actual computation (the multiplications) happens as frames pop, going back UP the call chain',
      '💥 No reachable base case, or excessive depth, throws the same RangeError stack overflow from the Stacks lesson',
    ],
    tip: 'Picturing recursion as "real frames sitting on a real stack, each one paused and waiting" rather than as some abstract magic is the single biggest unlock for understanding recursion deeply. Once factorial(4) stops being a mysterious one-liner and becomes "five concrete, ordered stack frames, with four pending multiplications waiting to happen on the way back up," every other recursive algorithm in this course - and the ones in this lesson - becomes far easier to trace and reason about correctly.',
  },
  {
    type: 'theory',
    title: 'Recursive Thinking - Trust the Recursive Call 🧠',
    text: 'The mental model that makes DESIGNING recursive functions far easier than manually tracing every call: assume the recursive call ALREADY correctly solves the smaller subproblem, and figure out only how to COMBINE that trusted answer into the current one.\n\nThis is, precisely, mathematical induction:\n  The loop invariant proofs from the "What Is an Algorithm?" and Binary Search lessons used an\n  INDUCTIVE STEP - "assuming the invariant holds before this step, show it still holds after."\n  Designing a recursive function uses the exact same inductive trust: "assuming the recursive\n  call correctly solves the SMALLER problem, show how to build the correct answer for THIS\n  problem from it."\n\nApplying this mindset to a new example - summing an array:\n  function sumArray(arr, i = 0) {\n      if (i === arr.length) return 0;                     // BASE CASE - nothing left to sum\n      return arr[i] + sumArray(arr, i + 1);                  // TRUST sumArray(arr, i+1) is correct -\n  }                                                            // just add the current element to it\n  // Designing this required NO manual tracing through the full call stack - only answering:\n  // "if I already had the correct sum of everything AFTER index i, how would I get the sum\n  // INCLUDING index i?" Answer: add arr[i] to it. That single insight is the entire function.\n\nThe SAME trust mindset, applied to a structure already seen - counting tree nodes:\n  function countNodes(node) {\n      if (!node) return 0;                                           // BASE CASE - empty tree\n      return 1 + countNodes(node.left) + countNodes(node.right);        // TRUST both recursive results\n  }\n  // This is the EXACT countNodes() function from the Binary Trees lesson - designed by trusting\n  // that countNodes(node.left) and countNodes(node.right) already correctly count their own\n  // subtrees, then simply adding 1 for the current node.\n\nWhy this mindset genuinely matters:\n  Trying to mentally trace every possible recursive call while DESIGNING a new recursive\n  function is both exhausting and error-prone for anything beyond the simplest cases. Trusting\n  the recursive call to "just work" on the smaller problem - and focusing entirely on the\n  combination step - is dramatically easier, and is exactly how experienced programmers design\n  recursive solutions in practice.',
    bullets: [
      '🧠 Trust the recursive call: assume it already correctly solves the smaller subproblem',
      '📐 This is mathematical induction - the SAME inductive trust used in loop invariant proofs',
      '✅ Design question: "if I already had the correct answer for the smaller problem, how do I build THIS answer from it?"',
      '🌳 countNodes() from the Binary Trees lesson was designed with exactly this mindset - trusting both subtree counts',
    ],
    tip: 'A genuinely useful exercise: the next time you need to write a new recursive function, deliberately resist the urge to trace through several levels of calls in your head first. Instead, ask only two questions - "what is the simplest case I can answer directly?" (the base case) and "if the recursive call on a smaller input already worked correctly, how do I combine that result into my answer?" (the recursive case) - and trust that the recursion itself handles everything else, exactly like sumArray and countNodes both demonstrate.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'Every correct recursive function needs a __________ case - the simplest possible version of the problem, answered directly with no further recursive call - or it would call itself forever.',
    codeParts: ['// Every recursive function needs a __________ case to stop the recursion:\n\nfunction sumArray(arr, i = 0) {\n    if (i === arr.length) return 0;     // the ', " case - nothing left to sum, no further call\n    return arr[i] + sumArray(arr, i + 1);   // TRUST this call already solves the smaller problem\n}\n\nfunction countNodes(node) {\n    if (!node) return 0;     // the ", ' case - an empty tree, answered directly\n    return 1 + countNodes(node.left) + countNodes(node.right);\n}\n\n// Without a reachable ', ' case, both functions would recurse forever - a stack overflow.'],
    answer: 'base',
    tiles: ['base', 'recursive', 'edge', 'root'],
  },
  {
    type: 'theory',
    title: 'Branching Recursion - When One Call Becomes Many 🌳',
    text: "factorial and sumArray each make exactly ONE recursive call per invocation, producing a simple CHAIN on the call stack. Some recursive functions make MULTIPLE recursive calls per invocation, producing a branching TREE of calls instead - with serious performance consequences if not handled carefully.\n\nThe naive recursive Fibonacci sequence - TWO recursive calls per invocation:\n  function fib(n) {\n      if (n <= 1) return n;                       // BASE CASE\n      return fib(n - 1) + fib(n - 2);                // TWO recursive calls - branching!\n  }\n\nVisualizing the call tree for fib(5) - notice the REPEATED subtrees:\n            fib(5)\n           /      \\\n        fib(4)    fib(3)\n        /   \\      /   \\\n     fib(3) fib(2) fib(2) fib(1)\n      /  \\    /  \\   /  \\\n   fib(2)fib(1)...  ...\n  // fib(3) is computed TWICE (once under fib(4), once under fib(5) directly).\n  // fib(2) is computed THREE separate times. This redundancy compounds explosively.\n\nWhy this is O(2^n) - genuinely, dramatically slow:\n  Each call branches into two MORE calls (until the base case), and the depth of this tree is\n  roughly n - producing roughly 2^n total calls. fib(30) requires over a MILLION redundant\n  calls; fib(50) would require more calls than there are seconds since the universe began.\n  This stands in stark contrast to every divide-and-conquer algorithm covered so far (Merge\n  Sort, Quick Sort, Binary Search), where each level\'s SUBPROBLEMS never overlap - here, the\n  exact same subproblem (like fib(2)) is recomputed from scratch, over and over.\n\nThe fix, briefly previewed here - and covered in full in the Dynamic Programming lesson:\n  CACHING (memoizing) each fib(n) result the first time it is computed, then reusing that cached\n  value instead of recomputing it, turns this O(2^n) disaster into O(n) - the exact memoization\n  technique already introduced in the Hash Tables lesson, applied directly to recursion here.",
    bullets: [
      '🌳 Branching recursion: multiple recursive calls per invocation, producing a tree of calls, not a simple chain',
      '🔁 Naive Fibonacci recomputes the SAME subproblems repeatedly - fib(2) computed 3 separate times for fib(5) alone',
      '💥 O(2^n) - genuinely catastrophic growth; fib(50) would take longer than the age of the universe to compute naively',
      '🔮 The fix (memoization, caching repeated subproblem results) is previewed here and delivered fully in Dynamic Programming',
    ],
    tip: 'Naive recursive Fibonacci is one of the most important cautionary examples in all of algorithm design, precisely because the CODE looks so innocent - four short lines, a clean base case, a clean recursive case - while hiding catastrophic exponential redundancy. The lesson it teaches generalizes far beyond Fibonacci specifically: any time a branching recursive function might be solving the EXACT SAME subproblem multiple times along different branches, that redundancy is a real, serious efficiency risk worth checking for explicitly, not just an academic curiosity.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'Naive recursive Fibonacci runs in __________ time - roughly O(2^n) - because its branching recursive calls repeatedly recompute the exact same subproblems from scratch, with no caching at all.',
    codeParts: ['// Naive Fibonacci runs in __________ time - O(2^n):\n\nfunction fib(n) {\n    if (n <= 1) return n;\n    return fib(n - 1) + fib(n - 2);     // TWO calls each - the tree of calls grows ', "ly\n}\n\n// fib(5) recomputes fib(2) THREE separate times - fib(30) makes over a million redundant calls\n// fib(50) would take longer than the age of the universe - this is the signature of ", " growth."],
    answer: 'exponential',
    tiles: ['exponential', 'linear', 'logarithmic', 'constant'],
  },
  {
    type: 'theory',
    title: 'Tail Recursion and Converting to Iteration ⚙️',
    text: "A recursive call is in TAIL POSITION if it is the very LAST operation performed in the function - nothing left to compute after it returns. This special case matters both in theory and very practically in JavaScript specifically.\n\nNON-tail-recursive factorial (the original version) - multiplication happens AFTER the call returns:\n  function factorial(n) {\n      if (n === 0) return 1;\n      return n * factorial(n - 1);     // work (the multiplication) happens AFTER this call returns\n  }\n\nTAIL-recursive factorial - using an accumulator to do the work BEFORE recursing:\n  function factorialTail(n, accumulator = 1) {\n      if (n === 0) return accumulator;\n      return factorialTail(n - 1, n * accumulator);   // the multiplication happens BEFORE recursing -\n  }                                                        // nothing left to do once this call returns\n\nWhy tail recursion matters in THEORY - Tail Call Optimization (TCO):\n  Because nothing remains to do after a tail call returns, a compiler/interpreter COULD reuse\n  the CURRENT stack frame for the next call instead of pushing a new one - turning recursion\n  into something with the memory footprint of a simple loop, with NO stack growth at all.\n\nThe honest, important caveat for JavaScript specifically:\n  Although Tail Call Optimization is part of the official ES2015 (ES6) JavaScript specification,\n  major engines - including V8 (Chrome, Node.js) - DO NOT actually implement it in practice.\n  Writing tail-recursive JavaScript does NOT protect against stack overflow the way it would in\n  languages that genuinely implement TCO (like Scheme). This is a real, frequently-surprising\n  gap between the spec and practice worth knowing explicitly.\n\nThe PRACTICAL fix in JavaScript - convert to iteration directly:\n  function factorialIterative(n) {\n      let result = 1;\n      for (let i = 2; i <= n; i++) result *= i;     // a simple loop - zero stack growth, guaranteed\n      return result;\n  }\n  Exactly like the iterative DFS from the Stacks lesson and the iterative tree traversals from\n  the Binary Trees lesson, converting deep or unbounded recursion to an explicit loop (using\n  your own array as a stack, if needed, instead of the real call stack) is the genuinely\n  reliable way to avoid stack overflow risk in JavaScript - not relying on TCO that does not exist.",
    bullets: [
      '⚙️ Tail position: the recursive call is the LAST operation - nothing left to compute after it returns',
      '📦 An accumulator parameter turns factorial into a tail-recursive form - work happens BEFORE recursing, not after',
      '⚠️ JavaScript engines (including V8) do NOT implement Tail Call Optimization, despite it being in the ES2015 spec',
      '🔁 The practical JS fix for deep recursion: convert to an explicit loop - exactly the Stacks/Trees lessons\' technique',
    ],
    tip: 'This V8/TCO gap is a genuinely important piece of practical knowledge specifically because it contradicts what many programming language textbooks teach in general (tail recursion is "safe" recursion). In JavaScript specifically, that safety guarantee simply does not exist - any function, tail-recursive or not, that might recurse deeply enough on real input should be converted to an explicit loop if stack overflow is a genuine risk, exactly the same "iterative version with an explicit stack" technique already used for DFS and tree traversals earlier in this course.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'A recursive call sitting in __________ position - the very last operation performed, with nothing left to compute after it returns - is the special case that, in theory, could be optimized to reuse the same stack frame instead of pushing a new one.',
    codeParts: ['// A call in __________ position is the LAST operation - nothing left to do after it returns:\n\nfunction factorial(n) {\n    return n * factorial(n - 1);     // NOT ', " position - multiplication happens AFTER the call returns\n}\n\nfunction factorialTail(n, acc = 1) {\n    return factorialTail(n - 1, n * acc);     // THIS is ", ' position - nothing left to do after it returns\n}\n\n// JS engines do NOT optimize ', ' calls in practice - convert to a loop instead, for real safety.'],
    answer: 'tail',
    tiles: ['tail', 'head', 'base', 'recursive'],
  },
  {
    type: 'theory',
    title: 'What Is Backtracking? - Try, and Undo If It Fails 🌀',
    text: 'Backtracking is a refinement of recursion specifically built for exploring EVERY possible solution to a problem: make a choice, recursively explore where it leads, and - if it leads to a dead end - UNDO that choice ("backtrack") and try the next option instead.\n\nThe general backtracking template, in pseudocode:\n  function backtrack(currentState):\n      if currentState is a complete, valid solution:\n          record it\n          return\n      for each possible NEXT CHOICE from currentState:\n          make the choice (add it to currentState)\n          backtrack(currentState)            // explore everything that follows THIS choice\n          undo the choice (remove it from currentState)   // BACKTRACK - restore state before trying the next option\n\nWhy the "undo" step is the defining feature that separates this from plain recursion:\n  Plain recursive functions (factorial, sumArray, countNodes) never need to "undo" anything -\n  each call produces one specific answer and returns it. Backtracking explores MANY possible\n  paths through the SAME shared state, which means after exploring one choice fully, that\n  choice must be explicitly REMOVED before trying a sibling choice - otherwise the shared state\n  would incorrectly carry over information from a path that has already been abandoned.\n\nDirect connections to material already covered:\n  This is the exact technique the Stacks lesson previewed (maze-solving, N-Queens) and the\n  "What Is an Algorithm?" lesson named as a design paradigm, without delivering the full\n  mechanics - this lesson delivers it now, with two fully worked examples coming next.',
    bullets: [
      '🌀 Backtracking: choose, recursively explore, undo the choice if it leads to a dead end',
      '📋 The template: choose -> explore (recurse) -> un-choose (backtrack) -> try the next option',
      '🔑 The "undo" step is the defining feature - plain recursion never needs to restore shared state like this',
      '🔗 Delivers in full what the Stacks and "What Is an Algorithm?" lessons previewed as a design paradigm',
    ],
    tip: 'A genuinely useful mental image for backtracking: imagine exploring a maze by always trying the leftmost unexplored path, and the moment you hit a dead end, walking BACKWARD to the most recent junction (exactly your most recent UNDONE choice) before trying the next path from there. This is literally what the word "backtracking" describes, and it is exactly what the recursive choose/explore/un-choose template implements in code - the call stack itself naturally remembers "the most recent junction" for you, since returning from a recursive call is precisely walking back to that point.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: "After fully exploring a choice, backtracking algorithms __________ that choice - removing it from the shared state - before trying the next sibling option, ensuring an abandoned path's information never leaks into a different one.",
    codeParts: ['// After exploring a choice fully, backtracking algorithms __________ it before the next option:\n\nfunction backtrack(currentState, choices) {\n    if (isCompleteSolution(currentState)) {\n        recordSolution(currentState);\n        return;\n    }\n    for (const choice of choices) {\n        currentState.push(choice);          // MAKE the choice\n        backtrack(currentState, remainingChoices(choices, choice));   // EXPLORE everything that follows\n        currentState.pop();                  // ', " the choice - restore state before trying the next option\n    }\n}\n\n// Without this ", ' step, an abandoned path\'s choice would incorrectly leak into the next sibling\'s exploration.'],
    answer: 'undo',
    tiles: ['undo', 'repeat', 'skip', 'keep'],
  },
  {
    type: 'theory',
    title: 'A Fully Worked Example - Generating All Permutations 🔢',
    text: 'Generating every possible ordering (permutation) of a list is a classic, fully complete backtracking example, demonstrating the choose/explore/un-choose template end to end.\n\nThe full implementation:\n  function permutations(nums) {\n      const result = [];\n      const current = [];\n      const used = new Array(nums.length).fill(false);   // tracks which indices are ALREADY in `current`\n\n      function backtrack() {\n          if (current.length === nums.length) {           // a COMPLETE permutation\n              result.push([...current]);                     // record a COPY - current keeps changing\n              return;\n          }\n          for (let i = 0; i < nums.length; i++) {\n              if (used[i]) continue;                             // skip anything already chosen on this path\n              current.push(nums[i]);    used[i] = true;            // CHOOSE\n              backtrack();                                            // EXPLORE\n              current.pop();    used[i] = false;                       // UN-CHOOSE (backtrack!)\n          }\n      }\n      backtrack();\n      return result;\n  }\n\nTracing the beginning of permutations([1, 2, 3]):\n  choose 1 -> current=[1] -> choose 2 -> current=[1,2] -> choose 3 -> current=[1,2,3] COMPLETE - record it\n    -> un-choose 3 -> current=[1,2] -> no more choices left at this level -> un-choose 2 -> current=[1]\n  choose 3 (skipping 2, already tried) -> current=[1,3] -> choose 2 -> current=[1,3,2] COMPLETE - record it\n    -> un-choose all the way back to current=[] -> choose 2 first this time -> ...\n  // Eventually produces all 6 permutations: [1,2,3], [1,3,2], [2,1,3], [2,3,1], [3,1,2], [3,2,1]\n\nWhy "record a COPY" (...current), not current itself, matters critically:\n  current is the SAME shared array, mutated throughout the entire backtracking process. Pushing\n  current directly into result would store a REFERENCE to that ever-changing array - by the\n  time backtracking finishes, every entry in result would incorrectly show the SAME final\n  (likely empty) state. Copying with [...current] captures a true SNAPSHOT at that exact moment.',
    bullets: [
      '🔢 Permutations: choose an unused element, recurse, un-choose it (mark unused again), try the next one',
      '✅ used[] tracks which indices are already part of the current path - preventing reusing the same element twice',
      '📸 Recording [...current] (a copy), not current itself, is essential - current keeps mutating throughout',
      '🎯 Produces all 6 orderings of [1,2,3] by systematically trying every choice at every level, undoing between siblings',
    ],
    tip: 'The "record a copy, not a reference" bug is one of the most common mistakes when first implementing backtracking, and it is worth understanding WHY it happens, not just memorizing the fix: JavaScript arrays and objects are passed and stored BY REFERENCE, so pushing the shared current array into a results list does not capture its current contents - it captures a pointer to an array that will keep changing as backtracking continues. This exact pitfall reappears in nearly every backtracking problem that builds up a shared, mutating data structure, making "always copy before recording" a habit worth internalizing permanently.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: "The permutations algorithm tracks which array indices are already part of the current path using a __________ array - preventing the same element from being chosen twice within one permutation.",
    codeParts: ['// A __________ array tracks which indices are already part of the current path:\n\nfunction permutations(nums) {\n    const result = [];\n    const current = [];\n    const ', ' = new Array(nums.length).fill(false);\n\n    function backtrack() {\n        if (current.length === nums.length) { result.push([...current]); return; }\n        for (let i = 0; i < nums.length; i++) {\n            if (', "[i]) continue;     // skip anything already ", '\n            current.push(nums[i]);   ', '[i] = true;\n            backtrack();\n            current.pop();   ', "[i] = false;     // un-choose - mark it NOT ", " again"],
    answer: 'used',
    tiles: ['used', 'sorted', 'removed', 'added'],
  },
  {
    type: 'theory',
    title: 'Backtracking with Pruning - The N-Queens Problem ♛',
    text: 'The N-Queens problem - place N chess queens on an N×N board so no two attack each other - is the classic example demonstrating PRUNING: cutting off entire branches of exploration early, the moment they are PROVABLY invalid, rather than wastefully exploring them to completion first.\n\nThe full implementation, simplified to track one queen per row:\n  function solveNQueens(n) {\n      const result = [];\n      const positions = [];                              // positions[row] = column of that row\'s queen\n\n      function isValid(row, col) {\n          for (let r = 0; r < row; r++) {\n              const c = positions[r];\n              if (c === col) return false;                       // same column - conflict\n              if (Math.abs(c - col) === Math.abs(r - row)) return false;   // same diagonal - conflict\n          }\n          return true;\n      }\n      function backtrack(row) {\n          if (row === n) { result.push([...positions]); return; }    // all N rows placed - COMPLETE\n          for (let col = 0; col < n; col++) {\n              if (isValid(row, col)) {                                  // PRUNE - only explore VALID placements\n                  positions.push(col);                                       // CHOOSE\n                  backtrack(row + 1);                                          // EXPLORE\n                  positions.pop();                                              // UN-CHOOSE\n              }\n              // if NOT valid, that entire subtree of possibilities is skipped ENTIRELY - true pruning\n          }\n      }\n      backtrack(0);\n      return result;\n  }\n\nWhy pruning is the difference between "brute force" and "practical backtracking":\n  Pure brute force would try ALL N^N possible placements (one queen per row, any column),\n  checking validity only at the very end - for N=8, that is over 16 million placements to check.\n  Pruning with isValid() rejects an invalid placement IMMEDIATELY, the instant it is chosen,\n  preventing the algorithm from ever wastefully exploring any of the enormous number of\n  descendant placements that would have inherited that same fatal conflict.\n\nThe direct connection to "Why Algorithms Matter":\n  This is precisely the brute-force-versus-smarter-strategy framing from that earlier lesson,\n  applied concretely: pruning does not change WHAT problem is being solved, only how much\n  provably-doomed exploration is skipped entirely along the way.',
    bullets: [
      '♛ N-Queens: place N queens so none attack each other - same row, column, or diagonal is forbidden',
      '✂️ Pruning: reject an invalid placement IMMEDIATELY (isValid check), skipping its entire subtree of descendants',
      '⚡ Brute force checks all N^N placements at the end; pruning rejects bad choices the instant they are made',
      '🎯 The exact "smarter strategy vs brute force" framing from "Why Algorithms Matter," applied concretely here',
    ],
    tip: 'Pruning is, in a real sense, the entire point of backtracking as a distinct technique from plain "try every possibility" brute force - without it, backtracking would just BE brute force, dressed up in recursive choose/explore/un-choose syntax. The genuine efficiency gain comes specifically from checking validity (or any other "can this possibly still work?" condition) as EARLY as possible in the choice-making process, rather than waiting until a complete (and possibly already-doomed) candidate solution has been fully assembled.',
  },
  {
    type: 'theory',
    title: 'Recursion, Backtracking, and Memoization - Where They Meet 🔗',
    text: "Recursion depth in backtracking is generally bounded by the problem's own structure - but the redundant-subproblem risk from naive Fibonacci, earlier in this lesson, can resurface in recursive and backtracking algorithms too, and the same fix applies.\n\nRecursion depth in the examples covered - generally safe, by construction:\n  permutations()\'s recursion depth never exceeds the array\'s length; N-Queens\'s recursion depth\n  never exceeds N (the board size) - both are naturally bounded by the problem\'s own size,\n  unlike Quick Sort\'s potential O(n) worst-case depth from an earlier lesson. This does not mean\n  depth is NEVER a concern (a backtracking problem over a very large input could still risk\n  real stack growth) - but for the classic examples in this lesson, it is not the primary risk.\n\nWhen redundant subproblems resurface - and memoization is the fix, again:\n  Some recursive (non-backtracking) problems revisit the EXACT same subproblem along different\n  paths, exactly like naive Fibonacci\'s repeated fib(2) calls earlier in this lesson. The fix is\n  identical: CACHE each subproblem\'s result the first time it is computed, and reuse that cached\n  value instead of recomputing it from scratch.\n\n  const memo = new Map();                          // exactly the Map-based caching from the Hash Tables lesson\n  function fibMemo(n) {\n      if (n <= 1) return n;\n      if (memo.has(n)) return memo.get(n);             // already computed - reuse it, O(1)\n      const result = fibMemo(n - 1) + fibMemo(n - 2);\n      memo.set(n, result);                                // cache it for every future call\n      return result;\n  }\n  // This single change turns O(2^n) into O(n) - each distinct subproblem is now computed\n  // exactly ONCE, ever, no matter how many different paths would otherwise have recomputed it.\n\nWhy this bridges directly into the next lesson:\n  This memoized recursion - recursive function PLUS a cache of already-solved subproblems - is\n  precisely the foundation the Dynamic Programming lesson builds on in full depth, formalizing\n  exactly this technique into a complete, general-purpose design paradigm.",
    bullets: [
      '✅ permutations() and N-Queens have recursion depth naturally bounded by the problem size - generally safe',
      '🔁 Some recursive problems revisit the SAME subproblem repeatedly - exactly like naive Fibonacci, earlier in this lesson',
      '💾 Memoization (caching subproblem results in a Map) fixes this - the same technique from the Hash Tables lesson',
      '🔮 Memoized recursion is precisely the foundation the next lesson, Dynamic Programming, builds into a full paradigm',
    ],
    tip: 'Recognizing the difference between backtracking\'s redundancy (different complete SOLUTIONS being explored, which is the actual GOAL - you want all of them) and naive recursion\'s redundancy (the SAME subproblem being solved repeatedly, which is pure WASTE) is an important distinction. Backtracking does not generally need memoization, because each explored path is exploring a genuinely DIFFERENT possibility; memoization specifically targets the case where the exact same sub-question gets asked, and answered, more than once along the way to a single final answer.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'Caching each distinct subproblem\'s result the first time it is computed, then reusing it instead of recomputing from scratch, is called __________ - the exact fix that turns naive Fibonacci\'s O(2^n) into O(n).',
    codeParts: ['// __________ caches each subproblem\'s result, reusing it instead of recomputing:\n\nconst memo = new Map();\nfunction fibMemo(n) {\n    if (n <= 1) return n;\n    if (memo.has(n)) return memo.get(n);     // already computed - ', " gives us an instant O(1) reuse\n    const result = fibMemo(n - 1) + fibMemo(n - 2);\n    memo.set(n, result);                       // cache it - this IS the ", ' step\n    return result;\n}\n\n// ', ' turns naive Fibonacci\'s O(2^n) into O(n) - the foundation the next lesson builds on fully.'],
    answer: 'memoization',
    tiles: ['memoization', 'recursion', 'pruning', 'iteration'],
  },
  {
    type: 'theory',
    title: 'Real-World Uses of Recursion and Backtracking 🌍',
    text: 'Both techniques covered in this lesson power a wide range of real systems and classic problems you are likely to encounter directly.\n\nRecursion in real systems:\n  • DOM TRAVERSAL - walking a web page\'s nested HTML structure (recall the Binary Trees\n    lesson\'s DOM example) is naturally recursive: process this element, then recurse into\n    each child element\n  • FILE SYSTEM TRAVERSAL - recursively listing every file in a folder, including all\n    subfolders, follows the exact same "process this, then recurse into children" shape\n  • JSON PARSING - nested objects and arrays are naturally parsed and processed recursively,\n    since a JSON value can itself contain other JSON values at any depth\n  • RECURSIVE DESCENT PARSERS - compilers and interpreters often parse source code using a\n    recursive function PER GRAMMAR RULE, each one potentially calling others - connecting\n    directly to the expression-tree parsing ideas from the Binary Trees lesson\n  • DIVIDE-AND-CONQUER ALGORITHMS - Merge Sort, Quick Sort, and Binary Search, all already\n    covered, are themselves the most direct real-world application of recursion in this course\n\nBacktracking in real systems and classic problems:\n  • SUDOKU SOLVERS - place a number, check validity (pruning), backtrack if no number works\n  • CROSSWORD AND WORD SEARCH PUZZLE GENERATORS/SOLVERS - placing words letter by letter,\n    backtracking when a placement creates an unsolvable conflict\n  • REGULAR EXPRESSION ENGINES - many regex implementations use backtracking internally to try\n    matching a pattern, undoing partial matches that lead to a dead end and trying alternatives\n  • CONSTRAINT SATISFACTION PROBLEMS - scheduling, resource allocation, and similar problems\n    with hard constraints are classic backtracking applications across many industries\n  • THE "GENERATE ALL SUBSETS/COMBINATIONS" INTERVIEW QUESTION FAMILY - a close cousin of the\n    permutations example covered in this lesson, solved with the exact same template',
    bullets: [
      '🌳 Recursion: DOM traversal, file system traversal, JSON parsing, recursive-descent parsers, divide-and-conquer sorting/searching',
      '♛ Backtracking: Sudoku solvers, crossword/word search generators, regex engines, constraint satisfaction problems',
      '🔢 The "generate all subsets/combinations" interview question family uses the exact same template as this lesson\'s permutations example',
      '🔗 Both techniques appear, in some form, inside nearly every nontrivial real-world software system you will encounter',
    ],
    tip: 'Regular expression engines using backtracking internally is worth knowing specifically because it explains a real, occasionally serious performance issue called "catastrophic backtracking" - certain regex patterns, on certain unfortunate inputs, can cause the engine\'s internal backtracking search to explore an exponential number of paths before giving up, freezing an application that processes untrusted input with a vulnerable pattern. This is a direct, practical, security-relevant consequence of exactly the exponential-blowup risk this lesson flagged for naive recursion - the same underlying caution applies.',
  },
  {
    type: 'complete',
    title: 'Lesson Complete! 🎉',
    text: 'Excellent - you\'ve mastered Recursion and Backtracking at full depth!\n\n✅ What is recursion - a function calling itself on a smaller problem; needs a base case (answered directly) and a recursive case (genuine progress toward it); factorial(n) = n * factorial(n-1)\n✅ base - the case every recursive function needs to stop the recursion; without one reachable, the function recurses forever\n✅ The call stack, revisited - recursive calls push real stack frames; computation happens during "unwinding" as frames pop; no reachable base case risks the same RangeError from the Stacks lesson\n✅ Recursive thinking - trust the recursive call already solves the smaller problem; design by asking "how do I combine that trusted answer?"; the same inductive trust as loop invariant proofs\n✅ Branching recursion - multiple recursive calls per invocation create a tree, not a chain; naive Fibonacci recomputes identical subproblems repeatedly\n✅ exponential - naive Fibonacci\'s O(2^n) growth, caused by redundantly recomputing the same subproblems across different branches\n✅ Tail recursion - a call in tail position is the last operation, nothing left to do after it returns; JavaScript engines do NOT implement Tail Call Optimization despite the ES2015 spec - convert to a loop for real safety\n✅ tail - the position (last operation, nothing left after) that, in theory, enables reusing the same stack frame instead of pushing a new one\n✅ Backtracking - choose, explore (recurse), un-choose (backtrack) if it leads to a dead end or after exploring a branch fully\n✅ undo - what backtracking does to a choice after fully exploring it, restoring shared state before trying the next sibling option\n✅ Permutations, fully worked - choose an unused element, recurse, mark it unused again; always record a COPY of the shared current array, never the array itself\n✅ used - the array tracking which elements are already part of the current path, preventing reuse within one permutation\n✅ N-Queens and pruning - reject an invalid placement immediately, skipping its entire subtree of descendants; the real difference between brute force and practical backtracking\n✅ Recursion meets memoization - backtracking\'s redundancy (exploring different solutions) is the goal; naive recursion\'s redundancy (the same subproblem, repeated) is pure waste, fixed by caching\n✅ memoization - caching each subproblem\'s result for reuse; turns naive Fibonacci\'s O(2^n) into O(n); the exact foundation the next lesson, Dynamic Programming, builds into a full paradigm\n✅ Real-world uses - DOM/file-system traversal, JSON parsing, recursive-descent parsers (recursion); Sudoku solvers, regex engines, constraint satisfaction (backtracking)',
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

export default function AlgoRecursionBacktrackingLessonPage() {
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
