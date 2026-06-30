import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

const MAX_HEARTS = 5;

const SLIDES = [
  {
    type: 'theory',
    title: 'What Is Control Flow? 🔀',
    text: 'By default, JavaScript executes code line by line, top to bottom - this is called sequential flow. Control flow structures let you break that sequence: branch, skip, or repeat sections of code based on conditions.\n\nThe three categories of control flow:\n  1. Conditionals - branch to different code based on a condition\n     if, else, else if, switch, ternary (?:)\n  2. Loops - repeat code while a condition holds\n     for, while, do...while, for...of, for...in\n  3. Jumps - skip to a different point in code\n     break, continue, return, throw\n\nSequential flow (default):\n  const a = 1;      // line 1 - runs\n  const b = 2;      // line 2 - runs\n  const c = a + b;  // line 3 - runs\n  // Always executes in order, no skipping\n\nConditional flow:\n  const score = 85;\n  if (score >= 90) {\n      console.log("A");    // only runs if score >= 90\n  } else if (score >= 80) {\n      console.log("B");    // only runs if 80 ≤ score < 90\n  } else {\n      console.log("C or lower");\n  }\n  // Exactly ONE of these three branches executes\n\nWhy control flow matters:\n  Every real program has decisions to make: Is the user logged in? Did the request succeed? Is the input valid? Is inventory available? Control flow is how JavaScript answers these questions and takes the right action. Understanding it deeply - including its pitfalls and patterns - is the difference between code that works and code that works correctly.',
    bullets: [
      '🔢 Sequential: top-to-bottom, every line runs - the default',
      '🔀 Conditional: one of several branches runs based on a boolean test',
      '🔄 Loops: a block repeats until a condition becomes false',
      '⏭️  Jumps: break/continue/return/throw alter flow mid-execution',
    ],
    tip: 'Programs can be understood as state machines - they start in one state, and control flow decides how they transition between states based on inputs and conditions. When debugging, the most useful question is always "which branch did execution take, and why?" Learning to trace control flow mentally - or with a debugger - is the most valuable debugging skill you can develop.',
  },
  {
    type: 'theory',
    title: 'The if Statement - Complete Syntax and Semantics 📋',
    text: 'The if statement is the most fundamental conditional. Every programming language has it. JavaScript\'s version has important nuances.\n\nFull syntax:\n  if (condition) {\n      // runs when condition is truthy\n  }\n\nCondition rules:\n  • Any expression is valid - JS converts it to boolean\n  • Truthy values: non-zero numbers, non-empty strings, objects, arrays, functions\n  • Falsy values: false, 0, -0, 0n, "", null, undefined, NaN\n  // Objects and arrays are ALWAYS truthy, even if empty:\n  if ([])   { console.log("truthy"); }  // runs!\n  if ({})   { console.log("truthy"); }  // runs!\n  if (0)    { console.log("truthy"); }  // skipped\n  if ("")   { console.log("truthy"); }  // skipped\n  if (null) { console.log("truthy"); }  // skipped\n\nAlways use braces - even for one-liners:\n  // BAD - the dangling else problem:\n  if (x > 0)\n      if (y > 0)\n          console.log("both positive");\n  else\n      console.log("x is not positive?"); // WRONG: else binds to inner if!\n\n  // GOOD - braces make nesting unambiguous:\n  if (x > 0) {\n      if (y > 0) {\n          console.log("both positive");\n      }\n  } else {\n      console.log("x is not positive");\n  }\n\nThe condition is an expression:\n  if (x = 5) { ... }   // ASSIGNMENT inside if! (probably a bug - use ===)\n  if (x == 5) { ... }  // loose equality (use === instead)\n  if (x === 5) { ... } // strict equality - correct\n\n  // Multiple conditions with logical operators:\n  if (age >= 18 && hasId) { ... }          // both must be true\n  if (isAdmin || isModerator) { ... }       // either must be true\n  if (!isBanned && isVerified) { ... }      // not banned AND verified',
    bullets: [
      '📦 Always wrap if bodies in braces {} - prevents the "dangling else" bug',
      '⚠️  if (x = 5) - assignment in condition is (almost always) a bug',
      '✅ Use === not == in conditions - type coercion causes subtle mismatches',
      '📋 [], {}, and functions are always truthy - even empty arrays and objects',
    ],
    tip: 'The "dangling else" problem: in if (a) if (b) X; else Y - which if does the else belong to? The answer (both in JavaScript and C/Java/C++) is the INNERMOST if. So else Y runs when b is false (not when a is false). This is one of the most notorious sources of logic bugs in all of programming history. The fix is simple: always use braces. Some style guides (like Google\'s) and linters (eslint curly rule) enforce braces even for single-statement bodies for exactly this reason.',
  },
  {
    type: 'theory',
    title: 'if...else and if...else if...else - Multi-Branch Decisions 🌿',
    text: 'Real decisions are rarely binary. JavaScript\'s if...else if chain handles any number of branches.\n\nif...else - two-way decision:\n  if (isLoggedIn) {\n      showDashboard();\n  } else {\n      showLoginPage();\n  }\n  // Exactly ONE branch executes - either the if or the else, never both\n\nif...else if...else - multi-way decision:\n  function classify(score) {\n      if (score >= 90) {\n          return "A";\n      } else if (score >= 80) {\n          return "B";\n      } else if (score >= 70) {\n          return "C";\n      } else if (score >= 60) {\n          return "D";\n      } else {\n          return "F";\n      }\n  }\n  // JS tests conditions TOP TO BOTTOM - stops at the first true one\n  // The order of else if branches MATTERS\n\nOrder matters - wrong order breaks logic:\n  // BUG: wrong order\n  if (score >= 60) return "D";   // score of 95 hits this first!\n  if (score >= 70) return "C";   // never reached for score >= 60\n\n  // CORRECT: most specific first (highest threshold first for descending)\n  if (score >= 90) return "A";\n  if (score >= 80) return "B";\n  // ...\n\nThe else catch-all:\n  function getDiscount(tier) {\n      if (tier === "gold")   return 0.30;\n      else if (tier === "silver") return 0.15;\n      else if (tier === "bronze") return 0.05;\n      else return 0;  // catch-all - handles unexpected values safely\n  }\n\nChaining without else - all conditions tested:\n  // Without else - ALL conditions are evaluated:\n  if (a) doA();\n  if (b) doB();  // runs regardless of whether doA() ran\n  // With else if - stops at first match:\n  if (a) doA();\n  else if (b) doB();  // only runs if a was false',
    bullets: [
      '🔀 if...else: exactly one branch executes - the if body or the else body',
      '📋 else if chain: tested top-to-bottom - first matching condition wins',
      '⚠️  Order matters: put more specific / higher-threshold conditions FIRST',
      '🎯 else catch-all: handles unexpected/default values - always add for safety',
    ],
    tip: 'When you have a chain of if (a) ... if (b) ... (without else), ALL conditions are evaluated. When you have if (a) ... else if (b), only the first matching branch runs. This is a crucial semantic difference. In a scoring system: if (score > 90) bonus = 100; if (score > 80) bonus = 50; - a score of 95 hits BOTH, ending with bonus = 50 (wrong!). With else if: if (score > 90) bonus = 100; else if (score > 80) bonus = 50; - 95 gets 100 (correct). Always use else if for mutually exclusive conditions.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'In an if...else if chain, conditions are tested top-to-bottom and JavaScript stops at the first __________ condition. All remaining else if and else branches are skipped.',
    codeParts: ['function getLabel(n) {\n    if (n > 100) {\n        return "huge";\n    } else if (n > 50) {\n        return "large";\n    } else if (n > 10) {\n        return "medium";\n    } else {\n        return "small";   // catch-all - runs when all above are false\n    }\n}\n\n// getLabel(75) → tests n>100? NO → tests n>50? YES → returns "large"\n// Stops at first ', ' condition - never tests n>10 for value 75\n\nconsole.log(getLabel(75));   // "large"\nconsole.log(getLabel(5));    // "small"\nconsole.log(getLabel(200));  // "huge"'],
    answer: 'true',
    tiles: ['true', 'false', 'matching', 'valid'],
  },
  {
    type: 'theory',
    title: 'Nested if Statements - The Arrow Anti-Pattern ⚠️',
    text: 'Nesting if statements inside other if statements creates deeply indented code - the "arrow anti-pattern" - that is hard to read and maintain.\n\nThe arrow anti-pattern:\n  function processOrder(order) {\n      if (order) {\n          if (order.user) {\n              if (order.user.isVerified) {\n                  if (order.items.length > 0) {\n                      if (order.payment.isValid) {\n                          // actual logic - buried 5 levels deep!\n                          return chargeAndFulfill(order);\n                      } else {\n                          return { error: "Invalid payment" };\n                      }\n                  } else {\n                      return { error: "Empty cart" };\n                  }\n              } else {\n                  return { error: "User not verified" };\n              }\n          } else {\n              return { error: "No user" };\n          }\n      } else {\n          return { error: "No order" };\n      }\n  }\n  // The shape: } else { ... } else { ... } looks like a sideways arrow →\n  // Hard to read, hard to follow, easy to miss edge cases\n\nWhy it happens:\n  Each level of nesting adds one level of cognitive load. By level 3-4, it\'s very hard to track which condition applies to which branch. The "happy path" (the success case) gets buried at the deepest nesting level.\n\nCyclomatic complexity:\n  Every if/else adds 1 to the complexity score.\n  Complexity of 5+ = hard to test, hard to maintain.\n  Each branch needs its own test case.\n  5 nested ifs = up to 32 possible paths to test!',
    bullets: [
      '🏹 Arrow anti-pattern: each nested if indents the success path further right',
      '🧠 Cognitive load: humans can comfortably track 2-3 nesting levels, not 5+',
      '🔢 Cyclomatic complexity: each branch adds a path that must be tested',
      '✅ Solution: guard clauses - return early for error conditions',
    ],
    tip: 'The "happy path" is the sequence of steps that runs when everything goes right. In the arrow anti-pattern, the happy path is buried at the deepest nesting level - you have to read through all the error conditions to find the main logic. The guard clause pattern (next slide) inverts this: handle all the error conditions first with early returns, so the happy path runs at the TOP LEVEL with no nesting. Code reads linearly from "what went wrong?" to "what to do when everything is fine."',
  },
  {
    type: 'theory',
    title: 'Guard Clauses - Flatten Nesting with Early Returns 🛡️',
    text: 'Guard clauses handle failure conditions early, returning or throwing immediately, so the main logic runs without nesting.\n\nRefactoring the arrow anti-pattern with guard clauses:\n  // BEFORE - arrow anti-pattern:\n  function processOrder(order) {\n      if (order) {\n          if (order.user) {\n              if (order.user.isVerified) {\n                  // ... success at level 3+\n              }\n          }\n      }\n  }\n\n  // AFTER - guard clauses:\n  function processOrder(order) {\n      if (!order)                 return { error: "No order" };\n      if (!order.user)            return { error: "No user" };\n      if (!order.user.isVerified) return { error: "User not verified" };\n      if (!order.items.length)    return { error: "Empty cart" };\n      if (!order.payment.isValid) return { error: "Invalid payment" };\n\n      // Happy path - no nesting, clear and linear:\n      return chargeAndFulfill(order);\n  }\n\nGuard clause rules:\n  • Check for the INVERSE of what you need (if (!condition) return)\n  • Return/throw IMMEDIATELY - no else needed\n  • Stack them at the top of the function\n  • The positive logic follows naturally with zero nesting\n\nWith throw for true errors:\n  function getUser(id) {\n      if (!id)       throw new TypeError("id is required");\n      if (!isValidId(id)) throw new RangeError(`Invalid id: ${id}`);\n      return db.findUser(id);  // happy path at top level\n  }\n\nWith early continue in loops:\n  for (const item of items) {\n      if (!item.isActive) continue;  // skip inactive - guard clause for loops\n      if (item.price < 0) continue;  // skip invalid\n      process(item);  // happy path\n  }',
    bullets: [
      '🛡️  Guard clause: if (!condition) return early - inverts the nesting',
      '🎯 Happy path: runs at TOP LEVEL after all guards - flat, readable, clear',
      '🔄 In loops: use continue as a guard - skip bad items, process good ones',
      '⚡ No else needed after a return - the function already exited',
    ],
    tip: 'Guard clauses are the single most impactful refactoring for reducing code complexity. A function with 5 nested ifs often becomes a function with 4 single-line guards and 3 lines of actual logic. The transformation always follows the same pattern: take the OUTERMOST if condition, negate it, return/throw early, delete the else. Repeat for each level. Tools like SonarQube and CodeClimate flag functions with cyclomatic complexity > 10 as maintenance risks - guard clauses are the primary way to reduce that number.',
  },
  {
    type: 'theory',
    title: 'The switch Statement - Complete Reference 🔄',
    text: 'The switch statement compares a single value against multiple cases. It is most useful when comparing the same variable against many specific values.\n\nFull syntax:\n  switch (expression) {\n      case value1:\n          // code for value1\n          break;\n      case value2:\n          // code for value2\n          break;\n      case value3:\n      case value4:          // fallthrough: value3 and value4 share a body\n          // code for value3 or value4\n          break;\n      default:\n          // runs if no case matched\n  }\n\nHow switch works:\n  1. Evaluates expression ONCE\n  2. Compares to each case value using STRICT equality (===)\n  3. Jumps to matching case label\n  4. Executes statements until it hits break, return, or end of switch\n\nExample:\n  function getDayName(day) {\n      switch (day) {\n          case 0: return "Sunday";\n          case 1: return "Monday";\n          case 2: return "Tuesday";\n          case 3: return "Wednesday";\n          case 4: return "Thursday";\n          case 5: return "Friday";\n          case 6: return "Saturday";\n          default: return "Invalid day";\n      }\n  }\n  // Using return instead of break - cleaner for value-producing switches\n\nCase values can be any expression:\n  const x = 5;\n  switch (x) {\n      case 2 + 3:  // 5 - matches! case values are evaluated\n          console.log("five");\n          break;\n      case Math.sqrt(25):  // 5 - also matches... first match wins\n          console.log("also five");\n          break;\n  }\n\nLet/const in case blocks - must use explicit braces:\n  switch (action) {\n      case "add": {\n          const result = a + b;  // block scope via {}\n          console.log(result);\n          break;\n      }\n      case "sub": {\n          const result = a - b;  // own scope - no conflict with case "add"\n          console.log(result);\n          break;\n      }\n  }',
    bullets: [
      '🔍 switch uses strict equality (===) for comparisons - no type coercion',
      '🛑 break: exits the switch; without it, execution FALLS THROUGH to next case',
      '📋 default: the catch-all - runs when no case matches; can be anywhere',
      '📦 let/const in cases: wrap case body in {} to create its own block scope',
    ],
    tip: 'A subtle switch behavior: the default case doesn\'t have to be at the end - it can be placed anywhere and still acts as the catch-all. However, if default is NOT last and has no break, execution falls through to the next case label after it. Convention: always put default at the end with a break (or return/throw) for clarity and to avoid fallthrough surprises. ESLint\'s default-case rule enforces that default is present, and no-fallthrough enforces break/return in every case.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'In a switch statement, the __________ keyword exits the switch after a case\'s code runs. Without it, execution "falls through" and continues running the next case\'s code even if it doesn\'t match.',
    codeParts: ['function getStatusMessage(code) {\n    switch (code) {\n        case 200:\n            return "OK";          // return also exits the switch\n        case 301:\n            console.log("Redirecting...");\n            ', ';                  // WITHOUT this, code 301 would also run case 302!\n        case 302:\n            return "Redirect";\n        case 404:\n            return "Not Found";\n        case 500:\n            return "Server Error";\n        default:\n            return "Unknown status";\n    }\n}\n\n// Without break after case 301 - FALLTHROUGH BUG:\n// getStatusMessage(301) → logs "Redirecting..." then returns "Redirect" (wrong!)'],
    answer: 'break',
    tiles: ['break', 'stop', 'exit', 'end'],
  },
  {
    type: 'theory',
    title: 'switch Fallthrough - Bug or Feature? ☠️',
    text: 'Fallthrough is when a case has no break and execution continues into the next case. It is sometimes a bug, sometimes intentional.\n\nAccidental fallthrough (bug):\n  switch (status) {\n      case "loading":\n          showSpinner();\n          // BUG: missing break - falls through to "error"!\n      case "error":\n          showError();\n          break;\n      case "success":\n          showData();\n          break;\n  }\n  // status === "loading" → runs showSpinner() AND showError()!\n\nIntentional fallthrough - grouping cases:\n  // Multiple cases sharing the same handler:\n  switch (fileExtension) {\n      case ".jpg":\n      case ".jpeg":\n      case ".png":\n      case ".gif":\n      case ".webp":\n          return "image";      // all 5 extensions fall through to here\n      case ".mp4":\n      case ".webm":\n          return "video";\n      default:\n          return "unknown";\n  }\n  // Empty cases with no code intentionally fall through - this is fine\n\nIntentional fallthrough in logic (rare, risky):\n  // Deliberate fallthrough with comment:\n  switch (level) {\n      case 3:\n          grantHighAccess();\n          // falls through\n      case 2:\n          grantMediumAccess();\n          // falls through\n      case 1:\n          grantBasicAccess();\n          break;\n  }\n  // Level 3 grants ALL THREE levels - intentional accumulation\n  // Always add // falls through comment to signal intent to readers\n\nESLint no-fallthrough rule:\n  // ESLint flags unintentional fallthrough\n  // Allows intentional fallthrough when preceded by:\n  // falls through  OR  fallthrough  comment (case-insensitive)',
    bullets: [
      '☠️  Accidental fallthrough: forgotten break causes multiple cases to run - common bug',
      '✅ Intentional grouping: empty cases stacked with no code - safe and idiomatic',
      '📝 Intentional logic fallthrough: add // falls through comment to signal intent',
      '🔍 ESLint no-fallthrough: catches accidental fallthrough while allowing intentional',
    ],
    tip: 'Because fallthrough is such a common source of bugs, many developers prefer using object lookup tables or if...else if chains instead of switch entirely. The TypeScript compiler also warns about fallthrough. If you must use switch with intentional logic fallthrough (not just empty case grouping), always add a // falls through comment - it signals intent, satisfies linters, and prevents future developers from "fixing" the fallthrough thinking it was a bug.',
  },
  {
    type: 'theory',
    title: 'Truthy and Falsy in Conditions - The Complete Picture 🎭',
    text: 'JavaScript\'s if statement does not require a boolean - any expression is evaluated for its truthiness. Understanding this prevents an entire category of bugs.\n\nAll 6 falsy values (the only ones that cause if to skip its body):\n  false         // the boolean false\n  0             // the number zero\n  -0            // negative zero (same as 0 for most purposes)\n  0n            // BigInt zero\n  ""            // empty string (both "" and \'\')\n  null          // intentional absence of value\n  undefined     // variable declared but not assigned\n  NaN           // Not a Number (result of failed numeric operations)\n\nEverything else is truthy - including these common surprises:\n  "0"          → truthy (non-empty string, even if it\'s "false")\n  "false"      → truthy (any non-empty string)\n  0.0          → falsy (it IS zero)\n  []           → truthy (empty array!)\n  {}           → truthy (empty object!)\n  function(){} → truthy (any function)\n  -1           → truthy (non-zero number)\n  Infinity     → truthy (not zero, not NaN)\n\nCommon conditional bugs:\n  // Bug: checking for empty array with if\n  if (arr) { ... }           // true even for empty array!\n  // Fix:\n  if (arr.length > 0) { ... }  // correct\n  if (arr.length) { ... }      // also works (0 is falsy)\n\n  // Bug: checking number for "no value"\n  if (count) { ... }         // false for count=0! 0 is a valid count\n  // Fix:\n  if (count !== undefined && count !== null) { ... }\n  if (count != null) { ... }  // null check for both null and undefined\n  if (count ?? false) { ... } // if count is not null/undefined\n\nExplicit boolean conversion:\n  Boolean(value)  // explicit - always safe\n  !!value         // double negation - shorthand\n  if (Boolean(arr.length)) { ... }  // crystal clear intent',
    bullets: [
      '❌ Only 8 falsy values: false, 0, -0, 0n, "", null, undefined, NaN',
      '⚠️  [] and {} are TRUTHY - empty collections do not count as falsy',
      '🔢 if (count) fails for count=0 - use count !== null for numeric guards',
      '✅ Boolean(x) and !!x: explicit conversion - communicates intent clearly',
    ],
    tip: '"0" (the string) is truthy but 0 (the number) is falsy. This causes a classic bug with HTML input values: const age = document.getElementById("age").value; if (age) - this is true even when the user typed "0" (since "0" is a non-empty string). To correctly check: const ageNum = Number(age); if (!isNaN(ageNum) && ageNum > 0) - convert first, then check. Always be explicit about what "empty" means for your data type.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'An empty array [] is __________ in JavaScript - it passes an if condition. To check if an array has elements, always check arr.length instead.',
    codeParts: ['// Falsy values - ONLY these 8 fail an if condition:\nconst falsy = [false, 0, -0, 0n, "", null, undefined, NaN];\n\n// Common SURPRISES - these are all truthy:\nif ([])          console.log("empty array is ", "!"); // runs!\nif ({})          console.log("empty object is ", "!"); // runs!\nif ("0")         console.log("string zero is ", "!"); // runs!\nif (-1)          console.log("negative one is ", "!"); // runs!\n\n// Correct array emptiness check:\nconst items = [];\nif (items.length === 0) {\n    console.log("cart is empty");\n}\n// NOT: if (!items) - that only catches null/undefined, not []'],
    answer: 'truthy',
    tiles: ['truthy', 'falsy', 'boolean', 'null'],
  },
  {
    type: 'theory',
    title: 'Comparison Pitfalls in Conditions ⚖️',
    text: 'The condition expression in an if statement is where many subtle bugs live. Here are every comparison pitfall and how to avoid them.\n\nAlways use === (never == in conditions):\n  if (x == 0)  { ... }   // true for: 0, "", false, null, undefined, []\n  if (x === 0) { ... }   // true ONLY for the number 0\n\n  // The dangerous == coercions:\n  0 == ""        → true   // both coerce to 0\n  0 == false     → true   // false coerces to 0\n  0 == "0"       → true   // "0" coerces to 0\n  null == undefined → true // special rule\n  [] == false    → true   // [] → "" → 0, false → 0\n\nThe null/undefined check:\n  if (x == null) { ... }  // idiomatic: checks both null AND undefined\n  if (x === null || x === undefined) { ... }  // explicit, same effect\n  // The ONE acceptable use of == in conditions\n\nCommon comparison mistakes:\n  // 1. Assignment instead of comparison:\n  if (x = 5) { ... }   // BUG: assigns 5 to x, always truthy for non-zero\n  if (x === 5) { ... } // correct\n\n  // 2. Comparing NaN:\n  if (x === NaN) { ... }  // NEVER works - NaN !== NaN always!\n  if (Number.isNaN(x)) { ... }  // correct\n\n  // 3. Object/array equality:\n  if (arr1 === arr2) { ... }  // compares references - almost never what you want\n  if (arr1.length === arr2.length && arr1.every((v,i)=>v===arr2[i])) // content equal\n  if (JSON.stringify(a) === JSON.stringify(b)) { ... } // quick deep equality (has limits)\n\n  // 4. Floating point comparison:\n  if (0.1 + 0.2 === 0.3) { ... }  // false! floating-point imprecision\n  if (Math.abs(0.1 + 0.2 - 0.3) < Number.EPSILON) { ... }  // correct\n\n  // 5. String comparison vs numeric:\n  if ("10" > "9") { ... }  // false! lexicographic: "1" < "9"\n  if (10 > 9) { ... }      // true - numeric comparison',
    bullets: [
      '🔴 Never use == in conditions (except x == null) - use === always',
      '🚫 if (x === NaN) never works - use Number.isNaN(x)',
      '⚠️  if (arr1 === arr2) compares references, not contents',
      '📐 Float comparison: use Math.abs(a - b) < Number.EPSILON, not a === b',
    ],
    tip: 'The assignment-in-condition bug (if (x = 5)) is so common that many linters flag it immediately. But there IS a valid use: while ((line = file.readLine()) !== null) - the assignment in the while condition reads a line AND checks if it\'s null in one expression. ESLint\'s no-cond-assign rule allows this pattern when the assignment is wrapped in extra parens: while ((line = file.readLine()) !== null). This signals "yes, I intended assignment here." Without extra parens, it flags as a likely bug.',
  },
  {
    type: 'theory',
    title: 'Logical Operators as Conditionals - Short-Circuit Patterns ⚡',
    text: 'Logical operators && and || do more than combine booleans - they implement conditional execution and conditional values without explicit if statements.\n\n&& for conditional execution:\n  // Execute code only if condition is true:\n  isLoggedIn && showWelcomeBanner();\n  // Equivalent to:\n  if (isLoggedIn) showWelcomeBanner();\n\n  // Guard property access:\n  user && user.profile && user.profile.avatar && renderAvatar(user.profile.avatar);\n  // Modern: optional chaining is cleaner:\n  user?.profile?.avatar && renderAvatar(user.profile.avatar);\n\n|| for fallback values:\n  const name = user.name || "Guest";\n  const port = config.port || 3000;\n  // Pitfall: 0, false, "" also trigger the fallback!\n  const count = data.count || 0;  // BUG if data.count is already 0\n  const count = data.count ?? 0;  // CORRECT - only triggers for null/undefined\n\nCombined patterns:\n  // Only log in development:\n  process.env.NODE_ENV !== "production" && console.log("Debug:", data);\n\n  // Default with transformation:\n  const label = (user.role === "admin" && "Administrator") || "Regular User";\n  // When user.role === "admin": "Administrator" && evaluates → "Administrator"\n  // Otherwise: false || "Regular User" → "Regular User"\n\n! for negation conditions:\n  if (!isLoading) renderContent();\n  if (!error) proceed();\n  if (!arr.length) showEmptyState();\n  // Double negation converts to boolean:\n  const hasItems = !!arr.length;  // 0 → false, 5 → true\n\nIn React - conditional rendering patterns:\n  // Short-circuit:\n  {isLoggedIn && <UserMenu />}\n  // Ternary:\n  {isLoading ? <Spinner /> : <Content />}\n  // Nullish display:\n  {user?.displayName ?? "Anonymous"}',
    bullets: [
      '⚡ a && fn(): calls fn() only if a is truthy - conditional execution without if',
      '🔄 a || b: returns a if truthy, else b - use ?? for null/undefined-only defaults',
      '❗ !condition: negate - !isLoading, !error, !!value (convert to boolean)',
      '⚛️  React: {condition && <Component />} - standard short-circuit render pattern',
    ],
    tip: 'The pattern isAdmin && showAdminPanel() reads like English: "if is admin, show admin panel." This is great for simple, one-line conditional side effects. But for anything more complex, use a real if statement - the && pattern\'s readability advantage disappears when the right side has multiple statements or needs an else. A good rule: use && when the right side is a single expression (like a JSX element or a function call); use if when you need multiple statements or an else branch.',
  },
  {
    type: 'theory',
    title: 'The Ternary Operator in Conditionals - Inline Decisions 🔀',
    text: 'The ternary operator is the only JavaScript operator with three operands. It is an expression - unlike if, it produces a value - making it usable in places if cannot go.\n\nBasic syntax:\n  condition ? valueIfTrue : valueIfFalse\n\nWhere ternary excels (if cannot be used):\n  // Inside a variable declaration:\n  const label = age >= 18 ? "Adult" : "Minor";\n  // Inside JSX:\n  return <div>{isReady ? <App /> : <Loading />}</div>;\n  // Inside template literals:\n  console.log(`Status: ${online ? "online" : "offline"}`);\n  // As a function argument:\n  log(level, isError ? "Error occurred" : "Success");\n  // In object literals:\n  const options = { mode: isDev ? "development" : "production" };\n\nNested ternary - readable when aligned:\n  const grade =\n      score >= 90 ? "A"\n    : score >= 80 ? "B"\n    : score >= 70 ? "C"\n    : score >= 60 ? "D"\n    : "F";\n  // Each ? and : on its own line - reads like if/else if\n  // Maximum 3-4 levels - after that, use switch or lookup table\n\nTernary anti-patterns:\n  // DON\'T use for side effects:\n  isReady ? startApp() : showError();  // use if/else for side effects\n\n  // DON\'T nest unformatted:\n  const v = a ? b ? c : d : e ? f : g;  // unreadable\n\n  // DON\'T use when branches are complex:\n  const x = condition\n      ? (() => { /* many lines */ })()\n      : (() => { /* many lines */ })();\n  // Use an if statement instead\n\nTernary vs if - the decision rule:\n  • Use ternary: selecting between two VALUES, inline context needed\n  • Use if: performing ACTIONS (side effects), more than one statement per branch\n  • Use switch: comparing one value against many specific values\n  • Use object map: many value→result mappings',
    bullets: [
      '🔀 Ternary is an EXPRESSION - use inside JSX, template literals, declarations',
      '📐 Nested ternary: align each : on its own line - max 3-4 levels',
      '⚠️  Ternary for side effects (function calls) - use if/else instead',
      '✅ One-liner decisions: const label = ok ? "Yes" : "No" - perfect ternary use',
    ],
    tip: 'Ternary and if are often interchangeable but the ternary has an important property: it always produces a value. This matters for functional patterns and for places where JavaScript requires an expression. In JSX: you cannot put an if statement inside {}, but you can put a ternary. In a default parameter: function greet(name = prompt("Name") || "Guest") - that entire expression works because ternaries are expressions. The constraint "must be an expression" is the primary driver for choosing ternary over if.',
  },
  {
    type: 'theory',
    title: 'Optional Chaining and Nullish Coalescing in Conditions 🔗',
    text: 'Two modern operators (ES2020) that simplify a huge class of conditional patterns: safely accessing nested properties and providing defaults without the || pitfall.\n\nOptional chaining (?.) in conditions:\n  // Before ES2020:\n  if (user && user.profile && user.profile.settings && user.profile.settings.darkMode) {\n      enableDarkMode();\n  }\n\n  // With ?. (ES2020):\n  if (user?.profile?.settings?.darkMode) {\n      enableDarkMode();\n  }\n  // Returns undefined (falsy) at any null/undefined point - no TypeError\n\n  // Method calls:\n  if (arr?.find(x => x.id === id)?.isActive) {\n      processItem();\n  }\n\n  // Computed property:\n  if (data?.["key"]?.nested) { ... }\n\nNullish coalescing (??) in conditions:\n  // Setting conditional defaults:\n  const timeout = config.timeout ?? 5000;\n  // Only uses 5000 if timeout is null or undefined - NOT for 0 or false\n\n  // Combined with optional chaining:\n  const theme = user?.preferences?.theme ?? "light";\n  const port  = process.env.PORT ?? 3000;\n  const page  = Number(params.get("page")) || 1;  // || ok here: NaN is falsy\n\nConditional patterns comparison:\n  const x = a || b;   // b if a is ANY falsy (0, false, "", null, undefined)\n  const x = a ?? b;   // b ONLY if a is null or undefined\n  const x = a?.b;     // undefined if a is null/undefined, else a.b\n  const x = a?.b ?? b;// safely access a.b with fallback\n\nPractical example - reading deeply nested API data:\n  const avatarUrl =\n      response?.data?.user?.profile?.avatar?.url\n      ?? "/images/default-avatar.png";\n\n  const isActive =\n      response?.data?.user?.account?.status === "active"\n      ?? false;  // false if any part is null/undefined',
    bullets: [
      '🔗 ?. in if condition: if (a?.b?.c) - returns undefined (falsy) for any missing link',
      '❓ ?? for defaults: use instead of || when 0, false, "" are valid values',
      '🔗 Chain them: user?.prefs?.theme ?? "light" - safe access + safe default',
      '✅ Replaces: long && chains (a && a.b && a.b.c) - cleaner and faster to type',
    ],
    tip: 'Optional chaining with a condition at the end is a subtle pattern: if (user?.isAdmin) runs the body when user exists AND isAdmin is truthy. But if user is null: user?.isAdmin returns undefined (falsy), so the body is skipped - no TypeError. This is perfect for rendering admin-only UI: {user?.isAdmin && <AdminPanel />}. The key insight: ?. short-circuits the entire chain returning undefined, which is falsy and safe to use in boolean contexts.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'The __________ operator safely accesses nested properties - returning undefined (not a TypeError) if any link in the chain is null or undefined.',
    codeParts: ['// Safe property access without optional chaining (verbose):\nconst city1 = user && user.address && user.address.city;\n\n// With optional chaining (ES2020):\nconst city2 = user', '.address', '.city;\n\n// In a condition:\nif (user', '.profile', '.isVerified) {\n    grantAccess();\n}\n\n// Combined with nullish coalescing:\nconst displayName = user', '.name ?? "Guest";\nconst theme = settings', '.ui', '.colorTheme ?? "dark";'],
    answer: '?',
    tiles: ['?', '??', '?.', '!.'],
  },
  {
    type: 'theory',
    title: 'Object Lookup Tables - Replace switch Chains 🗂️',
    text: 'When a switch or if...else if chain maps one value to another, an object lookup table is often cleaner, more maintainable, and faster.\n\nswitch replaced by object:\n  // BEFORE - switch:\n  function getStatusLabel(code) {\n      switch (code) {\n          case 200: return "OK";\n          case 201: return "Created";\n          case 400: return "Bad Request";\n          case 401: return "Unauthorized";\n          case 403: return "Forbidden";\n          case 404: return "Not Found";\n          case 500: return "Server Error";\n          default:  return "Unknown";\n      }\n  }\n\n  // AFTER - object lookup:\n  const STATUS_LABELS = {\n      200: "OK",\n      201: "Created",\n      400: "Bad Request",\n      401: "Unauthorized",\n      403: "Forbidden",\n      404: "Not Found",\n      500: "Server Error",\n  };\n  const getStatusLabel = code => STATUS_LABELS[code] ?? "Unknown";\n\nAdvantages of lookup tables:\n  • Data and logic are separated - labels can come from an API\n  • Easy to add/remove entries without changing logic\n  • O(1) lookup - JavaScript object property access is hash-based\n  • Testable data structure (just check the object)\n  • Can be serialized to JSON and back\n\nLookup table with functions (strategy pattern):\n  const ACTIONS = {\n      "add":    (state, payload) => ({ ...state, items: [...state.items, payload] }),\n      "remove": (state, payload) => ({ ...state, items: state.items.filter(i => i.id !== payload) }),\n      "clear":  (state)         => ({ ...state, items: [] }),\n  };\n  function reducer(state, action) {\n      const handler = ACTIONS[action.type];\n      if (!handler) throw new Error(`Unknown action: ${action.type}`);\n      return handler(state, action.payload);\n  }\n  // This IS how Redux reducers work internally!',
    bullets: [
      '🗂️  Object lookup: map values to results - O(1) hash lookup, no switch needed',
      '📦 Data + logic separated: the table can be imported, exported, or fetched',
      '🔧 Strategy pattern: values can be functions - table of behaviors, not just strings',
      '✅ ACTIONS[type] ?? "default" - object lookup with fallback in one expression',
    ],
    tip: 'Lookup tables shine when the number of cases grows. A switch with 50 cases is hard to read. A 50-entry object is easy to scan, and you can even generate it programmatically: const STATUS_MAP = Object.fromEntries(responses.map(r => [r.code, r.label])). You can also split the table across files or fetch it from an API. The table becomes data that can be tested in isolation, versioned separately, or loaded lazily - none of which is easy with a switch statement baked into a function.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'An object lookup table uses the value as a property key. When the key is not found, the access returns __________. Combine with ?? to provide a fallback.',
    codeParts: ['const DIRECTIONS = {\n    "N": "North",\n    "S": "South",\n    "E": "East",\n    "W": "West",\n};\n\n// Property access for a key that exists:\nconsole.log(DIRECTIONS["N"]);   // "North"\nconsole.log(DIRECTIONS["E"]);   // "East"\n\n// Property access for a key that does NOT exist:\nconsole.log(DIRECTIONS["X"]);   // ', '\n\n// Using ?? for a fallback:\nconst getDir = code => DIRECTIONS[code] ?? "Unknown direction";\nconsole.log(getDir("N"));   // "North"\nconsole.log(getDir("X"));   // "Unknown direction"'],
    answer: 'undefined',
    tiles: ['undefined', 'null', 'false', '"undefined"'],
  },
  {
    type: 'theory',
    title: 'switch(true) - Pattern Matching for Complex Conditions 🎯',
    text: 'switch(true) is an unusual but powerful pattern: instead of matching a value against cases, it evaluates each case as a boolean and runs the first truthy one.\n\nThe switch(true) pattern:\n  switch (true) {\n      case score >= 90:\n          grade = "A";\n          break;\n      case score >= 80:\n          grade = "B";\n          break;\n      case score >= 70:\n          grade = "C";\n          break;\n      default:\n          grade = "F";\n  }\n  // Equivalent to if...else if, but different visual structure\n  // Each case expression is evaluated as a boolean\n  // First case where the expression is truthy wins\n\nWhen switch(true) adds value - multiple variables:\n  function categorize(age, income) {\n      switch (true) {\n          case age < 18:\n              return "minor";\n          case age >= 65:\n              return "senior";\n          case income > 100_000:\n              return "high-income adult";\n          case income > 50_000:\n              return "middle-income adult";\n          default:\n              return "general adult";\n      }\n  }\n  // if...else if would look exactly the same syntactically\n  // switch(true) is more of a style preference here\n\nComparing switch(true) vs if...else if:\n  // switch(true) advantages:\n  //   • Visual alignment of conditions can be clearer\n  //   • Clear intent: we are finding the first matching condition\n  //   • Works well in some style guides for multi-variable conditions\n\n  // if...else if advantages:\n  //   • More familiar to all developers\n  //   • No fallthrough risk\n  //   • Linters and tools handle it more predictably\n\n  // Both are semantically equivalent - choose based on team style guide.',
    bullets: [
      '🎯 switch(true): evaluates each case as boolean - runs first truthy case',
      '📋 Semantically equivalent to if...else if - matters only for readability style',
      '✅ Multiple variable conditions: switch(true) can visually align complex checks',
      '⚠️  Still needs break - fallthrough applies just like normal switch',
    ],
    tip: 'switch(true) is a polarizing pattern. Some developers find it elegant for aligning complex conditions. Others find it confusing - switch traditionally matches a single value, and seeing switch(true) violates that expectation. The general consensus: use if...else if for most cases (it\'s universally understood), and reserve switch(true) for cases where the visual alignment genuinely improves readability. What matters most is that your team agrees on a style guide and uses it consistently.',
  },
  {
    type: 'theory',
    title: 'Conditional Complexity and Cyclomatic Complexity 📊',
    text: 'As conditions multiply, code becomes harder to understand and test. Cyclomatic complexity is a metric that measures this - and how to control it.\n\nWhat is cyclomatic complexity?\n  Cyclomatic complexity = number of independent paths through code.\n  Each branching statement adds one to the count:\n  • if / else if\n  • switch case\n  • for / while / do-while\n  • && / || in conditions\n  • catch\n  • ternary ?\n\n  A function starting complexity = 1.\n  function example(x, y) {          // complexity: 1\n      if (x > 0) {                   // +1 → 2\n          if (y > 0) {               // +1 → 3\n              return "both pos";\n          } else {                   // (else doesn\'t add)\n              return "x pos y neg";\n          }\n      } else if (x < 0) {            // +1 → 4\n          return "x neg";\n      }\n      return "x zero";\n  }\n  // Complexity: 4 - moderate, 4 test cases needed for full branch coverage\n\nComplexity thresholds:\n  1–5   → simple - easy to understand and test\n  6–10  → moderate - add comments, consider splitting\n  11+   → high - should be refactored\n  20+   → very high - untestable, rewrite urgently\n\nReducing complexity:\n  // 1. Extract to helper functions:\n  if (isValidUser(user) && hasPermission(user, "edit")) { ... }\n  // Instead of all the checks inline\n\n  // 2. Lookup tables replace switch branches:\n  const handler = HANDLERS[type] ?? defaultHandler;\n  // Replaces switch with 10 cases - complexity drops by 9!\n\n  // 3. Guard clauses flatten nesting:\n  if (!valid) return;  // +1 complexity but removes an entire nested branch level\n\n  // 4. Polymorphism - each subclass handles its own case',
    bullets: [
      '📊 Cyclomatic complexity: count branching points - each if/case/&& adds 1',
      '🎯 Threshold: aim for complexity ≤ 10 per function; > 20 is a red flag',
      '🏗️  Reduce with: guard clauses, lookup tables, extracted helpers, polymorphism',
      '🧪 Practical impact: complexity N means N test cases for full branch coverage',
    ],
    tip: 'ESLint\'s complexity rule enforces a maximum: "complexity": ["error", 10] fails the lint check if any function exceeds 10. This is a valuable gate in CI pipelines. When you hit the limit, the refactoring direction is usually: (1) extract helper functions to name intermediate conditions, (2) replace switch with lookup tables, (3) apply guard clauses. Each of these moves complexity from the function body into smaller, independently testable units - which is the goal.',
  },
  {
    type: 'theory',
    title: 'Clean Conditionals - Best Practices 🏆',
    text: 'Putting it all together - the patterns and rules that make conditional code readable, maintainable, and correct.\n\n1. Prefer positive conditions:\n  // BAD - double negative is hard to parse:\n  if (!isNotReady) { start(); }\n  // GOOD:\n  if (isReady) { start(); }\n  // Exception: if (!valid) return; in guard clauses is fine\n\n2. Keep conditions short - extract to named booleans:\n  // BAD:\n  if (user.role === "admin" || user.role === "superadmin" || (user.role === "mod" && user.permissions.includes("edit"))) { ... }\n  // GOOD:\n  const canEdit = user.role === "admin"\n      || user.role === "superadmin"\n      || (user.role === "mod" && user.permissions.includes("edit"));\n  if (canEdit) { ... }\n\n3. Avoid deep nesting - use guard clauses:\n  if (!condition1) return;\n  if (!condition2) return;\n  // happy path at top level\n\n4. Use === (never == in conditions):\n  if (x === null) not if (x == null) - except the x == null idiom\n\n5. Use switch for multi-case same-variable comparisons:\n  Use object lookup tables when you have value → result mappings.\n\n6. Limit ternary nesting to 2-3 levels:\n  More than 3 levels → use if or switch\n\n7. Name magic values:\n  const MAX_RETRIES = 3;\n  if (retries >= MAX_RETRIES) { ... }   // not if (retries >= 3)\n\n8. Test edge cases - boundary values:\n  >= 18 vs > 17: same for integers, different for floats\n  === 0 vs falsy: 0, "", null, undefined are all falsy but only 0 is zero\n\n9. The "single level of abstraction" principle:\n  function processPayment(payment) {\n      validatePayment(payment);   // one abstraction level\n      chargeCard(payment);        // not: individual card validation steps\n      sendReceipt(payment);       // each call is one named concept\n  }',
    bullets: [
      '✅ Positive conditions: if (isReady) not if (!isNotReady)',
      '📝 Named booleans: const canEdit = ...; if (canEdit) - self-documenting',
      '🔢 Named constants: MAX_RETRIES = 3 - no magic numbers in conditions',
      '🧪 Test boundary values: off-by-one (> vs >=) is the #1 condition bug',
    ],
    tip: 'The "single level of abstraction" principle says a function should either do high-level coordination OR low-level details - not both. Conditionals that mix levels (if (user.permissions.includes("edit") && db.query("SELECT...")) are doing too much. Extract each concern: const canEdit = user.permissions.includes("edit"); const recordExists = await db.hasRecord(id); if (canEdit && recordExists) - now each variable is testable alone, and the condition is readable at a glance.',
  },
  {
    type: 'complete',
    title: 'Lesson Complete! 🎉',
    text: 'Exceptional work - you\'ve mastered JavaScript Control Flow (Conditionals) at full depth!\n\n✅ Control flow overview - sequential vs conditional vs loop vs jump; when each applies\n✅ if statement - truthy/falsy condition, always use braces, dangling else bug, === in conditions\n✅ if...else and else if chains - one branch executes, top-to-bottom testing, order matters\n✅ Nested if - the arrow anti-pattern, cyclomatic complexity, cognitive load at depth\n✅ Guard clauses - invert conditions, return early, happy path at top level with no nesting\n✅ switch statement - strict equality (===), break to exit, default catch-all, let/const in blocks\n✅ switch fallthrough - accidental (bug) vs intentional grouping; // falls through comment\n✅ Truthy and falsy - all 8 falsy values; [], {} are truthy; "0" is truthy; array.length check\n✅ Comparison pitfalls - ==vs===, NaN, object references, float imprecision, string ordering\n✅ Logical operators as conditionals - &&fn(), ||default, !!toBool, React short-circuit render\n✅ Ternary - expression (works in JSX/literals), nested alignment, when not to use it\n✅ Optional chaining (?.) in conditions - undefined at any null link, no TypeError\n✅ Nullish coalescing (??) - safer than || for 0/false/"" defaults\n✅ Object lookup tables - replace switch with O(1) hash lookup; strategy pattern with functions\n✅ switch(true) - match first truthy case expression; equivalent to else-if chain\n✅ Cyclomatic complexity - 1 per branch; aim ≤10; reduce with guards/tables/helpers\n✅ Clean conditionals - positive conditions, named booleans, named constants, single abstraction level',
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

export default function JSControlFlowLessonPage() {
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
