import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

const MAX_HEARTS = 5;

const SLIDES = [
  {
    type: 'theory',
    title: 'Divide and Conquer - The Paradigm Behind Both Algorithms ⚡',
    text: 'Both algorithms in this lesson follow the same general strategy previewed in the "What Is an Algorithm?" lesson: DIVIDE AND CONQUER. Recognizing the shared three-step template makes both algorithms far easier to learn together than as two unrelated tricks.\n\nThe divide-and-conquer template:\n  1. DIVIDE - split the problem into smaller subproblems of the SAME kind\n  2. CONQUER - solve each subproblem, typically by RECURSING (applying the same strategy again)\n  3. COMBINE - merge the subproblem solutions into a solution for the original problem\n\nWhere Merge Sort and Quick Sort each put the hard work - a key distinguishing insight:\n  MERGE SORT - the DIVIDE step is trivial (just split the array exactly in half); almost all\n    the real work happens in the COMBINE step (carefully merging two sorted halves together).\n  QUICK SORT - the DIVIDE step is where the real work happens (partitioning around a pivot so\n    everything smaller is on one side, everything larger on the other); the COMBINE step is\n    trivial (there is nothing left to combine - the pieces are already correctly arranged\n    relative to each other once partitioning finishes).\n\nWhy both still count as O(n log n) on average despite this difference:\n  Whether the heavy lifting happens during divide or during combine, the TOTAL work across all\n  levels of recursion ends up the same shape: a recursion tree with roughly log n levels, and\n  O(n) total work spread across each level - the source of the O(n log n) result both\n  algorithms achieve, derived in detail later in this lesson.',
    bullets: [
      '⚡ Divide and conquer: divide into subproblems, conquer (recurse) each, combine the results',
      '🔀 Merge Sort: trivial divide (split in half), all the real work happens in COMBINE (the merge step)',
      '⚔️ Quick Sort: all the real work happens in DIVIDE (the partition step), trivial combine (nothing left to do)',
      '📊 Both reach O(n log n) on average - the work just sits at a different step of the same template',
    ],
    tip: 'This "where does the hard work live" framing is the single most useful lens for learning Merge Sort and Quick Sort together rather than as two separate algorithms to memorize independently. Every detail covered in this lesson - the merge step, the partition step, the Big-O derivations, even the worst-case behavior - traces directly back to this one structural difference: Merge Sort works hard COMBINING already-divided pieces; Quick Sort works hard DIVIDING the pieces correctly in the first place.',
  },
  {
    type: 'theory',
    title: 'Merge Sort - Divide, Recursively Sort, Then Merge 🔀',
    text: 'Merge Sort splits the array in half, recursively sorts each half completely, and then merges the two sorted halves back together into one fully sorted array.\n\nThe full implementation:\n  function mergeSort(arr) {\n      if (arr.length <= 1) return arr;             // BASE CASE - a single element is trivially sorted\n      const mid = Math.floor(arr.length / 2);\n      const left  = mergeSort(arr.slice(0, mid));    // recursively sort the LEFT half\n      const right = mergeSort(arr.slice(mid));         // recursively sort the RIGHT half\n      return merge(left, right);                          // combine - covered in full next slide\n  }\n\nThe recursion tree for [8, 3, 5, 1, 9, 2, 7, 4] - splitting all the way down to single elements:\n  [8,3,5,1,9,2,7,4]\n    /            \\\n  [8,3,5,1]      [9,2,7,4]\n   /    \\          /    \\\n  [8,3] [5,1]    [9,2]  [7,4]\n  / \\    / \\      / \\    / \\\n [8][3][5][1]   [9][2] [7][4]   <- BASE CASE reached: every subarray has exactly 1 element\n\nMerging back UP the same tree, level by level:\n  [8][3] -> merge -> [3,8]        [5][1] -> merge -> [1,5]       (similarly for the right side)\n  [3,8][1,5] -> merge -> [1,3,5,8]                    [2,4,7,9]\n  [1,3,5,8][2,4,7,9] -> merge -> [1,2,3,4,5,7,8,9]    <- fully sorted!\n\nWhy splitting all the way down to single elements is the right base case:\n  A single-element array is, by definition, already sorted (there is nothing to compare it\n  against) - exactly like the base case in any well-formed recursive algorithm from the\n  Stacks/Trees lessons. Every level of merging afterward only ever combines two ALREADY sorted\n  pieces, which is precisely what makes the merge step itself simple and efficient.',
    bullets: [
      '🔀 Merge Sort: split in half, recursively sort each half, merge the two sorted halves back together',
      '🌳 The recursion tree splits all the way down to single-element (trivially sorted) subarrays',
      '⬆️ Merging happens going back UP the tree - each level combines pairs of already-sorted pieces',
      '✅ Base case: a single element is trivially "sorted" - nothing left to compare it against',
    ],
    tip: 'The recursion tree for Merge Sort is worth comparing directly to the binary tree traversals from the Data Structures course - splitting the array in half repeatedly produces a tree shape with exactly log₂(n) levels, the SAME height-versus-node-count relationship covered in the Binary Trees lesson. That is not a coincidence: Merge Sort\'s entire O(n log n) efficiency comes directly from this balanced, evenly-split recursive structure, derived precisely two slides from now.',
  },
  {
    type: 'theory',
    title: 'The Merge Step - Combining Two Sorted Halves 🔗',
    text: 'The merge() function is where Merge Sort does its real work: combining two ALREADY-sorted arrays into one larger sorted array, using two pointers and a single linear pass.\n\nThe full implementation:\n  function merge(left, right) {\n      const result = [];\n      let i = 0, j = 0;                                // one pointer per input array\n      while (i < left.length && j < right.length) {\n          if (left[i] <= right[j]) {                    // compare the FRONT of each sorted array\n              result.push(left[i]);\n              i++;\n          } else {\n              result.push(right[j]);\n              j++;\n          }\n      }\n      while (i < left.length)  result.push(left[i++]);   // append any LEFTOVER from the left\n      while (j < right.length) result.push(right[j++]);    // append any LEFTOVER from the right\n      return result;\n  }\n\nTracing merge([1,3,5,8], [2,4,7,9]):\n  compare 1,2 -> push 1 (left)     compare 3,2 -> push 2 (right)    compare 3,4 -> push 3 (left)\n  compare 5,4 -> push 4 (right)    compare 5,7 -> push 5 (left)     compare 8,7 -> push 7 (right)\n  compare 8,9 -> push 8 (left)     left exhausted -> append remaining right [9]\n  result: [1,2,3,4,5,7,8,9]   ✅ fully merged, fully sorted\n\nWhy comparing only the FRONT of each array is always sufficient:\n  Because BOTH input arrays are already individually sorted, the smallest remaining value in\n  EITHER array must be sitting at its very front - there is never a need to look any deeper\n  into either array to find the next-smallest overall value. This is precisely what makes the\n  merge step a single O(n) pass rather than anything more expensive.\n\nWhy the "<=" comparison (not just "<") matters for stability:\n  Using left[i] <= right[j] (taking from the LEFT array on a tie) ensures that when two equal\n  values come from different halves, the one that was ORIGINALLY first (in the left half)\n  stays first in the output - this is exactly what makes Merge Sort a STABLE sort, a property\n  revisited in full later in this lesson.',
    bullets: [
      '🔗 merge(): two pointers, one per sorted input array; always take the smaller of the two FRONT elements',
      '⚡ A single O(n) linear pass - never needs to look deeper than the front of either array',
      '🧹 Leftover elements (when one array empties before the other) are simply appended at the end',
      '✅ Using <= (not <) on ties preserves the original left-before-right order - exactly why Merge Sort is stable',
    ],
    tip: 'The two-pointer technique inside merge() is worth recognizing as a reusable pattern beyond sorting specifically - any time you need to combine or compare two already-ordered sequences (merging two sorted linked lists, finding the intersection of two sorted arrays, the classic "merge two sorted lists" interview question), this exact "advance whichever pointer is behind" technique applies directly. Learning it once, here, pays off across a wide range of unrelated-looking problems later.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'At each step of the merge process, the algorithm compares the front element of each sorted array and always takes the __________ one - because, since both arrays are already sorted, the next overall smallest value is guaranteed to be at one of those two fronts.',
    codeParts: ['// merge() always takes the __________ of the two front elements:\n\nfunction merge(left, right) {\n    const result = [];\n    let i = 0, j = 0;\n    while (i < left.length && j < right.length) {\n        if (left[i] <= right[j]) {     // is the LEFT front the ', ' one?\n            result.push(left[i]); i++;\n        } else {\n            result.push(right[j]); j++;   // otherwise the RIGHT front must be the ', ' one\n        }\n    }\n    while (i < left.length)  result.push(left[i++]);\n    while (j < right.length) result.push(right[j++]);\n    return result;\n}\n\n// merge([1,3,5,8], [2,4,7,9]) always advances whichever pointer holds the ', ' front value.'],
    answer: 'smaller',
    tiles: ['smaller', 'larger', 'first', 'last'],
  },
  {
    type: 'theory',
    title: "Merge Sort's Big-O - Deriving O(n log n) 📊",
    text: 'Merge Sort\'s efficiency comes from a precise relationship between the recursion tree\'s HEIGHT and the work done at EACH level - and deriving it explicitly makes the famous "O(n log n)" result concrete rather than just a fact to memorize.\n\nHow many LEVELS does the recursion tree have?\n  Every level splits each subarray exactly in half. Starting from n elements, reaching\n  single-element subarrays takes log₂(n) splits - the EXACT same height-versus-node-count\n  relationship from the Binary Trees lesson (a balanced tree of n leaves has height log₂(n)).\n\nHow much work happens at EACH level?\n  At any given level, the SUM of all the subarray sizes is still n (the pieces are smaller\n  individually, but there are more of them, and they always add up to the original total).\n  Merging all the pairs at one level therefore costs O(n) total work, no matter how many\n  pieces that level has been split into.\n\nPutting it together - the classic recurrence:\n  T(n) = 2 * T(n/2) + O(n)         (two half-sized recursive calls, plus O(n) merge work)\n  Solving this recurrence (formally, via the Master Theorem, or informally by the level-by-level\n  argument above): log₂(n) levels, each costing O(n) - total: O(n) * O(log n) = O(n log n).\n\nWhy this is the BEST, AVERAGE, and WORST case - no exceptions:\n  Unlike every algorithm in the previous lesson, Merge Sort\'s O(n log n) does not depend on the\n  input\'s initial order AT ALL - splitting exactly in half always happens identically, and the\n  merge step is always a fixed O(n), regardless of what values are actually being merged. This\n  guarantee, with zero worst-case exceptions, is Merge Sort\'s single greatest strength - and\n  the next several slides reveal exactly why Quick Sort cannot make the same promise.',
    bullets: [
      '📊 The recursion tree has log₂(n) levels - splitting an array in half repeatedly, exactly like a balanced binary tree',
      '⚖️ Each level does O(n) total merge work, regardless of how many pieces that level has been split into',
      '🧮 T(n) = 2T(n/2) + O(n) -> O(n log n) total - log n levels, each costing O(n)',
      '✅ This O(n log n) is the best, average, AND worst case - completely independent of input order',
    ],
    tip: 'The recurrence T(n) = 2T(n/2) + O(n) is one of the most important patterns in all of algorithm analysis, and it is worth being able to recognize it on sight: "split into 2 equal halves, recurse on each, do linear work to combine" ALWAYS produces O(n log n), regardless of the specific problem. You will see this exact recurrence shape again in other divide-and-conquer algorithms throughout computer science - recognizing the pattern lets you predict the Big-O of a new divide-and-conquer algorithm before fully working through the derivation from scratch.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: "Merge Sort's recursion tree has __________ n levels, because splitting an array exactly in half repeatedly is the same height-versus-size relationship as a balanced binary tree from the Trees lessons.",
    codeParts: ['// The recursion tree has __________ n levels - splitting in half each time:\n\n// n=8 elements -> splits into 4,4 -> 2,2,2,2 -> 1,1,1,1,1,1,1,1  (3 splits to reach size 1)\n// log2(8) = 3   <- exactly matches the number of splits needed\n\n// T(n) = 2*T(n/2) + O(n)\n// -> ', "(n) levels, each costing O(n) total merge work\n// -> O(n) * O(", "(n)) = O(n ", '(n)) overall - Merge Sort\'s full Big-O, derived from this exact recurrence'],
    answer: 'log',
    tiles: ['log', 'linear', 'square', 'constant'],
  },
  {
    type: 'theory',
    title: 'Quick Sort - Partition Around a Pivot ⚔️',
    text: "Quick Sort takes the opposite approach from Merge Sort: it does the hard work UP FRONT, during the divide step, by PARTITIONING the array around a chosen PIVOT value so that everything smaller ends up on one side and everything larger on the other - with the pivot landing in its own final, correct position.\n\nThe full implementation:\n  function quickSort(arr, low = 0, high = arr.length - 1) {\n      if (low < high) {\n          const pivotIndex = partition(arr, low, high);    // partition - covered fully next slide\n          quickSort(arr, low, pivotIndex - 1);                // recursively sort everything LEFT of the pivot\n          quickSort(arr, pivotIndex + 1, high);                 // recursively sort everything RIGHT of the pivot\n      }\n      return arr;\n  }\n\nWhy the combine step needs NO actual work, unlike Merge Sort:\n  Once partition() finishes, every element left of the pivot is guaranteed SMALLER than the\n  pivot, and every element right of it is guaranteed LARGER - and the pivot itself is already\n  in its final correct position. There is nothing left to merge or combine; the two recursive\n  calls simply finish sorting the two already-correctly-separated sides.\n\nThe high-level shape, traced on [8, 3, 5, 1, 9, 2, 7, 4]:\n  partition around pivot 4 (the last element here) -> roughly: [3, 1, 2, 4, 8, 9, 5, 7]\n    (everything < 4 on the left, everything > 4 on the right, 4 itself correctly placed)\n  quickSort([3, 1, 2])  on the left side  -> recursively partitions further\n  quickSort([8, 9, 5, 7]) on the right side -> recursively partitions further\n  // Each recursive call shrinks the range - exactly the divide-and-conquer pattern, but with\n  // the dividing line determined by VALUE (smaller/larger than pivot), not by FIXED position.\n\nThe crucial structural difference from Merge Sort, restated:\n  Merge Sort\'s split point is always the EXACT MIDDLE, regardless of values - predictable,\n  guaranteed balanced. Quick Sort\'s split point depends entirely on WHICH VALUES happen to be\n  smaller or larger than the chosen pivot - unpredictable, and NOT guaranteed balanced. This\n  single difference is the direct cause of everything covered in the next several slides.",
    bullets: [
      '⚔️ Quick Sort: partition around a pivot (smaller values left, larger values right, pivot in its final position), then recurse on each side',
      '✅ The combine step needs NO work - partitioning already left both sides correctly separated',
      '📍 Merge Sort splits by FIXED POSITION (always the middle); Quick Sort splits by VALUE (relative to the pivot)',
      '⚠️ A value-based split is not guaranteed balanced - exactly the source of Quick Sort\'s worst-case risk, covered soon',
    ],
    tip: 'It is worth explicitly noticing the structural inversion between these two algorithms: Merge Sort guarantees a balanced split but needs real work afterward to combine; Quick Sort needs real work up front but, IF that work happens to produce a balanced split, needs nothing afterward at all. Both can reach O(n log n) - but only Quick Sort\'s performance depends on HOW LUCKY (or well-chosen) its pivot turns out to be, which is exactly the topic of the next few slides.',
  },
  {
    type: 'theory',
    title: 'The Partition Step - The Lomuto Scheme in Detail 🎯',
    text: 'The partition() function is where Quick Sort does its real work: rearranging a subarray so every element smaller than the pivot ends up to its left, and every larger element ends up to its right - using a single linear scan.\n\nThe full implementation (the Lomuto partition scheme - picking the LAST element as pivot):\n  function partition(arr, low, high) {\n      const pivot = arr[high];                          // choose the LAST element as the pivot\n      let boundary = low;                                   // tracks the edge of the "smaller than pivot" region\n      for (let i = low; i < high; i++) {\n          if (arr[i] < pivot) {\n              [arr[i], arr[boundary]] = [arr[boundary], arr[i]];   // grow the "smaller" region by one\n              boundary++;\n          }\n      }\n      [arr[boundary], arr[high]] = [arr[high], arr[boundary]];        // place the pivot in its FINAL position\n      return boundary;                                                   // the pivot\'s now-correct index\n  }\n\nTracing partition([3, 1, 4, 1, 5, 9, 2, 6], low=0, high=7) - pivot = 6:\n  boundary=0. i=0: 3<6, swap(0,0) no-op, boundary=1. i=1: 1<6, swap(1,1) no-op, boundary=2.\n  i=2: 4<6, swap(2,2) no-op, boundary=3. i=3: 1<6, swap(3,3) no-op, boundary=4.\n  i=4: 5<6, swap(4,4) no-op, boundary=5. i=5: 9<6? NO - skip, boundary stays 5.\n  i=6: 2<6, swap(6,5) -> [3,1,4,1,5,2,9,6], boundary=6.\n  Final step: swap(boundary=6, high=7) -> [3,1,4,1,5,2,6,9]\n  RETURN 6 - the pivot (6) is now at index 6, with everything before it smaller, everything after it larger\n\nWhy "boundary" is the key invariant to track:\n  At every point during the scan, everything from low up to (but not including) boundary is\n  GUARANTEED smaller than the pivot - exactly a loop invariant, in the style covered in the\n  "What Is an Algorithm?" lesson. The final swap places the pivot directly at that boundary,\n  which is precisely the correct dividing line between the smaller and larger regions.',
    bullets: [
      '🎯 partition(): pick a pivot (the last element, in this scheme), scan once, track a "smaller than pivot" boundary',
      '🔄 Every time a smaller element is found, swap it into the boundary region and advance the boundary',
      '📍 The final swap places the pivot exactly at the boundary - its permanent, correct final position',
      '🔁 The "boundary" variable is a loop invariant: everything before it is always smaller than the pivot, at every step',
    ],
    tip: 'This Lomuto partition scheme is the easiest version to understand and trace by hand, which is exactly why it is the standard one taught first - but it is worth knowing that other partition schemes exist (the Hoare scheme, using two pointers moving toward each other from both ends) that perform fewer swaps on average in practice. The underlying GOAL - separate smaller and larger elements relative to a pivot, placing the pivot correctly - is identical across every partition scheme; only the specific bookkeeping mechanics differ.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'The partition step rearranges a subarray relative to a chosen __________, so that every smaller element ends up to its left, every larger element ends up to its right, and the __________ itself lands in its permanent, final sorted position.',
    codeParts: ['// partition() rearranges the array relative to a chosen __________:\n\nfunction partition(arr, low, high) {\n    const ', ' = arr[high];     // the LAST element, in this scheme\n    let boundary = low;\n    for (let i = low; i < high; i++) {\n        if (arr[i] < ', ') {\n            [arr[i], arr[boundary]] = [arr[boundary], arr[i]];\n            boundary++;\n        }\n    }\n    [arr[boundary], arr[high]] = [arr[high], arr[boundary]];   // the ', " now sits at its FINAL correct index\n    return boundary;\n}"],
    answer: 'pivot',
    tiles: ['pivot', 'pointer', 'index', 'boundary'],
  },
  {
    type: 'theory',
    title: "Quick Sort's Big-O - Average O(n log n), but Worst Case O(n²) ⚠️",
    text: 'Quick Sort\'s performance depends entirely on HOW BALANCED each partition turns out to be - and unlike Merge Sort\'s guaranteed-even split, a poorly chosen pivot can make Quick Sort degrade dramatically.\n\nThe BEST/AVERAGE case - a roughly balanced partition every time:\n  If each partition splits the array into two roughly EQUAL halves (similar to Merge Sort\'s\n  guaranteed split), the SAME recurrence from two slides ago applies: T(n) = 2T(n/2) + O(n) ->\n  O(n log n) - log n levels of recursion, O(n) partition work at each level.\n\nThe WORST case - a maximally UNBALANCED partition, every single time:\n  If the pivot is ALWAYS the smallest or largest remaining element, partitioning produces one\n  side with ZERO elements and the other with ALL the rest, minus one. The recurrence becomes:\n  T(n) = T(n-1) + O(n) -> O(n²) - n LEVELS of recursion (not log n), each still costing O(n).\n\nWhen does this worst case actually happen? - a direct callback to the BST lesson\'s disaster:\n  Using the Lomuto scheme\'s "always pick the LAST element" pivot strategy, sorting an ALREADY\n  SORTED (or reverse-sorted) array triggers EXACTLY this worst case, every single partition:\n  the last element is always the maximum (or minimum) of its remaining range, producing the\n  most unbalanced split possible, over and over. This is the EXACT SAME disaster pattern as\n  inserting sorted data into a plain Binary Search Tree, covered in the Data Structures course\n  - a naive, fixed strategy interacting badly with already-ordered input.\n\nThe standard mitigation - randomize the pivot choice:\n  function partition(arr, low, high) {\n      const randomIndex = low + Math.floor(Math.random() * (high - low + 1));\n      [arr[randomIndex], arr[high]] = [arr[high], arr[randomIndex]];   // shuffle a random element to the end FIRST\n      // ... rest of partition logic unchanged, using arr[high] as the pivot ...\n  }\n  Randomizing the pivot makes the WORST case astronomically unlikely for ANY specific input -\n  an adversary would need to predict the random choices in advance to deliberately trigger it.',
    bullets: [
      '⚖️ Best/average case: roughly balanced partitions -> O(n log n), same recurrence shape as Merge Sort',
      '⚠️ Worst case: maximally unbalanced partitions (one side empty, every time) -> O(n²)',
      '🚨 The Lomuto scheme\'s "always last element" pivot triggers this worst case on already-sorted input - directly',
      '🎲 Mitigation: randomize the pivot choice - makes the worst case astronomically unlikely for any specific input',
    ],
    tip: 'This worst-case pattern is one of the most satisfying "everything connects" moments in this entire course: a naive, fixed strategy (always pick the last/first element, always insert at the position dictated by sorted order) interacting badly with already-ordered input is the EXACT same root cause behind the BST lesson\'s sorted-insertion disaster and Quick Sort\'s worst case here. The fix in both cases is conceptually similar too - BSTs gained guaranteed balance via active rebalancing (AVL/Red-Black trees); Quick Sort gains PRACTICAL safety via randomization, trading a guarantee for an overwhelmingly likely good outcome instead.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: "Using the \"always pick the last element\" pivot strategy, Quick Sort's O(n²) worst case is triggered specifically when the input is already __________ - every partition becomes maximally unbalanced, exactly like the BST lesson's sorted-insertion disaster.",
    codeParts: ["// Already-__________ input triggers Quick Sort's worst case with this pivot strategy:\n\n// Input: [1, 2, 3, 4, 5, 6, 7, 8]   <- already ", "\n\n// partition() always picks arr[high] as pivot - which is ALWAYS the LARGEST remaining\n// value when the input is already ", " - producing one EMPTY side and one side with\n// everything else, every single partition:\n//   T(n) = T(n-1) + O(n)  ->  O(n^2), not O(n log n)\n\n// The fix: RANDOMIZE the pivot choice, so already-", " input is no longer a special case at all."],
    answer: 'sorted',
    tiles: ['sorted', 'random', 'shuffled', 'balanced'],
  },
  {
    type: 'theory',
    title: 'Merge Sort vs Quick Sort - The Full Comparison ⚖️',
    text: 'With both algorithms covered in depth, putting them side by side reveals exactly when to reach for each one in practice.\n\n                     MERGE SORT                        QUICK SORT\n  Best case            O(n log n)                         O(n log n)\n  Average case          O(n log n)                         O(n log n)\n  Worst case             O(n log n)   - GUARANTEED           O(n²)   - mitigated by randomization\n  Extra space             O(n)        - needs a full copy     O(log n) - just the recursion stack\n  Stable?                  YES                                NOT by default\n  In-place?                  NO (standard version)             YES (sorts within the original array)\n  Cache performance           worse (scattered access)          better (works within contiguous ranges)\n  Good for linked lists?        YES - merging needs no random access  awkward - partitioning wants random access\n\nWhy Quick Sort is often FASTER in practice, despite identical average Big-O:\n  Quick Sort works directly within the original array (better cache locality - modern CPUs\n  fetch nearby memory together) and needs only O(log n) extra space for its recursion stack,\n  not a full O(n) copy. These are CONSTANT-FACTOR advantages that Big-O notation does not\n  capture at all, exactly the same caution from the Basic Sorting lesson\'s comparison table.\n\nWhy Merge Sort is still the right choice in certain situations:\n  When a GUARANTEED worst case matters more than average speed (real-time systems, anywhere a\n  rare O(n²) spike would be unacceptable), or when STABILITY is required (sorting records with\n  a meaningful secondary order, exactly as covered in the Basic Sorting lesson), Merge Sort\'s\n  guarantees win outright - regardless of Quick Sort\'s typical real-world speed advantage.',
    bullets: [
      '⚖️ Both average O(n log n) - Merge Sort GUARANTEES it; Quick Sort can degrade to O(n²) without mitigation',
      '💾 Merge Sort needs O(n) extra space; Quick Sort needs only O(log n) for its recursion stack',
      '✅ Merge Sort is stable by default; Quick Sort is NOT - matters when sorting records with a secondary order',
      '🏎️ Quick Sort is often faster in PRACTICE due to better cache locality - a constant-factor advantage Big-O hides',
    ],
    tip: 'This comparison directly resolves the tradeoff foreshadowed at the end of the Basic Sorting lesson: Merge Sort trades extra O(n) memory for a guaranteed O(n log n), while Quick Sort trades a worst-case risk (mitigated, not eliminated, by randomization) for in-place sorting and typically faster real-world performance. Neither is universally "better" - exactly the same lesson repeated from every structure-choice decision throughout this course: the right pick depends on which specific guarantee (worst-case safety, stability, memory limits, raw speed) your actual situation needs most.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'Of the two algorithms, __________ Sort is the one that is stable by default - its merge step\'s "take from the left on a tie" rule preserves the original relative order of equal elements automatically.',
    codeParts: ['// __________ Sort is stable by default - Quick Sort is not, without extra care:\n\nfunction merge(left, right) {\n    // ...\n    if (left[i] <= right[j]) {     // "<=" takes from the LEFT on a tie - preserves original order\n        result.push(left[i]); i++;\n    }\n    // ...\n}\n// This single "<=" rule is why ', " Sort's output always preserves equal elements' original order.\n\n// Quick Sort's partition step, by contrast, swaps elements based on position during scanning -\n// with NO such tie-preserving rule built in, which is exactly why it is not stable like ", ' Sort.'],
    answer: 'merge',
    tiles: ['merge', 'quick', 'selection', 'bubble'],
  },
  {
    type: 'theory',
    title: "In-Place Partitioning - Why It Often Wins in Practice 💾",
    text: "Quick Sort's in-place partitioning is not just a minor implementation detail - it is a major, practical reason Quick Sort frequently outperforms Merge Sort despite sharing the same average-case Big-O classification.\n\nWhat \"in-place\" actually saves, concretely:\n  Merge Sort's merge() function allocates a brand-new result array at EVERY level of recursion\n  - for n elements, that adds up to O(n) total extra memory, AND the overhead of repeatedly\n  allocating and discarding arrays as recursion unwinds. Quick Sort's partition() only ever\n  swaps elements WITHIN the original array - zero new array allocations, at any level.\n\nWhy this translates into real speed, not just less memory:\n  Modern CPUs are dramatically faster at accessing memory that is already nearby in cache\n  (\"cache locality\") than memory scattered across newly allocated regions. Quick Sort's\n  in-place swaps repeatedly touch nearby memory within the SAME original array; Merge Sort's\n  approach touches the original array AND multiple freshly allocated arrays, which are far\n  less likely to already be sitting in fast CPU cache. This is exactly the same cache-locality\n  advantage that favored ArrayStack over LinkedStack back in the Stacks lesson.\n\nThe space Quick Sort DOES still use - the recursion stack itself:\n  Quick Sort is not entirely free of extra space - each recursive call still needs its own\n  stack frame (exactly the call-stack mechanism from the Stacks lesson), and with a roughly\n  balanced partition, that adds up to O(log n) stack depth. This is dramatically less than\n  Merge Sort's O(n) array copies, but it is not literally zero extra space either.\n\nThe practical takeaway:\n  \"In-place\" and \"no extra memory at all\" are not quite the same claim - Quick Sort minimizes\n  extra memory far more than Merge Sort, and that difference, combined with cache locality,\n  is a major reason production sorting libraries often default to Quick-Sort-family algorithms\n  for raw, non-object data where stability is not required.",
    bullets: [
      '💾 Merge Sort allocates new arrays at every level of recursion - O(n) total extra memory and allocation overhead',
      '🔄 Quick Sort only ever swaps elements within the original array - zero new array allocations',
      '⚡ Cache locality: nearby-memory access (Quick Sort) is faster on modern CPUs than scattered fresh allocations (Merge Sort)',
      '📚 Quick Sort still uses O(log n) recursion-stack space - "in-place" means minimal extra memory, not literally zero',
    ],
    tip: 'This cache-locality advantage is a recurring theme worth tracking across this entire course: Big-O notation deliberately ignores constant factors and memory-access patterns, but those factors are often exactly what determines which algorithm actually runs faster on real hardware, for real input sizes. Whenever two algorithms share the same Big-O classification, asking "which one does more memory allocation, and which one works within more cache-friendly, contiguous memory?" is frequently the deciding practical question - precisely the question this slide just answered for Merge Sort versus Quick Sort.',
  },
  {
    type: 'theory',
    title: 'Recursion Depth and the Call Stack - A Real Risk for Quick Sort 📚',
    text: "Quick Sort's recursion depth is directly tied to how balanced its partitions turn out to be - and in the worst case, that depth can become large enough to risk an actual call-stack overflow, exactly the RangeError danger covered in the Stacks lesson.\n\nWhy recursion depth matters here specifically:\n  With a roughly balanced partition, Quick Sort's recursion depth stays around O(log n) - for\n  even a billion elements, that is only about 30 levels deep, no problem at all. But in the\n  EXACT worst-case scenario from two slides ago (already-sorted input, naive last-element\n  pivot), recursion depth grows to O(n) - for a sufficiently large already-sorted array, this\n  can genuinely exhaust the call stack and throw \"RangeError: Maximum call stack size\n  exceeded,\" the exact error introduced in the Stacks lesson's discussion of recursion limits.\n\nA real production mitigation - recurse on the smaller side, loop on the larger side:\n  function quickSort(arr, low, high) {\n      while (low < high) {                                  // a LOOP, not just recursion, at the top level\n          const pivotIndex = partition(arr, low, high);\n          if (pivotIndex - low < high - pivotIndex) {          // the LEFT side is smaller\n              quickSort(arr, low, pivotIndex - 1);                // recurse on the smaller side only\n              low = pivotIndex + 1;                                 // LOOP to handle the larger side\n          } else {                                                 // the RIGHT side is smaller (or equal)\n              quickSort(arr, pivotIndex + 1, high);\n              high = pivotIndex - 1;\n          }\n      }\n  }\n  // This guarantees the recursion depth never exceeds O(log n), EVEN in the worst-case\n  // partitioning scenario - because only the SMALLER side ever recurses; the larger side is\n  // handled by looping instead, which costs no additional stack frames at all.\n\nWhy this matters for production-grade implementations:\n  Combined with randomized pivot selection (covered earlier), this \"recurse on the smaller side\"\n  technique is exactly what real Quick Sort implementations use to make stack overflow on\n  ordinary inputs essentially a non-issue, even without changing the underlying algorithm's\n  average-case behavior at all.",
    bullets: [
      '📚 Quick Sort\'s recursion depth depends on partition balance - O(log n) typically, but O(n) in the worst case',
      '🚨 A sufficiently large already-sorted input with naive pivot selection can genuinely overflow the call stack',
      '🔧 Mitigation: recurse on the SMALLER side only, loop on the larger side - caps recursion depth at O(log n), guaranteed',
      '✅ Combined with randomized pivots, this makes real stack overflow essentially a non-issue in production implementations',
    ],
    tip: 'This "recurse on the smaller side, loop on the larger" technique is a genuinely elegant trick worth remembering: it does not change WHAT work Quick Sort does, only HOW that work is scheduled between actual recursive calls (which cost stack frames) and a plain loop (which does not). Any time a recursive algorithm risks unbounded depth on an adversarial input, checking whether one branch can be looped instead of recursed - while the other branch keeps recursing - is a reusable way to cap worst-case stack usage without changing the algorithm\'s fundamental logic.',
  },
  {
    type: 'theory',
    title: 'Real-World Sorting - What Production Languages Actually Use 🌍',
    text: 'Real sorting implementations rarely use a single "pure" algorithm - they combine several techniques from this entire course into carefully engineered HYBRIDS, each piece chosen for a specific reason.\n\nPython\'s sort() / sorted() - Timsort:\n  A hybrid of Merge Sort and Insertion Sort (from the Basic Sorting lesson): it identifies\n  small or already-mostly-sorted runs and sorts THOSE with Insertion Sort, then merges the\n  runs together Merge-Sort-style. Crucially, Timsort is STABLE - essential for Python\'s sorted()\n  to correctly support sorting by multiple keys, exactly the multi-key sorting technique\n  covered in the Basic Sorting lesson.\n\nJava\'s Arrays.sort() - different algorithms for different data:\n  For PRIMITIVE arrays (int[], double[]) - a tuned Dual-Pivot Quicksort, since there are no\n  object references to worry about and stability is meaningless for indistinguishable raw\n  numbers. For OBJECT arrays (anything sortable by a custom comparator) - Timsort, because\n  stability matters when comparing objects that might carry secondary, meaningful information.\n\nC++\'s std::sort - Introsort, a THREE-WAY hybrid:\n  Introsort starts as Quick Sort (fast in the common case), but tracks recursion depth - if it\n  ever exceeds a safe threshold (signaling a bad-pivot worst-case scenario, exactly like this\n  lesson\'s sorted-input disaster), it SWITCHES to Heap Sort instead, which guarantees O(n log n)\n  regardless of input - a direct, practical callback to the Heaps lesson from the Data\n  Structures course. For very small subarrays encountered along the way, it switches AGAIN to\n  Insertion Sort, exactly like Timsort does.\n\nWhat this reveals about real-world algorithm engineering:\n  Production sorting is not "pick the one best algorithm" - it is "combine the right algorithm\n  for each specific situation a real run might encounter": Insertion Sort for tiny subarrays,\n  Quick Sort or Merge Sort for the common case, and a guaranteed-safe fallback (Heap Sort) for\n  the rare worst-case scenario. Nearly every algorithm covered across this entire course shows\n  up, in some combination, inside the sorting function you call every single day.',
    bullets: [
      '🐍 Python: Timsort - Merge Sort + Insertion Sort hybrid, stable, supports multi-key sorting correctly',
      '☕ Java: Dual-Pivot Quicksort for primitives (no stability needed), Timsort for objects (stability matters)',
      '⚙️ C++: Introsort - starts as Quick Sort, falls back to Heap Sort if recursion gets too deep, uses Insertion Sort for tiny subarrays',
      '🧩 Real-world sorting combines nearly every algorithm from this entire course, each chosen for a specific situation',
    ],
    tip: 'Introsort\'s fallback to Heap Sort is one of the most satisfying syntheses in this entire course: it takes Quick Sort\'s worst-case risk (covered in depth in this lesson) and Heap Sort\'s guaranteed-O(n log n)-but-typically-slower behavior (from the Heaps lesson in the Data Structures course) and combines them into something strictly better than either alone - fast in the common case, safe in the rare bad case. This pattern - use the fast approach by default, but detect and escape to a guaranteed-safe fallback when trouble is detected - is a genuinely valuable, broadly applicable engineering technique well beyond sorting specifically.',
  },
  {
    type: 'complete',
    title: 'Lesson Complete! 🎉',
    text: 'Excellent - you\'ve mastered Merge Sort and Quick Sort at full depth!\n\n✅ Divide and conquer - divide into subproblems, conquer (recurse) each, combine the results; Merge Sort puts the hard work in COMBINE, Quick Sort puts it in DIVIDE\n✅ Merge Sort - split in half, recursively sort each half, merge the sorted halves back together; base case: a single element is trivially sorted\n✅ The merge step - two pointers, always take the smaller front element, append leftovers; a single O(n) linear pass; using <= preserves stability\n✅ smaller - what merge() always selects between the two front elements, since both inputs are already individually sorted\n✅ Merge Sort\'s Big-O - recursion tree has log n levels, O(n) work per level -> O(n log n); the SAME in best, average, AND worst case, with no exceptions\n✅ log - the number of levels in Merge Sort\'s recursion tree, from the recurrence T(n) = 2T(n/2) + O(n)\n✅ Quick Sort - partition around a pivot (smaller left, larger right, pivot placed correctly), then recurse on each side; the combine step needs no work at all\n✅ The partition step (Lomuto scheme) - pick the last element as pivot, track a "smaller than pivot" boundary while scanning, place the pivot at that boundary at the end\n✅ pivot - the value partition() rearranges the subarray around, ending up in its own permanent, correct final position\n✅ Quick Sort\'s Big-O - O(n log n) average with balanced partitions, but O(n²) worst case with maximally unbalanced ones\n✅ sorted - already-sorted input triggers Quick Sort\'s worst case with a naive last-element pivot - directly mirroring the BST lesson\'s sorted-insertion disaster; mitigated by randomizing the pivot\n✅ Merge vs Quick comparison - Merge Sort: guaranteed O(n log n), O(n) space, stable; Quick Sort: average O(n log n) but O(n²) worst case, O(log n) space, not stable by default, but often faster in practice\n✅ merge - the stable one of the two, by default, thanks to its tie-preserving <= rule in the merge step\n✅ In-place partitioning - Quick Sort avoids Merge Sort\'s repeated array allocations, gaining real speed from cache locality, not just less memory\n✅ Recursion depth risk - Quick Sort can risk a real call-stack overflow on worst-case input; production implementations recurse on the smaller side and loop on the larger one to cap depth at O(log n)\n✅ Real-world sorting - Python\'s Timsort, Java\'s Dual-Pivot Quicksort/Timsort split, and C++\'s Introsort (Quick Sort falling back to Heap Sort) all combine multiple algorithms from across this entire course',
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

export default function AlgoMergeQuickSortLessonPage() {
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
