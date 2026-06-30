import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

const MAX_HEARTS = 5;

const SLIDES = [
  {
    type: 'theory',
    title: 'Expressions vs Statements - The Foundation 🧱',
    text: 'Before diving into operators, you must understand the distinction between expressions and statements - it shapes how all JavaScript code is organized.\n\nAn expression is any piece of code that PRODUCES A VALUE:\n  42                   // numeric literal - value: 42\n  "hello"              // string literal - value: "hello"\n  true                 // boolean literal - value: true\n  2 + 3                // arithmetic - value: 5\n  x > 0                // comparison - value: true or false\n  greet("Alice")       // function call - value: return value\n  x = 10               // assignment - value: 10 (assignment is also an expression!)\n  x > 0 ? "yes" : "no"// ternary - value: one of the branches\n  [1, 2, 3]            // array literal - value: the array\n  { name: "Bob" }      // object literal - value: the object\n\nA statement is a complete unit of execution that DOES something:\n  if (x > 0) { ... }  // conditional statement\n  for (let i = 0; ...) { ... }  // loop statement\n  function greet() {} // function declaration statement\n  return 42;          // return statement\n  let x = 5;          // variable declaration statement\n\nKey rule: expressions can appear INSIDE statements and other expressions.\n  if (x > 0 && x < 100) { ... }  // expressions inside an if statement\n  let y = x > 0 ? x * 2 : 0;    // expressions inside assignment statement\n\nExpression statements - when an expression is used as a statement:\n  greet("Alice");      // function call used as statement (side effect)\n  x++;                 // increment used as statement\n  console.log("hi");   // call used as statement\n  // The value produced is discarded - only the side effect matters',
    bullets: [
      '📊 Expression: produces a value - any literal, operator combo, function call',
      '📋 Statement: performs an action - if, for, while, return, declarations',
      '🔗 Expressions nest inside statements and other expressions freely',
      '⚡ Expression statements: expressions used alone for their side effects',
    ],
    tip: 'The distinction matters for advanced patterns. Arrow functions return expressions directly: const double = x => x * 2 - the x * 2 is the return expression (no curly braces needed). But const greet = () => { console.log("hi"); } - curly braces mean you have a statement body, and you must use an explicit return for the function to return a value. This is why const fn = () => ({ key: "val" }) needs parentheses - without them, { } is parsed as a statement block, not an object literal expression.',
  },
  {
    type: 'theory',
    title: 'Arithmetic Operators - The Complete Guide ➕',
    text: 'JavaScript has 6 arithmetic operators. Each has important behaviors beyond what you might expect.\n\nAddition (+):\n  5 + 3          → 8\n  0.1 + 0.2      → 0.30000000000000004  (floating-point!)\n  5 + "3"        → "53"  (string concatenation - watch out!)\n  5 + true       → 6   (true coerces to 1)\n  5 + false      → 5   (false coerces to 0)\n  5 + null       → 5   (null coerces to 0)\n  5 + undefined  → NaN (undefined coerces to NaN)\n\nSubtraction (-):\n  10 - 4         → 6\n  "10" - 4       → 6   (string coerced to number - - always numeric!)\n  "abc" - 4      → NaN\n\nMultiplication (*), Division (/):\n  6 * 7          → 42\n  1 / 0          → Infinity\n  -1 / 0         → -Infinity\n  0 / 0          → NaN\n  5 / 2          → 2.5  (no integer division - always float)\n  Math.trunc(5/2)→ 2   (truncate to integer)\n\nRemainder / Modulo (%):\n  10 % 3         → 1\n  -10 % 3        → -1  (sign follows LEFT operand)\n  10 % -3        → 1   (sign follows LEFT operand)\n  4.5 % 1.5      → 1.5 (works with floats too)\n  // Use: odd/even check: n % 2 === 0 (even)\n\nExponentiation (**):\n  2 ** 10        → 1024\n  2 ** 0.5       → 1.414...  (square root)\n  (-2) ** 3      → -8\n  2 ** 3 ** 2    → 512  (right-associative! = 2**(3**2) = 2**9)',
    bullets: [
      '⚠️  + is ambiguous: "5" + 3 = "53" (string) but "5" - 3 = 2 (number)',
      '♾️  1/0 = Infinity, -1/0 = -Infinity, 0/0 = NaN - no exceptions thrown',
      '📐 % modulo: result sign follows the LEFT operand, works with floats',
      '🔼 ** exponentiation: right-associative - 2**3**2 = 2**(3**2) = 512',
    ],
    tip: 'The % operator is the remainder, not true mathematical modulo. For negative numbers, JavaScript\'s % follows the sign of the dividend (left operand): -7 % 3 = -1. True mathematical modulo always returns non-negative: ((−7 % 3) + 3) % 3 = 2. For clock arithmetic or hash tables where you need non-negative results, use the two-step formula: ((n % m) + m) % m. This is a common interview question.',
  },
  {
    type: 'theory',
    title: 'The + Operator - Dual Personality: Addition vs Concatenation 🔀',
    text: 'The + operator is the most confusing operator in JavaScript because it serves two completely different purposes depending on operand types.\n\nType coercion rules for +:\n  • If EITHER operand is a string → string concatenation\n  • Otherwise → numeric addition (coerce both to numbers)\n\nString concatenation cases:\n  "Hello" + " World"   → "Hello World"\n  "Score: " + 42       → "Score: 42"\n  42 + " points"       → "42 points"\n  "" + 123             → "123"  (quick number-to-string trick)\n  "Total: " + 5 + 3    → "Total: 53"  ← classic bug!\n  // ^ "Total: " + 5 = "Total: 5", then "Total: 5" + 3 = "Total: 53"\n  "Total: " + (5 + 3)  → "Total: 8"  (parentheses fix precedence)\n\nObject coercion:\n  {} + []              → "[object Object]" (or 0 in some contexts!)\n  [] + []              → ""   (both coerce to "")\n  [] + {}              → "[object Object]"\n  {} + 5               → 5   (treated as empty block + unary +5)\n\nAll other operators force numeric context:\n  "5" - 0    → 5      // string to number\n  "5" * 1    → 5      // same\n  "5" / 1    → 5      // same\n  +"5"       → 5      // unary + is the cleanest coercion\n  +true      → 1      // true to number\n  +false     → 0\n  +null      → 0\n  +undefined → NaN\n  +""        → 0\n  +"abc"     → NaN\n\nBest practices:\n  1. Use template literals instead of + for building strings\n  2. Use Number() or parseFloat() for explicit conversion\n  3. Add parentheses when mixing types to make intent explicit',
    bullets: [
      '🔴 Either operand is a string → + becomes string concatenation',
      '🟢 No strings → + does numeric addition (coercing both operands)',
      '⚠️  "Total: " + 5 + 3 = "Total: 53" - left-to-right order matters',
      '✅ Template literals \\`Total: ${5 + 3}\\` - unambiguous, always recommended',
    ],
    tip: '"" + x is a quick way to convert any value to a string, but it can produce surprising results: "" + null = "null", "" + undefined = "undefined", "" + [] = "", "" + {} = "[object Object]". Use String(x) for explicit, predictable conversion - it does the same thing but communicates intent clearly to readers. For arrays: arr.join(", ") is better than "" + arr (which uses .toString() and joins with commas anyway).',
  },
  {
    type: 'theory',
    title: 'Unary Operators - One Operand, Multiple Powers 🔧',
    text: 'Unary operators take a single operand. JavaScript has more of them than most languages.\n\nNumeric unary:\n  +x        // unary plus: coerce x to number (same as Number(x))\n  -x        // unary minus: coerce to number, then negate\n  +"42"  → 42,   +""  → 0,   +null  → 0,   +undefined  → NaN\n  -"42"  → -42,  -true → -1\n\nIncrement and decrement:\n  x++    // post-increment: returns OLD value, then increments\n  ++x    // pre-increment: increments first, returns NEW value\n  x--    // post-decrement: returns OLD value, then decrements\n  --x    // pre-decrement: decrements first, returns NEW value\n\n  let a = 5;\n  let b = a++;   // b = 5, a = 6  (b gets old value)\n  let c = ++a;   // c = 7, a = 7  (c gets new value)\n\ntypeof:\n  typeof 42             → "number"\n  typeof "hi"           → "string"\n  typeof true           → "boolean"\n  typeof undefined      → "undefined"\n  typeof null           → "object"  ← bug\n  typeof {}             → "object"\n  typeof function(){}   → "function"\n  typeof Symbol()       → "symbol"\n  typeof 42n            → "bigint"\n  typeof undeclaredVar  → "undefined"  (no ReferenceError!)\n\nvoid:\n  void 0         → undefined\n  void someExpr  → always evaluates expr, returns undefined\n  // Use: <a href="void(0)"> to prevent navigation\n  // Use: arrow functions returning undefined intentionally\n\ndelete:\n  const obj = { a: 1, b: 2 };\n  delete obj.a;   → true, obj is now { b: 2 }\n  delete obj.b;   → true, obj is now {}\n  // Cannot delete var/let/const variables - returns false',
    bullets: [
      '⬆️  x++: returns THEN increments; ++x: increments THEN returns',
      '🔍 typeof on undeclared variable: returns "undefined" - no error (unique safe check)',
      '🔇 void 0: reliable way to produce undefined - used in older min-safe code',
      '🗑️  delete obj.prop: removes property, returns true; cannot delete variables',
    ],
    tip: 'The difference between x++ and ++x bites people in return statements. return x++ increments x but returns the OLD value. return ++x increments x and returns the NEW value. In a for loop, for (let i = 0; i < 10; i++) - it doesn\'t matter whether you use i++ or ++i because the return value is discarded. But for (let i = 0; i < 10; ) { ... doSomething(i++); } - here it matters: doSomething receives the current i, then i increments. With ++i, the incremented value is passed.',
  },
  {
    type: 'theory',
    title: 'Assignment Operators - Beyond the Simple = 📝',
    text: 'Assignment in JavaScript is more powerful than most beginners realize. There are 21 different assignment operators.\n\nBasic assignment:\n  let x = 10;      // simple assignment, also an expression returning 10\n  let a = b = c = 0;  // chained: all become 0, right-to-left\n  // a=b=c=0 means: a = (b = (c = 0))\n\nArithmetic assignment:\n  x += 5;   // x = x + 5\n  x -= 5;   // x = x - 5\n  x *= 5;   // x = x * 5\n  x /= 5;   // x = x / 5\n  x %= 3;   // x = x % 3\n  x **= 2;  // x = x ** 2\n\nBitwise assignment:\n  x &= 0b1111;   // x = x & 0b1111\n  x |= 0b0001;   // x = x | 0b0001\n  x ^= 0b1010;   // x = x ^ 0b1010\n  x <<= 2;       // x = x << 2  (left shift)\n  x >>= 2;       // x = x >> 2  (right shift, sign-preserving)\n  x >>>= 2;      // x = x >>> 2 (unsigned right shift)\n\nLogical assignment - ES2021 (the new powerful ones):\n  x &&= y;  // if x is truthy:  x = y;  else: leave x alone\n  x ||= y;  // if x is falsy:   x = y;  else: leave x alone\n  x ??= y;  // if x is null/undefined: x = y; else: leave x alone\n\n  // Examples:\n  user.name &&= user.name.trim();   // trim only if name exists and is truthy\n  config.timeout ||= 3000;          // set timeout only if not already set (falsy)\n  settings.theme ??= "dark";        // set only if not set at all (null/undefined)\n\nAssignment as expression:\n  // Assignment returns the assigned value:\n  while ((line = readline()) !== null) { ... }  // reads until null\n  const result = (x = computeExpensiveValue());  // assign and use',
    bullets: [
      '🔗 Chained assignment a=b=c=0: right-to-left - all get 0',
      '⚡ x &&= y: assign y to x only when x is TRUTHY (short-circuits)',
      '🔄 x ||= y: assign y to x only when x is FALSY (default pattern)',
      '❓ x ??= y: assign y to x only when x is null or undefined (safest default)',
    ],
    tip: '??= is the most useful of the three logical assignment operators and the safest default-setter. x ||= defaultVal has a bug: if x is a valid falsy value like 0, false, or "", it gets overwritten with defaultVal even though x was intentionally set. x ??= defaultVal only overwrites when x is null or undefined - intentional "no value" states. So for "set a default if the value hasn\'t been configured yet," always prefer ??= over ||=.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'The __________ logical assignment operator (ES2021) assigns y to x only when x is null or undefined - making it the safest way to set a default without overwriting intentional falsy values like 0 or false.',
    codeParts: ['// These three logical assignment operators behave differently:\nlet a = 0;\nlet b = 0;\nlet c = 0;\n\na ||= 42;   // a = 42 (0 is falsy, so it assigns)\nb &&= 42;   // b = 0  (0 is falsy, so it SHORT-CIRCUITS - no assignment)\nc ', '= 42;   // c = 0  (0 is NOT null/undefined, so no assignment)\n\n// Useful pattern - only set a default if truly missing:\nfunction configure(opts = {}) {\n    opts.timeout ', '= 5000;   // only sets if opts.timeout is null/undefined\n    opts.retries ', '= 3;      // won\'t overwrite 0 (which is a valid setting)\n    return opts;\n}'],
    answer: '??',
    tiles: ['??', '||', '&&', '!?'],
  },
  {
    type: 'theory',
    title: 'Comparison Operators - Full Reference ⚖️',
    text: 'JavaScript has two sets of equality operators: strict and loose. Understanding both prevents a huge category of bugs.\n\nStrict equality (=== and !==) - NO type coercion:\n  5 === 5           → true\n  5 === "5"         → false  (different types)\n  null === null     → true\n  null === undefined → false\n  NaN === NaN       → false  (NaN is never equal to itself!)\n  {} === {}         → false  (different object references)\n  [] === []         → false  (different array references)\n\nLoose equality (== and !=) - WITH type coercion:\n  5 == "5"          → true   (string coerced to number)\n  0 == false        → true   (false coerces to 0)\n  0 == ""           → true   (both coerce to 0)\n  null == undefined → true   (special rule: these are equal to EACH OTHER)\n  null == 0         → false  (null == only equals undefined)\n  null == false     → false  (null is not equal to any falsy value except undefined)\n  NaN == NaN        → false  (NaN is never equal to itself)\n  [] == false       → true   ([] → "" → 0, false → 0)\n  [] == 0           → true   ([] → "" → 0)\n  "" == false       → true   (both → 0)\n\nRelational operators (<, >, <=, >=):\n  5 > 3             → true\n  "abc" > "abd"     → false  (lexicographic for strings)\n  "10" > "9"        → false  (lexicographic! "1" < "9")\n  10 > "9"          → true   (mixed: coerce to numbers)\n  null >= 0         → true   ← famous gotcha\n  null > 0          → false  ← null vs 0 is tricky\n  null == 0         → false  ← different rules for == vs relational!\n  undefined > 0     → false\n  undefined < 0     → false\n  undefined == 0    → false',
    bullets: [
      '✅ Always use === and !== - strict equality, no surprises',
      '⚠️  null == undefined is true - useful for "is null or undefined" checks',
      '🚫 NaN === NaN is false - use Number.isNaN() to check for NaN',
      '📝 String comparison is lexicographic: "10" < "9" because "1" < "9"',
    ],
    tip: 'The null >= 0 and null > 0 inconsistency: null >= 0 is true but null > 0 is false - and null == 0 is also false! This happens because >= converts null to a number (0) but == has special rules that only make null equal to undefined. Takeaway: never compare null with relational operators (<, >, <=, >=). Always check null explicitly: if (x === null || x >= 0). This inconsistency is a spec artifact that has remained for backward compatibility.',
  },
  {
    type: 'theory',
    title: 'The == Coercion Algorithm - Complete Truth Table 🔬',
    text: 'If you must work with ==, you need to know exactly what it does. Here is the complete Abstract Equality Comparison algorithm from the spec.\n\nSimplified rules (type of x → type of y):\n  number == string       → number == toNumber(string)\n  boolean == anything    → toNumber(boolean) == anything  (true→1, false→0)\n  object == string       → toPrimitive(object) == string\n  object == number       → toPrimitive(object) == number\n  null == undefined      → true  (special case)\n  null/undefined == other → false (except null==undefined)\n\nToPrimitive on arrays and objects:\n  [1,2,3].toString()    → "1,2,3"\n  [42].toString()       → "42"\n  [].toString()         → ""\n  ({}).toString()       → "[object Object]"\n\nTracking through: [] == false\n  Step 1: boolean == array → toNumber(false) == array → 0 == []\n  Step 2: number == array  → 0 == [].toString()       → 0 == ""\n  Step 3: number == string → 0 == toNumber("")         → 0 == 0  → true!\n\nTracking through: [0] == false\n  0 == [0] → 0 == "0" → 0 == 0 → true!\n\nTracking through: "0" == false\n  toNumber(false) == "0" → 0 == "0" → 0 == 0 → true!\n  But: Boolean("0") === true (non-empty string)!\n  // So "0" == false is true, but !!("0") is also true - contradiction!',
    bullets: [
      '🔁 == coercion: booleans convert to 0/1 first, then the comparison continues',
      '📦 == with objects: calls toPrimitive → toString or valueOf',
      '🌀 [] == false → true through 3 coercion steps - hard to predict',
      '⭐ Lesson: == is so complex its behavior is unintuitive - just use ===',
    ],
    tip: 'There is exactly ONE case where using == over === is idiomatic and intentional: x == null. This checks if x is either null or undefined in one expression, without type coercion headaches. Because null == undefined is true (hardcoded in the spec), x == null is a clean way to write "x is null or undefined." Many linters (ESLint\'s eqeqeq rule) allow this exception: "eqeqeq": ["error", "always", {"null": "ignore"}] - meaning "always use ===, except for null checks."',
  },
  {
    type: 'theory',
    title: 'Logical Operators - &&, ||, ! and Short-Circuit Evaluation ⚡',
    text: 'Logical operators do not just return true/false - they return one of their operands. This makes them extremely powerful.\n\nThe ! (NOT) operator:\n  !true          → false\n  !false         → true\n  !0             → true   (0 is falsy)\n  !""            → true   ("" is falsy)\n  !null          → true\n  !"hello"       → false  (non-empty string is truthy)\n  !!x            → converts x to boolean (double negation)\n\nThe && (AND) operator - returns first falsy OR last value:\n  a && b means: if a is falsy, return a; otherwise return b\n  false && "anything"   → false\n  null && "anything"    → null\n  0 && "anything"       → 0\n  "hello" && "world"    → "world"  (both truthy, returns second)\n  "hello" && 42         → 42       (both truthy, returns second)\n  "hello" && 0          → 0        (truthy && falsy, returns second)\n\nThe || (OR) operator - returns first truthy OR last value:\n  a || b means: if a is truthy, return a; otherwise return b\n  "hello" || "fallback" → "hello"  (first is truthy)\n  0 || "fallback"       → "fallback" (0 is falsy)\n  null || "fallback"    → "fallback"\n  "" || "default"       → "default"\n  false || false        → false     (last value)\n\nShort-circuit evaluation:\n  // && stops at first falsy:\n  false && riskyCall()   // riskyCall() is NEVER called\n  // || stops at first truthy:\n  "cached" || expensiveCompute()  // expensiveCompute() is NEVER called\n\nPractical patterns:\n  user && user.name                   // guard: only access .name if user exists\n  config.timeout || 3000              // default: use 3000 if timeout is falsy\n  isAdmin && showAdminPanel()         // conditional execution\n  isLoading || setData(result)        // run only when not loading',
    bullets: [
      '🔄 && returns first falsy value OR the last value if all truthy',
      '🔄 || returns first truthy value OR the last value if all falsy',
      '⚡ Short-circuit: right side NOT evaluated if result is determined by left side',
      '⚠️  || as default is dangerous: 0 || 3000 → 3000 even if 0 was intentional',
    ],
    tip: 'Short-circuit evaluation has a performance implication: put cheap or likely-to-fail conditions FIRST in && chains, and cheap or likely-to-succeed conditions FIRST in || chains. For example: user && user.name && user.name.length > 0 - if user is null, the remaining checks are skipped entirely. For || chains: const val = cache.get(key) || computeExpensive(key) - if cache hits, computeExpensive never runs. This pattern powers lazy evaluation and memoization.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'The && (AND) operator returns the first __________ value, or the last value if all operands are truthy. This is why user && user.name safely guards property access - if user is null, && returns null immediately without accessing .name.',
    codeParts: ['// && returns the first FALSY value OR the last value:\nconsole.log(null && "hello");      // null   (null is falsy - stops here)\nconsole.log(0 && "hello");         // 0      (0 is ', '- stops here)\nconsole.log("" && "hello");        // ""     ("" is ', '- stops here)\nconsole.log("hi" && "hello");      // "hello" (both truthy, returns last)\nconsole.log(1 && 2 && 3);          // 3       (all truthy, returns last)\n\n// Practical guard pattern:\nconst user = null;\nconst name = user && user.name;    // null - safe! no TypeError'],
    answer: 'falsy',
    tiles: ['falsy', 'truthy', 'null', 'boolean'],
  },
  {
    type: 'theory',
    title: 'Nullish Coalescing (??) - The Safer Default Operator 🔍',
    text: 'The ?? operator (ES2020) was introduced specifically to fix the || operator\'s problem with valid falsy values.\n\nHow ?? works:\n  a ?? b means: if a is null OR undefined, return b; otherwise return a\n  // Only null and undefined trigger fallback - not 0, false, or ""\n\n?? vs || comparison:\n  const count = 0;\n  count || 10   → 10   // BUG: 0 is a valid count but treated as falsy!\n  count ?? 10   → 0    // CORRECT: 0 is not null/undefined\n\n  const name = "";\n  name || "Anonymous"   → "Anonymous"  // may be wrong - empty string is valid\n  name ?? "Anonymous"   → ""           // correct: "" was explicitly set\n\n  const active = false;\n  active || true   → true     // wrong: overwrites intentional false\n  active ?? true   → false    // correct: false was set, not null/undefined\n\nAll cases:\n  null ?? "fallback"          → "fallback"\n  undefined ?? "fallback"     → "fallback"\n  0 ?? "fallback"             → 0          (not triggered)\n  "" ?? "fallback"            → ""         (not triggered)\n  false ?? "fallback"         → false      (not triggered)\n  NaN ?? "fallback"           → NaN        (not triggered)\n  "value" ?? "fallback"       → "value"    (not triggered)\n\nChaining ?? with &&:\n  Cannot mix ?? with && or || without parentheses:\n  a ?? b || c    → SyntaxError!\n  (a ?? b) || c  → OK\n  a ?? (b || c)  → OK\n\nCommon use cases:\n  const timeout = config.timeout ?? 5000;\n  const theme = userSettings.theme ?? systemSettings.theme ?? "light";\n  const port = process.env.PORT ?? 3000;',
    bullets: [
      '❓ ?? only falls back for null and undefined - NOT for 0, false, or ""',
      '✅ Use ?? instead of || when 0, false, or "" are valid non-default values',
      '🔗 ?? can be chained: a ?? b ?? c - returns first non-null/undefined',
      '⚠️  Cannot mix ?? with || or && in same expression without parentheses',
    ],
    tip: 'A great mental model: || means "if falsy" and ?? means "if missing." Use || when you want to replace any "empty" value (false, 0, "", null, undefined). Use ?? when you want to replace only "truly missing" values (null or undefined). In most modern APIs and configurations, ?? is the right choice because 0, false, and "" are all valid configurations that should be respected. The React community has largely adopted ?? as the default for prop defaults and configuration.',
  },
  {
    type: 'theory',
    title: 'Optional Chaining (?.) - Safe Property Access 🛡️',
    text: 'Optional chaining (?.) was introduced in ES2020 to safely access nested properties without a chain of && guards.\n\nThe problem it solves:\n  // Old way - verbose and noisy:\n  const city = user && user.address && user.address.city;\n  const fn = obj && obj.method && obj.method();\n\n  // New way with ?.:\n  const city = user?.address?.city;\n  const fn = obj?.method?.();\n\nSyntax forms - ?. works in three positions:\n  obj?.prop              // property access\n  obj?.["computed"]      // computed property access\n  obj?.method()          // method call\n  arr?.[0]               // array element\n  fn?.()                 // call a function that might not exist\n\n  const user = null;\n  user?.name             → undefined  (not TypeError)\n  user?.address?.city    → undefined  (stops at user)\n  user?.greet()          → undefined  (not TypeError)\n\nReturn value:\n  If any step is null or undefined → the whole chain returns undefined\n  If the chain succeeds → returns the final value\n\nCombining with ??:\n  const city = user?.address?.city ?? "Unknown";\n  // undefined (from ?.) → ?? "Unknown"\n\nMethod calls with ?.:\n  const result = obj?.compute?.();\n  // If obj is null/undefined → undefined\n  // If obj.compute is null/undefined → undefined\n  // Otherwise → obj.compute() result\n\nArray access:\n  const first = arr?.[0];         // undefined if arr is null/undefined\n  const last = arr?.at(-1);       // undefined if arr is null/undefined\n\nCommon patterns:\n  res.data?.users?.find(u => u.id === id)\n  event?.target?.value\n  ref.current?.focus?.()',
    bullets: [
      '🛡️  obj?.prop: returns undefined (not TypeError) if obj is null/undefined',
      '📞 obj?.method?.(): safely call a method that might not exist',
      '🔗 Chains: user?.address?.city - stops at first null/undefined',
      '➕ Combine with ??: user?.name ?? "Guest" - handle the undefined',
    ],
    tip: 'Be careful not to overuse optional chaining. If user.address is ALWAYS expected to exist and its absence would indicate a bug, you WANT the TypeError - it surfaces the bug. Optional chaining is for genuinely optional data: API responses where fields may be absent, configuration objects with optional settings, and user-provided data. Over-applying ?. everywhere masks programming errors by silently returning undefined instead of throwing. Use it for "might not exist by design," not "might not exist due to a bug."',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'To safely call a method on an object that might be null or undefined, you use the ?. operator before the parentheses: obj?.__________(). This returns undefined instead of throwing a TypeError if obj is null.',
    codeParts: ['const apiResponse = null;  // Simulating a failed API call\n\n// Without optional chaining:\n// apiResponse.data.users  → TypeError: Cannot read properties of null\n\n// With optional chaining:\nconst users = apiResponse?.data?.users;  // undefined - safe!\n\n// Calling a method that might not exist:\nconst button = document.querySelector(".submit-btn");  // might be null\nbutton?.', '();   // only focuses if button exists\n\n// Combining with nullish coalescing:\nconst theme = user?.preferences?.theme ?? "light";\n// → "light" if user is null, preferences is null, or theme is undefined'],
    answer: 'focus',
    tiles: ['focus', 'click', 'render', 'call'],
  },
  {
    type: 'theory',
    title: 'The Ternary Operator - Inline Conditionals 🔀',
    text: 'The ternary operator is the only JavaScript operator that takes three operands. It is an expression (unlike if statements), so it can be used anywhere a value is expected.\n\nSyntax:\n  condition ? valueIfTrue : valueIfFalse\n\nBasic usage:\n  const label = age >= 18 ? "Adult" : "Minor";\n  const abs = n >= 0 ? n : -n;\n  const msg = items.length > 0 ? `${items.length} items` : "Empty";\n\nWhere ternary shines (if can\'t be used):\n  // Inside JSX:\n  return <div>{isLoggedIn ? <UserPanel /> : <LoginForm />}</div>;\n  // Inside template literals:\n  const greeting = `Hello, ${user ? user.name : "Guest"}!`;\n  // As a function argument:\n  console.log(isAdmin ? "Admin" : "User");\n  // In object values:\n  const config = { mode: isDev ? "development" : "production" };\n\nNested ternary (use sparingly):\n  const grade =\n      score >= 90 ? "A"\n    : score >= 80 ? "B"\n    : score >= 70 ? "C"\n    : score >= 60 ? "D"\n    : "F";\n  // More readable than deeply nested if-else, but limit nesting to 3-4 levels\n\nAnti-patterns:\n  // DON\'T use ternary for side effects:\n  condition ? doThis() : doThat();  // use if/else for side effects\n  // DON\'T nest more than 2-3 levels:\n  a ? b ? c : d : e ? f : g        // incomprehensible\n\nWhen to use ternary vs if:\n  Use ternary: selecting between two VALUES\n  Use if/else: choosing between two ACTIONS or multiple conditions',
    bullets: [
      '🔀 Ternary: condition ? valueA : valueB - the only 3-operand operator',
      '⭐ Ternary is an EXPRESSION - works inside JSX, template literals, arguments',
      '📐 Nested ternary: align each ? : on its own line for readability (max 3 deep)',
      '⚠️  Ternary for side effects (function calls) → use if/else instead',
    ],
    tip: 'The ternary operator has right-to-left associativity: a ? b : c ? d : e parses as a ? b : (c ? d : e). This means the "else" branch of the first ternary is another ternary - which is the natural way to write if-else-if chains with ternary. When nesting, align each level consistently and consider using a lookup table instead for more than 3 cases: const grades = { A: 90, B: 80, C: 70, D: 60 }; const grade = Object.entries(grades).find(([, min]) => score >= min)?.[0] ?? "F";',
  },
  {
    type: 'theory',
    title: 'Bitwise Operators - Working at the Bit Level 🔌',
    text: 'Bitwise operators work on the binary representations of 32-bit signed integers. They are faster than arithmetic and essential in some domains.\n\nHow they work:\n  JavaScript converts the number to a 32-bit signed integer, applies the bit operation, then converts back.\n\nBiwise AND (&) - both bits must be 1:\n  5 & 3     → 1     // 0101 & 0011 = 0001\n  15 & 9    → 9     // 1111 & 1001 = 1001\n  // Use: extract specific bits (masking)\n  const isEven = (n & 1) === 0;  // last bit is 0 for even numbers\n\nBitwise OR (|) - either bit can be 1:\n  5 | 3     → 7     // 0101 | 0011 = 0111\n  // Use: set specific bits\n  const flags = READ | WRITE | EXECUTE;  // combine permission flags\n\nBitwise XOR (^) - bits must differ:\n  5 ^ 3     → 6     // 0101 ^ 0011 = 0110\n  a ^ b ^ b → a     // XOR is its own inverse - used for swaps\n  // Swap without temp variable:\n  let a = 5, b = 3;\n  a ^= b; b ^= a; a ^= b;  // a=3, b=5\n\nBitwise NOT (~):\n  ~5        → -6    // ~n = -(n+1)  always\n  ~(-1)     → 0\n  // Old use: !!~arr.indexOf(x) as truthy/falsy (-1 → ~-1 → 0 → falsy)\n  // Modern: use arr.includes(x) instead\n\nLeft shift (<<), Right shift (>>), Unsigned right shift (>>>):\n  5 << 1    → 10    // multiply by 2 (fast)\n  5 >> 1    → 2     // divide by 2, truncate (sign-preserving)\n  -1 >>> 0  → 4294967295  // convert to unsigned 32-bit\n  // n << k = n * 2^k, n >> k = Math.floor(n / 2^k) for positive n\n\nPractical uses:\n  // Integer conversion (faster than Math.floor for positive):\n  n | 0          // truncate to integer (~~n also works)\n  // Power of 2 check:\n  (n & (n-1)) === 0  // true if n is power of 2 (and n > 0)',
    bullets: [
      '🔌 Bitwise operators convert to 32-bit integer, operate on bits, convert back',
      '🎭 & (AND): mask bits; | (OR): set bits; ^ (XOR): toggle bits',
      '🔄 (n & 1) === 0: even number check - faster than n % 2 === 0',
      '⚠️  ~ on indexOf: ~arr.indexOf(x) is truthy iff found - use includes() instead',
    ],
    tip: 'Bitwise operators have legitimate uses in JavaScript beyond low-level bit manipulation. Permission/flag systems: const READ = 1, WRITE = 2, EXECUTE = 4; const perms = READ | WRITE; const canRead = (perms & READ) !== 0. Fast integer conversion: n | 0 or ~~n truncate floats to integers without a function call. Color manipulation: const r = (color >> 16) & 0xff extracts the red channel from a hex color. Canvas/WebGL pixel manipulation uses bitwise ops extensively for performance.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'To check if a number is even using bitwise AND: (n & __________ ) === 0. The last bit of a number\'s binary representation is 0 for even numbers and 1 for odd numbers.',
    codeParts: ['// Bitwise AND to check even/odd - faster than n % 2:\nfunction isEven(n) {\n    return (n & ', ') === 0;\n}\n\nconsole.log(isEven(4));   // true  - binary: 0100, last bit = 0\nconsole.log(isEven(7));   // false - binary: 0111, last bit = 1\nconsole.log(isEven(0));   // true  - binary: 0000, last bit = 0\nconsole.log(isEven(-2));  // true  - last bit of -2 in two\'s complement = 0\n\n// Also: power-of-2 check using bitwise:\nconst isPowerOf2 = n => n > 0 && (n & (n - 1)) === 0;\nisPowerOf2(8);  // true  (8 = 1000, 7 = 0111, 8 & 7 = 0)'],
    answer: '1',
    tiles: ['1', '2', '0', '16'],
  },
  {
    type: 'theory',
    title: 'Operator Precedence - The Complete Hierarchy 📊',
    text: 'Operator precedence determines the order of evaluation. Higher precedence = evaluated first. All 21 precedence levels.\n\nLevel 21 - Grouping (highest):\n  (expression)                 // always evaluated first\n\nLevel 20 - Member access:\n  obj.prop                     // property access\n  obj[expr]                    // computed property\n  new Cls(args)                // new with args\n  fn()                         // function call\n  fn?.()                       // optional call\n  obj?.prop                    // optional chain\n\nLevel 17 - Postfix:\n  x++,  x--                    // post increment/decrement\n\nLevel 16 - Prefix / Unary:\n  ++x, --x, +x, -x, !x, ~x    // prefix/unary\n  typeof, void, delete         // type/value operators\n  await                        // await expression\n\nLevel 15:\n  **                           // exponentiation (right-assoc)\n\nLevel 14:\n  *, /, %                      // multiply, divide, remainder\n\nLevel 13:\n  +, -                         // add, subtract\n\nLevel 12:\n  <<, >>, >>>                  // bit shifts\n\nLevel 11:\n  <, <=, >, >=, in, instanceof // comparison, relational\n\nLevel 10:\n  ==, !=, ===, !==             // equality\n\nLevel 9–7: &, ^, |            // bitwise AND, XOR, OR\n\nLevel 6: &&                   // logical AND\nLevel 5: ||                   // logical OR\nLevel 4: ??                   // nullish coalescing\n\nLevel 3:\n  ? :                          // ternary (right-assoc)\n  =, +=, -=, &&=, ||=, ??=    // assignment (right-assoc)\n\nLevel 1:\n  ,                            // comma (lowest)\n\nKey rules:\n  2 + 3 * 4    → 14  (* before +)\n  (2+3) * 4    → 20  (parentheses override)\n  2 ** 3 ** 2  → 512 (right-assoc: 2**(3**2))\n  a = b = 5    → both 5 (right-assoc: a=(b=5))',
    bullets: [
      '🏆 Parentheses (level 21) always win - when in doubt, add parens',
      '🔢 * / % beat + - (level 14 vs 13) - standard math order',
      '🔽 === beats && beats || beats ?? beats = - important chain',
      '➡️  ** and = are right-associative - everything else is left-associative',
    ],
    tip: 'You only need to memorize the "dangerous" precedence relationships - the ones that surprise people: (1) ! has higher precedence than ==, so !x == y parses as (!x) == y, not !(x == y). (2) && has higher precedence than ||, so a || b && c parses as a || (b && c). (3) ?? and || cannot be mixed without parentheses - they\'re at the same level and the spec requires explicit grouping. (4) typeof, void, delete are higher than arithmetic but lower than member access.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'Operator precedence: * has higher precedence than +, so 2 + 3 * 4 evaluates multiplication first, giving __________. To evaluate addition first you would write (2 + 3) * 4 = 20.',
    codeParts: ['// Operator precedence in action:\nconsole.log(2 + 3 * 4);      // ', '  - multiplication first (3*4=12, then 2+12)\nconsole.log((2 + 3) * 4);    // 20 - parentheses override\n\n// More precedence examples:\nconsole.log(10 - 3 - 2);     // 5   - left-to-right (same precedence)\nconsole.log(2 ** 3 ** 2);    // 512 - RIGHT-to-left (**): 2**(3**2)=2**9\n\n// Logical precedence:\nconsole.log(false || true && false);  // false - && binds tighter than ||\n// → false || (true && false) → false || false → false\n\n// Always use parentheses to make intent explicit:\nconsole.log(false || (true && false));  // same but clearer'],
    answer: '14',
    tiles: ['14', '20', '24', '10'],
  },
  {
    type: 'theory',
    title: 'The in and instanceof Operators 🔎',
    text: 'These two relational operators check membership and inheritance - critical for defensive programming.\n\nThe in operator - does a property exist?\n  const obj = { name: "Alice", age: 30 };\n  "name" in obj         → true\n  "age" in obj          → true\n  "email" in obj        → false\n  "toString" in obj     → true  (inherited from Object.prototype!)\n\n  // in vs hasOwnProperty vs Object.hasOwn:\n  "name" in obj         → true  (own OR inherited)\n  obj.hasOwnProperty("name")  → true  (own properties only)\n  Object.hasOwn(obj, "name")  → true  (ES2022, safer - no prototype risk)\n  Object.hasOwn(obj, "toString") → false  (inherited - not own)\n\n  // Array index check:\n  const arr = [10, 20, 30];\n  0 in arr        → true   (index 0 exists)\n  3 in arr        → false  (no index 3)\n  "length" in arr → true   (array has length property)\n\n  // Avoiding "if (obj.key)" for booleans:\n  const config = { enabled: false };\n  if (config.enabled) { ... }     // Bug: false skips the block!\n  if ("enabled" in config) { ... }// Correct: checks existence, not truth\n\nThe instanceof operator - prototype chain check:\n  new Date() instanceof Date      → true\n  new Date() instanceof Object    → true  (Date extends Object)\n  [] instanceof Array             → true\n  [] instanceof Object            → true  (Array extends Object)\n  function f(){} instanceof Function → true\n  // Custom class:\n  class Animal { }\n  class Dog extends Animal { }\n  const d = new Dog();\n  d instanceof Dog    → true\n  d instanceof Animal → true    (inheritance chain)\n  d instanceof Object → true\n  d instanceof Array  → false',
    bullets: [
      '🔍 "key" in obj: true for OWN or INHERITED properties - use Object.hasOwn() for own-only',
      '🎯 in for boolean properties: "enabled" in config is safer than checking config.enabled',
      '🏗️  instanceof: checks the entire prototype chain - Dog instance is also Animal',
      '⚠️  instanceof fails across iframes - Array.isArray() is cross-realm safe',
    ],
    tip: 'Object.hasOwn() (ES2022) was created to replace obj.hasOwnProperty(). The problem with hasOwnProperty: it\'s inherited from Object.prototype, so an object created with Object.create(null) has no hasOwnProperty method. Also, an object could have its own property named "hasOwnProperty" that overrides the method. Object.hasOwn() is a static method that works reliably regardless of the object\'s prototype chain. Always prefer Object.hasOwn() over obj.hasOwnProperty() in modern code.',
  },
  {
    type: 'theory',
    title: 'The Spread (...) and Comma Operators 📤',
    text: 'Two operators that are easy to overlook but appear constantly in modern JavaScript.\n\nSpread operator (...) - expand iterables:\n  // In arrays:\n  const a = [1, 2, 3];\n  const b = [4, 5, 6];\n  const combined = [...a, ...b];     // [1, 2, 3, 4, 5, 6]\n  const copy = [...a];               // shallow copy of a\n  const withExtra = [...a, 99];      // [1, 2, 3, 99]\n  const max = Math.max(...a);        // Math.max(1, 2, 3) → 3\n\n  // In objects (ES2018):\n  const obj1 = { x: 1, y: 2 };\n  const obj2 = { y: 3, z: 4 };\n  const merged = { ...obj1, ...obj2 }; // { x:1, y:3, z:4 } - later wins\n  const copy2 = { ...obj1 };           // { x:1, y:2 } - shallow copy\n\n  // In function calls:\n  const args = [1, 2, 3];\n  Math.max(...args);      // same as Math.max(1, 2, 3)\n  fn(...args, 4, 5);      // spread into function arguments\n\n  // Remove duplicates (spread into Set, back to array):\n  const unique = [...new Set([1, 2, 2, 3, 3])]; // [1, 2, 3]\n\nThe comma operator - sequence of expressions:\n  // Evaluates left to right, returns the RIGHTMOST value:\n  let x = (1, 2, 3);   // x = 3 (all evaluated, last returned)\n  for (let i = 0, j = 10; i < 5; i++, j--) { ... }  // in for loops\n  // The for loop update i++, j-- is the most common use of comma operator\n\nRest parameters (...) - not the same as spread:\n  function sum(...nums) { return nums.reduce((a, b) => a + b, 0); }\n  sum(1, 2, 3, 4)   // nums = [1, 2, 3, 4]\n  // Rest collects remaining parameters into an array',
    bullets: [
      '📤 Spread in arrays: [...a, ...b] - concatenate/copy arrays without mutating',
      '🔀 Spread in objects: {...a, ...b} - merge objects; later keys overwrite earlier',
      '🎯 [...new Set(arr)] - most concise way to remove array duplicates',
      '🔢 Comma operator: evaluates all, returns last - mainly used in for update clause',
    ],
    tip: 'Object spread creates SHALLOW copies - nested objects are still shared by reference. { ...user } creates a new object, but if user.address is an object, the copy and original share the same address object. To deep-copy, use structuredClone(obj) (modern browsers/Node 17+), JSON.parse(JSON.stringify(obj)) (if no functions/undefined/dates), or a library like Lodash\'s cloneDeep. structuredClone is the modern standard: it handles Dates, Maps, Sets, and circular references correctly.',
  },
  {
    type: 'theory',
    title: 'Operator Patterns - Real-World Code ⚡',
    text: 'The operators you\'ve learned combine into powerful patterns used constantly in production JavaScript.\n\nDefault parameters pattern:\n  function connect(host, port, timeout) {\n      host    = host    ?? "localhost";\n      port    = port    ?? 5432;\n      timeout = timeout ?? 3000;\n  }\n  // Or with destructuring:\n  function connect({ host = "localhost", port = 5432, timeout = 3000 } = {}) { }\n\nGuard clause pattern:\n  function processOrder(order) {\n      if (!order) return;                // guard: null/undefined\n      if (!order.items?.length) return;  // guard: no items\n      if (order.status !== "pending") return;  // guard: wrong status\n      // ... main logic here\n  }\n\nConditional rendering (React):\n  // Short-circuit for optional content:\n  {isLoggedIn && <UserMenu />}\n  {error && <ErrorMessage text={error} />}\n  // Ternary for two states:\n  {isLoading ? <Spinner /> : <Content data={data} />}\n  // Nullish for safe rendering:\n  {user?.name ?? "Guest"}\n\nImmutable update patterns:\n  // Update one property:\n  const updated = { ...user, name: "New Name" };\n  // Update nested:\n  const updated2 = { ...user, address: { ...user.address, city: "NYC" } };\n  // Add to array:\n  const withNew = [...items, newItem];\n  // Remove from array:\n  const without = items.filter(i => i.id !== removeId);\n  // Update item in array:\n  const fixed = items.map(i => i.id === targetId ? { ...i, done: true } : i);\n\nObject/array shorthand:\n  const x = 1, y = 2;\n  const point = { x, y };         // shorthand: { x: x, y: y }\n  const [first, ...rest] = arr;   // destructuring with rest\n  const { name, ...others } = user; // object rest',
    bullets: [
      '🛡️  Guard clauses: early returns with ! and ?? keep main logic clean',
      '⚛️  React pattern: {condition && <Component />} - render only when truthy',
      '📦 Immutable updates: {...obj, key: newVal} - create new object, don\'t mutate',
      '🔄 Array immutable: map/filter/spread - always return new arrays',
    ],
    tip: 'The immutable update patterns are fundamental to React, Redux, and functional programming in general. When you write { ...user, name: "Bob" }, you get a new object where all of user\'s properties are copied, but name is overridden. React uses reference equality (===) to decide whether to re-render - mutating an object directly (user.name = "Bob") does NOT change the reference, so React won\'t re-render. Always create a new object/array when updating state.',
  },
  {
    type: 'complete',
    title: 'Lesson Complete! 🎉',
    text: 'Exceptional work - you\'ve mastered JavaScript Operators and Expressions at full depth!\n\n✅ Expressions vs statements - expressions produce values; statements perform actions; expression statements use side effects\n✅ Arithmetic - +, -, *, /, %, ** with all edge cases: 0.1+0.2, 1/0=Infinity, 0/0=NaN, ** right-assoc\n✅ The + dual nature - string + anything = string; only + is ambiguous; - always numeric\n✅ Unary operators - +x, -x, typeof, void, delete, ++x/x++, --x/x-- pre/post difference\n✅ Assignment - all 21 forms: =, +=, -=, *=, /=, %=, **=, &&=, ||=, ??=, bitwise variants\n✅ Logical assignment (ES2021) - &&= (if truthy), ||= (if falsy), ??= (if null/undefined)\n✅ Comparison - === vs == complete truth table, NaN behavior, relational operators, null gotcha\n✅ == coercion algorithm - boolean→number→compare, toPrimitive on objects, null==undefined\n✅ Logical && and || - return first falsy/first truthy value; short-circuit evaluation\n✅ Nullish coalescing (??) - only null/undefined trigger fallback; safer than || for 0/false/""\n✅ Optional chaining (?.) - obj?.prop, obj?.method?.(), arr?.[0]; returns undefined, not TypeError\n✅ Ternary operator - condition ? a : b; right-associative; expression (works in JSX/templates)\n✅ Bitwise operators - &, |, ^, ~, <<, >>, >>>; even/odd with &1; power-of-2 with &(n-1)\n✅ Operator precedence - all 21 levels; * beats +; && beats ||; ** and = are right-associative\n✅ in and instanceof - property existence (own+inherited) vs prototype chain membership\n✅ Spread and rest - [...a,...b], {...obj1,...obj2}, fn(...args); [...new Set(arr)] for dedup\n✅ Real-world patterns - guard clauses, React conditional render, immutable updates',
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

export default function JSOperatorsExpressionsLessonPage() {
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
