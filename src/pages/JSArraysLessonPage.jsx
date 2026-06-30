import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

const MAX_HEARTS = 5;

const SLIDES = [
  {
    type: 'theory',
    title: 'What Is an Array? Memory and Structure 📋',
    text: 'An array is an ordered, indexed collection of values. In JavaScript, arrays are objects - but special objects with integer keys, a length property, and a rich built-in prototype.\n\nCreating arrays:\n  const empty   = [];                         // empty array\n  const nums    = [1, 2, 3, 4, 5];           // number array\n  const mixed   = [1, "hello", true, null];  // mixed types allowed\n  const nested  = [[1, 2], [3, 4], [5, 6]]; // array of arrays\n  const fromNew = new Array(3);              // [empty × 3] - 3 slots, no values!\n  const fromNew2 = new Array(1, 2, 3);       // [1, 2, 3]\n  const fromOf  = Array.of(7);               // [7] (not 7 empty slots!)\n  const fromFrom = Array.from("hello");      // ["h","e","l","l","o"]\n\nHow JavaScript arrays work under the hood:\n  Arrays are objects with integer-like keys:\n  const arr = ["a", "b", "c"];\n  // Internally: { "0": "a", "1": "b", "2": "c", length: 3 }\n  arr[0]      // "a" - property lookup by key "0"\n  arr.length  // 3 - special property maintained automatically\n  typeof arr  // "object" - arrays ARE objects\n  Array.isArray(arr)  // true - correct array check\n\nIndexing - zero-based:\n  const fruits = ["apple", "banana", "cherry"];\n  fruits[0]   // "apple"   - first element\n  fruits[2]   // "cherry"  - last element (length - 1)\n  fruits[3]   // undefined - no error, just undefined\n  fruits[-1]  // undefined - negative index not supported (use .at(-1))\n\nModern: .at() for negative indexing (ES2022):\n  fruits.at(0)   // "apple"  - same as [0]\n  fruits.at(-1)  // "cherry" - last element\n  fruits.at(-2)  // "banana" - second from last\n  // .at() is the clean way to access from the end\n\nLength property:\n  const arr = [1, 2, 3];\n  arr.length;     // 3\n  arr.length = 2; // TRUNCATES: arr is now [1, 2]!\n  arr.length = 5; // EXPANDS with empty slots: [1, 2, empty × 3]\n  arr[10] = "hi"; // arr.length becomes 11 - sparse array!',
    bullets: [
      '📋 Array: ordered, indexed collection - zero-based integer keys, auto-managed length',
      '🔍 typeof arr === "object" - use Array.isArray(arr) to correctly detect arrays',
      '📌 .at(-1): last element; .at(-2): second-to-last - cleaner than arr[arr.length-1]',
      '⚠️  arr.length = n: truncates if n < current length - destructive! Avoid setting length directly',
    ],
    tip: 'JavaScript arrays are NOT fixed-size like arrays in Java or C. They are dynamic - they grow and shrink automatically. They can hold mixed types, have non-contiguous indices (sparse arrays), and are actually objects under the hood. The "integer key" mechanism means arr[1.0] === arr[1] (both are property "1"). This flexibility comes at a small performance cost versus typed arrays (Int32Array, Float64Array), which are fixed-type and contiguous in memory. For performance-critical numeric operations, consider TypedArrays.',
  },
  {
    type: 'theory',
    title: 'Adding and Removing Elements - Mutation Methods 🔧',
    text: 'These methods MUTATE the original array - they change it in place and return a related value (the new length or the removed element).\n\npush() - add to end:\n  const arr = [1, 2, 3];\n  arr.push(4);      // returns 4 (new length), arr is [1,2,3,4]\n  arr.push(5, 6);   // add multiple: arr is [1,2,3,4,5,6]\n\npop() - remove from end:\n  arr.pop();        // returns 6 (removed element), arr is [1,2,3,4,5]\n\nunshift() - add to beginning:\n  arr.unshift(0);   // returns 6 (new length), arr is [0,1,2,3,4,5]\n  arr.unshift(-2, -1); // add multiple to front\n\nshift() - remove from beginning:\n  arr.shift();      // returns -2 (removed element)\n  // O(n) - all remaining elements must shift indices!\n\nsplice() - add/remove/replace at any position:\n  // splice(startIndex, deleteCount, ...itemsToInsert)\n  const arr = ["a","b","c","d","e"];\n\n  arr.splice(2, 1);          // remove 1 at index 2 → ["a","b","d","e"]\n                             // returns ["c"] (removed elements)\n  arr.splice(1, 2);          // remove 2 starting at index 1 → ["a","e"]\n  arr.splice(1, 0, "x","y"); // insert at 1, delete 0 → ["a","x","y","e"]\n  arr.splice(2, 1, "Z");     // replace at 2 → ["a","x","Z","e"]\n\n  // Remove all from index onward:\n  arr.splice(2);             // removes everything from index 2\n\n  // Common pattern - remove by index:\n  const idx = arr.indexOf("Z");\n  if (idx !== -1) arr.splice(idx, 1);  // remove element "Z"\n\nPerformance notes:\n  push/pop:      O(1) - efficient, operate at end\n  shift/unshift: O(n) - all elements must re-index, avoid in tight loops\n  splice:        O(n) - elements after the cut point must shift',
    bullets: [
      '📥 push(...items): add to end → O(1); pop(): remove from end → O(1)',
      '📤 unshift(...items): add to front → O(n); shift(): remove from front → O(n)',
      '✂️  splice(idx, count, ...inserts): swiss-army knife - remove, insert, or replace at any position',
      '⚡ push/pop are fast; shift/unshift are slow (re-index entire array) - prefer push/pop',
    ],
    tip: 'splice() is the most powerful mutation method but also the most confusing. The signature splice(start, deleteCount, ...items) has three distinct uses: (1) Delete: arr.splice(2, 1) - remove 1 element at index 2. (2) Insert: arr.splice(2, 0, "x") - insert "x" at index 2, delete nothing. (3) Replace: arr.splice(2, 1, "x") - remove 1 at index 2, insert "x" in its place. The return value is always an array of removed elements - even if empty. Remember: splice MUTATES. If you need a non-mutating version, use slice() + spread instead.',
  },
  {
    type: 'theory',
    title: 'Reading and Searching - Non-Mutating Methods 🔍',
    text: 'These methods READ the array without modifying it. They are safe to call without worrying about side effects.\n\nslice() - extract a sub-array:\n  const arr = ["a","b","c","d","e"];\n  arr.slice(1, 3)   // ["b","c"] - from index 1 UP TO (not including) 3\n  arr.slice(2)      // ["c","d","e"] - from index 2 to end\n  arr.slice(-2)     // ["d","e"] - last 2 elements\n  arr.slice()       // ["a","b","c","d","e"] - shallow copy of entire array\n  // Original arr is UNCHANGED\n\nindexOf() and lastIndexOf():\n  const arr = [10, 20, 30, 20, 10];\n  arr.indexOf(20)       // 1 - first occurrence\n  arr.lastIndexOf(20)   // 3 - last occurrence\n  arr.indexOf(99)       // -1 - not found\n  arr.indexOf(NaN)      // -1 - uses ===, NaN !== NaN!\n\nincludes():\n  arr.includes(20)      // true\n  arr.includes(99)      // false\n  [NaN].includes(NaN)   // true - handles NaN correctly (unlike indexOf)\n  arr.includes(20, 2)   // true - search starting from index 2\n\nfind() and findIndex():\n  const users = [{id:1,name:"Alice"},{id:2,name:"Bob"},{id:3,name:"Carol"}];\n  users.find(u => u.id === 2)          // { id:2, name:"Bob" }\n  users.find(u => u.id === 99)         // undefined\n  users.findIndex(u => u.name === "Carol") // 2\n  users.findIndex(u => u.name === "Dave")  // -1\n\nfindLast() and findLastIndex() (ES2023):\n  [1,2,3,2,1].findLast(n => n === 2)       // 2 (value of last match)\n  [1,2,3,2,1].findLastIndex(n => n === 2)  // 3 (index of last match)\n\nsome() and every():\n  [1,2,3,4].some(n => n > 3)    // true  (4 > 3)\n  [1,2,3,4].every(n => n > 0)   // true  (all positive)\n  [1,2,3,4].every(n => n > 2)   // false (1 and 2 fail)\n  [].every(n => n > 100)         // true  (vacuously true!)\n\njoin():\n  ["a","b","c"].join()        // "a,b,c" - default separator comma\n  ["a","b","c"].join("-")     // "a-b-c"\n  ["a","b","c"].join("")      // "abc"\n  [1,2,3].join(" + ")         // "1 + 2 + 3"',
    bullets: [
      '✂️  slice(start, end): returns new sub-array - end is exclusive, negative indices work',
      '🔢 indexOf/lastIndexOf: returns index or -1; uses ===, CANNOT find NaN',
      '✅ includes(): cleaner boolean check; DOES handle NaN correctly',
      '🎯 find/findIndex: first matching element/index by predicate; findLast searches from end',
    ],
    tip: 'slice() vs splice() is a classic JavaScript confusion. Remember: sLIce = non-mutating (L for Leave alone), sPLice = mutating (PL for PLuck out). slice() always returns a new array and never changes the original. The slice() trick for shallow copying - arr.slice() - was the pre-spread way to copy arrays; today [...arr] is more common and idiomatic. Both produce shallow copies: nested objects/arrays inside are still shared references, not deep copies.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'Array.__________(value) returns true if the value exists in the array, and correctly handles NaN - unlike indexOf() which uses strict equality and can never find NaN.',
    codeParts: ['const scores = [95, 87, NaN, 72, 100];\n\n// indexOf uses === - NaN !== NaN, so it fails for NaN:\nconsole.log(scores.indexOf(NaN));      // -1  ← NaN not found!\nconsole.log(scores.indexOf(87));       // 1   ← works for normal values\n\n// includes uses SameValueZero - correctly handles NaN:\nconsole.log(scores.', '(NaN));     // true  ← NaN found correctly!\nconsole.log(scores.', '(87));      // true\nconsole.log(scores.', '(999));     // false\n\n// includes with fromIndex - search starting at index:\nconsole.log(scores.includes(87, 2));   // false - searching from index 2 onward'],
    answer: 'includes',
    tiles: ['includes', 'contains', 'has', 'indexOf'],
  },
  {
    type: 'theory',
    title: 'Transforming Arrays - map, filter, reduce 🔄',
    text: 'These three methods are the core of functional array programming. They always return new arrays (or a value) without mutating the original.\n\nmap() - transform every element:\n  const nums = [1, 2, 3, 4, 5];\n  nums.map(n => n * 2)           // [2, 4, 6, 8, 10]\n  nums.map(n => n ** 2)          // [1, 4, 9, 16, 25]\n  nums.map(String)               // ["1","2","3","4","5"]\n  nums.map((n, i) => n + i)      // [1, 3, 5, 7, 9] - n + index\n\n  // Objects:\n  const users = [{id:1,name:"Alice"},{id:2,name:"Bob"}];\n  users.map(u => u.name)                    // ["Alice","Bob"]\n  users.map(u => ({ ...u, active: true }))  // add active:true to each\n\nfilter() - keep elements where predicate is truthy:\n  nums.filter(n => n > 3)               // [4, 5]\n  nums.filter(n => n % 2 === 0)         // [2, 4]\n  users.filter(u => u.id > 1)           // [{id:2,name:"Bob"}]\n  [0,1,"",2,null,3].filter(Boolean)     // [1, 2, 3] - removes all falsy\n\nreduce() - accumulate to a single value:\n  // reduce(callback, initialValue)\n  // callback: (accumulator, currentValue, index, array) => newAccumulator\n\n  nums.reduce((acc, n) => acc + n, 0)   // 15 - sum\n  nums.reduce((acc, n) => acc * n, 1)   // 120 - product\n  nums.reduce((a, b) => Math.max(a,b))  // 5 - max (no initial value needed)\n\n  // Group by:\n  const words = ["cat","car","bar","bat","cab"];\n  words.reduce((groups, word) => {\n      const key = word[0];              // first letter\n      (groups[key] ??= []).push(word);  // ??= creates array if missing\n      return groups;\n  }, {});\n  // { c: ["cat","car","cab"], b: ["bar","bat"] }\n\n  // Build lookup object:\n  users.reduce((map, u) => ({ ...map, [u.id]: u }), {});\n  // { 1: {id:1,name:"Alice"}, 2: {id:2,name:"Bob"} }\n\n  // ALWAYS provide initialValue:\n  [].reduce((a,b) => a+b)      // TypeError - empty array, no initial\n  [].reduce((a,b) => a+b, 0)  // 0 - safe',
    bullets: [
      '🔄 map(): new array, same length, each element transformed - never for side effects',
      '🔍 filter(): new array, same or fewer elements, keeps truthy predicate elements',
      '🧮 reduce(cb, init): single accumulated value - most powerful, covers sum/group/lookup',
      '⚠️  Always provide reduce initialValue - omitting it throws on empty arrays',
    ],
    tip: 'The power trio - map + filter + reduce - can replace nearly any imperative loop. The mental model: filter SELECTS (which items?), map TRANSFORMS (change each item), reduce AGGREGATES (combine all items into one thing). Chaining them is idiomatic: users.filter(u => u.active).map(u => u.name).sort(). Each method returns a new array, so they chain naturally. The one performance concern: each step creates a new intermediate array. For large datasets (10,000+ items), a single reduce pass can do filter + map in one pass.',
  },
  {
    type: 'theory',
    title: 'Sorting and Reversing 🔃',
    text: 'sort() and reverse() MUTATE the original array. Sorting in JavaScript has important default behavior that trips up many developers.\n\nreverse() - reverse in place:\n  const arr = [1, 2, 3, 4, 5];\n  arr.reverse();   // [5, 4, 3, 2, 1] - arr is now reversed!\n  // MUTATES the original\n\n  // Non-mutating reverse (ES2023):\n  const reversed = arr.toReversed();  // new array, arr unchanged\n\nsort() - sort in place:\n  // DEFAULT: converts to strings and sorts lexicographically!\n  [10, 9, 2, 1, 100].sort()   // [1, 10, 100, 2, 9] - WRONG for numbers!\n  // "10" < "2" alphabetically because "1" < "2"\n\n  // Correct numeric sort with comparator:\n  [10, 9, 2, 1, 100].sort((a, b) => a - b)   // [1, 2, 9, 10, 100] ascending\n  [10, 9, 2, 1, 100].sort((a, b) => b - a)   // [100, 10, 9, 2, 1] descending\n\n  // How the comparator works:\n  // Return negative → a comes before b\n  // Return positive → b comes before a\n  // Return 0        → order unchanged (stable sort guaranteed in ES2019+)\n\nSorting strings:\n  ["banana","apple","cherry"].sort()  // ["apple","banana","cherry"] - works!\n  // String default sort IS correct for strings\n\n  // Case-insensitive sort:\n  ["Banana","apple","Cherry"]\n      .sort((a, b) => a.toLowerCase().localeCompare(b.toLowerCase()));\n\n  // localeCompare for international text:\n  ["ü","a","ö","b"].sort((a, b) => a.localeCompare(b));  // ["a","b","ö","ü"]\n\nSorting objects:\n  const users = [{name:"Carol",age:30},{name:"Alice",age:25},{name:"Bob",age:35}];\n  users.sort((a, b) => a.age - b.age);          // by age ascending\n  users.sort((a, b) => a.name.localeCompare(b.name));  // by name A-Z\n\nNon-mutating sort (ES2023):\n  const sorted = arr.toSorted((a, b) => a - b);  // new array, arr unchanged\n\nStability:\n  // ES2019+: Array.prototype.sort is guaranteed stable\n  // Same-key items maintain their original relative order\n  users.sort((a,b) => a.dept.localeCompare(b.dept));  // stable: order within dept preserved',
    bullets: [
      '⚠️  Default sort(): converts to STRING - [10,9,2].sort() gives [1,10,2] not [1,2,9,10]!',
      '🔢 Numeric sort: .sort((a,b) => a-b) ascending; .sort((a,b) => b-a) descending',
      '🌍 localeCompare(): correct string/international sorting - handles accents, case, locale',
      '✅ toSorted/toReversed (ES2023): non-mutating versions - return new arrays',
    ],
    tip: 'The default sort-as-string behavior is JavaScript\'s most surprising gotcha for developers coming from other languages. The rule: ALWAYS pass a comparator to sort() when sorting numbers or objects. Only skip the comparator for plain string arrays where ASCII ordering is acceptable. The comparator contract: return negative if a should come first, positive if b should come first, zero if order doesn\'t matter. The shorthand (a,b) => a-b works perfectly for numbers because subtraction naturally returns negative, positive, or zero.',
  },
  {
    type: 'theory',
    title: 'Flattening, Combining, and Copying 🔗',
    text: 'Methods for combining arrays, copying them, and working with nested array structures.\n\nconcat() - merge arrays:\n  const a = [1, 2], b = [3, 4], c = [5, 6];\n  a.concat(b)          // [1, 2, 3, 4] - new array, a unchanged\n  a.concat(b, c)       // [1, 2, 3, 4, 5, 6]\n  a.concat([3,4], 5)   // [1, 2, 3, 4, 5] - flattens one level of arrays\n\n  // Modern equivalent with spread:\n  [...a, ...b, ...c]   // [1, 2, 3, 4, 5, 6] - same result, often preferred\n\nspread operator for copying:\n  const original = [1, 2, 3];\n  const copy = [...original];    // shallow copy\n  copy.push(4);\n  // copy: [1,2,3,4], original: [1,2,3] - independent\n\n  // Merge + add:\n  const merged = [...a, ...b, 99];  // [1,2,3,4,99]\n\nflat() - flatten nested arrays:\n  [1,[2,3],[4,[5,6]]].flat()         // [1,2,3,4,[5,6]] - 1 level default\n  [1,[2,3],[4,[5,6]]].flat(2)        // [1,2,3,4,5,6]   - 2 levels\n  [1,[2,[3,[4]]]].flat(Infinity)     // [1,2,3,4]        - all levels\n\nflatMap() - map then flatten one level:\n  const sentences = ["Hello World", "Foo Bar"];\n  sentences.flatMap(s => s.split(" "))  // ["Hello","World","Foo","Bar"]\n  // Equivalent to .map(...).flat(1) but more efficient\n\n  // Filter and transform in one step:\n  [1,2,3,4,5].flatMap(n => n % 2 === 0 ? [n, n*2] : [])\n  // [2, 4, 4, 8] - evens and their doubles; odds excluded (empty array)\n\nArray.from() - create from iterables:\n  Array.from("abc")                       // ["a","b","c"]\n  Array.from({length:5}, (_,i) => i)      // [0,1,2,3,4]\n  Array.from({length:5}, (_,i) => i*i)    // [0,1,4,9,16]\n  Array.from(new Set([1,2,2,3]))           // [1,2,3]\n  Array.from(new Map([[1,"a"],[2,"b"]]))   // [[1,"a"],[2,"b"]]\n\nShallow vs deep copy:\n  // Shallow copy - top-level values are copied, nested objects are SHARED:\n  const a = [{x:1},{x:2}];\n  const b = [...a];\n  b[0].x = 99;   // a[0].x is ALSO 99 - same object reference!\n\n  // Deep copy (ES2022):\n  const c = structuredClone(a);\n  c[0].x = 99;   // a[0].x is still 1 - fully independent',
    bullets: [
      '🔗 concat/spread: merge arrays - [...a,...b] is the modern idiomatic form',
      '🏗️  flat(n): flatten n levels; flat(Infinity) flattens all nesting',
      '🔀 flatMap(): map + flatten 1 level in one efficient pass',
      '🎯 structuredClone(): true deep copy (ES2022) - nested objects are fully independent',
    ],
    tip: 'The shallow copy problem bites developers constantly. When you spread an array of objects ([...arr]), the array structure is new but the OBJECTS inside are the same references. Mutating a nested object affects both copies. For a true deep copy, structuredClone() (ES2022) is the modern built-in solution - it handles objects, arrays, dates, maps, sets, and more. Before ES2022, the common workaround was JSON.parse(JSON.stringify(obj)) which only works for JSON-serializable data (no functions, undefined, Date objects lose their type, circular refs throw).',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'The spread operator __________ an array into individual elements. It can copy an array, merge arrays, or pass array items as function arguments.',
    codeParts: ['const a = [1, 2, 3];\nconst b = [4, 5, 6];\n\n// Merge two arrays into a new one:\nconst merged = [', 'a, ...b];\nconsole.log(merged);  // [1, 2, 3, 4, 5, 6]\n\n// Shallow copy:\nconst copy = [...a];\ncopy.push(99);\nconsole.log(a);     // [1, 2, 3]  - original unchanged\nconsole.log(copy);  // [1, 2, 3, 99]\n\n// Pass array as function arguments:\nconst nums = [3, 1, 4, 1, 5, 9];\nconsole.log(Math.max(...nums));  // 9\n// Without spread: Math.max(3, 1, 4, 1, 5, 9)'],
    answer: '...',
    tiles: ['...', '..', '**', '->'],
  },
  {
    type: 'theory',
    title: 'Filling, Copying Within, and Array.of 🎨',
    text: 'Less commonly used but important methods for initializing and manipulating array data in place.\n\nfill() - fill all or part of an array with a value:\n  [1, 2, 3, 4, 5].fill(0)         // [0, 0, 0, 0, 0]\n  [1, 2, 3, 4, 5].fill(0, 2)      // [1, 2, 0, 0, 0] - from index 2\n  [1, 2, 3, 4, 5].fill(0, 1, 3)   // [1, 0, 0, 4, 5] - indices 1-2\n  new Array(5).fill(0)             // [0, 0, 0, 0, 0]\n\n  // GOTCHA: fill with an object fills ALL slots with the SAME reference!\n  new Array(3).fill({})            // [{},{},{}] - all the SAME object!\n  new Array(3).fill({}).map(() => ({}))  // separate objects - correct\n  Array.from({length: 3}, () => ({}))   // separate objects - better\n\ncopyWithin() - copy a portion of array onto another part:\n  // copyWithin(target, start, end)\n  [1,2,3,4,5].copyWithin(0, 3)     // [4, 5, 3, 4, 5] - copies [3]-[4] to [0]-[1]\n  [1,2,3,4,5].copyWithin(1, 3)     // [1, 4, 5, 4, 5]\n  [1,2,3,4,5].copyWithin(0, 2, 4)  // [3, 4, 3, 4, 5]\n  // Used in typed arrays for performance (avoids creating new arrays)\n\nArray.of() vs new Array():\n  Array.of(7)       // [7]           - single element array\n  new Array(7)      // [empty × 7]  - 7 empty SLOTS, not [7]!\n  Array.of(1,2,3)   // [1, 2, 3]\n  new Array(1,2,3)  // [1, 2, 3]    - same when multiple args\n  // Array.of() is consistent: always wraps arguments in an array\n\nEntries, keys, values - iterators:\n  const arr = ["a", "b", "c"];\n\n  [...arr.keys()]    // [0, 1, 2] - index iterator\n  [...arr.values()]  // ["a","b","c"] - value iterator (same as for...of)\n  [...arr.entries()] // [[0,"a"],[1,"b"],[2,"c"]] - [index, value] pairs\n\n  // entries() is useful when you need both index and value:\n  for (const [i, val] of arr.entries()) {\n      console.log(i, val);  // 0 "a", 1 "b", 2 "c"\n  }',
    bullets: [
      '🎨 fill(val, start, end): fills slots with a value - fill({}) gives SAME object reference!',
      '📋 Array.of(7) → [7]; new Array(7) → 7 empty slots - critical difference!',
      '🗝️  entries(): [index, value] pairs iterator - perfect for for...of with index',
      '🔑 keys() / values(): index-only or value-only iterators',
    ],
    tip: 'The new Array(5).fill({}) trap is subtle and common. When you fill with a reference type (object or array), every slot points to the SAME object in memory. Mutating one mutates all: const grid = new Array(3).fill({}); grid[0].x = 1; - now grid[1].x and grid[2].x are ALSO 1. The fix: Array.from({length: 3}, () => ({})) - the arrow function runs separately for each slot, creating independent objects. For a 2D matrix: Array.from({length: rows}, () => new Array(cols).fill(0)) - each row is an independent array.',
  },
  {
    type: 'theory',
    title: 'Destructuring Arrays - Unpacking Values 📦',
    text: 'Array destructuring lets you unpack values from arrays into named variables in a single, readable statement.\n\nBasic destructuring:\n  const [a, b, c] = [1, 2, 3];\n  // a = 1, b = 2, c = 3\n\n  const coords = [40.7128, -74.0060];\n  const [lat, lng] = coords;\n  // lat = 40.7128, lng = -74.0060\n\nSkipping elements:\n  const [first, , third] = [1, 2, 3];  // skip index 1\n  // first = 1, third = 3\n\n  const [,, z] = [10, 20, 30];  // skip first two\n  // z = 30\n\nDefault values:\n  const [x = 0, y = 0, z = 0] = [1, 2];\n  // x = 1, y = 2, z = 0 (default used)\n\nRest element:\n  const [head, ...tail] = [1, 2, 3, 4, 5];\n  // head = 1, tail = [2, 3, 4, 5]\n\n  const [first, second, ...rest] = [10, 20, 30, 40, 50];\n  // first = 10, second = 20, rest = [30, 40, 50]\n\nSwap variables:\n  let a = 1, b = 2;\n  [a, b] = [b, a];  // swap!\n  // a = 2, b = 1\n\nNested destructuring:\n  const [[x1, y1], [x2, y2]] = [[0, 0], [10, 5]];\n  // x1=0, y1=0, x2=10, y2=5\n\nFunction return value unpacking:\n  function minMax(arr) {\n      return [Math.min(...arr), Math.max(...arr)];\n  }\n  const [min, max] = minMax([3, 1, 4, 1, 5, 9]);\n  // min = 1, max = 9\n\nWith for...of:\n  const points = [[1,2],[3,4],[5,6]];\n  for (const [x, y] of points) {\n      console.log(`x=${x}, y=${y}`);\n  }',
    bullets: [
      '📦 const [a, b] = arr: unpack by position - cleaner than arr[0], arr[1]',
      '⏭️  Skip: const [a, , c] = arr - empty slot skips an index',
      '🔄 Swap: [a, b] = [b, a] - idiomatic variable swap, no temp variable needed',
      '🔗 Rest: const [head, ...tail] - head is first, tail is all remaining as array',
    ],
    tip: 'Destructuring really shines when a function returns multiple values as an array. In Python and other languages you "unpack" tuples; in JavaScript you destructure arrays: const [status, data, error] = await fetchSomething(). React\'s useState is the most famous example: const [count, setCount] = useState(0) - destructuring a two-element array. The convention [value, setter] was chosen deliberately because array destructuring lets you name the variables anything, unlike object destructuring which is bound to property names.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'Array destructuring with a __________ element collects all remaining array items into a new array. It must be the last element in the destructuring pattern.',
    codeParts: ['// Rest element: collects remaining items\nconst [first, second, ...', 'Items] = [10, 20, 30, 40, 50];\nconsole.log(first);       // 10\nconsole.log(second);      // 20\nconsole.log(restItems);   // [30, 40, 50]\n\n// Common pattern: head and tail of a list\nconst [head, ...tail] = ["alpha", "beta", "gamma", "delta"];\nconsole.log(head);  // "alpha"\nconsole.log(tail);  // ["beta", "gamma", "delta"]\n\n// Note: rest must be LAST in the pattern:\n// const [...all, last] = [1,2,3];  ← SyntaxError!\nconst [first2, ...middle, last] = [1,2,3,4,5];  // ← SyntaxError too!'],
    answer: 'rest',
    tiles: ['rest', 'spread', 'last', 'tail'],
  },
  {
    type: 'theory',
    title: 'Typed Arrays - High-Performance Numeric Data ⚡',
    text: 'Typed arrays are fixed-type, fixed-size arrays for binary data. They are used when performance matters: WebGL, audio processing, networking, file I/O.\n\nThe problem with regular arrays:\n  Regular arrays are dynamic, mixed-type, and stored as hash maps of properties.\n  For millions of numbers, this is slow and memory-inefficient.\n  Typed arrays store raw binary data in contiguous memory - like C arrays.\n\nTyped array types:\n  Int8Array    // -128 to 127\n  Uint8Array   // 0 to 255\n  Uint8ClampedArray // 0 to 255, clamps (not wraps) - used in Canvas API\n  Int16Array   // -32768 to 32767\n  Uint16Array  // 0 to 65535\n  Int32Array   // -2^31 to 2^31-1\n  Uint32Array  // 0 to 2^32-1\n  Float32Array // 32-bit floating point\n  Float64Array // 64-bit floating point (same as JS number)\n  BigInt64Array\n  BigUint64Array\n\nCreating typed arrays:\n  const bytes  = new Uint8Array(4);         // [0, 0, 0, 0]\n  const floats = new Float32Array([1.5, 2.5, 3.5]);\n  const shared = new Int32Array(buffer, byteOffset, length); // from ArrayBuffer\n\nArrayBuffer - raw memory:\n  const buffer = new ArrayBuffer(16);  // 16 bytes of raw memory\n  const view32 = new Int32Array(buffer);   // 4 × 32-bit integers\n  const view8  = new Uint8Array(buffer);   // 16 × 8-bit bytes\n  // Multiple views into the SAME memory - like C union\n\nDataView - flexible reading:\n  const dv = new DataView(buffer);\n  dv.setInt32(0, 42, true);   // write 32-bit int at byte 0, little-endian\n  dv.getInt32(0, true);       // read it back: 42\n  dv.getUint8(0);             // read single byte\n\nWhen to use:\n  • WebGL - vertex buffers, pixel data\n  • Web Audio API - audio samples\n  • File reading - FileReader returns ArrayBuffer\n  • WebSockets - binary protocol data\n  • Canvas - pixel manipulation via ImageData\n  • WASM - memory shared with WebAssembly',
    bullets: [
      '⚡ Typed arrays: fixed-type, contiguous memory - 10-100× faster than regular arrays for numerics',
      '🔢 Choose type by data: Uint8Array for bytes, Float32 for GPU vertices, Float64 for math',
      '🧠 ArrayBuffer: raw memory block; typed arrays and DataView are views into it',
      '🎮 Use cases: WebGL, Canvas, Web Audio, WASM, binary network protocols',
    ],
    tip: 'Most JavaScript developers never need to use typed arrays directly - they\'re used behind the scenes by WebGL libraries (Three.js), audio libraries, and file parsers. However, understanding ArrayBuffer and typed arrays is essential if you work with: Canvas pixel manipulation (ImageData.data is a Uint8ClampedArray), reading binary files with FileReader, implementing binary network protocols, or integrating with WebAssembly. The performance difference is dramatic: iterating Float64Array of 1 million numbers vs a regular JS array can be 10× faster.',
  },
  {
    type: 'theory',
    title: 'Sparse Arrays and Holes 🕳️',
    text: 'A sparse array has "holes" - missing indices. Understanding holes prevents subtle bugs.\n\nCreating sparse arrays:\n  const sparse = [1, , , 4];     // [1, empty, empty, 4]\n  sparse.length;   // 4\n  sparse[1];       // undefined - but the slot is EMPTY, not undefined!\n  1 in sparse;     // false - hole: property "1" does not exist\n  0 in sparse;     // true - 0 exists\n\n  const a = new Array(5);  // [empty × 5] - all holes\n  const b = [];\n  b[10] = "hi";    // [empty × 10, "hi"] - b.length is 11\n\nHoles vs undefined:\n  const holey = [1, , 3];\n  const withUndefined = [1, undefined, 3];\n\n  holey.length;           // 3\n  withUndefined.length;   // 3\n\n  1 in holey;             // false - no property "1"\n  1 in withUndefined;     // true - property "1" exists, value is undefined\n\nHow methods treat holes - inconsistent!:\n  const a = [1, , 3, , 5];\n\n  a.forEach(x => console.log(x));   // 1, 3, 5 - SKIPS holes\n  a.map(x => x * 2);                // [2, empty, 6, empty, 10] - preserves holes\n  a.filter(x => x > 0);             // [1, 3, 5] - skips holes\n  a.join("-");                       // "1--3--5" - empty string for holes\n  [...a];                            // [1, undefined, 3, undefined, 5] - fills holes with undefined\n  Array.from(a);                     // [1, undefined, 3, undefined, 5]\n\nAvoid sparse arrays:\n  // Use explicit undefined instead:\n  const clean = [1, undefined, 3, undefined, 5]; // predictable\n\n  // Prevent accidental sparse arrays:\n  const arr = new Array(3);     // [empty × 3] - avoid!\n  const arr = new Array(3).fill(undefined);  // [undefined, undefined, undefined] - predictable\n  const arr = Array.from({length: 3});       // [undefined, undefined, undefined]',
    bullets: [
      '🕳️  Hole vs undefined: hole = property missing; undefined = property exists with value undefined',
      '🔍 1 in arr: true if index 1 exists (even if undefined); false for holes',
      '⚠️  Inconsistent: forEach/filter skip holes; map preserves them; spread fills with undefined',
      '✅ Best practice: always use Array.from({length:n}) or .fill() - never create sparse arrays',
    ],
    tip: 'Sparse arrays are one of JavaScript\'s most confusing edge cases because different array methods treat holes differently. forEach and filter silently skip them (so your callback never runs for those indices), map preserves the holes, and spread converts them to undefined. The inconsistency is historical - different methods were added at different times with different hole-handling decisions. The practical takeaway: never intentionally create sparse arrays. If you need placeholders, use explicit undefined or null values.',
  },
  {
    type: 'theory',
    title: 'Array Patterns - Practical Recipes 🍳',
    text: 'Common real-world array manipulation patterns used in production JavaScript.\n\nDeduplicate:\n  const unique = [...new Set([1,2,2,3,3,4])];   // [1,2,3,4]\n  // Object dedup by property:\n  const uniqueById = [...new Map(users.map(u => [u.id, u])).values()];\n\nFlatten and deduplicate:\n  const tags = [["js","css"],["css","html"],["js","html"]];\n  const allTags = [...new Set(tags.flat())];    // ["js","css","html"]\n\nChunk array into groups:\n  function chunk(arr, size) {\n      return Array.from({length: Math.ceil(arr.length/size)},\n          (_, i) => arr.slice(i*size, i*size+size)\n      );\n  }\n  chunk([1,2,3,4,5], 2)  // [[1,2],[3,4],[5]]\n\nZip two arrays together:\n  const names  = ["Alice","Bob","Carol"];\n  const scores = [95, 87, 92];\n  const zipped = names.map((name, i) => ({ name, score: scores[i] }));\n  // [{name:"Alice",score:95},{name:"Bob",score:87},{name:"Carol",score:92}]\n\nPartition into two groups:\n  function partition(arr, pred) {\n      return arr.reduce(([pass, fail], x) =>\n          pred(x) ? [[...pass, x], fail] : [pass, [...fail, x]],\n      [[], []]);\n  }\n  const [evens, odds] = partition([1,2,3,4,5,6], n => n%2===0);\n  // evens: [2,4,6], odds: [1,3,5]\n\nMoving average:\n  function movingAverage(arr, window) {\n      return arr.slice(window-1).map((_, i) => {\n          const slice = arr.slice(i, i+window);\n          return slice.reduce((a,b) => a+b) / window;\n      });\n  }\n  movingAverage([1,2,3,4,5,6], 3)  // [2, 3, 4, 5]\n\nGroup and count:\n  const votes = ["yes","no","yes","yes","no","abstain"];\n  const tally = votes.reduce((t, v) => ({ ...t, [v]: (t[v]??0)+1 }), {});\n  // { yes: 3, no: 2, abstain: 1 }\n\nFlatten object array into lookup:\n  const products = [{id:"p1",price:10},{id:"p2",price:20}];\n  const priceMap = Object.fromEntries(products.map(p => [p.id, p.price]));\n  // { p1: 10, p2: 20 }\n  priceMap["p1"];  // 10 - O(1) lookup',
    bullets: [
      '🔁 Dedup: [...new Set(arr)] - deduplicate primitives; Map for object dedup by key',
      '✂️  chunk(arr, n): Array.from({length}, fn) with slice - split into n-sized groups',
      '🔀 Partition: reduce into [pass, fail] - split array into two groups in one pass',
      '🗂️  Lookup: Object.fromEntries(arr.map(x => [x.key, x])) - O(1) property lookup',
    ],
    tip: 'The lookup table pattern (converting an array to an object/Map indexed by ID) is one of the highest-impact optimizations you can apply. If you have 10,000 products and do users.find(u => u.id === targetId) in a loop, that\'s O(n²) total. Build const byId = Object.fromEntries(products.map(p => [p.id, p])) once (O(n)), and every lookup is O(1). This is the foundation of normalized state in Redux and similar state management patterns: store arrays as {byId: {}, allIds: []} so lookups are always O(1).',
  },
  {
    type: 'theory',
    title: 'Array Performance - Choosing the Right Tool ⚡',
    text: 'Understanding the time complexity of array operations helps you write efficient code.\n\nTime complexity of built-in operations:\n  Access by index:     O(1)  - arr[i]\n  push / pop:          O(1)  - amortized (may trigger resize occasionally)\n  shift / unshift:     O(n)  - all elements must re-index\n  splice(mid, ...):    O(n)  - elements after cut point shift\n  indexOf / includes:  O(n)  - linear scan\n  sort():              O(n log n) - TimSort (V8)\n  slice():             O(n)  - copies elements\n  concat():            O(n)  - copies elements\n  map/filter/reduce:   O(n)  - visit each element once\n\nWhen to use alternatives:\n  // Array is bad as a queue (shift is O(n)):\n  const queue = [];\n  queue.push(item);   // O(1)\n  queue.shift();      // O(n) - BAD for large queues\n\n  // Use two-stack queue for O(1) amortized shift:\n  // Or a deque/linked list for heavy queue usage\n\n  // Repeated indexOf is O(n²) total:\n  // SLOW:\n  items.forEach(item => {\n      if (existing.indexOf(item) === -1) results.push(item);\n  });\n  // FAST - convert existing to Set first:\n  const existingSet = new Set(existing);  // O(n)\n  items.forEach(item => {\n      if (!existingSet.has(item)) results.push(item);  // O(1) per lookup\n  });\n\nMemory considerations:\n  // Array of objects with repeated keys wastes memory:\n  const arr = [{name:"Alice",dept:"Eng"},{name:"Bob",dept:"Eng"},...]\n  // Consider sharing repeated strings or using typed data\n\nV8 array optimization - hidden classes:\n  // V8 optimizes arrays that consistently hold the same type:\n  const fastNums  = [1, 2, 3, 4];        // Smi (Small Integer) array - fastest\n  const fastFloats = [1.5, 2.5, 3.5];    // Double array - fast\n  const slowMixed  = [1, "two", null];   // Dictionary mode - slower\n  // Don\'t mix types in performance-critical arrays',
    bullets: [
      '⚡ O(1): push/pop, index access - always prefer adding/removing at end',
      '🐌 O(n): shift/unshift, indexOf, splice at middle - avoid in tight loops',
      '🔄 Set/Map for lookups: O(1) has() vs O(n) indexOf - use when checking membership repeatedly',
      '🚀 V8: same-type arrays (all ints, all floats) get special JIT optimizations',
    ],
    tip: 'The biggest practical performance win in array-heavy code is replacing repeated indexOf/includes calls with a Set. If you\'re filtering an array against another array, the pattern arr.filter(x => !blocklist.includes(x)) is O(n²) - for each item in arr, it scans all of blocklist. Convert blocklist to a Set first: const blockSet = new Set(blocklist); arr.filter(x => !blockSet.has(x)) - now it\'s O(n). For 1,000 items, that\'s the difference between 1,000,000 operations and 1,000 operations.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'To deduplicate a primitive array in one line, wrap it in __________ which keeps only unique values, then spread back into an array.',
    codeParts: ['const tags = ["js", "css", "js", "html", "css", "ts", "js"];\n\n// Wrap in Set (keeps unique values), then spread back into array:\nconst uniqueTags = [...new ', '(tags)];\nconsole.log(uniqueTags);  // ["js", "css", "html", "ts"]\n\n// Set properties:\n// - Values are unique (duplicates ignored)\n// - Insertion order is preserved\n// - .has() lookup is O(1) vs indexOf O(n)\n\n// Also useful for O(1) membership testing:\nconst tagSet = new Set(tags);\ntagSet.has("js");   // true  - O(1)\ntagSet.has("py");   // false - O(1)\ntagSet.size;        // 4     - count of unique values'],
    answer: 'Set',
    tiles: ['Set', 'Map', 'WeakSet', 'Object'],
  },
  {
    type: 'theory',
    title: 'Working with 2D Arrays and Matrices 🔢',
    text: 'Two-dimensional arrays (arrays of arrays) represent grids, matrices, tables, and graphs. They appear in game boards, image data, spreadsheets, and graph adjacency matrices.\n\nCreating a 2D array:\n  // Method 1 - literal:\n  const grid = [\n      [1, 2, 3],\n      [4, 5, 6],\n      [7, 8, 9],\n  ];\n\n  // Method 2 - generate (each row independent!):\n  const rows = 3, cols = 4;\n  const matrix = Array.from({length: rows}, () => new Array(cols).fill(0));\n  // [[0,0,0,0],[0,0,0,0],[0,0,0,0]]\n\n  // WRONG - all rows are the SAME array reference:\n  const bad = new Array(rows).fill(new Array(cols).fill(0));\n  bad[0][0] = 99;  // ALL rows[0] become 99!\n\nAccessing elements:\n  grid[1][2]  // 6 - row 1, col 2\n  grid[0]     // [1, 2, 3] - entire first row\n\nTraversing:\n  // Row by row:\n  for (let r = 0; r < grid.length; r++) {\n      for (let c = 0; c < grid[r].length; c++) {\n          process(grid[r][c]);\n      }\n  }\n\n  // With for...of:\n  for (const row of grid) {\n      for (const cell of row) {\n          process(cell);\n      }\n  }\n\nTranspose a matrix (rows ↔ columns):\n  function transpose(matrix) {\n      return matrix[0].map((_, colIdx) =>\n          matrix.map(row => row[colIdx])\n      );\n  }\n  transpose([[1,2,3],[4,5,6]])  // [[1,4],[2,5],[3,6]]\n\nFlatten to 1D:\n  grid.flat()     // [1,2,3,4,5,6,7,8,9]\n\nMatrix multiplication:\n  function matMul(A, B) {\n      return A.map((rowA, i) =>\n          B[0].map((_, j) =>\n              rowA.reduce((sum, _, k) => sum + A[i][k] * B[k][j], 0)\n          )\n      );\n  }',
    bullets: [
      '🔢 grid[r][c]: row-major access - first index is row, second is column',
      '⚠️  new Array(n).fill([]) fills ALL rows with the SAME array - use Array.from() instead',
      '🔄 Transpose: matrix[0].map((_,col) => matrix.map(row => row[col]))',
      '🏗️  Correct init: Array.from({length:rows}, () => new Array(cols).fill(0))',
    ],
    tip: 'The 2D array initialization bug (fill with reference vs fill with new) is one of the most common array bugs when building game boards or grids. const board = new Array(8).fill(new Array(8).fill(null)) looks right but creates 8 rows pointing to the SAME underlying array. Setting board[0][3] also changes board[1][3] through board[7][3]. The fix: Array.from({length:8}, () => new Array(8).fill(null)). The lambda runs 8 separate times, creating 8 independent row arrays.',
  },
  {
    type: 'theory',
    title: 'Array Iteration with Generators and Custom Iterators 🌱',
    text: 'Arrays work seamlessly with the iterator protocol. You can create custom array-like sequences and infinite lazy iterators.\n\nArrays are iterable:\n  const arr = [10, 20, 30];\n  const iter = arr[Symbol.iterator]();\n  iter.next();  // { value: 10, done: false }\n  iter.next();  // { value: 20, done: false }\n  iter.next();  // { value: 30, done: false }\n  iter.next();  // { value: undefined, done: true }\n\nGenerator as lazy array:\n  function* range(from, to, step = 1) {\n      for (let i = from; i <= to; i += step) yield i;\n  }\n  [...range(0, 10, 2)]  // [0, 2, 4, 6, 8, 10]\n\nLazy transformations with generators:\n  function* map(iter, fn) {\n      for (const x of iter) yield fn(x);\n  }\n  function* filter(iter, pred) {\n      for (const x of iter) if (pred(x)) yield x;\n  }\n  function* take(iter, n) {\n      let count = 0;\n      for (const x of iter) {\n          if (count++ >= n) return;\n          yield x;\n      }\n  }\n\n  // Process only first 3 even numbers from an infinite stream:\n  function* naturals() { let n = 0; while (true) yield n++; }\n  const firstThreeEvens = [...take(filter(naturals(), n => n%2===0), 3)];\n  // [0, 2, 4] - computed lazily, no infinite loop!\n\nArray.from() + generators:\n  Array.from(range(1, 5))   // [1, 2, 3, 4, 5]\n  Array.from(take(naturals(), 5))  // [0, 1, 2, 3, 4]\n\nIterating in reverse (custom iterator):\n  function* reversed(arr) {\n      for (let i = arr.length - 1; i >= 0; i--) {\n          yield arr[i];\n      }\n  }\n  [...reversed([1,2,3,4,5])]  // [5,4,3,2,1]\n  // Non-mutating! Original array unchanged (unlike .reverse())',
    bullets: [
      '🌱 Generators: lazy sequences - values computed on demand, no full array in memory',
      '🔗 Composable: filter + map + take generators process items one-by-one through the pipeline',
      '♾️  Infinite iterables: generator + take() - process finite slice of infinite sequence safely',
      '🔄 Reversed without mutation: generator-based reverse leaves original array intact',
    ],
    tip: 'Generator-based lazy pipelines are the functional programming equivalent of SQL: you declare a pipeline of transformations, and values flow through one at a time, only as needed. For arrays of millions of items, lazy processing prevents building huge intermediate arrays. Libraries like Lazy.js and the TC39 Iterator Helpers proposal (Stage 3) bring this to native iterators. The pattern function* map(iter, fn) { for (const x of iter) yield fn(x); } is conceptually the same as Array.prototype.map but works on any iterable lazily.',
  },
  {
    type: 'complete',
    title: 'Lesson Complete! 🎉',
    text: 'Outstanding - you\'ve mastered JavaScript Arrays & Array Methods at full depth!\n\n✅ Array fundamentals - dynamic objects with integer keys; zero-based indexing; .at() for negative; length auto-management\n✅ Mutation methods - push/pop O(1); shift/unshift O(n); splice (delete/insert/replace) at any position\n✅ Non-mutating reading - slice (extracts sub-array); indexOf/lastIndexOf (===, no NaN); includes (handles NaN); find/findIndex/findLast\n✅ some/every - OR and AND tests; vacuously true for empty arrays; short-circuit\n✅ join() - array to string with separator\n✅ map/filter/reduce - transform / select / accumulate; always provide reduce initialValue\n✅ Sorting - default sort-as-string bug; numeric comparator (a,b)=>a-b; localeCompare; stable sort (ES2019+)\n✅ toSorted/toReversed (ES2023) - non-mutating alternatives to sort/reverse\n✅ concat/spread - merge arrays; spread is idiomatic\n✅ flat/flatMap - flatten nesting; map+flatten in one efficient pass\n✅ Array.from() - from iterables; {length, fn} for generated ranges; structuredClone for deep copy\n✅ fill/copyWithin - fill with value (reference gotcha!); in-place section copy\n✅ Array.of vs new Array - critical difference: Array.of(7) = [7]; new Array(7) = 7 empty slots\n✅ entries/keys/values - iterators for [index, value], indices, values\n✅ Destructuring - positional unpacking; defaults; skip; swap; rest element; nested; for...of patterns\n✅ Typed arrays - Uint8Array, Float32Array etc; ArrayBuffer; DataView; for WebGL/Canvas/audio/WASM\n✅ Sparse arrays - holes vs undefined; inconsistent method behavior; always use explicit fill\n✅ Patterns - dedup with Set; chunk; zip; partition; moving average; group+count; lookup table\n✅ Performance - O(1) push/pop; O(n) shift; Set.has() vs indexOf; V8 type-stable arrays\n✅ 2D arrays - correct initialization with Array.from; row-major access; transpose; matrix multiply\n✅ Generators with arrays - lazy pipelines; infinite sequences with take(); non-mutating reverse',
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

export default function JSArraysLessonPage() {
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
