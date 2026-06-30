import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

const MAX_HEARTS = 5;

const SLIDES = [
  {
    type: 'theory',
    title: 'What Is Divide and Conquer? ✂️',
    text: 'Divide and Conquer (D&C) is an algorithm design paradigm that solves a problem by breaking it into SMALLER SUBPROBLEMS of the SAME TYPE, solving each subproblem independently and recursively, and COMBINING the results into a final answer. The key word is "independently" — subproblems do NOT overlap (distinguishing D&C from Dynamic Programming).\n\nThe three mandatory steps of every D&C algorithm:\n  1. DIVIDE:   Break the input into two or more smaller subproblems of the same type.\n               The split is usually by HALF (binary) or into k equal pieces.\n  2. CONQUER:  Solve each subproblem recursively. The recursion bottoms out at a BASE CASE\n               small enough to solve directly (size 0, 1, or a tiny threshold).\n  3. COMBINE:  Merge the subproblem solutions into the answer for the original problem.\n               This step often does the real work — it is where the cleverness lives.\n\nWhere D&C fits among the four algorithm paradigms:\n  • Brute Force:         tries all possibilities — O(n²) or worse, no structure exploited\n  • Divide and Conquer:  INDEPENDENT subproblems → no caching needed; recursion + combine\n  • Greedy:              one locally optimal choice per step, no reconsideration\n  • Dynamic Programming: OVERLAPPING subproblems → caching (memoization/tabulation)\n\nThe crucial difference from Dynamic Programming:\n  In D&C, subproblems are COMPLETELY SEPARATE — the left half of a Merge Sort array and\n  the right half share NO data; sorting the left half tells you nothing useful about sorting\n  the right half. In DP, the SAME sub-question arises on multiple branches (fib(3) is needed\n  by BOTH fib(5) and fib(4)). Caching is valuable in DP and wasted effort in D&C.\n\nWhy D&C algorithms are typically O(n log n):\n  Dividing by 2 at each level creates log₂(n) levels of recursion. If combining takes O(n)\n  work per level, total work = O(n) × O(log n) = O(n log n). This is the signature of\n  most D&C algorithms and a dramatic improvement over brute-force O(n²).',
    bullets: [
      '✂️ Divide: split input into smaller subproblems of the SAME type — usually by half',
      '⚔️ Conquer: solve each subproblem recursively; base case is solved directly',
      '🔗 Combine: merge subproblem solutions into the final answer — this is where cleverness lives',
      '🔀 D&C vs DP: D&C subproblems are INDEPENDENT (no overlap); DP subproblems OVERLAP (caching helps)',
    ],
    tip: 'The "combine" step is the soul of every D&C algorithm — it is what distinguishes clever D&C from naive recursion. In Merge Sort, the combine step (merging two sorted halves) is O(n) and is where all the sorting actually happens. In Quick Sort, the combine step is O(1) (nothing to combine — the partition does all the work). In Binary Search, there is no combine step at all — you simply recurse into one subproblem and return its answer. Understanding what the combine step costs is the first step toward analyzing any D&C algorithm.',
  },
  {
    type: 'theory',
    title: 'Recurrence Relations — Expressing D&C Time Complexity ⏱️',
    text: 'Every D&C algorithm\'s time complexity is naturally expressed as a RECURRENCE RELATION — an equation that defines T(n) in terms of T on smaller inputs.\n\nGeneral D&C recurrence form:\n  T(n) = a·T(n/b) + f(n)\n  where:\n    a = number of subproblems created at each level (a ≥ 1)\n    b = factor by which input shrinks per level (b > 1)\n    f(n) = cost of the DIVIDE + COMBINE steps for an input of size n\n    T(n/b) = cost of solving ONE subproblem of size n/b\n    a·T(n/b) = total cost of solving ALL subproblems\n\nFamiliar examples written as recurrences:\n  MERGE SORT:\n    T(n) = 2·T(n/2) + O(n)\n    "Split into 2 halves (a=2), each half the size (b=2), merge in O(n) (f(n)=n)"\n\n  BINARY SEARCH:\n    T(n) = 1·T(n/2) + O(1)\n    "One recursive call (a=1), half the size (b=2), constant work to compare (f(n)=1)"\n\n  QUICK SORT (average):\n    T(n) = 2·T(n/2) + O(n)\n    "Two halves (a=2), each ~half size on average (b≈2), partition in O(n) (f(n)=n)"\n    Same recurrence as Merge Sort → same O(n log n) average case\n\n  NAIVE MATRIX MULTIPLY:\n    T(n) = 8·T(n/2) + O(n²)\n    "8 subproblems (a=8), half the size (b=2), O(n²) additions (f(n)=n²)"\n\n  STRASSEN\'S MATRIX MULTIPLY:\n    T(n) = 7·T(n/2) + O(n²)\n    "Only 7 subproblems (a=7) — this change from 8→7 is the entire Strassen insight"\n\nTracing the recurrence tree for T(n) = 2T(n/2) + n:\n  Level 0 (root):   1 call × n work = n\n  Level 1:          2 calls × n/2 work each = n\n  Level 2:          4 calls × n/4 work each = n\n  ...\n  Level log₂(n):   n calls × 1 work each = n\n  Total levels: log₂(n) + 1 → Total work: n × (log₂(n)+1) = O(n log n)',
    bullets: [
      '📐 Recurrence: T(n) = a·T(n/b) + f(n) where a=subproblems, b=shrink factor, f(n)=divide+combine cost',
      '📊 Merge Sort: T(n)=2T(n/2)+O(n) → 2 halves, merge in O(n) per level → O(n log n)',
      '🔍 Binary Search: T(n)=T(n/2)+O(1) → 1 half, constant work per level → O(log n)',
      '🌳 Recurrence tree: n levels total work n each → n × log n = O(n log n)',
    ],
    tip: 'Writing the recurrence relation is the FIRST step in analyzing any D&C algorithm, before applying any theorem. Get comfortable writing it from reading the code: count how many recursive calls are made (a), figure out what fraction of the input each call gets (1/b), and figure out the non-recursive work per call (f(n)). Once you have T(n) = aT(n/b) + f(n) written down, the Master Theorem below resolves it mechanically into a closed-form O(·) bound in seconds.',
  },
  {
    type: 'theory',
    title: 'The Master Theorem — Solving Recurrences in Seconds 📏',
    text: 'The Master Theorem gives a closed-form solution to T(n) = a·T(n/b) + f(n) by comparing f(n) to n^(log_b a) — the "critical exponent" that separates the three cases.\n\nLet c = log_b(a)  (the critical exponent). Then:\n\nCASE 1 — f(n) = O(n^(c-ε)) for some ε > 0  [subproblem work DOMINATES combine work]:\n  f(n) grows strictly slower than n^c.\n  Solution: T(n) = Θ(n^c)\n  "The cost is driven by the leaves of the recursion tree — the many tiny subproblems."\n  Example: T(n) = 8T(n/2) + O(n²)\n    c = log₂(8) = 3. f(n)=n² = O(n^(3-1)). Case 1 → T(n) = Θ(n³)\n\nCASE 2 — f(n) = Θ(n^c · log^k n) for k ≥ 0  [subproblem and combine work are BALANCED]:\n  f(n) and n^c are the same order (possibly with a log factor).\n  Solution: T(n) = Θ(n^c · log^(k+1) n)\n  Most common sub-case (k=0): f(n)=Θ(n^c) → T(n) = Θ(n^c log n)\n  Example: T(n) = 2T(n/2) + O(n)  [Merge Sort, Quick Sort]\n    c = log₂(2) = 1. f(n)=n = Θ(n^1). Case 2, k=0 → T(n) = Θ(n log n) ✓\n\nCASE 3 — f(n) = Ω(n^(c+ε)) for some ε > 0  [combine work DOMINATES subproblem work]:\n  f(n) grows strictly faster than n^c (with regularity condition: a·f(n/b) ≤ κ·f(n)).\n  Solution: T(n) = Θ(f(n))\n  "The cost is driven by the root — the combine step on the original problem."\n  Example: T(n) = 2T(n/2) + O(n²)\n    c = log₂(2) = 1. f(n)=n² = Ω(n^(1+1)). Case 3 → T(n) = Θ(n²)\n\nQuick reference table:\n  T(n) = 2T(n/2) + O(1)      → c=1, f=O(1)=O(n^(1-1)) → Case 1 → Θ(n)\n  T(n) = 2T(n/2) + O(n)      → c=1, f=Θ(n)             → Case 2 → Θ(n log n)\n  T(n) = 2T(n/2) + O(n²)     → c=1, f=Ω(n²)            → Case 3 → Θ(n²)\n  T(n) = 4T(n/2) + O(n)      → c=2, f=O(n)=O(n^(2-1))  → Case 1 → Θ(n²)\n  T(n) = 4T(n/2) + O(n²)     → c=2, f=Θ(n²)            → Case 2 → Θ(n² log n)\n  T(n) = 7T(n/2) + O(n²)     → c=log₂7≈2.807, f=O(n²)  → Case 1 → Θ(n^log₂7) ✓ Strassen!',
    bullets: [
      '📏 Master Theorem: T(n)=aT(n/b)+f(n) → compare f(n) to n^c where c=log_b(a)',
      '1️⃣ Case 1: f(n) smaller → T(n)=Θ(n^c) — leaves dominate',
      '2️⃣ Case 2: f(n) balanced → T(n)=Θ(n^c log n) — every level costs the same',
      '3️⃣ Case 3: f(n) larger → T(n)=Θ(f(n)) — root/combine dominates',
    ],
    tip: 'The Master Theorem does not cover all recurrences — specifically it requires f(n) to be a polynomial multiple of n^c. It fails for recurrences like T(n) = 2T(n/2) + O(n log n) (Case 2 with k=1 needs careful handling), T(n) = T(n-1) + O(n) (linear reduction, not geometric), or T(n) = T(n/2) + T(n/3) + O(n) (unequal splits). For these, use the recurrence tree method (draw the tree, sum work at each level, account for different depths) or the substitution method (guess a closed form, prove by induction). The recurrence tree is usually more intuitive and faster for non-Master-Theorem cases.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'In the Master Theorem, Case 2 applies when f(n) and n^c are in the SAME asymptotic order — the subproblem work and combine work are balanced. The solution in this case is T(n) = Θ(n^c · __________ n), because every level of the recursion tree costs the same amount.',
    codeParts: ['// Master Theorem Case 2: f(n) = Θ(n^c) → T(n) = Θ(n^c · __________ n)\n\n// Merge Sort recurrence: T(n) = 2T(n/2) + O(n)\n//   a=2, b=2 → c = log₂(2) = 1\n//   f(n) = O(n) = Θ(n^1) → BALANCED (Case 2)\n//   Solution: T(n) = Θ(n¹ · ', ' n) = Θ(n ', ' n) ✓\n\n// Quick Sort (average) recurrence: T(n) = 2T(n/2) + O(n)\n//   Same recurrence as Merge Sort → same Case 2 → O(n ', ' n)\n\n// Binary Search recurrence: T(n) = T(n/2) + O(1)\n//   a=1, b=2 → c = log₂(1) = 0\n//   f(n) = O(1) = Θ(n^0) → BALANCED (Case 2)\n//   Solution: T(n) = Θ(n⁰ · ', ' n) = Θ(', ' n) ✓'],
    answer: 'log',
    tiles: ['log', 'sqrt', 'n', 'exp'],
  },
  {
    type: 'theory',
    title: 'Classic D&C #1: Merge Sort — Split, Sort, Merge 🔀',
    text: 'Merge Sort is the canonical Divide and Conquer sorting algorithm — elegant, provably O(n log n), and stable. It exemplifies the pattern perfectly because the COMBINE step (merging two sorted arrays) is where all the work happens.\n\nThe three D&C steps for Merge Sort:\n  DIVIDE:  Split the array in half at the midpoint. O(1) work.\n  CONQUER: Recursively sort the left half and the right half.\n  COMBINE: Merge the two sorted halves into one sorted array. O(n) work.\n\nFull implementation:\n  function mergeSort(arr) {\n      if (arr.length <= 1) return arr;                          // BASE CASE\n      const mid = Math.floor(arr.length / 2);\n      const left  = mergeSort(arr.slice(0, mid));               // CONQUER left\n      const right = mergeSort(arr.slice(mid));                  // CONQUER right\n      return merge(left, right);                                // COMBINE\n  }\n  function merge(left, right) {\n      const result = [];  let i = 0, j = 0;\n      while (i < left.length && j < right.length) {\n          if (left[i] <= right[j]) result.push(left[i++]);      // take from left\n          else                     result.push(right[j++]);     // take from right\n      }\n      return result.concat(left.slice(i)).concat(right.slice(j));   // append remaining\n  }\n\nTracing mergeSort([38, 27, 43, 3, 9, 82, 10]):\n  DIVIDE  → [38,27,43,3] | [9,82,10]\n  DIVIDE  → [38,27] | [43,3] | [9,82] | [10]\n  DIVIDE  → [38]|[27] | [43]|[3] | [9]|[82] | [10]\n  MERGE   → [27,38]   | [3,43]   | [9,82]   | [10]\n  MERGE   → [3,27,38,43]          | [9,10,82]\n  MERGE   → [3,9,10,27,38,43,82] ✓\n\nTime complexity via Master Theorem:\n  T(n) = 2T(n/2) + O(n)  [a=2, b=2, f(n)=n, c=log₂2=1]\n  f(n)=Θ(n^1) → Case 2 → T(n) = Θ(n log n)  — at EVERY input, not just average\n\nKey properties of Merge Sort:\n  ✅ STABLE: equal elements maintain relative order (left[i] <= right[j] takes left first)\n  ✅ WORST CASE O(n log n): always O(n log n) regardless of input — unlike Quick Sort\n  ❌ SPACE O(n): requires a temporary array for merging — unlike in-place Quick Sort\n  ✅ EXTERNAL SORTING: ideal for data too large to fit in RAM (merge from disk segments)',
    bullets: [
      '🔀 Merge Sort: divide at midpoint → recursively sort halves → merge sorted halves in O(n)',
      '📊 T(n)=2T(n/2)+O(n) → Master Theorem Case 2 → Θ(n log n) at ALL inputs, no bad cases',
      '✅ Stable sort: equal elements maintain their original relative order',
      '💾 Space O(n): needs auxiliary array for merging — the main tradeoff vs Quick Sort',
    ],
    tip: 'Merge Sort\'s guarantee of O(n log n) worst-case is its defining advantage over Quick Sort. For applications where consistent, predictable performance is critical — sorting financial transactions, log files, or data where a slow worst case is unacceptable — Merge Sort is the correct choice. Its O(n) space cost is the tradeoff. Java\'s Arrays.sort() uses a Timsort (Merge Sort variant) for objects; Python\'s sorted() uses Timsort for everything. Understanding Merge Sort deeply means understanding why these languages chose it over Quick Sort for their standard libraries.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'Merge Sort\'s combine step — the __________ function — is what makes it O(n log n). It runs in O(n) per level, and with log n levels in the recursion tree, the total work is O(n log n).',
    codeParts: ['// Merge Sort is O(n log n) because the __________ step does O(n) work per level:\n\nfunction mergeSort(arr) {\n    if (arr.length <= 1) return arr;         // base case\n    const mid = Math.floor(arr.length / 2);\n    const left  = mergeSort(arr.slice(0, mid));   // CONQUER: sort left half\n    const right = mergeSort(arr.slice(mid));       // CONQUER: sort right half\n    return ', '(left, right);               // COMBINE: O(n) work here ← this is the key\n}\n\nfunction ', '(left, right) {\n    const result = [];  let i = 0, j = 0;\n    while (i < left.length && j < right.length) {\n        if (left[i] <= right[j]) result.push(left[i++]);\n        else                     result.push(right[j++]);\n    }\n    return result.concat(left.slice(i)).concat(right.slice(j));\n}\n// Each of the log n levels does total O(n) ', ' work → O(n) × O(log n) = O(n log n) ✓'],
    answer: 'merge',
    tiles: ['merge', 'split', 'sort', 'combine'],
  },
  {
    type: 'theory',
    title: 'Classic D&C #2: Quick Sort — Partition and Conquer ⚡',
    text: 'Quick Sort is the most widely used D&C sorting algorithm in practice — typically faster than Merge Sort on real data due to cache efficiency and in-place operation, despite having the same average O(n log n) and a worse worst-case O(n²).\n\nThe three D&C steps for Quick Sort:\n  DIVIDE:  Choose a PIVOT element; PARTITION the array so all elements less than the pivot\n           are to its left, all greater are to its right. The pivot lands in its final sorted\n           position. O(n) work.\n  CONQUER: Recursively sort the left subarray (elements < pivot) and right subarray (elements > pivot).\n  COMBINE: Nothing — the partition already placed the pivot correctly, and subarrays are\n           already positioned correctly relative to each other. O(1) work.\n\nLomuto partition scheme (clearest to understand):\n  function quickSort(arr, lo = 0, hi = arr.length - 1) {\n      if (lo >= hi) return;                         // BASE CASE: 0 or 1 elements\n      const p = partition(arr, lo, hi);\n      quickSort(arr, lo, p - 1);                    // sort left of pivot\n      quickSort(arr, p + 1, hi);                    // sort right of pivot\n  }\n  function partition(arr, lo, hi) {\n      const pivot = arr[hi];                        // choose last element as pivot\n      let i = lo - 1;\n      for (let j = lo; j < hi; j++) {\n          if (arr[j] <= pivot) { i++; [arr[i],arr[j]] = [arr[j],arr[i]]; }   // swap small elements left\n      }\n      [arr[i+1], arr[hi]] = [arr[hi], arr[i+1]];   // place pivot in correct position\n      return i + 1;\n  }\n\nTime complexity:\n  AVERAGE CASE: T(n) = 2T(n/2) + O(n) → O(n log n) — when pivots split the array roughly in half\n  WORST CASE:   T(n) = T(n-1) + O(n) → O(n²) — when pivot is always the smallest or largest element\n                (already-sorted array with last-element pivot → O(n²) every time!)\n\nCrucial randomization fix:\n  Randomly shuffle the array before sorting, OR randomly choose the pivot (random index instead\n  of always last element). With random pivot: worst case still O(n²) but probability 1/n! —\n  effectively O(n log n) expected with an extremely small constant factor.\n\nKey properties:\n  ✅ IN-PLACE: O(log n) stack space only — no O(n) auxiliary array like Merge Sort\n  ✅ CACHE-FRIENDLY: sequential memory access during partition — faster in practice\n  ❌ NOT STABLE: equal elements may be reordered during partition\n  ❌ WORST CASE O(n²): sorted/reverse-sorted input without randomization',
    bullets: [
      '⚡ Quick Sort: choose pivot → partition in O(n) → recursively sort left and right → combine in O(1)',
      '📊 Average T(n)=2T(n/2)+O(n) → O(n log n); Worst T(n)=T(n-1)+O(n) → O(n²) on sorted input',
      '🎲 Fix: randomize pivot choice → expected O(n log n) with tiny constant factor; worst case probability ≈ 0',
      '💾 In-place: O(log n) stack space only — the main advantage over Merge Sort\'s O(n) auxiliary array',
    ],
    tip: 'The contrast between Quick Sort and Merge Sort is one of the most important practical algorithm trade-offs: Merge Sort guarantees O(n log n) worst case but costs O(n) extra space; Quick Sort costs only O(log n) space and is faster in practice (better cache behavior, smaller constant), but degrades to O(n²) on pathological input without randomization. In competitive programming and performance-critical systems, randomized Quick Sort is almost universally preferred. In safety-critical or latency-guaranteed systems (sorting financial orders, real-time systems), Merge Sort or Heap Sort (also O(n log n) worst case, O(1) space) are preferred.',
  },
  {
    type: 'theory',
    title: 'Classic D&C #3: Binary Search — Halving the Search Space 🎯',
    text: 'Binary Search is the purest and simplest D&C algorithm: at each step, a single comparison eliminates HALF of the remaining candidates, reducing n elements to 1 in exactly ⌈log₂(n)⌉ steps.\n\nPrerequisite: the array must be SORTED.\n\nThe three D&C steps for Binary Search:\n  DIVIDE:  Compare the target to the MIDDLE element. O(1) work.\n  CONQUER: Recurse into the LEFT half (if target < middle) or RIGHT half (if target > middle).\n           Only ONE recursive call — the other half is provably impossible.\n  COMBINE: Nothing — the subproblem\'s answer IS the final answer. O(1) work.\n\nFull iterative implementation (preferred in JavaScript — avoids call stack overhead):\n  function binarySearch(arr, target) {\n      let lo = 0, hi = arr.length - 1;\n      while (lo <= hi) {\n          const mid = lo + Math.floor((hi - lo) / 2);   // avoids integer overflow vs (lo+hi)/2\n          if      (arr[mid] === target) return mid;       // FOUND\n          else if (arr[mid] <  target)  lo = mid + 1;    // DIVIDE: discard left half\n          else                          hi = mid - 1;    // DIVIDE: discard right half\n      }\n      return -1;                                         // NOT FOUND\n  }\n\nRecursive implementation:\n  function binarySearchRec(arr, target, lo = 0, hi = arr.length - 1) {\n      if (lo > hi) return -1;                             // BASE CASE: empty range\n      const mid = lo + Math.floor((hi - lo) / 2);\n      if      (arr[mid] === target) return mid;\n      else if (arr[mid] <  target)  return binarySearchRec(arr, target, mid + 1, hi);  // right half\n      else                          return binarySearchRec(arr, target, lo, mid - 1);  // left half\n  }\n\nTime complexity via Master Theorem:\n  T(n) = 1·T(n/2) + O(1)  [a=1, b=2, f(n)=1, c=log₂1=0]\n  f(n)=Θ(1)=Θ(n^0) → Case 2 → T(n) = Θ(log n) ✓\n\nWhy "mid = lo + (hi-lo)/2" and NOT "(lo+hi)/2":\n  If lo and hi are large integers (near INT_MAX), lo+hi overflows to a negative number.\n  lo + (hi-lo)/2 is mathematically identical but never overflows — a real bug in early Java,\n  and still present in many textbooks. Worth knowing explicitly.',
    bullets: [
      '🎯 Binary Search: compare to middle → recurse into ONE half only → O(log n) total',
      '📐 T(n)=T(n/2)+O(1) → c=log₂(1)=0, f=Θ(n⁰) → Case 2 → Θ(log n)',
      '⚠️ Use mid = lo + (hi-lo)/2 not (lo+hi)/2 — the latter overflows on large integer ranges',
      '🔢 Iterative form preferred in JS: avoids O(log n) call stack frames, same O(log n) time',
    ],
    tip: 'Binary search is deceptively hard to implement bug-free. The classic bugs are: (1) using < instead of <= in the while condition (misses the case lo === hi which can contain the target), (2) updating lo = mid instead of lo = mid+1 (infinite loop when hi-lo=1), (3) integer overflow with (lo+hi)/2. The invariant to maintain is: "the target, if present, is always within [lo, hi]." Verifying this invariant holds after each update — lo = mid+1 after arr[mid] < target, hi = mid-1 after arr[mid] > target — is the reliable way to get binary search correct every time.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'Binary Search reduces the search range by __________  at each step — comparing to the middle element and discarding either the left or right half — achieving O(log n) time because log₂(n) halvings are needed to reduce n to 1.',
    codeParts: ['// Binary Search reduces the search range by __________ at each step:\n\nfunction binarySearch(arr, target) {\n    let lo = 0, hi = arr.length - 1;\n    while (lo <= hi) {\n        const mid = lo + Math.floor((hi - lo) / 2);   // safe midpoint formula\n        if      (arr[mid] === target) return mid;       // found!\n        else if (arr[mid] <  target)  lo = mid + 1;    // discard left ', ' → search space halved\n        else                          hi = mid - 1;    // discard right ', ' → search space halved\n    }\n    return -1;\n}\n// At each step the search space is cut in __________ — from n to n/2 to n/4 ... to 1.\n// After k steps, n / 2^k ≥ 1 → k ≤ log₂(n) steps total → O(log n). ✓'],
    answer: 'half',
    tiles: ['half', 'third', 'quarter', 'tenth'],
  },
  {
    type: 'theory',
    title: 'Classic D&C #4: Karatsuba Multiplication — Faster Large-Number Arithmetic ✖️',
    text: 'Problem: Multiply two n-digit numbers. The elementary school algorithm does O(n²) single-digit multiplications. Karatsuba\'s algorithm does it in O(n^log₂3) ≈ O(n^1.585) — a significant speedup for large numbers.\n\nThe core D&C insight — split each number in half:\n  For n-digit numbers x and y, split at position n/2:\n    x = x_H · 10^(n/2) + x_L    (x_H = high half, x_L = low half)\n    y = y_H · 10^(n/2) + y_L\n  Naive expansion: x·y = (x_H·y_H)·10^n + (x_H·y_L + x_L·y_H)·10^(n/2) + (x_L·y_L)\n  This requires FOUR n/2-digit multiplications: x_H·y_H, x_H·y_L, x_L·y_H, x_L·y_L\n  → T(n) = 4T(n/2) + O(n) → Master Theorem Case 1 (c=log₂4=2) → O(n²) — no improvement!\n\nKaratsuba\'s trick — reduce 4 multiplications to 3:\n  z0 = x_L · y_L\n  z2 = x_H · y_H\n  z1 = (x_L + x_H) · (y_L + y_H) - z0 - z2    ← only ONE multiplication, not two!\n  Because: (x_L+x_H)·(y_L+y_H) = x_L·y_L + x_L·y_H + x_H·y_L + x_H·y_H = z0 + z1_cross + z2\n  So: z1_cross = z1 - z0 - z2  (the cross term, computed with subtractions — NOT multiplications)\n  x·y = z2·10^n + z1_cross·10^(n/2) + z0\n\n  This uses only THREE recursive multiplications (z0, z2, z1) instead of four.\n\nRecurrence and time complexity:\n  T(n) = 3T(n/2) + O(n)    [a=3, b=2, f(n)=n, c=log₂3 ≈ 1.585]\n  f(n) = O(n) = O(n^(1.585-0.585)) → Case 1 → T(n) = Θ(n^log₂3) ≈ Θ(n^1.585)\n  Compare: naive O(n²) vs Karatsuba O(n^1.585) — for n=10,000 digits: 100M vs ~32K operations\n\nPseudocode:\n  function karatsuba(x, y, n) {\n      if (n === 1) return x * y;                    // BASE CASE: single digit\n      const xH = x >> (n/2), xL = x & ((1<<(n/2))-1);    // split x\n      const yH = y >> (n/2), yL = y & ((1<<(n/2))-1);    // split y\n      const z0 = karatsuba(xL, yL, n/2);\n      const z2 = karatsuba(xH, yH, n/2);\n      const z1 = karatsuba(xL+xH, yL+yH, n/2) - z0 - z2;   // 3rd multiplication\n      return (z2 << n) + (z1 << (n/2)) + z0;\n  }',
    bullets: [
      '✖️ Karatsuba: split n-digit numbers into halves; compute product using 3 recursive multiplications, not 4',
      '🔑 Key trick: (x_L+x_H)·(y_L+y_H) = z0 + cross_term + z2 → extract cross_term with subtractions only',
      '📊 T(n)=3T(n/2)+O(n) → c=log₂3≈1.585 → O(n^1.585) vs naive O(n²)',
      '🌍 Used in Python\'s big integer arithmetic, cryptographic libraries (RSA needs 2048-bit multiplication)',
    ],
    tip: 'Karatsuba is historically important because it shattered the intuition that O(n²) was an inherent lower bound for multiplication — an assumption that went unchallenged for centuries of arithmetic. The insight that a four-multiplication problem could be solved with three multiplications (at the cost of a few additions and subtractions) opened the door to faster-than-quadratic arithmetic. The Schönhage-Strassen algorithm (1971) and Harvey-Hoeven algorithm (2019) push multiplication all the way to O(n log n log log n) and O(n log n) respectively using FFT-based D&C — both directly descended from the Karatsuba insight.',
  },
  {
    type: 'theory',
    title: 'Classic D&C #5: Closest Pair of Points — Geometry Meets D&C 📍',
    text: 'Problem: Given n points in 2D space, find the pair with the MINIMUM distance. Brute force checks all O(n²) pairs. D&C solves it in O(n log n).\n\nThe algorithm:\n  DIVIDE:  Sort points by x-coordinate (once, before recursion). Split at median x into\n           left half L and right half R. O(1) per recursive call, O(n log n) initial sort.\n  CONQUER: Recursively find the closest pair in L (distance δ_L) and in R (distance δ_R).\n           Set δ = min(δ_L, δ_R).\n  COMBINE: The global closest pair is EITHER inside L, inside R, OR spanning the dividing line.\n           Spanning case: the two points must both lie within a vertical STRIP of width 2δ\n           centered on the dividing line. Within this strip, for each point, only the ≤7\n           points closest to it in y-coordinate can possibly be closer than δ — a fixed\n           constant bound proven by a packing argument (7 points fit in a 2δ×δ rectangle\n           without violating the δ-minimum-distance constraint).\n\nCombine step pseudo-implementation:\n  const strip = points.filter(p => Math.abs(p.x - mid_x) < delta);   // narrow strip\n  strip.sort((a, b) => a.y - b.y);                                     // sort by y\n  for (let i = 0; i < strip.length; i++) {\n      for (let j = i+1; j < strip.length && strip[j].y - strip[i].y < delta; j++) {\n          delta = Math.min(delta, dist(strip[i], strip[j]));            // check ≤7 neighbors\n      }\n  }\n\nThe "≤7 neighbors" packing argument (the key insight):\n  Within the strip of width 2δ, any two points on the SAME SIDE must be at least δ apart\n  (since we already found the closest pair within each side and it was δ). Packing circles\n  of radius δ/2 in a 2δ×δ rectangle: at most 8 non-overlapping circles fit, so at most 8\n  points (minus the point itself = 7 other points) can be candidates for each query point.\n  This makes the inner loop effectively O(1), not O(n).\n\nTime complexity:\n  T(n) = 2T(n/2) + O(n log n)  [O(n log n) from strip sort in the combine step]\n  Via Master Theorem: a=2, b=2, c=1, f(n)=n log n = Θ(n^1 log n)\n  Case 2 with k=1 → T(n) = Θ(n log² n)\n  With pre-sorting y and using a pre-sorted y array: combine reduces to O(n) → T(n) = Θ(n log n)',
    bullets: [
      '📍 Closest pair: divide by x median → find closest in each half (δ_L, δ_R) → check spanning strip',
      '🔑 Strip check: only points within 2δ of dividing line matter; within strip each point has ≤7 candidates',
      '📦 Packing argument: 8 non-overlapping circles of radius δ/2 fit in a 2δ×δ rectangle → constant inner loop',
      '⚡ T(n)=Θ(n log n) with pre-sorted y-array; classic example of D&C outperforming O(n²) brute force',
    ],
    tip: 'The closest pair of points algorithm is a masterclass in how D&C reasoning extends to geometry. The magical "≤7 neighbors" bound seems surprising at first but is a direct consequence of the packing constraint: two points on the same side of the divide cannot be closer than δ (we already found the minimum for each side), so within the 2δ-wide strip, the available area where a neighboring point can hide is strictly bounded. This kind of geometric packing argument — using what the recursive solution already guarantees to constrain the combine step — is a recurring technique in computational geometry algorithms.',
  },
  {
    type: 'theory',
    title: 'Classic D&C #6: Strassen\'s Matrix Multiplication 🔢',
    text: 'Problem: Multiply two n×n matrices. The naive algorithm uses n³ multiplications: each of the n² output entries requires a dot product of n multiplications. Strassen\'s algorithm reduces this to O(n^log₂7) ≈ O(n^2.807).\n\nThe naive D&C attempt:\n  Split each n×n matrix into four (n/2)×(n/2) submatrices:\n  [C11 C12]   [A11 A12]   [B11 B12]\n  [C21 C22] = [A21 A22] × [B21 B22]\n  C11 = A11·B11 + A12·B21  ← requires 2 multiplications\n  C12 = A11·B12 + A12·B22  ← requires 2 multiplications\n  C21 = A21·B11 + A22·B21  ← requires 2 multiplications\n  C22 = A21·B12 + A22·B22  ← requires 2 multiplications\n  Total: 8 submatrix multiplications → T(n) = 8T(n/2) + O(n²)\n  c = log₂(8) = 3 → Case 1 → T(n) = Θ(n³) — no improvement!\n\nStrassen\'s insight: 7 multiplications instead of 8:\n  M1 = (A11 + A22) × (B11 + B22)\n  M2 = (A21 + A22) × B11\n  M3 = A11 × (B12 - B22)\n  M4 = A22 × (B21 - B11)\n  M5 = (A11 + A12) × B22\n  M6 = (A21 - A11) × (B11 + B12)\n  M7 = (A12 - A22) × (B21 + B22)\n\n  Then assemble:\n  C11 = M1 + M4 - M5 + M7\n  C12 = M3 + M5\n  C21 = M2 + M4\n  C22 = M1 - M2 + M3 + M6\n  (All these are additions/subtractions — NOT multiplications.)\n\nTime complexity:\n  T(n) = 7T(n/2) + O(n²)    [a=7, b=2, f(n)=n², c=log₂7≈2.807]\n  f(n) = O(n²) = O(n^(2.807-0.807)) → Case 1 → T(n) = Θ(n^log₂7) ≈ Θ(n^2.807)\n  For n=1000: naive 10⁹ operations vs Strassen ~10^8.4 ≈ 250 million — 4× speedup\n\nWhy Strassen is rarely used in practice:\n  Numerically less stable than naive multiplication (catastrophic cancellation in M formulas)\n  Cache performance poor for small matrices; crossover point is typically n ≈ 128-512\n  Modern libraries (BLAS, LAPACK) use highly optimized naive multiplication with SIMD\n  instructions up to the crossover point, then Strassen for truly large matrices.',
    bullets: [
      '🔢 Strassen: 7 submatrix multiplications (not 8) + 18 additions → T(n)=7T(n/2)+O(n²)',
      '📊 c=log₂7≈2.807 → Case 1 → Θ(n^2.807) vs naive Θ(n³) — meaningful speedup for large n',
      '🔑 The key: save one multiplication by using algebraic identities with extra additions (additions are cheaper)',
      '⚠️ Rarely used below n≈128 due to cache performance and numerical stability concerns',
    ],
    tip: 'Strassen\'s algorithm (1969) was the first to break the O(n³) barrier for matrix multiplication, triggering decades of research into faster algorithms. The current best theoretical algorithm runs in approximately O(n^2.371) (Williams, 2024), but no sub-cubic algorithm is used in practice due to enormous constant factors. The Strassen approach illustrates a key D&C principle: "can we reduce the number of expensive recursive calls (multiplications) at the cost of more cheap non-recursive work (additions)?" This trade-off — fewer recursive calls for more combine work — is the core insight behind both Strassen and Karatsuba.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'Strassen\'s algorithm reduces matrix multiplication from 8 subproblem multiplications to __________, changing the recurrence from T(n)=8T(n/2)+O(n²) → O(n³) to T(n)=7T(n/2)+O(n²) → O(n^2.807) — the entire speedup comes from eliminating this one recursive call.',
    codeParts: ['// Strassen reduces matrix multiply subproblems from 8 to __________:\n\n// NAIVE D&C: T(n) = 8T(n/2) + O(n²)\n//   c = log₂(8) = 3, f(n)=n² = O(n^(3-1)) → Case 1 → Θ(n³)  ← same as naive!\n\n// STRASSEN: T(n) = ', 'T(n/2) + O(n²)\n//   c = log₂(', ') ≈ 2.807, f(n)=n² = O(n^(2.807-0.807)) → Case 1 → Θ(n^log₂', ') ≈ Θ(n^2.807)\n\n// Strassen\'s ', ' multiplications: M1=(A11+A22)×(B11+B22), M2=(A21+A22)×B11,\n// M3=A11×(B12-B22), M4=A22×(B21-B11), M5=(A11+A12)×B22,\n// M6=(A21-A11)×(B11+B12), M7=(A12-A22)×(B21+B22)\n// All of C11,C12,C21,C22 assembled with ADDITIONS only — no extra multiplications. ✓'],
    answer: '7',
    tiles: ['7', '6', '8', '5'],
  },
  {
    type: 'theory',
    title: 'Classic D&C #7: Maximum Subarray Problem 📈',
    text: 'Problem: Given an array of integers (possibly negative), find the contiguous subarray with the LARGEST sum.\n\nExample: arr = [-2, 1, -3, 4, -1, 2, 1, -5, 4]\n  Maximum subarray: [4, -1, 2, 1] with sum = 6\n\nD&C approach:\n  DIVIDE:  Split the array at its midpoint.\n  CONQUER: Recursively find max subarray in the left half and the right half.\n  COMBINE: The answer is one of three cases:\n           Case 1: entirely in the left half (from recursive left answer)\n           Case 2: entirely in the right half (from recursive right answer)\n           Case 3: CROSSES the midpoint — max suffix of left + max prefix of right\n           Return the maximum of all three cases.\n\nCross-midpoint computation (the combine step):\n  function maxCrossing(arr, lo, mid, hi) {\n      let leftMax = -Infinity, sum = 0;\n      for (let i = mid; i >= lo; i--) {           // scan LEFT from midpoint\n          sum += arr[i];\n          leftMax = Math.max(leftMax, sum);\n      }\n      let rightMax = -Infinity; sum = 0;\n      for (let j = mid + 1; j <= hi; j++) {       // scan RIGHT from midpoint\n          sum += arr[j];\n          rightMax = Math.max(rightMax, sum);\n      }\n      return leftMax + rightMax;                   // COMBINE: span the midpoint\n  }\n\nTime complexity:\n  T(n) = 2T(n/2) + O(n)  [two recursive calls + O(n) cross-midpoint scan]\n  → Master Theorem Case 2 → T(n) = Θ(n log n)\n\nBUT — there is a better linear algorithm:\n  KADANE\'S ALGORITHM: O(n) time, O(1) space — a simple DP/greedy solution:\n  function kadane(arr) {\n      let maxSum = -Infinity, current = 0;\n      for (const x of arr) {\n          current = Math.max(x, current + x);   // extend or restart\n          maxSum  = Math.max(maxSum, current);\n      }\n      return maxSum;\n  }\n  Kadane\'s insight: if the running sum becomes negative, discard it and restart — a negative\n  prefix can never help any future subarray, so the local decision is always safe (greedy).\n\nWhy study the D&C version if Kadane\'s is better?\n  The D&C version is a textbook case for the "three cases: left / right / crossing" combine\n  structure, which appears in many other D&C problems. Understanding it builds the combine-step\n  intuition. Kadane\'s is the practical algorithm to use in production.',
    bullets: [
      '📈 D&C max subarray: left / right / crossing the midpoint — three cases in the combine step',
      '🔗 Combine: max suffix of left half + max prefix of right half = best crossing subarray',
      '📊 T(n)=2T(n/2)+O(n) → Case 2 → Θ(n log n) — correct but not optimal',
      '⚡ Kadane\'s algorithm: O(n) time, O(1) space — restart when running sum goes negative',
    ],
    tip: 'Kadane\'s algorithm is a beautiful example where DP and greedy intuitions merge: "if extending the current subarray would make it worse (negative prefix), start fresh from this element." The decision at each element is local (greedy) and the accumulated best-so-far is the DP component. The D&C approach to the same problem is instructive because the "three cases: left / right / crossing" combine structure appears in many harder problems where no linear-time equivalent exists — for example, the maximum sum rectangle in a 2D grid, where the D&C / DP combination is the known efficient approach.',
  },
  {
    type: 'theory',
    title: 'The Recurrence Tree Method — Visualizing Any D&C Cost 🌳',
    text: 'When the Master Theorem does not apply (unequal splits, non-polynomial f(n), multiple different sub-sizes), the RECURRENCE TREE METHOD gives the answer visually and rigorously.\n\nMethod: draw the recursion tree; label each node with its NON-RECURSIVE work; sum across all nodes.\n\nExample 1: T(n) = 2T(n/2) + n  [Merge Sort]\n  Level 0 (root):    1 node, n work            = n\n  Level 1:           2 nodes, n/2 work each    = n\n  Level 2:           4 nodes, n/4 work each    = n\n  Level k:           2^k nodes, n/2^k each     = n\n  Depth: log₂n levels (until subproblem size = 1)\n  Total: n × (log₂n + 1) = Θ(n log n) ✓\n\nExample 2: T(n) = 3T(n/4) + n²  [asymmetric a vs f]\n  Level 0 (root):    1 node, n² work           = n²\n  Level 1:           3 nodes, (n/4)² each      = 3n²/16\n  Level 2:           9 nodes, (n/16)² each     = 9n²/256\n  Geometric ratio r = 3/16 < 1 → series CONVERGES\n  Total: n² × (1 + 3/16 + (3/16)² + ...) = n² × 1/(1-3/16) = O(n²) ← root dominates\n  Matches Master Theorem Case 3: c=log₄3≈0.79, f(n)=n²=Ω(n^(0.79+1.21)) → Θ(n²) ✓\n\nExample 3: T(n) = T(n/3) + T(2n/3) + n  [unequal split — no Master Theorem]\n  This cannot be solved with the Master Theorem (two different subproblem sizes).\n  Recurrence tree: shortest branch depth = log₃n, longest branch = log_{3/2}n\n  Each level costs n (amounts to n because n/3 + 2n/3 = n at every level)\n  Number of levels: between log₃n and log_{3/2}n\n  Total: n × log_{3/2}n = O(n log n)  [dominated by the longer branch × constant work/level]\n  → T(n) = Θ(n log n) [proven rigorously by substitution method]\n\nThree cases revealed geometrically by the recurrence tree:\n  Cost GROWS level-by-level (geometric ratio > 1): LEAVES dominate → Case 1 of Master Thm\n  Cost CONSTANT level-by-level (ratio = 1):        EVERY LEVEL EQUAL → Case 2\n  Cost SHRINKS level-by-level (ratio < 1):         ROOT dominates → Case 3',
    bullets: [
      '🌳 Recurrence tree: draw nodes labeled with non-recursive work; sum all nodes = total cost',
      '📊 If work per level is CONSTANT → O(n log n); if it GROWS → leaves dominate; if SHRINKS → root dominates',
      '🔀 Unequal splits (T(n/3)+T(2n/3)+n): no Master Theorem — recurrence tree gives O(n log n)',
      '📐 The three cases of the Master Theorem correspond exactly to shrink/constant/grow patterns in the tree',
    ],
    tip: 'The recurrence tree method is more powerful than the Master Theorem because it works for ANY recurrence, not just the canonical T(n)=aT(n/b)+f(n) form. It also builds the intuition behind the Master Theorem\'s three cases rather than asking you to apply them as a black box. If you have time to understand only ONE technique for solving recurrences, the recurrence tree method is the better investment — it handles everything the Master Theorem handles, and also handles the cases the Master Theorem misses. The Master Theorem is a convenient shortcut for the most common cases, derivable from the recurrence tree.',
  },
  {
    type: 'theory',
    title: 'Proving D&C Algorithms Correct — Structural Induction 🔬',
    text: 'D&C algorithms are proved correct by STRUCTURAL INDUCTION on the size of the input — the same technique introduced in the Recursion lesson as "trust the recursive call."\n\nTemplate for structural induction on D&C algorithms:\n  BASE CASE:  Prove the algorithm is correct for the smallest possible input (size 0 or 1,\n              or the base case threshold). This is usually trivial.\n  INDUCTIVE HYPOTHESIS: Assume the algorithm is correct for ALL inputs of size < n.\n  INDUCTIVE STEP: Show the algorithm is correct for an input of size n, GIVEN the inductive\n                  hypothesis (i.e., assuming recursive calls on smaller inputs work correctly).\n\nApplied to Merge Sort:\n  BASE CASE: mergeSort of a 0 or 1 element array returns it unchanged — trivially sorted ✓\n  INDUCTIVE HYPOTHESIS: mergeSort correctly sorts any array of size < n.\n  INDUCTIVE STEP: For an array of size n:\n    • The left half has size ⌊n/2⌋ < n → correct by hypothesis (left is correctly sorted)\n    • The right half has size ⌈n/2⌉ < n → correct by hypothesis (right is correctly sorted)\n    • The merge() of two sorted arrays produces a sorted merged array (provable separately:\n      at each step, the smaller of the two front elements is appended to result, maintaining\n      sortedness; when one array is exhausted, the remainder of the other is already sorted)\n    • Therefore mergeSort(arr) correctly sorts the entire array. ✓\n\nApplied to Binary Search:\n  BASE CASE: Empty range (lo > hi) → return -1, correct (target not present in empty range) ✓\n  INDUCTIVE HYPOTHESIS: binarySearch correctly finds target in any range smaller than [lo,hi].\n  INDUCTIVE STEP: Compare arr[mid] to target:\n    • If equal: return mid — correct.\n    • If arr[mid] < target: target can only be in [mid+1, hi] (since array is sorted and\n      arr[mid] < target < arr[k] for k ≤ mid is impossible). Range [mid+1,hi] < [lo,hi] in size\n      → correct by inductive hypothesis.\n    • If arr[mid] > target: symmetric argument for [lo, mid-1]. ✓\n\nWhy this matches "trust the recursive call" from the Recursion lesson:\n  The inductive hypothesis IS "trust the recursive call" — formally. Assuming correctness\n  for smaller sizes IS assuming the recursive calls work correctly. The inductive step IS\n  showing the combine step correctly assembles the subproblem answers.',
    bullets: [
      '🔬 Structural induction: prove base case, assume correct for size < n (inductive hypothesis), prove for size n',
      '🤝 "Trust the recursive call" = the inductive hypothesis — the same intuition, made formally rigorous',
      '✅ Merge Sort proof: sorted halves → merge produces sorted whole (each step takes the smaller front element)',
      '🎯 Binary Search proof: sorted array guarantees target cannot be in the discarded half — invariant maintained',
    ],
    tip: 'Structural induction is the mathematically rigorous form of "trust the recursive call." Every time you see a D&C algorithm and think "I trust that the recursive calls work on the sub-arrays," you are mentally applying the inductive hypothesis. Writing it out as "by the inductive hypothesis, the recursive call on an array of size n/2 returns the correct answer" converts informal reasoning into a formal proof. This is exactly the loop invariant proof structure from the "What Is an Algorithm?" lesson, adapted from loops to recursive functions — the same underlying mathematical machinery in two different syntaxes.',
  },
  {
    type: 'theory',
    title: 'D&C and Parallel Computing — Natural Parallelism 🖥️',
    text: 'Divide and Conquer has a structural property that makes it uniquely well-suited for parallel computation: the CONQUER step\'s subproblems are INDEPENDENT — they share no data and can execute SIMULTANEOUSLY on multiple processors.\n\nWhy D&C maps naturally to parallelism:\n  In Merge Sort, sorting the left half and sorting the right half require ZERO communication\n  between them. They can run on separate processors in parallel, with synchronization only at\n  the merge step. This is unlike, say, bubble sort\'s inner loop, where each swap depends on\n  the previous swap\'s result.\n\nParallel Merge Sort — span (parallel time) analysis:\n  On a single processor:  T(n) = Θ(n log n)  — as derived above\n  With p processors (p ≤ n):  T(n,p) ≈ Θ(n log n / p)  — near-linear speedup with p processors\n  With n processors (ideal): T(n,n) ≈ Θ(log n)  — only the depth of the recursion tree\n  The SPAN (critical path length) of parallel Merge Sort is Θ(log² n) — the minimum time\n  on infinitely many processors (bottlenecked only by the merge steps on the critical path)\n\nParallel Binary Search (distribution of queries):\n  If you have k queries to process on a sorted array, all k binary searches are completely\n  independent — they can all run simultaneously with no synchronization at all.\n  Total parallel time: Θ(log n) regardless of k (while sequential time is Θ(k log n)).\n\nThe Fork-Join parallel pattern:\n  D&C directly implements the fork-join parallel pattern:\n  function parallelMergeSort(arr) {\n      if (arr.length <= 1) return arr;\n      const mid = Math.floor(arr.length / 2);\n      const [left, right] = await Promise.all([      // FORK: launch both simultaneously\n          parallelMergeSort(arr.slice(0, mid)),\n          parallelMergeSort(arr.slice(mid)),\n      ]);\n      return merge(left, right);                     // JOIN: wait for both, then combine\n  }\n  This is the exact parallel pattern used in Python\'s multiprocessing.Pool.map(),\n  Java\'s ForkJoinPool (used by parallelStream()), and OpenMP\'s parallel sections.\n\nWhere D&C parallelism appears in real systems:\n  • MapReduce / Apache Spark: Map (divide + conquer in parallel) → Reduce (combine)\n  • GPU rendering: each pixel/triangle rendered independently (divide, conquer in parallel)\n  • Parallel FFT: Cooley-Tukey FFT is a D&C algorithm parallelized across frequency bands\n  • Distributed sorting in databases: divide data across machines, sort locally, merge results',
    bullets: [
      '🖥️ D&C parallelism: subproblems in the CONQUER step are independent → run simultaneously on multiple processors',
      '⚡ Parallel Merge Sort: O(log n) span (critical path) with unlimited processors vs O(n log n) sequential',
      '🔀 Fork-Join pattern: FORK (launch parallel recursive calls), JOIN (wait and combine) — D&C in code',
      '🌍 MapReduce, Spark, GPU rendering, parallel FFT: all D&C parallelism patterns at scale',
    ],
    tip: 'MapReduce (Google\'s 2004 paper that sparked the big data era) is fundamentally a D&C algorithm: the "Map" step divides data across machines and processes each partition independently (conquer); the "Reduce" step combines results (combine). Understanding D&C at the algorithmic level directly explains why MapReduce scales — each mapper is independent, so you can add more machines (processors) and get proportionally faster Map phases with no coordination overhead. The architecture of modern big data systems is built on the independence property of D&C subproblems.',
  },
  {
    type: 'theory',
    title: 'D&C vs Greedy vs DP — The Decision Framework 🗂️',
    text: 'All three paradigms solve optimization and searching problems, but they differ in when they apply and what they cost.\n\nDIVIDE AND CONQUER:\n  When: subproblems are INDEPENDENT (no shared data, no overlap)\n  How:  split → solve independently → combine\n  Complexity: typically O(n log n)\n  Cannot use DP caching: no overlap → caching adds overhead with zero benefit\n  Cannot use Greedy: D&C is for searching/sorting, not optimization choices per se\n  Best examples: Merge Sort, Quick Sort, Binary Search, Karatsuba, Closest Pair\n\nGREEDY:\n  When: problem has greedy choice property + optimal substructure; ONE safe local choice exists\n  How:  sort → make locally-optimal choices in one pass\n  Complexity: typically O(n log n)\n  Same complexity as D&C but for OPTIMIZATION problems, not sorting/searching\n  Provably correct via exchange argument — if proof fails, greedy is wrong\n  Best examples: Activity Selection, Fractional Knapsack, Huffman, Dijkstra, MST\n\nDYNAMIC PROGRAMMING:\n  When: problem has OVERLAPPING subproblems + optimal substructure\n  How:  solve each unique subproblem once, store, reuse\n  Complexity: typically O(n²) or O(n × constraint)\n  Use when Greedy fails (no provably safe local choice) but brute force is too slow\n  Best examples: Fibonacci, Knapsack 0/1, Coin Change, LCS, Edit Distance\n\nDecision flowchart for a new problem:\n  Q1: Does the input need to be split and independently processed? → D&C (sort, search)\n  Q2: Can I prove a locally-optimal choice is always globally safe? → Greedy\n  Q3: Do sub-questions repeat across different branches? → DP\n  Q4: None of the above and n is tiny (≤ 15)? → Brute Force / Bitmask DP\n\nComplexity comparison at a glance:\n  Brute Force: O(2^n) or O(n!) — exponential\n  DP:          O(n²) or O(n·W) — polynomial\n  D&C / Greedy: O(n log n) — near-linear',
    bullets: [
      '✂️ D&C: independent subproblems → split-solve-combine → O(n log n) → sorting/searching',
      '🤑 Greedy: provably-safe local choice → one-pass with sort → O(n log n) → optimization with exchange argument',
      '🧩 DP: overlapping subproblems → memoize/tabulate → O(n²) → optimization when greedy fails',
      '🗂️ Decision order: independent subproblems? → D&C; safe greedy choice? → Greedy; overlapping? → DP',
    ],
    tip: 'In practice, the three paradigms are not mutually exclusive — many algorithms combine them. Dijkstra\'s algorithm is greedy in its vertex selection but uses a D&C-like recursive sub-structure in its correctness argument. Optimal BST construction uses DP on intervals whose split structure resembles D&C. FFT (Fast Fourier Transform) is D&C with polynomial-evaluation subproblems that happen to share intermediate results (resembling DP). Recognizing the primary paradigm — the one that drives the algorithm\'s core efficiency — while noting secondary influences, is the skill that distinguishes deep algorithm understanding from surface-level pattern matching.',
  },
  {
    type: 'theory',
    title: 'Real-World Applications of Divide and Conquer 🌍',
    text: 'D&C is not a textbook abstraction — it directly underpins the software and infrastructure of the modern world.\n\nSORTING IN STANDARD LIBRARIES:\n  C++\'s std::sort uses Introsort — a hybrid of Quick Sort (D&C), Heap Sort, and Insertion Sort.\n  Python\'s sorted() and Java\'s Arrays.sort() for primitives use Timsort — a Merge Sort variant.\n  Every sort you call in code executes D&C logic thousands of times per second in production.\n\nGPU RENDERING (RAY TRACING):\n  Bounding Volume Hierarchies (BVH) partition 3D geometry into a tree structure; ray-object\n  intersection testing uses D&C to discard half the geometry at each tree level — O(log n)\n  per ray instead of O(n). Modern real-time ray tracing (NVIDIA RTX) relies on hardware-\n  accelerated BVH traversal — fundamentally a D&C search.\n\nFAST FOURIER TRANSFORM (FFT):\n  The Cooley-Tukey FFT algorithm computes the Discrete Fourier Transform in O(n log n) using\n  D&C: split the n-point DFT into two n/2-point DFTs (even and odd indices), solve recursively,\n  combine with butterfly operations. Without FFT, JPEG encoding, MP3 audio, WiFi signal processing,\n  and 5G communications would all be computationally infeasible at scale.\n\nDATABASE QUERY EXECUTION:\n  External Merge Sort sorts datasets larger than RAM by splitting into chunks that fit in RAM,\n  sorting each chunk, then merging sorted chunks — D&C applied to storage hierarchies.\n  Hash joins and merge joins in database engines use D&C principles for parallel execution.\n\nBIG DATA (MAPREDUCE / APACHE SPARK):\n  The Map step distributes data across machines (divide), each machine processes its partition\n  independently (conquer), and the Reduce step aggregates results (combine). Every Hadoop/Spark\n  job is D&C over a distributed cluster, handling petabytes of data.\n\nCRYPTOGRAPHY (RSA AND ECC):\n  RSA encryption requires modular exponentiation of 2048-bit numbers. Fast exponentiation\n  (square-and-multiply) is a D&C algorithm. Large-number multiplication (Karatsuba/Schönhage-\n  Strassen) in cryptographic libraries is D&C. Every HTTPS connection uses D&C arithmetic.',
    bullets: [
      '🔀 Standard libraries: std::sort (Introsort), sorted() (Timsort) — all D&C sorting under the hood',
      '🎮 GPU ray tracing: BVH tree traversal is D&C search — O(log n) per ray instead of O(n)',
      '🔊 FFT: O(n log n) D&C algorithm behind JPEG, MP3, WiFi, 5G signal processing',
      '☁️ MapReduce/Spark: every big data job is D&C — divide across machines, conquer locally, combine results',
    ],
    tip: 'The FFT is arguably the most important algorithm ever discovered for practical signal processing. Before Cooley and Tukey published it in 1965 (rediscovering an idea Gauss had in 1805), computing the DFT of n points required O(n²) operations — fast enough for small n but infeasible for audio and image data. The FFT\'s O(n log n) D&C approach made real-time digital signal processing possible, enabling the entire digital communications, audio, and imaging industries. John Tukey reportedly sketched the algorithm in a single meeting — one of the highest-impact D&C insights in the history of computing.',
  },
  {
    type: 'complete',
    title: 'Lesson Complete! 🎉',
    text: 'Outstanding — you\'ve mastered Divide and Conquer at full depth!\n\n✅ What is D&C: three steps — DIVIDE (split into same-type subproblems), CONQUER (solve recursively), COMBINE (merge sub-answers); subproblems are INDEPENDENT (no overlap), unlike DP\n✅ Recurrence relation: T(n) = aT(n/b) + f(n) where a=subproblems, b=shrink factor, f(n)=divide+combine cost; Merge Sort: 2T(n/2)+O(n); Binary Search: T(n/2)+O(1)\n✅ Master Theorem: compare f(n) to n^c where c=log_b(a); Case 1 (f smaller→leaves dominate), Case 2 (balanced→n^c log n), Case 3 (f larger→root dominates)\n✅ log: Case 2 solution is Θ(n^c · log n) — every level of the recursion tree costs the same amount\n✅ Merge Sort: divide at midpoint, recursively sort halves, MERGE in O(n); T(n)=2T(n/2)+O(n)→Θ(n log n); stable; O(n) space\n✅ merge: the combine function that does O(n) work per level — the soul of Merge Sort\n✅ Quick Sort: PARTITION in O(n), recursively sort both sides, combine in O(1); average O(n log n), worst O(n²) on sorted input without randomization; in-place O(log n) space\n✅ Binary Search: compare to middle, recurse into ONE half, combine in O(1); T(n)=T(n/2)+O(1)→Θ(log n); requires sorted array\n✅ half: Binary Search eliminates HALF the search space at each step → log₂(n) total steps\n✅ Karatsuba: split n-digit numbers at midpoint; 3 recursive multiplications instead of 4 via algebraic identity; T(n)=3T(n/2)+O(n)→O(n^1.585) vs naive O(n²)\n✅ Closest Pair of Points: divide by x-median, find closest in each half (δ), check strip of width 2δ; ≤7 neighbors per point by packing argument; O(n log n)\n✅ Strassen: 7 submatrix multiplications (not 8); T(n)=7T(n/2)+O(n²)→O(n^2.807) vs naive O(n³)\n✅ 7: Strassen uses 7 recursive matrix multiplications, not 8 — eliminating one multiplication is the entire speedup\n✅ Maximum Subarray: D&C with left/right/crossing-midpoint cases; T(n)=2T(n/2)+O(n)→O(n log n); Kadane\'s O(n) DP/greedy is the practical algorithm\n✅ Recurrence tree: draw tree, label non-recursive work per node, sum across all levels; works for non-Master-Theorem cases (unequal splits)\n✅ Structural induction: prove base case, assume correct for size < n (inductive hypothesis = "trust the recursive call"), prove for size n using the combine step\n✅ Parallel D&C: subproblems are INDEPENDENT → run simultaneously; O(log n) span for Merge Sort with unlimited processors; Fork-Join pattern in Java ForkJoinPool, Python multiprocessing\n✅ D&C vs Greedy vs DP: D&C (independent subproblems, O(n log n)); Greedy (safe local choice, O(n log n)); DP (overlapping subproblems, O(n²))\n✅ Real-world: std::sort/Timsort (D&C sorting), BVH ray tracing (D&C search), FFT/JPEG/MP3/5G (D&C frequency analysis), MapReduce/Spark (D&C at cluster scale), RSA/Karatsuba (D&C arithmetic)',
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

export default function AlgoDivideAndConquerLessonPage() {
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
