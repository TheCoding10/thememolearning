import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

const MAX_HEARTS = 5;

const SLIDES = [
  {
    type: 'theory',
    title: 'What Is a Hash Table? - Near-O(1) Lookup by Key 🗃️',
    text: 'A hash table (also called a hash map) stores key/value pairs and gives you near-instant get, set, and delete - close to O(1) - even though the key can be a string, an object, or anything else, not just an integer index like an array.\n\nThe core idea - turn ANY key into an array index:\n  An array gives O(1) access, but only by a small integer index you already know in advance.\n  A hash table extends that exact same trick to ARBITRARY keys, by running the key through a\n  HASH FUNCTION that deterministically converts it into a number, then using that number\n  (reduced to fit the table) as the actual array index underneath.\n\n  "alice@example.com"  ──hash function──►  2,847,193,021  ──% tableSize──►  index 17\n  map.set("alice@example.com", userRecord)  →  internally: array[17] = userRecord\n  map.get("alice@example.com")               →  internally: read array[17] directly - O(1)!\n\nThe library analogy:\n  Finding a book by walking every single shelf is O(n). A library\'s Dewey Decimal System\n  instead computes a SHELF NUMBER directly from the book\'s subject - you walk straight to the\n  right shelf without searching at all. A hash function does exactly this for data: it computes\n  the "shelf number" (array index) directly from the key, skipping the search entirely.\n\nWhy this single idea is so important:\n  Hash tables back nearly every "lookup by key" feature in real software: JavaScript\'s Map and\n  Object, Python\'s dict, Java\'s HashMap, database indexes, caching layers, and compiler symbol\n  tables. Understanding HOW the near-O(1) magic actually works - and where it can break down -\n  is one of the highest-value topics in this entire course.',
    bullets: [
      '🗃️ Hash table: key/value storage with near-O(1) get/set/delete, for ANY key type - not just integers',
      '🔢 The trick: a hash function converts a key into a number, which becomes the actual array index',
      '📚 Library analogy: Dewey Decimal computes a shelf number directly from a subject - no shelf-by-shelf search',
      '🌍 Backs nearly every "lookup by key" feature: JS Map/Object, Python dict, database indexes, caches',
    ],
    tip: 'Keep one phrase in mind for this entire lesson: a hash table is "an array, plus a function that decides where things go." Every concept that follows - hash functions, collisions, chaining, probing, load factors, resizing - is really just answering one of two questions in more and more detail: "how do we decide WHERE a key goes?" and "what do we do when two keys want the SAME place?"',
  },
  {
    type: 'theory',
    title: 'The Hash Function - Turning Keys into Indices 🔢',
    text: 'A hash function takes a key and deterministically produces a number (the "hash code"). That number is then reduced - usually with the modulo operator - to fit within the table\'s actual size, producing the final array index.\n\nA simple hash function for strings:\n  function hashString(key, tableSize) {\n      let hash = 0;\n      for (let i = 0; i < key.length; i++) {\n          hash = (hash * 31 + key.charCodeAt(i)) % tableSize;   // fold in EVERY character\n      }\n      return hash;\n  }\n  hashString("cat", 100);   // some number between 0 and 99 - deterministic, same every time\n\nThe THREE properties every good hash function needs:\n  1. DETERMINISTIC - the SAME key must always produce the SAME hash, every single time. A hash\n     function that returned a random number would make get() unable to ever find what set()\n     stored.\n  2. FAST TO COMPUTE - hashing happens on EVERY get/set/delete call; an expensive hash function\n     defeats the entire purpose of O(1) access.\n  3. UNIFORMLY DISTRIBUTING - keys should spread out roughly EVENLY across all available slots.\n     A hash function that clusters most keys into a few slots causes exactly the performance\n     problem (collisions) covered in the next slide.\n\nThe classic beginner mistake - using only PART of the key:\n  function badHash(key, tableSize) { return key.charCodeAt(0) % tableSize; }   // ❌ only the FIRST letter!\n  // Every key starting with the same letter ("cat", "car", "cap"...) collides into the SAME\n  // index - a textbook case of poor distribution. A good hash function must fold in the WHOLE\n  // key, exactly like hashString above does by looping over every character.',
    bullets: [
      '🔢 Hash function: deterministically converts a key into a number, then % tableSize gives the final index',
      '✅ Three required properties: deterministic, fast to compute, uniformly distributing',
      '🔁 Deterministic is non-negotiable - get() can only find what set() stored if the same key always hashes the same way',
      '🚫 Using only part of a key (e.g. just the first character) causes poor distribution and frequent collisions',
    ],
    tip: 'The "fold in every character" loop in hashString, using a multiplier like 31, is a real, widely used technique (the same basic shape underlies Java\'s String.hashCode() and many other production hash functions). Multiplying by a prime number before adding each new character\'s code spreads the influence of EVERY character across the final result - change just one character anywhere in the string, and the final hash changes substantially, which is exactly the "uniformly distributing" property a good hash function needs.',
  },
  {
    type: 'theory',
    title: 'Hash Collisions - When Two Keys Map to the Same Index 💥',
    text: 'A collision happens when two DIFFERENT keys hash to the SAME index. Collisions are not a sign of a broken hash function - they are mathematically GUARANTEED to happen eventually, no matter how good your hash function is. The real engineering question is how to HANDLE them.\n\nThe Pigeonhole Principle - why collisions are unavoidable:\n  If you have MORE possible keys than available table slots (which is true for almost every\n  real hash table - there are infinitely many possible strings, but only a finite number of\n  array slots), then by simple counting, at least two keys MUST eventually share a slot. No\n  hash function, however well-designed, can make this mathematically impossible.\n\nA concrete collision:\n  hashString("cat", 10) === 3\n  hashString("dog", 10) === 3     // a DIFFERENT key, but the SAME resulting index - a collision!\n  map.set("cat", 1);     // stored at index 3\n  map.set("dog", 2);     // ALSO wants index 3 - now what?\n\nThe two families of solutions, previewed:\n  SEPARATE CHAINING - let MULTIPLE keys share one slot, by storing a small list at that slot\n  OPEN ADDRESSING - if a slot is taken, PROBE for a different open slot elsewhere in the array\n  Both are covered in full over the next two slides - every real hash table implementation uses\n  one of these two strategies (or a refinement of one of them).',
    bullets: [
      '💥 A collision: two DIFFERENT keys hash to the SAME index - not a bug, an inevitability',
      '🕳️ Pigeonhole Principle: more possible keys than table slots GUARANTEES collisions will eventually occur',
      '🎯 A good hash function minimizes HOW OFTEN collisions happen - it cannot eliminate them entirely',
      '🛠️ Two solution families: separate chaining (share the slot) and open addressing (find another slot)',
    ],
    tip: 'A useful mental shift: stop thinking of a hash function\'s job as "never collide" and start thinking of it as "collide as RARELY as possible, and as EVENLY as possible across the whole table." Every real hash table design assumes collisions WILL happen and is built specifically to handle them gracefully and efficiently - the quality of a hash table implementation is measured by how well it survives collisions, not by whether it manages to avoid them altogether.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'When two different keys hash to the same array index, that event is called a __________ - an unavoidable consequence of the Pigeonhole Principle whenever there are more possible keys than table slots.',
    codeParts: ['// Two different keys landing on the same index is called a __________:\n\nfunction hashString(key, tableSize) {\n    let hash = 0;\n    for (let i = 0; i < key.length; i++) hash = (hash * 31 + key.charCodeAt(i)) % tableSize;\n    return hash;\n}\n\nconsole.log(hashString("cat", 10));   // 3\nconsole.log(hashString("dog", 10));   // 3 - a different key, SAME index - a ', '!\n\n// The Pigeonhole Principle guarantees a ', ' will eventually happen - no hash function avoids it entirely.'],
    answer: 'collision',
    tiles: ['collision', 'duplicate', 'overflow', 'conflict'],
  },
  {
    type: 'theory',
    title: 'Separate Chaining - Resolving Collisions with Linked Lists 🔗',
    text: 'Separate chaining handles a collision by letting MULTIPLE key/value pairs live at the same index, stored together in a small list (a "bucket"). When two keys collide, both simply end up in the SAME bucket\'s list.\n\nThe full implementation:\n  class HashMap {\n      #buckets;\n      #size;\n      constructor(size = 16) {\n          this.#size = size;\n          this.#buckets = Array.from({ length: size }, () => []);   // EVERY slot starts as an empty bucket\n      }\n      #hash(key) { /* hashString from the previous slide, % this.#size */ }\n\n      set(key, value) {\n          const bucket = this.#buckets[this.#hash(key)];\n          const existing = bucket.find(pair => pair[0] === key);\n          if (existing) existing[1] = value;          // key already present - update in place\n          else bucket.push([key, value]);                 // new key - append to this bucket\n      }\n      get(key) {\n          const bucket = this.#buckets[this.#hash(key)];\n          const pair = bucket.find(pair => pair[0] === key);   // LINEAR search within the bucket\n          return pair ? pair[1] : undefined;\n      }\n      delete(key) {\n          const bucket = this.#buckets[this.#hash(key)];\n          const i = bucket.findIndex(pair => pair[0] === key);\n          if (i !== -1) bucket.splice(i, 1);\n      }\n  }\n\nWalking through the "cat"/"dog" collision from the previous slide:\n  set("cat", 1)  → bucket[3] = [["cat", 1]]\n  set("dog", 2)  → bucket[3] = [["cat", 1], ["dog", 2]]    // "dog" joins the SAME bucket\n  get("dog")     → search bucket[3] linearly → finds ["dog", 2] → returns 2\n\nWhy this connects directly to the Linked Lists lesson:\n  Each bucket is conceptually a small linked list (here implemented as an array for simplicity)\n  - get() and set() on a bucket with a collision are LITERALLY the linear traversal/search\n  pattern from that earlier lesson. A hash table\'s worst-case behaviour, when EVERY key\n  collides into one bucket, degrades exactly to a single linked list - O(n).',
    bullets: [
      '🔗 Separate chaining: every slot ("bucket") holds a small LIST of key/value pairs, not just one',
      '➕ On a collision, the new pair simply joins the existing bucket\'s list - no special handling needed',
      '🔍 get()/set() inside a bucket use a LINEAR search - the exact traversal pattern from Linked Lists',
      '📉 Worst case (everything collides into one bucket): degrades to O(n) - a single linked list',
    ],
    tip: 'Separate chaining is the most common real-world collision strategy precisely because it degrades GRACEFULLY: a few collisions only slightly slow down the few affected buckets, while the vast majority of buckets remain O(1). Some production hash table implementations (including newer versions of Java\'s HashMap) even upgrade a bucket from a linked list to a small balanced tree once it grows past a certain size, specifically to protect against the worst-case O(n) bucket scenario - a refinement on top of the same core idea shown here.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: "In separate chaining, every slot in the underlying array holds a small list called a __________ - when two keys collide, both simply join the same one.",
    codeParts: ["// Every slot holds a small list called a __________:\n\nclass HashMap {\n    #", "s;\n    constructor(size = 16) {\n        this.#", " = Array.from({ length: size }, () => []);   // every slot starts as an empty ", "\n    }\n    set(key, value) {\n        const ", " = this.#", "s[this.#hash(key)];\n        ", ".push([key, value]);   // a collision just means TWO pairs share this ", "\n    }\n}"],
    answer: 'bucket',
    tiles: ['bucket', 'node', 'slot', 'chain'],
  },
  {
    type: 'theory',
    title: 'Open Addressing - Resolving Collisions by Probing 🔍',
    text: 'Open addressing takes the opposite approach: every key lives DIRECTLY in the main array, with no extra list structure. When a slot is already occupied, the algorithm PROBES - checks other slots in some defined sequence - until it finds an open one.\n\nLinear probing - the simplest probe sequence:\n  set(key, value) {\n      let index = this.#hash(key);\n      while (this.#slots[index] !== undefined && this.#slots[index].key !== key) {\n          index = (index + 1) % this.#capacity;     // try the NEXT slot, wrapping around\n      }\n      this.#slots[index] = { key, value };\n  }\n  // "cat" hashes to index 3 (occupied) → try index 4 (open!) → "cat" is stored at index 4 instead\n\nOther probe sequences, briefly:\n  QUADRATIC PROBING    - jump by increasing squared steps (1, 4, 9, 16...) instead of always +1,\n                          which avoids "clustering" - long runs of occupied slots that linear\n                          probing tends to create over time\n  DOUBLE HASHING        - use a SECOND, different hash function to decide the step size itself,\n                          spreading collisions even more evenly than quadratic probing\n\nThe deletion problem unique to open addressing - tombstones:\n  Simply setting a deleted slot back to "empty" would BREAK future lookups: if "dog" was placed\n  at index 4 because index 3 was occupied by "cat," and "cat" is later deleted by clearing index\n  3 to empty, a future get("dog") would stop probing at the now-empty index 3 and incorrectly\n  conclude "dog" does not exist. The fix: mark a deleted slot with a special TOMBSTONE value\n  (not the same as "empty") - probing CONTINUES past a tombstone, but new insertions CAN reuse\n  that slot.\n\nOpen addressing vs separate chaining - the trade-off:\n  Open addressing avoids the extra memory of bucket lists entirely (everything lives in one\n  array - better cache locality), but degrades faster as the table fills up, and needs careful\n  tombstone handling for deletion that separate chaining never has to worry about.',
    bullets: [
      '🔍 Open addressing: every key lives directly in the main array; collisions trigger PROBING for another slot',
      '➡️ Linear probing: try index+1, +2, +3... wrapping with %; simple, but can cause clustering',
      '🧮 Quadratic probing and double hashing spread collisions more evenly than plain linear probing',
      '🪦 Tombstones: deleted slots must be specially marked, not cleared to empty, or probing would break',
    ],
    tip: 'The tombstone problem is a great illustration of how a seemingly simple feature (delete) can have subtle correctness requirements once you understand the underlying mechanism. It is also why open-addressing hash tables sometimes need periodic "rebuilding" - over time, accumulated tombstones make probe sequences longer and longer (since probing must skip over every tombstone it encounters), even if the actual number of live entries has not grown; a full rebuild, re-inserting only the live entries into a fresh array, clears out the accumulated tombstones.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: "In open addressing, a deleted slot cannot simply be cleared to empty - it must be marked with a special __________ value, so that probing for OTHER keys correctly continues past it instead of stopping early.",
    codeParts: ["// A deleted slot is marked with a __________, not cleared to plain empty:\n\nfunction deleteKey(slots, capacity, hash, key) {\n    let index = hash(key);\n    while (slots[index] !== undefined) {\n        if (slots[index] !== ", " && slots[index].key === key) {\n            slots[index] = ", ";   // mark it - do NOT just clear it to empty\n            return true;\n        }\n        index = (index + 1) % capacity;\n    }\n    return false;\n}\n\n// Probing for a DIFFERENT key must skip right over a ", " and keep going - never stop there."],
    answer: 'tombstone',
    tiles: ['tombstone', 'null', 'gap', 'hole'],
  },
  {
    type: 'theory',
    title: 'Load Factor and Resizing - Keeping a Hash Table Fast ⚖️',
    text: 'The load factor of a hash table is the number of stored items divided by the number of slots: load factor = n / capacity. As the load factor climbs, collisions become more frequent and performance degrades - so real hash tables RESIZE before that happens.\n\nWhy a rising load factor hurts performance:\n  At load factor 0.1, only 1 in 10 slots is occupied - collisions are rare, lookups are nearly\n  always O(1). At load factor 0.9, almost every slot is occupied - collisions become frequent,\n  buckets grow long (separate chaining) or probe sequences grow long (open addressing), and\n  performance drifts toward O(n).\n\nThe resizing strategy - grow BEFORE things get bad:\n  set(key, value) {\n      if (this.#count / this.#capacity > 0.75) this.#resize(this.#capacity * 2);   // grow at 75% full\n      // ... normal set logic ...\n  }\n  #resize(newCapacity) {\n      const oldEntries = this.#getAllEntries();      // collect every existing key/value pair\n      this.#capacity = newCapacity;\n      this.#slots = new Array(newCapacity);            // brand-new, bigger array\n      for (const [key, value] of oldEntries) this.set(key, value);   // REHASH every single entry\n  }\n\nWhy EVERY existing entry must be rehashed, not just copied over:\n  A key\'s index depends on `hash(key) % capacity` - and capacity just CHANGED. The exact same\n  key would now belong at a DIFFERENT index in the bigger table. Simply copying old slots into\n  new array positions at the SAME indices would put almost every key in the wrong place -\n  every single entry must be re-inserted from scratch against the new capacity.\n\nThe amortized cost - the same idea as dynamic array resizing:\n  Resizing is an expensive O(n) operation (touching every entry), but it only happens\n  OCCASIONALLY (doubling means the next resize is twice as far away). Spread across many\n  inserts, the AVERAGE cost per insert remains O(1) - the exact same amortized analysis used\n  for dynamic array growth in the Arrays lesson.',
    bullets: [
      '⚖️ Load factor = items / capacity; a HIGH load factor means MORE frequent, longer collisions',
      '📈 Real hash tables resize BEFORE getting too full - commonly at a 0.75 load factor threshold',
      '🔄 Resizing requires REHASHING every existing entry - the same key maps to a different index once capacity changes',
      '💰 Resizing is O(n), but rare - the AMORTIZED cost per insert stays O(1), exactly like dynamic array growth',
    ],
    tip: 'The fact that hash table resizing and dynamic array resizing both rely on amortized analysis is not a coincidence - both structures are managing the exact same underlying tension: a fixed-size array gives the best performance, but you do not know the final size in advance. Both solve it the same way: grow by DOUBLING (rather than by a small fixed amount) whenever the structure gets too full, which guarantees the EXPENSIVE resize happens exponentially less often as the structure grows, keeping the long-run average cost constant.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: "When a hash table resizes to a bigger capacity, every existing entry must be __________ed - recomputing its index against the NEW capacity, since the same key now belongs at a different slot.",
    codeParts: ["// Resizing requires every entry to be __________ed against the NEW capacity:\n\nfunction resize(table, newCapacity) {\n    const oldEntries = table.getAllEntries();\n    table.capacity = newCapacity;\n    table.slots = new Array(newCapacity);\n\n    for (const [key, value] of oldEntries) {\n        table.set(key, value);   // this re-inserts - i.e. ", "es - every single entry\n    }\n}\n\n// Simply copying old slots to the same indices would be WRONG - the key must be ", "ed\n// against the new capacity, since hash(key) % oldCapacity !== hash(key) % newCapacity."],
    answer: 'rehash',
    tiles: ['rehash', 'recopy', 'reindex', 'resort'],
  },
  {
    type: 'theory',
    title: 'Big-O of Hash Tables - Average Case vs Worst Case ⏱️',
    text: 'Hash tables have an unusual Big-O story: their AVERAGE case is excellent, but their WORST case is surprisingly bad - and understanding the gap between the two is essential to using them correctly.\n\n                         AVERAGE CASE          WORST CASE\n  get(key)                O(1)                   O(n)\n  set(key, value)          O(1)                   O(n)\n  delete(key)              O(1)                   O(n)\n  has(key)                 O(1)                   O(n)\n\nWhen the worst case actually happens:\n  The worst case occurs when EVERY key collides into the SAME bucket (separate chaining) or\n  triggers a long probe chain (open addressing) - at that point, a hash table behaves exactly\n  like the single linked list or array it is built from, with NONE of the speed benefit.\n  This can happen from genuinely bad luck with an unlucky hash function and key set, or -\n  more seriously - DELIBERATELY.\n\nHash flooding - a real security concern:\n  If an attacker can predict (or guess) your hash function, they can craft a set of keys that\n  ALL collide into the same bucket on purpose, turning your application\'s O(1) lookups into\n  O(n) ones - a real denial-of-service technique historically used against web servers that\n  hashed user-supplied form field names with a predictable hash function. The standard defense\n  is RANDOMIZED hashing: mixing in a random "seed" value (different each time the program\n  starts) so an attacker cannot predict which keys will collide.\n\nWhy "average case O(1)" is still the right way to reason about hash tables day to day:\n  With a well-designed hash function, a reasonable load factor threshold, and (for anything\n  exposed to untrusted input) some protection against deliberate hash flooding, the worst case\n  is rare enough in practice that O(1) average performance is the correct mental model for\n  almost all everyday use - but knowing the worst case EXISTS is what lets you recognize and\n  guard against it when it actually matters.',
    bullets: [
      '⏱️ Average case: O(1) for get/set/delete/has - the headline performance of a hash table',
      '📉 Worst case: O(n) - when every key collides into the same bucket or probe chain',
      '🛡️ Hash flooding: an attacker crafts colliding keys on purpose, turning O(1) into a O(n) denial-of-service',
      '🎲 Defense: randomized hash seeding, so the actual hash function output cannot be predicted in advance',
    ],
    tip: 'This average-vs-worst-case gap is a recurring theme worth comparing across the structures you have studied: a dynamic array\'s worst case (O(n) on a resize) is merely OCCASIONAL and unavoidable, while a hash table\'s worst case (O(n) on a pathological collision pattern) is RARE under normal conditions but can be deliberately TRIGGERED by an adversary who controls the input keys. That distinction - "unavoidable but rare" versus "rare unless someone is actively trying to cause it" - is exactly why hash flooding is treated as a genuine security vulnerability class, not just a performance curiosity.',
  },
  {
    type: 'theory',
    title: "JavaScript's Map and Object as Hash Tables 🗂️",
    text: 'JavaScript gives you two everyday ways to use a hash table: the plain Object, and the purpose-built Map. They look similar, but differ in several important, often-overlooked ways.\n\nUsing a plain Object as a hash map:\n  const ages = {};\n  ages["Alice"] = 30;\n  ages["Bob"]   = 25;\n  ages["Alice"];          // 30\n  "Alice" in ages;        // true\n  delete ages["Bob"];\n\nThe pitfalls of using Object this way:\n  • KEYS ARE COERCED TO STRINGS - ages[42] and ages["42"] are the SAME key; you cannot use a\n    real object or number as a distinct key the way you can with Map\n  • PROTOTYPE POLLUTION RISK - every plain object inherits properties like toString and\n    constructor from Object.prototype; `ages["toString"]` may unexpectedly collide with an\n    inherited method, and a malicious key like "__proto__" can, in some code patterns, corrupt\n    the object\'s prototype chain entirely\n  • NO BUILT-IN SIZE - you must use Object.keys(ages).length, which is itself O(n) to compute\n\nUsing Map - the purpose-built hash table type:\n  const ages = new Map();\n  ages.set("Alice", 30);\n  ages.set(42, "the answer");        // a NUMBER key, distinct from the string "42"\n  ages.set("42", "a string key");     // a genuinely DIFFERENT key from the number 42 above\n  ages.get("Alice");                   // 30\n  ages.has("Bob");                      // false\n  ages.delete("Alice");\n  ages.size;                            // O(1) - tracked directly, no need to compute it\n\nWhy Map is the better default choice for hash-map use cases:\n  Map accepts ANY value as a key (objects, functions, NaN, even other Maps), has zero prototype\n  pollution risk (it has no inherited enumerable properties to collide with), exposes a direct\n  O(1) .size, and preserves INSERTION ORDER when iterated - none of which plain Object reliably\n  guarantees. Reach for a plain object for simple, known-shape data records; reach for Map\n  whenever you are building a genuine key-value lookup structure.',
    bullets: [
      '🗂️ Object as a hash map: works, but coerces all keys to strings and risks prototype pollution',
      '✅ Map: accepts ANY value as a key, has zero prototype pollution risk, exposes O(1) .size',
      '🔢 Map distinguishes 42 (number) from "42" (string) as different keys - Object cannot',
      '📐 Map preserves insertion order when iterated; reach for Map whenever building a real lookup structure',
    ],
    tip: 'Beyond Map, JavaScript also provides WeakMap - a variant where keys MUST be objects, and critically, those keys do not prevent garbage collection: if nothing else in your program still references a key object, the WeakMap entry for it can be silently cleaned up automatically. This makes WeakMap the right tool specifically for attaching extra metadata to objects you do not own the lifecycle of (e.g., associating private data with a DOM element) without causing a memory leak by accidentally keeping that object alive forever just because your map still references it as a key.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'The purpose-built JavaScript hash table type that accepts ANY value as a key (not just strings), exposes a direct O(1) .size, and carries no prototype pollution risk is called __________.',
    codeParts: ['// __________ is the purpose-built hash table type - safer and more flexible than Object:\n\nconst ages = new ', '();\nages.set("Alice", 30);\nages.set(42, "the answer");      // a NUMBER key - impossible to distinguish from "42" using Object\n\nconsole.log(ages.get("Alice"));   // 30\nconsole.log(ages.size);             // 2 - O(1), no need to compute it like Object.keys(obj).length\n\n// Use a plain object for simple known-shape records; use a ', ' for a real key-value lookup structure.'],
    answer: 'Map',
    tiles: ['Map', 'Object', 'Set', 'WeakMap'],
  },
  {
    type: 'theory',
    title: 'Applications - Caching, Deduplication, and the Two Sum Pattern 🌍',
    text: 'Hash tables are one of the most frequently reached-for tools in everyday programming and technical interviews, precisely because so many problems reduce to "have I seen this before, and what was attached to it?"\n\nMemoization - caching expensive function results by their arguments:\n  function memoize(fn) {\n      const cache = new Map();\n      return (...args) => {\n          const key = JSON.stringify(args);             // turn the arguments into a single hashable key\n          if (cache.has(key)) return cache.get(key);      // already computed - O(1) lookup, skip the work\n          const result = fn(...args);\n          cache.set(key, result);\n          return result;\n      };\n  }\n\nDeduplication - Set, a hash table specialized for "have I seen this?":\n  function dedupe(items) {\n      const seen = new Set();      // a Set is internally a hash table storing only KEYS, no values\n      return items.filter(item => {\n          if (seen.has(item)) return false;   // O(1) membership check\n          seen.add(item);\n          return true;\n      });\n  }\n\nThe Two Sum problem - the canonical hash-table interview question:\n  function twoSum(nums, target) {\n      const seen = new Map();      // value → index, of every number visited SO FAR\n      for (let i = 0; i < nums.length; i++) {\n          const complement = target - nums[i];\n          if (seen.has(complement)) return [seen.get(complement), i];   // O(1) lookup - found a match!\n          seen.set(nums[i], i);\n      }\n      return null;\n  }\n  twoSum([2, 7, 11, 15], 9);   // [0, 1] - found in a SINGLE O(n) pass, instead of an O(n²) nested loop\n\nWhy a hash map turns this from O(n²) into O(n):\n  A brute-force solution checks every PAIR of numbers - O(n²). The hash-map version checks, for\n  each number, whether its complement has ALREADY been seen - an O(1) lookup instead of an O(n)\n  inner scan - turning the entire algorithm into a single O(n) pass.',
    bullets: [
      '💾 Memoization: cache function results keyed by their (serialized) arguments - repeat calls become O(1)',
      '🔁 Deduplication: a Set is a hash table storing only keys - O(1) "have I seen this?" checks',
      '🎯 Two Sum: check each number\'s complement against a hash map of numbers already seen - O(n), not O(n²)',
      '⚡ The general pattern: replace an O(n) inner search with an O(1) hash-map lookup, turning O(n²) into O(n)',
    ],
    tip: 'The Two Sum pattern - "for each item, check whether some COMPUTED counterpart has already been seen" - generalizes far beyond this one specific problem. Any time a brute-force solution involves a nested loop checking every pair, it is worth asking: "as I scan through once, could I remember everything I have seen so far in a hash map, and look up what I need instead of re-scanning?" This single reframing is one of the most common ways to turn an O(n²) brute-force algorithm into an O(n) one across a huge range of interview and real-world problems.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: "In the Two Sum algorithm, before storing the current number, you first check whether the hash map already __________ its complement (target minus the current number) - that single O(1) check is what avoids a nested O(n²) loop.",
    codeParts: ['// Checking whether the map already __________ the complement avoids a nested loop:\n\nfunction twoSum(nums, target) {\n    const seen = new Map();\n    for (let i = 0; i < nums.length; i++) {\n        const complement = target - nums[i];\n        if (seen.', '(complement)) return [seen.get(complement), i];   // O(1) - already seen it!\n        seen.set(nums[i], i);\n    }\n    return null;\n}\n\ntwoSum([2, 7, 11, 15], 9);   // checks seen.', '(7) when i=0, seen.', "(2) when i=1 - finds it, returns [0, 1]"],
    answer: 'has',
    tiles: ['has', 'get', 'set', 'delete'],
  },
  {
    type: 'theory',
    title: 'Choosing a Hash Table - and When NOT To 🤔',
    text: 'Hash tables are extremely powerful, but they are not the right tool for every job. Knowing their genuine limitations is just as important as knowing their strengths.\n\nReach for a hash table when:\n  ✅ You need fast lookup, insert, or delete BY KEY, and don\'t care about any particular order\n  ✅ You are checking "have I seen this before?" (deduplication, caching, memoization)\n  ✅ You are counting frequencies or grouping items by some computed key\n  ✅ You want to avoid an O(n) nested-loop search by remembering what you have already processed\n\nDo NOT reach for a hash table when:\n  ❌ You need RANGE queries - "give me everything between X and Y" - a hash table has NO\n     concept of ordering between keys, so this requires an O(n) full scan; a sorted array or a\n     balanced binary search tree (a later lesson) supports this in O(log n) instead\n  ❌ You need to repeatedly find the MINIMUM or MAXIMUM key - again, no inherent ordering; a\n     heap (an upcoming lesson) is built specifically for this\n  ❌ Memory is extremely tight - a hash table\'s array is typically sized larger than the number\n     of items it holds (to keep the load factor low), which costs more memory than a tightly\n     packed array or linked list holding the exact same data\n  ❌ Input keys come from an untrusted source and your hash function is predictable - without\n     randomized seeding, this opens the door to the hash-flooding attack covered earlier\n\nThe one-line summary:\n  A hash table trades AWAY any sense of order or ranking, in exchange for near-instant access\n  by key. When a problem genuinely needs the order (range queries, finding the min/max,\n  sorted iteration), a hash table is the wrong tool no matter how fast its lookups are.',
    bullets: [
      '✅ Reach for a hash table: fast key-based lookup, "have I seen this?", frequency counting, avoiding O(n²)',
      '❌ Not a hash table: range queries (sorted structure/BST instead), repeated min/max (heap instead)',
      '❌ Not a hash table: extremely tight memory constraints, or untrusted keys without randomized hash seeding',
      '🎯 The trade: a hash table gives up ORDER entirely in exchange for near-O(1) access by key',
    ],
    tip: 'This decision guide previews the rest of the Data Structures course nicely: every structure you study from here forward (binary search trees, heaps, balanced trees) is, in some sense, ANSWERING one of the limitations listed here - they all give up a little of a hash table\'s raw O(1) lookup speed in exchange for maintaining some useful ORDER among the keys. Recognizing "I need order" versus "I just need fast lookup" as your very first design question will consistently point you toward the right structure throughout the remainder of this course.',
  },
  {
    type: 'complete',
    title: 'Lesson Complete! 🎉',
    text: "Outstanding - you've mastered Hash Tables and Hash Functions at full depth!\n\n✅ What is a hash table - key/value storage with near-O(1) get/set/delete for ANY key type; a hash function converts a key into an array index, extending an array's O(1) access to arbitrary keys\n✅ Hash functions - must be deterministic, fast to compute, and uniformly distributing; using only part of a key (e.g. the first character) causes poor distribution and frequent collisions\n✅ Collisions - two different keys hashing to the same index; guaranteed eventually by the Pigeonhole Principle; not a flaw, an inevitability to be handled\n✅ collision - the term for two different keys landing on the same index; the central problem every hash table implementation must solve\n✅ Separate chaining - every slot holds a bucket (small list); collisions just mean multiple pairs share a bucket; get/set search the bucket linearly, exactly like a linked list traversal\n✅ bucket - the small list stored at each slot in separate chaining; worst case (everything in one bucket) degrades to O(n), a single linked list\n✅ Open addressing - keys live directly in the main array; collisions trigger probing (linear, quadratic, or double hashing) for another open slot\n✅ tombstone - the special marker for a deleted slot in open addressing; needed so probing for OTHER keys correctly continues past it instead of stopping early\n✅ Load factor and resizing - load factor = items/capacity; real hash tables resize (commonly at 0.75 load factor) before performance degrades, doubling capacity\n✅ rehash - recomputing every existing entry's index against a new capacity during a resize; required because hash(key) % oldCapacity differs from hash(key) % newCapacity\n✅ Big-O - average case O(1) for get/set/delete/has; worst case O(n) when collisions concentrate into one bucket/chain; hash flooding is a real security concern, mitigated by randomized hash seeding\n✅ Map vs Object - Object coerces keys to strings and risks prototype pollution; Map accepts any value as a key, has O(1) .size, and zero prototype pollution risk\n✅ Map - the purpose-built JS hash table type; distinguishes the number 42 from the string \"42\" as different keys, unlike Object\n✅ Applications - memoization (cache by serialized arguments), deduplication (Set), Two Sum (turns an O(n²) nested loop into an O(n) single pass via hash lookups)\n✅ has - the Map method used to check whether a computed counterpart (like Two Sum's complement) has already been seen, in O(1), avoiding a nested loop\n✅ Choosing a hash table - excellent for key-based lookup and \"have I seen this?\"; wrong tool for range queries or repeated min/max, where order matters and a BST or heap fits better instead",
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

export default function DSHashTablesLessonPage() {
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
