import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

const MAX_HEARTS = 5;

const SLIDES = [
  {
    type: 'theory',
    title: 'What Is an Algorithm? 🧩',
    text: 'An algorithm is a finite, ordered sequence of well-defined instructions that solves a problem or accomplishes a task. Every program ever written is ultimately a set of algorithms.\n\nThe word comes from the name of 9th-century Persian mathematician Muhammad ibn Musa al-Khwarizmi, whose works on arithmetic and algebra introduced systematic step-by-step problem solving to the world.\n\nReal-world algorithm examples:\n• A recipe: exact steps to cook a dish - inputs (ingredients) → process (cooking steps) → output (meal)\n• A GPS route: given start and destination, find the shortest path\n• Google\'s search ranking: given a query, return the most relevant pages\n• A sorting algorithm: given a list, return it in order\n\nAlgorithms are everywhere in daily life - your email spam filter, your bank\'s fraud detection, Netflix\'s recommendation engine, traffic light timing, and every line of code in every app are all algorithms at work.',
    bullets: [
      '📜 The word "algorithm" comes from al-Khwarizmi - 9th-century mathematician',
      '🔢 An algorithm takes input, performs defined steps, and produces output',
      '🌍 Google processes 8.5 billion searches/day - each uses dozens of algorithms',
      '🤖 Machine learning models are algorithms that learn their own rules from data',
    ],
    tip: 'An algorithm is not the same as a program. An algorithm is the idea - the logical steps. A program is one possible implementation of that idea in a specific language. Merge sort is one algorithm; it can be implemented in Python, Java, C++, or any other language.',
  },
  {
    type: 'theory',
    title: 'Properties of a Good Algorithm ✅',
    text: 'Not every set of steps qualifies as a valid algorithm. A correct algorithm must have five essential properties:\n\n1. FINITENESS - It must terminate after a finite number of steps. An infinite loop is not an algorithm.\n\n2. DEFINITENESS - Every step must be precisely and unambiguously defined. "Do something clever" is not a valid step.\n\n3. INPUT - It takes zero or more inputs (data it operates on).\n\n4. OUTPUT - It produces at least one output (the result).\n\n5. EFFECTIVENESS - Every step must be basic enough to be carried out exactly and in finite time - no steps like "find the largest prime number."\n\nBeyond correctness, good algorithms are also evaluated on:\n• EFFICIENCY - uses minimal time and memory resources\n• CLARITY - easy to understand, explain, and maintain\n• GENERALITY - solves a broad class of problems, not just one specific case\n• CORRECTNESS - produces the right answer for all valid inputs, including edge cases',
    bullets: [
      '🔁 An infinite loop violates finiteness - it can never be a valid algorithm',
      '🎯 Definiteness: "sort in ascending order" is precise; "sort nicely" is not',
      '⚡ Efficiency matters enormously: a 10× faster algorithm on 1 billion items saves hours',
      '🧪 Edge cases: does your algorithm handle empty lists, negative numbers, duplicates?',
    ],
    tip: 'The Halting Problem (Alan Turing, 1936) proved that no algorithm can determine, for every possible program and input, whether that program will eventually halt or run forever. This is a fundamental limit of what algorithms can do - some problems are provably unsolvable by any algorithm.',
  },
  {
    type: 'theory',
    title: 'Pseudocode and Flowcharts - Designing Before Coding 📝',
    text: 'Before writing code, experienced programmers express their algorithm in pseudocode or flowcharts - abstract representations that capture logic without syntax.\n\nPseudocode:\nStructured English that looks like code but isn\'t tied to any language:\n\nFUNCTION findMax(list):\n  max ← list[0]\n  FOR each item IN list:\n    IF item > max:\n      max ← item\n  RETURN max\n\nPseudocode benefits:\n• Language-agnostic - communicate with any programmer\n• Focus on logic, not syntax errors\n• Easy to review and modify before implementation\n• Standard in textbooks, technical interviews, and whiteboards\n\nFlowcharts use standard shapes:\n• Oval - Start / End\n• Rectangle - Process / instruction\n• Diamond - Decision (yes/no branch)\n• Parallelogram - Input / Output\n• Arrow - Flow direction\n\nFlowcharts are excellent for visualizing branching logic and loops, especially when explaining algorithms to non-programmers.',
    bullets: [
      '📐 Pseudocode is the universal language of algorithm design - used in every CS textbook',
      '💼 Technical interviews often ask you to write pseudocode on a whiteboard first',
      '🔷 Flowchart diamond shapes = decision points (if/else, while, for)',
      '🏗️  Planning with pseudocode catches logic errors before you write a single line of code',
    ],
    tip: 'The best programmers design first, code second. Writing pseudocode forces you to think about every case - what happens with empty input? Negative numbers? Duplicates? Resolving these in pseudocode takes minutes; fixing them in production code can take days.',
  },
  {
    type: 'theory',
    title: 'Time Complexity and Big-O Notation ⏱️',
    text: 'How do we measure algorithm efficiency? We use Big-O notation - a mathematical way to describe how an algorithm\'s running time grows as the input size (n) grows.\n\nBig-O describes the worst-case upper bound:\n\nO(1) - Constant time:\nSame speed regardless of input size.\nExample: access array[5], look up a hash table key\n\nO(log n) - Logarithmic time:\nEach step halves the remaining work. Extremely fast.\nExample: binary search in a sorted list of 1 billion items → only 30 steps\n\nO(n) - Linear time:\nWork scales proportionally to input size.\nExample: find the max value in an unsorted list\n\nO(n log n) - Linearithmic time:\nOptimal for comparison-based sorting.\nExample: merge sort, quicksort (average)\n\nO(n²) - Quadratic time:\nNested loops over the input. Slow for large n.\nExample: bubble sort, checking every pair of items\n\nO(2ⁿ) - Exponential time:\nDoubles with each added element. Only feasible for very small n.\nExample: brute-force all subsets, some recursive Fibonacci implementations\n\nO(n!) - Factorial time:\nUnimaginably slow. n=20 means 2,432,902,008,176,640,000 operations.\nExample: brute-force traveling salesman problem',
    bullets: [
      '⚡ O(log n): binary search on 1 billion items takes just 30 comparisons',
      '🐢 O(n²): bubble sort on 1 million items → 1 trillion operations (hours)',
      '💥 O(2ⁿ): n=50 → 1,125,899,906,842,624 operations - age of universe to finish',
      '📊 Growth order: O(1) < O(log n) < O(n) < O(n log n) < O(n²) < O(2ⁿ) < O(n!)',
    ],
    tip: 'Big-O drops constants and lower-order terms: O(3n + 100) simplifies to O(n). This is because as n approaches infinity, constant factors become irrelevant. An O(n) algorithm will always eventually beat O(n²) no matter how large the constants - for large enough input.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'Binary search finds a value in a sorted list by halving the search space each step. Its time complexity is O(log ________), meaning 1 billion items only needs 30 steps.',
    codeParts: ['# Binary search time complexity\nimport math\nitems = 1_000_000_000\nsteps = math.log2(items)\nprint(f"O(log {chr(110)}): {items:,} items → {steps:.0f} steps")\n# n = ', ''],
    answer: 'n',
    tiles: ['n', 'n²', '1', '2ⁿ'],
  },
  {
    type: 'theory',
    title: 'Space Complexity - Memory Efficiency 💾',
    text: 'Alongside time complexity, algorithms are also analyzed for space complexity - how much memory they use relative to input size.\n\nAuxiliary Space: extra memory beyond the input itself that an algorithm requires.\n\nO(1) space - Constant extra memory:\nAlgorithm uses a fixed amount of extra variables regardless of input size.\nExample: in-place sorting (swapping elements within the original array)\n\nO(n) space - Linear extra memory:\nAlgorithm needs memory proportional to input size.\nExample: merge sort (needs a copy of the array to merge into)\n\nO(log n) space - Logarithmic extra memory:\nTypical of recursive algorithms that go log n levels deep.\nExample: binary search (recursive call stack)\n\nO(n²) space - Quadratic extra memory:\nExample: storing an n×n adjacency matrix for a graph\n\nTime-Space Trade-offs:\nOften, using more memory makes an algorithm faster.\n• Memoization: store computed results to avoid recomputation (trade space for time)\n• Hash tables: use O(n) space to achieve O(1) lookup instead of O(n) linear search\n• Caching: browsers store web pages in memory to avoid re-downloading them\n\nIn-place algorithms modify the input directly with O(1) extra space - important when memory is constrained (embedded systems, mobile devices).',
    bullets: [
      '🔄 Merge sort: O(n log n) time but O(n) space - needs extra array for merging',
      '⚡ Hash table lookup: O(1) time but O(n) space - pays memory for speed',
      '📱 Embedded devices (IoT sensors): may have only 2 KB RAM - O(1) space critical',
      '🧠 Recursive algorithms use O(depth) stack space - deep recursion can overflow',
    ],
    tip: 'Stack overflow errors in recursion happen because each recursive call adds a frame to the call stack. If a function recurses 10,000 levels deep, that\'s 10,000 stack frames - often exceeding the default stack size limit. Deep recursion should be converted to iteration or use tail-call optimization.',
  },
  {
    type: 'theory',
    title: 'Searching Algorithms - Finding What You Need 🔍',
    text: 'Searching is one of the most fundamental operations in computing. Two classic approaches:\n\nLinear Search - O(n):\nCheck every element one by one until found or exhausted.\n• Works on any list - unsorted or sorted\n• Simple to implement\n• Worst case: element is at the end or not present → n comparisons\n• When to use: small lists, or when the list is unsorted\n\nAlgorithm:\n  FOR i FROM 0 TO n-1:\n    IF list[i] == target: RETURN i\n  RETURN -1  (not found)\n\nBinary Search - O(log n):\nRepeatedly halve the search space. Requires a SORTED list.\n1. Set low = 0, high = n-1\n2. Find mid = (low + high) / 2\n3. If list[mid] == target → found!\n4. If list[mid] < target → search right half (low = mid + 1)\n5. If list[mid] > target → search left half (high = mid - 1)\n6. Repeat until found or low > high\n\nPower of binary search:\n1,000 items → max 10 comparisons\n1,000,000 items → max 20 comparisons\n1,000,000,000 items → max 30 comparisons\n\nThis logarithmic scaling is why sorted databases can answer queries in milliseconds despite having billions of records.',
    bullets: [
      '📋 Linear search: best O(1), worst O(n), average O(n/2)',
      '🎯 Binary search: always O(log n) - but input MUST be sorted first',
      '💡 Sorting + binary search: O(n log n) + O(log n) - worth it for repeated lookups',
      '🌐 Database indexes work exactly like binary search on sorted key columns',
    ],
    tip: 'Binary search is why phone books worked. A 500-page phone book can be searched in at most 9 "open to the middle" operations (log₂ 500 ≈ 9). Librarians, dictionary publishers, and database engineers all rediscovered binary search independently because it\'s the naturally optimal way to search sorted data.',
  },
  {
    type: 'theory',
    title: 'Sorting Algorithms - Ordering the World 📊',
    text: 'Sorting is arguably the most studied problem in computer science. It underlies databases, search, binary search, and countless other algorithms.\n\nBubble Sort - O(n²) time, O(1) space:\nRepeatedly swap adjacent elements that are out of order. Easy to understand, terrible for large data. Named for the way large elements "bubble up" to the end.\n\nSelection Sort - O(n²) time, O(1) space:\nFind the minimum element, place it at the front, repeat for the remaining elements.\n\nInsertion Sort - O(n²) worst, O(n) best time, O(1) space:\nBuild the sorted array one element at a time, inserting each into its correct position. Very fast on nearly-sorted data.\n\nMerge Sort - O(n log n) time, O(n) space:\nDivide the list in half, sort each half recursively, then merge. Guaranteed O(n log n) in all cases. Stable (preserves order of equal elements).\n\nQuick Sort - O(n log n) avg, O(n²) worst, O(log n) space:\nChoose a "pivot," partition elements smaller/larger around it, recurse. Fastest in practice on average - best cache performance. Python\'s sorted() and Java\'s Arrays.sort() use variations.\n\nHeap Sort - O(n log n) time, O(1) space:\nBuild a max-heap, repeatedly extract the maximum. In-place and O(n log n) guaranteed.\n\nCounting / Radix Sort - O(n + k) time:\nNon-comparison sorts - exploit the structure of the data. Can beat O(n log n) for integers.',
    bullets: [
      '🏆 Real-world choice: Timsort (Python/Java) - hybrid merge+insertion, O(n log n)',
      '⚡ Quicksort is usually fastest in practice due to cache locality despite O(n²) worst case',
      '🔀 Merge sort is preferred when stability matters (equal elements keep original order)',
      '📊 Radix sort sorts 1M integers faster than merge sort - O(n) for fixed-width integers',
    ],
    tip: 'Python\'s built-in sort (Timsort) was invented by Tim Peters in 2002. It detects existing order in real-world data (which is rarely random) and exploits it. On nearly-sorted data it runs in O(n); on random data O(n log n). It\'s now used in Java, Android, V8 JavaScript, and Swift.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'Merge sort and quicksort both achieve O(n log n) average time. The sorting strategy that splits a list in half, sorts each half recursively, then combines them is called __________ sort.',
    codeParts: ['# Optimal comparison-based sorting\ndef ', '_sort(arr):\n    if len(arr) <= 1:\n        return arr\n    mid = len(arr) // 2\n    left = ', '_sort(arr[:mid])\n    right = ', '_sort(arr[mid:])\n    return merge(left, right)  # O(n log n)'],
    answer: 'merge',
    tiles: ['merge', 'quick', 'bubble', 'heap'],
  },
  {
    type: 'theory',
    title: 'Recursion - Functions That Call Themselves 🔄',
    text: 'Recursion is when a function calls itself to solve a smaller version of the same problem. It is one of the most powerful and elegant ideas in all of computer science.\n\nEvery recursive algorithm has two parts:\n1. BASE CASE - the condition where recursion stops (prevents infinite loops)\n2. RECURSIVE CASE - the function calling itself with a simpler input\n\nClassic example - Factorial (n!):\nn! = n × (n-1) × (n-2) × ... × 1\n  FUNCTION factorial(n):\n    IF n == 0: RETURN 1          ← base case\n    RETURN n × factorial(n - 1)  ← recursive case\n  factorial(5) = 5 × 4 × 3 × 2 × 1 = 120\n\nThe Call Stack:\nEach recursive call is pushed onto the call stack. When the base case is reached, calls unwind (pop) in reverse order:\nfactorial(5) → factorial(4) → factorial(3) → factorial(2) → factorial(1) → factorial(0)\n               ← 1 ← 1×1=1 ← 2×1=2 ← 3×2=6 ← 4×6=24 ← 5×24=120\n\nRecursion is natural for:\n• Tree and graph traversal\n• Divide-and-conquer algorithms (merge sort, binary search)\n• Parsing nested structures (JSON, HTML, math expressions)\n• Fractal generation\n• Backtracking (maze solving, Sudoku)',
    bullets: [
      '📚 Call stack grows with each recursive call - too deep = stack overflow',
      '🌳 Recursion mirrors the structure of trees: node → left subtree → right subtree',
      '🔄 Tail recursion: when the recursive call is the very last operation - compilers optimize this into a loop',
      '⚡ Python default recursion limit: 1,000 levels (adjustable with sys.setrecursionlimit)',
    ],
    tip: 'The Fibonacci sequence naively computed with recursion - fib(n) = fib(n-1) + fib(n-2) - is O(2ⁿ) because it recomputes the same values exponentially. fib(50) requires over 1 trillion calls. Adding memoization (caching results) reduces this to O(n). This is the classic argument for dynamic programming.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'Every recursive function needs a __________ case - the condition that stops the recursion and prevents an infinite loop.',
    codeParts: ['def factorial(n):\n    if n == 0:          # the __________ case\n        return 1\n    return n * factorial(n - 1)\n\n# Without the ', ' case: infinite recursion → stack overflow!'],
    answer: 'base',
    tiles: ['base', 'edge', 'stop', 'null'],
  },
  {
    type: 'theory',
    title: 'Divide and Conquer - Split, Solve, Combine 🪓',
    text: 'Divide and Conquer is an algorithm design paradigm with three steps:\n1. DIVIDE - break the problem into smaller subproblems\n2. CONQUER - solve each subproblem recursively\n3. COMBINE - merge the subproblem solutions into the final answer\n\nThis approach reduces complex problems to manageable ones and often achieves O(n log n) time.\n\nClassic Divide-and-Conquer algorithms:\n\nMerge Sort:\nDivide array in half → sort each half → merge the two sorted halves\nT(n) = 2T(n/2) + O(n) → O(n log n)\n\nQuick Sort:\nChoose pivot → partition array → recursively sort left and right partitions\nT(n) = 2T(n/2) + O(n) → O(n log n) average\n\nBinary Search:\nCompare middle element → search only the relevant half → repeat\nT(n) = T(n/2) + O(1) → O(log n)\n\nKaratsuba Multiplication:\nMultiply large numbers faster than the schoolbook O(n²) method\nAchieves O(n^1.585) - used in Python\'s big integer arithmetic\n\nStrassen\'s Matrix Multiplication:\nMultiply n×n matrices in O(n^2.807) instead of O(n³)\nUsed in numpy for large matrix operations',
    bullets: [
      '📐 Master Theorem: T(n) = aT(n/b) + O(nᵈ) solves divide-and-conquer recurrences',
      '🔢 Karatsuba: Python uses it automatically for integers > ~70 digits',
      '🗂️  Merge sort was invented by John von Neumann in 1945 - same year as ENIAC',
      '⚡ D&C parallelizes naturally: each subproblem can run on a separate CPU core',
    ],
    tip: 'The Master Theorem is a formula for solving divide-and-conquer recurrences. For T(n) = 2T(n/2) + O(n): a=2, b=2, d=1. Since log_b(a) = log₂(2) = 1 = d, the result is O(n log n). This is why both merge sort and quicksort are O(n log n) despite looking very different.',
  },
  {
    type: 'theory',
    title: 'Dynamic Programming - Solving Overlapping Subproblems 🧮',
    text: 'Dynamic Programming (DP) solves problems by breaking them into overlapping subproblems, solving each subproblem once, and storing the results to avoid redundant recomputation.\n\nDP applies when a problem has two properties:\n1. OVERLAPPING SUBPROBLEMS - same subproblems appear multiple times\n2. OPTIMAL SUBSTRUCTURE - optimal solution uses optimal solutions to subproblems\n\nTwo DP approaches:\n\nTop-Down (Memoization):\nSolve recursively but cache results in a memo table.\n  memo = {}\n  FUNCTION fib(n):\n    IF n in memo: RETURN memo[n]\n    IF n <= 1: RETURN n\n    memo[n] ← fib(n-1) + fib(n-2)\n    RETURN memo[n]\n  fib(50): O(n) instead of O(2ⁿ) - a trillion times faster\n\nBottom-Up (Tabulation):\nSolve smallest subproblems first, build up to the final answer.\n  dp[0] ← 0, dp[1] ← 1\n  FOR i FROM 2 TO n:\n    dp[i] ← dp[i-1] + dp[i-2]\n  RETURN dp[n]\n\nClassic DP problems:\n• Fibonacci - O(2ⁿ) → O(n) with DP\n• Longest Common Subsequence - diff/patch tools, DNA alignment\n• 0/1 Knapsack - packing optimization\n• Shortest Path (Bellman-Ford) - GPS routing\n• Edit Distance (Levenshtein) - spell checkers, Git diff',
    bullets: [
      '🚀 DP transforms O(2ⁿ) problems into O(n) or O(n²) - a fundamental technique',
      '🧬 DNA sequence alignment (Smith-Waterman) uses DP - crucial for genomics',
      '📝 Git\'s diff algorithm: LCS-based DP to find what changed between file versions',
      '📦 Amazon\'s warehouse optimization, airline seat pricing - all DP variants',
    ],
    tip: '"Dynamic Programming" was coined by Richard Bellman in the 1950s. He chose the name deliberately to hide the mathematical nature of his work from a US Secretary of Defense who "had a pathological fear of research." The "programming" in the name refers to mathematical programming (optimization), not computer programming.',
  },
  {
    type: 'theory',
    title: 'Greedy Algorithms - Locally Optimal Choices 🥇',
    text: 'A Greedy algorithm makes the locally optimal choice at each step, hoping this leads to a globally optimal solution. Unlike DP (which considers all subproblems), greedy is simpler and faster - but only correct for specific problem structures.\n\nGreedy works when:\n• Greedy choice property: locally optimal choices lead to globally optimal solution\n• Optimal substructure: optimal solution contains optimal sub-solutions\n\nClassic Greedy algorithms:\n\nCoin Change (greedy works for standard coin systems):\nMake change for $0.67 using fewest coins:\n→ Take largest coin ≤ remaining: 50¢, then 10¢, then 5¢, then 2×1¢\n→ 5 coins (greedy is optimal for USD coins, but NOT all coin systems)\n\nInterval Scheduling (Activity Selection):\nSchedule maximum non-overlapping activities:\n→ Always pick the activity that ends earliest\n→ O(n log n) - provably optimal\n\nHuffman Coding (optimal prefix-free encoding):\n→ Assign shorter codes to more frequent characters\n→ Basis of DEFLATE, ZIP, PNG compression\n\nDijkstra\'s Shortest Path:\n→ Always process the nearest unvisited node next\n→ O((V + E) log V) with a priority queue\n\nWhen Greedy Fails:\nCoin change with coins {1, 3, 4}: making change for 6\nGreedy: 4+1+1 = 3 coins | Optimal: 3+3 = 2 coins',
    bullets: [
      '⏱️  Greedy is faster than DP - no memoization table, just one pass',
      '🗺️  Dijkstra (greedy) powers GPS routing in Google Maps, Apple Maps',
      '🌳 Huffman tree (greedy) is inside every ZIP file and JPEG you\'ve ever used',
      '⚠️  Greedy is not always correct - always prove the greedy choice property first',
    ],
    tip: 'Prim\'s and Kruskal\'s algorithms for Minimum Spanning Trees are both greedy and both provably optimal. Kruskal\'s sorts edges by weight and greedily adds the smallest edge that doesn\'t create a cycle - used in network design, cluster analysis, and image segmentation.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'Dynamic programming avoids recomputing the same results by storing them in a cache. The top-down DP technique that caches recursive results is called __________.',
    codeParts: ['# Top-down dynamic programming\nfrom functools import lru_cache\n\n@lru_cache(maxsize=None)  # this IS ', '\ndef fib(n):\n    if n <= 1: return n\n    return fib(n-1) + fib(n-2)\n\nprint(fib(50))  # instant - O(n) not O(2ⁿ)'],
    answer: 'memoization',
    tiles: ['memoization', 'tabulation', 'recursion', 'iteration'],
  },
  {
    type: 'theory',
    title: 'Graph Algorithms - BFS and DFS 🕸️',
    text: 'Graphs model relationships between objects: cities and roads, users and friendships, web pages and links, dependencies in software. Graph traversal algorithms visit every node systematically.\n\nBreadth-First Search (BFS) - O(V + E):\nExplore all neighbors at the current level before going deeper. Uses a QUEUE.\n• Visits nodes level by level (closest first)\n• Guarantees shortest path in unweighted graphs\n• Applications: social network "degrees of separation," GPS (unweighted), web crawlers, level-order tree traversal\n\nAlgorithm:\n  ENQUEUE start node; mark as visited\n  WHILE queue not empty:\n    node ← DEQUEUE\n    FOR each neighbor of node:\n      IF not visited: ENQUEUE; mark visited\n\nDepth-First Search (DFS) - O(V + E):\nExplore as far as possible along each branch before backtracking. Uses a STACK (or recursion).\n• Dives deep before exploring siblings\n• Applications: maze solving, cycle detection, topological sort, connected components, solving puzzles\n\nDijkstra\'s Algorithm - O((V+E) log V):\nFinds shortest path from source to all other nodes in weighted graphs.\n• Uses a priority queue (min-heap) - always expand the cheapest unvisited node\n• Powers GPS routing: Google Maps finds shortest-time path across millions of road segments\n\nBFS vs DFS:\n• Shortest path → BFS\n• Deep exploration / backtracking → DFS\n• Weighted shortest path → Dijkstra',
    bullets: [
      '🔵 BFS uses a Queue (FIFO); DFS uses a Stack (LIFO) or recursion',
      '📡 BFS: Facebook\'s "People You May Know" - BFS up to 3 degrees of separation',
      '🌐 Google\'s original PageRank: DFS-like traversal of the entire web graph',
      '🗺️  Dijkstra on 50M road nodes: Google Maps finds your route in under 1 second',
    ],
    tip: 'A* search (used in game AI, robotics, and GPS) is Dijkstra\'s algorithm extended with a heuristic - an estimate of remaining distance. By prioritizing nodes that are both close and pointed in the right direction, A* finds shortest paths dramatically faster than plain Dijkstra on large graphs.',
  },
  {
    type: 'theory',
    title: 'Backtracking - Trying Every Possibility Smartly 🔙',
    text: 'Backtracking is a systematic method for solving problems by trying every possible option and abandoning ("backtracking") a path as soon as it\'s determined to be invalid.\n\nIt\'s a refined brute force - smarter because it prunes entire branches of the search space early.\n\nBacktracking template:\n  FUNCTION solve(state):\n    IF state is a solution: RECORD and return\n    FOR each choice in valid_choices(state):\n      IF choice is valid:\n        APPLY choice\n        solve(new_state)     ← recurse deeper\n        UNDO choice          ← backtrack\n\nClassic backtracking problems:\n• N-Queens: place N chess queens on an N×N board so none attack each other\n• Sudoku solver: fill 9×9 grid satisfying row/column/box constraints\n• Maze solving: try each direction, backtrack when hitting a dead end\n• Subset sum: find subsets that sum to a target value\n• Cryptarithmetic: SEND + MORE = MONEY (assign digits to letters)\n\nBacktracking is exhaustive but smart:\n• Sudoku brute force: 9^81 ≈ 10^77 possibilities\n• Backtracking with constraint propagation: typically solves any valid Sudoku in microseconds\n\nPruning - the key optimization:\nIf we\'ve already placed a queen in column 3, no future placement in column 3 can succeed. We skip the entire subtree immediately.',
    bullets: [
      '♟️  N-Queens with backtracking solves 8-queens in microseconds (vs 4 billion brute force)',
      '🧩 Every Sudoku app uses backtracking with constraint propagation',
      '🔑 Constraint propagation reduces the search space before even trying',
      '🎮 Minesweeper solvers, word search generators - all backtracking at heart',
    ],
    tip: 'The minimax algorithm - used by chess engines and game AI - is a form of backtracking. It explores all possible future moves (to a set depth), evaluates board positions, and backtracks to find the move that maximizes your score while minimizing your opponent\'s. Chess engines today evaluate millions of positions per second.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'Graph traversal that explores all neighbors at the current level before going deeper - and finds the shortest path in unweighted graphs - is called __________ First Search.',
    codeParts: ['from collections import deque\n\ndef ', '_first_search(graph, start):\n    visited = set()\n    queue = deque([start])    # uses a QUEUE\n    visited.add(start)\n    while queue:\n        node = queue.popleft()\n        for neighbor in graph[node]:\n            if neighbor not in visited:\n                visited.add(neighbor)\n                queue.append(neighbor)'],
    answer: 'Breadth',
    tiles: ['Breadth', 'Depth', 'Width', 'Level'],
  },
  {
    type: 'theory',
    title: 'Computational Thinking - Problem Solving Like a Computer Scientist 🧠',
    text: 'Computational thinking is a set of problem-solving approaches inspired by computer science that apply to any domain - not just programming. It was formalized by Jeanette Wing at Carnegie Mellon in 2006.\n\nThe four pillars:\n\n1. DECOMPOSITION:\nBreak complex problems into smaller, manageable sub-problems.\n"Build a search engine" → index pages + parse queries + rank results + serve responses\nEach sub-problem is then independently solvable.\n\n2. PATTERN RECOGNITION:\nIdentify similarities, trends, and regularities in problems and data.\nSolving a new sorting problem? Recognize patterns from known sorting algorithms.\nSeeing seasonal sales spikes? Pattern in data → predictive model.\n\n3. ABSTRACTION:\nFocus on essential information, ignoring irrelevant detail.\nA map abstracts reality: shows roads and cities, omits every blade of grass.\nA function abstracts implementation: call sort(), don\'t care how it works.\n\n4. ALGORITHM DESIGN:\nCreate a step-by-step solution that can be executed reliably.\nPseudocode → refine → code → test → optimize.\n\nComputational thinking applies to:\n• Biology: model protein folding as a graph problem\n• Economics: model market dynamics as algorithmic agents\n• Engineering: decompose bridge design into load, materials, geometry sub-problems\n• Medicine: diagnose by systematically ruling out conditions (backtracking!)',
    bullets: [
      '🔬 Wing\'s 2006 paper: "Computational Thinking" - now taught in K-12 worldwide',
      '🧩 Decomposition mirrors software architecture: split into services, modules, functions',
      '🗺️  Abstraction: GPS uses simplified road graphs - not physical road width or surface texture',
      '🔄 Algorithm design: the output of decomposition + pattern recognition + abstraction',
    ],
    tip: 'Abstraction is the single most powerful idea in computer science. Operating systems abstract hardware. Programming languages abstract machine code. Libraries abstract algorithms. The internet abstracts physical networks. Each abstraction layer lets you build complexity without managing everything below it.',
  },
  {
    type: 'theory',
    title: 'Problem-Solving Strategies - Polya\'s Method 📋',
    text: 'George Polya\'s 1945 book "How to Solve It" defined a four-step problem-solving framework used by mathematicians and programmers ever since:\n\nStep 1 - UNDERSTAND THE PROBLEM:\n• What are the inputs? What is the expected output?\n• What are the constraints? (size limits, time limits, edge cases)\n• Restate the problem in your own words\n• Draw examples, especially small and edge cases\n\nStep 2 - DEVISE A PLAN:\n• Have I solved a similar problem before?\n• Can I simplify it? (reduce to a known problem)\n• What algorithm pattern fits? (sorting? searching? DP? greedy?)\n• Write pseudocode before writing any actual code\n\nStep 3 - EXECUTE THE PLAN:\n• Implement step by step - don\'t try to write everything at once\n• Test with small examples as you go\n• Handle edge cases (empty input, single element, negative numbers, overflow)\n\nStep 4 - REVIEW AND IMPROVE:\n• Does it produce correct output for all test cases?\n• Can it be made faster (better Big-O)?\n• Can it be made cleaner and more readable?\n• What would break it? (adversarial inputs)\n\nFor coding interviews: always verbalize your thinking, ask clarifying questions, and code the brute-force first before optimizing.',
    bullets: [
      '📖 Polya\'s "How to Solve It" (1945) - still a bestseller in mathematics education',
      '🧪 "Test as you go" prevents the horror of debugging 500 untested lines at once',
      '💼 Coding interviews follow Polya: understand → plan → code → test → optimize',
      '🔎 Edge cases that trip up beginners: empty list, list of 1, all-same elements, overflow',
    ],
    tip: 'The best approach in a technical interview is: 1) Ask clarifying questions. 2) Give the brute-force solution and its complexity. 3) Optimize from there. Interviewers want to see your thought process. A working O(n²) solution explained clearly beats an O(n) solution you can\'t explain.',
  },
  {
    type: 'theory',
    title: 'P vs NP - The Million-Dollar Question 🏆',
    text: 'One of the deepest unsolved questions in mathematics and computer science:\n\nP (Polynomial time):\nProblems solvable in O(n^k) time - "easy" problems.\nExamples: sorting, searching, shortest path, matrix multiplication\n\nNP (Nondeterministic Polynomial time):\nProblems where a proposed solution can be VERIFIED in polynomial time.\nFinding the solution may take exponential time - "hard" to solve.\nExamples: Sudoku, Traveling Salesman Problem, SAT (Boolean satisfiability)\n\nP = NP? - The unsolved question:\nDoes "easy to verify" imply "easy to solve"?\nIf P = NP: encryption would break instantly (finding keys would be as easy as checking them)\nIf P ≠ NP (almost universally believed): some problems are fundamentally hard to solve\n\nNP-Complete (hardest problems in NP):\nProblems to which all other NP problems reduce.\nIf any NP-Complete problem is solved in polynomial time, P = NP.\nExamples: 3-SAT, Clique Problem, Knapsack (general), Vertex Cover\n\nNP-Hard:\nAt least as hard as NP-Complete, but not necessarily in NP.\nExamples: Halting Problem, Chess (arbitrary board size), Protein Folding\n\nThe Clay Mathematics Institute offers $1,000,000 for a proof that P = NP or P ≠ NP.',
    bullets: [
      '🔐 RSA encryption is secure BECAUSE factoring large numbers appears to be NP-Hard',
      '✈️  Traveling Salesman Problem: best route for 20 cities = 19! ≈ 121 trillion options',
      '🏅 P vs NP is one of 7 Millennium Prize Problems - $1M reward since 2000',
      '🤖 Most AI/ML problems (training neural nets) are NP-Hard in theory but tractable in practice',
    ],
    tip: 'Practical NP-Hard problems aren\'t always hopeless. Approximation algorithms find solutions within a guaranteed % of optimal in polynomial time. The Traveling Salesman Problem can be solved to within 1.5× optimal using the Christofides algorithm - good enough for most logistics problems.',
  },
  {
    type: 'complete',
    title: 'Lesson Complete! 🎉',
    text: 'Phenomenal work - you\'ve mastered Algorithms and Problem Solving from the ground up!\n\n✅ What is an algorithm - finite, definite, input/output, effective steps; al-Khwarizmi\n✅ Properties of a good algorithm - finiteness, definiteness, effectiveness, correctness, efficiency\n✅ Pseudocode & flowcharts - designing algorithms before coding; whiteboard communication\n✅ Big-O notation - O(1), O(log n), O(n), O(n log n), O(n²), O(2ⁿ), O(n!) complexity classes\n✅ Space complexity - auxiliary space, time-space trade-offs, in-place algorithms\n✅ Searching - linear search O(n) vs binary search O(log n) on sorted data\n✅ Sorting - bubble, selection, insertion, merge, quicksort, heapsort, Timsort\n✅ Divide and Conquer - split + conquer + combine; merge sort, quicksort, Karatsuba\n✅ Recursion - base case, recursive case, call stack, factorial, tree traversal\n✅ Dynamic Programming - overlapping subproblems, memoization vs tabulation, Fibonacci\n✅ Greedy algorithms - locally optimal choices; Huffman coding, Dijkstra, interval scheduling\n✅ Graph algorithms - BFS (shortest path, queue), DFS (backtracking, stack), Dijkstra\n✅ Backtracking - systematic search with pruning; N-Queens, Sudoku, maze solving\n✅ Computational thinking - decomposition, pattern recognition, abstraction, algorithm design\n✅ Polya\'s problem-solving - understand, plan, execute, review; interview strategy\n✅ P vs NP - polynomial vs exponential problems; NP-Complete; the $1M question',
  },
];

function CodeDisplay({ slide, selected, feedback }) {
  if (slide.type !== 'fillblank') return null;
  const [before, after] = slide.codeParts;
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
      fontSize: '0.9rem', lineHeight: 1.8,
      boxShadow: '0 4px 20px rgba(0,0,0,0.15)', whiteSpace: 'pre-wrap',
    }}>
      {slide.codeParts.map((part, i) => {
        if (i === slide.codeParts.length - 1) {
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

export default function CSAlgorithmsProblemSolvingLessonPage() {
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
