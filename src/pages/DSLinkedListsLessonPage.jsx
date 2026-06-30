import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

const MAX_HEARTS = 5;

const SLIDES = [
  {
    type: 'theory',
    title: 'What Is a Linked List? - Nodes Connected by Pointers 🔗',
    text: 'A linked list is a linear data structure where elements ("nodes") are NOT stored in contiguous memory like an array - instead, each node holds its own value PLUS a reference (a "pointer") to the next node. The list as a whole is just a chain of these connections, starting from one entry point called the HEAD.\n\nArray vs Linked List - the core memory difference:\n  ARRAY (contiguous memory):              LINKED LIST (scattered memory, connected by pointers):\n  ┌────┬────┬────┬────┐                    head\n  │ 10 │ 20 │ 30 │ 40 │                      │\n  └────┴────┴────┴────┘                      ▼\n  All 4 slots sit RIGHT NEXT          [ 10 | • ]──►[ 20 | • ]──►[ 30 | • ]──►[ 40 | null ]\n  TO EACH OTHER in memory             Each node can live ANYWHERE in memory - only the\n                                       pointer connecting them matters, not their address\n\nWhy this matters - the two operations arrays are bad at:\n  INSERTING at the front of an array of 1,000,000 items means SHIFTING all 1,000,000 existing\n  items one slot to the right - an O(n) operation. A linked list just rewires ONE pointer at\n  the front - O(1), regardless of how many nodes already exist.\n  The TRADE-OFF: arrays let you JUMP directly to index 500,000 in O(1) (just compute the memory\n  address). A linked list has no such shortcut - reaching the 500,000th node means walking\n  through all 499,999 nodes before it, one pointer at a time - O(n).\n\nThe basic building block - a Node:\n  class Node {\n      constructor(value) {\n          this.value = value;\n          this.next  = null;   // points to the NEXT node - null means "end of the list"\n      }\n  }\n  // A linked list is really just: a `head` reference to the first Node, plus a chain of\n  // `.next` references connecting every node after it.',
    bullets: [
      '🔗 Linked list = nodes scattered in memory, connected by pointers - not stored contiguously like an array',
      '🐌 Array insert-at-front: O(n), shifts every element; Linked list insert-at-front: O(1), rewires one pointer',
      '⚡ Array random access by index: O(1); Linked list access by index: O(n) - must walk from the head',
      '🧱 The Node building block: { value, next } - next is null at the end of the list',
    ],
    tip: 'The single most important mental model for this entire lesson is: a linked list trades RANDOM ACCESS SPEED for INSERTION/REMOVAL FLEXIBILITY. Arrays excel when you mostly read by index and rarely insert/remove from the middle or front. Linked lists excel when you frequently insert or remove at the front (or at a node you already have a direct reference to) and rarely need to jump to an arbitrary index. Keep this trade-off in mind throughout the lesson - every operation\'s Big-O cost traces directly back to this one structural difference.',
  },
  {
    type: 'theory',
    title: 'Singly Linked List - Structure and the Node Class 🔍',
    text: 'A SINGLY linked list is the simplest version: every node points FORWARD to the next one, and nothing points backward. The list class itself just needs to remember the head (and, for efficiency, often the tail and a size counter too).\n\nThe two classes that make up a singly linked list:\n  class Node {\n      constructor(value) {\n          this.value = value;\n          this.next  = null;\n      }\n  }\n\n  class SinglyLinkedList {\n      #head = null;   // reference to the FIRST node - null if the list is empty\n      #tail = null;   // reference to the LAST node - makes append() O(1) instead of O(n)\n      #size = 0;      // running count - makes size O(1) instead of walking the whole list\n\n      get size()    { return this.#size; }\n      get isEmpty() { return this.#size === 0; }\n      get first()   { return this.#head?.value; }\n      get last()    { return this.#tail?.value; }\n  }\n\nVisualizing a list with three nodes:\n  head                                                          tail\n   │                                                              │\n   ▼                                                              ▼\n  [ "A" | • ]──────►[ "B" | • ]──────►[ "C" | null ]\n\n  An EMPTY list:   head = null,  tail = null,  size = 0\n  A ONE-node list: head and tail BOTH point to the SAME single node\n\nWhy keep BOTH a head and a tail reference:\n  Without a tail reference, appending a new node to the END would require walking the ENTIRE\n  list first just to find the last node - an O(n) operation. Keeping a direct tail reference\n  makes append() O(1): just attach the new node after the current tail, then update tail itself.',
    bullets: [
      '🔍 Singly linked: each node has ONLY a `next` pointer - no way to go backward',
      '🏁 The list itself tracks head (first node) and tail (last node) - both null when empty',
      '🔢 A maintained size counter makes .size O(1) - no need to walk the whole list to count',
      '⚡ Keeping a tail reference is what makes append() O(1) instead of O(n)',
    ],
    tip: 'Notice that #head, #tail, and #size are all PRIVATE fields (the # syntax from the Encapsulation lesson) - and for good reason. If external code could directly reassign list.head to some arbitrary node, it could corrupt the list\'s internal consistency (for example, accidentally creating two disconnected chains, or leaving #size out of sync with the actual node count). Forcing all access through public methods like append(), prepend(), and remove() means the class itself can GUARANTEE these invariants stay true no matter how callers use it - a direct, practical payoff of encapsulation applied to a real data structure.',
  },
  {
    type: 'theory',
    title: 'Core Operations - prepend, append, get, and traverse ⚙️',
    text: 'With the Node and list classes in place, the four most fundamental operations are: adding to the front (prepend), adding to the back (append), reading by index (get), and walking every node (traverse).\n\nprepend(value) - add to the FRONT, always O(1):\n  prepend(value) {\n      const node = new Node(value);\n      node.next = this.#head;             // new node points to whatever WAS the head\n      this.#head = node;                    // new node BECOMES the head\n      if (!this.#tail) this.#tail = node;   // special case: list was empty - head and tail are the same\n      this.#size++;\n      return this;\n  }\n\nappend(value) - add to the BACK, O(1) because we keep a tail reference:\n  append(value) {\n      const node = new Node(value);\n      if (this.#tail) this.#tail.next = node;   // attach after the CURRENT tail\n      else this.#head = node;                     // special case: list was empty\n      this.#tail = node;                          // new node BECOMES the tail\n      this.#size++;\n      return this;\n  }\n\nget(index) - read by position, O(n) because there is no shortcut:\n  get(index) {\n      if (index < 0 || index >= this.#size) throw new RangeError("Index out of bounds");\n      let current = this.#head;\n      for (let i = 0; i < index; i++) current = current.next;   // walk node by node - no shortcut\n      return current.value;\n  }\n\nTraversal - visiting every node, the pattern used by almost every linked-list method:\n  *[Symbol.iterator]() {                  // makes the list work with for...of and spread\n      let current = this.#head;\n      while (current) {\n          yield current.value;\n          current = current.next;          // THE fundamental linked-list idiom: step forward one pointer\n      }\n  }\n  for (const value of list) console.log(value);   // "A", "B", "C"',
    bullets: [
      '➕ prepend(value): O(1) - new node points to the old head, then becomes the new head',
      '➕ append(value): O(1) WITH a tail reference - attach after the current tail, then move tail forward',
      '🔢 get(index): O(n) - must walk from the head, one `.next` step at a time, no shortcut exists',
      '🚶 The universal traversal idiom: `let current = head; while (current) { ...; current = current.next; }`',
    ],
    tip: 'The `while (current) { ...; current = current.next; }` loop shown in the traversal pattern is the single most important idiom in this entire lesson - nearly every linked-list method (search, get, remove, even printing the list for debugging) is some variation of this exact loop. If you internalize this one pattern deeply, the rest of singly linked list code becomes much more about WHAT to do at each step (compare values? count? rewire a pointer?) rather than HOW to move through the list at all.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'Every node in a singly linked list stores a reference to the node that comes after it, in a field conventionally called __________. Walking the list means repeatedly stepping current = current.__________ until you reach null.',
    codeParts: ['// Stepping through a linked list means repeatedly following __________:\n\nclass Node {\n    constructor(value) {\n        this.value = value;\n        this.', ' = null;   // reference to the FOLLOWING node\n    }\n}\n\nfunction printList(head) {\n    let current = head;\n    while (current) {\n        console.log(current.value);\n        current = current.', ';   // step forward - THE fundamental linked-list move\n    }\n}\n\n// [ "A" | • ] ──', '──► [ "B" | • ] ──', '──► [ "C" | null ]'],
    answer: 'next',
    tiles: ['next', 'prev', 'head', 'value'],
  },
  {
    type: 'theory',
    title: 'Insert and Remove - Pointer Surgery, Not Shifting 🔧',
    text: 'Inserting or removing in the MIDDLE of a linked list never shifts other elements (unlike an array) - it only ever rewires a small, constant number of pointers. The real work is FINDING the right spot; the insertion/removal itself is instant once you are there.\n\ninsertAt(index, value) - find the node BEFORE the target spot, then splice in:\n  insertAt(index, value) {\n      if (index === 0) return this.prepend(value);            // front - handled separately\n      const node = new Node(value);\n      let prevNode = this.#head;\n      for (let i = 0; i < index - 1; i++) prevNode = prevNode.next;   // walk to JUST BEFORE the spot\n      node.next = prevNode.next;       // new node points to whatever was there\n      prevNode.next = node;            // previous node now points to the new node\n      this.#size++;\n  }\n  // Before: [A]──►[B]──►[D]      insertAt(2, "C")\n  // After:  [A]──►[B]──►[C]──►[D]     - only 2 pointers changed: prevNode.next and node.next\n\nremoveAt(index) - find the node BEFORE the target, then skip over it:\n  removeAt(index) {\n      if (index === 0) {                            // removing the head is a special case\n          this.#head = this.#head.next;\n          this.#size--;\n          return;\n      }\n      let prevNode = this.#head;\n      for (let i = 0; i < index - 1; i++) prevNode = prevNode.next;   // walk to JUST BEFORE the target\n      const target = prevNode.next;\n      prevNode.next = target.next;      // SKIP the target node entirely - it is now unreachable\n      if (target === this.#tail) this.#tail = prevNode;   // fix the tail if we removed the last node\n      this.#size--;\n  }\n  // Before: [A]──►[B]──►[C]──►[D]      removeAt(2) - removing "C"\n  // After:  [A]──►[B]──────────►[D]     - only 1 pointer changed: prevNode.next now skips C entirely\n\nWhy this is fundamentally different from an array:\n  An array\'s splice(index, 0, value) or splice(index, 1) must physically MOVE every element after\n  the target position to open up or close a gap - O(n) element copies. A linked list\'s insert and\n  remove only ever touch a FIXED, SMALL number of pointers (1 or 2) once the correct spot is found\n  - the O(n) cost in both is entirely in the WALK to find that spot, not in the splice itself.',
    bullets: [
      '🔧 Insert: walk to the node BEFORE the target spot, then rewire 2 pointers - no shifting, ever',
      '✂️ Remove: walk to the node BEFORE the target, then make it skip over the removed node entirely',
      '🗑️ A removed node becomes unreachable (nothing points to it) - JavaScript\'s garbage collector reclaims it automatically',
      '⚖️ The O(n) cost is entirely in the WALK to find the spot - the actual splice is O(1) once you are there',
    ],
    tip: 'A subtle but important detail in removeAt: after `prevNode.next = target.next`, the variable `target` still technically holds a reference to the removed node in memory - but since NOTHING in the list structure points to it anymore (prevNode skips right past it), it is unreachable from the list\'s head, which is exactly what makes it eligible for garbage collection. You do not need to manually "delete" target.next or target.value - JavaScript\'s garbage collector reclaims any object that becomes completely unreachable, automatically, the next time it runs.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: "Removing a node from a linked list never shifts other elements - it only updates the previous node's next pointer to skip directly over the removed node. Removing the very FIRST node is the one special case: the list's own __________ reference must move forward instead.",
    codeParts: ["// Removing the very first node moves the list's own __________ reference:\n\nremoveAt(index) {\n    if (index === 0) {\n        this.", ' = this.', '.next;   // special case: removing the very first node\n        return;\n    }\n    let prevNode = this.', ';\n    for (let i = 0; i < index - 1; i++) prevNode = prevNode.next;\n\n    const target = prevNode.next;\n    prevNode.next = target.next;   // SKIP target - its memory is now unreachable, ready for GC\n}\n\n// Before: [A]──►[B]──►[C]──►[D]\n// After:  [A]──►[B]──────────►[D]   (only prevNode.next changed)'],
    answer: 'head',
    tiles: ['head', 'tail', 'next', 'prev'],
  },
  {
    type: 'theory',
    title: 'Big-O Showdown - Array vs Linked List ⏱️',
    text: 'Putting every operation side by side makes the array-vs-linked-list trade-off concrete. Memorizing this table is one of the most practically useful things you can do for technical interviews and real system design.\n\n                          ARRAY              SINGLY LINKED LIST\n  Access by index          O(1)                O(n)\n  Search (unsorted)        O(n)                O(n)\n  Insert at FRONT          O(n)  (shift all)    O(1)\n  Insert at BACK           O(1)* amortized      O(1)  (with a tail pointer)\n  Insert in MIDDLE         O(n)  (shift)        O(n)  (walk) + O(1) splice\n  Remove at FRONT          O(n)  (shift all)    O(1)\n  Remove at BACK           O(1)                  O(n)  (singly - no way back from tail!)\n  Remove in MIDDLE         O(n)  (shift)        O(n)  (walk) + O(1) splice\n  Extra memory per item    none                  one pointer (or two, for doubly linked)\n  * array append is amortized O(1) due to periodic resizing - see the Arrays lesson\n\nThe ONE surprising row - removing from the BACK:\n  You might expect removal at the tail to be O(1) for a linked list, since you have a direct\n  tail reference - but a SINGLY linked list has no way to reach the SECOND-TO-LAST node from\n  the tail (there is no `.prev`!). You must walk from the head all the way to find it - O(n).\n  This exact limitation is the entire motivation for the DOUBLY linked list, covered next.\n\nCache locality - the hidden cost Big-O does not capture:\n  Even when Big-O ties (e.g. O(n) search for both), arrays are usually FASTER in practice for\n  sequential access, because contiguous memory plays well with CPU caching ("cache locality") -\n  the CPU can pre-fetch nearby array slots. Linked list nodes are scattered across memory, so\n  walking one means a separate, unpredictable memory lookup ("pointer chasing") for every single\n  step - slower in practice even when the asymptotic complexity is identical.',
    bullets: [
      '📊 Arrays win: index access O(1), insert/remove at the BACK O(1) (amortized)',
      '📊 Singly linked lists win: insert/remove at the FRONT O(1) - arrays need O(n) to shift everything',
      '⚠️ Surprising gap: removing from the TAIL of a singly linked list is O(n) - no `.prev` to step backward from',
      '🧠 Cache locality: arrays are often faster in PRACTICE even at equal Big-O, due to contiguous memory access',
    ],
    tip: 'This table is exactly why real-world general-purpose code defaults to arrays (or in Java/C++, ArrayList/std::vector) unless there is a SPECIFIC reason to reach for a linked list: front-heavy insertion/removal patterns (queues, undo histories, certain graph/tree algorithms), or needing to splice nodes you already hold a direct reference to without re-searching. If your access pattern is mostly "read by index" or "add to the end," an array\'s O(1) index access and amortized O(1) append, combined with better cache locality, usually wins in practice - even though both structures share the same Big-O for several operations.',
  },
  {
    type: 'theory',
    title: 'Doubly Linked List - Adding a `prev` Pointer ↔️',
    text: 'A DOUBLY linked list gives every node a SECOND pointer, `prev`, referencing the node BEFORE it. This single addition solves the exact weakness uncovered in the last slide - and unlocks several operations that are clumsy or impossible with a singly linked list.\n\nThe upgraded Node:\n  class DoublyNode {\n      constructor(value) {\n          this.value = value;\n          this.next  = null;   // forward pointer - same as before\n          this.prev  = null;   // NEW - backward pointer to the previous node\n      }\n  }\n\nVisualizing a doubly linked list - pointers go BOTH directions:\n  head                                                          tail\n   │                                                              │\n   ▼                                                              ▼\n  null ◄──[ "A" ]──────►[ "B" ]◄──────►[ "C" ]──────► null\n           │  ▲           │  ▲           │  ▲\n          next prev      next prev      next prev\n\n  Reading it: A.next → B,  B.prev → A,  B.next → C,  C.prev → B,  A.prev → null,  C.next → null\n\nWhat doubly linked unlocks:\n  1. REMOVE TAIL in O(1) - tail.prev gives direct access to the new tail; singly linked needed\n     a full O(n) walk to find it (the exact gap from the previous slide).\n  2. REMOVE A KNOWN NODE in O(1) - if you already hold a direct reference to some node (not just\n     its index), you can splice it out immediately using ITS OWN .prev and .next - no searching\n     required at all. This is impossible in a singly linked list, which always needs the PREVIOUS\n     node to remove anything, and finding "the node before this one" requires a walk from the head.\n  3. BACKWARD TRAVERSAL - walk from tail to head using `.prev`, just as naturally as head to tail.\n\nThe cost of this power - every node is bigger, every update is more work:\n  Each node now stores an EXTRA pointer (roughly double the per-node memory overhead versus\n  singly linked). And, as the next slide shows, every insert/remove must now carefully update\n  TWO sets of pointers instead of one - more bookkeeping, more chances for an off-by-one\n  pointer bug if you are not systematic about it.',
    bullets: [
      '↔️ Doubly linked: every node has BOTH `next` (forward) AND `prev` (backward)',
      '⚡ Removing the TAIL becomes O(1) - tail.prev gives instant access to the new tail, no walk needed',
      '🎯 Removing a node you ALREADY HAVE a reference to is O(1) - no search required, using its own .prev/.next',
      '💰 The cost: extra memory per node, and twice as many pointers to keep correct on every update',
    ],
    tip: 'The ability to remove an already-referenced node in O(1) is the real reason doubly linked lists matter in practice - it is the exact mechanism behind the classic LRU (Least Recently Used) cache implementation, where you combine a doubly linked list with a hash map: the hash map gives you O(1) lookup of a node by key, and the doubly linked list gives you O(1) removal of that exact node plus O(1) re-insertion at the front, all without ever searching the list. You will see this combination called out explicitly later in this lesson.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'In a doubly linked list, each node stores a __________ pointer back to the node before it, in addition to the existing next pointer - this is the single addition that distinguishes doubly from singly linked lists.',
    codeParts: ['// The __________ pointer is what makes a list DOUBLY linked:\n\nclass DoublyNode {\n    constructor(value) {\n        this.value = value;\n        this.next = null;\n        this.', ' = null;   // NEW - points BACKWARD to the previous node\n    }\n}\n\n// A.next → B,   B.', ' → A,   B.next → C,   C.', ' → B\nnull ◄──[ "A" ]──────►[ "B" ]──────►[ "C" ]──────► null'],
    answer: 'prev',
    tiles: ['prev', 'next', 'head', 'tail'],
  },
  {
    type: 'theory',
    title: 'Maintaining BOTH Pointers - The Real Complexity of Doubly Linked 🪢',
    text: 'Every insert or remove in a doubly linked list must update pointers on BOTH sides of the affected spot - typically four pointer assignments instead of two. Missing even one leaves the list in a broken, inconsistent state.\n\ninsertAfter(node, value) - splicing a new node in after an existing one:\n  insertAfter(existingNode, value) {\n      const node = new DoublyNode(value);\n      const nextNode = existingNode.next;\n\n      node.prev = existingNode;              // (1) new node looks back at existingNode\n      node.next = nextNode;                    // (2) new node looks forward at whatever was next\n      existingNode.next = node;                // (3) existingNode now looks forward at the new node\n      if (nextNode) nextNode.prev = node;      // (4) the node AFTER now looks back at the new node\n      else this.#tail = node;                   // unless there WAS no next - we just became the new tail\n\n      this.#size++;\n  }\n  // Before: [A]◄──►[B]◄──►[D]      insertAfter(B, "C")\n  // After:  [A]◄──►[B]◄──►[C]◄──►[D]    - FOUR pointers updated: B.next, C.prev, C.next, D.prev\n\nremoveNode(node) - removing a node you ALREADY have a direct reference to, O(1), no search:\n  removeNode(node) {\n      const { prev, next } = node;\n      if (prev) prev.next = next;   else this.#head = next;   // fix the LEFT side (or move head)\n      if (next) next.prev = prev;   else this.#tail = prev;   // fix the RIGHT side (or move tail)\n      this.#size--;\n      // node.next and node.prev can be left as-is - node itself is now unreachable from the list\n  }\n\nThe systematic way to avoid pointer bugs - always ask FOUR questions:\n  1. What should the NEW node\'s `.prev` point to?\n  2. What should the NEW node\'s `.next` point to?\n  3. What should the node BEFORE the new one now point `.next` to?\n  4. What should the node AFTER the new one now point `.prev` to?\n  Answering all four, every single time, is what prevents the classic "list looks fine going\n  forward but is broken going backward" bug - a mistake that ONLY a doubly linked list can have.',
    bullets: [
      '🪢 Every insert/remove touches up to FOUR pointers - not two - because both directions must stay consistent',
      '🎯 removeNode(node) is O(1) with NO search - it uses node.prev and node.next directly, already in hand',
      '🧭 The four-question checklist: new.prev? new.next? before.next? after.prev? - answer all four, every time',
      '🐛 The classic doubly-linked bug: forward traversal looks correct, but backward traversal is silently broken',
    ],
    tip: 'The four-question checklist in this slide is worth memorizing literally, because it is the single most reliable way to avoid the most common doubly-linked-list bug: updating SOME of the four pointers correctly but forgetting one, especially the often-overlooked "the node AFTER now needs to look back at the new node" step. A useful debugging habit, when something seems off, is to traverse the list once forward (following .next) and once backward (following .prev from the tail) and confirm both produce the exact reverse of each other - if they do not, you have an inconsistent pointer somewhere, and the four-question checklist tells you exactly where to look.',
  },
  {
    type: 'theory',
    title: 'Sentinel (Dummy) Nodes - Eliminating Edge Cases 🛡️',
    text: 'Notice how many of the methods above needed a special case for "is this the head?" or "is this the tail?" A SENTINEL node (also called a dummy node) is a permanent, never-removed placeholder node that eliminates these special cases entirely, by guaranteeing every REAL node always has a genuine node on both sides.\n\nWithout a sentinel - head/tail need constant special-casing:\n  prepend(value) {\n      const node = new Node(value);\n      node.next = this.#head;\n      this.#head = node;\n      if (!this.#tail) this.#tail = node;   // ❌ special case: was the list empty?\n      this.#size++;\n  }\n\nWith a sentinel - the SAME logic, with no special case at all:\n  class LinkedList {\n      #sentinel = new DoublyNode(null);       // a permanent placeholder - never removed, never counted\n      constructor() {\n          this.#sentinel.next = this.#sentinel;   // initially points to ITSELF (empty list)\n          this.#sentinel.prev = this.#sentinel;\n      }\n      prepend(value) {\n          const node = new DoublyNode(value);\n          const first = this.#sentinel.next;        // whatever is CURRENTLY first (or the sentinel itself, if empty)\n          node.prev = this.#sentinel;\n          node.next = first;\n          this.#sentinel.next = node;\n          first.prev = node;\n          this.#size++;\n          // NO special case needed - this works identically whether the list was empty or not!\n      }\n  }\n\nWhy this works - the sentinel is ALWAYS there, so "the edge" never truly exists:\n  Every real node\'s neighbour is either another real node, OR the sentinel - never `null`. That\n  means insert/remove logic never has to ask "am I at the boundary?" because, structurally,\n  there IS no boundary - the sentinel quietly plays the role of "the node before the head" and\n  "the node after the tail" at the same time, since next/prev wrap around to it.\n\nThe trade-off:\n  One extra node of memory overhead per list, and a slightly less intuitive mental model at\n  first (the "empty" list is not literally empty - it is one sentinel pointing to itself).\n  In exchange, EVERY insert/remove method becomes shorter, more uniform, and far less prone to\n  the off-by-one and "forgot the empty-list case" bugs that plague naive linked list code.',
    bullets: [
      '🛡️ A sentinel (dummy) node is a permanent placeholder that is never removed and never holds real data',
      '🚫 With a sentinel, "is this the head/tail?" special cases disappear - every real node always has TWO real neighbours (or the sentinel)',
      '🔁 An empty list is just a sentinel pointing to itself - not a `null` head and a `null` tail',
      '⚖️ Trade-off: one extra node of memory, in exchange for dramatically simpler, more uniform insert/remove code',
    ],
    tip: 'Sentinel nodes are a textbook example of a recurring theme across software design: spending a small, FIXED amount of extra resource (here, one extra node) to eliminate an entire CATEGORY of bugs (boundary special-casing) rather than handling each special case individually and hoping you remembered all of them. You will see the same instinct elsewhere in computer science - sentinel values in arrays/searches, default cases in switch statements, and "null object" patterns in OOP design all trade a small fixed cost for the same payoff: fewer special cases, fewer bugs.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'A __________ node is a permanent placeholder that is never removed and never holds real data - its job is to eliminate special-case logic for the head and tail boundaries entirely.',
    codeParts: ['// A __________ node eliminates head/tail special cases entirely:\n\nclass LinkedList {\n    #', ' = new DoublyNode(null);   // permanent placeholder - never removed\n\n    constructor() {\n        this.#', '.next = this.#', ';   // empty list = the ', ' pointing to itself\n        this.#sentinel.prev = this.#sentinel;\n    }\n}\n\n// Every REAL node always has two real neighbours - or the ', ' - never a raw null.'],
    answer: 'sentinel',
    tiles: ['sentinel', 'dummy', 'ghost', 'guard'],
  },
  {
    type: 'theory',
    title: 'Circular Linked Lists and Cycle Detection 🔄',
    text: 'A circular linked list removes the concept of "the end" entirely: instead of the last node pointing to null, it points BACK to the first node, forming a loop. Unintentional loops (bugs) and intentional loops (a real, useful structure) both come up constantly in real systems and interviews.\n\nAn intentional circular singly linked list:\n  ┌─────────────────────────────────────────┐\n  │                                              │\n  ▼                                              │\n[ "A" ]──────►[ "B" ]──────►[ "C" ]──────────┘\n  // tail.next points back to head - there is no null anywhere in this structure\n\nReal uses of intentional circularity:\n  • ROUND-ROBIN SCHEDULING - an OS cycling through processes, giving each a turn, looping forever\n  • CIRCULAR BUFFERS - a fixed-size buffer that wraps around (audio/video streaming pipelines)\n  • THE JOSEPHUS PROBLEM - a classic algorithm problem modeled directly as a circular list\n  • MULTIPLAYER GAME TURNS - cycling through players\' turns indefinitely\n\nDetecting an UNINTENTIONAL cycle - Floyd\'s Cycle Detection ("tortoise and hare"):\n  A bug that accidentally creates a loop (e.g. a pointer mistakenly set to point backward) would\n  make naive traversal (`while (current) ...`) run FOREVER, since current.next is never null.\n\n  function hasCycle(head) {\n      let slow = head;            // the "tortoise" - moves ONE node per step\n      let fast = head;            // the "hare" - moves TWO nodes per step\n      while (fast && fast.next) {\n          slow = slow.next;              // 1 step\n          fast = fast.next.next;         // 2 steps\n          if (slow === fast) return true;     // they MET - a cycle exists!\n      }\n      return false;                // fast safely reached the end - no cycle\n  }\n\nWhy the fast pointer always catches the slow one, IF a cycle exists:\n  Think of two runners on a circular track, one twice as fast as the other - the faster runner\n  will eventually LAP the slower one, no matter where they started. If there is NO cycle, fast\n  simply reaches the end (null) first and the loop exits normally. This trick runs in O(n) time\n  with O(1) extra memory - no need to store every visited node in a Set to detect the loop.',
    bullets: [
      '🔄 Circular linked list: tail.next points BACK to head - no null anywhere, the list loops forever',
      '🎮 Real intentional uses: round-robin scheduling, circular buffers, the Josephus problem, game turn cycling',
      '🐢🐇 Floyd\'s Cycle Detection: a slow pointer (1 step) and fast pointer (2 steps) - they MUST meet if a cycle exists',
      '⚡ O(n) time, O(1) extra space - no need to store every visited node in a Set to detect a loop',
    ],
    tip: 'Floyd\'s Cycle Detection algorithm is one of the most frequently asked linked-list interview questions precisely because the insight is non-obvious but the implementation is tiny. The deeper mathematical reason it works: once both pointers enter the cycle, the GAP between them shrinks by exactly one node every step (since fast gains one extra step of relative speed each iteration) - so within at most (cycle length) steps, that gap must reach exactly zero, meaning the two pointers occupy the same node. It is also the standard building block for a follow-up question, "find where the cycle BEGINS," which adds one more clever pointer-reset step on top of this same foundation.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: "Floyd's Cycle Detection uses two pointers moving at different speeds: the __________ pointer advances one node at a time, while the fast pointer advances two nodes at a time - if a cycle exists, fast eventually catches up to the __________ pointer.",
    codeParts: ['// The __________ pointer moves ONE step; fast moves TWO - they MUST meet if a cycle exists:\n\nfunction hasCycle(head) {\n    let ', ' = head;          // the "tortoise" - one step at a time\n    let fast = head;          // the "hare" - two steps at a time\n\n    while (fast && fast.next) {\n        ', ' = ', '.next;            // 1 step\n        fast = fast.next.next;     // 2 steps\n        if (', ' === fast) return true;     // they met - a cycle exists\n    }\n    return false;\n}'],
    answer: 'slow',
    tiles: ['slow', 'fast', 'head', 'next'],
  },
  {
    type: 'theory',
    title: 'Linked Lists in the Real World 🌍',
    text: 'Linked lists are not just an academic exercise - the doubly linked list specifically powers some of the most important data structures and features in real software you use daily.\n\nThe LRU (Least Recently Used) Cache - the single most famous real-world use:\n  An LRU cache needs O(1) get(key), O(1) put(key, value), and must evict the LEAST RECENTLY\n  used item when full. The standard solution combines a doubly linked list with a hash map:\n  • The HASH MAP gives O(1) lookup: key → a direct reference to that key\'s node in the list\n  • The DOUBLY LINKED LIST keeps nodes ordered by recency: most-recently-used at the head,\n    least-recently-used at the tail\n  • On every get/put: removeNode(node) the accessed node - O(1), since doubly linked lists allow\n    removing an already-referenced node without searching - then re-insert it at the head\n  • When full: simply remove the TAIL - the least recently used item, found in O(1)\n  This exact pattern is how Redis, many web browser caches, and countless production caching\n  layers implement LRU eviction internally.\n\nMore real-world doubly linked list uses:\n  • BROWSER BACK/FORWARD HISTORY - each page is a node; back/forward are .prev/.next traversal\n  • UNDO/REDO STACKS in editors - undo walks backward, redo walks forward through the same chain\n  • MUSIC/VIDEO PLAYLISTS - "next track" and "previous track" are exactly .next and .prev\n  • TEXT EDITORS\' internal "rope" or "piece table" structures - often linked-list-based for\n    efficient insertion/deletion of text without re-copying the entire document\n\nReal singly linked list uses:\n  • GIT\'S COMMIT HISTORY - each commit stores a pointer to its PARENT commit (singly linked,\n    walking backward in time); merge commits simply have TWO parent pointers instead of one\n  • Language-level implementations: Java\'s `LinkedList`, C++\'s `std::list` (doubly linked),\n    Lisp\'s fundamental "cons cell" lists (singly linked) - many languages expose this structure\n    directly as a standard-library type, unlike JavaScript, which has no built-in linked list',
    bullets: [
      '🗃️ LRU Cache: hash map (O(1) lookup) + doubly linked list (O(1) reorder/evict) - a textbook real-world combo',
      '⬅️➡️ Browser history, undo/redo, and music "next/previous" are all literally .next/.prev traversal',
      '📝 Git commit history: each commit links to its PARENT - a real singly linked list (merge commits have two parents)',
      '📦 Java\'s LinkedList, C++\'s std::list - many languages expose linked lists as a built-in type; JavaScript does not',
    ],
    tip: 'If you remember only ONE real-world linked list application after this lesson, make it the LRU cache - it is asked about constantly in technical interviews precisely because it requires combining TWO data structures (hash map + doubly linked list) to hit every required time complexity simultaneously. Neither structure alone is enough: a hash map alone cannot track recency order in O(1), and a linked list alone cannot look up an arbitrary key in O(1) - only the combination achieves O(1) for get, put, AND eviction all at once.',
  },
  {
    type: 'theory',
    title: 'Linked List vs Array - When to Actually Choose Each 🤔',
    text: 'With every operation\'s cost now in hand, here is a practical decision guide for choosing between an array and a linked list in real code.\n\nChoose an ARRAY when:\n  ✅ You need fast access by index - arr[500000] is O(1), a linked list\'s get(500000) is O(n)\n  ✅ Your access pattern is mostly sequential reads, or appends to the END (amortized O(1))\n  ✅ Memory efficiency and cache locality matter - no extra pointer overhead per element\n  ✅ You are using built-in array methods (.map, .filter, .reduce) - these are array-native in JS\n\nChoose a LINKED LIST when:\n  ✅ You frequently insert/remove at the FRONT - O(1) vs an array\'s O(n) shift\n  ✅ You need to remove a node you ALREADY hold a reference to, without searching - O(1) (doubly)\n  ✅ You are implementing another structure that NEEDS this shape - a Queue (front-removal-heavy),\n    an LRU cache (combined with a hash map), or certain graph/tree algorithms\n  ✅ The maximum size is unknown or highly variable, and avoiding any large block resize matters\n\nA practical note for JavaScript specifically:\n  JavaScript has no built-in linked list type - Array is the default, general-purpose choice for\n  almost everything, and it is HEAVILY optimized by JS engines. Reach for a hand-written linked\n  list specifically when you have identified a REAL bottleneck tied to front-insertion/removal,\n  or when implementing a specific algorithm/structure (like the LRU cache above) that genuinely\n  needs the O(1) splice property - not as a default "more advanced" choice over Array.\n\nThe one-sentence summary:\n  Arrays optimize for READING by position; linked lists optimize for RESTRUCTURING at known\n  positions - pick based on which of those two things your code actually does more often.',
    bullets: [
      '📋 Choose Array: index access, sequential reads, end-append, cache locality, native JS methods',
      '🔗 Choose Linked List: frequent front insert/remove, O(1) removal of an already-held node, building a Queue/LRU cache',
      '⚠️ JavaScript has no built-in linked list - Array is the default; hand-write a linked list only for a specific, identified need',
      '🎯 One-line rule: arrays optimize for READING by position; linked lists optimize for RESTRUCTURING at known positions',
    ],
    tip: 'In real day-to-day JavaScript/TypeScript work, you will write a literal linked list class far less often than you might expect from how much interview attention it gets - most of the time, Array (or a Map, for keyed access) already covers your needs efficiently. Where linked-list THINKING remains constantly useful, even without writing the class yourself, is in recognizing when a problem has a "chain of nodes" shape - implementing a Queue efficiently, modeling a chain of command, walking a parent-pointer hierarchy (like Git commits, or a DOM node\'s parentNode chain) - and knowing that the pointer-rewiring techniques from this lesson are exactly what make those operations efficient.',
  },
  {
    type: 'complete',
    title: 'Lesson Complete! 🎉',
    text: 'Excellent - you\'ve mastered Linked Lists (Singly & Doubly) at full depth!\n\n✅ What is a linked list - nodes scattered in memory, connected by pointers, not contiguous like an array; trades O(1) random access for O(1) front insertion/removal; the Node building block: { value, next }\n✅ Singly linked list structure - head/tail/size tracked by the list class; private fields enforce invariants; a tail reference is what makes append() O(1) instead of O(n)\n✅ next - the pointer every node uses to reference the FOLLOWING node; the universal traversal idiom: current = current.next inside a while loop\n✅ Core operations - prepend O(1), append O(1) with a tail pointer, get(index) O(n) with no shortcut, traversal via the while(current) loop pattern\n✅ Insert/remove as pointer surgery - walk to find the spot (O(n)), then rewire 1-2 pointers (O(1)); removed nodes become unreachable and are garbage collected automatically\n✅ head - updated directly when removing the first node; the special case every removeAt/insertAt must handle before sentinel nodes are introduced\n✅ Big-O comparison - arrays win at index access and back insertion; linked lists win at front insertion/removal; the surprising gap: singly linked list tail removal is O(n), not O(1); cache locality favors arrays even at equal Big-O\n✅ Doubly linked list - adds a prev pointer to every node; unlocks O(1) tail removal, O(1) removal of an already-referenced node, and backward traversal\n✅ prev - the new backward pointer that distinguishes doubly from singly linked lists; A.next→B, B.prev→A\n✅ Maintaining both pointers - insert/remove now touches up to 4 pointers; the four-question checklist (new.prev? new.next? before.next? after.prev?) prevents the classic "broken backward traversal" bug\n✅ Sentinel (dummy) nodes - a permanent placeholder node eliminates head/tail special-casing entirely; an empty list becomes a sentinel pointing to itself, not null references\n✅ sentinel - the placeholder node, never removed, never holding real data, that every real node treats as a normal neighbour instead of a boundary\n✅ Circular linked lists - tail.next points back to head; real uses: round-robin scheduling, circular buffers, the Josephus problem\n✅ Floyd\'s Cycle Detection - slow pointer (1 step) + fast pointer (2 steps) MUST meet if a cycle exists; O(n) time, O(1) space, no Set needed\n✅ slow - the "tortoise" pointer in Floyd\'s algorithm; meets the fast "hare" pointer exactly when a cycle exists\n✅ Real-world uses - LRU cache (hash map + doubly linked list combo); browser history and undo/redo (next/prev traversal); Git commit history (parent pointers, a real singly linked list)\n✅ Array vs Linked List decision guide - arrays optimize for reading by position; linked lists optimize for restructuring at known positions; JavaScript has no built-in linked list, so hand-write one only for an identified, specific need',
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

export default function DSLinkedListsLessonPage() {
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
