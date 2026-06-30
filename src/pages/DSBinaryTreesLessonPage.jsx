import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

const MAX_HEARTS = 5;

const SLIDES = [
  {
    type: 'theory',
    title: 'What Is a Tree? - Hierarchical, Non-Linear Data 🌳',
    text: 'Every structure studied so far - arrays, linked lists, stacks, queues, hash table buckets - has been LINEAR: each element has at most one thing before it and one thing after it. A tree breaks that pattern entirely: it is HIERARCHICAL, meaning one node can branch out to MULTIPLE children at once.\n\nThe core tree vocabulary:\n  ROOT       - the single top node; every tree has exactly one (or is empty)\n  NODE       - any single element, holding a value plus references to its children\n  EDGE       - the connection between a parent and a child\n  PARENT     - a node with one or more nodes connected directly below it\n  CHILD      - a node connected directly below a parent\n  SIBLING    - nodes that share the SAME parent\n  LEAF       - a node with NO children (the very bottom of a branch)\n  SUBTREE    - any node, together with everything below it, forms a smaller tree of its own\n\nA small tree, fully labeled:\n            8        ← ROOT (no parent)\n           / \\\n          3   10      ← 3 and 10 are SIBLINGS (same parent: 8)\n         / \\    \\\n        1   6    14   ← 1, 6, and 14 are LEAVES (no children)\n\nReal-world hierarchies that are trees:\n  • A computer\'s FILE SYSTEM - folders contain files and other folders, branching downward\n  • An HTML page\'s DOM - <body> contains <div>s, which contain more elements, and so on\n  • A company ORG CHART - a CEO at the root, branching down through managers to employees\n  • Family trees, decision trees, and the result of JSON.parse() on any nested JSON object\n\nWhy trees matter enough for their own multi-lesson unit:\n  Trees let you organize data so that SEARCHING, INSERTING, and DELETING can all be done in\n  O(log n) - dramatically faster than a linear structure\'s O(n) - PROVIDED the tree stays\n  reasonably balanced. Achieving and maintaining that balance is the central theme of the\n  next several lessons in this course.',
    bullets: [
      '🌳 Tree: hierarchical, non-linear - one node can branch to MULTIPLE children, unlike every linear structure so far',
      '🏷️ Core vocabulary: root, node, edge, parent, child, sibling, leaf, subtree',
      '🗂️ Real-world trees: file systems, the HTML DOM, org charts, family trees, nested JSON',
      '⚡ The payoff: O(log n) search/insert/delete - IF the tree stays balanced; later lessons cover exactly how',
    ],
    tip: 'A genuinely useful way to think about trees is "a linked list that is allowed to branch." Everything you already know about nodes and pointers from the Linked Lists lesson still applies - a tree node is just a node with MULTIPLE pointer fields (one per possible child) instead of a single `next`. Binary trees, the focus of this lesson, are the simplest possible branching case: exactly two pointer fields per node, conventionally named `left` and `right`.',
  },
  {
    type: 'theory',
    title: 'Binary Trees - Each Node Has At Most Two Children 🌲',
    text: 'A binary tree restricts every node to AT MOST two children, conventionally called LEFT and RIGHT. This single restriction is what makes binary trees simple enough to reason about precisely, while still being expressive enough to model an enormous range of real problems.\n\nThe Node class:\n  class TreeNode {\n      constructor(value) {\n          this.value = value;\n          this.left  = null;   // reference to the LEFT child - or null if there isn\'t one\n          this.right = null;   // reference to the RIGHT child - or null if there isn\'t one\n      }\n  }\n\nBuilding a small binary tree by hand:\n  const root = new TreeNode(8);\n  root.left  = new TreeNode(3);\n  root.right = new TreeNode(10);\n  root.left.left  = new TreeNode(1);\n  root.left.right = new TreeNode(6);\n  root.right.right = new TreeNode(14);\n\n  Visualized:\n            8\n           / \\\n          3   10\n         / \\    \\\n        1   6    14\n\nA node can have 0, 1, or 2 children - all valid:\n  Node 8 has TWO children (3 and 10). Node 10 has ONE child (14, on the right only - its left\n  is null). Nodes 1, 6, and 14 have ZERO children - they are leaves. A binary tree places no\n  requirement that every node have exactly two children; that stricter rule is reserved for the\n  specific tree SHAPES (full, perfect, complete) covered later in this lesson.\n\nWhy "left" and "right" are just labels, not positions:\n  The terms left/right describe which POINTER FIELD connects to a child, not literally where it\n  is drawn on screen - but by strong convention, diagrams always draw the left child below-left\n  and the right child below-right, which is why this naming and drawing convention is universal\n  across every textbook, course, and codebase you will ever encounter.',
    bullets: [
      '🌲 Binary tree: every node has AT MOST 2 children - referenced via `.left` and `.right` pointers',
      '🧱 Node shape: { value, left, right } - directly comparable to a linked list node with TWO pointers instead of one',
      '0️⃣1️⃣2️⃣ A node can have 0 children (leaf), 1 child, or 2 children - all are valid in a plain binary tree',
      '📐 "Left"/"right" name the pointer fields; the universal drawing convention places them accordingly on screen',
    ],
    tip: 'It is worth explicitly contrasting a binary tree with the more general concept of just "a tree" (which a file system models - a folder can have ANY number of subfolders, not just two). Binary trees are a deliberately SIMPLIFIED special case, and that simplicity is precisely why they are introduced first: with at most two children, recursive algorithms over a binary tree only ever need to handle two cases (left subtree, right subtree) instead of an unbounded number - making proofs, traversals, and balancing algorithms dramatically easier to reason about.',
  },
  {
    type: 'theory',
    title: 'Tree Terminology in Depth - Depth, Height, and Levels 📏',
    text: 'Depth and height are easy to confuse because they both describe "distance" within a tree - but they measure distance in OPPOSITE directions, and getting them backwards is one of the most common sources of confusion when discussing trees.\n\nDEPTH of a node - distance DOWN FROM THE ROOT:\n  The depth of a node is the number of edges on the path from the ROOT down to that node.\n  The root itself has depth 0.\n\nHEIGHT of a node - distance DOWN TO THE DEEPEST LEAF:\n  The height of a node is the number of edges on the LONGEST path from that node down to a leaf\n  beneath it. A leaf itself has height 0. The HEIGHT OF THE WHOLE TREE means the height of the\n  root - the longest path from the very top to the very bottom.\n\nA fully annotated example:\n            8        ← depth 0 (the root); height 2 (longest path down: 8→3→1, two edges)\n           / \\\n          3   10      ← 3: depth 1, height 1   |   10: depth 1, height 1\n         / \\    \\\n        1   6    14   ← 1, 6, 14: depth 2, height 0 (all are leaves)\n\nLEVEL - often used interchangeably with depth, with one common convention shift:\n  Many texts define LEVEL as depth + 1 (so the root is "level 1," not "level 0") - always check\n  which convention a specific source is using; this lesson uses depth (root = depth 0) and\n  height (leaf = height 0) consistently, which is the most common modern convention.\n\nWhy this distinction matters beyond vocabulary:\n  "The height of the tree" is THE single number that determines the Big-O cost of most tree\n  operations (search, insert, delete) - a later slide in this lesson works through exactly why.\n  Getting depth and height backwards when reasoning about a tree\'s performance is a genuinely\n  common source of incorrect Big-O analysis, so precision here pays off directly.',
    bullets: [
      '📏 Depth: distance DOWN FROM the root TO a node; the root has depth 0',
      '📐 Height: distance DOWN FROM a node TO its deepest leaf; a leaf has height 0',
      '🌳 Height OF THE TREE = height of the root = the longest root-to-leaf path in the whole tree',
      '⚠️ "Level" is often depth + 1 in some textbooks - always check the convention a source is using',
    ],
    tip: 'A reliable trick for keeping depth and height straight: depth always starts counting FROM THE ROOT and grows as you move DOWN (so the root\'s depth is its smallest possible value, 0); height always starts counting FROM A LEAF and grows as you move UP (so a leaf\'s height is its smallest possible value, 0). They are, in a sense, mirror images of each other - depth measures "how far have I traveled from the top," height measures "how much further could I still go before hitting the bottom."',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'The __________ of a node is the number of edges on the path from the ROOT down to that node - the root itself always has a __________ of 0, since no edges are needed to reach it from itself.',
    codeParts: ['// The __________ of a node counts edges FROM THE ROOT down to it:\n\n            8        ← ', ' 0 (this IS the root - zero edges needed)\n           / \\\n          3   10      ← ', ' 1 (one edge from the root: 8→3, or 8→10)\n         / \\    \\\n        1   6    14   ← ', ' 2 (two edges from the root: 8→3→1, etc.)\n\n// Contrast with HEIGHT, which instead counts edges DOWN TO THE DEEPEST LEAF - the opposite direction.'],
    answer: 'depth',
    tiles: ['depth', 'height', 'level', 'degree'],
  },
  {
    type: 'theory',
    title: 'Depth-First Traversals - Preorder, Inorder, Postorder 🔄',
    text: 'Visiting every node in a tree exactly once is called a TRAVERSAL. Three classic depth-first traversals exist, and the ONLY difference between them is WHEN, relative to recursing into the children, you visit the current node.\n\nThe example tree, used for all three:\n            8\n           / \\\n          3   10\n         / \\    \\\n        1   6    14\n\nPREORDER - visit the NODE first, then recurse LEFT, then RIGHT (Node→Left→Right):\n  function preorder(node, result = []) {\n      if (!node) return result;\n      result.push(node.value);     // VISIT first\n      preorder(node.left, result);\n      preorder(node.right, result);\n      return result;\n  }\n  preorder(root);    // [8, 3, 1, 6, 10, 14]\n\nINORDER - recurse LEFT first, then visit the NODE, then RIGHT (Left→Node→Right):\n  function inorder(node, result = []) {\n      if (!node) return result;\n      inorder(node.left, result);\n      result.push(node.value);     // VISIT in the MIDDLE\n      inorder(node.right, result);\n      return result;\n  }\n  inorder(root);     // [1, 3, 6, 8, 10, 14]\n\nPOSTORDER - recurse LEFT, then RIGHT, then visit the NODE LAST (Left→Right→Node):\n  function postorder(node, result = []) {\n      if (!node) return result;\n      postorder(node.left, result);\n      postorder(node.right, result);\n      result.push(node.value);     // VISIT last\n      return result;\n  }\n  postorder(root);   // [1, 6, 3, 14, 10, 8]\n\nThe pattern that ties all three together:\n  Every single one of these functions has the EXACT same recursive structure - a base case\n  (null → return) and two recursive calls (left, right) - they differ ONLY in where the single\n  line `result.push(node.value)` is placed relative to those two recursive calls.',
    bullets: [
      '🔄 Preorder (Node→Left→Right): visit the node BEFORE recursing into either child',
      '🔄 Inorder (Left→Node→Right): visit the node BETWEEN the two recursive calls',
      '🔄 Postorder (Left→Right→Node): visit the node AFTER recursing into both children',
      '🧩 All three share the IDENTICAL recursive skeleton - only the position of the "visit" line changes',
    ],
    tip: 'Memorizing all three traversal orders is far easier if you stop memorizing three separate algorithms and instead memorize ONE algorithm with a single line that moves. Write the recursive skeleton once - base case, recurse left, recurse right - and then practice placing the "visit" line in each of the three positions until producing any of the three traversals from memory becomes automatic. This is also exactly how the recursive CALL STACK from the Stacks lesson manages the bookkeeping - each of these functions is, under the hood, pushing and popping stack frames in a different but entirely deterministic pattern.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'The traversal that visits a node BEFORE recursing into either of its children - Node, then Left, then Right - is called __________ traversal.',
    codeParts: ['// __________ traversal: visit the NODE first, then recurse left, then right:\n\nfunction ', '(node, result = []) {\n    if (!node) return result;\n    result.push(node.value);   // visit FIRST\n    ', '(node.left, result);\n    ', '(node.right, result);\n    return result;\n}\n\n//            8\n//           / \\\n//          3   10\n//         / \\    \\\n//        1   6    14\n', '(root);    // [8, 3, 1, 6, 10, 14] - the ROOT comes first, before any of its children'],
    answer: 'preorder',
    tiles: ['preorder', 'inorder', 'postorder', 'levelorder'],
  },
  {
    type: 'theory',
    title: 'Why Inorder Is Special - Sorted Output from a BST 🔢',
    text: 'Of the three depth-first traversals, INORDER has one uniquely powerful property: when run on a BINARY SEARCH TREE (a binary tree with a specific ordering rule, covered fully in the very next lesson), inorder traversal visits every node in PERFECTLY SORTED order.\n\nA binary search tree (BST) - the ordering rule, briefly previewed:\n  In a BST, every node\'s LEFT subtree contains only SMALLER values, and every node\'s RIGHT\n  subtree contains only LARGER values. This rule applies recursively at EVERY node, not just\n  the root.\n\nA small BST, and its inorder traversal:\n            8\n           / \\\n          3   10\n         / \\    \\\n        1   6    14\n  inorder(root)   →   [1, 3, 6, 8, 10, 14]    ← perfectly sorted, ascending!\n\nWhy this happens - following the Left→Node→Right rule against the BST ordering rule:\n  Inorder ALWAYS fully explores everything smaller (the left subtree) before visiting the node\n  itself, and visits everything larger (the right subtree) only afterward. Since a BST already\n  guarantees "everything left is smaller, everything right is larger" at every single node,\n  following that exact Left→Node→Right order necessarily produces ascending sorted output.\n\nWhy this matters in practice:\n  Need a sorted list from a BST? Inorder traversal gives it to you directly, in O(n) - no\n  separate sorting step required. This single property is a large part of WHY binary search\n  trees are useful for more than just fast lookup - they double as an always-ready-to-sort\n  structure, as long as you keep the BST ordering rule intact on every insert and delete.',
    bullets: [
      '🔢 Inorder traversal of a BST visits every node in perfectly SORTED, ascending order',
      '📐 The reason: BSTs guarantee left-subtree-smaller, right-subtree-larger - and inorder explores Left→Node→Right',
      '⚡ Getting a sorted list from a BST costs just O(n) via inorder - no separate sort step needed',
      '🔮 Full BST mechanics (insert, search, delete, keeping the ordering rule intact) are the very next lesson',
    ],
    tip: 'This slide is worth returning to once you finish the upcoming Binary Search Trees lesson - the connection between "the ordering rule a BST enforces" and "the specific traversal order that happens to match it" is one of the most elegant relationships in all of data structures, and it generalizes: each of preorder, inorder, and postorder has its own natural use case precisely because of WHEN it visits the node relative to the children, not because one is arbitrarily "more correct" than the others. Inorder happens to align with sorted output; an upcoming slide on level-order shows yet another traversal aligned with yet another natural use case.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: "Running __________ traversal on a Binary Search Tree always produces every value in sorted, ascending order - because the BST's left-smaller/right-larger rule lines up exactly with this traversal's Left→Node→Right visiting order.",
    codeParts: ['// __________ traversal on a BST always produces SORTED output:\n\nfunction ', '(node, result = []) {\n    if (!node) return result;\n    ', '(node.left, result);     // everything SMALLER, first\n    result.push(node.value);    // then this node\n    ', '(node.right, result);    // everything LARGER, last\n    return result;\n}\n\n//            8\n//           / \\\n//          3   10\n//         / \\    \\\n//        1   6    14\n', '(root);    // [1, 3, 6, 8, 10, 14] - sorted ascending, automatically'],
    answer: 'inorder',
    tiles: ['inorder', 'preorder', 'postorder', 'sorted'],
  },
  {
    type: 'theory',
    title: 'Breadth-First Traversal - Level Order, Using a Queue 🌐',
    text: 'All three traversals so far are DEPTH-FIRST - they dive all the way down one branch before backtracking. LEVEL-ORDER traversal instead visits the tree BREADTH-FIRST: every node at depth 1, then every node at depth 2, and so on - and it requires a QUEUE, not a stack, exactly as the Queues lesson would predict.\n\nThe full implementation:\n  function levelOrder(root) {\n      const result = [];\n      const queue = [root];                       // a QUEUE - FIFO, just like the BFS from the Queues lesson\n      while (queue.length > 0) {\n          const node = queue.shift();               // dequeue the EARLIEST discovered node\n          if (!node) continue;\n          result.push(node.value);\n          queue.push(node.left);                      // enqueue both children - visited LATER\n          queue.push(node.right);\n      }\n      return result.filter(v => v !== undefined);\n  }\n\n  levelOrder(root);    // [8, 3, 10, 1, 6, 14]   ← level by level: {8}, then {3,10}, then {1,6,14}\n\nWhy a queue, and not a stack, produces level-by-level order:\n  Enqueueing both children and dequeueing FIFO means EVERY node at the current level gets\n  visited (and its children get enqueued) BEFORE any node from the NEXT level is dequeued -\n  exactly the same "spread wide before going deep" behaviour the BFS slide in the Queues lesson\n  demonstrated on a general graph, now applied specifically to a binary tree.\n\nDFS traversals vs level-order - the SAME contrast as Stacks vs Queues:\n  Preorder/inorder/postorder (this lesson, depth-first) all dive down one path before\n  backtracking - exactly like the stack-based DFS from the Queues lesson. Level-order\n  (breadth-first) explores every node at the current depth before going deeper - exactly like\n  queue-based BFS. The data structure choice (stack vs queue) is, once again, the entire\n  difference between the two exploration strategies.',
    bullets: [
      '🌐 Level-order (breadth-first): visit every node at the CURRENT depth before any node at the NEXT depth',
      '📚 Requires a QUEUE (FIFO) - enqueue children, dequeue in arrival order - exactly like graph BFS',
      '🔁 Same DFS-vs-BFS contrast as the Stacks/Queues lessons: depth-first dives down one path; breadth-first spreads wide',
      '🧩 levelOrder([root]) on the example tree → [8, 3, 10, 1, 6, 14] - level by level, left to right',
    ],
    tip: 'Level-order traversal is the clearest possible demonstration that "binary trees" are not a separate topic from everything you have already learned - a binary tree is simply a graph with a specific shape (at most two outgoing connections per node, and no cycles), and BFS on a general graph (from the Queues lesson) and level-order traversal on a binary tree are, structurally, the EXACT SAME algorithm. Recognizing this kind of pattern reuse across topics - rather than treating every new data structure as requiring entirely new traversal algorithms from scratch - is one of the most valuable instincts you can build throughout this course.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'Level-order traversal requires a __________ rather than a stack - enqueueing both children and removing nodes in FIFO order is what guarantees every node at the current depth is visited before any node at the next depth.',
    codeParts: ['// Level-order needs a __________ (FIFO), not a stack (LIFO):\n\nfunction levelOrder(root) {\n    const result = [];\n    const ', ' = [root];\n    while (', '.length > 0) {\n        const node = ', '.shift();      // dequeue the EARLIEST discovered node - FIFO\n        if (!node) continue;\n        result.push(node.value);\n        ', '.push(node.left);\n        ', '.push(node.right);\n    }\n    return result.filter(v => v !== undefined);\n}\n\nlevelOrder(root);   // [8, 3, 10, 1, 6, 14] - strictly level by level'],
    answer: 'queue',
    tiles: ['queue', 'stack', 'array', 'heap'],
  },
  {
    type: 'theory',
    title: 'Iterative Traversals - Recursion Made Explicit With a Stack 📚',
    text: 'Every recursive traversal shown so far secretly relies on the CALL STACK to remember "which node to come back to." Just like the iterative DFS from the Stacks lesson, every one of these traversals can ALSO be written iteratively, using an explicit stack array instead of recursion.\n\nIterative preorder traversal - pushing right before left:\n  function preorderIterative(root) {\n      const result = [];\n      const stack = [root];\n      while (stack.length > 0) {\n          const node = stack.pop();\n          if (!node) continue;\n          result.push(node.value);          // visit\n          stack.push(node.right);             // push RIGHT first...\n          stack.push(node.left);              // ...so LEFT gets popped first (LIFO!)\n      }\n      return result;\n  }\n  preorderIterative(root);   // [8, 3, 1, 6, 10, 14] - identical output to the recursive version\n\nWhy push right BEFORE left:\n  A stack is LIFO - whatever is pushed LAST comes out FIRST. Pushing right, then left, means\n  left will be POPPED first - and preorder needs to fully explore the left subtree before the\n  right one. Getting this order backwards would silently produce the wrong traversal sequence.\n\nWhy bother with the iterative version at all?\n  A DEGENERATE tree (covered in the next slide) can have a height equal to its total NUMBER OF\n  NODES - meaning a recursive traversal would push that many stack frames onto the REAL call\n  stack, risking the exact RangeError "Maximum call stack size exceeded" from the Stacks lesson.\n  An explicit stack array has no such fixed limit (within available memory) - making the\n  iterative version the safer choice for processing very large or unpredictably-shaped trees.',
    bullets: [
      '📚 Every recursive traversal can be rewritten iteratively using an explicit stack array',
      '🔄 Iterative preorder: push RIGHT before LEFT, so LEFT pops first - LIFO order matching preorder\'s rule',
      '⚠️ A very tall (degenerate) tree risks a real call-stack RangeError with the recursive version',
      '✅ An explicit stack array has no fixed depth limit - the safer choice for large or unpredictable trees',
    ],
    tip: 'This is the second time in this course an "iterative version using an explicit stack" has appeared as the safer alternative to recursion (the first was iterative DFS, in the Queues lesson) - and it will not be the last. Any time a recursive algorithm\'s depth is tied to an input size that could be arbitrarily large or unbalanced (like an unbalanced tree\'s height), it is worth knowing the iterative-with-explicit-stack rewrite exists, even if you usually prefer the cleaner recursive version for typical, well-behaved inputs.',
  },
  {
    type: 'theory',
    title: 'Special Tree Shapes - Full, Complete, Perfect, Balanced, Degenerate 📐',
    text: 'Not all binary trees are shaped the same way, and several specific SHAPES come up constantly enough to have their own names. Recognizing these shapes by sight is essential vocabulary for the rest of this course.\n\nFULL binary tree - every node has 0 or 2 children, NEVER exactly 1:\n        8                  8\n       / \\                / \\\n      3   10      ✅      3   10     ❌ NOT full - node 10 has\n     / \\                      \\         only ONE child (14)\n    1   6                      14\n\nCOMPLETE binary tree - every level fully filled, EXCEPT possibly the last, which fills LEFT to RIGHT with no gaps:\n        8\n       / \\\n      3   10        ✅ complete - the last level (just "1") fills left-to-right with no gap\n     /\n    1\n  // This EXACT shape requirement is what a Heap (an upcoming lesson) is built on top of.\n\nPERFECT binary tree - ALL internal nodes have exactly 2 children, AND all leaves sit at the SAME depth:\n        8\n       / \\\n      3   10\n     / \\  / \\\n    1  6 9  14    ✅ perfect - every level is COMPLETELY filled; a perfect tree is also full AND complete\n\nBALANCED binary tree - for every node, the heights of its left and right subtrees differ by at most some small amount (commonly 1):\n  A balanced tree does not have to be full, complete, or perfect - it only needs height ≈\n  log₂(n), which is the property that actually matters for fast O(log n) operations. Balancing\n  is the entire subject of the upcoming AVL/Red-Black Trees lesson.\n\nDEGENERATE (pathological) tree - every node has only ONE child, forming a straight line:\n  8\n   \\\n    10\n      \\\n        14     ❌ height = n (3 nodes, height 2) - this is just a LINKED LIST wearing a tree\'s clothes\n  // Search/insert/delete all degrade to O(n) - every advantage a tree usually provides is lost.',
    bullets: [
      '🟢 Full: every node has 0 or 2 children, never exactly 1',
      '🟢 Complete: every level fully filled except possibly the last, which fills left-to-right - the shape a Heap requires',
      '🟢 Perfect: every internal node has 2 children AND every leaf is at the same depth - full AND complete at once',
      '🔴 Degenerate: every node has only 1 child - height = n, all tree advantages lost; this is secretly a linked list',
    ],
    tip: 'These shape definitions are not just vocabulary trivia - each one is a direct PREREQUISITE for an upcoming lesson. "Complete" is the exact shape requirement a Heap enforces on every insert and removal. "Balanced" (height kept proportional to log n, regardless of full/complete/perfect status) is the entire goal of AVL and Red-Black trees. Recognizing the difference between these shapes by sight now will make those later lessons click immediately, instead of requiring you to learn the vocabulary AND the algorithm at the same time.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'A __________ binary tree has every level fully filled except possibly the last, which fills strictly left to right with no gaps - this is the exact shape a Heap requires.',
    codeParts: ['// A __________ binary tree fills every level, except possibly the last, LEFT to RIGHT:\n\n        8\n       / \\\n      3   10\n     /\n    1            ← this tree IS ', ' - the last level (just "1") fills from the LEFT, no gaps\n\n        8\n       / \\\n      3   10\n         /\n        9            ← this tree is NOT ', ' - the last level has a gap on the LEFT before "9"\n\n// This exact shape is the foundation of the Heap data structure, covered in an upcoming lesson.'],
    answer: 'complete',
    tiles: ['complete', 'full', 'perfect', 'balanced'],
  },
  {
    type: 'theory',
    title: 'Why Tree Height Matters - O(log n) vs O(n) ⏱️',
    text: 'Nearly every tree operation\'s cost (search, insert, delete in the structures covered over the next few lessons) is O(height) - so understanding exactly why a balanced tree\'s height stays small, while an unbalanced one\'s height can grow large, is the single most important performance insight in this entire unit.\n\nThe math - how many nodes fit in a given height:\n  A PERFECT binary tree of height h has exactly 2^(h+1) - 1 nodes (1 at the root, 2 at depth 1,\n  4 at depth 2, doubling every level). Flip that around: for n nodes arranged as efficiently as\n  possible, the height is only about log₂(n) - because each additional level DOUBLES how many\n  nodes it can hold.\n\n  height 0:        1 node            height 3:        15 nodes\n  height 1:        3 nodes            height 4:        31 nodes\n  height 2:        7 nodes            height 10:        2,047 nodes\n  // Notice how FEW extra levels are needed to fit dramatically more nodes - that is precisely\n  // why a balanced tree with even a MILLION nodes only needs roughly 20 levels of height.\n\nThe degenerate-tree disaster, by comparison:\n  A degenerate (linked-list-shaped) tree with the SAME 1,000,000 nodes has height 999,999 -\n  not 20. Any operation costing O(height) goes from "effectively instant" (20 steps) to\n  "noticeably slow" (a million steps) purely because of SHAPE, with the exact same data.\n\nBALANCED               vs        DEGENERATE  (both holding 1,000,000 nodes)\n  height ≈ 20                       height ≈ 999,999\n  search: ~20 comparisons             search: up to 1,000,000 comparisons\n  O(log n)                            O(n) - no better than a plain linked list\n\nWhy this single fact motivates the rest of this unit:\n  A binary SEARCH tree (next lesson) gives you the O(log n) search benefit ONLY if it happens\n  to stay reasonably balanced - which a plain BST does NOT guarantee on its own. AVL trees and\n  Red-Black trees (a later lesson) exist specifically to GUARANTEE balance automatically,\n  no matter what order data is inserted in.',
    bullets: [
      '⏱️ Most tree operations cost O(height) - so a tree\'s SHAPE, not just its node count, determines real performance',
      '📈 A perfect tree of height h holds 2^(h+1)-1 nodes - height grows only as log₂(n) as n grows',
      '📉 A degenerate tree with n nodes has height n - O(log n) collapses to O(n), no better than a linked list',
      '🎯 1,000,000 nodes: balanced → ~20 steps to search; degenerate → up to 1,000,000 steps - same data, wildly different speed',
    ],
    tip: 'This height-vs-node-count math is worth internalizing as one number you can recall instantly: log₂(1,000,000) ≈ 20. Whenever you hear "balanced binary tree with a million entries," your instinct should immediately be "about 20 comparisons to find anything" - and whenever you hear "this tree got built by inserting already-sorted data in order" (a classic way to accidentally produce a degenerate tree, as the next lesson will show), your instinct should immediately be "danger - this might have collapsed to O(n) instead."',
  },
  {
    type: 'theory',
    title: 'Common Recursive Tree Algorithms - Height, Count, and Search 🧮',
    text: 'Most algorithms over a binary tree share one recursive shape: handle the trivial base case (an empty/null tree), then COMBINE the results from the left and right subtrees. Three of the most common examples make this pattern concrete.\n\nComputing a tree\'s height recursively:\n  function treeHeight(node) {\n      if (!node) return -1;             // an empty tree has height -1 (a single leaf then has height 0)\n      return 1 + Math.max(treeHeight(node.left), treeHeight(node.right));\n  }\n  // The height of a node is 1 MORE than whichever child subtree is taller - exactly matching\n  // the formal definition of height from earlier in this lesson, expressed as code.\n\nCounting every node in the tree:\n  function countNodes(node) {\n      if (!node) return 0;               // an empty tree has 0 nodes\n      return 1 + countNodes(node.left) + countNodes(node.right);   // this node, plus both subtrees\n  }\n\nSearching for a specific value (in a PLAIN binary tree - no ordering rule to exploit yet):\n  function contains(node, target) {\n      if (!node) return false;                                       // not found - ran out of tree\n      if (node.value === target) return true;                         // found it!\n      return contains(node.left, target) || contains(node.right, target);   // check BOTH subtrees\n  }\n  // Without a BST\'s ordering guarantee, there is no way to know WHICH side the value might be\n  // on - both subtrees must be checked, making this O(n) in the worst case. The very next\n  // lesson\'s Binary Search Tree adds an ordering rule specifically to avoid this O(n) search.\n\nThe shared recursive shape across all three:\n  BASE CASE (null → some trivial value) + COMBINE (use the node\'s own value plus both\n  recursive results) is the master template for an enormous fraction of tree algorithms you\n  will write throughout the rest of this course.',
    bullets: [
      '🧮 treeHeight: 1 + max(left height, right height) - directly encodes the formal height definition',
      '🔢 countNodes: 1 + count(left) + count(right) - this node plus every node in both subtrees',
      '🔍 contains (plain binary tree): must check BOTH subtrees - O(n) worst case, with no ordering rule to exploit',
      '🧩 The master template: base case for null, then COMBINE the node\'s value with both recursive results',
    ],
    tip: 'Notice that contains() on a plain binary tree is O(n) - exactly the same cost as a linear search through an array or linked list, with no advantage from the tree shape at all. This is precisely the gap the Binary Search Tree (the very next lesson) closes: by enforcing "left subtree is always smaller, right subtree is always larger," a BST lets search() check only ONE subtree at each step instead of both, turning this same O(n) algorithm into an O(log n) one - provided the tree stays reasonably balanced, exactly as the previous slide explained.',
  },
  {
    type: 'theory',
    title: 'Real-World Uses - Expression Trees, the DOM, and More 🌍',
    text: 'Binary trees are not an abstract exercise - they directly model real systems, and one specific application ties traversals back to a structure from two lessons ago in a satisfying way.\n\nExpression trees - and the prefix/infix/postfix connection:\n  Compilers represent mathematical expressions as binary trees, with operators as internal\n  nodes and operands as leaves. The expression (3 + 4) * 2 becomes:\n          *\n         / \\\n        +   2\n       / \\\n      3   4\n\n  Traversing this EXACT tree with each of the three DFS orders produces three different,\n  all-valid notations for the SAME expression:\n      PREORDER  (Node→Left→Right):   * + 3 4 2     ← PREFIX notation\n      INORDER   (Left→Node→Right):   3 + 4 * 2     ← INFIX notation (how you normally write math)\n      POSTORDER (Left→Right→Node):   3 4 + 2 *     ← POSTFIX notation - exactly RPN from the Stacks lesson!\n  // The evalRPN() stack-based evaluator from two lessons ago can run DIRECTLY on this\n  // tree\'s postorder output - traversals and that earlier algorithm are two halves of one idea.\n\nMore real-world binary tree applications:\n  • HUFFMAN CODING - data compression builds a binary tree where shorter paths represent more\n    frequent characters, directly minimizing the encoded size of a file\n  • DECISION TREES - machine learning models that branch on yes/no questions to reach a\n    prediction; each internal node is a question, each leaf is an outcome\n  • SYNTAX TREES - compilers and interpreters parse source code into a tree exactly like the\n    expression tree above, then traverse it to generate machine code or execute the program\n  • BINARY SEARCH TREES - the very next lesson, adding an ordering rule for O(log n) search',
    bullets: [
      '🌳 Expression trees: operators as internal nodes, operands as leaves - (3+4)*2 becomes a small binary tree',
      '🔢 Preorder = prefix, inorder = infix, postorder = postfix - the SAME tree, three valid notations',
      '🔗 Postorder output IS Reverse Polish Notation - feeds directly into the evalRPN() stack evaluator from the Stacks lesson',
      '🌍 Real uses: Huffman compression, ML decision trees, compiler syntax trees, and the upcoming Binary Search Tree',
    ],
    tip: 'The expression-tree connection is one of the most satisfying "everything connects" moments in this course: the Stacks lesson taught you to EVALUATE postfix notation with a stack; this lesson just showed you that postfix notation IS exactly what postorder traversal produces from an expression tree. Put the two together, and you have a complete pipeline - parse an expression into a tree, postorder-traverse it to get RPN tokens, then run the stack-based evalRPN() evaluator on those tokens - which is, in simplified form, genuinely close to how real calculators and simple interpreters actually work under the hood.',
  },
  {
    type: 'complete',
    title: 'Lesson Complete! 🎉',
    text: "Excellent - you've mastered Binary Trees and Traversals at full depth!\n\n✅ What is a tree - hierarchical, non-linear data; root/node/edge/parent/child/sibling/leaf/subtree vocabulary; real examples: file systems, the DOM, org charts\n✅ Binary trees - every node has AT MOST 2 children, via .left and .right pointers; a node can have 0, 1, or 2 children\n✅ Depth vs height - depth counts edges FROM the root DOWN to a node (root=0); height counts edges DOWN from a node TO its deepest leaf (leaf=0); easily confused, opposite directions\n✅ depth - distance from the root to a node; the term tested directly, distinguishing it from height\n✅ DFS traversals - preorder (Node-Left-Right), inorder (Left-Node-Right), postorder (Left-Right-Node); identical recursive skeleton, only the visit line's position changes\n✅ preorder - visits the node BEFORE recursing into either child; produces [8,3,1,6,10,14] on the example tree\n✅ Inorder and BSTs - inorder traversal of a Binary Search Tree always produces sorted ascending output, because Left-Node-Right matches the BST's smaller-left/larger-right rule exactly\n✅ inorder - the traversal that produces sorted output from a BST; foreshadows the next lesson's ordering rule\n✅ Level-order traversal - breadth-first, level by level, using a QUEUE (not a stack); same DFS-vs-BFS contrast as the Stacks/Queues lessons, now applied to trees\n✅ queue - the structure level-order traversal requires; enqueue children, dequeue FIFO, guaranteeing level-by-level order\n✅ Iterative traversals - any recursive traversal can be rewritten with an explicit stack array; avoids real call-stack RangeErrors on very tall (degenerate) trees\n✅ Special tree shapes - full (0 or 2 children, never 1), complete (last level fills left-to-right, no gaps), perfect (full AND complete, all leaves same depth), balanced (height ≈ log n), degenerate (height = n, secretly a linked list)\n✅ complete - the shape requirement (last level fills left-to-right, no gaps) that a Heap, an upcoming lesson, is built directly on top of\n✅ Why height matters - most tree operations cost O(height); a balanced tree with 1,000,000 nodes needs only ~20 steps; a degenerate one needs up to 1,000,000 - same data, wildly different performance\n✅ Recursive tree algorithms - treeHeight (1 + max of children's heights), countNodes (1 + both subtree counts), contains (must check BOTH subtrees without an ordering rule - O(n))\n✅ Real-world uses - expression trees (preorder=prefix, inorder=infix, postorder=postfix, feeding directly into the Stacks lesson's RPN evaluator), Huffman compression, decision trees, compiler syntax trees, and the upcoming Binary Search Tree",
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

export default function DSBinaryTreesLessonPage() {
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
