import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

const MAX_HEARTS = 5;

const SLIDES = [
  {
    type: 'theory',
    title: 'What Is a Graph? - Nodes and Edges, No Hierarchy Required 🕸️',
    text: "A graph is a collection of VERTICES (also called nodes) connected by EDGES - and it is the most general structure studied in this entire course. A tree, from two lessons ago, is actually just a SPECIAL CASE of a graph: connected, with no cycles, and a designated root. A graph drops every one of those restrictions.\n\nThe core vocabulary:\n  VERTEX (or NODE)  - a single point in the graph\n  EDGE                - a connection between two vertices\n  ADJACENT/NEIGHBOR    - two vertices directly connected by an edge\n  DEGREE               - the number of edges touching a given vertex\n  PATH                  - a sequence of edges connecting one vertex to another\n  CYCLE                  - a path that starts and ends at the SAME vertex\n\nA small graph, with a cycle and a disconnected vertex:\n      A ─── B\n      │     │\n      D ─── C        E   (E is not connected to anything - graphs do NOT require full connectivity)\n  // A-B-C-D-A forms a CYCLE - something a tree can NEVER have. E sits in its own separate\n  // \"component,\" entirely disconnected from the rest - also something a tree cannot have,\n  // since a tree is by definition fully connected with exactly one root.\n\nWhat a graph gives up, and what it gains, compared to a tree:\n  A tree's strict rules (no cycles, exactly one root, a clear parent/child hierarchy) make\n  certain algorithms simpler - but many REAL relationships are not hierarchical at all. A\n  social network has no \"root person.\" Road networks loop back on themselves constantly. A\n  graph is the structure that can faithfully model these relationships, at the cost of needing\n  more careful algorithms (this entire lesson) to avoid getting stuck in cycles.\n\nReal-world graphs you interact with constantly:\n  • SOCIAL NETWORKS - people are vertices, friendships/follows are edges\n  • ROAD MAPS - intersections are vertices, roads are edges\n  • THE WEB - pages are vertices, hyperlinks are edges\n  • FLIGHT ROUTES - airports are vertices, scheduled flights are edges",
    bullets: [
      '🕸️ Graph: vertices connected by edges - no hierarchy, no single root, cycles fully allowed',
      '🌳 A tree IS a graph - just a restricted special case: connected, acyclic, with one root',
      '🔄 Cycles and disconnected components are both completely normal in a graph, unlike a tree',
      '🌍 Real graphs: social networks, road maps, the web, flight routes - relationships with no hierarchy',
    ],
    tip: "Every algorithm from the Binary Trees and Binary Search Trees lessons - DFS, BFS, recursive traversal - still applies to graphs almost unchanged. The ONE new wrinkle this lesson must solve, that those tree-specific lessons never had to worry about, is CYCLES: a tree traversal can never revisit a node (there is only ever one path down from the root), but a graph traversal absolutely can wander in circles forever unless it actively remembers which vertices it has already seen. Watch for exactly where that bookkeeping appears in every algorithm covered here.",
  },
  {
    type: 'theory',
    title: 'Directed vs Undirected Graphs - Does Direction Matter? ➡️',
    text: "Every edge in a graph is either UNDIRECTED (the connection works both ways) or DIRECTED (the connection only works one way) - and this single choice changes what the graph can model and how traversal algorithms must treat each edge.\n\nUndirected graph - an edge between A and B means BOTH directions:\n      A ─── B          edge(A, B) implies you can travel A→B AND B→A\n      │     │          Facebook friendship is undirected: if A is friends with B,\n      D ─── C           B is automatically friends with A too - no separate direction\n\nDirected graph (\"digraph\") - an edge from A to B does NOT imply the reverse:\n      A ──► B          edge(A, B) ONLY means you can travel A→B\n      ▲     │          Twitter \"follows\" is directed: A following B does NOT mean\n      D ◄── C           B follows A back - direction matters and must be tracked separately\n\nIn-degree and out-degree - directed-graph-only vocabulary:\n  IN-DEGREE of a vertex   - how many edges point INTO it\n  OUT-DEGREE of a vertex   - how many edges point OUT of it\n  A web page with a huge IN-DEGREE (many other pages link TO it) is, roughly, the core insight\n  behind search engines ranking pages by importance - more incoming links suggests more\n  significance, an idea behind early PageRank-style algorithms.\n\nWhy this distinction changes your code, not just your diagram:\n  When you add an edge to an UNDIRECTED graph's adjacency list, you must add the connection to\n  BOTH vertices' neighbor lists. For a DIRECTED graph, you add it to ONLY the source vertex's\n  list - getting this backwards is one of the most common graph implementation bugs.",
    bullets: [
      '➡️ Undirected: edge(A,B) works both ways - like mutual friendship',
      '🏹 Directed (digraph): edge(A,B) only works A→B - like a one-way street or a "follows" relationship',
      '📊 In-degree (edges pointing in) and out-degree (edges pointing out) only make sense for directed graphs',
      '🐛 Implementation gotcha: undirected edges must be added to BOTH vertices\' neighbor lists; directed edges to only one',
    ],
    tip: "A genuinely useful habit when starting any new graph problem is to explicitly ask \"is this directed or undirected?\" before writing a single line of code, because it changes the implementation of addEdge() itself, not just how you interpret the result. Many subtle graph bugs trace back to silently assuming the wrong direction - adding a friendship edge only one way, or failing to add a one-way \"follows\" edge in both directions by mistake - so settling this question explicitly, up front, is worth the thirty seconds it takes.",
  },
  {
    type: 'theory',
    title: 'Weighted vs Unweighted Graphs - Adding Cost to Edges ⚖️',
    text: "Beyond direction, an edge can also carry a WEIGHT - a number representing cost, distance, time, or any other quantity you need to account for when traveling along it. This single addition is what makes graphs powerful enough to model real-world optimization problems.\n\nUnweighted graph - edges simply exist or do not:\n      A ─── B          Every edge is treated as equally \"costly\" - useful when all that matters\n      │     │           is WHETHER a connection exists, like counting friendship hops\n      D ─── C\n\nWeighted graph - every edge carries a number:\n      A ──5── B         The edge A-B costs 5 (could be miles, minutes, dollars - whatever the\n      │       │          problem represents); reaching B via A costs MORE than via a shorter path\n      3       2\n      │       │\n      D ──1── C\n\nWhy weights change which traversal is \"best\":\n  In an UNWEIGHTED graph, the path with the FEWEST edges is automatically the cheapest one -\n  exactly what BFS, covered later in this lesson, finds for free. In a WEIGHTED graph, the path\n  with the fewest EDGES might NOT be the cheapest one at all - a 1-edge path costing 100 is\n  worse than a 3-edge path costing 10 total. Finding the truly cheapest path in a weighted\n  graph needs a different algorithm (Dijkstra's, previewed in the Heaps lesson and revisited\n  in full at the end of this lesson) - plain BFS is not enough once weights are involved.\n\nReal-world weighted graphs:\n  Road networks (distances or drive times), flight networks (ticket prices), computer networks\n  (latency between routers), and dependency graphs with build-time costs are all naturally\n  modeled as weighted graphs.",
    bullets: [
      '⚖️ Weighted graph: every edge carries a number - cost, distance, time, or any comparable quantity',
      '🛣️ Real examples: road distances, flight prices, network latency, build-time costs',
      '⚠️ In a weighted graph, FEWEST edges ≠ cheapest path - unlike an unweighted graph, where BFS finds the cheapest automatically',
      "🔮 Finding the true cheapest path in a weighted graph needs Dijkstra's algorithm, covered in full later in this lesson",
    ],
    tip: "This distinction is exactly why the Heaps lesson previewed Dijkstra's algorithm rather than just using plain BFS for shortest paths - BFS's guarantee (\"fewest edges visited first\") only translates into \"cheapest path\" when every edge costs exactly the same. The moment a single graph has edges of different weights, you need an algorithm that tracks ACCUMULATED COST along each path, not just the number of hops - which is precisely the gap a min-heap-powered Dijkstra's algorithm closes, as this lesson will show in full once every other building block is in place.",
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'A graph where edge(A, B) only allows travel from A to B, never the reverse, is called a __________ graph - distinct from an undirected graph, where every edge works both ways.',
    codeParts: ['// edge(A, B) only works A → B in a __________ graph:\n\nclass Graph {\n    #adjacencyList = new Map();\n\n    addEdge(a, b) {\n        this.#adjacencyList.get(a).push(b);          // A can reach B\n        this.#adjacencyList.get(b).push(a);            // ❌ remove this line for a ', " graph -\n    }                                                     //    B should NOT automatically reach A\n}\n\n// Twitter 'follows' is ", '; Facebook friendship is undirected.\n// Forgetting to add BOTH directions for an undirected graph is a classic implementation bug.'],
    answer: 'directed',
    tiles: ['directed', 'undirected', 'weighted', 'cyclic'],
  },
  {
    type: 'theory',
    title: 'Representing a Graph - Adjacency Matrix 🔢',
    text: "The first of two standard ways to store a graph in code is the ADJACENCY MATRIX: a 2D grid where matrix[i][j] records whether (or how strongly) vertex i connects to vertex j.\n\nBuilding an adjacency matrix:\n      A ─── B\n      │     │\n      D ─── C\n\n      A  B  C  D\n  A [ 0, 1, 0, 1 ]\n  B [ 1, 0, 1, 0 ]\n  C [ 0, 1, 0, 1 ]\n  D [ 1, 0, 1, 0 ]\n  // matrix[A][B] = 1 means an edge exists between A and B; matrix[A][C] = 0 means no direct edge\n\n  const matrix = [\n      [0, 1, 0, 1],\n      [1, 0, 1, 0],\n      [0, 1, 0, 1],\n      [1, 0, 1, 0],\n  ];\n  function hasEdge(matrix, i, j) { return matrix[i][j] !== 0; }    // O(1) - direct index lookup\n\nFor a WEIGHTED graph, store the weight instead of just 1:\n  matrix[A][B] = 5;     // the edge A-B costs 5\n  matrix[A][C] = Infinity;   // (or 0, by convention) - no direct edge between A and C\n\nThe big trade-off - O(1) lookup, but O(V²) space, ALWAYS:\n  Checking \"is there an edge between vertex i and vertex j?\" is O(1) - just one array lookup.\n  But the matrix needs V × V cells REGARDLESS of how many edges actually exist - for a graph\n  with 10,000 vertices but only a few thousand edges, that is 100,000,000 cells, the vast\n  majority sitting at 0, wasting enormous amounts of memory on connections that do not exist.",
    bullets: [
      '🔢 Adjacency matrix: a V×V grid; matrix[i][j] records whether/how-strongly i connects to j',
      '⚡ Edge lookup is O(1) - a single direct array access',
      '💾 Space is ALWAYS O(V²), regardless of how many edges actually exist',
      '⚠️ Wasteful for SPARSE graphs (relatively few edges) - most real-world graphs are sparse',
    ],
    tip: 'A graph is called "dense" when it has close to the maximum possible number of edges (V² of them), and "sparse" when it has far fewer - most real-world graphs (social networks, road maps, the web) are genuinely sparse, since any one vertex typically connects to only a small handful of others, not nearly everyone else. An adjacency matrix pays the full O(V²) memory cost regardless, which is exactly why it is rarely the default choice in practice - the next slide covers the representation almost every real system actually uses instead.',
  },
  {
    type: 'theory',
    title: 'Representing a Graph - Adjacency List 📋',
    text: "The second, far more commonly used representation is the ADJACENCY LIST: each vertex stores only a list of its ACTUAL neighbors, rather than a full row of every other vertex.\n\nThe full implementation:\n  class Graph {\n      #adjacencyList = new Map();        // vertex → array of its neighbors\n\n      addVertex(vertex) {\n          if (!this.#adjacencyList.has(vertex)) this.#adjacencyList.set(vertex, []);\n      }\n      addEdge(a, b) {                       // undirected - add BOTH directions\n          this.#adjacencyList.get(a).push(b);\n          this.#adjacencyList.get(b).push(a);\n      }\n      getNeighbors(vertex) {\n          return this.#adjacencyList.get(vertex) || [];\n      }\n  }\n\n  const g = new Graph();\n  [\"A\", \"B\", \"C\", \"D\"].forEach(v => g.addVertex(v));\n  g.addEdge(\"A\", \"B\"); g.addEdge(\"B\", \"C\"); g.addEdge(\"C\", \"D\"); g.addEdge(\"D\", \"A\");\n\n  g.getNeighbors(\"A\");   // [\"B\", \"D\"] - only A's ACTUAL neighbors, nothing else stored\n\nWhy this is the standard, default choice for most real graphs:\n  Space is O(V + E) - proportional to the actual number of vertices PLUS the actual number of\n  edges, not V². For the sparse 10,000-vertex example from the previous slide, this could mean\n  storing only a few thousand entries total, instead of 100 million.\n\nThe trade-off - edge lookup is no longer O(1):\n  Checking \"is there an edge between A and B?\" now requires SCANNING A's neighbor list - O(degree),\n  the number of neighbors A has - rather than one direct index lookup. For most real graphs,\n  where any single vertex has relatively few neighbors, this is still extremely fast in practice,\n  even though it is technically slower than the matrix's guaranteed O(1).",
    bullets: [
      '📋 Adjacency list: each vertex stores only a list of its ACTUAL neighbors - Map<vertex, neighbor[]>',
      '💾 Space is O(V + E) - proportional to what actually exists, not the full V² worst case',
      '🔍 Edge lookup becomes O(degree) - scanning a neighbor list, instead of the matrix\'s O(1)',
      '✅ The default, standard choice for most real-world (sparse) graphs',
    ],
    tip: "An adjacency list is structurally almost identical to a hash table's separate-chaining buckets from two lessons ago - both are \"a collection of small lists, indexed by something,\" and both make the exact same trade: give up guaranteed O(1) access in exchange for space proportional to what genuinely exists, rather than a fixed worst-case maximum. Recognizing this kind of shape reuse across topics is exactly the instinct this course has been building toward - adjacency lists are not a brand-new idea, they are a familiar pattern applied to a new problem.",
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'Most real-world graphs are __________ - relatively few edges compared to the maximum possible - which is exactly why an adjacency list\'s O(V+E) space usually beats an adjacency matrix\'s fixed O(V²).',
    codeParts: ["// Most real-world graphs are __________ - few edges relative to the maximum possible:\n\n// ADJACENCY MATRIX - always O(V²) space, no matter how ", " the graph actually is:\nconst matrix = Array.from({ length: 10000 }, () => new Array(10000).fill(0));    // 100,000,000 cells!\n\n// ADJACENCY LIST - O(V + E) space - efficient specifically because most graphs ARE ", ":\nconst adjacencyList = new Map();   // only stores edges that ACTUALLY exist\n\n// A social network with 10,000 people, each friends with ~20 others, is extremely ", ' -\n// the matrix wastes almost all 100 million cells; the list stores only ~200,000 entries.'],
    answer: 'sparse',
    tiles: ['sparse', 'dense', 'weighted', 'directed'],
  },
  {
    type: 'theory',
    title: 'Adjacency Matrix vs Adjacency List - Choosing the Right Representation ⚖️',
    text: "With both representations covered, here is the complete side-by-side comparison - and a clear rule for choosing between them in practice.\n\n                          ADJACENCY MATRIX            ADJACENCY LIST\n  Space                     O(V²), always               O(V + E), proportional to what exists\n  Check if edge exists       O(1)                          O(degree) - scan a neighbor list\n  Iterate ALL neighbors       O(V) - scan a full row         O(degree) - exactly as many as exist\n  Best for                    DENSE graphs                   SPARSE graphs (most real-world graphs)\n  Add a new vertex             O(V²) - must resize the grid    O(1) - just add a new empty list\n\nThe \"iterate all neighbors\" row deserves special attention:\n  Most graph algorithms (DFS, BFS, and everything else in this lesson) spend the vast majority\n  of their time asking \"what are this vertex's neighbors?\" - NOT \"does this specific edge\n  exist?\" An adjacency matrix answers that question in O(V) (scanning an entire row, checking\n  every other vertex even though most connections do not exist), while an adjacency list\n  answers it in O(degree) - exactly as much work as there are real neighbors, no wasted checks.\n  This is the single biggest practical reason adjacency lists dominate in real implementations.\n\nWhen a matrix genuinely wins:\n  For a DENSE graph (close to the maximum possible edges) the O(V²) space cost is unavoidable\n  anyway - there genuinely are close to V² edges - and the matrix's guaranteed O(1) edge check\n  becomes a real advantage with no real space penalty relative to a list in that specific case.",
    bullets: [
      '📊 Matrix: O(V²) space always, O(1) edge check, O(V) to list neighbors - best for DENSE graphs',
      '📋 List: O(V+E) space, O(degree) edge check, O(degree) to list neighbors - best for SPARSE graphs',
      '🎯 Most graph algorithms need "list all neighbors" far more often than "check one specific edge"',
      '✅ Since most real-world graphs are sparse, the adjacency list is the default, standard choice',
    ],
    tip: 'This comparison mirrors a pattern that has appeared repeatedly throughout this course: a structure offering a stronger worst-case GUARANTEE (the matrix\'s O(1) edge check) often costs more in space or flexibility than a structure that scales with the ACTUAL data present (the list\'s O(V+E)). The right choice is never "which is theoretically faster" in isolation - it is "which matches the actual shape of MY data and MY most common operation," exactly the same question that has driven every structure-choice decision since the very first array-vs-linked-list comparison in this course.',
  },
  {
    type: 'theory',
    title: 'Depth-First Search on a Graph - Generalizing What You Know 📚',
    text: "DFS on a graph uses the EXACT same idea as DFS on a tree (from the Binary Trees lesson) and on a general graph (briefly introduced in the Stacks lesson) - but graphs introduce ONE new requirement trees never had: a `visited` set, to avoid looping forever around a cycle.\n\nRecursive DFS, with a visited set:\n  function dfs(graph, start, visited = new Set()) {\n      visited.add(start);\n      console.log(start);\n      for (const neighbor of graph.getNeighbors(start)) {\n          if (!visited.has(neighbor)) dfs(graph, neighbor, visited);    // skip anything ALREADY seen\n      }\n  }\n\nIterative DFS, with an explicit stack (same idiom as the Stacks lesson):\n  function dfsIterative(graph, start) {\n      const visited = new Set();\n      const stack = [start];\n      while (stack.length > 0) {\n          const vertex = stack.pop();\n          if (visited.has(vertex)) continue;\n          visited.add(vertex);\n          console.log(vertex);\n          for (const neighbor of graph.getNeighbors(vertex)) stack.push(neighbor);\n      }\n  }\n\nTracing DFS on the cyclic graph from earlier (A-B-C-D-A):\n  dfs(graph, \"A\")\n  visit A → neighbors: B, D\n  visit B (via A) → neighbors: A (already visited, SKIP), C\n  visit C (via B) → neighbors: B (already visited, SKIP), D\n  visit D (via C) → neighbors: C (already visited, SKIP), A (already visited, SKIP)\n  // Without the visited set, this would loop A→B→C→D→A→B→C→D→... forever - the visited set is\n  // what makes graph traversal SAFE in the presence of cycles, exactly the new wrinkle\n  // mentioned on the very first slide of this lesson.",
    bullets: [
      '📚 Graph DFS: identical idea to tree DFS, PLUS a visited Set to handle cycles safely',
      '🔄 Without tracking visited vertices, a cyclic graph would cause infinite traversal - A→B→C→D→A→...',
      '🥞 Iterative version reuses the exact stack idiom from the Stacks lesson, generalized to arbitrary neighbors',
      '✅ Skip any neighbor already in the visited set - this single check is what prevents looping forever',
    ],
    tip: 'The visited set is, structurally, doing the exact same job a hash table\'s `has()` check does anywhere else in this course - fast, O(1) average membership testing - applied here to answer "have I already explored this vertex?" If you ever find a graph traversal running forever or producing duplicate output, the very first thing to check is whether the visited set is being updated and consulted correctly at every single visit, not just at the starting vertex.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'Graph DFS requires tracking which vertices have already been __________ - without this, a cyclic graph would cause the traversal to loop forever, repeatedly revisiting the same vertices.',
    codeParts: ['// Without tracking __________ vertices, a cycle causes infinite traversal:\n\nfunction dfs(graph, start, ', ' = new Set()) {\n    ', '.add(start);\n    console.log(start);\n    for (const neighbor of graph.getNeighbors(start)) {\n        if (!', '.has(neighbor)) dfs(graph, neighbor, ', ');   // skip anything ALREADY seen\n    }\n}\n\n// On a cycle A→B→C→D→A, skipping already-', " neighbors is what stops the recursion from looping forever."],
    answer: 'visited',
    tiles: ['visited', 'queue', 'stack', 'parent'],
  },
  {
    type: 'theory',
    title: 'Breadth-First Search on a Graph - Same Generalization 🌐',
    text: "BFS on a graph follows the exact same level-by-level idea from the Binary Trees lesson, generalized with the same visited-set safeguard DFS needed - and it delivers the SAME powerful guarantee on a general graph that it did on a tree: the shortest path, in terms of number of edges.\n\nThe full implementation:\n  function bfs(graph, start) {\n      const visited = new Set([start]);\n      const queue = [start];\n      const order = [];\n      while (queue.length > 0) {\n          const vertex = queue.shift();\n          order.push(vertex);\n          for (const neighbor of graph.getNeighbors(vertex)) {\n              if (!visited.has(neighbor)) {\n                  visited.add(neighbor);             // mark visited the MOMENT it is discovered,\n                  queue.push(neighbor);                 // not when it is later dequeued - see below\n              }\n          }\n      }\n      return order;\n  }\n\nA crucial detail - mark visited on DISCOVERY, not on dequeue:\n  Marking a neighbor visited the moment it is ADDED to the queue (rather than waiting until it\n  is popped off later) prevents the SAME vertex from being enqueued multiple times by different\n  paths that reach it before it is processed - a subtle but important correctness detail unique\n  to BFS\'s level-by-level exploration style.\n\nWhy BFS finds the SHORTEST path in an UNWEIGHTED graph - recapping and confirming the Queues lesson\'s promise:\n  Because BFS explores every vertex at distance 1 from the start before ANY vertex at distance\n  2, the FIRST time it reaches any given vertex is guaranteed to be via the fewest possible\n  edges. Tracking which vertex DISCOVERED each new one (a simple parent-pointer map alongside\n  the visited set) lets you reconstruct that actual shortest path afterward, not just its length.",
    bullets: [
      '🌐 Graph BFS: identical level-by-level idea from Binary Trees, generalized with a visited set for cycle safety',
      '⚠️ Mark a vertex visited the MOMENT it is discovered (enqueued), not when it is later dequeued - a key correctness detail',
      '📏 BFS guarantees the SHORTEST path (fewest edges) in an UNWEIGHTED graph - confirming the Queues lesson\'s promise',
      '🗺️ Track a parent map alongside visited to reconstruct the actual shortest path, not just its length',
    ],
    tip: 'The "mark visited on discovery, not on processing" detail is one of the most commonly mis-implemented parts of graph BFS, and it is worth tracing through carefully: if you waited until DEQUEUE to mark a vertex visited, the same vertex could be pushed onto the queue multiple times by different neighbors before it is ever processed, wasting work and potentially producing incorrect results in algorithms that build on top of BFS (like shortest-path reconstruction). Marking visited at enqueue time guarantees each vertex enters the queue at most once, ever.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'BFS explores every vertex at the current __________ from the start before moving on to the next one - which is exactly why the first time it reaches any vertex is guaranteed to be via the fewest possible edges.',
    codeParts: ['// BFS explores every vertex at the current __________ before moving to the next:\n\nfunction bfs(graph, start) {\n    const visited = new Set([start]);\n    const queue = [start];\n    const order = [];\n    while (queue.length > 0) {\n        const vertex = queue.shift();\n        order.push(vertex);\n        for (const neighbor of graph.getNeighbors(vertex)) {\n            if (!visited.has(neighbor)) {\n                visited.add(neighbor);\n                queue.push(neighbor);    // discovered at ', ' + 1 from the start\n            }\n        }\n    }\n    return order;\n}\n\n// Vertices at ', ' 1 are ALL processed before any vertex at ', ' 2 - guaranteeing shortest paths.'],
    answer: 'distance',
    tiles: ['distance', 'priority', 'value', 'depth'],
  },
  {
    type: 'theory',
    title: 'Detecting Cycles - Why It Matters 🔄',
    text: "Knowing whether a graph contains a cycle is a real, frequently needed question - and detecting one correctly works differently for undirected versus directed graphs, with directed graphs needing a subtler trick.\n\nCycle detection in an UNDIRECTED graph - watch for a visited neighbor that is not the parent:\n  function hasCycleUndirected(graph, vertex, visited = new Set(), parent = null) {\n      visited.add(vertex);\n      for (const neighbor of graph.getNeighbors(vertex)) {\n          if (!visited.has(neighbor)) {\n              if (hasCycleUndirected(graph, neighbor, visited, vertex)) return true;\n          } else if (neighbor !== parent) {\n              return true;    // reached an ALREADY-visited vertex that is NOT where we came from - a cycle!\n          }\n      }\n      return false;\n  }\n  // The \"not the parent\" check matters because, in an undirected graph, every edge naturally\n  // connects back to where you came from (A-B means B's neighbor list includes A) - that is\n  // NOT a real cycle, just the edge you just traversed in reverse.\n\nCycle detection in a DIRECTED graph - needs a THIRD state, not just visited/unvisited:\n  function hasCycleDirected(graph, vertex, visiting = new Set(), visited = new Set()) {\n      visiting.add(vertex);                          // mark as \"currently being explored\"\n      for (const neighbor of graph.getNeighbors(vertex)) {\n          if (visiting.has(neighbor)) return true;       // reached a vertex CURRENTLY on this same path - cycle!\n          if (!visited.has(neighbor) && hasCycleDirected(graph, neighbor, visiting, visited)) return true;\n      }\n      visiting.delete(vertex);\n      visited.add(vertex);                              // fully done with this vertex - safe forever now\n      return false;\n  }\n  // Why TWO sets are needed: a directed graph can have B→A even though A→B already exists,\n  // WITHOUT that being a cycle (they are two separate one-way edges) - only revisiting a vertex\n  // that is CURRENTLY mid-exploration (in \"visiting\") proves a true cycle exists.\n\nReal-world reasons to detect cycles:\n  Deadlock detection (resource allocation graphs), circular dependency detection (package\n  managers, build systems, spreadsheet formulas referencing each other), and validating that a\n  task-dependency graph is even possible to schedule at all - covered next, with topological sort.",
    bullets: [
      '🔄 Undirected cycle: an already-visited neighbor that is NOT the immediate parent - true loop, not just backtracking',
      '🎯 Directed cycle: needs a THIRD state - "visiting" (currently mid-exploration) - not just visited/unvisited',
      '⚠️ A directed back-edge to a "visiting" vertex proves a cycle; to a "visited" (fully done) vertex, it does not',
      '🌍 Real uses: deadlock detection, circular dependency detection in build tools, spreadsheet formula cycles',
    ],
    tip: 'The directed-graph "visiting" state is the same fundamental idea as the call stack from the Stacks lesson, made explicit: a vertex is "visiting" for exactly as long as it would still be sitting on the recursive call stack, waiting for its neighbors to finish. Reaching a "visiting" vertex again means you have looped back to something still ACTIVELY being processed higher up the current call chain - precisely what a cycle in a directed graph means, and precisely why a simple visited/unvisited distinction (sufficient for undirected graphs) is not enough here.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'Detecting a cycle in a DIRECTED graph requires a third state called __________ - a vertex currently being explored, still on the active recursive call path - distinct from fully-done "visited" vertices.',
    codeParts: ['// A third state, __________, tracks vertices CURRENTLY on the active call path:\n\nfunction hasCycleDirected(graph, vertex, ', ' = new Set(), visited = new Set()) {\n    ', '.add(vertex);                       // mark as currently being explored\n    for (const neighbor of graph.getNeighbors(vertex)) {\n        if (', '.has(neighbor)) return true;     // reached a vertex CURRENTLY ', ' - a real cycle!\n        if (!visited.has(neighbor) && hasCycleDirected(graph, neighbor, ', ', visited)) return true;\n    }\n    ', '.delete(vertex);\n    visited.add(vertex);                       // fully done now - safe forever\n    return false;\n}'],
    answer: 'visiting',
    tiles: ['visiting', 'visited', 'unvisited', 'done'],
  },
  {
    type: 'theory',
    title: 'Topological Sort - Ordering Tasks with Dependencies 📝',
    text: "A topological sort produces a valid ORDER for the vertices of a Directed Acyclic Graph (DAG - a directed graph guaranteed to have NO cycles, exactly the property the previous slide's cycle detection can verify) such that every edge u→v means u appears BEFORE v in the result.\n\nKahn's Algorithm - built directly on a queue, exactly like graph BFS:\n  function topologicalSort(graph) {\n      const inDegree = new Map();\n      for (const v of graph.vertices()) inDegree.set(v, 0);\n      for (const v of graph.vertices()) {\n          for (const neighbor of graph.getNeighbors(v)) inDegree.set(neighbor, inDegree.get(neighbor) + 1);\n      }\n\n      const queue = [...graph.vertices()].filter(v => inDegree.get(v) === 0);    // start with NO dependencies\n      const result = [];\n      while (queue.length > 0) {\n          const vertex = queue.shift();\n          result.push(vertex);\n          for (const neighbor of graph.getNeighbors(vertex)) {\n              inDegree.set(neighbor, inDegree.get(neighbor) - 1);     // one fewer dependency remaining\n              if (inDegree.get(neighbor) === 0) queue.push(neighbor);    // ALL its dependencies are now satisfied\n          }\n      }\n      return result;\n  }\n\nTracing it on a course-prerequisite graph (Intro → DataStructures → Algorithms; Intro → Discrete):\n  in-degrees: Intro=0, DataStructures=1, Discrete=1, Algorithms=1\n  queue starts with [Intro] (the only vertex with NO prerequisites)\n  process Intro → DataStructures and Discrete both drop to in-degree 0 → enqueue both\n  process DataStructures → Algorithms drops to in-degree 0 → enqueue it\n  process Discrete, then Algorithms\n  result: [Intro, DataStructures, Discrete, Algorithms]   - a VALID order respecting every prerequisite\n\nWhy this only works on a DAG - and why the cycle check from the previous slide matters here:\n  If a cycle existed, SOME vertices would NEVER reach in-degree 0 (each is waiting on another\n  that is waiting on it), and the queue would run dry with vertices still unprocessed - the\n  algorithm itself can detect this: if result.length !== graph.size, a cycle exists.",
    bullets: [
      '📝 Topological sort: an order where every edge u→v puts u before v - only possible on a DAG (no cycles)',
      "🔢 Kahn's Algorithm: repeatedly process vertices with in-degree 0, using a queue - direct callback to the Queues lesson",
      '🎓 Real use: course prerequisites, build/compile order, package dependency resolution, spreadsheet formula evaluation',
      '🔄 If the result has fewer vertices than the graph, a cycle exists - the algorithm doubles as a cycle detector',
    ],
    tip: "Kahn's Algorithm is one of the most satisfying demonstrations in this course of how earlier lessons compound: it is, structurally, plain BFS (a queue, processing one vertex at a time, examining its neighbors) with exactly one twist - a vertex only becomes eligible to enqueue once ALL of its dependencies (in-edges) have been satisfied, tracked via the in-degree counter. If you understand graph BFS from two slides ago, you already understand the entire mechanical skeleton of Kahn's Algorithm; the in-degree bookkeeping is the only genuinely new idea.",
  },
  {
    type: 'theory',
    title: 'Real-World Applications - Connected Components and Dijkstra, in Full 🌍',
    text: "This lesson closes by tying every concept together: finding separate \"islands\" within a graph, and finally delivering the full Dijkstra's algorithm that the Heaps lesson previewed.\n\nConnected components - finding every separate \"island\":\n  function findComponents(graph) {\n      const visited = new Set();\n      const components = [];\n      for (const vertex of graph.vertices()) {\n          if (!visited.has(vertex)) {\n              const component = [];\n              dfs(graph, vertex, visited, component);     // collect everything reachable from here\n              components.push(component);\n          }\n      }\n      return components;\n  }\n  // Running DFS or BFS from EVERY unvisited vertex, collecting what each run reaches, finds all\n  // disconnected \"islands\" at once - exactly how social networks identify separate friend groups,\n  // and how network monitoring tools detect which servers can or cannot currently reach each other.\n\nDijkstra's Algorithm, delivered in full - a min-heap finds the truly cheapest path:\n  function dijkstra(graph, start) {\n      const distances = new Map(graph.vertices().map(v => [v, Infinity]));\n      distances.set(start, 0);\n      const pq = new PriorityQueue();        // the MinHeap-backed PriorityQueue from the Heaps lesson\n      pq.enqueue(start, 0);\n\n      while (!pq.isEmpty) {\n          const current = pq.dequeue();          // always processes the CLOSEST known unvisited vertex next\n          for (const { neighbor, weight } of graph.getWeightedNeighbors(current)) {\n              const newDistance = distances.get(current) + weight;\n              if (newDistance < distances.get(neighbor)) {\n                  distances.set(neighbor, newDistance);     // found a CHEAPER way to reach neighbor\n                  pq.enqueue(neighbor, newDistance);\n              }\n          }\n      }\n      return distances;\n  }\n  // This is BFS's exact skeleton (process the \"next\" vertex, examine neighbors, enqueue newly\n  // reachable ones) with ONE change: a priority queue replaces the plain queue, so \"next\" means\n  // \"currently cheapest,\" not \"discovered earliest\" - exactly what weighted shortest paths need.\n\nWeb crawling, recommendation engines, and more:\n  Search engine crawlers traverse the web graph via BFS/DFS over hyperlinks; \"people you may\n  know\" features run BFS to a small distance from you in the friendship graph; GPS navigation\n  is Dijkstra's algorithm (or refinements of it) on a weighted road-network graph, in production.",
    bullets: [
      '🏝️ Connected components: run DFS/BFS from every unvisited vertex - finds all separate "islands" in one pass',
      "🗺️ Dijkstra's algorithm: BFS's exact skeleton, with a priority queue (from the Heaps lesson) replacing a plain queue",
      '🎯 Dijkstra always processes the currently CHEAPEST known vertex next - guaranteeing shortest weighted paths',
      '🌐 Real systems: web crawlers (BFS/DFS over links), "people you may know" (BFS), GPS navigation (Dijkstra)',
    ],
    tip: "Seeing Dijkstra's algorithm laid out next to plain BFS makes the relationship unmistakable: swap a plain array-based queue for the MinHeap-backed PriorityQueue from the previous lesson, and swap \"process whatever was discovered earliest\" for \"process whatever currently has the smallest known distance,\" and BFS transforms directly into Dijkstra's. This is the payoff of building this course's lessons in order - Stacks, Queues, Trees, Heaps, and now Graphs all combine into one of the most important and widely used algorithms in all of computer science, and none of its individual pieces should feel unfamiliar anymore.",
  },
  {
    type: 'complete',
    title: 'Lesson Complete! 🎉',
    text: "Excellent - you've mastered Graphs: Representation and Traversal at full depth!\n\n✅ What is a graph - vertices connected by edges, no hierarchy required; a tree is just a special case (connected, acyclic, one root); graphs allow cycles and disconnected components freely\n✅ Directed vs undirected - undirected edges work both ways; directed edges (digraphs) only work one way; in-degree/out-degree apply only to directed graphs\n✅ directed - a graph where edge(A,B) only allows A→B travel; implementation requires adding the edge to only ONE vertex's neighbor list, unlike undirected\n✅ Weighted vs unweighted - weighted edges carry a cost/distance/time; fewest-edges ≠ cheapest path once weights are involved, unlike a plain unweighted graph\n✅ Adjacency matrix - V×V grid, O(1) edge check, O(V²) space always; best for dense graphs\n✅ Adjacency list - Map of neighbor lists, O(V+E) space, O(degree) edge check; the standard choice since most real graphs are sparse\n✅ sparse - most real-world graphs have relatively few edges compared to the maximum possible; exactly why adjacency lists usually beat matrices in practice\n✅ Graph DFS - identical to tree DFS, plus a visited Set required to handle cycles safely; without it, a cyclic graph causes infinite traversal\n✅ visited - the Set every graph traversal must maintain and check, to avoid infinitely revisiting vertices in a cycle\n✅ Graph BFS - identical to tree level-order, plus the same visited-set safeguard; guarantees the shortest path (fewest edges) in an unweighted graph; mark visited at DISCOVERY, not at dequeue\n✅ distance - BFS processes every vertex at the current distance from the start before any vertex farther away, which is exactly why its first arrival at any vertex is via the fewest edges\n✅ Cycle detection - undirected: an already-visited neighbor that is not the parent; directed: needs a third \"visiting\" state, since only a back-edge to a CURRENTLY-active vertex proves a cycle\n✅ visiting - the third state (beyond visited/unvisited) needed for directed-graph cycle detection; tracks vertices still on the active recursive call path\n✅ Topological sort - Kahn's Algorithm: a queue-based BFS variant that processes vertices once all their dependencies (in-edges) are satisfied; only valid on a DAG; real uses: build order, course prerequisites, package dependencies\n✅ Real-world applications - connected components (DFS/BFS from every unvisited vertex), and Dijkstra's algorithm delivered in full: BFS's exact skeleton with a min-heap priority queue (from the Heaps lesson) replacing a plain queue, guaranteeing cheapest weighted paths",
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

export default function DSGraphsLessonPage() {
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
