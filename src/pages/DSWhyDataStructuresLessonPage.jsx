import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

const MAX_HEARTS = 5;

const SLIDES = [
  {
    type: 'theory',
    title: 'What Is a Data Structure? 📦',
    text: 'A data structure is an organized way of storing, arranging, and accessing data in a computer\'s memory. It defines not just WHAT data is stored, but HOW it is laid out and WHICH operations are efficient. Every program you have ever written uses data structures - even if you only used arrays and objects.\n\nTwo fundamental aspects of any data structure:\n  1. ORGANIZATION - how values are arranged in memory (contiguous, linked, hierarchical, key-value)\n  2. OPERATIONS - which operations are supported and at what cost (access, insert, delete, search, sort)\n\nCore data structures in computer science:\n  ┌──────────────┬────────────────────────────────────────────────────┐\n  │ Data Struct  │ Core idea                                          │\n  ├──────────────┼────────────────────────────────────────────────────┤\n  │ Array        │ Contiguous block; items accessed by integer index   │\n  │ Linked List  │ Chain of nodes; each node holds value + next-pointer│\n  │ Stack        │ Last In First Out (LIFO); push / pop at one end     │\n  │ Queue        │ First In First Out (FIFO); enqueue / dequeue        │\n  │ Hash Table   │ Key → hash function → bucket; O(1) average lookup   │\n  │ Tree         │ Hierarchical; nodes with parent/children            │\n  │ Heap         │ Complete binary tree; root is always min (or max)   │\n  │ Graph        │ Set of vertices connected by edges                  │\n  │ Trie         │ Prefix tree; each path from root spells a string    │\n  └──────────────┴────────────────────────────────────────────────────┘\n\nThe distinction between a data structure and an Abstract Data Type (ADT):\n  ADT = the INTERFACE (what you can do)\n  Data structure = the IMPLEMENTATION (how it is done)\n\n  Example:\n    List ADT - supports: add(item), get(i), remove(i), size()\n    Implementation A: Array (contiguous memory; O(1) get, O(n) insert)\n    Implementation B: Linked List (pointer chain; O(n) get, O(1) insert at head)\n\n  The calling code only knows the List interface. Swapping implementations changes performance characteristics without changing the calling code - this is one of the most powerful ideas in software engineering.\n\nWhy they matter more than you think:\n  In small programs (< 1000 items), data structure choice rarely matters visibly.\n  In production systems (millions of items, millions of requests/second), the wrong data structure\n  can make a feature 10,000 times slower - or simply impossible to scale.',
    bullets: [
      '📦 Data structure = organized way of storing data + defined set of efficient operations on that data',
      '🔄 Two aspects: ORGANIZATION (how values sit in memory) + OPERATIONS (access/insert/delete costs)',
      '🎭 ADT vs implementation: List ADT can be backed by Array or LinkedList - different performance, same interface',
      '⚡ In production: wrong data structure = 10,000× slower; right data structure = feature that scales',
    ],
    tip: 'The phrase "data structures and algorithms" groups two inseparable ideas. Data structures are the containers; algorithms are the procedures that operate on those containers. Binary search only works because the array is sorted (a data structure property). BFS only works because it uses a queue (a data structure choice). Dijkstra\'s shortest-path algorithm only works efficiently because it uses a min-heap (a data structure choice). You cannot truly understand algorithms without understanding data structures, and vice versa. This course builds the foundation for both.',
  },
  {
    type: 'theory',
    title: 'The Performance Gap - Why Structure Choice Is Everything ⚡',
    text: 'Consider this concrete scenario: you are building the backend for a social platform with 50 million users. A user wants to log in. You need to find their account by email address. How you store users determines everything.\n\nOption A - Unsorted array (naive approach):\n  const users = [user1, user2, user3, ..., user50000000];\n\n  function findByEmail(email) {\n      for (let i = 0; i < users.length; i++) {\n          if (users[i].email === email) return users[i];\n      }\n      return null;\n  }\n  // Worst case: compare against ALL 50,000,000 users\n  // Average case: compare against 25,000,000 users\n  // Time: O(n) - 50 million operations per login\n  // At 1 billion comparisons/sec → 50ms per login\n  // With 100,000 simultaneous logins → system melts\n\nOption B - Sorted array + binary search:\n  const sortedUsers = [...users].sort((a,b) => a.email.localeCompare(b.email));\n\n  function findByEmail(email) {\n      let lo = 0, hi = sortedUsers.length - 1;\n      while (lo <= hi) {\n          const mid = (lo + hi) >> 1;\n          const cmp = sortedUsers[mid].email.localeCompare(email);\n          if (cmp === 0) return sortedUsers[mid];\n          if (cmp < 0)   lo = mid + 1;\n          else           hi = mid - 1;\n      }\n      return null;\n  }\n  // Each step halves the search space\n  // log₂(50,000,000) ≈ 26 comparisons maximum\n  // Time: O(log n) - 26 operations per login\n  // But: insertion requires O(n) to keep sorted\n\nOption C - Hash Map (production choice):\n  const usersByEmail = new Map();\n  users.forEach(u => usersByEmail.set(u.email, u));\n\n  function findByEmail(email) {\n      return usersByEmail.get(email) ?? null;\n  }\n  // Hash function converts email → bucket index → direct access\n  // Average case: 1 operation per login\n  // Time: O(1) average\n  // Insertion: O(1) average\n  // This is how real authentication systems work\n\nThe performance numbers (50 million users):\n  ┌─────────────────┬──────────────┬─────────────┬─────────────────┐\n  │ Structure       │ Find by email│ Insert user │ Delete user     │\n  ├─────────────────┼──────────────┼─────────────┼─────────────────┤\n  │ Unsorted array  │ O(n) = 50M   │ O(1) append │ O(n) = 50M      │\n  │ Sorted array    │ O(log n) = 26│ O(n) = 50M  │ O(n) = 50M      │\n  │ Hash Map        │ O(1) = 1     │ O(1) = 1    │ O(1) = 1        │\n  └─────────────────┴──────────────┴─────────────┴─────────────────┘\n\nPerformance gap:\n  Unsorted array vs Hash Map for find: 50,000,000 / 1 = 50 MILLION times slower\n  The same data, the same task - 50 million times difference based on structure alone.',
    bullets: [
      '🐌 Naive array find: O(n) = 50 million comparisons to find 1 user among 50M',
      '🔍 Binary search: O(log n) = 26 comparisons - but requires sorted array and O(n) insertion',
      '⚡ Hash Map: O(1) = 1 operation for find AND insert AND delete - production standard',
      '📊 Gap: 50,000,000× difference between worst (unsorted array) and best (hash map) for this task',
    ],
    tip: 'The login example above is not hypothetical. Instagram, Twitter, and every large-scale web application uses hash-based lookups (or indexed database queries, which implement hash or B-tree indexes internally) for user authentication. The naive array scan would make a system with 50M users completely unusable under any real load. The right data structure is not a micro-optimization - it is the difference between a system that works and one that doesn\'t. Senior engineers think about data structure choice before writing a single line of logic.',
  },
  {
    type: 'theory',
    title: 'Big-O Notation - Measuring Algorithm Efficiency 📈',
    text: 'Big-O notation describes how an algorithm\'s running time (or space usage) grows as the input size n grows. It gives us a language to compare data structure operations regardless of hardware speed.\n\nThe key complexity classes, from fastest to slowest:\n\n  O(1) - CONSTANT TIME\n    Time does not depend on input size at all.\n    Examples: array[i], Map.get(key), stack.push(x), stack.pop()\n    "No matter if array has 10 or 10 billion items, arr[500] takes the same time."\n\n  O(log n) - LOGARITHMIC TIME\n    Each step halves the remaining search space.\n    Examples: binary search on sorted array, BST operations (balanced), heap insert\n    Growth: n=1000 → 10 steps; n=1,000,000 → 20 steps; n=1,000,000,000 → 30 steps\n    "Doubling the input adds only 1 operation."\n\n  O(n) - LINEAR TIME\n    Must visit each item once.\n    Examples: array scan, linked list traversal, unsorted search\n    Growth: n=1000 → 1000 steps; n=1,000,000 → 1,000,000 steps\n    "Doubling the input doubles the work."\n\n  O(n log n) - LINEARITHMIC TIME\n    Divide-and-conquer applied to n items.\n    Examples: merge sort, heap sort, quicksort (average)\n    Growth: n=1000 → 10,000 steps; n=1,000,000 → 20,000,000 steps\n    "The best we can do for comparison-based sorting."\n\n  O(n²) - QUADRATIC TIME\n    Nested loops over input.\n    Examples: bubble sort, insertion sort, naive duplicate detection\n    Growth: n=1000 → 1,000,000 steps; n=10,000 → 100,000,000 steps\n    "Doubling input → 4x the work. Very quickly unusable for large inputs."\n\n  O(2ⁿ) - EXPONENTIAL TIME\n    Brute-force enumeration of all subsets.\n    Examples: brute-force knapsack, brute-force travelling salesman\n    Growth: n=20 → 1,048,576 steps; n=50 → 1,125,899,906,842,624 steps\n    "Impractical beyond tiny inputs without clever algorithms."\n\nVisual growth comparison (operations at different n values):\n  ┌──────────────┬────────────┬─────────────┬──────────────────────┐\n  │ Complexity   │  n = 100   │  n = 10,000 │  n = 1,000,000       │\n  ├──────────────┼────────────┼─────────────┼──────────────────────┤\n  │ O(1)         │ 1          │ 1           │ 1                    │\n  │ O(log n)     │ 7          │ 13          │ 20                   │\n  │ O(n)         │ 100        │ 10,000      │ 1,000,000            │\n  │ O(n log n)   │ 700        │ 130,000     │ 20,000,000           │\n  │ O(n²)        │ 10,000     │ 100,000,000 │ 10¹²                 │\n  │ O(2ⁿ)        │ 10³⁰       │ ∞           │ ∞                    │\n  └──────────────┴────────────┴─────────────┴──────────────────────┘\n\nImportant nuances:\n  • Big-O ignores constants: O(2n) = O(n); O(100) = O(1)\n  • Big-O is worst-case by default (unless noted as average or amortized)\n  • O(n²) might beat O(n log n) for tiny n due to smaller constants\n  • Memory (space complexity) also uses Big-O: O(n) space = linear extra memory',
    bullets: [
      '📈 Big-O: describes growth rate of time/space as input n grows; ignores constants and lower-order terms',
      '⚡ O(1) constant; O(log n) halves space each step; O(n) linear; O(n²) nested loops; O(2ⁿ) exponential',
      '🔢 At n=1M: O(1)=1 op, O(log n)=20 ops, O(n)=1M ops, O(n²)=10¹² ops - massive real-world gap',
      '🎯 Rule of thumb: O(n²) is fine up to ~10K items; O(n) up to ~100M; O(log n) and O(1) scale infinitely',
    ],
    tip: 'Big-O is about HOW algorithms scale, not HOW FAST they are. An O(n) algorithm with a constant of 1 nanosecond per operation on 1 billion items takes 1 second. An O(1) algorithm with a constant of 10 milliseconds is faster for any input. In practice, constants matter at small n - which is why simple O(n²) insertion sort outperforms O(n log n) merge sort for arrays smaller than ~50 elements (insertion sort has excellent cache locality and tiny per-element overhead). Always understand both the Big-O complexity AND the constant factor for your specific use case.',
  },
  {
    type: 'theory',
    title: 'Arrays - The Most Fundamental Data Structure 📊',
    text: 'Arrays are the bedrock of all other data structures. Nearly every other structure (heaps, hash tables, stacks implemented with arrays, dynamic lists) ultimately uses an array at its core. Understanding arrays deeply - especially their memory layout - is essential.\n\nHow arrays work in memory:\n  An array is a contiguous block of memory. If each element takes 8 bytes (a 64-bit number):\n    arr[0] → address 1000\n    arr[1] → address 1008\n    arr[2] → address 1016\n    arr[i] → address 1000 + (i × 8)\n\n  This formula is evaluated in ONE instruction by the CPU - regardless of array size.\n  This is why arr[0] and arr[99999999] take identical time: O(1).\n\nArray operation complexities:\n  ┌───────────────────────────────┬──────────────────────────────────────────┐\n  │ Operation                     │ Complexity & Reason                      │\n  ├───────────────────────────────┼──────────────────────────────────────────┤\n  │ Access arr[i]                 │ O(1) - address = base + i * elementSize  │\n  │ Update arr[i] = value         │ O(1) - same address calculation          │\n  │ Search (unsorted)             │ O(n) - must check each element           │\n  │ Search (sorted, binary)       │ O(log n) - halve search space each step  │\n  │ Insert at end (push)          │ O(1) amortized - append at next slot     │\n  │ Insert at beginning/middle    │ O(n) - must shift all elements right     │\n  │ Delete at end (pop)           │ O(1) - just decrement length             │\n  │ Delete at beginning/middle    │ O(n) - must shift all elements left      │\n  └───────────────────────────────┴──────────────────────────────────────────┘\n\nDynamic arrays (JavaScript Arrays, Python lists, Java ArrayList):\n  Static arrays have a fixed size. Dynamic arrays grow automatically:\n  1. Start with capacity 4\n  2. When full, allocate a new array of capacity 8 (2×), copy all elements\n  3. When full again, allocate capacity 16, copy all elements\n  4. ...\n\n  The doubling strategy means copies happen at sizes 4, 8, 16, 32, 64, ...\n  Total copy operations for n elements: n/2 + n/4 + n/8 + ... ≤ n\n  So n insertions cost at most 2n copies total → O(1) amortized per push.\n\nCache locality - the hidden performance advantage:\n  CPUs fetch memory in "cache lines" of 64 bytes at once.\n  When you access arr[0], the CPU also loads arr[1]...arr[7] into L1 cache.\n  Subsequent accesses to arr[1], arr[2], etc. are nearly free (cache hit).\n  This is "spatial locality" - why arrays often outperform linked lists in practice\n  even when Big-O says they should be equal.\n\nWhen to use arrays:\n  ✅ Random access by integer index required (O(1))\n  ✅ Data is iterated sequentially (cache-friendly)\n  ✅ Size is known in advance (static) or grows mainly at the end\n  ✅ Memory efficiency matters (no per-element overhead)\n  ❌ Frequent inserts/deletes at arbitrary positions (O(n) shifts)\n  ❌ Very frequent search on unsorted data (O(n) per search)',
    bullets: [
      '📍 O(1) indexed access: address = base + i × elementSize - ONE CPU instruction regardless of array size',
      '⬅️ O(n) insert at front/middle: must shift ALL subsequent elements - costly for large arrays',
      '🔄 Dynamic array doubling: amortizes O(n) copy cost; n pushes cost O(n) total → O(1) amortized each',
      '🚀 Cache locality: accessing arr[0] loads arr[0..7] into L1 cache; sequential access = nearly free',
    ],
    tip: 'The amortized O(1) push analysis is a classic result. People see a dynamic array double (O(n) copy) and assume push is O(n). But those expensive copies become rarer exponentially - copy 4 at size 4, copy 8 at size 8, copy 16 at size 16. If you push 1024 elements, the total copies are 512+256+128+64+32+16+8+4+2+1 = 1023 ≈ n. So n pushes cost n copies total, which is O(1) amortized per push. JavaScript\'s V8 engine, Python\'s CPython, and Java\'s JVM all use this strategy for their native array/list types.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'The Array method __________ adds one or more elements to the END of an array and returns the new length. It runs in O(1) amortized time - the underlying dynamic array grows by doubling capacity when full. __________ is the primary way to build up an array dynamically without knowing its final size in advance.',
    codeParts: ['// Building data structures dynamically with __________:\n\n// Stack implementation backed by an array:\nclass Stack {\n    #items = [];\n\n    push(value) {\n        this.#items.', '(value);   // O(1) amortized - add to end\n    }\n    pop() {\n        if (this.isEmpty()) throw new Error("Stack underflow");\n        return this.#items.pop();         // O(1) - remove from end\n    }\n    peek()    { return this.#items.at(-1); }  // O(1) - view top without removing\n    isEmpty() { return this.#items.length === 0; }\n    size()    { return this.#items.length; }\n}\n\n// Dynamic array growth demo:\nfunction buildHistogram(data) {\n    const buckets = [];  // starts empty, capacity 0\n    for (const value of data) {\n        const bucket = Math.floor(value / 10);\n        while (buckets.length <= bucket) {\n            buckets.', '(0);   // expand until bucket index exists\n        }\n        buckets[bucket]++;\n    }\n    return buckets;\n}\n\n// Collecting results into an array:\nfunction filterAndCollect(items, predicate) {\n    const result = [];\n    for (const item of items) {\n        if (predicate(item)) {\n            result.', '(item);  // O(1) amortized - no shifting needed vs unshift\n        }\n    }\n    return result;\n    // Note: result.unshift(item) would be O(n) per call - shifts ALL existing elements\n}\n\n// Amortized analysis: push 8 items into empty array (starts at capacity 4)\n//   push item 1: fits (capacity 4, size 1)   - 1 op\n//   push item 2: fits (capacity 4, size 2)   - 1 op\n//   push item 3: fits (capacity 4, size 3)   - 1 op\n//   push item 4: fits (capacity 4, size 4)   - 1 op\n//   push item 5: FULL → double to 8, copy 4 - 5 ops (1 push + 4 copies)\n//   push item 6: fits (capacity 8, size 6)   - 1 op\n//   push item 7: fits (capacity 8, size 7)   - 1 op\n//   push item 8: fits (capacity 8, size 8)   - 1 op\n//   Total: 12 ops for 8 items = 1.5 ops per item = O(1) amortized'],
    answer: 'push',
    tiles: ['push', 'unshift', 'concat', 'append'],
  },
  {
    type: 'theory',
    title: 'Linked Lists - When Arrays Fall Short 🔗',
    text: 'A linked list stores elements as individual nodes scattered anywhere in memory. Each node holds a value and a pointer to the next node. Unlike arrays, there is no address formula - to reach element at index i, you must follow i pointers from the head.\n\nNode structure:\n  class Node {\n      constructor(value) {\n          this.value = value;\n          this.next  = null;  // pointer to next node (null = end of list)\n      }\n  }\n  // Doubly linked: also has this.prev = null\n\nLinked list operation complexities:\n  ┌───────────────────────────────┬────────────────────────────────────────────┐\n  │ Operation                     │ Complexity & Reason                        │\n  ├───────────────────────────────┼────────────────────────────────────────────┤\n  │ Access head (first element)   │ O(1) - direct reference                    │\n  │ Access tail (last element)    │ O(1) - with tail pointer maintained        │\n  │ Access by index i             │ O(n) - must follow i.next pointers         │\n  │ Search by value               │ O(n) - must traverse the whole list        │\n  │ Insert at head                │ O(1) - new node.next = head; head = new    │\n  │ Insert at tail (with tail ptr)│ O(1) - tail.next = new; tail = new        │\n  │ Insert after a given node     │ O(1) - just update two pointers            │\n  │ Delete head                   │ O(1) - head = head.next                    │\n  │ Delete by value (search first)│ O(n) - O(n) search + O(1) pointer update  │\n  └───────────────────────────────┴────────────────────────────────────────────┘\n\nSingly vs Doubly linked:\n  SINGLY: each node has only `next`\n    + Uses less memory (one pointer per node)\n    − Cannot traverse backwards\n    − Deleting a node requires tracking the previous node\n\n  DOUBLY: each node has `next` AND `prev`\n    + Can traverse in both directions\n    + O(1) delete given a reference to the node itself\n    − 2× pointer memory per node\n    Used in: LRU cache (doubly linked list + hash map), browser DOM childNodes\n\nThe critical distinction from arrays:\n  // ARRAY - insert at front: O(n)\n  function insertFront_Array(arr, value) {\n      // Must shift EVERY existing element one position right:\n      arr.unshift(value);  // [x, a, b, c] → [x, a, b, c] takes n-1 moves for n elements\n  }\n\n  // LINKED LIST - insert at front: O(1)\n  function insertFront_LL(list, value) {\n      const node = new Node(value);\n      node.next  = list.head;  // new node points to old head\n      list.head  = node;       // head updated to new node\n      // 2 pointer assignments - ZERO elements moved\n  }\n\nWhen to use linked lists over arrays:\n  ✅ Very frequent insertions/deletions at the front (O(1) vs O(n) for array)\n  ✅ Implementing stacks, queues, and deques where insert/delete at ends is all you need\n  ✅ Size is unknown and grows/shrinks frequently from middle\n  ❌ Need O(1) random access by index\n  ❌ Cache-sensitive code (linked list = pointer chasing = cache misses)\n\nReal uses:\n  • Queue implementation (O(1) enqueue at tail, O(1) dequeue at head)\n  • JavaScript\'s prototype chain (each object links to its prototype)\n  • LRU cache eviction policy (doubly linked + hash map)\n  • Undo/redo history (doubly linked list of states)',
    bullets: [
      '🔗 Linked list: scattered nodes; each holds value + next pointer; no address formula → O(n) random access',
      '⚡ O(1) insert at head: two pointer assignments; ZERO elements moved - vs O(n) array unshift',
      '↕️ Doubly linked: adds prev pointer; enables O(1) delete given a node reference; used in LRU cache',
      '🚨 Cache unfriendly: pointer chasing = cache misses; arrays with O(n) ops often FASTER in practice for small n',
    ],
    tip: 'In modern hardware benchmarks, a linked list often loses to an array even for operations where Big-O says they should be equal. The reason: cache misses. When you access a node in a linked list, the CPU fetches that node - but the next node is somewhere else in memory (not in the cache line just fetched). Each step causes a cache miss and a new memory fetch. A sequential array scan, by contrast, causes a cache miss every 64 bytes but pre-fetches ahead. For n < 1000, arrays almost always win in practice. Linked lists shine specifically when you have a reference TO a node already (O(1) insert/delete at that exact point) - not when you need to search first.',
  },
  {
    type: 'theory',
    title: 'Stacks - Last In, First Out 📚',
    text: 'A stack is a linear data structure that follows the Last In, First Out (LIFO) principle. The last element pushed onto the stack is the first to be removed. Think of a physical stack of plates: you always add and remove from the top.\n\nThe three essential operations (all O(1)):\n  push(item):  add item to the top\n  pop():       remove and return the top item\n  peek()/top(): return the top item without removing it\n\nStack implementation with array (cleanest approach):\n  class Stack {\n      #items = [];\n\n      push(item)  { this.#items.push(item); }\n      pop()       { return this.#items.pop(); }\n      peek()      { return this.#items.at(-1); }\n      isEmpty()   { return this.#items.length === 0; }\n      size()      { return this.#items.length; }\n      clear()     { this.#items = []; }\n  }\n\nReal-world applications of stacks:\n\n  1. THE CALL STACK - how every function call works:\n     function c() { return 1; }\n     function b() { return c() + 1; }\n     function a() { return b() + 1; }\n     a();\n     // Call stack grows:\n     //   [a] → [a, b] → [a, b, c] → [a, b] → [a] → []\n     // Each frame stores local variables + return address\n     // Stack overflow = too many nested calls; call stack runs out of space\n\n  2. BALANCED PARENTHESES CHECK - O(n) solution:\n     function isBalanced(str) {\n         const stack = [];\n         const close = { ")":"(", "]":"[", "}":"{" };\n         for (const ch of str) {\n             if ("([{".includes(ch)) { stack.push(ch); }\n             else if (")]}" .includes(ch)) {\n                 if (stack.pop() !== close[ch]) return false;\n             }\n         }\n         return stack.length === 0;\n     }\n     // "{[()]}" → balanced ✅\n     // "{[(])}" → unbalanced ❌\n\n  3. UNDO / REDO SYSTEM:\n     class Editor {\n         #undoStack = [];\n         #redoStack = [];\n         perform(action) { action.execute(); this.#undoStack.push(action); this.#redoStack = []; }\n         undo()          { if (!this.#undoStack.length) return; const a = this.#undoStack.pop(); a.undo(); this.#redoStack.push(a); }\n         redo()          { if (!this.#redoStack.length) return; const a = this.#redoStack.pop(); a.execute(); this.#undoStack.push(a); }\n     }\n\n  4. DEPTH-FIRST SEARCH (DFS) - graph/tree traversal:\n     function dfs(graph, start) {\n         const stack   = [start];\n         const visited = new Set();\n         while (stack.length) {\n             const node = stack.pop();  // LIFO - goes deep before wide\n             if (visited.has(node)) continue;\n             visited.add(node);\n             for (const neighbor of graph[node]) stack.push(neighbor);\n         }\n     }\n\n  5. BROWSER HISTORY (back button):\n     // Forward stack / Back stack\n     // Each navigation pushes to back stack; back pops from back stack + pushes to forward stack',
    bullets: [
      '📚 LIFO: last pushed = first popped; all operations O(1): push, pop, peek, isEmpty',
      '🖥️  Call stack: every function call pushes a frame; return pops it; stack overflow = recursion too deep',
      '🔧 Balanced parens: push opener; on closer, pop and verify match; empty at end = balanced - O(n)',
      '↩️  Undo/redo: two stacks; perform pushes to undo stack; undo pops from undo and pushes to redo',
    ],
    tip: 'The call stack is the most important stack you interact with daily as a programmer. Every time you call a function, the runtime pushes a new "stack frame" containing: the function\'s local variables, its parameters, and the return address (where to jump back when the function returns). The stack frame is popped when the function returns. This is why recursive functions can cause "stack overflow" - each recursive call adds a frame without any being popped until the base case. Most environments limit the call stack to a few thousand frames. Tail-call optimization (TCO), supported in some environments, reuses the current frame for a tail-recursive call, enabling unlimited recursion depth.',
  },
  {
    type: 'theory',
    title: 'Queues - First In, First Out 🚶',
    text: 'A queue follows First In, First Out (FIFO) - the first element added is the first to be removed. Think of a line at a coffee shop: customers are served in the order they arrive.\n\nCore operations (all O(1)):\n  enqueue(item): add item to the BACK (tail)\n  dequeue():     remove and return item from the FRONT (head)\n  peek()/front():return front item without removing\n  isEmpty(), size()\n\nWhy arrays alone make a BAD queue:\n  const queue = [];\n  queue.push("a");     // enqueue - O(1)    ✅\n  queue.shift();       // dequeue - O(n)!!  ❌ shifts ALL remaining elements\n\nProper queue implementation using two "pointers" into an array:\n  class Queue {\n      #items = [];\n      #head  = 0;  // index of the front item\n\n      enqueue(item) { this.#items.push(item); }           // O(1)\n      dequeue() {\n          if (this.isEmpty()) throw new Error("Queue empty");\n          const item = this.#items[this.#head];\n          this.#head++;\n          // Periodically trim the dead front portion to reclaim memory:\n          if (this.#head > 50 && this.#head > this.#items.length / 2) {\n              this.#items = this.#items.slice(this.#head);\n              this.#head  = 0;\n          }\n          return item;\n      }\n      peek()    { return this.#items[this.#head]; }\n      isEmpty() { return this.#head >= this.#items.length; }\n      size()    { return this.#items.length - this.#head; }\n  }\n  // Or use a doubly linked list: O(1) enqueue at tail, O(1) dequeue at head\n\nReal-world applications:\n\n  1. BREADTH-FIRST SEARCH (BFS) - shortest path in unweighted graph:\n     function bfs(graph, start) {\n         const queue   = new Queue();\n         const visited = new Set([start]);\n         queue.enqueue(start);\n         while (!queue.isEmpty()) {\n             const node = queue.dequeue();    // FIFO - processes layer by layer\n             for (const neighbor of graph[node]) {\n                 if (!visited.has(neighbor)) {\n                     visited.add(neighbor);\n                     queue.enqueue(neighbor); // explore neighbors LATER (not immediately)\n                 }\n             }\n         }\n     }\n     // BFS with queue → shortest path; DFS with stack → depth-first path\n\n  2. OS PROCESS / CPU SCHEDULING:\n     // Round-robin scheduling: each process gets a time slice;\n     // after its slice, it is re-queued at the back\n     // FIFO scheduling: first submitted process runs first\n\n  3. NODE.JS EVENT LOOP:\n     // JavaScript is single-threaded; async callbacks go into the task queue;\n     // event loop dequeues one task per tick and runs it synchronously\n     // Microtask queue (Promises) drains before the macro-task queue (setTimeout)\n\n  4. PRINT QUEUE:\n     // Jobs submitted to a printer are printed in submission order\n\nDeque (Double-Ended Queue):\n  Supports O(1) insert/remove at BOTH ends.\n  JavaScript\'s Array with push/pop/unshift/shift is a deque but unshift is O(n).\n  A proper deque uses a doubly linked list or a circular buffer.\n  Used for: sliding window algorithms, browser back/forward history',
    bullets: [
      '🚶 FIFO: first enqueued = first dequeued; all ops O(1) with proper implementation (not array.shift)',
      '🗺️  BFS: uses queue to process nodes layer by layer; guarantees shortest path in unweighted graphs',
      '⚡ Node.js event loop: task queue (macro) + microtask queue (Promises drain first) - both are queues',
      '↔️  Deque: O(1) insert/remove at both front AND back; used in sliding window, browser history',
    ],
    tip: 'The JavaScript event loop is powered by queues. When you call setTimeout(fn, 0), fn is placed in the "macro-task queue" (also called the task queue). When you resolve a Promise, its .then() callback goes into the "microtask queue". The event loop\'s rules: (1) run the current synchronous code to completion, (2) drain the entire microtask queue, (3) take ONE task from the macro-task queue, (4) repeat from step 2. This is why Promise.resolve().then(() => console.log("B")) logs "B" before setTimeout(() => console.log("C"), 0) logs "C" even though both are "async" - Promises use the microtask queue which is drained before the macro-task queue.',
  },
  {
    type: 'theory',
    title: 'Hash Tables - The O(1) Lookup Machine #️⃣',
    text: 'Hash tables (also called hash maps, dictionaries, or associative arrays) provide O(1) average-case lookup, insertion, and deletion for key-value pairs. They are the most practically useful data structure after arrays.\n\nHow they work - three steps:\n  1. HASH FUNCTION: converts the key to an integer\n     hash("alice@test.com") → 7,392,841\n  2. MODULO: reduces hash to a valid array index\n     7,392,841 % 16 = 9  → bucket 9\n  3. STORE/RETRIEVE: put/get the value at that bucket\n     buckets[9] = { key: "alice@test.com", value: userObject }\n\nSimple hash function for strings:\n  function hash(key, bucketCount) {\n      let h = 0;\n      for (let i = 0; i < key.length; i++) {\n          h = (h * 31 + key.charCodeAt(i)) % bucketCount;\n      }\n      return h;\n  }\n  // "*31" spreads keys across buckets; prime multiplier reduces clustering\n\nCollision handling - two strategies:\n\n  CHAINING (used by most language runtimes):\n    Each bucket holds a linked list of entries.\n    If two keys hash to the same bucket, both go in the list.\n    Lookup: hash key → bucket → scan list (usually 1–2 items)\n    // Bucket 5: [("fox", 1), ("dog", 7)]  ← two keys collided here\n\n  OPEN ADDRESSING (linear probing):\n    On collision, try next slot: bucket (h+1)%n, (h+2)%n, ...\n    All entries in the array itself; better cache locality\n    Requires careful deletion (tombstone markers or rehashing)\n\nLoad factor and rehashing:\n  loadFactor = entries / buckets\n  When loadFactor > 0.75 (Java HashSet) or 0.7 (Python dict):\n    Allocate new array of 2× size\n    Rehash ALL entries into new array (O(n) operation)\n    Amortized cost: O(1) per insertion (same logic as dynamic array doubling)\n\nJavaScript Map vs Object:\n  const map = new Map();               // O(1) all operations; keys can be ANY type\n  map.set("key", value);               // set\n  map.get("key");                      // get - O(1)\n  map.has("key");                      // membership - O(1)\n  map.delete("key");                   // delete - O(1)\n  map.size;                            // count - O(1)\n\n  const obj = {};                      // keys must be strings/Symbols\n  obj["key"] = value;                  // set - O(1)\n  "key" in obj;                        // membership - O(1)\n  delete obj["key"];                   // delete - O(1)\n\n  Set - for unique values only:\n  const seen = new Set();              // no keys, just unique values\n  seen.add(42);                        // O(1)\n  seen.has(42);                        // O(1) membership - critical advantage over arrays\n  seen.delete(42);                     // O(1)\n  seen.size;                           // O(1)\n\nOperations summary:\n  ┌───────────────┬──────────────┬────────────────────────────────────┐\n  │ Operation     │ Average case │ Worst case (all keys hash to 1 bucket)│\n  ├───────────────┼──────────────┼────────────────────────────────────┤\n  │ get(key)      │ O(1)         │ O(n)                               │\n  │ set(key, val) │ O(1)         │ O(n)                               │\n  │ has(key)      │ O(1)         │ O(n)                               │\n  │ delete(key)   │ O(1)         │ O(n)                               │\n  └───────────────┴──────────────┴────────────────────────────────────┘\n  Worst case is rare and avoided by good hash functions + resizing.',
    bullets: [
      '#️⃣  Hash: key → hash function → index → O(1) bucket access; average O(1) for all CRUD operations',
      '💥 Collision: chaining (linked list per bucket) or open addressing (linear probe next slot)',
      '⚖️  Load factor: entries/buckets; rehash when > 0.7–0.75 → amortized O(1) per insert despite O(n) rehash',
      '🗺️  JavaScript: Map (any key type), Object (string/Symbol keys), Set (unique values) - all backed by hash tables',
    ],
    tip: 'Python dictionaries and JavaScript objects/Maps are both hash tables - but with important differences. Python dicts maintain insertion order (since Python 3.7). JavaScript Maps maintain insertion order. JavaScript plain objects ALSO maintain insertion order for string keys (in practice, not by spec). The "worst case O(n)" for hash tables is not just theoretical - it can be exploited as a denial-of-service attack called "HashDoS". An attacker crafts inputs that all hash to the same bucket, turning O(1) operations to O(n). Modern runtimes defend against this using randomized hash seeds (Python, Ruby, Rust) so the attacker cannot predict which keys will collide.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'The Map and Set methods __________ check whether a key (Map) or value (Set) exists in the collection in O(1) time. Unlike Array\'s .indexOf() or .includes() which scan every element in O(n), __________ uses the hash table\'s bucket lookup to answer in constant time regardless of the collection\'s size.',
    codeParts: ['// O(1) membership testing with __________:\n\n// Problem: find all duplicate values in a large array\n// Naive approach - O(n²):\nfunction findDuplicates_slow(arr) {\n    const duplicates = [];\n    for (let i = 0; i < arr.length; i++) {\n        for (let j = i + 1; j < arr.length; j++) {\n            if (arr[i] === arr[j] && !duplicates.includes(arr[i])) {\n                duplicates.push(arr[i]);   // O(n²) total - unusable for large arrays\n            }\n        }\n    }\n    return duplicates;\n}\n\n// Optimal approach - O(n) using Set.__________ :\nfunction findDuplicates_fast(arr) {\n    const seen       = new Set();\n    const duplicates = new Set();\n    for (const value of arr) {\n        if (seen.', '(value)) {   // O(1) - was this value seen before?\n            duplicates.add(value);\n        } else {\n            seen.add(value);\n        }\n    }\n    return [...duplicates];\n}\n\n// Real-world use: checking if a user ID is in a blocklist\nclass UserBlocklist {\n    #blocked = new Set();\n\n    block(userId)    { this.#blocked.add(userId); }\n    unblock(userId)  { this.#blocked.delete(userId); }\n    isBlocked(userId){ return this.#blocked.', '(userId); }  // O(1) - checked before EVERY request\n    // If #blocked were an array, isBlocked = O(n) per request\n    // With 1M blocked users and 10M requests/sec → 10 TRILLION comparisons/sec - impossible\n    // With Set: 10M requests/sec × O(1) → trivially fast\n}\n\n// Map.__________ for cache key existence:\nclass RequestCache {\n    #cache = new Map();\n    #hits  = 0;\n    #misses = 0;\n\n    async get(key, fetcher) {\n        if (this.#cache.', '(key)) {    // O(1) cache hit check\n            this.#hits++;\n            return this.#cache.get(key);\n        }\n        this.#misses++;\n        const value = await fetcher();\n        this.#cache.set(key, value);\n        return value;\n    }\n    stats() { return { hits: this.#hits, misses: this.#misses, ratio: this.#hits / (this.#hits + this.#misses) }; }\n}'],
    answer: 'has',
    tiles: ['has', 'includes', 'contains', 'exists'],
  },
  {
    type: 'theory',
    title: 'Trees - Hierarchical Data Structures 🌳',
    text: 'A tree is a hierarchical data structure where each node has a value and zero or more child nodes. Trees are acyclic - there are no cycles; every node has exactly one parent (except the root which has none). Trees model everything from file systems to databases to programming language syntax.\n\nTree terminology:\n  ROOT:     the topmost node; has no parent\n  PARENT:   node with children below it\n  CHILD:    node with a parent above it\n  LEAF:     node with no children\n  HEIGHT:   longest path from root to any leaf\n  DEPTH:    distance from root to a specific node\n  SUBTREE:  a node + all its descendants\n\nBinary Trees - each node has at most 2 children (left, right):\n  class TreeNode {\n      constructor(value) {\n          this.value = value;\n          this.left  = null;\n          this.right = null;\n      }\n  }\n\nBinary Search Tree (BST) property:\n  For every node: ALL values in left subtree < node.value < ALL values in right subtree\n  This enables O(log n) search, insert, delete IN A BALANCED TREE:\n\n  function search(node, target) {\n      if (!node) return null;\n      if (target === node.value) return node;\n      return target < node.value\n          ? search(node.left,  target)   // prune right subtree entirely\n          : search(node.right, target);  // prune left subtree entirely\n  }\n  // Each comparison eliminates half the remaining nodes (if balanced)\n  // Height of balanced BST = log₂(n) → O(log n) search\n\nThe BALANCE problem:\n  If you insert 1, 2, 3, 4, 5 in order into a BST:\n  Root=1 → right=2 → right=3 → right=4 → right=5\n  This is a "degenerate tree" - effectively a linked list!\n  Height = n → search is O(n), not O(log n)\n  Solution: Self-balancing trees (AVL, Red-Black) automatically rebalance → guarantee O(log n)\n\nFour Tree Traversals (memorize these - they appear in interviews constantly):\n  IN-ORDER  (left → root → right): visits BST nodes in SORTED order ✅\n  PRE-ORDER (root → left → right): used for tree COPYING and serialization\n  POST-ORDER(left → right → root): used for tree DELETION (delete children before parent)\n  LEVEL-ORDER(BFS with queue):     visits nodes level by level; used for shortest path\n\nReal-world trees:\n  📁 FILE SYSTEM:       directory = node; files = leaves; path = root-to-leaf sequence\n  🌐 DOM:              html → head/body → div/p/span; traversal = document.querySelectorAll\n  🗄️  DATABASE B-TREES: sorted key storage; O(log n) search; optimized for disk I/O\n  📝 AST:              compiler parses code into Abstract Syntax Tree; transforms the tree\n  🤖 DECISION TREES:   each internal node = feature test; each leaf = classification result\n  📦 JSON/XML:         inherently tree-structured nested data',
    bullets: [
      '🌳 BST property: left < root < right at every node; enables O(log n) search in balanced tree',
      '⚠️  Balance matters: sorted insertion → degenerate tree (linked list) → O(n) search; AVL/RB fix this',
      '🔄 4 traversals: in-order (sorted), pre-order (copy), post-order (delete), level-order (BFS)',
      '📁 Real trees: file system, DOM, database B-trees, compiler AST, JSON/XML - all hierarchical structures',
    ],
    tip: 'Database B-trees are the most economically important data structure in existence. Every relational database (PostgreSQL, MySQL, SQLite, Oracle) uses B-trees (or B+ trees) for its indexes. A B-tree generalizes a BST to have up to m children per node (not just 2) - this makes the tree shorter (height ≈ log_m(n)), which means fewer disk I/O operations to find a row. A PostgreSQL table with 1 billion rows can be searched with just 3–4 disk reads via a B-tree index. Without an index, the same query does a full table scan: 1 billion rows read from disk. This single data structure choice - B-tree index vs no index - is the difference between a 3ms query and a 3-hour query.',
  },
  {
    type: 'theory',
    title: 'Heaps & Priority Queues - Finding Min/Max Efficiently ⛰️',
    text: 'A heap is a specialized tree-based data structure that satisfies the HEAP PROPERTY: in a min-heap, every parent is ≤ its children; in a max-heap, every parent is ≥ its children. The root always holds the minimum (min-heap) or maximum (max-heap) value.\n\nKey insight: a heap is NOT fully sorted - it only guarantees the root is min/max. This partial ordering makes insertion and extraction O(log n) rather than O(n log n) for full sorting.\n\nHeap stored as an array (the clever trick):\n  For node at index i:\n    Left child  → index 2i + 1\n    Right child → index 2i + 2\n    Parent      → index Math.floor((i - 1) / 2)\n\n  Min-heap example: [1, 3, 2, 7, 5, 4, 6]\n                    Index: 0  1  2  3  4  5  6\n  Tree visualization:\n              1          (index 0)\n            /   \\\n          3       2      (indices 1, 2)\n         / \\   /   \\\n        7   5 4     6   (indices 3, 4, 5, 6)\n\n  Parent of index 3 → floor((3-1)/2) = 1 ✓ (value 3 ≤ value 7 ✓ heap property holds)\n\nHeap operations:\n  INSERT (bubble up):\n    1. Add new value at end of array\n    2. Compare with parent: if smaller, swap (in min-heap)\n    3. Repeat until heap property satisfied or reach root\n    Time: O(log n) - at most height = log₂(n) swaps\n\n  EXTRACT-MIN (sink down):\n    1. Save root (minimum)\n    2. Move last element to root\n    3. Compare with smaller child: if larger, swap (in min-heap)\n    4. Repeat until heap property satisfied or reach leaf\n    Time: O(log n)\n\n  PEEK-MIN: return root - O(1)  ← the key advantage!\n\nPriority Queue ADT → Heap implementation:\n  class MinHeap {\n      #arr = [];\n\n      insert(value) {\n          this.#arr.push(value);\n          this.#bubbleUp(this.#arr.length - 1);\n      }\n      extractMin() {\n          const min = this.#arr[0];\n          this.#arr[0] = this.#arr.pop();\n          this.#sinkDown(0);\n          return min;\n      }\n      peekMin()  { return this.#arr[0]; }\n      size()     { return this.#arr.length; }\n\n      #bubbleUp(i) {\n          while (i > 0) {\n              const parent = (i - 1) >> 1;\n              if (this.#arr[parent] <= this.#arr[i]) break;\n              [this.#arr[parent], this.#arr[i]] = [this.#arr[i], this.#arr[parent]];\n              i = parent;\n          }\n      }\n      #sinkDown(i) {\n          const n = this.#arr.length;\n          while (true) {\n              let smallest = i;\n              const l = 2*i+1, r = 2*i+2;\n              if (l < n && this.#arr[l] < this.#arr[smallest]) smallest = l;\n              if (r < n && this.#arr[r] < this.#arr[smallest]) smallest = r;\n              if (smallest === i) break;\n              [this.#arr[smallest], this.#arr[i]] = [this.#arr[i], this.#arr[smallest]];\n              i = smallest;\n          }\n      }\n  }\n\nReal uses of heaps:\n  🗺️  Dijkstra\'s algorithm: min-heap stores (distance, node); always process closest node next\n  📋 OS task scheduler: min-heap by priority; highest priority task always at top\n  📊 Median maintenance: two heaps (max-heap of lower half, min-heap of upper half) → O(log n) insert, O(1) median\n  🏆 Top-K problems: maintain a min-heap of size K; push each element; pop if > K size → K largest in O(n log K)\n  ✅ Heap sort: build heap O(n); extract min n times O(n log n) → in-place O(n log n) sort',
    bullets: [
      '⛰️  Heap property: parent ≤ children (min-heap); root = minimum always; O(1) peek-min',
      '📦 Array representation: children of index i at 2i+1 and 2i+2; no pointers needed',
      '⏱️  Insert O(log n): add at end, bubble up; Extract-min O(log n): move last to root, sink down',
      '🗺️  Critical for: Dijkstra\'s (priority queue), OS scheduler, top-K problems, median in O(log n)',
    ],
    tip: 'JavaScript does not have a built-in heap or priority queue (unlike Java\'s PriorityQueue or Python\'s heapq). This is a famous gap in the language\'s standard library. In competitive programming and real applications, you either implement your own (as above) or use a library. The lack of a built-in heap in JavaScript is one reason why many LeetCode problems in JavaScript require you to implement the heap yourself - making understanding the array-based representation essential. Python\'s heapq module is a min-heap by default; for a max-heap, negate all values before inserting.',
  },
  {
    type: 'theory',
    title: 'Graphs - Modeling Relationships and Networks 🕸️',
    text: 'A graph is the most general and flexible data structure - a set of vertices (nodes) connected by edges. Unlike trees, graphs can have cycles, multiple paths between nodes, and edges with weights. Graphs model virtually any relationship: social connections, road networks, web links, software dependencies, airline routes.\n\nGraph vocabulary:\n  VERTEX (node): an entity (person, city, webpage, task)\n  EDGE:          a connection between two vertices\n  DIRECTED:      edges have direction (A → B but not B → A); e.g., Twitter follows\n  UNDIRECTED:    edges are bidirectional (A - B); e.g., Facebook friends\n  WEIGHTED:      edges have a numeric weight (distance, cost, bandwidth)\n  DEGREE:        number of edges connected to a vertex\n  PATH:          sequence of vertices connected by edges\n  CYCLE:         path that starts and ends at the same vertex\n  CONNECTED:     every vertex reachable from every other vertex\n  DAG:           Directed Acyclic Graph - no cycles; used for dependencies\n\nTwo graph representations:\n\n  ADJACENCY LIST (preferred for sparse graphs):\n    const graph = {\n        A: ["B", "C"],      // A connects to B and C\n        B: ["A", "D"],      // B connects to A and D\n        C: ["A", "D", "E"],\n        D: ["B", "C"],\n        E: ["C"],\n    };\n    Space: O(V + E) where V = vertices, E = edges\n    Check if edge (u,v) exists: O(degree(u))\n    Preferred when: few edges per vertex (sparse graph)\n\n  ADJACENCY MATRIX (preferred for dense graphs):\n    //     A  B  C  D  E\n    // A [[0, 1, 1, 0, 0],\n    // B  [1, 0, 0, 1, 0],\n    // C  [1, 0, 0, 1, 1],\n    // D  [0, 1, 1, 0, 0],\n    // E  [0, 0, 1, 0, 0]]\n    Space: O(V²) - expensive for large sparse graphs\n    Check if edge (u,v) exists: O(1) - matrix[u][v]\n    Preferred when: graph is dense (many edges between all pairs)\n\nCore graph algorithms and their data structure requirements:\n  BFS  (Breadth-First Search):  uses a QUEUE → shortest path in unweighted graph\n  DFS  (Depth-First Search):    uses a STACK (or recursion) → cycle detection, topological sort\n  Dijkstra\'s shortest path:     uses a MIN-HEAP priority queue → shortest path in weighted graph\n  Topological sort:             uses a QUEUE (Kahn\'s) or STACK (DFS) → dependency ordering\n  Union-Find:                   uses a DISJOINT SET structure → cycle detection, MST\n\nReal-world graph applications:\n  🤝 SOCIAL NETWORKS: vertices = users; edges = friend/follow relationships; BFS = "degrees of separation"\n  🗺️  GPS / MAPS:      vertices = intersections; weighted edges = travel time; Dijkstra = shortest route\n  🌐 INTERNET:        vertices = routers; edges = links; routing protocols = graph algorithms\n  📦 NPM / PACKAGES:  vertices = packages; directed edges = depends-on; topological sort = install order\n  ✈️  AIRLINE ROUTES:  vertices = airports; weighted edges = flight cost; MST = minimum connection cost\n  🔗 WEB CRAWLER:     vertices = webpages; directed edges = hyperlinks; DFS/BFS = crawl order\n  🎮 GAME PATHFINDING: A* algorithm (BFS + heuristic) on a grid graph',
    bullets: [
      '🕸️  Graph: vertices + edges; directed/undirected, weighted/unweighted; models ANY pairwise relationship',
      '📋 Adjacency list O(V+E): best for sparse graphs; adjacency matrix O(V²): O(1) edge check for dense',
      '🔄 Algorithm-structure pairs: BFS→queue, DFS→stack, Dijkstra→min-heap, topoSort→queue/stack',
      '🌍 Real uses: social networks, GPS routing, internet routing, npm dependency resolution, web crawling',
    ],
    tip: 'Dependency resolution (like npm install) is a graph problem. When you run `npm install`, npm builds a directed graph where packages are vertices and "depends on" relationships are directed edges. It then runs a topological sort (only possible on a DAG - Directed Acyclic Graph) to determine the correct install order: if package A depends on B, B must be installed first. Circular dependencies (A depends on B, B depends on A) create cycles in the graph, which is why package managers detect and reject them. The same algorithm is used by build systems (Make, Gradle, Bazel), task schedulers, and course prerequisites in universities.',
  },
  {
    type: 'theory',
    title: 'Choosing the Right Data Structure - A Decision Guide 🧭',
    text: 'Choosing the right data structure is the most important skill in software engineering. Ask these questions in order:\n\nQUESTION 1: What operations do I need most frequently?\n  Identify the 2–3 most critical operations. The data structure should make THOSE operations fast,\n  even if other operations are slower.\n\nQUESTION 2: What is the access pattern?\n  Random access by position? → ARRAY\n  Lookup by key/identifier?  → HASH MAP / HASH SET\n  Find min/max repeatedly?   → HEAP (priority queue)\n  Search sorted data?        → SORTED ARRAY + binary search, or BST\n  Process in arrival order?  → QUEUE\n  Process most-recent-first? → STACK\n  Model hierarchy?           → TREE\n  Model relationships?       → GRAPH\n\nDECISION GUIDE:\n  ┌─────────────────────────────────────────────────────────────────────┐\n  │ Need random access by integer index?        → ARRAY                 │\n  │ Need O(1) lookup by arbitrary key?          → HASH MAP / MAP        │\n  │ Need O(1) membership test?                  → HASH SET / SET        │\n  │ Need min or max in O(1)/O(log n)?           → HEAP                  │\n  │ Need sorted order + O(log n) everything?    → BALANCED BST          │\n  │ Need LIFO (last-in-first-out)?              → STACK                 │\n  │ Need FIFO (first-in-first-out)?             → QUEUE                 │\n  │ Need O(1) insert/delete at arbitrary pos?   → LINKED LIST           │\n  │ Need prefix matching / autocomplete?        → TRIE                  │\n  │ Need unique values only?                    → SET                   │\n  │ Need to model hierarchy?                    → TREE                  │\n  │ Need to model pairwise relationships?       → GRAPH                 │\n  └─────────────────────────────────────────────────────────────────────┘\n\nCommon interview trade-off analysis:\n\n  "Find if a value has been seen before" - two approaches:\n    Array.includes(value)  → O(n) - must scan array every time\n    Set.has(value)         → O(1) - hash table; add to set if not seen\n    Winner: Set (unless n < ~50, where array constants win)\n\n  "Implement an undo system":\n    Need to access most-recent action first → STACK (LIFO)\n    push() on action, pop() on undo, push to redo stack for redo\n\n  "Process tasks by priority, not by arrival":\n    Queue (FIFO) gives fairness, not priority → WRONG\n    Priority Queue / Heap gives O(log n) extract-min → CORRECT\n\n  "Find the k most frequent elements in an array":\n    Count frequencies → HASH MAP (O(n))\n    Then keep top k → MIN-HEAP of size k (O(n log k))\n    Overall O(n log k) - much better than sorting O(n log n)\n\n  "Detect a cycle in a linked list":\n    Hash set of seen nodes → O(n) time, O(n) space\n    Floyd\'s two-pointer (fast/slow) → O(n) time, O(1) space - optimal\n\nThe time-space trade-off principle:\n  You can almost always trade SPACE for SPEED:\n  Precompute results and store in a hash map → faster lookups at cost of memory\n  You can also trade SPEED for SPACE:\n  Compute on-demand instead of caching → slower but uses less memory\n  Knowing which trade-off to make for your specific constraints separates good engineers from great ones.',
    bullets: [
      '🧭 Decision order: identify the critical operations → match to the structure that makes those fast',
      '⚡ Most common choice: HashMap/Set for O(1) lookup; Array for O(1) indexed access; Heap for min/max',
      '💡 Top-K pattern: HashMap for frequency count + Min-Heap of size K → O(n log k) vs O(n log n) sort',
      '🔄 Space-time trade-off: cache computed results (more memory → faster); compute on demand (less memory → slower)',
    ],
    tip: 'The fastest code is code that doesn\'t run. The most powerful data structure optimization is precomputation: build a hash map from a list once (O(n)) and answer all future queries in O(1) - better than O(n) per query. This is the basis of LRU caches, database indexes, memoization in dynamic programming, and DNS caches. When you encounter a performance problem, always ask: "Can I build a data structure from this data once, so that each query is O(1) instead of O(n)?" This single question resolves a surprising fraction of real-world performance problems.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'The Stack\'s method __________ removes and returns the top element (the most recently pushed item). It runs in O(1) time and is the defining operation of LIFO behavior. In balanced parentheses checking, __________ is called when a closing bracket is found - to verify it matches the opening bracket at the top of the stack.',
    codeParts: ['// Classic stack algorithm using __________:\n// Balanced parentheses checker - O(n) time, O(n) space\n\nfunction isBalanced(expression) {\n    const stack  = [];\n    const pairs  = new Map([[\')\', \'(\'], (\']\', \'[\'], (\'}\', \'{\')]);  // close → expected open\n    const openers = new Set([\'(\', \'[\', \'{\']);\n\n    for (const char of expression) {\n        if (openers.has(char)) {\n            stack.push(char);                     // push opening bracket onto stack\n        } else if (pairs.has(char)) {\n            if (stack.length === 0) return false; // closing bracket with empty stack\n            const top = stack.', '();            // remove and check top - O(1)\n            if (top !== pairs.get(char)) return false; // mismatch\n        }\n    }\n    return stack.length === 0;  // all openers must have been matched\n}\n\n// Test:\n// isBalanced("{[()]}")  → true\n// isBalanced("{[(])}")  → false  (] sees [ at top, but pairs.get("]") = "[" ✓ wait...)\n// isBalanced("([)]")    → false  (close ) sees [ at top ← mismatch)\n// isBalanced("(()")     → false  (one ( unmatched at end)\n\n// Undo/redo system using two stacks with __________:\nclass EditorHistory {\n    #undoStack = [];\n    #redoStack = [];\n\n    execute(action) {\n        action.do();\n        this.#undoStack.push(action);\n        this.#redoStack = [];  // clear redo history on new action\n    }\n\n    undo() {\n        if (!this.#undoStack.length) return;\n        const action = this.#undoStack.', '();  // O(1) - get most recent action\n        action.undo();\n        this.#redoStack.push(action);\n    }\n\n    redo() {\n        if (!this.#redoStack.length) return;\n        const action = this.#redoStack.', '();  // O(1) - get most recently undone\n        action.do();\n        this.#undoStack.push(action);\n    }\n\n    canUndo() { return this.#undoStack.length > 0; }\n    canRedo() { return this.#redoStack.length > 0; }\n}'],
    answer: 'pop',
    tiles: ['pop', 'shift', 'splice', 'remove'],
  },
  {
    type: 'theory',
    title: 'Memory Layout - Stack, Heap, and Cache Locality 💾',
    text: 'Understanding how data structures live in memory explains performance differences that Big-O alone cannot. Every program uses two distinct memory regions: the call stack and the heap.\n\nProgram memory regions:\n  ┌──────────────────────────────────────────────┐\n  │ TEXT SEGMENT     - compiled machine code      │\n  ├──────────────────────────────────────────────┤\n  │ DATA SEGMENT     - global / static variables  │\n  ├──────────────────────────────────────────────┤\n  │ HEAP             - dynamic allocations        │\n  │   ↓ grows downward as you allocate           │\n  │   (your arrays, objects, linked list nodes)  │\n  ├──────────────────────────────────────────────┤\n  │   ↑ grows upward as functions call functions │\n  │ CALL STACK       - function frames           │\n  │   (local variables, parameters, return addr) │\n  └──────────────────────────────────────────────┘\n\nThe CALL STACK (not the data structure Stack, but the same LIFO concept):\n  • Fixed size per thread (typically 1–8 MB)\n  • O(1) allocation and deallocation (just move the stack pointer)\n  • Stores: local primitive variables, function parameters, return address\n  • Stack overflow: when the call stack fills (infinite recursion, deeply nested calls)\n  • All local variables live here and are automatically freed when function returns\n\nThe HEAP (dynamic allocation):\n  • Large (limited by physical RAM / virtual memory)\n  • O(1) allocation with a memory allocator (usually, not guaranteed)\n  • Objects, arrays, anything created with `new` lives here\n  • Must be explicitly freed (C/C++) or garbage collected (JavaScript, Java)\n  • Memory leak: heap objects that can no longer be reached but haven\'t been freed\n\nCache hierarchy and cache locality:\n  L1 cache: ~48 KB, ~1 ns access    ← nearly instant\n  L2 cache: ~512 KB, ~5 ns access\n  L3 cache: ~8–32 MB, ~20 ns access\n  RAM:      multiple GB, ~100 ns    ← 100× slower than L1\n  SSD:      TB, ~100 μs            ← 100,000× slower than L1\n  HDD:      TB, ~10 ms             ← 10,000,000× slower than L1\n\n  When the CPU loads memory[i], it fetches a "cache line" of 64 bytes -\n  loading memory[i], memory[i+1], ..., memory[i+7] all at once.\n\nSPATIAL LOCALITY - why arrays beat linked lists in practice:\n  ARRAY: arr[0], arr[1], arr[2] are 8 bytes apart (64-bit ints)\n    Access arr[0] → cache loads arr[0..7]. Next 7 accesses = cache hits ≈ free.\n    Iterating 1000 elements → ~125 cache misses (one per cache line)\n\n  LINKED LIST: node0→node1→node2 are scattered randomly in the heap\n    Access node0 → cache miss (1), load 64 bytes around node0\n    Access node0.next → probably a different memory region → cache miss (2)\n    Iterating 1000 nodes → ~1000 cache misses (one per node)\n\n  Result: iterating 1000-element array vs linked list:\n    Array:       ~125 cache misses × 100ns = 12,500 ns ≈ 12 μs\n    Linked list: ~1000 cache misses × 100ns = 100,000 ns ≈ 100 μs\n    Array wins by 8× - despite identical O(n) Big-O!\n\nTEMPORAL LOCALITY:\n  Data accessed recently is likely to be accessed again soon.\n  Hot variables (loop counters, frequently used objects) stay in L1 cache.\n  Keeping related data together in memory (struct of arrays vs array of structs) matters.',
    bullets: [
      '💾 Two memory regions: call stack (local vars, frames, fast, fixed-size) vs heap (dynamic objects, large)',
      '🔥 Cache hierarchy: L1(1ns) → L2(5ns) → L3(20ns) → RAM(100ns) - 100× gap between L1 and RAM',
      '📦 Spatial locality: array iteration = 125 cache misses; linked list = 1000 cache misses - 8× slower despite same O(n)',
      '🚰 Cache line: CPU fetches 64 bytes at once; array elements fit 8 per line; linked list nodes don\'t cluster',
    ],
    tip: 'Cache-oblivious algorithms and data structures are designed to perform well regardless of cache size without explicitly knowing the cache parameters. B-trees are cache-oblivious in the sense that each node holds many keys (filling a cache line or disk block), minimizing I/O. "Data-oriented design" in game development explicitly organizes game entity data in arrays of structs vs structs of arrays to maximize cache line utilization. Measuring cache miss rates (using tools like Valgrind\'s Cachegrind, Linux perf, or Intel VTune) often reveals why theoretically "faster" algorithms lose to simpler ones in practice.',
  },
  {
    type: 'theory',
    title: 'Abstract Data Types vs Concrete Implementations 🎭',
    text: 'One of the most important separations in computer science is between WHAT a data structure does (its Abstract Data Type / interface) and HOW it does it (its concrete implementation). This separation is the foundation of good software design.\n\nADT = a set of operations with defined behavior; no implementation details.\nImplementation = the actual code, memory layout, and algorithms behind the ADT.\n\nCore ADTs and their multiple implementations:\n\n  LIST ADT: add(item), get(i), remove(i), size(), contains(item)\n    Implementation A: Array / Dynamic Array\n      get(i)    → O(1), add at end → O(1) amortized, insert at i → O(n)\n    Implementation B: Singly Linked List\n      get(i)    → O(n), add at head → O(1), insert at known node → O(1)\n    Same interface → code using List ADT works with both; performance differs\n\n  STACK ADT: push(item), pop(), peek(), isEmpty()\n    Implementation A: Array (use last element as top)\n      All operations O(1); excellent cache locality\n    Implementation B: Linked List (use head as top)\n      All operations O(1); slight pointer overhead\n    In practice: array implementation is faster (cache locality)\n\n  MAP ADT: set(key, val), get(key), has(key), delete(key), entries()\n    Implementation A: Hash Table\n      Average O(1) for all; unordered; potential O(n) worst case\n    Implementation B: Balanced BST (e.g., Red-Black Tree)\n      O(log n) for all; maintains sorted order; worst case guaranteed O(log n)\n    JavaScript Map → hash table; C++ std::map → red-black tree; C++ std::unordered_map → hash table\n\n  PRIORITY QUEUE ADT: insert(item, priority), extractMin(), peekMin()\n    Implementation A: Min-Heap\n      insert O(log n), extractMin O(log n), peekMin O(1)\n    Implementation B: Sorted Array\n      insert O(n), extractMin O(1), peekMin O(1)\n    Implementation C: Unsorted Array\n      insert O(1), extractMin O(n), peekMin O(n)\n    Use min-heap when: many inserts AND many extractions (balanced workload)\n    Use sorted array when: few inserts, many extractions (read-heavy)\n\n  SET ADT: add(value), has(value), delete(value), size()\n    Implementation A: Hash Set  → O(1) average; unordered\n    Implementation B: Sorted Array + binary search → O(log n); ordered; cache-friendly reads\n    Implementation C: Balanced BST → O(log n); ordered; O(log n) all ops\n\nWhy this separation matters:\n  1. Swap implementations without changing calling code (Open/Closed Principle)\n  2. Test code against the interface independently of the implementation\n  3. Different environments may have different optimal implementations\n  4. Library/framework design: expose an ADT; hide the implementation as a private detail\n\nLanguage examples:\n  Java: List<T> interface → ArrayList (array) or LinkedList (linked list)\n  Python: collections.deque (double-ended queue, linked list implementation)\n  JavaScript: Map / Set (hash table); no built-in sorted map or priority queue',
    bullets: [
      '🎭 ADT = what operations are defined; Implementation = how they are built; callers depend on ADT only',
      '🔄 Same Stack ADT: array or linked list implementation - both O(1) but array is faster in practice (cache)',
      '🗺️  Same Map ADT: hash table O(1) unordered vs BST O(log n) sorted - pick based on whether order matters',
      '🏗️  OOP connection: defining an interface/abstract class = defining an ADT; concrete class = implementation',
    ],
    tip: 'The Java Collections Framework is a masterclass in ADT-vs-implementation design. The List interface is implemented by ArrayList (dynamic array) and LinkedList (doubly linked list). The Map interface is implemented by HashMap (hash table), TreeMap (red-black tree), and LinkedHashMap (hash table + doubly linked list for insertion order). Switching from HashMap to TreeMap adds sorted-key traversal at the cost of O(log n) operations. The calling code - `Map<String, Integer> map = new HashMap<>()` - only changes the `HashMap` to `TreeMap` and gains sorted order. The rest of the code is unchanged. This is the ADT principle in action.',
  },
  {
    type: 'theory',
    title: 'Space-Time Trade-offs & Amortized Analysis ⚖️',
    text: 'Nearly every data structure choice is a trade-off between time and space. Understanding these trade-offs and the concept of amortized analysis unlocks your ability to reason about real systems.\n\nFundamental space-time trade-off:\n  Use MORE MEMORY → gain SPEED\n  Use LESS MEMORY → sacrifice SPEED\n  The extreme of more memory: precompute ALL possible answers (lookup table)\n  The extreme of less memory: recompute everything from scratch each time\n\nMemoization - the canonical space-time trade-off:\n  // Without memoization - O(2ⁿ) time, O(n) stack space:\n  function fib(n) {\n      if (n <= 1) return n;\n      return fib(n-1) + fib(n-2);  // recomputes fib(40) billions of times\n  }\n\n  // With memoization - O(n) time, O(n) space:\n  function fib(n, memo = new Map()) {\n      if (n <= 1) return n;\n      if (memo.has(n)) return memo.get(n);  // O(1) hash table lookup\n      const result = fib(n-1, memo) + fib(n-2, memo);\n      memo.set(n, result);\n      return result;\n  }\n  // Trade: O(n) extra memory → O(2ⁿ) → O(n) time; exponential to linear!\n\nLookup table - precompute all values:\n  // Sin/cos on old hardware: trig functions are expensive (series expansion)\n  const SIN_TABLE = Array.from({ length: 360 }, (_, deg) => Math.sin(deg * Math.PI / 180));\n  // Now sin(deg) ≈ O(1) array lookup instead of O(k) series computation\n  // Trade: 360 * 8 bytes = 2.88 KB memory → O(k) → O(1) time\n\nAmortized analysis - three techniques:\n\n  1. AGGREGATE ANALYSIS (what we did for dynamic array):\n     n operations together cost T(n) total → amortized cost = T(n)/n\n     n pushes to dynamic array: total copies ≤ 2n → amortized O(1) per push\n\n  2. ACCOUNTING METHOD:\n     Charge each operation a "credit" beyond its actual cost.\n     Store credits on data structure elements for future expensive operations.\n     Dynamic array: each push pays 3 credits (1 for current push, 2 stored)\n     When doubling: the n/2 new elements pay 2 credits each = n copies covered ✓\n\n  3. POTENTIAL METHOD:\n     Define Φ = number of elements in the second half of the array.\n     Amortized cost = actual cost + ΔΦ. Shows O(1) amortized rigorously.\n\nOther amortized examples:\n  JavaScript garbage collection: most GC pauses are cheap (minor GC), occasional full GC is expensive\n  → amortized O(1) allocation; occasional O(n) full GC; acceptable overall throughput\n\n  Splay tree: individual operations can be O(n) but any sequence of m operations is O(m log n) total\n  → amortized O(log n) per operation; recently accessed elements are fast to access again\n\nCache as space-time trade-off:\n  HTTP caching: spend RAM/disk → avoid repeated network requests (100ms → 0ms)\n  CPU L1 cache: 48KB of fast SRAM → avoid slow DRAM access (100ns → 1ns)\n  Database query cache: store results of expensive queries → avoid recomputation\n  The entire field of "caching" is one application of the space-time trade-off.',
    bullets: [
      '⚖️  Space-time trade-off: more memory → faster operations; less memory → slower; choose based on constraints',
      '📊 Memoization: O(n) space buys O(2ⁿ)→O(n) time; the canonical dynamic programming trade-off',
      '🔢 Amortized: n push ops total cost O(n) for dynamic array → O(1) amortized each despite occasional O(n)',
      '💾 Caching everywhere: CPU caches, HTTP caches, DB query caches - all trade space for speed at different scales',
    ],
    tip: 'The Least Recently Used (LRU) cache is a beautiful combination of a doubly linked list and a hash map - itself a space-time trade-off implemented using two data structures together. The hash map provides O(1) cache key lookup. The doubly linked list maintains access order (recently used at front, least recently used at back). On cache hit: O(1) lookup, O(1) move-to-front. On cache miss: O(1) insert at front, O(1) evict from back if full. Total: O(1) all operations. This combination - hash map for O(1) lookup + doubly linked list for O(1) order maintenance - is a canonical data structure design pattern that appears in OS page replacement, CPU caches, CDN eviction, and Redis\'s LRU mode.',
  },
  {
    type: 'theory',
    title: 'Data Structures in Real Production Software 🏭',
    text: 'Every major piece of software you use daily is built on a foundation of carefully chosen data structures. Recognizing these choices makes you a better engineer.\n\nDATABASES:\n  B-tree / B+ tree index:\n    MySQL, PostgreSQL, Oracle all use B+ trees for most indexes\n    B+ tree: all data at leaves; internal nodes hold only keys for routing\n    A 3-level B+ tree with branching factor 1000 holds 10⁹ records; search needs 3 disk reads\n    Without index: full table scan = reading every row\n\n  Hash index:\n    Some databases support hash indexes for exact-match queries\n    O(1) for = queries; useless for range queries (WHERE age > 30)\n    B-tree: O(log n) for both exact and range queries\n\n  Write-Ahead Log (WAL):\n    Append-only list (array/queue) of all changes before applying them\n    Ensures durability: crash → replay log → recover to consistent state\n\nBROWSERS:\n  DOM tree: HTML document = tree; document.querySelectorAll = tree traversal\n  CSS style rule matching: trie / hash map for selector lookup\n  Back/forward history: stack (back button = pop from back stack)\n  Network request queue: priority queue (prefetch vs critical resource)\n  V8 JavaScript engine:\n    Call stack: stack of function frames\n    Object heap: garbage-collected memory region for all JS objects\n    JIT compilation cache: hash map of compiled machine code by function ID\n\nOPERATING SYSTEMS:\n  CPU scheduler: priority queue (min-heap) of processes by priority/deadline\n  File system:\n    ext4/APFS/NTFS: B-tree for directory entries (file name → inode mapping)\n    Free block list: bitmap (one bit per disk block; 1=used, 0=free)\n  Page table: hash map (virtual address → physical address) for memory mapping\n  Socket connection table: hash map (src IP:port, dst IP:port) → socket object\n\nNETWORKING:\n  DNS cache: hash map (domain → IP address; TTL for expiry)\n  Router forwarding table: trie (longest-prefix-match for IP addresses)\n  TCP sliding window: circular buffer for reliable in-order delivery\n  BGP routing: graph algorithm on internet topology\n\nAPPLICATIONS:\n  Autocomplete: trie (each node = character; follow path = prefix match)\n  Spell checker: hash set of valid words; Bloom filter for fast rejection\n  LRU cache: doubly linked list + hash map (O(1) all operations)\n  Recommendation engine: graph (users, items, interactions as edges)\n  Search engine index: inverted index (word → list of document IDs); sorted merge lists\n  Git: directed acyclic graph of commits; each commit points to parent(s) and tree object',
    bullets: [
      '🗄️  Databases: B+ tree index (3 disk reads for 1B rows); hash index (O(1) exact only); WAL (append-only log)',
      '🌐 Browsers: DOM tree, back/forward stacks, request priority queue, V8 call stack + object heap',
      '🖥️  OS: scheduler min-heap, file system B-tree, page table hash map, socket table hash map',
      '🔍 Apps: autocomplete trie, LRU cache (linked list + hash map), search inverted index, Git DAG',
    ],
    tip: 'Git\'s data model is a content-addressable store built on a directed acyclic graph. Each commit is a node; edges point to parent commits (enabling history traversal) and to tree objects (the directory structure at that commit). The key innovation: objects are identified by their SHA-1 hash of their content. Two files with identical content share one object. Two commits with identical state share one tree. This makes Git both space-efficient (deduplication) and tamper-evident (if you change a file, its hash changes, invalidating all hashes up to the root). The entire Git object model is a graph of hash-addressed objects - a beautiful application of hash tables plus a DAG.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'The __________ constructor creates a collection of unique values with O(1) add, O(1) delete, and O(1) membership testing. When you need to eliminate duplicates from an array or check membership across a large collection, `new __________([...array])` converts the array to a deduplicated set in O(n) time.',
    codeParts: ['// __________ for O(1) deduplication and membership - critical data structure choice:\n\n// Remove duplicates from an array:\nfunction deduplicate(arr) {\n    return [...new ', '(arr)];    // O(n) to build + O(n) to spread = O(n) total\n    // vs naive: O(n²) - for each element, scan rest of array for duplicates\n    // vs sort+dedupe: O(n log n) - sort then remove adjacent duplicates\n    // __________ wins for large inputs with many duplicates\n}\n\n// Two-sum problem - O(n) using __________:\nfunction twoSum(nums, target) {\n    const seen = new ', '();      // stores numbers we have visited\n    for (const num of nums) {\n        const complement = target - num;\n        if (seen.has(complement)) {\n            return true;  // found two numbers that sum to target\n        }\n        seen.add(num);\n    }\n    return false;\n    // O(n) time - one pass; O(n) space - the __________ stores up to n values\n    // vs naive O(n²): check every pair with two nested loops\n}\n\n// Graph visited set - prevents revisiting nodes in BFS/DFS:\nfunction bfsShortestPath(graph, start, end) {\n    if (start === end) return 0;\n    const visited = new ', '([start]);  // O(1) has() - critical for graph traversal\n    const queue   = [[start, 0]];  // [node, distance]\n    while (queue.length) {\n        const [node, dist] = queue.shift();\n        for (const neighbor of (graph[node] ?? [])) {\n            if (neighbor === end) return dist + 1;\n            if (!visited.has(neighbor)) {\n                visited.add(neighbor);\n                queue.push([neighbor, dist + 1]);\n            }\n        }\n    }\n    return -1;  // no path found\n}\n\n// Finding intersection of two arrays - O(n+m) using __________:\nfunction intersection(a, b) {\n    const setA = new ', '(a);   // O(n) to build\n    return b.filter(x => setA.has(x));  // O(m) to filter; each .has() = O(1)\n    // vs naive O(n×m): for every element of b, scan all of a\n}'],
    answer: 'Set',
    tiles: ['Set', 'Map', 'Array', 'Object'],
  },
  {
    type: 'theory',
    title: 'Data Structures and Algorithms Are Inseparable 🔗',
    text: 'Data structures and algorithms are two sides of the same coin. Every classic algorithm assumes a specific data structure, and the performance guarantees only hold with the right underlying structure. Knowing algorithms without data structures - or vice versa - is like knowing one hand.\n\nCanonical algorithm → data structure pairings:\n\n  BINARY SEARCH → SORTED ARRAY\n    Binary search requires O(1) random access (array) AND sorted order.\n    Apply binary search to a linked list → O(n log n) not O(log n) (must walk to middle).\n    Apply binary search to an unsorted array → undefined behavior (will return wrong answers).\n\n  BREADTH-FIRST SEARCH → QUEUE\n    BFS processes nodes in FIFO order - closest nodes first.\n    Replace the queue with a stack → BFS becomes DFS (different algorithm, different results).\n    Use array.shift() for the queue → BFS is still correct but O(n²) instead of O(n).\n    Correct data structure choice is part of the algorithm\'s correctness AND efficiency.\n\n  DEPTH-FIRST SEARCH → STACK (or recursion using call stack)\n    DFS explores as deep as possible before backtracking - LIFO order.\n    DFS + stack → iterative DFS; DFS + recursion → same LIFO via call stack.\n    DFS on a tree (in-order, pre-order, post-order) = same idea, tree-specific.\n\n  DIJKSTRA\'S SHORTEST PATH → MIN-HEAP PRIORITY QUEUE\n    Dijkstra always processes the vertex with the smallest known distance next.\n    With min-heap: O((V + E) log V) - efficient for large graphs.\n    With unsorted array as "priority queue": O(V²) - only efficient for dense graphs.\n    The min-heap makes Dijkstra practical for GPS routing on road networks with millions of nodes.\n\n  MERGE SORT → ARRAY (divide-and-conquer on contiguous data)\n    Merge sort recursively splits the array and merges sorted halves.\n    On a linked list: merge sort still works and is O(n log n), but splitting is O(n).\n    On an array: split is O(1) (just compute midpoint), merge needs O(n) temp space.\n\n  TOPOLOGICAL SORT → GRAPH (DAG) + STACK or QUEUE\n    Only valid on a Directed Acyclic Graph (DAG).\n    Kahn\'s algorithm: BFS with a queue of zero-in-degree vertices → linear order.\n    DFS approach: post-order DFS on the graph, push to stack on finish.\n    Both are O(V + E) with adjacency list representation.\n\n  DYNAMIC PROGRAMMING → ARRAY or HASH MAP (memoization table)\n    DP computes subproblems once and reuses results.\n    Bottom-up DP: fill a 1D or 2D array iteratively.\n    Top-down DP: recursion + hash map for memoization.\n    The data structure holding the DP table is as important as the recurrence relation.\n\n  UNION-FIND / DISJOINT SETS → FOREST (array of parent pointers)\n    Tracks connected components; key operations: union(a,b) and find(a).\n    With path compression + union by rank: O(α(n)) ≈ O(1) amortized (α = inverse Ackermann).\n    Used in: Kruskal\'s MST, cycle detection, network connectivity.\n\nThe lesson: when you learn an algorithm, always ask:\n  • What data structure does it require?\n  • What properties of that structure does it exploit?\n  • What happens to correctness/efficiency if I change the structure?',
    bullets: [
      '🔗 Binary search requires sorted array - applying it to linked list or unsorted data breaks correctness or efficiency',
      '📊 BFS needs queue for O(n); using array.shift() keeps correctness but degrades to O(n²) per operation',
      '🗺️  Dijkstra + min-heap = O((V+E) log V); Dijkstra + unsorted array = O(V²) - same algorithm, 1000× slower',
      '📋 DP = recurrence relation + memoization table (array or hash map); table choice affects space and access patterns',
    ],
    tip: 'The relationship between algorithms and data structures is so fundamental that Donald Knuth titled his seminal multi-volume work "The Art of Computer Programming" and Niklaus Wirth named his 1976 book "Algorithms + Data Structures = Programs". The equation in that title says everything: algorithms and data structures are two equal components; you need both to build programs. When studying for technical interviews, for every algorithm you learn, immediately ask: "Which data structure does this algorithm depend on?" and "What is the worst-case consequence of choosing a suboptimal data structure here?" These questions train the kind of thinking that distinguishes senior engineers.',
  },
  {
    type: 'complete',
    title: 'Lesson Complete! 🎉',
    text: 'Outstanding - you\'ve mastered Why Data Structures Matter at full depth!\n\n✅ What is a Data Structure - organized storage with defined operations; ADT (interface) vs implementation; List ADT can be backed by Array or LinkedList; same interface, different performance; data structures appear in every program ever written\n✅ The Performance Gap - 50M users: unsorted array find = 50M ops, binary search = 26 ops, hash map = 1 op; 50,000,000× difference from naive to optimal on the same data; wrong structure makes features impossible to scale\n✅ Big-O Notation - O(1) constant; O(log n) halves space each step; O(n) linear; O(n log n) comparison sort lower bound; O(n²) nested loops; O(2ⁿ) exponential; at n=1M: O(1)=1, O(log n)=20, O(n)=1M, O(n²)=10¹²; constants matter for small n\n✅ Arrays - contiguous memory; O(1) indexed access via base+i×size; O(n) insert at front (must shift); O(1) amortized push via doubling; spatial locality: 8 elements per 64-byte cache line; when to use: random access, sequential iteration\n✅ push - array.push() adds to end in O(1) amortized; Stack backed by array using push/pop; buildHistogram expands with push; filterAndCollect uses push not unshift (O(1) vs O(n)); amortized: 8 pushes cost 12 ops total = 1.5 ops each\n✅ Linked Lists - scattered nodes; value + next pointer; no address formula → O(n) random access; O(1) insert at head (2 pointer assignments); doubly linked adds prev; cache-unfriendly (pointer chasing = cache misses); O(1) delete given node reference\n✅ Stacks - LIFO; push/pop/peek all O(1); call stack: every function call pushes frame; balanced parens: push opener, pop on closer; undo/redo: two stacks; DFS with explicit stack; browser back button\n✅ Queues - FIFO; enqueue/dequeue O(1) (proper impl; not array.shift = O(n)); BFS requires queue for layer-by-layer processing; Node.js event loop: microtask queue drains before macro-task queue; deque: O(1) both ends\n✅ Hash Tables - key→hash→bucket→O(1); chaining (linked list per bucket) or open addressing (linear probe); load factor 0.7–0.75 → rehash × 2; Map (any key), Object (string), Set (unique values); HashDoS attack via randomized seeds\n✅ has - Set.has() / Map.has() O(1) vs Array.indexOf() O(n); findDuplicates: O(n²) naive → O(n) with Set.has(); UserBlocklist: O(1) isBlocked for 1M users × 10M requests/sec; RequestCache: O(1) hit check with Map.has()\n✅ Trees - root/parent/child/leaf/height/depth; BST: left<root<right → O(log n) search balanced; degenerate tree = linked list = O(n); 4 traversals: in-order (sorted), pre-order (copy), post-order (delete), level-order (BFS); B-tree: 3 disk reads for 1B rows\n✅ Heaps - complete binary tree; heap property: parent ≤ children (min-heap); array stored: children of i at 2i+1, 2i+2; insert: push + bubble-up O(log n); extract-min: swap root with last + sink-down O(log n); peek O(1); JS has no built-in heap\n✅ Graphs - vertices + edges; directed/undirected, weighted/unweighted; adjacency list O(V+E) sparse; adjacency matrix O(V²) dense O(1) edge check; BFS→queue, DFS→stack, Dijkstra→min-heap, topoSort→queue/stack; npm = DAG topological sort\n✅ Choosing the Right Structure - identify critical operations first; O(1) by index→Array; O(1) by key→HashMap; O(1) min/max→Heap; sorted+O(log n)→BST; LIFO→Stack; FIFO→Queue; relationships→Graph; precompute once = O(1) per query\n✅ pop - stack.pop() O(1) for LIFO; isBalanced: push openers, pop on closers and check match; EditorHistory: undo pops undoStack and pushes to redoStack; redo pops redoStack and pushes to undoStack\n✅ Memory Layout - call stack (local vars, frames, fixed-size, O(1) alloc) vs heap (dynamic objects, GC); cache: L1(1ns) < L2(5ns) < L3(20ns) < RAM(100ns) < SSD(100μs); array iteration: 125 cache misses; linked list: 1000 cache misses → 8× slower despite same O(n)\n✅ ADT vs Implementation - ADT = interface; implementation = concrete code; List ADT → Array or LinkedList; Stack ADT → Array or LL; Map ADT → hash table (O(1) unordered) or BST (O(log n) sorted); Java Collections Framework exemplifies this\n✅ Space-Time Trade-offs - more memory → faster; memoization: O(n) space → O(2ⁿ)→O(n) time; lookup tables; amortized: aggregate analysis (total/n), accounting method (credits), potential method; cache everywhere = space-time trade-off at every level\n✅ Data Structures in Real Software - DB: B+ tree (3 disk reads for 1B rows), WAL append-only; Browser: DOM tree, history stack, V8 call stack + heap; OS: scheduler heap, file system B-tree, page table hash map; App: trie autocomplete, LRU (LL+hash), Git DAG\n✅ Set - new Set(arr) deduplicates in O(n); twoSum with Set: O(n) vs O(n²) naive; BFS visited set: O(1) has() prevents re-visiting; intersection(a,b): build Set(a) O(n) + filter b O(m) = O(n+m) vs O(n×m) naive\n✅ Data Structures + Algorithms Inseparable - binary search needs sorted array; BFS needs queue (stack→DFS); Dijkstra + min-heap = O((V+E)logV); Dijkstra + unsorted array = O(V²); DP needs memoization table; Union-Find needs parent array + path compression',
  },
];

function CodeDisplay({ slide, selected, feedback }) {
  if (slide.type !== 'fillblank') return null;
  const parts = slide.codeParts;
  const blankColor = feedback === 'correct' ? '#4ade80'
    : feedback === 'wrong' ? '#f87171'
    : selected ? '#fdba74' : '#94a3b8';
  const borderColor = feedback === 'correct' ? '#4ade80'
    : feedback === 'wrong' ? '#f87171'
    : '#ea580c';

  return (
    <div style={{
      background: '#1a0800', borderRadius: 14, padding: '1.25rem 1.5rem',
      marginBottom: '1.5rem', fontFamily: "'Fira Code','Courier New',monospace",
      fontSize: '0.88rem', lineHeight: 1.8,
      boxShadow: '0 4px 20px rgba(0,0,0,0.2)', whiteSpace: 'pre-wrap',
    }}>
      {parts.map((part, i) => {
        if (i === parts.length - 1) {
          return <span key={i} style={{ color: '#fed7aa' }}>{part}</span>;
        }
        return (
          <span key={i}>
            <span style={{ color: '#fed7aa' }}>{part}</span>
            <span style={{
              display: 'inline-block', minWidth: 80, padding: '1px 10px',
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

export default function DSWhyDataStructuresLessonPage() {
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
