import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

const MAX_HEARTS = 5;

const SLIDES = [
  {
    type: 'theory',
    title: 'What Is Dynamic Programming? 🧩',
    text: 'Dynamic Programming (DP) is an algorithm design paradigm that solves complex problems by breaking them into smaller OVERLAPPING subproblems, solving each subproblem exactly ONCE, and storing its result to avoid redundant recomputation. The name "dynamic programming" was coined by Richard Bellman in the 1950s - the word "programming" referred to mathematical planning, not computer code.\n\nDP is NOT recursion, memoization, or tabulation by itself - it is a PHILOSOPHY about problem structure. A problem is a DP problem if and only if it exhibits TWO properties:\n  1. OVERLAPPING SUBPROBLEMS - the same sub-questions arise repeatedly across different branches of the computation, so recomputing them from scratch would be pure waste.\n  2. OPTIMAL SUBSTRUCTURE - the optimal solution to the whole problem can be built from optimal solutions to its subproblems.\n\nWhere DP fits among the four algorithm paradigms from "What Is an Algorithm?":\n  • Brute Force:         try every possibility, no intelligence applied\n  • Divide and Conquer:  subproblems are INDEPENDENT (Merge Sort, Binary Search) - no overlap\n  • Greedy:              make the locally best choice at each step, no reconsideration\n  • Dynamic Programming: subproblems OVERLAP - solve each once, store and reuse the answer\n\nThe critical distinction from Divide and Conquer:\n  Both break problems into subproblems, but Merge Sort\'s left-half and right-half subproblems\n  are COMPLETELY SEPARATE arrays - they never share data. DP\'s subproblems OVERLAP: fib(3)\n  appears under BOTH fib(5) and fib(4), for example. This overlap is what makes storing\n  results (memoization / tabulation) the key DP technique.\n\nDP solves problems that cannot be solved greedily (where local-best choices fail globally)\nand would be exponentially slow with brute force, by exploiting the overlap between subproblems.',
    bullets: [
      '🧩 Dynamic Programming: break into OVERLAPPING subproblems, solve each exactly ONCE, store and reuse results',
      '1️⃣ Property 1 - Overlapping Subproblems: the same sub-questions recur across different branches of computation',
      '2️⃣ Property 2 - Optimal Substructure: the optimal whole-problem answer builds from optimal subproblem answers',
      '🔀 DP vs Divide-and-Conquer: D&C subproblems are independent; DP subproblems overlap - that is the key distinction',
    ],
    tip: 'Richard Bellman chose the name "dynamic programming" specifically because "programming" sounded more impressive to military administrators who funded his research - the mathematical content had nothing to do with code. The name has stuck for 70+ years. What genuinely matters is the idea: overlap means paying to solve a subproblem once, then cashing in on that solution many times. Every major DP technique - memoization, tabulation, space optimization - is just a different strategy for managing those stored subproblem answers.',
  },
  {
    type: 'theory',
    title: 'Property 1: Overlapping Subproblems - Where Recomputation Hides 🔁',
    text: 'A problem has OVERLAPPING SUBPROBLEMS when solving it recursively causes the EXACT SAME sub-question to be asked and answered multiple times - on completely separate branches of the call tree.\n\nThe Fibonacci sequence - the canonical overlapping-subproblems example:\n  fib(n) = fib(n-1) + fib(n-2),  with fib(0)=0 and fib(1)=1\n\n  Naive recursive call tree for fib(6):\n              fib(6)\n             /        \\\n          fib(5)      fib(4)\n          /    \\      /    \\\n       fib(4) fib(3) fib(3) fib(2)\n       /  \\   /  \\   /  \\\n    fib(3).. ..  ..  ..  ..\n\n  Counting distinct sub-questions:\n    fib(4) computed: 2 times   (once under fib(6) and once under fib(5))\n    fib(3) computed: 3 times   (under fib(5), under fib(4) on the left, under fib(4) on the right)\n    fib(2) computed: 5 times\n    fib(1) computed: 8 times\n    Total calls to compute fib(6): 25 - to compute fib(50) naively: 2^50 ≈ 1 quadrillion calls\n\n  None of this recomputation produces new information - fib(3) is always 2, no matter\n  which branch of the tree asks for it. The redundancy is pure wasted work.\n\nContrasting with Divide-and-Conquer (NO overlap):\n  Merge Sort on [5,2,8,1,9,3] splits into [5,2,8] and [1,9,3].\n  These two halves are COMPLETELY SEPARATE arrays - the left half\'s merge sort never\n  touches the right half\'s data, and vice versa. There is no sub-question both halves share.\n  That is exactly why Merge Sort does NOT benefit from memoization.\n\nIdentifying overlap in a new problem - the key question to ask:\n  "If I draw the recursive call tree and label each node with its sub-question, do any two\n  nodes carry the SAME label?" If yes, the problem has overlapping subproblems, and DP\n  (caching) can eliminate the redundant recomputation.',
    bullets: [
      '🔁 Overlapping subproblems: the same sub-question arises on MULTIPLE SEPARATE branches of the recursive call tree',
      '📈 fib(3) is computed 3 times, fib(2) is computed 5 times during naive fib(6) - pure waste',
      '✂️ Divide-and-Conquer (Merge Sort) has NO overlap - left half and right half share NO sub-questions',
      '🔍 Test: draw the call tree, label each node - if any two labels match, the problem has overlapping subproblems',
    ],
    tip: 'The exponential blowup of naive recursive Fibonacci (O(2^n) calls) comes entirely from the overlapping subproblems: every node in the binary call tree asks a question that has ALREADY been asked and answered further up the tree, yet naive recursion has no memory of previous answers - it recomputes from scratch every single time. The core DP insight is devastatingly simple: if a question\'s answer never changes (fib(3) is always 2), then answering it more than once is always unnecessary - store the answer, answer it once, reuse forever.',
  },
  {
    type: 'theory',
    title: 'Property 2: Optimal Substructure - Building Big Answers from Small Ones 🏗️',
    text: 'A problem has OPTIMAL SUBSTRUCTURE when the optimal solution to the overall problem can be constructed from optimal solutions to its subproblems. This is the structural guarantee that makes DP produce correct answers, not just fast ones.\n\nFibonacci satisfies optimal substructure trivially:\n  fib(n) = fib(n-1) + fib(n-2)\n  The correct fib(n) is uniquely defined by the correct fib(n-1) and fib(n-2).\n  No "approximation" or "local best" involved - the subproblem answers are the only input.\n\nA richer example: Shortest Path in a graph\n  If the shortest path from A to C passes through B, then:\n    • the portion A→B must itself be the shortest path from A to B\n    • the portion B→C must itself be the shortest path from B to C\n  If either portion could be made shorter, the full A→C path would also be shorter - a\n  contradiction. This is optimal substructure, expressed as a proof by contradiction.\n  Dijkstra\'s algorithm (from the Graph Algorithms lesson) exploits this property exactly.\n\nA counterexample: Longest Path does NOT have optimal substructure\n  Finding the LONGEST simple path (no repeated vertices) in a general graph does NOT have\n  optimal substructure. Consider:\n    A — B — C — D,  with a direct edge A→D\n  The longest path from A to D might be A→B→C→D (length 3). But the longest path\n  A→C is A→B→C (using B), and the longest path B→D is B→C→D (using C). Combining\n  them naively gives A→B→C→B→C→D - which repeats vertices and is INVALID.\n  Because subproblem solutions can INTERFERE with each other (sharing a vertex), the\n  subproblems are not truly independent, and optimal substructure breaks down.\n\nThe critical combined requirement:\n  BOTH properties must hold. Overlapping subproblems alone just tells you recomputation\n  is wasteful. Optimal substructure alone tells you subproblems can be combined, but if\n  they do not overlap, Divide and Conquer is sufficient. Only when BOTH hold is DP\n  the right tool - and then it is often the only tool that works correctly.',
    bullets: [
      '🏗️ Optimal substructure: the optimal whole-problem answer is built from optimal subproblem answers',
      '📍 Shortest Path has it: the A→B portion of the shortest A→C path must itself be the shortest A→B path',
      '🚫 Longest Path does NOT have it: combining longest sub-paths can create invalid (vertex-repeating) paths',
      '⚠️ BOTH properties must hold: overlapping subproblems + optimal substructure = DP is the right paradigm',
    ],
    tip: 'Optimal substructure is the deeper, more subtle property - it is why DP produces CORRECT answers, not just fast ones. A useful test: ask "if I assume the subproblem solutions are optimal, can I prove that assembling them gives the optimal solution to the whole problem?" For shortest paths, yes (proof by contradiction). For longest paths in general graphs, no (subproblems interfere). Whenever you can prove yes, DP is valid. Whenever you cannot, DP may give wrong answers even if it runs fast - a much more dangerous failure mode than just being slow.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'A problem qualifies for Dynamic Programming when it has two properties: __________ subproblems (the same sub-questions recur across separate branches of the call tree) and optimal substructure (optimal whole-problem answers build from optimal subproblem answers).',
    codeParts: ['// A DP problem has TWO required properties:\n// 1. __________ subproblems (same sub-questions recur in different branches)\n// 2. Optimal substructure (optimal answer builds from optimal sub-answers)\n\n// Fibonacci: DOES it have ', ' subproblems?\n// fib(6) -> fib(5) + fib(4)\n//           -> (fib(4)+fib(3)) + (fib(3)+fib(2))\n// fib(4) appears on TWO branches, fib(3) appears TWICE - yes, definitely ', '!\n\n// Merge Sort: does it have ', ' subproblems?\n// Left half [5,2,8] and right half [1,9,3] are COMPLETELY SEPARATE - NO shared sub-questions\n// Merge Sort does NOT have ', ' subproblems - D&C, not DP, is the right tool.'],
    answer: 'overlapping',
    tiles: ['overlapping', 'independent', 'optimal', 'recursive'],
  },
  {
    type: 'theory',
    title: 'Top-Down DP: Memoization - Recursive + Cache 💾',
    text: 'TOP-DOWN DP (memoization) keeps the natural recursive structure of the problem and adds a CACHE that stores each subproblem\'s answer the first time it is computed, returning the cached value instantly on every subsequent request for the same subproblem.\n\nFibonacci with memoization - turning O(2^n) into O(n):\n  function fibMemo(n, memo = new Map()) {\n      if (n <= 1) return n;                              // base case\n      if (memo.has(n)) return memo.get(n);               // CACHE HIT - O(1) reuse, no recomputation\n      const result = fibMemo(n-1, memo) + fibMemo(n-2, memo);   // FIRST TIME - compute it\n      memo.set(n, result);                               // CACHE STORE - never recompute this again\n      return result;\n  }\n\nTracing fibMemo(6) with the cache:\n  fibMemo(6) -> computes fibMemo(5) first:\n    fibMemo(5) -> computes fibMemo(4) first:\n      fibMemo(4) -> computes fibMemo(3) first:\n        fibMemo(3) -> computes fibMemo(2): memo stores {2:1}\n        fibMemo(3) -> asks fibMemo(1)=1:  memo stores {3:2}\n      fibMemo(4) -> asks fibMemo(2) -> CACHE HIT! returns 1 immediately\n      memo stores {4:3}\n    fibMemo(5) -> asks fibMemo(3) -> CACHE HIT! returns 2 immediately\n    memo stores {5:5}\n  fibMemo(6) -> asks fibMemo(4) -> CACHE HIT! returns 3 immediately\n  memo stores {6:8}\n  // Only 11 function calls total, instead of the naive 25 for fib(6)\n  // For fib(50): 99 calls instead of ~2^50 ≈ 1 quadrillion\n\nTime complexity: O(n) - each distinct subproblem (fib(0)..fib(n)) computed ONCE\nSpace complexity: O(n) - for the memo map, PLUS O(n) call stack depth\n\nThe three-line memoization pattern, applicable to ANY recursive function with overlapping subproblems:\n  if (cache.has(key)) return cache.get(key);    // check cache first\n  const result = ... (compute normally) ...;     // compute only on first visit\n  cache.set(key, result);  return result;         // store, then return',
    bullets: [
      '💾 Top-down DP: keep the natural recursive structure, add a Map/object cache to store each subproblem\'s answer',
      '⚡ Cache hit: O(1) lookup replaces an entire recursive subtree - the same savings as a hash table lookup',
      '📊 fibMemo(50): 99 function calls vs 2^50 ≈ 1 quadrillion - the difference DP makes is not incremental, it is dramatic',
      '3️⃣ The three-line pattern: check cache → compute if missing → store result; applies to ANY overlapping-subproblem recursion',
    ],
    tip: 'The three-line memoization pattern is genuinely one of the most powerful algorithmic patterns you can memorize, precisely because it converts ANY recursive function with overlapping subproblems into a DP solution with almost no structural change to the original recursive logic. The recursive skeleton stays identical - you just add a cache around it. This is top-down DP: start from the target problem, recursively descend toward base cases, and cache on the way back up. It is often the easiest first approach to apply to a new DP problem, before deciding whether to also convert to bottom-up.',
  },
  {
    type: 'theory',
    title: 'Bottom-Up DP: Tabulation - Build the Table Iteratively ⬆️',
    text: 'BOTTOM-UP DP (tabulation) eliminates recursion entirely: build a TABLE starting from the base cases, fill it iteratively in a careful order so that whenever dp[i] is needed to compute dp[j], dp[i] is already in the table.\n\nFibonacci with tabulation - same O(n) time, but no call stack at all:\n  function fibTab(n) {\n      if (n <= 1) return n;\n      const dp = new Array(n + 1);\n      dp[0] = 0;    dp[1] = 1;             // BASE CASES filled first\n      for (let i = 2; i <= n; i++) {\n          dp[i] = dp[i-1] + dp[i-2];        // fill left to right: dp[i-1] and dp[i-2] are ALWAYS ready\n      }\n      return dp[n];\n  }\n\nThe DP table for fib(8), filled left to right:\n  Index:  0  1  2  3  4  5  6  7  8\n  dp[]:   0  1  1  2  3  5  8  13 21\n\nComparing Top-Down vs Bottom-Up for Fibonacci:\n  Top-Down (memoization):\n    ✅ Writes code naturally, following the recursive structure\n    ✅ Only computes subproblems that are ACTUALLY NEEDED (lazy evaluation)\n    ❌ Carries the call stack overhead - O(n) stack depth risk for large n in JS\n    ❌ HashMap/object cache has a higher constant-factor overhead than a simple array\n\n  Bottom-Up (tabulation):\n    ✅ No recursion - zero call stack risk, always safe for arbitrarily large n\n    ✅ Direct array indexing - lower constant factor than a HashMap\n    ✅ Natural starting point for SPACE OPTIMIZATION (covered later in this lesson)\n    ❌ Must figure out the correct ORDER to fill the table (not always trivial)\n    ❌ May compute subproblems that are never actually used by the target\n\nWhen to choose which:\n  Start with top-down memoization when first solving a new DP problem - the recursive\n  structure is easier to reason about correctly. Convert to bottom-up tabulation when\n  the recursion depth is a real risk (large n in JavaScript) or when space optimization\n  becomes important, since bottom-up makes it far easier to discard no-longer-needed rows.',
    bullets: [
      '⬆️ Bottom-up DP: fill a DP table starting from base cases, iteratively, in the order dependencies require',
      '🚫 No call stack: bottom-up is always safe for large n in JavaScript - no RangeError risk unlike top-down',
      '📋 Table for fib(8): [0,1,1,2,3,5,8,13,21] - filled left to right, each entry built from the previous two',
      '🔀 Top-down: natural recursive structure, lazy; Bottom-up: iterative, no stack risk, easier to space-optimize',
    ],
    tip: 'The "correct fill order" is the core challenge of bottom-up DP. For Fibonacci it is obvious (left to right, since dp[i] depends on dp[i-1] and dp[i-2]). For 2D DP tables (like Knapsack or LCS, coming later in this lesson) the fill order is less immediately obvious - but the rule is always the same: "Fill dp[i][j] only AFTER every cell that dp[i][j] depends on is already filled." Drawing the dependency arrows between cells first, then determining a fill order that respects all of them, is the reliable way to get the order right on a new problem.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'Bottom-up DP builds a DP __________ iteratively from the base cases upward, in an order where all dependencies of each entry are already filled before that entry is computed - eliminating recursion and call stack risk entirely.',
    codeParts: ['// Bottom-up DP builds a DP __________ iteratively from base cases upward:\n\nfunction fibTab(n) {\n    if (n <= 1) return n;\n    const dp = new Array(n + 1);\n    dp[0] = 0;  dp[1] = 1;      // base cases - fill the ', " first\n    for (let i = 2; i <= n; i++) {\n        dp[i] = dp[i-1] + dp[i-2];     // dp[i-1] and dp[i-2] are already in the ", ' - safe to use\n    }\n    return dp[n];\n}\n\n// Top-down uses a Map cache + recursion (lazy); bottom-up uses an array ', ' + iteration (eager)\n// Bottom-up has zero call stack risk - safe for arbitrarily large n in JavaScript.'],
    answer: 'table',
    tiles: ['table', 'stack', 'cache', 'tree'],
  },
  {
    type: 'theory',
    title: 'How to Identify a DP Problem - The Four Signals 🔍',
    text: 'Not every problem is a DP problem. Four reliable signals indicate that DP is the right approach:\n\nSIGNAL 1 - "Count the ways / how many ways can you...?"\n  • How many distinct ways to reach the Nth step? (Climbing Stairs)\n  • How many unique paths from top-left to bottom-right of a grid?\n  • These questions have overlapping subproblems because each "way" builds on previous ways.\n\nSIGNAL 2 - "Find the minimum / maximum..."\n  • Minimum coins to make change for amount X? (Coin Change)\n  • Maximum value you can fit in a knapsack?\n  • Minimum edit operations to transform one string into another? (Edit Distance)\n  • Optimal substructure: the minimum/maximum for the big problem uses minimums/maximums for subproblems.\n\nSIGNAL 3 - "Is it possible to... / Does a valid combination exist?"\n  • Can you partition an array into two equal-sum subsets? (Partition Equal Subset Sum)\n  • Can you reach the last index? (Jump Game)\n  • These often reduce to "count the ways >= 1" which is a DP counting problem.\n\nSIGNAL 4 - "Find the longest / shortest SUBSEQUENCE or SUBSTRING"\n  • Longest Common Subsequence of two strings?\n  • Longest Increasing Subsequence of an array?\n  • These require comparing prefixes of input(s) against other prefixes - naturally overlapping.\n\nThe three-question checklist to confirm a problem is a DP problem:\n  Q1: "Can I break this into smaller subproblems of the SAME SHAPE?"\n      (if no, DP is wrong; this is the first thing to verify)\n  Q2: "Do the same sub-questions appear in multiple branches?" (overlapping subproblems?)\n      (if no, Divide-and-Conquer suffices; memoization adds cost with no benefit)\n  Q3: "Does the optimal answer for the big problem use optimal answers for the sub-problems?"\n      (if no, DP will produce incorrect answers)\n  All three YES: DP is the right tool. Proceed to define dp[i] and the recurrence.',
    bullets: [
      '1️⃣ Signal 1 - "Count the ways": overlapping sub-counts accumulate into the final count',
      '2️⃣ Signal 2 - "Min/Max": optimal substructure lets you build the global optimum from local optima',
      '3️⃣ Signal 3 - "Is it possible": often reduces to counting ways ≥ 1, a DP counting problem',
      '4️⃣ Signal 4 - "Longest/shortest subsequence": comparing prefixes naturally creates overlapping sub-questions',
    ],
    tip: 'The single most useful habit when starting a new DP problem: define dp[i] (or dp[i][j] for 2D) in ONE clear English sentence BEFORE writing any code. "dp[i] = the minimum number of coins to make change for amount i." "dp[i][j] = the length of the longest common subsequence of the first i characters of string A and the first j characters of string B." A clear state definition almost always makes the recurrence obvious - and an unclear state definition is the most common root cause of incorrect DP solutions. Write the English sentence first, every time.',
  },
  {
    type: 'theory',
    title: 'Classic DP #1: Climbing Stairs 🪜',
    text: 'Problem: You are climbing a staircase with N steps. Each move you can climb 1 or 2 steps. How many distinct ways can you reach the top?\n\nStep 1 - Spot the signals:\n  "How many distinct ways?" → Signal 1 (count the ways) → likely DP\n\nStep 2 - Define the state (ONE clear English sentence):\n  dp[i] = the number of distinct ways to reach step i\n\nStep 3 - Find the recurrence (how does dp[i] relate to smaller subproblems?):\n  To reach step i, you either:\n    • came from step (i-1) by taking 1 step, OR\n    • came from step (i-2) by taking 2 steps\n  So dp[i] = dp[i-1] + dp[i-2]\n  (This is the Fibonacci recurrence - Climbing Stairs IS Fibonacci, in disguise!)\n\nStep 4 - Identify base cases:\n  dp[1] = 1  (only one way to reach step 1: take one step from the ground)\n  dp[2] = 2  (two ways: (1+1) or (2))\n\nStep 5 - Full bottom-up solution:\n  function climbStairs(n) {\n      if (n <= 2) return n;\n      const dp = new Array(n + 1);\n      dp[1] = 1;  dp[2] = 2;\n      for (let i = 3; i <= n; i++) {\n          dp[i] = dp[i-1] + dp[i-2];\n      }\n      return dp[n];\n  }\n\nVerification for n=5:\n  dp[1]=1, dp[2]=2, dp[3]=3, dp[4]=5, dp[5]=8\n  The 8 ways for n=5:\n  11111, 1112, 1121, 1211, 2111, 122, 212, 221 ✓\n\nTime: O(n)  |  Space: O(n) with the table, reducible to O(1) by keeping only dp[i-1] and dp[i-2]',
    bullets: [
      '🪜 State: dp[i] = number of distinct ways to reach step i',
      '🔁 Recurrence: dp[i] = dp[i-1] + dp[i-2] — come from 1 step below OR 2 steps below',
      '🔑 Base cases: dp[1] = 1, dp[2] = 2 — the minimum inputs you can answer directly',
      '💡 Climbing Stairs is Fibonacci in disguise — recognizing this pattern helps identify DP problems faster',
    ],
    tip: 'The four-step process (spot signals → define state → find recurrence → identify base cases) is the universal DP template. Climbing Stairs is the ideal first problem because the recurrence is intuitively obvious once the state is defined: "to get to step i, you had to be at step i-1 or step i-2 just before" is the only logical observation you need. The state definition dp[i] = number of ways to reach step i is the entire key insight - once you have that sentence written down, the recurrence almost writes itself.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'In the Climbing Stairs problem, the recurrence is dp[i] = dp[i-1] + dp[i-__________], because to reach step i you either came from step (i-1) with a 1-step move, or from step (i-2) with a 2-step move.',
    codeParts: ['// Climbing Stairs recurrence: dp[i] = dp[i-1] + dp[i-__________]\n// To reach step i: came from step (i-1) with 1 step, OR step (i-2) with 2 steps\n\nfunction climbStairs(n) {\n    if (n <= 2) return n;\n    const dp = new Array(n + 1);\n    dp[1] = 1;  dp[2] = 2;\n    for (let i = 3; i <= n; i++) {\n        dp[i] = dp[i-1] + dp[i-', '];     // recurrence: two ways to arrive at step i\n    }\n    return dp[n];\n}\n// dp[3] = dp[2]+dp[1] = 2+1 = 3 ways\n// dp[4] = dp[3]+dp[2] = 3+2 = 5 ways\n// dp[5] = dp[4]+dp[3] = 5+3 = 8 ways ✓\n// This IS the Fibonacci recurrence - Climbing Stairs and Fibonacci share the SAME DP structure.'],
    answer: '2',
    tiles: ['2', '1', '3', '0'],
  },
  {
    type: 'theory',
    title: 'Classic DP #2: The 0/1 Knapsack Problem 🎒',
    text: 'Problem: Given N items each with a weight and a value, and a knapsack with capacity W, find the maximum value you can fit WITHOUT exceeding W. Each item can be taken at most once (the "0/1" constraint - take it or leave it).\n\nStep 1 - Signal: "find the maximum value" → Signal 2 (maximize) → DP\n\nStep 2 - Define the state (2D because two varying parameters):\n  dp[i][w] = maximum value achievable using the first i items with capacity exactly w\n\nStep 3 - Recurrence (two choices for each item i):\n  Option A - SKIP item i:  dp[i][w] = dp[i-1][w]  (same capacity, one fewer item to consider)\n  Option B - TAKE item i:  dp[i][w] = dp[i-1][w - weight[i]] + value[i]\n                           (only if weight[i] <= w; take the item, reduce capacity)\n  dp[i][w] = max(Option A, Option B)\n\nStep 4 - Base cases:\n  dp[0][w] = 0 for all w  (no items available → zero value regardless of capacity)\n  dp[i][0] = 0 for all i  (zero capacity → cannot take any item → zero value)\n\nFull implementation:\n  function knapsack(weights, values, W) {\n      const n = weights.length;\n      const dp = Array.from({length: n+1}, () => new Array(W+1).fill(0));\n      for (let i = 1; i <= n; i++) {\n          for (let w = 0; w <= W; w++) {\n              dp[i][w] = dp[i-1][w];                         // always: option SKIP\n              if (weights[i-1] <= w) {                       // can we TAKE this item?\n                  dp[i][w] = Math.max(dp[i][w],\n                      dp[i-1][w - weights[i-1]] + values[i-1]);\n              }\n          }\n      }\n      return dp[n][W];\n  }\n\nWorked example: items=[(w:2,v:3),(w:3,v:4),(w:4,v:5)], W=6\n  Optimal: take items 1+2 → total weight 2+3=5 ≤ 6, total value 3+4=7\n  dp[3][6] = 7 ✓\n\nTime: O(n × W)  |  Space: O(n × W)  [reducible to O(W) with space optimization]',
    bullets: [
      '🎒 State: dp[i][w] = max value using first i items with knapsack capacity w',
      '⚖️ Recurrence: max(SKIP item i, TAKE item i) — the two choices at each step',
      '✅ Take only if weight[i] ≤ w: dp[i][w] = dp[i-1][w - weight[i]] + value[i]',
      '📊 Fill a 2D table (n+1) × (W+1) row by row — each row only looks at the previous row',
    ],
    tip: 'The 0/1 Knapsack is the canonical "two-choice" DP: at each item, you make exactly one binary decision (take or skip), and that decision\'s consequence (reduced capacity vs. unchanged capacity) defines which earlier subproblem you reference. This "take-or-skip" structure recurs in a huge number of important DP problems — Partition Equal Subset Sum, Target Sum, Subset Sum — all of which are disguised knapsack variants. Recognizing "at each step I have a binary choice and a changing parameter" as the knapsack structure is one of the most transferable pattern-recognition skills in DP.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'In the 0/1 Knapsack problem, for each item i and capacity w, the recurrence takes the __________ of two options: skipping item i (keeping dp[i-1][w]) or taking it (dp[i-1][w - weight[i]] + value[i], if it fits).',
    codeParts: ['// Knapsack recurrence: take the __________ of SKIP or TAKE for each item:\n\nfor (let i = 1; i <= n; i++) {\n    for (let w = 0; w <= W; w++) {\n        dp[i][w] = dp[i-1][w];                         // SKIP item i (always an option)\n        if (weights[i-1] <= w) {                       // can we physically TAKE this item?\n            dp[i][w] = Math.', '(\n                dp[i][w],                              // SKIP value\n                dp[i-1][w - weights[i-1]] + values[i-1]  // TAKE value\n            );\n        }\n    }\n}\n// "Take the ', ' of skip vs take" is the CORE of optimization DP problems.\n// Signal 2 (maximize/minimize) always leads to a Math.max or Math.min in the recurrence.'],
    answer: 'max',
    tiles: ['max', 'min', 'sum', 'product'],
  },
  {
    type: 'theory',
    title: 'Classic DP #3: Coin Change - Minimum Coins 🪙',
    text: 'Problem: Given an array of coin denominations and a target amount, find the MINIMUM number of coins needed to make exactly that amount. You have an unlimited supply of each coin denomination.\n\nStep 1 - Signal: "find the minimum" → Signal 2 (minimize) → DP\n\nStep 2 - Define the state:\n  dp[a] = minimum number of coins to make EXACTLY amount a\n  Initialize dp[0] = 0 (zero coins to make zero amount)\n  Initialize dp[a] = Infinity for a > 0 (not yet achieved)\n\nStep 3 - Recurrence (try every coin c ≤ current amount a):\n  For each coin c in coins:\n      if (c <= a) dp[a] = min(dp[a], dp[a - c] + 1)\n  "Using coin c, I need 1 coin PLUS the minimum coins to make the remaining amount (a - c)"\n\nStep 4 - Full bottom-up solution:\n  function coinChange(coins, amount) {\n      const dp = new Array(amount + 1).fill(Infinity);\n      dp[0] = 0;\n      for (let a = 1; a <= amount; a++) {\n          for (const c of coins) {\n              if (c <= a && dp[a - c] + 1 < dp[a]) {\n                  dp[a] = dp[a - c] + 1;\n              }\n          }\n      }\n      return dp[amount] === Infinity ? -1 : dp[amount];\n  }\n\nWorked example: coins=[1,3,4], amount=6\n  dp[0]=0\n  dp[1]: try 1→ dp[0]+1=1. dp[1]=1\n  dp[2]: try 1→ dp[1]+1=2. dp[2]=2\n  dp[3]: try 1→3, try 3→ dp[0]+1=1. dp[3]=1\n  dp[4]: try 1→2, try 3→ dp[1]+1=2, try 4→ dp[0]+1=1. dp[4]=1\n  dp[5]: try 1→2, try 3→ dp[2]+1=3, try 4→ dp[1]+1=2. dp[5]=2\n  dp[6]: try 1→3, try 3→ dp[3]+1=2, try 4→ dp[2]+1=3. dp[6]=2 ✓ (3+3)\n\nWhy a greedy approach (always take largest coin ≤ remaining) FAILS:\n  coins=[1,3,4], amount=6: greedy picks 4, then 1,1 → 3 coins. DP finds 3+3 → 2 coins.\n  This is exactly why Coin Change requires DP, not Greedy.\n\nTime: O(amount × coins)  |  Space: O(amount)',
    bullets: [
      '🪙 State: dp[a] = minimum coins to make EXACTLY amount a; initialize dp[0]=0, all others = Infinity',
      '🔁 Recurrence: dp[a] = min over all coins c of (dp[a-c] + 1) — use 1 coin c, minimize the rest',
      '🚫 Greedy fails: coins=[1,3,4], amount=6 — greedy gives 3 coins (4+1+1), DP finds 2 (3+3)',
      '⚡ This "unbounded" variant allows reusing any coin — the 0/1 Knapsack restricts each item to once',
    ],
    tip: 'Coin Change demonstrates a critical lesson about when Greedy fails: greedy algorithms always make the locally-best choice (largest coin ≤ remaining), but that local choice can prevent reaching the globally-best solution. The classic counterexample (coins=[1,3,4], amount=6) shows greedy choosing 4 first and then being forced into 1+1 (3 total coins), while DP discovers 3+3 (2 total coins) by considering ALL possibilities. Any time you suspect greedy might fail on a problem — especially when the locally-optimal choice could foreclose globally-better options — DP is the tool to reach for.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'In Coin Change, dp[0] is initialized to __________ (zero coins needed to make zero amount), while all other dp[a] values start at Infinity (not yet achievable), and are minimized as each coin is considered.',
    codeParts: ['// Coin Change initializes dp[0] = __________, all others = Infinity:\n\nfunction coinChange(coins, amount) {\n    const dp = new Array(amount + 1).fill(Infinity);\n    dp[0] = ', ';         // __________ coins needed to make amount 0\n    for (let a = 1; a <= amount; a++) {\n        for (const c of coins) {\n            if (c <= a && dp[a - c] + 1 < dp[a]) {\n                dp[a] = dp[a - c] + 1;     // use coin c: 1 coin + min coins for (a-c)\n            }\n        }\n    }\n    return dp[amount] === Infinity ? -1 : dp[amount];\n}\n// dp[0] = ', ' is the anchor: we KNOW making amount 0 costs exactly ', ' coins.\n// Every other entry builds on this anchor through the recurrence.'],
    answer: '0',
    tiles: ['0', '1', '-1', 'Infinity'],
  },
  {
    type: 'theory',
    title: 'Classic DP #4: Longest Common Subsequence (LCS) 🔤',
    text: 'Problem: Given two strings A and B, find the length of their LONGEST COMMON SUBSEQUENCE - the longest sequence of characters that appears in both strings in the same relative order, but NOT necessarily contiguously.\n\nExample: A="ABCBDAB", B="BDCAB"\n  LCS = "BCAB" (length 4) — not a substring (not contiguous), but a subsequence (relative order preserved)\n  Subsequence check: B✓ C✓ A✓ B✓ all appear in BOTH strings in left-to-right order\n\nStep 1 - Signal: "find the longest subsequence" → Signal 4 → DP\n\nStep 2 - Define the state (2D: two varying prefix lengths):\n  dp[i][j] = length of LCS of A[0..i-1] and B[0..j-1]  (first i chars of A, first j chars of B)\n\nStep 3 - Recurrence (two cases based on whether last characters match):\n  CASE 1 - Last characters MATCH (A[i-1] === B[j-1]):\n    They must be in the LCS: dp[i][j] = dp[i-1][j-1] + 1\n    "The LCS includes this matching character, plus the LCS of the shorter prefixes"\n\n  CASE 2 - Last characters DO NOT MATCH:\n    dp[i][j] = max(dp[i-1][j], dp[i][j-1])\n    "Skip A\'s last char OR skip B\'s last char - take whichever gives a longer LCS"\n\nStep 4 - Base cases:\n  dp[0][j] = 0 for all j  (empty string A → LCS length 0)\n  dp[i][0] = 0 for all i  (empty string B → LCS length 0)\n\nFull implementation:\n  function lcs(A, B) {\n      const m = A.length, n = B.length;\n      const dp = Array.from({length: m+1}, () => new Array(n+1).fill(0));\n      for (let i = 1; i <= m; i++) {\n          for (let j = 1; j <= n; j++) {\n              if (A[i-1] === B[j-1]) dp[i][j] = dp[i-1][j-1] + 1;  // match!\n              else dp[i][j] = Math.max(dp[i-1][j], dp[i][j-1]);      // no match - skip one\n          }\n      }\n      return dp[m][n];\n  }\n\nReal-world applications: diff tools (git diff, file comparison), bioinformatics DNA sequence alignment\nTime: O(m × n)  |  Space: O(m × n)  [reducible to O(min(m,n))]',
    bullets: [
      '🔤 State: dp[i][j] = LCS length of first i chars of A and first j chars of B',
      '✅ Match (A[i-1]==B[j-1]): dp[i][j] = dp[i-1][j-1] + 1 — include this matching character',
      '❌ No match: dp[i][j] = max(dp[i-1][j], dp[i][j-1]) — skip A\'s last char OR B\'s last char',
      '🌍 LCS powers git diff, code comparison tools, and DNA sequence alignment in bioinformatics',
    ],
    tip: 'LCS is the gateway to a whole family of "two-sequence DP" problems — problems where the state has two indices (one into each sequence) and the recurrence branches on whether the current characters/elements match. Edit Distance, Shortest Common Supersequence, and many bioinformatics alignment algorithms all follow this exact same 2D DP structure with the same match/no-match branching pattern. Internalizing LCS thoroughly (state definition, both recurrence cases, base cases, fill order) makes all of these related problems immediately approachable.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'In the LCS recurrence, when the current characters MATCH (A[i-1] === B[j-1]), the LCS length is dp[i-1][j-__________] + 1 — we include this matching character and add it to the LCS of the shorter prefixes.',
    codeParts: ['// LCS recurrence: when characters MATCH, dp[i][j] = dp[i-1][j-__________] + 1\n\nfunction lcs(A, B) {\n    const m = A.length, n = B.length;\n    const dp = Array.from({length: m+1}, () => new Array(n+1).fill(0));\n    for (let i = 1; i <= m; i++) {\n        for (let j = 1; j <= n; j++) {\n            if (A[i-1] === B[j-1]) {\n                dp[i][j] = dp[i-1][j-', '] + 1;     // characters MATCH: include this pair, shrink both prefixes\n            } else {\n                dp[i][j] = Math.max(dp[i-1][j], dp[i][j-1]);   // no match: skip one character from one string\n            }\n        }\n    }\n    return dp[m][n];\n}\n// When A[i-1] === B[j-1]: both characters are used in the LCS, so shrink BOTH prefixes by 1: dp[i-1][j-', ']'],
    answer: '1',
    tiles: ['1', '0', '2', 'j'],
  },
  {
    type: 'theory',
    title: 'Classic DP #5: Longest Increasing Subsequence (LIS) 📈',
    text: 'Problem: Given an array of numbers, find the LENGTH of the longest subsequence that is STRICTLY INCREASING (each element larger than the previous).\n\nExample: arr = [10, 9, 2, 5, 3, 7, 101, 18]\n  LIS = [2, 3, 7, 101] or [2, 5, 7, 101] → length 4\n  Note: [2, 5, 7, 18] is also valid (length 4) — multiple valid LIS of the same length may exist\n\nStep 2 - Define the state (1D):\n  dp[i] = length of the LIS that ENDS at index i (must include arr[i] as the last element)\n\nStep 3 - Recurrence:\n  For each j < i where arr[j] < arr[i]:\n      dp[i] = max(dp[i], dp[j] + 1)\n  "arr[i] can extend any increasing subsequence ending at j, where arr[j] < arr[i]"\n\nStep 4 - Base case:\n  dp[i] = 1 for all i  (every element alone is an increasing subsequence of length 1)\n  final answer = max(dp[i]) for all i\n\nFull implementation:\n  function lis(arr) {\n      const n = arr.length;\n      const dp = new Array(n).fill(1);      // base case: each element alone has LIS length 1\n      for (let i = 1; i < n; i++) {\n          for (let j = 0; j < i; j++) {\n              if (arr[j] < arr[i]) {\n                  dp[i] = Math.max(dp[i], dp[j] + 1);\n              }\n          }\n      }\n      return Math.max(...dp);\n  }\n\nTracing [10,9,2,5,3,7,101,18]:\n  dp[0]=1(10), dp[1]=1(9<10), dp[2]=1(2), dp[3]=2(5>2→dp[2]+1=2),\n  dp[4]=2(3>2→dp[2]+1=2), dp[5]=3(7>5→dp[3]+1=3 or 7>3→dp[4]+1=3),\n  dp[6]=4(101>7→dp[5]+1=4), dp[7]=4(18>7→dp[5]+1=4)\n  max(dp) = 4 ✓\n\nTime: O(n²) with this approach | Space: O(n)\nNote: An O(n log n) solution exists using binary search + patience sorting - a key optimization worth knowing\nReal-world use: version control systems, card game optimal strategies, bioinformatics',
    bullets: [
      '📈 State: dp[i] = length of the LIS ending specifically at index i (arr[i] must be the last element)',
      '🔁 Recurrence: dp[i] = max(dp[j]+1) for all j < i where arr[j] < arr[i]',
      '🏁 Base case: dp[i] = 1 for all i — every element alone forms a valid LIS of length 1',
      '⚡ O(n²) DP solution shown; an O(n log n) solution exists with binary search and patience sorting',
    ],
    tip: 'LIS has an elegant O(n log n) solution using patience sorting — building a "piles" array where each pile\'s top card is the smallest possible tail for an increasing subsequence of that length. Binary search finds the right pile for each element in O(log n), giving O(n log n) total. This O(n log n) version is worth knowing because it appears frequently in technical interviews and real performance-critical code, but understanding the O(n²) DP version first is essential — the O(n log n) insight is harder to see without the O(n²) foundation.',
  },
  {
    type: 'theory',
    title: 'Classic DP #6: Edit Distance (Levenshtein Distance) ✏️',
    text: 'Problem: Given two strings A and B, find the MINIMUM number of single-character operations (insert, delete, or replace) to transform A into B.\n\nExample: A="horse", B="ros"\n  horse → rorse (replace h with r)\n  rorse → rose  (delete r)\n  rose  → ros   (delete e)\n  Answer: 3 operations\n\nStep 2 - Define the state (2D, like LCS):\n  dp[i][j] = minimum operations to transform A[0..i-1] into B[0..j-1]\n\nStep 3 - Recurrence (three cases):\n  CASE 1 - Characters MATCH (A[i-1] === B[j-1]):\n    No operation needed: dp[i][j] = dp[i-1][j-1]  (free move)\n\n  CASE 2 - Characters do NOT MATCH (three operations):\n    INSERT into A:  dp[i][j] = dp[i][j-1] + 1\n      (consume B[j-1] by inserting it; A prefix stays the same)\n    DELETE from A:  dp[i][j] = dp[i-1][j] + 1\n      (remove A[i-1]; B prefix stays the same)\n    REPLACE in A:   dp[i][j] = dp[i-1][j-1] + 1\n      (replace A[i-1] with B[j-1]; consume both)\n    dp[i][j] = min(insert, delete, replace)\n\nStep 4 - Base cases:\n  dp[i][0] = i  (transform A\'s first i chars into empty string: i deletions)\n  dp[0][j] = j  (transform empty string into B\'s first j chars: j insertions)\n\nFull implementation:\n  function editDistance(A, B) {\n      const m = A.length, n = B.length;\n      const dp = Array.from({length: m+1}, (_, i) => new Array(n+1).fill(0).map((_, j) => j === 0 ? i : 0));\n      for (let j = 1; j <= n; j++) dp[0][j] = j;\n      for (let i = 1; i <= m; i++) {\n          for (let j = 1; j <= n; j++) {\n              if (A[i-1] === B[j-1]) dp[i][j] = dp[i-1][j-1];\n              else dp[i][j] = 1 + Math.min(dp[i][j-1], dp[i-1][j], dp[i-1][j-1]);\n          }\n      }\n      return dp[m][n];\n  }\n\nTime: O(m×n)  |  Space: O(m×n)  [reducible to O(min(m,n)) with space optimization]\nReal-world uses: spell checkers, DNA sequence alignment, plagiarism detection, git diff',
    bullets: [
      '✏️ State: dp[i][j] = min operations to transform first i chars of A into first j chars of B',
      '✅ Match: dp[i][j] = dp[i-1][j-1] — characters already match, zero cost, consume both',
      '❌ No match: dp[i][j] = 1 + min(insert=dp[i][j-1], delete=dp[i-1][j], replace=dp[i-1][j-1])',
      '🌍 Powers spell checkers, autocorrect, DNA alignment, plagiarism detection, and git diff tools',
    ],
    tip: 'Edit Distance is used inside spell checkers (e.g., "Did you mean X?" suggestions are words within edit distance 1 or 2), DNA sequence alignment tools, and plagiarism detectors. The "three operations" recurrence is the key insight: insert (look left in the table), delete (look up), replace (look diagonally). Once you know where to look in the table for each operation, the recurrence is mechanical. Many interviewers consider Edit Distance the canonical "difficult" 2D DP problem — working through it carefully, understanding what dp[i][j] means and what each case represents, is the highest-value DP study investment for interviews.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'In Edit Distance, when the characters do NOT match, the recurrence is 1 + __________(insert, delete, replace) — taking whichever of the three single-character operations results in the fewest total operations.',
    codeParts: ['// Edit Distance: no match → 1 + __________(insert, delete, replace)\n\nfor (let i = 1; i <= m; i++) {\n    for (let j = 1; j <= n; j++) {\n        if (A[i-1] === B[j-1]) {\n            dp[i][j] = dp[i-1][j-1];           // MATCH: free move, no operation needed\n        } else {\n            dp[i][j] = 1 + Math.', '(\n                dp[i][j-1],         // INSERT: add a char to A (look LEFT in table)\n                dp[i-1][j],         // DELETE: remove a char from A (look UP in table)\n                dp[i-1][j-1]        // REPLACE: swap chars (look DIAGONALLY in table)\n            );\n        }\n    }\n}\n// Signal 2 (minimize) + three operations = Math.', ' in the no-match recurrence\n// "horse" → "ros": 3 operations = editDistance("horse","ros") ✓'],
    answer: 'min',
    tiles: ['min', 'max', 'sum', 'floor'],
  },
  {
    type: 'theory',
    title: 'Space Optimization: From O(n²) to O(n) and O(1) 🗜️',
    text: 'Many DP solutions use more space than strictly necessary. Since each row in a DP table often depends only on the PREVIOUS row (or the previous 1-2 values), the table can be compressed dramatically.\n\nCASE 1 - Fibonacci / Climbing Stairs: O(n) → O(1)\n  dp[i] depends only on dp[i-1] and dp[i-2] - no need to keep the entire array:\n  function climbStairsO1(n) {\n      if (n <= 2) return n;\n      let prev2 = 1, prev1 = 2;\n      for (let i = 3; i <= n; i++) {\n          const curr = prev1 + prev2;\n          prev2 = prev1;\n          prev1 = curr;\n      }\n      return prev1;\n  }\n  Space: O(1) — only two variables maintained, regardless of n\n\nCASE 2 - LCS / Edit Distance: O(m×n) → O(min(m,n))\n  dp[i][j] depends only on dp[i-1][j-1], dp[i-1][j], and dp[i][j-1]:\n  Only the CURRENT ROW and PREVIOUS ROW are ever needed simultaneously:\n  function lcsSpaceOptimized(A, B) {\n      const m = A.length, n = B.length;\n      let prev = new Array(n+1).fill(0);     // the "previous row" (dp[i-1][*])\n      for (let i = 1; i <= m; i++) {\n          const curr = new Array(n+1).fill(0);\n          for (let j = 1; j <= n; j++) {\n              if (A[i-1] === B[j-1]) curr[j] = prev[j-1] + 1;   // diagonal\n              else curr[j] = Math.max(prev[j], curr[j-1]);        // up or left\n          }\n          prev = curr;      // discard old row, advance\n      }\n      return prev[n];\n  }\n  Space: O(n) - just two rows of length n, instead of the full (m+1)×(n+1) table\n\nCASE 3 - 0/1 Knapsack: O(n×W) → O(W)\n  Fill a single 1D dp array of size W+1, iterating BACKWARDS to avoid using the same item twice:\n  function knapsack1D(weights, values, W) {\n      const dp = new Array(W+1).fill(0);\n      for (let i = 0; i < weights.length; i++) {\n          for (let w = W; w >= weights[i]; w--) {   // RIGHT TO LEFT to preserve the 0/1 constraint\n              dp[w] = Math.max(dp[w], dp[w - weights[i]] + values[i]);\n          }\n      }\n      return dp[W];\n  }',
    bullets: [
      '🗜️ Most 2D DP only needs 1-2 rows at a time — O(n²) space can often be reduced to O(n) by reusing rows',
      '⚡ Fibonacci/Climbing Stairs: O(n) → O(1) by keeping only prev1 and prev2 as two variables',
      '📋 LCS/Edit Distance: O(m×n) → O(n) by keeping only the current and previous row',
      '🔁 Knapsack 1D: fill backwards (W → 0) to avoid using item i multiple times — the 0/1 constraint preserved',
    ],
    tip: 'The backwards-fill trick for 0/1 Knapsack in 1D is subtle and important. When filling forwards (0→W), dp[w-weight] for the current row might have ALREADY been updated in this iteration — meaning item i could be counted twice (converting 0/1 into unbounded). Filling backwards (W→0) ensures that when dp[w] references dp[w-weight], that dp[w-weight] still reflects the state from the PREVIOUS item — the 0/1 constraint is preserved. For unbounded knapsack (any item reusable), fill FORWARDS deliberately, to allow multiple uses of the same item.',
  },
  {
    type: 'theory',
    title: 'DP vs Greedy vs Divide-and-Conquer vs Brute Force ⚖️',
    text: 'Understanding WHEN to apply each paradigm is as important as knowing HOW each works.\n\nBRUTE FORCE:\n  Try every possible solution and pick the best.\n  When to use: never for large inputs; useful as a correctness baseline to verify DP answers.\n  Complexity: typically O(2^n) or O(n!) — exponential.\n  DP replaces: when brute force explores SAME subproblems repeatedly.\n\nDIVIDE AND CONQUER:\n  Break into NON-OVERLAPPING subproblems; solve recursively; merge results.\n  When to use: subproblems are independent (Merge Sort, Quick Sort, Binary Search).\n  Complexity: typically O(n log n) — very efficient.\n  Cannot replace DP: D&C memoization gives zero benefit when subproblems are truly independent.\n\nGREEDY:\n  Make the locally-optimal choice at each step; never reconsider.\n  When to use: when a greedy choice is provably safe (doesn\'t foreclose globally-better options).\n  Examples that ARE greedy: Dijkstra\'s (non-negative edges), Prim\'s MST, Huffman coding.\n  When greedy FAILS: Coin Change (shown earlier), 0/1 Knapsack, LCS — local best ≠ global best.\n  Faster than DP when it applies: O(n log n) vs O(n²) or O(n×W).\n\nDYNAMIC PROGRAMMING:\n  Solve OVERLAPPING subproblems exactly once; combine via OPTIMAL SUBSTRUCTURE.\n  When to use: both properties confirmed; greedy fails; brute force is too slow.\n  Complexity: polynomial (usually O(n²) or O(n×W)) — dramatic improvement over brute force.\n  Cannot replace Greedy: DP adds overhead; if greedy is provably correct, use greedy.\n\nDecision flowchart for a new optimization problem:\n  1. Can I show a greedy choice is always safe? → YES: use Greedy (faster)\n  2. Are subproblems independent? → YES: use Divide-and-Conquer\n  3. Do subproblems overlap AND is there optimal substructure? → YES: use DP\n  4. None of the above? → Brute Force (only for very small inputs)',
    bullets: [
      '⚡ Greedy: O(n log n), locally optimal choices, no reconsideration — use when provably safe (Dijkstra, Prim, Huffman)',
      '✂️ Divide-and-Conquer: O(n log n), independent subproblems — Merge Sort, Quick Sort, Binary Search',
      '🧩 DP: polynomial, overlapping subproblems + optimal substructure — when greedy fails and D&C is insufficient',
      '🔥 Brute Force: exponential, useful only as a correctness baseline — never deploy on large inputs',
    ],
    tip: 'The DP-vs-Greedy distinction trips up even experienced programmers. Dijkstra\'s shortest path algorithm looks like it could be a DP problem (it builds up shortest paths from subproblems), but it is fundamentally greedy — it makes an irrevocable local decision (the nearest unvisited node is finalized) at each step, and this local decision is provably safe because of non-negative edge weights. With negative edge weights, Dijkstra\'s greedy choice becomes unsafe — and Bellman-Ford (a true DP algorithm) is needed instead. This exact contrast is one of the clearest illustrations of why DP and Greedy are genuinely different, and why the distinction matters in practice.',
  },
  {
    type: 'theory',
    title: 'Common DP Patterns - The Recurring Templates 🗂️',
    text: 'Most DP problems in practice are variations of a small set of core patterns. Recognizing the pattern is often the hardest step.\n\nPATTERN 1 - LINEAR DP (1D array, each state depends on 1-2 previous states):\n  Problems: Fibonacci, Climbing Stairs, House Robber, Jump Game, Decode Ways\n  Template: dp[i] depends on dp[i-1] and/or dp[i-2]\n  Signal: single sequence, each element\'s optimal answer references nearby elements\n\nPATTERN 2 - TWO-SEQUENCE DP (2D table, comparing two strings/arrays):\n  Problems: LCS, Edit Distance, Shortest Common Supersequence, Interleaving Strings\n  Template: dp[i][j] comparing A[0..i-1] with B[0..j-1]\n  Signal: two input sequences, need to align or compare their elements\n\nPATTERN 3 - KNAPSACK/SUBSET DP (2D table, items + capacity/target):\n  Problems: 0/1 Knapsack, Coin Change, Partition Equal Subset Sum, Target Sum\n  Template: dp[i][w] - first i items, capacity/target w; two choices per item (take/skip)\n  Signal: select items from a set to meet a capacity or sum constraint\n\nPATTERN 4 - INTERVAL DP (2D table, dp[i][j] covers range [i,j]):\n  Problems: Matrix Chain Multiplication, Burst Balloons, Palindrome Partitioning\n  Template: dp[i][j] = optimal cost for the interval [i..j]; split at every k in between\n  Signal: the problem asks about contiguous subarrays/substrings, often with a "split" structure\n\nPATTERN 5 - DP ON TREES (recursion over tree structure with memoization):\n  Problems: Binary Tree Maximum Path Sum, Diameter of Binary Tree, House Robber III\n  Template: recurse on subtrees; each node\'s answer depends on left+right subtree answers\n  Signal: the recursive tree structure IS the subproblem structure\n\nPATTERN 6 - BITMASK DP (dp[mask] where mask represents a set of included elements):\n  Problems: Traveling Salesman Problem, Minimum Cost to Visit All Nodes\n  Template: dp[mask][v] = min cost to visit exactly the nodes in "mask", ending at v\n  Signal: must visit/include ALL elements from a small set (n ≤ 20)',
    bullets: [
      '1️⃣ Linear DP: dp[i] from dp[i-1]/dp[i-2] — Fibonacci, Climbing Stairs, House Robber',
      '2️⃣ Two-Sequence DP: dp[i][j] over two string/array prefixes — LCS, Edit Distance',
      '3️⃣ Knapsack DP: dp[i][w] with take/skip choice — 0/1 Knapsack, Coin Change, Subset Sum',
      '4️⃣ Interval DP: dp[i][j] over subarray [i..j] — Matrix Chain Multiplication, Burst Balloons',
    ],
    tip: 'Pattern recognition is the skill that separates "can solve textbook DP problems" from "can solve novel DP problems." The first step on any new DP problem should be: "Which of the 6 patterns does this most closely resemble?" Matching pattern → recurrence → base cases is faster and more reliable than deriving everything from scratch. In interviews, naming the pattern ("this looks like a knapsack variant") before writing code signals algorithmic maturity and often leads to the right solution faster.',
  },
  {
    type: 'theory',
    title: 'Real-World Applications of Dynamic Programming 🌍',
    text: 'DP is not an academic exercise - it powers real systems you use every day.\n\nSPELL CHECKERS AND AUTOCORRECT:\n  Your phone\'s autocorrect uses Edit Distance to find dictionary words within distance 1 or 2\n  from your typed word. "Did you mean X?" is a DP computation happening in microseconds.\n\nBIOINFORMATICS AND DNA SEQUENCING:\n  Needleman-Wunsch (global alignment) and Smith-Waterman (local alignment) are DP algorithms\n  used to align DNA, RNA, and protein sequences. These are LCS/Edit Distance variants,\n  applied to sequences with 3 billion characters (the human genome). Without DP, sequence\n  alignment would be computationally infeasible.\n\nCOMPILERS AND PARSERS:\n  CYK (Cocke-Younger-Kasami) algorithm uses interval DP to parse strings according to\n  context-free grammars. Most programming language compilers use DP-based techniques\n  for optimization passes: register allocation, instruction scheduling, code size minimization.\n\nFINANCE AND ECONOMICS:\n  Portfolio optimization, option pricing (binomial tree model), and optimal stopping problems\n  (e.g., when to sell a stock, when to stop searching for a better offer) are all DP problems.\n  The Black-Scholes model uses continuous-time DP (Hamilton-Jacobi-Bellman equations).\n\nGAME AI AND REINFORCEMENT LEARNING:\n  DP is the foundation of reinforcement learning - specifically value iteration and policy\n  iteration algorithms, which compute optimal strategies by solving Bellman equations.\n  AlphaGo and similar game AI systems use DP-based value functions as core components.\n\nROUTING PROTOCOLS:\n  Shortest-path DP (Bellman-Ford) runs inside internet routing protocols (RIP protocol).\n  Dijkstra (greedy shortest path) runs inside OSPF and GPS navigation systems.\n\nGIT AND VERSION CONTROL:\n  git diff uses the Myers diff algorithm, an LCS-based DP algorithm, to compute the minimal\n  edit between two file versions. Every git diff you see is a DP output.',
    bullets: [
      '📱 Autocorrect: Edit Distance DP finds dictionary words within distance 1-2 from your typo — microseconds',
      '🧬 Bioinformatics: Needleman-Wunsch and Smith-Waterman are LCS/Edit Distance DP applied to DNA sequences',
      '🎮 Game AI & RL: reinforcement learning\'s value iteration and policy iteration are DP algorithms (Bellman equations)',
      '📁 Git diff: the Myers diff algorithm is LCS-based DP — every git diff output is a DP result',
    ],
    tip: 'Bellman\'s "dynamic programming" name choice was strategic for funding, but the equations he developed — now called Bellman equations — turned out to underpin modern reinforcement learning (RL) over 60 years later. When an RL agent learns to play Go or control a robot, it is solving Bellman equations: "the value of being in this state equals the immediate reward plus the discounted value of the best next state." This is optimal substructure, applied to sequential decision-making under uncertainty. The 1950s mathematical planning framework and the 2016 AlphaGo breakthrough are connected by a direct theoretical line.',
  },
  {
    type: 'complete',
    title: 'Lesson Complete! 🎉',
    text: 'Outstanding — you\'ve mastered Dynamic Programming in full depth!\n\n✅ What is DP: breaks complex problems into OVERLAPPING subproblems, solves each exactly ONCE, stores and reuses results; requires two properties to apply correctly\n✅ overlapping subproblems: the same sub-question arises on multiple separate branches of the call tree — makes recomputation pure waste; distinguishes DP from Divide-and-Conquer\n✅ Optimal substructure: the optimal whole-problem answer builds from optimal subproblem answers; proven by contradiction; Shortest Path has it, Longest Path does not\n✅ Top-down DP (memoization): keep recursive structure, add a Map cache; 3-line pattern: check cache → compute → store; turns O(2^n) Fibonacci into O(n)\n✅ Bottom-up DP (tabulation): fill a DP TABLE iteratively from base cases; no call stack, safe for large n; foundation for space optimization\n✅ table: what bottom-up DP builds — filled left-to-right (or in dependency order) starting from base cases\n✅ Four DP signals: "count the ways" / "min or max" / "is it possible" / "longest-shortest subsequence"\n✅ Four-step DP template: spot the signal → define dp[i] in one English sentence → find the recurrence → identify base cases\n✅ Climbing Stairs: dp[i] = dp[i-1] + dp[i-2]; base cases dp[1]=1, dp[2]=2; recurrence to step (i-2) because 2-step moves exist\n✅ 2: the second term in Climbing Stairs\' recurrence — dp[i] depends on dp[i-1] and dp[i-2]\n✅ 0/1 Knapsack: dp[i][w] = max(skip item i, take item i); Math.MAX of two choices; take only if weight[i]≤w\n✅ max: the operator in Knapsack and all "maximize value" DP recurrences\n✅ Coin Change: dp[a] = min coins for amount a; initialize dp[0]=0, others=Infinity; greedy fails here\n✅ 0: the anchor initialization dp[0]=0 — zero coins to make zero amount\n✅ LCS: dp[i][j] = LCS length of first i chars of A and first j chars of B; match→dp[i-1][j-1]+1; no match→max of skip-A or skip-B\n✅ 1: the diagonal offset in LCS match case — dp[i-1][j-1] when A[i-1]===B[j-1]\n✅ LIS: dp[i] = LIS length ending at index i; base dp[i]=1; recurrence dp[i]=max(dp[j]+1) for j<i where arr[j]<arr[i]; O(n²) DP, O(n log n) with patience sorting\n✅ Edit Distance: dp[i][j] = min ops to transform A[0..i-1] into B[0..j-1]; match=free; no match=1+min(insert,delete,replace)\n✅ min: the operator in Edit Distance and all "minimize operations" DP recurrences\n✅ Space optimization: Fibonacci O(n)→O(1) with two variables; LCS/Edit Distance O(mn)→O(n) with two rows; Knapsack O(nW)→O(W) with backwards fill\n✅ Six DP patterns: Linear, Two-Sequence, Knapsack/Subset, Interval, Tree, Bitmask\n✅ DP vs Greedy vs D&C: Greedy (local-best, O(n log n)); D&C (independent subproblems, O(n log n)); DP (overlapping + optimal substructure, polynomial)\n✅ Real-world: autocorrect (Edit Distance), DNA alignment (LCS variants), Git diff (Myers/LCS), RL/AlphaGo (Bellman equations), compiler optimization',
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

export default function AlgoDynamicProgrammingLessonPage() {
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
