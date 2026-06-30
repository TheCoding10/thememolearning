import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

const MAX_HEARTS = 5;

const SLIDES = [
  {
    type: 'theory',
    title: 'The Single-Source Shortest Path Problem 🗺️',
    text: 'Given a WEIGHTED graph and a source vertex, the single-source shortest path problem asks: what is the minimum TOTAL EDGE WEIGHT path from the source to every other reachable vertex? This generalizes the shortest-path problem the BFS & DFS lesson already solved for unweighted graphs.\n\nWhy BFS is not enough here - recapping the exact gap from the Graphs lesson:\n  BFS finds the path with the FEWEST edges - correct for UNWEIGHTED graphs (or graphs where\n  every edge costs the same). The moment edges carry DIFFERENT weights, fewest edges no longer\n  means cheapest total cost - a 1-edge path costing 100 is worse than a 3-edge path costing 10\n  total. This lesson delivers the algorithm built specifically to close that gap: Dijkstra\'s\n  Algorithm, briefly previewed in the Heaps lesson and now covered in complete, rigorous depth.\n\nThe initial precondition - non-negative edge weights:\n  Dijkstra\'s Algorithm, as covered in the next several slides, REQUIRES every edge weight to be\n  zero or positive. Why this precondition exists - and what to do when it is violated - is\n  covered in full later in this lesson, once the algorithm\'s correctness proof makes the reason\n  precise rather than just asserted.\n\nWhat "shortest path" actually computes, precisely:\n  For every vertex v reachable from the source, the algorithm computes distance[v] - the\n  MINIMUM possible sum of edge weights along any path from source to v - plus enough\n  information (parent pointers, exactly like the BFS lesson) to reconstruct that actual\n  cheapest path, not just its total cost.',
    bullets: [
      '🗺️ Single-source shortest path: minimum TOTAL edge weight from source to every reachable vertex',
      '⚖️ BFS finds fewest EDGES - correct only when all edges cost the same; weighted graphs need a different algorithm',
      '⚠️ Dijkstra\'s Algorithm requires non-negative edge weights - the reason is proven precisely later in this lesson',
      '🧭 The output: distance[v] for every vertex, plus parent pointers to reconstruct the actual cheapest path',
    ],
    tip: 'It is worth stating the BFS-versus-Dijkstra relationship explicitly: Dijkstra\'s Algorithm, run on a graph where every edge happens to have weight 1, behaves identically to plain BFS - the "always process the cheapest known vertex next" rule and "always process the earliest discovered vertex next" rule become the same rule when every edge costs the same. Dijkstra\'s is, in a real sense, BFS generalized to handle varying edge weights - exactly the relationship this entire lesson builds out in full.',
  },
  {
    type: 'theory',
    title: "Dijkstra's Algorithm - The Greedy Choice 🎯",
    text: "Dijkstra's Algorithm maintains a running \"best known distance\" for every vertex, and repeatedly makes one GREEDY choice: process the unvisited vertex with the SMALLEST known distance next, then RELAX every edge leaving it - updating any neighbor whose distance can be improved by going through the vertex just processed.\n\nThe full implementation, using the MinHeap-backed PriorityQueue from the Heaps lesson:\n  function dijkstra(graph, source) {\n      const distance = new Map(graph.vertices().map(v => [v, Infinity]));\n      const parent = new Map();\n      distance.set(source, 0);\n      const visited = new Set();\n      const pq = new PriorityQueue();\n      pq.enqueue(source, 0);\n\n      while (!pq.isEmpty) {\n          const current = pq.dequeue();              // the CHEAPEST known unvisited vertex - the greedy choice\n          if (visited.has(current)) continue;            // may have been enqueued more than once - skip stale entries\n          visited.add(current);\n\n          for (const { neighbor, weight } of graph.getWeightedNeighbors(current)) {\n              const candidate = distance.get(current) + weight;\n              if (candidate < distance.get(neighbor)) {     // RELAXATION - found a cheaper path to neighbor\n                  distance.set(neighbor, candidate);\n                  parent.set(neighbor, current);\n                  pq.enqueue(neighbor, candidate);\n              }\n          }\n      }\n      return { distance, parent };\n  }\n\nDefining RELAXATION precisely - the single operation this entire algorithm is built from:\n  relax(u, v, weight): IF distance[u] + weight < distance[v], THEN update distance[v] to that\n  smaller value (and remember u as v's new parent). Relaxation never makes a distance WORSE -\n  it only ever tightens (\"relaxes\") an overestimate down toward a value that might be the truth.\n\nWhy this is the EXACT same algorithmic skeleton as BFS, with one change:\n  Compare directly to the BFS implementation from the previous lesson: a frontier structure,\n  a visited set, examining neighbors and updating their tracked value. The ONLY change here is\n  swapping BFS's plain queue for a PRIORITY queue, and swapping \"distance = parent's distance\n  + 1\" for \"distance = parent's distance + edge weight.\" Recognizing this is precisely the\n  Heaps lesson's promise, delivered in full.",
    bullets: [
      '🎯 The greedy choice: always process the unvisited vertex with the SMALLEST known distance next',
      '🔧 Relaxation: if going through the current vertex offers a cheaper path to a neighbor, update it',
      '🏗️ Exactly BFS\'s skeleton (frontier + visited + neighbor examination), with a priority queue replacing a plain queue',
      '📐 distance[v] starts at Infinity for every non-source vertex - relaxation only ever tightens it toward the truth',
    ],
    tip: "It is worth explicitly noticing the `if (visited.has(current)) continue;` line - a vertex can be enqueued into the priority queue MULTIPLE times (once per relaxation that improves its distance), and by the time the cheapest of those stale entries is dequeued, that vertex may already have been finalized through an even better path discovered afterward. Skipping already-visited vertices when dequeued is what keeps the algorithm correct despite this; without it, the same vertex could be processed - and its neighbors relaxed - more than once unnecessarily.",
  },
  {
    type: 'theory',
    title: "Tracing Dijkstra's Step by Step 🔍",
    text: 'Walking through a complete, concrete example makes every detail of the algorithm tangible - the priority queue contents, the distance updates, and the final path reconstruction.\n\nThe graph (weighted, undirected) - vertices A through E:\n      A --4-- B\n      |       |\n      2       5\n      |       |\n      C --1-- D --3-- E\n      (also: A --8-- D directly)\n\nTracing dijkstra(graph, "A"):\n  Initial: distance = {A:0, B:∞, C:∞, D:∞, E:∞}.  pq = [(A,0)]\n  Dequeue A (dist 0). Relax: B via A = 0+4=4 (better than ∞) -> distance[B]=4, parent[B]=A\n    C via A = 0+2=2 (better) -> distance[C]=2, parent[C]=A\n    D via A = 0+8=8 (better) -> distance[D]=8, parent[D]=A\n  pq = [(C,2), (B,4), (D,8)]\n  Dequeue C (dist 2) - CHEAPEST available. Relax: D via C = 2+1=3 (better than 8!) -> distance[D]=3, parent[D]=C\n  pq = [(B,4), (D,3), (D,8)]\n  Dequeue D (dist 3) - the BETTER entry, not the stale 8. Relax: E via D = 3+3=6 -> distance[E]=6, parent[E]=D\n  pq = [(B,4), (E,6), (D,8)]\n  Dequeue B (dist 4) - no improving relaxations from B.\n  Dequeue E (dist 6) - done.\n  Dequeue D (dist 8) - STALE entry, D already visited - skip immediately.\n  FINAL distances: A:0, B:4, C:2, D:3, E:6\n\nReconstructing the shortest path to E, via parent pointers:\n  E <- D <- C <- A   (reversed: A -> C -> D -> E, total cost 2+1+3 = 6 ✅ matches distance[E])\n  // Notice the algorithm correctly discovered that going A -> C -> D (cost 3) beats the direct\n  // A -> D edge (cost 8) - exactly the kind of "indirect route is actually cheaper" insight\n  // that makes weighted shortest-path problems genuinely harder than unweighted BFS.',
    bullets: [
      '🔍 Tracing reveals the key subtlety: D\'s distance improves TWICE (8, then 3) before being finalized',
      '🗑️ The stale (D, 8) entry sitting in the queue is correctly skipped once dequeued, after D is already visited',
      '🛣️ The algorithm correctly finds that the INDIRECT route A→C→D (cost 3) beats the DIRECT edge A→D (cost 8)',
      '🧭 Parent pointers, walked backward from E, reconstruct the exact cheapest path: A → C → D → E',
    ],
    tip: 'This trace is worth re-reading specifically for the D vertex\'s journey: it starts at distance 8 (via the direct edge from A), gets RELAXED down to 3 once C is processed and reveals a cheaper route, and only THEN gets correctly finalized at 3. This is exactly why the algorithm cannot simply finalize a vertex\'s distance the moment it is first discovered - it must wait until that vertex is actually DEQUEUED (guaranteed to be the cheapest remaining candidate) before treating its distance as final, which is precisely what the correctness proof on the next slide formalizes.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: "The operation that checks whether going through the current vertex offers a cheaper path to a neighbor - and updates that neighbor's distance if so - is called __________. It never makes a distance worse, only tightens an overestimate toward the truth.",
    codeParts: ["// __________ checks for a cheaper path through the current vertex:\n\nfunction ", '(distance, parent, u, v, weight) {\n    const candidate = distance.get(u) + weight;\n    if (candidate < distance.get(v)) {\n        distance.set(v, candidate);     // tighten v\'s distance toward the truth\n        parent.set(v, u);\n        return true;     // a ', "ation happened - v's distance improved\n    }\n    return false;     // no improvement - already optimal relative to u\n}\n\n// Dijkstra's entire algorithm is built from repeatedly applying ", ' to every edge of the cheapest unvisited vertex.'],
    answer: 'relaxation',
    tiles: ['relaxation', 'rotation', 'partition', 'traversal'],
  },
  {
    type: 'theory',
    title: "Why Dijkstra's Works - A Correctness Proof ✅",
    text: 'The greedy choice - always process the cheapest known vertex next - is only valid because of a precise, provable guarantee: the moment a vertex is dequeued (and marked visited), its distance value is GUARANTEED to be the true shortest distance, never to be improved again.\n\nThe theorem, stated precisely:\n  When vertex v is dequeued from the priority queue, distance[v] equals the TRUE shortest-path\n  distance from the source to v - and this value will never change again.\n\nThe proof, by contradiction:\n  Suppose v is the FIRST vertex ever dequeued with an INCORRECT (too large) distance value.\n  Since the true shortest path to v exists, it must pass through some sequence of vertices -\n  consider the LAST vertex u on that true shortest path BEFORE reaching v (possibly u = source\n  itself). Because v is the FIRST mistake, u\'s distance was already CORRECTLY finalized when u\n  was dequeued, earlier than v.\n  When u was processed, the edge (u, v) WAS relaxed - meaning distance[v] was already set to\n  AT MOST distance[u] + weight(u,v), which by assumption EQUALS the true shortest distance to v.\n  So distance[v] could not have been larger than the truth when v is dequeued - CONTRADICTING\n  the assumption that v\'s distance was wrong. No such "first mistake" can exist.\n\nWHY non-negative weights are essential to this exact proof:\n  The argument relies on: "anything still in the queue, with a distance GREATER than or equal\n  to v\'s, cannot possibly lead to a path to v that is cheaper than v\'s current distance." This\n  is ONLY true because every remaining edge weight is non-negative - adding a non-negative\n  number to an already-larger-or-equal distance can never produce something SMALLER. A\n  negative edge weight could let a currently-larger-looking path become cheaper than v\'s\n  distance AFTER v has already been finalized - directly breaking this exact step of the proof,\n  precisely the failure mode explored concretely two slides from now.',
    bullets: [
      '✅ Theorem: once a vertex is dequeued, its distance is PROVABLY the true shortest distance - finalized forever',
      '📐 Proof by contradiction: the "first mistake" assumption leads to a relaxation that already fixed the supposed error',
      '🔑 The proof depends ENTIRELY on non-negative weights - adding a non-negative number can never make a sum smaller',
      '⚠️ A negative edge could let a "later" path become cheaper AFTER finalization - the exact failure explored next',
    ],
    tip: 'This proof is worth comparing directly to the BFS shortest-path proof from the previous lesson: both use the SAME proof technique (assume a "first mistake," derive a contradiction from how the algorithm processes things in a specific order) applied to a different ordering rule - BFS orders by discovery layer, Dijkstra orders by cumulative distance. Recognizing this exact "first counterexample leads to contradiction" proof template recurring across multiple algorithms in this course is a genuinely transferable skill for verifying the correctness of new greedy algorithms you encounter later.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: "Dijkstra's correctness proof guarantees that once a vertex is __________ (dequeued from the priority queue), its distance value is provably the true shortest distance and will never be updated again.",
    codeParts: ['// Once a vertex is __________, its distance is PROVABLY correct, forever:\n\nwhile (!pq.isEmpty) {\n    const current = pq.dequeue();\n    if (visited.has(current)) continue;\n    visited.add(current);     // current is now ', " - its distance is FINAL, by the proof\n\n    for (const { neighbor, weight } of graph.getWeightedNeighbors(current)) {\n        // relax edges - but NEVER reconsider current's own distance again, since it is ", '\n    }\n}\n\n// The proof shows: the FIRST vertex ', " with a wrong distance leads to a contradiction - so none exists."],
    answer: 'finalized',
    tiles: ['finalized', 'initial', 'tentative', 'random'],
  },
  {
    type: 'theory',
    title: "Dijkstra's Big-O - Deriving O((V+E) log V) 📊",
    text: "Dijkstra's efficiency comes directly from the priority queue's O(log n) operations, exactly as the Heaps lesson established - deriving the full Big-O precisely connects that earlier lesson's promise to this one's algorithm.\n\nCounting every operation across the whole algorithm:\n  DEQUEUE operations: each vertex is dequeued and finalized at most once (after that, it is\n    skipped via the visited check) - at most V dequeues, each costing O(log V) - total O(V log V).\n  ENQUEUE operations: every successful relaxation enqueues a vertex - and since each EDGE can\n    trigger at most one relaxation (from its one direction of examination, or two for an\n    undirected edge), there are at most O(E) enqueue operations, each costing O(log V) - total\n    O(E log V).\n  Adding these together: O(V log V) + O(E log V) = O((V + E) log V).\n\nWhy this matches the Heaps lesson's PriorityQueue Big-O exactly:\n  Recall from that lesson: peek() is O(1), but enqueue() and dequeue() are both O(log n) -\n  bubble-up and bubble-down. Every single distance update in Dijkstra's Algorithm triggers\n  exactly one of those O(log V) operations, which is precisely why the V and E counts above\n  each get multiplied by log V, rather than staying as plain O(V) or O(E).\n\nThe alternative - a naive O(V²) implementation, without a heap at all:\n  function dijkstraNaive(graph, source) {\n      // ... instead of a priority queue, scan ALL unvisited vertices each time to find the minimum:\n      for (let i = 0; i < V; i++) {\n          const current = findMinUnvisited(distance, visited);    // O(V) scan, V times -> O(V^2)\n          // ... relax current's edges, O(E) total across the whole algorithm ...\n      }\n  }\n  This costs O(V²) overall - WORSE than the heap-based O((V+E) log V) for SPARSE graphs (where\n  E is much smaller than V²), but can actually be FASTER for very DENSE graphs (where E is\n  close to V², making the log V factor on a huge E term outweigh the simpler O(V²) scan).",
    bullets: [
      '📊 O((V+E) log V): V dequeues at O(log V) each, plus up to E enqueues (relaxations) at O(log V) each',
      '🔗 Directly inherits the Heaps lesson\'s PriorityQueue Big-O - every distance update costs one O(log V) operation',
      '🐌 A naive O(V²) version (scanning for the minimum without a heap) exists too - and can be faster on very DENSE graphs',
      '✅ The heap-based version wins for SPARSE graphs - the common, realistic case, exactly as the Graphs lesson established',
    ],
    tip: 'This is a satisfying, concrete payoff of building this course\'s lessons in order: understanding the Heaps lesson\'s PriorityQueue Big-O (O(1) peek, O(log n) enqueue/dequeue) directly and immediately explains Dijkstra\'s O((V+E) log V) without needing any new analysis technique - it is simply "count how many heap operations happen, and multiply by their known cost." Whenever a new algorithm uses a data structure you have already analyzed, deriving its Big-O is usually this exact kind of straightforward multiplication, rather than a fresh derivation from scratch.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: "Dijkstra's Big-O includes a factor of __________ V, inherited directly from the priority queue's enqueue and dequeue costs established in the Heaps lesson.",
    codeParts: ['// Dijkstra inherits a factor of __________ V from the priority queue\'s O(', ' V) operations:\n\n// V dequeues, each costing O(', ' V)  -> O(V ', ' V) total\n// up to E enqueues (relaxations), each costing O(', ' V)  -> O(E ', ' V) total\n\n// TOTAL: O(V ', ' V) + O(E ', " V) = O((V + E) ", ' V)\n\n// This is EXACTLY the Heaps lesson\'s PriorityQueue cost (O(1) peek, O(', " n) enqueue/dequeue),\n// now multiplying through Dijkstra's V dequeues and E relaxations."],
    answer: 'log',
    tiles: ['log', 'linear', 'square', 'constant'],
  },
  {
    type: 'theory',
    title: "Why Dijkstra's FAILS with Negative Weights ⚠️",
    text: "The correctness proof from two slides ago depended entirely on non-negative weights - and a concrete counterexample shows exactly how Dijkstra's Algorithm produces a genuinely WRONG answer the moment a negative edge is introduced.\n\nA graph with one negative edge, where Dijkstra goes wrong:\n      A --4-- B\n       \\       \\\n        1      -3\n         \\       \\\n          C ------ D   (edge C->D has weight... let's make it concrete with directed edges)\n\n  Directed edges: A->B (weight 4), A->C (weight 1), C->B (weight -3)\n\nRunning Dijkstra's from A - watch B get finalized too early:\n  Initial: distance = {A:0, B:∞, C:∞}\n  Dequeue A (dist 0). Relax: B via A = 0+4=4 -> distance[B]=4.  C via A = 0+1=1 -> distance[C]=1\n  pq = [(C,1), (B,4)]\n  Dequeue C (dist 1) - cheaper than B, processed first. Relax: B via C = 1+(-3) = -2 (BETTER than 4!)\n    -> distance[B] should update to -2 ... BUT if B had ALREADY been dequeued and finalized\n    before C (in a graph shaped to force that ordering), this improvement would be discovered\n    TOO LATE, after B\'s distance was already incorrectly treated as final.\n  // Even in THIS exact ordering, where the relaxation happens to still catch the improvement,\n  // the deeper problem is structural: Dijkstra\'s ENTIRE algorithm design assumes finalizing\n  // the smallest CURRENT distance is always safe - and a negative edge can make a vertex with\n  // a currently LARGER distance secretly cheaper once a negative edge is later traversed.\n\nWhy this breaks the proof's core assumption, precisely:\n  The correctness proof relied on: \"anything still in the queue, with distance >= v's distance,\n  cannot lead to something cheaper than v.\" A negative weight directly violates this - a vertex\n  with a currently LARGER tracked distance can absolutely lead to something CHEAPER once a\n  negative edge is traversed from it, which is exactly the scenario the greedy ordering assumed\n  was impossible.\n\nWhat to do instead - previewed here, delivered in full next:\n  When negative weights are possible, Dijkstra's Algorithm simply cannot be trusted - the\n  Bellman-Ford algorithm, covered in full on the next slide, is specifically designed to handle\n  this case correctly, at the cost of being slower.",
    bullets: [
      '⚠️ A negative edge can make a vertex with a CURRENTLY LARGER distance secretly cheaper once traversed',
      '💥 This directly violates the correctness proof\'s core assumption - Dijkstra can finalize the WRONG distance',
      '🚫 There is no reliable patch for this within Dijkstra\'s greedy structure - the algorithm itself is simply the wrong tool',
      '🔮 Bellman-Ford, covered next, is specifically designed to handle negative weights correctly',
    ],
    tip: 'This negative-weight failure is one of the most important "know the limits of your tool" lessons in all of graph algorithms - Dijkstra\'s Algorithm is extremely fast and extremely widely used, but it is not a universal shortest-path solution; it is a solution specifically engineered around the non-negative-weight assumption, and using it on a graph that violates that assumption can silently produce a confidently wrong answer with no error or warning at all. Always verify this precondition explicitly before trusting Dijkstra\'s output on a graph whose weights are not guaranteed non-negative.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: "Dijkstra's Algorithm can produce a genuinely WRONG answer when a graph contains a __________ edge weight - because a vertex with a currently larger tracked distance can become cheaper after traversing one, directly violating the correctness proof's core assumption.",
    codeParts: ['// A __________ edge weight can make Dijkstra finalize the WRONG distance:\n\n// Directed edges: A->B (weight 4), A->C (weight 1), C->B (weight -3)   <- a ', ' weight!\n\n// If B is finalized at distance 4 BEFORE C is processed, the algorithm misses that\n// A->C->B costs only 1 + (-3) = -2 - much cheaper, but discovered too late.\n\n// The proof assumed: "anything still queued, with distance >= v\'s, cannot beat v."\n// A ', " edge breaks this assumption directly - Bellman-Ford (next) handles this case correctly."],
    answer: 'negative',
    tiles: ['negative', 'positive', 'zero', 'large'],
  },
  {
    type: 'theory',
    title: 'Bellman-Ford - Handling Negative Weights Correctly 🔄',
    text: "Bellman-Ford solves the exact problem Dijkstra's Algorithm cannot: it correctly computes shortest paths even with negative edge weights, by giving up the greedy ordering entirely in favor of a simpler, brute-force-style repeated relaxation - and it can detect negative CYCLES as a direct bonus.\n\nThe full implementation:\n  function bellmanFord(graph, source) {\n      const distance = new Map(graph.vertices().map(v => [v, Infinity]));\n      distance.set(source, 0);\n      const V = graph.vertices().length;\n\n      for (let i = 0; i < V - 1; i++) {                   // relax EVERY edge, V-1 times total\n          for (const { u, v, weight } of graph.edges()) {\n              if (distance.get(u) + weight < distance.get(v)) {\n                  distance.set(v, distance.get(u) + weight);    // the SAME relaxation operation as Dijkstra\n              }\n          }\n      }\n\n      for (const { u, v, weight } of graph.edges()) {        // ONE more round, to DETECT negative cycles\n          if (distance.get(u) + weight < distance.get(v)) {\n              return { negativeCycle: true };                      // still improving? a negative cycle exists!\n          }\n      }\n      return { distance, negativeCycle: false };\n  }\n\nWhy V-1 rounds is exactly the right number - no more, no fewer:\n  Any genuine shortest path (assuming no negative cycle) visits each vertex AT MOST ONCE, so\n  it uses AT MOST V-1 edges. Each FULL round of relaxing every edge guarantees the correct\n  distance propagates ONE additional edge further along any such path. After V-1 full rounds,\n  every shortest path's distance - no matter how many edges it needed, up to the maximum\n  possible V-1 - has had enough rounds to fully propagate and become correct.\n\nWhy a negative CYCLE makes \"shortest path\" undefined entirely:\n  If a cycle's total weight is negative, looping around it repeatedly makes the \"distance\"\n  arbitrarily small, without limit - there is no well-defined shortest path at all for any\n  vertex reachable through that cycle. The extra V-th round of relaxation specifically detects\n  this: if ANY distance can still improve after the supposedly-sufficient V-1 rounds, a\n  negative cycle must be responsible.",
    bullets: [
      '🔄 Bellman-Ford: relax EVERY edge, V-1 times total - no priority queue, no greedy ordering, works with negative weights',
      '📐 V-1 rounds is exactly enough: any genuine shortest path uses at most V-1 edges, and each round propagates one edge further',
      '🚨 Negative cycle detection: if distances STILL improve after V-1 rounds, a negative cycle exists - shortest path is undefined',
      '⚖️ Trade-off: correctly handles negative weights, but O(V×E) - typically slower than Dijkstra\'s O((V+E) log V)',
    ],
    tip: "Bellman-Ford's brute-force-feeling simplicity (just relax everything, repeatedly, with no clever ordering at all) is precisely what makes it ROBUST against negative weights where Dijkstra's clever greedy ordering breaks down. This is a recurring theme worth recognizing across algorithm design generally: a simpler, less optimized approach is sometimes more ROBUST to edge cases that break a faster, more clever one - the right choice depends on whether your actual problem can guarantee the assumptions the faster approach needs.",
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'Bellman-Ford relaxes every edge in the graph, repeated __________ times - exactly one less than the number of vertices - because any genuine shortest path uses at most that many edges.',
    codeParts: ['// Bellman-Ford relaxes every edge, repeated __________ times:\n\nfunction bellmanFord(graph, source) {\n    const distance = new Map(graph.vertices().map(v => [v, Infinity]));\n    distance.set(source, 0);\n    const V = graph.vertices().length;\n\n    for (let i = 0; i < ', "; i++) {     // exactly this many full rounds - no more, no fewer\n        for (const { u, v, weight } of graph.edges()) {\n            if (distance.get(u) + weight < distance.get(v)) distance.set(v, distance.get(u) + weight);\n        }\n    }\n\n    // ONE more round to check for a negative cycle - if distances STILL improve past ", ' rounds,\n    // a negative cycle exists, since a genuine shortest path never needs more than ', ' edges.\n}'],
    answer: 'V-1',
    tiles: ['V-1', 'V', 'E', 'V+1'],
  },
  {
    type: 'theory',
    title: 'Dijkstra vs Bellman-Ford - Choosing the Right Algorithm ⚖️',
    text: "With both algorithms covered, here is the complete, practical comparison for choosing between them.\n\n                       DIJKSTRA'S ALGORITHM              BELLMAN-FORD\n  Time complexity         O((V+E) log V)                    O(V × E)\n  Negative weights?         NOT supported - wrong answers      Fully supported, correctly\n  Negative cycle detection   no - assumes none exist             YES - detects them directly\n  Typical speed              much faster in practice             noticeably slower, but more robust\n  Core technique               greedy (process cheapest first)    brute-force repeated relaxation\n\nThe deciding question, in practice:\n  Can you GUARANTEE every edge weight is non-negative? If yes (the common case - physical\n  distances, travel times, financial costs that are always non-negative by their nature),\n  Dijkstra's Algorithm is faster and the clear right choice. If negative weights are POSSIBLE,\n  or if you specifically need to detect negative cycles (a meaningful signal in some problems,\n  covered in the next slide's surprising real-world example), Bellman-Ford is required -\n  Dijkstra's speed advantage is irrelevant if it produces a wrong answer.\n\nWhy this mirrors a recurring theme from across this entire course:\n  A faster, cleverer algorithm (Dijkstra's greedy approach) makes a real assumption about its\n  input (non-negative weights) that a slower, more brute-force algorithm (Bellman-Ford) does\n  not need to make. This exact \"speed bought at the cost of a real assumption\" trade-off has\n  recurred throughout this course - Quick Sort's pivot-choice assumption, hash tables' lack of\n  ordering, and now Dijkstra's non-negative-weight requirement all follow the same pattern.",
    bullets: [
      "✅ Dijkstra's: O((V+E) log V), much faster, but REQUIRES non-negative weights - wrong answers otherwise",
      '✅ Bellman-Ford: O(V×E), slower, but handles negative weights correctly AND detects negative cycles directly',
      '🎯 The deciding question: can you guarantee non-negative weights? If yes, Dijkstra; if not, Bellman-Ford',
      '🔁 Speed bought at the cost of a real input assumption - the same trade-off pattern recurring across this whole course',
    ],
    tip: "A practical middle ground worth knowing: if you are not certain whether negative weights might appear, but performance matters, you can run Bellman-Ford ONCE on a graph to verify no negative cycle exists and that all effective shortest-path distances are well-defined, and THEN use Dijkstra's Algorithm for repeated queries against that same graph going forward, if you have independently confirmed all weights are non-negative. The two algorithms are not mutually exclusive tools - they can be combined according to which guarantee you can actually establish about your specific data.",
  },
  {
    type: 'theory',
    title: 'A* Search - Dijkstra Plus a Heuristic 🧭',
    text: 'A* (pronounced "A-star") extends Dijkstra\'s Algorithm with one powerful addition: a HEURISTIC function estimating the remaining distance to a specific GOAL, letting the search focus toward that goal instead of expanding uniformly outward in every direction.\n\nThe key change - prioritize by g(v) + h(v), not just g(v):\n  Dijkstra\'s priority queue orders vertices by g(v) - the actual distance traveled SO FAR.\n  A* orders by f(v) = g(v) + h(v), where h(v) is a HEURISTIC ESTIMATE of the remaining distance\n  from v to the goal (for a road map, straight-line distance is a common, simple heuristic).\n\n  function aStar(graph, source, goal, heuristic) {\n      const g = new Map(graph.vertices().map(v => [v, Infinity]));\n      g.set(source, 0);\n      const pq = new PriorityQueue();\n      pq.enqueue(source, heuristic(source, goal));               // priority = g + h, g starts at 0\n      while (!pq.isEmpty) {\n          const current = pq.dequeue();\n          if (current === goal) return reconstructPath(current);    // found the goal - stop immediately\n          for (const { neighbor, weight } of graph.getWeightedNeighbors(current)) {\n              const candidate = g.get(current) + weight;\n              if (candidate < g.get(neighbor)) {\n                  g.set(neighbor, candidate);\n                  pq.enqueue(neighbor, candidate + heuristic(neighbor, goal));    // g + h, not just g\n              }\n          }\n      }\n  }\n\nWhy this is faster than Dijkstra\'s for SINGLE-target searches:\n  Dijkstra\'s Algorithm, computing distances to EVERY vertex, has no reason to prefer exploring\n  toward any particular direction. A*\'s heuristic actively steers exploration TOWARD the goal,\n  often finding it after examining far fewer vertices - at the cost of only working for\n  ONE specific source-goal pair at a time, unlike Dijkstra\'s all-destinations result.\n\nThe ADMISSIBILITY requirement - why the heuristic must never overestimate:\n  If h(v) ever OVERESTIMATES the true remaining distance, A* can prioritize a worse vertex over\n  a genuinely better one, producing a SUBOPTIMAL final path. A heuristic that NEVER overestimates\n  (an "admissible" heuristic) guarantees A* still finds the true shortest path - straight-line\n  distance is admissible for road networks, since no real route can ever be shorter than a\n  straight line between two points.',
    bullets: [
      '🧭 A*: Dijkstra\'s exact algorithm, but prioritizing by g(v) + h(v) instead of just g(v)',
      '🎯 h(v): a heuristic ESTIMATE of remaining distance to the goal - steers exploration toward it, not outward uniformly',
      '⚡ Faster than Dijkstra\'s for single-target searches; loses the "distance to every vertex at once" result',
      '✅ Admissibility: the heuristic must NEVER overestimate, or A* can return a suboptimal (wrong) path',
    ],
    tip: 'A* is, in practice, the algorithm most video game pathfinding systems and many real GPS systems actually use - not plain Dijkstra\'s - precisely because they almost always need a path to ONE specific destination, not distances to every reachable location simultaneously. The straight-line-distance heuristic for road networks is a particularly clean example of admissibility: it is mathematically guaranteed never to overestimate the true driving distance (since roads can only ever be longer than a straight line, never shorter), which is exactly why it provably never breaks A*\'s correctness.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'A* extends Dijkstra\'s Algorithm by adding a __________ function that estimates the remaining distance to a specific goal - prioritizing vertices by distance-so-far PLUS this estimate, steering the search toward the goal instead of expanding in every direction equally.',
    codeParts: ['// A __________ function estimates the remaining distance to the goal:\n\nfunction aStar(graph, source, goal, ', ') {\n    const g = new Map(graph.vertices().map(v => [v, Infinity]));\n    g.set(source, 0);\n    const pq = new PriorityQueue();\n    pq.enqueue(source, ', "(source, goal));     // priority = g + h\n    while (!pq.isEmpty) {\n        const current = pq.dequeue();\n        if (current === goal) return reconstructPath(current);\n        for (const { neighbor, weight } of graph.getWeightedNeighbors(current)) {\n            const candidate = g.get(current) + weight;\n            if (candidate < g.get(neighbor)) {\n                g.set(neighbor, candidate);\n                pq.enqueue(neighbor, candidate + ", '(neighbor, goal));     // g + h, not just g\n            }\n        }\n    }\n}\n\n// The ', " must NEVER overestimate (be 'admissible'), or A* can return a suboptimal path."],
    answer: 'heuristic',
    tiles: ['heuristic', 'distance', 'priority', 'weight'],
  },
  {
    type: 'theory',
    title: 'Real-World Applications - Including a Surprising One 🌍',
    text: "Shortest-path algorithms power systems you interact with daily, and one application turns Bellman-Ford's negative-cycle detection into a genuinely surprising financial tool.\n\nGPS navigation and mapping:\n  Real GPS systems compute routes using Dijkstra's Algorithm or A* on a road-network graph,\n  with travel time (not just distance) as the edge weight - exactly the weighted-graph model\n  this lesson has used throughout, at the scale of an entire country's road network.\n\nNetwork routing protocols - OSPF, a literal production use of Dijkstra's Algorithm:\n  OSPF (Open Shortest Path First), one of the most widely used routing protocols on the\n  internet, has routers LITERALLY run Dijkstra's Algorithm on a graph of network links to\n  compute their own routing tables - directly, by name, the exact algorithm from this lesson,\n  running inside real internet infrastructure right now.\n\nFlight booking systems:\n  Finding the cheapest (or fastest) multi-leg flight combination across an airline network is\n  a direct shortest-path problem - airports as vertices, individual flights as weighted edges.\n\nCurrency arbitrage detection - a genuinely surprising application of NEGATIVE CYCLES:\n  Model currencies as vertices, and exchange rates as edges - but weight each edge with the\n  NEGATIVE LOGARITHM of the exchange rate, not the rate itself. This clever transformation\n  converts MULTIPLYING exchange rates along a conversion chain into ADDING edge weights along\n  a path - exactly what shortest-path algorithms are built to handle.\n  A PROFITABLE arbitrage loop (converting currency A to B to C and back to A nets you MORE\n  money than you started with) corresponds EXACTLY to a NEGATIVE CYCLE in this transformed\n  graph - because multiplying rates greater than 1 around a profitable loop becomes a NEGATIVE\n  sum of log-weights. Running Bellman-Ford's negative-cycle detector on this currency graph\n  directly reveals real, exploitable arbitrage opportunities - a real technique used in\n  algorithmic trading systems.",
    bullets: [
      "🗺️ GPS/mapping: Dijkstra's or A* on a road network, with travel time as the edge weight",
      "🌐 OSPF: a real internet routing protocol where routers literally run Dijkstra's Algorithm to build routing tables",
      '✈️ Flight booking: cheapest/fastest multi-leg routes as a direct shortest-path problem',
      '💱 Currency arbitrage: negative-log exchange rates as weights - a profitable arbitrage loop IS a negative cycle',
    ],
    tip: 'The currency arbitrage example is worth sitting with specifically because it demonstrates a powerful, general technique: transforming a MULTIPLICATIVE problem into an ADDITIVE one via logarithms, so that an algorithm built for sums (shortest path) can solve a problem that was originally about products (compounding exchange rates). This log-transform trick reappears across many areas of computer science and mathematics whenever a problem involves multiplying many factors together - recognizing it as an option, not just memorizing this one application, is the real transferable insight.',
  },
  {
    type: 'complete',
    title: 'Lesson Complete! 🎉',
    text: "Excellent - you've mastered Shortest Paths (Dijkstra's Algorithm) at full depth!\n\n✅ The single-source shortest path problem - minimum TOTAL edge weight from source to every reachable vertex; closes the exact gap BFS leaves open once edges have varying weights\n✅ Dijkstra's Algorithm - greedy: always process the cheapest known unvisited vertex next, then relax its edges; exactly BFS's skeleton with a priority queue replacing a plain queue\n✅ relaxation - the core operation: if going through the current vertex offers a cheaper path to a neighbor, update that neighbor's distance; never makes a distance worse\n✅ Tracing Dijkstra's - the worked example showed a vertex's distance improving twice (8, then 3) before being correctly finalized, and a stale queue entry being safely skipped\n✅ Correctness proof - once a vertex is dequeued, its distance is PROVABLY the true shortest distance, by contradiction; depends entirely on non-negative weights\n✅ finalized - the state of a vertex once dequeued; its distance is provably correct forever, by the contradiction proof\n✅ Big-O - O((V+E) log V), derived directly from the Heaps lesson's O(log V) enqueue/dequeue costs; a naive O(V²) version exists too, sometimes faster on dense graphs\n✅ log - the factor Dijkstra's inherits from the priority queue's enqueue/dequeue costs, multiplying through both the V dequeues and E relaxations\n✅ Negative weight failure - a negative edge can make a currently-larger-distance vertex secretly cheaper after finalization, directly violating the correctness proof\n✅ negative - the type of edge weight that breaks Dijkstra's correctness guarantee entirely, with no reliable patch within its greedy structure\n✅ Bellman-Ford - relax every edge V-1 times, no greedy ordering; correctly handles negative weights; one more round detects negative cycles directly\n✅ V-1 - the exact number of relaxation rounds Bellman-Ford needs, since any genuine shortest path uses at most that many edges\n✅ Dijkstra vs Bellman-Ford - Dijkstra faster but requires non-negative weights; Bellman-Ford slower but robust to negative weights and detects negative cycles\n✅ A* Search - Dijkstra plus a heuristic, prioritizing by g(v)+h(v) instead of just g(v); faster for single-target searches; requires an admissible (never-overestimating) heuristic\n✅ heuristic - the function A* adds to estimate remaining distance to the goal, steering exploration toward it instead of expanding uniformly outward\n✅ Real-world applications - GPS/mapping, OSPF (a real internet routing protocol literally running Dijkstra's), flight booking, and currency arbitrage detection via Bellman-Ford's negative-cycle check on negative-log exchange rate weights",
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

export default function AlgoShortestPathsLessonPage() {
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
