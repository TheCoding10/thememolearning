import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

const MAX_HEARTS = 5;

const SLIDES = [
  {
    type: 'theory',
    title: 'What Is a Minimum Spanning Tree? - Precisely Defined 🌉',
    text: 'Given a connected, undirected, WEIGHTED graph, a SPANNING TREE is a subset of its edges that connects every vertex, with no cycles - exactly the tree definition from the Binary Trees lesson (connected, acyclic), now built from a SUBSET of an existing graph\'s edges rather than from scratch. A MINIMUM spanning tree (MST) is the spanning tree whose edges sum to the smallest possible TOTAL weight.\n\nThe real-world framing - connecting cities as cheaply as possible:\n  Imagine needing to connect every city in a region with cable or road, where each possible\n  connection has a cost. A spanning tree connects every city using the FEWEST possible\n  connections (V-1, for V cities - any more would create a redundant cycle). The MST is\n  whichever valid spanning tree achieves this at the LOWEST total cost.\n\nA graph can have MULTIPLE different spanning trees - only some are minimum:\n      A --4-- B               Spanning tree 1: A-B, B-C, A-D       total = 4+3+2 = 9\n      |  \\     |               Spanning tree 2: A-D, D-C, B-C       total = 2+1+3 = 6  <- the MST!\n      2   5    3\n      |     \\  |\n      D --1-- C\n  // Both selections connect all 4 vertices with exactly 3 edges (V-1) and no cycles - both are\n  // VALID spanning trees. Only the second one achieves the MINIMUM possible total weight.\n\nWhy exactly V-1 edges, never more or fewer:\n  Fewer than V-1 edges cannot possibly connect all V vertices (a connected graph on V vertices\n  needs at least V-1 edges, the same fact underlying the degenerate-tree height discussions\n  from the Trees lessons). More than V-1 edges, on a tree-shaped (acyclic) structure, would\n  necessarily create a cycle - and a cycle means at least one of those edges is REDUNDANT for\n  connectivity, contradicting the definition of a tree.',
    bullets: [
      '🌉 Spanning tree: a subset of a graph\'s edges connecting all vertices, with no cycles - exactly V-1 edges',
      '💰 Minimum spanning tree (MST): the spanning tree with the smallest possible TOTAL edge weight',
      '🔢 A graph can have multiple valid spanning trees - only the cheapest one (or ones, if tied) is/are minimum',
      '🏙️ Real framing: connect every city as cheaply as possible, with no redundant connections',
    ],
    tip: 'It is worth noting explicitly that "minimum spanning tree" requires the graph to be CONNECTED to begin with - if the original graph has multiple disconnected components, no single spanning tree can connect everything, and the best you can compute is a "minimum spanning FOREST" (one MST per connected component, exactly the connected-components technique from the BFS & DFS lesson, applied per component). Both algorithms covered in this lesson assume a connected input graph unless stated otherwise.',
  },
  {
    type: 'theory',
    title: 'The Cut Property - Why Greedy Algorithms Work for MST 🔪',
    text: 'Both algorithms in this lesson rely on one foundational theorem - the CUT PROPERTY - playing the exact same role for MSTs that the correctness proof played for Dijkstra\'s Algorithm in the previous lesson.\n\nThe theorem, stated precisely:\n  For ANY way of splitting a graph\'s vertices into two non-empty groups (a "cut"), the MINIMUM\n  WEIGHT edge crossing between those two groups MUST be part of SOME minimum spanning tree.\n\nThe proof, by an exchange argument (the same style of reasoning as algorithm correctness throughout this course):\n  Suppose some MST does NOT include that minimum crossing edge e. Since the MST is a spanning\n  tree, it must STILL connect both groups somehow - meaning it uses some OTHER crossing edge,\n  call it f, with weight >= weight(e) (since e was the minimum crossing edge by assumption).\n  Removing f from this MST splits it into two pieces - one per original group. Adding e back in\n  reconnects them, producing a NEW spanning tree whose total weight is AT MOST the original\n  (since weight(e) <= weight(f)). If weight(e) < weight(f) strictly, this NEW tree is STRICTLY\n  cheaper - contradicting that the original was already minimum. So weight(e) must equal\n  weight(f), and e could have been included all along without making the MST any worse.\n\nWhy this single theorem justifies BOTH algorithms in this lesson:\n  Kruskal\'s Algorithm (covered next) repeatedly picks the globally cheapest remaining edge that\n  does not create a cycle - which is always the minimum edge crossing SOME cut (the cut between\n  the two components that edge would connect). Prim\'s Algorithm (covered later) repeatedly\n  picks the cheapest edge crossing the cut between "vertices already in the growing tree" and\n  "vertices not yet included." Both are, underneath, simply applying the cut property\n  repeatedly - just choosing a DIFFERENT cut to apply it to at each step.',
    bullets: [
      '🔪 Cut property: the minimum-weight edge crossing ANY cut must belong to some MST',
      '📐 Proof by exchange: swapping a cheaper crossing edge in for a more expensive one never makes the tree worse',
      '🔧 Kruskal\'s applies this to the cut between an edge\'s two components, every time it considers an edge',
      '🌱 Prim\'s applies this to the cut between the growing tree and everything not yet included',
    ],
    tip: 'This exchange-argument proof technique is worth recognizing as a third member of the "prove a greedy algorithm correct" family alongside BFS\'s layer-induction proof and Dijkstra\'s first-mistake-contradiction proof from the previous two lessons. All three share the same underlying move: assume the greedy choice could be wrong, then show that "fixing" the supposed mistake never makes things worse - and is sometimes strictly better - which is exactly what proves the greedy choice was safe all along.',
  },
  {
    type: 'theory',
    title: "Kruskal's Algorithm - Sort Edges, Add Greedily 🔧",
    text: "Kruskal's Algorithm builds an MST directly from the cut property: sort every edge by weight, and greedily add the cheapest remaining edge - UNLESS it would create a cycle, in which case skip it.\n\nThe algorithm, in outline (the cycle-check is replaced with a real data structure next slide):\n  function kruskal(graph) {\n      const edges = [...graph.edges()].sort((a, b) => a.weight - b.weight);   // SORT first - O(E log E)\n      const mst = [];\n      const components = new ComponentTracker(graph.vertices());                // placeholder - Union-Find next\n\n      for (const edge of edges) {\n          if (components.find(edge.u) !== components.find(edge.v)) {             // would NOT create a cycle\n              mst.push(edge);\n              components.union(edge.u, edge.v);                                       // merge their components\n          }\n          // if they're ALREADY in the same component, adding this edge WOULD create a cycle - skip it\n      }\n      return mst;\n  }\n\nTracing on the example graph from the first slide (edges sorted by weight):\n  Edges sorted: D-C(1), A-D(2), B-C(3), A-B(4), A-C(5)\n  Consider D-C(1): D and C in DIFFERENT components -> ADD. Components: {A},{B},{D,C}\n  Consider A-D(2): A and D in DIFFERENT components -> ADD. Components: {A,D,C},{B}\n  Consider B-C(3): B and C in DIFFERENT components -> ADD. Components: {A,D,C,B}  <- all connected!\n  Consider A-B(4): A and B ALREADY in the SAME component -> would create a cycle -> SKIP\n  Consider A-C(5): also already connected -> SKIP\n  RESULT: MST = {D-C, A-D, B-C}, total weight = 1+2+3 = 6   ✅ matches the MST found by inspection earlier\n\nWhy checking \"are these already connected?\" is exactly equivalent to \"would this create a cycle?\":\n  If u and v are ALREADY in the same connected component (reachable from each other using\n  already-chosen edges), adding ANOTHER edge directly between them creates a second path\n  between them - and two distinct paths between the same two vertices is, by definition, a\n  cycle. This is the exact question the next slide's data structure is built to answer\n  efficiently.",
    bullets: [
      "🔧 Kruskal's: sort all edges by weight, greedily add the cheapest one that does NOT create a cycle",
      '✅ "Would this create a cycle?" is exactly the same question as "are these two vertices already connected?"',
      '🔢 Tracing the example: D-C, A-D, B-C are added (no cycle); A-B and A-C are skipped (already connected)',
      '🎯 Directly applies the cut property from the previous slide, one globally-cheapest edge at a time',
    ],
    tip: 'Notice that Kruskal\'s Algorithm does not care AT ALL about which specific vertex it "starts" from, or about building up one connected piece at a time in any particular order - it simply works through the GLOBALLY sorted edge list, growing potentially several separate tree fragments simultaneously before they eventually merge together. This is a genuinely different shape of greedy algorithm from Dijkstra\'s or Prim\'s (covered later), which both grow a single connected structure outward from one starting point - worth noticing as a real structural distinction, not just a different efficiency profile.',
  },
  {
    type: 'theory',
    title: 'Union-Find - The Data Structure Kruskal\'s Needs 🔗',
    text: "Efficiently answering \"are these two vertices already in the same component?\" - over and over, as Kruskal's Algorithm processes every edge - needs a dedicated data structure: UNION-FIND (also called Disjoint Set Union), introduced here for the first time in this course.\n\nThe two operations Union-Find provides:\n  find(x)    - returns a REPRESENTATIVE element identifying which set/component x belongs to\n  union(x,y) - merges x's set and y's set into one combined set\n\nThe naive implementation - each set is a tree, find() walks up to the root:\n  class UnionFind {\n      #parent = new Map();\n      constructor(items) {\n          for (const item of items) this.#parent.set(item, item);    // initially, every item is its OWN root\n      }\n      find(x) {\n          while (this.#parent.get(x) !== x) x = this.#parent.get(x);    // walk UP until reaching the root\n          return x;\n      }\n      union(x, y) {\n          const rootX = this.find(x), rootY = this.find(y);\n          if (rootX !== rootY) this.#parent.set(rootX, rootY);             // attach one root under the other\n      }\n  }\n\nTracing union(A,D), then union(A,B) on items [A,B,C,D]:\n  Initial: parent = {A:A, B:B, C:C, D:D}     <- every item is its own root, 4 separate sets\n  union(A,D): find(A)=A, find(D)=D -> attach A under D -> parent = {A:D, B:B, C:C, D:D}\n  union(A,B): find(A) walks A->D, returns D. find(B)=B -> attach D under B -> parent = {A:D, B:B, C:C, D:B}\n  find(A) now: A -> D -> B, returns B - A and B (and D) are confirmed to be in the SAME set\n\nWhy this naive version can degenerate - the SAME risk as a plain BST:\n  If union() always attaches the SECOND tree underneath the FIRST without any care, repeatedly\n  unioning in an unlucky order can produce a long CHAIN - exactly the degenerate, height-n tree\n  shape from the BST lesson - making find() cost O(n) in the worst case. The next slide's\n  optimizations fix this directly.",
    bullets: [
      '🔗 Union-Find: find(x) returns which set x belongs to; union(x,y) merges two sets into one',
      '🌳 Naive implementation: each set is a tree of parent pointers; find() walks up to the root',
      '⚠️ A careless union() order can produce a long degenerate chain - the SAME risk as a plain BST',
      '🆕 This is a genuinely new data structure for this course, introduced specifically because Kruskal\'s needs it',
    ],
    tip: 'It is worth appreciating how directly this connects to material already covered: Union-Find\'s naive degeneration risk is structurally identical to the plain BST\'s sorted-insertion disaster from the Data Structures course - an unlucky sequence of operations can produce a tall, thin tree instead of a short, bushy one, costing real performance. And just as AVL/Red-Black trees fixed that risk for BSTs through active rebalancing, Union-Find has its OWN pair of targeted optimizations, covered in full on the next slide, that solve the exact same underlying problem in this new context.',
  },
  {
    type: 'theory',
    title: 'Union-Find Optimizations - Union by Rank and Path Compression ⚡',
    text: 'Two small, independent optimizations transform Union-Find from a structure with a real O(n) worst case into one with an almost-constant amortized cost per operation - one of the most striking efficiency results in this entire course.\n\nOptimization 1 - UNION BY RANK: always attach the SMALLER tree under the LARGER one:\n  class UnionFind {\n      #parent = new Map();\n      #rank = new Map();           // an estimate of each tree\'s height\n      constructor(items) {\n          for (const item of items) { this.#parent.set(item, item); this.#rank.set(item, 0); }\n      }\n      union(x, y) {\n          const rootX = this.find(x), rootY = this.find(y);\n          if (rootX === rootY) return;\n          if (this.#rank.get(rootX) < this.#rank.get(rootY)) {\n              this.#parent.set(rootX, rootY);                          // attach the SHORTER tree under the TALLER\n          } else if (this.#rank.get(rootX) > this.#rank.get(rootY)) {\n              this.#parent.set(rootY, rootX);\n          } else {\n              this.#parent.set(rootY, rootX);                            // equal rank - attach either way, rank grows\n              this.#rank.set(rootX, this.#rank.get(rootX) + 1);\n          }\n      }\n  }\n  // Always attaching the smaller tree under the larger one bounds the resulting tree\'s height\n  // to grow only LOGARITHMICALLY - never the long, degenerate chain the naive version risked.\n\nOptimization 2 - PATH COMPRESSION: flatten the path during every find():\n  find(x) {\n      if (this.#parent.get(x) !== x) {\n          this.#parent.set(x, this.find(this.#parent.get(x)));      // RECURSIVELY find the root, then point\n      }                                                                    // x DIRECTLY at it - flattening the path\n      return this.#parent.get(x);\n  }\n  // Every vertex visited along the way to the root gets repointed DIRECTLY to that root - so the\n  // NEXT find() on any of those vertices is instant, O(1), no walking required at all.\n\nThe combined result - amortized O(log* n), effectively O(1) in practice:\n  Using BOTH optimizations together gives an amortized cost so close to constant that it is\n  formally described using the iterated logarithm (log* n) - for any input size that could\n  ever exist in practice, this value is at most 4 or 5. Each operation behaves, for all\n  practical purposes, as if it were O(1).',
    bullets: [
      '⚡ Union by rank: always attach the SHORTER tree under the TALLER one - bounds height to grow only logarithmically',
      '🗜️ Path compression: every find() repoints every visited node DIRECTLY to the root - flattens future lookups to O(1)',
      '🎯 Combined: amortized O(log* n) - effectively constant time for any input size that could ever exist in practice',
      '✅ This is the Union-Find equivalent of AVL/Red-Black trees solving the plain BST\'s degeneration risk',
    ],
    tip: 'The iterated logarithm log* n is worth understanding intuitively even without the full formal derivation: it counts how many times you must apply log() to n before the result drops to 1 or below. For n = 2^65536 (a number with roughly 20,000 digits - vastly larger than the number of atoms in the observable universe), log* n is still only 5. This is why "amortized O(log* n)" is, in every practical sense, indistinguishable from O(1) - a genuinely remarkable efficiency result from combining two conceptually simple, independent optimizations.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'Path __________ repoints every node visited during a find() call directly to the root, flattening the tree so future lookups on those same nodes become instant.',
    codeParts: ['// Path __________ repoints visited nodes DIRECTLY to the root:\n\nfind(x) {\n    if (this.parent.get(x) !== x) {\n        this.parent.set(x, this.find(this.parent.get(x)));   // path ', '!\n    }                                                              // x now points STRAIGHT to the root\n    return this.parent.get(x);\n}\n\n// Combined with union by rank, this gives amortized O(log* n) - effectively O(1).\n// Without path ', ', every find() would have to re-walk the same chain every single time.'],
    answer: 'compression',
    tiles: ['compression', 'expansion', 'rotation', 'rebalancing'],
  },
  {
    type: 'theory',
    title: "Kruskal's Algorithm, Complete with Union-Find 📊",
    text: "Combining the sorting step with the optimized Union-Find data structure produces Kruskal's Algorithm in its complete, efficient, final form.\n\nThe full, complete implementation:\n  function kruskal(graph) {\n      const edges = [...graph.edges()].sort((a, b) => a.weight - b.weight);   // O(E log E)\n      const uf = new UnionFind(graph.vertices());                               // with both optimizations\n      const mst = [];\n      let totalWeight = 0;\n\n      for (const { u, v, weight } of edges) {\n          if (uf.find(u) !== uf.find(v)) {                // different components -> safe to add, by the cut property\n              uf.union(u, v);\n              mst.push({ u, v, weight });\n              totalWeight += weight;\n              if (mst.length === graph.vertices().length - 1) break;   // EARLY EXIT - MST is complete\n          }\n      }\n      return { mst, totalWeight };\n  }\n\nThe complete Big-O derivation:\n  SORTING the edges costs O(E log E) - this DOMINATES the entire algorithm's running time.\n  Processing each of the E edges performs at most TWO find() calls and one union() call, each\n  costing amortized O(log* n) (effectively O(1)) thanks to the previous slide's optimizations -\n  O(E) total for this part, which is dwarfed by the O(E log E) sorting cost.\n  OVERALL: O(E log E) - sorting is the bottleneck, exactly as the early-exit optimization above\n  hints at (the algorithm could finish well before examining every edge, but it still had to\n  SORT them all upfront).\n\nWhy the early-exit check matters in practice:\n  Once exactly V-1 edges have been added, the MST is GUARANTEED complete (a spanning tree on V\n  vertices needs no more than V-1 edges, as established on the very first slide) - continuing\n  to examine the remaining, more expensive edges would be wasted work, since none of them could\n  possibly improve an already-complete spanning tree.",
    bullets: [
      "🔧 Kruskal's, complete: sort edges (O(E log E)), then greedily add via Union-Find's find/union, with early exit at V-1 edges",
      '📊 Big-O: O(E log E) overall - sorting dominates; the Union-Find operations are effectively O(1) each by comparison',
      '🛑 Early exit at exactly V-1 added edges - a spanning tree never needs more, by the very first slide\'s definition',
      '✅ This is the complete, production-ready version of the algorithm sketched two slides ago',
    ],
    tip: 'It is worth noticing that Union-Find\'s near-O(1) operations make them essentially "free" relative to the sorting step here - the ENTIRE practical cost of Kruskal\'s Algorithm is dominated by that one O(E log E) sort. This is a useful general lesson for analyzing any algorithm with multiple distinct phases: identify which phase actually DOMINATES the total cost, and recognize that further optimizing an already-cheap phase (like Union-Find here) yields essentially no real-world benefit once a more expensive phase is the genuine bottleneck.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: "Kruskal's checks whether two vertices already share the same find() result - exactly equivalent to asking whether adding that edge would create a __________, which is why it gets skipped if so.",
    codeParts: ["// Same find() result means adding the edge would create a __________:\n\nfunction kruskal(graph) {\n    const edges = [...graph.edges()].sort((a, b) => a.weight - b.weight);\n    const uf = new UnionFind(graph.vertices());\n    const mst = [];\n    for (const { u, v, weight } of edges) {\n        if (uf.find(u) !== uf.find(v)) {     // DIFFERENT sets - safe, no ", " risk\n            uf.union(u, v);\n            mst.push({ u, v, weight });\n        }\n        // SAME set already -> adding this edge WOULD create a ", '\n    }\n    return mst;\n}\n\n// Checking "already connected?" IS checking "would this create a ', "?" - the same question."],
    answer: 'cycle',
    tiles: ['cycle', 'tree', 'set', 'path'],
  },
  {
    type: 'theory',
    title: "Prim's Algorithm - Grow the Tree from One Vertex 🌱",
    text: "Prim's Algorithm takes a different approach to the same problem: start from ONE arbitrary vertex, and repeatedly grow the tree by adding the CHEAPEST edge connecting the current tree to any vertex NOT yet included - directly applying the cut property to the cut between \"in the tree\" and \"not yet in the tree.\"\n\nThe full implementation, using the PriorityQueue from the Heaps lesson:\n  function prim(graph, start) {\n      const inTree = new Set([start]);\n      const mst = [];\n      const pq = new PriorityQueue();\n      for (const { neighbor, weight } of graph.getWeightedNeighbors(start)) {\n          pq.enqueue({ from: start, to: neighbor, weight }, weight);\n      }\n      while (!pq.isEmpty && inTree.size < graph.vertices().length) {\n          const edge = pq.dequeue();                       // the CHEAPEST known edge leaving the tree\n          if (inTree.has(edge.to)) continue;                  // both endpoints already in the tree - stale, skip\n          inTree.add(edge.to);\n          mst.push(edge);\n          for (const { neighbor, weight } of graph.getWeightedNeighbors(edge.to)) {\n              if (!inTree.has(neighbor)) pq.enqueue({ from: edge.to, to: neighbor, weight }, weight);\n          }\n      }\n      return mst;\n  }\n\nTracing on the example graph, starting from A:\n  inTree={A}. Enqueue A's edges: (A-B,4), (A-D,2)\n  Dequeue (A-D,2) - cheapest. D not in tree -> ADD. inTree={A,D}. Enqueue D's edges: (D-C,1)\n  pq now has: (A-B,4), (D-C,1)\n  Dequeue (D-C,1) - cheapest. C not in tree -> ADD. inTree={A,D,C}. Enqueue C's edges: (C-B,3)\n  pq now has: (A-B,4), (C-B,3)\n  Dequeue (C-B,3) - cheapest. B not in tree -> ADD. inTree={A,D,C,B} - ALL vertices included!\n  RESULT: MST = {A-D, D-C, C-B}, total weight = 2+1+3 = 6   ✅ the SAME MST Kruskal's found, total weight 6",
    bullets: [
      '🌱 Prim\'s: start from one vertex, repeatedly add the cheapest edge connecting the tree to a NEW vertex',
      '📦 Uses a priority queue, exactly like Dijkstra\'s - but tracks the cheapest EDGE to the tree, not cumulative distance',
      '🗑️ Stale queue entries (both endpoints already in the tree) are skipped, exactly like Dijkstra\'s stale-entry handling',
      '✅ Tracing the example finds the SAME MST as Kruskal\'s did - both algorithms are guaranteed correct, by the cut property',
    ],
    tip: 'It is worth pausing on the fact that both algorithms found the exact same MST on this example - that is not a coincidence specific to this graph, but a direct consequence of the cut property proving BOTH approaches correct in general (when no edge weights tie, the MST is unique; when weights DO tie, multiple different-looking but equally cheap MSTs can exist, and the two algorithms might then produce different - but equally valid - results). Verifying this kind of "two different correct algorithms agree" outcome is a genuinely good way to build confidence that you have implemented both correctly.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: "Prim's Algorithm repeatedly adds the cheapest edge connecting the growing __________ to a vertex not yet included - directly applying the cut property to the boundary of that growing structure.",
    codeParts: ["// Prim's adds the cheapest edge connecting the growing __________ to a new vertex:\n\nfunction prim(graph, start) {\n    const inTree = new Set([start]);     // tracks which vertices are in the growing ", "\n    const mst = [];\n    const pq = new PriorityQueue();\n    // ... enqueue start's edges ...\n    while (!pq.isEmpty && inTree.size < graph.vertices().length) {\n        const edge = pq.dequeue();          // cheapest edge leaving the current ", '\n        if (inTree.has(edge.to)) continue;     // already in the ', '\n        inTree.add(edge.to);                     // the ', " just grew by one vertex\n        mst.push(edge);\n        // ... enqueue the new vertex's edges ...\n    }\n    return mst;\n}"],
    answer: 'tree',
    tiles: ['tree', 'source', 'graph', 'path'],
  },
  {
    type: 'theory',
    title: "Prim's vs Dijkstra's - Similar Code, Different Goal ⚖️",
    text: "Prim's Algorithm and Dijkstra's Algorithm look almost identical in code - both use a priority queue and grow a structure one vertex at a time - but they track a genuinely different quantity, solving two genuinely different problems.\n\nSide by side - the ONE line that differs:\n  DIJKSTRA'S - tracks CUMULATIVE distance from the source:\n      const candidate = distance.get(current) + weight;      // adds to the FULL path cost so far\n      if (candidate < distance.get(neighbor)) { ... }\n\n  PRIM'S - tracks only the SINGLE edge weight connecting to the tree:\n      pq.enqueue({ from: edge.to, to: neighbor, weight }, weight);    // just THIS edge's weight, not cumulative\n\nWhy this single difference changes the entire problem being solved:\n  Dijkstra's answers: \"what is the cheapest TOTAL PATH from the source to each vertex?\" - the\n  cumulative cost matters, because a path through several cheap edges can still beat a single\n  expensive direct edge. Prim's answers: \"what is the cheapest way to extend the CURRENT tree\n  by one more vertex?\" - only the SINGLE connecting edge's weight matters, not how far that\n  vertex is from the original starting point along any path.\n\nA concrete illustration of the difference:\n  If vertex X is connected to the current tree by one edge of weight 100, but is also reachable\n  via three other cheap edges (weight 1 each) through OTHER vertices already far from the\n  start, Dijkstra's would care about that cumulative cheap path; Prim's only cares about\n  finding the single CHEAPEST EDGE crossing into X from the tree's current boundary, regardless\n  of how that compares to any multi-edge path's total.",
    bullets: [
      '⚖️ Same code skeleton (priority queue, grow one vertex at a time) - but track a genuinely DIFFERENT value',
      '🛣️ Dijkstra\'s: cumulative path distance from the source - answers "cheapest total path?"',
      '🌉 Prim\'s: a single edge\'s weight connecting to the growing tree - answers "cheapest way to extend the tree?"',
      '🎯 The one-line code difference reflects a genuinely different underlying QUESTION, not just a coding style choice',
    ],
    tip: 'This comparison is a clean demonstration of a recurring lesson from this entire course: nearly-identical CODE can solve genuinely DIFFERENT problems, depending on exactly what value is being tracked and compared. Recognizing the structural similarity between Prim\'s and Dijkstra\'s is valuable - it means understanding one deeply gives you most of the tools to understand the other - but mistaking them for literally the same algorithm, just because the code looks alike, would be a real conceptual error worth avoiding.',
  },
  {
    type: 'theory',
    title: "Kruskal's vs Prim's - Choosing the Right MST Algorithm ⚖️",
    text: "With both MST algorithms fully covered, here is the practical comparison for choosing between them.\n\n                       KRUSKAL'S ALGORITHM                  PRIM'S ALGORITHM\n  Time complexity         O(E log E)                            O(E log V) with a heap\n  Core data structure       Union-Find (sort edges first)         Priority Queue (grow from a vertex)\n  Best for                  SPARSE graphs (fewer edges to sort)     DENSE graphs (close to V^2 edges)\n  Growth pattern             multiple tree fragments, merging        ONE tree, growing outward\n  Natural for                edge lists already available             adjacency-list/matrix representations\n\nWhy SPARSE graphs favor Kruskal's:\n  When E is small relative to V^2, sorting E edges (O(E log E)) is cheap, and Kruskal's overall\n  cost stays low. The algorithm's \"consider edges globally, in sorted order\" approach naturally\n  suits situations where you already have, or can easily produce, a manageable edge list.\n\nWhy DENSE graphs favor Prim's:\n  When E approaches V^2 (a nearly complete graph), sorting ALL of those edges upfront for\n  Kruskal's becomes expensive - O(V^2 log V) in the worst case. Prim's O(E log V), growing\n  incrementally from a vertex and only considering each edge once as it becomes relevant to\n  the growing tree's boundary, scales better in this dense regime.\n\nThe practical takeaway:\n  Both algorithms are CORRECT, always, by the same cut property - the choice between them is\n  purely a PERFORMANCE consideration based on how sparse or dense your specific graph is,\n  exactly the same kind of representation-driven efficiency choice the Graphs lesson\'s\n  adjacency-list-versus-matrix comparison already established.",
    bullets: [
      '⚖️ Both are always correct - the cut property guarantees it - the choice is purely a performance consideration',
      '🌿 Kruskal\'s (O(E log E)): favors SPARSE graphs - cheap to sort relatively few edges',
      '🌲 Prim\'s (O(E log V) with a heap): favors DENSE graphs - avoids sorting a huge edge list upfront',
      '🔁 The same sparse-vs-dense reasoning that drove the adjacency-list-vs-matrix choice in the Graphs lesson',
    ],
    tip: 'A useful mental shortcut for this choice, mirroring the Graphs lesson directly: if your graph is naturally represented as an EDGE LIST (a flat collection of connections, common in sparse real-world networks), Kruskal\'s fits naturally. If your graph is naturally represented as an ADJACENCY structure you are already exploring vertex by vertex (common in dense graphs, or when you are already running other vertex-centric algorithms like Dijkstra\'s on the same data), Prim\'s fits more naturally into that existing access pattern.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: "Kruskal's Algorithm (O(E log E)) is the better choice for __________ graphs, where relatively few edges keep the upfront sorting step cheap - Prim's tends to win instead on dense graphs.",
    codeParts: ["// Kruskal's favors __________ graphs - few edges, cheap to sort:\n\n// KRUSKAL'S: O(E log E)  -- dominated by sorting; cheap when E is small relative to V^2\n// PRIM'S:    O(E log V)  -- grows incrementally; scales better as E approaches V^2 (dense)\n\n// A ", " graph (E much smaller than V^2, the common real-world case from the Graphs lesson)\n// keeps Kruskal's sorting step cheap - making it the natural, efficient choice for ", " graphs.\n// A DENSE graph (E close to V^2) instead favors Prim's incremental, vertex-by-vertex growth."],
    answer: 'sparse',
    tiles: ['sparse', 'dense', 'directed', 'weighted'],
  },
  {
    type: 'theory',
    title: 'The Cycle Property - The Complementary Theorem 🔄',
    text: 'A second, complementary theorem deepens the understanding of WHY Kruskal\'s "skip an edge that would create a cycle" rule is exactly correct, not merely a convenient implementation detail.\n\nThe theorem, stated precisely:\n  For ANY cycle in the graph, the MAXIMUM weight edge in that cycle can NEVER be part of a\n  minimum spanning tree (unless multiple edges in the cycle tie for that maximum weight).\n\nThe intuition, directly:\n  If the heaviest edge in a cycle WERE included in a supposed MST, you could remove it (the\n  rest of the cycle still connects everything that edge connected, since a cycle has more than\n  one path between any two of its vertices) and the tree would STILL be fully connected and\n  acyclic - just cheaper. This directly contradicts the tree being minimum in the first place.\n\nHow this connects back to Kruskal\'s skip rule:\n  When Kruskal\'s Algorithm skips an edge because both endpoints are ALREADY connected, that\n  skipped edge would have closed a cycle with edges that were ALL chosen earlier - and because\n  Kruskal\'s processes edges in ascending sorted order, every edge already in the tree along\n  that cycle has a weight LESS THAN OR EQUAL TO the skipped edge\'s weight. The skipped edge is\n  therefore guaranteed to be the maximum (or tied for maximum) weight edge of that cycle -\n  exactly the edge the cycle property says can safely be excluded.\n\nWhy having BOTH the cut property and the cycle property matters:\n  The cut property justifies INCLUDING the minimum edge across any cut (what both algorithms\n  actively DO). The cycle property justifies EXCLUDING the maximum edge of any cycle (what\n  Kruskal\'s skip rule effectively DOES). Together, they give a complete theoretical picture\n  of both halves of every greedy decision these algorithms make.',
    bullets: [
      '🔄 Cycle property: the MAXIMUM weight edge in any cycle can never be part of an MST',
      '✂️ Removing a cycle\'s heaviest edge keeps everything connected (the rest of the cycle still works) - strictly cheaper',
      '🔧 This is EXACTLY why Kruskal\'s sorted-order skip rule is correct: the skipped edge is always the cycle\'s maximum',
      '🧩 Cut property (include the cheapest crossing edge) + cycle property (exclude the costliest cycle edge) = the complete picture',
    ],
    tip: 'Having two complementary theorems - one justifying what to INCLUDE, one justifying what to EXCLUDE - covering the same underlying problem from opposite directions is a recurring, valuable pattern in algorithm theory generally. Whenever you encounter a greedy algorithm and want to verify your own understanding of why it works, it is worth asking whether there is BOTH an "this choice is provably safe to include" argument AND a complementary "this alternative is provably safe to exclude" argument - having both significantly strengthens confidence in a greedy strategy\'s correctness.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'The cycle property states that the __________ weight edge in any cycle can never be part of a minimum spanning tree - removing it always leaves the rest of the cycle still fully connecting everything.',
    codeParts: ['// The __________ weight edge in any cycle can NEVER be part of an MST:\n\n// Cycle: A-B(4), B-C(3), C-A(5)   <- the edge C-A has the ', " weight (5) in this cycle\n\n// Removing C-A still leaves A-B-C fully connected (via the other two edges) - and the\n// resulting tree is STRICTLY CHEAPER, contradicting that a tree including the ", ' weight\n// edge of a cycle could ever be minimum.\n\n// This is EXACTLY why Kruskal\'s skips an edge that would close a cycle: it is always the ', ' edge of that cycle.'],
    answer: 'maximum',
    tiles: ['maximum', 'minimum', 'average', 'total'],
  },
  {
    type: 'theory',
    title: 'Real-World Applications of Minimum Spanning Trees 🌍',
    text: "MSTs solve a genuinely common real-world problem - connect everything as cheaply as possible - across several different domains.\n\nNetwork and infrastructure design:\n  Laying cable to connect every building in a campus, every city in a region with roads, or\n  every substation in a power grid, at the LOWEST possible total infrastructure cost, is a\n  direct MST application - exactly the city-connection framing from this lesson's first slide,\n  scaled up to real engineering projects.\n\nApproximation algorithms for the Traveling Salesman Problem:\n  The Traveling Salesman Problem (visit every city exactly once, minimizing total distance, then\n  return to the start) is NP-hard - no known efficient EXACT algorithm exists for large inputs.\n  A classic APPROXIMATION technique builds an MST first, then traverses it cleverly - guaranteed\n  to produce a tour no worse than TWICE the optimal tour's length, a useful, efficiently\n  computable bound when an exact solution is computationally out of reach.\n\nImage segmentation and clustering:\n  Treating pixels (or arbitrary data points) as graph vertices, with edge weights based on\n  similarity or distance, building an MST and then CUTTING its most expensive edges naturally\n  groups similar items together - a real, practical clustering technique used in computer\n  vision and data analysis.\n\nCircuit design:\n  Minimizing the total wire length needed to connect components on a circuit board or chip is,\n  again, directly an MST problem - connect every component, using the least total wire.\n\nWhy this lesson's two algorithms cover the vast majority of real MST needs:\n  Despite this being a genuinely rich topic with ongoing research into even faster\n  near-linear-time MST algorithms for specialized cases, Kruskal's and Prim's Algorithms,\n  exactly as covered in this lesson, remain the standard, sufficient tools for the overwhelming\n  majority of real-world MST applications encountered in practice.",
    bullets: [
      '🏗️ Network/infrastructure design: cheapest way to connect every building, city, or substation',
      '🗺️ TSP approximation: an MST-based technique guarantees a tour at most 2x the optimal length, when exact is infeasible',
      '🖼️ Image segmentation/clustering: cut an MST\'s most expensive edges to naturally group similar data points',
      '🔌 Circuit design: minimum total wire length connecting every component on a board or chip',
    ],
    tip: 'The MST-based TSP approximation is worth remembering as a broader strategic lesson, not just a clever trick: when an EXACT solution to a hard problem (TSP) is computationally infeasible, building on a related, EFFICIENTLY-solvable problem (MST) to get a guaranteed APPROXIMATE answer with a known worst-case bound is a genuinely common and valuable strategy across algorithm design. Recognizing "I cannot solve this exactly in reasonable time, but can I bound it using something I CAN solve efficiently?" is a mindset worth carrying forward into any future genuinely hard problem you encounter.',
  },
  {
    type: 'complete',
    title: 'Lesson Complete! 🎉',
    text: "Excellent - you've mastered Minimum Spanning Trees at full depth!\n\n✅ What is an MST - a spanning tree (connects all vertices, no cycles, exactly V-1 edges) with the smallest possible total edge weight; a graph can have multiple spanning trees but only the cheapest is/are minimum\n✅ The cut property - the minimum weight edge crossing ANY cut must belong to some MST, proven by an exchange argument; the foundation justifying both algorithms in this lesson\n✅ Kruskal's Algorithm - sort all edges by weight, greedily add the cheapest one that does not create a cycle; directly applies the cut property edge by edge\n✅ Union-Find - a new data structure: find(x) identifies x's set, union(x,y) merges two sets; the naive version risks the same degeneration as a plain BST\n✅ Union-Find optimizations - union by rank (attach the shorter tree under the taller) and path compression (flatten every find() path); combined, amortized O(log* n), effectively O(1)\n✅ compression - repoints every visited node directly to the root during find(), flattening future lookups to instant speed\n✅ Kruskal's, complete - O(E log E) overall, dominated entirely by the sorting step; Union-Find operations are effectively O(1) by comparison; early exit once V-1 edges are added\n✅ cycle - what adding an edge between two already-connected vertices would create; exactly what Kruskal's check (same find() result) detects and skips\n✅ Prim's Algorithm - start from one vertex, repeatedly add the cheapest edge connecting the growing tree to a new vertex; uses a priority queue, exactly like Dijkstra's\n✅ tree - the growing structure Prim's extends one vertex at a time, applying the cut property to its boundary\n✅ Prim's vs Dijkstra's - near-identical code, but Dijkstra's tracks cumulative path distance while Prim's tracks only a single connecting edge's weight - a genuinely different question\n✅ Kruskal's vs Prim's - both always correct; Kruskal's (O(E log E)) favors sparse graphs, Prim's (O(E log V)) favors dense graphs - a pure performance choice\n✅ sparse - the kind of graph that favors Kruskal's Algorithm, since sorting relatively few edges stays cheap\n✅ The cycle property - the MAXIMUM weight edge in any cycle can never be part of an MST; this is precisely why Kruskal's sorted-order skip rule is correct\n✅ maximum - the weight classification (within a cycle) that the cycle property proves can always be safely excluded from an MST\n✅ Real-world applications - network/infrastructure design, TSP approximation (guaranteed within 2x optimal), image segmentation/clustering, and circuit design",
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
    : '#dc2626';

  return (
    <div style={{
      background: '#1a0505', borderRadius: 14, padding: '1.25rem 1.5rem',
      marginBottom: '1.5rem', fontFamily: "'Fira Code','Courier New',monospace",
      fontSize: '0.88rem', lineHeight: 1.8,
      boxShadow: '0 4px 20px rgba(0,0,0,0.2)', whiteSpace: 'pre-wrap',
    }}>
      {parts.map((part, i) => {
        if (i === parts.length - 1) {
          return <span key={i} style={{ color: '#fee2e2' }}>{part}</span>;
        }
        return (
          <span key={i}>
            <span style={{ color: '#fee2e2' }}>{part}</span>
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

export default function AlgoMinimumSpanningTreesLessonPage() {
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

  const accentColor  = '#dc2626';
  const accentDark   = '#b91c1c';
  const accentLight  = '#fef2f2';
  const accentBorder = '#fecaca';

  return (
    <div style={{ minHeight: '100vh', background: '#fef2f2', fontFamily: "'Plus Jakarta Sans',sans-serif", display: 'flex', flexDirection: 'column' }}>

      <header style={{
        background: '#fff', borderBottom: '1px solid #e5e7eb',
        padding: '0.7rem 1.2rem', display: 'flex', alignItems: 'center', gap: '0.9rem',
        position: 'sticky', top: 0, zIndex: 10, boxShadow: '0 1px 4px rgba(0,0,0,0.06)',
      }}>
        <Link to="/courses/cs/algorithms" style={{ color: accentDark, fontWeight: 700, textDecoration: 'none', fontSize: '1.2rem', lineHeight: 1, flexShrink: 0 }}>✕</Link>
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
            <p style={{ margin: 0, fontSize: '0.88rem', color: '#7f1d1d', lineHeight: 1.65 }}>{slide.tip}</p>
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
                    boxShadow: isSelected ? `0 0 0 3px rgba(220,38,38,0.18)` : '0 2px 4px rgba(0,0,0,0.06)',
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
              boxShadow: `0 4px 0 #7f1d1d, 0 6px 20px rgba(220,38,38,0.35)`,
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
                ? `0 4px 0 #7f1d1d,0 6px 20px rgba(220,38,38,0.35)`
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
              padding: '1rem 1.2rem', fontSize: '0.87rem', color: '#7f1d1d',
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
              onClick={() => navigate('/courses/cs/algorithms')}
            >
              Back to Algorithms 🎉
            </button>
          </div>
        )}

      </main>
    </div>
  );
}
