import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

const MAX_HEARTS = 5;

const SLIDES = [
  {
    type: 'theory',
    title: 'What Is JavaScript? The Language of the Web ⚡',
    text: 'JavaScript (JS) is the only programming language that runs natively inside every web browser. It is what makes web pages interactive - responding to clicks, updating content without reloading, animating elements, validating forms, and communicating with servers in real time.\n\nA brief history:\n  1995 - Brendan Eich created JavaScript in just 10 days at Netscape. Originally called "Mocha" then "LiveScript," it was renamed JavaScript as a marketing tie-in to Java (though the two languages are completely unrelated).\n  1997 - Standardized as ECMAScript (ES) by ECMA International. The standard is maintained by TC39.\n  2009 - Node.js brings JavaScript to servers - JS can now run outside browsers.\n  2015 - ES6 (ES2015): the largest update ever. Classes, arrow functions, let/const, modules, promises, destructuring, template literals. Modern JS begins here.\n  2016–present - Annual releases (ES2016, ES2017, ...) add new features every year.\n\nWhat JavaScript is used for today:\n  🌐 Frontend web - interactive UIs (React, Vue, Angular all run on JS)\n  🖥️  Backend server - Node.js powers APIs at Netflix, LinkedIn, PayPal\n  📱 Mobile apps - React Native, Ionic\n  🖥️  Desktop apps - Electron (VS Code, Slack, Discord are Electron apps)\n  🎮 Games - browser games, Three.js 3D graphics\n  🤖 Machine learning - TensorFlow.js runs ML models in the browser',
    bullets: [
      '⚡ JavaScript is the ONLY language that runs natively in every web browser',
      '📜 ECMAScript is the official standard; "ES6" = ECMAScript 2015 = modern JS',
      '🖥️  Node.js lets JS run on servers - same language, front and back end',
      '🌍 Most-used programming language on GitHub for 10+ consecutive years',
    ],
    tip: 'Don\'t let the name confuse you - JavaScript and Java are completely different languages with different designs, syntax, and use cases. The name "JavaScript" was a marketing decision in 1995 when Java was extremely popular. Java is a compiled, statically typed, object-oriented language. JavaScript is an interpreted, dynamically typed, multi-paradigm language. They are as related as "car" and "carpet."',
  },
  {
    type: 'theory',
    title: 'How JavaScript Runs - Engines and the Event Loop 🔬',
    text: 'Understanding HOW JavaScript executes is essential for writing correct, performant code.\n\nJavaScript Engines:\n  Every browser ships a JavaScript engine - a program that compiles and executes JS code.\n  Chrome/Edge/Node.js - V8 (written in C++, by Google)\n  Firefox - SpiderMonkey (Mozilla)\n  Safari - JavaScriptCore (Apple)\n\nWhat a JS engine does:\n  1. Parse - convert source code to an Abstract Syntax Tree (AST)\n  2. Compile (JIT) - Just-In-Time compile to machine code on the fly\n  3. Optimize - profile running code and recompile hot paths more aggressively\n  4. Execute - run the machine code\n\nJavaScript is single-threaded:\n  JS runs on ONE thread - it can only execute ONE thing at a time.\n  There is no parallel execution within a JS program.\n\nThe Event Loop:\n  JS handles concurrency through the event loop, not threads.\n  Call Stack - where function calls are tracked (LIFO stack)\n  Web APIs / Node APIs - handle async work (timers, HTTP, I/O) off the main thread\n  Task Queue (Macrotask) - completed async callbacks waiting to run (setTimeout, setInterval)\n  Microtask Queue - high-priority callbacks (Promise.then, queueMicrotask)\n\n  Order: call stack drains → ALL microtasks run → ONE macrotask runs → repeat\n\nThis design means:\n  • I/O and timers don\'t block the main thread\n  • But CPU-heavy synchronous code WILL block everything (freeze the UI)',
    bullets: [
      '⚙️  V8 (Chrome/Node), SpiderMonkey (Firefox), JavaScriptCore (Safari) - all different engines',
      '🧵 Single-threaded: one call stack, one thing at a time - no parallel execution',
      '🔄 Event loop: call stack → microtasks → one macrotask → repeat',
      '⚡ JIT compilation: V8 profiles and recompiles hot code paths to machine code',
    ],
    tip: 'The event loop explains one of JS\'s most confusing behaviors: setTimeout(fn, 0) does NOT run fn immediately. It schedules fn as a macrotask that runs AFTER the current call stack drains AND all pending microtasks complete. So if you have a long-running synchronous loop, fn will be delayed until it finishes. This is why "don\'t block the event loop" is the #1 performance rule in JavaScript.',
  },
  {
    type: 'theory',
    title: 'Running JavaScript - Browser, Node, and the Console 🖥️',
    text: 'JavaScript runs in two main environments: the browser and Node.js. Each provides different global objects and capabilities.\n\nIn the browser - three ways to include JS:\n  1. Inline <script> tag:\n     <script>\n       console.log("Hello from inline JS!");\n     </script>\n\n  2. External file (recommended):\n     <script src="app.js" defer></script>\n     <!-- defer: download in background, run after HTML parses -->\n     <!-- async: download in background, run immediately when ready -->\n\n  3. Browser console (DevTools):\n     Press F12 → Console tab → type JS directly\n     Perfect for quick experiments and debugging\n\nScript loading attributes:\n  <script>              - blocks HTML parsing while downloading AND executing (avoid)\n  <script defer>        - downloads async, executes IN ORDER after HTML parsed (recommended)\n  <script async>        - downloads async, executes immediately when ready (for independent scripts)\n  <script type="module">- ES modules; always deferred; strict mode by default\n\nIn Node.js - run JS from the command line:\n  node script.js           # run a file\n  node                     # open REPL (interactive shell)\n  node -e "console.log(1+1)"  # run inline expression\n\nBrowser globals (not available in Node):\n  window, document, navigator, location, history, fetch, alert\n\nNode.js globals (not in browser):\n  process, __dirname, __filename, require, Buffer, global',
    bullets: [
      '📄 <script defer>: best practice for loading external JS - non-blocking, ordered',
      '🔧 Browser DevTools console: F12 → Console - run JS instantly, no setup needed',
      '🖥️  Node.js REPL: type "node" in terminal for an interactive JS shell',
      '⚠️  window and document only exist in browsers - not in Node.js',
    ],
    tip: 'Always use <script defer src="app.js"> instead of <script src="app.js"> without attributes. A bare script tag pauses HTML parsing to download and execute the script - causing a "render block" that slows page load. With defer, the browser downloads the file in parallel while parsing HTML, then executes it after parsing completes. For scripts that don\'t need the DOM (analytics, ads), async is fine too.',
  },
  {
    type: 'theory',
    title: 'Your First JavaScript Program - Syntax Foundations 📝',
    text: 'Let\'s learn JavaScript syntax through practical examples. JS syntax is C-family (similar to Java, C++, C#).\n\nStatements and semicolons:\n  console.log("Hello, World!");  // statement ends with ;\n  let x = 5;                     // variable declaration\n  // Semicolons: recommended, technically optional (ASI inserts them automatically)\n  // But ASI has edge cases - always use semicolons in production code\n\nComments:\n  // Single-line comment\n  /* Multi-line\n     comment */\n  /** JSDoc comment - used for documentation and IDE tooltips */\n\nconsole methods - your main debug/output tool:\n  console.log("Hello");         // standard output\n  console.log(1, 2, "three");   // multiple values, space-separated\n  console.log({name:"Alice"});  // objects printed as expandable tree\n  console.error("Oops!");       // red error styling in browser\n  console.warn("Careful");      // yellow warning styling\n  console.table([{a:1},{a:2}]); // renders array of objects as table\n  console.time("loop");         // start timer\n  console.timeEnd("loop");      // print elapsed time\n  console.dir(document.body);   // show object as interactive tree\n\nStrings - three quote styles:\n  \'single quotes\'           // traditional\n  "double quotes"           // also traditional\n  `template literals`       // ES6 - allows multiline and ${expressions}\n  `Hello, ${name}!`         // interpolation\n  `${1 + 2} = three`        // any expression inside ${}\n  `Line 1\n  Line 2`                   // real newlines inside backticks',
    bullets: [
      '📝 Semicolons: optional due to ASI, but recommended - use them consistently',
      '💬 console.log() is your primary tool for output and debugging in JS',
      '🔤 Template literals (backticks): interpolation with ${} and real multiline strings',
      '⚠️  console.log(obj) shows the LIVE object - the value at the time you expand it',
    ],
    tip: 'Automatic Semicolon Insertion (ASI) is one of JS\'s most notorious footguns. JS automatically inserts a semicolon before a newline in most cases - but NOT all. The classic broken example: "return\\n  myValue" - JS inserts a semicolon after "return" and returns undefined! The rule to avoid all ASI surprises: always write your own semicolons, and never start a line with (, [, `, +, -, or /.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'Template literals use __________ (backticks) instead of quotes. They allow embedding expressions with ${} and support real multiline strings.',
    codeParts: ['const name = "Alice";\nconst score = 95;\n\n// Template literal with interpolation:\nconst message = ', 'Congratulations ${name}, you scored ${score}/100!', ';\n\nconsole.log(message);\n// Output: Congratulations Alice, you scored 95/100!'],
    answer: '`',
    tiles: ['`', '"', "'", '//'],
  },
  {
    type: 'theory',
    title: 'Variables - var, let, and const in Full Detail 📦',
    text: 'JavaScript has three ways to declare variables. Understanding the differences is critical - they have different scoping, hoisting, and reassignment rules.\n\nvar - the original (pre-ES6), avoid in modern JS:\n  var x = 10;\n  var x = 20;    // re-declaration allowed - no error!\n  x = 30;        // reassignment allowed\n  // Scope: FUNCTION-scoped (not block-scoped!)\n  if (true) { var leaks = 1; }\n  console.log(leaks);  // 1 - var leaks out of the if block!\n  // Hoisting: var declarations hoisted to top of function, initialized to undefined\n\nlet - block-scoped, reassignable (ES6+):\n  let count = 0;\n  count = 1;       // reassignment ✓\n  // let count = 2; // SyntaxError: cannot re-declare\n  // Block scope:\n  if (true) { let block = 99; }\n  // console.log(block);  // ReferenceError - not accessible outside block\n  // Temporal Dead Zone: let is hoisted but NOT initialized\n  // console.log(y);  // ReferenceError (TDZ)\n  let y = 5;\n\nconst - block-scoped, not reassignable (ES6+):\n  const PI = 3.14159;\n  // PI = 3;     // TypeError: Assignment to constant variable\n  // const PI;  // SyntaxError: missing initializer\n  // IMPORTANT: const does NOT make objects/arrays immutable!\n  const user = { name: "Alice" };\n  user.name = "Bob";    // ✓ - modifying the OBJECT is fine\n  user.age = 30;        // ✓ - adding properties is fine\n  // user = {};         // ✗ - can\'t reassign the VARIABLE\n\nBest practice:\n  • Use const by default - communicates "this reference won\'t change"\n  • Use let when you need to reassign (loop counters, accumulating values)\n  • Never use var in new code - its function-scope and hoisting cause bugs',
    bullets: [
      '🔒 const: cannot reassign the variable - but CAN mutate the object it points to',
      '📦 let: block-scoped - lives only inside the { } it was declared in',
      '⚠️  var: function-scoped, hoisted, re-declarable - source of many classic JS bugs',
      '✅ Rule: const by default → let only if you need to reassign → never var',
    ],
    tip: 'The Temporal Dead Zone (TDZ) is why let and const feel "not hoisted" even though they are. When a block is entered, JS registers all let/const declarations but does NOT initialize them. Accessing them before their declaration line throws ReferenceError - not the undefined you\'d get from var hoisting. This is intentional: the TDZ forces you to declare variables before using them, preventing bugs that var\'s "undefined hoisting" would silently hide.',
  },
  {
    type: 'theory',
    title: 'Data Types - JavaScript\'s Type System in Full 🔢',
    text: 'JavaScript has 8 data types: 7 primitives and 1 non-primitive (object).\n\nPrimitive types (immutable, stored by value):\n  number    - 64-bit IEEE 754 float. Integers AND decimals in ONE type.\n              0.1 + 0.2 !== 0.3  (same floating-point issue as all languages)\n              Special values: Infinity, -Infinity, NaN (Not a Number)\n              NaN !== NaN  ← NaN is not equal to itself! Use Number.isNaN()\n              Safe integer range: Number.MAX_SAFE_INTEGER = 2^53 - 1\n\n  bigint    - arbitrary precision integers (ES2020)\n              const huge = 9999999999999999n;  // "n" suffix\n              Cannot mix with regular numbers: 1n + 1  → TypeError\n\n  string    - immutable sequence of UTF-16 code units\n              "Alice"[0]  → "A"  (zero-indexed access)\n              "Alice".length  → 5\n\n  boolean   - true or false\n  undefined - a variable declared but not yet assigned a value\n  null      - intentional absence of a value (typeof null === "object" - a historic JS bug)\n  symbol    - unique, immutable identifier (ES6, for object property keys)\n\nNon-primitive type:\n  object    - collections of key-value pairs: {}, [], functions, Date, RegExp, Map, Set\n              Arrays ARE objects: typeof [] === "object"\n              Functions ARE objects: typeof function(){} === "function" (special case)\n\ntypeof operator:\n  typeof 42          → "number"\n  typeof "hi"        → "string"\n  typeof true        → "boolean"\n  typeof undefined   → "undefined"\n  typeof null        → "object"   ← the famous JS bug (should be "null")\n  typeof {}          → "object"\n  typeof []          → "object"   ← use Array.isArray() to detect arrays\n  typeof function(){} → "function"',
    bullets: [
      '🔢 Only ONE number type - floats and integers both use 64-bit IEEE 754',
      '⚠️  typeof null === "object" is a 25-year-old JS bug - use x === null to check for null',
      '🆔 Symbol: guaranteed unique - Symbol("id") !== Symbol("id") always',
      '📋 Arrays and functions are objects - use Array.isArray() to distinguish',
    ],
    tip: 'NaN (Not a Number) is the most confusing value in JavaScript. NaN !== NaN is true - NaN is the only value in JS that is not equal to itself. So typeof NaN === "number" (NaN is a number type!) and NaN !== NaN. This means you CANNOT check for NaN with ===. Always use Number.isNaN(x) (not the global isNaN() which coerces its argument first). Number.isNaN(NaN) → true; Number.isNaN("hello") → false.',
  },
  {
    type: 'theory',
    title: 'Type Coercion - JavaScript\'s Most Misunderstood Feature 🔄',
    text: 'Type coercion is JavaScript automatically converting values from one type to another. It causes surprising behavior that every JS developer must understand.\n\nImplicit coercion - JS converts types for you:\n  // String concatenation wins over addition:\n  "5" + 3       → "53"   (number coerced to string)\n  "5" - 3       → 2      (string coerced to number - subtraction always numeric)\n  "5" * "3"     → 15     (both coerced to number)\n\n  // Comparisons:\n  "5" == 5      → true   (== coerces types)\n  null == 0     → false  (null only equals null or undefined with ==)\n  null == undefined → true  (special rule)\n  NaN == NaN    → false  (NaN never equals anything)\n\nTruthy and Falsy values:\n  // Falsy (coerce to false in boolean context):\n  false, 0, -0, 0n, "", null, undefined, NaN\n  // Everything else is truthy - including:\n  "0"    → truthy (non-empty string)\n  []     → truthy (empty array)\n  {}     → truthy (empty object)\n  "false"→ truthy (non-empty string)\n\nExplicit coercion - convert yourself:\n  Number("42")     → 42\n  Number("abc")    → NaN\n  Number(true)     → 1\n  Number(null)     → 0\n  String(42)       → "42"\n  Boolean(0)       → false\n  Boolean("hello") → true\n  parseInt("3.7")  → 3   (integer only)\n  parseFloat("3.7")→ 3.7\n\nThe golden rule - use === (strict equality), NEVER ==:\n  === checks value AND type - no coercion\n  ==  checks value only after coercion - surprising results',
    bullets: [
      '⚠️  "5" + 3 = "53" but "5" - 3 = 2 - + triggers string concat, - forces numeric',
      '🔒 Always use === (strict equality) - == with coercion causes hard-to-find bugs',
      '❌ Falsy: false, 0, "", null, undefined, NaN - only these 7 values are falsy',
      '✅ Truthy: "0", [], {} - non-empty string, empty array, empty object are ALL truthy',
    ],
    tip: '"0" is truthy in JavaScript, but Number("0") is 0 which is falsy. This trips up every developer. Also: [] == false is true (both coerce to 0), but [] is truthy in a boolean context (if ([]) runs the if block). The == operator\'s coercion rules are a labyrinthine spec - the simplest fix is to always use === and never rely on implicit coercion.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'JavaScript has two equality operators. __________ is strict equality - it checks both value AND type without coercion, and should always be preferred over == which coerces types.',
    codeParts: ['// Strict equality (===) - no coercion:\nconsole.log(5 ', ' 5);      // true  - same value, same type\nconsole.log(5 ', ' "5");    // false - different types\nconsole.log(null ', ' undefined); // false\n\n// Loose equality (==) - with coercion (avoid!):\nconsole.log(5 == "5");      // true  - string coerced to number\nconsole.log(null == undefined); // true  - special rule'],
    answer: '===',
    tiles: ['===', '==', '!==', '=>'],
  },
  {
    type: 'theory',
    title: 'Operators - Complete Reference ⚙️',
    text: 'JavaScript operators cover arithmetic, comparison, logical, assignment, and modern ES6+ additions.\n\nArithmetic:\n  +  addition / string concat    5 + 3 → 8,  "a" + "b" → "ab"\n  -  subtraction                 5 - 3 → 2\n  *  multiplication              5 * 3 → 15\n  /  division (always float)     7 / 2 → 3.5  (unlike Python 2)\n  %  remainder/modulo            7 % 3 → 1\n  ** exponentiation (ES2016)     2 ** 10 → 1024\n  ++ increment (prefix/postfix)  ++x (pre: increment then use), x++ (post: use then increment)\n  -- decrement                   same behavior as ++\n\nAssignment:\n  =   assign         x = 5\n  +=  add-assign     x += 3  → x = x + 3\n  -=  subtract-assign  x -= 3\n  *=  multiply-assign  x *= 3\n  **= exponent-assign  x **= 2\n  ??= nullish assign (ES2021)  x ??= default  (only assigns if x is null/undefined)\n  ||= logical OR assign  x ||= default (assigns if x is falsy)\n  &&= logical AND assign x &&= value  (assigns if x is truthy)\n\nComparison (all return boolean):\n  === strict equal    !== strict not-equal\n  ==  loose equal     !=  loose not-equal\n  >   greater than    <   less than\n  >=  greater/equal   <=  less/equal\n\nLogical:\n  &&  AND: returns first falsy value, or last value if all truthy\n  ||  OR:  returns first truthy value, or last value if all falsy\n  !   NOT: negates boolean\n  ??  Nullish coalescing (ES2020): returns right side ONLY if left is null/undefined',
    bullets: [
      '🔢 7 / 2 = 3.5 in JS (not 3) - there\'s only one number type',
      '⚡ ?? (nullish coalescing): safer than || when 0 or "" are valid values',
      '🔗 && short-circuits: a && b() - b() only called if a is truthy',
      '✂️  ??= only assigns if the variable is null or undefined - great for defaults',
    ],
    tip: 'Prefer ?? over || for default values when 0 or "" are legitimate. "const port = userPort || 3000" would use 3000 even if userPort is 0 (a valid port), because 0 is falsy. "const port = userPort ?? 3000" only uses 3000 if userPort is null or undefined. This is one of the most practically useful ES2020 additions - use ?? whenever null/undefined means "not set."',
  },
  {
    type: 'theory',
    title: 'Control Flow - if / else / switch / ternary 🔀',
    text: 'JavaScript control flow closely mirrors other C-family languages with a few JS-specific nuances.\n\nif / else if / else:\n  const score = 85;\n  if (score >= 90) {\n      console.log("A");\n  } else if (score >= 80) {\n      console.log("B");    // this runs\n  } else if (score >= 70) {\n      console.log("C");\n  } else {\n      console.log("F");\n  }\n\nTernary operator - inline conditional:\n  const label = score >= 60 ? "Pass" : "Fail";\n  // condition ? valueIfTrue : valueIfFalse\n  // Great for single expressions - avoid nesting ternaries\n\nSwitch statement:\n  switch (day) {\n      case "Mon":\n      case "Tue":             // fallthrough - both hit this\n          console.log("Weekday");\n          break;              // REQUIRED - without it, falls to next case\n      case "Sat":\n      case "Sun":\n          console.log("Weekend");\n          break;\n      default:\n          console.log("Unknown");\n  }\n  // switch uses === (strict equality) for comparisons\n\nOptional chaining ?. (ES2020) - safe property access:\n  const city = user?.address?.city;  // undefined if user or address is null/undefined\n  const len = arr?.length;            // no error if arr is null\n  user?.greet?.();                    // safe method call\n  // Without ?.: user.address.city → TypeError if user is null',
    bullets: [
      '⚠️  switch cases fall through without break - always add break (unless intentional)',
      '🎯 switch uses === - "3" and 3 are different cases',
      '🔗 Optional chaining ?. : safely access nested properties that might be null/undefined',
      '❓ Ternary: one-liner for simple if/else - never nest more than one level deep',
    ],
    tip: 'Optional chaining (?.) was one of the most requested JavaScript features for years. Before it, deep object access required: user && user.address && user.address.city - a chain of && guards. Now: user?.address?.city. If any step is null or undefined, it short-circuits and returns undefined instead of throwing TypeError. Combine with ??: user?.address?.city ?? "Unknown City" gives a default.',
  },
  {
    type: 'theory',
    title: 'Functions - Declarations, Expressions, and Arrow Functions 🔧',
    text: 'JavaScript has multiple syntaxes for defining functions, each with different behavior.\n\nFunction Declaration - hoisted, named:\n  function greet(name) {\n      return `Hello, ${name}!`;\n  }\n  greet("Alice");   // "Hello, Alice!"\n  // Declarations are FULLY hoisted - can call before the definition line\n\nFunction Expression - not hoisted:\n  const double = function(x) { return x * 2; };\n  // Not hoisted - must define before calling\n  // Can be anonymous (no name after "function")\n\nArrow Function (ES6) - concise, lexical this:\n  const double = x => x * 2;               // single param, implicit return\n  const add = (a, b) => a + b;             // multiple params\n  const getUser = () => ({ name: "Alice" });// return object: wrap in ()\n  const multiLine = (x) => {\n      const result = x * 2;\n      return result;     // need explicit return with {}\n  };\n\nKey difference - this binding:\n  // Regular functions: "this" depends on HOW the function is called\n  // Arrow functions: "this" is LEXICALLY bound - inherits from surrounding scope\n\n  const timer = {\n      count: 0,\n      start() {\n          setInterval(() => {\n              this.count++;         // arrow: this = timer object ✓\n              console.log(this.count);\n          }, 1000);\n      }\n  };\n\nDefault parameters (ES6):\n  function greet(name = "World", punct = "!") {\n      return `Hello, ${name}${punct}`;\n  }\n  greet()           // "Hello, World!"\n  greet("Alice")    // "Hello, Alice!"\n  greet("Bob", ".") // "Hello, Bob."',
    bullets: [
      '⬆️  Function declarations are hoisted - can be called above their definition',
      '➡️  Arrow functions: no own "this" - inherits from enclosing scope (crucial!)',
      '📦 Default parameters: function f(x = 0) - used when argument is undefined',
      '🔄 Arrow with implicit return: x => x*2 - single expression, no braces needed',
    ],
    tip: 'The "this" difference between regular and arrow functions is the most important distinction. Regular functions get their own "this" based on call site. Arrow functions capture "this" from the surrounding lexical scope at definition time. In class methods and object methods that use callbacks (setTimeout, event listeners, forEach), arrow functions solve the "lost this" problem that plagued JS developers for years before ES6.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'Arrow functions use the __________ symbol between parameters and the function body. For a single expression, the return is implicit - no braces or return keyword needed.',
    codeParts: ['// Arrow function syntax:\nconst square = x ', ' x * x;\nconst add = (a, b) ', ' a + b;\nconst greet = name ', ' `Hello, ${name}!`;\n\nconsole.log(square(5));       // 25\nconsole.log(add(3, 4));       // 7\nconsole.log(greet("Alice"));  // Hello, Alice!'],
    answer: '=>',
    tiles: ['=>', '->', '::', '->'],
  },
  {
    type: 'theory',
    title: 'Scope and Closures in JavaScript 🔭',
    text: 'JavaScript uses lexical scoping - a function\'s scope is determined by where it is WRITTEN in the source code, not where it is called.\n\nScope types:\n  Global scope - accessible everywhere\n  Function scope - var declarations, accessible within the function\n  Block scope - let/const, accessible within { }\n  Module scope - ES modules have their own scope (not global)\n\nScope chain:\n  let x = "global";\n  function outer() {\n      let x = "outer";\n      function inner() {\n          let x = "inner";\n          console.log(x);   // "inner" - local found first\n      }\n      inner();\n      console.log(x);       // "outer"\n  }\n  console.log(x);           // "global"\n\nClosures:\nA closure is a function that retains access to its enclosing scope even after the outer function returns.\n\n  function makeCounter(start = 0) {\n      let count = start;    // captured by the returned function\n      return {\n          increment: () => ++count,\n          decrement: () => --count,\n          value: () => count,\n      };\n  }\n\n  const c = makeCounter(10);\n  c.increment();  // 11\n  c.increment();  // 12\n  c.decrement();  // 11\n  c.value();      // 11\n  // "count" is private - only accessible through the returned methods\n\nClosures enable:\n  • Data privacy (private variables)\n  • Factory functions\n  • Memoization / caching\n  • Event handlers that remember state',
    bullets: [
      '🔭 Lexical scope: scope is determined by WHERE code is written, not called',
      '🔗 Closure: inner function retains access to outer function\'s variables after it returns',
      '🔒 Closures create private state - variables only accessible through returned functions',
      '⛓️  Scope chain: JS looks local → enclosing → global until it finds the name',
    ],
    tip: 'Closures are the mechanism behind many modern JavaScript patterns. React hooks use closures - useState\'s setter function closes over the state slot. Module patterns use closures for private state. Event handlers close over variables from their creation context. Every time you pass a callback or return a function from a function in JS, you\'re likely using closures. Understanding them is essential for intermediate-to-advanced JS.',
  },
  {
    type: 'theory',
    title: 'Arrays - Creation, Access, and Core Methods 📋',
    text: 'Arrays in JavaScript are dynamic, zero-indexed, ordered lists that can hold any mix of types.\n\nCreation:\n  const empty  = [];                           // empty array\n  const nums   = [1, 2, 3, 4, 5];\n  const mixed  = [1, "two", true, null, {x:1}]; // any types\n  const matrix = [[1,2],[3,4],[5,6]];           // 2D array\n  const filled = new Array(5).fill(0);          // [0,0,0,0,0]\n\nAccess and modification:\n  nums[0]           // 1 - zero-indexed\n  nums[nums.length-1] // 5 - last element\n  nums.at(-1)       // 5 - ES2022 negative indexing (cleaner!)\n  nums[0] = 10;     // modify in place\n  nums.length       // 5\n\nMutation methods (modify the original array):\n  arr.push(val)     // add to END - returns new length\n  arr.pop()         // remove from END - returns removed element\n  arr.unshift(val)  // add to START - returns new length (slow - shifts all)\n  arr.shift()       // remove from START - returns element (slow - shifts all)\n  arr.splice(i, n, ...vals) // remove n elements at index i, optionally insert vals\n  arr.reverse()     // reverse in place\n  arr.sort()        // sort in place (default: lexicographic - ["1","10","2"]!)\n  arr.sort((a,b) => a - b) // numeric sort (ascending)\n  arr.fill(val, start, end)\n\nNon-mutation methods (return new array/value):\n  arr.slice(start, end)   // copy a portion [start, end)\n  arr.concat(arr2)        // join arrays\n  arr.join(sep)           // → string: [1,2,3].join("-") → "1-2-3"\n  arr.indexOf(val)        // first index of val, or -1\n  arr.includes(val)       // true/false',
    bullets: [
      '🔢 Arrays are 0-indexed - first element is [0], last is [length-1]',
      '⚡ arr.at(-1) - ES2022 negative indexing - much cleaner than arr[arr.length-1]',
      '⚠️  Default .sort() is lexicographic - [10,9,2].sort() → [10,2,9]! Always provide comparator',
      '🔄 push/pop (end) are O(1); unshift/shift (start) are O(n) - prefer end operations',
    ],
    tip: 'arr.sort() without a comparator sorts by converting elements to strings and comparing UTF-16 values. So [10, 9, 2].sort() returns [10, 2, 9] - "10" comes before "2" alphabetically. ALWAYS provide a comparator for numeric sorts: arr.sort((a, b) => a - b) for ascending, arr.sort((a, b) => b - a) for descending. This is one of the most common JS gotchas in coding interviews.',
  },
  {
    type: 'theory',
    title: 'Array Higher-Order Methods - map, filter, reduce and more 🔬',
    text: 'These methods take callback functions and form the backbone of functional JS programming. They are among the most important methods to master.\n\nmap - transform every element, return new array:\n  const nums = [1, 2, 3, 4, 5];\n  const doubled = nums.map(x => x * 2);       // [2,4,6,8,10]\n  const strings = nums.map(x => `Item ${x}`); // ["Item 1",...]\n  const lengths = ["cat","elephant"].map(w => w.length); // [3,8]\n\nfilter - keep elements matching a condition:\n  const evens = nums.filter(x => x % 2 === 0);  // [2,4]\n  const long  = words.filter(w => w.length > 4); // words longer than 4\n\nreduce - fold array to a single value:\n  const sum  = nums.reduce((acc, x) => acc + x, 0);  // 15\n  const max  = nums.reduce((a, b) => a > b ? a : b);  // 5\n  const freq = ["a","b","a","c","b","a"].reduce((acc, ch) => {\n      acc[ch] = (acc[ch] || 0) + 1;\n      return acc;\n  }, {});  // {a:3, b:2, c:1}\n\nfind / findIndex - first match:\n  const first = nums.find(x => x > 3);        // 4\n  const idx   = nums.findIndex(x => x > 3);   // 3 (index)\n\nsome / every - short-circuit boolean checks:\n  nums.some(x => x > 4)    // true - at least one > 4\n  nums.every(x => x > 0)   // true - all > 0\n\nflat / flatMap - handle nested arrays:\n  [[1,2],[3,4]].flat()          // [1,2,3,4]\n  nums.flatMap(x => [x, x*2])   // [1,2,2,4,3,6,4,8,5,10]',
    bullets: [
      '🔄 map: same length, transformed values - never modifies original',
      '🔍 filter: same or shorter, same values - keeps matching elements',
      '🧮 reduce: any shape output - most powerful but needs care with initial value',
      '⚡ some/every: short-circuit - stop as soon as result is determined',
    ],
    tip: 'Chain map, filter, and reduce for powerful one-liners: const totalEvenSquares = nums.filter(x => x%2===0).map(x => x**2).reduce((a,b) => a+b, 0). Each step returns a new array - filter keeps evens, map squares them, reduce sums the result. This is the functional data pipeline pattern used everywhere in React and modern JS. The downside: three passes through the array - use a single reduce or for loop if performance matters.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'The array method that transforms every element using a callback and returns a NEW array of the same length is called __________.',
    codeParts: ['const prices = [10, 25, 30, 15];\n\n// Apply 10% discount to every price:\nconst discounted = prices.', '(price => price * 0.9);\n\nconsole.log(discounted); // [9, 22.5, 27, 13.5]\n// Original array unchanged:\nconsole.log(prices);     // [10, 25, 30, 15]'],
    answer: 'map',
    tiles: ['map', 'filter', 'reduce', 'forEach'],
  },
  {
    type: 'theory',
    title: 'Objects - Literals, Properties, and Methods 📖',
    text: 'Objects are the central data structure in JavaScript. Everything that isn\'t a primitive is an object.\n\nObject literal syntax:\n  const user = {\n      name: "Alice",               // string property\n      age: 30,                     // number property\n      isAdmin: false,              // boolean property\n      address: { city: "NYC" },    // nested object\n      hobbies: ["coding", "chess"],// array property\n      greet() {                    // method (ES6 shorthand)\n          return `Hi, I\'m ${this.name}`;\n      },\n      // Equivalent older syntax:\n      // greet: function() { return `Hi, I\'m ${this.name}`; }\n  };\n\nAccessing properties:\n  user.name          // "Alice"  - dot notation\n  user["name"]       // "Alice"  - bracket notation (dynamic keys)\n  const key = "age";\n  user[key]          // 30       - bracket notation with variable\n\nAdding, updating, deleting:\n  user.email = "alice@example.com";  // add new property\n  user.age = 31;                     // update existing\n  delete user.isAdmin;               // remove property\n\nProperty shorthand (ES6):\n  const name = "Alice";\n  const age = 30;\n  const user = { name, age };   // same as { name: name, age: age }\n\nComputed property names (ES6):\n  const field = "score";\n  const obj = { [field]: 100 };  // { score: 100 }\n\nObject methods:\n  Object.keys(obj)    // array of own property names\n  Object.values(obj)  // array of own property values\n  Object.entries(obj) // array of [key, value] pairs\n  Object.assign(target, src)  // shallow copy/merge\n  Object.freeze(obj)  // make immutable (shallow)',
    bullets: [
      '🔑 Dot notation: obj.key - static key known at write time',
      '🔢 Bracket notation: obj[var] - dynamic key computed at runtime',
      '📦 Property shorthand: { name } instead of { name: name } - ES6 clean-up',
      '🗝️  Object.entries(obj): iterate key-value pairs - for (const [k, v] of Object.entries(obj))',
    ],
    tip: 'Object.freeze() makes an object immutable at the top level - you cannot add, remove, or modify its own properties. But it is SHALLOW: nested objects are NOT frozen. Object.freeze({ a: { b: 1 } }).a.b = 2 succeeds silently. For deep immutability you need a recursive freeze or a library like Immer. This is why const does NOT make objects immutable - const only prevents reassignment of the variable.',
  },
  {
    type: 'theory',
    title: 'Destructuring and the Spread/Rest Operators 🎯',
    text: 'Destructuring lets you unpack values from arrays and objects into variables in a single statement. Spread and Rest operators work with sequences of values.\n\nArray destructuring:\n  const [a, b, c] = [1, 2, 3];\n  const [first, , third] = [1, 2, 3];  // skip second with empty comma\n  const [head, ...tail] = [1, 2, 3, 4]; // head=1, tail=[2,3,4]\n  const [x = 0, y = 0] = [5];           // defaults: x=5, y=0\n\nObject destructuring:\n  const { name, age } = user;\n  const { name: username } = user;      // rename: username = user.name\n  const { name, address: { city } } = user;  // nested\n  const { name, ...rest } = user;            // rest holds all other props\n  function greet({ name, age = 18 }) {       // destructure in params\n      return `${name} is ${age}`;\n  }\n\nSpread operator ... - expand an iterable:\n  // Arrays:\n  const merged = [...arr1, ...arr2];     // concat without mutation\n  const copy   = [...original];         // shallow copy\n  Math.max(...[1, 5, 3]);               // spread as arguments → 5\n\n  // Objects (ES2018):\n  const updated = { ...user, age: 31 }; // copy with override\n  const merged2 = { ...defaults, ...userSettings };  // merge\n\nRest parameter ...rest - collect remaining:\n  function sum(...nums) {               // collects all args into array\n      return nums.reduce((a, b) => a + b, 0);\n  }\n  sum(1, 2, 3, 4, 5);   // 15',
    bullets: [
      '🎯 Destructuring: unpack arrays and objects into named variables in one line',
      '🔗 Rest: ...rest in params collects remaining args into an array',
      '📤 Spread: ...arr in calls expands an array into individual arguments',
      '📦 Object spread: { ...obj, key: val } - immutable update pattern',
    ],
    tip: 'The immutable object update pattern { ...original, key: newValue } is the foundation of React state management. Because we cannot mutate state directly in React, we create a new object with the spread of the old one plus the changed property. This is more readable than Object.assign({}, original, {key: newValue}) and is used constantly in Redux reducers: return { ...state, count: state.count + 1 }.',
  },
  {
    type: 'theory',
    title: 'Promises and Asynchronous JavaScript ⏳',
    text: 'JavaScript is single-threaded but non-blocking. Promises and async/await handle operations that take time (network requests, file reads, timers) without freezing the UI.\n\nThe problem - callback hell:\n  fetchUser(id, function(user) {\n      fetchPosts(user.id, function(posts) {\n          fetchComments(posts[0].id, function(comments) {\n              // deeply nested, error-handling is a nightmare\n          });\n      });\n  });\n\nPromises - represent a future value:\n  A Promise is in one of three states:\n  • Pending - initial state, neither fulfilled nor rejected\n  • Fulfilled - operation succeeded, .then() callback fires\n  • Rejected - operation failed, .catch() callback fires\n\n  fetch("https://api.example.com/user/1")\n      .then(response => response.json())   // parse JSON\n      .then(user => console.log(user))     // use the data\n      .catch(error => console.error(error)) // handle errors\n      .finally(() => hideSpinner());        // always runs\n\nasync / await - ES2017, syntactic sugar over Promises:\n  async function getUser(id) {\n      try {\n          const response = await fetch(`/api/user/${id}`);\n          if (!response.ok) throw new Error(`HTTP ${response.status}`);\n          const user = await response.json();\n          return user;\n      } catch (error) {\n          console.error("Failed to fetch user:", error);\n          throw error;   // re-throw so caller knows it failed\n      }\n  }\n  // async function ALWAYS returns a Promise\n  // await pauses execution INSIDE the async function (not the whole thread)',
    bullets: [
      '⏳ Promises: pending → fulfilled (.then) or rejected (.catch)',
      '🔗 .then() chaining replaces callback nesting (callback hell)',
      '✅ async/await: write async code that READS like synchronous code',
      '⚠️  await can only be used INSIDE an async function (or top-level module)',
    ],
    tip: 'async/await does NOT make code synchronous - it is syntactic sugar over Promises. An async function returns a Promise immediately. Inside it, await pauses only THAT function\'s execution while the event loop continues processing other tasks. The key insight: const result = await fetch(url) reads like synchronous code but never blocks the thread. Error handling: always wrap await in try/catch, or attach .catch() to the returned Promise.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'The __________ keyword pauses execution of an async function until the Promise resolves, allowing asynchronous code to be written in a synchronous style.',
    codeParts: ['async function loadUser(id) {\n    try {\n        // Pauses here until fetch() Promise resolves:\n        const response = ', ' fetch(`/api/users/${id}`);\n        // Pauses here until .json() Promise resolves:\n        const user = ', ' response.json();\n        return user;\n    } catch (error) {\n        console.error("Error:", error);\n    }\n}'],
    answer: 'await',
    tiles: ['await', 'async', 'then', 'resolve'],
  },
  {
    type: 'theory',
    title: 'ES6+ Modern JavaScript - The Essential Feature Set 🚀',
    text: 'ES2015 (ES6) through ES2023 added many features that define modern JS. Here are the most important:\n\nModules (ES6) - import/export:\n  // math.js - export functions\n  export function add(a, b) { return a + b; }\n  export const PI = 3.14159;\n  export default class Calculator { ... }\n\n  // app.js - import them\n  import Calculator from "./math.js";       // default import\n  import { add, PI } from "./math.js";      // named imports\n  import { add as sum } from "./math.js";   // alias\n  import * as math from "./math.js";        // namespace import\n\nClasses (ES6) - syntactic sugar over prototypal inheritance:\n  class Animal {\n      #sound;                  // private field (ES2022)\n      constructor(name, sound) {\n          this.name = name;    // public field\n          this.#sound = sound; // private field\n      }\n      speak() { return `${this.name} says ${this.#sound}`; }\n      static create(n, s) { return new Animal(n, s); }  // static method\n  }\n  class Dog extends Animal {\n      constructor(name) { super(name, "woof"); } // must call super()\n      fetch() { return `${this.name} fetches!`; }\n  }\n\nMap and Set:\n  const map = new Map();       // keys can be ANY type (not just strings)\n  map.set(objKey, "value");    // set/get by any key\n  map.get(objKey);             // "value"\n\n  const set = new Set([1,2,2,3,3]);  // {1,2,3} - unique values\n  set.add(4); set.has(2);            // true',
    bullets: [
      '📦 ES modules: import/export - tree-shaken by bundlers, scoped by default',
      '🏛️  Classes: clean OOP syntax - still prototypal under the hood',
      '🔒 #privateField: ES2022 true private class fields - not accessible outside class',
      '🗺️  Map vs Object: Map keys can be any type; maintains insertion order; has .size',
    ],
    tip: 'ES modules (import/export) are the modern module system - they replace the older CommonJS require() used in Node.js. In browsers, use <script type="module"> to enable ES modules. Key difference from CommonJS: ES modules are statically analyzed (bundlers can tree-shake unused exports), always use strict mode, and are asynchronous. Node.js supports both: .mjs files use ES modules, .cjs uses CommonJS, and package.json "type": "module" sets the default.',
  },
  {
    type: 'theory',
    title: 'Error Handling in JavaScript 🛡️',
    text: 'JavaScript error handling uses try/catch/finally similar to other languages, with JS-specific patterns.\n\ntry / catch / finally:\n  try {\n      const data = JSON.parse(rawString);  // might throw SyntaxError\n      process(data);\n  } catch (error) {\n      console.error(error.message);        // error.message: human-readable\n      console.error(error.name);           // "SyntaxError"\n      console.error(error.stack);          // full stack trace\n  } finally {\n      cleanup();   // always runs\n  }\n\nThrowing:\n  throw new Error("Something went wrong");   // generic\n  throw new TypeError("Expected a string");  // specific\n  throw new RangeError("Index out of bounds");\n\nCustom errors:\n  class ValidationError extends Error {\n      constructor(field, message) {\n          super(message);            // sets this.message\n          this.name = "ValidationError";  // override "Error"\n          this.field = field;        // custom property\n      }\n  }\n  throw new ValidationError("email", "must contain @");\n\nAsync error handling:\n  // async/await - use try/catch:\n  async function fetchData() {\n      try {\n          const res = await fetch(url);\n          if (!res.ok) throw new Error(`HTTP ${res.status}`);\n          return await res.json();\n      } catch (err) {\n          handleError(err);\n      }\n  }\n\n  // Promise chains - use .catch():\n  fetch(url).then(r => r.json()).catch(err => console.error(err));',
    bullets: [
      '📋 error.message, error.name, error.stack - the three essential error properties',
      '🏗️  Custom errors: extend Error, set this.name, add domain-specific properties',
      '⏳ Async: try/catch with async/await OR .catch() on Promise chains',
      '🔄 Finally: use for cleanup - runs even when catch re-throws',
    ],
    tip: 'In async code, an unhandled Promise rejection crashes Node.js and logs a warning in browsers. Always handle errors in async functions. Node.js 15+ treats unhandled rejections as fatal errors. The pattern: every async function should either handle its own errors with try/catch, or explicitly propagate them so the caller can handle them. Never let a Promise rejection go silently.',
  },
  {
    type: 'complete',
    title: 'Lesson Complete! 🎉',
    text: 'Incredible - you\'ve completed Introduction to JavaScript at full depth!\n\n✅ What is JavaScript - history from 1995, ECMAScript, ES6, Node.js, all use cases\n✅ How JS runs - V8/SpiderMonkey engines, JIT compilation, single-threaded execution\n✅ Event loop - call stack, Web APIs, task queue, microtask queue, execution order\n✅ Running JS - <script> tags, defer vs async vs module, browser console, Node.js\n✅ Syntax foundations - statements, semicolons, ASI gotcha, comments, console methods\n✅ Template literals - backtick syntax, ${} interpolation, multiline strings\n✅ Variables - var (avoid), let (reassignable), const (default choice), hoisting, TDZ\n✅ Data types - all 8 types: number, bigint, string, boolean, undefined, null, symbol, object\n✅ typeof - all results including typeof null === "object" bug and NaN !== NaN\n✅ Type coercion - implicit coercion, truthy/falsy (all 7 falsy values), explicit conversion\n✅ Strict vs loose equality - always use ===, never == due to coercion surprises\n✅ Operators - arithmetic (+, **, %), assignment (??=, ||=, &&=), nullish coalescing (??)\n✅ Control flow - if/else/else if, ternary, switch (fall-through, break), optional chaining (?.)\n✅ Functions - declarations (hoisted), expressions, arrow functions, default parameters\n✅ this binding - regular vs arrow functions; lexical this in arrows\n✅ Scope - global, function, block; scope chain; closures; data privacy via closures\n✅ Arrays - creation, mutation methods, non-mutation methods, at(-1), sort gotcha\n✅ Array HOF - map, filter, reduce, find/findIndex, some/every, flat/flatMap\n✅ Objects - literals, dot/bracket access, shorthand, computed keys, Object.keys/values/entries\n✅ Destructuring - array, object, nested, defaults, rename; spread (...) and rest (...)\n✅ Promises - pending/fulfilled/rejected, .then/.catch/.finally chaining\n✅ async/await - syntactic sugar over Promises, try/catch for async errors\n✅ ES6+ features - ES modules (import/export), classes, private fields, Map, Set\n✅ Error handling - try/catch/finally, custom Error classes, async error patterns',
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

export default function JSIntroLessonPage() {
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
