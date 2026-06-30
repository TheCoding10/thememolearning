import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

const MAX_HEARTS = 5;

const SLIDES = [
  {
    type: 'theory',
    title: 'What Is a Trie? - A Tree Built for Prefixes 🔤',
    text: "A trie (pronounced \"try\" - short for retrieval) is a tree specialized for storing STRINGS, where each node represents a single CHARACTER, and the path from the root down to any node spells out a prefix. Unlike a binary tree, a trie node can have MANY children - one for every possible next character.\n\nInserting \"cat\", \"car\", \"card\", and \"dog\" into a trie:\n            (root)\n             /    \\\n            c      d\n            |      |\n            a      o\n           / \\      \\\n          t   r      g*\n          *   *\n              |\n              d*\n  // * marks a node where a COMPLETE word ends. Notice \"c\" and \"a\" are stored ONCE, shared by\n  // BOTH \"cat\" and \"car\"/\"card\" - the trie's entire design exploits exactly this kind of\n  // shared prefix, storing it once rather than duplicating it inside every word that uses it.\n\nWhy a trie beats a BST or hash table for this specific job:\n  A BST of strings compares WHOLE strings at every node (an O(L) comparison cost at each of\n  O(log n) nodes). A hash table treats each string as one opaque, indivisible key, with zero\n  visibility into its internal characters. A trie does something neither can: it stores and\n  reuses shared PREFIXES directly in its structure, and walks one character at a time - which\n  is exactly the shape needed for prefix-based operations like autocomplete, covered later in\n  this lesson.\n\nThe one-sentence summary:\n  A trie is the data structure built specifically for the question \"what can I tell you about\n  this STRING, one character at a time?\" - a question arrays, hash tables, and BSTs can all\n  technically answer, but none of them as naturally or efficiently as a trie.",
    bullets: [
      '🔤 Trie: a tree where each node is one character; root-to-node paths spell out prefixes',
      '🌿 Unlike a binary tree, a trie node can have MANY children - one per possible next character',
      '🔗 Shared prefixes (like "ca" in "cat"/"car"/"card") are stored ONCE, not duplicated per word',
      '⚖️ Tries beat BSTs/hash tables specifically for prefix-based string operations - the focus of this lesson',
    ],
    tip: "The name "
      + "\"trie\""
      + " comes from "
      + "\"reTRIEval,\""
      + " and that origin is worth remembering, because it points directly at what this structure is FOR: efficiently retrieving information ABOUT strings based on their characters - existence, prefixes, counts - rather than simply storing arbitrary key-value pairs the way a hash table does. Every algorithm in this lesson is, in some way, just \"walk character by character,\" applied to a different specific question.",
  },
  {
    type: 'theory',
    title: 'Trie Node Structure - Children Map and an End-of-Word Flag 🧱',
    text: "Every trie node needs exactly two pieces of information: a way to reach its children (one per possible next character), and a flag marking whether a COMPLETE word ends at this exact node.\n\nThe Node class:\n  class TrieNode {\n      constructor() {\n          this.children = new Map();      // character → child TrieNode\n          this.isEndOfWord = false;          // true if a complete word ends HERE\n      }\n  }\n\nWhy the isEndOfWord flag is absolutely essential - not optional:\n  Imagine inserting BOTH \"car\" and \"card\" into the trie. The path c→a→r→d exists, continuing\n  past the \"r\" node. Without a flag, there would be NO way to tell whether \"car\" itself is a\n  complete, valid word, or merely a prefix that happens to be PART OF \"card\" - both \"car\" being\n  a real word and \"car\" being just a prefix of \"card\" look IDENTICAL in the tree shape alone.\n  The isEndOfWord flag on the \"r\" node is what distinguishes them: true means \"car\" is itself a\n  complete, valid word; false would mean only longer words built on this prefix exist.\n\nVisualizing the flag after inserting \"car\" and \"card\":\n      c → a → r*  → d*\n  // BOTH the \"r\" node AND the \"d\" node have isEndOfWord = true, because BOTH \"car\" and \"card\"\n  // were inserted as complete words. The path continuing past \"r\" to \"d\" does not erase or\n  // override \"r\"'s own status - each node's flag is independent of every other node's.",
    bullets: [
      '🧱 Every TrieNode needs: a children Map (character → child node) and an isEndOfWord boolean',
      "❓ Without isEndOfWord, there is no way to tell \"is this a real word\" from \"is this just a prefix of a longer word\"",
      '✅ Inserting both "car" and "card" sets isEndOfWord = true on TWO separate nodes, independently',
      '🗺️ Using a Map (not a fixed-size array) for children means only characters that actually exist take up space',
    ],
    tip: "Choosing Map over a fixed-size array (like an array of 26 slots for lowercase English letters) for the children field is a deliberate, practical decision: a fixed array always reserves space for EVERY possible character whether or not it is used, while a Map only stores entries for characters that actually appear as children - directly relevant once Unicode, mixed case, digits, or punctuation are involved, where a fixed-size array would either be impractically large or simply incapable of representing every possible character.",
  },
  {
    type: 'theory',
    title: 'Insertion - Walking Character by Character 🌱',
    text: 'Inserting a word into a trie means walking from the root, one character at a time - creating a new child node whenever the needed character does not already exist - and finally marking the LAST node visited as the end of a word.\n\nThe full implementation:\n  class Trie {\n      #root = new TrieNode();\n\n      insert(word) {\n          let current = this.#root;\n          for (const char of word) {\n              if (!current.children.has(char)) {\n                  current.children.set(char, new TrieNode());     // create the missing node\n              }\n              current = current.children.get(char);                 // move INTO that child\n          }\n          current.isEndOfWord = true;                                  // mark the END of this word\n      }\n  }\n\nTracing insert("cat"), then insert("car"), then insert("card"):\n  insert("cat"): root has no "c" → create it. "c" has no "a" → create it. "a" has no "t" →\n    create it. Mark "t" as end-of-word.        root → c → a → t*\n  insert("car"): root HAS "c" already (reuse it!). "c" HAS "a" already (reuse it!). "a" has\n    no "r" → create it. Mark "r" as end-of-word.        root → c → a → {t*, r*}\n  insert("card"): root/c/a/r all ALREADY EXIST (reuse all three!). "r" has no "d" → create it.\n    Mark "d" as end-of-word.        root → c → a → r* → d*\n\nWhy this is O(L), not O(n) or O(log n):\n  The entire operation is exactly ONE pass over the characters of the word being inserted - its\n  cost depends ONLY on the LENGTH of that word (L), and is completely UNAFFECTED by how many\n  OTHER words are already stored in the trie. Inserting into a trie holding 10 words costs\n  exactly the same as inserting into one holding 10 million - a genuinely distinctive property\n  compared to every tree-based structure earlier in this course, where height (and therefore\n  cost) grows with the NUMBER of stored items.',
    bullets: [
      '🌱 Insertion: walk character by character, creating missing nodes, then mark the last node as end-of-word',
      '♻️ Shared prefixes are automatically reused - inserting "card" after "car" only creates ONE new node ("d")',
      '⏱️ Cost is O(L) - proportional to the WORD\'S length, completely independent of how many other words exist',
      '🆚 Unlike BSTs or heaps, a trie\'s insert cost never grows just because more items are already stored',
    ],
    tip: "This O(L)-independent-of-n property is one of the most distinctive things about tries, and it is worth pausing on: every other structure in this course (arrays, linked lists, BSTs, heaps, hash tables) has an operation cost that depends, in some way, on HOW MANY items are already stored. A trie's insert and search costs depend ONLY on the length of the string involved - a property that becomes extremely valuable when you have a huge dictionary of words but each individual word is comparatively short.",
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'After walking the path for a word\'s characters, the trie marks the LAST node visited with the boolean flag __________ - without it, there would be no way to distinguish a real, complete word from a node that is merely part of a longer word\'s path.',
    codeParts: ['// The boolean flag __________ marks the END of a complete word:\n\nclass TrieNode {\n    constructor() {\n        this.children = new Map();\n        this.', " = false;\n    }\n}\n\nclass Trie {\n    insert(word) {\n        let current = this.root;\n        for (const char of word) {\n            if (!current.children.has(char)) current.children.set(char, new TrieNode());\n            current = current.children.get(char);\n        }\n        current.", " = true;   // mark the LAST node visited\n    }\n}\n\n// Inserting both 'car' and 'card' sets ", " = true on TWO separate nodes, independently."],
    answer: 'isEndOfWord',
    tiles: ['isEndOfWord', 'isLeaf', 'isComplete', 'hasValue'],
  },
  {
    type: 'theory',
    title: 'Search - Exact Match vs Prefix Match 🔍',
    text: 'A trie supports two closely related, but genuinely different, queries: "is this EXACT word stored?" and "does ANY stored word START WITH this prefix?" Confusing the two is one of the most common trie implementation mistakes.\n\nsearch(word) - exact match, requires isEndOfWord at the final node:\n  search(word) {\n      let current = this.#root;\n      for (const char of word) {\n          if (!current.children.has(char)) return false;       // path does not exist at all\n          current = current.children.get(char);\n      }\n      return current.isEndOfWord;     // path exists, but ONLY a real match if marked end-of-word\n  }\n\nstartsWith(prefix) - prefix match, does NOT require isEndOfWord:\n  startsWith(prefix) {\n      let current = this.#root;\n      for (const char of prefix) {\n          if (!current.children.has(char)) return false;\n          current = current.children.get(char);\n      }\n      return true;     // the PATH exists - that is all that matters, regardless of isEndOfWord\n  }\n\nThe subtle gotcha - search("car") can be FALSE even when "card" is stored:\n  If only "card" was ever inserted (never "car" by itself), the path c→a→r DOES exist in the\n  trie - but the "r" node\'s isEndOfWord is false, because "car" itself was never marked as a\n  complete word. search("car") correctly returns false in that case, while startsWith("car")\n  correctly returns true, because "card" genuinely does start with "car".\n\nWhy this distinction matters:\n  search() answers "is this a real, valid word?" - exactly what a spell-checker needs.\n  startsWith() answers "could anything useful exist down this path?" - exactly what\n  autocomplete (the next major slide) needs, since it cares about every word built ON a prefix,\n  not whether the prefix itself happens to also be a complete word.',
    bullets: [
      '🔍 search(word): walks the path AND requires isEndOfWord = true at the final node - exact match only',
      '🌿 startsWith(prefix): walks the path, but does NOT check isEndOfWord - "does this path exist at all?"',
      '⚠️ Gotcha: search("car") can be FALSE even when "card" is stored, if "car" alone was never inserted',
      '🎯 search() answers "is this a real word?" (spell-check); startsWith() answers "could something exist here?" (autocomplete)',
    ],
    tip: 'A useful mental model: search() and startsWith() share the EXACT same "walk the path" loop - the only difference is the very last line, checking isEndOfWord or not. This mirrors the BST lesson\'s observation that preorder/inorder/postorder share one recursive skeleton, differing only in where one specific check or action sits. Recognizing "same loop, one differing detail" is a recurring, transferable pattern across nearly every structure in this course.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'The trie method that returns true whenever the character path exists at all - regardless of whether isEndOfWord is set on the final node - is called __________, the operation autocomplete is built on.',
    codeParts: ['// __________ only checks that the PATH exists - never checks isEndOfWord:\n\nclass Trie {\n    search(word) {\n        let current = this.root;\n        for (const char of word) {\n            if (!current.children.has(char)) return false;\n            current = current.children.get(char);\n        }\n        return current.isEndOfWord;     // exact match required\n    }\n\n    ', '(prefix) {\n        let current = this.root;\n        for (const char of prefix) {\n            if (!current.children.has(char)) return false;\n            current = current.children.get(char);\n        }\n        return true;     // path exists - that is ALL ', ' requires\n    }\n}\n\n// If only "card" is stored: search("car") → false, but ', '("car") → true'],
    answer: 'startsWith',
    tiles: ['startsWith', 'search', 'insert', 'delete'],
  },
  {
    type: 'theory',
    title: 'Why Tries Beat Hash Tables and BSTs for Prefixes ⚖️',
    text: 'Recall the BST lesson explicitly flagging "a hash table cannot do range queries or ordered operations" as one of its central limitations. Prefix queries on strings reveal an analogous, equally important gap - one that a trie closes specifically and completely.\n\nThe task: "find every stored word starting with \'ca\'."\n\n  HASH TABLE:  there is NO way to do this without checking EVERY single stored key one by one\n    - O(n × L), since each of the n keys must be compared character-by-character against the\n    prefix. The hash table\'s entire design (scattering keys with no relationship to each other)\n    makes this fundamentally impossible to do efficiently, exactly like its inability to do\n    range queries on numeric keys.\n\n  BST OF STRINGS:  could attempt a range-query-style approach, but every comparison at every\n    node requires a full STRING comparison (itself O(L)) - and the tree is balanced by overall\n    string ORDER, not by shared prefix structure, so finding "everything starting with ca" is\n    still awkward and not nearly as direct as a trie\'s approach.\n\n  TRIE:  walk DIRECTLY to the node representing "ca" - O(L) for the prefix\'s length - then\n    collect every complete word in the subtree below it. Total cost: O(L + results) - the\n    length of the prefix, plus exactly as much work as there are actual matching words to\n    collect. No wasted comparisons against words that do not match at all.\n\nThe direct parallel to two earlier lessons:\n  Just as a BST closed the "no range queries" gap a hash table left open, a trie closes the\n  "no efficient prefix queries" gap that BOTH a hash table AND a (string-keyed) BST leave open\n  - a third, specialized structure for a third, specific kind of question.',
    bullets: [
      '🚫 Hash table: finding all keys with a given prefix requires checking EVERY key - O(n × L), no shortcut exists',
      '🌳 BST of strings: technically possible, but awkward - full string comparisons at every node, not prefix-aware',
      '✅ Trie: walk directly to the prefix\'s node (O(L)), then collect matching words below it - O(L + results)',
      '🔁 The same "specialized structure closes a specific gap" pattern as BST-vs-hash-table, now for prefix queries specifically',
    ],
    tip: "This is the third time this course has built toward the same realization from a different angle: a hash table is excellent at ONE specific thing (exact key lookup) and genuinely bad at several others (ordering, ranges, and now prefixes) - not because it is a poorly designed structure, but because its entire design deliberately optimizes for that one thing at the cost of everything else. Tries are the structure that picks up the prefix-query torch specifically, in exactly the same way a BST picked up the range-query torch two lessons ago.",
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: "A trie's insert, search, and prefix-query costs all depend ONLY on the __________ of the string involved - completely independent of how many OTHER words are already stored, unlike every other structure in this course.",
    codeParts: ['// Trie operations depend ONLY on the string\'s __________ - never on how many words exist:\n\n// Inserting into a trie with 10 words costs the SAME as inserting into one with 10 million -\n// both cost O(L), where L is the ', " of the word being inserted, not the trie's total size.\n\nfunction insert(trie, word) {\n    // ... walks exactly word.", ' characters, regardless of trie size ...\n}\n\n// Compare to a BST, where cost depends on the TREE\'S height (and therefore its total ', ' (node count) too) -\n// a trie genuinely never has that dependency.'],
    answer: 'length',
    tiles: ['length', 'count', 'size', 'depth'],
  },
  {
    type: 'theory',
    title: 'Autocomplete - Finding All Words with a Given Prefix 📱',
    text: 'Autocomplete is the trie\'s signature real-world application: given a prefix, find every complete word stored that begins with it - exactly the operation behind phone keyboards, search bars, and IDE code completion.\n\nThe full implementation - walk to the prefix, then collect everything below it:\n  getWordsWithPrefix(prefix) {\n      let current = this.#root;\n      for (const char of prefix) {\n          if (!current.children.has(char)) return [];     // nothing starts with this prefix at all\n          current = current.children.get(char);\n      }\n      const results = [];\n      this.#collectWords(current, prefix, results);          // gather every word in this subtree\n      return results;\n  }\n\n  #collectWords(node, currentWord, results) {\n      if (node.isEndOfWord) results.push(currentWord);          // found a complete word - record it\n      for (const [char, child] of node.children) {\n          this.#collectWords(child, currentWord + char, results);   // recurse, extending the path\n      }\n  }\n\nTracing getWordsWithPrefix("ca") on a trie containing "cat", "car", "card", "cap":\n  Walk to the "a" node (via c→a). Then DFS everything below it, building up the word as we go:\n    "cat"  (path continues a→t, isEndOfWord true)\n    "car"  (path continues a→r, isEndOfWord true)\n    "card" (path continues a→r→d, isEndOfWord true)\n    "cap"  (path continues a→p, isEndOfWord true)\n  getWordsWithPrefix("ca") → ["cat", "car", "card", "cap"]\n\nWhy this is exactly how real autocomplete systems work:\n  Phone keyboards, browser address bars, and IDE autocomplete all perform essentially this\n  exact operation - walk to the typed-so-far prefix\'s node, then surface the most relevant\n  complete words found in the subtree below it (often ranked by frequency or recency, an\n  enhancement layered on top of this same core trie traversal).',
    bullets: [
      '📱 Autocomplete: walk to the prefix\'s node (O(L)), then DFS the subtree collecting every complete word',
      '🔤 Reconstruct each found word by extending the current path string with each character as you recurse',
      '⚡ Total cost: O(L + results) - proportional to the prefix length plus the actual number of matches found',
      '🌍 This exact operation powers phone keyboards, browser search bars, and IDE code completion',
    ],
    tip: 'Notice that #collectWords() is just ordinary DFS from the Binary Trees and Graphs lessons, with one small addition: it builds up a STRING as it recurses, appending each character traversed so far, and records that string whenever it lands on a node with isEndOfWord = true. There is no new traversal technique here - it is the exact same recursive "visit, then recurse into children" shape you have used throughout this entire course, applied to a tree whose nodes happen to represent characters.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'While collecting words for autocomplete, the algorithm builds up the current __________ string as it recurses - appending one character for each step down - and records it whenever it reaches a node marked isEndOfWord.',
    codeParts: ['// The algorithm builds up the current __________ string as it recurses:\n\nfunction collectWords(node, current', ', results) {\n    if (node.isEndOfWord) results.push(current', ');    // record the completed ', '\n    for (const [char, child] of node.children) {\n        collectWords(child, current', " + char, results);   // extend the ", " by one character"],
    answer: 'path',
    tiles: ['path', 'prefix', 'word', 'branch'],
  },
  {
    type: 'theory',
    title: 'Deletion - Trickier Than It Looks 🗑️',
    text: 'Deleting a word from a trie cannot simply remove every node along its path - because some of those nodes might be SHARED with other words still stored in the trie. Removing them carelessly would corrupt every other word relying on that same shared prefix.\n\nThe problem, concretely:\n  Both "car" and "card" are stored:        c → a → r* → d*\n  Deleting "car" must NOT delete the c, a, or r nodes - "card" still needs them! The only\n  correct change is unsetting isEndOfWord on the "r" node (since "car" is no longer a complete\n  word), while leaving the entire c→a→r→d path fully intact for "card" to keep working.\n\nThe correct algorithm - only physically remove a node if it is safe to do so:\n  function deleteWord(node, word, depth = 0) {\n      if (depth === word.length) {\n          node.isEndOfWord = false;                              // unset - always safe to do\n          return node.children.size === 0;                         // tell the caller: can I be removed?\n      }\n      const char = word[depth];\n      const child = node.children.get(char);\n      if (!child) return false;                                     // word was not actually stored\n\n      const shouldDeleteChild = deleteWord(child, word, depth + 1);\n      if (shouldDeleteChild) {\n          node.children.delete(char);                                // safe - child has no other purpose\n      }\n      // A node can ONLY be removed if it has NO children left AND is not itself the end of\n      // some OTHER word - both conditions checked via the return value bubbling back up:\n      return node.children.size === 0 && !node.isEndOfWord;\n  }\n\nWhy this recursive "can I be removed?" check is necessary:\n  A node deep in a shared prefix (like "a" in "car"/"card"/"cat") must NEVER be removed while\n  ANY other word still depends on it - checked precisely by "does this node have children\n  remaining, or is it itself a complete word for something else?" If either is true, deletion\n  stops there, preserving everything else correctly.',
    bullets: [
      '🗑️ Deletion must NOT blindly remove every node on a word\'s path - some nodes are shared with other words',
      '✅ Always safe: unsetting isEndOfWord on the final node - that never affects any other word',
      '⚠️ A node may ONLY be physically removed if it has NO children remaining AND is not itself another word\'s end',
      "🔁 The check bubbles back up the recursion: each parent only deletes its child if the child reports it's safe",
    ],
    tip: 'This shared-prefix deletion problem is conceptually similar to the reference-counting challenge that comes up in memory management: a resource (here, a trie node) can only be freed once NOTHING ELSE still depends on it. The recursive "return whether it is safe to delete me" pattern shown here - having each level of recursion report a boolean upward, letting the PARENT decide whether to act on it - is a genuinely reusable technique any time a tree structure has nodes that might be shared or still-needed by something else.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'A trie node can only be physically removed if it has no remaining __________ AND is not itself the end of some other word - removing a node that still has one would corrupt every other word depending on it.',
    codeParts: ['// A node can only be removed if it has no remaining __________:\n\nfunction deleteWord(node, word, depth = 0) {\n    if (depth === word.length) {\n        node.isEndOfWord = false;\n        return node.', '.size === 0;     // safe to remove only if no ', " remain\n    }\n    const char = word[depth];\n    const child = node.", '.get(char);\n    if (!child) return false;\n\n    const shouldDeleteChild = deleteWord(child, word, depth + 1);\n    if (shouldDeleteChild) node.', '.delete(char);\n\n    return node.', '.size === 0 && !node.isEndOfWord;\n}'],
    answer: 'children',
    tiles: ['children', 'parent', 'siblings', 'word'],
  },
  {
    type: 'theory',
    title: 'Space Complexity and Compressed Tries 💾',
    text: "Tries make a real, sometimes costly memory trade-off: they can use MORE space than alternatives for certain datasets, because every shared prefix character becomes its own full node - and production systems have developed compression techniques to address this directly.\n\nWhy a plain trie can be memory-hungry:\n  Each character of every distinct path becomes a real TrieNode object, each holding a full\n  Map (even an empty one costs some memory) plus a boolean. For a dictionary with very few\n  shared prefixes, or very long, mostly-unique words, this per-character overhead can add up\n  to noticeably more memory than a flat array of strings or a hash table would use.\n\nCompressed tries (also called radix trees or Patricia tries):\n  The key insight: a long CHAIN of nodes where every single node has EXACTLY ONE child can be\n  merged into ONE node holding the entire substring, instead of one node per character.\n\n  Plain trie for just the single word \"hello\":      Compressed: ONE node holding \"hello\":\n      h → e → l → l → o*          (5 separate nodes)        \"hello\"*       (1 node)\n  // If \"hello\" is the ONLY word sharing this path (no other word branches off partway through\n  // it), there is no benefit to splitting it into 5 separate single-child nodes - merging them\n  // into one node holding the whole substring saves four nodes' worth of overhead, with zero\n  // loss of correctness, since the path was never actually branching anyway.\n\nWhy this matters in real systems:\n  Compressed tries are the standard choice in memory-constrained or performance-critical\n  real-world systems - exactly the structures covered in the next slide's networking example,\n  where the overhead of a plain, uncompressed trie would be unacceptable at the scale involved.",
    bullets: [
      '💾 Plain tries can use MORE memory than alternatives - one full node per character, even along non-branching chains',
      '🗜️ A compressed trie (radix tree / Patricia trie) merges chains of single-child nodes into one node holding a substring',
      '✅ Compression loses no information or correctness - it only removes genuinely redundant intermediate nodes',
      '🏭 Production systems facing tight memory or performance constraints typically use compressed tries, not plain ones',
    ],
    tip: 'Recognizing when compression helps versus when it does not is itself a useful skill: a dictionary of many SHORT, overlapping words (like common English words) benefits less from compression, since most paths genuinely branch frequently. A dataset of long, mostly UNIQUE strings with few shared prefixes (like the IP-address routing tables covered next) benefits enormously, since long non-branching chains are common - exactly where a plain trie wastes the most space relative to a compressed one.',
  },
  {
    type: 'theory',
    title: 'Real-World Applications of Tries 🌍',
    text: 'Tries quietly power several systems you interact with daily, plus one specific, performance-critical networking application that essentially requires this exact structure.\n\nAutocomplete and search suggestions - already covered in depth:\n  Phone keyboards, browser address bars, search engines, and IDE code completion all use a\n  trie (often compressed, and often layered with frequency/recency ranking) at their core.\n\nSpell checkers:\n  search() checks whether a typed word exists at all; when it does not, exploring NEARBY paths\n  in the trie (one character substituted, inserted, or removed) efficiently surfaces plausible\n  correction candidates - far cheaper than comparing the misspelled word against an entire\n  dictionary one entry at a time.\n\nIP routing - "longest prefix match," a critical real-world networking application:\n  Internet routers must decide, for every packet, which OUTGOING path most specifically matches\n  its destination address - using the LONGEST matching prefix among many candidate routes\n  stored in a routing table. Routers store these address prefixes in a (typically compressed)\n  trie built on the BINARY representation of IP addresses, walking bit-by-bit to find the\n  longest matching prefix in time proportional only to the address LENGTH - not to how many\n  routing entries exist, exactly the same length-independent property covered earlier.\n\nWord games and puzzle solvers:\n  Boggle and Scrabble-solving programs use a trie of the valid dictionary to efficiently prune\n  impossible paths during search - the instant a partial sequence of letters has NO path in the\n  trie at all (via startsWith()), that entire branch of the search can be abandoned immediately,\n  without ever checking it against individual dictionary words one by one.',
    bullets: [
      '⌨️ Autocomplete and search suggestions - phone keyboards, browsers, search engines, IDEs',
      '✏️ Spell checkers - exploring nearby trie paths efficiently surfaces correction candidates',
      '🌐 IP routing: "longest prefix match" - routers use a (usually compressed) trie on binary IP addresses',
      '🎮 Word game solvers (Boggle, Scrabble): startsWith() prunes impossible letter sequences instantly during search',
    ],
    tip: '"Longest prefix match" for IP routing is a particularly elegant real-world trie application worth understanding precisely: a router\'s job is to find, among potentially thousands of stored address ranges, the MOST SPECIFIC one matching a packet\'s destination - and walking a trie bit-by-bit naturally finds exactly that, since longer matching paths are always found by continuing deeper into the trie past where shorter matches stopped. This is a direct, production-critical, internet-scale application of the exact "walk character (or bit) by character" idea this entire lesson has built up from scratch.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'Internet routers decide where to send each packet using a technique called __________ prefix match - finding the MOST SPECIFIC matching address range among many candidates stored in a trie built on binary IP addresses.',
    codeParts: ["// Routers find the __________ matching prefix among many candidate routes:\n\n// Routing table entries (stored as prefixes in a trie, built on binary IP addresses):\n//   10.0.0.0/8       (matches anything starting with these 8 bits)\n//   10.20.0.0/16     (matches anything starting with these MORE SPECIFIC 16 bits)\n//   10.20.30.0/24    (matches anything starting with these EVEN MORE SPECIFIC 24 bits)\n\n// For a packet headed to 10.20.30.5, the router wants the ", " matching entry - 10.20.30.0/24 -\n// because walking the trie naturally reaches the ", " match by continuing as deep as possible.\n\n// This 'find the ", " matching prefix' rule is exactly why IP routing uses tries, not hash tables."],
    answer: 'longest',
    tiles: ['longest', 'shortest', 'exact', 'first'],
  },
  {
    type: 'theory',
    title: 'Trie vs Hash Table vs BST - The Final Decision Guide 🤔',
    text: 'With every string-and-key-storage structure from this course now covered, here is the complete, final decision guide for choosing between them.\n\n                    HASH TABLE              BST                      TRIE\n  Best for             exact key lookup        ordered/range queries     STRING prefix operations\n  Lookup cost            O(1) average             O(log n) if balanced     O(L) - length of the string\n  Supports order?         NO                       YES - sorted iteration    only by prefix, not full sort\n  Supports prefixes?      NO - O(n×L) full scan     awkward, not direct        YES - its core specialty\n  Works on any key type?  YES - any hashable value   YES - any comparable value  STRINGS (or sequences) only\n\nThe deciding questions, in order:\n  1. Do you need fast lookup by an ARBITRARY key type (numbers, objects), with no need for\n     order or prefixes? → a HASH TABLE\n  2. Do you need SORTED iteration, range queries, or repeated min/max on COMPARABLE keys? → a\n     (self-balancing) BST\n  3. Are your keys specifically STRINGS, and do you need prefix-based operations - autocomplete,\n     "does anything start with X," spell-checking, longest-prefix-match? → a TRIE\n\nThe one-line summary for this entire lesson:\n  A trie is not a general-purpose replacement for a hash table or a BST - it is a SPECIALIST,\n  built for exactly one family of questions (character-by-character, prefix-based questions\n  about strings) that the other two structures simply were never designed to answer well.\n  Recognizing "this problem is fundamentally about string PREFIXES" is the signal to reach for\n  a trie; recognizing anything else points back to the hash table or BST instead.',
    bullets: [
      '🔑 Hash table: best for exact-key lookup on ANY key type, no order, no prefix support - O(1) average',
      '🌳 BST: best for ordered/range queries on comparable keys - O(log n) if balanced',
      '🔤 Trie: the specialist for STRING prefix operations - autocomplete, spell-check, longest-prefix-match - O(L)',
      '🎯 The signal for a trie: the problem is fundamentally about prefixes or character-by-character string matching',
    ],
    tip: 'This decision guide completes a three-part arc that has run across the Hash Tables, Binary Search Trees, and now Tries lessons: each one is a SPECIALIST, deliberately optimized for a different family of operations (exact lookup, ordered/range queries, and string-prefix queries, respectively) at the cost of being weaker at the other two. There is no single "best" structure among them - there is only the structure whose specialty matches what your specific problem actually needs, and you now have all three specialists, plus a clear sense of when to reach for each one.',
  },
  {
    type: 'complete',
    title: 'Lesson Complete! 🎉',
    text: "Outstanding - you've mastered Tries and String Structures at full depth!\n\n✅ What is a trie - a tree where each node is one character; root-to-node paths spell out prefixes; shared prefixes (like \"ca\" in \"cat\"/\"car\"/\"card\") are stored once, not duplicated\n✅ Trie node structure - a children Map (character → child node) plus an isEndOfWord boolean; the flag is essential for distinguishing a real word from a mere prefix of a longer one\n✅ isEndOfWord - the flag marking a complete word's end; \"car\" and \"card\" both being valid words sets this flag on two separate, independent nodes\n✅ Insertion - walk character by character, creating missing nodes, reusing existing shared prefixes automatically; O(L), completely independent of how many other words are stored\n✅ search vs startsWith - search() requires isEndOfWord at the final node (exact match); startsWith() only requires the path to exist (prefix match) - the gotcha: search(\"car\") can be false even when \"card\" is stored\n✅ startsWith - the prefix-matching operation autocomplete is built on; checks only that the character path exists, never isEndOfWord\n✅ Tries vs hash tables/BSTs for prefixes - a hash table needs O(n×L) to find prefix matches (no shortcut exists); a trie does it in O(L + results) by walking directly to the prefix's node\n✅ length - the one thing trie operation cost depends on; insert/search/prefix-query cost is governed by the string's length, never by how many other words exist\n✅ Autocomplete - walk to the prefix's node, then DFS the subtree collecting every complete word, building up the result string as you recurse; powers phone keyboards, browsers, and IDEs\n✅ path - the string built up character by character while collecting autocomplete results, recorded whenever a node marked isEndOfWord is reached\n✅ Deletion - never blindly remove nodes along a word's path; only physically remove a node if it has no remaining children AND is not itself another word's end\n✅ children - the property checked (must be empty) before a trie node can be safely, physically removed during deletion\n✅ Space complexity and compression - plain tries can use more memory than alternatives; compressed tries (radix trees/Patricia tries) merge non-branching chains into one node holding a substring, saving overhead with zero loss of correctness\n✅ Real-world applications - autocomplete, spell-checkers, word game solvers (Boggle/Scrabble), and IP routing's \"longest prefix match\" on binary address tries\n✅ longest - the specific prefix-match rule IP routers use to pick the most specific matching address range among many candidates\n✅ Final decision guide - hash table for exact-key lookup, BST for ordered/range queries, trie for string-prefix operations - three specialists, each built for a different family of questions",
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

export default function DSTriesLessonPage() {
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
