import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

const MAX_HEARTS = 5;

const SLIDES = [
  {
    type: 'theory',
    title: 'What Is an Abstract Data Type? 🎭',
    text: 'An Abstract Data Type (ADT) is a mathematical model for a class of data structures that share the same behavioral specification. The word "abstract" means we describe WHAT operations are possible and WHAT they do - without specifying HOW they are implemented or how data is stored in memory.\n\nThe formal definition (from Liskov & Zilles, 1974):\n  An ADT is a set of values together with a set of operations on those values,\n  where the implementation of the operations is not visible to the user.\n\nThree layers of separation:\n  LAYER 1 - ADT (the contract / specification):\n    What operations exist? What are their signatures? What do they guarantee?\n    Example: "A Stack supports push(item), pop() → item, peek() → item, isEmpty() → bool"\n\n  LAYER 2 - Data Structure (the implementation):\n    How is the data laid out in memory? Which algorithms implement each operation?\n    Example: "Stack backed by a dynamic array; top = last index; push = array.push()"\n\n  LAYER 3 - Client code (the caller):\n    Uses the ADT interface without knowing which implementation is underneath\n    Example: "stack.push(x); stack.pop(); stack.isEmpty()"\n\nWhy abstraction matters - a thought experiment:\n  Imagine you write a function that checks balanced parentheses:\n    function checkBalanced(str, stack) {\n        for (const ch of str) {\n            if ("([{".includes(ch)) stack.push(ch);\n            else if (")]}" .includes(ch) && stack.pop() !== match[ch]) return false;\n        }\n        return stack.isEmpty();\n    }\n  This function works with ANY Stack implementation - array-backed, linked-list-backed,\n  or one you haven\'t written yet. The algorithm depends only on the Stack ADT contract,\n  not on which implementation sits beneath it.\n\nHistory of ADTs:\n  1972: Barbara Liskov and John Guttag propose abstract data types at MIT\n  1974: CLU programming language - first language to formalize ADTs as a language feature\n  1980s: ADTs become the theoretical foundation for object-oriented programming\n  Today: every interface, abstract class, protocol, and trait in modern languages is an ADT\n\nThe two fundamental promises of an ADT:\n  1. BEHAVIORAL CORRECTNESS - the operations behave exactly as specified in all cases\n  2. IMPLEMENTATION INDEPENDENCE - client code never breaks when the implementation changes\n\nCore ADTs in computer science:\n  List, Stack, Queue, Deque, Priority Queue, Map (Dictionary), Set, Graph, Tree\n  These are the vocabulary of data structure design - they appear in every language,\n  every textbook, and every technical interview.',
    bullets: [
      '🎭 ADT = mathematical model: WHAT operations exist and WHAT they guarantee; NOT how implemented',
      '🔺 Three layers: ADT (contract) → Data Structure (implementation) → Client code (caller)',
      '📜 History: Liskov & Zilles 1974; foundation of OOP; every interface/abstract class is an ADT',
      '✅ Two promises: behavioral correctness (ops do what spec says) + implementation independence (swap without breaking callers)',
    ],
    tip: 'Barbara Liskov won the 2008 Turing Award (the "Nobel Prize of computing") in large part for her foundational work on abstract data types and the "Liskov Substitution Principle" (the L in SOLID). Her insight was that programs should depend on specifications (what), not implementations (how). This principle - though formalized in 1974 - remains the most important design principle in software engineering. Every time you write an interface, use dependency injection, or swap a HashMap for a TreeMap without changing calling code, you are directly applying Liskov\'s ADT insight.',
  },
  {
    type: 'theory',
    title: 'ADTs vs Data Structures vs Algorithms - The Three-Layer Model 🔺',
    text: 'Beginners frequently confuse ADTs, data structures, and algorithms. These are three distinct levels of abstraction that build on each other. Clearly separating them sharpens your thinking.\n\nThe three concepts defined precisely:\n\n  ABSTRACT DATA TYPE (ADT)\n    Level: specification / mathematical\n    Answers: WHAT operations exist? WHAT do they guarantee?\n    Example: "A Stack is a collection supporting push, pop, peek, and isEmpty.\n             push adds an item such that the next pop returns it.\n             pop removes and returns the most recently pushed item.\n             peek returns the top item without removing it.\n             isEmpty returns true iff no items remain."\n    Formal: a set of values + a set of typed operations + axioms about behavior\n\n  DATA STRUCTURE\n    Level: implementation / concrete\n    Answers: HOW is data arranged in memory? HOW are operations coded?\n    Example 1: "ArrayStack - stores items in a dynamic array; top = items.length-1;\n                push = items.push(x); pop = items.pop(); O(1) all ops amortized"\n    Example 2: "LinkedStack - stores items as linked list nodes; head = top;\n                push = new node → head; pop = head = head.next; O(1) all ops exact"\n    Both implement the same Stack ADT with different memory layouts and constants.\n\n  ALGORITHM\n    Level: procedure / computational\n    Answers: HOW do we solve a specific problem using data structures?\n    Example: "Balanced parentheses: iterate string; push openers onto a Stack;\n              on closer, pop and compare; return isEmpty() at end"\n    Algorithms USE ADTs (or data structures) as building blocks.\n    The algorithm\'s correctness depends on the ADT contract, not the implementation.\n\nThe relationship - a concrete mapping:\n  ┌─────────────────────────────────────────────────────────────────────────┐\n  │ ADT          │ Data Structure(s)                   │ Algorithms that use │\n  ├─────────────────────────────────────────────────────────────────────────┤\n  │ List         │ Array, Linked List                  │ Sorting, searching  │\n  │ Stack        │ Array-stack, Linked-stack           │ DFS, balanced parens│\n  │ Queue        │ Circular-array, Linked-queue        │ BFS, scheduling     │\n  │ Map          │ Hash Table, Red-Black Tree (TreeMap)│ Counting, caching   │\n  │ Set          │ Hash Set, BST Set, Bit Vector       │ Deduplication, join │\n  │ Prio. Queue  │ Binary Heap, Fibonacci Heap         │ Dijkstra, Prim\'s    │\n  │ Graph        │ Adj. List, Adj. Matrix, Edge List   │ BFS, DFS, Dijkstra  │\n  └─────────────────────────────────────────────────────────────────────────┘\n\nWhy the separation matters in practice:\n  // Caller code depends on Map ADT:\n  function wordCount(text, map) {   // "map" here is the Map ADT\n      for (const word of text.split(" ")) {\n          map.set(word, (map.get(word) ?? 0) + 1);\n      }\n      return map;\n  }\n  // Works with JavaScript Map, Python dict, Java HashMap, Java TreeMap...\n  // Changing the underlying structure changes performance, not correctness.',
    bullets: [
      '📋 ADT = specification (WHAT); Data Structure = implementation (HOW stored); Algorithm = procedure (HOW solved)',
      '🔄 Same Stack ADT: ArrayStack and LinkedStack - different memory layouts, identical behavioral contract',
      '🗺️  Algorithms use ADTs: balanced-parens uses Stack ADT; BFS uses Queue ADT; Dijkstra uses Priority Queue ADT',
      '⚡ Key: algorithm correctness depends on ADT contract; performance depends on which data structure implements it',
    ],
    tip: 'The three-level model (ADT → data structure → algorithm) directly maps to how you should think during technical interviews. When asked "design a system that does X," you should think first at the ADT level: "I need a Map for O(1) key lookup, a Priority Queue for scheduling, and a Queue for BFS." Then justify the implementation choice: "I\'ll use a HashMap because I don\'t need sorted keys, and a binary min-heap for the priority queue." Finally, state the algorithm. Interviewers who understand this model immediately recognize a candidate who thinks in abstractions rather than jumping to implementation details.',
  },
  {
    type: 'theory',
    title: 'The List ADT - Ordered Collection with Positional Access 📋',
    text: 'The List ADT represents an ordered (sequenced) collection of elements where each element has a specific position (index). It is the most general sequential data structure and the parent of arrays, linked lists, and dynamic lists.\n\nFormal List ADT specification:\n  Operations:\n    append(item)          → void      // add item at the END\n    prepend(item)         → void      // add item at the BEGINNING\n    insert(i, item)       → void      // insert item at position i; shift right\n    get(i)                → item      // retrieve item at position i\n    set(i, item)          → void      // replace item at position i\n    remove(i)             → item      // remove and return item at position i; shift left\n    indexOf(item)         → int       // find first position of item; -1 if not found\n    contains(item)        → bool      // true iff item exists in the list\n    size()                → int       // number of items\n    isEmpty()             → bool      // true iff size() === 0\n    clear()               → void      // remove all items\n    toArray()             → item[]    // return items as a plain array\n\n  Preconditions (what must be true BEFORE each call):\n    get(i):    0 ≤ i < size()  - otherwise: IndexOutOfBoundsException\n    set(i,x):  0 ≤ i < size()  - otherwise: IndexOutOfBoundsException\n    remove(i): 0 ≤ i < size()  - otherwise: IndexOutOfBoundsException\n    insert(i,x): 0 ≤ i ≤ size() - can insert at the end position\n\n  Postconditions (what must be true AFTER each call):\n    append(x):  get(size()-1) === x; size() increased by 1\n    remove(i):  size() decreased by 1; all elements at j > i shifted left by 1\n    get(i):     returns same value as was set(i, ...) most recently\n\n  Invariants (always true, regardless of operation history):\n    0 ≤ indexOf(x) < size() for any x that exists in the list\n    get(indexOf(x)) === x for any x that exists in the list\n\nList ADT - two primary implementations:\n\n  IMPLEMENTATION A: Dynamic Array (ArrayList)\n    get(i):     O(1) - direct index via address formula\n    set(i,x):   O(1) - direct write at address\n    append(x):  O(1) amortized - add at tail; double capacity when full\n    prepend(x): O(n) - must shift all elements right\n    insert(i,x):O(n) - must shift elements at positions ≥ i right by one\n    remove(i):  O(n) - must shift elements at positions > i left by one\n    indexOf(x): O(n) - linear scan\n    Space:      O(n) - compact; excellent cache locality\n\n  IMPLEMENTATION B: Doubly Linked List\n    get(i):     O(n) - must follow i.next pointers from head (or i.prev from tail)\n    set(i,x):   O(n) - must traverse to position i\n    prepend(x): O(1) - new node → head; head = new node\n    append(x):  O(1) - tail.next = new node; tail = new node\n    insert at known node: O(1) - update prev/next pointers\n    remove at known node: O(1) - update prev/next pointers\n    Space:      O(n) plus 2 pointers (16–24 bytes) per node overhead\n\n  The choice rule:\n    Need fast random access (get/set by index)?     → Array\n    Need fast insert/delete at known positions?      → Linked List\n    Need both?                                       → Neither is perfect; often use skip list or rope',
    bullets: [
      '📋 List ADT: ordered elements; positional (index-based) access; 11 operations; 3 types of specs (pre/post/invariant)',
      '⚡ Array List: O(1) get/set/append; O(n) prepend/insert/remove - fast access, slow structural changes',
      '🔗 Linked List: O(1) prepend/append/insert-at-node; O(n) get/set - fast structural changes, slow access',
      '📐 Preconditions protect against invalid state: get(-1) or get(size()) must throw; not silently undefined',
    ],
    tip: 'The "precondition / postcondition / invariant" specification pattern was formalized by Tony Hoare in 1969 as "Hoare Logic" and later refined by Bertrand Meyer into "Design by Contract" (DbC), the foundation of the Eiffel programming language. Modern languages implement contracts differently: Java throws IndexOutOfBoundsException on invalid index, Python raises IndexError, Rust panics or returns Option<T>. The key insight is that ADT operations are not just functions - they are promises. The caller promises to satisfy the precondition; the implementation promises to deliver the postcondition. Breaking either promise is a bug.',
  },
  {
    type: 'theory',
    title: 'The Stack ADT - Pure LIFO Behavior 📚',
    text: 'The Stack ADT is one of the simplest and most powerful ADTs. It enforces a strict Last-In-First-Out (LIFO) access discipline: you can only interact with the most recently added element. This constraint, which seems limiting, is exactly what makes stacks powerful - they model depth-first exploration, nested structure, and undo history naturally.\n\nFormal Stack ADT specification:\n  Operations:\n    push(item)  → void    // add item to the top\n    pop()       → item    // remove and return the top item\n    peek()      → item    // return the top item WITHOUT removing it\n    isEmpty()   → bool    // true iff no items\n    size()      → int     // number of items\n\n  Preconditions:\n    pop():  !isEmpty()  - popping from empty stack = stack underflow error\n    peek(): !isEmpty()  - peeking empty stack = error\n\n  Postconditions:\n    push(x):   peek() === x; size() increased by 1\n    pop():     returned value = previous peek(); size() decreased by 1\n\n  Key axioms (mathematically precise behavior):\n    push(x); pop() = x           ← push then pop returns what was pushed\n    push(x); peek() = x          ← peek after push = what was pushed\n    push(x); push(y); pop() = y  ← LIFO: y was pushed last, so popped first\n    push(x); push(y); peek() = y ← LIFO: top is y\n\nTwo implementations of Stack ADT:\n\n  IMPLEMENTATION A: Array-backed Stack\n    class ArrayStack {\n        #items = []; // private - no caller can access this directly!\n\n        push(item)  { this.#items.push(item); }   // O(1) amortized\n        pop()       {\n            if (this.isEmpty()) throw new Error("Stack underflow");\n            return this.#items.pop();             // O(1)\n        }\n        peek()      {\n            if (this.isEmpty()) throw new Error("Stack is empty");\n            return this.#items.at(-1);            // O(1)\n        }\n        isEmpty()   { return this.#items.length === 0; } // O(1)\n        size()      { return this.#items.length; }       // O(1)\n    }\n\n  IMPLEMENTATION B: Linked-List-backed Stack\n    class LinkedStack {\n        #head = null; // top = head of linked list\n        #size = 0;\n\n        push(item) {\n            this.#head = { value: item, next: this.#head }; // O(1) exact\n            this.#size++;\n        }\n        pop() {\n            if (this.isEmpty()) throw new Error("Stack underflow");\n            const value = this.#head.value;\n            this.#head  = this.#head.next; // O(1) exact - just move head pointer\n            this.#size--;\n            return value;\n        }\n        peek()    { if (this.isEmpty()) throw new Error(); return this.#head.value; }\n        isEmpty() { return this.#head === null; }\n        size()    { return this.#size; }\n    }\n\nBoth satisfy the Stack ADT contract exactly. Performance difference:\n  ArrayStack:  push O(1) amortized (occasional doubling); peak memory = 2× when just doubled\n  LinkedStack: push O(1) exact (no amortization needed); extra 8–16 bytes per node for the pointer\n\nWhen to choose which implementation:\n  ArrayStack:  when you know a reasonable maximum size OR prefer cache-friendly memory\n  LinkedStack: when you need EXACTLY O(1) push with no amortization spikes (real-time systems)\n\nStack ADT - real applications:\n  Call stack (every programming language runtime), balanced parentheses, DFS, undo/redo,\n  browser history, function argument evaluation (RPN calculators), HTML/XML parsing',
    bullets: [
      '📚 Stack ADT: push/pop/peek/isEmpty/size - 5 operations; LIFO guaranteed by axioms, not assumption',
      '🔒 Information hiding: #items is private; caller cannot access index 0 directly; must use push/pop/peek',
      '⚡ ArrayStack vs LinkedStack: both O(1) all ops; array = amortized (spikes); linked = exact (pointer overhead)',
      '📐 Axioms encode LIFO: push(x); push(y); pop() = y - mathematical proof that the contract enforces LIFO',
    ],
    tip: 'The reason pop() throws on an empty stack (rather than returning null or undefined) is a deliberate ADT design choice. Returning null on underflow violates the postcondition: "pop() returns the most recently pushed item" - if there is no item, the postcondition cannot be satisfied. Throwing an exception forces the CALLER to check isEmpty() before popping - which is the caller\'s responsibility (the precondition). This is "fail fast" design: exposing bugs immediately at the point of misuse rather than silently propagating null values that crash somewhere else. Returning a sentinel value (null) would make the Stack "safe" to call but hide logic errors in the caller.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'The List ADT operation __________(i) retrieves the element at position i without modifying the list. It must satisfy the precondition 0 ≤ i < size() and the postcondition that it returns the same value that was most recently set at position i. In an array-backed List, __________(i) runs in O(1); in a linked-list-backed List, __________(i) runs in O(n).',
    codeParts: ['// List ADT - two implementations of the same __________(i) contract:\n\n// IMPLEMENTATION A: Array-backed List - O(1) __________()\nclass ArrayList {\n    #items;\n    constructor()        { this.#items = []; }\n    append(item)         { this.#items.push(item); }\n    ', '(i) {\n        if (i < 0 || i >= this.#items.length)\n            throw new RangeError(`Index ${i} out of bounds [0, ${this.#items.length})`);\n        return this.#items[i];   // O(1) - direct address calculation\n    }\n    set(i, item) {\n        if (i < 0 || i >= this.#items.length)\n            throw new RangeError(`Index ${i} out of bounds`);\n        this.#items[i] = item;   // O(1) - direct write\n    }\n    size()  { return this.#items.length; }\n    isEmpty(){ return this.#items.length === 0; }\n}\n\n// IMPLEMENTATION B: Linked-List-backed List - O(n) __________()\nclass LinkedList {\n    #head = null;\n    #size = 0;\n    append(item)  {\n        const node = { value: item, next: null };\n        if (!this.#head) { this.#head = node; }\n        else { let cur = this.#head; while (cur.next) cur = cur.next; cur.next = node; }\n        this.#size++;\n    }\n    ', '(i) {\n        if (i < 0 || i >= this.#size)\n            throw new RangeError(`Index ${i} out of bounds [0, ${this.#size})`);\n        let cur = this.#head;\n        for (let j = 0; j < i; j++) cur = cur.next;  // O(n) - follow i pointers\n        return cur.value;\n    }\n    size()  { return this.#size; }\n    isEmpty(){ return this.#size === 0; }\n}\n\n// Client code - uses the List ADT, agnostic to implementation:\nfunction printMiddle(list) {\n    const mid = Math.floor(list.size() / 2);\n    console.log("Middle element:", list.', '(mid));  // works for BOTH implementations!\n    // ArrayList: O(1) because __________(mid) is direct array access\n    // LinkedList: O(n) because __________(mid) must traverse mid pointers\n}\n\n// Same algorithm, different performance - this IS the ADT promise:\n// correctness guaranteed by the ADT contract; performance determined by the implementation'],
    answer: 'get',
    tiles: ['get', 'fetch', 'read', 'access'],
  },
  {
    type: 'theory',
    title: 'The Queue ADT - Ordered FIFO Service 🚶',
    text: 'The Queue ADT models a waiting line: items are added at the back and removed from the front. This First-In-First-Out (FIFO) discipline is fundamental to fair scheduling, level-order processing, and any system where arrival order determines service order.\n\nFormal Queue ADT specification:\n  Operations:\n    enqueue(item)  → void   // add item to the BACK of the queue\n    dequeue()      → item   // remove and return item from the FRONT\n    front()/peek() → item   // return front item without removing\n    isEmpty()      → bool   // true iff no items\n    size()         → int    // number of items\n\n  Preconditions:\n    dequeue(): !isEmpty()  - dequeue from empty queue = error\n    front():   !isEmpty()  - front of empty queue = error\n\n  Key axioms:\n    enqueue(x); front() = x  ← if queue was empty, first item is at front\n    enqueue(x); enqueue(y); dequeue() = x  ← FIFO: x was enqueued first\n    enqueue(x); dequeue(); front() = first item before enqueue  ← x waits behind existing items\n\nThree implementations of Queue ADT:\n\n  IMPLEMENTATION A: Linked-List Queue (O(1) exact both ends)\n    class LinkedQueue {\n        #head = null;  // front  - dequeue removes here\n        #tail = null;  // back   - enqueue adds here\n        #size = 0;\n\n        enqueue(item) {\n            const node = { value: item, next: null };\n            if (this.#tail) this.#tail.next = node;\n            else            this.#head = node;  // was empty\n            this.#tail = node;\n            this.#size++;\n        }\n        dequeue() {\n            if (this.isEmpty()) throw new Error("Queue empty");\n            const value = this.#head.value;\n            this.#head   = this.#head.next;\n            if (!this.#head) this.#tail = null;  // became empty\n            this.#size--;\n            return value;\n        }\n        front()   { if (this.isEmpty()) throw new Error(); return this.#head.value; }\n        isEmpty() { return this.#head === null; }\n        size()    { return this.#size; }\n    }\n    // enqueue and dequeue both O(1) exact; pointer overhead per node\n\n  IMPLEMENTATION B: Circular Array Queue (better cache performance)\n    class CircularQueue {\n        #buf;    // fixed-capacity array\n        #head = 0; #tail = 0; #size = 0;\n        constructor(capacity = 16) { this.#buf = new Array(capacity); }\n\n        enqueue(item) {\n            if (this.#size === this.#buf.length) this.#grow();\n            this.#buf[this.#tail] = item;\n            this.#tail = (this.#tail + 1) % this.#buf.length;  // wrap around\n            this.#size++;\n        }\n        dequeue() {\n            if (this.isEmpty()) throw new Error("Queue empty");\n            const item  = this.#buf[this.#head];\n            this.#head  = (this.#head + 1) % this.#buf.length; // wrap around\n            this.#size--;\n            return item;\n        }\n        front()   { if (this.isEmpty()) throw new Error(); return this.#buf[this.#head]; }\n        isEmpty() { return this.#size === 0; }\n        size()    { return this.#size; }\n        #grow()   { /* reallocate 2× buffer, copy in order */ }\n    }\n    // enqueue and dequeue both O(1) amortized; array = cache-friendly\n\n  IMPLEMENTATION C: Two-Stack Queue (academic insight into composition)\n    // Enqueue onto "inbox" stack; dequeue from "outbox" stack;\n    // when outbox is empty, reverse inbox into outbox\n    // Amortized O(1) per operation; proves two Stacks can implement a Queue',
    bullets: [
      '🚶 Queue ADT: FIFO - enqueue at back, dequeue from front; peek/front views without removing',
      '🔗 Linked Queue: O(1) exact both ends (head=front, tail=back); pointer overhead per node',
      '🔄 Circular Array Queue: O(1) amortized; head+tail pointers wrap around the buffer; cache-friendly',
      '🧩 Two-Stack Queue: academic proof that two Stacks compose into a Queue; amortized O(1) per op',
    ],
    tip: 'The two-stack queue is a beautiful proof-by-construction that the Queue ADT can be built from two Stack ADTs. Enqueue always pushes onto the "inbox" stack. Dequeue pops from the "outbox" stack - if outbox is empty, pop everything from inbox onto outbox (reversing order = FIFO). Each item is moved at most twice (once inbox→outbox, once dequeued), so n operations cost at most 2n stack ops → O(1) amortized per dequeue. This shows that ADTs can be composed from other ADTs, and that multiple implementations can satisfy the same contract - even surprising ones like two stacks.',
  },
  {
    type: 'theory',
    title: 'The Priority Queue ADT - Service by Priority ⭐',
    text: 'The Priority Queue ADT maintains elements with associated priorities and always provides efficient access to the highest-priority (minimum or maximum) element. Unlike a regular Queue (FIFO), a Priority Queue serves the most urgent item next, regardless of arrival order.\n\nFormal Priority Queue ADT (min-priority version):\n  Operations:\n    insert(item, priority)  → void    // add item with given priority\n    extractMin()            → item    // remove and return the minimum-priority item\n    peekMin()               → item    // return min-priority item WITHOUT removing\n    isEmpty()               → bool\n    size()                  → int\n    decreaseKey(item, newP) → void    // decrease priority of existing item (for Dijkstra)\n\n  Preconditions:\n    extractMin(): !isEmpty()\n    peekMin():    !isEmpty()\n    decreaseKey(item, p): item exists AND newP < current priority of item\n\n  Key guarantee:\n    peekMin() always returns the item with the minimum priority\n    extractMin() always removes the item with the minimum priority\n    This must hold regardless of insertion order\n\nThree implementations compared:\n  ┌─────────────────────┬───────────────┬───────────────┬────────────────────┐\n  │ Implementation      │ insert        │ extractMin    │ peekMin            │\n  ├─────────────────────┼───────────────┼───────────────┼────────────────────┤\n  │ Unsorted array      │ O(1)          │ O(n) scan     │ O(n) scan          │\n  │ Sorted array        │ O(n) shift    │ O(1) front    │ O(1) front         │\n  │ Binary min-heap     │ O(log n)      │ O(log n)      │ O(1) peek at root  │\n  │ Fibonacci heap      │ O(1) amort.   │ O(log n) amort│ O(1)               │\n  └─────────────────────┴───────────────┴───────────────┴────────────────────┘\n\nWhy the heap wins in the general case:\n  Unsorted array: great if you only insert, terrible if you frequently extract-min\n  Sorted array: great if you rarely insert, good for extraction (front = min)\n  Binary heap: balanced middle ground - best for mixed insert+extract workloads\n  Fibonacci heap: theoretically optimal for Dijkstra; complex implementation; rarely used in practice\n\nPriority Queue with a binary heap (the standard implementation):\n  class MinPriorityQueue {\n      #heap = [];   // min-heap by priority value\n\n      insert(item, priority) {\n          this.#heap.push({ item, priority });\n          this.#bubbleUp(this.#heap.length - 1);  // O(log n)\n      }\n      extractMin() {\n          if (this.isEmpty()) throw new Error("Priority queue empty");\n          const min = this.#heap[0].item;\n          this.#heap[0] = this.#heap.pop();         // move last to root\n          if (this.#heap.length) this.#sinkDown(0); // O(log n)\n          return min;\n      }\n      peekMin()  { if (this.isEmpty()) throw new Error(); return this.#heap[0].item; }\n      isEmpty()  { return this.#heap.length === 0; }\n      size()     { return this.#heap.length; }\n      // bubbleUp and sinkDown compare .priority values\n  }\n\nPriority Queue ADT - key applications:\n  🗺️  Dijkstra\'s: extract-min gives the next-closest unvisited vertex\n  ⏰  OS task scheduler: extract-min gives the highest-priority process\n  📊  Median maintenance: two priority queues (max-heap lower half + min-heap upper half)\n  🌲  Prim\'s MST: extract-min gives the cheapest edge to add to the spanning tree\n  🏆  Top-K problems: min-heap of size K; larger elements replace current minimum\n  🔤  Huffman coding: extract the two lowest-frequency symbols to merge',
    bullets: [
      '⭐ Priority Queue ADT: insert(item, priority) + extractMin() + peekMin(); always serves minimum priority',
      '📊 Implementations: unsorted array O(1)insert/O(n)extract; sorted O(n)insert/O(1)extract; heap O(log n) both',
      '🎯 Heap wins for balanced workloads: O(log n) insert AND O(log n) extract + O(1) peek = practical sweet spot',
      '🗺️  Powers: Dijkstra (closest vertex next), OS scheduling (highest priority next), Huffman coding, Prim\'s MST',
    ],
    tip: 'The choice between Priority Queue implementations is a beautiful case study in ADT analysis. If you are building an event-driven simulator where 1000 events are inserted for every 1 extract, use an unsorted array (O(1) insert). If you are building a real-time scheduler where extractions and insertions are equally frequent, use a binary heap (O(log n) both). If you are implementing Dijkstra\'s on a dense graph and need decreaseKey for every edge relaxation, use a Fibonacci heap (O(1) amortized decreaseKey). The ADT specification is identical in all cases; the implementation choice is a performance engineering decision.',
  },
  {
    type: 'theory',
    title: 'The Map ADT - Key-Value Associations 🗺️',
    text: 'The Map ADT (also called Dictionary, Associative Array, or Hash Map in different contexts) stores key-value associations and provides efficient lookup, insertion, and deletion by key. It is arguably the most useful ADT after List - used in virtually every non-trivial program.\n\nFormal Map ADT specification:\n  Values: a set of (key, value) pairs where each key is unique\n  Operations:\n    set(key, value)    → void      // associate value with key; overwrite if key exists\n    get(key)           → value     // return value for key; throw/return null if absent\n    has(key)           → bool      // true iff key exists in map\n    delete(key)        → bool      // remove key-value pair; return true iff key existed\n    keys()             → iterable  // all keys\n    values()           → iterable  // all values\n    entries()          → iterable  // all [key, value] pairs\n    size()             → int       // number of key-value pairs\n    isEmpty()          → bool      // true iff size() === 0\n    clear()            → void      // remove all entries\n\n  Preconditions:\n    get(key):    may throw KeyError or return sentinel (null/undefined) - depends on spec\n    delete(key): safe even if key absent; returns false in that case\n\n  Key invariants:\n    After set(k,v):  get(k) === v; has(k) === true\n    After delete(k): has(k) === false; get(k) returns null or throws\n    has(k) === true iff k appears in keys()\n\nTwo primary Map implementations:\n\n  IMPLEMENTATION A: Hash Table (HashMap, unordered)\n    Internal structure: array of buckets; each bucket = linked list of (key,value) pairs\n    set(k,v):  hash(k) → bucket; update or append - O(1) average\n    get(k):    hash(k) → bucket; scan list for k - O(1) average\n    has(k):    hash(k) → bucket; scan list for k - O(1) average\n    delete(k): hash(k) → bucket; remove from list - O(1) average\n    keys():    iterate all buckets and lists - O(n)\n    Order:     no guaranteed order (but JavaScript Map maintains insertion order)\n    Worst case: O(n) if all keys collide (pathological input / bad hash function)\n\n  IMPLEMENTATION B: Balanced BST (TreeMap, ordered)\n    Internal structure: red-black tree keyed by insertion key\n    set(k,v):  insert into BST - O(log n)\n    get(k):    BST search - O(log n)\n    has(k):    BST search - O(log n)\n    delete(k): BST delete - O(log n)\n    keys():    in-order traversal - O(n) but SORTED\n    Advantage: keys() returns keys in sorted order; supports range queries (getRange(lo,hi))\n    Worst case: O(log n) guaranteed (no hash collisions possible)\n\nChoosing between HashMap and TreeMap:\n  Use HashMap when:\n    ✅ Don\'t need keys sorted\n    ✅ Need O(1) average operations (not O(log n))\n    ✅ Keys are strings, integers, or other hash-friendly types\n\n  Use TreeMap when:\n    ✅ Need keys in sorted order\n    ✅ Need range queries (all keys between "apple" and "banana")\n    ✅ Need guaranteed O(log n) worst case (not amortized)\n    ✅ Keys implement a natural ordering (Comparable)\n\nLanguage implementations:\n  JavaScript: Map (hash table; insertion-order; any key type); {} (hash table; string/Symbol keys)\n  Java:       HashMap (hash), LinkedHashMap (hash + insertion order), TreeMap (red-black tree)\n  Python:     dict (hash table; insertion-order since 3.7)\n  C++:        std::unordered_map (hash), std::map (red-black tree)',
    bullets: [
      '🗺️  Map ADT: unique keys → values; set/get/has/delete/keys/values/entries/size - 10 operations',
      '⚡ HashMap: O(1) average all ops; unordered; worst case O(n) on collision; JavaScript Map/{}',
      '🌳 TreeMap: O(log n) all ops; SORTED keys; range queries; guaranteed worst case; Java TreeMap/C++ std::map',
      '📐 Invariants: after set(k,v) → get(k)===v ∧ has(k)===true; after delete(k) → has(k)===false',
    ],
    tip: 'JavaScript\'s built-in Map maintains insertion order - a design choice that makes it behave like a LinkedHashMap in Java. This is intentional: JavaScript is used heavily for serialization (JSON), and the order of keys often matters for readability and reproducibility. Plain objects ({}) also maintain insertion order for string keys (per ECMAScript 2015 spec). This differs from Python 3.6 dicts (also insertion-ordered) and from C++\'s std::unordered_map (explicitly unordered). When you need SORTED key order, you need a TreeMap or equivalent - iteration order on a HashMap is not the same as sorted order.',
  },
  {
    type: 'theory',
    title: 'The Set ADT - Unique Membership Collection 🔵',
    text: 'The Set ADT models the mathematical concept of a set: an unordered collection of UNIQUE elements. Unlike List, order does not matter. Unlike Map, there are no associated values - just keys. The defining feature is O(1) or O(log n) membership testing and automatic deduplication.\n\nFormal Set ADT specification:\n  Values: a collection of distinct elements (no duplicates)\n  Operations:\n    add(item)          → void    // add item; if already present, no change\n    delete(item)       → bool    // remove item; return true iff item was present\n    has(item)          → bool    // true iff item is in the set\n    size()             → int     // number of distinct items\n    isEmpty()          → bool    // true iff size() === 0\n    clear()            → void    // remove all items\n    values()/entries() → iter    // iterate all elements\n\n  Set operations (mathematics → code):\n    union(other)       → Set     // S ∪ T: all elements in S or T\n    intersection(other)→ Set     // S ∩ T: elements in BOTH S and T\n    difference(other)  → Set     // S \\ T: elements in S but NOT in T\n    isSubset(other)    → bool    // true iff every element of "this" is in "other"\n\n  Key invariants:\n    After add(x):    has(x) === true; size() ≤ previous_size + 1 (may stay same if x already existed)\n    After delete(x): has(x) === false\n    ∀ x in set: has(x) === true  (no phantom elements)\n    No x appears more than once (uniqueness invariant)\n\nThree implementations of Set ADT:\n\n  IMPLEMENTATION A: Hash Set (unordered, O(1) average)\n    Internally a HashMap where value = null/undefined; only keys matter\n    add(x):    hash(x) → bucket → insert if absent - O(1) average\n    has(x):    hash(x) → bucket → check - O(1) average\n    delete(x): hash(x) → bucket → remove - O(1) average\n    union(B):  add all elements of B - O(|B|)\n    intersection(B): keep elements where B.has(x) - O(|A|)\n    JavaScript Set uses this approach.\n\n  IMPLEMENTATION B: Tree Set (sorted, O(log n))\n    Internally a BST; keys are inserted items; no values\n    add(x):    BST insert - O(log n); tree stays balanced (e.g., red-black)\n    has(x):    BST search - O(log n)\n    delete(x): BST delete - O(log n)\n    values():  in-order traversal → elements in sorted order - O(n)\n    Java TreeSet, C++ std::set use this approach.\n\n  IMPLEMENTATION C: Bit Vector Set (for small integer universes)\n    If elements are integers in range [0, n):\n      const bits = new Uint8Array(Math.ceil(n / 8));\n      add(x):    bits[x>>3] |= (1 << (x & 7));   // set bit\n      has(x):    !!(bits[x>>3] & (1 << (x & 7))); // check bit\n      delete(x): bits[x>>3] &= ~(1 << (x & 7));  // clear bit\n    Space: O(n/8) bytes - extremely compact! n=1000000 → 125 KB\n    Speed: O(1) all ops; set operations (union, intersection) are bitwise AND/OR → O(n/64) with 64-bit words\n    Used in: database query bitmaps, compiler register allocation, network packet filtering (Berkeley Packet Filter)\n\nSet vs Map distinction:\n  Set: just keys ("Is x a member?") → membership testing\n  Map: keys + values ("What is associated with key x?") → lookup by key\n  Internally: Set is often implemented as Map<key, null> - same hash table, ignore values',
    bullets: [
      '🔵 Set ADT: unique elements; add/delete/has/size + mathematical union/intersection/difference',
      '⚡ Hash Set: O(1) average has/add/delete; no order; JavaScript Set uses this',
      '🌳 Tree Set: O(log n); sorted order for iteration; Java TreeSet, C++ std::set',
      '💾 Bit Vector: O(1) all ops; O(n/8) space for integer universe 0..n; bitwise AND=intersection, OR=union',
    ],
    tip: 'Database query engines heavily use bit vector sets (called "bitmap indexes") for column filtering. A bitmap index stores one bit per row - if bit i is set, row i satisfies the condition. For a query like "age=30 AND city=\'NYC\'", the engine fetches the bitmap for age=30 and the bitmap for city=\'NYC\', then performs a bitwise AND in O(n/64) time using 64-bit words. The resulting bitmap has a 1 in every position where BOTH conditions are true - those are the matching rows. This is dramatically faster than scanning each row individually for queries that match a small fraction of a large table.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'The Stack ADT\'s __________ operation returns the top element WITHOUT removing it - letting you examine what\'s on top before deciding whether to pop. It must satisfy the precondition that the stack is not empty, and the postcondition that the stack\'s contents are unchanged after the call.',
    codeParts: ['// Stack ADT - demonstrating __________ (view without modify):\n\nclass Stack {\n    #items = [];\n    push(item)  { this.#items.push(item); }\n    pop()       { if (this.isEmpty()) throw new Error("Underflow"); return this.#items.pop(); }\n    ', '()       { if (this.isEmpty()) throw new Error("Empty stack"); return this.#items.at(-1); }\n    isEmpty()   { return this.#items.length === 0; }\n    size()      { return this.#items.length; }\n}\n\n// Real use 1: Expression evaluation - check operator precedence WITHOUT popping:\nfunction evalRPN(tokens) {\n    const stack = new Stack();\n    const isOp  = t => "+-*/".includes(t);\n\n    for (const tok of tokens) {\n        if (!isOp(tok)) { stack.push(Number(tok)); continue; }\n        const b = stack.pop(), a = stack.pop();\n        if (tok === "+") stack.push(a + b);\n        if (tok === "-") stack.push(a - b);\n        if (tok === "*") stack.push(a * b);\n        if (tok === "/") stack.push(Math.trunc(a / b));\n    }\n    return stack.', '();  // final result is at top - view it without popping\n}\n// evalRPN(["2","3","4","*","+"]) = 2 + (3*4) = 14\n\n// Real use 2: HTML tag matching - __________ to check outermost open tag:\nfunction outermostTag(stack) {\n    if (stack.isEmpty()) return null;\n    return stack.', '();   // view bottom-most open tag without disturbing the stack\n    // Note: this peeks at TOP - for bottom, we\'d need a different approach\n}\n\n// Real use 3: Monotonic stack - __________ to decide whether to pop:\nfunction nextGreaterElement(arr) {\n    const result = new Array(arr.length).fill(-1);\n    const stack  = new Stack();  // stores indices\n    for (let i = 0; i < arr.length; i++) {\n        // While top index has a value smaller than current, we found its "next greater":\n        while (!stack.isEmpty() && arr[stack.', '()] < arr[i]) {\n            result[stack.pop()] = arr[i];  // pop AFTER checking with __________()\n        }\n        stack.push(i);\n    }\n    return result;\n    // nextGreaterElement([2,1,2,4,3]) = [4, 2, 4, -1, -1]\n}'],
    answer: 'peek',
    tiles: ['peek', 'top', 'view', 'front'],
  },
  {
    type: 'theory',
    title: 'The Deque ADT - Double-Ended Queue ↔️',
    text: 'The Deque (pronounced "deck") ADT, short for Double-Ended Queue, supports insertion and removal at BOTH ends in O(1). It generalizes both Stack (LIFO) and Queue (FIFO) - in fact, both can be simulated by restricting which end of a Deque you use.\n\nFormal Deque ADT specification:\n  Operations:\n    addFront(item)    → void    // add to front end - O(1)\n    addBack(item)     → void    // add to back end - O(1)\n    removeFront()     → item    // remove and return front item - O(1)\n    removeBack()      → item    // remove and return back item - O(1)\n    peekFront()       → item    // view front without removing - O(1)\n    peekBack()        → item    // view back without removing - O(1)\n    isEmpty()         → bool    // O(1)\n    size()            → int     // O(1)\n\n  Preconditions:\n    removeFront(), removeBack(), peekFront(), peekBack(): !isEmpty()\n\n  Deque subsumes Stack and Queue:\n    Stack via Deque: only use addFront/removeFront (or addBack/removeBack)\n    Queue via Deque: addBack for enqueue; removeFront for dequeue\n\nDeque implementation - Doubly Linked List:\n  class Deque {\n      #head = null; #tail = null; #size = 0;\n\n      addFront(item)    { const n={value:item,prev:null,next:this.#head}; if(this.#head)this.#head.prev=n;else this.#tail=n; this.#head=n; this.#size++; }\n      addBack(item)     { const n={value:item,prev:this.#tail,next:null}; if(this.#tail)this.#tail.next=n;else this.#head=n; this.#tail=n; this.#size++; }\n      removeFront()     { if(this.isEmpty())throw new Error(); const v=this.#head.value; this.#head=this.#head.next; if(this.#head)this.#head.prev=null;else this.#tail=null; this.#size--; return v; }\n      removeBack()      { if(this.isEmpty())throw new Error(); const v=this.#tail.value; this.#tail=this.#tail.prev; if(this.#tail)this.#tail.next=null;else this.#head=null; this.#size--; return v; }\n      peekFront()       { if(this.isEmpty())throw new Error(); return this.#head.value; }\n      peekBack()        { if(this.isEmpty())throw new Error(); return this.#tail.value; }\n      isEmpty()         { return this.#head === null; }\n      size()            { return this.#size; }\n  }\n  // All operations O(1) exact (no amortization needed with linked list)\n\nAlternative: Circular Buffer implementation\n  Same circular array trick as CircularQueue but extend both head and tail:\n  addFront: head = (head - 1 + capacity) % capacity\n  addBack:  tail = (tail + 1) % capacity\n  Both O(1) amortized (grow when full); better cache locality than linked list\n\nReal uses of Deque ADT:\n  📜 SLIDING WINDOW MAXIMUM:\n    Maintain a deque of indices; addBack new element; removeFront if out of window;\n    removeBack if smaller than new element (monotonic deque) → O(n) algorithm\n    "Find maximum in every window of size k" → O(n) instead of O(n×k)\n\n  ↔️  BROWSER HISTORY:\n    Back history = deque; navigate forward = addBack, go back = removeBack\n    Forward history = deque on the other side\n\n  🔀  WORK STEALING SCHEDULER:\n    Each thread has a deque of tasks; thread takes from front;\n    other threads "steal" from the back to balance load\n    Used in Java ForkJoinPool, Go\'s goroutine scheduler\n\n  🎮  GAME INPUT BUFFER:\n    Controller inputs added to deque; game reads from front;\n    "rewind" feature peeks/removes from back',
    bullets: [
      '↔️  Deque ADT: O(1) insert and remove at BOTH front and back; subsumes Stack AND Queue',
      '🔗 Doubly linked list: O(1) exact all deque ops; addFront/Back update head/tail pointers',
      '📊 Sliding window max: monotonic deque → O(n) instead of O(n×k); classic deque ADT application',
      '🏗️  Subsumption: restrict to one end → Stack; restrict to front-in/back-out → Queue; shows ADT generality',
    ],
    tip: 'The sliding window maximum problem illustrates how the right ADT choice collapses an O(n×k) naive solution to O(n). For each window of k elements, the naive approach scans all k elements for the maximum: O(n×k) total. With a monotonic deque, you maintain a deque of indices in decreasing order of their values. For each new element, remove all back elements smaller than it (they can never be the maximum while the new element is in the window). Remove front elements outside the current window. The maximum is always at the front. Each element is added and removed at most once → O(n) total. This is a canonical example of how knowing the Deque ADT enables an elegant algorithm.',
  },
  {
    type: 'theory',
    title: 'ADT Contracts - Preconditions, Postconditions, and Invariants 📜',
    text: 'An ADT specification is a formal contract. Contracts have three components: preconditions (what the caller must ensure), postconditions (what the implementation must deliver), and invariants (what is always true about the data structure). Understanding all three is what separates rigorous software engineering from "code that usually works."\n\nThree-component contract structure:\n\n  PRECONDITION:\n    A boolean condition that must be TRUE before an operation is called.\n    Responsibility: the CALLER - it is a bug in the caller if the precondition is violated.\n    What happens on violation: undefined behavior, exception, assertion failure\n    Example: Stack.pop() precondition: !isEmpty()\n    If caller violates it: the implementation MAY throw, MAY return garbage, MAY crash.\n    The implementation is NOT required to handle precondition violations gracefully.\n\n  POSTCONDITION:\n    A boolean condition that must be TRUE after an operation returns.\n    Responsibility: the IMPLEMENTATION - it is a bug in the implementation if violated.\n    Example: Stack.push(x) postcondition: peek() === x AND size() increased by exactly 1\n    The implementation MUST satisfy the postcondition whenever the precondition was met.\n\n  CLASS INVARIANT:\n    A condition that is true at ALL times (before and after every public operation).\n    It may be temporarily false during the execution of an operation, but must hold\n    before and after each call.\n    Example: MinHeap invariant: heap[parent] ≤ heap[child] for all nodes\n    Invariants describe the "shape" or "integrity" of the data structure.\n\nA fully specified Stack ADT (Hoare-style):\n  // INVARIANT: 0 ≤ size(); elements stored in LIFO order\n\n  push(x):\n    PRE:  (no precondition - push is always valid)\n    POST: peek() === x\n          size() = old_size + 1\n          For all i in 0..old_size-1: element at position i unchanged\n\n  pop():\n    PRE:  !isEmpty()  // caller\'s responsibility to check\n    POST: return_value === old peek()  // returns what was on top\n          size() = old_size - 1\n          For all i: new element at i = old element at i+1 (everyone shifts down)\n\n  peek():\n    PRE:  !isEmpty()\n    POST: return_value === most_recently_pushed_item\n          size() unchanged\n          Contents unchanged (read-only operation)\n\nDesign by Contract in modern languages:\n  Java:     assert isEmpty() : "Stack is empty";  // AssertionError\n  Python:   raise IndexError("pop from empty stack")  // explicit\n  Rust:     Option<T> or unwrap() panic - forces caller to handle absence\n  TypeScript: cannot express runtime contracts; use runtime validation libraries\n  Eiffel:   require !isEmpty end  // native DBC language built by Bertrand Meyer\n\nWhy formal contracts matter:\n  1. DOCUMENTATION: contracts are executable specifications - better than comments\n  2. TESTING: postconditions become test assertions; invariants become test harness checks\n  3. DEBUGGING: when something goes wrong, contracts pinpoint whether it\'s a caller bug (pre) or impl bug (post)\n  4. COMPOSITION: if A uses B, and B\'s postcondition matches A\'s precondition, the composition is safe\n  5. PARALLELISM: invariants tell you what must be protected by locks in concurrent code',
    bullets: [
      '📜 Contract = precondition (caller\'s duty) + postcondition (impl\'s duty) + invariant (always true)',
      '⚠️  Pre-violation = CALLER bug; post-violation = IMPLEMENTATION bug - contracts assign blame precisely',
      '🔒 Invariant: MinHeap\'s parent≤child must hold before+after every op (may break inside, but restored on return)',
      '🧪 Contracts enable testing: postconditions → assertions; invariants → check after every operation in tests',
    ],
    tip: 'Eiffel, designed by Bertrand Meyer in 1985, is the only mainstream language where preconditions, postconditions, and invariants are native language features - not just comments. `require` blocks specify preconditions, `ensure` blocks specify postconditions, and `invariant` blocks on classes specify class invariants. At runtime (in debug mode), these are checked automatically. Modern languages approximate this: Rust\'s type system enforces many invariants at compile time (no null, no use-after-free), Java has JUnit assertions, Python has assert statements, and Go has explicit panics. The spirit of Design by Contract - explicit, checkable contracts - lives on in all of these.',
  },
  {
    type: 'theory',
    title: 'Interface-Based Programming - ADTs in Real Languages 💻',
    text: 'Every modern programming language provides a way to express ADT specifications in code. The mechanism differs - Java uses interfaces, Python uses abstract base classes and duck typing, JavaScript uses conventions and TypeScript interfaces - but the concept is identical: separate the CONTRACT from the IMPLEMENTATION.\n\nJava - explicit interfaces:\n  // List ADT as a Java interface:\n  public interface List<T> {\n      void append(T item);     // add to end\n      T get(int i);            // access by index\n      void set(int i, T item); // update by index\n      T remove(int i);         // remove by index\n      boolean contains(T item);\n      int size();\n      boolean isEmpty();\n  }\n\n  // TWO implementations of the same interface:\n  public class ArrayList<T>   implements List<T> { /* array-backed */ }\n  public class LinkedList<T>  implements List<T> { /* linked-list-backed */ }\n\n  // Code that depends on the interface, not the implementation:\n  public static void reverse(List<Integer> list) {\n      int lo = 0, hi = list.size() - 1;\n      while (lo < hi) {\n          int tmp = list.get(lo);\n          list.set(lo, list.get(hi));\n          list.set(hi, tmp);\n          lo++; hi--;\n      }\n  }\n  // reverse() works on ArrayList AND LinkedList - it depends on the List ADT\n\nPython - Abstract Base Classes (ABCs):\n  from abc import ABC, abstractmethod\n\n  class AbstractStack(ABC):\n      @abstractmethod\n      def push(self, item): ...\n      @abstractmethod\n      def pop(self): ...\n      @abstractmethod\n      def peek(self): ...\n      @abstractmethod\n      def is_empty(self) -> bool: ...\n      # Concrete method implemented in terms of abstract ones:\n      def size(self):\n          count = 0\n          while not self.is_empty():\n              self.pop(); count += 1  # (destructive - just for illustration)\n          return count\n\n  class ArrayStack(AbstractStack):\n      def __init__(self): self._items = []\n      def push(self, item): self._items.append(item)\n      def pop(self):        return self._items.pop()\n      def peek(self):       return self._items[-1]\n      def is_empty(self):   return len(self._items) == 0\n\nTypeScript - interfaces for ADT contracts:\n  interface Stack<T> {\n      push(item: T): void;\n      pop(): T;               // precondition: !isEmpty()\n      peek(): T;              // precondition: !isEmpty()\n      isEmpty(): boolean;\n      readonly size: number;\n  }\n\n  class ArrayStack<T> implements Stack<T> {\n      readonly #items: T[] = [];\n      push(item: T)  { this.#items.push(item); }\n      pop(): T       { if(this.isEmpty()) throw new Error(); return this.#items.pop()!; }\n      peek(): T      { if(this.isEmpty()) throw new Error(); return this.#items.at(-1)!; }\n      isEmpty()      { return this.#items.length === 0; }\n      get size()     { return this.#items.length; }\n  }\n\nJavaScript (no compiler enforcement - rely on convention):\n  // Without TypeScript, document the ADT in comments or JSDoc:\n  /**\n   * Stack ADT - LIFO collection\n   * push(item): void - add to top\n   * pop(): item - remove and return top; PRECONDITION: !isEmpty()\n   * peek(): item - view top; PRECONDITION: !isEmpty()\n   * isEmpty(): bool\n   * size(): int\n   */\n  class ArrayStack { ... }  // implementation of the above contract',
    bullets: [
      '☕ Java: interface = ADT contract; ArrayList + LinkedList both implement List<T>; swap without breaking callers',
      '🐍 Python: ABC + @abstractmethod = enforced ADT; concrete subclasses must implement all abstract methods',
      '📘 TypeScript: interface = ADT with type checking; class implements Interface = compile-time contract check',
      '🔄 Key benefit: reverse(List<T> list) works on ALL List implementations - algorithm depends on ADT, not impl',
    ],
    tip: 'JavaScript\'s lack of native interface enforcement (compared to Java/TypeScript) is one reason TypeScript became so popular. In plain JavaScript, nothing stops a developer from calling list.get(-1) (violating the precondition) or implementing an "ArrayList" that returns undefined from get() (violating the postcondition) - the language won\'t complain. TypeScript\'s interfaces add compile-time contract checking, and their `implements` keyword verifies that a class satisfies an interface\'s structural requirements. For large teams and large codebases, this compile-time contract checking is invaluable. For small scripts, plain JavaScript\'s flexibility is fine. This trade-off - flexibility vs safety - is the same trade-off between dynamic and static typing.',
  },
  {
    type: 'theory',
    title: 'Encapsulation and Information Hiding - Why Callers Must Not See Inside 🔒',
    text: 'Encapsulation is the mechanism that enforces ADT abstraction at the language level. By making the implementation private, we guarantee that client code cannot depend on implementation details - ensuring the ADT promise holds.\n\nThe problem without encapsulation:\n  // BAD - exposes internals:\n  class BadStack {\n      items = [];  // PUBLIC array!\n\n      push(item) { this.items.push(item); }\n      pop()      { return this.items.pop(); }\n  }\n\n  const s = new BadStack();\n  s.push(1); s.push(2);\n  console.log(s.items[0]);     // caller reads index directly - VIOLATION\n  s.items.splice(0, 1);        // caller removes from middle - VIOLATION\n  s.items.push(99);            // caller bypasses push - VIOLATION\n  s.items = [];                // caller resets stack without going through any method - VIOLATION\n\n  Now if you switch from array to linked list:\n    s.items[0] → TypeError  ← EVERY caller that used .items breaks\n  The "implementation detail" (array) has leaked into client code.\n  You can NEVER change the implementation without breaking callers.\n\nThe solution - private fields enforce the ADT boundary:\n  class GoodStack {\n      #items = [];  // PRIVATE - impossible to access from outside\n\n      push(item) { this.#items.push(item); }\n      pop()      {\n          if (this.isEmpty()) throw new Error("Stack underflow");\n          return this.#items.pop();\n      }\n      peek()     {\n          if (this.isEmpty()) throw new Error("Empty stack");\n          return this.#items.at(-1);\n      }\n      isEmpty()  { return this.#items.length === 0; }\n      size()     { return this.#items.length; }\n  }\n\n  const s = new GoodStack();\n  s.#items;         // SyntaxError: Private field #items not accessible outside class\n  s.#items.push(5); // SyntaxError\n  // Caller can ONLY use push, pop, peek, isEmpty, size - the ADT interface\n  // You can now swap #items for a linked list and NO caller breaks\n\nThree levels of information hiding:\n  LEVEL 1 - Private FIELDS: #items, #head, #size - internal state\n  LEVEL 2 - Private METHODS: #bubbleUp, #sinkDown, #rehash - internal algorithms\n  LEVEL 3 - Private TYPES: the Node class inside LinkedList - internal structures\n    class LinkedList {\n        static #Node = class {  // PRIVATE nested class - callers never see Node\n            constructor(value) { this.value = value; this.next = null; }\n        };\n        #head = null;\n        #size = 0;\n        append(item) {\n            const node = new LinkedList.#Node(item);\n            // ... (callers never know Node exists)\n        }\n    }\n\nWhy this matters for maintainability:\n  Case study: JavaScript Array.prototype.sort changed its algorithm in V8\n  (from TimSort to a different variant) without any user-facing change.\n  Because sort\'s internal algorithm was private, every caller continued working.\n  This is encapsulation at the runtime level - and it protects billions of programs.',
    bullets: [
      '🔒 Without private fields: callers access internals directly → impl change breaks all callers',
      '✅ With #private fields: callers can ONLY use the ADT interface → impl can change freely',
      '🏗️  Three levels: private fields (#items), private methods (#bubbleUp), private types (#Node class)',
      '📖 Case study: V8 changed Array.sort internals with zero caller breakage - encapsulation in action',
    ],
    tip: 'JavaScript\'s private field syntax (#fieldName), standardized in ECMAScript 2021, is stricter than class naming conventions (_fieldName), TypeScript private keyword, or closure-based privacy. With `#`, the JavaScript engine ENFORCES privacy - `obj.#field` from outside the class is a SyntaxError that the parser catches before running any code. `_fieldName` is just a convention (nothing prevents access). TypeScript\'s `private` is erased at compile time (runtime access is possible). Only `#` provides true enforcement at the JavaScript level. For production code implementing ADTs, always use `#` for implementation details you want hidden.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'The ADT operation __________ returns the number of elements currently in the collection. Every standard ADT - List, Stack, Queue, Set, Map, Priority Queue - includes __________ as a fundamental operation. It runs in O(1) when maintained as a counter field (incremented on add, decremented on remove).',
    codeParts: ['// __________ - the universal ADT operation for collection count:\n\n// Every ADT implementation should maintain __________ in O(1):\nclass ArrayList {\n    #items = [];\n    append(item)  { this.#items.push(item); }\n    remove(i)     { this.#items.splice(i, 1); }\n    get(i)        { return this.#items[i]; }\n    ', '()        { return this.#items.length; }  // O(1) - built-in array.length\n    isEmpty()     { return this.#items.length === 0; }\n}\n\nclass LinkedList {\n    #head = null;\n    #count = 0;  // explicit counter - avoid O(n) traversal to find size\n    append(item)  { /* ... */ this.#count++; }\n    remove(item)  { /* ... */ this.#count--; }\n    ', '()        { return this.#count; }  // O(1) - counter maintained on every mutation\n    isEmpty()     { return this.#count === 0; }\n    // WITHOUT #count: size() would need to traverse the whole list → O(n)!\n}\n\nclass MinHeap {\n    #arr = [];\n    insert(val)   { this.#arr.push(val); this.#bubbleUp(this.#arr.length - 1); }\n    extractMin()  { /* ... */ }\n    peekMin()     { return this.#arr[0]; }\n    ', '()        { return this.#arr.length; }  // O(1) - array length\n    isEmpty()     { return this.#arr.length === 0; }\n    #bubbleUp(i)  { /* ... */ }\n    #sinkDown(i)  { /* ... */ }\n}\n\n// ADT contract: __________ must be O(1) - an algorithm that calls size() inside\n// a loop ASSUMES O(1); if size() were O(n) (full traversal), the loop becomes O(n²)!\nexample usage:\nfunction isSameSize(a, b) {\n    return a.', '() === b.', '();  // O(1) comparison regardless of collection type\n}\n\n// Practical importance: isEmpty() should be defined as ________() === 0, not\n// by traversing the collection - and most implementations do exactly this.'],
    answer: 'size',
    tiles: ['size', 'count', 'length', 'total'],
  },
  {
    type: 'theory',
    title: 'Choosing Between ADT Implementations - Decision Framework ⚖️',
    text: 'Once you know WHICH ADT you need, the next decision is WHICH IMPLEMENTATION. This decision requires analyzing your workload: which operations are called most frequently, which performance constraints are non-negotiable, and what the memory budget allows.\n\nDecision framework - 5 questions:\n\n  Q1: What is the operation frequency distribution?\n      Identify the 1–2 most frequent operations. The implementation should make THOSE O(1) or O(log n).\n      If 90% of operations are get(i) → array-backed List (O(1) get)\n      If 90% of operations are insert at front → linked-list-backed List (O(1) prepend)\n      If operations are 50% insert / 50% extractMin → heap-backed Priority Queue\n\n  Q2: Is worst-case or average-case guarantee required?\n      Hash tables: O(1) AVERAGE but O(n) worst case (all keys collide)\n      BSTs: O(log n) WORST CASE guaranteed if balanced (AVL, Red-Black)\n      Real-time systems (OS schedulers, network drivers) require worst-case guarantees\n      Web applications often accept average-case → HashMap preferred over TreeMap\n\n  Q3: Does ordering matter?\n      Need sorted key iteration?         → TreeMap (O(log n) ops)\n      Need insertion-order iteration?    → LinkedHashMap / JavaScript Map\n      No ordering requirement?           → HashMap (fastest)\n      Need sorted element iteration?     → TreeSet\n      No order, just membership?         → HashSet\n\n  Q4: What is the memory budget?\n      Array: O(n) elements × sizeof(element) - compact\n      Linked list: O(n) × (sizeof(element) + 8–16 bytes for pointer(s)) - overhead\n      Hash table: O(n / loadFactor) ≈ O(1.5n) elements - slack for empty buckets\n      For integer universe 0..n: Bit Vector uses O(n/8) bytes - extremely compact\n\n  Q5: Is the data structure used in a multi-threaded context?\n      Standard HashMap is NOT thread-safe\n      Java ConcurrentHashMap uses segment-level locking → thread-safe\n      Lock-free data structures (CAS-based queues, Treiber stack) avoid locks entirely\n      Immutable persistent data structures (functional languages) are thread-safe by design\n\nCommon implementation choices in real production code:\n  ┌──────────────────┬───────────────────────────────────────────────────────────────┐\n  │ ADT use case     │ Production choice and why                                     │\n  ├──────────────────┼───────────────────────────────────────────────────────────────┤\n  │ General list     │ Dynamic array (ArrayList) - O(1) random access dominates      │\n  │ Undo history     │ Array-backed Stack - O(1) push/pop; cache-friendly           │\n  │ BFS queue        │ Linked-list Queue - O(1) both ends; no wasted capacity       │\n  │ Task scheduler   │ Binary min-heap - O(log n) insert+extract; O(1) peekMin      │\n  │ Word freq count  │ HashMap - O(1) increment count per word                      │\n  │ Sorted word list │ TreeMap or sorted array - need sorted output                  │\n  │ Dedup large set  │ HashSet - O(1) has(); O(n) to build                          │\n  │ Prefix search    │ Trie - O(L) lookup where L = word length; no hash needed     │\n  │ Range queries    │ Sorted array + binary search, or B-tree                       │\n  │ Graph adj.       │ Adj. list (sparse) or adj. matrix (dense) based on E/V ratio │\n  └──────────────────┴───────────────────────────────────────────────────────────────┘',
    bullets: [
      '⚖️  5 questions: operation frequency, worst vs average case, ordering need, memory budget, thread safety',
      '🎯 Frequency drives choice: 90% get(i) → array; 90% front-insert → linked list; balanced → heap',
      '⏱️  Worst case matters: real-time OS/network must use O(log n) guaranteed; web apps accept O(1) average',
      '🧵 Concurrency: HashMap not thread-safe; ConcurrentHashMap safe; lock-free structures fastest for high contention',
    ],
    tip: 'The "90% operation" principle is one of the most powerful heuristics in data structure design. In almost every real system, a small fraction of the operations account for the vast majority of the calls. Profile first, then design. In a read-heavy cache (99% reads, 1% writes), a sorted array with binary search often beats a HashMap because of better cache locality and no hash overhead. In a write-heavy counter store (99% writes), a HashMap or concurrent incrementable counter wins. The performance model of an ADT implementation is only meaningful in the context of the actual workload it will serve.',
  },
  {
    type: 'theory',
    title: 'How ADT Choice Changes Algorithm Complexity ⏱️',
    text: 'The ADT you choose doesn\'t just affect individual operations - it affects the TOTAL complexity of algorithms that use those operations. Changing the underlying ADT can change an O(n²) algorithm to O(n log n) or even O(n).\n\nCase Study 1: "Does array contain duplicates?"\n\n  WITH List ADT (array-backed), naive approach:\n    function hasDuplicates_naive(arr) {\n        for (let i = 0; i < arr.length; i++) {\n            for (let j = i+1; j < arr.length; j++) {\n                if (arr[i] === arr[j]) return true;\n            }\n        }\n        return false;\n    }\n    // O(n²) - two nested loops; just using the array as a List ADT\n\n  WITH Set ADT:\n    function hasDuplicates_fast(arr) {\n        const seen = new Set();\n        for (const x of arr) {\n            if (seen.has(x)) return true;  // O(1) has() via hash set\n            seen.add(x);\n        }\n        return false;\n    }\n    // O(n) - one loop + O(1) Set operations\n    // Switching ADT (List → Set) reduced O(n²) to O(n)\n\nCase Study 2: "Top-K most frequent elements"\n\n  WITH sorted array (sort and take top K):\n    frequencies.sort((a,b) => b[1]-a[1]);  // O(n log n)\n    return frequencies.slice(0, k);         // O(k)\n    // Total: O(n log n)\n\n  WITH Priority Queue ADT (min-heap of size K):\n    const heap = new MinPriorityQueue();\n    for (const [word, count] of frequencies) {\n        heap.insert(word, count);\n        if (heap.size() > k) heap.extractMin();  // keep only top-K\n    }\n    return heap.toArray();\n    // Total: O(n log k) - better than O(n log n) when k << n\n\nCase Study 3: Dijkstra\'s shortest path\n\n  WITH unsorted array as "priority queue":\n    extractMin = scan all vertices → O(V)\n    V extractions + E relaxations → O(V² + E)\n    For dense graphs (E ≈ V²): O(V²) - competitive\n    For sparse graphs (E ≈ V): O(V²) - wasteful\n\n  WITH binary min-heap Priority Queue ADT:\n    extractMin → O(log V)\n    decreaseKey → O(log V)\n    V extractions + E decreaseKey → O((V+E) log V)\n    For sparse graphs (E ≈ V): O(V log V) - much better\n\nCase Study 4: Topological sort\n\n  WITH Adj. Matrix (O(V²) space):\n    Finding all zero-in-degree vertices: O(V²) - scan every column\n    Total: O(V²)\n\n  WITH Adj. List (O(V+E) space):\n    Maintain in-degree array: update on edge; O(V+E) init\n    Scan for zero-in-degree: O(V) with a queue\n    Total: O(V+E) - optimal for sparse graphs\n\nThe lesson: ADT selection is algorithmic, not just a coding preference.\n  Map/Set ADTs enable O(n) where naive List-only is O(n²)\n  Priority Queue ADT enables O(n log k) where sort is O(n log n)\n  Adj. List enables O(V+E) where adj. matrix forces O(V²)',
    bullets: [
      '⏱️  ADT affects algorithm complexity: has-duplicates with List→O(n²); with Set ADT→O(n)',
      '📊 Top-K: sort all O(n log n) vs maintain size-K min-heap O(n log k) - ADT choice changes exponent',
      '🗺️  Dijkstra: array "priority queue" O(V²); binary heap Priority Queue O((V+E) log V) for sparse graphs',
      '📋 TopoSort: adjacency matrix O(V²); adjacency list O(V+E) - same ADT (Graph), different impl',
    ],
    tip: 'The most common coding interview mistake is reaching for an array when a Set or Map would reduce the complexity. "Does the list contain X?" - that\'s a membership test → Set.has() O(1), not arr.includes() O(n). "How many times does each element appear?" - that\'s counting by key → Map.set(k, (map.get(k)??0)+1) O(n), not sort+count O(n log n). "What is the minimum element repeatedly?" - that\'s a priority queue → extractMin O(log n), not sort-every-time O(n log n). Recognizing WHICH ADT a problem calls for - before thinking about implementation - is the key skill that separates O(n) solutions from O(n²) ones.',
  },
  {
    type: 'theory',
    title: 'Designing Your Own ADT - When Standard Ones Are Not Enough 🛠️',
    text: 'Standard ADTs cover most cases, but real software sometimes requires custom ADTs that combine behaviors, enforce domain-specific invariants, or provide a cleaner interface for a specific problem domain. Knowing how to design your own ADT is a senior engineering skill.\n\nWhen to design a custom ADT:\n  1. When a standard ADT exposes too much (you need to restrict operations)\n  2. When a standard ADT exposes too little (you need a combined behavior)\n  3. When you need domain-specific invariants guaranteed at the interface level\n  4. When you want to name a concept that recurs throughout your codebase\n\nExample 1 - Bounded Stack (Stack with a maximum capacity):\n  Standard Stack ADT has no size limit - push always succeeds.\n  Domain need: a call stack simulation with a max depth of 1000.\n\n  BoundedStack ADT:\n    Operations:\n      push(item): void    // add to top if not full; throw StackFullError if full\n      pop():  item        // remove from top; throw StackEmptyError if empty\n      peek(): item        // view top; precondition: !isEmpty()\n      isEmpty(): bool     // true iff no items\n      isFull():  bool     // true iff size() === maxCapacity  ← NEW operation\n      size(): int\n      maxCapacity(): int  ← NEW operation\n    Invariant: 0 ≤ size() ≤ maxCapacity()\n    New postcondition for push: size() < old_size + 1 MAY hold if full (throw instead)\n\nExample 2 - LRU Cache ADT (combines Map + recency tracking):\n  No standard ADT provides "get in O(1) + evict the least recently used item in O(1)".\n  This is a custom ADT that requires a new behavioral specification.\n\n  LRUCache ADT:\n    new LRUCache(capacity: int)  // fixed maximum number of entries\n    get(key) → value | null      // O(1); marks key as most recently used\n    put(key, value) → void       // O(1); if full, evict the LRU entry first\n    Invariants:\n      0 ≤ size ≤ capacity\n      After get(k): if k exists, k is now the most recently used key\n      After put(k,v): if was at capacity, the least recently used entry is gone\n    Implementation: doubly linked list (order) + hash map (O(1) lookup)\n\nExample 3 - Monotonic Stack ADT (Stack restricted to decreasing elements):\n  Standard Stack allows any push; monotonic stack rejects or pops elements to maintain order.\n  Used in: next greater element, largest rectangle in histogram, daily temperatures.\n\n  MonotonicDecreasingStack ADT:\n    push(item): void\n      // DIFFERENT from standard push: before adding, pop all items ≥ item from top\n      // maintains the invariant: items from bottom to top are STRICTLY DECREASING\n    pop():  item    // standard pop\n    peek(): item    // standard peek\n    Invariant: ∀ items in stack, items[i] > items[i+1] (bottom to top is decreasing)\n\nADT design checklist:\n  ✅ Name the ADT clearly (captures the domain concept)\n  ✅ List all operations with their signatures\n  ✅ Write preconditions for each operation\n  ✅ Write postconditions for each operation\n  ✅ Write class invariants\n  ✅ Identify which operations are O(1), O(log n), O(n)\n  ✅ Choose an implementation that satisfies all the above\n  ✅ Hide all implementation details behind private fields',
    bullets: [
      '🛠️  Design custom ADT when: need to restrict ops (BoundedStack), combine behaviors (LRUCache), domain invariants',
      '📦 BoundedStack: adds isFull() + maxCapacity() ops + push precondition changes + invariant 0≤size≤max',
      '🔄 LRUCache ADT: get+put both O(1) + recency eviction; no standard ADT provides this combined behavior',
      '📐 Design checklist: name it → list ops → preconditions → postconditions → invariants → choose impl → hide internals',
    ],
    tip: 'The LRU Cache is arguably the most commonly asked "design a data structure" question in technical interviews at companies like Google, Meta, and Amazon. The key insight is recognizing it requires a CUSTOM ADT: get(key) and put(key, value) must both be O(1), AND the least recently used item must be evictable in O(1). No single standard data structure provides all three. The solution - doubly linked list for O(1) eviction from tail + hash map for O(1) key lookup + on each get/put, move the node to the front of the list in O(1) - is a case of designing a custom ADT and then choosing a combined implementation. LeetCode problem 146 is exactly this.',
  },
  {
    type: 'theory',
    title: 'ADTs in Standard Libraries - Java, Python, JavaScript 📚',
    text: 'Standard libraries are the most practical place to see ADTs in action. Every major language provides implementations of the core ADTs - sometimes multiple implementations of the same ADT with different performance characteristics. Knowing which class implements which ADT is a critical real-world skill.\n\nJAVA Collections Framework (the gold standard):\n  ┌────────────────┬────────────────────────────────────────────────────────────────┐\n  │ ADT            │ Java Implementations (java.util)                               │\n  ├────────────────┼────────────────────────────────────────────────────────────────┤\n  │ List<T>        │ ArrayList (array), LinkedList (doubly linked), Vector (legacy) │\n  │ Stack<T>       │ Deque<T> via ArrayDeque (PREFERRED), Stack (legacy/thread-safe)│\n  │ Queue<T>       │ LinkedList, ArrayDeque (faster), PriorityQueue                 │\n  │ Deque<T>       │ ArrayDeque (array, cache-friendly), LinkedList                 │\n  │ PriorityQueue  │ PriorityQueue (binary min-heap; max-heap: reverse comparator)  │\n  │ Map<K,V>       │ HashMap, LinkedHashMap, TreeMap (sorted), ConcurrentHashMap    │\n  │ Set<T>         │ HashSet, LinkedHashSet, TreeSet (sorted)                       │\n  └────────────────┴────────────────────────────────────────────────────────────────┘\n  Note: Java\'s Deque interface is preferred over Stack class for LIFO operations.\n  ArrayDeque is generally faster than Stack or LinkedList.\n\nPYTHON standard library:\n  ADT              Python type(s)\n  List             list (built-in - dynamic array)\n  Stack            list (use append/pop from right end)\n  Queue/Deque      collections.deque (O(1) both ends; preferred over list for queue)\n  Priority Queue   heapq module (min-heap on a list) or queue.PriorityQueue (thread-safe)\n  Map (Dict)       dict (built-in - hash table; insertion-ordered since Python 3.7)\n                   collections.OrderedDict (explicit insertion order, older code)\n                   collections.Counter (dict subclass for counting/frequency)\n                   collections.defaultdict(factory) (auto-initializes missing keys)\n  Set              set (built-in - hash set)\n                   frozenset (immutable hash set)\n  Sorted Map/Set   sortedcontainers.SortedDict, SortedList, SortedSet (third-party)\n\nJAVASCRIPT built-ins:\n  ADT              JavaScript type(s)\n  List             Array (built-in - dynamic array; also used as Stack/Queue)\n  Stack            Array (use push/pop from right end)\n  Queue            Array (push + shift - but shift is O(n); prefer linked deque library)\n  Deque            No built-in; use array with index tricks or third-party deque\n  Priority Queue   No built-in; must implement (or use library like \'heap-js\')\n  Map              Map (hash table; insertion-order; any key type)\n  Ordered Map      Map (already insertion-ordered in JavaScript)\n  Set              Set (hash set; insertion-ordered)\n  Sorted Map/Set   No built-in; third-party (\'sorted-btree\', \'rb-tree\')\n\nKey observations:\n  1. JavaScript is missing a built-in Priority Queue - most important gap for algorithms\n  2. Python\'s deque is O(1) at both ends - prefer it over list for queue operations\n  3. Java\'s ArrayDeque beats Stack for LIFO - Stack is synchronized (legacy)\n  4. Python\'s collections.Counter is the frequency Map: Counter("aabbc") = {a:2,b:2,c:1}\n  5. All three languages have O(1) hash-based Map and Set; sorting requires BST or sorted variants\n  6. For competitive programming in JavaScript: always implement your own MinHeap',
    bullets: [
      '☕ Java: ArrayList (O(1) get) vs LinkedList (O(1) insert); ArrayDeque > Stack (legacy); PriorityQueue = min-heap',
      '🐍 Python: collections.deque (O(1) both ends); heapq (min-heap on list); Counter (frequency map built-in)',
      '🌐 JS gaps: no built-in Priority Queue or Deque; Array shift() is O(n); Map/Set cover Map/Set ADTs well',
      '🔍 Practical rule: know your language\'s ADT implementations; they appear in every real codebase',
    ],
    tip: 'Python\'s `collections.Counter` is one of the most underused tools in competitive programming. Instead of writing `freq[word] = freq.get(word, 0) + 1` in a loop, `Counter(words)` builds the entire frequency map in one line. It also supports arithmetic: `Counter("aab") + Counter("bc") = Counter({"a":2,"b":2,"c":1})`. `counter.most_common(k)` returns the k most frequent elements in O(n log k) using a heap internally - exactly the Top-K ADT pattern. If you\'re writing Python and manually incrementing a dict counter, you\'re reinventing Counter. Learn your language\'s standard library ADT implementations; they often have built-in optimizations you won\'t reproduce manually.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'The Map ADT\'s __________ operation removes the key-value pair with the given key from the map and returns true if the key existed. After calling __________(key), the has(key) postcondition must be false. This operation is safe to call even if the key is absent - it returns false rather than throwing.',
    codeParts: ['// Map ADT - __________ operation: remove a key-value pair:\n\nclass HashMap {\n    #buckets;\n    #size = 0;\n    #capacity;\n\n    constructor(capacity = 16) {\n        this.#capacity = capacity;\n        this.#buckets  = Array.from({ length: capacity }, () => []);\n    }\n\n    set(key, value) {\n        const bucket = this.#getBucket(key);\n        const entry  = bucket.find(e => e.key === key);\n        if (entry) { entry.value = value; return; }\n        bucket.push({ key, value });\n        this.#size++;\n    }\n\n    get(key) {\n        const entry = this.#getBucket(key).find(e => e.key === key);\n        return entry?.value ?? null;\n    }\n\n    has(key) {\n        return this.#getBucket(key).some(e => e.key === key);\n    }\n\n    ', '(key) {\n        const bucket = this.#getBucket(key);\n        const index  = bucket.findIndex(e => e.key === key);\n        if (index === -1) return false;   // key not present - safe to call; return false\n        bucket.splice(index, 1);\n        this.#size--;\n        return true;  // postcondition: this.has(key) === false\n    }\n\n    size()     { return this.#size; }\n    isEmpty()  { return this.#size === 0; }\n    #hash(key) { let h=0; for(const c of String(key)) h=(h*31+c.charCodeAt(0))%this.#capacity; return h; }\n    #getBucket(key) { return this.#buckets[this.#hash(key)]; }\n}\n\n// Client code demonstrating Map ADT __________ postcondition:\nconst cache = new HashMap();\ncache.set("user:42", { name: "Alice", age: 30 });\ncache.set("user:43", { name: "Bob",   age: 25 });\n\nconsole.log(cache.has("user:42"));     // true\ncache.', '("user:42");               // remove Alice\nconsole.log(cache.has("user:42"));     // false  ← postcondition verified\nconsole.log(cache.', '("user:42")); // false - safe: returns false if absent, no error\nconsole.log(cache.size());             // 1  - only Bob remains'],
    answer: 'delete',
    tiles: ['delete', 'remove', 'erase', 'drop'],
  },
  {
    type: 'theory',
    title: 'ADTs as Engineering Contracts - Team Collaboration at Scale 🤝',
    text: 'In small programs, ADTs are a design convenience. In large teams and production systems, ADTs become the ENGINEERING CONTRACTS that let dozens of developers work in parallel without stepping on each other. Understanding this dimension is what makes ADT thinking valuable beyond academics.\n\nHow ADTs enable parallel development:\n  // TEAM A defines the ADT contract (the interface file):\n  // file: interfaces/IUserRepository.js\n  /**\n   * UserRepository ADT\n   * Operations:\n   *   findById(id: string): Promise<User | null>   PRE: id is valid UUID\n   *   findByEmail(email: string): Promise<User | null>\n   *   save(user: User): Promise<void>\n   *   delete(id: string): Promise<boolean>\n   *   existsByEmail(email: string): Promise<boolean>\n   * Invariants:\n   *   At most one User per email address at any time\n   *   findById(user.id) after save(user) returns user\n   *   existsByEmail(user.email) after save(user) returns true\n   */\n\n  // TEAM B implements the real implementation (takes 3 weeks to write + test):\n  class PostgreSQLUserRepository { /* ... real DB queries ... */ }\n\n  // TEAM C builds a fake for testing (takes 1 day; unblocks testing immediately):\n  class InMemoryUserRepository {\n      #store = new Map();\n      async findById(id)       { return this.#store.get(id) ?? null; }\n      async findByEmail(email) { return [...this.#store.values()].find(u => u.email===email) ?? null; }\n      async save(user)         { this.#store.set(user.id, user); }\n      async delete(id)         { const had = this.#store.has(id); this.#store.delete(id); return had; }\n      async existsByEmail(e)   { return !!(await this.findByEmail(e)); }\n      // Test helper - not in ADT:\n      count()   { return this.#store.size; }\n      reset()   { this.#store.clear(); }\n  }\n\n  // TEAM D writes application logic against the ADT - independently of A, B, C:\n  class UserService {\n      #repo; // depends on UserRepository ADT, not PostgreSQLUserRepository\n      constructor(repo) { this.#repo = repo; }\n      async register(dto) {\n          if (await this.#repo.existsByEmail(dto.email))\n              throw new ConflictError(`Email already registered`);\n          const user = User.create(dto);\n          await this.#repo.save(user);\n          return user;\n      }\n  }\n  // TEAM D uses InMemoryUserRepository in tests, PostgreSQLUserRepository in production\n  // The ADT contract guarantees they are interchangeable\n\nVersioning ADT contracts:\n  Adding a new operation = backwards-compatible (optional implementation)\n  Removing an operation = breaking change - requires major version bump\n  Changing a precondition (relaxing: broader) = safe; (tightening: narrower) = breaking\n  Changing a postcondition (strengthening: more guarantees) = safe; (weakening: fewer) = breaking\n\nWhy ADTs are more valuable than implementation docs:\n  Implementation docs describe HOW code works - obsolete when code changes\n  ADT contracts describe WHAT the code promises - valid as long as the promise is kept\n  Teams should document and version contracts, not just implementations',
    bullets: [
      '🤝 ADTs as contracts: Team A writes interface; Team B implements; Team C fakes; Team D uses - all in parallel',
      '🔄 InMemoryRepository: satisfies same ADT as PostgreSQL; enables testing without a DB being available',
      '📦 Versioning: adding ops = safe; removing = breaking; relaxing precond = safe; weakening postcond = breaking',
      '📜 Contracts outlive implementations: ADT promises remain valid when impl is rewritten; impl docs become stale',
    ],
    tip: 'The pattern in this slide - a real implementation + a fake/in-memory implementation of the same ADT - is one of the most productive testing patterns in software engineering. Google\'s engineering culture calls it "hermetic testing": tests that run entirely on fakes, with no real databases, no real network calls, no real filesystem access. Tests that satisfy this property are fast (milliseconds vs seconds), deterministic (no network flakiness), and parallelizable (no shared mutable state). The ADT contract is what makes hermetic testing possible: if both the real and fake implementations satisfy the same behavioral specification, tests against the fake are valid evidence of behavior with the real implementation.',
  },
  {
    type: 'complete',
    title: 'Lesson Complete! 🎉',
    text: 'Excellent - you\'ve mastered Abstract Data Types (ADTs) at full depth!\n\n✅ What is an ADT - mathematical model: WHAT operations exist + WHAT they guarantee; NOT how implemented; Liskov & Zilles 1974 → foundation of OOP; ADT = interface/protocol/trait in all modern languages; two promises: behavioral correctness + implementation independence\n✅ ADTs vs Data Structures vs Algorithms - 3 layers: ADT (specification/contract) → Data Structure (implementation/how stored) → Algorithm (procedure/how solved); Stack ADT → ArrayStack + LinkedStack; BFS algorithm → uses Queue ADT; Dijkstra → uses Priority Queue ADT\n✅ List ADT - 11 operations: append/prepend/insert/get/set/remove/indexOf/contains/size/isEmpty/clear; preconditions enforce bounds; postconditions guarantee consistency; invariants: indexOf(x)<size(), get(indexOf(x))===x; ArrayList O(1) get vs LinkedList O(n) get\n✅ Stack ADT - 5 ops: push/pop/peek/isEmpty/size; axioms encode LIFO: push(x);push(y);pop()===y; ArrayStack (#items private) vs LinkedStack (#head private); ArrayStack O(1) amortized, LinkedStack O(1) exact; throw on precondition violation, not return null\n✅ get - List ADT\'s get(i): ArrayList O(1) direct index; LinkedList O(n) traverse i pointers; client printMiddle() uses list.get(mid) - works on both; same correctness guaranteed, different performance\n✅ Queue ADT - 5 ops: enqueue/dequeue/front/peek/isEmpty/size; FIFO axioms; 3 implementations: LinkedQueue (O(1) exact), CircularArray (O(1) amortized, cache-friendly), Two-Stack Queue (amortized O(1) - proves composition)\n✅ Priority Queue ADT - insert(item,priority) + extractMin() + peekMin() + decreaseKey(); 4 impls: unsorted array O(1)/O(n), sorted array O(n)/O(1), binary heap O(log n) both, Fibonacci heap O(1)/O(log n) amortized; heap wins balanced workloads; powers Dijkstra/Prim/TopK\n✅ Map ADT - 10 ops: set/get/has/delete/keys/values/entries/size/isEmpty/clear; invariants: after set(k,v)→get(k)===v∧has(k)===true; HashMap O(1) avg unordered vs TreeMap O(log n) sorted+range queries; Java HashMap/TreeMap, JS Map/{}\n✅ Set ADT - unique elements; add/delete/has/size + union/intersection/difference; 3 impls: HashSet O(1), TreeSet O(log n) sorted, Bit Vector O(1) for integer universe; JS Set; BitVector bitwise AND=intersection, OR=union; DB bitmap indexes\n✅ peek - Stack ADT\'s peek() returns top WITHOUT removing; used in RPN evaluator (view result), monotonic stack (check before popping), undo/redo history; O(1); postcondition: stack unchanged, returns top value\n✅ Deque ADT - 8 ops: addFront/addBack/removeFront/removeBack/peekFront/peekBack/isEmpty/size; subsumes Stack (one end) and Queue (front-in/back-out); DLL impl O(1) exact; CircularBuffer O(1) amortized; sliding window max uses monotonic deque O(n)\n✅ ADT Contracts - precondition (caller\'s duty; violation = caller bug), postcondition (impl\'s duty; violation = impl bug), invariant (always true before+after each public call); Hoare Logic 1969 → Design by Contract (Meyer/Eiffel); contracts enable testing, debugging, parallelism\n✅ Interface-Based Programming - Java: interface + implements; Python: ABC + @abstractmethod; TypeScript: interface + implements; JS: convention + JSDoc; reverse(List<T>) works on ArrayList and LinkedList - algorithm depends on ADT, not impl\n✅ Encapsulation - without #private: callers access .items directly → switch from array to linked list breaks all callers; with #private: callers can only use push/pop/peek/isEmpty/size → impl swappable; 3 levels: private fields, private methods, private types (nested classes)\n✅ size - universal ADT operation O(1); maintained as counter (increment on add, decrement on remove); LinkedList without counter: O(n) traversal per size() call; isEmpty() defined as size()===0; algorithm calling size() in a loop assumes O(1)\n✅ Choosing Implementations - 5 questions: frequency distribution, worst vs average, ordering, memory, thread safety; 90% get(i)→array; 90% front-insert→linked; balanced insert+extract→heap; real-time→O(log n) guaranteed; HashMap vs TreeMap; not thread-safe → ConcurrentHashMap\n✅ ADT Choice Affects Complexity - has-duplicates: List O(n²) nested loops → Set ADT O(n); Top-K: sort O(n log n) → min-heap of size K O(n log k); Dijkstra: array O(V²) → heap O((V+E)log V); topoSort: adj matrix O(V²) → adj list O(V+E)\n✅ Custom ADT Design - design when: restrict ops (BoundedStack), combine behaviors (LRUCache), domain invariants; BoundedStack adds isFull()+maxCapacity()+modified push precondition+invariant 0≤size≤max; LRUCache: get+put O(1)+LRU eviction→DLL+HashMap; MonotonicStack: maintains decreasing invariant; design checklist: name→ops→pre→post→invariants→O-bounds→choose impl→hide internals\n✅ ADTs in Standard Libraries - Java: ArrayList vs LinkedList, ArrayDeque > Stack (legacy), PriorityQueue (min-heap); Python: list (array), deque (O(1) both ends), heapq (min-heap), Counter (freq map), set/frozenset; JS: Array (no O(1) dequeue), Map (insertion-order hash), Set (hash); JS missing: PriorityQueue and Deque\n✅ delete - Map ADT\'s delete(key) removes entry; returns true if existed, false if absent (safe on missing); after delete(k): has(k)===false; HashMap impl: hash→bucket→findIndex→splice; O(1) average\n✅ ADTs as Engineering Contracts - Team A defines ADT; Team B builds PostgreSQLRepo; Team C builds InMemoryRepo (1 day, unblocks tests); Team D writes UserService against ADT; all four in parallel; hermetic testing: tests pass on fake → valid evidence of real behavior; versioning: add op safe, remove op breaking',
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

export default function DSAbstractDataTypesLessonPage() {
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
