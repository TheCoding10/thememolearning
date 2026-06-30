import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

const MAX_HEARTS = 5;

const SLIDES = [
  {
    type: 'theory',
    title: 'Strings - Primitives, Encoding, and Immutability 🔤',
    text: 'A string is an immutable, ordered sequence of Unicode code units. Understanding how JavaScript stores and represents text is the foundation of all string work.\n\nCreating strings - three delimiters:\n  const single   = \'Hello, World!\';\n  const double   = "Hello, World!";\n  const template = `Hello, World!`;    // template literal (ES6)\n  // All three are identical string primitives - pick a style and be consistent\n\nStrings are immutable:\n  let s = "hello";\n  s[0] = "H";    // silently fails - strings cannot be mutated!\n  s              // "hello" - unchanged\n  s = "Hello";   // this REASSIGNS the variable, not mutates the string\n\nString primitives vs String objects:\n  const prim = "hello";           // primitive\n  const obj  = new String("hi"); // String object - AVOID this!\n  typeof prim  // "string"\n  typeof obj   // "object"\n  prim == obj  // true  (loose equality with coercion)\n  prim === obj // false (strict - different types)\n  // new String() is almost never useful - always use primitives\n\nAuto-boxing - how methods work on primitives:\n  "hello".toUpperCase()  // "HELLO"\n  // JavaScript temporarily wraps the primitive in a String object,\n  // calls the method, then discards the wrapper\n  // This is why string primitives have methods despite being primitives\n\nUnicode and encoding:\n  // JavaScript strings are sequences of UTF-16 code units\n  // Most characters = 1 code unit (2 bytes)\n  // Emoji and rare chars = 2 code units (surrogate pair)\n  "hi".length           // 2\n  "hi👋".length         // 4 - emoji is 2 code units!\n  "hi👋"[2]             // first half of surrogate pair (broken!)\n  [...\"hi👋\"].length    // 3 - spread iterates code POINTS correctly\n  [...\"hi👋\"][2]        // "👋" - correct emoji\n\nCharacter encoding methods:\n  "A".charCodeAt(0)       // 65  - UTF-16 code unit\n  String.fromCharCode(65) // "A" - from code unit\n  "A".codePointAt(0)      // 65  - Unicode code point\n  String.fromCodePoint(128075) // "👋" - from code point',
    bullets: [
      '🔤 Immutable: string characters cannot be changed - operations always return NEW strings',
      '📏 .length: counts UTF-16 code units - emoji = 2 units; use [...str].length for code points',
      '🔄 Auto-boxing: primitives borrow String.prototype methods temporarily - no new String() needed',
      '🌍 UTF-16: most chars are 1 unit; emoji/rare chars are 2 (surrogate pairs) - spread iterates correctly',
    ],
    tip: 'The UTF-16 encoding detail is JavaScript\'s most common Unicode pitfall. "hello👋".length === 6, not 5, because the wave emoji takes two UTF-16 code units (a surrogate pair). Indexing with [i] can return half of a surrogate pair - a broken character. The safe alternatives: use [...str] (spread) or Array.from(str) to get an array of actual characters, or for...of to iterate. For string length in characters (not code units): [...str].length. This matters for: character counting in text editors, truncating text, password length validation.',
  },
  {
    type: 'theory',
    title: 'Template Literals - Interpolation and Tagged Templates 📝',
    text: 'Template literals (backtick strings) support embedded expressions, multi-line text, and tagged template processing.\n\nBasic interpolation:\n  const name = "Alice";\n  const age  = 30;\n  `Hello, ${name}! You are ${age} years old.`\n  // "Hello, Alice! You are 30 years old."\n\n  // Any expression works in ${}:\n  `2 + 2 = ${2 + 2}`                    // "2 + 2 = 4"\n  `Is adult: ${age >= 18}`              // "Is adult: true"\n  `Name: ${name.toUpperCase()}`         // "Name: ALICE"\n  `${condition ? "yes" : "no"}`         // ternary works\n  `Items: ${arr.map(x => x.id).join(",")}` // method chain works\n\nMulti-line strings:\n  const html = `\n      <div class="user">\n          <h2>${name}</h2>\n          <p>Age: ${age}</p>\n      </div>\n  `;\n  // Newlines and indentation are preserved exactly\n\nNested templates:\n  const items = [1, 2, 3];\n  const list = `Items: ${items.map(i => `<li>${i}</li>`).join("")}`;\n\nTagged template literals:\n  // A tag is a function called with the template parts and values\n  function tag(strings, ...values) {\n      // strings: array of literal string parts\n      // values:  array of interpolated values\n      return strings.reduce((result, str, i) =>\n          result + str + (values[i] !== undefined ? `[${values[i]}]` : ""),\n      "");\n  }\n  tag`Hello ${name}, you are ${age}!`\n  // "Hello [Alice], you are [30]!"\n\nReal-world tagged template - SQL injection prevention:\n  function sql(strings, ...values) {\n      const query  = strings.join("?");\n      return { query, params: values };  // parameterized query\n  }\n  const id = 42;\n  sql`SELECT * FROM users WHERE id = ${id}`\n  // { query: "SELECT * FROM users WHERE id = ?", params: [42] }\n  // Values are NEVER interpolated into the SQL string - safe!\n\nString.raw - tag that keeps escape sequences literal:\n  String.raw`C:\\Users\\Alice\\file.txt`\n  // "C:\\\\Users\\\\Alice\\\\file.txt" - backslashes not escaped\n  // Useful for regex patterns, Windows paths, LaTeX',
    bullets: [
      '📝 Template literal: `...${expr}...` - any expression inside ${}, including calls and ternaries',
      '📄 Multi-line: newlines inside backtick strings are literal - no \\n needed',
      '🏷️  Tagged template: fn`...` - function receives string parts + values, returns anything',
      '🛡️  SQL tag pattern: sanitize/parameterize values - prevents injection by design',
    ],
    tip: 'Tagged template literals are underused but extremely powerful. The html tag (like in the lit-html library) lets you write HTML templates safely, escaping interpolated values automatically. The css tag is how styled-components works - it parses CSS inside backtick strings and generates class names. The sql tag ensures user input is never string-interpolated into SQL - it builds parameterized queries. Whenever you need to "process" a string template rather than just concatenate it, a tagged template is the right tool.',
  },
  {
    type: 'theory',
    title: 'String Inspection - length, indexing, searching 🔍',
    text: 'Methods for measuring, examining, and locating content within strings.\n\nLength and indexing:\n  const str = "JavaScript";\n  str.length      // 10\n  str[0]          // "J"  - bracket notation\n  str.charAt(0)   // "J"  - equivalent\n  str[100]        // undefined\n  str.charAt(100) // ""   - difference: charAt returns empty string\n  str.at(-1)      // "t"  - last char (ES2022)\n  str.at(-3)      // "p"  - third from last\n\nCharacter codes:\n  str.charCodeAt(0)      // 74  - UTF-16 unit of "J"\n  str.codePointAt(0)     // 74  - Unicode code point of "J"\n\nSearching for substrings:\n  const text = "The quick brown fox jumps over the lazy dog";\n\n  text.indexOf("fox")        // 16  - first occurrence index\n  text.indexOf("cat")        // -1  - not found\n  text.indexOf("the", 10)    // 31  - search from index 10\n  text.lastIndexOf("the")    // 31  - last occurrence\n\n  text.includes("fox")       // true\n  text.includes("cat")       // false\n  text.includes("fox", 20)   // false - search starts at index 20\n\n  text.startsWith("The")     // true\n  text.startsWith("quick")   // false\n  text.startsWith("quick",4) // true - "quick" starts at index 4\n\n  text.endsWith("dog")       // true\n  text.endsWith("fox")       // false\n  text.endsWith("fox", 19)   // true - check only first 19 chars\n\nCase-insensitive search:\n  text.toLowerCase().includes("FOX".toLowerCase())  // true\n  // Or use regex:\n  /fox/i.test(text)   // true - i flag = case-insensitive\n\nsearch() with regex:\n  text.search(/fox/)  // 16  - returns index of first match\n  text.search(/cat/)  // -1  - not found\n  text.search(/\\bthe\\b/i)  // 0  - word boundary match',
    bullets: [
      '📏 .length: UTF-16 code units; .at(-1): last char; .at(-n): nth from end (ES2022)',
      '🔍 indexOf: first index or -1; lastIndexOf: last index; includes: boolean',
      '🏁 startsWith/endsWith: check prefix/suffix - accept optional position argument',
      '🔎 search(regex): like indexOf but with regex power - returns index or -1',
    ],
    tip: 'The difference between str[i] and str.charAt(i) matters only at out-of-bounds indices: str[100] returns undefined, str.charAt(100) returns an empty string "". Modern code almost always uses bracket notation. More importantly, str.at(-1) is the clean modern way to get the last character - replacing the old str[str.length - 1] which is verbose and error-prone. If you\'re supporting environments before ES2022, polyfill .at() or stick to the index formula.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'String.__________(searchString, position) returns true if the string contains the search value, and false otherwise. Unlike indexOf, it communicates intent clearly as a boolean check.',
    codeParts: ['const email = "alice@example.com";\n\n// Check if string contains a substring:\nconsole.log(email.', '("@"));          // true\nconsole.log(email.', '(".org"));        // false\nconsole.log(email.', '("example"));     // true\n\n// With start position - ignore first N characters:\nconsole.log(email.includes("alice", 1));  // false - starts search at index 1\nconsole.log(email.includes("alice", 0));  // true  - starts search at index 0\n\n// Case-sensitive:\nconsole.log(email.includes("Alice"));     // false - "A" !== "a"\nconsole.log(email.toLowerCase().includes("alice")); // true - normalize first'],
    answer: 'includes',
    tiles: ['includes', 'contains', 'has', 'find'],
  },
  {
    type: 'theory',
    title: 'Extracting Substrings - slice, substring, split ✂️',
    text: 'Methods for cutting strings into pieces and splitting them into arrays.\n\nslice(start, end) - the preferred method:\n  const str = "Hello, World!";\n  str.slice(7)        // "World!" - from index 7 to end\n  str.slice(7, 12)    // "World" - index 7 up to (not including) 12\n  str.slice(-6)       // "World!" - last 6 characters\n  str.slice(-6, -1)   // "World" - negative indices both ends\n  str.slice(0, 5)     // "Hello"\n  str.slice(5, 0)     // "" - start > end returns empty string\n\nsubstring(start, end) - similar but no negatives:\n  str.substring(7, 12)  // "World"\n  str.substring(12, 7)  // "World" - swaps if start > end (quirk!)\n  str.substring(-3)     // treats negative as 0 - same as substring(0)\n  // Prefer slice() - more predictable behavior\n\nsubstr(start, length) - DEPRECATED:\n  str.substr(7, 5)    // "World" - 5 chars starting at index 7\n  // Do not use - removed from the standard\n\nsplit(separator, limit) - string to array:\n  "a,b,c,d".split(",")          // ["a","b","c","d"]\n  "hello".split("")             // ["h","e","l","l","o"] - every char\n  "hello".split("", 3)          // ["h","e","l"] - limit to 3 items\n  "one two  three".split(" ")   // ["one","two","","three"] - empty from double space\n  "hello".split()               // ["hello"] - no separator = one-element array\n\nSplit with regex:\n  "one1two2three3four".split(/\\d/)  // ["one","two","three","four"]\n  "a::b:::c".split(/:+/)            // ["a","b","c"] - one or more colons\n  "hello world".split(/\\s+/)        // ["hello","world"] - any whitespace\n\nCapturing groups in split:\n  "2024-06-15".split(/([-])/)       // ["2024","-","06","-","15"]\n  // Separators captured in () are included in results array\n\nCommon patterns:\n  // Get filename extension:\n  "photo.jpg".split(".").pop()      // "jpg"\n  "photo.jpg".slice("photo.jpg".lastIndexOf(".") + 1)  // "jpg"\n\n  // Get domain from email:\n  "alice@example.com".split("@")[1]  // "example.com"\n\n  // Split on first occurrence only:\n  "key=val=ue".split("=", 2)         // ["key","val=ue"] - NO, this truncates\n  "key=val=ue".indexOf("=")          // 3\n  const idx = "key=val=ue".indexOf("=");\n  const [key, val] = ["key=val=ue".slice(0, idx), "key=val=ue".slice(idx+1)];',
    bullets: [
      '✂️  slice(start, end): most versatile - negative indices count from end, end is exclusive',
      '🔪 substring: no negatives, swaps start/end if reversed - prefer slice()',
      '🚫 substr: deprecated - avoid entirely',
      '📦 split(sep, limit): string → array; regex separators; capturing groups included in result',
    ],
    tip: 'slice() vs substring() comes down to negative index support. slice(-3) gives the last 3 characters - extremely useful. substring(-3) treats the negative as 0 - usually not what you want. Always use slice(). The split() limit parameter is also often misunderstood: "a,b,c,d".split(",", 2) gives ["a","b"] - it truncates the result array, not the splitting process. If you need to split on only the FIRST delimiter, use indexOf + slice: const i = str.indexOf(sep); [str.slice(0,i), str.slice(i+1)].',
  },
  {
    type: 'theory',
    title: 'Case, Padding, Trimming, and Repetition 🎨',
    text: 'Essential string transformation methods for normalizing and formatting text.\n\nCase conversion:\n  "Hello World".toUpperCase()   // "HELLO WORLD"\n  "Hello World".toLowerCase()   // "hello world"\n\n  // Locale-aware (important for Turkish, Greek, etc.):\n  "istanbul".toLocaleUpperCase("tr")  // "İSTANBUL" (dotted I in Turkish)\n  "ISTANBUL".toLocaleLowerCase("tr")  // "istanbul"\n  // "i".toUpperCase() === "I"  - standard\n  // "i".toLocaleUpperCase("tr") === "İ"  - Turkish uppercase i is dotted!\n\nTrimming whitespace:\n  "  hello  ".trim()        // "hello"       - both ends\n  "  hello  ".trimStart()   // "hello  "     - left only (alias: trimLeft)\n  "  hello  ".trimEnd()     // "  hello"     - right only (alias: trimRight)\n\n  // Trim custom characters - no built-in, use regex:\n  "***hello***".replace(/^\\*+|\\*+$/g, "")  // "hello"\n\nPadding:\n  "5".padStart(3, "0")        // "005"  - pad to length 3 with "0"\n  "42".padStart(5, "0")       // "00042"\n  "hi".padStart(10)           // "        hi" - default pad char is space\n  "hi".padEnd(10, ".")        // "hi........"\n  "hello".padStart(3)         // "hello" - no-op if already >= length\n\n  // Useful for table formatting:\n  const rows = [[1,"Alice",95],[2,"Bob",87],[3,"Carol",92]];\n  rows.forEach(([id,name,score]) =>\n      console.log(\n          String(id).padStart(3) + " | " +\n          name.padEnd(10)        + " | " +\n          String(score).padStart(5)\n      )\n  );\n  // "  1 | Alice      |    95"\n  // "  2 | Bob        |    87"\n\nRepetition:\n  "ha".repeat(3)     // "hahaha"\n  "-".repeat(40)     // "----------------------------------------"\n  "0".repeat(8)      // "00000000"\n  "abc".repeat(0)    // "" - zero repetitions is empty string\n  "abc".repeat(2.5)  // "abcabc" - floors to integer\n  "abc".repeat(-1)   // RangeError - negative not allowed\n\nString conversion:\n  String(42)         // "42"\n  String(true)       // "true"\n  String(null)       // "null"\n  String(undefined)  // "undefined"\n  (42).toString()    // "42"\n  (255).toString(16) // "ff"  - hex representation\n  (8).toString(2)    // "1000" - binary',
    bullets: [
      '🔡 toUpperCase/toLowerCase: ASCII-safe; toLocaleUpperCase/LowerCase: handles Turkish, Greek, etc.',
      '✂️  trim/trimStart/trimEnd: remove whitespace from both/start/end of string',
      '📐 padStart/padEnd: align text to fixed width - "5".padStart(3,"0") → "005"',
      '🔁 repeat(n): "=".repeat(20) for separators; n must be non-negative integer (or zero)',
    ],
    tip: 'padStart() is the clean way to zero-pad numbers without manual loops: String(num).padStart(5, "0"). Before ES2017 this required verbose code like while (str.length < 5) str = "0" + str. The localeUpperCase/LowerCase methods matter for internationalization: the Turkish language has four distinct "i" characters (lowercase dotted, lowercase dotless, uppercase dotted, uppercase dotless). "i".toUpperCase() gives "I" (correct for English), but "i".toLocaleUpperCase("tr") gives "İ" (correct for Turkish). Never use plain case methods for user-visible Turkish text.',
  },
  {
    type: 'theory',
    title: 'Replacing and Normalizing - replace, replaceAll, normalize 🔄',
    text: 'Methods for substituting content within strings and handling Unicode normalization.\n\nreplace() - replace first match:\n  "hello world".replace("world", "JS")   // "hello JS"\n  "aababc".replace("a", "X")             // "Xababc" - only first!\n\nreplaceAll() - replace every match (ES2021):\n  "aababc".replaceAll("a", "X")          // "XXbXbc"\n  "foo.bar.baz".replaceAll(".", "-")      // "foo-bar-baz"\n  // Before ES2021, use replace with global regex: .replace(/a/g, "X")\n\nreplace() with regex:\n  "hello world".replace(/\\bworld\\b/, "JS")      // "hello JS"\n  "aababc".replace(/a/g, "X")                   // "XXbXbc" - global flag\n  "hello WORLD".replace(/[a-z]+/gi, w =>        // transform each word\n      w[0].toUpperCase() + w.slice(1).toLowerCase()\n  );  // "Hello World"\n\nReplacer function:\n  // replace(regex, (match, ...groups, offset, original) => newString)\n  const result = "Price: $42.00 and $18.50"\n      .replace(/\\$(\\d+\\.\\d{2})/g, (match, amount) =>\n          `€${(parseFloat(amount) * 0.92).toFixed(2)}`\n      );\n  // "Price: €38.64 and €17.02"\n\n  // Named capture groups in replacer:\n  "John Smith".replace(\n      /(?<first>\\w+) (?<last>\\w+)/,\n      (_, first, last) => `${last}, ${first}`\n  );  // "Smith, John"\n\nUnicode normalization:\n  // "é" can be stored as:\n  // 1. Single code point: U+00E9 (NFC)\n  // 2. Two code points: "e" + combining accent U+0301 (NFD)\n  const s1 = "\\u00E9";         // é (precomposed)\n  const s2 = "e\\u0301";        // e + combining accent\n  s1 === s2                     // false - different code points!\n  s1.normalize() === s2.normalize()  // true - both become NFC\n\n  // Normalization forms:\n  str.normalize("NFC")  // Canonical Decomposition, then Composition (default)\n  str.normalize("NFD")  // Canonical Decomposition only\n  str.normalize("NFKC") // Compatibility Decomposition, then Composition\n  str.normalize("NFKD") // Compatibility Decomposition only',
    bullets: [
      '🔄 replace(): first match only; replaceAll(): all matches (ES2021)',
      '🎯 Regex + /g flag: global replace - same as replaceAll but with pattern power',
      '🔧 Replacer function: (match, ...groups, offset, str) => - transform each match in place',
      '🌍 normalize(): make visually identical strings byte-equal - critical for Unicode comparison',
    ],
    tip: 'The replacer function (second argument as a function instead of a string) is one of JavaScript\'s most powerful string features. Each match in the regex gets passed to the function, and whatever the function returns replaces that match. This lets you: convert currencies by computing each value, capitalize words by transforming each match, redact sensitive data by replacing patterns with "[REDACTED]", or encode HTML entities. Named capture groups (?<name>...) in the regex appear as named arguments in the replacer function, making complex transformations highly readable.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'String.__________(searchValue, replaceValue) replaces ALL occurrences of the search value in the string. Without it, replace() only changes the first match.',
    codeParts: ['const path = "C:\\\\Users\\\\Alice\\\\Documents\\\\file.txt";\n\n// replace() - only changes FIRST backslash:\nconsole.log(path.replace("\\\\", "/"));\n// "C:/Users\\\\Alice\\\\Documents\\\\file.txt" - only first changed!\n\n// replaceAll() - changes ALL backslashes:\nconsole.log(path.', '("\\\\", "/"));\n// "C:/Users/Alice/Documents/file.txt" - all changed!\n\n// Equivalent with regex global flag:\nconsole.log(path.replace(/\\\\\\\\/g, "/"));\n// "C:/Users/Alice/Documents/file.txt"\n\n// replaceAll also works with strings:\nconst csv = "name,age,city,country";\nconsole.log(csv.replaceAll(",", " | "));\n// "name | age | city | country"'],
    answer: 'replaceAll',
    tiles: ['replaceAll', 'replaceEach', 'replaceGlobal', 'replace'],
  },
  {
    type: 'theory',
    title: 'Regular Expressions - Patterns and Matching 🔮',
    text: 'Regular expressions (regex) are patterns for matching, searching, and extracting text. They are one of the most powerful tools for string processing.\n\nCreating regex:\n  const r1 = /hello/;           // literal syntax\n  const r2 = /hello/gi;         // with flags: global, case-insensitive\n  const r3 = new RegExp("hello", "gi");  // constructor (for dynamic patterns)\n\nFlags:\n  g  - global: find all matches (not just first)\n  i  - case-insensitive: "A" matches "a"\n  m  - multiline: ^ and $ match start/end of each line\n  s  - dotAll: . matches newlines too (normally . skips \\n)\n  u  - unicode: enables full Unicode mode (handle surrogate pairs)\n  d  - indices: include match.indices in result\n\nCharacter classes:\n  .         - any char except newline (with s flag: all chars)\n  \\d        - digit [0-9]\n  \\D        - non-digit\n  \\w        - word char [a-zA-Z0-9_]\n  \\W        - non-word char\n  \\s        - whitespace (space, tab, newline, etc.)\n  \\S        - non-whitespace\n  [abc]     - character set: a, b, or c\n  [^abc]    - negated set: NOT a, b, or c\n  [a-z]     - range: any lowercase letter\n  [0-9]     - range: any digit\n\nQuantifiers:\n  *   - 0 or more (greedy)\n  +   - 1 or more (greedy)\n  ?   - 0 or 1 (optional)\n  {n}   - exactly n\n  {n,}  - n or more\n  {n,m} - between n and m\n  *? +? ?? - lazy (matches as few as possible)\n\nAnchors and boundaries:\n  ^    - start of string (or line with m flag)\n  $    - end of string (or line with m flag)\n  \\b   - word boundary\n  \\B   - not a word boundary\n\nGroups:\n  (abc)          - capturing group\n  (?<name>abc)   - named capturing group\n  (?:abc)        - non-capturing group\n  (a|b)          - alternation: a or b\n  (?=abc)        - lookahead: followed by abc\n  (?!abc)        - negative lookahead\n  (?<=abc)       - lookbehind: preceded by abc\n  (?<!abc)       - negative lookbehind',
    bullets: [
      '🔮 Regex literal: /pattern/flags - compiled at parse time; new RegExp(str) for dynamic patterns',
      '🚩 Key flags: g=global, i=case-insensitive, m=multiline, s=dotAll, u=unicode',
      '📦 Capturing groups: (abc) captures; (?:abc) groups without capturing; (?<name>abc) named',
      '🔭 Lookahead/lookbehind: (?=...) (?!...) (?<=...) (?<!...) - assert context without consuming',
    ],
    tip: 'The g flag combined with exec() or matchAll() has an important behavior: the regex object has a lastIndex property that tracks where the next search starts. This means the SAME regex object with /g used in a loop will pick up from where it left off - which can cause subtle bugs if you reuse a regex across different strings. The safe approach: use matchAll() which returns an iterator of all matches, or use str.match(/regex/g) for an array of all matches. Never reuse a /g regex object across multiple strings in a loop.',
  },
  {
    type: 'theory',
    title: 'Regex Methods - match, matchAll, exec, test 🎯',
    text: 'String and RegExp methods that use regular expressions for searching, extracting, and validating.\n\ntest() - does the pattern exist?\n  /\\d+/.test("abc123")      // true\n  /^\\d+$/.test("abc123")    // false - must be ALL digits\n  /^\\d+$/.test("12345")     // true\n\nmatch() - find matches:\n  // Without g flag - returns first match with capture groups:\n  "hello 2024".match(/(\\d+)/)\n  // ["2024", "2024", index:6, input:"hello 2024", groups:undefined]\n  // [fullMatch, group1, ...]\n\n  // With g flag - returns array of all full matches (NO groups):\n  "a1b2c3".match(/\\d/g)      // ["1","2","3"]\n  "cat bat sat".match(/[cbr]at/g)  // ["cat","bat","sat"]\n  "nomatch".match(/\\d/g)     // null - no matches!\n\nmatchAll() - all matches WITH groups (ES2020):\n  const regex = /(\\d{4})-(\\d{2})-(\\d{2})/g;\n  const dates = [...\"2024-06-15 and 2025-01-01\".matchAll(regex)];\n  // dates[0]: ["2024-06-15","2024","06","15", index:0, ...]\n  // dates[1]: ["2025-01-01","2025","01","01", index:11, ...]\n\n  // Named groups with matchAll:\n  const re = /(?<year>\\d{4})-(?<month>\\d{2})-(?<day>\\d{2})/g;\n  for (const match of "2024-06-15".matchAll(re)) {\n      console.log(match.groups);  // { year:"2024", month:"06", day:"15" }\n  }\n\nexec() - stateful iteration (legacy approach):\n  const re = /\\d+/g;\n  let m;\n  while ((m = re.exec("a1b22c333")) !== null) {\n      console.log(m[0], m.index);  // "1" 1, "22" 3, "333" 7\n  }\n  // matchAll() is cleaner for this use case\n\nCommon validation patterns:\n  const isEmail = /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(email);\n  const isPhone = /^\\+?[1-9]\\d{7,14}$/.test(phone);\n  const isDate  = /^\\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\\d|3[01])$/.test(date);\n  const isURL   = /^https?:\\/\\/.+\\..+/.test(url);\n  const isHex   = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.test(color);',
    bullets: [
      '✅ test(): boolean - fastest, use for validation',
      '📋 match() without /g: first match + groups; with /g: all full matches, no groups',
      '🔄 matchAll(): all matches WITH groups - requires /g flag; returns iterator',
      '🎯 Named groups: (?<year>\\d{4}) → match.groups.year - self-documenting patterns',
    ],
    tip: 'matchAll() was added in ES2020 and is now the preferred way to get all matches with their capture groups. Before matchAll(), you had to use exec() in a loop (tracking lastIndex manually) or use match() with /g (which loses group information). matchAll() returns an iterator - use [...str.matchAll(re)] to get an array or for...of to iterate lazily. Always use matchAll() with the /g flag - without it, you get a TypeError. Named groups (?<name>...) dramatically improve readability: match.groups.year is far clearer than match[1].',
  },
  {
    type: 'theory',
    title: 'String Comparison and Collation 🌍',
    text: 'Comparing strings correctly, especially across languages and locales, requires understanding both raw comparison and collation.\n\nBasic comparison - lexicographic by code unit:\n  "apple" < "banana"   // true - "a"(97) < "b"(98)\n  "Z" < "a"            // true - "Z"(90) < "a"(97) - uppercase before lowercase!\n  "10" > "9"           // false - "1"(49) < "9"(57) - string comparison, not numeric!\n  "abc" === "abc"      // true - same sequence of code units\n  "abc" !== "ABC"      // true - case-sensitive\n\nlocaleCompare() - correct sorting:\n  "banana".localeCompare("apple")    // positive (banana > apple)\n  "apple".localeCompare("banana")    // negative (apple < banana)\n  "apple".localeCompare("apple")     // 0 (equal)\n\n  // Sort strings correctly:\n  ["banana","apple","Cherry"].sort((a,b) => a.localeCompare(b));\n  // ["apple","banana","Cherry"] - Cherry is capitalized but sorts correctly\n\n  // Locale and options:\n  "ü".localeCompare("z", "de")    // negative in German (ü < z)\n  "ü".localeCompare("z", "sv")    // positive in Swedish (ü after z!)\n\n  // Case-insensitive sort:\n  ["Banana","apple","cherry"].sort((a,b) =>\n      a.localeCompare(b, undefined, { sensitivity: "base" })\n  );  // ["apple","Banana","cherry"]\n\nIntl.Collator - performance for sorting large arrays:\n  const collator = new Intl.Collator("en", { sensitivity: "base" });\n  ["Banana","apple","cherry"].sort(collator.compare);\n  // Collator is created once - reusing compare() is ~10x faster than\n  // calling localeCompare() per comparison in a large sort\n\nIntl.Segmenter - Unicode-aware segmentation (ES2022):\n  const segmenter = new Intl.Segmenter("en", { granularity: "word" });\n  const words = [...segmenter.segment("Hello, World!")]\n      .filter(s => s.isWordLike)\n      .map(s => s.segment);\n  // ["Hello", "World"] - correct word splitting\n\nString identity:\n  // Strings with same characters are always strictly equal:\n  "hello" === "hello"                      // true\n  new String("hello") === new String("hi") // false - different objects!',
    bullets: [
      '🔤 Raw comparison: code unit order - "Z" < "a", "10" < "9" - NOT what users expect',
      '🌍 localeCompare(): correct alphabetical sort for human text, handles accents and locale rules',
      '⚡ Intl.Collator: create once, reuse compare - 10× faster than localeCompare() in large sorts',
      '📝 Intl.Segmenter: Unicode-aware word/sentence/grapheme splitting - handles emoji and CJK',
    ],
    tip: 'Never sort user-facing text with the default sort() without localeCompare. The default sort uses code unit comparison: "Z" comes before "a" (90 < 97), "10" comes before "9" (string "1" < string "9"). For a list of user names, this gives bizarre ordering. localeCompare() knows that "é" and "e" are close, that German "ü" sorts near "u", and that Swedish "ö" comes after "z". For sorting large datasets (thousands of items), create an Intl.Collator once and pass its .compare method to sort() - it\'s dramatically faster than calling localeCompare() from scratch on every comparison.',
  },
  {
    type: 'theory',
    title: 'String Conversion - Numbers, JSON, and Encoding 🔁',
    text: 'Converting between strings and other types, and handling special encoding scenarios.\n\nNumber ↔ String:\n  // Number to string:\n  String(42)         // "42"\n  (42).toString()    // "42"\n  (42).toString(2)   // "1010100" - binary\n  (42).toString(8)   // "52"     - octal\n  (42).toString(16)  // "2a"     - hex\n  (3.14159).toFixed(2)   // "3.14" - fixed decimal places\n  (3.14159).toPrecision(4) // "3.142" - significant digits\n  (1234567).toLocaleString("en-US")  // "1,234,567" - locale format\n\n  // String to number:\n  Number("42")       // 42\n  Number("3.14")     // 3.14\n  Number("")         // 0\n  Number("abc")      // NaN\n  Number(true)       // 1\n  Number(null)       // 0\n  Number(undefined)  // NaN\n  parseInt("42px")   // 42 - stops at non-numeric\n  parseInt("0xFF",16)// 255 - hex string\n  parseFloat("3.14em")  // 3.14\n  +"42"              // 42 - unary plus coercion\n  +"abc"             // NaN\n\nJSON ↔ String:\n  const obj = { name: "Alice", age: 30, scores: [95, 87] };\n  const json = JSON.stringify(obj);\n  // \'{\"name\":\"Alice\",\"age\":30,\"scores\":[95,87]}\'\n\n  JSON.stringify(obj, null, 2);  // pretty-printed, 2-space indent\n  JSON.stringify(obj, ["name","age"]);  // only include name and age\n  JSON.parse(json)   // back to object\n\n  // toJSON() - custom serialization:\n  class Point {\n      constructor(x,y){this.x=x;this.y=y;}\n      toJSON() { return [this.x, this.y]; }  // serialize as array\n  }\n  JSON.stringify(new Point(1,2))  // "[1,2]"\n\nURL encoding:\n  encodeURIComponent("Hello World! & foo=bar")\n  // "Hello%20World!%20%26%20foo%3Dbar"\n  decodeURIComponent("Hello%20World")\n  // "Hello World"\n  encodeURI("https://example.com/path?q=hello world")\n  // "https://example.com/path?q=hello%20world"\n  // encodeURI: encodes everything except :/?#[]@!$&\'()*+,;=\n  // encodeURIComponent: encodes those too - use for query param values\n\nBase64 encoding (browser):\n  btoa("Hello, World!")         // "SGVsbG8sIFdvcmxkIQ=="\n  atob("SGVsbG8sIFdvcmxkIQ==") // "Hello, World!"\n  // btoa/atob only handle ASCII - use TextEncoder for Unicode',
    bullets: [
      '🔢 Number→string: .toString(base) for binary/hex/octal; .toFixed(n) for decimals',
      '📥 String→number: Number() is strict (NaN on failure); parseInt/parseFloat are lenient',
      '📋 JSON: stringify/parse for serialization; toJSON() for custom class serialization',
      '🌐 URL: encodeURIComponent for query values; encodeURI for full URLs; btoa/atob for base64',
    ],
    tip: 'parseInt() vs Number() is a critical distinction. Number("42px") returns NaN - it requires a pure numeric string. parseInt("42px") returns 42 - it parses until it hits a non-numeric character and stops. This makes parseInt lenient (useful for parsing CSS values) but also dangerous (parseInt("0.5") = 0, parseInt("") = NaN). Always pass the radix to parseInt: parseInt("08", 10) = 8 - without it, older engines might treat "0x" as hex or "0" as octal. For clean numeric conversion, prefer Number() and check for NaN explicitly.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'String.__________(searchValue) checks if a string ends with the given value, returning true or false. It accepts an optional second argument to set the effective string length.',
    codeParts: ['const filename = "report_2024.pdf";\n\n// Check file extension:\nconsole.log(filename.', '(".pdf"));   // true\nconsole.log(filename.', '(".doc"));   // false\nconsole.log(filename.', '(".csv"));   // false\n\n// With optional length - treat string as if it ends at index N:\nconsole.log(filename.endsWith("2024", 15));  // true  - checks "report_2024"\nconsole.log(filename.endsWith("report", 6)); // true  - checks only "report"\n\n// Common pattern - check multiple extensions:\nconst isImage = [".jpg",".png",".gif",".webp"].some(ext => filename.endsWith(ext));\nconsole.log(isImage);  // false (it\'s a PDF)\n\nconst isDoc = filename.endsWith(".pdf") || filename.endsWith(".doc");\nconsole.log(isDoc);    // true'],
    answer: 'endsWith',
    tiles: ['endsWith', 'startsWith', 'includes', 'indexOf'],
  },
  {
    type: 'theory',
    title: 'Intl API - Internationalization and Formatting 🌐',
    text: 'The Intl object provides language-sensitive string comparison, number formatting, date formatting, and more.\n\nIntl.NumberFormat:\n  const usd = new Intl.NumberFormat("en-US", { style:"currency", currency:"USD" });\n  usd.format(1234567.89)   // "$1,234,567.89"\n\n  const eur = new Intl.NumberFormat("de-DE", { style:"currency", currency:"EUR" });\n  eur.format(1234567.89)   // "1.234.567,89 €"  - German number format!\n\n  const pct = new Intl.NumberFormat("en-US", { style:"percent", minimumFractionDigits:1 });\n  pct.format(0.1234)       // "12.3%"\n\n  new Intl.NumberFormat("en", { notation:"compact" }).format(1_000_000)  // "1M"\n\nIntl.DateTimeFormat:\n  const fmt = new Intl.DateTimeFormat("en-US", {\n      weekday:"long", year:"numeric", month:"long", day:"numeric"\n  });\n  fmt.format(new Date("2024-06-15"))  // "Saturday, June 15, 2024"\n\n  new Intl.DateTimeFormat("ja-JP").format(new Date())  // "2024/6/15" (Japanese)\n\n  // Relative time:\n  const rtf = new Intl.RelativeTimeFormat("en", { numeric:"auto" });\n  rtf.format(-1, "day")   // "yesterday"\n  rtf.format(3, "week")   // "in 3 weeks"\n  rtf.format(-2, "month") // "2 months ago"\n\nIntl.ListFormat:\n  new Intl.ListFormat("en", { style:"long", type:"conjunction" })\n      .format(["Alice","Bob","Carol"])  // "Alice, Bob, and Carol"\n  new Intl.ListFormat("en", { type:"disjunction" })\n      .format(["cats","dogs"])          // "cats or dogs"\n\nIntl.PluralRules:\n  const pr = new Intl.PluralRules("en-US");\n  pr.select(0)  // "other" (0 items)\n  pr.select(1)  // "one"   (1 item)\n  pr.select(2)  // "other" (2 items)\n  // Use for: "1 item" vs "5 items" - pluralization rules vary by language!\n\nIntl.Segmenter:\n  const seg = new Intl.Segmenter("ja", { granularity:"word" });\n  [...seg.segment("日本語テスト")].map(s => s.segment);\n  // Correctly splits Japanese text without spaces',
    bullets: [
      '💰 NumberFormat: locale-correct currency, percent, compact - "1,234.56" vs "1.234,56"',
      '📅 DateTimeFormat: locale-correct date/time; RelativeTimeFormat: "yesterday", "in 3 weeks"',
      '📋 ListFormat: "Alice, Bob, and Carol" - conjunction/disjunction, locale-aware commas',
      '📝 PluralRules: "1 item" vs "2 items" - pluralization rules differ by language',
    ],
    tip: 'The Intl API is built into the browser and Node.js and requires no library. Before Intl, developers used moment.js, numeral.js, and other formatting libraries just to format dates and numbers correctly. Now you can format currency, dates, relative time, plurals, and lists with proper localization natively. The performance tip: create Intl formatters once and reuse them - Intl.NumberFormat("en-US", opts).format() creates a new formatter each time. Storing const formatter = new Intl.NumberFormat(...) and calling formatter.format() in a loop is significantly faster.',
  },
  {
    type: 'theory',
    title: 'String Algorithms and Performance 🚀',
    text: 'Understanding string operation performance and common algorithmic patterns.\n\nString concatenation performance:\n  // String + in a loop - creates N intermediate strings:\n  let result = "";\n  for (let i = 0; i < 10000; i++) {\n      result += "x";  // slow - reallocates each iteration\n  }\n\n  // join() on array - O(n) with one allocation:\n  const parts = [];\n  for (let i = 0; i < 10000; i++) {\n      parts.push("x");\n  }\n  const result = parts.join("");  // fast - one string operation\n\n  // Template literals - same issue as + in loops:\n  // For building large strings, always accumulate in array then join\n\nCommon string algorithms:\n  // Reverse a string:\n  const reverse = str => [...str].reverse().join("");\n  // [...str] handles Unicode correctly; split("").reverse().join("") breaks emoji\n\n  // Check palindrome:\n  const isPalindrome = str => {\n      const clean = str.toLowerCase().replace(/[^a-z0-9]/g, "");\n      return clean === [...clean].reverse().join("");\n  };\n  isPalindrome("A man a plan a canal Panama")  // true\n\n  // Count character frequency:\n  const charFreq = str => [...str].reduce((map, ch) => {\n      map[ch] = (map[ch] ?? 0) + 1;\n      return map;\n  }, {});\n  charFreq("hello")  // { h:1, e:1, l:2, o:1 }\n\n  // Anagram check:\n  const isAnagram = (a, b) =>\n      [...a].sort().join("") === [...b].sort().join("");\n  isAnagram("listen", "silent")  // true\n\n  // Longest common prefix:\n  function longestCommonPrefix(strs) {\n      if (!strs.length) return "";\n      let prefix = strs[0];\n      for (const str of strs.slice(1)) {\n          while (!str.startsWith(prefix)) prefix = prefix.slice(0,-1);\n      }\n      return prefix;\n  }\n  longestCommonPrefix(["flower","flow","flight"])  // "fl"',
    bullets: [
      '⚡ Concatenation in loops: push to array then .join("") - avoids O(n²) string rebuilding',
      '🔄 Reverse: [...str].reverse().join("") - spread handles Unicode; split("") breaks emoji',
      '📊 Frequency map: [...str].reduce into {} - character counting pattern',
      '🔎 Anagram: sort chars and compare - [...a].sort().join("") === [...b].sort().join("")',
    ],
    tip: 'String concatenation in a loop with += is a classic performance trap. Each str += piece creates a NEW string object (strings are immutable), copying all existing characters plus the new piece - O(1+2+3+...+n) = O(n²) total work for n pieces. Accumulating into an array and joining once is O(n) - one scan through all pieces. In modern JavaScript engines, V8 has a "string rope" optimization that can make simple += faster, but for large-scale string building, join() is still the reliable choice and communicates intent better.',
  },
  {
    type: 'theory',
    title: 'Advanced String Patterns - Parsing and Generation 🏗️',
    text: 'Real-world patterns for parsing structured text and generating formatted output.\n\nCSV parsing:\n  function parseCSV(text) {\n      const [header, ...rows] = text.trim().split("\\n");\n      const keys = header.split(",");\n      return rows.map(row =>\n          Object.fromEntries(row.split(",").map((val, i) => [keys[i], val.trim()]))\n      );\n  }\n  // "name,age\\nAlice,30\\nBob,25"\n  // → [{name:"Alice",age:"30"},{name:"Bob",age:"25"}]\n\nURL query string parsing:\n  function parseQuery(search) {\n      return Object.fromEntries(new URLSearchParams(search));\n  }\n  parseQuery("?name=Alice&age=30&active=true")\n  // { name:"Alice", age:"30", active:"true" }\n\n  // Build query string:\n  new URLSearchParams({ name:"Alice", age:30 }).toString()\n  // "name=Alice&age=30"\n\nCamelCase to kebab-case:\n  const toKebab = s => s.replace(/[A-Z]/g, c => `-${c.toLowerCase()}`);\n  toKebab("backgroundColor")  // "background-color"\n  toKebab("borderTopWidth")   // "border-top-width"\n\nKebab-case to camelCase:\n  const toCamel = s => s.replace(/-([a-z])/g, (_, c) => c.toUpperCase());\n  toCamel("background-color")  // "backgroundColor"\n  toCamel("border-top-width")  // "borderTopWidth"\n\nTemplate engine:\n  function render(template, data) {\n      return template.replace(/\\{\\{(\\w+)\\}\\}/g, (_, key) => data[key] ?? "");\n  }\n  render("Hello, {{name}}! You have {{count}} messages.", { name:"Alice", count:3 })\n  // "Hello, Alice! You have 3 messages."\n\nString masking:\n  const maskEmail = email => {\n      const [user, domain] = email.split("@");\n      return user[0] + "*".repeat(user.length - 2) + user.at(-1) + "@" + domain;\n  };\n  maskEmail("alice@example.com")  // "a***e@example.com"\n\nExcerpt with ellipsis:\n  const excerpt = (text, max = 100) =>\n      text.length <= max ? text : text.slice(0, max - 1).trimEnd() + "…";\n  excerpt("A very long text that needs to be truncated somewhere", 20)\n  // "A very long text th…"',
    bullets: [
      '📋 CSV parsing: split("\\n") for rows, split(",") for fields - combine with fromEntries',
      '🌐 URLSearchParams: built-in query string parser/builder - no regex needed',
      '🔄 Case conversion: replace(/[A-Z]/g, c => `-${c.lower()}`) - regex + replacer function',
      '🏗️  Mini template engine: replace(/\\{\\{(\\w+)\\}\\}/g, (_,k) => data[k]) - 1 line renderer',
    ],
    tip: 'URLSearchParams is a built-in API that\'s drastically underused. Instead of writing your own query string parser with split() and decodeURIComponent(), just do new URLSearchParams(window.location.search) in the browser or new URLSearchParams(url.split("?")[1]) in Node.js. It handles encoding/decoding, repeated keys (getAll()), and building: new URLSearchParams({a:1,b:2}).toString() gives "a=1&b=2". This is what browsers use internally - you should use it too.',
  },
  {
    type: 'complete',
    title: 'Lesson Complete! 🎉',
    text: 'Exceptional - you\'ve mastered JavaScript Strings & Text Processing at full depth!\n\n✅ String fundamentals - immutable UTF-16 primitives; auto-boxing; length = code units not code points; spread for Unicode-safe char access\n✅ Template literals - ${expr} interpolation; multi-line; tagged templates; SQL injection prevention; String.raw\n✅ Inspection - length, charAt, .at(-n), charCodeAt, codePointAt; indexOf/lastIndexOf; includes; startsWith/endsWith; search(regex)\n✅ Extraction - slice (negative indices); substring (no negatives, swaps); substr (deprecated); split with separator/regex/limit\n✅ Case, padding, trimming - toUpperCase/Lower; toLocaleUpperCase (Turkish "İ"); trim/trimStart/trimEnd; padStart/padEnd; repeat(n)\n✅ Replacing - replace (first only); replaceAll (all, ES2021); regex with /g; replacer function (match, groups) => newStr\n✅ Unicode normalization - NFC/NFD/NFKC/NFKD; "é" as 1 or 2 code points; normalize() makes them equal\n✅ Regex fundamentals - literal vs constructor; flags (g,i,m,s,u,d); character classes; quantifiers; anchors; groups; lookahead/lookbehind\n✅ Regex methods - test() for boolean; match() with/without /g; matchAll() all matches + groups (ES2020); exec() stateful\n✅ String comparison - code unit order surprises; localeCompare(); Intl.Collator for performance; Intl.Segmenter for word splitting\n✅ Conversion - toString(base) for binary/hex; toFixed/toPrecision; Number/parseInt/parseFloat; JSON.stringify/parse; toJSON()\n✅ URL/base64 encoding - encodeURIComponent vs encodeURI; decodeURIComponent; btoa/atob\n✅ Intl API - NumberFormat (currency/percent/compact); DateTimeFormat; RelativeTimeFormat; ListFormat; PluralRules; Segmenter\n✅ Performance - += in loop = O(n²); push+join = O(n); [...str] for Unicode-safe reverse/char access\n✅ Algorithms - reverse, palindrome, char frequency, anagram, longest common prefix\n✅ Parsing patterns - CSV; URLSearchParams; camelCase↔kebab; mini template engine; email masking; excerpt with ellipsis',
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
              {selected || '         '}
            </span>
          </span>
        );
      })}
    </div>
  );
}

export default function JSStringsLessonPage() {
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

  const accentColor  = '#eab308';
  const accentDark   = '#a16207';
  const accentLight  = '#fefce8';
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
              background: selected && !feedback
                ? `linear-gradient(135deg,${accentColor},${accentDark})`
                : '#e2e8f0',
              color: selected && !feedback ? '#1a1a1a' : '#94a3b8',
              border: 'none', borderRadius: 14,
              fontWeight: 800, fontSize: '1rem',
              cursor: selected && !feedback ? 'pointer' : 'default',
              boxShadow: selected && !feedback
                ? `0 4px 0 #78350f,0 6px 20px rgba(234,179,8,0.35)`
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
