import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

const MAX_HEARTS = 5;

const SLIDES = [
  {
    type: 'theory',
    title: 'What Is a Function? The Core Concept 🔧',
    text: 'A function is a named, reusable block of code that performs a specific task. Functions are the fundamental unit of abstraction in JavaScript - they let you name an operation, hide its complexity, and invoke it repeatedly.\n\nWhy functions exist:\n  Without functions, every operation must be written out in full every time.\n  With functions, you write the logic once, name it, and call it anywhere.\n  Functions make code readable (names explain intent), testable (isolate behavior),\n  and maintainable (change one place, fix everywhere).\n\nThe four roles a function plays:\n  1. Abstraction - hide complexity behind a descriptive name\n     calculateTax(income) - caller doesn\'t need to know the formula\n\n  2. Reuse - call the same logic from many places\n     formatDate(date) - format dates consistently across the app\n\n  3. Composition - combine small functions into larger ones\n     const result = round(multiply(price, taxRate), 2);\n\n  4. Separation of concerns - each function does one thing well\n     Single Responsibility Principle: a function should do one thing\n\nFunctions as values:\n  In JavaScript, functions are FIRST-CLASS VALUES.\n  They can be stored in variables, passed as arguments, and returned from other functions.\n  This makes JavaScript a functional-friendly language.\n\n  const greet = function(name) { return `Hello, ${name}!`; };\n  const shout  = fn => str => fn(str).toUpperCase();\n  const shoutGreet = shout(greet);\n  shoutGreet("Alice");  // "HELLO, ALICE!"\n\nThe call stack:\n  Every function call pushes a frame onto the call stack.\n  When the function returns, its frame is popped off.\n  Stack overflow = too many nested calls (usually infinite recursion).',
    bullets: [
      '🔧 Function: named block of code - write once, call anywhere',
      '🎯 First-class values: functions can be stored, passed, and returned like any value',
      '📦 Abstraction: callers use a name, not implementation details',
      '📐 Single responsibility: each function should do exactly ONE thing well',
    ],
    tip: 'The most important principle for writing functions is the Single Responsibility Principle: a function should do one thing and do it well. If you find yourself naming a function "getDataAndDisplayItAndSaveToCache," that\'s three functions. Good function names read like sentences describing an action: calculateMonthlyPayment, validateEmailFormat, parseQueryString. If you can\'t find a good name, the function is probably doing too much.',
  },
  {
    type: 'theory',
    title: 'Function Declarations - Syntax and Hoisting 📢',
    text: 'A function declaration uses the function keyword with a name. It is hoisted - available throughout its entire scope before the code runs.\n\nSyntax:\n  function functionName(parameter1, parameter2) {\n      // body\n      return value;  // optional\n  }\n\nBasic examples:\n  function greet(name) {\n      return `Hello, ${name}!`;\n  }\n  greet("Alice");   // "Hello, Alice!"\n  greet("Bob");     // "Hello, Bob!"\n\n  function add(a, b) {\n      return a + b;\n  }\n  add(3, 4);   // 7\n\nHoisting - the KEY difference:\n  // Function declarations are FULLY HOISTED - usable before they appear:\n  sayHi();               // "Hi!" - works even though defined below!\n  function sayHi() {\n      console.log("Hi!");\n  }\n\n  // Compare to function expressions (NOT hoisted):\n  greet();               // TypeError: greet is not a function\n  var greet = function() { ... };\n  // var is hoisted (undefined), but the assignment is NOT hoisted\n\nReturn values:\n  function square(n) { return n * n; }  // returns n²\n  function noReturn() { console.log("hi"); }  // returns undefined\n  function earlyReturn(n) {\n      if (n < 0) return 0;    // early exit\n      return Math.sqrt(n);\n  }\n\nMultiple return paths:\n  function classify(n) {\n      if (n < 0)  return "negative";\n      if (n === 0) return "zero";\n      return "positive";\n  }\n\nVoid functions - no return value:\n  function logError(msg) {\n      console.error(`[ERROR] ${msg}`);\n      // no return - returns undefined implicitly\n  }',
    bullets: [
      '📢 Declaration: function name(params) { ... } - the classic named function form',
      '⬆️  Hoisting: declarations are FULLY available before their line in the file',
      '↩️  return: sends a value back to the caller and exits the function immediately',
      '📭 No return = undefined: all functions return undefined unless you return something',
    ],
    tip: 'Hoisting of function declarations is both useful and dangerous. It lets you structure a file with helper functions at the bottom and the main logic at the top - the main logic calls helpers that are defined below it, and JavaScript hoisting makes that work. This is a common and legitimate style. The danger is accidentally relying on hoisting in ways that obscure code flow. A safe guideline: use hoisting intentionally for top-level utility functions, but avoid calling functions before their definition in complex logic where order matters.',
  },
  {
    type: 'theory',
    title: 'Function Expressions and Named Function Expressions 📝',
    text: 'A function expression assigns a function to a variable. Unlike declarations, function expressions are NOT hoisted.\n\nAnonymous function expression:\n  const square = function(n) {\n      return n * n;\n  };\n  square(5);  // 25\n\nNamed function expression (NFE):\n  const factorial = function fact(n) {\n      return n <= 1 ? 1 : n * fact(n - 1);  // name "fact" usable inside!\n  };\n  factorial(5);  // 120\n  fact(5);       // ReferenceError - "fact" is NOT accessible outside\n\nAdvantages of NFE over anonymous:\n  1. The name appears in stack traces (debugging is easier)\n  2. The function can call itself by name (recursion)\n  3. Better self-documentation\n\nFunction expressions as arguments (callbacks):\n  const nums = [3, 1, 4, 1, 5, 9];\n  nums.sort(function(a, b) { return a - b; });   // [1, 1, 3, 4, 5, 9]\n  // The comparison function is a function expression passed to sort()\n\nFunction expressions stored in objects:\n  const calculator = {\n      add:      function(a, b) { return a + b; },\n      subtract: function(a, b) { return a - b; },\n      multiply: function(a, b) { return a * b; },\n  };\n  calculator.add(3, 4);  // 7\n\nIIFE - Immediately Invoked Function Expression:\n  (function() {\n      const localVar = "only lives here";\n      console.log("runs immediately!");\n  })();\n  // The outer () makes it an expression, the final () invokes it\n  // Used to create a private scope - common in pre-module JavaScript\n\n  // Modern IIFE with arrow function:\n  (() => {\n      const secret = "private";\n  })();',
    bullets: [
      '📝 Expression: const fn = function(x) { ... } - assigned to a variable',
      '🚫 Not hoisted: function expressions cannot be called before their definition',
      '🏷️  NFE: const fn = function name(...) - name usable inside only (recursion, stack traces)',
      '⚡ IIFE: (function(){ ... })() - runs immediately, creates private scope',
    ],
    tip: 'The debate "declarations vs expressions" often comes down to: do you need hoisting? If yes, use a declaration. If you\'re defining a function as a value (callback, object method, assigned to a variable), use an expression. In practice, modern JavaScript with ES6 modules reduces the need for hoisting since files are imported rather than loaded in order. Many style guides (Airbnb, Google) prefer function expressions with arrow functions for most cases and reserve declarations for top-level named functions.',
  },
  {
    type: 'theory',
    title: 'Arrow Functions - Concise Syntax and Lexical this ➡️',
    text: 'Arrow functions are a concise function syntax introduced in ES6. They have two key differences from regular functions: shorter syntax, and no own "this" binding.\n\nBasic syntax:\n  // Regular function:\n  function add(a, b) { return a + b; }\n\n  // Arrow function:\n  const add = (a, b) => a + b;\n  // If body is a single expression, it is returned automatically\n\nSyntax variations:\n  // Multiple params:\n  const add = (a, b) => a + b;\n\n  // Single param - parens optional:\n  const double = n => n * 2;\n\n  // No params - parens required:\n  const getRandom = () => Math.random();\n\n  // Multi-line body - needs curly braces AND explicit return:\n  const clamp = (n, min, max) => {\n      if (n < min) return min;\n      if (n > max) return max;\n      return n;\n  };\n\n  // Returning an object literal - wrap in ():\n  const makeUser = (name, age) => ({ name, age });\n  // Without parens, { name } would be parsed as a code block, not an object!\n\nPerfect for array methods:\n  const nums = [1, 2, 3, 4, 5];\n  const doubled  = nums.map(n => n * 2);\n  const evens    = nums.filter(n => n % 2 === 0);\n  const sum      = nums.reduce((a, b) => a + b, 0);\n\nLexical this - the critical difference:\n  // Regular function - "this" depends on HOW it\'s called:\n  const counter = {\n      count: 0,\n      increment: function() {\n          setTimeout(function() {\n              this.count++;  // BUG: "this" is undefined (strict) or window (sloppy)\n          }, 1000);\n      }\n  };\n\n  // Arrow function - "this" is inherited from surrounding scope:\n  const counter = {\n      count: 0,\n      increment: function() {\n          setTimeout(() => {\n              this.count++;  // WORKS: arrow inherits "this" from increment()\n          }, 1000);\n      }\n  };\n\nWhat arrows DON\'T have:\n  • No own "this" (lexical this instead)\n  • No "arguments" object\n  • Cannot be used as constructors (no "new")\n  • No "prototype" property\n  • Cannot be generator functions',
    bullets: [
      '➡️  Arrow: (params) => expression - single-expression body is auto-returned',
      '🎯 Returning object: (x) => ({ key: x }) - wrap in parens to avoid block parsing',
      '🔗 Lexical this: arrow captures "this" from enclosing scope - no binding surprises',
      '🚫 Cannot use: as constructors, generators, or when you need own "this"/"arguments"',
    ],
    tip: 'The rule for when NOT to use arrow functions: object methods and prototype methods. If you write const obj = { greet: () => `Hi ${this.name}` }, "this" is the outer scope (probably undefined or window), not obj. Object methods should use the shorthand method syntax: const obj = { greet() { return `Hi ${this.name}`; } }. Arrow functions excel inside methods (callbacks, setTimeout, array methods) where you want to inherit "this" from the outer method. This distinction is fundamental to avoiding confusing "this" bugs.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'An arrow function that returns an object literal must wrap the object in __________. Without them, the curly braces are parsed as a function body block, not an object.',
    codeParts: ['// Arrow returning a primitive - works fine:\nconst double = n => n * 2;\n\n// Arrow returning an object - MUST wrap in parentheses:\nconst makePoint = (x, y) => ', '{ x, y }', ';\n// Without (): { x, y } is parsed as a block with label "x", expression "y"\n// With (): ({ x, y }) is parsed as an object literal shorthand\n\n// Usage:\nconst pt = makePoint(3, 5);\nconsole.log(pt);  // { x: 3, y: 5 }\n\n// Multi-line arrow with body - needs explicit return:\nconst clamp = (n, lo, hi) => {\n    if (n < lo) return lo;\n    if (n > hi) return hi;\n    return n;\n};'],
    answer: '()',
    tiles: ['()', '[]', '{}', 'return'],
  },
  {
    type: 'theory',
    title: 'Parameters, Arguments, and Default Values 🎛️',
    text: 'Parameters are the names listed in the function definition. Arguments are the values passed when calling the function. JavaScript is flexible - mismatches do not throw errors.\n\nBasic parameters:\n  function greet(firstName, lastName) {\n      return `Hello, ${firstName} ${lastName}!`;\n  }\n  greet("Alice", "Smith");   // "Hello, Alice Smith!"\n  greet("Alice");            // "Hello, Alice undefined!" - too few args\n  greet("Alice","Smith","extra");  // extra args silently ignored\n\nDefault parameters (ES6):\n  function greet(name = "World") {\n      return `Hello, ${name}!`;\n  }\n  greet();         // "Hello, World!" - default used\n  greet("Alice");  // "Hello, Alice!" - argument overrides default\n  greet(undefined); // "Hello, World!" - undefined triggers default\n  greet(null);     // "Hello, null!"  - null does NOT trigger default\n\nDefault expressions - can be any expression:\n  function makeId(prefix = "id", seq = Date.now()) {\n      return `${prefix}-${seq}`;\n  }\n  // seq defaults to the time of the call, not the time of definition!\n\n  // Defaults can reference earlier parameters:\n  function createRect(width, height = width) {\n      return { width, height, area: width * height };\n  }\n  createRect(5);     // { width: 5, height: 5, area: 25 } - square\n  createRect(3, 7);  // { width: 3, height: 7, area: 21 }\n\nDestructuring parameters:\n  function displayUser({ name, age, role = "user" }) {\n      console.log(`${name} (${age}) - ${role}`);\n  }\n  displayUser({ name: "Alice", age: 30 });          // Alice (30) - user\n  displayUser({ name: "Bob", age: 25, role: "admin" }); // Bob (25) - admin\n\n  // Array destructuring:\n  function head([first, ...rest]) {\n      return { first, rest };\n  }\n  head([1, 2, 3, 4]);  // { first: 1, rest: [2, 3, 4] }',
    bullets: [
      '🎛️  Default params: fn(x = value) - used when arg is undefined (not null!)',
      '⚠️  Too few args: missing params are undefined - always add defaults for optional params',
      '🔗 Defaults reference earlier params: fn(w, h = w) - later defaults see earlier ones',
      '📦 Destructure params: fn({ name, age }) - extract object properties directly',
    ],
    tip: 'The "null vs undefined triggers default" distinction is important. Only undefined triggers a default parameter value - passing null does not. So greet(null) gives "Hello, null!" not "Hello, World!". This matters when you have an API that might return null (no result) vs undefined (not provided). If you want null to also fall back to the default, use: function greet(name) { name = name ?? "World"; return `Hello, ${name}!`; } - the nullish coalescing operator handles both undefined and null.',
  },
  {
    type: 'theory',
    title: 'The Rest Parameter and the arguments Object 📦',
    text: 'Rest parameters and the arguments object both let functions accept variable numbers of arguments, but they work differently.\n\nRest parameter (...args) - ES6, the modern way:\n  function sum(...numbers) {\n      return numbers.reduce((a, b) => a + b, 0);\n  }\n  sum(1, 2, 3);          // 6\n  sum(10, 20, 30, 40);   // 100\n  sum();                 // 0 (empty array, reduce returns initialValue)\n\n  // numbers is a real Array - all array methods work:\n  function largest(...nums) {\n      return Math.max(...nums);   // spread back out\n  }\n\n  // Rest must be LAST parameter:\n  function log(level, ...messages) {\n      messages.forEach(msg => console.log(`[${level}] ${msg}`));\n  }\n  log("INFO", "Server started", "Port 3000", "PID 12345");\n  // [INFO] Server started\n  // [INFO] Port 3000\n  // [INFO] PID 12345\n\narguments object - legacy, available in regular functions only:\n  function sumLegacy() {\n      let total = 0;\n      for (let i = 0; i < arguments.length; i++) {\n          total += arguments[i];\n      }\n      return total;\n  }\n  sumLegacy(1, 2, 3);  // 6\n\n  // arguments is array-LIKE but NOT an array:\n  // arguments.length  ← works\n  // arguments[0]      ← works\n  // arguments.map()   ← TypeError! No array methods!\n\n  // Convert to array:\n  const args = Array.from(arguments);   // or [...arguments]\n\n  // Arrow functions do NOT have arguments:\n  const fn = () => console.log(arguments);  // ReferenceError or outer arguments\n\nPrefer rest over arguments:\n  • Rest is a real array - map/filter/reduce work directly\n  • Rest works in arrow functions\n  • Rest name is self-documenting (...prices, ...callbacks)\n  • Rest can collect only some args (first fixed, rest variable)',
    bullets: [
      '📦 Rest ...params: collects remaining args into a real Array - use it exclusively',
      '🔢 arguments: array-like object in regular functions - legacy, avoid in new code',
      '🚫 No arguments in arrows: use rest params (...args) in arrow functions',
      '📌 Rest must be last: function fn(a, b, ...rest) - rest collects everything after',
    ],
    tip: 'The arguments object was the original way to handle variadic functions in JavaScript and you\'ll see it in legacy code. Its key limitation is that it\'s not a real array - you can\'t call .map() on it directly. Beyond that, it\'s not available in arrow functions at all, which makes it inconsistent. Modern JavaScript should exclusively use rest parameters. If you encounter arguments in code you\'re reading, the pattern Array.prototype.slice.call(arguments) or [...arguments] was the old way to convert it to an array before rest parameters existed.',
  },
  {
    type: 'theory',
    title: 'Scope - Where Variables Live 🔭',
    text: 'Scope determines which variables a function can access. JavaScript has three kinds of scope relevant to functions: global, function, and block.\n\nGlobal scope:\n  const appName = "MemoLearning";  // accessible everywhere\n  function getApp() {\n      return appName;  // can read global variable\n  }\n\nFunction (local) scope:\n  function outer() {\n      const x = 10;    // only accessible inside outer()\n      function inner() {\n          const y = 20;  // only accessible inside inner()\n          return x + y;  // inner can access outer\'s x\n      }\n      return inner();\n      // y is not accessible here\n  }\n  // x and y are not accessible here\n\nLexical scoping (static scoping):\n  A function\'s scope is determined by WHERE it was DEFINED,\n  not where it is CALLED. This is called lexical scope.\n\n  const multiplier = 3;\n  function makeMultiplier() {\n      // multiplier is captured from the surrounding scope\n      return n => n * multiplier;  // lexical scope: multiplier is 3\n  }\n  const triple = makeMultiplier();\n  triple(5);  // 15 - even though multiplier was not passed as argument\n\nShadowing:\n  const name = "global";\n  function test() {\n      const name = "local";     // shadows the outer "name"\n      console.log(name);        // "local"\n  }\n  test();\n  console.log(name);            // "global" - outer name unchanged\n\nBlock scope with let and const:\n  function process() {\n      if (true) {\n          let blockScoped = "only here";\n          var funcScoped = "everywhere in function";\n      }\n      console.log(funcScoped);   // works - var is function-scoped\n      console.log(blockScoped);  // ReferenceError - let is block-scoped\n  }\n\nScopechain lookup order:\n  When you reference a variable, JS searches:\n  1. Current function scope\n  2. Each surrounding function scope (outward)\n  3. Global scope\n  4. ReferenceError if not found anywhere',
    bullets: [
      '🔭 Lexical scope: scope determined by WHERE defined, not where called',
      '🔗 Scope chain: inner → outer → ... → global - JS walks up until found',
      '👥 Shadowing: inner variable with same name "shadows" outer - outer unchanged',
      '📦 var = function-scoped; let/const = block-scoped - prefer let/const always',
    ],
    tip: 'Lexical scope is the foundation of closures. Because a function remembers the scope where it was defined (not where it\'s called), inner functions can access outer variables even after the outer function has returned. This is not a quirk - it\'s intentional design. Every time you write a callback that uses a variable from the surrounding function, you\'re using lexical scope. The variable doesn\'t get "copied in" - the callback holds a reference to the outer scope as long as the callback exists.',
  },
  {
    type: 'theory',
    title: 'Closures - Functions That Remember Their Scope 🔐',
    text: 'A closure is a function that captures variables from its surrounding scope. When the outer function returns, those variables continue to exist as long as the inner function exists.\n\nBasic closure:\n  function makeCounter() {\n      let count = 0;          // "count" is enclosed\n      return function() {     // returned function closes over "count"\n          count++;\n          return count;\n      };\n  }\n  const counter = makeCounter();\n  counter();  // 1\n  counter();  // 2\n  counter();  // 3\n  // makeCounter() has returned, but count is still alive\n  // because counter holds a reference to the scope\n\nEach call creates an independent closure:\n  const c1 = makeCounter();\n  const c2 = makeCounter();\n  c1();  // 1\n  c1();  // 2\n  c2();  // 1  ← independent! c1 and c2 have separate "count" variables\n\nClosure for private state:\n  function createBankAccount(initialBalance) {\n      let balance = initialBalance;  // private - not accessible from outside!\n      return {\n          deposit:  amount => { balance += amount; return balance; },\n          withdraw: amount => {\n              if (amount > balance) return "Insufficient funds";\n              balance -= amount;\n              return balance;\n          },\n          getBalance: () => balance,\n      };\n  }\n  const account = createBankAccount(100);\n  account.deposit(50);      // 150\n  account.withdraw(30);     // 120\n  account.balance;          // undefined - balance is private!\n  account.getBalance();     // 120\n\nClosure for partial application (function factories):\n  function multiply(factor) {\n      return n => n * factor;   // closes over "factor"\n  }\n  const double = multiply(2);\n  const triple = multiply(3);\n  double(5);   // 10\n  triple(5);   // 15\n\nClassic closure bug with var in loops:\n  for (var i = 0; i < 3; i++) {\n      setTimeout(() => console.log(i), 100);\n  }\n  // Prints: 3, 3, 3 - all closures share the same "i" (var is function-scoped)\n\n  for (let i = 0; i < 3; i++) {\n      setTimeout(() => console.log(i), 100);\n  }\n  // Prints: 0, 1, 2 - let creates a new "i" per iteration (block-scoped)',
    bullets: [
      '🔐 Closure: inner function retains access to outer scope after outer function returns',
      '🏦 Private state: variables in closure cannot be accessed from outside - only through exposed functions',
      '🏭 Factory pattern: function returning a function - each call creates independent closure',
      '⚠️  var in loops: all closures share same var - use let for per-iteration binding',
    ],
    tip: 'The var-in-loop closure bug is one of the most famous JavaScript gotchas, and understanding WHY it happens is more important than just "use let." With var i, there is ONE i variable shared across all loop iterations and all three closures. When the timeout fires (after the loop is done), all three closures read the same i, which is now 3. With let i, JavaScript creates a new i binding for each loop iteration - each closure captures its own independent i. This is the primary reason "let" was designed to be block-scoped.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'A closure is formed when an inner function accesses a variable from its outer function\'s scope. The outer variable is said to be __________ by the inner function.',
    codeParts: ['function makeAdder(x) {\n    // x is "', "d" + "\" by the returned arrow function:\n    return y => x + y;  // arrow closes over x from makeAdder's scope\n}\n\nconst add5  = makeAdder(5);\nconst add10 = makeAdder(10);\n\nconsole.log(add5(3));   // 8  - x is 5, y is 3\nconsole.log(add10(3));  // 13 - x is 10, y is 3\n\n// Each call to makeAdder creates an independent closure:\n// add5 and add10 have their own separate x variables\nconsole.log(add5(add10(0)));  // add10(0)=10, add5(10)=15"],
    answer: 'enclosed',
    tiles: ['enclosed', 'returned', 'copied', 'shared'],
  },
  {
    type: 'theory',
    title: 'The "this" Keyword - Context and Binding 🎯',
    text: '"this" refers to the object that is the current execution context. Its value depends on HOW a function is called, not where it\'s defined (for regular functions).\n\nFour binding rules (evaluated in priority order):\n\n  1. new binding (highest priority):\n     function Person(name) { this.name = name; }\n     const p = new Person("Alice");  // "this" = new object\n     p.name;  // "Alice"\n\n  2. Explicit binding (.call, .apply, .bind):\n     function greet() { return `Hi, I\'m ${this.name}`; }\n     greet.call({ name: "Alice" });    // "Hi, I\'m Alice"\n     greet.apply({ name: "Bob" });     // "Hi, I\'m Bob"\n     const boundGreet = greet.bind({ name: "Carol" });\n     boundGreet();  // "Hi, I\'m Carol" - permanently bound\n\n  3. Implicit binding (method call):\n     const obj = {\n         name: "Dave",\n         greet() { return `Hi, I\'m ${this.name}`; }\n     };\n     obj.greet();  // "Hi, I\'m Dave" - "this" = obj\n     // But:\n     const fn = obj.greet;  // "lost" the binding!\n     fn();  // "Hi, I\'m undefined" - "this" is undefined (strict) or global\n\n  4. Default binding (lowest priority):\n     function show() { return this; }\n     show();  // undefined (strict mode) or window (non-strict)\n\nArrow function - no own "this":\n  Arrow functions don\'t have their own "this" - they inherit\n  lexically from the surrounding scope at definition time.\n  This is why arrows are perfect for callbacks inside methods:\n\n  const timer = {\n      name: "countdown",\n      start() {\n          setInterval(() => {\n              console.log(this.name);  // "countdown" - inherited from start()\n          }, 1000);\n      }\n  };\n\n.call, .apply, .bind:\n  fn.call(thisArg, arg1, arg2)       // call immediately, spread args\n  fn.apply(thisArg, [arg1, arg2])    // call immediately, args as array\n  const bound = fn.bind(thisArg)     // return NEW function, permanently bound\n  bound(arg1, arg2)                  // call the bound function',
    bullets: [
      '🎯 "this" depends on HOW called: new > explicit > implicit > default',
      '⬆️  Implicit binding: obj.method() → this = obj; but const fn = obj.method; fn() loses it',
      '🔗 .bind(obj): returns new function permanently bound to obj',
      '➡️  Arrows: no own "this" - inherit from lexical scope at definition time',
    ],
    tip: '"this" is the most confusing part of JavaScript for most developers. The key insight: for regular functions, "this" is determined at CALL TIME, not definition time. The same function can have different "this" values depending on how it\'s called. Arrow functions solve most "this" confusion by simply not having their own "this" - they always use the "this" of the enclosing lexical scope. The .bind() method permanently locks "this" to a specific value, which is useful for event handlers: button.addEventListener("click", this.handleClick.bind(this)).',
  },
  {
    type: 'theory',
    title: 'Higher-Order Functions - Functions as Values 🔼',
    text: 'A higher-order function (HOF) either takes a function as an argument or returns a function (or both). This is possible because functions are first-class values in JavaScript.\n\nFunctions that take other functions (callbacks):\n  // Array HOFs we already know:\n  [1,2,3].map(n => n * 2);           // map takes a function\n  [1,2,3].filter(n => n > 1);        // filter takes a function\n  [1,2,3].reduce((a,b) => a+b, 0);   // reduce takes a function\n\n  // setTimeout takes a function:\n  setTimeout(() => console.log("later"), 1000);\n\n  // Event listeners take functions:\n  button.addEventListener("click", handleClick);\n\nCustom HOF - execute n times:\n  function repeat(fn, n) {\n      for (let i = 0; i < n; i++) fn(i);\n  }\n  repeat(console.log, 3);  // 0, 1, 2\n  repeat(() => drawShape(), 5);  // draws shape 5 times\n\nFunctions that return functions (factories):\n  function makeMultiplier(factor) {\n      return n => n * factor;\n  }\n  const double = makeMultiplier(2);\n  const triple = makeMultiplier(3);\n  [1,2,3].map(double);  // [2, 4, 6]\n\nCompose - combine functions:\n  const compose = (f, g) => x => f(g(x));\n  const add1    = x => x + 1;\n  const double  = x => x * 2;\n  const add1ThenDouble = compose(double, add1);  // double(add1(x))\n  add1ThenDouble(3);  // double(add1(3)) = double(4) = 8\n\n  const pipe = (...fns) => x => fns.reduce((v, f) => f(v), x);\n  const process = pipe(trim, toLowerCase, removeSpaces);\n  process("  Hello World  ");  // "helloworld"\n\nMemoize - cache results:\n  function memoize(fn) {\n      const cache = new Map();\n      return function(...args) {\n          const key = JSON.stringify(args);\n          if (cache.has(key)) return cache.get(key);\n          const result = fn.apply(this, args);\n          cache.set(key, result);\n          return result;\n      };\n  }\n  const fib = memoize(function(n) {\n      return n <= 1 ? n : fib(n-1) + fib(n-2);\n  });\n  fib(40);  // fast - results are cached',
    bullets: [
      '🔼 HOF: takes a function as argument, or returns a function, or both',
      '🏭 Factories: functions returning functions - each call creates new specialized behavior',
      '🔗 Compose/pipe: combine multiple functions - pipe(f,g,h)(x) = h(g(f(x)))',
      '⚡ Memoize: cache function results - avoids redundant expensive computation',
    ],
    tip: 'compose and pipe are foundational functional programming patterns. The difference is direction: compose(f, g)(x) = f(g(x)) - right to left (mathematical convention). pipe(f, g)(x) = g(f(x)) - left to right (readable as a pipeline). Most developers find pipe more intuitive: "take x, apply f, then apply g." Libraries like Ramda and Lodash/fp provide these utilities. Understanding HOFs is also key to understanding React - components are functions, hooks return values, and events pass callbacks. Nearly everything in React is a higher-order function pattern.',
  },
  {
    type: 'theory',
    title: 'Recursion - Functions That Call Themselves 🌀',
    text: 'A recursive function calls itself with a smaller version of the problem, until it reaches a base case that stops the recursion.\n\nAnatomy of recursion:\n  function recursive(problem) {\n      // 1. Base case - stop condition:\n      if (isSmallEnough(problem)) return solve(problem);\n\n      // 2. Recursive case - break down and combine:\n      return combine(recursive(smallerProblem), partial);\n  }\n\nClassic examples:\n  // Factorial:\n  function factorial(n) {\n      if (n <= 1) return 1;          // base case\n      return n * factorial(n - 1);   // recursive case\n  }\n  factorial(5);  // 5 * 4 * 3 * 2 * 1 = 120\n\n  // Fibonacci:\n  function fib(n) {\n      if (n <= 1) return n;          // base cases: fib(0)=0, fib(1)=1\n      return fib(n-1) + fib(n-2);   // ← O(2ⁿ) without memoization!\n  }\n\n  // Sum of array - recursive:\n  function sum(arr) {\n      if (arr.length === 0) return 0;\n      return arr[0] + sum(arr.slice(1));\n  }\n\nDeep data - where recursion shines:\n  // Count all nodes in a tree:\n  function countNodes(node) {\n      if (!node) return 0;  // base case: null node\n      return 1 + countNodes(node.left) + countNodes(node.right);\n  }\n\n  // Flatten nested array (any depth):\n  function flatten(arr) {\n      return arr.reduce((flat, item) =>\n          Array.isArray(item) ? [...flat, ...flatten(item)] : [...flat, item],\n      []);\n  }\n  flatten([1,[2,[3,[4]]],5]);  // [1, 2, 3, 4, 5]\n\nStack overflow - the danger:\n  // Missing or unreachable base case:\n  function infinite(n) { return infinite(n + 1); }  // never stops!\n  // RangeError: Maximum call stack size exceeded\n\nTail call optimization (TCO):\n  // A tail call is when the recursive call is the LAST operation:\n  function factorial(n, acc = 1) {\n      if (n <= 1) return acc;\n      return factorial(n - 1, n * acc);  // tail call - no work after\n  }\n  // V8 does NOT reliably support TCO - use iterative for deep recursion in practice',
    bullets: [
      '🌀 Recursion: function calls itself with smaller input; base case stops it',
      '🌳 Best for: trees, nested structures, divide-and-conquer algorithms',
      '💥 Stack overflow: missing base case or n too large - JS call stack has ~10k–20k frame limit',
      '🔄 Deep recursion: prefer iterative approach in JS - V8 does not guarantee TCO',
    ],
    tip: 'Recursion and iteration are equally powerful - any recursive solution can be written iteratively and vice versa. Choose recursion when the problem is naturally recursive (trees, nested objects, divide-and-conquer) and the structure makes the code clearer. Choose iteration when depth could be large (risk of stack overflow) or when performance is critical. A good rule: if you find yourself writing a recursive function over a plain array, consider whether a loop or reduce() would be clearer. If you\'re walking a tree or nested data structure, recursion is almost always the cleaner choice.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'Every recursive function needs a __________ case that stops the recursion. Without it, the function calls itself forever and causes a stack overflow (RangeError).',
    codeParts: ['function countdown(n) {\n    // The __________ case - stop when we reach 0:\n    if (n <= 0) {\n        console.log("Liftoff! 🚀");\n        return;\n    }\n    console.log(n);\n    countdown(n - 1);  // recursive call with smaller problem\n}\n\ncountdown(3);\n// 3\n// 2\n// 1\n// Liftoff! 🚀\n\n// Without the "if (n <= 0) return" base', ' case,\n// countdown() would call itself infinitely:\n// RangeError: Maximum call stack size exceeded'],
    answer: 'base',
    tiles: ['base', 'exit', 'stop', 'guard'],
  },
  {
    type: 'theory',
    title: 'Pure Functions and Side Effects 🧪',
    text: 'A pure function always returns the same output for the same input, and has no side effects. This makes code predictable, testable, and composable.\n\nPure function - definition:\n  1. Same input → always same output (deterministic)\n  2. No side effects (doesn\'t modify anything outside itself)\n\n  // Pure:\n  function add(a, b) { return a + b; }           // always a+b\n  function double(arr) { return arr.map(n => n * 2); }  // new array, original unchanged\n\n  // Impure:\n  let total = 0;\n  function addToTotal(n) { total += n; }         // side effect: modifies external total\n  function random() { return Math.random(); }    // non-deterministic\n  function getDate() { return new Date(); }       // non-deterministic\n\nCommon side effects:\n  • Modifying a variable outside the function\n  • Modifying an argument (mutating objects/arrays)\n  • DOM manipulation (document.getElementById(...).style = ...)\n  • Network requests (fetch, axios)\n  • File I/O, database writes\n  • console.log, logging\n  • Timers (setTimeout, setInterval)\n\nWhy pure functions matter:\n  // Pure functions are trivially testable:\n  assert(add(2, 3) === 5);  // no setup, no teardown, no mocks needed\n\n  // Pure functions can be memoized safely:\n  const memoAdd = memoize(add);\n  memoAdd(2, 3);  // 5 - safe to cache\n  // memoize(getDate) would be WRONG - result changes\n\n  // Pure functions are composable:\n  const process = pipe(trim, toLowerCase, removeSpaces);\n  // Each step is pure - combining them is safe\n\nAvoiding mutation of arguments:\n  // IMPURE - mutates the input array:\n  function addItem(arr, item) {\n      arr.push(item);       // modifies caller\'s array!\n      return arr;\n  }\n\n  // PURE - returns new array:\n  function addItem(arr, item) {\n      return [...arr, item]; // caller\'s array unchanged\n  }',
    bullets: [
      '🧪 Pure: same input → same output, zero side effects - predictable and testable',
      '⚡ Impure: modifies state outside itself - necessary but should be isolated',
      '📦 Avoid mutation: return new arrays/objects instead of modifying arguments',
      '🏗️  Architecture: keep most logic pure, push side effects to the edges of the system',
    ],
    tip: 'You can\'t eliminate all impure functions - a program that never does I/O, never talks to a network, never updates the DOM is useless. The goal is to ISOLATE impurity: write the business logic as pure functions, and push the side effects (API calls, DOM updates, state mutations) to a thin outer layer. This is the architecture behind React: pure functional components compute what the UI should look like, and React itself handles the DOM side effect. When you see a bug in production, it\'s almost always in an impure function with unexpected state.',
  },
  {
    type: 'theory',
    title: 'Currying and Partial Application 🍛',
    text: 'Currying transforms a function of N arguments into N chained functions of 1 argument each. Partial application pre-fills some arguments and returns a function waiting for the rest.\n\nCurrying:\n  // Normal function:\n  const add = (a, b) => a + b;\n  add(3, 4);  // 7\n\n  // Curried version:\n  const curriedAdd = a => b => a + b;\n  curriedAdd(3)(4);  // 7\n  const add3 = curriedAdd(3);  // partial application: pre-fills a=3\n  add3(4);  // 7\n  add3(10); // 13\n\nCurrying with 3 arguments:\n  const multiply = a => b => c => a * b * c;\n  multiply(2)(3)(4);  // 24\n  const times2 = multiply(2);\n  const times2x3 = multiply(2)(3);\n  times2x3(4);  // 24\n  times2x3(5);  // 30\n\nPartial application with bind():\n  function greet(greeting, name) {\n      return `${greeting}, ${name}!`;\n  }\n  const sayHello = greet.bind(null, "Hello");  // pre-fill greeting\n  sayHello("Alice");  // "Hello, Alice!"\n  sayHello("Bob");    // "Hello, Bob!"\n\nGeneral partial function:\n  function partial(fn, ...presetArgs) {\n      return function(...laterArgs) {\n          return fn(...presetArgs, ...laterArgs);\n      };\n  }\n  const multiply = (a, b, c) => a * b * c;\n  const times6 = partial(multiply, 2, 3);  // pre-fill a=2, b=3\n  times6(4);   // 24\n  times6(10);  // 60\n\nReal-world use - configurable functions:\n  const createElement = tag => attrs => children =>\n      `<${tag} ${attrs}>${children}</${tag}>`;\n  const div = createElement("div");\n  const styledDiv = div(`class="container"`);\n  styledDiv("Hello World");  // <div class="container">Hello World</div>',
    bullets: [
      '🍛 Currying: a => b => c => body - one arg at a time, each returns next function',
      '🔧 Partial: pre-fill some args, get back a function expecting the rest',
      '🏭 bind(null, presetArg): native partial application - null = "don\'t care about this"',
      '🔗 Real use: create specialized functions from general ones without code duplication',
    ],
    tip: 'Currying and partial application sound academic but appear constantly in real code. Every time you write const add5 = n => n + 5 instead of add(5, n), you\'re doing manual partial application. React\'s event handlers often use this: const handleChange = field => event => dispatch(update(field, event.target.value)). Libraries like Lodash provide _.curry() and _.partial() utilities. The key insight: currying makes functions configurable - you supply arguments over time, building up toward a final call.',
  },
  {
    type: 'theory',
    title: 'Async Functions - async/await Syntax 🕐',
    text: 'async functions make asynchronous code look and behave like synchronous code. They are syntactic sugar over Promises.\n\nasync function basics:\n  // Marks a function as asynchronous - it always returns a Promise:\n  async function fetchUser(id) {\n      const response = await fetch(`/api/users/${id}`);\n      const data     = await response.json();\n      return data;    // automatically wrapped in Promise.resolve(data)\n  }\n  // fetchUser(1) returns a Promise, not the data directly\n  fetchUser(1).then(user => console.log(user));\n\nawait pauses execution:\n  async function getProfile(userId) {\n      console.log("Fetching...");             // 1. runs immediately\n      const user = await fetchUser(userId);  // 2. pauses here until resolved\n      console.log("Got:", user.name);        // 3. runs after await\n      return user;\n  }\n  // Code after await only runs when the Promise resolves\n\nError handling with try/catch:\n  async function loadData(url) {\n      try {\n          const res  = await fetch(url);\n          if (!res.ok) throw new Error(`HTTP ${res.status}`);\n          return await res.json();\n      } catch (err) {\n          console.error("Failed:", err.message);\n          return null;  // graceful fallback\n      } finally {\n          hideSpinner();  // always runs, success or failure\n      }\n  }\n\nParallel async - await multiple at once:\n  // Sequential - SLOW (waits for each before starting next):\n  const a = await fetchA();\n  const b = await fetchB();\n\n  // Parallel - FAST (both start simultaneously):\n  const [a, b] = await Promise.all([fetchA(), fetchB()]);\n\nasync arrow function:\n  const fetchUser = async (id) => {\n      const res = await fetch(`/api/users/${id}`);\n      return res.json();\n  };\n\nawait in for...of (sequential by design):\n  for (const id of userIds) {\n      const user = await fetchUser(id);\n      process(user);  // each user processed before fetching next\n  }',
    bullets: [
      '🕐 async fn: always returns a Promise - even if you return a plain value',
      '⏸️  await: pauses the async function until Promise resolves - other code keeps running',
      '🛡️  try/catch: handles both sync throws and Promise rejections in async functions',
      '⚡ Promise.all([...]): run multiple async ops in parallel - await them together',
    ],
    tip: 'The most common async/await mistake is sequential awaits when you could parallelize: const user = await getUser(id); const posts = await getPosts(id); - these run one after the other, even though they\'re independent. const [user, posts] = await Promise.all([getUser(id), getPosts(id)]) runs both simultaneously. For N items: await Promise.all(ids.map(id => getUser(id))). The cost of mistakenly sequential awaits multiplies with array size - if each request takes 100ms, 10 sequential requests = 1 second; 10 parallel = 100ms.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'To run multiple independent async operations simultaneously instead of one-by-one, use Promise.__________(array of promises). This reduces total wait time from the sum of all delays to just the longest single delay.',
    codeParts: ['// Sequential - slow (total wait = sum of all delays):\nasync function loadSequential(ids) {\n    const results = [];\n    for (const id of ids) {\n        results.push(await fetchUser(id));  // waits for each one\n    }\n    return results;\n}\n\n// Parallel - fast (total wait = longest single delay):\nasync function loadParallel(ids) {\n    const promises = ids.map(id => fetchUser(id));  // start all at once\n    return await Promise.', '(promises);\n}\n\n// loadSequential([1,2,3]) with 100ms each: ~300ms total\n// loadParallel([1,2,3])   with 100ms each: ~100ms total\n\n// For one-or-none scenarios:\nawait Promise.race([fetchA(), timeout(5000)]);  // first to resolve wins\nawait Promise.allSettled([fetchA(), fetchB()]); // wait all, get success/error per item'],
    answer: 'all',
    tiles: ['all', 'race', 'any', 'each'],
  },
  {
    type: 'theory',
    title: 'Function Design Patterns and Best Practices 📐',
    text: 'Good function design makes code readable, testable, and maintainable. These patterns are widely used in production JavaScript.\n\nSingle Responsibility Principle:\n  // BAD - one function does everything:\n  function handleFormSubmit() {\n      // validates input\n      // calls API\n      // updates DOM\n      // shows toast\n      // logs analytics\n  }\n\n  // GOOD - each function does one thing:\n  function validateForm(data) { return errors; }\n  function submitToAPI(data) { return fetch(...); }\n  function updateUIAfterSubmit(response) { ... }\n\nGuard clauses (early return):\n  // HARD to read - deeply nested:\n  function process(user) {\n      if (user) {\n          if (user.isActive) {\n              if (user.hasPermission) {\n                  doWork(user);\n              }\n          }\n      }\n  }\n\n  // EASY to read - guard clauses:\n  function process(user) {\n      if (!user)              return;\n      if (!user.isActive)     return;\n      if (!user.hasPermission) return;\n      doWork(user);  // happy path is clearly visible\n  }\n\nCommand-Query Separation (CQS):\n  // Command - performs action, returns void:\n  function sendEmail(to, subject, body) { ... }\n\n  // Query - returns data, no side effects:\n  function getUser(id) { return users[id]; }\n\n  // BAD - does both:\n  function getAndDeleteUser(id) {\n      const user = users[id];\n      delete users[id];  // mutation!\n      return user;\n  }\n\nParameter count:\n  // Too many params - hard to call correctly:\n  function createUser(name, age, email, role, dept, startDate) { ... }\n\n  // Options object - named, self-documenting, optional:\n  function createUser({ name, age, email, role = "user", dept, startDate = Date.now() }) { ... }\n  createUser({ name: "Alice", age: 30, email: "a@a.com" });  // clear!\n\nFunction naming:\n  // Verbs for commands/actions:\n  fetchUser(), validateInput(), renderComponent(), parseDate()\n\n  // is/has/can for booleans:\n  isValid(), hasPermission(), canEdit()\n\n  // get/set for accessors:\n  getUserName(), setUserName(), getTotal()',
    bullets: [
      '📐 One function, one job: if naming is hard, the function is doing too much',
      '🛡️  Guard clauses: early returns flatten nesting and make the happy path obvious',
      '❓ CQS: functions either DO something or RETURN something - rarely both',
      '📦 Options objects: replace >3 params with {param1, param2, param3} - self-documenting',
    ],
    tip: 'The options object pattern (passing a single object instead of many arguments) is especially powerful when functions evolve over time. Adding a new optional parameter to function(a, b, c, d) is dangerous - callers must update their call signatures. Adding to function({a, b, c, d}) with a default is backward-compatible - old callers that don\'t pass the new field just get the default. This is why nearly all JavaScript APIs and React components use options objects. The extra typing at the call site (writing the key names) is worth the clarity and flexibility.',
  },
  {
    type: 'theory',
    title: 'Method Shorthand, Getters, and Setters 🏠',
    text: 'Objects and classes in JavaScript have special syntax for defining methods, computed properties, and accessor properties.\n\nMethod shorthand (ES6):\n  // Old way:\n  const obj = {\n      greet: function() { return "Hello"; }\n  };\n\n  // Shorthand (ES6) - cleaner, also creates named function:\n  const obj = {\n      greet() { return "Hello"; },\n      add(a, b) { return a + b; },\n  };\n\nComputed property names:\n  const key = "name";\n  const user = {\n      [key]: "Alice",           // computed: { name: "Alice" }\n      [`${key}Upper`]: "ALICE", // { nameUpper: "ALICE" }\n  };\n\nGetters and setters:\n  const temperature = {\n      _celsius: 20,\n      get fahrenheit() {\n          return this._celsius * 9/5 + 32;  // computed on access\n      },\n      set fahrenheit(f) {\n          this._celsius = (f - 32) * 5/9;   // convert on write\n      },\n      get celsius() { return this._celsius; },\n      set celsius(c) { this._celsius = c; },\n  };\n  temperature.celsius;        // 20\n  temperature.fahrenheit;     // 68 - getter called\n  temperature.fahrenheit = 212;  // setter called\n  temperature.celsius;        // 100 - updated via setter\n\nIn classes:\n  class Circle {\n      #radius;  // private field (ES2022)\n      constructor(r) { this.#radius = r; }\n      get radius() { return this.#radius; }\n      set radius(r) {\n          if (r < 0) throw new RangeError("Radius must be non-negative");\n          this.#radius = r;\n      }\n      get area()   { return Math.PI * this.#radius ** 2; }\n      get perimeter() { return 2 * Math.PI * this.#radius; }\n  }\n  const c = new Circle(5);\n  c.area;       // 78.54 - getter\n  c.radius = -1; // throws RangeError\n  c.radius = 10;\n  c.area;       // 314.16',
    bullets: [
      '🏠 Method shorthand: greet() {} instead of greet: function() {} - always prefer this',
      '🔢 Computed keys: { [expression]: value } - dynamic property names',
      '📖 Getter: get prop() { return expr; } - runs as a property access, no () needed',
      '✏️  Setter: set prop(val) { validate+store } - runs on assignment, enables validation',
    ],
    tip: 'Getters and setters are the JavaScript way to add validation and computed properties without changing the API. If you have temperature.celsius = -500, a setter lets you throw an error. If you have circle.area, a getter lets you compute it from the radius without the caller needing to know the formula. The caller just reads a property - they don\'t know or care if it\'s stored or computed. This is the "uniform access principle": clients shouldn\'t care whether a property is stored or computed. Getters/setters enforce that abstraction.',
  },
  {
    type: 'complete',
    title: 'Lesson Complete! 🎉',
    text: 'Exceptional - you\'ve mastered JavaScript Functions at full depth!\n\n✅ Function concept - abstraction/reuse/composition/separation; first-class values; call stack\n✅ Function declarations - syntax, hoisting (available before definition), return, void functions\n✅ Function expressions - anonymous, named (NFE - name only inside), not hoisted, IIFE\n✅ Arrow functions - concise syntax, object-literal parens gotcha, lexical "this", restrictions\n✅ Parameters and defaults - default values (undefined triggers, null does not), expressions, destructuring\n✅ Rest ...params and arguments - rest is a real array; arguments is legacy array-like; prefer rest\n✅ Scope - global/function/block; lexical scoping; shadowing; scope chain lookup order\n✅ Closures - inner function captures outer scope; independent per call; private state; factory pattern\n✅ var-in-loop bug - all var closures share same var; let creates per-iteration binding\n✅ "this" keyword - 4 rules: new > explicit(.call/.apply/.bind) > implicit(obj.method) > default\n✅ Higher-order functions - callbacks, factories, compose, pipe, memoize\n✅ Recursion - base case + recursive case; stack overflow risk; best for trees/nested structures\n✅ Pure functions - deterministic, no side effects; impure functions isolated at edges\n✅ Currying and partial application - a => b => body; bind(null, preset); configurable functions\n✅ async/await - always returns Promise; await pauses; try/catch; Promise.all for parallelism\n✅ Function design - SRP, guard clauses, CQS, options objects, naming conventions\n✅ Method shorthand, getters/setters - computed keys; accessor properties with validation',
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

export default function JSFunctionsLessonPage() {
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
