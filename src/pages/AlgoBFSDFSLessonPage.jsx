import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

const MAX_HEARTS = 5;

const SLIDES = [
  {
    type: 'theory',
    title: 'BFS and DFS - The Two Fundamental Graph Traversals 🕸️',
    text: 'Breadth-First Search and Depth-First Search both explore every vertex reachable from a starting point - the Graphs lesson in the Data Structures course introduced both. This lesson goes further: treating them as formal ALGORITHMS, with proven correctness, precisely derived complexity, and a much wider range of applications than "visit everything once."\n\nThe shared skeleton, restated precisely:\n  Both algorithms maintain a FRONTIER of vertices waiting to be explored and a VISITED set\n  preventing repeat work, and both repeatedly: take one vertex from the frontier, process it,\n  and add its unvisited neighbors to the frontier. The ENTIRE difference between them is the\n  data structure managing that frontier - a QUEUE for BFS (FIFO - explore the earliest\n  discovered vertex next), a STACK for DFS (LIFO - explore the most recently discovered vertex\n  next, diving deep before circling back).\n\nWhy this lesson matters even after the Graphs lesson:\n  That earlier lesson established the mechanics. This lesson formalizes WHY they are correct\n  (proving BFS finds shortest paths, not just observing it works), derives their complexity\n  rigorously, and covers several powerful applications - bipartite checking, flood fill on\n  implicit grid graphs, multi-source BFS, and DFS-based topological sort - that go well beyond\n  what a first introduction to graphs typically covers.\n\nWhy "explore everything reachable" is such a common problem shape:\n  An enormous range of real problems - from "are these two web pages connected by links?" to\n  "can this maze be solved?" to "which servers can reach which others on this network?" -\n  reduce to exactly this one shape. Mastering BFS and DFS thoroughly pays off across a\n  remarkably wide variety of seemingly unrelated problems.',
    bullets: [
      '🕸️ Both BFS and DFS explore every reachable vertex using the SAME frontier + visited skeleton',
      '🔄 The only difference: a QUEUE (BFS, FIFO) versus a STACK (DFS, LIFO) managing the frontier',
      '🎯 This lesson formalizes correctness, derives complexity rigorously, and covers applications beyond basic traversal',
      '🌍 "Explore everything reachable from here" is one of the most common problem shapes in all of computer science',
    ],
    tip: 'If the queue-versus-stack distinction feels familiar, that is intentional - it is the exact same FIFO-versus-LIFO contrast from the Stacks and Queues lessons, now driving the difference between two of the most important graph algorithms in this entire course. Every detail in this lesson, from BFS\'s shortest-path guarantee to DFS\'s usefulness for backtracking-style problems, traces directly back to that one structural choice.',
  },
  {
    type: 'theory',
    title: 'Breadth-First Search - Full Implementation and Correctness 🌐',
    text: 'BFS explores level by level outward from a source vertex, using a queue - and it comes with a precise, provable guarantee: the first time BFS reaches any vertex, it has done so via the SHORTEST possible path, measured in number of edges.\n\nThe full implementation, tracking distance and parent for path reconstruction:\n  function bfs(graph, source) {\n      const distance = new Map([[source, 0]]);\n      const parent = new Map([[source, null]]);\n      const queue = [source];\n      while (queue.length > 0) {\n          const vertex = queue.shift();\n          for (const neighbor of graph.getNeighbors(vertex)) {\n              if (!distance.has(neighbor)) {\n                  distance.set(neighbor, distance.get(vertex) + 1);     // ONE more edge than vertex\n                  parent.set(neighbor, vertex);                            // remember HOW we got here\n                  queue.push(neighbor);\n              }\n          }\n      }\n      return { distance, parent };\n  }\n\nThe theorem, stated precisely: BFS computes true shortest-path distances\n  CLAIM: when bfs() finishes, distance.get(v) equals the minimum number of edges on any path\n  from source to v, for every reachable v.\n  PROOF SKETCH (by induction on BFS\'s layers): vertices at distance 0 (just the source) are\n  trivially correct. Assuming every vertex correctly assigned distance k is genuinely at\n  distance k, any NEWLY discovered neighbor must be at distance EXACTLY k+1 - it cannot be\n  closer (it was not yet reachable in k steps, or it would have been discovered already by an\n  earlier layer), and it cannot be assigned anything FARTHER (it was discovered the moment a\n  distance-k vertex examined it). This is the same inductive, layer-by-layer reasoning style as\n  every loop invariant proof so far in this course.\n\nReconstructing the actual PATH, not just its length:\n  function reconstructPath(parent, target) {\n      const path = [];\n      let current = target;\n      while (current !== null) { path.unshift(current); current = parent.get(current); }\n      return path;\n  }\n  // Walking parent pointers BACKWARD from the target to the source, then reversing, recovers\n  // the exact shortest path - not just its length.',
    bullets: [
      '🌐 BFS with distance + parent tracking: every reachable vertex gets its shortest-path distance AND a way back to reconstruct the path',
      '📐 Theorem: BFS\'s distance values are PROVABLY the true shortest-path distances, by induction on layers',
      '🧭 parent pointers let you walk BACKWARD from any target to the source, recovering the actual shortest path',
      '✅ This is the formal delivery of the "BFS finds shortest paths" claim from the Queues and Graphs lessons',
    ],
    tip: 'The layer-by-layer induction proof here is worth comparing directly to the Binary Search loop invariant proof from two lessons ago: both proofs work by establishing a property at the simplest starting point, showing it is PRESERVED by one step of the algorithm, and concluding it holds everywhere the algorithm actually reaches. Recognizing this same three-part proof shape (base case, inductive step, conclusion) recurring across totally different algorithms is one of the most transferable skills this entire course has been building.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'When a BFS visits a new neighbor, it records that neighbor\'s __________ as exactly one more than the vertex that discovered it - the proven, correct shortest-path length from the source, by the layer-by-layer induction argument.',
    codeParts: ['// A new neighbor\'s __________ is always exactly one more than its discoverer\'s:\n\nfunction bfs(graph, source) {\n    const ', " = new Map([[source, 0]]);\n    const parent = new Map([[source, null]]);\n    const queue = [source];\n    while (queue.length > 0) {\n        const vertex = queue.shift();\n        for (const neighbor of graph.getNeighbors(vertex)) {\n            if (!", '.has(neighbor)) {\n                ', '.set(neighbor, ', ".get(vertex) + 1);   // ONE more edge than vertex\n                parent.set(neighbor, vertex);\n                queue.push(neighbor);\n            }\n        }\n    }\n    return { ", ', parent };\n}'],
    answer: 'distance',
    tiles: ['distance', 'parent', 'visited', 'queue'],
  },
  {
    type: 'theory',
    title: 'Depth-First Search - Recursive, Iterative, and Timestamps 🔍',
    text: 'DFS dives as deep as possible down one path before backtracking - and it can be written recursively (letting the real call stack do the work, exactly as the Recursion lesson covered) or iteratively with an explicit stack (exactly as the Stacks lesson covered). A more formal technique - DISCOVERY and FINISH timestamps - unlocks several powerful applications covered later in this lesson.\n\nThe recursive implementation:\n  function dfsRecursive(graph, vertex, visited = new Set(), result = []) {\n      visited.add(vertex);\n      result.push(vertex);\n      for (const neighbor of graph.getNeighbors(vertex)) {\n          if (!visited.has(neighbor)) dfsRecursive(graph, neighbor, visited, result);\n      }\n      return result;\n  }\n\nThe iterative implementation, with an explicit stack:\n  function dfsIterative(graph, source) {\n      const visited = new Set();\n      const stack = [source];\n      const result = [];\n      while (stack.length > 0) {\n          const vertex = stack.pop();\n          if (visited.has(vertex)) continue;\n          visited.add(vertex);\n          result.push(vertex);\n          for (const neighbor of graph.getNeighbors(vertex)) stack.push(neighbor);\n      }\n      return result;\n  }\n\nDiscovery and finish timestamps - a formalization that unlocks several applications:\n  function dfsWithTimestamps(graph, vertex, visited, discovery, finish, clock) {\n      visited.add(vertex);\n      discovery.set(vertex, clock.time++);                            // when we FIRST reached it\n      for (const neighbor of graph.getNeighbors(vertex)) {\n          if (!visited.has(neighbor)) dfsWithTimestamps(graph, neighbor, visited, discovery, finish, clock);\n      }\n      finish.set(vertex, clock.time++);                                  // when we are FULLY done with it\n  }\n  // discovery[v] < finish[v] always; and for any DESCENDANT d of v in the DFS tree,\n  // discovery[v] < discovery[d] < finish[d] < finish[v] - the descendant\'s entire\n  // discovery/finish interval is nested INSIDE its ancestor\'s.\n\nEdge classification using these timestamps - the foundation for cycle detection and more:\n  TREE edge   - leads to a freshly discovered vertex (a normal DFS-tree edge)\n  BACK edge   - leads to an ANCESTOR still being processed (discovered, not yet finished) - a CYCLE\n  FORWARD edge - leads to a DESCENDANT already fully finished (only possible in directed graphs)\n  CROSS edge   - leads to a vertex in an entirely different, unrelated part of the DFS tree',
    bullets: [
      '🔍 DFS: recursive (real call stack) or iterative (explicit stack) - same traversal, two programs, exactly like the Recursion lesson',
      '⏱️ Discovery/finish timestamps: discovery[v] < finish[v]; a descendant\'s interval nests entirely inside its ancestor\'s',
      '🌳 Tree edges: normal DFS-tree connections. 🔁 Back edges: point to a STILL-ACTIVE ancestor - exactly a cycle',
      '↗️↘️ Forward/cross edges: only possible in directed graphs - pointing to already-finished descendants or unrelated branches',
    ],
    tip: 'The nested-interval property of discovery/finish times is a genuinely elegant fact worth internalizing: it means you can determine the ancestor/descendant relationship between any two vertices in the DFS tree using ONLY their timestamps, without re-walking the tree at all - exactly check whether one vertex\'s [discovery, finish] interval fully contains the other\'s. This timestamp-based reasoning is the foundation for the formal cycle-detection and topological-sort applications covered later in this lesson.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'A DFS edge that leads to an ancestor still being actively processed (discovered, but not yet finished) is called a __________ edge - and finding even one proves the graph contains a cycle.',
    codeParts: ['// A __________ edge leads to a STILL-ACTIVE ancestor - proving a cycle exists:\n\n// TREE edge    - leads to a freshly discovered vertex (normal DFS-tree connection)\n// ', " edge    - leads to an ANCESTOR still being processed - a CYCLE, guaranteed\n// FORWARD edge - leads to an already-finished DESCENDANT (directed graphs only)\n// CROSS edge   - leads to an unrelated part of the DFS tree entirely\n\n// discovery[ancestor] < discovery[v] < finish[v] < finish[ancestor]  <- ancestor still ACTIVE\n// Finding this exact nesting pattern on an edge means it is a ", ' edge - a confirmed cycle.'],
    answer: 'back',
    tiles: ['back', 'forward', 'cross', 'tree'],
  },
  {
    type: 'theory',
    title: 'BFS vs DFS - Complexity Analysis in Full 📊',
    text: "Deriving BFS and DFS's time and space complexity precisely - rather than just citing the O(V+E) result - makes the analysis transferable to new graph algorithms you have not seen yet.\n\nTime complexity - O(V + E) with an adjacency list, derived precisely:\n  Every vertex is added to the visited set, and removed from the frontier, EXACTLY ONCE - that\n  is O(V) total work across the whole algorithm. Every EDGE is examined AT MOST TWICE (once\n  from each of its two endpoints, when that endpoint's neighbor list is scanned) - that is\n  O(E) total work. Adding these: O(V) + O(E) = O(V + E).\n\nWhy an adjacency MATRIX instead gives O(V²), not O(V+E):\n  Recall from the Graphs lesson: checking a vertex's neighbors via an adjacency matrix means\n  scanning an ENTIRE row of size V, regardless of how many real edges that vertex actually has.\n  Doing this for every one of the V vertices gives O(V) × O(V) = O(V²) - noticeably worse than\n  O(V+E) whenever the graph is SPARSE (E is much smaller than V²), exactly the sparse-graph\n  case the Graphs lesson flagged as the common, realistic one.\n\nSpace complexity - O(V) for both, but with a genuine practical difference:\n  Both need O(V) for the visited set and O(V) for the parent/discovery tracking. The frontier\n  itself (queue for BFS, stack for DFS) can ALSO grow up to O(V) in the worst case - but HOW\n  WIDE it gets in practice differs: BFS's queue can hold an ENTIRE LEVEL of vertices at once\n  (potentially very large in a wide, shallow graph), while DFS's stack depth is bounded by the\n  LONGEST PATH explored (potentially much smaller in that same wide, shallow graph).\n\nA concrete illustration of that practical memory difference:\n  A star-shaped graph (one central vertex connected to 1,000 leaf vertices, each leaf otherwise\n  isolated): BFS's queue briefly holds all 1,000 leaves at once (one full \"layer\"). DFS's stack\n  never holds more than 2 vertices at a time (the current path is never longer than 2 edges) -\n  a dramatic, real difference in peak memory usage, despite both being \"O(V) in the worst case.\"",
    bullets: [
      '📊 O(V+E) with an adjacency list: every vertex processed once (O(V)), every edge examined at most twice (O(E))',
      '⚠️ O(V²) with an adjacency matrix: scanning a full row of size V per vertex, regardless of actual edge count',
      '💾 Both need O(V) space overall - but BFS\'s queue can briefly hold an entire WIDE layer; DFS\'s stack is bounded by path LENGTH',
      '🌟 A star-shaped graph makes this concrete: BFS\'s queue holds 1,000 leaves at once; DFS\'s stack never exceeds 2',
    ],
    tip: 'This O(V) vs O(V) comparison is a perfect example of why "same Big-O" does not mean "same practical memory footprint" - a caution that has recurred throughout this entire course (ArrayStack vs LinkedStack, Merge Sort vs Quick Sort). When working with a graph you suspect might be very WIDE and SHALLOW (many vertices directly connected to relatively few hubs), DFS\'s typically smaller peak memory usage can be a genuine, practical reason to prefer it over BFS, even when both share the identical worst-case O(V) space classification.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'With an adjacency list, BFS and DFS run in O(V + __________) time - every vertex processed once, and every one of these examined at most twice across the whole traversal.',
    codeParts: ['// BFS/DFS with an adjacency list run in O(V + __________):\n\n// Every VERTEX is added to visited and removed from the frontier exactly ONCE -> O(V)\n// Every ', " is examined AT MOST TWICE (once from each endpoint's neighbor list) -> O(", ')\n\n// Total: O(V) + O(', ") = O(V + ", ')\n\n// An adjacency MATRIX instead costs O(V^2) - scanning a full row per vertex regardless of\n// how many real ', "s actually exist - much worse for SPARSE graphs."],
    answer: 'E',
    tiles: ['E', 'V', 'VE', 'V^2'],
  },
  {
    type: 'theory',
    title: 'Connected Components and Cycle Detection, Formalized ✅',
    text: 'The Graphs lesson introduced connected components and cycle detection informally - this slide states both as precise theorems, using the formal vocabulary from this lesson.\n\nTheorem - repeated BFS/DFS finds every connected component:\n  function findComponents(graph) {\n      const visited = new Set();\n      const components = [];\n      for (const vertex of graph.vertices()) {\n          if (!visited.has(vertex)) {\n              const component = [];\n              dfsRecursive(graph, vertex, visited, component);     // collects everything reachable\n              components.push(component);\n          }\n      }\n      return components;\n  }\n  PROOF SKETCH: running a full traversal from any unvisited vertex visits EXACTLY the set of\n  vertices reachable from it - by definition, its entire connected component. Because every\n  visited vertex is never revisited, and every vertex is EVENTUALLY chosen as a starting point\n  once all previous traversals finish, every vertex ends up in EXACTLY one component - proving\n  this correctly partitions the graph completely, with no vertex missed or double-counted.\n\nTheorem - a graph has a cycle if and only if DFS finds a back edge:\n  UNDIRECTED graphs: any edge to an already-visited vertex that is NOT the immediate parent is\n  a back edge - and is, definitionally, a cycle (a path from that ancestor back to itself).\n  DIRECTED graphs: using the discovery/finish timestamps from two slides ago, a back edge is\n  precisely an edge to a vertex that is DISCOVERED but NOT YET FINISHED - exactly the "still\n  being actively processed" condition that proves a cycle exists in a directed graph.\n  PROOF SKETCH (both directions): if a back edge exists, the path from the back edge\'s target\n  down to its source, plus the back edge itself, forms a genuine cycle - proving "back edge\n  implies cycle." Conversely, any cycle, once DFS enters it, MUST eventually re-encounter an\n  already-discovered, not-yet-finished vertex on that same cycle - proving "cycle implies a\n  back edge will be found."',
    bullets: [
      '✅ Repeated DFS/BFS from every unvisited vertex provably partitions a graph into its connected components, completely',
      '🔁 Theorem: a graph has a cycle IF AND ONLY IF DFS finds a back edge - proven in both directions',
      '📐 Directed graphs: a back edge is precisely an edge to a discovered-but-not-yet-finished vertex',
      '🎯 This formalizes exactly what the Graphs lesson introduced informally, now with a complete proof',
    ],
    tip: 'The "if and only if" structure of the cycle-detection theorem is worth noticing explicitly: it is not enough to show that finding a back edge PROVES a cycle (one direction) - a complete theorem also requires showing that every genuine cycle WILL eventually produce a back edge when DFS explores it (the other direction). This two-directional proof structure - show each side implies the other - is the standard shape for any "X happens if and only if Y is true" claim in algorithm correctness, worth recognizing whenever you encounter one.',
  },
  {
    type: 'theory',
    title: 'Bipartite Graph Checking via BFS/DFS Coloring 🎨',
    text: 'A graph is BIPARTITE if its vertices can be split into two groups such that every edge connects a vertex in one group to a vertex in the OTHER group - equivalently, the graph can be colored with exactly two colors so that no edge connects two same-colored vertices. BFS or DFS, slightly modified, checks this directly.\n\nThe full implementation - BFS with alternating colors:\n  function isBipartite(graph) {\n      const color = new Map();\n      for (const start of graph.vertices()) {\n          if (color.has(start)) continue;                  // already colored via an earlier component\n          color.set(start, 0);\n          const queue = [start];\n          while (queue.length > 0) {\n              const vertex = queue.shift();\n              for (const neighbor of graph.getNeighbors(vertex)) {\n                  if (!color.has(neighbor)) {\n                      color.set(neighbor, 1 - color.get(vertex));     // the OPPOSITE color from vertex\n                      queue.push(neighbor);\n                  } else if (color.get(neighbor) === color.get(vertex)) {\n                      return false;                                       // SAME color on an edge - NOT bipartite!\n                  }\n              }\n          }\n      }\n      return true;\n  }\n\nTracing on a simple square (A-B-C-D-A) - bipartite:\n  color(A)=0 -> color(B)=1 -> color(C)=0 -> color(D)=1 -> edge D-A: colors 1 and 0, DIFFERENT ✅\n  RESULT: bipartite (groups {A,C} and {B,D})\n\nTracing on a triangle (A-B-C-A) - NOT bipartite:\n  color(A)=0 -> color(B)=1 -> color(C)=0 -> edge C-A: colors 0 and 0, SAME - return false immediately\n  RESULT: not bipartite - and indeed, a triangle has an ODD-length cycle (length 3), and a\n  classic theorem states a graph is bipartite if and only if it has NO odd-length cycle.\n\nReal-world uses:\n  Matching problems (assigning workers to jobs, students to schools), scheduling conflicts that\n  naturally split into two non-conflicting groups, and checking whether a relationship graph\n  can be validly 2-colored at all (map-coloring-style constraints) are all bipartite-checking\n  applications in disguise.',
    bullets: [
      '🎨 Bipartite: vertices split into 2 groups; every edge crosses between groups, never within one',
      '🔄 Check via BFS/DFS: alternate colors while traversing; a same-colored edge means NOT bipartite',
      '📐 Theorem: a graph is bipartite if and only if it has no ODD-length cycle - the triangle example demonstrates this directly',
      '🌍 Real uses: matching problems, scheduling into two non-conflicting groups, validity-checking 2-coloring constraints',
    ],
    tip: 'This bipartite-checking algorithm is a clean demonstration of how a small modification to ordinary BFS/DFS - adding ONE extra piece of state (the alternating color) and ONE extra check (does a same-color edge exist?) - extends the basic traversal into something that answers a genuinely different, useful question. This pattern of "augment the traversal with a small amount of extra bookkeeping" generalizes to many graph problems beyond bipartiteness specifically.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'Checking whether a graph is __________ means verifying it can be split into two groups where every edge connects across the groups, never within one - done by alternating colors during a BFS or DFS traversal.',
    codeParts: ['// Checking whether a graph is __________ means: 2 groups, every edge crosses between them:\n\nfunction is', '(graph) {\n    const color = new Map();\n    for (const start of graph.vertices()) {\n        if (color.has(start)) continue;\n        color.set(start, 0);\n        const queue = [start];\n        while (queue.length > 0) {\n            const vertex = queue.shift();\n            for (const neighbor of graph.getNeighbors(vertex)) {\n                if (!color.has(neighbor)) {\n                    color.set(neighbor, 1 - color.get(vertex));    // OPPOSITE color\n                    queue.push(neighbor);\n                } else if (color.get(neighbor) === color.get(vertex)) {\n                    return false;     // same-color edge - NOT ', "\n                }\n            }\n        }\n    }\n    return true;\n}\n\n// Theorem: a graph is ", ' if and only if it has no odd-length cycle.'],
    answer: 'bipartite',
    tiles: ['bipartite', 'complete', 'cyclic', 'directed'],
  },
  {
    type: 'theory',
    title: 'Flood Fill and Grid-Based BFS/DFS - Implicit Graphs 🌊',
    text: 'Not every graph comes with an explicit adjacency list - a 2D grid (like an image, a maze, or a game board) can be treated as an IMPLICIT graph, where each cell is a "vertex" and adjacent cells (up/down/left/right) are "edges," computed on the fly instead of stored ahead of time.\n\nFlood fill - the classic "bucket fill" tool from image editors, as a BFS:\n  function floodFill(grid, startRow, startCol, newColor) {\n      const targetColor = grid[startRow][startCol];\n      if (targetColor === newColor) return grid;\n      const queue = [[startRow, startCol]];\n      const visited = new Set([`${startRow},${startCol}`]);\n      while (queue.length > 0) {\n          const [row, col] = queue.shift();\n          grid[row][col] = newColor;                                  // "process" this cell - recolor it\n          const deltas = [[-1,0],[1,0],[0,-1],[0,1]];                   // up, down, left, right - IMPLICIT edges\n          for (const [dr, dc] of deltas) {\n              const r = row + dr, c = col + dc;\n              const key = `${r},${c}`;\n              if (r >= 0 && r < grid.length && c >= 0 && c < grid[0].length\n                  && !visited.has(key) && grid[r][c] === targetColor) {\n                  visited.add(key);\n                  queue.push([r, c]);\n              }\n          }\n      }\n      return grid;\n  }\n\nWhy this is the SAME algorithm as graph BFS, with one key difference:\n  Every concept - visited set, queue/frontier, processing a vertex, discovering neighbors -\n  is identical. The only change: getNeighbors() is replaced by directly COMPUTING the four\n  adjacent grid coordinates, instead of looking them up in a stored adjacency list. The grid\n  itself never needs to be converted into an explicit graph structure at all.\n\nReal-world uses:\n  Image editing software\'s actual bucket-fill tool, the classic "Number of Islands" interview\n  problem (count connected groups of land cells), Minesweeper\'s empty-area auto-reveal when\n  clicking a zero-adjacent-mine cell, and maze-solving on a grid are all this exact pattern.',
    bullets: [
      '🌊 A 2D grid is an IMPLICIT graph: cells are vertices, adjacent cells are edges, computed on the fly',
      '🪣 Flood fill: BFS/DFS from a starting cell, "filling" every connected cell matching the original color',
      '🔁 Identical algorithm to graph BFS - only getNeighbors() changes, from a lookup to a direct coordinate computation',
      '🌍 Real uses: image editor bucket fill, "Number of Islands," Minesweeper\'s empty-area reveal, grid maze solving',
    ],
    tip: 'Recognizing that a grid IS a graph - just one whose edges are computed rather than stored - is one of the highest-value pattern-recognition skills for both real-world programming and technical interviews. Once you see "2D grid + adjacency in 4 (or 8) directions" as "a graph in disguise," the entire BFS/DFS toolkit from this lesson - shortest distance, connected components, even bipartite checking - becomes directly applicable, without needing any new algorithm at all.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'A 2D grid can be treated as an __________ graph - its vertices and edges are never stored explicitly; neighboring cells are computed on the fly, but every BFS/DFS concept still applies unchanged.',
    codeParts: ['// A grid is an __________ graph - edges are computed, never stored explicitly:\n\nfunction floodFill(grid, row, col, newColor) {\n    // ... BFS using a queue and visited set, exactly like an ', " graph ...\n    const deltas = [[-1,0],[1,0],[0,-1],[0,1]];     // these COMPUTED offsets ARE the ", ' edges\n    for (const [dr, dc] of deltas) {\n        const r = row + dr, c = col + dc;     // no adjacency list lookup - just arithmetic\n        // ... check bounds and color, then enqueue ...\n    }\n}\n\n// Treating the grid as an ', " graph means every BFS/DFS technique from this lesson applies directly."],
    answer: 'implicit',
    tiles: ['implicit', 'explicit', 'directed', 'weighted'],
  },
  {
    type: 'theory',
    title: 'DFS-Based Topological Sort - A Complementary Approach 📝',
    text: 'The Graphs lesson covered Kahn\'s Algorithm - a queue-based, BFS-style topological sort. DFS offers a genuinely different way to reach the same goal, using the FINISH timestamp idea from earlier in this lesson.\n\nThe full implementation:\n  function topologicalSortDFS(graph) {\n      const visited = new Set();\n      const result = [];\n      function dfs(vertex) {\n          visited.add(vertex);\n          for (const neighbor of graph.getNeighbors(vertex)) {\n              if (!visited.has(neighbor)) dfs(neighbor);\n          }\n          result.push(vertex);                              // add AFTER all neighbors are fully finished\n      }\n      for (const vertex of graph.vertices()) {\n          if (!visited.has(vertex)) dfs(vertex);\n      }\n      return result.reverse();                                // REVERSE the finish order\n  }\n\nWhy "finish order, reversed" produces a valid topological order:\n  A vertex only gets added to result once EVERY vertex reachable from it (everything it\n  depends on completing first, in a dependency-graph sense) has ALREADY finished and been\n  added. That means, in the result array (before reversing), a vertex always appears AFTER\n  everything reachable from it - exactly backward from the order a valid topological sort\n  needs. Reversing the whole list fixes this, producing dependencies-before-dependents,\n  exactly as required.\n\nComparing the two approaches - Kahn\'s (BFS-style) vs DFS-based:\n  Both run in O(V+E) and produce a CORRECT topological order (though possibly a DIFFERENT one,\n  if multiple valid orders exist - topological order is rarely unique). Kahn\'s Algorithm\n  naturally tracks in-degrees and is often considered more intuitive for "process things once\n  all prerequisites are done" framing. The DFS-based approach naturally detects cycles for\n  free, using the SAME back-edge check from earlier in this lesson - if a back edge is ever\n  found during the DFS, the graph is not a DAG, and no valid topological order exists at all.',
    bullets: [
      '📝 DFS-based topological sort: run DFS, add each vertex to the result when its DFS call FULLY FINISHES, then reverse',
      '🔁 A vertex finishes only after everything reachable from it has already finished - reversing fixes the order',
      '🆚 Kahn\'s Algorithm (BFS-style, in-degree tracking) and DFS-based sort both work, both O(V+E), possibly different valid orders',
      '🚨 The DFS-based approach detects cycles for free - a back edge during the sort means no valid order exists',
    ],
    tip: 'Having TWO genuinely different correct approaches to the same problem - Kahn\'s Algorithm and DFS-based topological sort - is a good opportunity to practice a useful habit: when multiple correct algorithms exist for the same problem, ask what each one makes EASY or hard. Kahn\'s Algorithm makes "process things in dependency-satisfied order, live, one at a time" natural (useful for actual task scheduling). DFS-based sort makes "detect whether a valid order even exists" essentially free, as a side effect of the traversal you were already doing.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'In DFS-based topological sort, a vertex is added to the result only when its DFS call __________ - meaning every vertex reachable from it has already been added - and the entire result is reversed at the end.',
    codeParts: ['// A vertex is added to the result only when its DFS call __________:\n\nfunction topologicalSortDFS(graph) {\n    const visited = new Set();\n    const result = [];\n    function dfs(vertex) {\n        visited.add(vertex);\n        for (const neighbor of graph.getNeighbors(vertex)) {\n            if (!visited.has(neighbor)) dfs(neighbor);\n        }\n        result.push(vertex);     // added here - exactly when this call ', "es, after ALL neighbors are done\n    }\n    for (const vertex of graph.vertices()) {\n        if (!visited.has(vertex)) dfs(vertex);\n    }\n    return result.reverse();     // reversing the ", "-order gives a valid topological order\n}"],
    answer: 'finish',
    tiles: ['finish', 'start', 'discovery', 'visit'],
  },
  {
    type: 'theory',
    title: 'Choosing BFS vs DFS - The Final Decision Guide 🤔',
    text: 'With every application from this lesson now covered, here is the complete, practical decision guide for choosing between BFS and DFS on a new problem.\n\nReach for BFS when:\n  ✅ You need the SHORTEST PATH (fewest edges) in an UNWEIGHTED graph - BFS\'s defining guarantee\n  ✅ You need LEVEL-BY-LEVEL processing - "everything 1 step away, then everything 2 steps away"\n  ✅ Multi-source shortest-distance problems (start BFS from several sources simultaneously)\n  ✅ The graph might be deep but narrow, and you want to avoid an unbounded-depth recursive DFS\n\nReach for DFS when:\n  ✅ You need to explore FULLY down one path before trying alternatives - backtracking-style\n     problems (permutations, N-Queens, maze-solving) are naturally DFS-shaped\n  ✅ You need discovery/finish timestamps - cycle detection in directed graphs, topological sort\n  ✅ The graph might be very WIDE, and you want to avoid BFS\'s queue holding an entire huge layer\n  ✅ You are checking simple reachability or connectivity, with no need for shortest distances\n\nEither works equally well for:\n  Connected components, undirected-graph cycle detection, and bipartite checking - all covered\n  in this lesson - work correctly with EITHER traversal, since none of them depend on BFS\'s\n  specific shortest-path guarantee or DFS\'s specific timestamp ordering.\n\nThe one-line summary, tying the whole lesson together:\n  BFS\'s queue-driven, level-by-level exploration is the right tool whenever DISTANCE or BREADTH\n  matters; DFS\'s stack-driven, deep-first exploration is the right tool whenever ORDERING,\n  backtracking, or graph STRUCTURE (cycles, topological order) matters more than distance.',
    bullets: [
      '🌐 BFS: shortest path in unweighted graphs, level-by-level processing, multi-source distance problems',
      '🔍 DFS: backtracking-style exploration, discovery/finish-based applications (cycles, topological sort), wide graphs',
      '🤝 Either works: connected components, undirected cycle detection, bipartite checking - no distance/ordering dependency',
      '🎯 The deciding question: does DISTANCE/BREADTH matter (BFS), or does ORDERING/STRUCTURE matter more (DFS)?',
    ],
    tip: 'This decision guide is worth keeping as a permanent mental checklist for any future graph problem you encounter, in this course or beyond: before writing a single line of traversal code, explicitly ask "do I need shortest distance, or do I need deep exploration/ordering information?" That one question, answered honestly, correctly resolves the large majority of BFS-versus-DFS choices - and for the cases where either genuinely works equally well, the choice can come down to the practical memory-shape consideration (wide graph favors DFS; deep graph favors BFS) covered earlier in this lesson.',
  },
  {
    type: 'complete',
    title: 'Lesson Complete! 🎉',
    text: 'Excellent - you\'ve mastered BFS and DFS at full depth!\n\n✅ The shared skeleton - frontier + visited set; the ONLY difference is queue (BFS, FIFO) versus stack (DFS, LIFO) managing that frontier\n✅ BFS, formalized - distance and parent tracking; PROVEN (by layer-by-layer induction) to compute true shortest-path distances, not just observed to work; path reconstruction via parent pointers\n✅ distance - the value BFS assigns each newly discovered vertex, always exactly one more than its discoverer\'s, proven correct by induction\n✅ DFS, formalized - recursive and iterative versions; discovery/finish timestamps; nested ancestor/descendant intervals\n✅ Edge classification - tree, back, forward, and cross edges; a back edge (pointing to a still-active ancestor) proves a cycle exists\n✅ back - the edge type that proves a cycle: it points to an ancestor that is discovered but not yet finished\n✅ Complexity, derived - O(V+E) with an adjacency list (each vertex once, each edge at most twice); O(V²) with a matrix; same O(V) space, but BFS\'s queue can hold a whole wide layer while DFS\'s stack is bounded by path length\n✅ E - completes BFS/DFS\'s O(V + E) time complexity with an adjacency list, derived from vertices visited once and edges examined at most twice\n✅ Connected components and cycles, formalized - proven theorems, not just informal observations, using the back-edge vocabulary from this lesson\n✅ Bipartite checking - alternate colors while traversing; a same-colored edge means not bipartite; bipartite if and only if no odd-length cycle exists\n✅ bipartite - a graph splittable into two groups where every edge crosses between them, checked via BFS/DFS coloring\n✅ Flood fill and implicit graphs - a 2D grid is a graph whose edges are computed, not stored; the same BFS/DFS toolkit applies directly, unchanged\n✅ implicit - the term for a graph (like a grid) whose structure is computed on the fly rather than stored explicitly\n✅ Multi-source BFS - start from several sources simultaneously, finding the nearest-source distance to every vertex in one O(V+E) pass\n✅ DFS-based topological sort - add vertices to the result on FINISH, then reverse; detects cycles for free via the same back-edge check\n✅ finish - when a vertex is added to the DFS-based topological sort result, after everything reachable from it has already finished\n✅ Choosing BFS vs DFS - distance/breadth matters -> BFS; ordering/structure/backtracking matters -> DFS; many applications work with either',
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

export default function AlgoBFSDFSLessonPage() {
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
