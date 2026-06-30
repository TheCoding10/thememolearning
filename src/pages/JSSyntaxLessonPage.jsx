import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

const MAX_HEARTS = 5;

const SLIDES = [
  {
    type: 'theory',
    title: 'Program Structure - How JavaScript Code Is Organized 🏗️',
    text: 'A JavaScript program is a sequence of statements. Understanding how JS reads and organizes these statements is the foundation of everything else.\n\nStatements vs Expressions:\n  Expression - a piece of code that produces a VALUE:\n    5 + 3          → 8\n    "hello"        → "hello"\n    greet("Alice") → whatever greet returns\n    x > 0          → true or false\n    x = 5          → 5 (assignment is also an expression)\n\n  Statement - a complete instruction that performs an ACTION:\n    let x = 5;                 // variable declaration statement\n    if (x > 0) { ... }         // if statement\n    for (let i = 0; i < 5; i++) { ... }  // for statement\n    return x;                  // return statement\n    console.log(x);            // expression statement (expression used as statement)\n\nExpression statements:\n  Any expression can be used as a statement by adding a semicolon.\n  function calls are the most common: console.log(x);\n\nBlocks - grouping statements with {}:\n  {                      // opening brace starts a block\n      let x = 1;\n      let y = 2;\n      console.log(x + y);\n  }                      // closing brace ends the block\n  // Blocks are used by if, for, while, function, try, class\n  // Standalone blocks are valid but rarely written\n\nWhitespace and formatting:\n  JS ignores most whitespace - spaces, tabs, newlines between tokens are interchangeable.\n  let x=5; ≡ let  x  =  5 ;  ≡  let\\n  x\\n  =\\n  5;\n  Indentation is convention (usually 2 or 4 spaces), not required.',
    bullets: [
      '🔢 Expression: produces a value - 5+3, "hi", fn(), x>0',
      '📜 Statement: performs an action - let x=5;, if(){}, for(){}, return',
      '📦 Block: { } groups statements - used by if, for, while, function, class',
      '🔤 Whitespace: ignored between tokens - style is convention, not syntax',
    ],
    tip: 'The distinction between expressions and statements matters because they are NOT interchangeable. Statements cannot appear where expressions are expected. In JavaScript, if/else, for, while, and try are STATEMENTS - you cannot use them inside a ternary or as a function argument. Arrow function bodies that use {} contain statements; those without {} contain a single expression. This is why arrow functions like x => { return x*2 } and x => x*2 behave the same but with different syntax.',
  },
  {
    type: 'theory',
    title: 'Semicolons and Automatic Semicolon Insertion (ASI) ⚠️',
    text: 'Semicolons end statements in JavaScript - but they are technically optional because of Automatic Semicolon Insertion (ASI). Understanding ASI prevents silent bugs.\n\nHow ASI works:\n  JavaScript automatically inserts a semicolon before a newline when:\n  1. The next line starts with something that cannot continue the current statement\n  2. A closing brace } is encountered\n  3. End of file is reached\n\nASI in action:\n  let x = 5    // ASI inserts ; here\n  let y = 10   // ASI inserts ; here\n  console.log(x + y)  // ASI inserts ; at end of file\n\nASI FAILURES - dangerous edge cases:\n  // 1. return followed by newline:\n  function getObject() {\n      return        // ASI inserts ; HERE - returns undefined!\n          { value: 42 };\n  }\n  // Fix: keep return value on same line as return\n  function getObject() { return { value: 42 }; }\n\n  // 2. Line starting with ( - treated as function call:\n  let a = 1\n  let b = 2\n  (a + b).toString()  // parsed as: let b = 2(a + b).toString() → TypeError!\n\n  // 3. Line starting with [ - treated as array index:\n  let x = 5\n  [1, 2, 3].forEach(console.log)  // parsed as: let x = 5[1,2,3]... → undefined error\n\nThe rule - lines starting with these need a ; or the previous line needs one:\n  (, [, `, +, -, /, *\n\nBest practice: Always write semicolons. Or use a formatter (Prettier) to handle it.',
    bullets: [
      '⚠️  ASI inserts semicolons automatically - but not always where you expect',
      '🚨 return + newline: ASI inserts ; after return → function returns undefined!',
      '📦 Lines starting with ( or [ can be mistakenly joined to the previous line',
      '✅ Safest approach: always write semicolons explicitly; use Prettier to enforce',
    ],
    tip: 'The "return on its own line" bug is a classic JavaScript footgun. When you write return followed by a newline and then the value, ASI inserts a semicolon right after return - making the function return undefined. The value on the next line is a standalone expression that is evaluated and discarded. This is especially dangerous because no error is thrown - the function just silently returns undefined instead of your object.',
  },
  {
    type: 'theory',
    title: 'Identifiers, Keywords, and Naming Rules 🏷️',
    text: 'An identifier is any name you give to a variable, function, class, or label. JavaScript has strict rules about what makes a valid identifier.\n\nValid identifier rules:\n  • Can contain letters (a–z, A–Z), digits (0–9), underscore (_), dollar sign ($)\n  • Must NOT start with a digit\n  • Case-sensitive: userName ≠ username ≠ UserName\n  • Can use Unicode (any letter character): café, π, 変数 are all valid\n  • Cannot be a reserved keyword\n\nValid:         x, _private, $element, userName, myFunction2, π\nInvalid:       2fast (starts with digit), my-var (hyphen), class (keyword)\n\nReserved keywords - cannot be used as identifiers:\n  Control flow:  if, else, switch, case, default, break, continue, return\n  Loops:         for, while, do\n  Functions:     function, return, yield, async, await\n  Variables:     var, let, const\n  OOP:           class, extends, super, new, this, static\n  Modules:       import, export, from, as\n  Error:         try, catch, finally, throw\n  Logic:         in, instanceof, typeof, void, delete\n  Other:         true, false, null, undefined, debugger, with\n  Reserved future: enum, implements, interface, package, private, protected, public\n\nNaming conventions (not enforced by JS, but universally followed):\n  camelCase      → variables, functions:  firstName, getUserById\n  PascalCase     → classes, constructors: UserProfile, HttpClient\n  SCREAMING_SNAKE → constants:            MAX_RETRIES, BASE_URL\n  _prefixed      → "private" (convention): _internalState\n  $prefixed      → DOM elements (common): $button, or jQuery objects',
    bullets: [
      '🔤 Identifiers: letters, digits, _, $ - but cannot start with a digit',
      '🔒 Case-sensitive: user, User, and USER are three different identifiers',
      '🚫 Reserved words: cannot be used as variable/function/class names',
      '📐 camelCase for variables/functions, PascalCase for classes - universal convention',
    ],
    tip: 'The $ and _ prefixes have conventional meanings in JS communities. jQuery uses $ as its global identifier ($("div")). Many codebases use _variable to signal "intended for internal use only" (though JS has no true private variables on plain objects - use # in classes). DOM-querying code sometimes uses $el = document.querySelector(".el") to visually distinguish DOM references from regular variables.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'JavaScript naming uses __________ for variables and functions - where each word after the first starts with a capital letter, like getUserById or firstName.',
    codeParts: ['// Naming conventions in JavaScript:\n\n// Variables and functions - ', ':\nconst firstName = "Alice";\nconst totalScore = 100;\nfunction calculateDiscount(price) { ... }\n\n// Classes - PascalCase:\nclass UserProfile { ... }\n\n// Constants - SCREAMING_SNAKE_CASE:\nconst MAX_RETRIES = 3;\nconst BASE_URL = "https://api.example.com";'],
    answer: 'camelCase',
    tiles: ['camelCase', 'PascalCase', 'snake_case', 'kebab-case'],
  },
  {
    type: 'theory',
    title: 'Operators - Deep Dive Into Every Category ⚙️',
    text: 'JavaScript operators are richer than most languages. Here is the complete picture beyond the basics.\n\nUnary operators (one operand):\n  typeof x        → string describing the type: "number","string","object"...\n  void expr       → evaluates expr, always returns undefined\n  delete obj.prop → removes property from object, returns true/false\n  !x              → logical NOT (boolean negation)\n  ~x              → bitwise NOT (inverts all bits, rarely used in modern JS)\n  +x              → convert to number (unary plus): +"42" → 42\n  -x              → negate: -5, -(3+2)\n  ++x / x++       → pre/post increment\n  --x / x--       → pre/post decrement\n\nPre vs post increment:\n  let a = 5;\n  console.log(++a);  // 6 - increment FIRST, then use\n  console.log(a++);  // 6 - use FIRST, then increment (a is now 7)\n  console.log(a);    // 7\n\nBitwise operators (integer operations, bit level):\n  &   AND       5 & 3  → 1    (0101 & 0011 = 0001)\n  |   OR        5 | 3  → 7    (0101 | 0011 = 0111)\n  ^   XOR       5 ^ 3  → 6    (0101 ^ 0011 = 0110)\n  ~   NOT       ~5     → -6   (inverts bits, then -1 of twos complement)\n  <<  left shift  1 << 3 → 8  (multiply by 2ⁿ)\n  >>  right shift 8 >> 2 → 2  (divide by 2ⁿ)\n  >>> unsigned right shift  (fills left with zeros, useful for unsigned ints)\n\nComma operator (least used):\n  let x = (1, 2, 3);  // evaluates all, x = 3 (last value)\n  // Mostly seen in for loop: for (let i=0, j=10; i<j; i++, j--)',
    bullets: [
      '🔢 Unary +: converts to number - +"42" → 42, +true → 1, +null → 0',
      '⚡ Pre-increment (++x): increment then return. Post-increment (x++): return then increment',
      '🔢 Bitwise operators: treat numbers as 32-bit integers - used in flags/permissions',
      '↩️  void operator: evaluates expression but always returns undefined',
    ],
    tip: 'The unary + operator is the most concise way to convert a value to a number: +"42" → 42, +true → 1, +false → 0, +null → 0, +undefined → NaN, +"abc" → NaN. It\'s faster to type than Number() and does the same thing. However, Number() is more readable in most contexts - use + for terse one-liners, Number() when clarity matters. Both return NaN for strings that aren\'t valid numbers.',
  },
  {
    type: 'theory',
    title: 'Operator Precedence and Associativity 📐',
    text: 'Operator precedence determines which operation runs first when multiple operators appear in one expression. Associativity determines order when operators have equal precedence.\n\nPrecedence table (higher number = evaluated first):\n  21  Grouping          (a + b)        → always first\n  20  Member access     obj.prop, obj[expr]\n  20  Function call     fn(args)\n  20  new with args     new Foo(args)\n  19  new without args  new Foo\n  17  Postfix           x++, x--\n  16  Prefix/Unary      ++x, --x, !, ~, +, -, typeof, void, delete\n  15  Exponentiation    **             right-to-left associativity\n  14  Multiplicative    *, /, %\n  13  Additive          +, -\n  12  Bitwise shift     <<, >>, >>>\n  11  Relational        <, >, <=, >=, in, instanceof\n  10  Equality          ==, !=, ===, !==\n   9  Bitwise AND       &\n   8  Bitwise XOR       ^\n   7  Bitwise OR        |\n   6  Logical AND       &&\n   5  Logical OR        ||\n   4  Nullish           ??\n   3  Conditional       ?:\n   2  Assignment        =, +=, -=, **=, &&=, ||=, ??=\n   1  Comma             ,\n\nExamples:\n  2 + 3 * 4        → 14 (not 20) - * has higher precedence\n  2 ** 3 ** 2      → 512 (not 64) - ** is RIGHT-associative: 2**(3**2) = 2**9\n  true || false && false  → true - && (6) before || (5)\n  a && b || c && d  → (a&&b) || (c&&d)',
    bullets: [
      '🔢 * / % before + - - multiplication binds tighter than addition',
      '⬅️  ** is right-associative: 2**3**2 = 2**(3**2) = 512, not (2**3)**2 = 64',
      '🔗 && before || - "and" binds tighter than "or" (same as math ∧ before ∨)',
      '📦 When unsure: add parentheses - makes intent explicit and prevents bugs',
    ],
    tip: 'The exponentiation operator (**) being right-associative surprises people who expect left-to-right. In mathematics, a^b^c means a^(b^c) not (a^b)^c - and JS follows this convention. So -2**2 is actually a SyntaxError in JS - you must write either (-2)**2 = 4 or -(2**2) = -4. JS requires explicit parentheses around a unary minus before ** to prevent ambiguity. Python does the same thing.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'In JavaScript, the logical AND operator (&&) has __________ precedence than the logical OR operator (||), so a && b || c is evaluated as (a && b) || c.',
    codeParts: ['// Precedence: && (level 6) is higher than || (level 5)\n// So && binds tighter - evaluated first\n\nconst result = true || false && false;\n// Parsed as: true || (false && false)\n// = true || false\n// = true\n\n// && has ', ' precedence than ||\n// This mirrors math: ∧ (AND) binds before ∨ (OR)'],
    answer: 'higher',
    tiles: ['higher', 'lower', 'equal', 'same'],
  },
  {
    type: 'theory',
    title: 'String Syntax - Every Detail of JavaScript Strings 🔤',
    text: 'Strings are one of the most-used types in JavaScript. There are three syntaxes, each with different capabilities.\n\nSingle and double quotes - interchangeable:\n  \'Hello, World!\'      // single quotes\n  "Hello, World!"      // double quotes\n  \'She said "hi"\'      // single quotes allow " inside without escaping\n  "It\'s a test"        // double quotes allow \' inside\n  \'It\\\'s escaped\'      // backslash escapes the inner quote\n\nEscape sequences:\n  \\\'    single quote\n  \\"    double quote\n  \\\\    backslash\n  \\n    newline\n  \\r    carriage return\n  \\t    tab\n  \\0    null character\n  \\uXXXX   Unicode code point: \\u0041 → "A", \\u2665 → "♥"\n  \\u{XXXXX} extended Unicode (ES6): \\u{1F600} → "😀"\n  \\xXX      hex escape: \\x41 → "A"\n\nTemplate literals - backticks (ES6):\n  `Hello, ${name}!`          // interpolation: any expression in ${}\n  `${1 + 2} = three`         // arithmetic in ${}\n  `${user.name.toUpperCase()} - ${new Date().getFullYear()}`\n  `                          // raw multiline:\n  Line one\n  Line two\n  `\n  String.raw`C:\\Users\\name`  // raw: backslashes not processed → "C:\\\\Users\\\\name"\n\nTagged templates:\n  html`<div>${userInput}</div>`   // function called with template parts + values\n  // tag(strings, ...values) - used for SQL sanitization, styled-components, etc.',
    bullets: [
      '🔤 Single and double quotes are identical - pick one style and be consistent',
      '🔠 \\n newline, \\t tab, \\uXXXX Unicode, \\\\ literal backslash',
      '🔗 Template literals: multiline, ${} interpolation, tagged templates',
      '📝 String.raw`...`: raw string - backslash sequences not processed',
    ],
    tip: 'Tagged template literals are an advanced but powerful feature. When you write myTag`Hello ${name}`, JavaScript calls myTag(["Hello ", ""], name). The tag function receives the string parts as an array and the interpolated values as separate arguments. This is how styled-components works (css`color: ${color}`), how SQL libraries prevent injection (sql`SELECT * FROM users WHERE id = ${id}`), and how i18n libraries work.',
  },
  {
    type: 'theory',
    title: 'Number Literals and Special Numeric Syntax 🔢',
    text: 'JavaScript has one number type (64-bit IEEE 754 double), but supports many literal syntaxes for writing numeric values.\n\nInteger literals:\n  255         // decimal\n  0xff        // hexadecimal (base 16): 255\n  0xFF        // uppercase hex: same value\n  0o377       // octal (base 8): 255\n  0b11111111  // binary (base 2): 255\n\nFloat literals:\n  3.14\n  .5          // leading zero optional: same as 0.5\n  2.          // trailing dot: same as 2.0 (unusual, avoid)\n  5e3         // scientific notation: 5 × 10³ = 5000\n  1.5e-3      // 0.0015\n  1.5E6       // 1,500,000\n\nNumeric separators (ES2021) - underscore for readability:\n  1_000_000       // one million - much clearer than 1000000\n  0xFF_EC_D5_A0   // hex with groups\n  0b1111_0000     // binary nibbles\n  3.141_592_653   // float with separators\n\nSpecial values:\n  Infinity       // 1/0, Math.log(0) with negative\n  -Infinity      // -1/0\n  NaN            // 0/0, parseInt("abc"), Math.sqrt(-1)\n  Number.MAX_SAFE_INTEGER   // 9007199254740991 (2^53 - 1)\n  Number.MIN_SAFE_INTEGER   // -9007199254740991\n  Number.EPSILON            // 2.220446049250313e-16 (smallest float gap)\n  Number.isFinite(x)        // true if not Infinity/-Infinity/NaN\n  Number.isInteger(x)       // true if no fractional part\n  Number.isNaN(x)           // safe NaN check (not coercing)',
    bullets: [
      '🔢 0xFF (hex), 0o377 (octal), 0b11111111 (binary) - all equal 255',
      '📊 1_000_000: numeric separators (ES2021) - visual grouping, ignored by JS',
      '⚠️  NaN !== NaN - use Number.isNaN(x) to test for NaN, never ===',
      '🔒 MAX_SAFE_INTEGER: beyond 2^53-1, integers lose precision - use BigInt',
    ],
    tip: 'Number.EPSILON is the difference between 1.0 and the smallest float greater than 1.0. It\'s the key to correct float comparison: instead of a === b (broken for floats), use Math.abs(a - b) < Number.EPSILON * Math.max(Math.abs(a), Math.abs(b)). Or use the simpler Number.isClose-equivalent: Math.abs(a - b) < 1e-9 for most practical cases. For financial math, always use integers (cents) or the decimal.js library.',
  },
  {
    type: 'theory',
    title: 'Comparison Operators - == vs === in Full Depth 🔍',
    text: 'Comparison operators are where JavaScript\'s type coercion causes the most bugs. Knowing every detail prevents hard-to-find errors.\n\nStrict equality === and !==:\n  Compares value AND type - no coercion.\n  5 === 5          → true\n  5 === "5"        → false  (different types)\n  null === null    → true\n  undefined === undefined → true\n  null === undefined → false (different types)\n  NaN === NaN      → false  (NaN never equals anything)\n  {} === {}        → false  (different object references)\n  [] === []        → false  (different array references)\n\nLoose equality == and !=:\n  Performs type coercion before comparing.\n  5 == "5"         → true   (string coerced to number)\n  0 == ""          → true   (both coerce to 0)\n  0 == false       → true   (false coerces to 0)\n  "" == false      → true   (both coerce to 0)\n  null == undefined → true  (special rule: only equal to each other)\n  null == 0        → false  (null only == null/undefined)\n  null == false    → false  (same reason)\n  NaN == NaN       → false  (NaN is never equal)\n\nRelational operators with type coercion:\n  "10" > "9"       → false!  (string comparison: "1" < "9" lexicographically)\n  "10" > 9         → true    (string coerced to number)\n  null > 0         → false\n  null == 0        → false\n  null >= 0        → true    (bizarre: null converts to 0 for >= but not ==)\n\nObject/reference equality:\n  const a = [1, 2, 3];\n  const b = [1, 2, 3];\n  a === b   → false   (different references in memory)\n  const c = a;\n  a === c   → true    (same reference)',
    bullets: [
      '🔒 Always use === for comparisons - prevents all coercion surprises',
      '⚠️  null == undefined is true (special case), null === undefined is false',
      '🔗 Object/array equality: === checks REFERENCE identity, not content',
      '⚠️  "10" > "9" is false! String comparison is character-by-character',
    ],
    tip: 'The null >= 0 being true while null == 0 is false is perhaps the most bizarre inconsistency in JavaScript. null >= 0 converts null to the number 0 for the comparison (0 >= 0 → true). But null == 0 uses the abstract equality algorithm which has a special rule: null only equals null and undefined. So null is simultaneously "not greater than or equal to zero" is false but "not equal to zero" is also... wait, no. null >= 0 is TRUE and null == 0 is FALSE. Avoid relational comparisons with null entirely.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'Object and array equality with === checks __________ identity - two variables holding arrays with identical contents are NOT equal unless they point to the same object in memory.',
    codeParts: ['const arr1 = [1, 2, 3];\nconst arr2 = [1, 2, 3];\nconst arr3 = arr1;\n\nconsole.log(arr1 === arr2); // false - different ', ' in memory\nconsole.log(arr1 === arr3); // true  - SAME ', ' (arr3 points to arr1)\n\n// To compare contents, use:\nconsole.log(JSON.stringify(arr1) === JSON.stringify(arr2)); // true'],
    answer: 'reference',
    tiles: ['reference', 'value', 'address', 'pointer'],
  },
  {
    type: 'theory',
    title: 'Control Flow - if/else Patterns and Best Practices 🔀',
    text: 'if/else is the fundamental control structure. Mastering its patterns leads to cleaner, more readable code.\n\nBasic forms:\n  // Single statement (no braces - avoid in practice):\n  if (x > 0) console.log("positive");\n\n  // Always use braces - prevents bugs when adding lines:\n  if (x > 0) {\n      console.log("positive");\n  }\n\n  // if / else if / else chain:\n  if (score >= 90)      { grade = "A"; }\n  else if (score >= 80) { grade = "B"; }\n  else if (score >= 70) { grade = "C"; }\n  else                  { grade = "F"; }\n\nGuard clauses - exit early to reduce nesting:\n  // BAD - deeply nested:\n  function process(user) {\n      if (user) {\n          if (user.isActive) {\n              if (user.hasPermission) {\n                  doWork(user);\n              }\n          }\n      }\n  }\n  // GOOD - guard clauses (early return):\n  function process(user) {\n      if (!user) return;\n      if (!user.isActive) return;\n      if (!user.hasPermission) return;\n      doWork(user);   // happy path at top level, no nesting\n  }\n\nConditional assignment patterns:\n  // Ternary for simple assignments:\n  const label = isAdmin ? "Admin" : "User";\n\n  // Logical OR for defaults:\n  const port = userPort || 3000;      // use 3000 if userPort is falsy\n\n  // Nullish coalescing for null/undefined only:\n  const name = input ?? "Anonymous";  // use "Anonymous" only if null/undefined',
    bullets: [
      '🛡️  Always use braces - single-line if without {} causes bugs when lines are added',
      '🔀 Guard clauses: early return → flat code, no pyramid of doom',
      '❓ Ternary: great for simple two-way assignment, bad for nested logic',
      '?? vs ||: use ?? for null/undefined defaults, || for any falsy defaults',
    ],
    tip: 'The "guard clause" or "early return" pattern is one of the most impactful readability improvements you can make. Every nested if adds one level of indentation and one more thing to track mentally. By handling failure/edge cases first and returning early, the happy path (the main logic) sits at the top indentation level with no nesting. This "flat is better than nested" principle is universal across languages.',
  },
  {
    type: 'theory',
    title: 'switch Statements - Complete Guide with Patterns 🔄',
    text: 'switch is a multi-way branch based on the value of a single expression. It uses strict equality (===) for comparisons.\n\nFull switch anatomy:\n  switch (expression) {\n      case value1:        // if expression === value1\n          statements;\n          break;          // EXIT switch - without this: falls through!\n      case value2:\n      case value3:        // intentional fallthrough - matches either value2 or value3\n          statements;\n          break;\n      default:            // runs if no case matched (like else)\n          statements;\n          break;          // good practice even on default\n  }\n\nFallthrough - the switch gotcha:\n  switch (day) {\n      case "Sat":\n          console.log("Weekend start");  // prints for Saturday\n          // NO BREAK - falls through to Sunday case!\n      case "Sun":\n          console.log("Weekend");        // prints for BOTH Saturday AND Sunday\n          break;\n  }\n\nGrouping cases (intentional fallthrough):\n  switch (animal) {\n      case "cat":\n      case "dog":\n      case "rabbit":\n          type = "pet";   // all three hit this\n          break;\n      case "lion":\n      case "tiger":\n          type = "wild";\n          break;\n  }\n\nswitch vs if-else vs object lookup:\n  // Object lookup - often cleaner than switch:\n  const greetings = { en: "Hello", es: "Hola", fr: "Bonjour" };\n  const msg = greetings[lang] ?? "Hello";  // O(1) lookup\n\n  // switch is best for: complex per-case logic with statements\n  // Object map is best for: value → value mapping',
    bullets: [
      '⚠️  break is required in each case - without it, execution falls through to next case',
      '✅ Intentional fallthrough: multiple case labels for same code block',
      '🎯 switch uses === - "1" and 1 are different cases',
      '🗺️  Object map often replaces switch: const map = {a: 1, b: 2}; map[key]',
    ],
    tip: 'For simple value-to-value mapping (like language code to greeting string), an object literal map is almost always cleaner than switch. It\'s shorter, supports computed lookup in O(1), can be passed around as data, and has no fallthrough risk. Switch shines when each case needs complex, multi-statement logic, or when you need intentional fallthrough for grouping. For a simple "what value corresponds to this key?" - use an object map.',
  },
  {
    type: 'theory',
    title: 'Loops - for, while, do-while Complete Reference 🔁',
    text: 'JavaScript has multiple loop constructs. Each has a specific use case.\n\nfor loop - when you know the count:\n  for (initialization; condition; update) {\n      body;\n  }\n  for (let i = 0; i < 5; i++) {\n      console.log(i);  // 0, 1, 2, 3, 4\n  }\n  // All three parts are optional:\n  for (;;) { ... }   // infinite loop (use break to exit)\n\nwhile loop - when you know the condition:\n  while (condition) { body; }\n  let n = 1;\n  while (n < 100) {\n      n *= 2;          // 1,2,4,8,16,32,64,128 - stops at 128\n  }\n\ndo-while - body runs at least once:\n  do { body; } while (condition);\n  let input;\n  do {\n      input = prompt("Enter a positive number:");\n  } while (input <= 0);   // guaranteed one prompt at minimum\n\nfor...of - iterate over any iterable (arrays, strings, Maps, Sets):\n  for (const item of [1, 2, 3]) { console.log(item); }\n  for (const char of "hello")   { console.log(char);  }  // h,e,l,l,o\n  for (const [i, v] of arr.entries()) { ... }  // with index\n\nfor...in - iterate over object keys:\n  const obj = { a: 1, b: 2, c: 3 };\n  for (const key in obj) {\n      console.log(key, obj[key]);  // a 1, b 2, c 3\n  }\n  // WARNING: also iterates inherited properties - use hasOwnProperty check\n  // Prefer Object.keys(obj) for own-only keys',
    bullets: [
      '🔢 for: best when you know exactly how many iterations are needed',
      '🔄 for...of: iterate VALUES of any iterable - arrays, strings, Maps, Sets',
      '🔑 for...in: iterate KEYS of objects - but avoid for arrays (iterates all enumerable props)',
      '⚠️  for...in on arrays can iterate prototype properties - use for...of instead',
    ],
    tip: 'for...in was designed for objects, not arrays. Using for...in on an array iterates all enumerable properties - including any custom properties added to Array.prototype by a library - and gives you string indices ("0", "1", "2") not numbers. Always use for...of or forEach for arrays. Use for...in only for plain objects, and add a hasOwnProperty check: if (Object.prototype.hasOwnProperty.call(obj, key)) to exclude inherited properties.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'The __________ loop is used to iterate over the VALUES of any iterable (arrays, strings, Maps, Sets) - unlike for...in which iterates over object KEYS.',
    codeParts: ['const colors = ["red", "green", "blue"];\n\n// for...', ' iterates VALUES:\nfor (const color of colors) {\n    console.log(color);  // red, green, blue\n}\n\n// for...in iterates KEYS (indices for arrays):\nfor (const index in colors) {\n    console.log(index);  // "0", "1", "2" (strings!)\n}'],
    answer: 'of',
    tiles: ['of', 'in', 'each', 'from'],
  },
  {
    type: 'theory',
    title: 'Loop Control - break, continue, and Labels 🛑',
    text: 'break and continue give fine-grained control over loop execution.\n\nbreak - exit the loop immediately:\n  for (let i = 0; i < 100; i++) {\n      if (i * i > 50) {\n          break;           // exit as soon as condition met\n      }\n      console.log(i);      // prints 0..7\n  }\n  // Also works in switch (exits the switch block)\n\ncontinue - skip to next iteration:\n  for (let i = 0; i < 10; i++) {\n      if (i % 2 === 0) continue;  // skip evens\n      console.log(i);              // 1, 3, 5, 7, 9\n  }\n\nLabels - break/continue outer loops:\n  // Without labels, break/continue only affect the INNERMOST loop\n  outer: for (let i = 0; i < 3; i++) {\n      inner: for (let j = 0; j < 3; j++) {\n          if (j === 1) continue outer;  // skip to next i\n          if (i === 2) break outer;     // exit the outer loop\n          console.log(i, j);            // 0,0  1,0\n      }\n  }\n\nInfinite loop with break:\n  while (true) {\n      const line = readline();\n      if (line === "quit") break;\n      process(line);\n  }\n\nCommon for loop patterns:\n  // Count down:\n  for (let i = 10; i >= 0; i--) { ... }\n  // Step by 2:\n  for (let i = 0; i < 20; i += 2) { ... }\n  // Multiple variables:\n  for (let i = 0, j = arr.length-1; i < j; i++, j--) { ... }',
    bullets: [
      '🛑 break: exit the innermost loop/switch immediately',
      '⏭️  continue: skip to the next iteration of the innermost loop',
      '🏷️  Labels: outer: for - lets break/continue target a specific outer loop',
      '🔄 Infinite loop: while(true) + break is a common deliberate pattern',
    ],
    tip: 'Labels in JavaScript are real syntax but are rarely used in practice because they make code harder to follow. The most common use case - breaking out of nested loops - is usually better handled by extracting the inner logic to a function and using return. A function can return from any depth immediately, which is cleaner and more readable than a labeled break. Reserve labels for performance-critical inner loops where function call overhead matters.',
  },
  {
    type: 'theory',
    title: 'Functions - Every Syntax Form in JavaScript 🔧',
    text: 'JavaScript has more function syntaxes than most languages. Each has distinct behaviors.\n\n1. Function Declaration - hoisted, named:\n  function add(a, b) { return a + b; }\n  add(2, 3);   // can call BEFORE the declaration (hoisting)\n\n2. Function Expression - not hoisted:\n  const add = function(a, b) { return a + b; };\n  const add = function namedFn(a, b) { ... }; // named function expression - name only visible inside\n\n3. Arrow Function - no own this, no arguments object:\n  const add = (a, b) => a + b;         // implicit return\n  const double = x => x * 2;           // single param: no parens\n  const getObj = () => ({ key: "val" });// return object: wrap in ()\n  const log = (x) => { console.log(x); }; // block body: explicit return needed\n\n4. Method shorthand in objects:\n  const obj = {\n      name: "Alice",\n      greet() { return `Hi, ${this.name}`; },   // shorthand\n      greet: function() { ... },                 // equivalent (older)\n      greet: () => { ... },                      // arrow - LOSES this!\n  };\n\n5. Generator function:\n  function* sequence() {\n      yield 1; yield 2; yield 3;\n  }\n  [...sequence()]  // [1, 2, 3]\n\n6. Async function:\n  async function fetchUser(id) {\n      const res = await fetch(`/api/${id}`);\n      return res.json();\n  }\n\n7. Async arrow function:\n  const fetchUser = async (id) => {\n      const res = await fetch(`/api/${id}`);\n      return res.json();\n  };',
    bullets: [
      '⬆️  Function declarations are hoisted - callable before their line in the file',
      '➡️  Arrow functions: no own this, no arguments - use for callbacks, not methods',
      '🔧 Method shorthand: greet() {} in object literals - shorter and correct this',
      '⚡ async arrow: const fn = async () => { await ... } - most common modern pattern',
    ],
    tip: 'Never use arrow functions as object methods when you need to access the object through "this". Arrow functions capture "this" from the surrounding scope (the scope when the object literal is written), which is usually the module/global scope - not the object. obj.greet = () => this.name will give undefined or the outer "this", not the object\'s name. Use the method shorthand greet() {} or a regular function expression for methods that need "this".',
  },
  {
    type: 'theory',
    title: 'Hoisting - What Really Gets Lifted and When 🏗️',
    text: 'Hoisting is JavaScript\'s behavior of "moving" declarations to the top of their scope before execution. Understanding it prevents baffling bugs.\n\nWhat actually happens:\n  JS does two passes over your code:\n  1. Compilation pass: register all declarations in memory\n  2. Execution pass: run the code line by line\n\n  "Hoisting" is the effect of declarations being processed in pass 1.\n\nFunction declarations - fully hoisted:\n  greet("Alice");          // works! declaration is hoisted\n  function greet(name) { return `Hello, ${name}`; }\n\nvar - hoisted but initialized to undefined:\n  console.log(x);     // undefined (not ReferenceError)\n  var x = 5;\n  console.log(x);     // 5\n  // What JS sees:\n  var x;              // hoisted to top (undefined)\n  console.log(x);     // undefined\n  x = 5;\n  console.log(x);     // 5\n\nlet and const - hoisted but NOT initialized (TDZ):\n  console.log(y);     // ReferenceError: Cannot access \'y\' before initialization\n  let y = 5;          // TDZ = Temporal Dead Zone: from block start to this line\n\nFunction expressions and arrow functions - NOT hoisted:\n  double(5);           // TypeError: double is not a function\n  const double = x => x * 2;  // or: var double - undefined is not a function\n\nClass declarations - hoisted but in TDZ:\n  new MyClass();       // ReferenceError\n  class MyClass { }\n\nPractical rules:\n  • Declare variables at the TOP of their scope\n  • Avoid relying on function declaration hoisting\n  • Always use let/const, never var',
    bullets: [
      '✅ Function declarations: fully hoisted - can call before definition',
      '⚠️  var: hoisted as undefined - accessing before assignment gives undefined, not error',
      '🚫 let/const: hoisted but in TDZ - accessing before declaration → ReferenceError',
      '🏗️  Two-pass: declarations registered first, then code runs top-to-bottom',
    ],
    tip: 'The Temporal Dead Zone (TDZ) is a safety feature, not a bug. It prevents the "use before declare" pattern that var allows (which often masks bugs by returning undefined). With let/const, accessing a variable before its declaration line throws ReferenceError immediately - making the bug obvious. The TDZ exists from the START of the containing block to the variable\'s declaration line, even though the variable is registered by the compiler in pass 1.',
  },
  {
    type: 'theory',
    title: 'Strict Mode - Writing Safer JavaScript 🔒',
    text: 'Strict mode is a way to opt into a more restrictive variant of JavaScript that catches common mistakes and disables confusing features.\n\nEnabling strict mode:\n  "use strict";           // file-level: first statement in a file\n  function f() {\n      "use strict";       // function-level: first statement in function\n  }\n  // ES modules and classes are ALWAYS in strict mode automatically\n\nWhat strict mode does (changes from "sloppy mode"):\n  1. Prevents accidental globals:\n     x = 5;  // sloppy: creates global variable window.x\n              // strict: ReferenceError: x is not defined\n\n  2. Assignments to non-writable properties throw:\n     const obj = {};\n     Object.defineProperty(obj, "x", { writable: false, value: 1 });\n     obj.x = 2;  // sloppy: silently fails\n                 // strict: TypeError\n\n  3. Deleting non-deletable properties throws:\n     delete Object.prototype;  // strict: TypeError\n\n  4. Duplicate parameter names forbidden:\n     function f(a, a) {}  // sloppy: valid (a is the last one)\n                          // strict: SyntaxError\n\n  5. with statement is forbidden:\n     with(obj) { x = 1; }  // strict: SyntaxError (with is always ambiguous)\n\n  6. eval has its own scope:\n     eval("var x = 1");  // strict: x is scoped to eval, not the caller\n\n  7. this in regular functions is undefined (not global):\n     function f() { console.log(this); }  // sloppy: window\n     f();                                  // strict: undefined',
    bullets: [
      '🔒 "use strict" at top of file - prevents accidental globals, silent failures',
      '📦 ES modules and class bodies are ALWAYS strict mode - no need to opt in',
      '🚫 Accidental globals: x = 5 without declaration throws in strict mode',
      '🔧 this in standalone functions: undefined in strict mode (not window/global)',
    ],
    tip: 'In modern JavaScript, you rarely need to write "use strict" manually because ES modules (import/export) are always strict, and most bundlers (Webpack, Vite, Rollup) output strict mode code. However, knowing what strict mode changes explains a lot of JS behavior you might encounter. The most practically important difference: this being undefined instead of the global object in regular functions - which prevents a whole class of "lost this" bugs.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'ES modules (import/export files) are always in strict mode automatically. For regular scripts, you enable strict mode by placing the string literal __________ as the very first statement in a file or function.',
    codeParts: ['// Enable strict mode for this entire file:\n', ';\n\n// Now these are errors (would be silent in sloppy mode):\n// x = 5;             → ReferenceError (accidental global)\n// delete obj.prop;   → may throw TypeError\n// function f(a, a){} → SyntaxError (duplicate params)\n\n// ES modules are ALWAYS strict - no directive needed:\n// import { fn } from "./module.js";  // strict by default'],
    answer: '"use strict"',
    tiles: ['"use strict"', '"strict"', '"use strict mode"', "'strict mode'"],
  },
  {
    type: 'theory',
    title: 'Destructuring Assignment - Complete Syntax Guide 📦',
    text: 'Destructuring lets you unpack values from arrays and objects into individual variables in a single expression.\n\nArray destructuring:\n  const [a, b, c] = [10, 20, 30];\n  // a=10, b=20, c=30\n\n  // Skip elements:\n  const [first, , third] = [1, 2, 3];\n  // first=1, third=3 (second skipped with empty comma)\n\n  // Default values:\n  const [x = 0, y = 0, z = 0] = [5, 10];\n  // x=5, y=10, z=0 (default used - undefined from array)\n\n  // Rest:\n  const [head, ...tail] = [1, 2, 3, 4, 5];\n  // head=1, tail=[2,3,4,5]\n\n  // Swap variables:\n  let p = 1, q = 2;\n  [p, q] = [q, p];   // p=2, q=1 - no temp variable needed!\n\nObject destructuring:\n  const { name, age } = { name: "Alice", age: 30, city: "NYC" };\n  // name="Alice", age=30, city not captured\n\n  // Rename:\n  const { name: username, age: years } = user;\n  // username="Alice", years=30\n\n  // Default value:\n  const { name, role = "user" } = { name: "Alice" };\n  // role="user" (key doesn\'t exist in object)\n\n  // Nested:\n  const { address: { city, zip } } = user;\n\n  // Rest:\n  const { name, ...rest } = user;\n  // rest = { age: 30, city: "NYC" } (everything except name)\n\n  // In function params:\n  function greet({ name, age = 18 }) {\n      return `${name} is ${age}`;\n  }',
    bullets: [
      '🔄 Swap variables: [a, b] = [b, a] - elegant no-temp-variable swap',
      '🏷️  Rename: const { name: alias } = obj - alias holds the value, not name',
      '⚙️  Default: const { role = "user" } - only used when key is missing or undefined',
      '📦 Param destructuring: function fn({ name, age }) - destructure at call site',
    ],
    tip: 'Destructuring in function parameters is extremely common in modern JavaScript. Instead of function render(config) { const title = config.title; const size = config.size; ... }, write function render({ title, size = "md", color = "blue" }) - you get named parameters with defaults, self-documenting call sites (render({ title: "Hello" })), and no need to extract properties manually. This pattern is used extensively in React components.',
  },
  {
    type: 'theory',
    title: 'Spread and Rest Operators - Deep Dive 🌊',
    text: 'The ... syntax serves two opposite purposes: REST collects multiple items into one, SPREAD expands one into multiple.\n\nRest (...) - collecting:\n  // In function parameters:\n  function sum(...nums) {           // nums = array of all args\n      return nums.reduce((a,b) => a+b, 0);\n  }\n  sum(1, 2, 3, 4, 5);  // 15\n\n  // Rest must be LAST parameter:\n  function log(level, ...msgs) {    // level = first, msgs = rest\n      msgs.forEach(m => console.log(`[${level}] ${m}`));\n  }\n\n  // In destructuring:\n  const [first, second, ...others] = [1, 2, 3, 4, 5];\n  const { name, ...remaining } = user;\n\nSpread (...) - expanding:\n  // Spread array into function args:\n  const nums = [1, 2, 3];\n  Math.max(...nums);           // same as Math.max(1, 2, 3)\n  console.log(...nums);        // logs: 1  2  3\n\n  // Spread into array literal:\n  const combined = [...arr1, ...arr2];         // concat\n  const copy = [...original];                  // shallow copy\n  const withExtra = [0, ...original, 99];      // insert around\n\n  // Spread into object literal (ES2018):\n  const updated = { ...user, age: 31 };        // copy + override\n  const merged = { ...defaults, ...options };  // merge (options wins)\n  const subset = (({ name, email }) => ({ name, email }))(user); // pick props\n\n  // Spread string into array:\n  [...\"hello\"]    // [\"h\",\"e\",\"l\",\"l\",\"o\"]\n  [...new Set([1,2,2,3])]  // [1,2,3] - deduplicate!',
    bullets: [
      '📦 Rest in params: ...nums collects all remaining args into an array - must be last',
      '📤 Spread in calls: ...arr expands array into individual arguments',
      '🔄 [...arr]: shallow copy an array - modifying copy won\'t affect original',
      '🗂️  {...obj, key: val}: immutable update - create new object with modified property',
    ],
    tip: 'The [...new Set(arr)] pattern is the most concise way to deduplicate an array in JavaScript. Set automatically removes duplicates, and spreading it back into [] gives you a regular array. For arrays of objects, this won\'t work (objects are compared by reference), but for primitives (numbers, strings) it\'s perfect. More readable alternatives: Array.from(new Set(arr)) does the same thing.',
  },
  {
    type: 'theory',
    title: 'Error Handling Syntax - try/catch/finally/throw 🛡️',
    text: 'Proper error handling syntax makes programs robust and debuggable. Here is every aspect of JS error syntax.\n\nComplete try/catch/finally:\n  try {\n      const data = JSON.parse(input);     // might throw SyntaxError\n      const result = processData(data);   // might throw custom errors\n      saveResult(result);                 // might throw IOError\n  } catch (error) {\n      // error is the thrown value (usually an Error instance)\n      console.error(error.name);    // "SyntaxError", "TypeError", etc.\n      console.error(error.message); // human-readable description\n      console.error(error.stack);   // full call stack as string\n  } finally {\n      cleanup();    // ALWAYS runs - even if catch re-throws\n  }\n\nOptional catch binding (ES2019):\n  try {\n      JSON.parse(input);\n  } catch {             // no (error) - when you don\'t need the error object\n      return false;\n  }\n\nThrowing any value (though Error objects are best practice):\n  throw new Error("Something went wrong");          // generic\n  throw new TypeError("Expected string, got number");\n  throw new RangeError("Value must be between 0-100");\n  throw new SyntaxError("Invalid input format");\n  throw 42;             // valid, but terrible - throw Error objects!\n  throw "error string"; // also valid, also terrible\n\nError properties:\n  error.name     // "Error", "TypeError", "RangeError", etc.\n  error.message  // the message you passed to new Error(msg)\n  error.stack    // string of the call stack at throw time\n  error.cause    // ES2022: new Error("msg", { cause: originalError })',
    bullets: [
      '📋 error.name, error.message, error.stack - always available on Error objects',
      '🔒 finally: runs even if catch re-throws or returns from try',
      '⚡ Optional catch binding (ES2019): catch { } without (e) when error not needed',
      '🔗 error.cause (ES2022): chain errors - preserve root cause when wrapping',
    ],
    tip: 'Always throw Error objects (or subclasses), never throw strings or plain values. When you catch a thrown string ("throw \'error message\'"), you get a string - which has no stack trace, no name, and no message property. You have to use it as a string directly. Error objects give you stack, name, and message automatically. More importantly, "instanceof Error" checks work for filtering in catch blocks. Strings thrown: just don\'t.',
  },
  {
    type: 'complete',
    title: 'Lesson Complete! 🎉',
    text: 'Exceptional - you\'ve mastered JavaScript Basics & Syntax from the ground up!\n\n✅ Program structure - statements vs expressions, blocks, whitespace rules\n✅ Semicolons and ASI - how insertion works, dangerous edge cases (return + newline, lines starting with ( or [)\n✅ Identifiers - naming rules, all reserved keywords, camelCase/PascalCase/SCREAMING_SNAKE conventions\n✅ Operators deep dive - all unary operators, pre/post increment difference, bitwise operators\n✅ Operator precedence - full table, right-associativity of **, && before ||, grouping with ()\n✅ String syntax - single/double quotes, all escape sequences (\\n \\t \\uXXXX), template literals, tagged templates\n✅ Number literals - decimal, hex (0xFF), octal (0o), binary (0b), scientific notation, numeric separators (1_000_000)\n✅ Comparison operators - === vs == in exhaustive detail, null/undefined special cases, reference equality\n✅ Control flow patterns - guard clauses, ?? vs ||, always-use-braces rule\n✅ switch - fallthrough behavior, intentional grouping, object map alternative\n✅ Loops - for, while, do-while, for...of (values), for...in (keys, avoid for arrays)\n✅ Loop control - break, continue, labeled break/continue for nested loops\n✅ Function syntaxes - all 7 forms: declaration, expression, arrow, method shorthand, generator, async, async arrow\n✅ Hoisting - two-pass compilation, full declaration hoisting, var (undefined), let/const (TDZ)\n✅ Strict mode - "use strict", 7 behavioral changes, ES modules always strict\n✅ Destructuring - array (skip, defaults, rest, swap), object (rename, defaults, nested, rest, param destructuring)\n✅ Spread and Rest - rest collects, spread expands; [...new Set(arr)] dedup pattern; immutable object update\n✅ Error handling syntax - try/catch/finally, optional catch binding, throw best practices, error.cause',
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

export default function JSSyntaxLessonPage() {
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
