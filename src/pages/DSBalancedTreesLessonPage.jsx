import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

const MAX_HEARTS = 5;

const SLIDES = [
  {
    type: 'theory',
    title: 'Why Self-Balancing Trees Exist - Solving the Degenerate BST Problem ⚖️',
    text: "Recall the central warning from the Binary Search Trees lesson: inserting already-sorted data into a plain BST produces a degenerate, linked-list-shaped tree - height equal to the number of nodes, every operation collapsing from O(log n) to O(n). Self-balancing trees exist specifically to make that danger disappear, permanently.\n\nThe core idea - actively fix imbalance immediately, every single time:\n  A plain BST inserts a value and walks away, leaving whatever shape results. A SELF-BALANCING\n  BST inserts a value, THEN checks whether the tree became too lopsided, and if so, performs a\n  small structural repair called a ROTATION immediately - before the next operation ever runs.\n  This guarantees the tree's height stays proportional to log(n), no matter what order data\n  arrives in.\n\nTwo famous solutions, both covered in this lesson:\n  AVL TREES (Adelson-Velsky and Landis, 1962) - the first self-balancing BST ever invented;\n    enforces a STRICT balance rule, giving slightly faster lookups but more frequent rotations.\n  RED-BLACK TREES - a later, more relaxed balancing scheme; allows slightly MORE imbalance than\n    AVL in exchange for needing fewer rotations on average - the more commonly used choice in\n    real-world standard libraries (Java's TreeMap, C++'s std::map, and the Linux kernel all use\n    Red-Black trees internally).\n\nThe promise both deliver:\n  Search, insert, and delete are ALL guaranteed O(log n) - not just on average, but in the\n  ABSOLUTE WORST CASE, including the exact sorted-insertion scenario that breaks a plain BST.\n  This is the single most important upgrade this lesson delivers over the previous one.",
    bullets: [
      '⚖️ Self-balancing BST: actively fixes imbalance via a rotation immediately after every insert/delete',
      '📉 Solves exactly the sorted-insertion danger from the BST lesson - height stays O(log n), guaranteed',
      '🌳 AVL trees (1962): strict balance, faster lookups, more rotations',
      '🌳 Red-Black trees: looser balance, fewer rotations on average - the more common real-world choice',
    ],
    tip: "Keep one phrase in mind for this entire lesson: a self-balancing tree trades a small amount of EXTRA WORK on every insert/delete (checking balance, possibly rotating) for a PERMANENT GUARANTEE about height that a plain BST simply cannot offer. Every algorithm in this lesson - balance factors, rotations, node colors - exists purely in service of that one guarantee: O(log n), always, no exceptions, regardless of insertion order.",
  },
  {
    type: 'theory',
    title: 'The Balance Factor - How AVL Trees Measure Imbalance ⚖️',
    text: "An AVL tree decides whether it needs to fix itself using a single number at every node: the BALANCE FACTOR - the difference between the height of its left subtree and the height of its right subtree.\n\nThe formula:\n  balanceFactor(node) = height(node.left) - height(node.right)\n  // Using the height convention from the Binary Trees lesson: an empty subtree has height -1.\n\nThe AVL invariant - every node's balance factor must be -1, 0, or +1:\n            8         balanceFactor(8) = height(left) - height(right) = 1 - 1 = 0   ✅\n           / \\\n          3   10       balanceFactor(3) = height(left) - height(right) = 0 - (-1) = 1   ✅\n         /\n        1\n\nA tree that has become UNBALANCED - a balance factor of +2:\n            8\n           /\n          3            balanceFactor(8) = height(left) - height(right) = 1 - (-1) = 2   ❌\n         /\n        1              This +2 balance factor is exactly what TRIGGERS a rotation -\n                        covered fully on the next slide.\n\nReading the SIGN and MAGNITUDE of a balance factor:\n  POSITIVE balance factor → the LEFT subtree is taller (left-heavy)\n  NEGATIVE balance factor → the RIGHT subtree is taller (right-heavy)\n  MAGNITUDE 2 or more → genuinely unbalanced, a rotation is required immediately\n  After every single insert or delete, an AVL tree recomputes balance factors on the way back\n  up to the root, watching for the first node where this invariant breaks.",
    bullets: [
      '⚖️ Balance factor = height(left subtree) − height(right subtree)',
      '✅ Valid AVL range: -1, 0, or +1 at EVERY node, all the time',
      '➕ Positive = left-heavy; ➖ negative = right-heavy; magnitude 2+ = unbalanced, must fix immediately',
      '🔁 Recomputed at every ancestor on the way back up after each insert/delete',
    ],
    tip: 'The balance factor is, in a sense, a precise, numeric version of the "is this tree close to degenerate?" worry from the BST lesson. A plain BST never checks this number at all, which is exactly how it can silently drift toward height = n. An AVL tree checks it after literally every single modification, which is exactly what makes the degenerate-tree disaster structurally impossible to ever occur.',
  },
  {
    type: 'theory',
    title: 'AVL Rotations - The Four Cases 🔄',
    text: "When a balance factor reaches ±2, a ROTATION restructures a small number of nodes locally to restore balance - without breaking the BST ordering rule. There are exactly four cases, based on WHERE the extra height is coming from.\n\nCase 1 - Left-Left (LL): fixed with a single RIGHT rotation:\n  Before (balance factor +2 at 8):        After ONE right rotation at 8:\n        8                                          3\n       /                                          / \\\n      3                ───────────►              1   8\n     /\n    1\n\n  function rotateRight(node) {\n      const newRoot = node.left;\n      node.left = newRoot.right;       // newRoot's old right subtree moves under the old root\n      newRoot.right = node;             // the old root becomes newRoot's right child\n      return newRoot;                    // newRoot is now the top of this subtree\n  }\n\nCase 2 - Right-Right (RR): the exact mirror image, fixed with a single LEFT rotation:\n  Before (balance factor -2 at 8):        After ONE left rotation at 8:\n    8                                              10\n     \\                                            /  \\\n      10                ──────────►              8    14\n       \\\n        14\n\nCase 3 - Left-Right (LR): a DOUBLE rotation - left rotation on the child, then right on the node:\n  The imbalance \"zig-zags\" - left-heavy at the top, but right-heavy one level down. A single\n  rotation cannot fix a zig-zag; you must straighten it first (rotate the child left), THEN\n  apply the same right rotation as Case 1.\n\nCase 4 - Right-Left (RL): the mirror of Case 3 - rotate the child right, then the node left.\n\nHow to recognize which case applies:\n  Compare the SIGN of the unbalanced node's balance factor to the SIGN of its taller child's\n  balance factor. SAME sign (both left-heavy, or both right-heavy) → single rotation (Case 1 or\n  2). OPPOSITE signs (zig-zag) → double rotation (Case 3 or 4).",
    bullets: [
      '🔄 Left-Left: single RIGHT rotation. Right-Right: single LEFT rotation - straightforward, one direction',
      '🔀 Left-Right and Right-Left: DOUBLE rotations - the imbalance zig-zags, needing two straightening steps',
      '🔍 Same-sign balance factors (parent and child) → single rotation; opposite signs → double rotation',
      '🧩 Every rotation reassigns only a handful of pointers - never copies or rebuilds the whole subtree',
    ],
    tip: 'A genuinely helpful way to internalize the four cases is to notice there are really only TWO distinct rotation operations (rotateLeft and rotateRight) - the "double rotation" cases are simply TWO single rotations applied back to back, first to straighten the zig-zag into a straight line, then to perform the exact same single rotation from Case 1 or 2. You are not learning four separate algorithms; you are learning two, and learning when to apply one of them twice in a row.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'A node that became unbalanced in the Left-Left case - too tall on the left, with its left child also left-heavy - is fixed with a single __________ rotation.',
    codeParts: ['// Left-Left imbalance is fixed with a single __________ rotation:\n\nfunction rotate', '(node) {\n    const newRoot = node.left;\n    node.left = newRoot.right;\n    newRoot.right = node;\n    return newRoot;\n}\n\n// Before:        8              After rotate', '(8):        3\n//              /                                       / \\\n//             3              ──────────►              1   8\n//            /\n//           1'],
    answer: 'right',
    tiles: ['right', 'left', 'double', 'zero'],
  },
  {
    type: 'theory',
    title: 'AVL Insertion - Insert Normally, Then Rotate on the Way Up 🌱',
    text: "AVL insertion reuses the exact BST insertion algorithm from the previous lesson - find the right empty spot, attach a new leaf - and then adds ONE new step: walk back UP from the new node to the root, recomputing balance factors and rotating wherever necessary.\n\nThe full algorithm, in outline:\n  function insert(node, value) {\n      if (!node) return new AVLNode(value);              // same as plain BST insertion\n      if (value < node.value) node.left = insert(node.left, value);\n      else if (value > node.value) node.right = insert(node.right, value);\n      else return node;\n\n      updateHeight(node);                                   // NEW - recompute this node's height\n      const balance = balanceFactor(node);                    // NEW - check for imbalance\n\n      if (balance > 1 && value < node.left.value)  return rotateRight(node);              // LL\n      if (balance < -1 && value > node.right.value) return rotateLeft(node);              // RR\n      if (balance > 1 && value > node.left.value)  { node.left = rotateLeft(node.left); return rotateRight(node); }   // LR\n      if (balance < -1 && value < node.right.value) { node.right = rotateRight(node.right); return rotateLeft(node); } // RL\n\n      return node;                                              // already balanced - nothing to do\n  }\n\nTracing the EXACT disaster scenario from the BST lesson - inserting 1, 2, 3 in sorted order:\n  insert(1):     1                  (no imbalance yet - only one node)\n  insert(2):     1                  balanceFactor(1) = 0 - 0 = 0 - still fine\n                  \\\n                   2\n  insert(3):     1                  balanceFactor(1) = -1 - 0 = -1... wait, recompute UP from 3:\n                  \\                  balanceFactor(2) = 0 - 0 = 0; balanceFactor(1) = 0 - 1 = -1 - ok?\n                   2                  Actually inserting 3 makes balanceFactor(1) = -2 (Right-Right) → ROTATE!\n                    \\\n                     3\n  After rotateLeft(1):     2\n                          / \\\n                         1   3\n  // A single rotation converts what WOULD have been a 3-node, height-2 degenerate chain into a\n  // perfectly balanced, height-1 tree - exactly fixing the BST lesson's worst-case scenario.",
    bullets: [
      '🌱 AVL insertion: identical BST insertion logic, PLUS recomputing balance factors on the way back up',
      '🔧 At the FIRST unbalanced ancestor found while walking up, apply the matching rotation case',
      '✅ Inserting 1, 2, 3 in sorted order - the exact disaster from the BST lesson - now self-corrects via one rotation',
      '🔄 At most ONE rotation is ever needed to fully rebalance after a single insertion (true for AVL specifically)',
    ],
    tip: "It is worth explicitly contrasting this with what a plain BST does with the exact same insertion sequence (1, 2, 3): a plain BST happily builds the degenerate height-2 chain and walks away. An AVL tree builds the SAME initial chain, NOTICES the imbalance the instant it appears, and immediately repairs it - converting the chain into a balanced height-1 tree before the next operation ever runs. This side-by-side comparison is the clearest possible demonstration of what \"self-balancing\" actually buys you in practice.",
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: "After inserting normally, AVL insertion walks back up toward the root recomputing each ancestor's __________ - the moment one is found to be ±2, the matching rotation is applied immediately.",
    codeParts: ['// Walking back up, AVL insertion recomputes each ancestor\'s __________:\n\nfunction insert(node, value) {\n    if (!node) return new AVLNode(value);\n    if (value < node.value) node.left = insert(node.left, value);\n    else node.right = insert(node.right, value);\n\n    updateHeight(node);\n    const ', ' = height(node.left) - height(node.right);   // recompute the ', '\n\n    if (', ' > 1 && value < node.left.value) return rotateRight(node);     // ', ' was +2 - LL case\n    if (', ' < -1 && value > node.right.value) return rotateLeft(node);    // ', ' was -2 - RR case\n\n    return node;\n}'],
    answer: 'balance',
    tiles: ['balance', 'height', 'depth', 'weight'],
  },
  {
    type: 'theory',
    title: 'AVL Deletion - Same Idea, Sometimes More Rotations ✂️',
    text: "AVL deletion follows the exact same two-step pattern as insertion: delete normally using the three BST deletion cases (leaf, one child, two children - via the in-order successor) from the previous lesson, then walk back up rebalancing. The one genuine difference: deletion can require MULTIPLE rotations on the way up, while insertion never needs more than one.\n\nWhy deletion can need more rotations than insertion:\n  Inserting a single value can only ever make ONE path through the tree one level taller -\n  fixing the FIRST unbalanced ancestor found while walking up always fully resolves the entire\n  tree, because nothing further up could have ALSO become unbalanced as a side effect.\n  Deleting a value can shrink a subtree's height, which can cascade - rebalancing one ancestor's\n  subtree can change ITS height too, potentially unbalancing the NEXT ancestor up as well. The\n  walk-up-and-rebalance loop in deletion does not stop at the first fix - it must continue\n  checking every ancestor, all the way to the root, fixing each one that needs it.\n\nThe outline (the rebalancing logic itself is identical to insertion's four cases):\n  function deleteNode(node, value) {\n      // ... same three BST deletion cases as the previous lesson ...\n      if (!node) return null;\n\n      updateHeight(node);\n      const balance = balanceFactor(node);\n      // ... apply the SAME four rotation cases as insertion, using the same balance-factor checks ...\n      return node;\n  }\n  // The KEY structural difference from insertion: this rebalancing check happens at EVERY\n  // ancestor on the way up, not just until the first fix - because deletion's height changes\n  // can genuinely propagate further than insertion's ever can.",
    bullets: [
      '✂️ AVL deletion: same three BST deletion cases, plus the same four rotation cases for rebalancing',
      '🔁 Key difference from insertion: deletion may require rebalancing at MULTIPLE ancestors, not just the first one found',
      '📉 Why: shrinking one subtree\'s height can cascade and unbalance ancestors further up the tree',
      '🧮 The rotation logic itself (LL/RR/LR/RL) is identical to insertion - only how far up you must check differs',
    ],
    tip: "This insertion-vs-deletion asymmetry (at most one rotation needed vs. potentially many) is a genuinely interesting and often-overlooked detail: it means AVL trees are particularly efficient for insert-heavy workloads, since each insertion is guaranteed cheap to rebalance, while a long sequence of deletions could, in the worst case, trigger a rotation at every level of the tree. In practice this is still O(log n) total (one rotation per ancestor, and there are only O(log n) ancestors), but it is a real, measurable difference in the CONSTANT factor between the two operations.",
  },
  {
    type: 'theory',
    title: 'Red-Black Trees - A Different Balancing Strategy 🔴⚫',
    text: 'Red-Black trees take a different approach to the same goal: instead of tracking a numeric balance factor, every node is colored RED or BLACK, and FIVE invariant properties together guarantee the tree never gets too tall.\n\nThe five Red-Black properties:\n  1. Every node is colored either RED or BLACK\n  2. The ROOT is always BLACK\n  3. Every leaf (the conceptual "nil" leaves beyond the actual data) is considered BLACK\n  4. A RED node can never have a RED child - no two reds in a row, on any path\n  5. Every path from a node down to any of its descendant nil leaves passes through the SAME\n     number of BLACK nodes - this count is called the "black-height"\n\nA valid Red-Black tree (B = black, R = red):\n            8(B)\n           /    \\\n         3(R)   10(B)\n        /   \\       \\\n      1(B)  6(B)    14(R)\n  // Check property 4: no red node has a red child - 3(R)\'s children (1, 6) are both BLACK ✅\n  // Check property 5: every root-to-nil-leaf path passes through the same count of black nodes\n\nWhy these five rules together bound the height:\n  Property 4 (no two reds in a row) combined with property 5 (equal black-height on every path)\n  mathematically guarantees that the LONGEST possible path (alternating black-red-black-red...)\n  can never be more than roughly DOUBLE the length of the SHORTEST possible path (all black).\n  This gives a guaranteed height of at most 2 × log₂(n+1) - looser than AVL\'s tighter bound,\n  but still solidly O(log n), and crucially cheaper to MAINTAIN, as the next slide shows.',
    bullets: [
      '🔴⚫ Red-Black tree: every node colored red or black, governed by 5 invariant properties',
      '🚫 Rule 4: no red node may have a red child - prevents long "all-red" stretches from forming',
      '⚖️ Rule 5: every path to a nil leaf has the SAME black-node count ("black-height")',
      '📐 Together, these guarantee height ≤ 2×log₂(n+1) - looser than AVL, but cheaper to maintain',
    ],
    tip: "It is worth appreciating that Red-Black trees achieve the SAME fundamental goal as AVL trees (bounded, O(log n) height, guaranteed) through an entirely different mechanism - coloring and counting, rather than directly tracking subtree heights. Both are valid, correct solutions to the exact same problem; the difference is purely in HOW STRICTLY they enforce balance and how much bookkeeping that strictness costs on every modification, covered in full two slides from now.",
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'One of the five Red-Black tree properties states that the ROOT of the tree must always be colored __________ - this, combined with the other four properties, is what bounds the tree\'s height.',
    codeParts: ["// Property 2: the root must always be colored __________:\n\nclass RedBlackNode {\n    constructor(value, color = 'red') {\n        this.value = value;\n        this.color = color;     // 'red' or '", "'\n        this.left = this.right = this.parent = null;\n    }\n}\n\nfunction insert(tree, value) {\n    const node = new RedBlackNode(value);          // new nodes are inserted RED - covered next slide\n    // ... standard BST insertion logic ...\n    fixViolations(tree, node);\n    tree.root.color = '", "';   // Property 2 - ALWAYS enforced, even after rotations/recoloring\n}"],
    answer: 'black',
    tiles: ['black', 'red', 'white', 'gray'],
  },
  {
    type: 'theory',
    title: 'Red-Black Insertion - Recoloring and Rotations 🎨',
    text: 'Red-Black insertion starts by inserting the new node exactly like a plain BST - but colored RED, and then fixes any property violations using a combination of RECOLORING (cheap) and rotation (more expensive), preferring recoloring whenever possible.\n\nWhy a new node is inserted RED, not black:\n  Inserting a BLACK node would immediately increase the black-height along just that one path,\n  violating property 5 (equal black-height everywhere) for certain. Inserting RED risks\n  violating property 4 instead (no red-red pairs) - but that violation is much CHEAPER to fix.\n\nThe fix-up logic, summarized by case (the new red node\'s "uncle" - its parent\'s sibling):\n  CASE 1 - uncle is RED:  simply RECOLOR the parent and uncle to black, and the grandparent to\n    red (then recheck further up - the violation may have shifted, but no rotation was needed)\n  CASE 2 - uncle is BLACK, and the new node forms a "triangle" shape with its parent/grandparent:\n    rotate the PARENT first to straighten it into a line, converting this into Case 3\n  CASE 3 - uncle is BLACK, and the new node forms a straight "line" shape:\n    rotate the GRANDPARENT and swap colors between the (former) parent and grandparent - done\n\nWhy recoloring is preferred over rotating whenever possible:\n  A recolor only changes a few color labels - O(1) work, no structural change at all. A\n  rotation, while still O(1), involves reassigning multiple pointers. Red-Black trees are\n  specifically designed so that MOST fix-ups resolve via cheap recoloring (Case 1), with actual\n  rotations needed less often than in AVL trees - this is the core reason Red-Black trees\n  typically outperform AVL trees on insert/delete-heavy workloads in practice.',
    bullets: [
      '🔴 New nodes are always inserted RED - violating "no red-red" is cheaper to fix than violating black-height',
      '🎨 Case 1 (red uncle): just RECOLOR parent/uncle/grandparent - no rotation, very cheap',
      '🔄 Cases 2 & 3 (black uncle): rotation IS needed - straighten a "triangle" shape first, then rotate',
      '⚡ Red-Black trees are tuned to resolve via cheap recoloring whenever possible - fewer rotations than AVL overall',
    ],
    tip: "The full Red-Black fix-up logic has several mirrored sub-cases (left versus right versions of each), which is why production implementations are notoriously fiddly to write correctly from scratch - but the THREE-CASE shape covered here (red uncle → recolor; black uncle forming a triangle → straighten then rotate; black uncle forming a line → rotate and swap colors) is the complete conceptual skeleton every variant follows. Recognizing which of these three situations you are in is the real skill; the exact rotation directions are just mirror images depending on which side of the tree you are working on.",
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'A newly inserted Red-Black tree node is always colored __________ - inserting it black would immediately break the equal-black-height rule, while this color only risks a cheaper-to-fix violation.',
    codeParts: ["// A newly inserted node is always colored __________:\n\nclass RedBlackNode {\n    constructor(value) {\n        this.value = value;\n        this.color = '", "';   // ALWAYS this color on insertion - never starts black\n    }\n}\n\n// Inserting black would break property 5 (equal black-height) immediately and certainly.\n// Inserting ", " only risks breaking property 4 (no two ", "s in a row) - fixable via\n// cheap recoloring or, at worst, a rotation - covered in the fix-up cases above."],
    answer: 'red',
    tiles: ['red', 'black', 'white', 'gray'],
  },
  {
    type: 'theory',
    title: 'AVL vs Red-Black - Choosing Between Them ⚖️',
    text: "Both AVL and Red-Black trees guarantee O(log n) height - but they make different trade-offs in HOW TIGHTLY they enforce that balance, and that difference has real, measurable consequences for which workloads each one suits best.\n\n                          AVL TREES                    RED-BLACK TREES\n  Balance strictness        TIGHT - height ≈ 1.44×log₂(n)   LOOSER - height ≤ 2×log₂(n+1)\n  Lookup speed                slightly FASTER (shorter tree)    slightly slower (somewhat taller)\n  Insert/delete cost           MORE rotations, on average        FEWER rotations, on average\n  Real-world usage              less common in standard libraries  Java TreeMap/TreeSet, C++ std::map/set,\n                                                                       Linux kernel scheduler, many databases\n\nWhen AVL\'s tighter balance wins:\n  Workloads that are LOOKUP-HEAVY and modify the tree relatively rarely benefit from AVL\'s\n  shorter average height - every search benefits from the stricter balance, and the (rarer)\n  insert/delete cost matters less overall.\n\nWhen Red-Black\'s looser balance wins:\n  Workloads with FREQUENT insertions and deletions benefit from Red-Black\'s cheaper, more\n  often-recoloring-only fix-up logic - exactly why it became the default choice baked into so\n  many language standard libraries, which need to perform well across a WIDE variety of\n  real-world usage patterns, not just lookup-heavy ones.\n\nThe practical takeaway:\n  You will very rarely need to implement either of these from scratch in real application code\n  - virtually every mainstream language\'s standard library already provides a Red-Black-tree-\n  backed sorted map/set (Java\'s TreeMap, C++\'s std::map, and similar). Understanding HOW they\n  work is what lets you reason correctly about their guaranteed performance characteristics.",
    bullets: [
      '⚖️ AVL: tighter balance, faster lookups, more rotations - best for lookup-heavy, modify-rarely workloads',
      '⚖️ Red-Black: looser balance, slightly slower lookups, fewer rotations - best for frequent insert/delete workloads',
      '📚 Red-Black trees are the more common real-world choice: Java TreeMap/TreeSet, C++ std::map/std::set, the Linux kernel',
      '🛠️ In practice, you almost always use a language\'s existing Red-Black-tree-backed type rather than implementing either from scratch',
    ],
    tip: 'This AVL-vs-Red-Black choice is a smaller-scale echo of a theme that has run through the entire Trees unit: a STRICTER guarantee (AVL\'s tighter balance) costs more to MAINTAIN, while a LOOSER guarantee (Red-Black\'s relaxed balance) is cheaper to maintain but gives up a little raw performance on the operation it did not optimize for. Neither is objectively better - exactly as with the heap-vs-BST and BST-vs-hash-table comparisons from earlier lessons, the right choice depends on which specific operation your actual workload performs most often.',
  },
  {
    type: 'theory',
    title: 'Why This Solves the BST Problem - Guaranteed, Not Just Average ⏱️',
    text: "Putting every structure from the last two lessons side by side makes the payoff of this entire lesson concrete: self-balancing trees deliver the SAME Big-O as a balanced plain BST, but as an unconditional GUARANTEE rather than a hopeful average case.\n\n                    PLAIN BST              SELF-BALANCING BST (AVL or Red-Black)\n  Average case        O(log n)                O(log n)\n  WORST case            O(n)                    O(log n)  - GUARANTEED, no exceptions\n  Sorted-insertion       degenerates to O(n)      automatically rebalances - stays O(log n)\n  Insertion order matters?    YES, a lot              NO - height stays bounded regardless\n\nRevisiting the 1,000,000-node example from the Binary Trees and BST lessons:\n  A PLAIN BST built from sorted data: height 999,999 - search costs up to 1,000,000 comparisons.\n  A SELF-BALANCING BST built from the SAME sorted data: height stays around 20 - search costs\n  around 20 comparisons, EVERY time, regardless of how the data arrived.\n  Same million values. Same operations. The ONLY difference is whether the tree actively\n  defends its own balance - and that difference is the entire reason this lesson exists.\n\nWhy \"worst case\" is the number that actually matters in production systems:\n  An \"average case O(log n)\" promise is cold comfort if your SPECIFIC application happens to\n  insert data in a pattern that triggers the bad case (sorted timestamps, sequential IDs - both\n  flagged as realistic risks in the BST lesson). A GUARANTEED worst case means you never have to\n  worry about which insertion pattern your data happens to follow - the tree handles it either way.",
    bullets: [
      '⏱️ Plain BST: O(log n) average, O(n) worst case - sorted insertion is a realistic, common trigger for the worst case',
      '✅ Self-balancing BST: O(log n) GUARANTEED, in every case, including sorted insertion',
      '🎯 Same 1,000,000-node example: plain BST height 999,999 vs. self-balancing height ~20 - identical data, opposite outcomes',
      '🏭 In production, a guaranteed worst case matters more than a good average - you cannot control how your data happens to arrive',
    ],
    tip: 'This is the single most important takeaway to carry forward from this entire two-lesson arc: "O(log n) on average" and "O(log n) guaranteed" sound similar but are NOT the same promise, and the gap between them is exactly where real production incidents happen - a system that performs beautifully in testing (where data happens to arrive in a favorable order) can degrade dramatically in production (where it does not). Whenever genuinely predictable, worst-case-safe performance matters, reach for a self-balancing tree rather than a plain BST, precisely because it closes that gap entirely.',
  },
  {
    type: 'theory',
    title: 'Rotations Preserve the BST Property - Why This Still Works 🔧',
    text: 'It is worth confirming explicitly that a rotation - which rearranges several node pointers - never breaks the BST ordering rule from the previous lesson. If it did, every other BST operation (search, inorder traversal, range queries) would silently stop working correctly.\n\nA single right rotation, examined carefully:\n  Before:           8                 After rotateRight(8):        3\n                    /                                              / \\\n                   3                  ─────────────►             1   8\n                  / \\\n                 1   5\n\n  Notice that 5 - which was 3\'s RIGHT child before the rotation - must move to become 8\'s NEW\n  LEFT child afterward (not shown above for simplicity, but essential in the real algorithm).\n  This placement is not arbitrary: 5 is greater than 3 (it was 3\'s right child) but less than 8\n  (it was originally inside 8\'s left subtree) - so "8\'s new left child" is EXACTLY where the\n  BST rule says 5 belongs, relative to the new arrangement.\n\nThe general principle - a rotation only ever moves ONE subtree, and always to a position where it still fits:\n  function rotateRight(node) {\n      const newRoot = node.left;\n      node.left = newRoot.right;        // 5 moves here - still between 3 and 8 in value, correctly placed\n      newRoot.right = node;\n      return newRoot;\n  }\n  Every rotation in both AVL and Red-Black trees follows this exact same principle: the ONE\n  subtree that must relocate is always moved to the ONE position consistent with the BST rule\n  - which is precisely why rotations can restructure a tree\'s SHAPE without ever needing to\n  re-sort or re-validate the values themselves.\n\nWhy this matters for trusting these structures:\n  Every BST operation from the previous lesson - search, inorder traversal producing sorted\n  output, range queries - continues to work correctly on an AVL or Red-Black tree, specifically\n  BECAUSE rotations are carefully designed to never violate the ordering invariant, even while\n  aggressively changing the tree\'s shape.',
    bullets: [
      '🔧 A rotation rearranges pointers but NEVER changes which values exist where they belong, relative to the BST rule',
      '📐 The one subtree that relocates during a rotation always moves to the one position consistent with BST ordering',
      '✅ Every BST operation (search, inorder traversal, range queries) keeps working correctly after any rotation',
      '🎯 This is WHY self-balancing trees can aggressively restructure shape while still being trustworthy BSTs',
    ],
    tip: "This slide is worth returning to if a rotation implementation ever feels like \"too much pointer-juggling to trust.\" The reliable way to verify any rotation you write is correct: check that every node's value still sits between its new parent's value and the appropriate boundary - exactly the BST validation technique (the narrowing min/max bounds) from the previous lesson. If a rotation passes that exact check, both for the moved subtree and for the rotation's two main participants, it has correctly preserved the BST property no matter how the pointers were rearranged.",
  },
  {
    type: 'theory',
    title: 'Real-World Uses - Where Self-Balancing Trees Actually Run 🌍',
    text: "Self-balancing trees are not an academic curiosity - Red-Black trees specifically run inside some of the most widely used software in the world, often invisibly, every single day.\n\nLanguage standard libraries:\n  Java's TreeMap and TreeSet, and C++'s std::map and std::set, are virtually always implemented\n  as Red-Black trees internally - exactly the structures this lesson covered, providing the\n  guaranteed O(log n) sorted-map operations those languages expose to every programmer using them.\n\nThe Linux kernel:\n  The Completely Fair Scheduler (CFS), responsible for deciding which process gets CPU time\n  next on every Linux machine, uses a Red-Black tree internally to efficiently track and select\n  the process that has received the least CPU time so far - a direct, production-critical\n  application of exactly the structure covered in this lesson.\n\nFilesystems and databases:\n  Several filesystems (including parts of ext4) and some database index implementations use\n  Red-Black trees (or related balanced-tree variants) to maintain efficiently searchable,\n  sorted structures on disk or in memory.\n\nClosing the loop on this course's entire Trees unit:\n  Binary Trees taught the SHAPE and traversal fundamentals. Binary Search Trees added the\n  ORDERING rule, and an enormous list of capabilities, alongside one serious risk (degenerate\n  shape). Heaps showed a DIFFERENT, narrower trade-off (give up ordering, gain trivial O(1)\n  min/max). This lesson closes the loop: self-balancing trees keep the BST's full ordering AND\n  eliminate its one serious risk - at the cost of more bookkeeping on every modification. Every\n  one of these trade-offs has been a deliberate design choice, not an accident - and recognizing\n  WHICH trade-off a given real-world problem actually needs is the skill this entire unit has\n  been building toward.",
    bullets: [
      '📚 Java TreeMap/TreeSet, C++ std::map/std::set - Red-Black trees, running inside code you already use',
      '🖥️ The Linux kernel\'s CFS process scheduler - a Red-Black tree, deciding CPU time on every Linux machine, right now',
      '💾 Filesystems (ext4) and some database indexes use Red-Black or related balanced-tree variants',
      '🔁 This closes the Trees unit: Binary Trees (shape) → BST (order, with a risk) → Heaps (a narrower trade) → Balanced Trees (order, risk eliminated)',
    ],
    tip: "If you take only one lesson forward from this entire multi-lesson Trees unit, make it this: every tree variant studied - plain binary trees, BSTs, heaps, AVL trees, Red-Black trees - is a deliberate answer to the question \"which specific operations does my problem need fast, and which guarantees actually matter, worst case included?\" There is no single \"best\" tree; there is only the tree whose particular trade-offs match your particular problem, and you now have the vocabulary and the mental models to make that choice correctly.",
  },
  {
    type: 'complete',
    title: 'Lesson Complete! 🎉',
    text: "Outstanding - you've mastered Balanced Trees (AVL and Red-Black) at full depth!\n\n✅ Why self-balancing trees exist - directly solve the BST lesson's sorted-insertion danger; actively fix imbalance via rotation after every insert/delete, guaranteeing O(log n) height always\n✅ Balance factor - height(left) − height(right); valid AVL range is -1, 0, or +1; ±2 triggers an immediate rotation\n✅ AVL rotations - four cases: LL (single right rotation), RR (single left rotation), LR and RL (double rotations, straighten then rotate); same-sign balance factors mean single rotation, opposite signs mean double\n✅ right - the single rotation that fixes a Left-Left imbalance, restoring the AVL balance invariant\n✅ AVL insertion - insert like a plain BST, then walk back up recomputing balance factors, rotating at the first ancestor found unbalanced; never needs more than one rotation per insertion\n✅ balance - the factor (height difference) recomputed at every ancestor on the way back up after insertion; the number that decides whether and how to rotate\n✅ AVL deletion - same rotation logic as insertion, but may require rebalancing at MULTIPLE ancestors, since shrinking a subtree's height can cascade upward\n✅ Red-Black trees - five properties (red/black coloring, black root, black nil leaves, no red-red, equal black-height); guarantee height ≤ 2×log₂(n+1), looser than AVL but cheaper to maintain\n✅ black - the color the root must always be, one of the five Red-Black invariants\n✅ Red-Black insertion - new nodes always inserted red; fixed via cheap recoloring (red uncle) or rotation (black uncle, triangle/line shapes)\n✅ red - the color every newly inserted Red-Black node starts as; risks a cheaper-to-fix violation than inserting black would\n✅ AVL vs Red-Black - AVL: tighter balance, faster lookups, more rotations; Red-Black: looser balance, fewer rotations, the more common real-world default (Java TreeMap, C++ std::map, Linux kernel)\n✅ Guaranteed worst case - the core payoff: O(log n) in EVERY case, not just on average; the same million-node sorted-insertion example that broke a plain BST stays fast here\n✅ worst - the case self-balancing trees guarantee O(log n) for, unlike a plain BST which only promises that on average\n✅ Rotations preserve BST ordering - the one relocated subtree always moves to the one position consistent with the BST rule, which is why every BST operation (search, inorder traversal, range queries) keeps working correctly afterward\n✅ Real-world uses - Java TreeMap/TreeSet, C++ std::map/std::set, the Linux kernel's CFS scheduler, filesystem and database indexes - closing the loop on this course's entire Trees unit",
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

export default function DSBalancedTreesLessonPage() {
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
