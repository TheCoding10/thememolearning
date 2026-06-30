import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

const MAX_HEARTS = 5;

const SLIDES = [
  {
    type: 'theory',
    title: 'The Sorting Problem - Precisely Defined 🔀',
    text: 'Sorting is one of the most fundamental problems in all of computer science: given a list of n comparable elements, rearrange them so that every element is less than or equal to the one immediately after it. Simple to state - but, as this lesson shows, there are many genuinely different ways to solve it, each with its own tradeoffs.\n\nThe formal problem, in the same style as the FindMax example from the previous lesson:\n  INPUT: a list of n elements, each comparable to any other (numbers, strings, or anything\n    with a defined "less than" relationship)\n  OUTPUT: a rearrangement of those same n elements such that element[i] <= element[i+1] for\n    every valid index i\n\nTwo properties worth tracking for every sorting algorithm in this lesson:\n  STABILITY - does the algorithm preserve the original relative order of elements that compare\n    as EQUAL to each other? (Covered in full depth later in this lesson - it matters more than\n    it might first appear.)\n  IN-PLACE - does the algorithm sort using only the input array itself, plus a small, constant\n    amount of extra memory (O(1)) - or does it need to allocate a separate output structure?\n\nWhy sorting is worth an entire lesson of its own:\n  Sorted data unlocks dramatically faster algorithms elsewhere - Binary Search (a later lesson)\n  needs sorted input to achieve O(log n) lookups; many real-world systems (databases, search\n  results, leaderboards) sort data constantly. This lesson covers the three classic, simplest\n  sorting algorithms - Bubble Sort, Selection Sort, and Insertion Sort - all O(n²) in the worst\n  case, setting up the next lesson\'s far more efficient O(n log n) alternatives by contrast.',
    bullets: [
      '🔀 Sorting: rearrange n elements so element[i] <= element[i+1] for every valid index',
      '🔢 Stability: does the sort preserve the original relative order of EQUAL elements?',
      '💾 In-place: does the sort use only O(1) extra memory beyond the input array itself?',
      '🎯 This lesson: Bubble Sort, Selection Sort, Insertion Sort - all O(n²), setting up next lesson\'s O(n log n) sorts',
    ],
    tip: 'Every sorting algorithm in this lesson follows the SAME general shape: repeatedly compare pairs of elements and rearrange them until the entire list satisfies the sorting condition. The differences between Bubble, Selection, and Insertion Sort are entirely about WHICH elements get compared, and WHEN rearrangement happens - exactly the kind of "same skeleton, different detail" pattern that has shown up repeatedly throughout this course (recall the three tree traversals sharing one recursive skeleton). Watch for that shared shape as you go through each algorithm.',
  },
  {
    type: 'theory',
    title: 'Bubble Sort - Repeatedly Swap Adjacent Out-of-Order Pairs 🫧',
    text: 'Bubble Sort repeatedly steps through the list, comparing each pair of ADJACENT elements and swapping them if they are out of order. After enough passes, the list is fully sorted - and the name comes from how larger elements "bubble up" toward the end with each pass.\n\nThe full implementation:\n  function bubbleSort(arr) {\n      const n = arr.length;\n      for (let i = 0; i < n - 1; i++) {\n          let swapped = false;\n          for (let j = 0; j < n - i - 1; j++) {           // shrinks each pass - the end is already sorted\n              if (arr[j] > arr[j + 1]) {\n                  [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];   // swap the out-of-order pair\n                  swapped = true;\n              }\n          }\n          if (!swapped) break;                               // EARLY EXIT - already fully sorted\n      }\n      return arr;\n  }\n\nTracing a pass on [5, 2, 8, 1]:\n  compare 5,2 -> swap -> [2,5,8,1]\n  compare 5,8 -> no swap -> [2,5,8,1]\n  compare 8,1 -> swap -> [2,5,1,8]\n  // After ONE pass, the largest value (8) has "bubbled" all the way to the end - exactly why\n  // the inner loop shrinks by one each pass (n - i - 1): the last i elements are guaranteed\n  // already sorted and never need re-checking.\n\nWhy the early-exit "swapped" flag matters:\n  Without it, Bubble Sort always runs the full n-1 passes - O(n²) - even on an ALREADY sorted\n  list. With it, a single pass over already-sorted data makes zero swaps, the flag stays false,\n  and the algorithm exits immediately - O(n) BEST CASE, a genuine, meaningful optimization.',
    bullets: [
      '🫧 Bubble Sort: repeatedly swap adjacent out-of-order pairs - larger values "bubble" toward the end',
      '📉 Each pass shrinks the inner loop by one - the last i elements are already correctly placed',
      '⚡ The "swapped" flag enables early exit: O(n) best case on already-sorted input, not just O(n²) always',
      '🐌 Worst/average case: O(n²) comparisons and swaps - reversed or random input never triggers the early exit',
    ],
    tip: 'Bubble Sort is rarely used in real production systems - it is almost always outperformed by Insertion Sort (covered two slides from now) even within the same O(n²) family, since Insertion Sort tends to do meaningfully less work on the same inputs. Its main value is PEDAGOGICAL: it is the simplest possible sorting algorithm to understand and trace by hand, making it an excellent first example before tackling the subtler logic of Selection and Insertion Sort.',
  },
  {
    type: 'theory',
    title: 'Selection Sort - Repeatedly Select the Minimum 🎯',
    text: 'Selection Sort takes a different approach: for each position in the output, find the MINIMUM value among the remaining unsorted elements (exactly the FindMax/FindMin pattern from the previous lesson, just hunting for the smallest instead), and swap it into place.\n\nThe full implementation:\n  function selectionSort(arr) {\n      const n = arr.length;\n      for (let i = 0; i < n - 1; i++) {\n          let minIndex = i;\n          for (let j = i + 1; j < n; j++) {                  // scan the UNSORTED remainder for the minimum\n              if (arr[j] < arr[minIndex]) minIndex = j;\n          }\n          if (minIndex !== i) {\n              [arr[i], arr[minIndex]] = [arr[minIndex], arr[i]];   // ONE swap per outer iteration\n          }\n      }\n      return arr;\n  }\n\nTracing the first two iterations on [5, 2, 8, 1]:\n  i=0: scan [5,2,8,1] for the minimum -> found 1 at index 3 -> swap arr[0] and arr[3] -> [1,2,8,5]\n  i=1: scan [2,8,5] (everything from index 1 onward) for the minimum -> found 2 at index 1\n       (already in place!) -> no swap needed -> [1,2,8,5]\n  // Notice: position 0 is now PERMANENTLY correct after i=0 - Selection Sort never revisits it.\n\nThe key contrast with Bubble Sort - comparisons vs swaps:\n  Selection Sort ALWAYS performs O(n²) comparisons, regardless of input order - there is no\n  early-exit optimization, because finding the minimum always requires scanning the entire\n  remaining unsorted portion. BUT it performs only O(n) SWAPS total - at most one swap per\n  outer iteration - dramatically fewer than Bubble Sort\'s potentially O(n²) swaps. This makes\n  Selection Sort preferable specifically when SWAPPING is expensive (e.g., swapping large\n  records) even though comparing is cheap.',
    bullets: [
      '🎯 Selection Sort: find the minimum of the unsorted remainder, swap it into the next correct position',
      '🔁 Directly reuses the FindMin/FindMax scanning pattern from the previous lesson, applied repeatedly',
      '🚫 No early-exit optimization - always O(n²) comparisons, even on already-sorted input',
      '✅ But only O(n) swaps total - far fewer than Bubble Sort - useful when swapping is the expensive operation',
    ],
    tip: 'Selection Sort\'s "always O(n²), no early exit" behavior is a direct, illuminating contrast to Bubble Sort\'s early-exit optimization from the previous slide - and it is worth understanding WHY the optimization is impossible here. Bubble Sort can detect "nothing needed swapping this pass" cheaply, because that check is built into the pass itself. Selection Sort\'s inner loop always has to scan every remaining element just to GUARANTEE it found the true minimum - there is no way to stop early without potentially missing a smaller value later in the unscanned portion.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'On each outer iteration, Selection Sort scans the entire unsorted remainder to find its __________ value, then swaps that value into the next correct position - exactly one swap per outer iteration.',
    codeParts: ['// Selection Sort finds the __________ of the unsorted remainder, each iteration:\n\nfunction selectionSort(arr) {\n    const n = arr.length;\n    for (let i = 0; i < n - 1; i++) {\n        let minIndex = i;\n        for (let j = i + 1; j < n; j++) {\n            if (arr[j] < arr[minIndex]) minIndex = j;     // tracking the ', ' so far\n        }\n        if (minIndex !== i) [arr[i], arr[minIndex]] = [arr[minIndex], arr[i]];\n    }\n    return arr;\n}\n\n// Each outer iteration finds the ', ' of everything remaining, and places it correctly - once.'],
    answer: 'minimum',
    tiles: ['minimum', 'maximum', 'first', 'last'],
  },
  {
    type: 'theory',
    title: 'Insertion Sort - Build Up a Sorted Prefix, One Element at a Time 📥',
    text: 'Insertion Sort works like sorting a hand of playing cards: it maintains a SORTED prefix at the front of the array, and repeatedly takes the next unsorted element and inserts it directly into its correct position within that growing sorted prefix.\n\nThe full implementation:\n  function insertionSort(arr) {\n      for (let i = 1; i < arr.length; i++) {\n          const current = arr[i];                          // the next element to insert\n          let j = i - 1;\n          while (j >= 0 && arr[j] > current) {              // shift larger elements rightward\n              arr[j + 1] = arr[j];\n              j--;\n          }\n          arr[j + 1] = current;                              // insert into the now-open slot\n      }\n      return arr;\n  }\n\nTracing the algorithm on [5, 2, 8, 1]:\n  i=1: current=2. Sorted prefix [5]. 5>2, shift 5 right -> [_, 5, 8, 1]. Insert 2 -> [2, 5, 8, 1]\n  i=2: current=8. Sorted prefix [2,5]. 5<8, no shift needed -> insert 8 in place -> [2, 5, 8, 1]\n  i=3: current=1. Sorted prefix [2,5,8]. 8>1 shift, 5>1 shift, 2>1 shift -> [_,2,5,8] -> insert 1\n       -> [1, 2, 5, 8]   ✅ fully sorted\n\nWhy this is the most practically useful of the three "basic" sorts:\n  On NEARLY sorted data, very few shifts are ever needed - the while loop exits almost\n  immediately for most elements, giving Insertion Sort a genuine O(n) BEST CASE that is easy\n  to trigger in practice (unlike Selection Sort\'s, which never improves). This is precisely why\n  real-world hybrid sorting algorithms (Timsort, used in Python and Java) fall back to\n  Insertion Sort specifically for small or already-mostly-sorted subarrays.',
    bullets: [
      '📥 Insertion Sort: maintain a sorted prefix; insert each new element directly into its correct position within it',
      '🃏 The playing-cards analogy: hold sorted cards in one hand, insert each new card where it belongs',
      '⚡ Genuine O(n) best case on nearly-sorted data - the inner while loop barely runs at all',
      '🏆 The most practically useful of the three basic sorts - real hybrid sorts (Timsort) use it for small subarrays',
    ],
    tip: 'Insertion Sort is a clean, real-world demonstration of a loop invariant from the previous lesson: at the start of every outer iteration, the invariant "arr[0..i-1] is fully sorted" holds true. The inner while loop\'s entire job is to restore that exact same invariant for arr[0..i] after current is inserted - and once the outer loop finishes (i reaches the end), the invariant guarantees the WHOLE array is sorted. This is the loop-invariant reasoning technique from the previous lesson, applied directly to a real, practically useful algorithm.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'Insertion Sort maintains a __________ prefix at the front of the array, growing it by exactly one element on each outer iteration as the next value is inserted into its correct position.',
    codeParts: ['// Insertion Sort grows a __________ prefix by one element each iteration:\n\nfunction insertionSort(arr) {\n    for (let i = 1; i < arr.length; i++) {\n        const current = arr[i];     // the next element to insert into the ', ' prefix\n        let j = i - 1;\n        while (j >= 0 && arr[j] > current) {\n            arr[j + 1] = arr[j];      // shift elements of the ', ' prefix rightward\n            j--;\n        }\n        arr[j + 1] = current;\n    }\n    return arr;\n}\n\n// Invariant: at the START of every iteration, arr[0..i-1] is ALREADY a fully ', ' prefix.'],
    answer: 'sorted',
    tiles: ['sorted', 'unsorted', 'reverse', 'random'],
  },
  {
    type: 'theory',
    title: 'Comparing the Three - Big-O, Stability, and Swap Counts ⚖️',
    text: 'With all three algorithms covered, putting them side by side reveals exactly how they differ, despite sharing the same O(n²) worst-case classification.\n\n                       BUBBLE SORT          SELECTION SORT         INSERTION SORT\n  Best case               O(n)                 O(n²)                  O(n)\n  Average case            O(n²)                O(n²)                  O(n²)\n  Worst case              O(n²)                O(n²)                  O(n²)\n  Comparisons            O(n²)                O(n²), ALWAYS           varies, fewer on nearly-sorted data\n  Swaps                  up to O(n²)           O(n), exactly           up to O(n²) (via shifting)\n  Stable?                 YES                   NO (by default)         YES\n  In-place?               YES                   YES                     YES\n  Early-exit possible?    YES (swapped flag)    NO                      YES (while loop exits early)\n\nWhy Selection Sort is NOT stable by default:\n  Swapping arr[i] with arr[minIndex] can move a value PAST other equal values that sat between\n  them, changing their original relative order. For example, sorting [(3,"a"), (1,"x"), (3,"b")]\n  by the first value alone: Selection Sort\'s swap could leave the two 3-valued entries in the\n  ORDER (3,"b") before (3,"a") - their original relative order, ("a") before ("b"), is lost.\n\nWhy Bubble Sort and Insertion Sort ARE naturally stable:\n  Both only ever swap or shift ADJACENT elements, and only when one is STRICTLY GREATER than\n  the other (using > , not >=) - two elements that compare EQUAL are simply never disturbed\n  relative to each other, since neither algorithm has any reason to move past an equal value.\n\nWhich one should you actually choose, among these three?\n  If you need stability and reasonably good performance on real-world (often partially sorted)\n  data: Insertion Sort. If swaps are unusually expensive and comparisons are cheap: Selection\n  Sort. Bubble Sort is rarely the right practical choice for either - it exists mainly as the\n  simplest possible teaching example.',
    bullets: [
      '⚖️ All three are O(n²) worst/average case - but their best cases and swap counts differ meaningfully',
      '🐌 Selection Sort: O(n²) ALWAYS (no early exit), but only O(n) swaps total - fewest swaps of the three',
      '✅ Bubble Sort and Insertion Sort are naturally stable; Selection Sort is NOT, by default',
      '🏆 Practical pick: Insertion Sort for stability + decent real-world performance; Selection Sort when swaps are costly',
    ],
    tip: 'This comparison table is the kind of reference worth returning to whenever choosing between simple sorting approaches in practice - but the deeper lesson is that "same Big-O classification" does not mean "equivalent in every way." Stability, swap count, and best-case behavior are all real, practically meaningful differences that Big-O notation alone, focused purely on worst-case growth rate, does not capture - exactly the same caution about Big-O\'s limits that showed up when comparing ArrayStack and LinkedStack back in the Stacks lesson.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'Among the three basic sorts, __________ Sort performs only O(n) swaps total, the fewest of the three - even though its comparison count is always O(n²) regardless of input order.',
    codeParts: ['// __________ Sort performs only O(n) swaps total - the fewest of the three:\n\nfunction selectionSort(arr) {\n    for (let i = 0; i < arr.length - 1; i++) {\n        let minIndex = i;\n        for (let j = i + 1; j < arr.length; j++) {\n            if (arr[j] < arr[minIndex]) minIndex = j;   // many COMPARISONS - O(n^2) total, always\n        }\n        if (minIndex !== i) [arr[i], arr[minIndex]] = [arr[minIndex], arr[i]];   // but only ONE swap here\n    }\n}\n\n// ', ' Sort: O(n^2) comparisons always, but only O(n) ', "s - useful when swapping is the expensive part."],
    answer: 'selection',
    tiles: ['selection', 'bubble', 'insertion', 'merge'],
  },
  {
    type: 'theory',
    title: 'Stability - Why Preserving Order Sometimes Matters 🔢',
    text: 'Stability sounds like an abstract technicality, but it has real, practical consequences anytime you sort data that has a meaningful SECONDARY order beyond the key you are sorting by.\n\nA concrete scenario - sorting students by grade, preserving alphabetical order as a tie-breaker:\n  Original list (already alphabetical by name):\n    [("Amy", 90), ("Ben", 85), ("Cara", 90), ("Dan", 85)]\n\n  Sorting by grade, DESCENDING, with a STABLE sort:\n    [("Amy", 90), ("Cara", 90), ("Ben", 85), ("Dan", 85)]\n    // Both grade-90 students keep their ORIGINAL relative order (Amy before Cara, since Amy\n    // came first alphabetically); same for the two grade-85 students (Ben before Dan).\n\n  Sorting by grade, DESCENDING, with an UNSTABLE sort:\n    [("Cara", 90), ("Amy", 90), ("Dan", 85), ("Ben", 85)]   // a POSSIBLE unstable result\n    // The two grade-90 students could come out in EITHER order - the alphabetical tie-breaker\n    // information has been silently lost. Whether this happens depends on implementation\n    // details of the unstable algorithm, not on anything meaningful about the data itself.\n\nThe multi-key sorting technique - why stability is the key enabler:\n  A common, genuinely useful pattern: sort a list by a SECONDARY key first, then sort the\n  ALREADY-sorted result by the PRIMARY key, using a STABLE sort for the second pass. Because\n  the second sort is stable, it never disturbs the secondary-key order among elements that tie\n  on the primary key - achieving a correct multi-key sort using only single-key sorting calls.\n  This technique is BROKEN if the second sort is not stable - the secondary order would be\n  silently and unpredictably scrambled.\n\nWhen stability genuinely does not matter:\n  If you are sorting plain numbers with no attached secondary information (no "original\n  position" that matters), stability is irrelevant - every correct sort produces the exact same\n  final arrangement regardless. Stability matters specifically when sorting RECORDS that carry\n  meaningful information beyond the single key being sorted by.',
    bullets: [
      '🔢 Stability matters specifically when sorting records that carry a meaningful secondary order',
      '📊 Example: sorting students by grade while preserving alphabetical order as the tie-breaker',
      '⚠️ An unstable sort can silently scramble that secondary order - the result is still "correctly sorted" by the primary key, but loses other information',
      '🔁 Multi-key sorting: sort by the secondary key first, then STABLY sort by the primary key - broken if the second sort is unstable',
    ],
    tip: 'A useful test for whether stability matters in YOUR specific situation: ask "if two elements tie on the sort key, is there any other information attached to them where their relative order still matters?" If the answer is no (plain numbers, no attached records), stability is a non-issue. If the answer is yes (database rows, user records, anything with multiple meaningful fields), reach specifically for a stable sort - or be very deliberate about accepting the loss of that secondary ordering information.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'A __________ sort preserves the original relative order of elements that compare as equal - an unstable sort offers no such guarantee, and can silently scramble that order.',
    codeParts: ['// A __________ sort preserves the relative order of EQUAL elements:\n\n// Original: [("Amy", 90), ("Ben", 85), ("Cara", 90), ("Dan", 85)]\n\n// A ', ' sort, by grade descending:\n//   [("Amy", 90), ("Cara", 90), ("Ben", 85), ("Dan", 85)]   <- Amy still before Cara (tie preserved)\n\n// An UNSTABLE sort, by grade descending - a POSSIBLE (but not guaranteed) result:\n//   [("Cara", 90), ("Amy", 90), ("Dan", 85), ("Ben", 85)]   <- tie order scrambled, unpredictably\n\n// Multi-key sorting relies entirely on the second pass being ', '.'],
    answer: 'stable',
    tiles: ['stable', 'unstable', 'sorted', 'random'],
  },
  {
    type: 'theory',
    title: 'In-Place Sorting and Space Complexity 💾',
    text: 'All three algorithms covered in this lesson share one more important property: they are all IN-PLACE - meaning they rearrange the input array directly, using only a small, constant (O(1)) amount of extra memory, regardless of how large the input is.\n\nWhy Bubble, Selection, and Insertion Sort are all in-place:\n  Each one only ever needs a small, FIXED number of extra variables (an index, a temporary value\n  for swapping, a "current" element being inserted) - never a second array proportional in size\n  to the input. Whether sorting 10 elements or 10 million, the EXTRA memory used stays constant.\n\nContrasting with what comes next - Merge Sort typically is NOT in-place:\n  The next lesson\'s Merge Sort algorithm, in its standard form, allocates a NEW array to merge\n  sorted halves back together - extra memory proportional to the input size, O(n), not O(1).\n  This is a genuine, meaningful tradeoff: Merge Sort trades extra memory for a much better\n  O(n log n) time guarantee, while the in-place sorts in this lesson trade worse O(n²) time for\n  minimal memory overhead.\n\nWhy in-place sorting matters in real systems:\n  Memory-constrained environments (embedded systems, very large datasets that barely fit in\n  available memory) benefit directly from avoiding an extra O(n)-sized allocation. Sorting a\n  multi-gigabyte dataset in-place can be the difference between an operation that fits in\n  available memory and one that does not, regardless of which is asymptotically faster in time.\n\nThe general space-vs-time tradeoff, previewed here for the next lesson:\n  This in-place-vs-extra-memory distinction is a specific instance of a tradeoff that recurs\n  throughout algorithm design: an algorithm can often be made FASTER by using MORE memory (extra\n  arrays, lookup tables, caches), or kept LEANER on memory at the cost of being slower. Neither\n  choice is universally "better" - it depends entirely on which resource (time or memory) is\n  more constrained in your specific situation.',
    bullets: [
      '💾 Bubble, Selection, and Insertion Sort are all in-place - O(1) extra memory, regardless of input size',
      '🔄 The next lesson\'s Merge Sort typically needs O(n) extra memory for its merge step - a real tradeoff',
      '🖥️ In-place sorting matters directly in memory-constrained environments and for very large datasets',
      '⚖️ A specific case of the general time-vs-memory tradeoff that recurs throughout algorithm design',
    ],
    tip: 'This space-complexity dimension is worth tracking for EVERY algorithm covered for the rest of this course, not just sorting - Big-O TIME complexity gets most of the attention, but Big-O SPACE complexity is just as real a constraint in production systems. When the next lesson introduces Merge Sort\'s superior O(n log n) time at the cost of O(n) extra space, you will already have the vocabulary and the comparison point (this lesson\'s in-place O(n²) sorts) needed to evaluate whether that tradeoff is the right one for a given situation.',
  },
  {
    type: 'theory',
    title: 'Why "Basic" Sorts Still Matter, Despite Being O(n²) 🤔',
    text: 'Given that the next lesson introduces O(n log n) alternatives, it is worth asking directly: why does this lesson - and these algorithms - matter at all? The "Why Algorithms Matter" lesson\'s efficiency framing applies here with an important nuance: efficiency is not just about Big-O in isolation.\n\nReason 1 - overhead matters more than asymptotic growth for SMALL inputs:\n  Big-O describes behavior as n grows LARGE. For genuinely small lists (say, fewer than 20-50\n  elements), the simpler, lower-overhead logic of Insertion Sort can actually outperform a more\n  "efficient" O(n log n) algorithm, whose recursive overhead and extra memory allocation cost\n  more than they save at that small a scale.\n\nReason 2 - nearly-sorted data is common in practice, and Insertion Sort excels at it:\n  Real-world data is often ALREADY mostly sorted (a sorted list with a few new elements\n  appended, log entries arriving roughly in time order). Insertion Sort\'s genuine O(n) best\n  case on nearly-sorted data is not a rare edge case - it is a common, practically relevant\n  scenario.\n\nReason 3 - real-world hybrid sorting algorithms USE these basic sorts internally:\n  Timsort (used by Python\'s sort() and Java\'s Arrays.sort() for objects) is a sophisticated\n  hybrid: it identifies small subarrays during a larger Merge-Sort-style process and sorts\n  THOSE specifically using Insertion Sort, switching strategies based on subarray size. The\n  "basic" sort from this lesson is not a relic - it is a genuinely active ingredient inside\n  some of the most widely used sorting implementations in the world today.\n\nReason 4 - educational value: these algorithms teach the core techniques cleanly:\n  Loop invariants, in-place rearrangement, comparison-based logic, and the comparisons-vs-swaps\n  distinction are all taught most clearly through these simple algorithms, BEFORE tackling the\n  added complexity of recursion in Merge Sort and Quick Sort, covered next.',
    bullets: [
      '📏 For small inputs, lower-overhead Insertion Sort can outperform "more efficient" O(n log n) algorithms',
      '📈 Nearly-sorted real-world data triggers Insertion Sort\'s genuine O(n) best case constantly, not rarely',
      '🏆 Timsort (Python, Java) uses Insertion Sort internally for small subarrays - a real, active production ingredient',
      '🎓 These algorithms teach loop invariants and comparison/swap tradeoffs most clearly, before adding recursion next',
    ],
    tip: 'This is a direct, concrete instance of the "Why Algorithms Matter" lesson\'s core message, refined with an important nuance: efficiency is not a single number you can rank algorithms by in isolation - it depends on the ACTUAL characteristics of your specific data (its size, how nearly sorted it already is) and your actual constraints (time vs memory). Recognizing that "asymptotically worse" does not automatically mean "practically worse in my specific situation" is a genuinely important, often-overlooked algorithmic design skill.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'Real-world hybrid sorting algorithms like Timsort (used by Python and Java) fall back to __________ Sort specifically for small subarrays, because its low overhead and genuine O(n) best case on nearly-sorted data outperform more "efficient" algorithms at that scale.',
    codeParts: ['// Timsort falls back to __________ Sort for small subarrays:\n\nfunction hybridSort(arr) {\n    if (arr.length < 16) {\n        return ', "Sort(arr);   // small enough that low overhead wins - exactly what Timsort does\n    }\n    return mergeSortRecursive(arr);   // larger subarrays still use the O(n log n) strategy\n}\n\n// ", "Sort's genuine O(n) best case on nearly-sorted data is precisely why it was chosen\n// for this role - not Bubble Sort, and not Selection Sort, both of which lack that benefit."],
    answer: 'insertion',
    tiles: ['insertion', 'selection', 'bubble', 'merge'],
  },
  {
    type: 'theory',
    title: 'A Worked Comparison - Counting Real Operations 🔍',
    text: 'Running the same input through all three algorithms side by side, while actually counting comparisons and swaps, makes the abstract Big-O differences from earlier in this lesson concrete and tangible.\n\nThe input array, deliberately almost sorted: [1, 2, 4, 3, 5]\n\nBubble Sort - with the early-exit optimization:\n  Pass 1: compare(1,2) no swap, compare(2,4) no swap, compare(4,3) SWAP -> [1,2,3,4,5], compare(4,5) no swap\n    - 1 swap this pass, so swapped=true, continue\n  Pass 2: compare(1,2) no, compare(2,3) no, compare(3,4) no, compare(4,5) no - ZERO swaps -\n    swapped=false -> EARLY EXIT\n  TOTAL: 8 comparisons, 1 swap, 2 passes\n\nSelection Sort - no early exit possible, always scans fully:\n  i=0: scan all 5 for min (1, already in place) - 4 comparisons, 0 swaps\n  i=1: scan remaining 4 for min (2, already in place) - 3 comparisons, 0 swaps\n  i=2: scan remaining 3 for min (3, found at index 3) - 2 comparisons, 1 swap\n  i=3: scan remaining 2 for min (4, already in place) - 1 comparison, 0 swaps\n  TOTAL: 10 comparisons, 1 swap - MORE comparisons than Bubble Sort here, despite being a\n    "smarter"-feeling algorithm - because it cannot exploit the near-sorted structure at all\n\nInsertion Sort - exploits the near-sorted structure directly:\n  i=1: current=2, 1<2 no shift needed - 1 comparison\n  i=2: current=4, 2<4 no shift needed - 1 comparison\n  i=3: current=3, 4>3 shift, 2<3 stop - 2 comparisons, 1 shift\n  i=4: current=5, 4<5 no shift needed - 1 comparison\n  TOTAL: 5 comparisons, 1 shift - the FEWEST of all three, by a wide margin\n\nWhat this concrete trace reveals that Big-O notation alone hides:\n  All three are "O(n²) in the worst case" - but on THIS nearly-sorted input, Insertion Sort did\n  roughly HALF the comparisons of the other two. Big-O describes worst-case GROWTH; it does not\n  tell you which algorithm wins on a SPECIFIC, realistic input - exactly why understanding each\n  algorithm\'s actual behavior, not just its asymptotic label, genuinely matters in practice.',
    bullets: [
      '🔍 Same input [1,2,4,3,5], all three algorithms - Insertion Sort wins decisively on comparisons (5 vs 8 vs 10)',
      '🐌 Selection Sort cannot exploit the near-sorted structure at all - it always scans every remaining element',
      '⚡ Bubble Sort\'s early exit helps, but still loses to Insertion Sort\'s ability to skip already-correct elements entirely',
      '📐 Big-O describes worst-case GROWTH, not which algorithm wins on a SPECIFIC realistic input - this trace shows why',
    ],
    tip: 'This kind of concrete, counted trace is worth performing whenever choosing between algorithms with the same Big-O classification for a real, specific use case - the asymptotic label only tells part of the story. If your actual data has a known structure (nearly sorted, mostly duplicate values, a particular size range), tracing a representative example like this one is often far more informative than Big-O notation alone for making a genuinely good practical choice.',
  },
  {
    type: 'theory',
    title: 'Common Bugs and Edge Cases in Sorting Implementations 🐛',
    text: 'Implementing these algorithms correctly requires care around a handful of classic pitfalls - recognizing them helps you both write correct code and debug broken sorting logic faster.\n\nOFF-BY-ONE LOOP BOUNDS - the most common sorting bug of all:\n  for (let j = 0; j < n - i - 1; j++) { if (arr[j] > arr[j + 1]) ... }\n  // The bound must be "n - i - 1", NOT "n - i" - accessing arr[j + 1] when j = n - i - 1 would\n  // read arr[n - i], which is exactly one past the boundary of the already-sorted region.\n  // Getting this WRONG either crashes (reading past the array entirely) or silently re-compares\n  // elements that are already known to be correctly placed - wasted work, or in some\n  // implementations, actual incorrect behavior.\n\nCOMPARATOR DIRECTION CONFUSION - ascending vs descending:\n  if (arr[j] > arr[j + 1]) swap   // sorts ASCENDING - swaps when LEFT is bigger\n  if (arr[j] < arr[j + 1]) swap   // sorts DESCENDING - swaps when LEFT is smaller\n  // Flipping > and < is an easy, silent mistake - the code still RUNS without crashing, but\n  // produces a list sorted in the wrong direction. Always double-check against a small,\n  // hand-traced example before trusting the comparator direction.\n\nFORGETTING TO ACTUALLY SWAP BOTH VALUES:\n  arr[j] = arr[j + 1];          // ❌ overwrites arr[j] - but the ORIGINAL arr[j] value is now LOST\n  arr[j + 1] = arr[j];           // ❌ this now copies the ALREADY-OVERWRITTEN value - data corruption!\n  // The fix: use a temporary variable, or destructuring assignment, which evaluates the RIGHT\n  // side fully before assigning: [arr[j], arr[j+1]] = [arr[j+1], arr[j]];\n\nNOT HANDLING THE EMPTY OR SINGLE-ELEMENT ARRAY:\n  All three algorithms in this lesson actually handle these correctly automatically, AS LONG\n  AS the loop bounds are written correctly - an empty array makes every loop run zero times\n  (trivially "sorted"); a single-element array similarly skips every loop body. This is a good\n  case to explicitly TEST, even though no special-case code is needed, to confirm the loop\n  bounds genuinely handle it rather than accidentally happening to work.',
    bullets: [
      '🔢 Off-by-one bounds: "n - i - 1", not "n - i" - getting this wrong causes out-of-bounds access or wasted re-comparisons',
      '↕️ Comparator direction: > sorts ascending, < sorts descending - an easy, silent, non-crashing mistake to make',
      '💥 Sequential assignment without a temp variable silently corrupts data - always use a temp or destructuring swap',
      '✅ Empty/single-element arrays should be explicitly TESTED, even though correct loop bounds handle them automatically',
    ],
    tip: 'A genuinely effective debugging habit for any sorting implementation: trace through the algorithm BY HAND on a tiny 3-4 element array BEFORE running it on real data, exactly like the worked examples throughout this lesson. Off-by-one errors and direction-confusion bugs are almost always caught immediately by a careful hand trace, while they can hide for a surprisingly long time in code that "looks right" and happens to work correctly on whatever test data you first tried.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'In Bubble Sort\'s inner loop, the bound must be "n - i - __________" rather than "n - i" - otherwise comparing arr[j] against arr[j+1] would read one element past the boundary of the already-correctly-placed region.',
    codeParts: ['// The inner loop bound must subtract __________ more, to avoid reading past the boundary:\n\nfunction bubbleSort(arr) {\n    const n = arr.length;\n    for (let i = 0; i < n - 1; i++) {\n        for (let j = 0; j < n - i - ', '; j++) {     // NOT "n - i" - that would read one too far\n            if (arr[j] > arr[j + ', ']) {\n                [arr[j], arr[j + ', ']] = [arr[j + ', '], arr[j]];\n            }\n        }\n    }\n    return arr;\n}'],
    answer: '1',
    tiles: ['1', '0', '2', '-1'],
  },
  {
    type: 'complete',
    title: 'Lesson Complete! 🎉',
    text: 'Excellent - you\'ve mastered Basic Sorting Algorithms at full depth!\n\n✅ The sorting problem - rearrange n elements so element[i] <= element[i+1]; tracked across every algorithm: stability (preserves equal-element order?) and in-place-ness (O(1) extra memory?)\n✅ Bubble Sort - repeatedly swap adjacent out-of-order pairs; larger values bubble toward the end; the "swapped" flag enables a genuine O(n) best case via early exit\n✅ Selection Sort - find the minimum of the unsorted remainder each iteration, swap it into place; always O(n²) comparisons (no early exit possible), but only O(n) swaps total\n✅ minimum - what Selection Sort scans for on every outer iteration, reusing the FindMin pattern from the previous lesson\n✅ Insertion Sort - maintain a sorted prefix, insert each new element directly into its correct position; genuine O(n) best case on nearly-sorted data; the most practically useful of the three\n✅ sorted - the prefix Insertion Sort grows by one element per iteration; the loop invariant "arr[0..i-1] is always already sorted" governs its correctness\n✅ Comparison table - all three are O(n²) worst/average; Bubble and Insertion are naturally stable, Selection is not by default; Selection does the fewest swaps, Insertion often the fewest comparisons on realistic data\n✅ selection - the sort with only O(n) swaps total despite always doing O(n²) comparisons; useful when swapping is the expensive operation\n✅ Stability - preserves the relative order of equal elements; matters for records with a meaningful secondary order; multi-key sorting relies entirely on the second sorting pass being stable\n✅ stable - the term for a sort that never disturbs equal elements\' original relative order; an unstable sort offers no such guarantee\n✅ In-place sorting - all three basic sorts use O(1) extra memory; the next lesson\'s Merge Sort typically needs O(n) extra memory - a real time-vs-space tradeoff\n✅ Why basic sorts still matter - low overhead wins on small inputs; genuine O(n) best case on common nearly-sorted real-world data; Timsort and similar hybrids use them internally; clearest teaching ground for loop invariants\n✅ insertion - the sort real hybrid algorithms like Timsort fall back to for small subarrays, specifically because of its low overhead and nearly-sorted-data performance\n✅ Worked comparison - on [1,2,4,3,5], Insertion Sort needed only 5 comparisons versus Bubble\'s 8 and Selection\'s 10 - Big-O describes worst-case growth, not which algorithm wins on a specific realistic input\n✅ Common bugs - off-by-one loop bounds (n-i-1, not n-i), comparator direction confusion (> vs <), sequential-assignment swap corruption, and explicitly testing empty/single-element arrays',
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

export default function AlgoBasicSortingLessonPage() {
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
