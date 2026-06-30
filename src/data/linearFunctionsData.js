export const LESSONS_LIST = [
  { id: 1,  title: 'What Is a Function?',           xp: 50,  locked: false },
  { id: 2,  title: 'Domain and Range',               xp: 60,  locked: false },
  { id: 3,  title: 'Input-Output Tables',            xp: 65,  locked: false },
  { id: 4,  title: 'Ordered Pairs and Graphs',       xp: 70,  locked: false },
  { id: 5,  title: 'Rate of Change',                 xp: 75,  locked: false },
  { id: 6,  title: 'Understanding Slope',            xp: 85,  locked: false },
  { id: 7,  title: 'Slope from Two Points',          xp: 90,  locked: false },
  { id: 8,  title: 'Direct Variation',               xp: 95,  locked: false },
  { id: 9,  title: 'Slope-Intercept Form',           xp: 100, locked: false },
  { id: 10, title: 'Point-Slope Form',               xp: 110, locked: false },
  { id: 11, title: 'Standard Form',                  xp: 110, locked: false },
  { id: 12, title: 'Parallel & Perpendicular Lines', xp: 125, locked: false },
  { id: 13, title: 'Writing Linear Equations',       xp: 130, locked: false },
  { id: 14, title: 'Interpreting Linear Models',     xp: 140, locked: false },
  { id: 15, title: 'Final Challenge Quiz',           xp: 200, locked: false },
];

export const LESSON_EXAMPLES = {
  1: [
    {
      title: 'Is This Set of Pairs a Function?',
      difficulty: 'Basic',
      steps: [
        { label: 'State the definition', content: 'We have the set: {(1, 4), (2, 6), (3, 8), (4, 10)}. A relation is a FUNCTION if every input (x-value) maps to exactly ONE output (y-value). No x-value can appear twice with two different y-values.' },
        { label: 'List every x-value (input)', content: 'Extract all x-values from the ordered pairs:\n  • (1, 4) → x = 1\n  • (2, 6) → x = 2\n  • (3, 8) → x = 3\n  • (4, 10) → x = 4\nList them in order: 1, 2, 3, 4. Look for any duplicates.' },
        { label: 'Check for repeated x-values', content: 'Scan the x-list: 1, 2, 3, 4 - each number appears exactly ONCE. No x-value is repeated, so every input has at most one output:\n  x=1 maps to only y=4\n  x=2 maps to only y=6\n  x=3 maps to only y=8\n  x=4 maps to only y=10' },
        { label: 'State the conclusion', content: 'Since every x-value is unique, every input has exactly one output. This IS a function ✓.\nIn function notation: f(1)=4, f(2)=6, f(3)=8, f(4)=10.\nAlso note: it is perfectly fine for two different inputs to share the same output - what is NOT allowed is one input giving two different outputs.' },
      ]
    },
    {
      title: 'Spotting When a Relation Fails the Function Test',
      difficulty: 'Intermediate',
      steps: [
        { label: 'Write out every ordered pair', content: 'Determine if {(2, 5), (3, 7), (2, 9), (5, 11)} is a function.\n  Pair 1: (2, 5)\n  Pair 2: (3, 7)\n  Pair 3: (2, 9)\n  Pair 4: (5, 11)\nWork through each pair systematically.' },
        { label: 'List and scan all x-values', content: 'Extract the x-value from each pair:\n  Pair 1 → x = 2\n  Pair 2 → x = 3\n  Pair 3 → x = 2  ← Duplicate!\n  Pair 4 → x = 5\nx = 2 appears in BOTH Pair 1 and Pair 3.' },
        { label: 'Identify the conflict', content: 'x = 2 produces two DIFFERENT outputs:\n  • Pair 1: (2, 5) - input 2 gives output 5\n  • Pair 3: (2, 9) - input 2 gives output 9\nOne input (x=2) has TWO different outputs (5 and 9). This violates the function definition.' },
        { label: 'Apply the vertical line test', content: 'Graph these 4 points on a coordinate plane. Draw a vertical line at x = 2. It passes through BOTH (2, 5) and (2, 9) at the same time. When a vertical line touches two or more points on a graph, the relation is NOT a function.' },
        { label: 'Conclusion and fix', content: 'This is NOT a function because x = 2 maps to both 5 and 9.\nTo fix it: remove either (2, 5) OR (2, 9) - keeping one pair per x-value makes it a function.\nFinal answer: NOT a function ✗' },
      ]
    },
    {
      title: 'Evaluating f(x) and Solving for x',
      difficulty: 'Advanced',
      steps: [
        { label: 'Understand the function rule', content: 'Given f(x) = 5x − 3. This means: multiply the input by 5, then subtract 3.\nWe will: (a) evaluate f at three inputs, then (b) solve for x when the output equals 17.' },
        { label: 'Find f(0)', content: 'Replace every x with 0:\n  f(0) = 5(0) − 3\n       = 0 − 3\n       = −3\nWhen input = 0, output = −3. This is also the y-intercept of the line y = 5x − 3.' },
        { label: 'Find f(4) and f(−2)', content: 'f(4): replace x with 4:\n  f(4) = 5(4) − 3 = 20 − 3 = 17\n\nf(−2): replace x with −2:\n  f(−2) = 5(−2) − 3 = −10 − 3 = −13\nCareful: 5 × (−2) = −10, not +10.' },
        { label: 'Solve for x when f(x) = 17', content: 'Set the function equal to 17:\n  5x − 3 = 17\nAdd 3 to both sides:\n  5x − 3 + 3 = 17 + 3\n  5x = 20\nDivide both sides by 5:\n  x = 20 ÷ 5 = 4' },
        { label: 'Verify the solution', content: 'Check: f(4) = 5(4) − 3 = 20 − 3 = 17 ✓\nThis matches what we found in the previous step - x = 4 is confirmed.\nSummary: f(0)=−3, f(4)=17, f(−2)=−13, and f(x)=17 when x=4.' },
      ]
    },
  ],
  2: [
    {
      title: 'Finding Domain and Range from Ordered Pairs',
      difficulty: 'Basic',
      steps: [
        { label: 'State the definitions', content: 'Given: {(2, 5), (4, 10), (6, 15), (8, 20)}.\n  DOMAIN = all x-values (inputs) - the first number of every pair\n  RANGE = all y-values (outputs) - the second number of every pair\nList them separately.' },
        { label: 'Extract the domain', content: 'Read the first coordinate from each pair:\n  (2, 5) → x = 2\n  (4, 10) → x = 4\n  (6, 15) → x = 6\n  (8, 20) → x = 8\nDomain = {2, 4, 6, 8}  (written in ascending order inside curly braces)' },
        { label: 'Extract the range', content: 'Read the second coordinate from each pair:\n  (2, 5) → y = 5\n  (4, 10) → y = 10\n  (6, 15) → y = 15\n  (8, 20) → y = 20\nRange = {5, 10, 15, 20}' },
        { label: 'Verify it is a function and find the rule', content: 'Check x-values for duplicates: 2, 4, 6, 8 - all unique ✓ → this is a function.\nLook for a pattern: y/x = 5/2 = 2.5, 10/4 = 2.5, 15/6 = 2.5, 20/8 = 2.5\nConstant ratio → rule is y = 2.5x\nDomain = {2,4,6,8}   Range = {5,10,15,20}' },
      ]
    },
    {
      title: 'Finding the Range Given a Domain',
      difficulty: 'Intermediate',
      steps: [
        { label: 'State the problem', content: 'Given f(x) = 3x − 1 with domain {0, 1, 2, 3, 4}.\nFind the range by substituting each domain value into the function.' },
        { label: 'Compute f(0) and f(1)', content: 'f(0) = 3(0) − 1 = 0 − 1 = −1  → output: −1\nf(1) = 3(1) − 1 = 3 − 1 = 2    → output: 2' },
        { label: 'Compute f(2), f(3), and f(4)', content: 'f(2) = 3(2) − 1 = 6 − 1 = 5    → output: 5\nf(3) = 3(3) − 1 = 9 − 1 = 8    → output: 8\nf(4) = 3(4) − 1 = 12 − 1 = 11  → output: 11' },
        { label: 'Build the complete table and state range', content: 'Complete input-output table:\n  x=0 → f(x)=−1\n  x=1 → f(x)= 2\n  x=2 → f(x)= 5\n  x=3 → f(x)= 8\n  x=4 → f(x)=11\nOutputs increase by 3 each step (that is the slope m=3).\nRange = {−1, 2, 5, 8, 11}' },
      ]
    },
    {
      title: 'Restricted Domain in a Real-World Context',
      difficulty: 'Advanced',
      steps: [
        { label: 'State the problem', content: 'A parking lot charges $3.50 per hour. C(h) = 3.50h, where h = hours parked. The lot is open a maximum of 12 hours per day. Find a reasonable domain and range.' },
        { label: 'Determine the domain', content: 'Ask: what values can h realistically take?\n  • Cannot park negative hours → h ≥ 0\n  • Lot closes after 12 hours → h ≤ 12\n  • Hours can be fractional (e.g., 2.5 hrs) → continuous values\nDomain = 0 ≤ h ≤ 12  (written as [0, 12] in interval notation)' },
        { label: 'Calculate the range boundaries', content: 'Substitute domain endpoints into C(h) = 3.50h:\n  Minimum: C(0) = 3.50(0) = $0.00  (no charge for zero hours)\n  Maximum: C(12) = 3.50(12) = $42.00\nSample values: C(1)=$3.50, C(4)=$14.00, C(8)=$28.00' },
        { label: 'State the range and interpret', content: 'Range = 0 ≤ C ≤ 42  (written as [0, 42])\nInterpretation:\n  Domain [0, 12]: all possible parking durations (hours)\n  Range [0, 42]: all possible total costs (dollars)\nKey rule: real-world domains are always restricted by context. Always ask: minimum input? Maximum input? Can inputs be fractional?' },
      ]
    },
  ],
  3: [
    {
      title: 'Complete an Input-Output Table for y = 3x − 2',
      difficulty: 'Basic',
      steps: [
        { label: 'Set up the table', content: 'Complete a table for y = 3x − 2 using x = −2, −1, 0, 1, 2.\nFor each x-value, substitute into the rule and compute y. Show every multiplication and subtraction step.' },
        { label: 'Compute outputs for x = −2 and x = −1', content: 'x = −2:  y = 3(−2) − 2 = −6 − 2 = −8   → pair (−2, −8)\nx = −1:  y = 3(−1) − 2 = −3 − 2 = −5   → pair (−1, −5)\nNote: 3 × (−2) = −6, not +6. Multiplying by a negative gives a negative product.' },
        { label: 'Compute outputs for x = 0, 1, 2', content: 'x = 0:   y = 3(0) − 2 =  0 − 2 = −2   → pair (0, −2)\nx = 1:   y = 3(1) − 2 =  3 − 2 =  1   → pair (1,  1)\nx = 2:   y = 3(2) − 2 =  6 − 2 =  4   → pair (2,  4)' },
        { label: 'Write the completed table and identify the pattern', content: 'Completed table:\n  x = −2 → y = −8\n  x = −1 → y = −5\n  x =  0 → y = −2\n  x =  1 → y =  1\n  x =  2 → y =  4\nPattern: each time x increases by 1, y increases by 3. That constant increase IS the slope (m = 3). The y-intercept is −2 (value when x=0).' },
      ]
    },
    {
      title: 'Finding the Equation Rule from a Table',
      difficulty: 'Intermediate',
      steps: [
        { label: 'Read the table', content: 'Given table:\n  x: 1,  2,  3,  4\n  y: 7, 11, 15, 19\nGoal: find the linear equation y = mx + b that fits every row.' },
        { label: 'Find the slope (rate of change)', content: 'Find how y changes each time x increases by 1:\n  x=1 to x=2: y goes 7 → 11 → change = 11 − 7 = +4\n  x=2 to x=3: y goes 11 → 15 → change = 15 − 11 = +4\n  x=3 to x=4: y goes 15 → 19 → change = 19 − 15 = +4\nConstant change of +4 every step → slope m = 4.' },
        { label: 'Find the y-intercept (b)', content: 'Use y = 4x + b and plug in one known point. Use (1, 7):\n  7 = 4(1) + b\n  7 = 4 + b\n  7 − 4 = b\n  b = 3' },
        { label: 'Write the equation and verify', content: 'Equation: y = 4x + 3\n\nVerify with row (3, 15): y = 4(3) + 3 = 12 + 3 = 15 ✓\nVerify with row (4, 19): y = 4(4) + 3 = 16 + 3 = 19 ✓\n\nExtend the table: x=5 → y = 4(5)+3 = 23, x=0 → y = 3 (the y-intercept).' },
      ]
    },
    {
      title: 'From a Word Problem to a Table and Equation',
      difficulty: 'Advanced',
      steps: [
        { label: 'State the problem', content: 'A phone plan charges a flat monthly fee plus a per-text rate. 10 texts costs $7.50. 50 texts costs $11.50. Build an input-output table and find the equation.' },
        { label: 'Set up variables and find slope', content: 'Let x = texts sent, y = monthly cost ($).\nTwo data points: (10, 7.50) and (50, 11.50).\nSlope m = (11.50 − 7.50) / (50 − 10) = 4.00 / 40 = 0.10\nThe per-text charge is $0.10 per text.' },
        { label: 'Find the flat fee (y-intercept)', content: 'Use y = 0.10x + b with point (10, 7.50):\n  7.50 = 0.10(10) + b\n  7.50 = 1.00 + b\n  b = 7.50 − 1.00\n  b = 6.50\nThe flat monthly fee is $6.50.' },
        { label: 'Write the equation and build the table', content: 'Equation: y = 0.10x + 6.50\n\nInput-output table:\n  x =  0 texts → y = 0.10(0) + 6.50  = $6.50\n  x = 10 texts → y = 0.10(10) + 6.50 = $7.50 ✓\n  x = 25 texts → y = 0.10(25) + 6.50 = $9.00\n  x = 50 texts → y = 0.10(50) + 6.50 = $11.50 ✓\nBoth original data points check out.' },
      ]
    },
  ],
  4: [
    {
      title: 'Plot and Identify Points on a Coordinate Plane',
      difficulty: 'Basic',
      steps: [
        { label: 'Understand how coordinates work', content: 'An ordered pair (x, y) tells you exactly where to place a point. The x-value tells you how far to move HORIZONTALLY from the origin (right if positive, left if negative). The y-value tells you how far to move VERTICALLY (up if positive, down if negative). Always move x first, then y.' },
        { label: 'Plot point A(3, 5) and point B(−2, 4)', content: 'Point A(3, 5): Start at origin. Move RIGHT 3 units → reach x=3. Move UP 5 units → land at (3, 5). Place dot here.\nPoint B(−2, 4): Start at origin. Move LEFT 2 units → reach x=−2. Move UP 4 units → land at (−2, 4). Place dot here.' },
        { label: 'Plot point C(0, −3) and point D(−4, −2)', content: 'Point C(0, −3): x=0 means stay on the y-axis. Move DOWN 3 units → land at (0, −3). This point is ON the y-axis.\nPoint D(−4, −2): Move LEFT 4 units, then DOWN 2 units → land at (−4, −2).' },
        { label: 'Identify which quadrant or axis each point is in', content: 'The coordinate plane is divided into 4 quadrants:\n  Quadrant I  (+, +): A(3, 5) ✓  both positive\n  Quadrant II (−, +): B(−2, 4) ✓  x negative, y positive\n  Quadrant III(−, −): D(−4, −2) ✓  both negative\n  On y-axis: C(0, −3) - zero x-value = on y-axis, not in a quadrant\nMemory tip: quadrants go counter-clockwise starting top-right.' },
      ]
    },
    {
      title: 'Test Whether Points Lie on a Given Line',
      difficulty: 'Intermediate',
      steps: [
        { label: 'State the equation and list the points to test', content: 'Line: y = 2x − 1. Test each of these four points:\n  A(3, 5)\n  B(0, −1)\n  C(2, 4)\n  D(−1, −3)\nMethod: substitute the x-value into the equation and compute y. If the computed y equals the given y, the point IS on the line.' },
        { label: 'Test A(3, 5) and B(0, −1)', content: 'Point A(3, 5): substitute x = 3:\n  y = 2(3) − 1 = 6 − 1 = 5   Computed y = 5, given y = 5 ✓ ON the line\n\nPoint B(0, −1): substitute x = 0:\n  y = 2(0) − 1 = 0 − 1 = −1   Computed y = −1, given y = −1 ✓ ON the line' },
        { label: 'Test C(2, 4) and D(−1, −3)', content: 'Point C(2, 4): substitute x = 2:\n  y = 2(2) − 1 = 4 − 1 = 3   Computed y = 3, but given y = 4 ✗ NOT on the line\n  (The actual point on the line when x = 2 is (2, 3), not (2, 4))\n\nPoint D(−1, −3): substitute x = −1:\n  y = 2(−1) − 1 = −2 − 1 = −3   Computed y = −3, given y = −3 ✓ ON the line' },
        { label: 'Summarize results', content: 'Results for y = 2x − 1:\n  A(3, 5)  → 2(3)−1 = 5  ✓ on the line\n  B(0, −1) → 2(0)−1 = −1 ✓ on the line\n  C(2, 4)  → 2(2)−1 = 3 ✗ NOT on the line (point is 1 unit too high)\n  D(−1,−3) → 2(−1)−1 = −3 ✓ on the line\nA, B, D lie on y = 2x − 1. C does not. Substitution is the only reliable test.' },
      ]
    },
    {
      title: 'Graph a Line Using x- and y-Intercepts',
      difficulty: 'Advanced',
      steps: [
        { label: 'State the method', content: 'Graph the equation 3x + 2y = 12 by finding where it crosses each axis.\n  x-intercept: the point where y = 0 (where the line crosses the x-axis)\n  y-intercept: the point where x = 0 (where the line crosses the y-axis)\nTwo points define a unique line - the two intercepts are often the easiest points to find.' },
        { label: 'Find the x-intercept (set y = 0)', content: 'Substitute y = 0 into 3x + 2y = 12:\n  3x + 2(0) = 12\n  3x + 0 = 12\n  3x = 12\n  x = 12 ÷ 3 = 4\nx-intercept = (4, 0). This is the point where the line touches the x-axis.' },
        { label: 'Find the y-intercept (set x = 0)', content: 'Substitute x = 0 into 3x + 2y = 12:\n  3(0) + 2y = 12\n  0 + 2y = 12\n  2y = 12\n  y = 12 ÷ 2 = 6\ny-intercept = (0, 6). This is the point where the line touches the y-axis.' },
        { label: 'Find a third point to verify', content: 'Substitute x = 2:\n  3(2) + 2y = 12\n  6 + 2y = 12\n  2y = 6\n  y = 3   → check point (2, 3)\nPlot (4, 0), (0, 6), and (2, 3). All three should line up perfectly. If they do, draw the line extending past all points with arrows on both ends.' },
      ]
    },
  ],
  5: [
    {
      title: 'Calculate Rate of Change from a Table',
      difficulty: 'Basic',
      steps: [
        { label: 'Read the table and set up the formula', content: 'A car trip table:\n  Time (hrs): 1, 2, 3, 4\n  Distance (mi): 55, 110, 165, 220\nRate of change = (change in output) ÷ (change in input) = Δy / Δx\nThe Δ symbol (delta) means "change in." Always check every interval in the table.' },
        { label: 'Calculate the rate from row 1 to row 2', content: 'From t = 1 hr to t = 2 hrs:\n  Δdistance = 110 − 55 = 55 miles\n  Δtime    = 2 − 1  = 1 hour\n  Rate = 55 miles ÷ 1 hour = 55 miles per hour\nUnits: always write output-units per input-unit (miles per hour, not just "55").' },
        { label: 'Verify with rows 2→3 and rows 3→4', content: 'From t = 2 to t = 3:\n  Δdistance = 165 − 110 = 55 mi,  Δtime = 1 hr → Rate = 55 mph ✓\n\nFrom t = 3 to t = 4:\n  Δdistance = 220 − 165 = 55 mi,  Δtime = 1 hr → Rate = 55 mph ✓\n\nAll intervals give the same rate - this confirms the relationship is LINEAR.' },
        { label: 'State the conclusion', content: 'The rate of change is a CONSTANT 55 miles per hour for every hour.\nThis means: y = 55x (or Distance = 55 × Time).\nKey principle: a CONSTANT rate of change is the defining feature of a LINEAR function. If the rate were different for each interval, the function would NOT be linear.' },
      ]
    },
    {
      title: 'Rate of Change from Two Points on a Graph',
      difficulty: 'Intermediate',
      steps: [
        { label: 'Identify two precise points on the graph', content: 'A line passes through the graph. Pick two points where the line crosses exact grid intersections (easy to read):\n  Point 1: (0, 2)\n  Point 2: (4, 10)\nAvoid picking points between grid lines - rounding causes errors in your rate calculation.' },
        { label: 'Label coordinates and write the formula', content: 'Label: (x₁, y₁) = (0, 2) and (x₂, y₂) = (4, 10)\nFormula: Rate of change = (y₂ − y₁) / (x₂ − x₁)\nThis is the same as the slope formula - rate of change and slope mean the same thing for a linear function.' },
        { label: 'Substitute and compute', content: 'Rate = (y₂ − y₁) / (x₂ − x₁)\n     = (10 − 2) / (4 − 0)\n     = 8 / 4\n     = 2\nThe rate of change is 2 units of y per 1 unit of x.' },
        { label: 'Interpret in context', content: 'If x = hours and y = gallons of water filling a tank:\n  Rate of change = 2 gallons per hour\n  Interpretation: the tank fills at 2 gallons every hour.\nSign matters: positive rate (2 > 0) → y is INCREASING as x increases.\nIf the rate were −2, the tank would be draining at 2 gallons per hour.' },
      ]
    },
    {
      title: 'Compare Rates of Change from Different Representations',
      difficulty: 'Advanced',
      steps: [
        { label: 'State both scenarios', content: 'Job A: equation - earns y = 8x dollars for x hours (stated directly).\nJob B: table -\n  Hours: 2, 4, 6\n  Earnings ($): 18, 36, 54\nQuestion: which job pays better per hour? Find the rate of change for each.' },
        { label: 'Rate of change for Job A (from equation)', content: 'Job A: y = 8x. This is in slope-intercept form y = mx + b with m = 8.\nRate of change = slope = 8.\nJob A pays $8 per hour.' },
        { label: 'Rate of change for Job B (from table)', content: 'Job B table - check every interval:\n  Hours 2→4: Δearnings = 36 − 18 = 18,  Δhours = 4 − 2 = 2 → Rate = 18/2 = $9/hr\n  Hours 4→6: Δearnings = 54 − 36 = 18,  Δhours = 6 − 4 = 2 → Rate = 18/2 = $9/hr\nConstant rate → linear → Job B pays $9 per hour.' },
        { label: 'Compare rates and draw a conclusion', content: 'Job A rate: $8 per hour\nJob B rate: $9 per hour → Job B pays $1 more per hour.\n\nReal-world impact after 40-hour week:\n  Job A: 8 × 40 = $320\n  Job B: 9 × 40 = $360 - $40 more per week, $2,080 more per year!\n\nOn a graph: higher rate of change = steeper line. Job B\'s line would be steeper than Job A\'s.' },
      ]
    },
  ],
  6: [
    {
      title: 'Slope as Rise Over Run Between Two Points',
      difficulty: 'Basic',
      steps: [
        { label: 'Identify the two points', content: 'Find the slope of the line passing through (1, 2) and (4, 8).\nSlope measures STEEPNESS and DIRECTION. It tells you how much y changes for every 1 unit x increases.\nFormula: slope m = rise ÷ run = (vertical change) ÷ (horizontal change)' },
        { label: 'Calculate the rise (vertical change)', content: 'Rise = how much y changes:\n  Rise = y₂ − y₁ = 8 − 2 = 6\nPositive rise (6 > 0) means we are moving UPWARD from point 1 to point 2.' },
        { label: 'Calculate the run (horizontal change)', content: 'Run = how much x changes:\n  Run = x₂ − x₁ = 4 − 1 = 3\nPositive run (3 > 0) means we are moving to the RIGHT from point 1 to point 2.' },
        { label: 'Compute slope and interpret', content: 'Slope m = rise ÷ run = 6 ÷ 3 = 2\n\nInterpretation: for every 1 unit you move to the RIGHT, the line goes UP 2 units.\n\nSign check: m = 2 > 0 → positive slope → the line rises from left to right ↗\nIf the rise were negative (going down), the slope would be negative and the line would fall ↘.' },
      ]
    },
    {
      title: 'Identifying All Four Types of Slope',
      difficulty: 'Intermediate',
      steps: [
        { label: 'Learn the four slope types', content: 'Every line in the coordinate plane falls into exactly one of four categories:\n  1) Positive slope (m > 0): line rises left to right ↗\n  2) Negative slope (m < 0): line falls left to right ↘\n  3) Zero slope (m = 0): perfectly horizontal line →\n  4) Undefined slope: perfectly vertical line ↑\nThe sign and existence of m tells you everything about direction.' },
        { label: 'Positive and negative slope examples', content: 'Positive - y = 3x + 1:\n  Two points: (0,1) and (1,4) → m = (4−1)/(1−0) = 3/1 = 3 > 0 ↗\n  Line rises 3 units for every 1 right.\n\nNegative - y = −2x + 5:\n  Two points: (0,5) and (1,3) → m = (3−5)/(1−0) = −2/1 = −2 < 0 ↘\n  Line falls 2 units for every 1 right.' },
        { label: 'Zero slope and undefined slope examples', content: 'Zero slope - y = 4 (horizontal line):\n  All points have y = 4: (0,4), (3,4), (−2,4)\n  m = (4−4)/(3−0) = 0/3 = 0 → flat line, no rise\n\nUndefined slope - x = 3 (vertical line):\n  All points have x = 3: (3,0), (3,2), (3,−5)\n  m = (2−0)/(3−3) = 2/0 = UNDEFINED → cannot divide by zero' },
        { label: 'Real-world interpretation', content: 'Slope always has units: output-units per input-unit.\n  m = 5 (dollars per hour) → earnings grow $5 each hour\n  m = −3 (feet per minute) → depth decreases 3 ft each minute\n  m = 0 (dollars per mile) → cost never changes regardless of distance\n  m = undefined → vertical line is NOT a function (one x, infinite y values)\nKnowing slope type lets you instantly understand any linear model.' },
      ]
    },
    {
      title: 'Slope of Horizontal and Vertical Lines',
      difficulty: 'Advanced',
      steps: [
        { label: 'Set up: two special lines', content: 'This example carefully examines two special cases:\n  Line 1: y = 6 (horizontal)\n  Line 2: x = 4 (vertical)\nWe will calculate slope for each and explain what the result means mathematically.' },
        { label: 'Horizontal line y = 6 - find slope', content: 'The line y = 6 passes through every point with y = 6:\n  Point P₁ = (0, 6),  Point P₂ = (3, 6),  Point P₃ = (−5, 6)\nCalculate using P₁ and P₂:\n  m = (y₂ − y₁) / (x₂ − x₁)\n    = (6 − 6) / (3 − 0)\n    = 0 / 3\n    = 0\nSlope = 0. The line is perfectly flat - no rise at all.' },
        { label: 'Vertical line x = 4 - find slope', content: 'The line x = 4 passes through every point with x = 4:\n  Point Q₁ = (4, 0),  Point Q₂ = (4, 3),  Point Q₃ = (4, −2)\nCalculate using Q₁ and Q₂:\n  m = (y₂ − y₁) / (x₂ − x₁)\n    = (3 − 0) / (4 − 4)\n    = 3 / 0\n    = UNDEFINED\nDividing by zero is never allowed in mathematics → slope is undefined.' },
        { label: 'Key distinction: function vs non-function', content: 'Horizontal line (y = c):\n  • slope = 0\n  • IS a function: each x gives exactly one y (namely y = c)\n  • passes the vertical line test\n\nVertical line (x = c):\n  • slope = undefined\n  • NOT a function: one x gives infinitely many y-values\n  • FAILS the vertical line test\n\nMemory device: "H" in Horizontal → slope is a number (0). "V" in Vertical → something goes "wrong" (undefined).' },
      ]
    },
  ],
  7: [
    {
      title: 'Slope Formula with Two Points',
      difficulty: 'Basic',
      steps: [
        { label: 'Label the points and write the formula', content: 'Find the slope of the line through (2, 3) and (6, 11).\nStep 1 - label the points:\n  (x₁, y₁) = (2, 3)   ← call this point 1\n  (x₂, y₂) = (6, 11)  ← call this point 2\nSlope formula: m = (y₂ − y₁) / (x₂ − x₁)\nThe numerator is the y-difference, denominator is the x-difference.' },
        { label: 'Compute the numerator (y-difference)', content: 'Numerator = y₂ − y₁ = 11 − 3 = 8\nThis is the RISE - how much y changed. Positive 8 means y went up by 8.' },
        { label: 'Compute the denominator (x-difference)', content: 'Denominator = x₂ − x₁ = 6 − 2 = 4\nThis is the RUN - how much x changed. Positive 4 means x went right by 4.' },
        { label: 'Divide and verify with reversed order', content: 'Slope m = 8 / 4 = 2\n\nVerification - swap the labels (makes x₁=6, y₁=11, x₂=2, y₂=3):\n  m = (3 − 11) / (2 − 6) = −8 / −4 = 2 ✓\nBoth orders give the same answer. Rule: whatever order you use for the numerator, use the SAME order for the denominator.\n\nInterpretation: for every 1 unit right, the line rises 2 units.' },
      ]
    },
    {
      title: 'Slope with Negative Coordinates',
      difficulty: 'Intermediate',
      steps: [
        { label: 'State the problem and label points', content: 'Find the slope through (−3, 7) and (5, −1).\nLabel:\n  (x₁, y₁) = (−3, 7)\n  (x₂, y₂) = (5, −1)\nCaution: negative numbers in coordinates require careful sign handling - this is where most students make errors.' },
        { label: 'Compute the numerator carefully', content: 'Numerator = y₂ − y₁ = (−1) − 7\n           = −1 − 7\n           = −8\nCareful: −1 − 7 means start at −1 and subtract 7 more, giving −8. Do NOT write this as −1 − 7 = 6 (a common error).' },
        { label: 'Compute the denominator carefully', content: 'Denominator = x₂ − x₁ = 5 − (−3)\n             = 5 + 3    ← subtracting a negative = adding positive\n             = 8\nCRITICAL STEP: 5 − (−3) = 5 + 3 = 8, NOT 5 − 3 = 2. Forgetting to flip the sign when subtracting a negative is the single most common error in this topic.' },
        { label: 'Divide and interpret', content: 'Slope m = numerator / denominator = −8 / 8 = −1\n\nInterpretation: slope = −1 means for every 1 unit right, the line goes DOWN 1 unit.\nNegative slope → the line falls from left to right ↘\n\nSummary: through (−3, 7) and (5, −1), the slope is m = −1.' },
      ]
    },
    {
      title: 'Find a Missing Coordinate Given the Slope',
      difficulty: 'Advanced',
      steps: [
        { label: 'State the problem and set up the equation', content: 'The slope of the line through (2, y) and (6, 14) is 3. Find the unknown y-coordinate.\nWrite the slope formula and substitute what is known:\n  m = (y₂ − y₁) / (x₂ − x₁)\n  3 = (14 − y) / (6 − 2)\nSimplify the denominator: 6 − 2 = 4\n  3 = (14 − y) / 4' },
        { label: 'Eliminate the fraction', content: 'Multiply BOTH sides by 4 to clear the denominator:\n  3 × 4 = (14 − y) / 4 × 4\n  12 = 14 − y' },
        { label: 'Solve for y', content: 'From 12 = 14 − y:\nSubtract 14 from both sides:\n  12 − 14 = 14 − y − 14\n  −2 = −y\nMultiply both sides by −1:\n  y = 2\nThe missing coordinate is y = 2, so the point is (2, 2).' },
        { label: 'Verify the answer', content: 'Check: slope through (2, 2) and (6, 14):\n  m = (14 − 2) / (6 − 2) = 12 / 4 = 3 ✓\nThe slope equals 3 as required. Answer confirmed: y = 2.\nThis "work backwards from slope" skill is used constantly when writing line equations and checking geometric properties.' },
      ]
    },
  ],
  8: [
    {
      title: 'Identify Direct Variation from Equations and Tables',
      difficulty: 'Basic',
      steps: [
        { label: 'Define direct variation', content: 'Direct variation is a special linear relationship of the form y = kx, where:\n  k = constant of variation (a non-zero number)\n  The ONLY term is kx - there is no added constant\n  The line ALWAYS passes through the origin (0, 0)\n  When x = 0, y = 0 is ALWAYS true\nKey test: does the graph pass through (0, 0)? If not, it is NOT direct variation.' },
        { label: 'Test equations: y = 6x vs y = 6x + 2', content: 'y = 6x:\n  • Form y = kx with k = 6 ✓\n  • When x = 0: y = 6(0) = 0 ✓ passes through origin\n  • This IS direct variation.\n\ny = 6x + 2:\n  • Has a constant "+2" added - not the form y = kx\n  • When x = 0: y = 6(0) + 2 = 2 ≠ 0 ✗ does NOT pass through origin\n  • This is NOT direct variation.' },
        { label: 'Test from a table using constant ratio y/x', content: 'Table: x: 1, 2, 3 | y: 4, 8, 12\nFor direct variation y = kx, the ratio y/x must be the SAME for every row:\n  x=1: y/x = 4/1 = 4\n  x=2: y/x = 8/2 = 4\n  x=3: y/x = 12/3 = 4\nAll ratios equal 4 - constant ratio ✓ → k = 4 → direct variation equation: y = 4x.' },
        { label: 'Negative test: y/x not constant', content: 'Counter-example table: x: 1, 2, 3 | y: 5, 9, 13\n  x=1: y/x = 5/1 = 5\n  x=2: y/x = 9/2 = 4.5\n  x=3: y/x = 13/3 ≈ 4.33\nRatios are NOT equal → NOT direct variation.\n(The pattern is y = 4x + 1, which has a +1, so it cannot pass through the origin.)' },
      ]
    },
    {
      title: 'Find the Constant of Variation and Write the Equation',
      difficulty: 'Intermediate',
      steps: [
        { label: 'State the given information', content: 'Problem: y varies directly with x. When x = 5, y = 35.\nGoal: (a) find the constant of variation k, (b) write the equation, (c) use the equation to find other values.\nDirect variation equation: y = kx (we need to find k).' },
        { label: 'Solve for k', content: 'Substitute the known values x = 5 and y = 35 into y = kx:\n  35 = k × 5\nDivide both sides by 5:\n  35 / 5 = k × 5 / 5\n  7 = k\nThe constant of variation is k = 7.' },
        { label: 'Write the complete equation', content: 'Equation: y = 7x\nMeaning: for every 1 unit increase in x, y increases by 7.\nThis line passes through the origin (0, 0) with slope 7.' },
        { label: 'Use the equation to find other values', content: 'Find y when x = 12:\n  y = 7(12) = 84\n\nFind x when y = 49:\n  49 = 7x\n  49 / 7 = x\n  x = 7\n\nAlternatively, direct variation allows proportional reasoning:\n  x₁/y₁ = x₂/y₂ → 5/35 = 12/y₂ → y₂ = 35×12/5 = 84 ✓' },
      ]
    },
    {
      title: 'Direct Variation Word Problem',
      difficulty: 'Advanced',
      steps: [
        { label: 'Read and identify the variables', content: 'Problem: a laser printer prints pages at a constant rate. In 8 seconds, it prints 24 pages. How many pages does it print in 30 seconds?\nIdentify variables:\n  p = number of pages printed (output)\n  t = time in seconds (input)\n"Constant rate" and "varies directly" both signal direct variation: p = kt.' },
        { label: 'Find the constant of variation k', content: 'Substitute the known data point t = 8, p = 24 into p = kt:\n  24 = k × 8\nDivide both sides by 8:\n  24 / 8 = k\n  k = 3\nThe printer prints 3 pages per second.' },
        { label: 'Write the equation', content: 'Equation: p = 3t\nMeaning: the number of pages equals 3 times the number of seconds.\nVerify with given data: t = 8 → p = 3(8) = 24 ✓' },
        { label: 'Answer the question and check proportionally', content: 'When t = 30 seconds:\n  p = 3(30) = 90 pages\n\nProportion check (alternative method):\n  24/8 = p/30\n  Cross multiply: 8p = 24 × 30 = 720\n  p = 720/8 = 90 ✓\n\nFinal answer: the printer prints 90 pages in 30 seconds.\nAlways include units in the answer.' },
      ]
    },
  ],
  9: [
    {
      title: 'Graph a Line Using Slope-Intercept Form',
      difficulty: 'Basic',
      steps: [
        { label: 'Identify slope and y-intercept from the equation', content: 'Graph the line y = (3/4)x − 2.\nSlope-intercept form is y = mx + b:\n  m = slope = 3/4   (rise 3, run 4)\n  b = y-intercept = −2\nThe y-intercept b = −2 tells you EXACTLY where the line crosses the y-axis: at the point (0, −2). This is always your starting point.' },
        { label: 'Plot the y-intercept', content: 'On your coordinate plane:\n  Locate x = 0 on the x-axis\n  Count DOWN 2 units to reach y = −2\n  Place a dot at (0, −2)\nThis point is guaranteed to be on the line because substituting x = 0 into y = (3/4)(0) − 2 = −2 ✓' },
        { label: 'Use slope to find a second point', content: 'From (0, −2), apply slope = 3/4 = rise/run:\n  Move RIGHT 4 units: x = 0 + 4 = 4\n  Move UP 3 units:   y = −2 + 3 = 1\n  New point: (4, 1)\nVerify: y = (3/4)(4) − 2 = 3 − 2 = 1 ✓\nYou can also go backward: LEFT 4, DOWN 3 → (−4, −5). Check: (3/4)(−4)−2 = −3−2 = −5 ✓' },
        { label: 'Draw the complete line', content: 'Draw a straight line through (0, −2) and (4, 1).\nExtend the line past both points in both directions.\nAdd arrows at both ends to show the line continues infinitely.\n\nDone! You have graphed y = (3/4)x − 2 using just two points: the y-intercept and one slope-derived point.' },
      ]
    },
    {
      title: 'Write the Equation from a Graph',
      difficulty: 'Intermediate',
      steps: [
        { label: 'Read the y-intercept from the graph', content: 'A line is shown on a coordinate plane. First, find where it crosses the y-axis (the vertical axis).\nThe line crosses the y-axis at (0, 3).\nTherefore: b = 3.\nThis is the easiest value to read - the y-intercept is always the point with x = 0.' },
        { label: 'Identify a second clear point', content: 'Look for another point where the line lands exactly on a grid intersection.\nSecond point: (2, −1).\nChoose points that are easy to read - avoid "between-grid" points that require estimating.' },
        { label: 'Calculate the slope', content: 'Use the two points (0, 3) and (2, −1):\n  m = (y₂ − y₁) / (x₂ − x₁)\n    = (−1 − 3) / (2 − 0)\n    = −4 / 2\n    = −2\nAlternative counting method: from (0,3) to (2,−1) - rise = −4 (down 4), run = 2 (right 2) → m = −4/2 = −2.' },
        { label: 'Write the equation and verify', content: 'Plug m = −2 and b = 3 into y = mx + b:\n  y = −2x + 3\n\nVerify with both points:\n  (0, 3): y = −2(0) + 3 = 3 ✓\n  (2, −1): y = −2(2) + 3 = −4 + 3 = −1 ✓\n\nThe equation of the line is y = −2x + 3.' },
      ]
    },
    {
      title: 'Convert from Standard Form to Slope-Intercept Form',
      difficulty: 'Advanced',
      steps: [
        { label: 'State the goal', content: 'Convert 4x − 2y = 8 to slope-intercept form y = mx + b.\nWhy: standard form hides the slope and y-intercept. Once in slope-intercept form, you can graph the line immediately.\nStrategy: perform algebraic steps to isolate y on the left side.' },
        { label: 'Move the x-term to the right side', content: 'Subtract 4x from both sides:\n  4x − 2y − 4x = 8 − 4x\n  −2y = −4x + 8\nNote the sign: the 4x becomes −4x on the right side. Every operation must be applied to BOTH sides.' },
        { label: 'Isolate y by dividing by the coefficient', content: 'Divide EVERY term by −2:\n  −2y / −2 = −4x / −2 + 8 / −2\n  y = 2x − 4\nSign check: −4x ÷ −2 = +2x (negative ÷ negative = positive). 8 ÷ −2 = −4.' },
        { label: 'Read slope and y-intercept, then verify', content: 'From y = 2x − 4:\n  Slope m = 2 (line rises 2 units for every 1 right)\n  Y-intercept b = −4 (line crosses y-axis at (0, −4))\n\nVerify with a point: substitute x = 2:\n  y = 2(2) − 4 = 4 − 4 = 0 → point (2, 0)\n  Check in original: 4(2) − 2(0) = 8 ✓' },
      ]
    },
  ],
  10: [
    {
      title: 'Write an Equation Using Point-Slope Form',
      difficulty: 'Basic',
      steps: [
        { label: 'Learn the point-slope formula', content: 'Point-slope form: y − y₁ = m(x − x₁)\nWhen to use it: you know the SLOPE and ANY ONE POINT on the line (not necessarily the y-intercept).\nVariables:\n  m = slope\n  (x₁, y₁) = the known point - plug these numbers in directly\n  (x, y) = stay as variables - they represent any other point on the line.' },
        { label: 'Identify m and the point, then substitute', content: 'Write the equation of a line with slope m = 3 through point (2, 5).\nSubstitute into y − y₁ = m(x − x₁):\n  m = 3,  x₁ = 2,  y₁ = 5\n  y − 5 = 3(x − 2)\nThis is a complete, valid equation in point-slope form. You can stop here if the problem just asks for point-slope form.' },
        { label: 'Distribute to simplify', content: 'Expand the right side:\n  y − 5 = 3(x − 2)\n  y − 5 = 3 · x − 3 · 2\n  y − 5 = 3x − 6' },
        { label: 'Convert to slope-intercept form and verify', content: 'Add 5 to both sides:\n  y − 5 + 5 = 3x − 6 + 5\n  y = 3x − 1\n\nVerify with the original point (2, 5):\n  y = 3(2) − 1 = 6 − 1 = 5 ✓\n\nThe line y = 3x − 1 has slope 3 and passes through (2, 5).' },
      ]
    },
    {
      title: 'Point-Slope Form Given Two Points',
      difficulty: 'Intermediate',
      steps: [
        { label: 'Find the slope from the two points', content: 'Write an equation for the line through (1, 4) and (3, 10).\nFirst, calculate slope:\n  m = (y₂ − y₁) / (x₂ − x₁)\n    = (10 − 4) / (3 − 1)\n    = 6 / 2\n    = 3' },
        { label: 'Apply point-slope using the first point', content: 'Use m = 3 and point (1, 4) → (x₁, y₁) = (1, 4):\n  y − y₁ = m(x − x₁)\n  y − 4 = 3(x − 1)\nDistribute:\n  y − 4 = 3x − 3' },
        { label: 'Solve for y (slope-intercept form)', content: 'Add 4 to both sides:\n  y − 4 + 4 = 3x − 3 + 4\n  y = 3x + 1' },
        { label: 'Verify with BOTH original points', content: 'Check (1, 4): y = 3(1) + 1 = 3 + 1 = 4 ✓\nCheck (3, 10): y = 3(3) + 1 = 9 + 1 = 10 ✓\n\nBonus: try using (3, 10) as the point instead:\n  y − 10 = 3(x − 3) → y = 3x − 9 + 10 = 3x + 1 ✓ Same equation!\nEither point gives the same result - use whichever has nicer numbers.' },
      ]
    },
    {
      title: 'Point-Slope Form in a Real-World Context',
      difficulty: 'Advanced',
      steps: [
        { label: 'Read the scenario and extract data points', content: 'A taxi charges a flat booking fee plus a per-mile rate.\n  After 2 miles, the total is $8.50  → data point (2, 8.50)\n  After 5 miles, the total is $13.75 → data point (5, 13.75)\nLet m = miles driven, C = total cost in dollars.\nGoal: write an equation C = f(m) and find the flat fee.' },
        { label: 'Calculate the slope (per-mile rate)', content: 'Slope = (C₂ − C₁) / (m₂ − m₁)\n       = (13.75 − 8.50) / (5 − 2)\n       = 5.25 / 3\n       = 1.75\nThe taxi charges $1.75 per mile. This is the rate of change.' },
        { label: 'Apply point-slope form', content: 'Use m = 1.75 and point (2, 8.50):\n  C − 8.50 = 1.75(m − 2)\nDistribute:\n  C − 8.50 = 1.75m − 3.50\nAdd 8.50 to both sides:\n  C = 1.75m − 3.50 + 8.50\n  C = 1.75m + 5' },
        { label: 'Interpret and verify', content: 'Equation: C = 1.75m + 5\n  Slope 1.75 = $1.75 per mile (per-mile rate)\n  Y-intercept 5 = $5 flat booking fee (cost when m = 0)\n\nVerify both data points:\n  m=2: C = 1.75(2) + 5 = 3.50 + 5 = $8.50 ✓\n  m=5: C = 1.75(5) + 5 = 8.75 + 5 = $13.75 ✓\n\nPredict 10-mile trip: C = 1.75(10) + 5 = $22.50' },
      ]
    },
  ],
  11: [
    {
      title: 'Convert Slope-Intercept to Standard Form',
      difficulty: 'Basic',
      steps: [
        { label: 'Learn the standard form rules', content: 'Standard form of a linear equation: Ax + By = C\nRules:\n  • A, B, and C must be INTEGERS (whole numbers - no fractions or decimals)\n  • A must be ≥ 0 (non-negative - never start with a negative x-term)\n  • Both variable terms go on the LEFT; the constant goes on the RIGHT\nExample: 3x + 4y = 12 is valid standard form.' },
        { label: 'Start the conversion: move the x-term', content: 'Convert y = 2x − 5 to standard form.\nMove the x-term to the left by subtracting 2x from both sides:\n  y − 2x = 2x − 5 − 2x\n  −2x + y = −5\nThe equation is now in the form Ax + By = C, but A = −2, which is negative - we need to fix this.' },
        { label: 'Make A positive by multiplying by −1', content: 'Multiply EVERY term on both sides by −1:\n  (−1)(−2x) + (−1)(y) = (−1)(−5)\n  2x − y = 5\nNow: A = 2 (positive ✓), B = −1 (integer ✓), C = 5 (integer ✓)\nStandard form: 2x − y = 5' },
        { label: 'Find both intercepts from standard form', content: 'From 2x − y = 5:\n\nx-intercept (set y = 0):\n  2x − 0 = 5 → 2x = 5 → x = 5/2 = 2.5 → point (2.5, 0)\n\ny-intercept (set x = 0):\n  0 − y = 5 → −y = 5 → y = −5 → point (0, −5)\n\nStandard form makes finding intercepts a two-step calculation each time.' },
      ]
    },
    {
      title: 'Convert Standard Form to Slope-Intercept Form',
      difficulty: 'Intermediate',
      steps: [
        { label: 'State the goal', content: 'Convert 5x + 2y = 10 to slope-intercept form y = mx + b.\nWhy: slope-intercept form immediately shows the slope m and y-intercept b, which are needed for graphing.\nStrategy: perform algebra to isolate y on the left side.' },
        { label: 'Isolate the y-term', content: 'Subtract 5x from both sides:\n  5x + 2y − 5x = 10 − 5x\n  2y = −5x + 10\nNow only the y-term is on the left.' },
        { label: 'Divide by the coefficient of y', content: 'Divide EVERY term by 2:\n  2y / 2 = −5x / 2 + 10 / 2\n  y = −(5/2)x + 5\nDivide each term separately - do not just divide the right side by 2.' },
        { label: 'Read slope and y-intercept, verify', content: 'From y = −(5/2)x + 5:\n  Slope m = −5/2 = −2.5 (line falls 5 units for every 2 right)\n  Y-intercept b = 5 → point (0, 5)\n\nVerify: substitute x = 2 into slope-intercept form:\n  y = −(5/2)(2) + 5 = −5 + 5 = 0 → point (2, 0)\nCheck in original: 5(2) + 2(0) = 10 ✓' },
      ]
    },
    {
      title: 'Write Standard Form from Two Points',
      difficulty: 'Advanced',
      steps: [
        { label: 'Find the slope', content: 'Write the equation in standard form through (2, 1) and (4, 7).\nStep 1 - find slope:\n  m = (y₂ − y₁) / (x₂ − x₁)\n    = (7 − 1) / (4 − 2)\n    = 6 / 2\n    = 3' },
        { label: 'Write in point-slope form and simplify', content: 'Use m = 3 and point (2, 1):\n  y − 1 = 3(x − 2)\nDistribute:\n  y − 1 = 3x − 6\nAdd 1 to both sides:\n  y = 3x − 5\nNow in slope-intercept form: y = 3x − 5.' },
        { label: 'Convert to standard form', content: 'From y = 3x − 5:\nSubtract 3x from both sides:\n  y − 3x = −5\n  −3x + y = −5\nMultiply by −1 to make A positive:\n  3x − y = 5' },
        { label: 'Verify the conventions and both points', content: 'Check standard form conventions for 3x − y = 5:\n  A = 3 ≥ 0 ✓\n  B = −1 (integer ✓)\n  C = 5 (integer ✓)\n\nVerify with (2, 1): 3(2) − 1 = 6 − 1 = 5 ✓\nVerify with (4, 7): 3(4) − 7 = 12 − 7 = 5 ✓\n\nFinal answer: 3x − y = 5' },
      ]
    },
  ],
  12: [
    {
      title: 'Identify and Verify Parallel Lines',
      difficulty: 'Basic',
      steps: [
        { label: 'Learn the rule for parallel lines', content: 'Two lines are PARALLEL if they never intersect.\nFor this to happen, they must have:\n  • IDENTICAL slopes (m₁ = m₂)\n  • DIFFERENT y-intercepts (b₁ ≠ b₂)\nIf slopes AND y-intercepts are both equal, the "two lines" are actually the same line (not parallel).\nShortcut: put both lines in y = mx + b and compare m values.' },
        { label: 'Convert the second line to slope-intercept', content: 'Are y = (2/3)x + 5 and 2x − 3y = 9 parallel?\nLine 1 is already in slope-intercept form: m₁ = 2/3, b₁ = 5.\nConvert Line 2 - solve for y:\n  2x − 3y = 9\nSubtract 2x: −3y = −2x + 9\nDivide by −3: y = (2/3)x − 3\nm₂ = 2/3, b₂ = −3' },
        { label: 'Compare slopes and y-intercepts', content: 'Slopes: m₁ = 2/3 and m₂ = 2/3  →  m₁ = m₂ ✓ (same slope)\nY-intercepts: b₁ = 5 and b₂ = −3  →  b₁ ≠ b₂ ✓ (different intercepts)\nConclusion: the lines are PARALLEL ✓' },
        { label: 'Confirm with a point test', content: 'The point (3, 7) lies on Line 1: y = (2/3)(3) + 5 = 2 + 5 = 7 ✓\nCheck Line 2: y = (2/3)(3) − 3 = 2 − 3 = −1 ≠ 7\nPoint (3, 7) is ON Line 1 but NOT on Line 2 - the lines never share a point, confirming they are parallel.' },
      ]
    },
    {
      title: 'Perpendicular Slopes and the −1 Product Rule',
      difficulty: 'Intermediate',
      steps: [
        { label: 'Learn the perpendicular slope rule', content: 'Two lines are PERPENDICULAR if they meet at a 90° angle.\nTheir slopes are NEGATIVE RECIPROCALS:\n  m₁ × m₂ = −1  (product rule)\nTo find the perpendicular slope:\n  1. Flip the fraction (take the reciprocal)\n  2. Change the sign (negate it)\nExample: slope 3 = 3/1 → flip: 1/3 → negate: −1/3. So 3 and −1/3 are perpendicular slopes.' },
        { label: 'Find the perpendicular slope for various values', content: 'Practice finding negative reciprocals:\n  m = 4    → flip: 1/4 → negate: −1/4\n  m = −2/3 → flip: 3/(−2) → negate: 3/2  (negating a negative = positive)\n  m = 5/2  → flip: 2/5 → negate: −2/5\n  m = 0    → perpendicular is undefined (vertical line)\n  m = undefined → perpendicular is 0 (horizontal line)' },
        { label: 'Verify with the product rule', content: 'Verify y = 2x + 1 and y = −(1/2)x + 3 are perpendicular:\n  m₁ = 2,  m₂ = −1/2\n  Product: m₁ × m₂ = 2 × (−1/2) = −2/2 = −1 ✓\nThe product equals −1, confirming perpendicular.\n\nVerify m = −2/3 and its perpendicular m = 3/2:\n  (−2/3) × (3/2) = −6/6 = −1 ✓' },
        { label: 'Common mistakes to avoid', content: 'Error 1: just flipping without negating\n  m = 3 → wrong: 1/3 (must be −1/3)\n\nError 2: just negating without flipping\n  m = 3 → wrong: −3 (must be −1/3)\n  Note: −3 × 3 = −9 ≠ −1\n\nError 3: horizontal/vertical confusion\n  A line with slope 0 is perpendicular to a VERTICAL line (undefined slope), not to another slope value.' },
      ]
    },
    {
      title: 'Write Equations of Parallel and Perpendicular Lines',
      difficulty: 'Advanced',
      steps: [
        { label: 'Part A - write a line parallel to y = −3x + 7 through (2, 4)', content: 'Parallel means SAME slope.\n  Given slope: m = −3\n  Parallel slope: m = −3 (same)\n  Point on new line: (2, 4)\n\nApply point-slope form:\n  y − 4 = −3(x − 2)\nDistribute:\n  y − 4 = −3x + 6\nAdd 4:\n  y = −3x + 10' },
        { label: 'Verify the parallel line', content: 'Check that (2, 4) is on y = −3x + 10:\n  y = −3(2) + 10 = −6 + 10 = 4 ✓\n\nCompare slopes: original m = −3, new m = −3 ✓ same\nCompare intercepts: original b = 7, new b = 10 ✓ different\nConclusion: the lines are parallel (same slope, different intercepts).' },
        { label: 'Part B - write a line perpendicular to y = 4x − 1 through (8, 3)', content: 'Perpendicular means NEGATIVE RECIPROCAL slope.\n  Given slope: m = 4 = 4/1\n  Perpendicular slope: flip → 1/4, negate → −1/4\n\nVerify: 4 × (−1/4) = −4/4 = −1 ✓\n\nApply point-slope form with m = −1/4 and (8, 3):\n  y − 3 = −(1/4)(x − 8)\nDistribute:\n  y − 3 = −(1/4)x + 2\nAdd 3:\n  y = −(1/4)x + 5' },
        { label: 'Verify the perpendicular line', content: 'Check that (8, 3) is on y = −(1/4)x + 5:\n  y = −(1/4)(8) + 5 = −2 + 5 = 3 ✓\n\nProduct of slopes: 4 × (−1/4) = −1 ✓ perpendicular confirmed\n\nSummary:\n  Parallel to y=−3x+7 through (2,4): y = −3x + 10\n  Perpendicular to y=4x−1 through (8,3): y = −(1/4)x + 5' },
      ]
    },
  ],
  13: [
    {
      title: 'Write a Linear Equation from Slope and Y-Intercept',
      difficulty: 'Basic',
      steps: [
        { label: 'Identify what you have and choose the form', content: 'Write the equation of a line with slope m = −5 and y-intercept b = 3.\nWhen you know BOTH the slope and the y-intercept, slope-intercept form y = mx + b is your fastest option.\nSimply plug m and b directly into the template.' },
        { label: 'Substitute and write the equation', content: 'y = mx + b with m = −5 and b = 3:\n  y = (−5)x + (3)\n  y = −5x + 3\nThis is the complete equation. No further steps needed.' },
        { label: 'Verify with two points', content: 'Test x = 0 (y-intercept check):\n  y = −5(0) + 3 = 0 + 3 = 3 → point (0, 3) ✓ - this IS the y-intercept\n\nTest x = 1:\n  y = −5(1) + 3 = −5 + 3 = −2 → point (1, −2) is on the line' },
        { label: 'Express the same line in all three forms', content: 'Slope-intercept: y = −5x + 3\n\nPoint-slope (using point (1, −2)):\n  y − (−2) = −5(x − 1)\n  y + 2 = −5(x − 1)\n\nStandard form (move −5x to left, negate):\n  5x + y = 3\n\nAll three equations describe the SAME line - just different arrangements.' },
      ]
    },
    {
      title: 'Write a Linear Equation from Two Points',
      difficulty: 'Intermediate',
      steps: [
        { label: 'Find the slope', content: 'Write the equation of the line through (−2, 5) and (4, −7).\nSlope:\n  m = (y₂ − y₁) / (x₂ − x₁)\n    = (−7 − 5) / (4 − (−2))\n    = −12 / (4 + 2)\n    = −12 / 6\n    = −2\nNote: 4 − (−2) = 4 + 2 = 6, not 4 − 2 = 2.' },
        { label: 'Find the y-intercept using one point', content: 'Use slope m = −2 and point (−2, 5) in y = mx + b:\n  5 = −2(−2) + b\n  5 = 4 + b\n  5 − 4 = b\n  b = 1' },
        { label: 'Write the equation', content: 'y = mx + b with m = −2 and b = 1:\n  y = −2x + 1' },
        { label: 'Verify with BOTH original points', content: 'Check (−2, 5):\n  y = −2(−2) + 1 = 4 + 1 = 5 ✓\n\nCheck (4, −7):\n  y = −2(4) + 1 = −8 + 1 = −7 ✓\n\nBoth points confirm the equation y = −2x + 1 is correct.' },
      ]
    },
    {
      title: 'Write a Linear Equation from a Table',
      difficulty: 'Advanced',
      steps: [
        { label: 'Read the table and scan for x = 0', content: 'Table:\n  x: −3,  0,  3,  6\n  y:  8,  2, −4, −10\nFirst scan: does x = 0 appear? YES, when x = 0, y = 2.\nThis means the y-intercept b = 2 is given directly - no extra calculation needed!' },
        { label: 'Calculate the slope from any two rows', content: 'Use rows (0, 2) and (3, −4):\n  m = (y₂ − y₁) / (x₂ − x₁)\n    = (−4 − 2) / (3 − 0)\n    = −6 / 3\n    = −2' },
        { label: 'Verify slope is consistent with another pair', content: 'Check rows (−3, 8) and (0, 2):\n  m = (2 − 8) / (0 − (−3)) = −6 / 3 = −2 ✓\n\nCheck rows (3, −4) and (6, −10):\n  m = (−10 − (−4)) / (6 − 3) = −6 / 3 = −2 ✓\n\nAll intervals give m = −2 - the table is linear.' },
        { label: 'Write the equation and verify all four rows', content: 'Equation: y = −2x + 2\n\nVerify ALL four rows:\n  x=−3: y = −2(−3)+2 = 6+2 = 8 ✓\n  x=0:  y = −2(0)+2 = 0+2 = 2 ✓\n  x=3:  y = −2(3)+2 = −6+2 = −4 ✓\n  x=6:  y = −2(6)+2 = −12+2 = −10 ✓\n\nAll four rows check out. Final answer: y = −2x + 2.' },
      ]
    },
  ],
  14: [
    {
      title: 'Interpret Slope and Y-Intercept in Context',
      difficulty: 'Basic',
      steps: [
        { label: 'Read the model and identify slope and intercept', content: 'A rental car company charges based on miles driven:\n  C = 25m + 40\nwhere m = miles driven and C = total cost in dollars.\nFrom slope-intercept form y = mx + b:\n  Slope = 25 (coefficient of m)\n  Y-intercept = 40 (constant term)\nBefore interpreting, always write what each variable means.' },
        { label: 'Interpret the slope with correct units', content: 'Slope = 25\nTo interpret: "For each additional unit of INPUT, OUTPUT changes by the slope amount."\n  → For each additional MILE driven, the cost INCREASES by $25.\nUnits for slope = output-units per input-unit = dollars per mile.\nAlways state slope interpretation as a RATE: "$25 per mile."' },
        { label: 'Interpret the y-intercept in context', content: 'Y-intercept = 40\nTo interpret: "When the input = 0, the output equals the y-intercept."\n  → When m = 0 miles (zero miles driven), C = $40.\nThis $40 is the BASE FEE - the charge just for renting the car before driving anywhere.\nY-intercept always = the starting value or initial condition.' },
        { label: 'Use the model to answer questions', content: 'Q1: Cost for 6 miles?\n  C = 25(6) + 40 = 150 + 40 = $190\n\nQ2: How many miles if total cost = $165?\n  165 = 25m + 40\n  165 − 40 = 25m\n  125 = 25m\n  m = 5 miles\n\nVerify: C = 25(5) + 40 = 125 + 40 = $165 ✓' },
      ]
    },
    {
      title: 'Make Predictions with a Linear Model',
      difficulty: 'Intermediate',
      steps: [
        { label: 'State the model and define variables', content: 'A city\'s population P (in thousands) is modeled by:\n  P = 1.5t + 120\nwhere t = years since 2010 (so t = 0 means year 2010).\nSlope 1.5: population grows by 1,500 people per year.\nY-intercept 120: population was 120,000 in 2010 (when t=0).' },
        { label: 'Predict population in 2025', content: '2025 is how many years after 2010?\n  t = 2025 − 2010 = 15\nSubstitute t = 15 into the model:\n  P = 1.5(15) + 120\n    = 22.5 + 120\n    = 142.5 thousand\n  = 142,500 people\nIn 2025, the city\'s projected population is 142,500.' },
        { label: 'Solve for when population reaches 165,000', content: 'Set P = 165 (remember units are thousands):\n  165 = 1.5t + 120\nSubtract 120 from both sides:\n  165 − 120 = 1.5t\n  45 = 1.5t\nDivide both sides by 1.5:\n  45 / 1.5 = t\n  t = 30' },
        { label: 'Convert t back to a calendar year', content: 'Year = 2010 + t = 2010 + 30 = 2040\nThe city is projected to reach 165,000 people in the year 2040.\n\nSummary:\n  2025 → 142,500 people (substitute, compute)\n  165,000 people → year 2040 (set output, solve for input)\nBoth types of prediction are essential skills for using linear models.' },
      ]
    },
    {
      title: 'Build a Linear Model from Real-World Data',
      difficulty: 'Advanced',
      steps: [
        { label: 'Define variables and extract data points', content: 'A salesperson earns a base monthly salary plus a commission on sales.\n  In January: sold $3,000, earned $1,950 → data point (3000, 1950)\n  In March:   sold $7,000, earned $3,350 → data point (7000, 3350)\nLet S = monthly sales (dollars), E = monthly earnings (dollars).\nGoal: find the model E = mS + b.' },
        { label: 'Calculate the slope (commission rate)', content: 'Slope = (E₂ − E₁) / (S₂ − S₁)\n       = (3350 − 1950) / (7000 − 3000)\n       = 1400 / 4000\n       = 0.35\nThe commission rate is $0.35 per dollar of sales, or 35%.' },
        { label: 'Find the y-intercept (base salary)', content: 'Substitute slope m = 0.35 and data point (3000, 1950) into E = mS + b:\n  1950 = 0.35(3000) + b\n  1950 = 1050 + b\n  1950 − 1050 = b\n  b = 900\nThe base monthly salary is $900.' },
        { label: 'Write the model, verify, and predict', content: 'Model: E = 0.35S + 900\n\nVerify both data points:\n  S=3000: E = 0.35(3000)+900 = 1050+900 = $1,950 ✓\n  S=7000: E = 0.35(7000)+900 = 2450+900 = $3,350 ✓\n\nPredict earnings when S = $10,000:\n  E = 0.35(10000) + 900 = 3500 + 900 = $4,400\n\nFind the sales needed to earn $5,000:\n  5000 = 0.35S + 900 → 4100 = 0.35S → S ≈ $11,714' },
      ]
    },
  ],
};

export const LESSON_PRACTICE = {
  1: [
    { question: 'Which of the following is NOT a function?', choices: ['f: {(1,2),(2,3),(3,4)}', 'g: {(1,2),(1,3),(2,4)}', 'h: {(0,0),(1,1),(2,2)}', 'k: {(5,7),(6,7),(7,7)}'], answer: 1, difficulty: 'Easy', explanation: 'g is not a function because input x=1 maps to two different outputs (2 and 3). A function requires each input to have exactly one output.' },
    { question: 'If f(x) = 4x − 3, what is f(5)?', choices: ['17', '22', '7', '23'], answer: 0, difficulty: 'Easy', explanation: 'f(5) = 4(5) − 3 = 20 − 3 = 17. Substitute x = 5 into the function rule.' },
    { question: 'A vending machine rule: put in $1, get back 4 quarters. Is this a function?', choices: ['Yes, every $1 gives exactly 4 quarters', 'No, because 4 quarters go out', 'No, money is not a function', 'Yes, but only for whole dollars'], answer: 0, difficulty: 'Medium', explanation: 'Yes - every input ($1) produces exactly one output (4 quarters). The number of outputs is not relevant; what matters is that each input has exactly one output.' },
    { question: 'Which mapping correctly represents a function? A: {(1→2),(1→5)} B: {(2→4),(3→4)} C: {(1→1),(1→2)} D: {(0→1),(0→2)}', choices: ['A', 'B', 'C', 'D'], answer: 1, difficulty: 'Medium', explanation: 'B is a function. Having two inputs map to the same output is fine. Only having one input map to two DIFFERENT outputs is a violation.' },
    { question: 'If g(x) = x² − 2x + 1, what is g(3)?', choices: ['4', '6', '2', '10'], answer: 0, difficulty: 'Hard', explanation: 'g(3) = (3)² − 2(3) + 1 = 9 − 6 + 1 = 4. Note: g(x) = x² − 2x + 1 = (x−1)², so g(3) = (3−1)² = 4.' },
    { question: 'The vertical line test is used to determine if:', choices: ['A graph represents a function', 'A line is vertical', 'Two lines are parallel', 'A function is linear'], answer: 0, difficulty: 'Hard', explanation: 'A graph represents a function if and only if every vertical line intersects the graph at most once. If a vertical line hits the graph twice, the same x gives two y values - not a function.' },
  ],
  2: [
    { question: 'What is the domain of the set {(3,5),(4,8),(6,11)}?', choices: ['{3,4,6}', '{5,8,11}', '{3,5,4,8,6,11}', '{5,11}'], answer: 0, difficulty: 'Easy', explanation: 'Domain = all input (x) values. From the ordered pairs, the x-values are 3, 4, and 6. Domain = {3, 4, 6}.' },
    { question: 'What is the range of y = 2x + 1 for domain {0,1,2,3}?', choices: ['{1,3,5,7}', '{0,1,2,3}', '{2,4,6,8}', '{1,2,3,4}'], answer: 0, difficulty: 'Easy', explanation: 'Compute y for each x: f(0)=1, f(1)=3, f(2)=5, f(3)=7. Range = {1, 3, 5, 7}.' },
    { question: 'A function is defined for all real x-values. What is its domain?', choices: ['All real numbers (−∞, ∞)', 'x ≥ 0', 'x > 0', 'Integers only'], answer: 0, difficulty: 'Medium', explanation: 'If a function has no restrictions (no division by zero, square roots of negatives, etc.), the domain is all real numbers, written (−∞, ∞) or ℝ.' },
    { question: 'For f(x) = x, with x only being whole numbers from 1 to 5, what is the range?', choices: ['{1,2,3,4,5}', '{0,1,2,3,4,5}', '{1,5}', 'All real numbers'], answer: 0, difficulty: 'Medium', explanation: 'Since domain = {1,2,3,4,5} and f(x) = x, each input equals its output. Range = {1, 2, 3, 4, 5}.' },
    { question: 'Which correctly describes domain vs range?', choices: ['Domain = inputs (x), Range = outputs (y)', 'Domain = outputs (y), Range = inputs (x)', 'Both are the same set', 'Domain is always larger than range'], answer: 0, difficulty: 'Hard', explanation: 'Domain is the set of all valid input values (x-values). Range is the set of all output values (y-values) produced by the function.' },
    { question: 'A function maps every student to their height. A student is 5 feet 4 inches. The height measurement would be part of the:', choices: ['Range', 'Domain', 'Both domain and range', 'Neither'], answer: 0, difficulty: 'Hard', explanation: 'The student is the input (domain). The height is the output (range). The height belongs to the range.' },
  ],
  3: [
    { question: 'Using y = 5x + 2, what is y when x = 4?', choices: ['22', '20', '27', '18'], answer: 0, difficulty: 'Easy', explanation: 'y = 5(4) + 2 = 20 + 2 = 22.' },
    { question: 'A table shows: x: 1,2,3 | y: 9,13,17. What is the rule?', choices: ['y = 4x + 5', 'y = 4x + 3', 'y = 5x + 4', 'y = 3x + 6'], answer: 0, difficulty: 'Easy', explanation: 'Rate of change: (13−9)/(2−1) = 4. So m = 4. Using (1,9): 9 = 4(1)+b → b = 5. Rule: y = 4x + 5.' },
    { question: 'Which ordered pair is in the table for y = −2x + 7?', choices: ['(3, 1)', '(2, 4)', '(1, 6)', '(4, 2)'], answer: 0, difficulty: 'Medium', explanation: 'Check each: (3,1): y = −2(3)+7 = 1 ✓. (2,4): y = −2(2)+7 = 3 ≠ 4. (1,6): y = −2(1)+7 = 5 ≠ 6. (4,2): y = −2(4)+7 = −1 ≠ 2.' },
    { question: 'Table: x: 0,1,2,3 | y: 6,4,2,0. What is the equation?', choices: ['y = −2x + 6', 'y = 2x + 6', 'y = −6x + 2', 'y = −2x − 6'], answer: 0, difficulty: 'Medium', explanation: 'From x=0: b=6. Rate: (4−6)/(1−0) = −2. Equation: y = −2x + 6.' },
    { question: 'A table has x: −2, 0, 2 and y: −3, 1, 5. What is the y-value when x = 10?', choices: ['21', '19', '23', '17'], answer: 0, difficulty: 'Hard', explanation: 'Slope: (1−(−3))/(0−(−2)) = 4/2 = 2. b = 1 (when x=0, y=1). Equation: y = 2x+1. When x=10: y = 21.' },
    { question: 'Table rule y = (1/2)x − 3. Which x gives y = 2?', choices: ['x = 10', 'x = 8', 'x = 5', 'x = 4'], answer: 0, difficulty: 'Hard', explanation: '2 = (1/2)x − 3 → 5 = (1/2)x → x = 10.' },
  ],
  4: [
    { question: 'Which quadrant contains the point (−4, 7)?', choices: ['Quadrant II', 'Quadrant I', 'Quadrant III', 'Quadrant IV'], answer: 0, difficulty: 'Easy', explanation: 'Quadrant II has negative x and positive y. (−4, 7) has x = −4 (neg) and y = 7 (pos) → Quadrant II.' },
    { question: 'What is the x-intercept of y = 3x − 9?', choices: ['(3, 0)', '(0, −9)', '(9, 0)', '(−3, 0)'], answer: 0, difficulty: 'Easy', explanation: 'Set y = 0: 0 = 3x − 9 → 3x = 9 → x = 3. x-intercept: (3, 0).' },
    { question: 'Does (−1, 4) lie on the line y = −2x + 2?', choices: ['Yes, because −2(−1)+2 = 4', 'No', 'Cannot determine', 'Only if x > 0'], answer: 0, difficulty: 'Medium', explanation: 'y = −2(−1) + 2 = 2 + 2 = 4. Yes, (−1, 4) IS on the line. Substitute and check.' },
    { question: 'A line has x-intercept (6, 0) and y-intercept (0, −4). Which point is also on the line?', choices: ['(3, −2)', '(3, 2)', '(6, 4)', '(0, 4)'], answer: 0, difficulty: 'Medium', explanation: 'Slope: (−4−0)/(0−6) = −4/−6 = 2/3. Equation: y = (2/3)x − 4. Check (3, −2): y = (2/3)(3)−4 = 2−4 = −2 ✓.' },
    { question: 'The ordered pair (a, 0) represents:', choices: ['An x-intercept', 'A y-intercept', 'The origin', 'A point with no y-value'], answer: 0, difficulty: 'Hard', explanation: 'When y = 0, the point lies on the x-axis - that is the x-intercept by definition. Y-intercept is (0, b).' },
    { question: 'Line passes through (0, 5) and has slope −2. What is the x-intercept?', choices: ['(5/2, 0)', '(5, 0)', '(2, 0)', '(−5/2, 0)'], answer: 0, difficulty: 'Hard', explanation: 'y = −2x + 5. Set y=0: 0 = −2x+5 → x = 5/2 = 2.5. Point (2.5, 0) is the x-intercept.' },
  ],
  5: [
    { question: 'Table: x: 0,2,4 | y: 3,9,15. What is the rate of change?', choices: ['3', '6', '9', '1.5'], answer: 0, difficulty: 'Easy', explanation: 'Rate = Δy/Δx = (9−3)/(2−0) = 6/2 = 3. Check: (15−9)/(4−2) = 6/2 = 3. Constant rate of change confirms linearity.' },
    { question: 'A car travels 240 miles in 4 hours. What is the rate of change?', choices: ['60 mph', '240 mph', '4 mph', '60 miles'], answer: 0, difficulty: 'Easy', explanation: 'Rate of change = 240 miles / 4 hours = 60 miles per hour. Always include units in your answer.' },
    { question: 'Rate of change through (2, 8) and (7, 23) is:', choices: ['3', '5', '15', '31'], answer: 0, difficulty: 'Medium', explanation: 'Rate = (23−8)/(7−2) = 15/5 = 3. For every 1 unit increase in x, y increases by 3.' },
    { question: 'A linear function has rate of change −4. If y = 20 when x = 0, what is y when x = 3?', choices: ['8', '−8', '32', '−4'], answer: 0, difficulty: 'Medium', explanation: 'y = −4x + 20. When x = 3: y = −4(3) + 20 = −12 + 20 = 8.' },
    { question: 'Two lines: Line A passes through (0,0) and (5,15). Line B passes through (1,4) and (3,10). Which has greater rate of change?', choices: ['They are equal (both m=3)', 'Line A (m=3)', 'Line B (m=3)', 'Line B (m=6)'], answer: 0, difficulty: 'Hard', explanation: 'Line A: m = 15/5 = 3. Line B: m = (10−4)/(3−1) = 6/2 = 3. Both have rate of change = 3. Equal rates of change mean the lines are parallel.' },
    { question: 'A bathtub drains from 50 gallons to 20 gallons in 6 minutes. What is the rate of change?', choices: ['−5 gal/min', '5 gal/min', '−8 gal/min', '−30 gal/min'], answer: 0, difficulty: 'Hard', explanation: 'Rate = (20−50)/6 = −30/6 = −5 gallons per minute. Negative because water is draining (decreasing).' },
  ],
  6: [
    { question: 'What is the slope of a line rising 6 units for every 2 units right?', choices: ['3', '0.33', '8', '12'], answer: 0, difficulty: 'Easy', explanation: 'm = rise/run = 6/2 = 3.' },
    { question: 'A line goes from (0, 0) to (4, −8). What is its slope?', choices: ['−2', '2', '−8', '−0.5'], answer: 0, difficulty: 'Easy', explanation: 'm = (−8−0)/(4−0) = −8/4 = −2. Negative slope means the line falls.' },
    { question: 'What is the slope of the horizontal line y = −7?', choices: ['0', '−7', 'Undefined', '7'], answer: 0, difficulty: 'Medium', explanation: 'Horizontal lines have zero slope. The y-value never changes, so rise = 0. m = 0/run = 0.' },
    { question: 'A line has slope −3/5. Starting at (0, 4), which direction does it go?', choices: ['Down right (falls from left to right)', 'Up right (rises from left to right)', 'Horizontal', 'Vertical'], answer: 0, difficulty: 'Medium', explanation: 'Negative slope means the line falls from left to right. Starting at (0,4), move right 5 and down 3 to get to (5, 1).' },
    { question: 'Which line is steepest?', choices: ['y = −8x', 'y = 5x + 1', 'y = 3x − 2', 'y = (1/2)x'], answer: 0, difficulty: 'Hard', explanation: 'Steepness is |slope|. |−8|=8, |5|=5, |3|=3, |1/2|=0.5. The line with |m|=8, which is y=−8x, is steepest.' },
    { question: 'A ramp rises 4 feet over a horizontal distance of 20 feet. What is the slope (grade)?', choices: ['0.2', '5', '0.05', '16'], answer: 0, difficulty: 'Hard', explanation: 'm = rise/run = 4/20 = 0.2 (or 20%). Slope in construction is called grade and is often expressed as a percentage.' },
  ],
  7: [
    { question: 'What is the slope through (1, 5) and (3, 9)?', choices: ['2', '4', '7', '1/2'], answer: 0, difficulty: 'Easy', explanation: 'm = (9−5)/(3−1) = 4/2 = 2.' },
    { question: 'What is the slope through (0, 0) and (−4, 12)?', choices: ['−3', '3', '−4/12', '12'], answer: 0, difficulty: 'Easy', explanation: 'm = (12−0)/(−4−0) = 12/(−4) = −3.' },
    { question: 'Slope through (−3, −2) and (5, −6) is:', choices: ['−1/2', '1/2', '−4', '−8'], answer: 0, difficulty: 'Medium', explanation: 'm = (−6−(−2))/(5−(−3)) = (−4)/(8) = −1/2.' },
    { question: 'The slope through (2, k) and (8, 4) is −3. Find k.', choices: ['22', '−14', '10', '4'], answer: 0, difficulty: 'Medium', explanation: '−3 = (4−k)/(8−2) = (4−k)/6. Multiply: −18 = 4−k → k = 22.' },
    { question: 'Through (−5, 3) and (1, 3), the slope is:', choices: ['0', '1', 'Undefined', '3'], answer: 0, difficulty: 'Hard', explanation: 'm = (3−3)/(1−(−5)) = 0/6 = 0. Same y-value means horizontal line → slope 0.' },
    { question: 'Line through (a, 6) and (3, −2) has slope −4. Find a.', choices: ['1', '−1', '5', '−5'], answer: 0, difficulty: 'Hard', explanation: '−4 = (−2−6)/(3−a) = −8/(3−a). Cross multiply: −4(3−a) = −8 → −12+4a = −8 → 4a = 4 → a = 1.' },
  ],
  8: [
    { question: 'Which equation represents direct variation?', choices: ['y = 7x', 'y = 7x + 2', 'y = 7 + x', 'y = 7/x'], answer: 0, difficulty: 'Easy', explanation: 'Direct variation has the form y = kx (no added constant, no x in denominator). y = 7x fits with k = 7.' },
    { question: 'y varies directly with x. If y = 30 when x = 6, find k.', choices: ['5', '24', '180', '0.2'], answer: 0, difficulty: 'Easy', explanation: 'k = y/x = 30/6 = 5. The constant of variation is 5.' },
    { question: 'Table: x: 3, 6, 9 | y: 12, 24, 36. What is the direct variation equation?', choices: ['y = 4x', 'y = 3x', 'y = 12x', 'y = x + 9'], answer: 0, difficulty: 'Medium', explanation: 'k = y/x = 12/3 = 4. Check: 24/6 = 4, 36/9 = 4. All ratios equal 4. Equation: y = 4x.' },
    { question: 'y = 6x. When x = 9, y = ?', choices: ['54', '15', '3/2', '1.5'], answer: 0, difficulty: 'Medium', explanation: 'y = 6(9) = 54.' },
    { question: 'If y varies directly with x and y = 45 when x = 9, what is y when x = 7?', choices: ['35', '5', '63', '45'], answer: 0, difficulty: 'Hard', explanation: 'k = 45/9 = 5. Equation: y = 5x. When x=7: y = 35.' },
    { question: 'Does the table show direct variation? x: 2,4,6 | y: 3,5,7', choices: ['No, because y/x is not constant', 'Yes, k=1.5', 'Yes, k=1', 'Cannot determine'], answer: 0, difficulty: 'Hard', explanation: 'y/x: 3/2=1.5, 5/4=1.25, 7/6 ≈ 1.17. Not constant. The pattern is y = x+1, not y=kx. Not direct variation.' },
  ],
  9: [
    { question: 'What is the slope of y = −3x + 7?', choices: ['−3', '7', '3', '−7'], answer: 0, difficulty: 'Easy', explanation: 'In y = mx + b, m = slope. So m = −3.' },
    { question: 'What is the y-intercept of y = (1/2)x − 4?', choices: ['(0, −4)', '(−4, 0)', '(0, 1/2)', '(8, 0)'], answer: 0, difficulty: 'Easy', explanation: 'y-intercept is the point where x=0. b = −4, so y-intercept = (0, −4).' },
    { question: 'Which equation has slope 2 and y-intercept −5?', choices: ['y = 2x − 5', 'y = −5x + 2', 'y = 2x + 5', 'y = 5x − 2'], answer: 0, difficulty: 'Medium', explanation: 'y = mx + b with m=2 and b=−5 gives y = 2x − 5.' },
    { question: 'What is the x-intercept of y = 4x − 8?', choices: ['(2, 0)', '(0, −8)', '(4, 0)', '(8, 0)'], answer: 0, difficulty: 'Medium', explanation: 'Set y=0: 0 = 4x−8 → 8 = 4x → x = 2. x-intercept: (2, 0).' },
    { question: 'The slope of 6x − 2y = 10 in slope-intercept form is:', choices: ['3', '−3', '6', '−5'], answer: 0, difficulty: 'Hard', explanation: 'Solve for y: −2y = −6x + 10 → y = 3x − 5. Slope = 3.' },
    { question: 'Two lines: y = 2x + 3 and y = 2x − 7. What is their relationship?', choices: ['Parallel (same slope)', 'Perpendicular', 'Same line', 'Intersecting at one point'], answer: 0, difficulty: 'Hard', explanation: 'Both have slope 2. Different y-intercepts (3 ≠ −7). Same slope + different intercept = parallel lines that never meet.' },
  ],
  10: [
    { question: 'Point-slope form uses which information?', choices: ['Slope and any point', 'Two points only', 'Y-intercept and slope', 'X-intercept and slope'], answer: 0, difficulty: 'Easy', explanation: 'Point-slope form y − y₁ = m(x − x₁) requires the slope m and any point (x₁, y₁) on the line.' },
    { question: 'Write point-slope form for slope −2 through (3, 5).', choices: ['y − 5 = −2(x − 3)', 'y + 5 = −2(x + 3)', 'y − 3 = −2(x − 5)', 'y = −2x + 5'], answer: 0, difficulty: 'Easy', explanation: 'y − y₁ = m(x − x₁) → y − 5 = −2(x − 3).' },
    { question: 'Convert y − 4 = 3(x − 1) to slope-intercept form.', choices: ['y = 3x + 1', 'y = 3x − 4', 'y = 3x + 4', 'y = x + 3'], answer: 0, difficulty: 'Medium', explanation: 'y − 4 = 3x − 3 → y = 3x − 3 + 4 = 3x + 1.' },
    { question: 'Write an equation through (−2, 6) and (4, −3).', choices: ['y = −(3/2)x + 3', 'y = (3/2)x + 3', 'y = −(3/2)x − 3', 'y = (2/3)x + 3'], answer: 0, difficulty: 'Medium', explanation: 'm = (−3−6)/(4−(−2)) = −9/6 = −3/2. Using (−2,6): y−6 = −(3/2)(x+2) → y = −(3/2)x − 3 + 6 = −(3/2)x + 3.' },
    { question: 'Which form is most useful when you know slope and a non-y-intercept point?', choices: ['Point-slope', 'Standard form', 'Slope-intercept', 'Vertex form'], answer: 0, difficulty: 'Hard', explanation: 'Point-slope form y − y₁ = m(x − x₁) is designed for when you have slope and any point. Slope-intercept requires the y-intercept specifically.' },
    { question: 'Using point-slope, the equation through (6, 2) with slope 1/3 simplifies to:', choices: ['y = (1/3)x', 'y = (1/3)x + 4', 'y = (1/3)x − 4', 'y = 3x − 2'], answer: 0, difficulty: 'Hard', explanation: 'y−2 = (1/3)(x−6) → y = (1/3)x − 2 + 2 = (1/3)x.' },
  ],
  11: [
    { question: 'What is the standard form of a linear equation?', choices: ['Ax + By = C', 'y = mx + b', 'y − y₁ = m(x − x₁)', 'y = kx'], answer: 0, difficulty: 'Easy', explanation: 'Standard form is Ax + By = C, where A, B, C are integers and A ≥ 0.' },
    { question: 'What is the y-intercept of 3x + y = 12?', choices: ['12', '4', '3', '−12'], answer: 0, difficulty: 'Easy', explanation: 'Set x=0: y = 12. Y-intercept is (0, 12), value is 12.' },
    { question: 'Convert y = 3x − 4 to standard form.', choices: ['3x − y = 4', '3x + y = 4', '−3x + y = −4', '3x − y = −4'], answer: 0, difficulty: 'Medium', explanation: 'Subtract 3x: −3x + y = −4. Multiply by −1: 3x − y = 4. A must be positive.' },
    { question: 'What is the x-intercept of 4x + 3y = 24?', choices: ['(6, 0)', '(0, 8)', '(4, 0)', '(24, 0)'], answer: 0, difficulty: 'Medium', explanation: 'Set y=0: 4x = 24 → x = 6. X-intercept: (6, 0).' },
    { question: 'Which line in standard form has slope −2?', choices: ['2x + y = 5', 'x + 2y = 6', '2x − y = 3', 'x − 2y = 4'], answer: 0, difficulty: 'Hard', explanation: 'Convert 2x + y = 5: y = −2x + 5. Slope = −2 ✓.' },
    { question: 'The line −4x + 2y = 8 written in standard form with positive leading coefficient is:', choices: ['2x − y = −4', '−4x + 2y = 8', '4x − 2y = −8', '2x + y = 4'], answer: 0, difficulty: 'Hard', explanation: 'Multiply by −1: 4x − 2y = −8. Divide by 2: 2x − y = −4. A=2 > 0 ✓, integers ✓.' },
  ],
  12: [
    { question: 'Two lines are parallel if they have:', choices: ['Same slope, different y-intercepts', 'Different slopes, same y-intercept', 'Same slope and same y-intercept', 'Slopes that multiply to −1'], answer: 0, difficulty: 'Easy', explanation: 'Parallel lines: same slope (m₁ = m₂), different y-intercepts. They never intersect.' },
    { question: 'What slope is perpendicular to m = 4?', choices: ['−1/4', '1/4', '−4', '4'], answer: 0, difficulty: 'Easy', explanation: 'Perpendicular slopes are negative reciprocals. Flip 4 to get 1/4, then negate: −1/4. Product: 4 × (−1/4) = −1 ✓.' },
    { question: 'Are y = (2/3)x + 1 and y = −(3/2)x − 5 perpendicular?', choices: ['Yes, slopes multiply to −1', 'No, they have different y-intercepts', 'Yes, they have different slopes', 'No, the slopes must be equal'], answer: 0, difficulty: 'Medium', explanation: 'm₁ = 2/3, m₂ = −3/2. Product: (2/3)(−3/2) = −6/6 = −1 ✓. Perpendicular!' },
    { question: 'A line parallel to y = −5x + 8 through (0, 3) has equation:', choices: ['y = −5x + 3', 'y = 5x + 3', 'y = −5x + 8', 'y = (1/5)x + 3'], answer: 0, difficulty: 'Medium', explanation: 'Parallel → same slope m = −5. Through (0,3) → b = 3. Equation: y = −5x + 3.' },
    { question: 'Which pair of lines is parallel?', choices: ['y = 3x + 1 and 3x − y = 5', 'y = 2x and y = −(1/2)x', 'y = x + 1 and y = −x + 1', 'y = 4 and x = 4'], answer: 0, difficulty: 'Hard', explanation: '3x − y = 5 → y = 3x − 5. Both have slope 3 ✓ and different y-intercepts. Parallel.' },
    { question: 'A line perpendicular to 2x − 6y = 12 through (3, 1) has equation:', choices: ['y = −3x + 10', 'y = (1/3)x', 'y = 3x − 8', 'y = −(1/3)x + 2'], answer: 0, difficulty: 'Hard', explanation: 'Convert: 2x−6y=12 → y=(1/3)x−2. Slope = 1/3. Perp slope = −3. Through (3,1): y−1=−3(x−3) → y = −3x+10.' },
  ],
  13: [
    { question: 'Write the equation with slope 5 and y-intercept −2.', choices: ['y = 5x − 2', 'y = −2x + 5', 'y = 5x + 2', 'y = −5x − 2'], answer: 0, difficulty: 'Easy', explanation: 'y = mx + b with m=5, b=−2: y = 5x − 2.' },
    { question: 'Write the equation through (0, 4) with slope −1.', choices: ['y = −x + 4', 'y = x + 4', 'y = −4x + 1', 'y = −x − 4'], answer: 0, difficulty: 'Easy', explanation: 'Since x=0 is given, b=4 directly. y = mx + b = −x + 4.' },
    { question: 'Write the equation through (2, 7) and (6, 15).', choices: ['y = 2x + 3', 'y = 3x + 2', 'y = 2x − 3', 'y = 4x − 1'], answer: 0, difficulty: 'Medium', explanation: 'm = (15−7)/(6−2) = 8/4 = 2. Using (2,7): 7=2(2)+b → b=3. Equation: y=2x+3.' },
    { question: 'Table: x: 1,3,5 | y: −1,5,11. Write the equation.', choices: ['y = 3x − 4', 'y = 2x − 3', 'y = 3x + 4', 'y = 6x − 7'], answer: 0, difficulty: 'Medium', explanation: 'm = (5−(−1))/(3−1) = 6/2 = 3. Using (1,−1): −1=3(1)+b → b=−4. y=3x−4.' },
    { question: 'For slope 2 through (−1, 3): which slope-intercept form is correct?', choices: ['y = 2x + 5', 'y = 2x + 1', 'y = 2x − 5', 'y = 2x + 3'], answer: 0, difficulty: 'Hard', explanation: 'y−3=2(x+1) → y=2x+2+3=2x+5.' },
    { question: 'A line passes through (4, 0) and has y-intercept 6. Write the equation.', choices: ['y = −(3/2)x + 6', 'y = (3/2)x + 6', 'y = −(2/3)x + 6', 'y = (2/3)x + 6'], answer: 0, difficulty: 'Hard', explanation: 'Points: (4, 0) and (0, 6). m = (6−0)/(0−4) = −6/4 = −3/2. b = 6. y = −(3/2)x + 6.' },
  ],
  14: [
    { question: 'In C = 12h + 50 (C=cost, h=hours), what does 12 represent?', choices: ['Cost per hour', 'Fixed cost', 'Total hours', 'Initial cost'], answer: 0, difficulty: 'Easy', explanation: 'The slope 12 is the rate of change: cost increases $12 per hour. It is the per-unit cost.' },
    { question: 'In T = 3.5n + 15 (T=time in min, n=number of students), what is the starting time?', choices: ['15 minutes', '3.5 minutes', '0 minutes', '18.5 minutes'], answer: 0, difficulty: 'Easy', explanation: 'The y-intercept b = 15 means when n=0 students, time = 15 minutes. This is the initial/base time.' },
    { question: 'If temperature T = −2h + 60 (h=hours after noon), when is T = 40°?', choices: ['h = 10', 'h = 20', 'h = 30', 'h = 5'], answer: 0, difficulty: 'Medium', explanation: '40 = −2h + 60 → −20 = −2h → h = 10. 10 hours after noon = 10:00 PM.' },
    { question: 'A model shows profit P = 5x − 200 where x = units sold. How many units for break even?', choices: ['40 units', '200 units', '5 units', '195 units'], answer: 0, difficulty: 'Medium', explanation: 'Break even: P = 0. 0 = 5x − 200 → 5x = 200 → x = 40 units.' },
    { question: 'Weight W = −0.5t + 200 (t=weeks of diet). After how many weeks is W = 165?', choices: ['70 weeks', '35 weeks', '165 weeks', '7 weeks'], answer: 0, difficulty: 'Hard', explanation: '165 = −0.5t + 200 → −35 = −0.5t → t = 70 weeks.' },
    { question: 'Two phone plans: Plan A costs 0.05m + 10 (m=minutes). Plan B costs 0.03m + 16. When do they cost the same?', choices: ['m = 300', 'm = 600', 'm = 200', 'm = 400'], answer: 0, difficulty: 'Hard', explanation: 'Set equal: 0.05m + 10 = 0.03m + 16 → 0.02m = 6 → m = 300 minutes.' },
  ],
};

export const LESSON_QUIZZES = {
  1: [
    { question: 'Every function is a relation, but not every relation is a function. This is because:', choices: ['Functions require each input to have exactly one output', 'Relations have more variables', 'Functions must be linear', 'Relations allow repeated outputs'], answer: 0, xp: 10 },
    { question: 'f(x) = −3x + 2. Find f(−4).', choices: ['14', '10', '−10', '−14'], answer: 0, xp: 10 },
    { question: 'Which equation defines y as a function of x?', choices: ['y = x²', 'x = y²', 'x² + y² = 9', 'x = |y|'], answer: 0, xp: 15 },
    { question: 'The function h(t) = −16t² + 64t models height. What is h(2)?', choices: ['64', '128', '0', '32'], answer: 0, xp: 15 },
    { question: 'If f(3) = 10 and f(x) = 2x + b, find b.', choices: ['4', '13', '7', '−4'], answer: 0, xp: 20 },
  ],
  2: [
    { question: 'The range of f(x) = 3x − 1 for domain {0,1,2} is:', choices: ['{−1,2,5}', '{0,1,2}', '{3,6,9}', '{1,2,3}'], answer: 0, xp: 10 },
    { question: 'What does the domain represent in a real-world function?', choices: ['All valid input values', 'All possible outputs', 'The slope', 'The y-intercept'], answer: 0, xp: 10 },
    { question: 'A function maps grades to GPA points: A→4, B→3, C→2, D→1. What is the range?', choices: ['{1,2,3,4}', '{A,B,C,D}', '{0,1,2,3,4}', '{A,B,C,D,F}'], answer: 0, xp: 15 },
    { question: 'For h(x) = 7x, domain restricted to {−1,0,1}, the range is:', choices: ['{−7,0,7}', '{0,7,14}', '{−1,0,1}', '{7,0,−7}'], answer: 0, xp: 15 },
    { question: 'Domain {−3,−1,1,3}, function y = |x|. Range is:', choices: ['{1,3}', '{−3,−1,1,3}', '{0,1,3}', '{1,2,3}'], answer: 0, xp: 20 },
  ],
  3: [
    { question: 'Table: x: 2,4,6 | y: 1,3,5. The equation is:', choices: ['y = x − 1', 'y = 2x − 3', 'y = x + 1', 'y = 2x + 1'], answer: 0, xp: 10 },
    { question: 'For y = −4x + 10, the y-value when x = 2.5 is:', choices: ['0', '5', '−10', '20'], answer: 0, xp: 10 },
    { question: 'A table shows equal increases of 6 in y for each increase of 2 in x. The slope is:', choices: ['3', '6', '12', '1/3'], answer: 0, xp: 15 },
    { question: 'The next term in table x:1,2,3,4,? with y:5,9,13,17,? follows the rule y=4x+1. The ? is:', choices: ['21', '20', '25', '22'], answer: 0, xp: 15 },
    { question: 'Which table matches y = 3x − 2? Check x=0 and x=1.', choices: ['x:0→−2, x:1→1', 'x:1→1 only', 'x:1→3', 'x:2→4'], answer: 0, xp: 20 },
  ],
  4: [
    { question: 'The point (0, b) on a linear equation represents the:', choices: ['y-intercept', 'x-intercept', 'slope', 'origin'], answer: 0, xp: 10 },
    { question: 'If a point is in Quadrant III, both coordinates are:', choices: ['Negative', 'Positive', 'x is positive, y is negative', 'x is negative, y is positive'], answer: 0, xp: 10 },
    { question: 'Graph of y = x + 2 passes through:', choices: ['(0,2) and (−2,0)', '(2,0) and (0,−2)', '(0,−2) and (2,0)', '(−2,2) and (2,−2)'], answer: 0, xp: 15 },
    { question: 'How many points are needed to uniquely define a line?', choices: ['2', '1', '3', '4'], answer: 0, xp: 15 },
    { question: 'Line crosses x-axis at x=5 and y-axis at y=−10. Its slope is:', choices: ['2', '−2', '1/2', '−1/2'], answer: 0, xp: 20 },
  ],
  5: [
    { question: 'Rate of change in a linear function is always:', choices: ['Constant', 'Increasing', 'Zero', 'Positive'], answer: 0, xp: 10 },
    { question: 'Units for rate of change when x=days and y=dollars are:', choices: ['Dollars per day', 'Days per dollar', 'Days', 'Dollars'], answer: 0, xp: 10 },
    { question: 'Table: x:0,3,6 | y:2,8,14. Rate of change is:', choices: ['2', '6', '3', '4'], answer: 0, xp: 15 },
    { question: 'A negative rate of change means:', choices: ['Output decreases as input increases', 'Output increases as input increases', 'The function is not linear', 'Output is always negative'], answer: 0, xp: 15 },
    { question: 'Which situation has the greatest rate of change? A: $3 per item. B: table x:1→5,3→11. C: y=2x+7', choices: ['B (rate=3)', 'A (rate=3)', 'C (rate=2)', 'All equal'], answer: 0, xp: 20 },
  ],
  6: [
    { question: 'Slope = rise/run. A rise of −6 and run of 3 gives slope:', choices: ['−2', '2', '−18', '0.5'], answer: 0, xp: 10 },
    { question: 'A vertical line has slope:', choices: ['Undefined', 'Zero', '1', '−1'], answer: 0, xp: 10 },
    { question: 'Which slope indicates a line falling steeply from left to right?', choices: ['−7', '7', '0', '1'], answer: 0, xp: 15 },
    { question: 'Slope of a line that rises 1 unit for every 5 right is:', choices: ['1/5', '5', '5/1', '−1/5'], answer: 0, xp: 15 },
    { question: 'A wheelchair ramp rises 1.5 ft over 18 ft. Slope =', choices: ['0.083', '12', '1.5', '27'], answer: 0, xp: 20 },
  ],
  7: [
    { question: 'Slope formula is:', choices: ['(y₂−y₁)/(x₂−x₁)', '(x₂−x₁)/(y₂−y₁)', '(y₁+y₂)/(x₁+x₂)', 'y₂/x₂'], answer: 0, xp: 10 },
    { question: 'Slope through (0,0) and (5,10) is:', choices: ['2', '10', '0.5', '5'], answer: 0, xp: 10 },
    { question: 'Through (−2,3) and (4,−9), slope is:', choices: ['−2', '2', '−6', '6'], answer: 0, xp: 15 },
    { question: 'If slope through (x,4) and (2,10) is 3, x =', choices: ['0', '4', '−2', '6'], answer: 0, xp: 15 },
    { question: 'Slope through (a, 2a) and (3, 6) when a=2 is:', choices: ['2', '4', '1', '3'], answer: 0, xp: 20 },
  ],
  8: [
    { question: 'Direct variation always passes through:', choices: ['The origin (0,0)', 'The y-intercept (0,b)', 'The x-axis', 'The second quadrant'], answer: 0, xp: 10 },
    { question: 'In y = kx, k is called:', choices: ['Constant of variation', 'Y-intercept', 'Slope formula', 'Unit rate only'], answer: 0, xp: 10 },
    { question: 'y = 9 when x = 3 in direct variation. y when x=8 is:', choices: ['24', '3', '72', '2.67'], answer: 0, xp: 15 },
    { question: 'Which table does NOT show direct variation? A: 1→3,2→6 B: 1→5,2→9 C: 2→8,3→12 D: 4→12,6→18', choices: ['B (1→5, 2→9, k not constant)', 'A', 'C', 'D'], answer: 0, xp: 15 },
    { question: 'Distance d varies directly with time t at 65 mph. How far in 3.5 hours?', choices: ['227.5 miles', '65 miles', '3.5 miles', '195 miles'], answer: 0, xp: 20 },
  ],
  9: [
    { question: 'In y = mx + b, b represents the:', choices: ['Y-intercept', 'Slope', 'X-intercept', 'Rate of change'], answer: 0, xp: 10 },
    { question: 'Write in slope-intercept form: −2x + y = 7', choices: ['y = 2x + 7', 'y = −2x + 7', 'y = 2x − 7', 'y = 7x − 2'], answer: 0, xp: 10 },
    { question: 'Slope and y-intercept of y = −(4/3)x + 6:', choices: ['m=−4/3, b=6', 'm=4/3, b=6', 'm=−4/3, b=−6', 'm=6, b=−4/3'], answer: 0, xp: 15 },
    { question: 'Which does NOT belong to y = 3x − 2?', choices: ['(0, 2)', '(0, −2)', '(1, 1)', '(2, 4)'], answer: 0, xp: 15 },
    { question: 'A line with slope 0 and y-intercept −3 is:', choices: ['y = −3', 'x = −3', 'y = −3x', 'y = 3'], answer: 0, xp: 20 },
  ],
  10: [
    { question: 'Point-slope form is:', choices: ['y − y₁ = m(x − x₁)', 'y = mx + b', 'Ax + By = C', 'y/x = k'], answer: 0, xp: 10 },
    { question: 'Point-slope form for slope 4 through (1, 3):', choices: ['y − 3 = 4(x − 1)', 'y + 3 = 4(x + 1)', 'y − 1 = 4(x − 3)', 'y = 4x + 3'], answer: 0, xp: 10 },
    { question: 'y − 2 = −5(x + 3) in slope-intercept form:', choices: ['y = −5x − 13', 'y = −5x + 5', 'y = 5x − 13', 'y = −5x − 17'], answer: 0, xp: 15 },
    { question: 'Through (0,5) and (2,1), point-slope form using (0,5):', choices: ['y − 5 = −2(x − 0)', 'y + 5 = −2x', 'y − 5 = 2x', 'y = −2x'], answer: 0, xp: 15 },
    { question: 'A line through (3,1) has same slope as y=4x+7. Equation:', choices: ['y = 4x − 11', 'y = 4x + 1', 'y = −(1/4)x + 2', 'y = 4x + 7'], answer: 0, xp: 20 },
  ],
  11: [
    { question: 'Standard form has A, B, C as:', choices: ['Integers', 'Fractions', 'Decimals', 'Any real numbers'], answer: 0, xp: 10 },
    { question: 'X-intercept of 2x + 5y = 20:', choices: ['(10, 0)', '(0, 4)', '(5, 0)', '(20, 0)'], answer: 0, xp: 10 },
    { question: 'In standard form, which condition must hold for A?', choices: ['A ≥ 0 (non-negative)', 'A > 0 (strictly positive)', 'A can be any integer', 'A must be 1'], answer: 0, xp: 15 },
    { question: 'y = −(1/2)x + 3 in standard form:', choices: ['x + 2y = 6', '2x + y = 6', 'x − 2y = 6', '2x − y = 6'], answer: 0, xp: 15 },
    { question: 'Which gives x-intercept (−4, 0) and y-intercept (0, 2)?', choices: ['x − 2y = −4', '2x − y = −8', 'x + 2y = −4', '2x + y = 4'], answer: 0, xp: 20 },
  ],
  12: [
    { question: 'Parallel lines have:', choices: ['Equal slopes', 'Slopes that multiply to −1', 'Equal y-intercepts', 'Different slopes'], answer: 0, xp: 10 },
    { question: 'Slope perpendicular to m = −2/5:', choices: ['5/2', '−5/2', '2/5', '−2/5'], answer: 0, xp: 10 },
    { question: 'Is y = 3x + 4 parallel to 6x − 2y = 10?', choices: ['Yes, both have slope 3', 'No, different slopes', 'Yes, same y-intercept', 'No, they intersect'], answer: 0, xp: 15 },
    { question: 'A line perpendicular to y = x passes through origin. It is:', choices: ['y = −x', 'y = x', 'y = 1/x', 'x = 1'], answer: 0, xp: 15 },
    { question: 'Equation perpendicular to 3x − y = 6 through (3, 4):', choices: ['y = −(1/3)x + 5', 'y = 3x − 5', 'y = (1/3)x + 3', 'y = −3x + 13'], answer: 0, xp: 20 },
  ],
  13: [
    { question: 'To write a linear equation you need at minimum:', choices: ['Slope and one point', 'Two y-values', 'The x-intercept only', 'A table of 5 values'], answer: 0, xp: 10 },
    { question: 'Equation through (0, −6) with slope 4:', choices: ['y = 4x − 6', 'y = −6x + 4', 'y = 4x + 6', 'y = −6x − 4'], answer: 0, xp: 10 },
    { question: 'Standard form through (1, 2) and (3, 8):', choices: ['3x − y = 1', '3x + y = 1', 'x − 3y = 1', 'x + 3y = 7'], answer: 0, xp: 15 },
    { question: 'Table: x:−1,0,1 | y:2,5,8. Equation:', choices: ['y = 3x + 5', 'y = 2x + 3', 'y = 3x + 2', 'y = 5x + 3'], answer: 0, xp: 15 },
    { question: 'Equation through (−3, 1) parallel to 2x + y = 7:', choices: ['y = −2x − 5', 'y = 2x + 7', 'y = (1/2)x + 5/2', 'y = −2x + 5'], answer: 0, xp: 20 },
  ],
  14: [
    { question: 'In a linear model, slope represents:', choices: ['Rate of change (per unit)', 'Starting value', 'Maximum output', 'Total output'], answer: 0, xp: 10 },
    { question: 'In C = 0.25m + 5 (C=cost, m=minutes), the base fee is:', choices: ['$5', '$0.25', '$5.25', '$1'], answer: 0, xp: 10 },
    { question: 'Profit P = 8x − 400. How many units for $800 profit?', choices: ['150', '100', '50', '400'], answer: 0, xp: 15 },
    { question: 'A model predicts sales S = 50t + 300 (t=months). Sales after 1 year (t=12):', choices: ['900', '600', '300', '1200'], answer: 0, xp: 15 },
    { question: 'When is a linear model NOT a good fit?', choices: ['When data curves or grows exponentially', 'When rate of change is constant', 'When the line passes through origin', 'When slope is negative'], answer: 0, xp: 20 },
  ],
};

export const QUIZ_QUESTIONS = [
  { question: 'Which set of ordered pairs does NOT represent a function?', choices: ['{(1,3),(1,5),(2,6)}', '{(1,3),(2,3),(3,3)}', '{(1,2),(2,4),(3,6)}', '{(0,0),(1,1),(2,4)}'], answer: 0, xp: 8 },
  { question: 'f(x) = −2x + 9. Find f(−3).', choices: ['15', '3', '−15', '12'], answer: 0, xp: 8 },
  { question: 'Domain of {(−2,5),(0,7),(3,9)} is:', choices: ['{−2,0,3}', '{5,7,9}', '{−2,0,3,5,7,9}', '{0,7}'], answer: 0, xp: 8 },
  { question: 'Range of f(x)=x+4 for domain {−1,0,1,2}:', choices: ['{3,4,5,6}', '{−1,0,1,2}', '{5,6,7,8}', '{3,5,7}'], answer: 0, xp: 8 },
  { question: 'Rate of change from table x:1,3,5 | y:4,10,16:', choices: ['3', '6', '2', '4'], answer: 0, xp: 8 },
  { question: 'Slope through (−1, 4) and (3, −4):', choices: ['−2', '2', '−8', '0.5'], answer: 0, xp: 8 },
  { question: 'Which table shows direct variation?', choices: ['x:1→5,2→10,4→20', 'x:1→6,2→11,3→16', 'x:2→5,4→7,6→9', 'x:1→3,2→5,3→7'], answer: 0, xp: 8 },
  { question: 'Constant of variation k when y=21 and x=3:', choices: ['7', '18', '63', '0.14'], answer: 0, xp: 8 },
  { question: 'Slope and y-intercept of y = −4x + 9:', choices: ['m=−4, b=9', 'm=9, b=−4', 'm=4, b=9', 'm=−4, b=−9'], answer: 0, xp: 10 },
  { question: 'Which point is on y = 3x − 5?', choices: ['(3, 4)', '(2, 1)', '(1, 3)', '(0, 5)'], answer: 0, xp: 10 },
  { question: 'Point-slope form for m=−1 through (4, 2):', choices: ['y − 2 = −1(x − 4)', 'y + 2 = −1(x + 4)', 'y − 4 = −1(x − 2)', 'y = −x + 4'], answer: 0, xp: 10 },
  { question: 'Convert y + 3 = 2(x − 5) to slope-intercept:', choices: ['y = 2x − 13', 'y = 2x − 3', 'y = 2x + 7', 'y = 2x − 7'], answer: 0, xp: 10 },
  { question: 'X-intercept of 3x + 4y = 24:', choices: ['(8, 0)', '(0, 6)', '(6, 0)', '(4, 0)'], answer: 0, xp: 10 },
  { question: 'Standard form of y = (2/3)x − 4:', choices: ['2x − 3y = 12', '3x − 2y = 12', '2x + 3y = −12', '−2x + 3y = 12'], answer: 0, xp: 10 },
  { question: 'Lines y = 5x − 2 and y = 5x + 7 are:', choices: ['Parallel', 'Perpendicular', 'The same line', 'Intersecting at origin'], answer: 0, xp: 10 },
  { question: 'Slope perpendicular to y = −(3/4)x + 1:', choices: ['4/3', '−4/3', '3/4', '−3/4'], answer: 0, xp: 12 },
  { question: 'Equation parallel to y = 6x − 3 through (0, 5):', choices: ['y = 6x + 5', 'y = 6x − 3', 'y = −(1/6)x + 5', 'y = 6x'], answer: 0, xp: 12 },
  { question: 'In cost model C = 15h + 80, $80 represents:', choices: ['Fixed cost/starting fee', 'Hourly rate', 'Total hours', 'Variable cost'], answer: 0, xp: 12 },
  { question: 'P = 12x − 360; break-even point (P=0) at x=', choices: ['30 units', '12 units', '360 units', '348 units'], answer: 0, xp: 12 },
  { question: 'Distance model d = 60t. Hours needed for 450 miles:', choices: ['7.5 hrs', '60 hrs', '390 hrs', '27,000 hrs'], answer: 0, xp: 12 },
  { question: 'Slope through (a, 3) and (4, 11) is 4. Find a.', choices: ['2', '6', '0', '−2'], answer: 0, xp: 15 },
  { question: 'Write standard form through (2,3) and (−1,9):', choices: ['2x + y = 7', '2x − y = −7', '−2x + y = 7', 'x + 2y = 7'], answer: 0, xp: 15 },
  { question: 'Equation perpendicular to x − 2y = 6 through (4, 1):', choices: ['y = −2x + 9', 'y = (1/2)x − 1', 'y = 2x − 7', 'y = −2x + 1'], answer: 0, xp: 15 },
  { question: 'Temperature drops 3°F/hour from 72°F. When does it hit 45°F?', choices: ['9 hours', '3 hours', '27 hours', '15 hours'], answer: 0, xp: 15 },
  { question: 'A linear function has f(2)=5 and f(6)=13. Find f(10).', choices: ['21', '25', '17', '29'], answer: 0, xp: 20 },
];
