import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

const MAX_HEARTS = 5;

const SLIDES = [
  {
    type: 'theory',
    title: 'Binary Search - Halving the Search Space Each Step 🎯',
    text: 'Binary Search finds a target value in a SORTED array by repeatedly checking the middle element and eliminating an entire half of the remaining range with a single comparison - exactly the same idea behind the Binary Search Tree from the Data Structures course, here applied to a flat sorted array instead of a tree structure.\n\nThe everyday analogy - guessing a number with higher/lower feedback:\n  Guessing a number between 1 and 100, where you are told only "higher" or "lower" after each\n  guess: the optimal strategy is always to guess the MIDDLE of the remaining range (50 first,\n  then 25 or 75, and so on) - never wasting a guess checking the edges first. Binary Search is\n  precisely this strategy, formalized.\n\nThe core requirement - sorted data:\n  Binary Search ONLY works correctly on SORTED data. Without that guarantee, eliminating "half"\n  of the remaining range based on one comparison is simply invalid - the target could be\n  anywhere. This precondition is explored in full depth later in this lesson.\n\nThe three-way comparison at the heart of every step:\n  Check the middle element against the target:\n    EQUAL    -> found it, done\n    SMALLER than target -> the target (if it exists) must be in the RIGHT half - discard the left\n    LARGER than target  -> the target (if it exists) must be in the LEFT half - discard the right\n  Each comparison eliminates HALF of whatever range remained - the source of this algorithm\'s\n  O(log n) efficiency, derived in full a few slides from now.',
    bullets: [
      '🎯 Binary Search: repeatedly check the middle of a SORTED range, eliminating half with each comparison',
      '🔢 The guessing-game analogy: always guess the middle of the remaining range - never the edges',
      '⚠️ Requires SORTED data - without it, eliminating "half" based on one comparison is simply invalid',
      '🌳 The exact same idea as BST search from the Data Structures course, applied to a flat array',
    ],
    tip: 'Binary Search is one of the clearest possible illustrations of the divide-and-conquer paradigm from the previous lesson, scaled down to its simplest form: DIVIDE (split the range at the middle), CONQUER (check which half could contain the target - no actual recursion needed if it is the EQUAL case), and there is no real COMBINE step at all, since finding the target in one half IS the entire answer. It is divide-and-conquer with the lightest possible combine step of any algorithm in this course.',
  },
  {
    type: 'theory',
    title: 'The Iterative Implementation - Two Pointers, Shrinking the Range 🔍',
    text: 'The most common way to implement Binary Search uses two pointers, low and high, marking the current range still worth searching - shrinking that range by half on every iteration of a simple while loop.\n\nThe full implementation:\n  function binarySearch(sortedArr, target) {\n      let low = 0;\n      let high = sortedArr.length - 1;\n      while (low <= high) {\n          const mid = low + Math.floor((high - low) / 2);   // the middle of the CURRENT range\n          if (sortedArr[mid] === target) return mid;            // found it\n          else if (sortedArr[mid] < target) low = mid + 1;        // search the RIGHT half next\n          else high = mid - 1;                                      // search the LEFT half next\n      }\n      return -1;                                                    // not found - range is empty\n  }\n\nTracing binarySearch([2, 5, 8, 12, 16, 23, 38, 56, 72, 91], target=23):\n  low=0, high=9, mid=4 (value 16). 16 < 23 -> search RIGHT -> low=5\n  low=5, high=9, mid=7 (value 56). 56 > 23 -> search LEFT -> high=6\n  low=5, high=6, mid=5 (value 23). 23 === 23 -> FOUND at index 5\n  // Just THREE comparisons needed, out of 10 elements - each one eliminated half the\n  // remaining range, exactly as the previous slide described.\n\nWhy "low + Math.floor((high - low) / 2)" instead of just "(low + high) / 2":\n  Both formulas compute the same midpoint mathematically - but in many languages with fixed-size\n  integers, low + high can OVERFLOW for very large arrays before the division even happens,\n  silently producing a wrong (often negative) midpoint. low + (high-low)/2 avoids this entirely,\n  since the intermediate sum stays within a safer range. JavaScript\'s numbers do not have this\n  exact overflow risk, but this is the standard, defensive form used across most languages -\n  and worth knowing, since this exact bug famously appeared in real, published code for years.',
    bullets: [
      '🔍 Two pointers, low and high, mark the current range; mid is always the midpoint of THAT range',
      '⚡ Each iteration: compare arr[mid] to the target, then shrink to the half that could still contain it',
      '🎯 Tracing a 10-element array: only 3 comparisons needed to find the target - eliminating half each time',
      '🛡️ "low + (high-low)/2" avoids an integer-overflow bug present in the naive "(low+high)/2" formula',
    ],
    tip: 'Notice the loop\'s termination condition: low <= high, not low < high. Using the wrong comparison here is one of the most common subtle bugs in hand-written Binary Search - using low < high would incorrectly skip checking the case where low and high have converged to the exact same single remaining element, potentially missing a target that is genuinely present. Tracing through a small example with exactly ONE element remaining is a reliable way to verify your loop condition is correct.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'On each iteration, Binary Search checks the array value at index __________ - the midpoint of the current low-to-high range - and uses that single comparison to decide which half to search next.',
    codeParts: ['// Each iteration checks the array value at index __________:\n\nfunction binarySearch(sortedArr, target) {\n    let low = 0;\n    let high = sortedArr.length - 1;\n    while (low <= high) {\n        const ', ' = low + Math.floor((high - low) / 2);\n        if (sortedArr[', '] === target) return ', ';\n        else if (sortedArr[', '] < target) low = ', ' + 1;\n        else high = ', ' - 1;\n    }\n    return -1;\n}'],
    answer: 'mid',
    tiles: ['mid', 'low', 'high', 'target'],
  },
  {
    type: 'theory',
    title: 'The Recursive Implementation - Same Algorithm, Different Shape 🔄',
    text: 'Binary Search can equally be written recursively, expressing each shrink-the-range step as a recursive call instead of a loop iteration - a perfect, concrete example of the "same algorithm, different program" distinction from the "What Is an Algorithm?" lesson.\n\nThe full recursive implementation:\n  function binarySearchRecursive(sortedArr, target, low = 0, high = sortedArr.length - 1) {\n      if (low > high) return -1;                                  // BASE CASE - range is empty, not found\n      const mid = low + Math.floor((high - low) / 2);\n      if (sortedArr[mid] === target) return mid;                    // BASE CASE - found it\n      else if (sortedArr[mid] < target) return binarySearchRecursive(sortedArr, target, mid + 1, high);\n      else return binarySearchRecursive(sortedArr, target, low, mid - 1);\n  }\n\nWhy this is the SAME algorithm as the iterative version, just a different program:\n  Both versions make the exact same three-way comparison, shrink the range identically, and\n  examine the exact same sequence of midpoints for any given input - the only difference is\n  HOW the "keep going" step is expressed: a loop iteration versus a recursive call. Exactly the\n  algorithm-versus-program distinction from two lessons ago, made completely concrete here.\n\nWhy recursion depth is NOT a practical concern here, unlike Quick Sort\'s worst case:\n  Recall the previous lesson\'s warning about Quick Sort\'s recursion depth risking a real stack\n  overflow in the worst case. Binary Search has NO equivalent risk: the range provably shrinks\n  by HALF on every single call, with no exceptions and no dependence on input order - recursion\n  depth is ALWAYS O(log n), guaranteed, the same guarantee Merge Sort enjoys and Quick Sort does\n  not. Even for an array of a billion elements, that is only about 30 levels of recursion deep.',
    bullets: [
      '🔄 The recursive version makes the exact same comparisons as the iterative one - same algorithm, different program',
      '🏁 Two base cases: low > high (not found, range is empty) and arr[mid] === target (found it)',
      '✅ Recursion depth is ALWAYS O(log n) - no worst-case risk, unlike Quick Sort\'s unbalanced-partition danger',
      '📐 Even a billion-element array needs only about 30 levels of recursive depth - utterly safe in practice',
    ],
    tip: 'This is a clean opportunity to revisit a question from the previous lesson: "does this algorithm risk a stack overflow on adversarial input?" For Quick Sort, the answer was "yes, in the worst case, without mitigation" - for Binary Search, the answer is an unconditional "no," because the range genuinely halves every single time, with zero dependence on what values are actually being searched for. Recognizing which algorithms carry this kind of recursion-depth risk, and which provably do not, is a skill worth carrying forward into every future recursive algorithm you encounter.',
  },
  {
    type: 'theory',
    title: "Binary Search's Big-O - Deriving O(log n) 📊",
    text: 'Binary Search\'s efficiency comes from the exact same halving relationship covered for Merge Sort\'s recursion tree - but applied to shrinking a SEARCH RANGE instead of building up a sorted result.\n\nThe derivation - how many halvings does it take to reach a single element?\n  Starting with n elements: after 1 comparison, n/2 remain. After 2 comparisons, n/4 remain.\n  After k comparisons, n/2^k remain. The search ends once that remaining count reaches 1 - so\n  solving n/2^k = 1 for k gives k = log₂(n). That is the maximum number of comparisons Binary\n  Search will EVER need, for an array of size n.\n\nConcrete numbers - the exact same scale the BST lesson used:\n  n = 1,000          -> log₂(1,000)        ≈ 10 comparisons\n  n = 1,000,000       -> log₂(1,000,000)     ≈ 20 comparisons\n  n = 1,000,000,000    -> log₂(1,000,000,000)  ≈ 30 comparisons\n  // Notice how SLOWLY this grows - a THOUSAND-FOLD increase in array size costs only about\n  // 10 MORE comparisons, not 1,000 times more. This is the defining signature of O(log n).\n\nThe dramatic contrast with Linear Search - O(n):\n  A naive Linear Search (checking every element one by one until found) needs up to n\n  comparisons in the worst case. For 1,000,000 elements: Linear Search could need up to\n  1,000,000 comparisons; Binary Search needs at most about 20 - a fifty-thousand-fold\n  difference, for the EXACT same search task, on the EXACT same data - provided that data is\n  sorted first.\n\nWhy "provided it is sorted first" is not a minor footnote:\n  This caveat is the entire subject of the next slide - Binary Search\'s O(log n) speed is\n  conditional on a precondition that, if violated, does not just slow the algorithm down - it\n  can make it return a WRONG answer entirely.',
    bullets: [
      '📊 After k comparisons, n/2^k elements remain; solving n/2^k = 1 gives k = log₂(n) - the maximum comparisons needed',
      '🔢 1,000,000 elements need only ~20 comparisons - the same striking number from the BST lesson, now fully derived',
      '⚡ A thousand-fold increase in array size costs only about 10 MORE comparisons - the signature of O(log n)',
      '🐌 Linear Search needs up to n comparisons - a 50,000x difference versus Binary Search at the million-element scale',
    ],
    tip: 'This log₂(1,000,000) ≈ 20 result is worth being able to recall instantly, exactly as flagged in the BST lesson - it is one of the most viscerally convincing demonstrations of why Big-O notation matters in practice, not just in theory. Whenever a real system needs to search a large, sorted (or sortable) dataset repeatedly, this is the exact efficiency gain that makes Binary Search - or a sorted structure that supports it, like a BST - worth reaching for instead of a simple linear scan.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'Each comparison in Binary Search eliminates __________ of whatever search range remained - this is the exact mechanism behind its O(log n) efficiency, derived by solving n divided by 2 repeatedly until only one element remains.',
    codeParts: ['// Each comparison eliminates __________ of the remaining search range:\n\n// n elements -> after 1 comparison: n/2 remain (', ' eliminated)\n//             -> after 2 comparisons: n/4 remain (another ', ' of THAT eliminated)\n//             -> after k comparisons: n / 2^k remain\n\n// Solving n / 2^k = 1 for k:   k = log2(n)\n// 1,000,000 elements -> only about 20 comparisons needed - because each one cuts away ', ' of what is left.'],
    answer: 'half',
    tiles: ['half', 'double', 'all', 'none'],
  },
  {
    type: 'theory',
    title: 'The Precondition - Why Binary Search REQUIRES Sorted Data ⚠️',
    text: 'Binary Search\'s entire correctness rests on one PRECONDITION - the data must already be sorted - and violating it does not just slow the algorithm down, it can make it silently return a WRONG answer.\n\nWatching Binary Search break on unsorted data:\n  unsortedArr = [12, 3, 8, 45, 1, 23, 6]\n  binarySearch(unsortedArr, 6):\n    low=0, high=6, mid=3 (value 45). 45 > 6 -> search LEFT half -> high=2\n    low=0, high=2, mid=1 (value 3). 3 < 6 -> search RIGHT half -> low=2\n    low=2, high=2, mid=2 (value 8). 8 > 6 -> search LEFT half -> high=1\n    low=2, high=1 -> loop ends (low > high) -> returns -1, "NOT FOUND"\n  // But 6 IS genuinely present in the array, at index 6! Binary Search incorrectly reported\n  // it missing, purely because the "eliminate half" logic assumed an ordering that was never\n  // actually true for this data.\n\nWhy this happens - the precondition, stated precisely:\n  Eliminating the left or right half based on ONE comparison is only valid if you can GUARANTEE\n  every other element on the discarded side is also on the "wrong" side of the target - which\n  is EXACTLY what sortedness guarantees, and EXACTLY what is missing here. Without that\n  guarantee, the algorithm is making a leap of faith that this specific unsorted data happens\n  to violate.\n\nThe cost tradeoff - when is sorting first actually worth it?\n  Sorting unsorted data first costs O(n log n) (the previous lesson\'s Merge Sort or Quick Sort).\n  If you only need to search ONCE, a single Linear Search (O(n)) is cheaper overall than\n  sorting (O(n log n)) plus searching (O(log n)). Binary Search only pays off when the data is\n  ALREADY sorted for other reasons, or when you will perform MANY searches on the same dataset\n  - amortizing that one-time O(n log n) sorting cost across many fast O(log n) lookups.',
    bullets: [
      '⚠️ Binary Search REQUIRES sorted data - this is a precondition, not just a performance suggestion',
      '🐛 On unsorted data, it can silently report "not found" for a value that genuinely IS present',
      '🔍 The reason: eliminating a half only works if everything on that side is guaranteed wrong - sortedness guarantees this',
      '💰 Sort-then-search (O(n log n) + O(log n)) only beats plain Linear Search (O(n)) when searching MANY times on the same data',
    ],
    tip: 'This precondition is a direct, concrete instance of the precondition/postcondition language from the "What Is an Algorithm?" lesson: Binary Search\'s PRECONDITION is "the input is sorted," and its POSTCONDITION (if that precondition holds) is "the target\'s index is returned, or -1 if genuinely absent." Violating a precondition does not make an algorithm "slower" - it voids the algorithm\'s correctness guarantee ENTIRELY, which is exactly why checking preconditions before relying on an algorithm\'s output matters as much as understanding its Big-O.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'Binary Search has a precondition that the input array must already be __________ - without it, eliminating half the remaining range based on one comparison is invalid, and the algorithm can incorrectly report a present value as missing.',
    codeParts: ['// Binary Search REQUIRES the input to already be __________:\n\nconst unsortedArr = [12, 3, 8, 45, 1, 23, 6];   // NOT ', "\nbinarySearch(unsortedArr, 6);   // incorrectly returns -1, even though 6 IS present at index 6!\n\n// The fix: only run binarySearch on data that is genuinely ", ' - sort it first (O(n log n))\n// if it is not ', " already, or use a plain Linear Search (O(n)) if you'll only search once."],
    answer: 'sorted',
    tiles: ['sorted', 'unsorted', 'random', 'reversed'],
  },
  {
    type: 'theory',
    title: 'The Loop Invariant for Binary Search - Proving Correctness ✅',
    text: 'Using the exact loop-invariant technique from the "What Is an Algorithm?" lesson, Binary Search\'s correctness can be PROVEN formally, not just demonstrated through a few successful traces.\n\nThe loop invariant, stated precisely:\n  "If the target value exists anywhere in the array, it exists within the current range\n  sortedArr[low..high]."\n\nVerifying all three parts of the proof:\n  BASE CASE (before the loop starts): low=0, high=length-1 - the "current range" is the ENTIRE\n    array. The invariant trivially holds: if the target exists anywhere, it exists in the\n    entire array (a tautology at this starting point).\n  INDUCTIVE STEP (the invariant survives every iteration):\n    If sortedArr[mid] < target: since the array is SORTED, every element at or before mid is\n      also < target - none of THOSE could be the target, so safely narrowing to [mid+1, high]\n      preserves the invariant (if the target exists, it is still within the new range).\n    If sortedArr[mid] > target: symmetric reasoning narrows safely to [low, mid-1].\n    If sortedArr[mid] === target: found it directly - the search ends correctly right here.\n  TERMINATION (what the invariant guarantees when the loop ends):\n    If the loop exits via low > high, the range has shrunk to NOTHING - by the invariant, if\n    the target existed, it would still be somewhere within a non-empty range. An empty range\n    therefore PROVES the target does not exist, justifying the -1 return value with certainty,\n    not just an absence of having found it yet.\n\nWhy this proof depends entirely on sortedness:\n  Every single step of the inductive argument above explicitly relies on the array being\n  sorted ("every element at or before mid is also < target") - remove that assumption, and the\n  entire proof collapses, exactly matching the broken example from the previous slide.',
    bullets: [
      '✅ Invariant: "if the target exists, it exists within sortedArr[low..high]" - true before, during, and after every step',
      '🏁 Base case: the initial range IS the whole array - trivially true that the target, if present, is somewhere in it',
      '🔁 Inductive step: sortedness guarantees the discarded half genuinely cannot contain the target',
      '🎯 Termination: an EMPTY range (low > high) proves absence - not just "we have not found it yet"',
    ],
    tip: 'This proof is a particularly clean, satisfying application of loop invariants because every single piece of the argument traces back to one single fact - sortedness - used three separate times (in the base case setup, the inductive step, and implicitly throughout). Whenever you want to formally verify an algorithm beyond just tracing a few examples, identifying the ONE key fact your invariant depends on, and checking it explicitly at each of the three proof stages (base case, inductive step, termination), is the reusable template this entire technique follows.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'A statement that is true before the loop starts, remains true after every single iteration, and lets you conclude something definite once the loop ends is called a loop __________ - the formal tool used to prove Binary Search correct, not just demonstrate it on a few examples.',
    codeParts: ['// The loop __________ stays true before AND after every single iteration:\n\n// ', ': "if the target exists anywhere, it exists within sortedArr[low..high]"\n\nwhile (low <= high) {\n    const mid = low + Math.floor((high - low) / 2);\n    if (sortedArr[mid] === target) return mid;\n    else if (sortedArr[mid] < target) low = mid + 1;     // the ', ' still holds - narrowed correctly\n    else high = mid - 1;                                    // the ', ' still holds here too\n}\n// when the loop ends (low > high), the ', " proves the target genuinely does not exist"],
    answer: 'invariant',
    tiles: ['invariant', 'variant', 'postcondition', 'precondition'],
  },
  {
    type: 'theory',
    title: 'Common Bugs in Binary Search Implementations 🐛',
    text: 'Binary Search has a notorious reputation: despite being conceptually simple, it is genuinely easy to implement subtly incorrectly - famously, a well-known 2006 essay by Joshua Bloch revealed that a binary search implementation had shipped with a real bug in widely-used production code for nearly a decade before being noticed.\n\nBUG 1 - integer overflow in the midpoint calculation:\n  const mid = (low + high) / 2;       // ❌ in fixed-size-integer languages, low+high can OVERFLOW\n  const mid = low + Math.floor((high - low) / 2);   // ✅ avoids the overflow-prone intermediate sum\n  // This was the EXACT bug in the famous decade-long production issue - low+high silently\n  // wrapped around to a negative number for sufficiently large arrays.\n\nBUG 2 - off-by-one boundary updates causing an infinite loop:\n  if (sortedArr[mid] < target) low = mid;        // ❌ should be "mid + 1" - without the +1, low\n                                                      //    can stay EQUAL to its previous value forever\n  // If low is never strictly increased (or high never strictly decreased), the range NEVER\n  // shrinks - the while loop runs forever, exactly the finiteness violation from the\n  // "What Is an Algorithm?" lesson\'s five required properties.\n\nBUG 3 - wrong loop condition (off-by-one on the boundary check):\n  while (low < high) { ... }     // ❌ misses the case where low === high (one element left)\n  while (low <= high) { ... }    // ✅ correctly checks that final single-element range too\n\nBUG 4 - comparator direction confusion (the same family of bug from the Basic Sorting lesson):\n  Using > where < was intended (or vice versa) silently searches in the wrong direction,\n  producing incorrect results without crashing - exactly the comparator-confusion bug pattern\n  already covered for sorting algorithms, now appearing in search instead.',
    bullets: [
      '🔢 Integer overflow: (low+high)/2 can overflow in fixed-size-integer languages - use low + (high-low)/2 instead',
      '♾️ Off-by-one boundary updates (forgetting +1/-1) can make the range never shrink - an INFINITE loop',
      '🔍 Wrong loop condition (< instead of <=) misses the final single-element case entirely',
      '↕️ Comparator direction confusion - the same bug family from sorting, now appearing in search',
    ],
    tip: 'The famous "nearly all binary searches are broken" finding is worth remembering specifically because it humbles the instinct to assume a simple-LOOKING algorithm is automatically simple to implement correctly. The reliable defense against every bug on this slide is exactly the technique from earlier in this lesson: hand-trace your implementation on a tiny array (3-4 elements), including the single-element and empty-range edge cases specifically, BEFORE trusting it on real, larger data.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'Forgetting to adjust the boundary past mid (writing "low = mid" instead of "low = mid + 1") can cause an __________ loop, since the search range never actually shrinks - directly violating the finiteness property from the "What Is an Algorithm?" lesson.',
    codeParts: ['// Forgetting "+1" can cause an __________ loop - the range never shrinks:\n\nwhile (low <= high) {\n    const mid = low + Math.floor((high - low) / 2);\n    if (sortedArr[mid] < target) {\n        low = mid;       // ❌ BUG - if low===mid forever, this causes an ', " loop\n        // FIX: low = mid + 1;\n    } else {\n        high = mid - 1;\n    }\n}\n\n// Without the +1, low can stay stuck at the same value across iterations - the range never\n// shrinks, and the while loop runs forever: an ", ' loop, violating finiteness.'],
    answer: 'infinite',
    tiles: ['infinite', 'finite', 'quick', 'short'],
  },
  {
    type: 'theory',
    title: 'Variants - Finding Boundaries, Not Just Exact Matches 🔢',
    text: 'The basic Binary Search returns "found at this index" or "not found" - but several useful variants answer related, more nuanced questions, especially when the array contains DUPLICATE values.\n\nFinding the FIRST (leftmost) occurrence of a target, when duplicates exist:\n  function findFirst(sortedArr, target) {\n      let low = 0, high = sortedArr.length - 1, result = -1;\n      while (low <= high) {\n          const mid = low + Math.floor((high - low) / 2);\n          if (sortedArr[mid] === target) {\n              result = mid;            // record this match, but KEEP SEARCHING LEFT for an earlier one\n              high = mid - 1;\n          } else if (sortedArr[mid] < target) low = mid + 1;\n          else high = mid - 1;\n      }\n      return result;\n  }\n  // On [1, 3, 3, 3, 5, 7], findFirst(target=3) returns index 1 - the LEFTMOST of the three 3s,\n  // by NOT stopping at the first match, but continuing to narrow leftward.\n\nFinding the "insertion point" - where a value WOULD go, even if absent:\n  This variant (sometimes called lower_bound) returns the index where target COULD be inserted\n  to keep the array sorted, whether or not target is currently present - useful for maintaining\n  a sorted collection, or determining how many elements are smaller than a given value.\n\nWhy JavaScript has no built-in equivalent, unlike some other languages:\n  Python\'s bisect module and C++\'s std::lower_bound/upper_bound provide these variants directly\n  in their standard libraries - JavaScript provides neither, meaning any of these variants must\n  be hand-implemented (following the same modified template shown above) when needed in a real\n  JavaScript project.',
    bullets: [
      '🔢 findFirst/findLast: keep narrowing in one direction even AFTER finding a match, to find the boundary occurrence',
      '📍 "Insertion point" (lower_bound): where a value WOULD go in sorted order, whether present or not',
      '🐍 Python (bisect) and C++ (lower_bound/upper_bound) provide these in their standard libraries directly',
      '⚠️ JavaScript provides none of these built in - they must be hand-implemented using this modified template',
    ],
    tip: 'These boundary-finding variants come up constantly in real interview problems and production code: "how many elements are less than X," "find the range of indices where value V appears," and "insert this value while keeping the array sorted" are all directly answered by a small modification to the basic Binary Search template - keep a result variable, and instead of stopping at the first match, continue narrowing in the direction that finds the boundary you actually need.',
  },
  {
    type: 'theory',
    title: 'Binary Search on the Answer - A Powerful Generalization 🧠',
    text: 'One of the most valuable advanced techniques building on Binary Search is applying it not to an array directly, but to a RANGE OF POSSIBLE ANSWERS to a problem - whenever that problem has a MONOTONIC yes/no property.\n\nWhat "monotonic" means here, concretely:\n  A property is monotonic if, once it becomes true for some value, it stays true for every\n  LARGER (or every smaller) value too - there is a single clean "boundary" where the answer\n  flips from no to yes, with no flip-flopping back and forth.\n\nA worked example - "can all packages ship within D days?":\n  Given package weights and a number of days D, a shipping company wants the MINIMUM daily\n  capacity that lets all packages ship within D days. Checking "can capacity C ship everything\n  within D days?" is monotonic in C: if capacity C works, any LARGER capacity also works (more\n  room per day can only help, never hurt). This monotonic property is exactly what makes\n  Binary Search applicable - not over an array of packages, but over the RANGE of possible\n  capacity values.\n\n  function minCapacity(weights, days) {\n      let low = Math.max(...weights);                 // capacity must hold at least the heaviest package\n      let high = weights.reduce((a, b) => a + b, 0);     // worst case: ship everything in one day\n      while (low < high) {\n          const mid = low + Math.floor((high - low) / 2);   // a CANDIDATE capacity, not an array index\n          if (canShipWithinDays(weights, mid, days)) high = mid;    // mid WORKS - try a SMALLER capacity\n          else low = mid + 1;                                          // mid FAILS - need a LARGER capacity\n      }\n      return low;                                                       // the SMALLEST capacity that still works\n  }\n\nWhy this is the SAME algorithm, applied to a different kind of search space:\n  The comparisons, the narrowing logic, and the O(log(range)) efficiency are all identical in\n  SHAPE to ordinary array-based Binary Search - only WHAT is being searched changes, from array\n  indices to candidate answer values. Recognizing a monotonic yes/no property hiding inside an\n  optimization problem is the key skill; once recognized, the Binary Search template applies\n  almost unchanged.',
    bullets: [
      '🧠 Binary Search on the Answer: search a RANGE OF POSSIBLE ANSWERS, not an array, when the problem is monotonic',
      '📈 Monotonic: once "yes" becomes true for some value, it stays true for every larger (or smaller) value - one clean boundary',
      '📦 Worked example: minimum shipping capacity to deliver all packages within D days - a classic monotonic optimization',
      '🔁 Same comparisons and narrowing logic as ordinary Binary Search - only the search space changes, from indices to answers',
    ],
    tip: 'Recognizing when a problem hides a monotonic yes/no property is one of the highest-leverage pattern-recognition skills for technical interviews and competitive programming: any time a problem asks for the MINIMUM (or maximum) value satisfying some condition, and you can write a function answering "does value V work?" that is monotonic, Binary Search on the Answer turns what might look like a hard optimization problem into a straightforward O(log(range)) search - exactly the template demonstrated on this slide, adapted to whatever specific condition the new problem actually checks.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: '"Binary Search on the Answer" applies whenever a problem\'s yes/no check is __________ - meaning once it becomes true for some value, it stays true for every larger (or every smaller) value, with a single clean boundary between no and yes.',
    codeParts: ['// Binary Search on the Answer requires the yes/no check to be __________:\n\n// "Can all packages ship within D days using capacity C?" is ', " in C:\n//   if capacity C works, every LARGER capacity also works - no flip-flopping back to 'no'\n\nfunction minCapacity(weights, days) {\n    let low = Math.max(...weights), high = weights.reduce((a, b) => a + b, 0);\n    while (low < high) {\n        const mid = low + Math.floor((high - low) / 2);\n        if (canShipWithinDays(weights, mid, days)) high = mid;     // relies on the ", ' property\n        else low = mid + 1;\n    }\n    return low;\n}\n\n// Without that ', ' property, narrowing the range this way would not be valid at all.'],
    answer: 'monotonic',
    tiles: ['monotonic', 'linear', 'random', 'constant'],
  },
  {
    type: 'theory',
    title: 'Real-World Uses of Binary Search 🌍',
    text: 'Binary Search shows up constantly across software systems and even outside of pure programming - recognizing it in the wild deepens the intuition this entire lesson has been building.\n\nStandard library functions across languages:\n  Java\'s Collections.binarySearch(), Python\'s bisect module, and C++\'s std::lower_bound and\n  std::upper_bound all implement exactly the variants covered in this lesson, ready to use\n  directly - a clear sign of how fundamental and broadly applicable this algorithm is.\n\ngit bisect - literally named after this exact algorithm:\n  When a bug was introduced somewhere across hundreds of commits, but the exact commit is\n  unknown, git bisect performs a REAL Binary Search over the commit history: test the middle\n  commit, mark it "good" or "bad," and repeatedly narrow the search - finding the exact\n  bug-introducing commit in O(log n) tests instead of checking every commit one by one.\n\n"Binary search debugging" - a generalized real-world mental technique:\n  Isolating a bug in a large codebase by commenting out (or disabling) HALF the suspect code,\n  checking whether the bug still reproduces, then repeating on whichever half still shows the\n  problem - is literally Binary Search, applied to a search space of "lines of code" instead\n  of an array, used informally by programmers everywhere, often without naming it explicitly.\n\nDatabase index lookups:\n  Many database index structures (sorted arrays, B-tree nodes) use a Binary-Search-like\n  comparison at each step to quickly locate the relevant range of rows - the same fundamental\n  halving idea, operating at the scale of millions or billions of rows, every single query.\n\nWhy recognizing this pattern broadly matters:\n  Binary Search\'s core idea - exploit a MONOTONIC or ORDERED structure to eliminate half the\n  remaining possibilities with one check - generalizes far beyond arrays, as the previous\n  slide\'s "search on the answer" technique and git bisect both demonstrate concretely.',
    bullets: [
      '📚 Standard libraries: Java Collections.binarySearch(), Python bisect, C++ lower_bound/upper_bound',
      '🔧 git bisect: a REAL binary search over commit history to find exactly which commit introduced a bug',
      '🐛 "Binary search debugging": disable half the suspect code, repeat on whichever half still shows the bug',
      '🗄️ Database index lookups use the same halving idea at the scale of millions or billions of rows, every query',
    ],
    tip: 'git bisect is worth trying at least once if you have never used it - it is a genuinely satisfying, concrete demonstration of exactly how powerful O(log n) searching is in practice: finding the single bug-introducing commit among 1,000 commits takes roughly 10 "good/bad" tests with git bisect, versus potentially checking all 1,000 one by one. That is the EXACT same dramatic O(log n)-versus-O(n) gap this entire lesson has been building toward, experienced directly as a real developer tool rather than just an abstract number.',
  },
  {
    type: 'complete',
    title: 'Lesson Complete! 🎉',
    text: 'Excellent - you\'ve mastered Binary Search at full depth!\n\n✅ Binary Search overview - repeatedly check the middle of a SORTED range, eliminating half with each comparison; the same idea as BST search, applied to a flat array; requires sorted data\n✅ Iterative implementation - two pointers (low, high), mid = low + (high-low)/2 to avoid overflow, three-way comparison, while(low<=high)\n✅ mid - the index checked on every iteration, computed as the midpoint of the current low-to-high range\n✅ Recursive implementation - same algorithm, different program; two base cases (low>high, found); recursion depth is ALWAYS O(log n), unlike Quick Sort\'s worst-case risk\n✅ Big-O derivation - solving n/2^k=1 gives k=log2(n); 1,000,000 elements needs only ~20 comparisons; a 50,000x advantage over Linear Search at that scale\n✅ half - what each comparison eliminates from the remaining search range, the core mechanism behind O(log n)\n✅ The sorted-data precondition - violating it can make Binary Search silently return a WRONG answer, not just run slower; sort-then-search only pays off across MANY repeated searches\n✅ sorted - the precondition Binary Search absolutely requires; without it, eliminating half the range is invalid\n✅ Loop invariant proof - "if the target exists, it exists within sortedArr[low..high]"; verified across base case, inductive step, and termination - proving correctness, not just demonstrating it\n✅ invariant - the formal tool (true before, during, and after every iteration) used to prove Binary Search correct\n✅ Common bugs - integer overflow in (low+high)/2, off-by-one boundary updates causing infinite loops, wrong loop condition (< vs <=), comparator direction confusion\n✅ infinite - the type of loop that results from forgetting +1/-1 when updating low/high, since the range never shrinks\n✅ Variants - findFirst/findLast (keep narrowing after a match to find a boundary occurrence), insertion point/lower_bound (where a value would go, present or not)\n✅ Binary Search on the Answer - search a RANGE OF POSSIBLE ANSWERS instead of an array, whenever the yes/no check is monotonic; worked example: minimum shipping capacity\n✅ monotonic - the property required for Binary Search on the Answer: once true for some value, stays true for every larger (or smaller) value\n✅ Real-world uses - standard library functions across languages, git bisect (a literal binary search over commit history), "binary search debugging," and database index lookups',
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

export default function AlgoBinarySearchLessonPage() {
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
