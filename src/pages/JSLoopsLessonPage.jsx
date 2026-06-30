import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

const MAX_HEARTS = 5;

const SLIDES = [
  {
    type: 'theory',
    title: 'What Is Iteration? The Core Concept 🔄',
    text: 'Iteration means repeating a set of instructions, moving through a collection item by item, or running code until a condition is met. It is one of the most fundamental ideas in all of programming.\n\nWhy loops exist:\n  Without loops, processing 1,000 items requires 1,000 lines of code.\n  With a loop, 3 lines process any number of items.\n  Loops are how programs handle collections, time, and repetition efficiently.\n\nThe three loop categories in JavaScript:\n  1. Count-based - run a fixed number of times\n     for (let i = 0; i < n; i++) { ... }\n\n  2. Condition-based - run until a condition becomes false\n     while (condition) { ... }\n     do { ... } while (condition);\n\n  3. Collection-based - visit each item in a collection\n     for...of, for...in, forEach, map, filter, reduce\n\nThe iterator protocol:\n  Any object can be made iterable by implementing Symbol.iterator.\n  Built-in iterables: Array, String, Map, Set, arguments, NodeList, generators.\n  for...of works on any iterable - the loop itself does not care about\n  the underlying data structure, only that it follows the iterator protocol.\n\nDeclarative vs imperative loops:\n  // Imperative - HOW to loop:\n  const doubled = [];\n  for (let i = 0; i < nums.length; i++) {\n      doubled.push(nums[i] * 2);\n  }\n\n  // Declarative - WHAT you want:\n  const doubled = nums.map(n => n * 2);\n  // Clearer intent, no index management, no mutation',
    bullets: [
      '🔢 Count-based: for - exact number of iterations known upfront',
      '❓ Condition-based: while/do-while - run until something becomes false',
      '📦 Collection-based: for...of, map, filter - visit each item in a sequence',
      '📋 Declarative beats imperative: map/filter/reduce express WHAT, not HOW',
    ],
    tip: 'The shift from imperative loops (for with index) to declarative methods (map/filter/reduce) is one of the most important style evolutions in modern JavaScript. Declarative code is shorter, communicates intent, is easier to chain, and eliminates an entire class of off-by-one bugs. But imperative loops still have their place: when you need early exit (no map with break), when performance is critical, or when the logic is too complex to fit cleanly in a callback.',
  },
  {
    type: 'theory',
    title: 'The for Loop - Complete Syntax and All Parts 🔢',
    text: 'The for loop is the most versatile loop in JavaScript. Its three-clause structure gives you full control over initialization, condition, and update.\n\nFull syntax:\n  for (initialization; condition; update) {\n      // loop body\n  }\n\nHow it executes:\n  1. Run initialization ONCE before any iteration\n  2. Evaluate condition - if false, exit loop immediately\n  3. Run loop body\n  4. Run update expression\n  5. Go to step 2\n\nStandard counting loop:\n  for (let i = 0; i < 5; i++) {\n      console.log(i);   // 0, 1, 2, 3, 4\n  }\n  // i is block-scoped to the for statement - not accessible outside\n\nCount down:\n  for (let i = 10; i > 0; i--) {\n      console.log(i);   // 10, 9, 8 ... 1\n  }\n\nStep by more than 1:\n  for (let i = 0; i <= 100; i += 10) {\n      console.log(i);   // 0, 10, 20, ... 100\n  }\n\nMultiple variables:\n  for (let i = 0, j = 10; i < j; i++, j--) {\n      console.log(i, j);  // 0 10, 1 9, 2 8, 3 7, 4 6\n  }  // stops when i === j (both reach 5)\n\nIterating arrays by index:\n  const fruits = ["apple", "banana", "cherry"];\n  for (let i = 0; i < fruits.length; i++) {\n      console.log(i, fruits[i]);  // 0 apple, 1 banana, 2 cherry\n  }\n\nReverse array iteration:\n  for (let i = fruits.length - 1; i >= 0; i--) {\n      console.log(fruits[i]);  // cherry, banana, apple\n  }',
    bullets: [
      '🔁 Three clauses: initialization (once), condition (each iteration), update (after body)',
      '📦 let i is block-scoped to the for - not accessible outside the loop',
      '🔢 i += 10: step by any amount; i-- to count down',
      '🔢 Multiple vars: for (let i=0, j=10; i<j; i++, j--) - comma operator in update',
    ],
    tip: 'Cache the array length in performance-critical loops: const len = arr.length; for (let i = 0; i < len; i++) - avoids re-reading arr.length every iteration (a property lookup). For most cases this optimization is negligible, but for very tight loops processing millions of items it can matter. Modern JS engines often optimize this automatically, so profile before optimizing. More importantly: using for...of instead of index-based for is cleaner and avoids off-by-one bugs entirely when you don\'t need the index.',
  },
  {
    type: 'theory',
    title: 'for Loop Variations and Nested Loops 🔄',
    text: 'The three clauses of a for loop are all optional. Understanding the variations lets you handle every iteration scenario.\n\nOmitting parts - any or all clauses can be empty:\n  let i = 0;\n  for (; i < 5; i++) { ... }       // no initialization (i already declared)\n  for (let i = 0; ; i++) { ... }   // no condition - INFINITE LOOP (use break!)\n  for (let i = 0; i < 5; ) {       // no update (must update inside body)\n      console.log(i);\n      i++;\n  }\n  for (;;) { ... }                 // infinite loop - all clauses omitted\n\nInfinite loop with break:\n  let attempts = 0;\n  for (;;) {\n      const result = tryOperation();\n      if (result.success) break;    // exit when done\n      if (++attempts >= 3) break;   // exit after max retries\n  }\n\nNested for loops - O(n²) complexity:\n  // Multiplication table:\n  for (let i = 1; i <= 3; i++) {\n      for (let j = 1; j <= 3; j++) {\n          process.stdout.write(`${i * j}\\t`);\n      }\n      console.log();\n  }\n  // Output:\n  // 1  2  3\n  // 2  4  6\n  // 3  6  9\n\n  // Nested array processing (matrix):\n  const matrix = [[1,2,3],[4,5,6],[7,8,9]];\n  for (let row = 0; row < matrix.length; row++) {\n      for (let col = 0; col < matrix[row].length; col++) {\n          console.log(`[${row}][${col}] = ${matrix[row][col]}`);\n      }\n  }\n\nOff-by-one errors - the #1 loop bug:\n  // Fencepost problem:\n  for (let i = 0; i <= arr.length; i++)  // BUG: i=arr.length accesses undefined!\n  for (let i = 0; i < arr.length; i++)   // CORRECT: 0 to length-1\n  for (let i = 1; i <= arr.length; i++)  // 1-indexed access: arr[i-1]',
    bullets: [
      '♾️  for(;;): infinite loop - all clauses omitted; requires break to exit',
      '🔢 Nested loops: O(n²) - outer × inner iterations; use sparingly for large data',
      '⚠️  Off-by-one: i <= arr.length goes one past the end - always use i < arr.length',
      '🧩 No update clause: update manually inside body - useful for variable-step loops',
    ],
    tip: 'Off-by-one errors are so common they have their own term: OBOE (Off-By-One Error). The classic question: "should my condition be < or <=?" Rule of thumb: for 0-indexed arrays, use i < arr.length (0 through length-1). For 1-indexed counts, use i <= count. A quick mental test: "does the loop body run when i equals the boundary value?" If arr.length is the boundary, running at i=arr.length accesses arr[arr.length] which is undefined - one past the end.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'A standard for loop that iterates over an array from first to last element uses the condition i < arr.__________. Using <= would access one past the end of the array.',
    codeParts: ['const colors = ["red", "green", "blue"];\n// colors.length = 3, valid indices: 0, 1, 2\n\nfor (let i = 0; i < colors.', '; i++) {\n    console.log(i, colors[i]);\n}\n// 0 "red"\n// 1 "green"\n// 2 "blue"\n\n// With i <= colors.length would also run at i=3:\n// colors[3] === undefined  ← off-by-one bug!\n\n// Cache for performance in tight loops:\nconst len = colors.', ';\nfor (let i = 0; i < len; i++) { /* ... */ }'],
    answer: 'length',
    tiles: ['length', 'size', 'count', 'last'],
  },
  {
    type: 'theory',
    title: 'The while Loop - Condition-First Iteration ⏳',
    text: 'The while loop is simpler than for - it just has a condition. It is best when the number of iterations is not known in advance.\n\nSyntax:\n  while (condition) {\n      // body - runs as long as condition is truthy\n  }\n  // condition is checked BEFORE each iteration\n  // if false initially, body never runs\n\nWhen while beats for:\n  • Number of iterations is not known upfront\n  • Reading input until end-of-file\n  • Processing a queue until empty\n  • Retrying an operation until success\n  • Game loop: run until player quits\n\nBasic example:\n  let n = 1;\n  while (n < 1000) {\n      n *= 2;\n  }\n  console.log(n);  // 1024 - first power of 2 >= 1000\n\nProcessing until empty:\n  const queue = [1, 2, 3, 4, 5];\n  while (queue.length > 0) {\n      const item = queue.shift();  // removes first element\n      process(item);\n  }\n\nReading with termination condition:\n  let line;\n  while ((line = readNextLine()) !== null) {\n      parseLine(line);\n  }\n  // Assignment inside condition - idiomatic for this pattern\n\nCommon while loop bugs:\n  // Bug 1: forgetting to update the variable:\n  let i = 0;\n  while (i < 5) {\n      console.log(i);\n      // Missing i++ → infinite loop!\n  }\n\n  // Bug 2: condition never becomes false:\n  while (arr.length > 0) {\n      process(arr[0]);   // never removes from arr - infinite!\n      // Fix: arr.shift() or arr.pop() inside the loop\n  }\n\nSafety valve - max iterations:\n  let iterations = 0;\n  while (condition && iterations < 10_000) {\n      doWork();\n      iterations++;\n  }\n  if (iterations >= 10_000) console.warn("Safety limit hit!");',
    bullets: [
      '⏳ while(condition): checks BEFORE running - body may never run if condition is false',
      '✅ Best for: unknown iteration count, queues, retry loops, game loops',
      '⚠️  Must update: forgetting to change the condition variable → infinite loop',
      '🛡️  Safety valve: cap iterations with a counter to prevent runaway loops',
    ],
    tip: 'A while loop is just a for loop with the initialization and update moved out: for (init; cond; update) is exactly equivalent to init; while(cond) { body; update; }. So why have both? Clarity. When you see for(let i=0; i<n; i++), the iteration structure is immediately visible in one line. When you see while(queue.length), it tells you "this depends on an external condition changing" - the update happens inside the body in a less predictable way. Choose the form that best communicates your intent.',
  },
  {
    type: 'theory',
    title: 'The do...while Loop - Execute At Least Once 🔁',
    text: 'The do...while loop is like while but the condition is checked AFTER the body. The body always runs at least once.\n\nSyntax:\n  do {\n      // body - runs at least once, then repeats if condition is truthy\n  } while (condition);\n  // Note the semicolon at the end - required!\n\nwhile vs do...while:\n  let x = 100;\n  while (x < 10) {\n      console.log(x);  // never runs - x is already 100\n  }\n\n  do {\n      console.log(x);  // runs ONCE even though x >= 10\n  } while (x < 10);\n\nPerfect use cases:\n  1. Input validation - always ask once, then repeat if invalid:\n     let age;\n     do {\n         age = Number(prompt("Enter your age (must be 0-150):"));\n     } while (isNaN(age) || age < 0 || age > 150);\n     // Asks at least once, keeps asking until valid\n\n  2. Menu driven programs:\n     let choice;\n     do {\n         displayMenu();\n         choice = getUserChoice();\n         handleChoice(choice);\n     } while (choice !== "quit");\n\n  3. Game round:\n     do {\n         playRound();\n         updateScore();\n     } while (playerWantsAnotherRound());\n\n  4. Retry with backoff:\n     let success = false;\n     let attempt = 0;\n     do {\n         success = tryOperation();\n         attempt++;\n         if (!success) wait(attempt * 1000);  // backoff\n     } while (!success && attempt < 3);\n\nHow rarely it appears:\n  do...while is the least used loop in JavaScript. For browser/server code,\n  input comes from events not blocking prompts, so the "ask at least once"\n  pattern rarely applies. You will see it mainly in algorithm implementations\n  and legacy interactive console programs.',
    bullets: [
      '🔁 do...while: body runs FIRST, condition checked AFTER - always executes at least once',
      '📝 Required semicolon: } while (condition); - the only loop with a trailing semicolon',
      '🎯 Best for: input validation, menu loops, retry logic - "do then check" flow',
      '📊 Least common: event-driven JS rarely needs "run at least once" semantics',
    ],
    tip: 'The do...while semicolon is easy to forget. In practice, many JavaScript developers go months without writing a do...while loop - event-driven browser code and async patterns have largely replaced the "blocking loop until valid input" use case. When you DO need it (retries, procedural scripts), it\'s very clean. A useful mental model: while says "WHILE this is true, keep doing" - do...while says "DO this, and WHILE this is true, do it again."',
  },
  {
    type: 'theory',
    title: 'The for...of Loop - Iterate Any Iterable 🌊',
    text: 'for...of is the modern loop for iterating over collections. It works on any iterable - arrays, strings, Maps, Sets, generators, and anything implementing Symbol.iterator.\n\nSyntax:\n  for (const item of iterable) {\n      // item = current value\n  }\n\nArrays - the most common use:\n  const fruits = ["apple", "banana", "cherry"];\n  for (const fruit of fruits) {\n      console.log(fruit);  // apple, banana, cherry\n  }\n  // No index management, no off-by-one risk\n\nWith index - use entries():\n  for (const [i, fruit] of fruits.entries()) {\n      console.log(i, fruit);  // 0 apple, 1 banana, 2 cherry\n  }\n  // Destructures [index, value] pair from entries()\n\nStrings - iterates Unicode code points:\n  for (const char of "hello") {\n      console.log(char);  // h, e, l, l, o\n  }\n  // Important: iterates code POINTS not code units\n  // Handles emoji correctly: for (const c of "hi👋") → h, i, 👋\n  // str[i] would split the emoji into two surrogate pairs!\n\nMap - iterates [key, value] pairs:\n  const scores = new Map([["Alice", 95], ["Bob", 87]]);\n  for (const [name, score] of scores) {\n      console.log(`${name}: ${score}`);\n  }\n\nSet - iterates unique values in insertion order:\n  const tags = new Set(["js", "css", "js", "html"]);\n  for (const tag of tags) {\n      console.log(tag);  // js, css, html  (no duplicate)\n  }\n\nOther iterables:\n  // arguments object (inside non-arrow functions)\n  // NodeList (document.querySelectorAll returns)\n  // TypedArrays (Int8Array, Float32Array, etc.)\n  // Generators (lazy sequences)\n  // Any object with [Symbol.iterator]()\n\nfor...of vs for - when to choose:\n  Use for...of: you want each VALUE, don\'t need the index\n  Use for(;;): you need the index, or need to iterate backwards, or step',
    bullets: [
      '🌊 for...of: works on ANY iterable - arrays, strings, Map, Set, generators',
      '📐 With index: for (const [i, val] of arr.entries()) - destructure [index, value]',
      '🔤 Strings: iterates Unicode code POINTS - handles emoji correctly unlike str[i]',
      '🗂️  Map: for (const [key, val] of map) - destructure entries directly',
    ],
    tip: 'for...of with strings is important for Unicode correctness. "hello👋".length is 7 (the emoji is 2 code units), but for...of yields 6 characters (5 ASCII + 1 emoji). Using str[i] in a for loop splits multi-code-unit characters into broken surrogates. The Array.from("hello👋") also correctly gives 6 elements. This matters when building character-by-character processing: password strength checks, text formatting, or language detection. Always prefer for...of over indexed loops when processing string characters.',
  },
  {
    type: 'theory',
    title: 'The for...in Loop - Enumerate Object Properties 🗝️',
    text: 'for...in iterates over the ENUMERABLE PROPERTY KEYS of an object - including inherited properties. It has important pitfalls to know.\n\nSyntax:\n  for (const key in object) {\n      // key = property name as string\n  }\n\nBasic object iteration:\n  const person = { name: "Alice", age: 30, role: "admin" };\n  for (const key in person) {\n      console.log(key, "=", person[key]);\n  }\n  // name = Alice\n  // age = 30\n  // role = admin\n\nPitfall 1 - iterates INHERITED properties too:\n  function Animal(name) { this.name = name; }\n  Animal.prototype.type = "animal";  // inherited\n\n  const cat = new Animal("Whiskers");\n  for (const key in cat) {\n      console.log(key);  // "name" AND "type" (inherited!)\n  }\n\n  // Fix: check if property is own:\n  for (const key in cat) {\n      if (Object.hasOwn(cat, key)) {  // own properties only\n          console.log(key, cat[key]);\n      }\n  }\n\nPitfall 2 - do NOT use for...in on arrays:\n  const arr = [10, 20, 30];\n  arr.customProp = "oops";\n  for (const i in arr) {\n      console.log(i);  // "0", "1", "2", "customProp" ← unexpected!\n  }\n  // Keys are strings, not numbers!\n  // Includes any custom properties added to the array\n  // Order is NOT guaranteed (spec) - though V8 preserves it in practice\n\nWhen for...in is appropriate:\n  // 1. Debugging - logging all properties:\n  for (const key in obj) console.log(key, ":", obj[key]);\n\n  // 2. Copying properties:\n  const copy = {};\n  for (const key in source) {\n      if (Object.hasOwn(source, key)) copy[key] = source[key];\n  }\n  // Better: const copy = { ...source } or Object.assign({}, source)\n\nModern alternatives to for...in:\n  Object.keys(obj)    // own enumerable keys array\n  Object.values(obj)  // own enumerable values array\n  Object.entries(obj) // own enumerable [key,value] pairs array\n  // All three only include OWN properties - no inherited noise',
    bullets: [
      '🗝️  for...in: iterates enumerable keys - own AND inherited from prototype chain',
      '🚫 Never use for...in on arrays - use for...of, forEach, or for(;;) instead',
      '🔒 Object.hasOwn(obj, key): filter to own-only inside for...in',
      '✅ Modern: Object.keys/values/entries() - own properties only, array result',
    ],
    tip: 'The reason for...in exists on arrays at all is historical - early JavaScript had no array-specific iteration. Today, for...in on arrays is universally considered a bug. It iterates string keys ("0","1","2"), includes non-index properties, and has no guaranteed order in the spec. Modern code should use for...of for value iteration, or Array.prototype methods (map/filter/forEach) for functional iteration. The only correct modern use for for...in is dynamic property enumeration on plain objects, and even then Object.entries() is often cleaner.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'Use for...__________ to iterate over the VALUES of an iterable like an array. Use for...in to iterate over the KEYS of an object. They look similar but serve completely different purposes.',
    codeParts: ['const colors = ["red", "green", "blue"];\n\n// for...of → gives you the VALUES:\nfor (const color ', ' colors) {\n    console.log(color);   // "red", "green", "blue"\n}\n\n// for...in → gives you the KEYS (indices as strings for arrays):\nfor (const index in colors) {\n    console.log(index);   // "0", "1", "2"  ← strings, not numbers!\n}\n\n// for...in on objects (correct use):\nconst obj = { a: 1, b: 2, c: 3 };\nfor (const key in obj) {\n    console.log(key, obj[key]);  // "a" 1, "b" 2, "c" 3\n}'],
    answer: 'of',
    tiles: ['of', 'in', 'from', 'each'],
  },
  {
    type: 'theory',
    title: 'break, continue, and Labeled Statements ⏭️',
    text: 'break and continue give you fine-grained control over loop execution. Labeled statements extend this to nested loops.\n\nbreak - exit the loop immediately:\n  // Exit on first match:\n  let found = -1;\n  for (let i = 0; i < arr.length; i++) {\n      if (arr[i] === target) {\n          found = i;\n          break;  // stop - no need to check the rest\n      }\n  }\n\n  // break in while:\n  while (true) {\n      const input = getInput();\n      if (input === "quit") break;\n      process(input);\n  }\n\ncontinue - skip to next iteration:\n  // Skip even numbers:\n  for (let i = 0; i < 10; i++) {\n      if (i % 2 === 0) continue;  // skip even\n      console.log(i);  // 1, 3, 5, 7, 9\n  }\n\n  // Skip invalid items:\n  for (const item of items) {\n      if (!item.isValid) continue;  // guard clause for loops\n      if (item.price < 0) continue;\n      processItem(item);\n  }\n\nLabeled statements - break/continue outer loops:\n  outer: for (let i = 0; i < 3; i++) {\n      for (let j = 0; j < 3; j++) {\n          if (i === 1 && j === 1) break outer;  // breaks the OUTER loop\n          console.log(i, j);\n      }\n  }\n  // Output: 0 0, 0 1, 0 2, 1 0 - stops at 1,1\n\n  // continue with label:\n  outer: for (let i = 0; i < 3; i++) {\n      for (let j = 0; j < 3; j++) {\n          if (j === 1) continue outer;  // skip rest of inner loop, next outer iter\n      }\n  }\n\nbreak in switch (reminder):\n  switch (value) {\n      case "a": doA(); break;  // break exits the switch, not a loop\n  }',
    bullets: [
      '🛑 break: exit loop immediately - remaining iterations skipped',
      '⏭️  continue: skip current iteration - jump straight to next',
      '🏷️  Labeled break: break outer - exits nested loop from inner',
      '🏷️  Labeled continue: continue outer - skips to next iteration of outer loop',
    ],
    tip: 'Labeled breaks are rare in modern JavaScript because guard clauses and early returns often eliminate nested loop scenarios. When you see a labeled break, it\'s often a signal that the code could be refactored: extract the inner loop into a function and use return instead of break. const row = matrix.find(row => row.includes(target)) is cleaner than a nested for loop with a labeled break. That said, labeled breaks are perfectly valid and sometimes the most readable solution for matrix traversal or search algorithms.',
  },
  {
    type: 'theory',
    title: 'Array.forEach() - The Callback Loop 🔁',
    text: 'forEach() is the gateway from imperative loops to functional iteration. It calls a callback for each array element.\n\nSyntax:\n  array.forEach(callback);\n  array.forEach((element, index, array) => { ... });\n  // callback receives: current element, its index, the whole array\n\nBasic usage:\n  const nums = [1, 2, 3, 4, 5];\n  nums.forEach(n => console.log(n));        // 1, 2, 3, 4, 5\n  nums.forEach((n, i) => console.log(i, n)); // 0 1, 1 2, 2 3...\n\nAll three callback parameters:\n  ["a", "b", "c"].forEach((elem, index, arr) => {\n      console.log(`arr[${index}] = "${elem}" (array has ${arr.length} items)`);\n  });\n\nReturn value:\n  forEach() ALWAYS returns undefined - the callback return value is ignored.\n  const result = nums.forEach(n => n * 2);  // result === undefined!\n  // Use map() if you want a transformed array\n\nforEach cannot be broken:\n  nums.forEach(n => {\n      if (n === 3) return;   // return in forEach just skips THIS element\n      // It does NOT exit the loop - forEach continues!\n      console.log(n);  // 1, 2, 4, 5  (3 is skipped, but loop continues)\n  });\n  // There is NO way to break out of forEach early\n  // Use for...of or for() if you need early exit\n\nforEach with external state:\n  let sum = 0;\n  nums.forEach(n => { sum += n; });\n  // Acceptable, but Array.reduce() is more idiomatic for accumulation\n\nforEach does not work with async/await:\n  // BROKEN:\n  nums.forEach(async n => await fetchData(n));\n  // All fetches launch simultaneously - no awaiting between them\n  // Use: for...of with await inside, or Promise.all(nums.map(...))',
    bullets: [
      '🔁 forEach(callback): (element, index, array) → void - return value ignored',
      '🚫 Cannot break: return in forEach only skips the current element',
      '⚡ No async/await: forEach launches all callbacks - use for...of instead',
      '✅ Best for: running side effects (logging, DOM updates) for each element',
    ],
    tip: 'The forEach + async bug is extremely common. If you write nums.forEach(async n => { await doSomething(n); }), all the async callbacks are launched immediately without waiting for each other - they run concurrently, not sequentially. To process items one at a time in sequence: for (const n of nums) { await doSomething(n); }. To process all in parallel and wait for all: await Promise.all(nums.map(async n => doSomething(n))). Knowing which you want - sequential or parallel - is key.',
  },
  {
    type: 'theory',
    title: 'Array.map() - Transform Every Element 🔄',
    text: 'map() creates a NEW array by transforming each element through a callback. It is the most used array method in modern JavaScript.\n\nSyntax:\n  const newArray = array.map(callback);\n  const newArray = array.map((element, index, array) => expression);\n  // Returns: a NEW array of the SAME length, each element transformed\n\nBasic transformations:\n  const nums = [1, 2, 3, 4, 5];\n  const doubled  = nums.map(n => n * 2);       // [2, 4, 6, 8, 10]\n  const squared  = nums.map(n => n ** 2);      // [1, 4, 9, 16, 25]\n  const strings  = nums.map(n => String(n));   // ["1","2","3","4","5"]\n  const objects  = nums.map(n => ({ id: n, value: n * 10 }));\n  // [{id:1,value:10}, {id:2,value:20}, ...]\n\nTransforming arrays of objects:\n  const users = [\n      { id: 1, firstName: "Alice", lastName: "Smith" },\n      { id: 2, firstName: "Bob",   lastName: "Jones" },\n  ];\n  const names = users.map(u => `${u.firstName} ${u.lastName}`);\n  // ["Alice Smith", "Bob Jones"]\n\n  const userIds = users.map(u => u.id);    // [1, 2]\n  const withRole = users.map(u => ({ ...u, role: "user" }));\n  // Adds role property to each - immutable (new objects)\n\nUsing index in map:\n  const indexed = ["a","b","c"].map((item, i) => `${i}:${item}`);\n  // ["0:a", "1:b", "2:c"]\n\nKey properties of map:\n  • Always returns a NEW array - original is not modified\n  • Returned array has the SAME length as input\n  • Undefined holes in sparse arrays: map preserves holes\n  • Callback return value MATTERS - if you forget return, you get undefined\n\nCommon mistake:\n  const doubled = nums.map(n => { n * 2 });  // [undefined, undefined...]\n  // Curly braces make it a function BODY - needs explicit return\n  const doubled = nums.map(n => { return n * 2; });  // correct\n  const doubled = nums.map(n => n * 2);               // correct (arrow shorthand)',
    bullets: [
      '🔄 map(): transforms each element - returns NEW array of same length',
      '✅ Original array unchanged - pure transformation',
      '⚠️  Arrow with {}: needs explicit return - n => { n*2 } returns undefined!',
      '🏗️  Objects: map(u => ({...u, newProp: val})) - spread + add property immutably',
    ],
    tip: 'map() is the functional replacement for "create a new array by looping." But never use map() just for side effects - that\'s what forEach() is for. const result = users.map(u => { sendEmail(u); }) - this abuses map: it returns [undefined, undefined...] and the only purpose is the side effect. If you don\'t need the returned array, use forEach(). The presence of map() signals to readers "a transformation is happening and the result matters."',
  },
  {
    type: 'theory',
    title: 'Array.filter() - Select Elements by Predicate 🔍',
    text: 'filter() creates a new array containing only the elements for which the callback returns truthy. The original array is unchanged.\n\nSyntax:\n  const subset = array.filter(predicate);\n  const subset = array.filter((element, index, array) => boolean);\n  // Returns: NEW array with 0 to N elements (N = original length)\n\nBasic filtering:\n  const nums = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];\n  const evens    = nums.filter(n => n % 2 === 0);      // [2,4,6,8,10]\n  const odds     = nums.filter(n => n % 2 !== 0);      // [1,3,5,7,9]\n  const big      = nums.filter(n => n > 5);            // [6,7,8,9,10]\n\nFiltering arrays of objects:\n  const users = [\n      { id: 1, name: "Alice", active: true,  role: "admin" },\n      { id: 2, name: "Bob",   active: false, role: "user"  },\n      { id: 3, name: "Carol", active: true,  role: "user"  },\n  ];\n  const activeUsers  = users.filter(u => u.active);\n  // [{id:1,...}, {id:3,...}]  (Bob excluded)\n\n  const admins       = users.filter(u => u.role === "admin");\n  const activeAdmins = users.filter(u => u.active && u.role === "admin");\n\nFilter + map chaining:\n  const activeNames = users\n      .filter(u => u.active)\n      .map(u => u.name);\n  // ["Alice", "Carol"]\n\nRemoving items from array:\n  const withoutBob = users.filter(u => u.id !== 2);\n  // "Immutable delete" - original users array unchanged\n\n  const withoutFalsy = [0, 1, "", "hello", null, undefined, false, 42]\n      .filter(Boolean);    // [1, "hello", 42] - Boolean is the predicate\n\nFilter vs find:\n  const found = users.find(u => u.id === 1);        // first match (or undefined)\n  const all   = users.filter(u => u.role === "user"); // ALL matches (array)',
    bullets: [
      '🔍 filter(): keeps elements where predicate returns truthy - new array, same or fewer elements',
      '🔗 Chain with map: .filter(pred).map(transform) - select then transform',
      '🗑️  Immutable delete: arr.filter(x => x.id !== removeId) - returns array without item',
      '✅ .filter(Boolean): removes all falsy values in one clean expression',
    ],
    tip: 'Chaining filter().map() is clean but can be inefficient for large arrays - filter creates an intermediate array, then map creates another. For performance with large data, use flatMap() or reduce() to do both in one pass: const activeNames = users.reduce((acc, u) => { if (u.active) acc.push(u.name); return acc; }, []). For normal-sized arrays (hundreds to thousands of items), filter().map() is perfectly fine - clarity beats premature optimization.',
  },
  {
    type: 'theory',
    title: 'Array.reduce() - The Swiss Army Knife 🧮',
    text: 'reduce() is the most powerful and general array method. It processes every element to produce a single accumulated output - a number, string, object, or even another array.\n\nSyntax:\n  const result = array.reduce(callback, initialValue);\n  const result = array.reduce((accumulator, currentValue, index, array) => {\n      return newAccumulatorValue;\n  }, initialValue);\n\nBasic accumulation - sum:\n  const nums = [1, 2, 3, 4, 5];\n  const sum = nums.reduce((acc, n) => acc + n, 0);\n  // 0+1=1, 1+2=3, 3+3=6, 6+4=10, 10+5=15 → 15\n  const product = nums.reduce((acc, n) => acc * n, 1);\n  // 1*1=1, 1*2=2, 2*3=6, 6*4=24, 24*5=120 → 120\n\nMax/min:\n  const max = nums.reduce((a, b) => a > b ? a : b);\n  // No initial value - first element becomes initial accumulator\n\nFlatten one level:\n  const nested = [[1,2],[3,4],[5,6]];\n  const flat = nested.reduce((acc, arr) => [...acc, ...arr], []);\n  // [1, 2, 3, 4, 5, 6]  (use arr.flat() in practice)\n\nGroup by property:\n  const people = [\n      { name: "Alice", dept: "Engineering" },\n      { name: "Bob",   dept: "Marketing"   },\n      { name: "Carol", dept: "Engineering" },\n  ];\n  const byDept = people.reduce((groups, person) => {\n      const key = person.dept;\n      groups[key] = groups[key] ?? [];\n      groups[key].push(person);\n      return groups;\n  }, {});\n  // { Engineering: [{Alice},{Carol}], Marketing: [{Bob}] }\n\nCount occurrences:\n  const votes = ["yes","no","yes","yes","no"];\n  const tally = votes.reduce((acc, v) => {\n      acc[v] = (acc[v] ?? 0) + 1;\n      return acc;\n  }, {});\n  // { yes: 3, no: 2 }\n\nCritical rule - always provide initialValue:\n  [].reduce((a, b) => a + b)       // TypeError - empty array, no initial value\n  [].reduce((a, b) => a + b, 0)    // 0 - safe with initialValue',
    bullets: [
      '🧮 reduce(callback, init): acc starts as init, callback updates it each iteration',
      '🗂️  Group by: reduce into {} - most powerful pattern for data aggregation',
      '⚠️  Always provide initialValue - omitting it throws on empty arrays',
      '🔗 Can replace map+filter: reduce can do both in one pass (when perf matters)',
    ],
    tip: 'reduce() is so general that map and filter are both special cases of it: arr.map(fn) ≡ arr.reduce((acc,x) => [...acc, fn(x)], []) and arr.filter(fn) ≡ arr.reduce((acc,x) => fn(x) ? [...acc,x] : acc, []). But don\'t use reduce() as a replacement for map/filter when they clearly express the intent - reduce() is harder to read. Use reduce() when you genuinely need to aggregate into a single value (sum, count, group, frequency table, indexed lookup object).',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'Array.reduce() takes a callback and an __________ value. The callback receives the accumulator and current element, and returns the new accumulator for the next iteration.',
    codeParts: ['// reduce(callback, initialValue)\n// callback: (accumulator, currentValue) => newAccumulator\n\nconst prices = [9.99, 4.50, 14.99, 2.00];\n\n// Sum all prices - initial value is 0:\nconst total = prices.reduce((acc, price) => acc + price, ', ');\nconsole.log(total.toFixed(2));  // "31.48"\n\n// Count items above $10 - initial value is 0:\nconst expensive = prices.reduce((count, price) => {\n    return price > 10 ? count + 1 : count;\n}, ', ');\nconsole.log(expensive);  // 1 (only 14.99)\n\n// ALWAYS provide the initial value!\n// [].reduce((a,b) => a+b)   → TypeError: Reduce of empty array with no initial value'],
    answer: '0',
    tiles: ['0', '1', 'null', '[]'],
  },
  {
    type: 'theory',
    title: 'Array Search Methods - find, findIndex, some, every, includes 🔎',
    text: 'JavaScript has a full suite of search and test methods that are cleaner and more expressive than manual loops.\n\nfind() - first matching element:\n  const users = [{id:1,name:"Alice"},{id:2,name:"Bob"},{id:3,name:"Carol"}];\n  const user = users.find(u => u.id === 2);\n  // { id: 2, name: "Bob" }  - or undefined if not found\n  users.find(u => u.id === 99);  // undefined\n\nfindIndex() - index of first match:\n  users.findIndex(u => u.name === "Carol");  // 2\n  users.findIndex(u => u.name === "Dave");   // -1  (not found)\n\nfindLast() and findLastIndex() - ES2023:\n  [1,2,3,2,1].findLast(n => n === 2);      // 2 (searches from end)\n  [1,2,3,2,1].findLastIndex(n => n === 2); // 3 (index of last match)\n\nsome() - does ANY element match?\n  const nums = [1, 3, 5, 6, 7];\n  nums.some(n => n % 2 === 0);  // true  (6 is even)\n  nums.some(n => n > 100);      // false (none over 100)\n  // Short-circuits - stops at first match\n\nevery() - do ALL elements match?\n  [2, 4, 6, 8].every(n => n % 2 === 0);  // true  (all even)\n  [2, 4, 5, 8].every(n => n % 2 === 0);  // false (5 is odd)\n  // Short-circuits - stops at first failure\n  [].every(n => n > 100);                // true! (vacuously true)\n\nincludes() - is this value in the array?\n  [1, 2, 3].includes(2);          // true\n  [1, 2, NaN].includes(NaN);      // true  (special NaN handling!)\n  // indexOf cannot find NaN: [NaN].indexOf(NaN) === -1\n  ["a","b","c"].includes("b");    // true\n\nindexOf() - index of first exact match:\n  [10, 20, 30, 20].indexOf(20);     // 1  (first match)\n  [10, 20, 30, 20].lastIndexOf(20); // 3  (last match)\n  [10, 20, 30].indexOf(99);         // -1 (not found)',
    bullets: [
      '🔎 find(): first matching element or undefined; findIndex(): index or -1',
      '❓ some(): true if ANY element passes; every(): true if ALL pass (vacuously true for [])',
      '✅ includes(NaN): works! - unlike indexOf(NaN) which always returns -1',
      '🔄 findLast/findLastIndex (ES2023): search from the end of the array',
    ],
    tip: 'some() and every() are the array equivalents of logical OR and AND. arr.some(pred) is like arr.filter(pred).length > 0 but more efficient (short-circuits). arr.every(pred) is the universal quantifier - all must pass. The edge case: [].every(...) always returns true - this is mathematically correct (vacuously true: there is no element that violates the condition) but surprises developers. Always check the array is non-empty first if you need "all of at least one item" semantics.',
  },
  {
    type: 'theory',
    title: 'Array.flatMap(), Array.from(), and Array.of() 🌊',
    text: 'Three additional array creation and transformation methods that complete the toolkit.\n\nArray.flat() - flatten nested arrays:\n  [1,[2,3],[4,[5,6]]].flat()       // [1,2,3,4,[5,6]] - 1 level\n  [1,[2,3],[4,[5,6]]].flat(2)      // [1,2,3,4,5,6]   - 2 levels\n  [1,[2,[3,[4]]]].flat(Infinity)   // [1,2,3,4]        - all levels\n\nArray.flatMap() - map then flatten one level:\n  const sentences = ["Hello World", "Foo Bar"];\n  sentences.flatMap(s => s.split(" "));\n  // ["Hello", "World", "Foo", "Bar"]\n  // Equivalent to .map(...).flat(1) but more efficient\n\n  // Expand one item into multiple:\n  [1, 2, 3].flatMap(n => [n, n * 2]);\n  // [1, 2,  2, 4,  3, 6]\n\n  // Filter and transform in one step (return [] to exclude):\n  const products = [{name:"A",active:true},{name:"B",active:false}];\n  products.flatMap(p => p.active ? [p.name] : []);\n  // ["A"]  - B excluded by returning empty array\n\nArray.from() - create array from any iterable or array-like:\n  Array.from("hello")          // ["h","e","l","l","o"]\n  Array.from({length: 5}, (_, i) => i)  // [0,1,2,3,4] - range!\n  Array.from({length: 5}, () => 0)       // [0,0,0,0,0]\n  Array.from(new Set([1,2,2,3]))         // [1,2,3] - Set to array\n  Array.from(new Map([[1,"a"],[2,"b"]])) // [[1,"a"],[2,"b"]]\n  Array.from(document.querySelectorAll("li"))  // NodeList to array\n\n  // Generate ranges with Array.from:\n  const range = (from, to) => Array.from({length: to-from+1}, (_,i) => i+from);\n  range(1, 5)   // [1, 2, 3, 4, 5]\n  range(0, 9)   // [0, 1, 2, 3, 4, 5, 6, 7, 8, 9]\n\nArray.of() - create array from arguments:\n  Array.of(1, 2, 3)    // [1, 2, 3]\n  Array.of(7)          // [7]  (vs new Array(7) which creates 7 empty slots!)',
    bullets: [
      '🌊 flat(n): flatten n levels; flat(Infinity) flattens completely',
      '🔀 flatMap(): map then flatten one level - more efficient than .map().flat()',
      '🏗️  Array.from({length:n}, fn): generate array by formula - the JS range function',
      '✅ Array.of(7) → [7]; new Array(7) → [,,,,,,,] (7 empty slots!) - different!',
    ],
    tip: 'Array.from({length: n}, (_, i) => i) is JavaScript\'s closest equivalent to Python\'s range(n). Memorize it: Array.from({length: 5}, (_, i) => i) gives [0,1,2,3,4]. The underscore _ is a convention for an unused parameter (the value is undefined since the object has no actual values). You can use any formula: Array.from({length: 5}, (_, i) => i * i) gives [0,1,4,9,16]. This is cleaner than new Array(5).fill(0).map((_,i) => i).',
  },
  {
    type: 'theory',
    title: 'Iteration Protocols - Symbol.iterator and Custom Iterables 🔌',
    text: 'The iteration protocol is the contract any object can implement to work with for...of, spread, and destructuring. Understanding it unlocks the full power of JavaScript iteration.\n\nThe iterator protocol:\n  An object is iterable if it has a [Symbol.iterator]() method that returns an ITERATOR.\n  An iterator is an object with a next() method that returns { value, done }.\n\nHow for...of works under the hood:\n  const arr = [1, 2, 3];\n  const iterator = arr[Symbol.iterator]();\n  console.log(iterator.next());  // { value: 1, done: false }\n  console.log(iterator.next());  // { value: 2, done: false }\n  console.log(iterator.next());  // { value: 3, done: false }\n  console.log(iterator.next());  // { value: undefined, done: true }\n  // for...of calls next() automatically until done: true\n\nCustom iterable - a range object:\n  class Range {\n      constructor(from, to) {\n          this.from = from;\n          this.to = to;\n      }\n      [Symbol.iterator]() {\n          let current = this.from;\n          const last = this.to;\n          return {\n              next() {\n                  if (current <= last) {\n                      return { value: current++, done: false };\n                  }\n                  return { value: undefined, done: true };\n              }\n          };\n      }\n  }\n\n  const range = new Range(1, 5);\n  for (const n of range) console.log(n);  // 1, 2, 3, 4, 5\n  const arr = [...range];                 // [1, 2, 3, 4, 5]\n  const [first, second] = range;          // 1, 2\n\nBuilt-in iterators you can use directly:\n  "hello"[Symbol.iterator]()      // string iterator\n  [1,2,3][Symbol.iterator]()      // array iterator\n  new Map()[Symbol.iterator]()    // map entries iterator\n  new Set()[Symbol.iterator]()    // set values iterator',
    bullets: [
      '🔌 Iterable: has [Symbol.iterator]() returning an iterator object',
      '🔄 Iterator: has next() returning { value, done: boolean }',
      '🌊 for...of calls next() automatically until done === true',
      '✅ Custom iterables work with: for...of, spread [...x], destructuring, Array.from()',
    ],
    tip: 'Making your own classes iterable is a powerful design pattern. A database cursor, a file reader, a paginated API result - all of these can implement Symbol.iterator so they work naturally with for...of without exposing implementation details. When a class represents a collection or sequence of items, implementing Symbol.iterator is as natural as implementing toString(). It\'s a sign of good API design: your collection works the same way built-in collections do.',
  },
  {
    type: 'theory',
    title: 'Generator Functions - Lazy Sequences with yield 🌱',
    text: 'Generator functions are special functions that can pause execution with yield and resume later. They make writing iterators simple and enable lazy (on-demand) evaluation.\n\nSyntax - function*:\n  function* counter() {\n      let n = 0;\n      while (true) {         // infinite - but lazy!\n          yield n++;         // pause here, return n, resume next call\n      }\n  }\n  const gen = counter();\n  gen.next();  // { value: 0, done: false }\n  gen.next();  // { value: 1, done: false }\n  gen.next();  // { value: 2, done: false }\n  // Values computed ON DEMAND - not all at once\n\nFinite generator:\n  function* range(from, to, step = 1) {\n      for (let i = from; i <= to; i += step) {\n          yield i;\n      }\n      // returning from the function sets done: true\n  }\n  [...range(1, 5)]        // [1, 2, 3, 4, 5]\n  [...range(0, 10, 2)]    // [0, 2, 4, 6, 8, 10]\n  for (const n of range(1, 1_000_000)) { /* ... */ }\n  // No array of 1 million items - values generated lazily!\n\nyield* - delegate to another iterable:\n  function* concat(...iterables) {\n      for (const iter of iterables) {\n          yield* iter;  // yield each item from iter\n      }\n  }\n  [...concat([1,2], [3,4], [5,6])]  // [1,2,3,4,5,6]\n\nTwo-way communication - send values IN:\n  function* accumulator() {\n      let total = 0;\n      while (true) {\n          const n = yield total;   // receive value from .next(value)\n          total += n;\n      }\n  }\n  const acc = accumulator();\n  acc.next();      // start it, { value: 0 }\n  acc.next(10);    // send 10, { value: 10 }\n  acc.next(5);     // send 5,  { value: 15 }\n\nReturn value:\n  function* gen() { yield 1; return "done"; yield 2; }\n  const g = gen();\n  g.next();  // { value: 1, done: false }\n  g.next();  // { value: "done", done: true } - return sets done:true\n  g.next();  // { value: undefined, done: true } - yield 2 never reached',
    bullets: [
      '🌱 function*: generator function - returns an iterator, pauses at yield',
      '⏸️  yield value: pause, return value to caller, resume on next .next() call',
      '♾️  Infinite generators: lazy - compute values on demand, no memory for full sequence',
      '🔗 yield*: delegate to another iterable - flatten or chain sequences',
    ],
    tip: 'Generators shine for three use cases: (1) Infinite sequences - an infinite counter or fibonacci sequence that only computes values when requested. (2) Lazy pipelines - process 1 million records from a database one at a time without loading them all into memory. (3) Async control flow - async generators (async function*) can yield Promises, enabling clean streaming patterns. Libraries like Redux-Saga use generators for complex async orchestration.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'In a generator function, the __________ keyword pauses execution and returns a value to the caller. Execution resumes from that point on the next .next() call.',
    codeParts: ['function* fibonacci() {\n    let [a, b] = [0, 1];\n    while (true) {\n        ', ' a;           // pause and return a, then resume\n        [a, b] = [b, a + b];   // update to next pair\n    }\n}\n\nconst fib = fibonacci();\nconsole.log(fib.next().value);  // 0\nconsole.log(fib.next().value);  // 1\nconsole.log(fib.next().value);  // 1\nconsole.log(fib.next().value);  // 2\nconsole.log(fib.next().value);  // 3\nconsole.log(fib.next().value);  // 5\n\n// Take first 10 fibonacci numbers:\nconst first10 = Array.from({length: 10}, () => fib.next().value);\nconsole.log(first10);'],
    answer: 'yield',
    tiles: ['yield', 'return', 'pause', 'emit'],
  },
  {
    type: 'theory',
    title: 'Loop Performance - Writing Efficient Iterations 🚀',
    text: 'For most code, any loop is fast enough. But knowing the performance characteristics helps you make good decisions at scale.\n\nCache array length in tight loops:\n  // Slightly slower - .length read every iteration:\n  for (let i = 0; i < arr.length; i++) { ... }\n\n  // Faster for very large arrays:\n  for (let i = 0, len = arr.length; i < len; i++) { ... }\n  // Modern engines often optimize this automatically\n\nEarly exit - stop as soon as you have the answer:\n  // find() stops at first match:\n  const user = users.find(u => u.id === id);  // stops immediately\n\n  // some() stops at first truthy:\n  const hasAdmin = users.some(u => u.role === "admin");  // stops at first admin\n\n  // every() stops at first falsy:\n  const allActive = users.every(u => u.active);  // stops at first inactive\n\n  // for...of with break:\n  for (const item of items) {\n      if (item.id === target) { result = item; break; }  // stops immediately\n  }\n\nAvoid DOM operations in loops:\n  // SLOW - triggers reflow each iteration:\n  for (let i = 0; i < 1000; i++) {\n      document.getElementById("list").innerHTML += `<li>${i}</li>`;\n  }\n\n  // FAST - build string first, update DOM once:\n  const html = Array.from({length: 1000}, (_, i) => `<li>${i}</li>`).join("");\n  document.getElementById("list").innerHTML = html;\n  // Or use DocumentFragment for even better performance\n\nMap vs for loop for large transforms:\n  // map() creates a new array - extra memory allocation\n  // for loop with pre-allocated array is slightly faster for huge datasets\n  const result = new Array(arr.length);\n  for (let i = 0; i < arr.length; i++) result[i] = transform(arr[i]);\n  // Prefer map() unless profiling shows a bottleneck\n\nAsync loops - sequential vs parallel:\n  // Sequential (slow for I/O - each awaits before starting next):\n  for (const url of urls) { await fetch(url); }\n\n  // Parallel (fast - all fetches start simultaneously):\n  await Promise.all(urls.map(url => fetch(url)));',
    bullets: [
      '⚡ Early exit: find/some/every/break - stop when you have your answer',
      '🌐 DOM in loops: batch all DOM writes - one innerHTML = html, not N updates',
      '🔄 Sequential async: for...of with await; Parallel async: Promise.all(arr.map())',
      '📊 Profiling first: measure before optimizing - most loops are fast enough already',
    ],
    tip: 'The most impactful loop performance improvement is almost never the loop itself - it\'s what\'s inside the loop. Accessing the DOM, making network requests, or doing expensive synchronous work inside a loop are the real bottlenecks. Before micro-optimizing (caching .length, using for vs forEach), profile with console.time() or the Performance tab. You will almost always find that one O(n²) nested loop or one DOM update per item is the problem, not the difference between for and forEach.',
  },
  {
    type: 'theory',
    title: 'Common Loop Patterns - Recipes for Every Situation 🍳',
    text: 'These patterns solve recurring problems. Recognizing them saves time and prevents reinventing solutions.\n\nAccumulate - sum/product/count:\n  const sum   = arr.reduce((a, n) => a + n, 0);\n  const count = arr.reduce((a, x) => (pred(x) ? a+1 : a), 0);\n  const max   = arr.reduce((a, b) => a > b ? a : b);\n\nTransform - map every element:\n  const doubled = arr.map(n => n * 2);\n  const strings = arr.map(String);\n  const plucked = arr.map(o => o.key);\n\nFilter - select subset:\n  const valid   = arr.filter(x => x != null);\n  const truthy  = arr.filter(Boolean);\n  const matches = arr.filter(x => x.includes(query));\n\nSearch - find first:\n  const found  = arr.find(x => x.id === id);\n  const index  = arr.findIndex(x => x.id === id);\n  const exists = arr.some(x => x.id === id);\n\nGroup - bucket by property:\n  const groups = arr.reduce((g, x) => {\n      (g[x.key] ??= []).push(x);\n      return g;\n  }, {});\n\nIndex - O(1) lookup:\n  const byId = arr.reduce((map, x) => {\n      map[x.id] = x; return map;\n  }, {});\n  const user = byId[targetId];  // O(1) instead of O(n) find\n\nPartition - split into two groups:\n  const [passed, failed] = arr.reduce(([p, f], x) =>\n      pred(x) ? [[...p, x], f] : [p, [...f, x]], [[], []]);\n\nZip - combine two arrays by index:\n  const zipped = arr1.map((x, i) => [x, arr2[i]]);\n  const zipped = Array.from({length: arr1.length}, (_, i) => [arr1[i], arr2[i]]);\n\nWindow/chunk - process N items at a time:\n  const chunks = [];\n  for (let i = 0; i < arr.length; i += size) {\n      chunks.push(arr.slice(i, i + size));\n  }\n\nDeduplicate:\n  const unique = [...new Set(arr)];\n  const uniqueBy = [...new Map(arr.map(x => [x.id, x])).values()];',
    bullets: [
      '📊 Group: reduce into object with keys as groups - most useful pattern',
      '🗂️  Index: reduce into {id: item} map - converts O(n) find into O(1) lookup',
      '✂️  Partition: split array into [passed, failed] in one reduce pass',
      '🔗 Zip: Array.from({length: n}, (_, i) => [a[i], b[i]]) - combine two arrays',
    ],
    tip: 'The "index" pattern (building a Map/object from an array by ID) is one of the most valuable performance optimizations in JavaScript. If you have 10,000 users and need to look up by ID repeatedly, doing users.find(u => u.id === id) in a loop is O(n²) overall. Building const byId = Object.fromEntries(users.map(u => [u.id, u])) once takes O(n), and every subsequent lookup is O(1). This transforms quadratic behavior into linear - the difference between 0.1ms and 10 seconds for large datasets.',
  },
  {
    type: 'complete',
    title: 'Lesson Complete! 🎉',
    text: 'Outstanding - you\'ve mastered JavaScript Loops and Iteration at full depth!\n\n✅ Iteration concept - count/condition/collection based; declarative vs imperative; iterator protocol\n✅ for loop - 3 clauses (init/condition/update), block-scoped let i, multiple vars, reverse, step\n✅ for variations - omitting clauses, for(;;) infinite loop, nested loops O(n²)\n✅ Off-by-one errors - i < arr.length not <=; length caching for performance\n✅ while loop - entry-condition, unknown iterations, queue/retry patterns, safety valve\n✅ do...while - body runs at least once; input validation; semicolon required\n✅ for...of - works on any iterable; .entries() for index+value; Unicode-correct string iteration\n✅ for...in - enumerable keys including inherited; never use on arrays; Object.hasOwn filter\n✅ for...of vs for...in - values vs keys; completely different purposes\n✅ break and continue - exit loop / skip iteration; labeled statements for nested loops\n✅ Array.forEach() - (elem, index, arr) callback; cannot break; no async/await\n✅ Array.map() - transforms every element into new array; arrow body needs explicit return\n✅ Array.filter() - predicate keeps matching elements; .filter(Boolean) removes falsy\n✅ Array.reduce() - accumulator pattern; always provide initialValue; group/count/sum\n✅ Search methods - find/findIndex/findLast/some/every/includes/indexOf/lastIndexOf\n✅ flatMap() - map then flatten; Array.from() with length+fn for ranges\n✅ Iterator protocol - Symbol.iterator / next() / {value, done}; custom iterables\n✅ Generators - function*, yield pauses, lazy infinite sequences, yield* delegation\n✅ Performance - early exit, batch DOM, sequential vs parallel async\n✅ Loop patterns - accumulate, transform, filter, search, group, index, partition, zip, chunk, dedupe',
  },
];

function CodeDisplay({ slide, selected, feedback }) {
  if (slide.type !== 'fillblank') return null;
  const parts = slide.codeParts;
  const blankColor = feedback === 'correct' ? '#4ade80'
    : feedback === 'wrong' ? '#f87171'
    : selected ? '#fde047' : '#94a3b8';
  const borderColor = feedback === 'correct' ? '#4ade80'
    : feedback === 'wrong' ? '#f87171'
    : '#eab308';

  return (
    <div style={{
      background: '#1e1a00', borderRadius: 14, padding: '1.25rem 1.5rem',
      marginBottom: '1.5rem', fontFamily: "'Fira Code','Courier New',monospace",
      fontSize: '0.88rem', lineHeight: 1.8,
      boxShadow: '0 4px 20px rgba(0,0,0,0.2)', whiteSpace: 'pre-wrap',
    }}>
      {parts.map((part, i) => {
        if (i === parts.length - 1) {
          return <span key={i} style={{ color: '#fef9c3' }}>{part}</span>;
        }
        return (
          <span key={i}>
            <span style={{ color: '#fef9c3' }}>{part}</span>
            <span style={{
              display: 'inline-block', minWidth: 72, padding: '1px 10px',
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

export default function JSLoopsLessonPage() {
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
    transform: sliding ? (slideOut ? 'translateX(-32px)' : 'translateX(32px)') : 'translateX(0)',
  };

  const accentColor = '#eab308';
  const accentDark = '#a16207';
  const accentLight = '#fefce8';
  const accentBorder = '#fde68a';

  return (
    <div style={{ minHeight: '100vh', background: '#fffdf0', fontFamily: "'Plus Jakarta Sans',sans-serif", display: 'flex', flexDirection: 'column' }}>

      <header style={{
        background: '#fff', borderBottom: '1px solid #e5e7eb',
        padding: '0.7rem 1.2rem', display: 'flex', alignItems: 'center', gap: '0.9rem',
        position: 'sticky', top: 0, zIndex: 10, boxShadow: '0 1px 4px rgba(0,0,0,0.06)',
      }}>
        <Link to="/courses/cs/javascript" style={{ color: accentDark, fontWeight: 700, textDecoration: 'none', fontSize: '1.2rem', lineHeight: 1, flexShrink: 0 }}>✕</Link>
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
            <p style={{ margin: 0, fontSize: '0.88rem', color: '#713f12', lineHeight: 1.65 }}>{slide.tip}</p>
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
                    boxShadow: isSelected ? `0 0 0 3px rgba(234,179,8,0.2)` : '0 2px 4px rgba(0,0,0,0.06)',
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
              color: '#1a1a1a', border: 'none', borderRadius: 14,
              fontWeight: 800, fontSize: '1rem', cursor: 'pointer',
              boxShadow: `0 4px 0 #78350f, 0 6px 20px rgba(234,179,8,0.35)`,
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
              background: selected && !feedback ? `linear-gradient(135deg,${accentColor},${accentDark})` : '#e2e8f0',
              color: selected && !feedback ? '#1a1a1a' : '#94a3b8',
              border: 'none', borderRadius: 14,
              fontWeight: 800, fontSize: '1rem',
              cursor: selected && !feedback ? 'pointer' : 'default',
              boxShadow: selected && !feedback ? `0 4px 0 #78350f,0 6px 20px rgba(234,179,8,0.35)` : 'none',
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
              padding: '1rem 1.2rem', fontSize: '0.87rem', color: '#713f12',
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
              onClick={() => navigate('/courses/cs/javascript')}
            >
              Back to JavaScript 🎉
            </button>
          </div>
        )}

      </main>
    </div>
  );
}
