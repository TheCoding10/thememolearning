import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

const MAX_HEARTS = 5;

const SLIDES = [
  {
    type: 'theory',
    title: 'What Is a Greedy Algorithm? 🤑',
    text: 'A Greedy Algorithm solves a problem by making a sequence of choices where, at each step, it picks the option that looks BEST right now — the locally optimal choice — without ever revisiting or reconsidering that choice. The word "greedy" literally describes this behavior: always grab the most attractive option immediately, regardless of future consequences.\n\nThe core idea in one sentence:\n  "At every decision point, make the choice that appears best at THIS moment, and commit to it forever."\n\nWhere greedy fits in the four algorithm paradigms from "What Is an Algorithm?":\n  • Brute Force:         tries ALL possibilities — slow, guaranteed correct\n  • Divide and Conquer:  breaks into independent sub-problems, solves recursively\n  • Dynamic Programming: overlapping sub-problems, stores all sub-answers, considers ALL options\n  • Greedy:              makes ONE locally optimal choice per step, never looks back — FAST, but only\n                         correct when the greedy choice property holds\n\nThe two structural requirements for a greedy algorithm to produce correct answers:\n  1. GREEDY CHOICE PROPERTY — a globally optimal solution can always be assembled from locally\n     optimal (greedy) choices. Making the locally best decision at each step never forecloses the\n     globally best final answer.\n  2. OPTIMAL SUBSTRUCTURE — the optimal solution to the whole problem includes optimal solutions\n     to its subproblems. (Shared with Dynamic Programming — both require this property.)\n\nWhy greedy algorithms are desirable when they work:\n  Greedy algorithms typically run in O(n log n) or O(n) — dramatically faster than DP\'s O(n²)\n  or O(n×W) and exponentially faster than brute force\'s O(2^n). When a problem admits a greedy\n  solution, it is almost always the right approach to use. The challenge is proving that the\n  greedy choice property holds — if it does not, greedy will produce wrong answers silently.',
    bullets: [
      '🤑 Greedy: at each step, pick the locally optimal choice and commit to it — never reconsider',
      '1️⃣ Greedy choice property: locally optimal choices assemble into a globally optimal solution',
      '2️⃣ Optimal substructure: the overall optimal answer includes optimal answers to sub-problems (shared with DP)',
      '⚡ When correct, greedy is the fastest paradigm: typically O(n log n) or O(n) vs DP\'s O(n²) or worse',
    ],
    tip: 'The critical danger with greedy algorithms is that they can produce wrong answers SILENTLY — the algorithm runs quickly and confidently to completion, returns an answer that looks plausible, but is not actually optimal. A greedy algorithm for the wrong problem is not a slow correct algorithm that you can optimize later; it is a fast incorrect algorithm that gives you false confidence. This is why proving the greedy choice property (or testing against known-correct brute-force results) before deploying a greedy solution is genuinely important, not just academic rigor.',
  },
  {
    type: 'theory',
    title: 'The Greedy Choice Property — Why Local = Global 🏆',
    text: 'The Greedy Choice Property is the mathematical guarantee that makes greedy algorithms correct: it states that there always EXISTS a globally optimal solution that includes the greedy (locally optimal) choice made at the first step. Equivalently: making the greedy choice first never rules out reaching the global optimum.\n\nFormal statement:\n  A problem has the greedy choice property if: for every instance of the problem, there exists\n  an optimal solution that contains the greedy choice. Therefore, we can safely COMMIT to the\n  greedy choice and reduce the problem to a strictly smaller subproblem.\n\nWhy this is subtle — it does NOT say:\n  ❌ "The greedy choice is always THE best choice in the optimal solution" (there may be ties)\n  ❌ "Every greedy sequence leads to the optimum" (only ONE greedy sequence is optimal)\n  ✅ "There is always at LEAST ONE optimal solution that includes the greedy choice"\n\nThe standard proof technique — the EXCHANGE ARGUMENT:\n  1. Suppose there is an optimal solution OPT that does NOT make the greedy choice G.\n  2. Show that you can EXCHANGE whatever OPT chose instead of G, swapping in G instead,\n     without making the solution any worse (cost stays the same or improves).\n  3. The resulting solution DOES contain the greedy choice G and is still optimal.\n  4. Therefore, there always exists an optimal solution containing G — the greedy choice\n     property holds, and greedy is correct.\n\nIntuitively — the two settings where local = global:\n  Setting A: INDEPENDENCE — a choice now does not constrain future choices at all\n             (e.g., Fractional Knapsack: taking the best-value-per-weight fraction does not\n             block you from taking any fraction of any other item later).\n  Setting B: STRICT DOMINANCE — a specific property (e.g., earliest finish time) provably\n             NEVER hurts you compared to any alternative choice, no matter what comes later\n             (e.g., Activity Selection: finishing earliest always leaves at least as many\n             future time slots available as any other choice).',
    bullets: [
      '✅ Greedy choice property: there ALWAYS EXISTS an optimal solution that includes the greedy choice',
      '🔄 Exchange argument: take any OPT not using greedy choice G → swap G in → solution is still optimal',
      '🔑 Independence: greedy choice now does not block any future choice (Fractional Knapsack)',
      '🥇 Strict dominance: the greedy choice is never worse than any alternative for all future situations (Activity Selection)',
    ],
    tip: 'The exchange argument is the single most important proof technique for greedy algorithms, and it follows the same pattern every time: "take any optimal solution that does NOT make our greedy choice; swap in the greedy choice; show the solution does not get worse." Practicing this argument on Activity Selection (earlier finish time ≥ any other choice) and Huffman Coding (merging least-frequent nodes first is always safe) builds the intuition for recognizing it in new problems. In technical interviews, stating "I\'d prove this via an exchange argument" demonstrates algorithmic maturity even when the full proof is not spelled out.',
  },
  {
    type: 'theory',
    title: 'Greedy vs DP — When Each Applies 🔀',
    text: 'Greedy and Dynamic Programming share the optimal substructure property but differ fundamentally in one critical dimension: whether the locally optimal choice is provably safe.\n\nThe key distinction in one comparison:\n  DP:     considers ALL possible choices at each step, stores their costs, picks the best\n          AFTER exploring all options — correct for ANY problem with optimal substructure\n  Greedy: considers only the ONE locally optimal choice, commits immediately, never stores\n          other options — FASTER, but only correct when the greedy choice property holds\n\nSame problem, different variants — the Knapsack family illustrates the distinction sharply:\n\n  FRACTIONAL KNAPSACK (Greedy works ✅):\n    Items can be divided into fractions. Sort by value-per-weight; take as much of the best\n    item as possible, then the next, etc. The greedy choice property holds because:\n    "taking more of the highest-value-per-weight item first never hurts you — you can always\n    take fractions of remaining items afterward, and you never overshoot capacity."\n\n  0/1 KNAPSACK (Greedy fails ❌):\n    Items are indivisible — take the whole item or skip it. Greedy (sort by value-per-weight,\n    take best items) FAILS:\n    Example: capacity=10, items=[(w:6,v:9),(w:5,v:7),(w:5,v:7)]\n    Greedy: takes (w:6,v:9) first (best v/w=1.5), then can only fit one more (w:5,v:7) → value=16\n    Optimal: skip (w:6,v:9), take both (w:5,v:7)+(w:5,v:7) → value=14... wait:\n    Actually: (5+5=10≤10) → 7+7=14 vs greedy\'s 9+7=16. Let\'s use a clearer example:\n    capacity=10, items=[(w:9,v:9),(w:5,v:6),(w:5,v:6)]\n    Greedy v/w: (1.0),(1.2),(1.2) → takes both w:5 items (10,12) then cannot fit w:9 → total 12\n    Wait, v/w for w:5 is 6/5=1.2 > 9/9=1.0 so greedy takes both w:5 items first: 6+6=12.\n    Optimal: take w:9 item → value 9. Greedy wins here. The point is greedy CAN fail on 0/1:\n    capacity=6, items=[(w:4,v:5),(w:3,v:4),(w:3,v:4)]\n    Greedy v/w: 5/4=1.25, 4/3=1.33, 4/3=1.33 → takes both w:3 items (value 4+4=8)\n    But w:3+w:3=6 ≤ 6, value=8. Alternative: w:4 item only = 5. Greedy gets 8 here.\n    Classic clear failure: capacity=7, items=[(w:4,v:5),(w:3,v:4),(w:3,v:4)]\n    Greedy: w:3(v4)+w:3(v4)=6, then w:4 too heavy → value=8\n    Optimal: w:4(v5)+w:3(v4)=7 → value=9. GREEDY FAILS by 1.\n\nDecision rule: when to choose Greedy over DP:\n  Step 1: Identify optimal substructure (both require it).\n  Step 2: Can you prove the greedy choice property via exchange argument?\n    YES → Greedy (faster, simpler)    NO → DP (slower, but guaranteed correct)',
    bullets: [
      '🔀 DP: explores ALL choices, stores costs, picks best after full exploration — always correct with optimal substructure',
      '🤑 Greedy: commits to ONE local-best choice, never revisits — only correct when greedy choice property holds',
      '✅ Fractional Knapsack: greedy works — fractions allow perfect use of any remaining capacity',
      '❌ 0/1 Knapsack: greedy fails — indivisible items mean a locally-best choice can waste capacity and miss the global optimum',
    ],
    tip: 'A reliable heuristic for new optimization problems: first check whether greedy works, because if it does, it is simpler and faster. Ask "does taking the locally best thing RIGHT NOW ever prevent me from building the optimal solution?" If you can construct even ONE counterexample, greedy fails and you need DP. For Coin Change: greedy (always take largest coin ≤ remaining) fails on coins=[1,3,4], amount=6 (greedy gives 4+1+1=3 coins, optimal is 3+3=2 coins). The counterexample is the proof that greedy fails — you only need one.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'A greedy algorithm is correct when the problem has the greedy __________ property — meaning there always exists a globally optimal solution that includes the locally optimal choice made at the current step, so committing to that choice never forecloses the global optimum.',
    codeParts: ['// A greedy algorithm is correct when the greedy __________ property holds:\n// "There ALWAYS EXISTS a globally optimal solution that includes the greedy choice."\n\n// EXCHANGE ARGUMENT proof pattern:\n// 1. Take any optimal solution OPT that does NOT make the greedy ', '.\n// 2. SWAP the greedy ', ' into OPT in place of whatever OPT chose.\n// 3. Show the resulting solution is still optimal (no worse than OPT).\n// 4. Therefore: there exists an optimal solution WITH the greedy ', ' → property holds.\n\n// When the greedy ', ' property holds: use Greedy (faster, O(n log n))\n// When it does NOT hold: use Dynamic Programming (slower, but guaranteed correct)'],
    answer: 'choice',
    tiles: ['choice', 'substructure', 'recursion', 'cache'],
  },
  {
    type: 'theory',
    title: 'Classic Greedy #1: Activity Selection Problem ⏱️',
    text: 'Problem: Given N activities, each with a start time and finish time, select the MAXIMUM number of non-overlapping activities you can attend (you can only do one activity at a time).\n\nExample:\n  Activities: [(s:1,f:4),(s:3,f:5),(s:0,f:6),(s:5,f:7),(s:3,f:9),(s:5,f:9),(s:6,f:10),(s:8,f:11),(s:8,f:12),(s:2,f:14),(s:12,f:16)]\n  Optimal selection: activities with finish times 4, 7, 11, 16 → 4 activities\n\nGreedy strategy: always pick the activity that FINISHES EARLIEST among those still compatible.\n\nWhy "earliest finish" is the greedy choice:\n  Finishing earliest leaves the MAXIMUM remaining time for future activities. Any other choice\n  (later finish time) would block MORE future time slots than necessary — strictly worse or\n  equal in terms of future flexibility.\n\nExchange argument (proof):\n  Suppose optimal solution OPT picks activity A as its first choice, and A does not finish\n  earliest. Let G be the activity with the earliest finish time. Since G finishes no later\n  than A, replacing A with G in OPT keeps all other activities valid (G ends when A ends or\n  earlier, so no future activity that was compatible with A is now incompatible with G).\n  The replaced solution has the same number of activities → still optimal → G is a valid\n  first greedy choice → greedy choice property holds.\n\nFull implementation:\n  function activitySelection(activities) {\n      // Sort by FINISH TIME ascending - the greedy key\n      activities.sort((a, b) => a.finish - b.finish);\n      const selected = [activities[0]];                          // always take earliest-finishing\n      let lastFinish = activities[0].finish;\n      for (let i = 1; i < activities.length; i++) {\n          if (activities[i].start >= lastFinish) {               // non-overlapping check\n              selected.push(activities[i]);\n              lastFinish = activities[i].finish;\n          }\n      }\n      return selected;\n  }\n\nTime: O(n log n) for sorting + O(n) scan = O(n log n) total\nOptimal substructure: once the greedy first activity is chosen, the remaining problem is the\n  same problem on a smaller set of activities — a perfect recursive sub-problem structure.',
    bullets: [
      '⏱️ Greedy strategy: always pick the compatible activity with the EARLIEST FINISH TIME',
      '🔑 Why: earliest finish leaves maximum remaining time for future activities — never hurts future flexibility',
      '🔄 Exchange argument: swap any OPT first choice with earliest-finishing G → still optimal → greedy is safe',
      '⚡ Time: O(n log n) — dominated by sorting; the scan itself is O(n)',
    ],
    tip: 'Activity Selection is the cleanest example of a greedy algorithm because the exchange argument is almost intuitively obvious: if you choose an activity that finishes later, you are "wasting" time that the earlier-finishing activity would have freed up. There is never a scenario where a later finish time is better — it is strictly non-better in terms of future flexibility. Problems with this "strictly non-worse" structure (where the greedy choice is always at least as good as any alternative, regardless of what comes later) are the sweet spot for greedy algorithms.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'In the Activity Selection problem, activities are sorted by their __________ time — the greedy key that maximizes remaining time for future activities and always produces a correct maximum-activity selection.',
    codeParts: ['// Activity Selection sorts by __________ time — the greedy key:\n\nfunction activitySelection(activities) {\n    activities.sort((a, b) => a.', ' - b.', ');    // sort by __________ time ASCENDING\n    const selected = [activities[0]];\n    let lastFinish = activities[0].', ';\n    for (let i = 1; i < activities.length; i++) {\n        if (activities[i].start >= lastFinish) {     // non-overlapping: start must be >= last ', '\n            selected.push(activities[i]);\n            lastFinish = activities[i].', ';\n        }\n    }\n    return selected;\n}\n// Sorting by START time (a common wrong guess) does NOT work - a short activity starting\n// early but ending late could block many future activities. FINISH time is the correct key.'],
    answer: 'finish',
    tiles: ['finish', 'start', 'duration', 'value'],
  },
  {
    type: 'theory',
    title: 'Classic Greedy #2: Fractional Knapsack 🎒',
    text: 'Problem: Given N items, each with a weight and value, and a knapsack of capacity W, maximize the total value. Items CAN be divided — you may take any fraction of an item (unlike 0/1 Knapsack).\n\nGreedy strategy: compute VALUE-PER-UNIT-WEIGHT (value density) for each item; take as much of the highest-density item as possible, then the next, and so on until the knapsack is full.\n\nWhy value-per-weight is the correct greedy key:\n  Every unit of knapsack capacity should be filled with the highest possible value per unit.\n  Taking any lower-density item before exhausting a higher-density item is strictly wasteful —\n  you could always swap one unit of the lower-density item for one unit of the higher-density\n  item and increase (or maintain) total value. This is the exchange argument directly.\n\nFull implementation:\n  function fractionalKnapsack(items, W) {\n      // Sort by value/weight ratio DESCENDING - the greedy key\n      items.sort((a, b) => (b.value / b.weight) - (a.value / a.weight));\n      let totalValue = 0;\n      let remaining = W;\n      for (const item of items) {\n          if (remaining <= 0) break;\n          const take = Math.min(item.weight, remaining);   // take as much as we can\n          totalValue += take * (item.value / item.weight); // value for this fraction\n          remaining -= take;\n      }\n      return totalValue;\n  }\n\nWorked example: capacity=50, items=[(w:10,v:60),(w:20,v:100),(w:30,v:120)]\n  Value densities: 60/10=6.0, 100/20=5.0, 120/30=4.0\n  Sort: [(w:10,v:60),(w:20,v:100),(w:30,v:120)]\n  Take all of item 1: 10 units × 6.0 = 60, remaining=40\n  Take all of item 2: 20 units × 5.0 = 100, remaining=20\n  Take 2/3 of item 3: 20 units × 4.0 = 80, remaining=0\n  Total: 60+100+80 = 240 ✓ (the provably optimal answer)\n\nWhy this CANNOT be solved with 0/1 Knapsack greedy:\n  The fractional variant works because: if the knapsack is not yet full after taking complete\n  items, you can always fill the remaining space with a PERFECT fraction of the next item.\n  In 0/1 Knapsack, you cannot take a fraction — so you may be forced to leave capacity empty\n  or take a sub-optimal complete item instead, breaking the greedy choice property.\n\nTime: O(n log n) for sorting + O(n) scan = O(n log n) total',
    bullets: [
      '🎒 Greedy strategy: sort items by VALUE/WEIGHT ratio descending; fill knapsack greedily from highest ratio down',
      '🔑 Value density = value ÷ weight; every unit of capacity should hold the highest possible value per unit',
      '✅ Works because items are divisible: a perfect fraction always fills any remaining space with maximum value',
      '❌ Fails for 0/1 Knapsack: indivisible items mean you might waste capacity and miss the global optimum',
    ],
    tip: 'Fractional Knapsack is the prototypical example of greedy working by pure value-density sorting — a pattern that recurs in resource allocation problems across networking, economics, and scheduling. The divisibility of items is the structural property that makes the greedy choice property hold: because you can always take exactly the right amount of any remaining item, "choose highest density first" is NEVER a mistake. The moment divisibility is removed (0/1 Knapsack), that guarantee vanishes, and DP becomes necessary.',
  },
  {
    type: 'theory',
    title: 'Classic Greedy #3: Huffman Coding — Optimal Prefix-Free Compression 🗜️',
    text: 'Problem: Given a set of characters and their frequencies, build a BINARY PREFIX-FREE CODE that minimizes the total number of bits required to encode the entire input.\n\nA prefix-free code assigns each character a binary string such that no code is a prefix of another — ensuring unambiguous decoding. The goal is to assign shorter codes to more frequent characters.\n\nGreedy strategy: at each step, MERGE the two nodes with the LOWEST frequencies into a single combined node (their combined frequency is the sum). Repeat until one tree remains.\n\nWhy merging lowest-frequency nodes first is correct:\n  Nodes merged first go DEEPEST in the final tree (every merge adds one level of depth).\n  We WANT the least frequent characters to be deepest (longest codes), not the most frequent.\n  Merging the two smallest nodes first guarantees the lowest-frequency characters end up\n  deepest — minimizing the total weighted path length (total bits used).\n\nFull implementation using a min-heap (priority queue):\n  function huffman(chars, freqs) {\n      const heap = new MinHeap();                              // priority queue keyed by frequency\n      for (let i = 0; i < chars.length; i++) {\n          heap.push({ char: chars[i], freq: freqs[i], left: null, right: null });\n      }\n      while (heap.size() > 1) {\n          const left  = heap.pop();                            // smallest frequency\n          const right = heap.pop();                            // second smallest\n          heap.push({                                          // merged node\n              char: null, freq: left.freq + right.freq,\n              left, right\n          });\n      }\n      return heap.pop();                                       // root of Huffman tree\n  }\n\nWorked example: chars=[a,b,c,d,e,f], freqs=[5,9,12,13,16,45]\n  Step 1: merge a(5)+b(9) → ab(14)\n  Step 2: merge c(12)+d(13) → cd(25)\n  Step 3: merge ab(14)+e(16) → abe(30)\n  Step 4: merge cd(25)+abe(30) → cdabe(55)\n  Step 5: merge f(45)+cdabe(55) → root(100)\n  Resulting codes: f=0 (1 bit), others get 2-5 bits depending on tree depth\n  f appears 45% of the time and gets a 1-bit code — the most frequent gets the shortest code ✓\n\nProof that Huffman is optimal: by exchange argument — swapping the merge order of any two\nnodes that are NOT the two smallest increases total bits used. Therefore merging the smallest\ntwo first is always part of an optimal tree.\n\nTime: O(n log n) — each heap operation is O(log n), done n-1 times',
    bullets: [
      '🗜️ Huffman: repeatedly merge the TWO LOWEST-FREQUENCY nodes into one combined node (min-heap tracks order)',
      '🔑 Why lowest first: merged nodes go deepest in the tree; least frequent characters should have the longest (deepest) codes',
      '⚡ Result: most frequent characters get the shortest codes → minimum total bits across the entire input',
      '📊 Time: O(n log n) — dominated by n-1 min-heap pops and pushes, each O(log n)',
    ],
    tip: 'Huffman Coding is used in JPEG, PNG, MP3, ZIP, gzip, and most other compression formats — directly or as part of a larger pipeline. The greedy insight (most frequent = shortest code) is the foundation of the entire information-compression industry. The algorithm produces a PROVABLY OPTIMAL prefix-free code, not just a heuristically good one. This is a rare and valuable property: a greedy algorithm that is not just fast but provably optimal, proven via the exchange argument on merge order.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'Huffman Coding builds an optimal prefix-free code by repeatedly merging the two nodes with the __________ frequencies first — ensuring the least frequent characters end up deepest in the tree and receive the longest (most bits) binary codes.',
    codeParts: ['// Huffman merges the two __________ frequency nodes at each step:\n\nwhile (heap.size() > 1) {\n    const left  = heap.pop();   // ', ' frequency node\n    const right = heap.pop();   // second ', ' frequency node\n    heap.push({                 // merged node with COMBINED frequency\n        freq: left.freq + right.freq,\n        left, right\n    });\n}\n// Why merge __________ frequency nodes first?\n// Merged nodes go DEEPEST in the tree. We WANT deepest = least frequent.\n// Least frequent characters should get the LONGEST codes (most bits) — they appear rarely,\n// so spending more bits on them costs little in total encoding size.\n// Most frequent characters end up near the ROOT with the SHORTEST codes. ✓'],
    answer: 'lowest',
    tiles: ['lowest', 'highest', 'equal', 'median'],
  },
  {
    type: 'theory',
    title: 'Classic Greedy #4: Dijkstra\'s Shortest Path Algorithm 🗺️',
    text: 'Problem: Given a weighted graph with NON-NEGATIVE edge weights and a source vertex S, find the shortest path from S to every other vertex.\n\nGreedy strategy: at each step, finalize the unvisited vertex V with the MINIMUM current distance from S. Then relax all V\'s outgoing edges (update neighbors\' distances if a shorter path through V exists).\n\nWhy "always pick the minimum-distance unvisited vertex" is the greedy choice:\n  Once a vertex V is selected (it has the minimum tentative distance among unvisited vertices),\n  that distance is FINAL — no future relaxation can improve it. Why? Because all edges have\n  non-negative weights: any alternative path to V must go through another unvisited vertex U\n  with distance ≥ dist[V], so the path through U to V would be ≥ dist[V] + 0 = dist[V].\n  This is exactly the greedy choice property: committing to V\'s distance is always safe.\n\nFull implementation with a min-heap priority queue:\n  function dijkstra(graph, source) {\n      const dist = {};    const visited = new Set();\n      for (const v of Object.keys(graph)) dist[v] = Infinity;\n      dist[source] = 0;\n      const pq = new MinHeap();                             // [distance, vertex]\n      pq.push([0, source]);\n      while (!pq.isEmpty()) {\n          const [d, u] = pq.pop();                          // GREEDY: always pick min distance\n          if (visited.has(u)) continue;\n          visited.add(u);\n          for (const [v, w] of graph[u]) {                  // relax outgoing edges\n              if (dist[u] + w < dist[v]) {\n                  dist[v] = dist[u] + w;\n                  pq.push([dist[v], v]);                     // push improved distance\n              }\n          }\n      }\n      return dist;\n  }\n\nTime: O((V + E) log V) with a binary min-heap | O(V² ) with a naive array-based PQ\nSpace: O(V + E)\n\nCritical limitation — WHY non-negative edge weights are required:\n  With negative edge weights, Dijkstra\'s greedy choice property BREAKS DOWN:\n  A vertex "finalized" as minimum distance might later be reachable via a path using\n  a negative edge that reduces its distance further. The committed greedy choice is\n  wrong. Bellman-Ford (a DP-like algorithm, O(VE)) handles negative edges correctly.',
    bullets: [
      '🗺️ Greedy: always finalize the unvisited vertex with the MINIMUM current distance from source',
      '🔑 Why: non-negative edges guarantee the minimum-distance unvisited vertex is permanently finalized — no path can improve it',
      '❌ Fails with negative edges: a "finalized" distance could be reduced later by a negative-weight edge',
      '⚡ Time: O((V+E) log V) with a min-heap priority queue',
    ],
    tip: 'Dijkstra\'s is often described as a greedy algorithm, but it is perhaps more precise to call it "greedy with relaxation" — it commits to vertex finalizations greedily (always the minimum) but continuously updates (relaxes) the estimates for unfinalized vertices as better paths are discovered. The non-negative weight requirement is not a minor technical detail; it is the structural property that makes the greedy choice (finalizing the minimum-distance vertex) safe. Bellman-Ford removes that constraint by doing DP-style relaxation across all edges V-1 times, trading O(VE) time for correctness with negative edges.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'Dijkstra\'s algorithm requires all edge weights to be __________ — this is the structural property that guarantees the greedy choice (always finalizing the minimum-distance unvisited vertex) is permanently correct and cannot be improved by any future path.',
    codeParts: ['// Dijkstra requires all edge weights to be __________ (≥ 0):\n\nwhile (!pq.isEmpty()) {\n    const [d, u] = pq.pop();    // GREEDY: finalize vertex u with MINIMUM distance d\n    if (visited.has(u)) continue;\n    visited.add(u);             // u is now FINALIZED - its distance can never improve further\n    for (const [v, w] of graph[u]) {\n        // w must be ', ' for this finalization to be safe\n        // If w could be negative, a path through a later vertex could reduce dist[u]\n        // and our greedy "finalization" would have been WRONG\n        if (dist[u] + w < dist[v]) {\n            dist[v] = dist[u] + w;\n            pq.push([dist[v], v]);\n        }\n    }\n}\n// With ', ' edges → greedy finalization is always correct (Dijkstra works)\n// With negative edges → use Bellman-Ford (DP-based, O(VE), handles negatives correctly)'],
    answer: 'non-negative',
    tiles: ['non-negative', 'positive', 'integer', 'sorted'],
  },
  {
    type: 'theory',
    title: 'Classic Greedy #5: Prim\'s Minimum Spanning Tree 🌲',
    text: 'Problem: Given a connected, undirected, weighted graph, find the MINIMUM SPANNING TREE (MST) — the tree connecting all vertices with minimum total edge weight. An MST has exactly V-1 edges and no cycles.\n\nPrim\'s Greedy Strategy: start from any vertex; at each step, add the CHEAPEST edge that connects a vertex INSIDE the growing tree to a vertex OUTSIDE it (extending the tree without creating a cycle).\n\nWhy this is the correct greedy choice — the Cut Property:\n  A CUT is any partition of vertices into two sets S and V-S.\n  The CUT PROPERTY: the MINIMUM WEIGHT EDGE crossing any cut is always part of SOME MST.\n  Proof sketch: if the minimum crossing edge e is not in an MST T, adding e to T creates a cycle.\n  This cycle must cross the cut at least twice. Remove any other crossing edge in the cycle\n  (heavier than e) → we get a spanning tree with strictly lower total weight — contradicting T\n  being an MST. Therefore e MUST be in some MST.\n  Prim\'s always picks the minimum crossing edge for the cut {tree vertices, non-tree vertices} —\n  so by the cut property, every edge Prim\'s adds is in some MST → Prim\'s produces an MST.\n\nFull implementation (simplified, adjacency list + min-heap):\n  function prim(graph, start) {\n      const inMST = new Set();\n      const dist  = {};   // dist[v] = cheapest edge weight to connect v to the MST so far\n      const parent= {};\n      for (const v of Object.keys(graph)) dist[v] = Infinity;\n      dist[start] = 0;\n      const pq = new MinHeap();   // [weight, vertex]\n      pq.push([0, start]);\n      while (!pq.isEmpty()) {\n          const [w, u] = pq.pop();\n          if (inMST.has(u)) continue;\n          inMST.add(u);\n          for (const [v, weight] of graph[u]) {\n              if (!inMST.has(v) && weight < dist[v]) {\n                  dist[v] = weight;\n                  parent[v] = u;\n                  pq.push([weight, v]);\n              }\n          }\n      }\n      return parent;   // parent[v] = the MST edge connecting v to the tree\n  }\n\nTime: O((V+E) log V) with a binary min-heap\nKey difference from Dijkstra: dist[v] = cheapest SINGLE EDGE to v (not total path cost from source)',
    bullets: [
      '🌲 Prim\'s: start from any vertex; always add the cheapest edge connecting tree to non-tree',
      '🔑 Cut property: the minimum-weight edge crossing any cut is guaranteed to be in SOME MST',
      '🔄 Exchange argument: if min crossing edge e is not in MST T → swap e in → strictly lower total weight → contradiction',
      '⚡ Time: O((V+E) log V) with min-heap — same complexity as Dijkstra, same algorithmic structure',
    ],
    tip: 'Prim\'s and Dijkstra\'s look nearly identical in code — both use a min-heap priority queue and process vertices in minimum-first order. The key difference: Dijkstra stores the minimum TOTAL PATH COST from the source to each vertex; Prim\'s stores the minimum SINGLE EDGE WEIGHT from the growing MST to each unvisited vertex. This one-word difference in the stored quantity is the entire distinction between "shortest path tree" and "minimum spanning tree." Understanding this makes both algorithms easier to remember and harder to confuse in interviews.',
  },
  {
    type: 'theory',
    title: 'Classic Greedy #6: Kruskal\'s MST with Union-Find 🔗',
    text: 'Kruskal\'s algorithm builds the MST differently from Prim\'s: instead of growing from one vertex, it considers ALL edges globally and adds them in increasing weight order, SKIPPING any edge that would create a cycle.\n\nGreedy Strategy: sort all edges by weight ascending; process edges cheapest-first; add an edge to the MST only if it connects two DIFFERENT components (no cycle created). Stop when V-1 edges are added.\n\nWhy this works — same cut property:\n  The minimum-weight edge crossing any cut must be in some MST. Processing edges globally\n  from cheapest to most expensive, the first edge crossing any cut is the minimum-weight edge\n  for that cut — so it is always safe to add. Skipping cycle-creating edges is safe because\n  any cycle-creating edge is redundant (both endpoints are already connected).\n\nUnion-Find (Disjoint Set Union) — the key data structure:\n  Efficiently answers "are two vertices in the same component?" (find) and "merge two\n  components" (union) in nearly O(1) amortized time with path compression + union by rank.\n  function makeSet(n) { parent = Array.from({length:n},(_,i)=>i); rank = new Array(n).fill(0); }\n  function find(x) { if (parent[x]!==x) parent[x]=find(parent[x]); return parent[x]; }  // path compress\n  function union(x,y){ let rx=find(x),ry=find(y); if(rx===ry)return false;              // same component!\n    if(rank[rx]<rank[ry])     parent[rx]=ry;\n    else if(rank[rx]>rank[ry]) parent[ry]=rx;\n    else { parent[ry]=rx; rank[rx]++; } return true; }\n\nFull Kruskal\'s implementation:\n  function kruskal(n, edges) {    // edges = [[weight, u, v], ...]\n      makeSet(n);\n      edges.sort((a, b) => a[0] - b[0]);              // sort by weight ASCENDING\n      const mst = [];   let totalWeight = 0;\n      for (const [w, u, v] of edges) {\n          if (union(u, v)) {                            // adds edge only if it avoids a cycle\n              mst.push([u, v, w]);   totalWeight += w;\n              if (mst.length === n - 1) break;          // V-1 edges = MST complete\n          }\n      }\n      return { mst, totalWeight };\n  }\n\nTime: O(E log E) for sorting + O(E α(V)) for union-find ≈ O(E log E) overall\nWhen to prefer Kruskal\'s vs Prim\'s:\n  Kruskal\'s: sparse graphs (few edges) — sort E edges, process them\n  Prim\'s:    dense graphs (many edges) — grow one tree, heap tracks V vertices',
    bullets: [
      '🔗 Kruskal\'s: sort ALL edges by weight; add cheapest edge that does NOT create a cycle; stop at V-1 edges',
      '⚡ Union-Find: detects cycles in near-O(1) amortized time with path compression + union by rank',
      '📊 Kruskal\'s time: O(E log E) — sorting dominates; same cut property proof as Prim\'s',
      '🔀 Kruskal\'s → sparse graphs; Prim\'s → dense graphs; both produce the same MST',
    ],
    tip: 'Union-Find (Disjoint Set Union) is one of the most elegant data structures in computer science. With path compression (flatten the tree during find) and union by rank (keep trees shallow), it achieves nearly O(1) amortized time per operation — technically O(α(n)) where α is the inverse Ackermann function, which never exceeds 4 for any practical input size. This makes Kruskal\'s MST detection essentially free per edge. Union-Find also appears in network connectivity problems, image segmentation, and the "number of connected components" graph problem — worth mastering independently of Kruskal\'s.',
  },
  {
    type: 'theory',
    title: 'Classic Greedy #7: Job Scheduling — Maximize Profit 💼',
    text: 'Problem: Given N jobs, each with a DEADLINE and a PROFIT, and each taking exactly 1 unit of time, schedule jobs to maximize total profit. Each job must be completed by its deadline (in a 1..D time slot where D is the job\'s deadline).\n\nGreedy Strategy: process jobs in DECREASING PROFIT order; for each job, assign it to the LATEST AVAILABLE time slot at or before its deadline. If no slot is available before the deadline, skip the job.\n\nWhy decreasing profit is the greedy key:\n  We want to maximize total profit, so higher-profit jobs should always be preferred over\n  lower-profit jobs. Among equally-profitable orderings, it never hurts to process the highest-\n  profit job first and secure its time slot before lower-profit jobs compete for the same slots.\n\nFull implementation:\n  function jobScheduling(jobs) {\n      // Sort by profit DESCENDING — process most valuable jobs first\n      jobs.sort((a, b) => b.profit - a.profit);\n      const maxDeadline = Math.max(...jobs.map(j => j.deadline));\n      const slots = new Array(maxDeadline + 1).fill(false);   // slot[t]=true means t is occupied\n      const scheduled = [];   let totalProfit = 0;\n      for (const job of jobs) {\n          // Find latest available slot at or before deadline\n          for (let t = job.deadline; t >= 1; t--) {\n              if (!slots[t]) {\n                  slots[t] = true;\n                  scheduled.push(job);\n                  totalProfit += job.profit;\n                  break;\n              }\n          }\n      }\n      return { scheduled, totalProfit };\n  }\n\nWorked example: jobs=[(id:A,d:2,p:100),(id:B,d:1,p:19),(id:C,d:2,p:27),(id:D,d:1,p:25),(id:E,d:3,p:15)]\n  Sorted by profit: A(100), C(27), D(25), B(19), E(15)\n  A(d:2,p:100): slot 2 free → schedule A in slot 2\n  C(d:2,p:27):  slot 2 taken → slot 1 free → schedule C in slot 1\n  D(d:1,p:25):  slot 1 taken → no slot → SKIP D\n  B(d:1,p:19):  slot 1 taken → SKIP B\n  E(d:3,p:15):  slot 3 free → schedule E in slot 3\n  Result: A(100)+C(27)+E(15)=142 total profit, 3 jobs scheduled ✓\n\nTime: O(n log n) for sorting + O(n × D) for slot assignment\nOptimization: use Union-Find to find the next available slot in near-O(1) → O(n log n) overall',
    bullets: [
      '💼 Greedy: sort jobs by PROFIT descending; assign each to the LATEST available slot before its deadline',
      '🔑 Latest slot: filling the latest possible slot leaves EARLIER slots free for tighter-deadline jobs',
      '🏆 High-profit jobs are scheduled first; low-profit jobs fill remaining slots or are skipped',
      '⚡ With Union-Find slot tracking: O(n log n) overall — no O(n×D) inner loop needed',
    ],
    tip: 'The "latest available slot" rule (assigning to slot D, D-1, D-2, ... rather than slot 1, 2, 3...) is subtle but critical. Filling the earliest available slot would block jobs with tighter deadlines: a job with deadline=1 can ONLY go in slot 1, while a job with deadline=3 can go in slots 1, 2, or 3. By filling the latest possible slot for each job, we leave the most constrained (earliest deadline) slots open for jobs that have no alternative. This is an example of the "leave maximum flexibility" principle that appears across scheduling greedy algorithms.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'In Job Scheduling, jobs are sorted in __________ profit order so that the most valuable jobs are scheduled first and claim their time slots before less profitable jobs compete for the same deadline slots.',
    codeParts: ['// Job Scheduling sorts by __________ profit — most profitable jobs scheduled first:\n\njobs.sort((a, b) => b.profit - a.profit);    // sort __________ (b-a, not a-b)\n\n// Then for each job, find the LATEST available slot at or before its deadline:\nfor (const job of jobs) {\n    for (let t = job.deadline; t >= 1; t--) {    // check from deadline BACKWARDS\n        if (!slots[t]) {\n            slots[t] = true;\n            totalProfit += job.profit;\n            break;                               // assign to LATEST available slot\n        }\n    }\n}\n// Sorting __________ profit guarantees: when two jobs compete for the same slot,\n// the higher-value job always wins, maximizing total profit. ✓'],
    answer: 'decreasing',
    tiles: ['decreasing', 'increasing', 'random', 'deadline'],
  },
  {
    type: 'theory',
    title: 'Proving Greedy Correct — The Exchange Argument in Full 🔬',
    text: 'The Exchange Argument is the universal proof technique for greedy correctness. It follows a fixed four-step structure every time.\n\nFour-step Exchange Argument template:\n  STEP 1 — ASSUME an arbitrary optimal solution OPT.\n    "Let OPT be any optimal solution to the problem."\n  STEP 2 — IDENTIFY the first divergence from the greedy choice.\n    "Let G be the greedy choice at step k. Suppose OPT does NOT make choice G at step k,\n    but instead makes some other choice X."\n  STEP 3 — CONSTRUCT a modified solution by exchanging X for G.\n    "Modify OPT by replacing X with G (and making any necessary adjustments to maintain\n    validity). Call the result OPT\'."\n  STEP 4 — SHOW OPT\' is no worse than OPT.\n    "Show that OPT\'s total cost (or value) ≥ OPT\'s cost (for minimization: ≤).\n    Since OPT was optimal and OPT\' is no worse, OPT\' is also optimal.\n    OPT\' contains the greedy choice G → there exists an optimal solution containing G."\n\nApplied to Activity Selection (earliest finish first):\n  STEP 1: Let OPT be any maximum activity set.\n  STEP 2: Let G be the activity with earliest finish. Suppose OPT\'s first activity A ≠ G.\n  STEP 3: Replace A with G in OPT. G\'s finish ≤ A\'s finish, so all subsequent activities\n          remain valid (they start after A\'s finish, certainly after G\'s finish too).\n  STEP 4: |OPT\'| = |OPT| (same number of activities, G replaces A one-for-one). OPT was\n          maximum → OPT\' is maximum → greedy choice G is in a maximum solution. ✓\n\nApplied to Huffman Coding (merge smallest two frequencies):\n  STEP 1: Let OPT be an optimal Huffman tree.\n  STEP 2: Let x, y be the two nodes with lowest frequency. Suppose in OPT, the two deepest\n          leaves are a, b (not necessarily x,y).\n  STEP 3: Swap x with a and y with b in OPT to get OPT\'.\n  STEP 4: Frequency(x) ≤ Frequency(a) and x is now deeper → contribution of x changes by\n          (depth(a)-depth(x))×freq(x) ≤ 0 (non-positive change). Similarly for y vs b.\n          Total bits used by OPT\' ≤ OPT → OPT\' is optimal and has x,y as deepest nodes. ✓\n\nWhen the exchange argument fails (greedy is wrong):\n  If in STEP 4 you find that OPT\' can be strictly WORSE than OPT, the greedy choice is not\n  always safe — and this is itself a PROOF that greedy is incorrect on this problem type.',
    bullets: [
      '1️⃣ Assume: let OPT be any optimal solution',
      '2️⃣ Identify: find the first step where OPT diverges from the greedy choice G',
      '3️⃣ Exchange: modify OPT by swapping in G for whatever OPT chose instead',
      '4️⃣ Show: OPT-with-G is no worse than original OPT → greedy choice is always in some optimal solution ✓',
    ],
    tip: 'The exchange argument is most convincing when the swap in STEP 3 can be shown to be a STRICT improvement (not just "no worse"). For Activity Selection, replacing a later-finishing activity with an earlier-finishing one provably leaves strictly more (or equal) future flexibility — the argument is watertight. When the exchange is only "no worse" (not strictly better), you must be more careful: you need to argue that OPT\' has at least the same quality as OPT in ALL cases, not just typical cases. Both forms of the argument are valid; the strict-improvement form is just easier to write down convincingly.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'The Exchange Argument proves greedy correctness by showing that any optimal solution NOT containing the greedy choice can be __________ to include it — without making the solution any worse — so there always exists an optimal solution that includes the greedy choice.',
    codeParts: ['// Exchange Argument: any OPT not using greedy choice can be __________ to include it:\n\n// STEP 1: Let OPT be any optimal solution.\n// STEP 2: Suppose OPT does NOT include greedy choice G at some step (it uses X instead).\n// STEP 3: __________ X with G in OPT → call result OPT\'.\n// STEP 4: Show |cost(OPT\')| <= |cost(OPT)| (no worse after the ', ').\n//         → OPT\' is also optimal AND includes G → greedy choice property holds! ✓\n\n// Activity Selection exchange:\n//   G = earliest-finishing activity; X = some later-finishing activity in OPT\n//   Swap X → G: G finishes ≤ X, so all future activities remain valid. |OPT\'|=|OPT|. ✓\n\n// If in STEP 4 OPT\' is WORSE than OPT → the exchange FAILED → greedy is INCORRECT on this problem.'],
    answer: 'modified',
    tiles: ['modified', 'deleted', 'copied', 'sorted'],
  },
  {
    type: 'theory',
    title: 'When Greedy Fails — Counterexamples and What Goes Wrong ❌',
    text: 'Understanding when greedy fails is as important as knowing when it works. A single counterexample proves greedy is wrong.\n\nFAILURE 1 — Coin Change (non-canonical coin systems):\n  Problem: minimum coins to make amount A, coins can be reused.\n  Greedy: always take the largest coin ≤ remaining amount.\n  Fails on: coins=[1,3,4], amount=6\n    Greedy: take 4 (remaining 2) → take 1 (remaining 1) → take 1 (remaining 0): 3 coins\n    Optimal: take 3+3: 2 coins\n  Why: taking 4 forecloses the (3,3) combination. The locally largest coin blocks the global optimum.\n  Fix: Dynamic Programming (Coin Change DP from the DP lesson).\n\nFAILURE 2 — 0/1 Knapsack:\n  Greedy: sort by value/weight, take complete items greedily.\n  Fails on: capacity=7, items=[(w:4,v:5),(w:3,v:4),(w:3,v:4)]\n    Greedy v/w: 5/4=1.25, 4/3=1.33. Takes both w:3 items (4+4=8), capacity=6 used.\n    But taking w:4+w:3=7 items gives 5+4=9. GREEDY VALUE 8 < OPTIMAL 9.\n  Fix: Dynamic Programming (0/1 Knapsack DP).\n\nFAILURE 3 — Shortest Path with Negative Edge Weights:\n  Dijkstra\'s greedy finalization fails when edges can be negative.\n  Example: A→B(1), A→C(100), C→B(-200)\n  Dijkstra finalizes B at distance 1 (minimum first), then C at 100, then discovers path\n  A→C→B = 100+(-200)=-100, but B is already finalized at 1 — WRONG answer (-100 is correct).\n  Fix: Bellman-Ford DP (relaxes all edges V-1 times).\n\nFAILURE 4 — Travelling Salesman Problem (TSP):\n  Nearest-neighbor greedy heuristic (always visit the closest unvisited city) can produce\n  tours that are arbitrarily worse than optimal for certain city arrangements.\n  There is no known polynomial-time correct algorithm for TSP (it is NP-hard).\n  Fix: approximation algorithms or exponential-time exact algorithms.\n\nFAILURE 5 — Longest Path in a General Graph:\n  Greedy "always take the heaviest available edge" does not produce the longest simple path.\n  No efficient algorithm is known (also NP-hard for general graphs).\n\nThe pattern in every failure:\n  In each case, the greedy choice at step k NARROWS FUTURE OPTIONS in a way that prevents\n  reaching the global optimum — the greedy choice property does NOT hold.',
    bullets: [
      '❌ Coin Change fails: coins=[1,3,4], amount=6 → greedy gives 3 coins (4+1+1), optimal is 2 (3+3)',
      '❌ 0/1 Knapsack fails: indivisible items mean greedy v/w ratio can waste capacity vs. a smarter combination',
      '❌ Dijkstra fails with negatives: a "finalized" distance can be beaten by a path using a negative edge discovered later',
      '🔑 Common failure pattern: the greedy choice NARROWS future options in a way that prevents the global optimum',
    ],
    tip: 'The most reliable way to check if greedy fails on a new problem: try to construct a counterexample with a SMALL input (3-5 elements) where the greedy choice leads to a visibly sub-optimal answer. If you can find one counterexample in under 5 minutes, greedy is wrong and you need DP. If you cannot find a counterexample despite trying many small inputs, you have informal evidence greedy might work — then try to formalize the exchange argument. This trial-first approach is faster in practice than trying to prove or disprove the greedy choice property from scratch on a cold problem.',
  },
  {
    type: 'theory',
    title: 'Greedy Pattern Recognition — The Four Signals 🔍',
    text: 'Four signals indicate a problem is likely solvable with a greedy algorithm:\n\nSIGNAL 1 — SORTING IS THE KEY STEP:\n  Most greedy algorithms begin by sorting input in some order (earliest finish, highest value/weight,\n  lowest frequency, cheapest edge, highest profit). If the natural solution to a problem begins\n  "sort by X," greedy is likely applicable with X as the greedy key.\n  Examples: Activity Selection (sort by finish), Fractional Knapsack (sort by v/w), Kruskal\'s (sort by weight)\n\nSIGNAL 2 — "MINIMUM SPANNING" OR "OPTIMAL PREFIX-FREE" STRUCTURE:\n  Problems asking for minimum-weight structures connecting all nodes (MST problems) or optimal\n  variable-length encodings (compression) typically admit greedy solutions exploiting the cut\n  property or frequency-ordering argument.\n\nSIGNAL 3 — GREEDY CHOICE LEAVES MAXIMUM FLEXIBILITY:\n  When the greedy choice at each step can be shown to "leave the most options open" for future\n  steps (Activity Selection: earliest finish; Job Scheduling: fill latest available slot),\n  the exchange argument is usually easy to construct.\n\nSIGNAL 4 — SINGLE PASS WITH A PRIORITY QUEUE:\n  Many greedy algorithms process elements once in some order (possibly maintained by a heap)\n  without ever revisiting earlier decisions. A single-pass algorithm where each element is\n  processed in priority order is a strong indicator of a greedy structure.\n\nThe DP-first vs Greedy-first decision:\n  When you see an optimization problem (min, max, count ways), ask:\n  "Is there a single obvious ordering/criterion that always produces the optimal choice?"\n    YES, and I can sketch an exchange argument: → try Greedy\n    NO, or greedy clearly fails on a small counterexample: → use DP\n\nCommon greedy keys (what to sort by) for common problem types:\n  • Maximize count (scheduling): sort by FINISH TIME (earliest first)\n  • Maximize profit (deadlines):  sort by PROFIT (highest first)\n  • Maximize value (fractional):  sort by VALUE/WEIGHT (highest first)\n  • Minimize cost (MST):          sort by EDGE WEIGHT (lowest first) — Kruskal\'s\n  • Minimize bits (compression):  sort by FREQUENCY (lowest first) — Huffman',
    bullets: [
      '1️⃣ Signal 1 - Sorting is the key step: the algorithm naturally begins "sort by X" → greedy with X as key',
      '2️⃣ Signal 2 - Spanning/prefix-free structure: MST and compression problems → cut property or frequency ordering',
      '3️⃣ Signal 3 - Maximum flexibility: greedy choice leaves the most options open for future steps',
      '4️⃣ Signal 4 - Single-pass with priority queue: process each element once in sorted/heap order → greedy structure',
    ],
    tip: 'Building a mental table of "problem type → greedy key → justification" is one of the most efficient interview preparation strategies for greedy algorithms: scheduling/maximize count → earliest finish; scheduling/maximize profit with deadlines → decreasing profit; resource allocation/maximize value → value-per-weight; graph connectivity/minimum cost → cheapest edge (Kruskal) or cheapest extension (Prim); compression → merge lowest frequency. Knowing both the key AND its justification (why that ordering is the greedy choice) lets you apply these algorithms quickly and explain them convincingly.',
  },
  {
    type: 'theory',
    title: 'Greedy Algorithms and Matroids — The Theoretical Foundation 📐',
    text: 'A MATROID is a mathematical structure that precisely characterizes which problems are solvable with a greedy algorithm. While the full theory is advanced, understanding the intuition explains WHY some problems admit greedy solutions and others do not.\n\nA matroid is a pair (S, I) where:\n  S = a finite ground set (e.g., all jobs, all edges)\n  I = a family of "independent" subsets of S satisfying:\n    1. The empty set is independent.\n    2. Every subset of an independent set is independent (hereditary property).\n    3. If A and B are independent and |A| < |B|, then some element of B can be added to A\n       while keeping it independent (exchange/augmentation property).\n\nThe GREEDY THEOREM FOR MATROIDS:\n  For a matroid (S, I) where each element has a weight, the greedy algorithm that always\n  adds the maximum-weight element that maintains independence produces the maximum-weight\n  independent set. This is a THEOREM — provably correct for any matroid.\n\nMatroid examples:\n  GRAPHIC MATROID: S = edges of a graph; I = sets of edges forming no cycle (forests).\n  The exchange property holds → greedy on edge weights → Kruskal\'s MST is correct.\n\n  PARTITION MATROID: S = jobs; I = sets of jobs where at most one job per deadline.\n  The exchange property holds → greedy on profits → Job Scheduling is correct.\n\n  UNIFORM MATROID: S = all items; I = all subsets of size ≤ k.\n  Greedy: take the k most valuable items → trivially correct.\n\nWhy Coin Change and 0/1 Knapsack are NOT matroids:\n  The "independent" sets (sets of coins that sum ≤ amount, sets of items fitting in knapsack)\n  do NOT satisfy the exchange property in general — which is exactly why greedy fails there,\n  and which is the deep theoretical reason DP is needed instead.\n\nPractical takeaway:\n  You do not need to verify matroid structure formally to use greedy in practice — the exchange\n  argument serves the same purpose. But knowing that matroid = greedy works is the most\n  concise theoretical summary of the entire paradigm.',
    bullets: [
      '📐 Matroid: a mathematical structure (ground set + independent subsets) that precisely characterizes greedy-solvable problems',
      '🏆 Greedy theorem: for any matroid with weighted elements, the greedy algorithm produces the maximum-weight independent set',
      '🌲 Graphic matroid: edges of a graph, independent = no cycles → Kruskal\'s MST is the greedy matroid algorithm',
      '🔑 Coin Change and 0/1 Knapsack are NOT matroids → greedy provably fails → DP is needed',
    ],
    tip: 'The matroid connection is the theoretical reason that "sorting + greedy scan" is so pervasive in algorithm design — it works on ANY matroid, and a surprisingly large number of practical problems have matroid structure. Graphic matroids give MST algorithms; partition matroids give scheduling algorithms; transversal matroids give matching algorithms. When you see a new optimization problem and can verify (formally or informally) that the feasible sets form a matroid, you have a proof that greedy works — without constructing an exchange argument from scratch.',
  },
  {
    type: 'theory',
    title: 'Real-World Applications of Greedy Algorithms 🌍',
    text: 'Greedy algorithms are not just textbook exercises — they power critical real-world systems.\n\nDATA COMPRESSION (Huffman Coding):\n  JPEG, PNG, MP3, ZIP, gzip, bzip2, DEFLATE — all use Huffman coding (or variants) as a\n  compression stage. Every image you view on the web, every audio file you stream, and every\n  archive you download uses a greedy algorithm to minimize size.\n\nNETWORK ROUTING (Dijkstra, Bellman-Ford):\n  Internet routers use shortest-path algorithms to route packets efficiently. OSPF (Open\n  Shortest Path First) uses Dijkstra\'s algorithm on the network topology. BGP uses greedy-\n  like path selection heuristics. GPS navigation apps (Google Maps, Apple Maps, Waze) run\n  Dijkstra variants (often A*, a heuristic enhancement) to find routes in milliseconds.\n\nNETWORK INFRASTRUCTURE (MST Algorithms):\n  Prim\'s and Kruskal\'s algorithms are used to design minimum-cost network cabling, power\n  grid layouts, and pipeline networks — laying physical cable or pipe between N locations\n  with minimum total length while ensuring all locations are connected.\n\nTASK SCHEDULING (OS Schedulers):\n  Operating system CPU schedulers use greedy variants: Shortest Job First (SJF) minimizes\n  average waiting time greedily; Earliest Deadline First (EDF) maximizes timely completions\n  greedily. Both are optimal greedy algorithms under their respective metrics.\n\nWIRELESS NETWORKS AND CHANNEL ALLOCATION:\n  Fractional Knapsack variants allocate wireless bandwidth among competing users.\n  Activity Selection variants schedule wireless transmission slots to maximize throughput.\n\nCOMPILER OPTIMIZATION (Register Allocation):\n  Greedy graph-coloring algorithms allocate CPU registers to variables in compiler optimization\n  passes. The "graph coloring" formulation assigns variables to registers (colors) greedily\n  to minimize costly memory spills.\n\nFINANCE (Portfolio Optimization Heuristics):\n  Fractional Knapsack models capital allocation under budget constraints.\n  Greedy scheduling models project portfolio selection under resource limits.\n  While true portfolio optimization requires DP or quadratic programming, greedy heuristics\n  provide fast, near-optimal solutions for real-time trading systems.',
    bullets: [
      '🗜️ Huffman Coding: every JPEG, PNG, MP3, ZIP file uses a greedy prefix-free code to minimize size',
      '🗺️ Dijkstra / A*: GPS navigation (Google Maps, Waze) runs greedy shortest-path in milliseconds for every route',
      '🌲 MST algorithms: design minimum-cost physical networks (fiber cables, power grids, pipelines)',
      '⚙️ OS schedulers: Shortest Job First and Earliest Deadline First are provably optimal greedy scheduling algorithms',
    ],
    tip: 'The A* algorithm used in Google Maps, game AI pathfinding, and robotics motion planning is a direct enhancement of Dijkstra\'s greedy shortest-path algorithm: instead of always expanding the vertex with minimum cost-so-far (Dijkstra), A* expands the vertex with minimum (cost-so-far + heuristic estimate of remaining cost). The heuristic (often straight-line distance for maps) guides the greedy expansion toward the goal more efficiently, making A* dramatically faster on large graphs where the goal direction is known. Recognizing A* as "Dijkstra with a directional heuristic" makes it immediately understandable from greedy principles.',
  },
  {
    type: 'complete',
    title: 'Lesson Complete! 🎉',
    text: 'Excellent — you\'ve mastered Greedy Algorithms at full depth!\n\n✅ What is a greedy algorithm: at each step, make the locally optimal (greedy) choice and commit to it forever; correct when two properties hold\n✅ Greedy choice property: there ALWAYS EXISTS an optimal solution containing the greedy choice; committing to it never forecloses the global optimum\n✅ Optimal substructure: shared with DP; the overall optimal answer includes optimal sub-answers\n✅ choice: the key word in "greedy choice property" — the locally optimal CHOICE must always be safe to commit to\n✅ Greedy vs DP: DP explores ALL choices, correct for any optimal-substructure problem; greedy commits to ONE choice, faster but only correct when greedy choice property holds\n✅ Fractional Knapsack works (items divisible — any remaining capacity is perfectly fillable); 0/1 Knapsack fails (indivisible items — greedy choice can waste capacity)\n✅ Activity Selection: sort by FINISH time; always pick earliest-finishing compatible activity; O(n log n); exchange argument proves correctness\n✅ finish: the sort key for Activity Selection — earliest finish leaves maximum future flexibility\n✅ Fractional Knapsack: sort by VALUE/WEIGHT ratio descending; take fractions of highest-density items; O(n log n)\n✅ Huffman Coding: merge two LOWEST-frequency nodes repeatedly; least frequent → deepest → longest code; powers JPEG, PNG, MP3, ZIP\n✅ lowest: the merge key for Huffman — merging smallest frequencies first ensures least frequent characters end up deepest\n✅ Dijkstra\'s: always finalize the minimum-distance unvisited vertex; requires NON-NEGATIVE edge weights; O((V+E) log V)\n✅ non-negative: the edge weight requirement for Dijkstra — negative edges break the greedy finalization guarantee\n✅ Prim\'s MST: grow from any vertex; always add cheapest edge from tree to non-tree; cut property proves correctness; O((V+E) log V)\n✅ Kruskal\'s MST: sort ALL edges by weight; add cheapest non-cycle edge; Union-Find detects cycles in near-O(1); O(E log E)\n✅ Job Scheduling: sort by DECREASING profit; assign to latest available slot; O(n log n); Union-Find optimization possible\n✅ decreasing: the profit sort direction for Job Scheduling — most profitable jobs claim slots first\n✅ Exchange Argument: 4 steps — assume OPT; find divergence from greedy choice G; swap G in; show result is no worse; → G is always in some optimal solution\n✅ modified: what the exchange argument does to OPT — modifies it to include the greedy choice without making it worse\n✅ When greedy fails: Coin Change (coins=[1,3,4]), 0/1 Knapsack, negative-edge shortest paths, TSP — greedy choice narrows future options, blocking the global optimum\n✅ Four greedy signals: sorting is the key step; MST/prefix-free structure; choice leaves maximum flexibility; single-pass with priority queue\n✅ Matroid theory: greedy works ↔ problem has matroid structure; graphic matroid → Kruskal\'s; NOT a matroid → DP needed\n✅ Real-world: Huffman (every compressed file), Dijkstra/A* (GPS navigation), MST (network/power grid design), OS schedulers (SJF, EDF), compiler register allocation',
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

export default function AlgoGreedyAlgorithmsLessonPage() {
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
