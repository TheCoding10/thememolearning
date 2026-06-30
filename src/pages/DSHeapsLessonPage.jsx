import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

const MAX_HEARTS = 5;

const SLIDES = [
  {
    type: 'theory',
    title: 'What Is a Heap? - A Complete Tree with One Simple Rule ⛰️',
    text: "A heap is a complete binary tree (recall that exact shape from the Binary Trees lesson - every level fully filled except possibly the last, which fills left to right) that satisfies one extra rule: the HEAP PROPERTY. Unlike a BST, a heap makes NO promise about left versus right - it only constrains parent versus child.\n\nThe heap property - two flavours:\n  MIN-HEAP: every parent is LESS THAN OR EQUAL TO both of its children\n  MAX-HEAP: every parent is GREATER THAN OR EQUAL TO both of its children\n  This rule applies at EVERY parent/child pair, but says NOTHING about how two siblings, or a\n  left subtree versus a right subtree, compare to each other.\n\nA valid min-heap:\n          2\n         / \\\n        5   3\n       / \\   \\\n      9   8   7\n  // Check every parent/child pair: 2≤5 ✅, 2≤3 ✅, 5≤9 ✅, 5≤8 ✅, 3≤7 ✅. Notice 5 and 3 are\n  // siblings with NO required relationship to each other - 5 > 3 here, and that is perfectly fine.\n\nThe single biggest contrast with a BST - what a heap GIVES UP:\n  A BST guarantees a full ORDER: every value in a subtree relative to every other. A heap only\n  guarantees the SINGLE smallest (or largest) value sits at the root - it makes no promise\n  about the relative order of anything else. In exchange for that weaker guarantee, a heap can\n  be built and maintained more simply and efficiently than a balanced BST, specifically for the\n  one operation it is built around: instant access to the minimum (or maximum).\n\nWhy this exact trade-off is useful:\n  Many real problems only ever need \"give me the smallest (or largest) item right now\" - never\n  \"find this arbitrary value\" or \"give me everything in sorted order.\" A heap is the structure\n  purpose-built for exactly that narrower, but extremely common, need.",
    bullets: [
      '⛰️ Heap: a complete binary tree, plus the heap property - every parent ≤ children (min-heap) or ≥ children (max-heap)',
      "🆚 Unlike a BST, a heap makes NO promise about left vs right, or about how siblings compare to each other",
      '🎯 The one guarantee a heap DOES make: the minimum (or maximum) is always sitting at the root',
      '⚖️ Trade-off: weaker ordering than a BST, in exchange for simpler, more efficient min/max maintenance',
    ],
    tip: "A useful one-line distinction to keep permanently: a BST answers "
      + "\"where does this specific value belong, relative to everything?\" while a heap answers only "
      + "\"what is currently the smallest (or largest) value, right now?\" Every difference between the two structures in this lesson - their shape rules, their operations, their Big-O - traces back to this one difference in what question each structure is actually designed to answer.",
  },
  {
    type: 'theory',
    title: 'Array Representation - No Pointers Needed! 📊',
    text: "Because a heap is ALWAYS a complete binary tree, it can be stored in a plain ARRAY with no left/right/parent pointers at all - the tree shape itself is reconstructed purely through index arithmetic.\n\nThe three index formulas, for a node at array index i:\n  leftChild(i)   =  2i + 1\n  rightChild(i)  =  2i + 2\n  parent(i)      =  Math.floor((i - 1) / 2)\n\nThe same heap, as a tree AND as an array:\n          2            ← index 0\n         / \\\n        5   3           ← indices 1, 2\n       / \\   \\\n      9   8   7         ← indices 3, 4, 5\n\n  array = [2, 5, 3, 9, 8, 7]\n           0  1  2  3  4  5\n\n  Check the formulas against this array:\n    leftChild(0)  = 2(0)+1 = 1  → array[1] = 5  ✅ (5 is the left child of 2)\n    rightChild(0) = 2(0)+2 = 2  → array[2] = 3  ✅ (3 is the right child of 2)\n    parent(3)     = floor((3-1)/2) = 1 → array[1] = 5  ✅ (5 is the parent of 9)\n\nWhy this works - and only works because the tree is COMPLETE:\n  A complete tree has NO gaps - every level is fully packed except possibly the last, which\n  fills strictly left to right. That guarantee is exactly what lets array indices map perfectly\n  onto tree positions with no wasted slots. A non-complete tree (like a typical BST) CANNOT be\n  stored this way - there would be unpredictable gaps the array could not represent efficiently.\n\nThe payoff - zero pointer overhead, maximum cache locality:\n  Unlike every linked, pointer-based structure in this course, a heap stored as an array has\n  NO per-node memory overhead at all, and benefits from the same contiguous-memory cache\n  friendliness that made arrays fast back in the very first lessons of this course.",
    bullets: [
      '📊 A heap is stored as a plain array - no pointers - because its shape is always COMPLETE',
      '🧮 leftChild(i) = 2i+1, rightChild(i) = 2i+2, parent(i) = floor((i-1)/2)',
      '✅ Completeness guarantees zero gaps - every array index maps to exactly one valid tree position',
      '⚡ Zero pointer overhead, full cache locality - a heap is one of the most memory-efficient tree structures in this course',
    ],
    tip: "This array trick is one of the cleanest examples in the entire course of a data structure's INVARIANT (always complete) directly enabling a more efficient representation. Compare this to a BST, which CANNOT use this trick - a BST's shape is unpredictable (as the previous lesson's sorted-insertion slide showed), so it genuinely needs real pointers to represent arbitrary gaps. The heap's stricter shape rule is what it trades away in exchange for this much leaner, faster underlying representation.",
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'For a heap node stored at array index i, its left child lives at index __________i + 1 - the doubling reflects that each level of a complete binary tree has twice as many nodes as the level above it.',
    codeParts: ['// The left child of index i lives at index __________i + 1:\n\nfunction leftChild(i)  { return ', ' * i + 1; }\nfunction rightChild(i) { return ', ' * i + 2; }\nfunction parent(i)     { return Math.floor((i - 1) / ', '); }\n\n// array = [2, 5, 3, 9, 8, 7]\nleftChild(0);    // ', ' * 0 + 1 = 1  → array[1] = 5 - the left child of the root'],
    answer: '2',
    tiles: ['2', '1', '3', '0'],
  },
  {
    type: 'theory',
    title: "Inserting into a Heap - Add at the End, Then \"Bubble Up\" ⬆️",
    text: "Inserting into a heap happens in two clean steps: add the new value at the very END of the array (which always keeps the tree shape complete), then repeatedly swap it upward with its parent until the heap property is restored. This second step is called \"sift-up\" or \"bubble-up.\"\n\nThe full implementation (min-heap):\n  function insert(heap, value) {\n      heap.push(value);                       // STEP 1 - add at the end; shape stays complete\n      let i = heap.length - 1;\n      while (i > 0) {\n          const parentIndex = Math.floor((i - 1) / 2);\n          if (heap[parentIndex] <= heap[i]) break;       // heap property already satisfied - stop\n          [heap[parentIndex], heap[i]] = [heap[i], heap[parentIndex]];   // swap UP\n          i = parentIndex;                                // continue checking from the new position\n      }\n  }\n\nTracing insert(1) into [2, 5, 3, 9, 8, 7]:\n  array: [2, 5, 3, 9, 8, 7, 1]      ← STEP 1: 1 added at the end (index 6)\n  parent of index 6 is index 2 (value 3): 3 > 1, so SWAP → [2, 5, 1, 9, 8, 7, 3]\n  parent of index 2 is index 0 (value 2): 2 > 1, so SWAP → [1, 5, 2, 9, 8, 7, 3]\n  parent of index 0 - that is the root, STOP.\n  Final:        1\n               / \\\n              5   2\n             / \\ / \\\n            9  8 7  3\n\nWhy this is O(log n):\n  The new value can travel AT MOST as far as the tree's height - and a heap, being always\n  complete, has height O(log n), exactly as the Binary Trees lesson's height-vs-node-count math\n  established. Each step is a single O(1) comparison and swap, so the whole operation is\n  O(log n) in the worst case.",
    bullets: [
      '⬆️ Insert: push the new value to the END of the array - shape stays complete automatically',
      '🔄 Then bubble up: repeatedly swap with the parent until the heap property holds, or you reach the root',
      '🛑 Stop early the moment a parent is already correctly ordered relative to its child - no need to keep going',
      '⏱️ O(log n) - the value travels at most the height of the tree, which is always O(log n) for a heap',
    ],
    tip: "Notice that bubble-up never needs to compare against a SIBLING - only against the parent, one step at a time, all the way up if necessary. This is a direct consequence of the heap property being purely a parent/child rule: fixing one parent/child violation can only ever create a NEW violation one level further up (the value that moved up might now be smaller than ITS new parent too), never sideways toward a sibling. That is exactly why the loop only ever needs to look upward.",
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'During bubble-up, a newly inserted value is repeatedly compared against its __________ and swapped upward whenever the heap property is violated - continuing until the property holds or the root is reached.',
    codeParts: ['// Bubble-up repeatedly compares the new value against its __________:\n\nfunction insert(heap, value) {\n    heap.push(value);\n    let i = heap.length - 1;\n    while (i > 0) {\n        const parentIndex = Math.floor((i - 1) / 2);\n        if (heap[parentIndex] <= heap[i]) break;        // ', ' is already correctly ordered\n        [heap[parentIndex], heap[i]] = [heap[i], heap[parentIndex]];    // swap with the ', '\n        i = parentIndex;       // keep checking against the NEW ', ', one level up\n    }\n}'],
    answer: 'parent',
    tiles: ['parent', 'child', 'root', 'sibling'],
  },
  {
    type: 'theory',
    title: "Removing the Min - Swap with Last, Then \"Bubble Down\" ⬇️",
    text: "A heap only ever lets you efficiently remove ONE specific element: the root (the minimum, in a min-heap). The algorithm: swap the root with the LAST element, shrink the array by one, then repeatedly swap the new root downward with its smaller child until the heap property is restored - this step is called \"sift-down\" or \"bubble-down.\"\n\nThe full implementation (min-heap):\n  function extractMin(heap) {\n      const min = heap[0];\n      const last = heap.pop();                    // remove the LAST element\n      if (heap.length === 0) return min;\n      heap[0] = last;                              // move it to the root\n      let i = 0;\n      while (true) {\n          const left = 2 * i + 1, right = 2 * i + 2;\n          let smallest = i;\n          if (left < heap.length && heap[left] < heap[smallest]) smallest = left;\n          if (right < heap.length && heap[right] < heap[smallest]) smallest = right;\n          if (smallest === i) break;                 // heap property restored - stop\n          [heap[i], heap[smallest]] = [heap[smallest], heap[i]];   // swap DOWN with the smaller child\n          i = smallest;\n      }\n      return min;\n  }\n\nTracing extractMin() on [1, 5, 2, 9, 8, 7, 3]:\n  Save min = 1. Pop last element (3). Move 3 to the root: [3, 5, 2, 9, 8, 7]\n  At index 0 (value 3): children are 5 (idx 1) and 2 (idx 2) - 2 is SMALLER than 3 → SWAP\n  [2, 5, 3, 9, 8, 7]\n  At index 2 (value 3): children are 7 (idx 5) only - 7 > 3, heap property holds → STOP\n  Final: [2, 5, 3, 9, 8, 7] - exactly the original heap from two slides ago, minimum removed!\n\nWhy this is O(log n), same reasoning as bubble-up:\n  The value can travel at most the height of the tree downward - O(log n) - with each step\n  doing a constant amount of comparison work.",
    bullets: [
      '⬇️ Extract: swap the root with the LAST element, shrink the array, then bubble the new root DOWN',
      '🔍 At each step, compare against BOTH children and swap with the SMALLER one (in a min-heap)',
      '🛑 Stop once the current node is smaller than (or equal to) both children - heap property restored',
      '⏱️ O(log n) - symmetric reasoning to bubble-up, bounded by the tree height',
    ],
    tip: "Unlike bubble-up (which only ever needs to check ONE parent), bubble-down must check BOTH children at every step and pick the SMALLER one to swap with - picking the wrong child (or only checking one) is one of the most common heap implementation bugs. The reasoning for why you must pick the smaller child: if you swapped with the larger one instead, the smaller child would now sit BELOW a larger value, directly violating the heap property you were just trying to restore.",
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'During bubble-down, the current node is compared against BOTH of its __________, and swapped with the smaller one (in a min-heap) - picking the wrong one is one of the most common heap implementation bugs.',
    codeParts: ['// Bubble-down compares the node against BOTH of its __________:\n\nfunction extractMin(heap) {\n    const min = heap[0];\n    heap[0] = heap.pop();\n    let i = 0;\n    while (true) {\n        const left = 2 * i + 1, right = 2 * i + 2;\n        let smallest = i;\n        if (left < heap.length && heap[left] < heap[smallest]) smallest = left;     // check LEFT ', '\n        if (right < heap.length && heap[right] < heap[smallest]) smallest = right;   // check RIGHT ', ' too\n        if (smallest === i) break;\n        [heap[i], heap[smallest]] = [heap[smallest], heap[i]];   // swap with the SMALLER ', '\n        i = smallest;\n    }\n    return min;\n}'],
    answer: 'children',
    tiles: ['children', 'parent', 'siblings', 'root'],
  },
  {
    type: 'theory',
    title: 'Building the Priority Queue - Wrapping a Heap 📋',
    text: "Remember the priority queue preview from the Queues lesson - \"dequeue returns the highest-priority item, not necessarily the earliest-arrived one\"? A heap IS the real, efficient implementation of exactly that ADT. peek(), insert(), and extractMin() together give you the complete priority queue interface.\n\nThe full PriorityQueue class, wrapping a min-heap:\n  class PriorityQueue {\n      #heap = [];\n\n      get isEmpty() { return this.#heap.length === 0; }\n\n      peek() {                          // O(1) - the minimum is ALWAYS sitting at index 0\n          if (this.isEmpty) throw new Error(\"Queue is empty\");\n          return this.#heap[0];\n      }\n\n      enqueue(item, priority) {           // O(log n) - bubble-up\n          this.#heap.push({ item, priority });\n          this.#bubbleUp(this.#heap.length - 1);\n      }\n\n      dequeue() {                          // O(log n) - bubble-down\n          if (this.isEmpty) throw new Error(\"Queue is empty\");\n          const top = this.#heap[0];\n          const last = this.#heap.pop();\n          if (!this.isEmpty) { this.#heap[0] = last; this.#bubbleDown(0); }\n          return top.item;\n      }\n      // #bubbleUp and #bubbleDown compare on .priority instead of raw values - otherwise identical\n      // to the insert/extractMin algorithms from the previous two slides.\n  }\n\nWhy peek() is O(1) but dequeue() is O(log n):\n  peek() only needs to LOOK at index 0 - the heap property already GUARANTEES it holds the\n  minimum, no searching required. dequeue() must additionally REMOVE it and restore the heap\n  property afterward - that restoration (bubble-down) is the O(log n) part.\n\nThe complete priority queue picture:\n  peek():    O(1)        - just read the root\n  enqueue(): O(log n)    - bubble-up\n  dequeue(): O(log n)    - bubble-down\n  This is the EXACT efficiency profile a real-world priority queue needs: fast to check what is\n  next, fast to add new work, fast to take the next item off.",
    bullets: [
      '📋 PriorityQueue = a heap, wrapped with enqueue(item, priority), dequeue(), and peek()',
      '⚡ peek(): O(1) - the minimum is guaranteed to already be at the root, no search needed',
      '🔄 enqueue()/dequeue(): O(log n) - bubble-up and bubble-down, exactly as covered in the previous slides',
      '🔮 This is the real implementation the Queues lesson promised when it previewed priority queues',
    ],
    tip: "It is worth appreciating how naturally the heap's two operations map onto the priority queue's two mutating operations: enqueue is \"add a new value, then bubble-up\" and dequeue is \"remove the root, then bubble-down\" - there is no extra logic needed beyond what the previous two slides already built. This clean mapping is exactly WHY a heap, rather than a sorted array or a BST, is the standard, textbook implementation of a priority queue in essentially every mainstream programming language's standard library.",
  },
  {
    type: 'theory',
    title: 'Heapify - Building a Heap from an Array in O(n) 🏗️',
    text: "If you already have a plain array of values and want to turn it into a valid heap all at once, inserting each value one at a time would cost O(n log n) total. A cleverer algorithm called \"heapify\" does the whole job in O(n) - a genuinely surprising result worth understanding.\n\nThe heapify algorithm - start from the LAST non-leaf node, work backward to the root:\n  function buildHeap(array) {\n      const lastNonLeaf = Math.floor(array.length / 2) - 1;\n      for (let i = lastNonLeaf; i >= 0; i--) {\n          bubbleDown(array, i);            // fix the heap property AT and BELOW index i\n      }\n      return array;\n  }\n  // Every LEAF is trivially already \"a valid heap of size 1\" - nothing to fix. Working backward\n  // from the last non-leaf node up to the root means every bubbleDown call only ever needs to\n  // fix a subtree whose CHILDREN are already valid sub-heaps, by the time we reach it.\n\nWhy this is O(n), not O(n log n) - the same kind of surprising amortized result as the monotonic stack:\n  Although bubbleDown costs O(log n) in the WORST case, most nodes processed by heapify are\n  near the BOTTOM of the tree, where there is barely any height left to bubble down through.\n  Precisely summing the actual work across every level (half the nodes are leaves doing zero\n  work, a quarter are one level up doing at most 1 swap, an eighth are two levels up doing at\n  most 2 swaps...) gives a total that converges to O(n), not O(n log n) - a classic result from\n  analyzing the SUM of a geometric-like series rather than just multiplying \"n times the worst\n  case per item.\"\n\nWhy this matters practically:\n  Whenever you need to convert an existing array into a heap all at once (the very first step\n  of Heap Sort, covered next), using buildHeap() is asymptotically faster than inserting every\n  element one by one - a real, measurable difference for large inputs.",
    bullets: [
      '🏗️ Heapify: start from the LAST non-leaf node, bubble-down each one working backward to the root',
      '🍃 Leaves need no work at all - by the time you reach any node, its children are already valid sub-heaps',
      '⚡ Surprising result: heapify the WHOLE array in O(n) total, not O(n log n) - proven via a geometric-series sum',
      '🆚 Faster than inserting n elements one at a time (which costs O(n log n)) when building a heap from scratch',
    ],
    tip: "This O(n) heapify result is one of the most commonly mis-stated facts in casual discussions of heaps - many people assume \"n nodes, each costing up to O(log n) to fix\" multiplies out to O(n log n), but that overestimates the cost because it assumes EVERY node pays the full O(log n) price, when in fact the vast majority of nodes (all the leaves, plus most of the next level up) do little to no work at all. This is exactly the same flavour of surprise as the monotonic stack's O(n) total cost from the Stacks lesson - always sum the ACTUAL total work across an algorithm's full run before assuming a per-item worst case multiplies out naively.",
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'Heapify starts from the LAST non-__________ node and works backward to the root - every __________ already counts as a trivially valid heap of size one, needing no work at all.',
    codeParts: ['// Heapify starts from the last non-__________ node:\n\nfunction buildHeap(array) {\n    const lastNonLeaf = Math.floor(array.length / 2) - 1;   // skip every ', ' - they need zero work\n    for (let i = lastNonLeaf; i >= 0; i--) {\n        bubbleDown(array, i);\n    }\n    return array;\n}\n\n// Every ', ' is already a valid heap of size 1 - by working backward, every node\'s children\n// are guaranteed to already be valid sub-heaps by the time bubbleDown reaches it.'],
    answer: 'leaf',
    tiles: ['leaf', 'root', 'parent', 'child'],
  },
  {
    type: 'theory',
    title: 'Heap Sort - Sorting in Guaranteed O(n log n) 🔢',
    text: "Heap Sort uses the heapify and extract operations from this lesson to sort an array in place, with a guaranteed O(n log n) worst case - a genuinely useful property some other common sorting algorithms cannot promise.\n\nThe algorithm - two phases:\n  PHASE 1: heapify the entire array into a MAX-heap - O(n), using the previous slide's algorithm.\n  PHASE 2: repeatedly extract the maximum and place it at the END of the (shrinking) heap region.\n  function heapSort(array) {\n      buildMaxHeap(array);                               // PHASE 1 - O(n)\n      for (let end = array.length - 1; end > 0; end--) {\n          [array[0], array[end]] = [array[end], array[0]];   // move the current max to the end\n          bubbleDownMax(array, 0, end);                         // restore the heap within the SHRUNK region\n      }\n      return array;                                          // now fully sorted, ascending\n  }\n\nWhy this produces a sorted array:\n  Each iteration moves the CURRENT maximum of the remaining heap region to the correct final\n  position at the end - exactly like repeatedly calling extractMax() and appending results,\n  except done IN PLACE within the same array, without needing extra memory for a second array.\n\nHeap Sort's Big-O, and why the GUARANTEE matters:\n  PHASE 1 is O(n). PHASE 2 runs n times, each doing an O(log n) bubble-down - O(n log n) total.\n  Overall: O(n log n), in EVERY case - best, average, AND worst. Compare to Quicksort, which\n  averages O(n log n) but can degrade to O(n²) on certain unlucky inputs (similar in spirit to\n  a BST degenerating on sorted insertion) - Heap Sort never has that worst-case risk, at the\n  cost of usually running somewhat slower than Quicksort in typical practical cases.",
    bullets: [
      '🔢 Heap Sort: heapify into a max-heap (O(n)), then repeatedly extract the max to the end (O(n log n))',
      '📦 Sorts IN PLACE - no extra array needed, unlike some other O(n log n) sorting algorithms',
      '✅ Guaranteed O(n log n) in EVERY case - best, average, and worst - unlike Quicksort\'s O(n²) worst case',
      '⚖️ Trade-off: that worst-case guarantee comes at the cost of usually being somewhat slower than Quicksort in practice',
    ],
    tip: "Heap Sort is a great example of how the data structures covered throughout this course connect directly to algorithms you may encounter elsewhere: it requires no new data structure knowledge beyond exactly what this lesson already covered - heapify and extract - applied with one small twist (do it IN PLACE, within a shrinking region of the same array, rather than allocating a separate output array). Recognizing \"I already know how to do this\" instead of treating Heap Sort as a brand-new algorithm to memorize from scratch is the entire value of having built this lesson's foundations first.",
  },
  {
    type: 'theory',
    title: 'Heap vs BST - Why Not Just Use a BST? ⚖️',
    text: "Both a heap and a BST can technically find a minimum or maximum value - so why does a separate heap structure exist at all? The answer lies in exactly WHAT each structure optimizes for, and what each gives up.\n\nFinding the minimum - the core comparison:\n  BST:   findMin() walks all the way LEFT from the root - O(log n) for a balanced BST, O(n) for\n         an unbalanced one (recall the sorted-insertion danger from the previous lesson!)\n  HEAP:  the minimum is ALWAYS the root - O(1), with NO walking required, and NO risk of\n         degrading, because the array-based complete-tree shape is automatically maintained\n\nMaintaining balance - the structural comparison:\n  BST:   a plain BST offers NO balance guarantee at all; achieving guaranteed O(log n) height\n         requires a SELF-BALANCING variant (AVL or Red-Black trees, the very next lesson) with\n         genuinely complex rebalancing logic (rotations)\n  HEAP:  always automatically \"balanced\" in the relevant sense - because it is ALWAYS a\n         complete tree by construction (every insert/extract preserves that shape directly,\n         with simple bubble-up/bubble-down - no rotations, no complex rebalancing logic needed)\n\nThe capability a heap GIVES UP, in exchange for that simplicity:\n  A heap CANNOT efficiently search for an ARBITRARY value - there is no ordering rule beyond\n  parent/child, so finding \"is 7 anywhere in this heap?\" requires checking every node, O(n).\n  A BST, by contrast, supports arbitrary search, sorted iteration, and range queries - none of\n  which a heap can do efficiently at all.\n\nThe decision, in one line:\n  Need ONLY repeated access to the current min/max, as fast and simply as possible? → a heap.\n  Need general ordered operations - search, range queries, sorted iteration, predecessor? → a\n  (self-balancing) BST. The two structures are NOT competing for the same job; they are\n  optimized for two genuinely different sets of operations.",
    bullets: [
      '⚡ Heap: O(1) min/max access, ALWAYS - a BST needs O(log n) (or O(n) if unbalanced) for the same answer',
      '🛡️ Heap: automatically stays \"balanced\" via its complete-tree array shape - no rotations or rebalancing logic needed',
      '🚫 Heap: CANNOT search for an arbitrary value efficiently - O(n), no ordering rule beyond parent/child',
      '🎯 BST: supports search, sorted iteration, and range queries a heap cannot do efficiently at all',
    ],
    tip: "This comparison is a perfect illustration of a theme that has run through this entire Trees unit: more guarantees (a BST's full ordering) cost more to maintain (rotations, rebalancing), while a narrower, more specific guarantee (a heap's \"root is the min\" promise) can be maintained far more cheaply and simply. Neither structure is objectively \"better\" - the right choice is always determined by which SPECIFIC operations your actual problem needs, exactly the same lesson the BST-vs-hash-table comparison taught two lessons ago.",
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'A heap can find its minimum (or maximum) value in O(1), because that value is ALWAYS sitting at the __________ - a BST must instead WALK toward one side of the tree to find the same answer.',
    codeParts: ['// A heap finds its min/max in O(1) - it is ALWAYS at the __________:\n\nclass MinHeap {\n    #items = [];\n    peek() {\n        return this.#items[0];   // the ', " - guaranteed to be the minimum, by the heap property\n    }\n}\n\nclass BST {\n    findMin(node) {\n        while (node.left) node = node.left;   // must WALK - the minimum is NOT at the ", " by default\n        return node;\n    }\n}\n\n// Heap: minimum is always at index 0 - the ", "; BST: minimum is wherever the leftmost node happens to be."],
    answer: 'root',
    tiles: ['root', 'leaf', 'top', 'head'],
  },
  {
    type: 'theory',
    title: 'Real-World Applications - Dijkstra, Schedulers, and Top-K Problems 🌍',
    text: "Heaps and priority queues power several genuinely important real-world systems and a whole family of classic interview problems.\n\nDijkstra's shortest-path algorithm - the canonical heap application:\n  Dijkstra's algorithm repeatedly needs to process whichever UNVISITED node currently has the\n  SMALLEST known distance from the start - exactly a min-heap's specialty. Using a heap instead\n  of scanning every node each time turns the naive O(V²) algorithm into O((V + E) log V) - a\n  dramatic improvement for large graphs.\n\nOS task schedulers and job queues:\n  Operating systems and job-processing systems that need to run the HIGHEST-priority pending\n  task next (rather than strictly FIFO, as the plain Queue from two lessons ago provides) are\n  built directly on a priority queue - exactly the data structure delivered in this lesson.\n\nHuffman coding - closing the loop from the Binary Trees lesson:\n  Huffman compression (briefly mentioned as a binary tree application) actually BUILDS that tree\n  using a min-heap internally: repeatedly extract the two LEAST frequent nodes, combine them\n  into a new node, and insert the combination back into the heap - repeating until one node\n  remains. The heap is what makes \"always combine the two smallest\" efficient at every step.\n\nTop-K problems - a classic interview pattern:\n  \"Find the K largest elements in a stream\" can be solved by maintaining a MIN-heap of size K:\n  for each new element, if it is larger than the heap's minimum (its smallest of the current\n  top-K), extract that minimum and insert the new element instead. This keeps the heap holding\n  exactly the K largest values seen so far, in O(log K) per element - far better than re-sorting\n  everything on every new arrival.\n\nMedian maintenance - two heaps, working together:\n  Tracking the running MEDIAN of a stream of numbers efficiently uses TWO heaps: a max-heap for\n  the smaller HALF of values seen so far, and a min-heap for the larger half - the median is\n  then always derivable from the two roots in O(1), with O(log n) insertion to keep the two\n  halves balanced in size.",
    bullets: [
      "🗺️ Dijkstra's shortest path: a min-heap picks the next-closest unvisited node - turns O(V²) into O((V+E) log V)",
      '🖥️ OS schedulers and job queues: run the highest-priority task next, not strictly FIFO - a priority queue, in production',
      '🌳 Huffman coding: repeatedly combines the two least-frequent nodes via a min-heap - closes the loop from Binary Trees',
      '🔝 Top-K and running-median problems: a size-K heap, or two heaps working together, are classic, efficient solutions',
    ],
    tip: "The Top-K pattern (\"maintain a heap of size K, swap out the worst element whenever a better one arrives\") is one of the highest-value, most reusable techniques from this entire lesson for technical interviews - it appears, with only minor variations, in problems about K largest/smallest elements, K most frequent items, K closest points, and many more. Recognizing \"I only need to track the best K things seen so far, not sort everything\" as the signal to reach for a bounded-size heap, rather than a full sort, is a skill that pays off across a remarkably wide range of problems.",
  },
  {
    type: 'theory',
    title: 'Heap Variants and a Practical JavaScript Note 🔬',
    text: "The binary heap covered in this lesson (each node has up to 2 children) is the most common variant, but it is worth knowing a few others exist, along with one important practical gap in JavaScript itself.\n\nd-ary heaps - more than 2 children per node:\n  A d-ary heap allows each node up to d children instead of 2, making the tree SHALLOWER (height\n  roughly log_d(n) instead of log_2(n)) - this speeds up operations that need to walk UP the\n  tree (like bubble-up) but slows down operations that need to check ALL children at a node\n  (bubble-down now compares against up to d children instead of 2). A genuine trade-off, tuned\n  for specific workloads where insertions vastly outnumber extractions, or vice versa.\n\nFibonacci heaps - optimized for a specific advanced operation:\n  Used in some advanced graph algorithm implementations (faster theoretical versions of\n  Dijkstra's and Prim's algorithms), Fibonacci heaps offer amortized O(1) \"decrease the priority\n  of an existing item\" - a more complex structure, rarely implemented from scratch in practice,\n  but worth recognizing by name if you encounter it in algorithm literature.\n\nThe practical gap - JavaScript has NO built-in heap or priority queue:\n  Unlike Python (which has the built-in heapq module) or Java (which has java.util.PriorityQueue\n  ready to use), JavaScript provides NEITHER a heap NOR a priority queue as a language or\n  standard-library built-in. Every implementation in this lesson - bubble-up, bubble-down,\n  heapify - is exactly the code you would actually need to write (or find in a small library)\n  to get this functionality in a real JavaScript project.\n\nWhy this matters when working in JS specifically:\n  If you reach for \"I need a priority queue\" in a JavaScript codebase, recognize that you are\n  either writing the MinHeap/PriorityQueue class from this lesson yourself, or pulling in a\n  small npm package that does exactly that internally - there is no shortcut via a built-in type.",
    bullets: [
      '🔬 d-ary heaps: more than 2 children per node - shallower tree, faster bubble-up, slower bubble-down',
      '🌀 Fibonacci heaps: amortized O(1) priority decrease - used in advanced Dijkstra/Prim implementations',
      '⚠️ JavaScript has NO built-in heap or priority queue - unlike Python\'s heapq or Java\'s PriorityQueue',
      '🛠️ In real JS projects, you write this lesson\'s MinHeap/PriorityQueue class yourself, or use a small library',
    ],
    tip: "The absence of a built-in heap in JavaScript is a genuinely useful piece of practical knowledge, not just trivia - it explains why you will see hand-rolled heap implementations (often nearly identical to the code in this lesson) scattered across real-world JavaScript codebases and competitive programming solutions far more often than in languages with a built-in priority queue. Knowing the bubble-up/bubble-down algorithms cold, as covered in this lesson, means you can always implement exactly what you need from scratch in a few dozen lines, without depending on an external package for something this fundamental.",
  },
  {
    type: 'complete',
    title: 'Lesson Complete! 🎉',
    text: "Fantastic - you've mastered Heaps and Priority Queues at full depth!\n\n✅ What is a heap - a complete binary tree plus the heap property (parent ≤ children for min-heap, ≥ for max-heap); unlike a BST, makes no promise about siblings or left vs right - only that the min/max sits at the root\n✅ Array representation - a heap needs no pointers because it is always complete; leftChild(i)=2i+1, rightChild(i)=2i+2, parent(i)=floor((i-1)/2)\n✅ 2 - the multiplier in the child-index formulas, reflecting that each tree level holds twice as many nodes as the one above it\n✅ Insertion (bubble-up) - push to the end, then repeatedly swap upward with the parent until the heap property holds; O(log n), bounded by the tree's height\n✅ parent - the single reference point bubble-up compares against at each step; never needs to check a sibling\n✅ Extraction (bubble-down) - swap the root with the last element, shrink, then repeatedly swap downward with the SMALLER child until restored; O(log n)\n✅ children - bubble-down must check BOTH of them at every step and swap with the smaller one; picking the wrong one is a classic bug\n✅ Priority queue - peek() O(1) (the root is guaranteed the min), enqueue()/dequeue() O(log n) (bubble-up/bubble-down) - the real implementation the Queues lesson previewed\n✅ Heapify - build a heap from an existing array in O(n) total (not O(n log n)) by bubbling down from the last non-leaf node backward to the root\n✅ leaf - every leaf is trivially a valid size-1 heap needing no work; heapify skips them and starts just above\n✅ Heap Sort - heapify into a max-heap (O(n)), then repeatedly extract the max to the end (O(n log n) total); guaranteed O(n log n) in every case, unlike Quicksort's O(n²) worst case\n✅ Heap vs BST - heap: O(1) min/max, automatically balanced via its array shape, but O(n) arbitrary search; BST: O(log n) min/max and search, but needs self-balancing (next lesson) to guarantee that height\n✅ root - where a heap's minimum/maximum always lives, in O(1); a BST must walk toward one side to find the same answer\n✅ Real-world uses - Dijkstra's shortest path (min-heap picks the next-closest node), OS schedulers, Huffman coding (closing the loop from Binary Trees), Top-K problems (bounded-size heap), running-median (two heaps)\n✅ Heap variants and JS - d-ary heaps (shallower, faster bubble-up), Fibonacci heaps (O(1) amortized priority decrease); JavaScript has no built-in heap/priority queue - you implement this lesson's code yourself, or use a small library",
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
    : '#ea580c';

  return (
    <div style={{
      background: '#1a0f00', borderRadius: 14, padding: '1.25rem 1.5rem',
      marginBottom: '1.5rem', fontFamily: "'Fira Code','Courier New',monospace",
      fontSize: '0.88rem', lineHeight: 1.8,
      boxShadow: '0 4px 20px rgba(0,0,0,0.2)', whiteSpace: 'pre-wrap',
    }}>
      {parts.map((part, i) => {
        if (i === parts.length - 1) {
          return <span key={i} style={{ color: '#ffedd5' }}>{part}</span>;
        }
        return (
          <span key={i}>
            <span style={{ color: '#ffedd5' }}>{part}</span>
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

export default function DSHeapsLessonPage() {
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

  const accentColor  = '#ea580c';
  const accentDark   = '#c2410c';
  const accentLight  = '#fff7ed';
  const accentBorder = '#fed7aa';

  return (
    <div style={{ minHeight: '100vh', background: '#fff7ed', fontFamily: "'Plus Jakarta Sans',sans-serif", display: 'flex', flexDirection: 'column' }}>

      <header style={{
        background: '#fff', borderBottom: '1px solid #e5e7eb',
        padding: '0.7rem 1.2rem', display: 'flex', alignItems: 'center', gap: '0.9rem',
        position: 'sticky', top: 0, zIndex: 10, boxShadow: '0 1px 4px rgba(0,0,0,0.06)',
      }}>
        <Link to="/courses/cs/data-structures" style={{ color: accentDark, fontWeight: 700, textDecoration: 'none', fontSize: '1.2rem', lineHeight: 1, flexShrink: 0 }}>✕</Link>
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
            <p style={{ margin: 0, fontSize: '0.88rem', color: '#7c2d12', lineHeight: 1.65 }}>{slide.tip}</p>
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
                    boxShadow: isSelected ? `0 0 0 3px rgba(234,88,12,0.18)` : '0 2px 4px rgba(0,0,0,0.06)',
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
              boxShadow: `0 4px 0 #9a3412, 0 6px 20px rgba(234,88,12,0.35)`,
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
                ? `0 4px 0 #9a3412,0 6px 20px rgba(234,88,12,0.35)`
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
              padding: '1rem 1.2rem', fontSize: '0.87rem', color: '#7c2d12',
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
              onClick={() => navigate('/courses/cs/data-structures')}
            >
              Back to Data Structures 🎉
            </button>
          </div>
        )}

      </main>
    </div>
  );
}
