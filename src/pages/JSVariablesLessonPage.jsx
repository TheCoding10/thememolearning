import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

const MAX_HEARTS = 5;

const SLIDES = [
  {
    type: 'theory',
    title: 'What Is a Variable? Memory and Binding 🧠',
    text: 'A variable is a named binding - it gives a human-readable label to a location in memory that stores a value. Understanding what variables actually ARE prevents a whole class of bugs.\n\nHow variables work in memory:\n  When you write: let name = "Alice";\n  JavaScript does three things:\n  1. Allocates memory to store the string "Alice"\n  2. Creates a binding called "name" in the current scope\n  3. Points that binding at the allocated memory\n\nBindings vs values:\n  The BINDING (the name) is what you declare with let/const/var.\n  The VALUE is what is stored in memory.\n  Multiple bindings can point to the SAME value in memory.\n\n  let a = [1, 2, 3];   // binding "a" → memory address 0x4f2e (the array)\n  let b = a;           // binding "b" → SAME memory address 0x4f2e\n  b.push(4);           // modifies the array at 0x4f2e\n  console.log(a);      // [1, 2, 3, 4] - a sees the change too!\n  // a and b are different bindings pointing to THE SAME object\n\nPrimitives vs objects:\n  Primitives (number, string, boolean, null, undefined, symbol, bigint):\n    Variables STORE the value directly - copying creates an independent copy.\n  Objects (arrays, plain objects, functions, Date, etc.):\n    Variables STORE A REFERENCE (memory address) - copying copies the reference.\n\n  let x = 5;        // x stores the value 5\n  let y = x;        // y stores a COPY of 5\n  y = 10;           // x is still 5 - completely independent\n\n  let arr = [1,2];  // arr stores a reference to the array\n  let arr2 = arr;   // arr2 stores the SAME reference\n  arr2.push(3);     // both arr and arr2 see [1,2,3]',
    bullets: [
      '📍 A variable is a named binding - a label pointing to a memory location',
      '🔗 Objects: copying a variable copies the REFERENCE, not the data',
      '📋 Primitives: copying creates a fully independent value',
      '⚠️  Two variables pointing to the same object: changes through one are visible through the other',
    ],
    tip: 'The primitive vs reference distinction is one of the most important concepts in JavaScript. When you pass a primitive to a function, the function gets a copy - changes inside don\'t affect the original. When you pass an object, the function gets a reference to the SAME object - mutations inside the function affect the original. This is called "pass by value" for primitives and "pass by reference" for objects (though technically JS always passes the value of the reference).',
  },
  {
    type: 'theory',
    title: 'var - The Original (and Why to Avoid It) 📜',
    text: 'var was JavaScript\'s only variable declaration from 1995 to 2015. It has several behaviors that cause bugs - understanding them explains why let and const were introduced.\n\nFunction scope - not block scope:\n  function example() {\n      if (true) {\n          var x = 10;    // var is FUNCTION-scoped\n      }\n      console.log(x);    // 10 - x leaked out of the if block!\n  }\n  // With let:\n  function example2() {\n      if (true) {\n          let y = 10;    // block-scoped\n      }\n      console.log(y);    // ReferenceError - y does not exist here\n  }\n\nHoisting with initialization to undefined:\n  console.log(count);   // undefined (NOT ReferenceError!)\n  var count = 5;\n  console.log(count);   // 5\n  // What JS actually sees:\n  var count;            // hoisted, initialized to undefined\n  console.log(count);   // undefined\n  count = 5;\n  console.log(count);   // 5\n\nRe-declaration allowed (silently):\n  var user = "Alice";\n  var user = "Bob";   // valid! second declaration silently overwrites\n  console.log(user);  // "Bob"\n  // With let: SyntaxError - cannot redeclare\n\nGlobal scope pollution:\n  // In a browser, top-level var creates a property on window:\n  var globalThing = "oops";\n  console.log(window.globalThing);  // "oops"\n  // let/const do NOT add to window:\n  let safe = "ok";\n  console.log(window.safe);         // undefined',
    bullets: [
      '⚠️  var is function-scoped - it leaks out of if/for/while blocks',
      '🚀 var hoisting: declared at function top, initialized to undefined',
      '🔁 var allows re-declaration: var x = 1; var x = 2; - no error!',
      '🌍 Top-level var adds to window object in browsers - global pollution',
    ],
    tip: 'The classic var bug in loops: for (var i = 0; i < 5; i++) { setTimeout(() => console.log(i), 100); } prints 5 five times, not 0 1 2 3 4. Because var is function-scoped and not block-scoped, all 5 closures share the SAME variable i. By the time the timeouts fire, the loop has finished and i is 5. With let: for (let i = 0; i < 5; i++) - each iteration gets its OWN block-scoped i. This single bug motivated much of the ES6 redesign.',
  },
  {
    type: 'theory',
    title: 'let - Block-Scoped and Reassignable 🔄',
    text: 'let was introduced in ES6 (2015) to fix var\'s scoping problems. It is block-scoped and reassignable.\n\nBlock scope - lives only inside its { }:\n  {\n      let x = 10;\n      console.log(x);    // 10\n  }\n  console.log(x);        // ReferenceError: x is not defined\n\n  for (let i = 0; i < 3; i++) {\n      setTimeout(() => console.log(i), 100);  // 0, 1, 2 ✓\n      // Each iteration has its OWN i - the closure captures a fresh variable\n  }\n\nReassignment allowed:\n  let score = 0;\n  score = score + 10;   // ✓ reassignment\n  score += 10;          // ✓ shorthand\n  score++;              // ✓ increment\n\nNo re-declaration in same scope:\n  let name = "Alice";\n  let name = "Bob";    // SyntaxError: Identifier \'name\' has already been declared\n  // But allowed in inner scope (shadowing):\n  let x = 1;\n  {\n      let x = 2;        // new x, shadows outer x\n      console.log(x);   // 2\n  }\n  console.log(x);       // 1 - outer x unchanged\n\nTemporal Dead Zone (TDZ):\n  console.log(myVar);   // ReferenceError: Cannot access \'myVar\' before initialization\n  let myVar = 5;\n  // TDZ = from the start of the block to the let/const declaration line\n  // The variable IS registered in the scope but CANNOT be accessed\n\nWhen to use let:\n  • Loop counters: for (let i = 0; ...)\n  • Accumulating values: let total = 0; total += price;\n  • Variables that genuinely need to change: let isOpen = false;',
    bullets: [
      '📦 Block-scoped: let lives only inside the { } it was declared in',
      '✅ Reassignable: let x = 1; x = 2; - allowed',
      '🚫 No re-declaration: let x = 1; let x = 2; - SyntaxError',
      '⏳ TDZ: accessing let before its declaration line → ReferenceError',
    ],
    tip: 'Variable shadowing with let can cause subtle bugs. When an inner let x shadows an outer let x, the inner variable completely hides the outer one for the duration of the inner block - you cannot access the outer x from inside the block at all (it\'s in the TDZ until the inner declaration). This is usually intentional and fine, but can cause confusion. A linter rule like "no-shadow" will warn you about this and is worth enabling on large codebases.',
  },
  {
    type: 'theory',
    title: 'const - Block-Scoped and Non-Reassignable 🔒',
    text: 'const was also introduced in ES6. It is like let but the binding cannot be reassigned after initialization. It does NOT make values immutable.\n\nconst prevents reassignment of the binding:\n  const PI = 3.14159;\n  PI = 3;              // TypeError: Assignment to constant variable\n  const PI;            // SyntaxError: Missing initializer in const declaration\n  // const MUST be initialized at declaration - you cannot declare empty\n\nconst does NOT make objects/arrays immutable:\n  const user = { name: "Alice", age: 30 };\n  user.name = "Bob";       // ✓ - modifying a PROPERTY is fine\n  user.role = "admin";     // ✓ - adding a property is fine\n  delete user.age;         // ✓ - deleting a property is fine\n  user = { name: "Carol" };// ✗ TypeError - reassigning the variable\n\n  const nums = [1, 2, 3];\n  nums.push(4);             // ✓ - mutating the array is fine\n  nums[0] = 99;             // ✓ - modifying elements is fine\n  nums = [5, 6, 7];         // ✗ TypeError - cannot reassign\n\nMaking objects truly immutable:\n  const frozen = Object.freeze({ x: 1, y: 2 });\n  frozen.x = 99;            // silently fails (or TypeError in strict mode)\n  frozen.z = 3;             // silently fails\n  console.log(frozen);      // { x: 1, y: 2 } - unchanged\n  // Object.freeze() is SHALLOW - nested objects can still be mutated\n\nWhy use const by default:\n  • Signals to readers: "this binding will not be reassigned"\n  • Prevents accidental reassignment bugs\n  • Allows engines to make minor optimizations\n  • Encourages immutable programming style',
    bullets: [
      '🔒 const: prevents REASSIGNMENT of the variable - not mutation of the value',
      '⚠️  const object: properties can freely change - only the reference is locked',
      '❄️  Object.freeze(): makes properties non-writable/non-configurable (shallow)',
      '✅ Use const by default - change to let only when you genuinely need to reassign',
    ],
    tip: 'Object.freeze() only freezes one level deep. A frozen object\'s nested objects are still mutable: const obj = Object.freeze({ settings: { theme: "dark" } }); obj.settings.theme = "light"; works! For deep immutability, you need a recursive freeze function or a library like Immer. In React and Redux, Object.freeze() is rarely used directly - instead, patterns like spreading (creating new objects) are preferred over deep mutation.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'const prevents reassignment of the variable, but does NOT prevent mutation of the object it points to. Only __________ makes an object\'s properties non-writable.',
    codeParts: ['const settings = { theme: "dark", fontSize: 14 };\n\n// This is ALLOWED - mutating properties:\nsettings.theme = "light";   // ✓ fine\nsettings.lang = "en";       // ✓ fine\n\n// This is NOT allowed - reassigning the binding:\n// settings = {};            // ✗ TypeError\n\n// To make the object truly immutable:\nconst locked = Object.', '(settings);\nlocked.theme = "dark";      // silently fails (strict: TypeError)'],
    answer: 'freeze',
    tiles: ['freeze', 'seal', 'lock', 'const'],
  },
  {
    type: 'theory',
    title: 'var vs let vs const - The Complete Comparison Table 📊',
    text: 'Here is every difference between the three declaration keywords side by side.\n\nScope:\n  var   → function-scoped (or global if outside a function)\n  let   → block-scoped ({ } - if, for, while, standalone blocks)\n  const → block-scoped\n\nHoisting behavior:\n  var   → hoisted AND initialized to undefined\n  let   → hoisted but NOT initialized (TDZ - ReferenceError if accessed early)\n  const → hoisted but NOT initialized (TDZ - ReferenceError if accessed early)\n\nReassignment:\n  var   → ✓ allowed\n  let   → ✓ allowed\n  const → ✗ TypeError\n\nRe-declaration in same scope:\n  var   → ✓ silently allowed\n  let   → ✗ SyntaxError\n  const → ✗ SyntaxError\n\nMust be initialized at declaration:\n  var   → ✗ (var x; is fine, x is undefined)\n  let   → ✗ (let x; is fine, x is undefined)\n  const → ✓ REQUIRED (const x; → SyntaxError)\n\nAdds to window (browser global scope):\n  var   → ✓ (top-level var x adds window.x)\n  let   → ✗\n  const → ✗\n\nThe decision rule:\n  1. Always start with const\n  2. Change to let only if you need to reassign later\n  3. Never use var in new code\n\nLegacy code:\n  You will see var in older code. When reading legacy JS,\n  always translate var mentally to: "function-scoped, possibly hoisted,\n  definitely reassignable." When modernizing, replace var with\n  let or const depending on whether the binding is reassigned.',
    bullets: [
      '📊 var: function-scoped, hoisted as undefined, re-declarable, adds to window',
      '📦 let: block-scoped, TDZ, reassignable, no re-declaration',
      '🔒 const: block-scoped, TDZ, NOT reassignable, must initialize',
      '✅ Default rule: const → let → (never) var',
    ],
    tip: 'The "const by default" rule feels counterintuitive at first - you might think "what if I need to change it later?" But that\'s the point: when you see const in code, you immediately know "this binding will never be reassigned" - that\'s valuable information. When you see let, you know "this will be reassigned somewhere below." This signal is lost when you use let for everything. Most variables in well-written code never change their binding - const fits the majority.',
  },
  {
    type: 'theory',
    title: 'JavaScript\'s 8 Data Types - Complete Overview 🔢',
    text: 'JavaScript has exactly 8 data types: 7 primitives and 1 structural (object). Every value in JS is one of these.\n\nPrimitive types - immutable, compared by value:\n  1. number      - 64-bit IEEE 754 floating point. ALL numbers (integers AND decimals)\n  2. string      - immutable sequence of UTF-16 code units\n  3. boolean     - true or false\n  4. undefined   - declared but not yet assigned a value\n  5. null        - intentional absence of a value\n  6. symbol      - unique, immutable identifier (ES6)\n  7. bigint      - arbitrary-precision integers (ES2020)\n\nNon-primitive type - mutable, compared by reference:\n  8. object      - everything else: {}, [], functions, Date, Map, Set, RegExp...\n\nChecking types with typeof:\n  typeof 42              → "number"\n  typeof 3.14            → "number"  (same type!)\n  typeof NaN             → "number"  (NaN is technically a number!)\n  typeof "hello"         → "string"\n  typeof true            → "boolean"\n  typeof undefined       → "undefined"\n  typeof null            → "object"  ← famous JS bug (should be "null")\n  typeof {}              → "object"\n  typeof []              → "object"  ← use Array.isArray() instead\n  typeof function(){}    → "function" ← special case (functions are objects)\n  typeof Symbol()        → "symbol"\n  typeof 42n             → "bigint"\n\nBetter type checking:\n  Array.isArray([])          → true\n  x === null                 → true (for null specifically)\n  x instanceof Date          → true (for class instances)\n  Object.prototype.toString.call(x) → "[object Array]" etc.',
    bullets: [
      '🔢 7 primitives: number, string, boolean, undefined, null, symbol, bigint',
      '📦 1 structural: object - arrays, plain objects, functions, all built-ins',
      '⚠️  typeof null === "object" - this is a 27-year-old bug in the spec',
      '📋 typeof [] === "object" - use Array.isArray() to detect arrays',
    ],
    tip: 'The typeof null === "object" bug has a historical explanation. In the first version of JavaScript, values were stored as a type tag + value. The type tag for objects was 0. null was represented as the null pointer (all zeros in memory) - so its type tag was also 0, causing typeof to return "object". Fixing this would break existing code that checks typeof x === "object" - so it has stayed broken for 27 years. Always check for null with x === null, never with typeof.',
  },
  {
    type: 'theory',
    title: 'The number Type - Complete Deep Dive 🔢',
    text: 'JavaScript has ONE number type for both integers and decimals: 64-bit IEEE 754 double-precision floating point. This single type design has important consequences.\n\nAll numbers are floats:\n  1 === 1.0           → true (same value, same type)\n  typeof 1            → "number"\n  typeof 1.0          → "number"\n  5 / 2               → 2.5 (not 2 - no integer division!)\n  Math.floor(5 / 2)   → 2 (use Math.floor for integer division)\n\nPrecision limits:\n  Number.MAX_SAFE_INTEGER  = 9007199254740991  (2^53 - 1)\n  Number.MIN_SAFE_INTEGER  = -9007199254740991\n  // Beyond these, integers lose precision:\n  9007199254740992 === 9007199254740993  → true (same in floating point!)\n\nFloating-point imprecision:\n  0.1 + 0.2           → 0.30000000000000004 (NOT 0.3)\n  0.1 + 0.2 === 0.3   → false\n  // Fix: compare with tolerance\n  Math.abs(0.1 + 0.2 - 0.3) < Number.EPSILON  → true\n  // Or round to needed decimal places:\n  +(0.1 + 0.2).toFixed(1) === 0.3  → true\n\nSpecial values:\n  Infinity       // 1/0 or a number too large\n  -Infinity      // -1/0\n  NaN            // "Not a Number": 0/0, Math.sqrt(-1), parseInt("abc")\n  NaN === NaN    → false  (NaN is not equal to itself!)\n  isNaN("abc")   → true   (coerces first - unreliable)\n  Number.isNaN("abc") → false (no coercion - use this)\n  Number.isNaN(NaN)   → true\n\nUseful Math methods:\n  Math.floor(4.9)  → 4    Math.ceil(4.1)  → 5\n  Math.round(4.5)  → 5    Math.trunc(4.9) → 4  (remove decimal, no round)\n  Math.abs(-5)     → 5    Math.pow(2,10)  → 1024\n  Math.sqrt(16)    → 4    Math.max(1,5,3) → 5\n  Math.random()    → float [0,1)  (not cryptographically secure)',
    bullets: [
      '🔢 All numbers are 64-bit floats - integers and decimals share the same type',
      '⚠️  0.1 + 0.2 ≠ 0.3 - floating-point imprecision is universal, not a JS bug',
      '🚫 NaN !== NaN - use Number.isNaN() to check, never ===',
      '🔒 Safe integers: beyond 2^53-1, integer math loses precision - use BigInt',
    ],
    tip: 'For financial calculations, NEVER use JavaScript\'s number type. 0.1 + 0.2 = 0.30000000000000004 is unacceptable for money. The standard solution: store all monetary values as integers in the smallest unit (cents: $4.99 = 499 cents), perform integer arithmetic (499 + 301 = 800 cents), and format for display only when needed (800 / 100 = $8.00). Alternatively, use a dedicated library like decimal.js or big.js for decimal arithmetic.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'The correct way to check if a value is NaN is Number.__________(value) - the global isNaN() is unreliable because it coerces its argument first.',
    codeParts: ['// WRONG - global isNaN() coerces first:\nconsole.log(isNaN("hello")); // true (string coerced to NaN)\nconsole.log(isNaN(undefined)); // true (undefined coerces to NaN)\n\n// CORRECT - Number.isNaN() - no coercion:\nconsole.log(Number.', '(NaN));       // true  ✓\nconsole.log(Number.', '("hello"));   // false ✓ (not NaN, just a string)\nconsole.log(Number.', '(undefined)); // false ✓ (not NaN, just undefined)'],
    answer: 'isNaN',
    tiles: ['isNaN', 'isNumber', 'checkNaN', 'isFinite'],
  },
  {
    type: 'theory',
    title: 'BigInt - Arbitrary Precision Integers 🔭',
    text: 'BigInt was introduced in ES2020 to handle integers larger than Number.MAX_SAFE_INTEGER (2^53 - 1). It supports integers of any size.\n\nCreating BigInt values:\n  const big = 9007199254740992n;    // "n" suffix creates a BigInt literal\n  const also = BigInt(9007199254740992);  // BigInt() constructor\n  const fromString = BigInt("123456789012345678901234567890");  // from string\n\nBigInt arithmetic:\n  10n + 3n     → 13n\n  10n - 3n     → 7n\n  10n * 3n     → 30n\n  10n ** 2n    → 100n\n  10n / 3n     → 3n  (integer division - truncates)\n  10n % 3n     → 1n\n  -10n         → -10n\n\nCannot mix BigInt and number:\n  10n + 5      → TypeError: Cannot mix BigInt and other types\n  // Must explicitly convert:\n  10n + BigInt(5)   → 15n\n  Number(10n) + 5   → 15 (loses precision for very large BigInts)\n\nComparisons (mixed types use == but not ===):\n  10n === 10    → false  (different types)\n  10n == 10     → true   (loose equality does type coercion)\n  10n < 20      → true   (relational operators work across types!)\n  10n > 9.9     → true\n\nLimitations:\n  • No decimal BigInts: 10.5n → SyntaxError\n  • Cannot use with Math methods: Math.sqrt(4n) → TypeError\n  • Not JSON-serializable: JSON.stringify(10n) → TypeError\n  • Use BigInt for: cryptography, database IDs, financial integers',
    bullets: [
      '🔭 BigInt: integers of ANY size - no precision limit',
      '🔢 Literal: 42n - the "n" suffix makes it a BigInt',
      '🚫 Cannot mix: 10n + 5 → TypeError - must explicitly convert types',
      '📐 10n / 3n = 3n - BigInt division truncates (no decimals)',
    ],
    tip: 'BigInt is essential when working with database IDs or timestamps from systems that use 64-bit integers. Many databases (PostgreSQL, MySQL) use 64-bit integer IDs that exceed Number.MAX_SAFE_INTEGER. If you receive such an ID as a JavaScript number, it may be silently rounded to the nearest representable float - two different IDs could become the same number! Receiving large integers as strings or BigInts from your API prevents this class of bug.',
  },
  {
    type: 'theory',
    title: 'The string Type - Complete Reference 🔤',
    text: 'Strings in JavaScript are immutable sequences of UTF-16 code units. They are one of the most-used types.\n\nCreation:\n  const s1 = "double quotes";\n  const s2 = \'single quotes\';\n  const s3 = `template literal`;\n  const s4 = String(42);         // "42" - explicit conversion\n  const s5 = (42).toString();    // "42" - same result\n  const s6 = (255).toString(16); // "ff" - hex string\n\nImmutability:\n  const str = "hello";\n  str[0] = "H";           // silently fails (strict: TypeError)\n  console.log(str);       // "hello" - unchanged\n  // To "modify" a string, you must create a new one:\n  const upper = str.toUpperCase();  // "HELLO" - new string\n\nLength and indexing:\n  "hello".length    → 5\n  "hello"[0]        → "h"\n  "hello"[4]        → "o"\n  "hello"[-1]       → undefined  (negative index doesn\'t work like Python)\n  "hello".at(-1)    → "o"  (ES2022 .at() supports negative indexing!)\n\nEssential string methods:\n  "Hello World".toLowerCase()        → "hello world"\n  "Hello World".toUpperCase()        → "HELLO WORLD"\n  "  hello  ".trim()                 → "hello"\n  "  hello  ".trimStart()            → "hello  "\n  "  hello  ".trimEnd()              → "  hello"\n  "hello world".includes("world")    → true\n  "hello world".startsWith("hello")  → true\n  "hello world".endsWith("world")    → true\n  "hello world".indexOf("world")     → 6  (-1 if not found)\n  "hello world".slice(6)             → "world"\n  "hello world".slice(0, 5)          → "hello"\n  "hello world".split(" ")           → ["hello", "world"]\n  "ha".repeat(3)                     → "hahaha"\n  "5".padStart(3, "0")               → "005"',
    bullets: [
      '🔒 Strings are immutable - no method modifies the original, they return new strings',
      '📍 .at(-1): ES2022 negative indexing - gets last character cleanly',
      '✂️  .slice(start, end): extract substring - end is exclusive',
      '🔗 .split(sep): string → array; array.join(sep): array → string',
    ],
    tip: '.slice() vs .substring() vs .substr() - use only .slice(). slice(start, end) accepts negative indices, works as expected, is non-destructive. substring(start, end) swaps arguments if start > end (confusing). substr(start, length) is deprecated. The rule: always use .slice(). For "last N characters": str.slice(-N). For "first N characters": str.slice(0, N). For "from position 3 to end": str.slice(3).',
  },
  {
    type: 'theory',
    title: 'String Methods - The Complete Toolkit 🛠️',
    text: 'JavaScript has dozens of built-in string methods. Here are all the important ones organized by category.\n\nSearch and test:\n  str.includes(sub)              → boolean: contains substring?\n  str.startsWith(sub, pos?)      → boolean\n  str.endsWith(sub, len?)        → boolean\n  str.indexOf(sub, from?)        → first index or -1\n  str.lastIndexOf(sub, from?)    → last index or -1\n  str.search(regex)              → index or -1\n  str.match(regex)               → array of matches or null\n  str.matchAll(regex)            → iterator of all matches\n  str.test(str)                  → boolean (called on regex: /pat/.test(str))\n\nTransform (returns new string):\n  str.replace(sub|regex, rep)    → first match replaced\n  str.replaceAll(sub|regex, rep) → all matches replaced (ES2021)\n  str.toLowerCase()              → all lowercase\n  str.toUpperCase()              → all uppercase\n  str.trim()                     → remove whitespace both ends\n  str.padStart(len, fill?)       → pad to length from start\n  str.padEnd(len, fill?)         → pad to length from end\n  str.repeat(n)                  → repeat n times\n  str.normalize(form?)           → Unicode normalization\n\nExtract:\n  str.slice(start, end?)         → substring [start, end)\n  str.split(sep, limit?)         → array of parts\n  str.charAt(i)                  → character at index (same as str[i])\n  str.charCodeAt(i)              → UTF-16 code unit at index\n  str.codePointAt(i)             → Unicode code point (handles emoji)\n  String.fromCharCode(code)      → char from code unit\n  String.fromCodePoint(code)     → char from code point\n\nComparison:\n  str.localeCompare(other)       → -1/0/1 for sorting with locale support',
    bullets: [
      '🔄 str.replace(regex, fn): pass a function as second arg - powerful transforms',
      '🌍 str.localeCompare(): use for sorting strings correctly in different languages',
      '📝 str.padStart(5, "0"): zero-pad numbers - "5".padStart(3,"0") → "005"',
      '🔍 str.matchAll(regex): requires global flag /g - returns iterator, not array',
    ],
    tip: 'str.replace() only replaces the FIRST occurrence by default. To replace all occurrences before ES2021: use a regex with the global flag: str.replace(/old/g, "new"). With ES2021\'s str.replaceAll(): str.replaceAll("old", "new") - replaces every occurrence without needing a regex. If you pass a regex to replaceAll(), it MUST have the global /g flag, otherwise it throws TypeError. For simple global string replacement, replaceAll() is cleaner.',
  },
  {
    type: 'theory',
    title: 'Template Literals - Full Power Unleashed 🚀',
    text: 'Template literals (backticks) are more than just "strings with ${} interpolation." They are a full-featured string syntax.\n\nInterpolation - any expression in ${}:\n  const a = 5, b = 10;\n  `Sum: ${a + b}`              → "Sum: 15"\n  `Time: ${new Date().toLocaleTimeString()}`  → "Time: 3:45 PM"\n  `${isAdmin ? "Admin" : "User"}`             → conditional\n  `${arr.map(x => x*2).join(", ")}`           → computed\n  `${fn()}`                                    → function call\n\nMultiline strings:\n  const html = `\n      <div class="card">\n          <h2>${title}</h2>\n          <p>${body}</p>\n      </div>\n  `;\n  // Actual newlines in the string - no \\n needed\n\nNested template literals:\n  const rows = items.map(item =>\n      `<tr><td>${item.name}</td><td>${item.price}</td></tr>`\n  ).join("\\n");\n  const table = `<table>\\n${rows}\\n</table>`;\n\nTagged templates - the advanced feature:\n  // A tag is a function called with the template parts:\n  function highlight(strings, ...values) {\n      return strings.reduce((result, str, i) => {\n          const val = values[i - 1];\n          return result + `<mark>${val}</mark>` + str;\n      });\n  }\n  const name = "Alice", score = 95;\n  highlight`Student ${name} scored ${score} points.`\n  // → "Student <mark>Alice</mark> scored <mark>95</mark> points."\n\n  // String.raw - built-in tag that returns raw string:\n  String.raw`C:\\Users\\alice\\file`  → "C:\\\\Users\\\\alice\\\\file"\n  // Useful for Windows paths and regex strings',
    bullets: [
      '🔗 ${} accepts ANY expression - function calls, ternaries, method chains',
      '📝 Real newlines inside backticks - no \\n escape needed for multiline',
      '🏷️  Tagged templates: function tag`...` - called with (strings, ...values)',
      '📂 String.raw: built-in tag for raw strings - backslashes not processed',
    ],
    tip: 'Tagged template literals power some of the most popular JavaScript libraries. styled-components uses css`color: red;` to write actual CSS in JS with syntax highlighting. Apollo GraphQL uses gql`query { ... }` to parse GraphQL queries. sql-template-strings uses sql`SELECT * FROM users WHERE id = ${userId}` to safely parameterize queries (preventing SQL injection by keeping user values as parameters, not string concatenation). The tag receives strings and values separately - the values are never concatenated into the SQL string directly.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'Template literals support any JavaScript expression inside ${} - including function calls, arithmetic, and ternary operators. The __________ keyword before a template literal makes it a tagged template, calling the function with the string parts and interpolated values.',
    codeParts: ['// A tag function receives (strings array, ...values):\nfunction shout(strings, ...values) {\n    return strings.reduce((result, str, i) => {\n        return result + (values[i-1]?.toString().toUpperCase() ?? "") + str;\n    });\n}\n\nconst name = "alice";\nconst score = 95;\n\n// Tagged template - call the function:\nconst output = shout', 'Hello ${name}, you scored ${score}!', ';\nconsole.log(output); // "Hello ALICE, you scored 95!"'],
    answer: '`',
    tiles: ['`', '"', "'", '('],
  },
  {
    type: 'theory',
    title: 'boolean, undefined, and null - The Falsy Fundamentals ✅',
    text: 'These three types are small in size but critical to understand precisely.\n\nboolean - true or false:\n  const isReady = true;\n  const isDone = false;\n  // Comparison operators always return boolean:\n  5 > 3     → true\n  "a" === "b" → false\n  // Boolean() converts any value:\n  Boolean(0)         → false\n  Boolean("")        → false\n  Boolean(null)      → false\n  Boolean(undefined) → false\n  Boolean(NaN)       → false\n  Boolean(false)     → false\n  // Everything ELSE is truthy:\n  Boolean(1)         → true\n  Boolean("0")       → true  (non-empty string, even "false"!)\n  Boolean([])        → true  (empty array)\n  Boolean({})        → true  (empty object)\n\nundefined - declared but not assigned:\n  let x;              // x is undefined\n  function f() {}     // f() returns undefined (no return)\n  let obj = {};\n  obj.missingProp     // undefined (property doesn\'t exist)\n  function g(a) { return a; }\n  g()                 // undefined (argument not provided)\n\nnull - intentional absence:\n  let user = null;    // programmer explicitly says "no value here"\n  // Difference:\n  // undefined = "I haven\'t been set yet"\n  // null      = "I was intentionally set to nothing"\n\nnull vs undefined checks:\n  x == null           // true for BOTH null AND undefined (loose equality)\n  x === null          // true ONLY for null\n  x === undefined     // true ONLY for undefined\n  x == null           // the idiomatic "is null or undefined" check\n  // Common pattern:\n  if (user == null) { throw new Error("user required"); }',
    bullets: [
      '❌ Only 6 falsy values: false, 0, "", null, undefined, NaN',
      '✅ "0", [], {} are all TRUTHY - a common surprise',
      '🔵 undefined: not yet assigned. null: intentionally absent - different semantics',
      '🔍 x == null: checks for BOTH null and undefined - common idiomatic check',
    ],
    tip: 'The semantic difference between undefined and null matters for API design. If a function parameter is undefined, it typically means "the caller didn\'t provide it." If it\'s null, it means "the caller explicitly passed nothing." This distinction matters when using default parameters: function fn(x = "default") - defaults only trigger for undefined, not null. So fn(null) gets null, not "default". This is often the intended behavior but surprises people who expect null to also trigger defaults.',
  },
  {
    type: 'theory',
    title: 'Symbol - Unique Identifiers 🆔',
    text: 'Symbol is a primitive type introduced in ES6 for creating unique, non-string property keys. Every Symbol() call creates a completely unique value.\n\nCreating symbols:\n  const id1 = Symbol();            // unique symbol, no description\n  const id2 = Symbol("id");        // "id" is just a debug label\n  const id3 = Symbol("id");        // different from id2!\n  id2 === id3  → false             // ALWAYS unique, even same description\n  id2.toString() → "Symbol(id)"    // description in toString\n  id2.description → "id"           // ES2019: access description directly\n\nWhy Symbols exist - collision-free property keys:\n  const KEY = Symbol("key");\n  const obj = {};\n  obj[KEY] = "secret value";\n  obj[KEY]          → "secret value"\n  obj["key"]        → undefined   (Symbol key ≠ string key)\n  // No accidental property collision with string keys!\n\nSymbol.for() - global symbol registry:\n  const s1 = Symbol.for("shared");   // looks up or creates in global registry\n  const s2 = Symbol.for("shared");   // same symbol!\n  s1 === s2  → true\n  Symbol.keyFor(s1) → "shared"       // get key from global registry\n  // Different from Symbol("shared"): that\'s always new\n\nWell-known symbols - customizing JS behavior:\n  Symbol.iterator      // makes an object iterable with for...of\n  Symbol.toPrimitive   // custom type conversion\n  Symbol.hasInstance   // custom instanceof\n  Symbol.toStringTag   // custom Object.prototype.toString result\n  // Example: custom iterator\n  class Range {\n      constructor(from, to) { this.from = from; this.to = to; }\n      [Symbol.iterator]() {\n          let current = this.from;\n          const to = this.to;\n          return { next: () => current <= to\n              ? { value: current++, done: false }\n              : { value: undefined, done: true } };\n      }\n  }\n  [...new Range(1, 5)]  // [1, 2, 3, 4, 5]',
    bullets: [
      '🆔 Symbol(): guaranteed unique - Symbol("x") !== Symbol("x") always',
      '🔑 Use as object property keys to avoid naming collisions with string keys',
      '🌍 Symbol.for("key"): global registry - same key returns same symbol',
      '⚙️  Well-known symbols: Symbol.iterator, Symbol.toPrimitive customize JS behavior',
    ],
    tip: 'Symbol properties are not enumerable in most operations. They don\'t show up in for...in, Object.keys(), JSON.stringify(), or console.log(). They ARE accessible via Object.getOwnPropertySymbols(obj) and Reflect.ownKeys(obj). This "hidden" quality makes Symbols perfect for: metadata that shouldn\'t appear in normal iteration, library/framework internals that shouldn\'t conflict with user code, and the well-known symbols that extend language behavior.',
  },
  {
    type: 'theory',
    title: 'Type Conversion - Explicit and Implicit 🔄',
    text: 'JavaScript converts between types constantly. Understanding both explicit conversion (you do it) and implicit coercion (JS does it) prevents silent bugs.\n\nExplicit conversion - you control it:\n  // To Number:\n  Number("42")        → 42\n  Number("")          → 0\n  Number(true)        → 1\n  Number(false)       → 0\n  Number(null)        → 0\n  Number(undefined)   → NaN\n  Number("abc")       → NaN\n  Number([])          → 0\n  Number([5])         → 5\n  +"42"               → 42  (unary + shorthand)\n  parseInt("42.9px")  → 42  (stops at non-numeric)\n  parseFloat("3.14x") → 3.14\n  parseInt("0xff",16) → 255 (specify radix!)\n\n  // To String:\n  String(42)          → "42"\n  String(true)        → "true"\n  String(null)        → "null"\n  String(undefined)   → "undefined"\n  String([1,2,3])     → "1,2,3"\n  (42).toString()     → "42"\n  (255).toString(16)  → "ff"\n\n  // To Boolean:\n  Boolean(0)          → false  (and all other falsy values)\n  Boolean("hello")    → true   (and all other truthy values)\n  !!value             → boolean (double-negation shorthand)\n\nImplicit coercion - JS does it:\n  "5" + 3    → "53"  (+ prefers string concatenation)\n  "5" - 3    → 2     (- forces numeric)\n  "5" * "3"  → 15    (numeric context)\n  !!"hello"  → true  (!! coerces to boolean)',
    bullets: [
      '🔢 Number(null) = 0 but Number(undefined) = NaN - different behavior!',
      '📝 parseInt("42px") = 42 - stops at non-numeric character, useful for CSS values',
      '⚠️  Always specify radix in parseInt: parseInt("010") could be 8 (octal) or 10',
      '🔄 !! (double-bang): shortest way to convert any value to boolean',
    ],
    tip: 'Always pass a radix (base) to parseInt: parseInt("42", 10) not just parseInt("42"). Without a radix, older engines may interpret strings starting with "0" as octal (base 8): parseInt("010") could return 8 instead of 10. Modern engines default to base 10 for most inputs, but strings starting with "0x" are always treated as hex. Explicit radix = no surprises. ESLint\'s "radix" rule enforces this.',
  },
  {
    type: 'theory',
    title: 'typeof and instanceof - Type Checking in Practice 🔍',
    text: 'JavaScript offers multiple ways to check types. Each has different capabilities and appropriate use cases.\n\ntypeof - for primitives:\n  typeof value returns a string. Use for primitives.\n  typeof 42           → "number"\n  typeof "hello"      → "string"\n  typeof true         → "boolean"\n  typeof undefined    → "undefined"\n  typeof Symbol()     → "symbol"\n  typeof 42n          → "bigint"\n  typeof null         → "object"  ← bug: should be "null"\n  typeof {}           → "object"\n  typeof []           → "object"  ← use Array.isArray()\n  typeof function(){} → "function"\n\ninstanceof - for objects and class hierarchy:\n  [] instanceof Array     → true\n  {} instanceof Object    → true\n  new Date() instanceof Date → true\n  new Date() instanceof Object → true (Date inherits from Object)\n  [] instanceof Object    → true  (Array inherits from Object)\n  // Works across the prototype chain\n  // Does NOT work across iframes (different global scope)\n\nArray detection:\n  Array.isArray([])       → true   (best method)\n  Array.isArray({})       → false\n  [] instanceof Array     → true   (but fails across iframes)\n\nNull detection:\n  typeof null === "object"      // ← do NOT use this!\n  x === null                    // ← correct\n\nUniversal type checking:\n  Object.prototype.toString.call(42)      → "[object Number]"\n  Object.prototype.toString.call([])      → "[object Array]"\n  Object.prototype.toString.call(null)    → "[object Null]"\n  Object.prototype.toString.call(/regex/) → "[object RegExp]"\n  // Works for everything - reliable for all built-in types',
    bullets: [
      '🔍 typeof: use for primitives - returns "number","string","boolean","undefined","symbol","bigint"',
      '🏗️  instanceof: use for objects and class instances - checks prototype chain',
      '📋 Array.isArray(): the only reliable way to detect arrays',
      '🌐 Object.prototype.toString.call(x): universal type detection for built-ins',
    ],
    tip: 'instanceof fails across different JavaScript realms (iframes, Web Workers, VM contexts in Node.js). Each realm has its own Array, Object, etc. constructors - an array from an iframe is NOT instanceof the parent window\'s Array. This is why Array.isArray() exists - it was added specifically because Array.isArray([]) works correctly across all realms. If you\'re writing library code that might receive values from different realms, prefer Array.isArray() and Object.prototype.toString over instanceof.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'The most reliable way to detect if a value is an array - one that works even across iframes and different JavaScript realms - is Array.__________(value).',
    codeParts: ['const values = [1, 2, 3];\nconst obj = { length: 3 };\n\n// Array.isArray() - works everywhere:\nconsole.log(Array.', '(values));   // true\nconsole.log(Array.', '(obj));      // false\nconsole.log(Array.', '("hello")); // false\n\n// instanceof fails across iframes:\n// values instanceof Array  → might be false in another frame!'],
    answer: 'isArray',
    tiles: ['isArray', 'isType', 'check', 'detect'],
  },
  {
    type: 'theory',
    title: 'Variable Scope - Deep Dive with Examples 🔭',
    text: 'Scope determines where a variable is visible and accessible. JavaScript uses lexical (static) scope - determined by where code is WRITTEN, not where it is called.\n\nThe three scope levels with let/const:\n  // Global scope:\n  const GLOBAL = "everywhere";\n\n  function outer() {\n      // Function scope:\n      const funcVar = "inside outer";\n\n      if (true) {\n          // Block scope:\n          const blockVar = "inside if block";\n          console.log(GLOBAL);   // ✓ can access global\n          console.log(funcVar);  // ✓ can access outer function\n          console.log(blockVar); // ✓ in same block\n      }\n\n      console.log(GLOBAL);       // ✓\n      console.log(funcVar);      // ✓\n      // console.log(blockVar);  // ✗ ReferenceError - left the block\n  }\n\n  // console.log(funcVar);       // ✗ ReferenceError - left the function\n\nModule scope (ES modules):\n  // In a module (.mjs or <script type="module">):\n  const moduleVar = "visible only in this module";\n  // NOT added to window, NOT accessible from other scripts\n\nScope chain lookup - how JS resolves names:\n  const x = "global";\n  function outer() {\n      const x = "outer";\n      function inner() {\n          const x = "inner";\n          console.log(x);   // "inner" - local found first\n      }\n      inner();\n      console.log(x);       // "outer"\n  }\n  console.log(x);           // "global"\n  // JS searches: local → enclosing → ... → global → ReferenceError',
    bullets: [
      '🔭 Lexical scope: where you WRITE the code determines what it can access',
      '🔗 Scope chain: local → enclosing functions → global (inner can always see outer)',
      '📦 Block scope: let/const in {} - invisible outside the braces',
      '🌍 ES module scope: variables are NOT global even at top level',
    ],
    tip: 'The difference between function scope and block scope matters enormously in loops. A classic example: setTimeout in a loop. With var (function-scoped), all 5 callbacks share one variable that ends up as 5. With let (block-scoped), each iteration creates a new binding, so each callback captures its own value. This is the most commonly cited reason for switching from var to let - block scoping makes closure behavior in loops predictable and correct.',
  },
  {
    type: 'theory',
    title: 'Variable Best Practices and Common Patterns 🏆',
    text: 'Professional JavaScript code follows consistent patterns for variable usage that maximize readability and prevent bugs.\n\n1. Declare at the top of their scope (even with let/const):\n  function processUser(id) {\n      const user = fetchUser(id);    // declared where first used is fine\n      // but don\'t declare later in a long function - hard to find\n  }\n\n2. One variable per declaration:\n  // BAD:\n  let a = 1, b = 2, c = 3;\n  // GOOD:\n  const a = 1;\n  const b = 2;\n  const c = 3;\n\n3. Descriptive names - no single letters except loop counters:\n  // BAD:\n  const d = new Date();\n  const u = getUser();\n  // GOOD:\n  const createdAt = new Date();\n  const currentUser = getUser();\n\n4. Avoid magic numbers - use named constants:\n  // BAD:\n  if (score > 70) { ... }\n  // GOOD:\n  const PASSING_SCORE = 70;\n  if (score > PASSING_SCORE) { ... }\n\n5. Destructure immediately for clarity:\n  // BAD:\n  const user = getUser();\n  const name = user.name;\n  const age = user.age;\n  // GOOD:\n  const { name, age } = getUser();\n\n6. Short-circuit for conditionals defaults:\n  const label = value ?? "Default";   // null/undefined → "Default"\n  const port = config.port ?? 3000;\n\n7. Avoid global variables:\n  // Wrap in IIFE or use ES modules\n  // Namespace if globals are unavoidable:\n  const MyApp = { version: "1.0", config: {} };',
    bullets: [
      '📏 One declaration per line - easier to comment, diff, and reorder',
      '📖 Descriptive names: createdAt not d, currentUser not u',
      '🔢 Named constants: PASSING_SCORE = 70 not magic number 70 scattered in code',
      '📦 Destructure immediately: const {name, age} = user - cleaner than user.name each time',
    ],
    tip: 'Magic numbers are unnamed numeric (or string) literals scattered throughout code. "if (retries > 3)" and "if (status === 404)" - what is 3? What does 404 mean here? Replace them with named constants: const MAX_RETRIES = 3 and const HTTP_NOT_FOUND = 404. Now the meaning is documented in the name, refactoring changes one place, and searching for MAX_RETRIES finds every place that logic is referenced. Named constants also enable your editor\'s "find all references" feature.',
  },
  {
    type: 'complete',
    title: 'Lesson Complete! 🎉',
    text: 'Outstanding - you\'ve mastered JavaScript Variables and Data Types at full depth!\n\n✅ What is a variable - memory binding, primitives by value, objects by reference\n✅ var - function-scoped, hoisted as undefined, re-declarable, window pollution, classic loop bug\n✅ let - block-scoped, TDZ, reassignable, no re-declaration, fixes var\'s loop closure bug\n✅ const - block-scoped, non-reassignable, must initialize, object properties still mutable\n✅ Object.freeze() - makes properties non-writable; shallow only; const ≠ immutable\n✅ var vs let vs const - complete comparison: scope, hoisting, reassignment, re-declaration, window\n✅ All 8 data types - 7 primitives + object; typeof for each; the typeof null bug\n✅ number type - 64-bit IEEE 754; all numbers are floats; 0.1+0.2 imprecision; NaN behavior\n✅ Number special values - Infinity, -Infinity, NaN; Number.isNaN() vs global isNaN()\n✅ Number.MAX_SAFE_INTEGER - beyond 2^53-1, precision lost; when to use BigInt\n✅ BigInt - "n" suffix; arithmetic; cannot mix with number; 10n/3n = 3n truncation\n✅ string type - immutable UTF-16; .at(-1); .slice vs .substring; complete methods reference\n✅ Template literals - ${any expression}, real multiline, tagged templates, String.raw\n✅ boolean - truthy/falsy rules; all 6 falsy values; "0" [] {} are truthy\n✅ undefined vs null - "not yet set" vs "intentionally absent"; x == null checks both\n✅ Symbol - always unique; Symbol.for() global registry; well-known symbols (Symbol.iterator)\n✅ Type conversion - Number(), String(), Boolean(), parseInt(radix!), !!\n✅ typeof vs instanceof vs Array.isArray - when to use each\n✅ Scope deep dive - lexical scope, scope chain, block/function/module/global\n✅ Variable best practices - const default, named constants, destructure immediately, descriptive names',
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
              display: 'inline-block', minWidth: 96, padding: '1px 10px',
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

export default function JSVariablesLessonPage() {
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
