import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

const MAX_HEARTS = 5;

const SLIDES = [
  {
    type: 'theory',
    title: 'What Is a Stack? - Last In, First Out (LIFO) 📚',
    text: 'A stack is a linear data structure that only allows access to ONE end, called the TOP. You can only add a new item to the top, or remove the item currently on top - never reach into the middle. This single restriction is what makes a stack a stack.\n\nThe LIFO principle - Last In, First Out:\n  Whatever item was added MOST RECENTLY is always the FIRST one to come back out. Picture a\n  stack of plates: you place new plates on TOP, and you always take the TOP plate off first -\n  the plate at the very bottom, placed first, is the LAST one you could ever reach.\n\nThe four core operations:\n  push(item)   - add an item to the TOP of the stack\n  pop()        - remove AND return the item currently on TOP\n  peek()       - return the TOP item WITHOUT removing it (also called "top()")\n  isEmpty()    - true if the stack has no items at all\n\nVisualizing push and pop:\n  push(10)        push(20)        push(30)        pop() → 30       pop() → 20\n  ┌────┐          ┌────┐          ┌────┐           ┌────┐           ┌────┐\n  │ 10 │ ◄ top    │ 20 │ ◄ top    │ 30 │ ◄ top     │ 20 │ ◄ top     │ 10 │ ◄ top\n  └────┘          │ 10 │          │ 20 │           │ 10 │           └────┘\n                   └────┘          │ 10 │           └────┘\n                                    └────┘\n  // 30 came OUT first - it was the LAST one pushed IN. That is LIFO, in action.\n\nWhy "only one end" is a feature, not a limitation:\n  Restricting access to a single end is precisely what makes push and pop FAST - O(1) - and\n  it precisely models situations where order genuinely matters in this LIFO way: undoing your\n  most recent action first, returning from the function you called most recently first, and\n  so on. The next several slides build toward exactly these real applications.',
    bullets: [
      '📚 Stack: access restricted to ONE end (the "top") - LIFO: Last In, First Out',
      '🔝 Four core operations: push(item), pop(), peek(), isEmpty() - all defined relative to the top',
      '🍽️ Plate-stack analogy: new plates go on top; you always remove the top plate first',
      '⚡ Restricting access to one end is exactly what makes push/pop O(1) - and what models LIFO situations correctly',
    ],
    tip: 'A stack is one of the simplest possible data structures, yet it is also one of the most consequential - virtually every programming language\'s function call mechanism, every "undo" feature, and entire categories of parsing and search algorithms are built directly on top of this one simple LIFO restriction. As you go through this lesson, notice how often the underlying problem hiding inside a seemingly complex feature ("undo my last action," "check if my code\'s brackets are balanced," "how does recursion actually work?") turns out to be "I need LIFO order" in disguise.',
  },
  {
    type: 'theory',
    title: 'The Stack ADT - Operations and Their Contracts ⚙️',
    text: 'Like the Abstract Data Types you studied earlier, a stack is defined by its OPERATIONS and the GUARANTEES those operations make - not by how it happens to be implemented underneath. Two different implementations (covered in the next two slides) both satisfy the exact same Stack ADT.\n\nThe formal Stack ADT contract:\n  push(item): void          - adds item to the top; size increases by 1\n  pop(): item                - removes and returns the top item; size decreases by 1\n  peek(): item                - returns the top item; size UNCHANGED\n  isEmpty(): boolean           - true exactly when size is 0\n  size: number                 - current item count\n\n  AXIOM (the defining behavioural law of a stack):\n      push(x); pop()   ===  x          // whatever you just pushed comes back out immediately\n      push(x); peek()  ===  x          // peek sees the same thing pop would remove\n\nPreconditions - what happens on an EMPTY stack?\n  class Stack {\n      pop() {\n          if (this.isEmpty()) throw new Error("Stack underflow - cannot pop an empty stack");\n          // ...\n      }\n      peek() {\n          if (this.isEmpty()) throw new Error("Stack is empty - nothing to peek at");\n          // ...\n      }\n  }\n  // THROWING on an empty stack (rather than silently returning undefined or null) follows the\n  // same precondition-enforcement principle from the ADT lesson: fail LOUDLY and IMMEDIATELY,\n  // so a bug ("I forgot to check isEmpty() first") surfaces at the exact line that caused it.\n\nWhy the CONTRACT matters more than the implementation:\n  Any code written against "push/pop/peek/isEmpty" works identically whether the stack underneath\n  is array-based or linked-list-based - exactly the same Liskov Substitution idea from the OOP\n  course, applied here to data structure implementations instead of class hierarchies.',
    bullets: [
      '⚙️ Stack ADT: push, pop, peek, isEmpty, size - defined by behaviour, not by implementation',
      '📐 Core axiom: push(x) immediately followed by pop() always returns exactly x',
      '🚨 pop()/peek() on an empty stack should THROW - fail loudly, not silently return null/undefined',
      '🔄 Any code written against the ADT works identically on EITHER implementation covered next',
    ],
    tip: 'The choice to throw on an empty pop/peek rather than return a sentinel value like null or -1 is a genuinely important design decision, not a stylistic preference. If pop() silently returned undefined on an empty stack, a caller bug (forgetting to check isEmpty() first) could silently propagate undefined deep into your program, surfacing as a confusing error far away from its true cause. Throwing immediately, at the exact call site of the mistake, is almost always the more debuggable choice - the same precondition-enforcement principle you saw applied to the Stack ADT in your Abstract Data Types lesson.',
  },
  {
    type: 'theory',
    title: 'Implementing a Stack with an Array - ArrayStack 📦',
    text: 'The simplest way to implement a stack in JavaScript is to wrap a plain array - and, crucially, to treat the END of the array as the stack\'s "top," because that is exactly where JavaScript\'s built-in array methods are fast.\n\nThe full implementation:\n  class ArrayStack {\n      #items = [];\n\n      push(item) {\n          this.#items.push(item);      // append to the END - JS arrays do this in O(1) amortized\n      }\n      pop() {\n          if (this.isEmpty()) throw new Error("Stack underflow");\n          return this.#items.pop();     // remove from the END - also O(1)\n      }\n      peek() {\n          if (this.isEmpty()) throw new Error("Stack is empty");\n          return this.#items[this.#items.length - 1];    // read the LAST index - O(1)\n      }\n      isEmpty() { return this.#items.length === 0; }\n      get size() { return this.#items.length; }\n  }\n\n  const s = new ArrayStack();\n  s.push(10); s.push(20); s.push(30);\n  s.pop();      // 30\n  s.peek();     // 20\n  s.size;       // 2\n\nThe ONE critical implementation detail - which END is the "top"?\n  If you instead used array.shift()/array.unshift() (operating on the FRONT of the array) to\n  implement push/pop, EVERY operation would become O(n) - because removing or inserting at\n  index 0 forces every other element to shift over by one position. Using the array\'s natural\n  END for both push and pop is what keeps every Stack ADT operation O(1).\n\nWhy this maps so cleanly onto JavaScript\'s Array:\n  JS engines specifically optimize Array.prototype.push/pop because they are SO common (stacks,\n  building up results, etc.) - there is no resizing cost paid on every single call, only\n  occasionally, when the underlying buffer needs to grow (the same amortized analysis from the\n  Dynamic Arrays lesson).',
    bullets: [
      '📦 ArrayStack: wraps a plain JS array; the array\'s END is treated as the stack\'s top',
      '⚡ push() → array.push(); pop() → array.pop(); peek() → array[length - 1] - all O(1)',
      '🚫 NEVER use shift()/unshift() for a stack - those operate on the front, forcing an O(n) shift every call',
      '🏎️ JS engines specifically optimize push/pop at the array\'s end - this implementation is genuinely fast in practice',
    ],
    tip: 'This slide\'s "critical detail" - using the END of the array, never the front - is worth internalizing as a general rule: whenever you reach for a plain array to implement a stack, your push and pop calls should ALWAYS be .push() and .pop(), never .unshift() and .shift(). It is an extremely common beginner mistake to build a "stack" using the front of an array and unknowingly turn every single operation into an O(n) shift - silently destroying the entire performance benefit a stack is supposed to provide.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: "JavaScript's built-in array method that removes and returns the LAST element - the exact operation a stack needs for its pop() - is called __________.",
    codeParts: ['// ArrayStack.pop() is built directly on top of Array.prototype.__________:\n\nclass ArrayStack {\n    #items = [];\n\n    push(item) {\n        this.#items.push(item);   // append to the END - O(1)\n    }\n    pop() {\n        if (this.isEmpty()) throw new Error("Stack underflow");\n        return this.#items.', '();   // remove from the END - O(1) - the SAME word as the Stack ADT\'s own pop()\n    }\n    isEmpty() { return this.#items.length === 0; }\n}\n\nconst s = new ArrayStack();\ns.push(10); s.push(20);\ns.', '();   // 20 - last in, first out'],
    answer: 'pop',
    tiles: ['pop', 'shift', 'push', 'splice'],
  },
  {
    type: 'theory',
    title: 'Implementing a Stack with a Linked List - LinkedStack 🔗',
    text: 'A stack can equally be built on a singly linked list - and the previous lesson\'s biggest lesson about linked lists applies directly here: you MUST use the HEAD as the stack\'s top, never the tail, to keep every operation O(1).\n\nThe full implementation:\n  class LinkedStack {\n      #head = null;\n      #size = 0;\n\n      push(item) {\n          const node = { value: item, next: this.#head };    // new node points at the OLD head\n          this.#head = node;                                    // new node BECOMES the head\n          this.#size++;\n      }\n      pop() {\n          if (this.isEmpty()) throw new Error("Stack underflow");\n          const value = this.#head.value;\n          this.#head = this.#head.next;       // skip past the OLD head - it is now unreachable\n          this.#size--;\n          return value;\n      }\n      peek() {\n          if (this.isEmpty()) throw new Error("Stack is empty");\n          return this.#head.value;\n      }\n      isEmpty() { return this.#head === null; }\n      get size() { return this.#size; }\n  }\n\nWhy the HEAD, and not the tail, must be the "top":\n  Recall from the Linked Lists lesson: removing from the HEAD of a singly linked list is O(1)\n  (just move the head pointer forward), but removing from the TAIL is O(n) - there is no `.prev`\n  to step backward from, so you would have to walk the ENTIRE list to find the new tail.\n  If LinkedStack used the tail as its "top," pop() would secretly cost O(n) - defeating the\n  entire point of a stack. Using the head keeps push AND pop genuinely O(1), every single time.',
    bullets: [
      '🔗 LinkedStack: built on a singly linked list, using the HEAD (never the tail) as the stack\'s top',
      '⚡ push(): new node points at the old head, then becomes the new head - O(1), no exceptions',
      '⚡ pop(): read head.value, move head to head.next - O(1), the old head node becomes unreachable',
      '⚠️ Using the TAIL as "top" would secretly make pop() O(n) - exactly the weakness from the Linked Lists lesson',
    ],
    tip: 'This is a perfect example of how data structure knowledge compounds: understanding WHY singly-linked-list tail removal is O(n) (from the previous lesson) directly explains WHY a correct LinkedStack implementation must be head-based, without needing to re-derive anything from scratch. Whenever you design a new structure on top of a more basic one, always ask: "which operations does the underlying structure make cheap, and am I actually using those?" Getting this backward - silently picking the expensive end - is one of the most common sources of "this should be fast but somehow isn\'t" bugs in real systems.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'A LinkedStack must use the __________ of its underlying singly linked list as the stack\'s "top" - using the other end would secretly make pop() an O(n) operation instead of O(1).',
    codeParts: ["// LinkedStack uses the __________ as its top - the ONLY end with O(1) removal:\n\nclass LinkedStack {\n    #", ' = null;\n\n    push(item) {\n        const node = { value: item, next: this.#head };\n        this.#', ' = node;   // new node becomes the new top\n    }\n    pop() {\n        const value = this.#', '.value;\n        this.#head = this.#head.next;   // O(1) - move forward by one pointer\n        return value;\n    }\n}\n\n// Using the TAIL instead would require an O(n) walk to find the new tail - far too slow.'],
    answer: 'head',
    tiles: ['head', 'tail', 'next', 'prev'],
  },
  {
    type: 'theory',
    title: 'ArrayStack vs LinkedStack - Performance and Trade-offs ⚖️',
    text: 'Both implementations satisfy the exact same Stack ADT, but they differ in subtle, practically important ways. Choosing between them is a real, common decision in systems programming and interviews alike.\n\n                       ARRAYSTACK                       LINKEDSTACK\n  push()               O(1) amortized                    O(1) exact, every time\n  pop()                O(1)                                 O(1)\n  peek()               O(1)                                 O(1)\n  Memory layout        contiguous - cache-friendly           scattered - one extra pointer per item\n  Resizing             occasional internal array growth      never needed - nodes allocated as needed\n  Worst-case push      O(n) on the rare resize                always O(1), no exceptions\n\nWhy "O(1) amortized" vs "O(1) exact" matters in practice:\n  ArrayStack\'s push is usually instant, but OCCASIONALLY (when the underlying array must grow)\n  a single push takes longer, copying every existing element into a bigger buffer. Across many\n  pushes, the AVERAGE cost is still O(1) - but any ONE specific call could be the expensive one.\n  LinkedStack never has this hiccup: every single push allocates exactly one new node, always\n  the same small constant amount of work, with zero risk of an occasional expensive operation.\n\nWhen this distinction actually matters:\n  Real-time systems (games, audio processing) sometimes prefer LinkedStack\'s perfectly uniform\n  per-operation cost over ArrayStack\'s usually-faster-but-occasionally-slower behaviour, because\n  a single unexpected O(n) resize at the wrong moment can cause a visible stutter or audio glitch.\n  For nearly all everyday application code, ArrayStack\'s better cache locality and lower memory\n  overhead per item make it the more practical default choice.',
    bullets: [
      '⚖️ Both satisfy the same Stack ADT - the difference is purely about PERFORMANCE characteristics',
      '📦 ArrayStack: better cache locality, lower memory per item, but occasional O(n) resize cost',
      '🔗 LinkedStack: perfectly uniform O(1) every single push, no resize hiccups, but extra pointer overhead',
      '🎮 Real-time systems (games, audio) sometimes prefer LinkedStack\'s predictability over ArrayStack\'s average speed',
    ],
    tip: 'This exact ArrayStack-vs-LinkedStack trade-off - amortized-but-occasionally-spiky vs uniformly-slower-but-predictable - recurs throughout computer science any time a dynamic array competes with a linked structure. Big-O notation alone (which both implementations satisfy identically here: O(1) for every Stack operation) does not capture EVERYTHING you might care about in a real system. Worst-case latency, predictability, and memory overhead are all real engineering concerns that two structures with identical asymptotic complexity can still differ on dramatically.',
  },
  {
    type: 'theory',
    title: 'Application 1 - The Function Call Stack & Recursion 🧠',
    text: 'Every running program maintains an actual, real stack - the CALL STACK - that is fundamental to how function calls and recursion work. This is arguably the single most important real-world application of the entire Stack ADT.\n\nWhat gets pushed onto the call stack:\n  Every time a function is CALLED, a new "stack frame" is PUSHED, containing: that function\'s\n  local variables, its parameters, and the RETURN ADDRESS (where to resume execution once this\n  function finishes). When the function RETURNS, its frame is POPPED, and execution resumes\n  exactly where the caller left off - reading the return address from that popped frame.\n\nTracing recursion through the call stack:\n  function factorial(n) {\n      if (n <= 1) return 1;\n      return n * factorial(n - 1);\n  }\n  factorial(4);\n\n  PUSH factorial(4)                     // waiting on factorial(3)\n    PUSH factorial(3)                   // waiting on factorial(2)\n      PUSH factorial(2)                 // waiting on factorial(1)\n        PUSH factorial(1)               // base case - returns 1 immediately\n        POP  factorial(1) → 1\n      POP  factorial(2) → 2 * 1 = 2\n    POP  factorial(3) → 3 * 2 = 6\n  POP  factorial(4) → 4 * 6 = 24\n  // FOUR frames were pushed, in order 4,3,2,1 - then popped in the EXACT REVERSE order 1,2,3,4.\n  // That reversal IS the LIFO property, made visible through ordinary function calls.\n\nStack Overflow - when the call stack runs out of room:\n  function recurseForever(n) { return recurseForever(n + 1); }   // no base case!\n  recurseForever(0);\n  // RangeError: Maximum call stack size exceeded\n  // Each call PUSHES a new frame, but NONE are ever popped (no base case is ever reached) -\n  // the call stack grows without bound until it physically runs out of allocated memory.\n\nWhy understanding this matters beyond trivia:\n  Every recursive function you have ever written or will write is managed by EXACTLY this\n  mechanism. "Recursion depth" limits, stack overflow errors, and the entire reason tail-call\n  optimization exists in some languages all trace directly back to this one real stack.',
    bullets: [
      '🧠 The call stack: every function call PUSHES a stack frame (locals, params, return address)',
      '↩️ Returning POPS that frame - execution resumes via the popped frame\'s return address',
      '🔁 Recursive calls push frames in order n, n-1, n-2, ...; they pop in the EXACT REVERSE order - LIFO made visible',
      '💥 Stack Overflow: pushing frames faster than popping (e.g. no base case) exhausts the call stack - RangeError',
    ],
    tip: 'Understanding the call stack concretely demystifies a question many learners have about recursion: "where do all those intermediate values actually live while waiting for deeper calls to finish?" The answer is simply: in their own stack frame, sitting on the call stack, exactly like any other pushed item - factorial(4) is genuinely PAUSED, with its n = 4 and pending 4 * ... multiplication preserved in its frame, while factorial(3), factorial(2), and factorial(1) execute on top of it. Once you can picture this physically, "the call stack" stops being an abstract phrase and becomes a literal, visualizable stack - the very structure this whole lesson is about.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'When a JavaScript program pushes more stack frames than the call stack has room for - typically from recursion with no base case - the runtime throws a __________.',
    codeParts: ['// Recursion with no base case pushes frames forever - and eventually throws a __________:\n\nfunction recurseForever(n) {\n    return recurseForever(n + 1);   // no base case - never POPS, only ever PUSHES\n}\n\nrecurseForever(0);\n// Uncaught ', ': Maximum call stack size exceeded\n\n// Compare to a CORRECT recursive function with a base case:\nfunction factorial(n) {\n    if (n <= 1) return 1;   // base case - this branch POPS instead of pushing again\n    return n * factorial(n - 1);\n}\nfactorial(5);   // 120 - every push is eventually matched by a pop, so the stack never overflows'],
    answer: 'RangeError',
    tiles: ['RangeError', 'StackOverflow', 'Overflow', 'TypeError'],
  },
  {
    type: 'theory',
    title: 'Application 2 - Balanced Parentheses and Bracket Matching ✅',
    text: 'Checking whether brackets, parentheses, and braces in a piece of code (or any text) are correctly balanced and nested is one of the most classic stack applications - and the algorithm is short enough to fully understand in one slide.\n\nThe algorithm:\n  function isBalanced(text) {\n      const stack = [];\n      const pairs = { ")": "(", "]": "[", "}": "{" };\n\n      for (const char of text) {\n          if (char === "(" || char === "[" || char === "{") {\n              stack.push(char);                          // OPENING bracket - remember it\n          } else if (char === ")" || char === "]" || char === "}") {\n              if (stack.pop() !== pairs[char]) return false;    // CLOSING bracket - must match the top\n          }\n      }\n      return stack.length === 0;    // leftover OPENING brackets with no match = also invalid\n  }\n\n  isBalanced("({[]})");     // true\n  isBalanced("([)]");       // false - "]" closes, but the top of the stack is "(", not "["\n  isBalanced("(()");        // false - one "(" is left over with nothing to close it\n\nWalking through "({[]})" step by step:\n  char: (    push "("           stack: [(]\n  char: {    push "{"           stack: [(, {]\n  char: [    push "["           stack: [(, {, []\n  char: ]    pop "[" - matches!     stack: [(, {]\n  char: }    pop "{" - matches!     stack: [(]\n  char: )    pop "(" - matches!     stack: []\n  end of string, stack is EMPTY → balanced ✅\n\nWhy a stack - and not, say, a simple counter - is the right tool here:\n  A counter could check that the TOTAL number of opening and closing brackets match, but it\n  cannot verify the NESTING is correct (it would wrongly accept "([)]" as long as counts match).\n  A stack inherently remembers WHICH bracket type is waiting to be closed, IN ORDER - exactly\n  the information needed to verify both the count AND the nesting structure simultaneously.',
    bullets: [
      '✅ Push every OPENING bracket; on a CLOSING bracket, pop and verify it matches the expected pair',
      '🔍 "([)]" correctly fails: "]" tries to close, but the stack\'s top is "(" - a nesting violation',
      '📭 Checking the stack is EMPTY at the end catches leftover, never-closed opening brackets too',
      '🧮 A simple counter cannot detect bad NESTING - only a stack tracks WHICH bracket is waiting, in order',
    ],
    tip: 'Balanced-bracket checking is not just a textbook exercise - it is literally what powers the red squiggly underline your code editor shows when you have a mismatched parenthesis, and it is one of the very first steps inside almost every real compiler or parser (tokenizing and validating bracket structure before any deeper syntax analysis can even begin). The same core technique - push on "open," pop-and-verify on "close" - generalizes directly to validating nested HTML/XML tags, nested JSON structures, and any other system where things must open and close in a strict, LIFO-respecting order.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'In the bracket-matching algorithm, every OPENING bracket is __________ed onto the stack; every CLOSING bracket pops the stack and checks the popped value matches the expected pair.',
    codeParts: ['// Every OPENING bracket is __________ed onto the stack:\n\nfunction isBalanced(text) {\n    const stack = [];\n    const pairs = { ")": "(", "]": "[", "}": "{" };\n\n    for (const char of text) {\n        if (char === "(" || char === "[" || char === "{") {\n            stack.', '(char);                       // remember this opening bracket\n        } else if (char === ")" || char === "]" || char === "}") {\n            if (stack.pop() !== pairs[char]) return false;\n        }\n    }\n    return stack.length === 0;\n}\n\nisBalanced("({[]})");   // true - every opening bracket that got ', 'ed was later correctly popped'],
    answer: 'push',
    tiles: ['push', 'pop', 'add', 'insert'],
  },
  {
    type: 'theory',
    title: 'Application 3 - Expression Evaluation and Iterative DFS 🔄',
    text: 'Two more classic stack applications round out the picture: evaluating mathematical expressions written in postfix (Reverse Polish) notation, and replacing recursive Depth-First Search with an explicit, iterative stack.\n\nEvaluating Reverse Polish Notation (RPN) - no parentheses needed, ever:\n  Infix:    (3 + 4) * 2           →  written normally, needs parentheses to fix precedence\n  Postfix:  3 4 + 2 *             →  the SAME calculation - operators come AFTER their operands\n\n  function evalRPN(tokens) {\n      const stack = [];\n      for (const token of tokens) {\n          if (!isNaN(token)) {\n              stack.push(Number(token));          // a number - just push it\n          } else {\n              const b = stack.pop();                // pop the TWO most recent operands\n              const a = stack.pop();\n              const result = { "+": a + b, "-": a - b, "*": a * b, "/": a / b }[token];\n              stack.push(result);                    // push the result back as a new operand\n          }\n      }\n      return stack.pop();    // exactly one value should remain - the final answer\n  }\n  evalRPN(["3", "4", "+", "2", "*"]);    // 14   - calculator/compiler logic, built on a stack\n\nIterative Depth-First Search (DFS) - recursion made explicit:\n  Recursive DFS secretly USES the call stack to remember "which nodes to come back to." An\n  iterative version makes that stack explicit and visible:\n\n  function dfsIterative(startNode) {\n      const stack = [startNode];\n      const visited = new Set();\n      while (stack.length > 0) {\n          const node = stack.pop();                  // visit the MOST RECENTLY discovered node\n          if (visited.has(node)) continue;\n          visited.add(node);\n          console.log(node.value);\n          for (const neighbor of node.neighbors) stack.push(neighbor);    // queue up for later\n      }\n  }\n  // Popping the MOST recently pushed neighbor is exactly what makes this DEPTH-first (it dives\n  // down one path as far as possible) rather than BREADTH-first (which would use a Queue instead).',
    bullets: [
      '🧮 RPN/postfix evaluation: numbers get pushed; operators pop 2 operands, compute, push the result back',
      '🔢 evalRPN(["3","4","+","2","*"]) → 14 - exactly the calculation (3+4)*2, with zero parentheses needed',
      '🌳 Iterative DFS: an explicit stack replaces the call stack a RECURSIVE DFS would otherwise use implicitly',
      '⬇️ Popping the MOST recently pushed node is what makes DFS dive deep first, rather than spread breadth-first',
    ],
    tip: 'The connection between recursive DFS and the call stack is worth sitting with: when you write a "recursive" depth-first search, you are not avoiding a stack - you are simply letting the LANGUAGE\'s own call stack do the bookkeeping for you, implicitly, instead of managing an explicit array yourself. Rewriting it iteratively with your own stack array does not change the underlying algorithm at all - it just makes the exact same LIFO bookkeeping fully visible and under your control, which becomes valuable when recursion depth might exceed what the call stack can safely hold for very large inputs.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'When the RPN evaluator encounters an operator like + or *, it pops __________ operands off the stack, applies the operator to them, and pushes the single result back.',
    codeParts: ['// An operator always pops __________ operands - never more, never fewer:\n\nfunction evalRPN(tokens) {\n    const stack = [];\n    for (const token of tokens) {\n        if (!isNaN(token)) {\n            stack.push(Number(token));\n        } else {\n            const b = stack.pop();   // ', 'nd operand popped\n            const a = stack.pop();   // 1st operand popped - ', ' total pops per operator\n            stack.push({ "+": a + b, "-": a - b, "*": a * b, "/": a / b }[token]);\n        }\n    }\n    return stack.pop();\n}\n\nevalRPN(["3", "4", "+"]);   // pops ', ' values (3 and 4), pushes 1 result (7)'],
    answer: '2',
    tiles: ['2', '1', '3', 'all'],
  },
  {
    type: 'theory',
    title: 'Monotonic Stacks - A Powerful Pattern for Harder Problems 📈',
    text: 'A monotonic stack is an ordinary stack used in a disciplined way: elements are only ever pushed if they maintain a strictly increasing (or strictly decreasing) order from bottom to top - anything that would break that order gets popped off first. This simple discipline solves a whole family of "find the next/previous bigger/smaller thing" problems in linear time.\n\nThe "Next Greater Element" problem:\n  Given an array, for each element find the FIRST element to its right that is LARGER. A brute\n  force solution checks every pair - O(n²). A monotonic stack solves it in O(n).\n\n  function nextGreaterElements(nums) {\n      const result = new Array(nums.length).fill(-1);\n      const stack = [];    // holds INDICES, kept in decreasing-value order from bottom to top\n\n      for (let i = 0; i < nums.length; i++) {\n          // Pop every index whose value is SMALLER than the current number -\n          // the current number IS their "next greater element":\n          while (stack.length > 0 && nums[stack[stack.length - 1]] < nums[i]) {\n              const idx = stack.pop();\n              result[idx] = nums[i];\n          }\n          stack.push(i);    // this index might be the answer for something later - remember it\n      }\n      return result;\n  }\n  nextGreaterElements([2, 1, 2, 4, 3]);    // [4, 2, 4, -1, -1]\n\nWhy this is O(n) overall, even with a while loop nested inside a for loop:\n  It LOOKS like it could be O(n²) - a loop inside a loop - but each index is pushed onto the\n  stack EXACTLY ONCE and popped AT MOST ONCE, ever. Across the ENTIRE run of the algorithm,\n  the total number of pushes and pops is at most 2n - so the total work is O(n), not O(n²).\n  This "amortized" accounting - bounding the TOTAL work across all iterations, not per-iteration\n  - is exactly the same kind of reasoning used to analyze dynamic array resizing.\n\nOther classic problems this exact pattern solves:\n  "Daily Temperatures" (days until a warmer day), "Largest Rectangle in Histogram", "Trapping\n  Rain Water" - all share the same underlying shape: maintain a monotonic stack, and resolve\n  (pop) entries the moment a new element proves something about them.',
    bullets: [
      '📈 Monotonic stack: only push elements that keep the stack strictly increasing (or decreasing)',
      '🔍 "Next Greater Element": pop everything smaller than the current value - the current value IS their answer',
      '⏱️ O(n) overall - each index is pushed once and popped at most once, despite the nested-looking loops',
      '🧩 Same pattern powers: Daily Temperatures, Largest Rectangle in Histogram, Trapping Rain Water',
    ],
    tip: 'Monotonic stacks are one of the highest-leverage patterns to recognize in technical interviews specifically because the "this looks like it should be O(n²)" instinct is so common - and wrong. The key realization that unlocks this entire family of problems is: ask yourself "how many times can any single element be pushed, and how many times can it be popped, across the WHOLE algorithm?" If the answer to both is "at most once," the total work is linear, no matter how the loops are nested in the code. This amortized "total work across the whole run" thinking is one of the most transferable analytical skills in this entire course.',
  },
  {
    type: 'theory',
    title: 'More Real-World Stacks - Browsers, Backtracking, and Compilers 🌍',
    text: 'Beyond call stacks, bracket matching, and expression evaluation, stacks quietly power several more systems you interact with constantly.\n\nBrowser back/forward navigation - TWO stacks working together:\n  Visiting page A, then B, then C builds a "back stack": [A, B] with C as the current page.\n  Clicking BACK pops C off the back stack and pushes it onto a "forward stack," making B current.\n  Clicking FORWARD does the exact reverse - pop from forward, push onto back.\n  Navigating to a BRAND NEW page D from B clears the entire forward stack - the old "future"\n  (C) is no longer reachable, exactly like a fresh action clearing the redo stack in an editor.\n\nBacktracking algorithms - remembering "where to go back to":\n  Maze-solving, N-Queens, and Sudoku solvers all explore one choice, and if it leads to a dead\n  end, need to "back up" to the most recent decision point and try a different option instead.\n  Whether implemented with explicit recursion (using the language\'s call stack) or an explicit\n  stack array, the underlying need is identical: remember choice points in LIFO order, so\n  backing up always returns to the MOST RECENT unexplored option first.\n\nCompilers and parsers - stacks everywhere under the hood:\n  • Tokenizing/parsing source code uses a stack to track nested scopes, brackets, and expressions\n  • Converting infix expressions (3 + 4 * 2) to postfix uses the classic Shunting Yard algorithm\n    - which is, itself, built entirely around an operator stack\n  • Some virtual machines (including parts of how JavaScript engines execute bytecode) use an\n    explicit operand stack internally to evaluate expressions, conceptually similar to the RPN\n    evaluator from the previous slide\n\nThe common thread across every example in this lesson:\n  Anywhere "undo the most recent thing first" or "come back to the most recent unfinished\n  choice" describes the correct behaviour, a stack - explicit or implicit - is almost always\n  the structure actually doing the work underneath.',
    bullets: [
      '⬅️➡️ Browser navigation: TWO stacks (back/forward); a new navigation from mid-history clears the forward stack',
      '🧩 Backtracking (mazes, N-Queens, Sudoku): back up to the MOST RECENT choice point first - LIFO, via recursion or an explicit stack',
      '⚙️ Compilers/parsers: nested scope/bracket tracking, infix-to-postfix conversion (Shunting Yard) - all stack-based',
      '🧵 The common thread: "undo/return to the most recent thing first" is, structurally, always a stack',
    ],
    tip: 'The browser back/forward mechanic is a great example of how the SAME real-world feature can be modeled with different data structures depending on which property you care about most. Modeling it as a doubly linked list emphasizes "this is a single, navigable timeline I can walk forward and backward through." Modeling it as two separate stacks, as shown here, emphasizes the LIFO "most recent forward history gets discarded the instant you branch off in a new direction" behaviour that real browsers actually implement. Neither model is "more correct" in the abstract - choosing a data structure is also about choosing which property of a problem you want to make most obvious in your code.',
  },
  {
    type: 'theory',
    title: 'Choosing a Stack - A Quick Decision Guide 🤔',
    text: 'With every application now covered, here is a practical checklist for recognizing when a problem is secretly asking for a stack.\n\nReach for a stack when you notice ANY of these signals in a problem:\n  ✅ The phrase "undo," "back up," "backtrack," or "most recent" appears in the requirements\n  ✅ You need to verify NESTED or PAIRED structure (brackets, tags, nested function calls)\n  ✅ You are converting recursion into an iterative algorithm (the call stack becomes explicit)\n  ✅ An expression needs to be evaluated respecting operator precedence/order (RPN, calculators)\n  ✅ You need "the next thing that is bigger/smaller than the current one" - a monotonic stack\n\nDo NOT reach for a stack when:\n  ❌ You need to process items in the ORDER they arrived (first in, first out) - that is a QUEUE,\n     covered in the very next lesson - the natural "opposite" structure to everything here\n  ❌ You need fast access by INDEX/position - an array or a Map is the right tool\n  ❌ You need fast membership testing ("is X in here?") - a Set or hash table fits better\n\nThe one-line summary:\n  A stack is the right tool exactly when "the most recently added thing" is also "the thing that\n  matters most right now" - undoing it, closing it, returning from it, or comparing against it.\n  Whenever a problem\'s natural order of resolution runs in REVERSE of its order of arrival,\n  that reversal is the unmistakable signature of a stack.',
    bullets: [
      '✅ Reach for a stack: undo/backtrack language, nested/paired structure checks, recursion-to-iteration, expression evaluation',
      '✅ Also a stack: "next bigger/smaller than current" problems - the monotonic stack pattern',
      '❌ Not a stack: first-arrived-first-processed needs (a Queue, next lesson), index access (Array), membership tests (Set)',
      '🎯 The signature: when resolution order runs in REVERSE of arrival order, that reversal IS a stack',
    ],
    tip: 'This decision guide sets up a useful contrast for the very next lesson on Queues: a stack and a queue support the EXACT SAME four-operation shape (add one end, remove one end, peek, isEmpty) - the entire difference between them is WHICH end removal happens from. A stack removes from the SAME end you add to (LIFO); a queue removes from the OPPOSITE end (FIFO). Keeping this side-by-side contrast in mind - same shape of operations, opposite removal end, opposite real-world use cases - will make the Queue lesson feel like a small, well-motivated variation on everything you have just learned, rather than an entirely new topic.',
  },
  {
    type: 'complete',
    title: 'Lesson Complete! 🎉',
    text: 'Fantastic - you\'ve mastered Stacks and their Applications at full depth!\n\n✅ What is a stack - LIFO: Last In, First Out; access restricted to ONE end (the top); push/pop/peek/isEmpty - all O(1) by design\n✅ The Stack ADT - defined by operations and contracts, not implementation; core axiom: push(x) immediately followed by pop() returns x; pop()/peek() on empty should THROW, not silently return null\n✅ ArrayStack - wraps a plain array, using the END (never the front) as the top; push()→array.push(), pop()→array.pop(), both O(1); shift()/unshift() would secretly make it O(n)\n✅ pop - the JS array method (and Stack ADT operation) that removes and returns the LAST element; the literal building block of ArrayStack.pop()\n✅ LinkedStack - built on a singly linked list, using the HEAD (never the tail) as the top; push/pop both O(1) by rewiring exactly one pointer\n✅ head - the only end of a singly linked list with O(1) removal; the reason LinkedStack must treat it as the stack\'s top\n✅ ArrayStack vs LinkedStack - both satisfy the same ADT; ArrayStack: cache-friendly, occasional O(n) resize; LinkedStack: uniform O(1) every time, extra pointer overhead\n✅ The call stack - every function call PUSHES a stack frame (locals, params, return address); returning POPS it; recursive calls push in order n,n-1,...,1 and pop in exact reverse - LIFO made visible\n✅ RangeError - thrown when recursion with no base case pushes frames forever and the call stack overflows ("Maximum call stack size exceeded")\n✅ Balanced parentheses/brackets - push every opening bracket; on a closing bracket, pop and verify the match; checking the stack is empty at the end catches leftover unclosed brackets\n✅ push - the action taken for every opening bracket in the bracket-matching algorithm; the literal word used to remember "this needs to be closed later"\n✅ RPN/postfix expression evaluation - numbers get pushed; an operator pops exactly 2 operands, computes, and pushes the single result back - no parentheses ever needed\n✅ 2 - the exact number of operands every binary operator pops off the stack during RPN evaluation\n✅ Iterative DFS - an explicit stack replaces the call stack a recursive DFS implicitly uses; popping the most recent neighbor is what makes the search go DEEP rather than BROAD\n✅ Monotonic stacks - maintain strictly increasing/decreasing order; solve "Next Greater Element," Daily Temperatures, Largest Rectangle in Histogram in O(n) - each element pushed once, popped at most once\n✅ Real-world stacks - browser back/forward (two stacks, forward cleared on new navigation), backtracking (mazes, N-Queens), compilers/parsers (Shunting Yard, nested scope tracking)\n✅ Choosing a stack - the signature: resolution order runs in REVERSE of arrival order; contrast with Queues (FIFO, same-shape operations, opposite removal end) - the very next lesson',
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

export default function DSStacksLessonPage() {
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
