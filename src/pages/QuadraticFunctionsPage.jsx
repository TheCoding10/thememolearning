import { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { useAppContext } from '../context/AppContext.jsx';
import { ACTIONS } from '../context/appReducer.js';
import { HEART_TOKEN_COST } from '../data/constants.js';
import { LESSONS_LIST, LESSON_EXAMPLES, LESSON_PRACTICE, LESSON_QUIZZES, QUIZ_QUESTIONS } from '../data/quadraticData.js';

// ─── LESSON CONCEPT DATA ──────────────────────────────────────────────────────
const LESSON_CONTENT = {
  1: {
    badge: 'Core Concept', badgeBg: '#dbeafe', badgeColor: '#1d4ed8',
    intro: 'A quadratic function is any function of the form f(x) = ax² + bx + c where a ≠ 0. Its graph is a U-shaped curve called a parabola - one of the most important curves in mathematics, physics, and engineering.',
    paragraphs: [
      'The coefficient "a" is the most critical number in the equation. If a > 0, the parabola opens upward and has a minimum point. If a < 0, it opens downward and has a maximum point. The larger the absolute value of a, the narrower the parabola; the smaller, the wider. Every subsequent technique in this unit hinges on correctly identifying a, b, and c from the equation.',
      'The vertex is the parabola\'s turning point - its highest or lowest point. The axis of symmetry is the vertical line x = −b/(2a) that passes through the vertex, dividing the parabola into two mirror-image halves. Because of this symmetry, every point on the parabola has a mirror image on the other side of the axis. You can exploit this to graph faster: compute points on one side, then reflect.',
      'The five key features of every parabola are: vertex, axis of symmetry, y-intercept, x-intercept(s) (if any), and direction of opening. Identifying all five from the equation - before drawing a single point - is the professional way to approach graphing. The y-intercept is always (0, c). The x-intercepts, if they exist, are found by setting f(x) = 0 and solving - that\'s the equation ax² + bx + c = 0, which is what the rest of this unit is dedicated to solving.',
    ],
    greenTitle: '✅ Key quadratic facts:',
    greenItems: ['f(x) = ax²+bx+c with a ≠ 0 (quadratic, not linear)', 'a > 0: opens UP, minimum vertex; a < 0: opens DOWN, maximum vertex', 'Axis of symmetry: x = −b/(2a)', 'Vertex: plug axis x into f(x) to get y-coordinate'],
    redTitle: '❌ Common beginning errors:',
    redItems: ['Calling y = 3x + 2 a quadratic (it has no x² term)', 'Forgetting the ± in the axis of symmetry formula', 'Finding vertex only - missing axis, intercepts, direction', 'Confusing the vertex x-value with the axis of symmetry formula'],
    visualIcon: '⛰️', visualTitle: 'Parabola anatomy',
    visualEquation: 'f(x)=x²−4x+3: vertex(2,−1), axis x=2, opens UP',
    visualBody: 'The axis cuts the parabola into two symmetric halves. Every feature is derivable from a, b, c.',
    insightTitle: 'Identify "a" before anything else',
    insightBody: 'Before computing anything, look at "a." Its sign tells you immediately whether the vertex is a max or min, which determines the range of the function. Everything else - intercepts, width, transformations - builds from this single number.',
  },
  2: {
    badge: 'Graphing', badgeBg: '#d1fae5', badgeColor: '#065f46',
    intro: 'Graphing a parabola from standard form is a five-step process: find the axis, compute the vertex, find intercepts, plot symmetric points, draw the curve. This systematic approach works every time.',
    paragraphs: [
      'The axis of symmetry x = −b/(2a) is the starting point of every graph. From it, you get the vertex x-coordinate for free. Plug it back into f(x) to find the vertex y-coordinate. The vertex is either the lowest (a > 0) or highest (a < 0) point of the entire graph, so it anchors everything else.',
      'The y-intercept is always (0, c) - set x = 0 and c is all that remains. Its mirror image across the axis of symmetry is a free extra point. For x-intercepts, set f(x) = 0. The discriminant b² − 4ac tells you in advance whether there will be 0, 1, or 2 x-intercepts - compute it first to avoid wasted work. Two x-intercepts are symmetric about the axis.',
      'The number of x-intercepts profoundly affects the graph\'s shape and position. With two x-intercepts, the vertex is between them and below (a>0) or above (a<0) the x-axis. With no x-intercepts, the entire graph is above (a>0) or below (a<0) the x-axis. With exactly one x-intercept, the vertex sits exactly on the x-axis. Reading these scenarios from the discriminant before graphing gives you the complete picture instantly.',
    ],
    greenTitle: '✅ Graphing checklist:',
    greenItems: ['Step 1: axis x=−b/(2a)', 'Step 2: vertex (x, f(x))', 'Step 3: y-intercept (0, c) and its mirror', 'Step 4: x-intercepts (set f(x)=0)'],
    redTitle: '❌ Graphing errors:',
    redItems: ['Computing axis but forgetting to find vertex y-value', 'Plotting only the vertex without symmetric points', 'Using b/2a instead of −b/2a for the axis', 'Connecting points with straight lines instead of a smooth curve'],
    visualIcon: '📊', visualTitle: 'Five-feature graph',
    visualEquation: 'y=x²+2x−3: axis x=−1, vertex(−1,−4), y-int(0,−3), x-int(1,0)(−3,0)',
    visualBody: 'All five features extracted from the equation before plotting a single point.',
    insightTitle: 'Check the discriminant before finding x-intercepts',
    insightBody: 'Computing b²−4ac takes three seconds and tells you whether setting f(x)=0 will yield 0, 1, or 2 solutions. If D < 0, skip the x-intercept step entirely and note the graph stays entirely above/below the x-axis.',
  },
  3: {
    badge: 'Vertex Form', badgeBg: '#fef3c7', badgeColor: '#b45309',
    intro: 'Vertex form f(x) = a(x − h)² + k makes the vertex (h, k) immediately visible. It is the preferred form for graphing transformations, reading maximum/minimum values, and writing equations from graphs.',
    paragraphs: [
      'The sign trap in vertex form trips up many students. In f(x) = a(x − h)² + k, the vertex is (h, k). But if the equation shows (x + 3), that is (x − (−3)), so h = −3. The vertex x-coordinate is always the OPPOSITE sign of what appears in the parentheses. Get this right every time by always rewriting (x + p) as (x − (−p)) to identify h = −p explicitly.',
      'Transformations from the parent y = x² are all encoded in vertex form. Replacing x with (x − h) shifts the graph horizontally by h units: right if h > 0, left if h < 0. Adding k shifts it vertically: up if k > 0, down if k < 0. Multiplying by a stretches (|a| > 1) or compresses (|a| < 1) the parabola, and flips it if a < 0. These four transformations are completely independent of each other.',
      'Converting from standard form to vertex form requires completing the square (Lesson 6), but converting from vertex form to standard form is just algebraic expansion. Expanding (x − h)² = x² − 2hx + h² and distributing a gives the standard form coefficients directly. This connection - vertex form ↔ standard form - is why completing the square is so powerful: it gives you the vertex without any formulas.',
    ],
    greenTitle: '✅ Vertex form guide:',
    greenItems: ['f(x)=a(x−h)²+k → vertex (h,k), axis x=h', 'Sign of h: OPPOSITE of what appears in parentheses', 'k is the MAX (a<0) or MIN (a>0) value of f', 'Expand to convert to standard form'],
    redTitle: '❌ Vertex form errors:',
    redItems: ['(x+3)²+1 → vertex (3,1) WRONG - vertex is (−3,1)', 'Missing "a" when converting to standard form', 'Forgetting k is the actual vertex y-value (not just a shift)', 'Confusing horizontal and vertical shift directions'],
    visualIcon: '📐', visualTitle: 'Parent + transformations',
    visualEquation: 'y=2(x−3)²−5: right 3, down 5, narrower (a=2), min=−5',
    visualBody: 'Each part of vertex form communicates one independent transformation from the parent y=x².',
    insightTitle: 'The vertex is the maximum or minimum value directly',
    insightBody: 'In any optimization problem - maximum profit, minimum cost, maximum height - vertex form gives the answer immediately. The vertex y-coordinate IS the maximum or minimum, and the vertex x-coordinate IS the input that produces it. No further calculation needed once you have vertex form.',
  },
  4: {
    badge: 'Square Root Method', badgeBg: '#ede9fe', badgeColor: '#7c3aed',
    intro: 'When a quadratic equation has the form x² = k or (x − h)² = k, the fastest solution method is taking the square root of both sides. The crucial rule: always write ±√k, never just √k.',
    paragraphs: [
      'The ± is not optional. Squaring a number always produces a positive result, so both the positive and negative square root are valid solutions. x² = 25 has solutions x = 5 AND x = −5 - both satisfy the equation. Writing only x = 5 loses one solution and costs you points on every exam. The ± is the most commonly omitted symbol in all of algebra. Write it automatically, reflexively, every single time.',
      'When the equation is in the form (x − h)² = k, taking the square root gives x − h = ±√k, then solving for x gives x = h ± √k. This is actually reading the x-intercepts from vertex form directly. The two solutions h + √k and h − √k are always symmetric about x = h (the axis of symmetry) - a built-in verification that your algebra is correct. If your two answers are not symmetric about the axis, you made an error.',
      'Simplifying radicals is expected in exact answers. √12 = 2√3 (factor out perfect squares), √50 = 5√2, √72 = 6√2. Always simplify before writing the final answer. Decimal approximations are acceptable only when explicitly requested. The exact form conveys more information: 1 + √5 and 1 − √5 show the symmetry around x = 1 that 3.236 and −1.236 do not.',
    ],
    greenTitle: '✅ Square root method steps:',
    greenItems: ['Isolate the squared term: (x−h)²=k', 'Take ±√ of both sides', 'Solve: x = h ± √k', 'Simplify the radical if possible'],
    redTitle: '❌ Square root method errors:',
    redItems: ['Omitting the ± (loses one solution every time)', 'Leaving √12 un-simplified instead of writing 2√3', 'Using when k<0 (no real solution - must state this)', 'Forgetting to isolate the squared term before taking the root'],
    visualIcon: '🔄', visualTitle: '±√ always gives two',
    visualEquation: '(x−3)²=16 → x−3=±4 → x=7 or x=−1',
    visualBody: 'Both solutions are symmetric about x=3. The ±4 is the ±√16 - never omit the ± sign.',
    insightTitle: '±√ symmetric about the axis - use it to check',
    insightBody: 'For (x−h)²=k, the two solutions are h+√k and h−√k. Their average is (h+√k+h−√k)/2 = h. So both solutions are always symmetric about x=h. If your two answers do not average to h, you have an algebra error. This is a powerful built-in check.',
  },
  5: {
    badge: 'Solving by Factoring', badgeBg: '#fee2e2', badgeColor: '#b91c1c',
    intro: 'Setting f(x) = 0 and factoring the polynomial, then applying the Zero Product Property, is the fastest method when the quadratic factors over integers. It directly reveals the x-intercepts.',
    paragraphs: [
      'The Zero Product Property is the engine of solving by factoring: if A · B = 0, then A = 0 or B = 0. This works ONLY when the product equals zero. If the product equals anything else - 6, −3, 100 - you cannot split it into separate equations. This is why the mandatory first step is always moving all terms to one side: you must have zero on one side before you can factor and apply the property. No exceptions.',
      'The method of factoring for quadratics was covered in the Factoring unit: GCF first, then trinomial techniques (factor pairs for a=1, AC method for a≠1), difference of squares, or grouping. The connection here is that the zeros of f(x) = (x − r)(x − s) are exactly x = r and x = s - the values that make each factor zero. Factoring the quadratic and reading the zeros are inseparable operations.',
      'Dividing both sides by x when solving equations like x² = 5x is one of algebra\'s most dangerous errors. The equation x² = 5x has TWO solutions: x = 0 and x = 5. Dividing by x gives x = 5 only - the solution x = 0 is permanently lost, as if it never existed. The correct move is always: subtract 5x, factor x(x−5)=0, apply zero product property to get both solutions. Never divide by an expression that contains a variable.',
    ],
    greenTitle: '✅ Solving by factoring steps:',
    greenItems: ['Move ALL terms to one side (= 0)', 'Factor completely (GCF first)', 'Set each factor = 0', 'Solve and verify both solutions'],
    redTitle: '❌ Factoring errors:',
    redItems: ['Applying ZPP when product ≠ 0 (e.g., AB=5 cannot split)', 'Dividing both sides by x (loses x=0 solution)', 'Forgetting to set equation to zero first', 'Declaring a polynomial prime without checking all factor pairs'],
    visualIcon: '✂️', visualTitle: 'ZPP: product=0 only',
    visualEquation: 'x²−5x+6=0 → (x−2)(x−3)=0 → x=2 or x=3',
    visualBody: 'Each factor equals zero independently. Two factors give two solutions.',
    insightTitle: 'Never divide by a variable',
    insightBody: 'x² = 5x → divide by x → x = 5. Correct but INCOMPLETE. x=0 is lost. Factor instead: x(x−5)=0. This gives x=0 and x=5. Dividing by a variable is algebraically illegal when that variable could be zero - and in these problems, it always is one of the solutions.',
  },
  6: {
    badge: 'Completing the Square', badgeBg: '#f0f9ff', badgeColor: '#0369a1',
    intro: 'Completing the square transforms any quadratic into vertex form, solves any quadratic equation, and is the derivation behind the quadratic formula itself. It is the single most powerful algebraic technique in this unit.',
    paragraphs: [
      'The idea: x² + bx is almost a perfect square trinomial. Adding (b/2)² completes it: x² + bx + (b/2)² = (x + b/2)². But adding (b/2)² to one side requires subtracting it from the other (or adding and subtracting on the same side) to keep the equation balanced. This "add and subtract the same thing" trick is the mechanical core of the method. Once you identify what to add, the rest is just algebra.',
      'When the leading coefficient a ≠ 1, factor a out of the x-terms first. This keeps the coefficient of x² inside the parentheses equal to 1, so the (b/2)² formula works cleanly. When you add something inside the parentheses multiplied by a, you are adding a times that thing to the expression overall - so you must subtract a times that thing outside to compensate. This compensation step is the most frequently botched step in the process.',
      'Completing the square converts the equation to (x − h)² = k form, from which the square root method gives the solutions immediately. This is also how the quadratic formula is derived: completing the square on the general equation ax² + bx + c = 0 produces x = (−b ± √(b²−4ac))/(2a). Understanding this derivation means you never need to "memorize" the formula blindly - you can re-derive it from scratch whenever needed.',
    ],
    greenTitle: '✅ Completing the square process:',
    greenItems: ['Add (b/2)² to both sides to create (x+b/2)²', 'For a≠1: factor a from x-terms first, then add (b/2a)²', 'Compensate: what you add inside×a, subtract outside', 'Square root both sides to solve'],
    redTitle: '❌ Completing the square errors:',
    redItems: ['Adding (b/2)² on one side without balancing the other', 'Forgetting to factor "a" before completing when a≠1', 'Incorrect compensation: adding c instead of a·c to outside', 'Not taking ±√ when solving'],
    visualIcon: '◻️', visualTitle: 'Add (b/2)² to complete',
    visualEquation: 'x²+6x: add 9 → x²+6x+9=(x+3)² ← perfect square',
    visualBody: '(b/2)² = (6/2)² = 9. Adding 9 completes the square. The result is always (x+b/2)².',
    insightTitle: 'Completing the square derives the quadratic formula',
    insightBody: 'Apply completing the square to ax²+bx+c=0 and you get x=(−b±√(b²−4ac))/(2a). This means the quadratic formula is not a separate rule - it is completing the square applied once to the general case. Understanding the derivation prevents formula-memorization errors and deepens your algebra permanently.',
  },
  7: {
    badge: 'Quadratic Formula', badgeBg: '#ecfdf5', badgeColor: '#059669',
    intro: 'The quadratic formula x = (−b ± √(b²−4ac))/(2a) solves any quadratic equation. It is derived by completing the square on the general form and is the universal fallback when other methods fail.',
    paragraphs: [
      'The formula requires a, b, and c from standard form ax² + bx + c = 0. Getting these wrong invalidates the entire calculation. Always rewrite the equation in standard form - zero on one side, decreasing degrees on the other - before reading off a, b, c. Common pitfall: the equation 3x − x² = 5 must be rewritten as −x² + 3x − 5 = 0 or x² − 3x + 5 = 0 first. Reading a = 3, b = −1 from the original order is wrong.',
      'After substituting into the formula, simplify the discriminant b² − 4ac before taking the square root. If the discriminant is negative, stop and report "no real solutions." If it is zero, ± 0 = 0 so there is only one solution: −b/(2a). If it is a perfect square, take the square root exactly and simplify the fraction. If it is not a perfect square, simplify the radical and the fraction simultaneously: (−b ± 2√k)/(2a) = (−b/(2a)) ± (√k/a).',
      'Method selection matters for efficiency. Factoring is fastest when the discriminant is a perfect square and the numbers are small. The square root method is best when b = 0 or the equation is already in (x−h)² = k form. Completing the square shines when a = 1 and b is even. The quadratic formula always works but requires more arithmetic - use it as a reliable fallback or when other methods stall. Every method gives the same answers; choose based on what the numbers make easy.',
    ],
    greenTitle: '✅ Quadratic formula steps:',
    greenItems: ['Rewrite as ax²+bx+c=0 first', 'Identify a, b, c carefully', 'Compute discriminant D=b²−4ac', 'Substitute: x=(−b±√D)/(2a) and simplify'],
    redTitle: '❌ Quadratic formula errors:',
    redItems: ['Reading a, b, c before setting equation to zero', 'Forgetting the 2a in the denominator (writing ÷ a only)', 'Not simplifying √D before the final answer', 'Omitting ± (giving one answer when two exist)'],
    visualIcon: '🧮', visualTitle: 'Formula anatomy',
    visualEquation: 'x=(−b±√(b²−4ac))/(2a) - memorise every symbol',
    visualBody: 'Every symbol matters. −b, not b. 2a, not just a. ±, not +. b²−4ac, not b²+4ac.',
    insightTitle: 'Compute the discriminant before anything else',
    insightBody: 'Before evaluating the full formula, compute D = b²−4ac first. D < 0 → stop (no real solutions). D = 0 → one solution, no ± needed. D = perfect square → answers will be rational. D > 0 but not perfect square → irrational answers, keep in exact form. These four cases take five seconds to determine and eliminate most formula errors.',
  },
  8: {
    badge: 'The Discriminant', badgeBg: '#fdf4ff', badgeColor: '#7c3aed',
    intro: 'The discriminant D = b² − 4ac is the expression under the radical in the quadratic formula. It classifies the solutions of ax² + bx + c = 0 and the graph of y = ax² + bx + c without solving the equation.',
    paragraphs: [
      'Three cases, memorized cold: D > 0 means two distinct real solutions (the parabola crosses the x-axis at two points). D = 0 means exactly one real solution - a repeated root - (the vertex sits on the x-axis, tangent to it). D < 0 means no real solutions (the parabola never crosses the x-axis, floating entirely above if a > 0, entirely below if a < 0). These three cases are exhaustive and mutually exclusive.',
      'Rational vs irrational roots: when D > 0, if D is a perfect square (1, 4, 9, 16, 25…) then √D is an integer and the formula gives rational answers - the quadratic factors over the integers. If D is positive but not a perfect square, the answers involve an irrational √D - the quadratic does not factor over integers and requires the quadratic formula or completing the square. This gives you instant feedback on whether factoring will work before you attempt it.',
      'The discriminant also solves "find k" problems. If asked "for what k does ax² + bx + k = 0 have exactly one solution?", set D = 0 and solve for k. If asked for two solutions, set D > 0 as an inequality. These problems appear frequently on standardized tests and require understanding the discriminant as a function of the parameter, not just a computed number.',
    ],
    greenTitle: '✅ Discriminant table:',
    greenItems: ['D > 0 AND perfect square: 2 rational solutions', 'D > 0, not perfect square: 2 irrational solutions', 'D = 0: 1 repeated rational solution', 'D < 0: no real solutions'],
    redTitle: '❌ Discriminant errors:',
    redItems: ['Computing b²−4ac in the wrong order (4ac−b² is wrong)', 'Forgetting the 4 (using b²−ac)', 'D>0 guarantees real solutions, NOT integer solutions', 'Thinking D<0 means the equation has no solution at all (it has complex solutions)'],
    visualIcon: '🔭', visualTitle: 'D and the graph',
    visualEquation: 'D>0: two x-ints | D=0: tangent | D<0: no x-ints',
    visualBody: 'The discriminant predicts the graph\'s relationship to the x-axis before any solving or graphing.',
    insightTitle: 'Check D before attempting to factor',
    insightBody: 'Compute D = b²−4ac in three seconds. If D is not a non-negative perfect square, factoring over integers is impossible. This prevents wasted time listing factor pairs for a trinomial that cannot factor. If D=25, factoring works. If D=23, use the formula.',
  },
  9: {
    badge: 'Applications', badgeBg: '#fff7ed', badgeColor: '#c2410c',
    intro: 'Quadratic equations model projectile motion, area problems, revenue optimization, and number puzzles. The technique is always the same: set up the equation, move everything to one side, factor or use the formula, interpret results in context.',
    paragraphs: [
      'Projectile motion uses the model h(t) = −16t² + v₀t + h₀ (feet) or −4.9t² + v₀t + h₀ (meters), where t is time, v₀ is initial upward velocity, and h₀ is initial height. The vertex gives the maximum height and the time it occurs. Setting h = 0 gives the times of launch and landing. Setting h equal to a specific value and solving gives the times the object is at that height - there are usually two such times (one going up, one coming down). Both times are typically valid; context determines which one to report.',
      'Area problems produce quadratics when one dimension is expressed in terms of the other. The universal setup: assign one variable x to an unknown dimension, express the other dimension in terms of x using the given relationship, write the area equation, set it equal to the given area, move everything to one side, and solve. Always reject negative solutions since lengths cannot be negative.',
      'Optimization problems ask for the maximum or minimum value of a quadratic function. Since the vertex is the maximum or minimum, the optimal value is the vertex y-coordinate, and the optimal input is the vertex x-coordinate. No calculus is needed - the vertex formula x = −b/(2a) is all you need. Revenue functions (price × quantity), profit functions (revenue minus cost), and area-under-constraint problems all reduce to finding a vertex.',
    ],
    greenTitle: '✅ Application strategy:',
    greenItems: ['Identify the unknown → assign variable x', 'Write the quadratic equation from context', 'Set to zero or find vertex depending on question', 'Reject physically impossible solutions (negative time, length)'],
    redTitle: '❌ Application errors:',
    redItems: ['Accepting negative solutions for time or distance', 'Forgetting to set to zero before solving', 'Finding only one solution when two are asked for', 'Confusing maximum HEIGHT with TIME of max height'],
    visualIcon: '🚀', visualTitle: 'Projectile: three questions',
    visualEquation: 'h=−16t²+64t: max=64ft at t=2, lands at t=4',
    visualBody: 'Vertex gives max height and time. Setting h=0 gives launch (t=0) and landing (t=4).',
    insightTitle: 'Vertex = the answer to any "maximum/minimum" question',
    insightBody: 'Whenever a problem asks for the maximum or minimum of a quadratic function - maximum revenue, minimum cost, peak height, optimal price - the answer is the vertex. x_optimal = −b/(2a). y_optimal = f(x_optimal). These two evaluations solve every optimization problem in this unit.',
  },
  10: {
    badge: 'Linear vs. Quadratic', badgeBg: '#fef9c3', badgeColor: '#854d0e',
    intro: 'Distinguishing linear from quadratic models is a core modelling skill. The test: compute first differences (linear) and second differences (quadratic) from a table. Word problems give verbal cues that signal which model applies.',
    paragraphs: [
      'In a table with equally spaced x-values, constant FIRST differences signal a linear model and constant SECOND differences signal a quadratic model. Second differences are the differences of the first differences. For y = x²: x=0,1,2,3,4 gives y=0,1,4,9,16. First differences: 1,3,5,7. Second differences: 2,2,2. Constant second difference = 2 confirms quadratic, and the leading coefficient a = (second difference)/2 = 1.',
      'Word problems signal the model type through specific language. "Increases by a fixed amount each year" → linear (constant first difference). "Area of a rectangle" or "product of two related dimensions" → quadratic. "Projectile," "thrown," "dropped," "gravity" → quadratic (the −16t² or −4.9t² term). "Percentage change" → exponential (not in this unit but distinct from quadratic). Recognizing these signals prevents model-selection errors.',
      'Fitting a quadratic to three data points is systematic: write three equations using f(x) = ax² + bx + c at the three known (x, y) pairs, then solve the 3×3 system. The point (0, y₀) immediately gives c = y₀. The other two points give two equations in a and b. Subtracting one from the other isolates a. Then back-substitute for b. This exact process is how calculators perform quadratic regression on data sets.',
    ],
    greenTitle: '✅ Model identification:',
    greenItems: ['Constant first difference → LINEAR', 'Constant second difference → QUADRATIC', 'Leading coeff a = (second diff)/2', 'Three points determine a unique quadratic'],
    redTitle: '❌ Model errors:',
    redItems: ['Checking only first differences and calling it quadratic if not constant', 'Missing the second difference test entirely', 'Forgetting to check third data point after finding equation', 'Using quadratic model for exponential data (ratios, not differences)'],
    visualIcon: '🗺️', visualTitle: '2nd differences reveal the model',
    visualEquation: 'y: 2,5,10,17 → 1st diffs 3,5,7 → 2nd diffs 2,2 → quadratic, a=1',
    visualBody: 'Compute until you find a constant row. That row\'s position (1st=linear, 2nd=quadratic) names the model.',
    insightTitle: 'Second difference ÷ 2 = leading coefficient',
    insightBody: 'If the constant second difference is k, then a = k/2 in f(x) = ax² + bx + c. This lets you read the leading coefficient directly from the table without solving any system of equations. Combined with f(0) = c, you only need one more point to determine b - making quadratic model identification extremely fast.',
  },
};

// ─── SVG VISUALS ──────────────────────────────────────────────────────────────
const GV = 'M0,0V200 M20,0V200 M40,0V200 M60,0V200 M80,0V200 M100,0V200 M120,0V200 M140,0V200 M160,0V200 M180,0V200 M200,0V200 M220,0V200 M240,0V200 M260,0V200 M280,0V200';
const GH = 'M0,20H280 M0,40H280 M0,60H280 M0,80H280 M0,120H280 M0,140H280 M0,160H280 M0,180H280';
function CoordBase() {
  return (<>
    <rect width="280" height="200" fill="#f8fafc"/>
    <path d={GV} stroke="#e5e7eb" strokeWidth={0.5} fill="none"/>
    <path d={GH} stroke="#e5e7eb" strokeWidth={0.5} fill="none"/>
    <line x1={0} y1={100} x2={274} y2={100} stroke="#374151" strokeWidth={1.5}/>
    <polygon points="276,97 276,103 282,100" fill="#374151"/>
    <line x1={140} y1={198} x2={140} y2={6} stroke="#374151" strokeWidth={1.5}/>
    <polygon points="137,4 143,4 140,0" fill="#374151"/>
    <text x={272} y={113} fontSize={9} fill="#374151" fontFamily="sans-serif" fontStyle="italic">x</text>
    <text x={152} y={8} fontSize={9} fill="#374151" fontFamily="sans-serif" fontStyle="italic">y</text>
    <text x={180} y={113} textAnchor="middle" fontSize={8} fill="#9ca3af" fontFamily="sans-serif">2</text>
    <text x={220} y={113} textAnchor="middle" fontSize={8} fill="#9ca3af" fontFamily="sans-serif">4</text>
    <text x={100} y={113} textAnchor="middle" fontSize={8} fill="#9ca3af" fontFamily="sans-serif">-2</text>
    <text x={60} y={113} textAnchor="middle" fontSize={8} fill="#9ca3af" fontFamily="sans-serif">-4</text>
    <text x={134} y={63} textAnchor="end" fontSize={8} fill="#9ca3af" fontFamily="sans-serif">2</text>
    <text x={134} y={23} textAnchor="end" fontSize={8} fill="#9ca3af" fontFamily="sans-serif">4</text>
    <text x={134} y={143} textAnchor="end" fontSize={8} fill="#9ca3af" fontFamily="sans-serif">-2</text>
    <text x={134} y={183} textAnchor="end" fontSize={8} fill="#9ca3af" fontFamily="sans-serif">-4</text>
  </>);
}

const LESSON_VISUALS = {
  1:(
    <svg width="100%" viewBox="0 0 280 200" style={{display:'block',borderRadius:8}}>
      <rect width="280" height="200" fill="#eff6ff"/>
      <text x={140} y={14} textAnchor="middle" fontSize={10} fontWeight={700} fill="#1e40af" fontFamily="sans-serif">Quadratic Function Anatomy</text>
      <CoordBase/>
      <polyline points="20,175 60,127 100,95 140,80 180,95 220,127 260,175" fill="none" stroke="#2563eb" strokeWidth={2.5}/>
      <circle cx={140} cy={80} r={5} fill="#ef4444" stroke="white" strokeWidth={2}/>
      <text x={150} y={76} fontSize={8} fontWeight={700} fill="#ef4444" fontFamily="sans-serif">Vertex (2,−1)</text>
      <line x1={140} y1={10} x2={140} y2={195} stroke="#f59e0b" strokeWidth={1.5} strokeDasharray="5,3"/>
      <text x={144} y={22} fontSize={7} fill="#b45309" fontFamily="sans-serif">axis x=2</text>
      <circle cx={100} cy={100} r={4} fill="#059669" stroke="white" strokeWidth={1.5}/>
      <circle cx={180} cy={100} r={4} fill="#059669" stroke="white" strokeWidth={1.5}/>
      <text x={88} y={115} fontSize={7} fill="#059669" fontFamily="sans-serif">(1,0)</text>
      <text x={183} y={115} fontSize={7} fill="#059669" fontFamily="sans-serif">(3,0)</text>
      <circle cx={140} cy={155} r={4} fill="#7c3aed" stroke="white" strokeWidth={1.5}/>
      <text x={148} y={158} fontSize={7} fill="#7c3aed" fontFamily="sans-serif">(0,3) y-int</text>
    </svg>
  ),
  2:(
    <svg width="100%" viewBox="0 0 280 200" style={{display:'block',borderRadius:8}}>
      <rect width="280" height="200" fill="#f0fdf4"/>
      <text x={140} y={14} textAnchor="middle" fontSize={10} fontWeight={700} fill="#166534" fontFamily="sans-serif">Graphing Parabolas</text>
      <CoordBase/>
      {/* y=x²+2x-3: vertex(-1,-4), x-ints(-3,0)(1,0) */}
      <polyline points="20,185 60,155 100,135 120,125 140,100 160,87 180,85 200,95 220,117 240,150 260,195" fill="none" stroke="#2563eb" strokeWidth={2.5}/>
      <circle cx={100} cy={100} r={5} fill="#ef4444" stroke="white" strokeWidth={2}/>
      <text x={104} y={97} fontSize={7} fontWeight={700} fill="#ef4444" fontFamily="sans-serif">vertex(−1,−4)</text>
      <line x1={100} y1={10} x2={100} y2={195} stroke="#f59e0b" strokeWidth={1.5} strokeDasharray="5,3"/>
      <circle cx={60} cy={100} r={4} fill="#059669" stroke="white" strokeWidth={1.5}/>
      <circle cx={140} cy={100} r={4} fill="#059669" stroke="white" strokeWidth={1.5}/>
      <text x={50} y={115} fontSize={7} fill="#059669" fontFamily="sans-serif">(−3,0)</text>
      <text x={143} y={115} fontSize={7} fill="#059669" fontFamily="sans-serif">(1,0)</text>
    </svg>
  ),
  3:(
    <svg width="100%" viewBox="0 0 280 200" style={{display:'block',borderRadius:8}}>
      <rect width="280" height="200" fill="#fffbeb"/>
      <text x={140} y={14} textAnchor="middle" fontSize={10} fontWeight={700} fill="#b45309" fontFamily="sans-serif">Vertex Form Transformations</text>
      <rect x={8} y={20} width={264} height={24} rx={5} fill="white" stroke="#fde68a" strokeWidth={1.5}/>
      <text x={140} y={36} textAnchor="middle" fontSize={11} fontWeight={800} fill="#b45309" fontFamily="monospace">f(x) = a(x−h)² + k</text>
      {[['a > 0','Opens UP, min at vertex','#059669','#d1fae5','50'],
        ['a < 0','Opens DOWN, max at vertex','#dc2626','#fee2e2','76'],
        ['h > 0','Shift RIGHT h units','#2563eb','#dbeafe','102'],
        ['h < 0','Shift LEFT |h| units','#7c3aed','#ede9fe','128'],
        ['k > 0','Shift UP k units','#0891b2','#cffafe','154'],
        ['k < 0','Shift DOWN |k| units','#c2410c','#ffedd5','180']].map(([v,d,tc,bg,y])=>(
        <g key={v}>
          <rect x={8} y={Number(y)} width={264} height={18} rx={4} fill={bg}/>
          <text x={14} y={Number(y)+12} fontSize={8} fontWeight={700} fill={tc} fontFamily="monospace">{v}:</text>
          <text x={60} y={Number(y)+12} fontSize={8} fill={tc} fontFamily="sans-serif">{d}</text>
        </g>
      ))}
    </svg>
  ),
  4:(
    <svg width="100%" viewBox="0 0 280 200" style={{display:'block',borderRadius:8}}>
      <rect width="280" height="200" fill="#faf5ff"/>
      <text x={140} y={14} textAnchor="middle" fontSize={10} fontWeight={700} fill="#7c3aed" fontFamily="sans-serif">Square Root Method</text>
      <rect x={8} y={20} width={264} height={22} rx={5} fill="white" stroke="#c4b5fd" strokeWidth={1.5}/>
      <text x={140} y={35} textAnchor="middle" fontSize={10} fontWeight={800} fill="#7c3aed" fontFamily="monospace">(x−3)² = 16</text>
      {[['Step 1: √ both sides','x − 3 = ±4','#1d4ed8','#dbeafe','50'],
        ['Step 2: x−3=+4','x = 7','#166534','#dcfce7','78'],
        ['Step 3: x−3=−4','x = −1','#b91c1c','#fee2e2','106']].map(([lbl,val,tc,bg,y])=>(
        <g key={lbl}>
          <rect x={8} y={Number(y)} width={264} height={24} rx={5} fill={bg}/>
          <text x={14} y={Number(y)+11} fontSize={7} fontWeight={700} fill={tc} fontFamily="sans-serif">{lbl}</text>
          <text x={140} y={Number(y)+19} textAnchor="middle" fontSize={10} fontWeight={800} fill={tc} fontFamily="monospace">{val}</text>
        </g>
      ))}
      <rect x={8} y={138} width={264} height={22} rx={5} fill="#fef3c7"/>
      <text x={140} y={152} textAnchor="middle" fontSize={9} fontWeight={700} fill="#b45309" fontFamily="sans-serif">Both solutions: symmetric about x=3 ✓</text>
      <rect x={8} y={166} width={264} height={28} rx={5} fill="#fee2e2" stroke="#fca5a5" strokeWidth={1}/>
      <text x={140} y={178} textAnchor="middle" fontSize={8} fontWeight={700} fill="#b91c1c" fontFamily="sans-serif">⚠ ALWAYS write ±√k - never just √k</text>
      <text x={140} y={190} textAnchor="middle" fontSize={7} fill="#b91c1c" fontFamily="sans-serif">Omitting ± loses one solution every time</text>
    </svg>
  ),
  5:(
    <svg width="100%" viewBox="0 0 280 200" style={{display:'block',borderRadius:8}}>
      <rect width="280" height="200" fill="#fff5f5"/>
      <text x={140} y={14} textAnchor="middle" fontSize={10} fontWeight={700} fill="#b91c1c" fontFamily="sans-serif">Solving by Factoring</text>
      <rect x={8} y={20} width={264} height={22} rx={5} fill="white" stroke="#fca5a5" strokeWidth={1.5}/>
      <text x={140} y={35} textAnchor="middle" fontSize={10} fontWeight={700} fill="#1e293b" fontFamily="monospace">x² − 5x + 6 = 0</text>
      {[['Step 1: Already = 0 ✓','Factor: (x−2)(x−3)=0','#1d4ed8','#dbeafe','50'],
        ['Step 2: x−2=0','x = 2','#166534','#dcfce7','80'],
        ['Step 3: x−3=0','x = 3','#7c3aed','#ede9fe','110']].map(([lbl,val,tc,bg,y])=>(
        <g key={lbl}>
          <rect x={8} y={Number(y)} width={264} height={26} rx={5} fill={bg}/>
          <text x={14} y={Number(y)+12} fontSize={7} fontWeight={700} fill={tc} fontFamily="sans-serif">{lbl}</text>
          <text x={140} y={Number(y)+22} textAnchor="middle" fontSize={10} fontWeight={800} fill={tc} fontFamily="monospace">{val}</text>
        </g>
      ))}
      <rect x={8} y={144} width={264} height={50} rx={5} fill="#fee2e2" stroke="#fca5a5" strokeWidth={1}/>
      <text x={140} y={158} textAnchor="middle" fontSize={8} fontWeight={700} fill="#b91c1c" fontFamily="sans-serif">⚠ NEVER divide by a variable!</text>
      <text x={140} y={171} textAnchor="middle" fontSize={8} fill="#b91c1c" fontFamily="sans-serif">x²=5x → ÷x → x=5 ONLY (loses x=0)</text>
      <text x={140} y={184} textAnchor="middle" fontSize={8} fontWeight={700} fill="#166534" fontFamily="sans-serif">Correct: x(x−5)=0 → x=0 or x=5</text>
    </svg>
  ),
  6:(
    <svg width="100%" viewBox="0 0 280 200" style={{display:'block',borderRadius:8}}>
      <rect width="280" height="200" fill="#f0f9ff"/>
      <text x={140} y={14} textAnchor="middle" fontSize={10} fontWeight={700} fill="#0369a1" fontFamily="sans-serif">Completing the Square</text>
      <rect x={8} y={20} width={264} height={22} rx={5} fill="white" stroke="#7dd3fc" strokeWidth={1.5}/>
      <text x={140} y={35} textAnchor="middle" fontSize={10} fontWeight={700} fill="#1e293b" fontFamily="monospace">x² + 6x + 5 = 0</text>
      {[['Step 1: Move constant','x² + 6x = −5','#1d4ed8','#dbeafe','50'],
        ['Step 2: Add (6/2)²=9','x²+6x+9 = 4','#0369a1','#e0f2fe','78'],
        ['Step 3: Factor left','(x+3)² = 4','#7c3aed','#ede9fe','106'],
        ['Step 4: ±√','x+3 = ±2','#059669','#d1fae5','134'],
        ['Step 5: Solve','x=−1 or x=−5','#166534','#dcfce7','162']].map(([lbl,val,tc,bg,y])=>(
        <g key={lbl}>
          <rect x={8} y={Number(y)} width={264} height={24} rx={4} fill={bg}/>
          <text x={14} y={Number(y)+11} fontSize={7} fontWeight={700} fill={tc} fontFamily="sans-serif">{lbl}</text>
          <text x={140} y={Number(y)+19} textAnchor="middle" fontSize={9} fontWeight={800} fill={tc} fontFamily="monospace">{val}</text>
        </g>
      ))}
    </svg>
  ),
  7:(
    <svg width="100%" viewBox="0 0 280 200" style={{display:'block',borderRadius:8}}>
      <rect width="280" height="200" fill="#ecfdf5"/>
      <text x={140} y={14} textAnchor="middle" fontSize={10} fontWeight={700} fill="#166534" fontFamily="sans-serif">Quadratic Formula</text>
      <rect x={8} y={20} width={264} height={28} rx={6} fill="#166534"/>
      <text x={140} y={38} textAnchor="middle" fontSize={13} fontWeight={800} fill="white" fontFamily="monospace">x = (−b ± √(b²−4ac)) / 2a</text>
      <rect x={8} y={54} width={264} height={22} rx={4} fill="#d1fae5"/>
      <text x={140} y={69} textAnchor="middle" fontSize={8} fontWeight={700} fill="#166534" fontFamily="sans-serif">Example: 2x²+3x−2=0  →  a=2, b=3, c=−2</text>
      {[['D = b²−4ac','9+16 = 25','#1d4ed8','#dbeafe','82'],
        ['√D','√25 = 5','#7c3aed','#ede9fe','108'],
        ['x = (−3+5)/4','= 2/4 = ½','#166534','#dcfce7','134'],
        ['x = (−3−5)/4','= −8/4 = −2','#b91c1c','#fee2e2','160']].map(([lbl,val,tc,bg,y])=>(
        <g key={lbl}>
          <rect x={8} y={Number(y)} width={264} height={24} rx={4} fill={bg}/>
          <text x={14} y={Number(y)+12} fontSize={7} fontWeight={700} fill={tc} fontFamily="sans-serif">{lbl}</text>
          <text x={230} y={Number(y)+17} textAnchor="end" fontSize={9} fontWeight={800} fill={tc} fontFamily="monospace">{val}</text>
        </g>
      ))}
    </svg>
  ),
  8:(
    <svg width="100%" viewBox="0 0 280 200" style={{display:'block',borderRadius:8}}>
      <rect width="280" height="200" fill="#fdf4ff"/>
      <text x={140} y={14} textAnchor="middle" fontSize={10} fontWeight={700} fill="#7c3aed" fontFamily="sans-serif">Discriminant D = b²−4ac</text>
      {[['D > 0 (perfect square)','2 rational solutions','parabola crosses x-axis twice','#166534','#dcfce7','20'],
        ['D > 0 (not perfect sq.)','2 irrational solutions','parabola crosses x-axis twice','#0369a1','#dbeafe','64'],
        ['D = 0','1 repeated solution','vertex on x-axis (tangent)','#b45309','#fef3c7','108'],
        ['D < 0','No real solutions','parabola misses x-axis','#b91c1c','#fee2e2','152']].map(([d,sol,graph,tc,bg,y])=>(
        <g key={d}>
          <rect x={8} y={Number(y)} width={264} height={38} rx={6} fill={bg} stroke={tc} strokeWidth={0.5}/>
          <text x={14} y={Number(y)+13} fontSize={8} fontWeight={800} fill={tc} fontFamily="monospace">{d}</text>
          <text x={14} y={Number(y)+25} fontSize={7} fontWeight={700} fill={tc} fontFamily="sans-serif">{sol}</text>
          <text x={14} y={Number(y)+35} fontSize={7} fill={tc} fontFamily="sans-serif">{graph}</text>
        </g>
      ))}
    </svg>
  ),
  9:(
    <svg width="100%" viewBox="0 0 280 200" style={{display:'block',borderRadius:8}}>
      <rect width="280" height="200" fill="#fff7ed"/>
      <text x={140} y={14} textAnchor="middle" fontSize={10} fontWeight={700} fill="#c2410c" fontFamily="sans-serif">Projectile h=−16t²+64t</text>
      <CoordBase/>
      {/* h=-16t^2+64t, vertex at t=2, h=64. Scale: x-axis=time, y-axis=height */}
      {/* Map t∈[0,4] to x∈[60,220], h∈[0,64] to y∈[100,20] */}
      <polyline points="60,100 80,77 100,60 120,50 140,47 160,50 180,60 200,77 220,100" fill="none" stroke="#2563eb" strokeWidth={2.5}/>
      <circle cx={140} cy={47} r={5} fill="#ef4444" stroke="white" strokeWidth={2}/>
      <text x={150} y={44} fontSize={7} fontWeight={700} fill="#ef4444" fontFamily="sans-serif">max 64ft at t=2</text>
      <circle cx={60} cy={100} r={4} fill="#059669" stroke="white" strokeWidth={1.5}/>
      <circle cx={220} cy={100} r={4} fill="#059669" stroke="white" strokeWidth={1.5}/>
      <text x={50} y={115} fontSize={7} fill="#059669" fontFamily="sans-serif">t=0</text>
      <text x={215} y={115} fontSize={7} fill="#059669" fontFamily="sans-serif">t=4</text>
      <text x={30} y={103} fontSize={7} fill="#374151" fontFamily="sans-serif">ground</text>
    </svg>
  ),
  10:(
    <svg width="100%" viewBox="0 0 280 200" style={{display:'block',borderRadius:8}}>
      <rect width="280" height="200" fill="#fef9c3"/>
      <text x={140} y={14} textAnchor="middle" fontSize={10} fontWeight={700} fill="#854d0e" fontFamily="sans-serif">2nd Differences → Quadratic</text>
      <rect x={8} y={20} width={264} height={22} rx={5} fill="#1d4ed8"/>
      <text x={140} y={35} textAnchor="middle" fontSize={9} fontWeight={700} fill="white" fontFamily="monospace">x: 0  1  2  3  4  |  y: 1  4  9  16  25</text>
      <rect x={8} y={48} width={264} height={18} rx={4} fill="#dbeafe"/>
      <text x={140} y={60} textAnchor="middle" fontSize={8} fontWeight={700} fill="#1d4ed8" fontFamily="sans-serif">1st differences: 3  5  7  9</text>
      <rect x={8} y={72} width={264} height={18} rx={4} fill="#d1fae5"/>
      <text x={140} y={84} textAnchor="middle" fontSize={8} fontWeight={700} fill="#166534" fontFamily="sans-serif">2nd differences: 2  2  2  ← CONSTANT = QUADRATIC</text>
      <rect x={8} y={96} width={264} height={18} rx={4} fill="#fef3c7"/>
      <text x={140} y={108} textAnchor="middle" fontSize={8} fontWeight={700} fill="#b45309" fontFamily="sans-serif">Leading coeff a = 2nd diff / 2 = 2/2 = 1</text>
      <rect x={8} y={120} width={264} height={30} rx={5} fill="white" stroke="#e5e7eb" strokeWidth={1}/>
      <text x={140} y={133} textAnchor="middle" fontSize={8} fontWeight={700} fill="#374151" fontFamily="sans-serif">Constant 1st diff → LINEAR</text>
      <text x={140} y={146} textAnchor="middle" fontSize={8} fill="#374151" fontFamily="sans-serif">Constant 2nd diff → QUADRATIC</text>
      <rect x={8} y={156} width={264} height={36} rx={5} fill="#fee2e2"/>
      <text x={140} y={170} textAnchor="middle" fontSize={8} fontWeight={700} fill="#b91c1c" fontFamily="sans-serif">Constant RATIO → EXPONENTIAL</text>
      <text x={140} y={185} textAnchor="middle" fontSize={7} fill="#b91c1c" fontFamily="sans-serif">Do not confuse differences (linear/quad) with ratios (exponential)</text>
    </svg>
  ),
};

const CONFETTI_COLORS = ['#2563eb','#f59e0b','#10b981','#7c3aed','#ef4444','#06b6d4'];

// ─── COMPONENT ────────────────────────────────────────────────────────────────
export default function QuadraticFunctionsPage() {
  const { state, dispatch } = useAppContext();
  const hearts    = state.profile.hearts;
  const tokens    = state.profile.tokens;
  const maxHearts = state.profile.maxHearts ?? 5;

  const [activeLesson, setActiveLesson]             = useState(1);
  const [xp, setXp]                                 = useState(0);
  const [activeExample, setActiveExample]           = useState(0);
  const [equationStep, setEquationStep]             = useState(0);
  const [practiceIdx, setPracticeIdx]               = useState(0);
  const [selectedAnswer, setSelectedAnswer]         = useState(null);
  const [practiceCorrect, setPracticeCorrect]       = useState(0);
  const [xpPops, setXpPops]                         = useState([]);
  const [answerStreak, setAnswerStreak]             = useState(0);
  const [completedLessons, setCompletedLessons]     = useState(new Set());
  const [completedSections, setCompletedSections]   = useState(new Set([0]));
  const [exampleComplete, setExampleComplete]       = useState([false,false,false]);
  const [practiceDone, setPracticeDone]             = useState(false);
  const [lessonQuizStarted, setLessonQuizStarted]   = useState(false);
  const [lessonQuizIdx, setLessonQuizIdx]           = useState(0);
  const [lessonQuizSelected, setLessonQuizSelected] = useState(null);
  const [lessonQuizScore, setLessonQuizScore]       = useState(0);
  const [lessonQuizDone, setLessonQuizDone]         = useState(false);
  const [heartShopOpen, setHeartShopOpen]           = useState(false);
  const [showConfetti, setShowConfetti]             = useState(false);
  const [quizModalOpen, setQuizModalOpen]           = useState(false);
  const scrollRef = useRef(null);

  const cps = LESSON_PRACTICE[activeLesson] || LESSON_PRACTICE[1];
  const ces = LESSON_EXAMPLES[activeLesson]  || LESSON_EXAMPLES[1];
  const li  = LESSON_CONTENT[activeLesson]   || LESSON_CONTENT[1];
  const cl  = LESSONS_LIST.find(l => l.id === activeLesson) || LESSONS_LIST[0];
  const clq = activeLesson === 11 ? QUIZ_QUESTIONS : (LESSON_QUIZZES[activeLesson] || []);

  function addXP(a) { setXp(p=>p+a); const id=Date.now()+Math.random(); setXpPops(p=>[...p,{id,amount:a}]); setTimeout(()=>setXpPops(p=>p.filter(x=>x.id!==id)),2000); }
  function loseHeart() { dispatch({ type: ACTIONS.ADJUST_HEARTS, payload: { amount: -1 } }); }
  function buyHearts() {
    const add = Math.min(1, maxHearts - hearts);
    const cost = add * HEART_TOKEN_COST;
    if (add <= 0 || tokens < cost) return;
    dispatch({ type: ACTIONS.ADJUST_HEARTS, payload: { amount: add } });
    dispatch({ type: ACTIONS.ADJUST_TOKENS,  payload: { amount: -cost } });
    setHeartShopOpen(false);
  }
  function selectLesson(id) {
    if (hearts === 0 && id !== activeLesson) return;
    setActiveLesson(id); setPracticeIdx(0); setSelectedAnswer(null);
    setActiveExample(0); setEquationStep(0); setPracticeDone(false);
    setExampleComplete([false,false,false]);
    setLessonQuizStarted(false); setLessonQuizIdx(0);
    setLessonQuizSelected(null); setLessonQuizScore(0);
    setLessonQuizDone(false); setQuizModalOpen(false);
    if (scrollRef.current) scrollRef.current.scrollTop = 0;
  }
  function advanceStep() {
    const ex = ces[activeExample];
    if (equationStep < ex.steps.length - 1) { setEquationStep(s => s+1); }
    else if (!exampleComplete[activeExample]) {
      const u = [...exampleComplete]; u[activeExample] = true;
      setExampleComplete(u); addXP(25);
      setCompletedSections(p => new Set([...p, activeExample + 10]));
    }
  }
  function handlePracticeAnswer(idx) {
    if (selectedAnswer !== null || hearts === 0) return;
    setSelectedAnswer(idx);
    const q = cps[practiceIdx];
    if (idx === q.answer) { addXP(10 + answerStreak * 2); setPracticeCorrect(c=>c+1); setAnswerStreak(s=>s+1); }
    else { setAnswerStreak(0); }
  }
  function nextPractice() {
    if (practiceIdx < cps.length - 1) { setPracticeIdx(p=>p+1); setSelectedAnswer(null); }
    else { setPracticeDone(true); setCompletedSections(p => new Set([...p, 1, 2])); addXP(50); }
  }
  function handleLessonQuizAnswer(idx) {
    if (lessonQuizSelected !== null || hearts === 0) return;
    setLessonQuizSelected(idx);
    const q = clq[lessonQuizIdx];
    const tk = `QD::lesson-${activeLesson}::q${lessonQuizIdx}::reward`;
    const hk = `QD::lesson-${activeLesson}::q${lessonQuizIdx}::penalty`;
    if (idx === q.answer) {
      addXP(q.xp || 20); setLessonQuizScore(s=>s+1);
      dispatch({ type: ACTIONS.CLAIM_SEQUENTIAL_REWARD, payload: { key: tk, tokens: 5 } });
    } else if (!state.profile.rewardClaims?.[hk]) {
      loseHeart(); dispatch({ type: ACTIONS.CLAIM_SEQUENTIAL_REWARD, payload: { key: hk } });
    }
  }
  function nextLessonQuizQuestion() {
    if (lessonQuizIdx < clq.length - 1) { setLessonQuizIdx(q=>q+1); setLessonQuizSelected(null); }
    else {
      const final = lessonQuizScore + (lessonQuizSelected === clq[lessonQuizIdx]?.answer ? 1 : 0);
      const passed = final >= (activeLesson === 11 ? 15 : 3);
      setLessonQuizDone(true); setQuizModalOpen(false);
      if (passed) { setCompletedLessons(p => new Set([...p, activeLesson])); setShowConfetti(true); setTimeout(()=>setShowConfetti(false),4000); }
    }
  }

  const dC = d => d==='Easy'?'#16a34a':d==='Medium'?'#d97706':'#dc2626';
  const dB = d => d==='Easy'?'#dcfce7':d==='Medium'?'#fef3c7':'#fee2e2';
  const eC = d => d==='Basic'?'#059669':d==='Intermediate'?'#2563eb':'#7c3aed';
  const eB = d => d==='Basic'?'#d1fae5':d==='Intermediate'?'#dbeafe':'#ede9fe';
  function aB(idx, correct, sel) {
    const b = {width:'100%',padding:'14px 18px',borderRadius:12,border:'2px solid #e5e7eb',background:'#fff',cursor:sel===null?'pointer':'default',fontFamily:'Plus Jakarta Sans, sans-serif',fontSize:'0.95rem',fontWeight:600,color:'#1e293b',textAlign:'left',transition:'all 0.2s'};
    if (sel===null) return b;
    if (idx===correct) return {...b,background:'#dcfce7',borderColor:'#16a34a',color:'#14532d'};
    if (idx===sel&&idx!==correct) return {...b,background:'#fee2e2',borderColor:'#dc2626',color:'#7f1d1d'};
    return {...b,opacity:0.5};
  }

  const dots = Array.from({length:20},(_,i)=>({id:i,color:CONFETTI_COLORS[i%6],top:`${10+Math.random()*70}%`,left:`${5+Math.random()*90}%`,size:8+Math.round(Math.random()*6),delay:`${(Math.random()*2).toFixed(2)}s`}));
  const qpt = activeLesson===11?15:3;
  const qdp = lessonQuizScore>=qpt;
  const cp  = cps[practiceIdx];
  const ce  = ces[activeExample];
  const cq  = clq[lessonQuizIdx];

  return (
    <div style={{fontFamily:'Plus Jakarta Sans, sans-serif',background:'#f1f5f9',minHeight:'100vh'}}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');
        @keyframes fadeSlideUp{from{opacity:0;transform:translateY(24px)}to{opacity:1;transform:translateY(0)}}
        @keyframes xpBurst{0%{opacity:1;transform:translateY(0) scale(1)}100%{opacity:0;transform:translateY(-60px) scale(1.4)}}
        @keyframes stepReveal{from{opacity:0;transform:translateX(-16px)}to{opacity:1;transform:translateX(0)}}
        @keyframes celebPop{0%{opacity:1;transform:translateY(0) scale(1)}100%{opacity:0;transform:translateY(-80px) scale(0.5)}}
        @keyframes scaleIn{from{opacity:0;transform:scale(0.8)}to{opacity:1;transform:scale(1)}}
        .qd-row:not([data-active="true"]):hover{background:#eff6ff!important}
        .qd-ans:hover{transform:scale(1.01);box-shadow:0 2px 8px rgba(37,99,235,.12)}
        .qd-step:hover{background:#1d4ed8!important}
        .qd-tab:hover{background:rgba(37,99,235,.08)!important}
      `}</style>

      {/* NAV */}
      <nav style={{position:'sticky',top:0,zIndex:200,background:'#fff',borderBottom:'1px solid #e5e7eb',padding:'0 20px',height:56,display:'flex',alignItems:'center',justifyContent:'space-between',boxShadow:'0 1px 4px rgba(0,0,0,0.06)',gap:12}}>
        <Link to="/courses/math/algebra-1" style={{textDecoration:'none',flexShrink:0}}>
          <div style={{display:'flex',alignItems:'center',gap:8}}>
            <img src="/MEMOIMAGE.png" alt="MemoLearning" style={{width:32,height:32,objectFit:'contain',flexShrink:0}}/>
            <span style={{fontWeight:800,fontSize:'0.95rem',color:'#1e293b',letterSpacing:'-0.01em'}}>MemoLearning</span>
          </div>
        </Link>
        <div style={{display:'flex',alignItems:'center',gap:6,flexWrap:'nowrap',overflow:'hidden'}}>
          {[['🔥',state.profile.streak??0,'day streak','#e5e7eb'],['⚡',xp,'XP','#e5e7eb'],['🪙',tokens,'tokens','#f59e0b']].map(([icon,val,lbl,border])=>(
            <div key={lbl} style={{display:'flex',alignItems:'center',gap:5,border:`1.5px solid ${border}`,borderRadius:999,padding:'4px 11px',fontSize:'0.78rem',fontWeight:600,color:'#374151',background:'#fff',whiteSpace:'nowrap'}}>
              <span style={{fontSize:'0.9rem'}}>{icon}</span><span style={{fontWeight:700}}>{val}</span><span style={{color:'#94a3b8',fontWeight:500}}>{lbl}</span>
            </div>
          ))}
          <div style={{display:'flex',alignItems:'center',gap:4,border:`1.5px solid ${hearts===0?'#dc2626':'#fca5a5'}`,borderRadius:999,padding:'4px 11px',background:'#fff',whiteSpace:'nowrap'}}>
            {Array.from({length:maxHearts},(_,i)=><span key={i} style={{fontSize:'0.85rem',opacity:i<hearts?1:0.2}}>❤️</span>)}
          </div>
        </div>
        <div style={{width:32,height:32,borderRadius:'50%',background:'linear-gradient(135deg,#7c3aed,#4f46e5)',display:'flex',alignItems:'center',justifyContent:'center',color:'#fff',fontWeight:800,fontSize:'0.82rem',cursor:'pointer',flexShrink:0}}>P</div>
      </nav>

      {/* LAYOUT */}
      <div style={{display:'flex',gap:24,padding:'24px',alignItems:'flex-start',maxWidth:1280,margin:'0 auto',width:'100%'}}>

        {/* SIDEBAR */}
        <div style={{width:230,flexShrink:0,position:'sticky',top:68,height:'fit-content'}}>
          <div style={{background:'#fff',borderRadius:16,border:'1px solid #e5e7eb',boxShadow:'0 2px 16px rgba(0,0,0,0.07)',padding:14,display:'flex',flexDirection:'column',gap:10}}>
            <Link to="/courses/math/algebra-1" style={{textDecoration:'none'}}>
              <button style={{width:'100%',padding:'9px 14px',background:'#f8fafc',border:'1px solid #e2e8f0',borderRadius:10,fontFamily:'Plus Jakarta Sans, sans-serif',fontSize:'0.82rem',fontWeight:600,color:'#475569',cursor:'pointer',textAlign:'left',display:'flex',alignItems:'center',gap:6}}>← Back to Dashboard</button>
            </Link>
            <div style={{background:'#f59e0b',borderRadius:12,padding:'13px 16px',display:'flex',alignItems:'center',justifyContent:'center',gap:10}}>
              <span style={{fontSize:'1.2rem'}}>🪙</span><span style={{fontWeight:800,fontSize:'1.5rem',color:'#fff'}}>{tokens}</span>
            </div>
            <button onClick={()=>setHeartShopOpen(true)} style={{background:hearts===0?'#dc2626':'#2563eb',borderRadius:12,padding:'11px 14px',display:'flex',alignItems:'center',gap:5,border:'none',cursor:'pointer',width:'100%'}}>
              <span style={{color:'#fff',fontWeight:700,fontSize:'0.85rem',marginRight:2}}>Hearts:</span>
              {Array.from({length:maxHearts},(_,i)=><span key={i} style={{fontSize:'0.88rem',opacity:i<hearts?1:0.25}}>❤️</span>)}
            </button>
            <div style={{fontWeight:700,fontSize:'0.95rem',color:'#1e293b',paddingTop:2}}>Topics</div>
            <div style={{display:'flex',flexDirection:'column',gap:5}}>
              {LESSONS_LIST.map((lesson,i)=>{
                const done=completedLessons.has(lesson.id), cur=activeLesson===lesson.id, locked=hearts===0&&!cur;
                return (
                  <div key={lesson.id} className={locked?'':'qd-row'} onClick={()=>selectLesson(lesson.id)} data-active={cur?'true':undefined}
                    style={{display:'flex',alignItems:'flex-start',gap:10,padding:'10px 12px',background:cur?'#2563eb':'#fff',border:`1px solid ${cur?'#2563eb':'#e5e7eb'}`,borderRadius:10,cursor:locked?'not-allowed':'pointer',opacity:locked?0.5:1,transition:'background 0.15s'}}>
                    <div style={{width:24,height:24,borderRadius:'50%',flexShrink:0,marginTop:1,display:'flex',alignItems:'center',justifyContent:'center',fontSize:locked?'0.65rem':'0.72rem',fontWeight:700,background:done?'#16a34a':cur?'rgba(255,255,255,0.25)':'#f1f5f9',color:done?'#fff':cur?'#fff':'#64748b'}}>
                      {locked?'🔒':done?'✓':i+1}
                    </div>
                    <div style={{flex:1,minWidth:0}}>
                      <div style={{fontSize:'0.78rem',fontWeight:cur?700:done?600:500,color:cur?'#fff':done?'#15803d':'#374151',lineHeight:1.35}}>{lesson.title}</div>
                      {locked&&<div style={{fontSize:'0.65rem',color:'#dc2626',fontWeight:600,marginTop:2}}>Locked - no hearts</div>}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* CONTENT */}
        <div style={{flex:1,minWidth:0,background:'#fff',borderRadius:16,border:'1px solid #e5e7eb',boxShadow:'0 2px 16px rgba(0,0,0,0.07)',overflow:'hidden'}}>
          <div style={{height:4,background:'#e5e7eb'}}>
            <div style={{height:'100%',background:'#2563eb',width:`${Math.max(5,(completedLessons.size/LESSONS_LIST.length)*100)}%`,transition:'width 0.4s'}}/>
          </div>
          <div ref={scrollRef} style={{padding:'24px 32px',overflowY:'auto',maxHeight:'calc(100vh - 84px)'}}>
            <div style={{fontSize:'0.82rem',color:'#94a3b8',marginBottom:18}}>Algebra 1 → Quadratic Functions &amp; Equations → {cl.title}</div>
            <div style={{display:'flex',alignItems:'center',gap:12,marginBottom:32}}>
              <span style={{fontSize:'2rem'}}>⛰️</span>
              <h1 style={{margin:0,fontSize:'1.9rem',fontWeight:800,color:'#1e293b'}}>{cl.title}</h1>
            </div>

            {/* CONCEPT */}
            <div style={{background:'#fff',borderRadius:16,padding:32,boxShadow:'0 2px 16px rgba(0,0,0,0.07)',border:'1px solid #e5e7eb',animation:'fadeSlideUp 0.5s ease both',marginBottom:32}}>
              <div style={{display:'flex',alignItems:'center',gap:10,marginBottom:18}}>
                <span style={{background:li.badgeBg,color:li.badgeColor,borderRadius:999,padding:'4px 14px',fontSize:'0.8rem',fontWeight:700}}>📖 {li.badge}</span>
                {completedSections.has(0)&&<span style={{background:'#dcfce7',color:'#16a34a',borderRadius:999,padding:'4px 10px',fontSize:'0.78rem',fontWeight:700}}>✓ Read</span>}
              </div>
              <h2 style={{margin:'0 0 8px',fontSize:'1.7rem',fontWeight:800,color:'#1e293b'}}>{cl.title==='Final Challenge Quiz'?'Final Challenge':cl.title}</h2>
              <p style={{margin:'0 0 20px',color:'#64748b',fontSize:'0.95rem'}}>{li.intro}</p>
              <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:24}}>
                <div>
                  {li.paragraphs.map((t,pi)=><p key={pi} style={{margin:'0 0 14px',color:'#374151',lineHeight:1.8,fontSize:'0.97rem'}}>{t}</p>)}
                  <div style={{background:'#f0fdf4',border:'1px solid #86efac',borderRadius:10,padding:'14px 16px',marginBottom:14}}>
                    <div style={{fontWeight:700,fontSize:'0.82rem',color:'#166534',marginBottom:8}}>{li.greenTitle}</div>
                    {li.greenItems.map(it=><div key={it} style={{fontFamily:'monospace',fontSize:'0.97rem',fontWeight:700,color:'#15803d',marginBottom:4}}>  • {it}</div>)}
                  </div>
                  <div style={{background:'#fef2f2',border:'1px solid #fca5a5',borderRadius:10,padding:'14px 16px'}}>
                    <div style={{fontWeight:700,fontSize:'0.82rem',color:'#991b1b',marginBottom:8}}>{li.redTitle}</div>
                    {li.redItems.map(it=><div key={it} style={{fontFamily:'monospace',fontSize:'0.97rem',fontWeight:700,color:'#dc2626',marginBottom:4}}>  • {it}</div>)}
                  </div>
                </div>
                <div>
                  <div style={{borderRadius:14,marginBottom:16,overflow:'hidden',border:'1px solid #e5e7eb'}}>{LESSON_VISUALS[activeLesson]||null}</div>
                  <div style={{background:'#fef9c3',border:'1px solid #fde047',borderRadius:10,padding:'14px 16px'}}>
                    <div style={{fontWeight:700,color:'#854d0e',fontSize:'0.85rem',marginBottom:6}}>💡 {li.insightTitle}</div>
                    <p style={{margin:0,color:'#713f12',fontSize:'0.9rem',lineHeight:1.7}}>{li.insightBody}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* EXAMPLES */}
            {activeLesson!==11&&(
              <div style={{background:'#fff',borderRadius:16,padding:32,boxShadow:'0 2px 16px rgba(0,0,0,0.07)',border:'1px solid #e5e7eb',marginBottom:32}}>
                <div style={{display:'flex',alignItems:'center',gap:10,marginBottom:18}}>
                  <span style={{background:'#f0fdf4',color:'#15803d',borderRadius:999,padding:'4px 14px',fontSize:'0.8rem',fontWeight:700}}>📊 Step-by-Step Examples</span>
                </div>
                <div style={{display:'flex',gap:10,flexWrap:'wrap',marginBottom:20}}>
                  {ces.map((ex,idx)=>(
                    <button key={ex.title} className="qd-tab" onClick={()=>{setActiveExample(idx);setEquationStep(0);}}
                      style={{borderRadius:999,padding:'9px 16px',fontWeight:700,cursor:'pointer',fontSize:'0.88rem',border:idx===activeExample?`2px solid ${eC(ex.difficulty)}`:'1.5px solid #e5e7eb',background:idx===activeExample?eB(ex.difficulty):'#f8fafc',color:idx===activeExample?eC(ex.difficulty):'#475569',transition:'all 0.15s'}}>
                      {exampleComplete[idx]?'✓ ':''}{ex.title}
                    </button>
                  ))}
                </div>
                {ce&&(
                  <div style={{display:'grid',gridTemplateColumns:'260px 1fr',gap:20}}>
                    <div style={{borderRadius:16,background:eB(ce.difficulty),border:`1px solid ${eC(ce.difficulty)}33`,padding:22}}>
                      <div style={{color:eC(ce.difficulty),fontSize:'0.76rem',fontWeight:800,letterSpacing:'.08em',textTransform:'uppercase',marginBottom:8}}>Example Focus</div>
                      <div style={{color:'#0f172a',fontWeight:800,fontSize:'1.05rem',marginBottom:12}}>{ce.title}</div>
                      <div style={{display:'inline-block',background:'#fff',border:`1px solid ${eC(ce.difficulty)}40`,borderRadius:8,padding:'5px 12px',fontSize:'0.78rem',fontWeight:700,color:eC(ce.difficulty),marginBottom:12}}>{ce.difficulty}</div>
                      <div style={{marginTop:8,fontSize:'0.8rem',color:'#64748b'}}>Step {equationStep+1} of {ce.steps.length}</div>
                      <div style={{marginTop:6,height:4,background:'#e5e7eb',borderRadius:999,overflow:'hidden'}}>
                        <div style={{height:'100%',background:eC(ce.difficulty),width:`${((equationStep+1)/ce.steps.length)*100}%`,transition:'width 0.3s'}}/>
                      </div>
                    </div>
                    <div style={{display:'flex',flexDirection:'column'}}>
                      {ce.steps.slice(0,equationStep+1).map((step,si)=>(
                        <div key={si} style={{border:'1px solid #e5e7eb',borderRadius:14,padding:'16px 18px',background:'#fff',marginBottom:12,animation:'stepReveal 0.3s ease both'}}>
                          <div style={{display:'flex',alignItems:'center',gap:10,marginBottom:10}}>
                            <div style={{width:26,height:26,borderRadius:999,background:'#eff6ff',color:'#2563eb',display:'grid',placeItems:'center',fontWeight:800,fontSize:'0.8rem',flexShrink:0}}>{si+1}</div>
                            <div style={{fontWeight:800,color:'#1f2937'}}>{step.label}</div>
                          </div>
                          <div style={{color:'#374151',lineHeight:1.8,fontSize:'0.94rem',whiteSpace:'pre-wrap'}}>{step.content}</div>
                        </div>
                      ))}
                      {equationStep<ce.steps.length-1?(
                        <button className="qd-step" onClick={advanceStep} style={{alignSelf:'flex-start',background:'#2563eb',color:'#fff',border:'none',borderRadius:12,padding:'11px 22px',fontFamily:'Plus Jakarta Sans, sans-serif',fontSize:'0.88rem',fontWeight:700,cursor:'pointer',transition:'background 0.15s'}}>Next Step →</button>
                      ):(
                        <div style={{display:'flex',alignItems:'center',gap:10}}>
                          <div style={{background:'#dcfce7',border:'1px solid #86efac',borderRadius:12,padding:'10px 18px',fontWeight:700,color:'#166534',fontSize:'0.88rem'}}>✓ Example complete! +25 XP</div>
                          {activeExample<ces.length-1&&<button onClick={()=>{setActiveExample(activeExample+1);setEquationStep(0);}} style={{background:'#f8fafc',border:'1px solid #e5e7eb',borderRadius:12,padding:'10px 16px',fontWeight:700,color:'#475569',cursor:'pointer',fontSize:'0.88rem'}}>Next Example →</button>}
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* PRACTICE */}
            {activeLesson!==11&&(
              <div style={{background:'#fff',borderRadius:16,padding:32,boxShadow:'0 2px 16px rgba(0,0,0,0.07)',border:'1px solid #e5e7eb',marginBottom:32}}>
                <div style={{display:'flex',alignItems:'center',gap:10,marginBottom:18}}>
                  <span style={{background:'#fef3c7',color:'#b45309',borderRadius:999,padding:'4px 14px',fontSize:'0.8rem',fontWeight:700}}>✏️ Practice Check</span>
                </div>
                {practiceDone?(
                  <div style={{background:'#f0fdf4',border:'1px solid #86efac',borderRadius:14,padding:24,textAlign:'center',animation:'scaleIn 0.3s ease'}}>
                    <div style={{fontSize:'2rem',marginBottom:8}}>🎉</div>
                    <div style={{fontWeight:800,color:'#166534',fontSize:'1.1rem',marginBottom:6}}>Practice Complete!</div>
                    <div style={{color:'#475569',fontSize:'0.92rem'}}>You answered {practiceCorrect} of {cps.length} correctly. +50 XP</div>
                  </div>
                ):cp?(
                  <>
                    <div style={{display:'flex',alignItems:'center',justifyContent:'space-between',gap:12,marginBottom:16,flexWrap:'wrap'}}>
                      <div style={{color:'#64748b',fontWeight:600,fontSize:'0.9rem'}}>Question {practiceIdx+1} of {cps.length}</div>
                      <div style={{background:dB(cp.difficulty),color:dC(cp.difficulty),borderRadius:999,padding:'5px 12px',fontSize:'0.78rem',fontWeight:800}}>{cp.difficulty}</div>
                    </div>
                    <div style={{background:'#f8fafc',border:'1px solid #e5e7eb',borderRadius:14,padding:'18px 20px',fontWeight:800,fontSize:'1.02rem',color:'#0f172a',marginBottom:14}}>{cp.question}</div>
                    <div style={{display:'grid',gap:10}}>
                      {cp.choices.map((opt,idx)=>(
                        <button key={opt} className="qd-ans" onClick={()=>handlePracticeAnswer(idx)} style={aB(idx,cp.answer,selectedAnswer)}>{opt}</button>
                      ))}
                    </div>
                    {selectedAnswer!==null&&(
                      <div style={{marginTop:16,borderRadius:14,padding:'16px 18px',background:selectedAnswer===cp.answer?'#f0fdf4':'#fef2f2',border:`1px solid ${selectedAnswer===cp.answer?'#86efac':'#fca5a5'}`,animation:'fadeSlideUp 0.3s ease'}}>
                        <div style={{fontWeight:800,color:selectedAnswer===cp.answer?'#166534':'#b91c1c',marginBottom:6}}>{selectedAnswer===cp.answer?'✅ Correct!':'❌ Review the reasoning'}</div>
                        <div style={{color:'#334155',lineHeight:1.7,fontSize:'0.94rem'}}>{cp.explanation}</div>
                        <button onClick={nextPractice} style={{marginTop:14,background:'#2563eb',color:'#fff',border:'none',borderRadius:12,padding:'11px 18px',fontFamily:'Plus Jakarta Sans, sans-serif',fontWeight:800,cursor:'pointer',fontSize:'0.88rem'}}>{practiceIdx<cps.length-1?'Next Practice →':'Finish Practice'}</button>
                      </div>
                    )}
                  </>
                ):null}
              </div>
            )}

            {/* QUIZ CARD */}
            <div style={{background:'#fff',borderRadius:20,padding:'36px 32px',boxShadow:'0 2px 16px rgba(0,0,0,0.07)',border:'1px solid #e5e7eb',marginBottom:32,textAlign:'center'}}>
              {lessonQuizDone?(
                <div style={{animation:'scaleIn 0.3s ease'}}>
                  <div style={{fontSize:'3rem',marginBottom:12}}>{qdp?'🏆':'📚'}</div>
                  <div style={{background:qdp?'#ede9fe':'#fee2e2',color:qdp?'#7c3aed':'#b91c1c',borderRadius:999,display:'inline-block',padding:'4px 14px',fontSize:'0.8rem',fontWeight:700,marginBottom:14}}>{activeLesson===11?'🏆 Final Quiz':'🗒️ Lesson Quiz'}</div>
                  <div style={{fontSize:'1.5rem',fontWeight:800,color:'#0f172a',marginBottom:8}}>{qdp?'Quiz Passed!':'Keep Practicing!'}</div>
                  <div style={{color:'#64748b',fontSize:'0.95rem',marginBottom:6}}>You scored <strong style={{color:'#0f172a'}}>{lessonQuizScore}</strong> out of <strong style={{color:'#0f172a'}}>{clq.length}</strong></div>
                  <div style={{color:'#64748b',fontSize:'0.88rem',marginBottom:24}}>{qdp?'Great work - lesson unlocked! ✓':`Score ${qpt} or higher to earn your lesson checkmark ✓`}</div>
                  <button onClick={()=>{setLessonQuizStarted(false);setLessonQuizIdx(0);setLessonQuizSelected(null);setLessonQuizScore(0);setLessonQuizDone(false);}} style={{background:'linear-gradient(135deg,#2563eb,#1d4ed8)',color:'#fff',border:'none',borderRadius:999,padding:'14px 32px',fontFamily:'Plus Jakarta Sans, sans-serif',fontWeight:800,cursor:'pointer',fontSize:'0.95rem',boxShadow:'0 4px 16px rgba(37,99,235,0.35)'}}>Retry Quiz →</button>
                </div>
              ):(
                <>
                  <div style={{fontSize:'3.2rem',marginBottom:14}}>{activeLesson===11?'🏆':'📝'}</div>
                  <div style={{background:'#ede9fe',color:'#7c3aed',borderRadius:999,display:'inline-block',padding:'4px 14px',fontSize:'0.8rem',fontWeight:700,marginBottom:16}}>{activeLesson===11?'🏆 Final Challenge Quiz':'🗒️ Lesson Quiz'}</div>
                  <div style={{fontSize:'1.55rem',fontWeight:800,color:'#0f172a',marginBottom:10}}>{activeLesson===11?'Quadratic Functions & Equations Final Quiz':`${cl.title} Quiz`}</div>
                  <div style={{color:'#64748b',fontSize:'0.93rem',marginBottom:6}}>{activeLesson===11?'20 questions covering all Quadratic Functions & Equations topics':`${clq.length} questions on ${cl.title}`}</div>
                  <div style={{color:'#64748b',fontSize:'0.88rem',marginBottom:28}}>Score {qpt}/{clq.length} or higher to earn your lesson checkmark ✓</div>
                  <button onClick={()=>{setLessonQuizStarted(true);setQuizModalOpen(true);}} style={{background:'linear-gradient(135deg,#2563eb,#1d4ed8)',color:'#fff',border:'none',borderRadius:999,padding:'15px 36px',fontFamily:'Plus Jakarta Sans, sans-serif',fontWeight:800,cursor:'pointer',fontSize:'1rem',boxShadow:'0 4px 20px rgba(37,99,235,0.4)'}}>Start Quiz →</button>
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* QUIZ MODAL */}
      {quizModalOpen&&cq&&(
        <div style={{position:'fixed',inset:0,zIndex:800,background:'linear-gradient(135deg,#1e3a8a 0%,#2563eb 55%,#1d4ed8 100%)',display:'flex',flexDirection:'column',fontFamily:'Plus Jakarta Sans, sans-serif'}}>
          <div style={{display:'flex',alignItems:'center',padding:'14px 20px',flexShrink:0}}>
            <button onClick={()=>{setQuizModalOpen(false);setLessonQuizStarted(false);setLessonQuizIdx(0);setLessonQuizSelected(null);setLessonQuizScore(0);}} style={{width:36,height:36,borderRadius:'50%',background:'rgba(255,255,255,0.18)',border:'none',color:'#fff',cursor:'pointer',fontSize:'1.1rem',fontWeight:800,display:'flex',alignItems:'center',justifyContent:'center',flexShrink:0}}>✕</button>
            <div style={{flex:1,margin:'0 16px',height:6,borderRadius:999,background:'rgba(255,255,255,0.25)',overflow:'hidden'}}>
              <div style={{height:'100%',borderRadius:999,background:'#fff',width:`${(lessonQuizIdx/clq.length)*100}%`,transition:'width 0.4s'}}/>
            </div>
            <div style={{display:'flex',gap:8,flexShrink:0}}>
              <div style={{background:'rgba(255,255,255,0.15)',borderRadius:999,padding:'5px 12px',display:'flex',alignItems:'center',gap:5}}><span>🪙</span><span style={{color:'#fff',fontWeight:700,fontSize:'0.9rem'}}>{tokens}</span></div>
              <div style={{background:'rgba(255,255,255,0.15)',borderRadius:999,padding:'5px 12px',display:'flex',alignItems:'center',gap:5}}><span>❤️</span><span style={{color:'#fff',fontWeight:700,fontSize:'0.9rem'}}>{hearts}</span></div>
            </div>
          </div>
          <div style={{flex:1,display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center',padding:'24px 20px 40px'}}>
            <div style={{width:'100%',maxWidth:580}}>
              <div style={{textAlign:'center',color:'rgba(255,255,255,0.7)',fontSize:'0.75rem',fontWeight:700,letterSpacing:'0.12em',textTransform:'uppercase',marginBottom:18}}>Question {lessonQuizIdx+1} of {clq.length}</div>
              <div style={{textAlign:'center',color:'#fff',fontWeight:800,fontSize:'1.28rem',lineHeight:1.5,marginBottom:34}}>{cq.question}</div>
              <div style={{display:'flex',flexDirection:'column',gap:12}}>
                {cq.choices.map((opt,idx)=>{
                  const ltrs=['A','B','C','D'];
                  let bg='#fff',bc='transparent',tc='#1e293b',lb='#f1f5f9',lc='#475569';
                  if(lessonQuizSelected!==null){
                    if(idx===cq.answer){bg='#dcfce7';bc='#16a34a';tc='#14532d';lb='#16a34a';lc='#fff';}
                    else if(idx===lessonQuizSelected){bg='#fee2e2';bc='#dc2626';tc='#7f1d1d';lb='#dc2626';lc='#fff';}
                    else{bg='rgba(255,255,255,0.55)';tc='#475569';}
                  }
                  return (
                    <button key={idx} onClick={()=>handleLessonQuizAnswer(idx)} disabled={lessonQuizSelected!==null}
                      style={{display:'flex',alignItems:'center',gap:14,background:bg,border:`2px solid ${bc}`,borderRadius:14,padding:'16px 20px',cursor:lessonQuizSelected!==null?'default':'pointer',textAlign:'left',transition:'all 0.2s',width:'100%',fontFamily:'Plus Jakarta Sans, sans-serif'}}>
                      <div style={{width:32,height:32,borderRadius:'50%',background:lb,color:lc,display:'flex',alignItems:'center',justifyContent:'center',fontWeight:800,fontSize:'0.85rem',flexShrink:0}}>{ltrs[idx]}</div>
                      <span style={{fontWeight:600,fontSize:'0.97rem',color:tc,lineHeight:1.4}}>{opt}</span>
                    </button>
                  );
                })}
              </div>
              {lessonQuizSelected!==null&&(
                <div style={{marginTop:24,textAlign:'center',animation:'fadeSlideUp 0.25s ease'}}>
                  <button onClick={nextLessonQuizQuestion} style={{background:'#fff',color:'#1d4ed8',border:'none',borderRadius:999,padding:'14px 40px',fontFamily:'Plus Jakarta Sans, sans-serif',fontWeight:800,cursor:'pointer',fontSize:'1rem',boxShadow:'0 4px 16px rgba(0,0,0,0.2)'}}>
                    {lessonQuizIdx<clq.length-1?'Next →':'Finish Quiz'}
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* HEART SHOP */}
      {heartShopOpen&&(
        <div onClick={()=>setHeartShopOpen(false)} style={{position:'fixed',inset:0,background:'rgba(0,0,0,0.45)',zIndex:500,display:'flex',alignItems:'center',justifyContent:'center',padding:20}}>
          <div onClick={e=>e.stopPropagation()} style={{background:'#fff',borderRadius:20,padding:'28px 24px',maxWidth:400,width:'100%',boxShadow:'0 24px 64px rgba(0,0,0,0.22)',animation:'scaleIn 0.25s ease',fontFamily:'Plus Jakarta Sans, sans-serif'}}>
            <div style={{textAlign:'center',marginBottom:20}}>
              <div style={{fontSize:48,marginBottom:10,lineHeight:1}}>❤️</div>
              <h2 style={{margin:0,fontSize:22,fontWeight:800,color:'#111827'}}>Heart Shop</h2>
              <p style={{margin:'6px 0 0',color:'#6b7280',fontSize:13}}>Restore your hearts to keep playing.</p>
            </div>
            <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:12,marginBottom:14}}>
              <div style={{background:'#eff6ff',border:'1px solid #bfdbfe',borderRadius:14,padding:'14px 16px',textAlign:'center'}}>
                <div style={{color:'#6b7280',fontSize:11,fontWeight:700,textTransform:'uppercase',letterSpacing:'.07em',marginBottom:6}}>Current Hearts</div>
                <div style={{color:'#1d4ed8',fontSize:26,fontWeight:800}}>{hearts}/{maxHearts}</div>
              </div>
              <div style={{background:'#fff7ed',border:'1px solid #fed7aa',borderRadius:14,padding:'14px 16px',textAlign:'center'}}>
                <div style={{color:'#6b7280',fontSize:11,fontWeight:700,textTransform:'uppercase',letterSpacing:'.07em',marginBottom:6}}>Your Tokens</div>
                <div style={{display:'flex',alignItems:'center',justifyContent:'center',gap:6,fontSize:26,fontWeight:800,color:'#c2410c'}}><span style={{fontSize:20}}>🪙</span><span>{tokens}</span></div>
              </div>
            </div>
            <div style={{background:'#f9fafb',border:'1px solid #e5e7eb',borderRadius:14,padding:'12px 16px',marginBottom:14,textAlign:'center',color:'#374151',fontWeight:700,fontSize:15}}>1 Heart = {HEART_TOKEN_COST} Tokens</div>
            {hearts>=maxHearts?<div style={{background:'#f0fdf4',border:'1px solid #bbf7d0',borderRadius:14,padding:'12px 16px',color:'#166534',textAlign:'center',fontWeight:700,fontSize:14,marginBottom:16}}>Your hearts are already full.</div>
              :tokens<HEART_TOKEN_COST?<div style={{background:'#fef2f2',border:'1px solid #fecaca',borderRadius:14,padding:'12px 16px',color:'#991b1b',textAlign:'center',fontWeight:600,fontSize:14,marginBottom:16}}>Not enough tokens to buy hearts.</div>
              :<div style={{marginBottom:16}}/>}
            <div style={{display:'flex',gap:10}}>
              <button onClick={()=>setHeartShopOpen(false)} style={{flex:1,padding:'13px 0',background:'#f3f4f6',border:'1px solid #e5e7eb',borderRadius:12,fontWeight:700,color:'#374151',cursor:'pointer',fontFamily:'Plus Jakarta Sans, sans-serif',fontSize:14}}>Cancel</button>
              <button onClick={buyHearts} disabled={hearts>=maxHearts||tokens<HEART_TOKEN_COST} style={{flex:1.5,padding:'13px 0',background:hearts>=maxHearts||tokens<HEART_TOKEN_COST?'#d1d5db':'#2563eb',border:'none',borderRadius:12,fontWeight:800,color:hearts>=maxHearts||tokens<HEART_TOKEN_COST?'#9ca3af':'#fff',cursor:hearts>=maxHearts||tokens<HEART_TOKEN_COST?'not-allowed':'pointer',fontFamily:'Plus Jakarta Sans, sans-serif',fontSize:13}}>Buy 1 Heart ({HEART_TOKEN_COST} tokens)</button>
            </div>
          </div>
        </div>
      )}

      {xpPops.map(p=><div key={p.id} style={{position:'fixed',top:'20%',right:32,zIndex:999,background:'#fef9c3',border:'2px solid #fde047',borderRadius:999,padding:'8px 16px',fontWeight:800,color:'#854d0e',fontSize:'1rem',pointerEvents:'none',animation:'xpBurst 2s ease forwards'}}>+{p.amount} XP ⚡</div>)}
      {showConfetti&&dots.map(d=><div key={d.id} style={{position:'fixed',top:d.top,left:d.left,width:d.size,height:d.size,borderRadius:'50%',background:d.color,zIndex:998,pointerEvents:'none',animation:`celebPop 1.5s ${d.delay} ease forwards`}}/>)}
    </div>
  );
}
