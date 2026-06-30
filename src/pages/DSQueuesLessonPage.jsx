import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

const MAX_HEARTS = 5;

const SLIDES = [
  {
    type: 'theory',
    title: 'What Is a Queue? - First In, First Out (FIFO) 🚶',
    text: 'A queue is a linear data structure where items are added at one end (the BACK / "rear") and removed from the OTHER end (the FRONT). This is the exact opposite removal rule from a stack - and it models an enormous number of real situations: the literal line at a checkout counter is a queue.\n\nThe FIFO principle - First In, First Out:\n  Whatever item was added EARLIEST is always the FIRST one to come back out. Compare directly\n  to the stack from the previous lesson: a stack is LIFO (most recent out first); a queue is\n  FIFO (earliest out first) - same shape of operations, opposite removal order.\n\nThe four core operations:\n  enqueue(item)  - add an item to the BACK of the queue\n  dequeue()      - remove AND return the item at the FRONT of the queue\n  front()        - return the FRONT item WITHOUT removing it (also called "peek()")\n  isEmpty()      - true if the queue has no items at all\n\nVisualizing enqueue and dequeue:\n  enqueue("A")     enqueue("B")     enqueue("C")     dequeue() → "A"   dequeue() → "B"\n  FRONT      BACK   FRONT      BACK  FRONT      BACK   FRONT     BACK   FRONT    BACK\n  [ A ]            [ A | B ]         [ A | B | C ]    [ B | C ]        [ C ]\n  // "A" came OUT first - it was the FIRST one enqueued. That is FIFO, in action.\n\nWhy this models so many real-world systems:\n  Checkout lines, printer job queues, customer support tickets, and task schedulers all share\n  one property: fairness by arrival order - whoever (or whatever) arrived first should be\n  served first. A queue is the data structure that enforces exactly that guarantee.',
    bullets: [
      '🚶 Queue: FIFO - First In, First Out; add at the BACK, remove from the FRONT',
      '🔄 Opposite of a stack: same four-operation shape, but removal happens from the OPPOSITE end',
      '🎫 Real-world model: checkout lines, printer queues, support tickets - fairness by arrival order',
      '🔝 Four core operations: enqueue(item), dequeue(), front(), isEmpty()',
    ],
    tip: 'The cleanest way to remember the stack/queue distinction is this: both structures restrict you to adding at one specific end - but a STACK also restricts removal to that SAME end (LIFO), while a QUEUE restricts removal to the OPPOSITE end (FIFO). Every difference in their real-world uses - undo history vs. task scheduling, call stacks vs. print queues - traces back to this one structural choice about which end removal happens from.',
  },
  {
    type: 'theory',
    title: 'The Queue ADT - Operations and Their Contracts ⚙️',
    text: 'Exactly like the Stack ADT, a Queue is defined by its operations and guarantees - independent of implementation. Several different implementations (covered next) all satisfy this same contract.\n\nThe formal Queue ADT contract:\n  enqueue(item): void      - adds item to the back; size increases by 1\n  dequeue(): item            - removes and returns the front item; size decreases by 1\n  front(): item               - returns the front item; size UNCHANGED\n  isEmpty(): boolean           - true exactly when size is 0\n  size: number                 - current item count\n\n  AXIOM (the defining behavioural law of a queue):\n      enqueue(x); ...; dequeue()  // eventually returns x - but ONLY after every item\n                                    // enqueued BEFORE x has already been dequeued\n\nPreconditions - what happens on an EMPTY queue?\n  class Queue {\n      dequeue() {\n          if (this.isEmpty()) throw new Error("Queue underflow - cannot dequeue an empty queue");\n      }\n      front() {\n          if (this.isEmpty()) throw new Error("Queue is empty - nothing at the front");\n      }\n  }\n  // Same precondition-enforcement principle as the Stack ADT: fail LOUDLY, at the exact call\n  // site of the mistake, rather than silently returning null or undefined.\n\nWhy the implementation underneath is interchangeable:\n  Any code written against "enqueue/dequeue/front/isEmpty" works identically no matter which\n  concrete implementation backs it - array-based, linked-list-based, or circular-buffer-based,\n  all covered in this lesson. This is Liskov Substitution applied to data structures again.',
    bullets: [
      '⚙️ Queue ADT: enqueue, dequeue, front, isEmpty, size - defined by behaviour, not implementation',
      '📐 Core axiom: items dequeue in the EXACT order they were enqueued - earliest first, always',
      '🚨 dequeue()/front() on an empty queue should THROW - same fail-loudly principle as stacks',
      '🔄 Any of the implementations in this lesson can be swapped in without changing calling code',
    ],
    tip: 'It is worth explicitly noticing that a Queue and a Stack share the exact same FOUR-operation shape (add-one-end, remove-one-end, peek, isEmpty) and the exact same precondition-enforcement philosophy (throw on empty, don\'t return a sentinel). The entire conceptual distance between "I just learned stacks" and "I am now learning queues" is really just one rule: which end does removal happen from? Keeping this tight parallel in mind will make every implementation in this lesson feel familiar rather than new.',
  },
  {
    type: 'theory',
    title: 'The Array Pitfall - Why a Naive Array Queue Is Slow 🐌',
    text: 'The most obvious way to implement a queue is to wrap a plain array, enqueueing with push() and dequeueing with shift(). This works correctly - but it has a serious, easy-to-miss performance trap.\n\nThe naive (and BROKEN-PERFORMANCE) implementation:\n  class NaiveQueue {\n      #items = [];\n      enqueue(item) { this.#items.push(item); }      // O(1) - append to the END, fine\n      dequeue()     { return this.#items.shift(); }    // ❌ O(n) - removes from the FRONT!\n  }\n\nWhy shift() is O(n) - recall this exact lesson from the Linked Lists material:\n  Removing the FIRST element of an array means every OTHER element must shift down by one\n  index to fill the gap - the JS engine must touch and move every remaining element, every\n  single time you dequeue. For a queue processing thousands of items, this turns what SHOULD\n  be a fast O(1) operation into a slow O(n) one, repeated on every single dequeue call.\n\nThe two-pointer trick - a cheap partial fix:\n  class IndexQueue {\n      #items = [];\n      #frontIndex = 0;                            // track the LOGICAL front without shifting\n      enqueue(item) { this.#items.push(item); }\n      dequeue() {\n          const value = this.#items[this.#frontIndex];\n          this.#frontIndex++;                        // just move the pointer - O(1)!\n          return value;\n      }\n  }\n  // Faster, but the underlying array NEVER shrinks from the front - dequeued slots sit wasted\n  // forever, growing memory usage unboundedly for a long-running queue. Not a complete fix.\n\nThe two REAL solutions, covered next:\n  A LINKED LIST (using both ends correctly) and a CIRCULAR BUFFER (a fixed array that wraps\n  around) both solve this properly, with true O(1) enqueue AND dequeue, and no wasted memory.',
    bullets: [
      '🐌 Naive array queue: enqueue via push() is O(1), but dequeue via shift() is O(n) - a real performance trap',
      '🔁 shift() must move EVERY remaining element down by one index - the exact cost discussed in Linked Lists',
      '🩹 Tracking a #frontIndex avoids shifting, but wastes memory - dequeued slots are never reclaimed',
      '✅ Real fixes: a properly-built linked list, or a circular buffer - both covered next, both true O(1)',
    ],
    tip: 'This slide exists specifically because "just use array.shift() for a queue" is one of the most common, genuinely costly mistakes in real JavaScript code - and it is easy to miss because shift() RETURNS the correct value every time; the bug is purely a hidden performance one, not a correctness one. If you ever profile a slow piece of code and find array.shift() being called in a hot loop, that is almost always a sign a proper queue implementation (linked list or circular buffer) is needed instead.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: "JavaScript's array method that removes the FIRST element - the method a naive queue's dequeue() would use, at a hidden O(n) cost - is called __________.",
    codeParts: ['// A naive queue dequeues using __________ - which is secretly O(n), not O(1):\n\nclass NaiveQueue {\n    #items = [];\n    enqueue(item) {\n        this.#items.push(item);   // O(1) - appends to the end, fine\n    }\n    dequeue() {\n        return this.#items.', '();   // ❌ O(n) - every remaining element must move down one index\n    }\n}\n\nconst q = new NaiveQueue();\nq.enqueue("A"); q.enqueue("B");\nq.', '();   // "A" - correct result, but an expensive way to get it'],
    answer: 'shift',
    tiles: ['shift', 'pop', 'splice', 'slice'],
  },
  {
    type: 'theory',
    title: 'Implementing a Queue with a Linked List - LinkedQueue 🔗',
    text: 'A linked list can implement a queue with true O(1) enqueue AND dequeue - but, unlike a stack, a queue genuinely needs BOTH a head reference AND a tail reference, because enqueue and dequeue happen at OPPOSITE ends.\n\nThe full implementation:\n  class LinkedQueue {\n      #head = null;     // the FRONT - dequeue() removes from here\n      #tail = null;     // the BACK - enqueue() adds here\n      #size = 0;\n\n      enqueue(item) {\n          const node = { value: item, next: null };\n          if (this.#tail) this.#tail.next = node;   // attach after the CURRENT tail\n          else this.#head = node;                     // special case: queue was empty\n          this.#tail = node;                          // new node becomes the new tail\n          this.#size++;\n      }\n      dequeue() {\n          if (this.isEmpty()) throw new Error("Queue underflow");\n          const value = this.#head.value;\n          this.#head = this.#head.next;               // move forward - O(1)\n          if (!this.#head) this.#tail = null;          // queue just became empty - reset tail too\n          this.#size--;\n          return value;\n      }\n      front() {\n          if (this.isEmpty()) throw new Error("Queue is empty");\n          return this.#head.value;\n      }\n      isEmpty() { return this.#head === null; }\n      get size() { return this.#size; }\n  }\n\nWhy a stack needed only ONE end, but a queue needs BOTH:\n  LinkedStack used only the head, because push AND pop both happened at the SAME end. A queue\'s\n  enqueue and dequeue happen at OPPOSITE ends - enqueue at the tail (O(1) because we keep a\n  tail reference), dequeue at the head (O(1) because singly linked lists remove from the head\n  cheaply). Without a tail reference, enqueue would require an O(n) walk to find the last node\n  every single time - exactly the weakness the Linked Lists lesson warned about.',
    bullets: [
      '🔗 LinkedQueue: enqueue at the TAIL, dequeue at the HEAD - true O(1) for both, every time',
      '🆚 Unlike LinkedStack (one end only), a queue genuinely needs BOTH head and tail references',
      '🧹 Special case: when the last item is dequeued, both head AND tail must reset to null',
      '⚠️ Without a tail reference, enqueue would need an O(n) walk to find the last node - same trap as before',
    ],
    tip: 'Notice the parallel with the previous lesson\'s SinglyLinkedList class, which also kept both a head and a tail for exactly this reason: append() needed O(1) access to the end. A queue is really just "a linked list, used in the specific pattern of always appending at the tail and always removing from the head" - you are not learning a new structure so much as recognizing a new, very common USAGE PATTERN of a structure you already fully understand.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: "A LinkedQueue needs BOTH ends of its linked list: enqueue() adds at the tail, while dequeue() removes from the __________ - the two operations happen at opposite ends, which is exactly what makes the queue FIFO instead of LIFO.",
    codeParts: ['// dequeue() removes from the __________ - the OPPOSITE end from enqueue():\n\nclass LinkedQueue {\n    #head = null;\n    #tail = null;\n\n    enqueue(item) {\n        const node = { value: item, next: null };\n        if (this.#tail) this.#tail.next = node;\n        else this.#', ' = node;\n        this.#tail = node;\n    }\n    dequeue() {\n        const value = this.#', '.value;\n        this.#', ' = this.#', '.next;   // O(1) - move forward from the front\n        return value;\n    }\n}\n\n// enqueue → tail (the back); dequeue → head (the front) - opposite ends, hence FIFO.'],
    answer: 'head',
    tiles: ['head', 'tail', 'next', 'front'],
  },
  {
    type: 'theory',
    title: 'Implementing a Queue with a Circular Buffer 🔄',
    text: 'A circular buffer (or "ring buffer") implements a queue using a FIXED-SIZE array and two index pointers that WRAP AROUND using the modulo operator - avoiding both the shifting cost of a naive array and the per-node memory overhead of a linked list.\n\nThe full implementation:\n  class CircularQueue {\n      #buffer;\n      #front = 0;        // index of the current front item\n      #count = 0;        // how many items are currently stored\n      #capacity;\n\n      constructor(capacity) {\n          this.#capacity = capacity;\n          this.#buffer = new Array(capacity);\n      }\n      enqueue(item) {\n          if (this.#count === this.#capacity) throw new Error("Queue is full");\n          const backIndex = (this.#front + this.#count) % this.#capacity;   // WRAP with %\n          this.#buffer[backIndex] = item;\n          this.#count++;\n      }\n      dequeue() {\n          if (this.isEmpty()) throw new Error("Queue underflow");\n          const value = this.#buffer[this.#front];\n          this.#front = (this.#front + 1) % this.#capacity;                  // WRAP with %\n          this.#count--;\n          return value;\n      }\n      isEmpty() { return this.#count === 0; }\n  }\n\nVisualizing the "wrap-around" - a capacity-4 buffer:\n  Indices:     [ 0 ][ 1 ][ 2 ][ 3 ]\n  After enqueue A,B,C:  [ A ][ B ][ C ][ _ ]   front=0, count=3\n  After dequeue() twice: [ _ ][ _ ][ C ][ _ ]   front=2, count=1\n  enqueue(D), enqueue(E):  D goes to index 3, E WRAPS AROUND to index 0 - using (3+1)%4 = 0!\n  Final:                [ E ][ _ ][ C ][ D ]   front=2, count=3\n\nWhy this is the preferred real-world implementation:\n  No shifting (O(1) enqueue/dequeue, like the linked list), AND contiguous, cache-friendly\n  memory with zero per-item pointer overhead (like a plain array) - circular buffers combine\n  the best properties of both previous approaches, at the cost of needing a FIXED maximum size\n  chosen in advance (or a resizing strategy, similar to a dynamic array, if growth is needed).',
    bullets: [
      '🔄 Circular buffer: fixed-size array + front/count indices that WRAP using the modulo (%) operator',
      '📐 enqueue: backIndex = (front + count) % capacity - wraps back to index 0 once it overflows the array',
      '⚡ True O(1) enqueue/dequeue, contiguous cache-friendly memory, zero pointer overhead per item',
      '📦 Trade-off: needs a fixed maximum capacity chosen in advance (or a resize strategy for growth)',
    ],
    tip: 'The modulo operator is doing all the conceptual work in this implementation: `(index + 1) % capacity` is the standard idiom for "advance by one, but wrap back to 0 once you reach the end" - you will see this exact pattern any time something needs to cycle through a fixed set of slots indefinitely. Circular buffers are the standard real-world choice for audio/video streaming buffers, network packet buffers, and any producer/consumer system with a bounded, known buffer size - situations where allocating a new linked-list node for every single item would add unnecessary overhead.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'A circular buffer wraps an index back to 0 once it reaches the end of the array, using the __________ operator: nextIndex = (index + 1) __________ capacity.',
    codeParts: ['// A circular buffer wraps around using the __________ operator:\n\nclass CircularQueue {\n    #buffer; #front = 0; #count = 0; #capacity;\n\n    enqueue(item) {\n        const backIndex = (this.#front + this.#count) ', ' this.#capacity;   // wraps automatically\n        this.#buffer[backIndex] = item;\n        this.#count++;\n    }\n    dequeue() {\n        const value = this.#buffer[this.#front];\n        this.#front = (this.#front + 1) ', ' this.#capacity;   // wraps back to 0 at the end\n        this.#count--;\n        return value;\n    }\n}\n\n// In a capacity-4 buffer, index 3 + 1 wraps to 0: (3 + 1) ', ' 4 === 0'],
    answer: '%',
    tiles: ['%', '/', '*', '-'],
  },
  {
    type: 'theory',
    title: 'The Deque - A Double-Ended Queue ↔️',
    text: 'A deque (pronounced "deck," short for Double-Ended QUEue) generalizes both the stack AND the queue: items can be added or removed from EITHER end, giving you four operations instead of two.\n\nThe four core deque operations:\n  addFront(item)     - add to the FRONT\n  addBack(item)       - add to the BACK\n  removeFront()       - remove and return from the FRONT\n  removeBack()         - remove and return from the BACK\n\nWhy a deque subsumes both a stack and a queue:\n  Using ONLY addBack() and removeBack()  → behaves exactly like a STACK (LIFO from one end)\n  Using ONLY addBack() and removeFront() → behaves exactly like a QUEUE (FIFO)\n  A deque is strictly MORE flexible - any algorithm needing stack OR queue behaviour can use\n  one, and some algorithms (sliding window problems, covered next) genuinely need BOTH ends.\n\nImplementing a deque with a doubly linked list - every operation O(1):\n  class Deque {\n      #head = null; #tail = null;\n      addFront(item) { /* same shape as LinkedStack.push(), but explicitly at #head */ }\n      addBack(item)  { /* same shape as LinkedQueue.enqueue(), explicitly at #tail */ }\n      removeFront()  { /* same shape as LinkedQueue.dequeue() / LinkedStack.pop() */ }\n      removeBack()   { /* needs #tail.prev - ONLY possible because the list is DOUBLY linked! */ }\n  }\n  // removeBack() in O(1) is EXACTLY the capability that made doubly linked lists worth their\n  // extra memory overhead, back in the Linked Lists lesson - this is where that payoff appears.\n\nJavaScript\'s built-in Array as an (imperfect) deque:\n  Array supports all four conceptually: push/pop (back) and unshift/shift (front) - but\n  unshift()/shift() are O(n), exactly like the naive queue earlier in this lesson. A REAL O(1)\n  deque in JavaScript needs a doubly linked list or a circular buffer, not a plain Array.',
    bullets: [
      '↔️ Deque: add/remove from EITHER end - addFront, addBack, removeFront, removeBack',
      '🎭 Using only one end\'s pair makes a deque behave like a stack OR a queue - it subsumes both',
      '🔗 A doubly linked list gives O(1) for ALL FOUR operations - removeBack() needs that .prev pointer',
      '⚠️ JS Array\'s unshift()/shift() make it an O(n)-at-the-front deque - fine for small data, not for hot loops',
    ],
    tip: 'The deque is the perfect capstone for everything covered in the last two lessons: it only becomes efficient at BOTH ends once you have a doubly linked list (from the Linked Lists lesson) specifically because removeBack() requires walking backward from the tail using .prev - something a singly linked list cannot do in O(1). If you ever find yourself needing fast operations at both the front AND the back of a sequence (which comes up constantly, as the next slide shows), recognizing "this is a deque problem" should immediately bring to mind "doubly linked list or circular buffer," not a plain Array.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: "A deque's removeBack() can run in O(1) only when it is built on a __________ linked list - a singly linked list has no way to reach the node before the tail without walking from the head.",
    codeParts: ["// removeBack() needs a __________ linked list - the .prev pointer is what makes it O(1):\n\nclass Deque {\n    #head = null;\n    #tail = null;\n\n    removeBack() {\n        const value = this.#tail.value;\n        this.#tail = this.#tail.prev;     // ONLY possible on a ", ' linked list - uses .prev directly\n        if (this.#tail) this.#tail.next = null;\n        else this.#head = null;\n        return value;\n    }\n}\n\n// On a SINGLY linked list, finding the node before the tail needs an O(n) walk from the head -\n// only a ', " linked list's .prev pointer gives O(1) removeBack()."],
    answer: 'doubly',
    tiles: ['doubly', 'singly', 'circular', 'sentinel'],
  },
  {
    type: 'theory',
    title: 'Application 1 - Breadth-First Search (BFS) 🌐',
    text: 'Breadth-First Search explores a graph or tree level by level - visiting everything ONE step away before anything TWO steps away. This is the queue\'s mirror-image counterpart to the stack-based DFS from the previous lesson, and the contrast between them is one of the most important ideas in this entire course.\n\nIterative BFS, using a queue:\n  function bfs(startNode) {\n      const queue = [startNode];          // a QUEUE - enqueue at the back, dequeue from the front\n      const visited = new Set([startNode]);\n      while (queue.length > 0) {\n          const node = queue.shift();      // dequeue - visit the EARLIEST discovered node\n          console.log(node.value);\n          for (const neighbor of node.neighbors) {\n              if (!visited.has(neighbor)) {\n                  visited.add(neighbor);\n                  queue.push(neighbor);     // enqueue - added to the BACK, visited LAST\n              }\n          }\n      }\n  }\n  // (In real production code, queue.shift() here would be replaced with a proper O(1) queue -\n  // a LinkedQueue or CircularQueue - exactly to avoid the O(n) pitfall from earlier in this lesson.)\n\nDFS vs BFS - the ENTIRE difference is one word: stack vs queue:\n  DFS (previous lesson):  pop the MOST recently discovered node  → dives DEEP down one path first\n  BFS (this lesson):      dequeue the EARLIEST discovered node    → spreads WIDE, level by level\n  Literally the same traversal skeleton - only the data structure choice changes the SHAPE of\n  the exploration.\n\nWhy BFS specifically finds the SHORTEST path (in an unweighted graph):\n  Because BFS visits every node exactly 1 step away before any node 2 steps away, the FIRST\n  time it reaches any given node is guaranteed to be via the shortest possible path - this is\n  exactly why BFS, not DFS, is the standard algorithm for "shortest route" problems on\n  unweighted graphs (social network "degrees of separation," word ladders, maze shortest-path).',
    bullets: [
      '🌐 BFS: explores level by level - a queue ensures the EARLIEST discovered node is visited next',
      '🔄 DFS vs BFS: the algorithm skeleton is IDENTICAL - only swapping a stack for a queue changes the order',
      '📏 BFS guarantees the SHORTEST path in an unweighted graph - the first visit is always via the fewest steps',
      '🗺️ Real uses: shortest route in a maze, "degrees of separation" in a social graph, word ladder puzzles',
    ],
    tip: 'The DFS-vs-BFS contrast is one of the highest-value things to internalize from these last two lessons combined: the exact same 10 lines of traversal code produce two completely different exploration strategies depending on ONE choice - stack (LIFO) versus queue (FIFO). When you face a new graph or tree problem, ask "do I need to explore deep paths first" (DFS - a stack, often via plain recursion) or "do I need the shortest/widest exploration first" (BFS - a queue) - that single question usually tells you which structure to reach for immediately.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'Changing a graph traversal from depth-first to breadth-first requires swapping the underlying data structure from a stack to a __________ - the rest of the algorithm stays nearly identical.',
    codeParts: ['// Swapping a stack for a __________ turns DFS into BFS - same skeleton, different order:\n\nfunction bfs(startNode) {\n    const ', ' = [startNode];          // a ', ', not a stack - FIFO order\n    const visited = new Set([startNode]);\n\n    while (', '.length > 0) {\n        const node = ', '.shift();        // dequeue the EARLIEST discovered node\n        for (const neighbor of node.neighbors) {\n            if (!visited.has(neighbor)) {\n                visited.add(neighbor);\n                ', '.push(neighbor);      // enqueue - visited LAST, explored LAST\n            }\n        }\n    }\n}'],
    answer: 'queue',
    tiles: ['queue', 'stack', 'deque', 'heap'],
  },
  {
    type: 'theory',
    title: 'Application 2 - Task Scheduling and Sliding Window Maximum 📋',
    text: 'Beyond BFS, queues and deques power task scheduling systems and a clever, highly efficient pattern for tracking a maximum (or minimum) across a moving window of data.\n\nTask scheduling - round-robin, built directly on a queue:\n  function roundRobin(tasks, timeSlice) {\n      const queue = [...tasks];                  // every task starts in the queue, in arrival order\n      while (queue.length > 0) {\n          const task = queue.shift();              // take the task that has waited LONGEST\n          const remaining = task.run(timeSlice);     // give it one time slice\n          if (remaining > 0) queue.push(task);        // not done? - back of the line, FAIRLY\n      }\n  }\n  // This is literally how many OS process schedulers and print spoolers ensure fairness: every\n  // task gets a turn before any task gets a SECOND turn - exactly the FIFO guarantee of a queue.\n\nSliding Window Maximum - a deque solves it in O(n), not O(n·k):\n  Given an array and a window size k, find the maximum value in EVERY window of size k as it\n  slides across the array. A brute-force re-scan of each window is O(n·k). A MONOTONIC DEQUE\n  (storing INDICES, kept in decreasing-value order) solves it in O(n) total:\n\n  function maxSlidingWindow(nums, k) {\n      const deque = [];      // stores indices; front always holds the CURRENT window\'s maximum\n      const result = [];\n      for (let i = 0; i < nums.length; i++) {\n          while (deque.length && deque[0] <= i - k) deque.shift();          // drop indices that fell out of the window\n          while (deque.length && nums[deque[deque.length-1]] <= nums[i]) deque.pop();   // drop smaller values from the back\n          deque.push(i);\n          if (i >= k - 1) result.push(nums[deque[0]]);                       // front = max of current window\n      }\n      return result;\n  }\n  // Removing from BOTH the front (expired indices) and the back (smaller values) is EXACTLY\n  // why this needs a deque rather than a plain queue or stack - neither alone supports both ends.',
    bullets: [
      '📋 Round-robin scheduling: a queue ensures every task gets ONE turn before any task gets a second turn',
      '🖨️ Print spoolers, CPU schedulers: the exact same FIFO fairness guarantee, applied to real systems',
      '📈 Sliding Window Maximum: a monotonic DEQUE solves it in O(n) total - not O(n·k) brute force',
      '↔️ Needs BOTH ends: drop expired indices from the FRONT, drop smaller values from the BACK - only a deque does both',
    ],
    tip: 'The Sliding Window Maximum pattern is the deque\'s equivalent of the monotonic stack from the previous lesson, and the same amortized-cost reasoning applies: although there are two while loops nested inside the for loop, each index is pushed onto the deque exactly once and removed (from either end) at most once across the entire run - so the total work remains O(n), not O(n·k). Recognizing "I need the current max/min of a moving window" as the signal for a monotonic deque is one of the more advanced but extremely high-value pattern recognitions in this entire data structures course.',
  },
  {
    type: 'theory',
    title: 'Priority Queues - A Quick Preview (Not Strictly FIFO) ⛰️',
    text: 'A priority queue is a queue-LIKE structure where each item has a PRIORITY, and dequeue always returns the highest (or lowest) priority item - NOT necessarily the one that arrived first. It is worth knowing about now, even though its real implementation (a heap) is covered in a later lesson.\n\nWhy it is not a "real" FIFO queue:\n  const pq = new PriorityQueue();\n  pq.enqueue("low-priority task", 5);\n  pq.enqueue("URGENT task", 1);          // lower number = higher priority, in this example\n  pq.dequeue();    // "URGENT task" comes out FIRST - even though it was enqueued SECOND!\n  // A plain Queue would have returned "low-priority task" first (it arrived first) - a\n  // PRIORITY queue deliberately breaks the FIFO guarantee in favour of priority order.\n\nWhy a naive array/sorted-list implementation is not good enough:\n  Keeping items SORTED by priority would make dequeue O(1) (just take the front), but inserting\n  a new item in the correct sorted position is O(n) - and keeping an UNSORTED list makes\n  insertion O(1) but dequeue (find-the-minimum) O(n). Neither naive approach gives O(log n) for\n  BOTH operations - that balance is exactly what a HEAP (a later lesson) is specifically built\n  to provide.\n\nReal-world priority queue uses, to look forward to:\n  Dijkstra\'s shortest-path algorithm, CPU task scheduling by priority level, hospital emergency\n  room triage (most critical patient seen first, not first-arrived), and event simulation\n  systems (process the next-soonest event, regardless of when it was scheduled) all rely on\n  priority queues rather than plain FIFO queues.',
    bullets: [
      '⛰️ Priority queue: dequeue returns the HIGHEST-priority item, NOT necessarily the earliest-arrived one',
      '🚑 Real model: ER triage - most critical patient first, regardless of arrival order',
      '⚖️ Naive sorted/unsorted lists can\'t give O(log n) for BOTH insert and dequeue - that needs a heap',
      '🔮 Previewed here, fully built in the upcoming Heaps & Priority Queues lesson',
    ],
    tip: 'It is worth flagging the name collision explicitly: a "priority queue" is NOT a queue in the FIFO sense this entire lesson has been building - it borrows the word "queue" only because it shares the enqueue/dequeue VOCABULARY, while completely replacing the underlying ORDERING rule. Keeping FIFO queues, LIFO stacks, and priority-ordered priority queues mentally distinct (despite the similar-sounding names and similar method names) will save you from a confusing bug the first time you reach for the wrong one.',
  },
  {
    type: 'theory',
    title: 'Choosing Between Stack, Queue, and Deque 🤔',
    text: 'With stacks, queues, and deques all covered now, here is the complete decision guide across all three LIFO/FIFO-family structures.\n\n                   STACK                  QUEUE                    DEQUE\n  Add               one end (top)          one end (back)            either end\n  Remove            SAME end (top)          OPPOSITE end (front)     either end\n  Order             LIFO                    FIFO                      either, by usage\n  Best array impl   end of array            circular buffer           circular buffer\n  Best linked impl  singly, head-only        singly, head+tail        doubly linked\n  Classic use       undo, call stack, DFS    BFS, scheduling, buffering  sliding window, both-end access\n\nThe decision questions, in order:\n  1. Do I need items processed in REVERSE arrival order (most recent matters most)? → STACK\n  2. Do I need items processed in ARRIVAL order (fairness, earliest matters most)? → QUEUE\n  3. Do I need EFFICIENT access/removal at BOTH ends simultaneously? → DEQUE\n  4. Do I need the HIGHEST/LOWEST priority item regardless of arrival order? → priority queue\n     (a heap, not covered in full until the next relevant lesson)\n\nA quick gut-check for picking the right one:\n  If you can answer "what comes out next?" with "whatever I just added" → stack.\n  If your answer is "whatever has been waiting longest" → queue.\n  If your answer genuinely depends on which end you are asking about → deque.\n  If your answer is "whatever matters most, regardless of when it arrived" → priority queue.',
    bullets: [
      '🔝 Stack: add/remove SAME end, LIFO - undo, call stack, DFS',
      '🚶 Queue: add/remove OPPOSITE ends, FIFO - BFS, task scheduling, buffering',
      '↔️ Deque: efficient at BOTH ends - sliding window problems, anything needing stack OR queue behaviour',
      '⛰️ Priority queue: ordered by priority, not arrival - previewed, fully covered with heaps later',
    ],
    tip: 'This three-way (plus priority queue) decision guide is one of the most practically reusable mental models from the entire Data Structures course so far - an enormous number of real algorithm and systems-design questions reduce to exactly this one choice. Before reaching for a more exotic structure on a new problem, it is always worth asking these four questions first: many problems that initially look complicated turn out to be "just a queue" or "just a deque" once you correctly identify which end(s) actually matter.',
  },
  {
    type: 'complete',
    title: 'Lesson Complete! 🎉',
    text: 'Wonderful - you\'ve mastered Queues and Deques at full depth!\n\n✅ What is a queue - FIFO: First In, First Out; add at the BACK, remove from the FRONT; enqueue/dequeue/front/isEmpty - the opposite removal end from a stack\n✅ The Queue ADT - defined by operations and contracts; core axiom: items dequeue in the exact order they were enqueued; dequeue()/front() on empty should THROW\n✅ The array pitfall - naive dequeue via array.shift() is O(n), not O(1); shifting every remaining element is the exact same cost discussed in the Linked Lists lesson\n✅ shift - the JS array method behind the naive queue\'s hidden O(n) dequeue cost; the signal to recognize and avoid in hot loops\n✅ LinkedQueue - enqueue at the TAIL, dequeue at the HEAD; needs BOTH head and tail references, unlike a stack which only needs one end\n✅ head - the end a LinkedQueue dequeues from; the OPPOSITE end from where enqueue happens, which is what makes it FIFO instead of LIFO\n✅ Circular buffer - fixed-size array + front/count indices that wrap with the modulo operator; combines O(1) operations with cache-friendly contiguous memory\n✅ % (modulo) - the operator that wraps an index back to 0 once it reaches the end of a circular buffer: (index + 1) % capacity\n✅ Deque - double-ended queue; addFront/addBack/removeFront/removeBack; subsumes both stack and queue behaviour depending on which two operations you use\n✅ doubly - the kind of linked list a deque needs for O(1) removeBack(); a singly linked list cannot reach the node before its tail without an O(n) walk\n✅ BFS - explores level by level using a queue; the SAME traversal skeleton as DFS, with a stack swapped for a queue; guarantees the shortest path in an unweighted graph\n✅ queue - the data structure that turns a DFS traversal into a BFS traversal by changing only which end items are removed from\n✅ Task scheduling - round-robin scheduling, print spoolers, and CPU schedulers all rely on a queue\'s FIFO fairness guarantee\n✅ Sliding Window Maximum - a monotonic deque solves it in O(n), not O(n·k); drops expired indices from the front and smaller values from the back\n✅ Priority queues - dequeue returns highest/lowest PRIORITY, not earliest arrival; naive lists can\'t hit O(log n) for both insert and dequeue - that needs a heap, previewed for a later lesson\n✅ Choosing between them - stack: LIFO, same-end; queue: FIFO, opposite-end; deque: both ends; priority queue: ordered by priority, not arrival',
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

export default function DSQueuesLessonPage() {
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
