import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

const MAX_HEARTS = 5;

const SLIDES = [
  {
    type: 'theory',
    title: 'What Is a Binary Search Tree? - The Ordering Rule 🔍',
    text: 'A Binary Search Tree (BST) is a binary tree with one extra, powerful rule: for EVERY node, every value in its LEFT subtree is smaller, and every value in its RIGHT subtree is larger. This single rule is what turns a plain binary tree into a structure that supports fast, ordered search.\n\nThe formal BST property:\n  For every node N:\n      every value in N.left\'s ENTIRE subtree  <  N.value\n      every value in N.right\'s ENTIRE subtree  >  N.value\n  This applies RECURSIVELY at every node - not just to immediate children.\n\nA valid BST:\n            8\n           / \\\n          3   10\n         / \\    \\\n        1   6    14\n  // Check node 3: its subtree {1, 3, 6} are all < 8 ✅. Check node 10: its subtree {10, 14}\n  // are all > 8 ✅. The rule holds at every single node, not just at the root.\n\nThe classic mistake - checking only IMMEDIATE children, not the WHOLE subtree:\n            8\n           / \\\n          3   10\n             /\n            9      ❌ INVALID - 9 is less than 10 (fine, locally) but 9 is GREATER than 8\n                       (the root), so it must NOT appear in the root\'s RIGHT subtree at all\n  // Locally, 9 < 10 looks correct. GLOBALLY, the root\'s rule ("everything right is > 8") is\n  // violated. A correct BST validator must check the GLOBAL rule, not just local parent/child\n  // comparisons - a later slide in this lesson covers exactly how to validate this correctly.\n\nWhy this one rule is so powerful:\n  The ordering rule means that at EVERY node, you can immediately rule out an entire subtree\n  just by comparing the target to that node\'s value - no need to search both sides, unlike the\n  plain binary tree from the previous lesson. That single comparison is the seed of every\n  algorithm in this lesson.',
    bullets: [
      '🔍 BST rule: at every node, the ENTIRE left subtree is smaller, the ENTIRE right subtree is larger',
      '🌍 The rule is GLOBAL, not just local - a node\'s value must respect every ancestor\'s rule too',
      '🚫 Classic bug: checking only "is left child < parent < right child" misses violations deeper in the tree',
      '⚡ The payoff: one comparison per node can eliminate an entire subtree from consideration - search/insert/delete in O(height)',
    ],
    tip: 'The BST property is best understood as a CONTRACT every node must honor forever, not just a fact that happens to be true at creation time. Every insert and delete algorithm in this lesson is designed specifically to PRESERVE this contract - if you ever write BST code that could leave the tree in a state violating it, even temporarily in a buggy intermediate step, every other operation built on top of that assumption (search, range queries, sorted traversal) will silently produce wrong answers.',
  },
  {
    type: 'theory',
    title: 'BST Search - Eliminating Half the Tree Each Step 🔎',
    text: 'Searching a BST exploits the ordering rule directly: at each node, ONE comparison tells you which entire subtree to ignore completely, instead of checking both, as the plain binary tree from the previous lesson had to.\n\nThe full implementation:\n  function search(node, target) {\n      if (!node) return null;                    // ran out of tree - not found\n      if (target === node.value) return node;      // found it!\n      if (target < node.value) return search(node.left, target);    // ignore the RIGHT subtree entirely\n      return search(node.right, target);                              // ignore the LEFT subtree entirely\n  }\n\nTracing a search for 6:\n            8        ← 6 < 8, go LEFT (ignore the entire right subtree: 10, 14)\n           / \\\n          3   10      ← 6 > 3, go RIGHT (ignore everything left of 3: just node 1)\n         / \\    \\\n        1   6    14   ← 6 === 6, FOUND - only 3 comparisons, never touched 10, 14, or 1\n\nWhy this is O(height), not O(n):\n  Each comparison ELIMINATES one entire subtree - exactly like the plain binary tree\'s\n  contains() from the previous lesson, except THIS version never needs to check both sides.\n  For a balanced tree, that means O(log n) comparisons total; for a degenerate one (covered in\n  detail two slides from now), it can mean O(n) - the height, either way.\n\nThe direct comparison to the plain binary tree\'s search:\n  contains() on a plain binary tree (previous lesson) had no ordering rule to exploit, so it\n  HAD to check both subtrees - O(n) worst case, always. This BST search() checks only ONE\n  subtree per step, BECAUSE the ordering rule guarantees the answer cannot possibly be on the\n  other side - the exact gap that lesson explicitly promised this one would close.',
    bullets: [
      '🔎 BST search: ONE comparison per node decides which entire subtree to ignore',
      '⚡ Closes the exact gap from the previous lesson - plain binary tree search had to check BOTH sides',
      '📐 Cost is O(height) - O(log n) if balanced, O(n) if degenerate, exactly like every other BST operation',
      '🧭 target < node.value → go left; target > node.value → go right; target === node.value → found',
    ],
    tip: 'This is the exact same "halve the search space each step" idea behind binary search on a sorted array - a BST is, in a sense, a sorted array that has been reshaped into a tree specifically so that INSERTING and DELETING can also be fast, which a plain sorted array cannot offer (inserting into a sorted array requires shifting elements, an O(n) cost). A BST gives you the SEARCH speed of a sorted structure while also supporting fast modification - that combination is the entire reason this structure exists.',
  },
  {
    type: 'theory',
    title: 'BST Insertion - Finding the Correct Empty Spot 🌱',
    text: 'Inserting into a BST follows the exact same comparison logic as search - walk left or right based on comparisons - but instead of stopping at a match, you walk all the way down to an EMPTY spot and place the new node there.\n\nThe full implementation:\n  function insert(node, value) {\n      if (!node) return { value, left: null, right: null };    // found the empty spot - create it here\n      if (value < node.value) node.left  = insert(node.left, value);\n      else if (value > node.value) node.right = insert(node.right, value);\n      // (if value === node.value, many BSTs simply do nothing - no duplicates)\n      return node;\n  }\n\nTracing the insertion of 5 into the example tree:\n            8        ← 5 < 8, go LEFT\n           / \\\n          3   10      ← 5 > 3, go RIGHT\n         / \\    \\\n        1   6    14   ← 5 < 6, go LEFT - node 6 has no left child: EMPTY SPOT FOUND\n\n  Result - 5 becomes a NEW LEAF, as the left child of 6:\n            8\n           / \\\n          3   10\n         / \\    \\\n        1   6    14\n           /\n          5\n\nWhy insertion ALWAYS creates a new leaf (in a plain, unbalanced BST):\n  The recursive walk only ever stops when it reaches a null pointer - which, by definition, is\n  a position with no existing node, i.e. exactly where a leaf belongs. This is a structurally\n  important fact: a plain BST insert NEVER needs to rearrange any existing nodes, only attach\n  one new node at the bottom - which is also exactly why repeated insertion can quietly produce\n  a badly shaped tree, the subject of the very next slide.',
    bullets: [
      '🌱 Insertion reuses search\'s exact comparison logic, walking down until it finds an EMPTY spot',
      '🍃 A plain BST insert always creates a NEW LEAF - it never needs to rearrange existing nodes',
      '🔁 Recursive structure: smaller than this node → recurse left; larger → recurse right; null → place it here',
      '🚫 Most BST implementations simply ignore inserting a value that already exists - no duplicates',
    ],
    tip: 'The fact that "insertion always creates a new leaf, never rearranges anything" sounds like a purely positive property (simple, fast, O(height)) - but it is also precisely the property that allows a BST\'s shape to become arbitrarily bad depending on INSERTION ORDER, since nothing ever proactively reshapes the tree to stay balanced. The next slide makes this concrete with the worst possible insertion order, and it is exactly the problem the upcoming Balanced Trees (AVL/Red-Black) lesson solves by actively rearranging nodes during insertion instead of just attaching a leaf and leaving everything else alone.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'When searching or inserting into a BST, if the target value is SMALLER than the current node\'s value, you recurse __________ - because the BST rule guarantees everything smaller lives in that direction.',
    codeParts: ['// Smaller than this node → recurse __________; larger → recurse right:\n\nfunction search(node, target) {\n    if (!node) return null;\n    if (target === node.value) return node;\n    if (target < node.value) return search(node.', ', target);    // smaller - go ', '\n    return search(node.right, target);                                // larger - go right\n}\n\nfunction insert(node, value) {\n    if (!node) return { value, left: null, right: null };\n    if (value < node.value) node.', ' = insert(node.', ', value);     // smaller - attach on the ', '\n    else if (value > node.value) node.right = insert(node.right, value);\n    return node;\n}'],
    answer: 'left',
    tiles: ['left', 'right', 'up', 'down'],
  },
  {
    type: 'theory',
    title: 'The Danger of Sorted Insertion - Building a Degenerate BST ⚠️',
    text: 'Recall the degenerate (pathological) tree shape from the previous lesson - every node with only one child, height equal to the number of nodes. A plain BST can ACCIDENTALLY become exactly this shape, purely as a side effect of the ORDER values are inserted in.\n\nInserting 1, 2, 3, 4, 5 - already sorted - into an empty BST:\n  insert(1):  1\n  insert(2):  1                 // 2 > 1, becomes 1\'s RIGHT child - there is no other option\n               \\\n                2\n  insert(3):  1                 // 3 > 1 AND 3 > 2 - keeps going right, right, right...\n               \\\n                2\n                 \\\n                  3\n  ...continuing through 4 and 5:\n  1\n   \\\n    2\n     \\\n      3\n       \\\n        4\n         \\\n          5\n  // FIVE nodes, height 4 - every node has exactly ONE child. This is the EXACT degenerate\n  // shape from the previous lesson, built purely by inserting sorted data into a plain BST.\n\nThe SAME five values, inserted in a different order (3, 1, 4, 2, 5):\n        3\n       / \\\n      1   4\n       \\    \\\n        2    5\n  // height 2, not 4 - dramatically shorter, holding the EXACT SAME five values. The data is\n  // identical; only the INSERTION ORDER changed, and the resulting shape (and performance)\n  // is completely different as a result.\n\nWhy this is a genuinely common, real-world trap:\n  Inserting records by an already-sorted key (timestamps in chronological order, auto-\n  incrementing IDs, alphabetically sorted names) is an extremely common real-world pattern -\n  and every one of those scenarios risks silently building a degenerate BST, turning every\n  expected O(log n) operation into an unexpected O(n) one, with no error or warning of any kind.',
    bullets: [
      '⚠️ Inserting already-sorted data into a plain BST produces a degenerate, linked-list-shaped tree',
      '📉 Same 5 values, sorted-order insertion: height 4. Shuffled-order insertion: height 2 - same data, different shape',
      '🚨 A real-world trap: timestamps, auto-incrementing IDs, and alphabetical names are all "already sorted" insert patterns',
      '🔮 This exact problem is what the upcoming Balanced Trees (AVL/Red-Black) lesson is specifically designed to solve',
    ],
    tip: 'This slide is the single most important motivation for everything covered in the rest of this Trees unit. A plain BST gives you NO guarantee about its own height - it is entirely a function of insertion order, which your code often does not control (data frequently arrives pre-sorted from some upstream source). Self-balancing trees exist specifically to remove this risk: they actively detect when an insertion would unbalance the tree and perform a small structural fix immediately, guaranteeing O(log n) height no matter what order the data arrives in - eliminating this entire class of silent performance trap.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'Inserting already-sorted data into a plain BST produces a __________ tree - every node with only one child, height equal to the number of nodes, with none of the speed advantages a tree normally provides.',
    codeParts: ['// Sorted insertion order produces a __________ tree - height = n, not log(n):\n\nlet root = null;\nfor (const value of [1, 2, 3, 4, 5]) {      // ALREADY SORTED input\n    root = insert(root, value);\n}\n\n// Result - a ', ' tree:\n// 1\n//  \\\n//   2\n//    \\\n//     3\n//      \\\n//       4\n//        \\\n//         5\n\n// Every node has only ONE child - this IS a ', " tree, just disguised with .left/.right pointers."],
    answer: 'degenerate',
    tiles: ['degenerate', 'balanced', 'complete', 'perfect'],
  },
  {
    type: 'theory',
    title: 'BST Deletion - The Three Cases 🗑️',
    text: 'Deletion is the trickiest BST operation, because removing a node must NEVER break the ordering rule for the nodes left behind. There are exactly three cases, based on how many children the node being deleted has.\n\nCASE 1 - deleting a LEAF (0 children): simply remove it.\n  Before:        8              delete(1):        8\n               /   \\                             /   \\\n              3    10                           3    10\n             / \\     \\                           \\     \\\n            1   6    14                           6    14\n  // Node 1 has no children - just set its parent\'s pointer to null. Nothing else to fix.\n\nCASE 2 - deleting a node with ONE child: splice it out, exactly like a linked-list removal.\n  Before:        8              delete(10):        8\n               /   \\                              /   \\\n              3    10                            3    14\n             / \\     \\                          / \\\n            1   6    14                        1   6\n  // Node 10 has one child (14) - 14 simply takes 10\'s place. The ordering rule still holds:\n  // 14 is still greater than everything in the left subtree.\n\nCASE 3 - deleting a node with TWO children: the hard case.\n  You cannot simply remove a two-children node - there is no single child to "promote" without\n  breaking the rule for the other one. The fix: find the IN-ORDER SUCCESSOR (the SMALLEST value\n  in the node\'s RIGHT subtree - found by going right once, then left as far as possible), COPY\n  that value into the node being deleted, then recursively delete the successor from its\n  ORIGINAL spot (where it is guaranteed to have at most one child, reducing to Case 1 or 2).\n  function deleteNode(node, value) {\n      if (!node) return null;\n      if (value < node.value) node.left = deleteNode(node.left, value);\n      else if (value > node.value) node.right = deleteNode(node.right, value);\n      else {\n          if (!node.left) return node.right;     // Case 1 or 2 - promote the existing child (or null)\n          if (!node.right) return node.left;\n          const successor = findMin(node.right);    // Case 3 - smallest value in the right subtree\n          node.value = successor.value;               // copy its value up\n          node.right = deleteNode(node.right, successor.value);   // remove the successor from its old spot\n      }\n      return node;\n  }',
    bullets: [
      '🗑️ Case 1 (leaf): simply remove it - no children to worry about',
      '🔗 Case 2 (one child): splice it out - its child takes its place, exactly like a linked-list removal',
      '🧩 Case 3 (two children): copy in the in-order SUCCESSOR\'s value, then delete the successor from its original spot',
      '✅ The successor (smallest of the right subtree) always reduces to Case 1 or 2 - never another two-children deletion',
    ],
    tip: 'It is worth noticing that Case 3 NEVER recurses into another genuine "two children" deletion - the successor (the leftmost node of the right subtree) can have, at most, a RIGHT child of its own (since it is the leftmost node, it has no left child by definition), which means deleting IT always lands in Case 1 or Case 2. This guarantees the recursion in deleteNode() always terminates in a bounded number of steps, and is exactly why "find the successor, copy its value, then delete the successor" is the standard, reliable way to implement BST deletion rather than something more complicated.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'When deleting a BST node with TWO children, you copy in the value of its in-order __________ - the smallest value in its right subtree - then delete that node from its original location instead.',
    codeParts: ["// Deleting a two-children node copies in its in-order __________'s value:\n\nfunction deleteNode(node, value) {\n    if (!node) return null;\n    if (value < node.value) node.left = deleteNode(node.left, value);\n    else if (value > node.value) node.right = deleteNode(node.right, value);\n    else {\n        if (!node.left) return node.right;\n        if (!node.right) return node.left;\n        const ", ' = findMin(node.right);    // smallest value in the RIGHT subtree\n        node.value = ', '.value;                // copy its value up into this node\n        node.right = deleteNode(node.right, ', '.value);   // then remove it from its OLD spot\n    }\n    return node;\n}'],
    answer: 'successor',
    tiles: ['successor', 'predecessor', 'parent', 'sibling'],
  },
  {
    type: 'theory',
    title: 'Finding Min and Max - Leftmost and Rightmost Nodes ⬅️➡️',
    text: 'Two small but essential BST helpers - finding the minimum and maximum value - are used constantly, including as the core building block of the deletion algorithm from the previous slide.\n\nfindMin - the SMALLEST value is always the LEFTMOST node:\n  function findMin(node) {\n      while (node.left) node = node.left;    // keep going left as far as possible\n      return node;\n  }\n\nfindMax - the LARGEST value is always the RIGHTMOST node:\n  function findMax(node) {\n      while (node.right) node = node.right;    // keep going right as far as possible\n      return node;\n  }\n\nTracing findMin on the example tree:\n            8\n           / \\\n          3   10      findMin(root):  8 → 3 → 1 (no left child - STOP)\n         / \\    \\     returns node 1 - and indeed, 1 IS the smallest value in the whole tree\n        1   6    14\n\nWhy this works - a direct consequence of the BST ordering rule:\n  Every step to the left moves to a STRICTLY SMALLER value (that is the entire BST rule). The\n  leftmost node, by definition, has no smaller value anywhere reachable from it - there is\n  nothing further left to check. The exact same logic, mirrored, guarantees the rightmost node\n  holds the maximum.\n\nWhy these are O(height), not O(n):\n  Both functions are simple loops that move down ONE level per iteration, at most height times\n  - for a balanced tree, that is O(log n); for the degenerate tree from two slides ago, it\n  could be the full O(n), exactly like every other BST operation in this lesson.',
    bullets: [
      '⬅️ findMin: keep following LEFT children - the leftmost node holds the smallest value, guaranteed by the BST rule',
      '➡️ findMax: keep following RIGHT children - the rightmost node holds the largest value',
      '🧩 findMin(node.right) is the exact helper used to find the in-order successor during two-children deletion',
      '⏱️ Both are O(height) - a simple loop moving down one level per step, same cost profile as every BST operation',
    ],
    tip: 'findMin and findMax are a great illustration of how a single structural invariant (the BST ordering rule) can make a whole family of operations almost trivially simple to implement correctly - there is no comparison logic needed at all, just "keep going in one direction until you cannot anymore." Any time you find yourself writing complex comparison logic to find an extreme value in a BST, it is worth double-checking whether a simpler "just follow one direction to the end" loop would do the same job, exactly as it does here.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'To find the LARGEST value in a BST, keep following __________ children until you reach a node with none - the BST ordering rule guarantees that node holds the maximum value in the entire tree.',
    codeParts: ['// findMax keeps following __________ children until none remain:\n\nfunction findMax(node) {\n    while (node.', ') node = node.', ';    // keep going ', ' as far as possible\n    return node;\n}\n\n//            8\n//           / \\\n//          3   10\n//         / \\    \\\n//        1   6    14\nfindMax(root);   // walks 8 → 10 → 14 (no ', " child) - returns node 14, the maximum"],
    answer: 'right',
    tiles: ['right', 'left', 'up', 'down'],
  },
  {
    type: 'theory',
    title: 'BST Big-O - Comparing Every Structure in This Course So Far ⏱️',
    text: 'With BSTs covered, here is a complete comparison across every structure studied in this Data Structures course so far - the single most useful reference table for deciding which one to reach for.\n\n                    ARRAY            LINKED LIST       HASH TABLE          BST (balanced)\n  Search             O(n)              O(n)               O(1) avg            O(log n)\n  Insert (anywhere)   O(n)              O(1)*               O(1) avg            O(log n)\n  Delete              O(n)              O(1)*               O(1) avg            O(log n)\n  Min/Max              O(n)              O(n)                O(n)                O(log n)\n  Sorted iteration     needs a sort      needs a sort         needs a sort         O(n), already sorted (inorder!)\n  Range query           O(n) scan         O(n) scan            O(n) scan            O(log n + results)\n  * O(1) only at an ALREADY-KNOWN position (e.g. the head) - finding an arbitrary position is still O(n)\n\nThe column that makes a BST genuinely unique:\n  A hash table beats a BALANCED BST on raw search/insert/delete speed - O(1) average versus\n  O(log n). But a hash table has ZERO sense of ORDER: it cannot answer "what is the smallest\n  value?", "give me everything between 10 and 50," or "what comes right after this value?" in\n  better than O(n). A BST answers ALL of those in O(log n) (or O(log n + k) for a range query\n  returning k results) - this is precisely the gap the Hash Tables lesson flagged as "when NOT\n  to use a hash table."\n\nThe catch - "balanced" is doing a lot of work in that table:\n  Every O(log n) entry above assumes the BST is reasonably balanced. As the sorted-insertion\n  slide demonstrated, a plain BST offers NO such guarantee on its own - which is exactly why\n  the next lesson, on self-balancing trees, exists.',
    bullets: [
      '⏱️ Balanced BST: O(log n) search/insert/delete/min/max - between an array\'s O(n) and a hash table\'s O(1) average',
      '🏆 Hash table wins on raw speed; BST wins on ORDER - sorted iteration, range queries, min/max, successor/predecessor',
      '📐 Sorted iteration is FREE on a BST (inorder traversal) - arrays/linked lists/hash tables all need an explicit O(n log n) sort',
      '⚠️ Every BST O(log n) figure assumes balance - a plain BST does not guarantee this on its own',
    ],
    tip: 'This comparison table is worth memorizing as a single decision rule: reach for a hash table when you ONLY care about "fetch by key, as fast as possible" and order is irrelevant; reach for a BST the moment you need ANY of "sorted iteration," "range between two values," "find the closest value above/below X," or "repeatedly find the min/max" - because a hash table genuinely cannot do any of those efficiently, no matter how fast its plain key lookup is. The choice is rarely "which is faster" in the abstract; it is "which OPERATIONS does my actual problem need."',
  },
  {
    type: 'theory',
    title: 'BST-Specific Queries - Range Search, Successor, and Predecessor 🔢',
    text: 'Because a BST maintains a global ordering, it can answer several queries efficiently that a hash table simply cannot - these "ordered queries" are the real differentiator between the two structures.\n\nRange query - find every value between low and high, skipping irrelevant subtrees entirely:\n  function rangeQuery(node, low, high, result = []) {\n      if (!node) return result;\n      if (node.value > low) rangeQuery(node.left, low, high, result);     // only explore left if it COULD matter\n      if (node.value >= low && node.value <= high) result.push(node.value);\n      if (node.value < high) rangeQuery(node.right, low, high, result);    // only explore right if it COULD matter\n      return result;\n  }\n  rangeQuery(root, 4, 12);   // [6, 8, 10] - skips the subtrees rooted at 1 and 14 entirely, without visiting them\n\nIn-order successor of an arbitrary node - "what comes right after this value?":\n  function successor(root, target) {\n      let current = search(root, target);\n      if (current.right) return findMin(current.right);    // has a right child - successor is its leftmost descendant\n      // otherwise, walk UP from the root tracking the most recent "went right" ancestor - omitted here for brevity\n  }\n  // For node 6 in the example tree, the successor is 8 - the next value in sorted (inorder) order\n\nWhy "skip an entire subtree" makes range queries efficient:\n  The same ordering rule that makes search O(log n) lets rangeQuery() PROVE, without visiting a\n  single node inside it, that an entire subtree falls completely outside [low, high] - and\n  therefore skip it. The total cost becomes O(log n + k), where k is the number of results -\n  proportional to the ANSWER size, not the whole tree\'s size.\n\nWhy a hash table cannot do any of this:\n  A hash table\'s whole design deliberately scatters keys across buckets with NO relationship to\n  their relative order - there is no way to ask "what subset of buckets could possibly contain\n  values between 10 and 50" without checking every single bucket. Ordered queries require an\n  ordered structure; a BST is exactly that.',
    bullets: [
      '🔢 Range query: prove an entire subtree is outside [low, high] and skip it - never visit those nodes at all',
      '⚡ Range query cost: O(log n + k) - proportional to the ANSWER size, not the whole tree',
      '➡️ In-order successor: "what comes next, in sorted order?" - found via findMin of the right subtree (or an ancestor walk)',
      '🚫 A hash table cannot answer ANY of these efficiently - it has no concept of relative order between keys at all',
    ],
    tip: 'The "prove a subtree is irrelevant and skip it entirely" trick in rangeQuery() is a recurring algorithmic pattern worth recognizing by name: it is a form of PRUNING, the same general idea behind alpha-beta pruning in game-playing algorithms and branch-and-bound in optimization. Whenever a structure\'s invariant (here, the BST ordering rule) lets you mathematically guarantee an entire branch of exploration cannot contain anything useful, skipping it outright - rather than checking it and discarding the result - is what turns an otherwise O(n) search into something proportional only to the useful work actually being done.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: "A BST range query can skip an entire subtree without visiting it, whenever that subtree's values are provably outside the requested __________ - this pruning is what makes range queries efficient instead of a full O(n) scan.",
    codeParts: ['// A subtree can be skipped once it is provably outside the requested __________:\n\nfunction rangeQuery(node, low, high, result = []) {\n    if (!node) return result;\n    if (node.value > low) rangeQuery(node.left, low, high, result);     // only if it could be inside the ', '\n    if (node.value >= low && node.value <= high) result.push(node.value);\n    if (node.value < high) rangeQuery(node.right, low, high, result);    // only if it could be inside the ', '\n    return result;\n}\n\nrangeQuery(root, 4, 12);   // [6, 8, 10] - anything outside the [4, 12] ', ' is skipped, never visited'],
    answer: 'range',
    tiles: ['range', 'bounds', 'interval', 'window'],
  },
  {
    type: 'theory',
    title: 'Validating a BST - Checking the GLOBAL Property Correctly ✅',
    text: 'Determining whether a given binary tree actually satisfies the BST property sounds simple, but the naive approach (checking only immediate parent/child comparisons) is a famous, subtle bug - exactly the trap shown in this lesson\'s very first slide.\n\nThe WRONG approach - only checking immediate children:\n  function isBSTWrong(node) {\n      if (!node) return true;\n      if (node.left && node.left.value > node.value) return false;\n      if (node.right && node.right.value < node.value) return false;\n      return isBSTWrong(node.left) && isBSTWrong(node.right);\n  }\n  // FAILS on the tricky example from slide 1: 8 → right → 10 → left → 9. Locally, 9 < 10 looks\n  // fine - but 9 violates the ROOT\'s rule (everything right of 8 must be > 8, which 9 satisfies\n  // here, so this SPECIFIC example would actually pass) - the real failure mode is when a\n  // deeper descendant violates an ANCESTOR two or more levels up, which local-only checks miss.\n\nThe CORRECT approach - pass down a valid (min, max) range to each recursive call:\n  function isBST(node, min = -Infinity, max = Infinity) {\n      if (!node) return true;\n      if (node.value <= min || node.value >= max) return false;     // violates an ANCESTOR\'s rule\n      return isBST(node.left, min, node.value) &&    // left subtree: must stay BELOW this node\'s value\n             isBST(node.right, node.value, max);       // right subtree: must stay ABOVE this node\'s value\n  }\n  // Each recursive call NARROWS the valid range - by the time you are several levels down, the\n  // (min, max) window correctly reflects EVERY ancestor\'s constraint, not just the immediate parent.\n\nAn alternative, equally correct approach - inorder traversal must be strictly increasing:\n  function isBSTByInorder(root) {\n      const values = inorder(root);    // from the previous lesson\n      for (let i = 1; i < values.length; i++) {\n          if (values[i] <= values[i - 1]) return false;    // any non-increase breaks the BST property\n      }\n      return true;\n  }\n  // This works BECAUSE of the exact relationship from the previous lesson: a valid BST\'s\n  // inorder traversal is always sorted - so checking "is the output sorted?" is equivalent to\n  // checking "is this actually a valid BST?"',
    bullets: [
      '🚫 Naive validation (checking only immediate parent/child pairs) misses violations from non-adjacent ancestors',
      '✅ Correct approach: pass down a narrowing (min, max) valid range at each recursive call',
      '🔢 Equally correct alternative: inorder traversal must be strictly increasing - directly using the previous lesson\'s property',
      '🎯 Both correct approaches enforce the GLOBAL rule, not just a local snapshot at each individual node',
    ],
    tip: '"Validate a Binary Search Tree" is one of the most commonly asked technical interview questions specifically BECAUSE the naive, locally-correct-looking solution is wrong in a way that is easy to miss without a tricky test case. The (min, max) bounds-passing technique generalizes well beyond this one problem: any time a recursive validity check needs to enforce a constraint that originates several levels UP the tree (not just from the immediate parent), passing progressively narrowing bounds DOWN through the recursion is the standard, reliable fix.',
  },
  {
    type: 'theory',
    title: 'Real-World Uses of Binary Search Trees 🌍',
    text: 'BSTs (almost always in a self-balancing form, previewed here and covered fully next lesson) power several structures and features you rely on regularly.\n\nLanguage standard libraries - sorted maps and sets:\n  Java\'s TreeMap and TreeSet, C++\'s std::map and std::set, and similar "sorted" collection\n  types in many languages are implemented internally as a SELF-BALANCING BST (typically a\n  Red-Black tree) specifically to offer O(log n) operations PLUS sorted iteration and range\n  queries - exactly the properties this lesson has been building toward.\n\nDatabase indexes:\n  Many database index structures are B-trees - a generalization of a BST where each node can\n  have MORE than two children, specifically tuned to minimize slow disk reads rather than\n  in-memory comparisons. The core ordering idea is the same one covered in this entire lesson,\n  adapted for a different performance bottleneck (disk I/O instead of comparisons).\n\nAutocomplete and spell-check (a partial fit):\n  While a specialized structure called a Trie (covered in a later lesson) is usually the better\n  fit for prefix-based text search, ordered structures like BSTs are sometimes used for simpler\n  "find the closest matching word alphabetically" features.\n\nWhere this lesson leads next - the two big follow-ups:\n  SELF-BALANCING BSTs (AVL trees, Red-Black trees - the very next lesson) solve this lesson\'s\n  central problem: they actively rearrange nodes during insertion/deletion to GUARANTEE O(log n)\n  height, no matter what order data arrives in - removing the sorted-insertion danger entirely.\n  HEAPS (the lesson after that) are a DIFFERENT tree-based structure that gives up full ordering\n  in exchange for extremely fast access to JUST the minimum (or maximum) - useful when you only\n  ever need the single best/worst item, not arbitrary range queries.',
    bullets: [
      '📚 Java TreeMap/TreeSet, C++ std::map/std::set: typically self-balancing BSTs (Red-Black trees) under the hood',
      '🗄️ Database indexes: B-trees, a multi-child generalization of the same ordering idea, tuned for disk I/O',
      '🔮 Self-balancing BSTs (next lesson): guarantee O(log n) height regardless of insertion order',
      '⛰️ Heaps (a later lesson): a different tree, optimized purely for fast min/max access, not full ordering',
    ],
    tip: 'It is worth being precise about something many learners blur together: a "balanced tree" and a "self-balancing tree" are not quite the same claim. A plain BST CAN happen to be balanced, by luck of insertion order - but it offers no GUARANTEE of staying that way as more data is inserted or deleted. A self-balancing tree (AVL, Red-Black) actively re-arranges itself on every modification specifically to GUARANTEE balance at all times, regardless of input order. Everything in this lesson works correctly on either kind - the guarantee only affects HOW CONSISTENTLY you get the O(log n) performance, not whether the algorithms themselves are correct.',
  },
  {
    type: 'theory',
    title: 'Choosing a BST vs Hash Table vs Array - Decision Guide 🤔',
    text: 'With the full picture in view - arrays, linked lists, hash tables, and now BSTs - here is the practical decision guide for choosing the right one for a given problem.\n\nReach for a BST when:\n  ✅ You need SORTED iteration over your data, repeatedly, without re-sorting each time\n  ✅ You need RANGE queries - "everything between X and Y" - in better than O(n)\n  ✅ You need to repeatedly find the MINIMUM, MAXIMUM, or the NEXT value above/below a given one\n  ✅ You are fine with O(log n) (vs a hash table\'s O(1) average) in exchange for that ordering\n\nReach for a hash table instead when:\n  ✅ You ONLY need fast lookup/insert/delete BY KEY, with no concept of order required at all\n  ✅ Raw average-case speed matters more than maintaining any particular ordering\n\nReach for a plain sorted array instead when:\n  ✅ The dataset is built ONCE (or rarely modified) and then queried many times - binary search\n     on a sorted array gives O(log n) lookup with better cache locality and no pointer overhead\n  ✅ Frequent insertion/deletion is NOT a requirement - a sorted array\'s O(n) insert cost would\n     otherwise dominate\n\nThe one-line summary:\n  Array → best for static or append-mostly data; Hash table → best for pure key lookup, no order\n  needed; BST → best when ORDER matters as much as lookup speed, and the data changes over time.\n  Whichever you pick, remember that a PLAIN BST\'s O(log n) is only a "the tree happens to be\n  shaped well" promise - true guaranteed balance is exactly what the next lesson delivers.',
    bullets: [
      '✅ BST: sorted iteration, range queries, repeated min/max/successor/predecessor - O(log n) if reasonably balanced',
      '✅ Hash table: pure key lookup speed, order irrelevant - O(1) average',
      '✅ Sorted array: rarely-modified data queried often - O(log n) lookup, best cache locality, but O(n) insert/delete',
      '🎯 The deciding question: does ORDER matter as much as raw lookup speed? If yes, a BST; if no, a hash table',
    ],
    tip: 'This decision guide completes a full arc that started back in the Hash Tables lesson, which explicitly flagged "range queries" and "repeated min/max" as the two things a hash table cannot do well - and promised that a later structure would close that gap. This BST lesson is that promise, delivered: every operation a hash table struggles with is exactly the operation a BST is built for, and vice versa. Keeping both structures\' strengths and weaknesses side by side, rather than reaching for "whichever one I used last," is what turns this knowledge into genuinely better real-world design decisions.',
  },
  {
    type: 'complete',
    title: 'Lesson Complete! 🎉',
    text: "Outstanding - you've mastered Binary Search Trees at full depth!\n\n✅ What is a BST - for every node, its ENTIRE left subtree is smaller and ENTIRE right subtree is larger; a GLOBAL rule, not just a local parent/child comparison; the classic validation bug checks only locally and misses ancestor-level violations\n✅ BST search - one comparison per node eliminates an entire subtree; O(height); closes the exact O(n) gap the plain binary tree's contains() had\n✅ BST insertion - reuses search's comparison logic, walking down to an empty spot; always creates a new leaf, never rearranges existing nodes\n✅ left - the direction to recurse when the target/value is smaller than the current node, per the BST ordering rule\n✅ The sorted-insertion danger - inserting already-sorted data into a plain BST produces a degenerate, linked-list-shaped tree; same data, different insertion order, wildly different height and performance\n✅ degenerate - the tree shape (height = n) that results from worst-case insertion order; the central motivation for the upcoming self-balancing trees lesson\n✅ BST deletion - three cases: leaf (just remove), one child (splice out, like a linked list), two children (copy in the in-order successor's value, then delete the successor from its original spot)\n✅ successor - the smallest value in a node's right subtree, found via findMin; used to replace a two-children node being deleted, and always reduces to a simpler Case 1/2 deletion\n✅ findMin/findMax - leftmost node = minimum, rightmost node = maximum; a direct consequence of the BST ordering rule, O(height)\n✅ right - the direction followed repeatedly to find the maximum value in a BST\n✅ BST vs every other structure - balanced BST: O(log n) search/insert/delete/min-max; beats arrays on insert/delete, beats hash tables on ORDER (sorted iteration is free via inorder, range queries are O(log n + k))\n✅ Ordered queries - range queries prune entire subtrees provably outside the requested bounds; in-order successor/predecessor answer \"what comes next/before\" in O(log n) - a hash table cannot do any of this\n✅ range - what a range query's pruning logic checks a subtree against, to safely skip it without visiting it\n✅ BST validation - naive local checks miss ancestor-level violations; correct approaches: pass down narrowing (min, max) bounds recursively, OR check that an inorder traversal is strictly increasing\n✅ Real-world uses - Java TreeMap/TreeSet and C++ std::map/std::set (self-balancing BSTs internally), B-tree database indexes; sets up the next two lessons: self-balancing trees (guaranteed O(log n)) and heaps (fast min/max only)\n✅ Choosing the right structure - BST for order-sensitive needs; hash table for pure key lookup; sorted array for rarely-modified, frequently-queried data",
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

export default function DSBinarySearchTreesLessonPage() {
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
