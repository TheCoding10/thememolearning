import { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { useAppContext } from '../context/AppContext.jsx';
import { ACTIONS } from '../context/appReducer.js';
import { HEART_TOKEN_COST } from '../data/constants.js';
import { LESSONS_LIST, LESSON_EXAMPLES, LESSON_PRACTICE, LESSON_QUIZZES, QUIZ_QUESTIONS } from '../data/systemsData.js';

// ─── LESSON CONCEPT DATA ─────────────────────────────────────────────────────
const LESSON_CONTENT = {
  1: {
    badge: 'Core Concept', badgeBg: '#dbeafe', badgeColor: '#1d4ed8',
    intro: 'A system of equations is a set of two or more equations sharing the same variables. A solution must satisfy every equation in the system at the same time - not just one.',
    paragraphs: [
      'A system of linear equations consists of two or more linear equations with the same unknowns. Solving the system means finding every ordered pair (x, y) that makes ALL equations true simultaneously. Geometrically this corresponds to finding the intersection point(s) of the graphs of all equations in the system.',
      'There are exactly three possible outcomes for a system of two linear equations: (1) One solution - the two lines intersect at exactly one point; (2) No solution - the lines are parallel and never meet; (3) Infinitely many solutions - the lines are identical (one is a multiple of the other). Identifying which case you have before choosing a method saves time and prevents mistakes.',
      'Verifying a solution is non-negotiable. Substitute the candidate ordered pair into BOTH original equations and confirm that both produce true statements. A pair that satisfies only one equation is NOT a system solution. This two-equation check is the most commonly skipped step - skipping it costs full marks when the candidate pair is wrong.',
    ],
    greenTitle: '✅ A system solution must:',
    greenItems: ['Satisfy EVERY equation simultaneously', 'Be written as an ordered pair (x, y)', 'Be verified in all original equations', 'Represent the intersection of all graphs'],
    redTitle: '❌ Common errors:',
    redItems: ['Checking only one equation', 'Forgetting to find both x and y', 'Assuming every system has one solution', 'Checking in a rearranged form instead of the original'],
    visualIcon: '⚡', visualTitle: 'Checking (3, 2) in a system',
    visualEquation: 'x+y=5 → 3+2=5 ✓   2x−y=4 → 6−2=4 ✓',
    visualBody: 'Substitute (3,2) into BOTH equations. Both yield true statements → (3,2) IS the solution.',
    insightTitle: 'Simultaneous = all at once',
    insightBody: '"Simultaneous" is the key word. A system solution is not any solution to any single equation - it is the unique point where all graphs cross. This is why both checks are mandatory, not optional.',
  },
  2: {
    badge: 'Graphing Method', badgeBg: '#d1fae5', badgeColor: '#065f46',
    intro: 'Solving by graphing means drawing both lines on the same coordinate plane and identifying their intersection point. The intersection\'s coordinates are the system\'s solution.',
    paragraphs: [
      'To solve by graphing: (1) Rewrite both equations in slope-intercept form y = mx + b. (2) Plot each line using the y-intercept and slope. (3) Identify the point where the lines cross. (4) Read the x- and y-coordinates of that point. (5) Always verify by substituting back into both original equations - reading a graph can introduce rounding errors.',
      'Three graphical outcomes are possible. If the lines cross at one point, the system has exactly one solution (consistent and independent). If the lines are parallel (same slope, different y-intercept), the system has no solution (inconsistent). If the lines are identical (same slope, same y-intercept), every point on the line is a solution (consistent and dependent - infinitely many solutions).',
      'The graphing method is visually intuitive but imprecise. When the intersection point has fractional or irrational coordinates, it is almost impossible to read accurately from a hand-drawn graph. For exact answers, always use algebra (substitution or elimination). Reserve graphing for quickly estimating solutions or confirming algebraic results.',
    ],
    greenTitle: '✅ Graphing method steps:',
    greenItems: ['Convert both equations to y = mx + b', 'Plot y-intercept and use slope for second point', 'Extend both lines and find intersection', 'Verify intersection coordinates in both equations'],
    redTitle: '⚠️ Graphing pitfalls:',
    redItems: ['Reading fractional coordinates inaccurately', 'Forgetting to convert to slope-intercept form first', 'Extending lines in only one direction', 'Not verifying the visual answer algebraically'],
    visualIcon: '📉', visualTitle: 'Two lines crossing',
    visualEquation: 'y = x+1 and y = −x+5  →  intersect at (2, 3)',
    visualBody: 'Each line has its own slope and y-intercept. The crossing point (2, 3) satisfies both equations simultaneously.',
    insightTitle: 'Graphing reveals the big picture',
    insightBody: 'Before solving algebraically, sketch a rough graph. It immediately tells you whether to expect one solution, no solution, or infinitely many - saving you from algebraic dead ends.',
  },
  3: {
    badge: 'Substitution', badgeBg: '#ede9fe', badgeColor: '#7c3aed',
    intro: 'The substitution method replaces one variable with an equivalent expression from the other equation, reducing the system to a single equation in one variable - which you already know how to solve.',
    paragraphs: [
      'Substitution works in three stages: (1) Isolate one variable in one equation. Choose the variable with a coefficient of 1 or −1 to avoid introducing fractions. (2) Substitute that expression into the OTHER equation. Now only one variable remains. (3) Solve the resulting single-variable equation, then back-substitute to find the second variable. Always finish by checking both values in the original equations.',
      'Choosing which variable to isolate matters. If one equation already has y = ... or x = ..., use that immediately - that is a gift. If both equations have all coefficients greater than 1, pick the variable whose coefficient is smallest (ideally 1). Isolating a variable with a coefficient of 2 or 3 creates fractions that multiply through the entire problem.',
      'Back-substitution is the final algebraic step. Once you have x, substitute it into the simplest original equation (often the one you isolated from) to find y. Do not substitute back into a rearranged or intermediate form - use one of the original equations to avoid carrying errors forward. Then verify in the OTHER original equation.',
    ],
    greenTitle: '✅ Substitution process:',
    greenItems: ['Isolate variable with coefficient 1 (if possible)', 'Substitute expression into the OTHER equation', 'Solve the resulting one-variable equation', 'Back-substitute and verify in both originals'],
    redTitle: '❌ Substitution errors:',
    redItems: ['Substituting into the SAME equation you isolated from', 'Forgetting to distribute after substituting', 'Losing a negative sign when isolating', 'Back-substituting into an intermediate step instead of an original'],
    visualIcon: '🔄', visualTitle: 'Substitution chain',
    visualEquation: 'y = 2x+1  →  sub into  x+y=7  →  3x+1=7  →  x=2, y=5',
    visualBody: 'Replace y with (2x+1) in the second equation. One variable remains. Solve for x, then get y from the first equation.',
    insightTitle: 'Isolation strategy',
    insightBody: 'Before substituting, scan all four coefficients. The smallest one is your target for isolation. Isolating a "1" coefficient produces zero fractions. Every extra coefficient adds a fraction that ripples through the whole problem.',
  },
  4: {
    badge: 'Elimination', badgeBg: '#fee2e2', badgeColor: '#b91c1c',
    intro: 'The elimination method (also called addition/subtraction method) adds or subtracts the two equations to cancel one variable, leaving a single-variable equation that is instantly solvable.',
    paragraphs: [
      'Elimination works when one pair of coefficients is already opposite (e.g., +3y and −3y) or equal (e.g., +2y and +2y). For opposite coefficients, ADD the equations. For equal coefficients, SUBTRACT one equation from the other. The target variable vanishes - this is called "elimination." Solve the remaining one-variable equation, then substitute back to find the eliminated variable.',
      'The key principle is that adding two true equations always produces another true equation. If x + y = 5 is true AND x − y = 1 is true, then their sum 2x = 6 is also true - and it has one fewer variable. This is not a trick; it is a consequence of the addition property of equality applied to two simultaneously true equations.',
      'After finding one variable, always substitute into one of the ORIGINAL equations - not into a sum or difference you created. Then verify both values in the other original equation. The most common finishing error is substituting into the intermediate combined equation rather than an original one.',
    ],
    greenTitle: '✅ Elimination steps:',
    greenItems: ['Arrange both equations in Ax + By = C form', 'Identify opposite or equal coefficient pairs', 'Add (opposite) or subtract (equal) to eliminate one variable', 'Solve, back-substitute into original, verify'],
    redTitle: '❌ Elimination errors:',
    redItems: ['Subtracting only the left side but not the right side', 'Forgetting to flip signs when subtracting', 'Substituting back into the combined equation', 'Not checking both values in both original equations'],
    visualIcon: '➕', visualTitle: 'Cancellation in action',
    visualEquation: 'x+y=7  plus  x−y=3  gives  2x=10 → x=5, y=2',
    visualBody: 'The +y and −y terms cancel when added. One equation, one variable - solved instantly.',
    insightTitle: 'Opposite coefficients are the signal',
    insightBody: 'Train your eye to spot opposite coefficient pairs before choosing your method. If you see +3y and −3y in a system, elimination by addition takes two steps. Missing this pattern and choosing substitution instead adds unnecessary work.',
  },
  5: {
    badge: 'Scaled Elimination', badgeBg: '#fef3c7', badgeColor: '#b45309',
    intro: 'When no coefficient pair is already opposite, multiply one or both equations by constants chosen to create opposite coefficients, then proceed with standard elimination.',
    paragraphs: [
      'If the coefficient of x in Equation 1 is 3 and in Equation 2 is 5, multiply Equation 1 by 5 and Equation 2 by −3. The x-terms become 15x and −15x - opposites that cancel when added. The multipliers are always chosen so that the LCM (least common multiple) of the coefficients appears, with one being positive and the other negative.',
      'You can also choose to eliminate y instead of x. Find the LCM of the y-coefficients, then multiply each equation so the y-terms become opposite. Always choose the variable whose coefficients have the smaller LCM - this keeps the arithmetic cleaner. Both choices eliminate a variable and lead to the same final answer, so pick the more convenient one.',
      'An important technique: if both equations have fractional coefficients, first multiply each equation by its own LCD (least common denominator) to clear fractions completely. Work with clean integers before applying elimination. Similarly, if coefficients are decimals, multiply by an appropriate power of 10 first.',
    ],
    greenTitle: '✅ Scaled elimination process:',
    greenItems: ['Find the LCM of the coefficients you want to cancel', 'Multiply each equation by its scaling factor', 'One factor positive, one factor negative (to create opposites)', 'Add, solve, back-substitute, verify'],
    redTitle: '⚠️ Scaling errors:',
    redItems: ['Multiplying only the left side, not the constant too', 'Choosing multipliers that create equal (not opposite) coefficients', 'Forgetting to scale EVERY term in the equation', 'Adding instead of subtracting (or vice versa) after scaling'],
    visualIcon: '⚖️', visualTitle: 'LCM scaling',
    visualEquation: '2x+3y=12 and 3x+2y=13  →  ×3/×−2  →  cancel 6x terms',
    visualBody: 'Multiply Eq 1 by 3 (→ 6x) and Eq 2 by −2 (→ −6x). Add: x-terms cancel, leaving only y.',
    insightTitle: 'The LCM shortcut',
    insightBody: 'LCM(a, b) gives the target coefficient. Divide the target by each coefficient to get your scaling factors. Example: eliminate x with coefficients 4 and 6 → LCM=12, scale by 3 and −2.',
  },
  6: {
    badge: 'Special Cases', badgeBg: '#f0f9ff', badgeColor: '#0369a1',
    intro: 'Not every system has a unique solution. Two special cases - no solution and infinitely many solutions - arise when the lines are parallel or identical, and both can be detected algebraically without graphing.',
    paragraphs: [
      'A system has NO SOLUTION when the two equations describe parallel lines. Parallel lines have the same slope but different y-intercepts. Algebraically, elimination or substitution produces a contradiction - a false statement like 0 = 5. This contradiction proves the system is inconsistent. You can predict this case before solving: if the ratio of x-coefficients equals the ratio of y-coefficients but NOT the ratio of constants, the lines are parallel.',
      'A system has INFINITELY MANY SOLUTIONS when the two equations describe the exact same line (coincident lines). One equation is simply a scalar multiple of the other. Algebraically, elimination or substitution produces an identity - a statement that is always true like 0 = 0. The solution set is every point on that line, written as {(x, y) | ax + by = c} or equivalently parameterized in terms of one variable.',
      'The three cases correspond to three geometric situations: (1) Two distinct intersecting lines → one solution; (2) Two parallel lines → no solution; (3) Two coincident lines → infinitely many solutions. The algebraic signals are unmistakable: a unique solution produces definite x and y values; a false statement signals no solution; a true identity signals infinitely many solutions. Never guess - the algebra tells you exactly which case you have.',
    ],
    greenTitle: '✅ Algebraic signals:',
    greenItems: ['Unique x and y values → one solution', '0 = (nonzero number) → no solution (inconsistent)', '0 = 0 → infinitely many solutions (dependent)', 'Same equation both sides → coincident (dependent)'],
    redTitle: '❌ Common confusions:',
    redItems: ['Treating 0=0 as "x=0 and y=0" (wrong - not the origin!)', 'Stopping at the false statement without saying "no solution"', 'Thinking parallel lines eventually intersect', 'Misreading a multiple as a different equation'],
    visualIcon: '🔀', visualTitle: 'Three possible outcomes',
    visualEquation: 'Intersecting → (x,y)  |  Parallel → ∅  |  Same line → all points',
    visualBody: 'Every system of two linear equations falls into exactly one of these three categories. The algebraic result during solving tells you which.',
    insightTitle: 'The ratio test',
    insightBody: 'For ax+by=c and dx+ey=f: if a/d = b/e ≠ c/f → no solution. If a/d = b/e = c/f → infinite solutions. If a/d ≠ b/e → exactly one solution. Apply this before starting algebra.',
  },
  7: {
    badge: 'Inequality Systems', badgeBg: '#ecfdf5', badgeColor: '#059669',
    intro: 'A system of linear inequalities consists of two or more linear inequalities. Its solution is the overlapping region where all inequalities are satisfied simultaneously - a shaded area on the coordinate plane, not a single point.',
    paragraphs: [
      'Each linear inequality divides the coordinate plane into two half-planes separated by a boundary line. The boundary line itself is included if the inequality uses ≤ or ≥ (drawn solid) and excluded if it uses < or > (drawn dashed). To determine which half-plane to shade, test any convenient point not on the line - the origin (0, 0) is the most common choice. If the test point satisfies the inequality, shade that side; otherwise shade the opposite side.',
      'The solution to a system of inequalities is the intersection (overlap) of all individual solution regions. Points in the overlap satisfy every inequality simultaneously. This region may be bounded (finite area, like a polygon) or unbounded (extends infinitely). Graphically, the overlap is the area that receives all layers of shading when you graph each inequality separately.',
      'To verify a point is in the solution: substitute its coordinates into EVERY inequality in the system. All must produce true statements. To show a point is NOT in the solution, you only need one inequality to fail - one false result eliminates the point from the solution set entirely.',
    ],
    greenTitle: '✅ Graphing inequality systems:',
    greenItems: ['Solid boundary for ≤ or ≥ (included)', 'Dashed boundary for < or > (excluded)', 'Test the origin to determine shading side', 'Solution is the overlap of all shaded regions'],
    redTitle: '❌ Inequality errors:',
    redItems: ['Shading the wrong side of the boundary', 'Using solid line for strict inequality (< or >)', 'Testing a point ON the boundary (undefined result)', 'Calling the region the "union" instead of the "intersection"'],
    visualIcon: '🎯', visualTitle: 'Overlapping solution regions',
    visualEquation: 'y≥x−1  AND  y<−x+5  →  overlap is the solution',
    visualBody: 'Shade each inequality separately, then identify where both shadings overlap. Only points in the overlap satisfy the system.',
    insightTitle: 'Origin test rule',
    insightBody: 'If the boundary line does not pass through the origin, always use (0, 0) as your test point - the arithmetic is trivial. If the line passes through the origin, pick (0, 1) or (1, 0) instead.',
  },
  8: {
    badge: 'Graphing Regions', badgeBg: '#fdf4ff', badgeColor: '#7c3aed',
    intro: 'The solution region of a system of inequalities is a polygon (or unbounded region) on the coordinate plane. Its corner points (vertices) are found by solving the systems formed by pairs of boundary lines.',
    paragraphs: [
      'Every corner vertex of the solution region sits at the intersection of two boundary lines. To find a vertex: take any two boundary lines, set them equal to each other (or solve the system of equations formed by those two lines), and find their intersection point. A region bounded by n lines has at most n vertices, each at the junction of two of those lines.',
      'Whether a vertex is included in the solution set depends on whether the boundary lines through it are solid (≤ or ≥) or dashed (< or >). If both boundary lines at a vertex are solid, the vertex is included. If either boundary is dashed, the vertex is excluded. This distinction matters when the solution set includes or excludes its boundary points.',
      'In optimization problems (linear programming), the maximum or minimum value of an objective function over a feasible region always occurs at one of the corner vertices. This is the Vertex Theorem. Even if you are not doing optimization, identifying corner vertices gives you the clearest description of the solution region: name the vertices and state what connects them.',
    ],
    greenTitle: '✅ Finding the solution region:',
    greenItems: ['Graph each boundary line (solid or dashed)', 'Shade each half-plane using a test point', 'Identify the overlap as the solution region', 'Find corner vertices by solving pairs of boundary equations'],
    redTitle: '⚠️ Region description errors:',
    redItems: ['Listing points inside the region instead of vertices', 'Forgetting to check whether vertices are included', 'Confusing bounded and unbounded regions', 'Only graphing one inequality and stopping'],
    visualIcon: '📐', visualTitle: 'Triangular solution region',
    visualEquation: 'x≥0, y≥0, x+y≤5  →  triangle with vertices (0,0),(5,0),(0,5)',
    visualBody: 'Three inequalities create a triangular bounded region. Vertices are found at intersections of boundary pairs.',
    insightTitle: 'Count your boundaries',
    insightBody: 'n inequalities create at most n boundary lines and n vertices. Before graphing, count your inequalities - this tells you the maximum number of sides and corners your solution region can have.',
  },
  9: {
    badge: 'Applications', badgeBg: '#f0fdf4', badgeColor: '#15803d',
    intro: 'Real-world systems arise whenever two conditions must be satisfied simultaneously. The critical skills are defining variables precisely, translating conditions into equations, solving, and interpreting the answer in context.',
    paragraphs: [
      'Step 1 - Define variables. Always state clearly what each variable represents, including units. "Let x = the number of adult tickets sold" is precise. "Let x = adults" is ambiguous. Precise definitions prevent substituting numbers into the wrong equation later. Two unknowns require two equations - one condition per equation.',
      'Step 2 - Set up the system. Each condition in the problem becomes one equation. Common condition types are: total quantity (x + y = total), total value or cost (p₁x + p₂y = total value), rate × time = distance (combined or opposing motion), mixture (concentration₁ × volume₁ + concentration₂ × volume₂ = final concentration × final volume). Identify the type of condition before writing the equation.',
      'Step 3 - Solve and interpret. Choose the most efficient method based on the structure of your equations. After solving, re-read the problem: check that your answers make sense in context (negative quantities of physical items are impossible), include units, and answer the specific question asked - not just what x and y are. Verify both values in both original equations.',
    ],
    greenTitle: '✅ Word problem strategy:',
    greenItems: ['Define variables with units explicitly stated', 'Write one equation per condition given', 'Identify problem type (mixture, rate, cost, etc.)', 'Interpret your answer in the context of the problem'],
    redTitle: '⚠️ Word problem traps:',
    redItems: ['Setting up only one equation for two unknowns', 'Swapping what x and y represent mid-problem', 'Forgetting units on the final answer', 'Not checking if negative answers are physically possible'],
    visualIcon: '💼', visualTitle: 'System from a scenario',
    visualEquation: 'Adults+Children=50 and 12a+7c=450  →  solve for a and c',
    visualBody: 'One equation for count, one for value. Two equations, two unknowns - ready to solve by any method.',
    insightTitle: 'Two unknowns = two equations',
    insightBody: 'This is the golden rule of word problems: every unknown requires its own independent equation. If you have two unknowns and only one equation, you cannot get a unique solution - go back and find the second condition in the problem.',
  },
  10: {
    badge: 'Method Strategy', badgeBg: '#fef9c3', badgeColor: '#854d0e',
    intro: 'Graphing, substitution, and elimination all solve the same systems - but each has contexts where it is clearly fastest. Recognizing which method fits the structure of a system is an essential efficiency skill.',
    paragraphs: [
      'Choose GRAPHING when both equations are already in slope-intercept form with integer or simple fractional slopes and y-intercepts, and when a visual overview is more important than a guaranteed exact answer. Graphing is also the first step in understanding inequality systems. Avoid graphing when you need a precise answer involving fractions or when the intersection coordinates are not integers.',
      'Choose SUBSTITUTION when one variable is already isolated (y = ... or x = ...) or when one coefficient is 1 or −1, making isolation immediate with no fractions. Substitution works particularly well when the system has one equation in slope-intercept form and one in standard form. Avoid substitution when all coefficients are larger integers - it introduces complicated fractions immediately.',
      'Choose ELIMINATION when both equations are in standard form Ax + By = C, especially when one pair of coefficients is already opposite or can be made opposite with simple multiplication. Elimination keeps all arithmetic in integer form when the LCM of the coefficients is reasonable. Also use elimination to detect special cases: if elimination produces 0 = 0 or 0 = k (k ≠ 0), you immediately know the number of solutions without further work.',
    ],
    greenTitle: '✅ Method selection guide:',
    greenItems: ['Isolated variable → substitution immediately', 'Opposite coefficients already → elimination by addition', 'Both in slope-intercept, need overview → graphing', 'Standard form, large coefficients → scaled elimination'],
    redTitle: '❌ Method mismatch mistakes:',
    redItems: ['Graphing when exact fractional answer is required', 'Substituting when all coefficients are multi-digit integers', 'Eliminating when neither variable has matching coefficients and you\'ve not scaled', 'Switching methods mid-problem without restarting from the original equations'],
    visualIcon: '🗺️', visualTitle: 'Decision tree',
    visualEquation: 'Variable isolated? → Sub  |  Opposite coefficients? → Elim  |  Both in y=mx+b? → Graph',
    visualBody: 'Read the system\'s structure first. The right method falls out of the structure - don\'t pick a method before looking at the equations.',
    insightTitle: 'All methods give the same answer',
    insightBody: 'There is no "wrong" method - only slower ones. If substitution and elimination both give (3, 5), they are both correct. Efficiency is the only reason to choose. On a timed test, recognizing structure saves minutes.',
  },
};

// ─── LESSON SVG VISUALS ──────────────────────────────────────────────────────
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
  1: (
    <svg width="100%" viewBox="0 0 280 200" style={{display:'block',borderRadius:8}}>
      <rect width="280" height="200" fill="#eff6ff"/>
      <text x={140} y={18} textAnchor="middle" fontSize={10} fontWeight={700} fill="#1e40af" fontFamily="sans-serif">Verifying a System Solution</text>
      <rect x={14} y={28} width={120} height={70} rx={8} fill="white" stroke="#bfdbfe" strokeWidth={1.5}/>
      <text x={74} y={44} textAnchor="middle" fontSize={9} fontWeight={700} fill="#1d4ed8" fontFamily="sans-serif">Equation 1</text>
      <text x={74} y={60} textAnchor="middle" fontSize={11} fontWeight={700} fill="#1e293b" fontFamily="monospace">x + y = 5</text>
      <text x={74} y={75} textAnchor="middle" fontSize={9} fill="#059669" fontFamily="monospace">3 + 2 = 5 ✓</text>
      <text x={74} y={90} textAnchor="middle" fontSize={8} fill="#6b7280" fontFamily="sans-serif">Equation 1 satisfied</text>
      <rect x={146} y={28} width={120} height={70} rx={8} fill="white" stroke="#bfdbfe" strokeWidth={1.5}/>
      <text x={206} y={44} textAnchor="middle" fontSize={9} fontWeight={700} fill="#1d4ed8" fontFamily="sans-serif">Equation 2</text>
      <text x={206} y={60} textAnchor="middle" fontSize={11} fontWeight={700} fill="#1e293b" fontFamily="monospace">2x − y = 4</text>
      <text x={206} y={75} textAnchor="middle" fontSize={9} fill="#059669" fontFamily="monospace">6 − 2 = 4 ✓</text>
      <text x={206} y={90} textAnchor="middle" fontSize={8} fill="#6b7280" fontFamily="sans-serif">Equation 2 satisfied</text>
      <circle cx={140} cy={112} r={18} fill="#fbbf24" stroke="#d97706" strokeWidth={2}/>
      <text x={140} y={108} textAnchor="middle" fontSize={9} fontWeight={700} fill="#92400e" fontFamily="sans-serif">(3, 2)</text>
      <text x={140} y={120} textAnchor="middle" fontSize={8} fill="#92400e" fontFamily="sans-serif">Solution</text>
      <line x1={74} y1={98} x2={124} y2={108} stroke="#2563eb" strokeWidth={1.5} strokeDasharray="4,2"/>
      <line x1={206} y1={98} x2={156} y2={108} stroke="#2563eb" strokeWidth={1.5} strokeDasharray="4,2"/>
      <rect x={16} y={148} width={248} height={40} rx={6} fill="#dcfce7"/>
      <text x={140} y={162} textAnchor="middle" fontSize={9} fontWeight={700} fill="#166534" fontFamily="sans-serif">Both equations satisfied → (3, 2) IS the solution</text>
      <text x={140} y={180} textAnchor="middle" fontSize={8} fill="#166534" fontFamily="sans-serif">If even one equation fails, the pair is NOT a system solution</text>
    </svg>
  ),
  2: (
    <svg width="100%" viewBox="0 0 280 200" style={{display:'block',borderRadius:8}}>
      <CoordBase/>
      {/* Line 1: y = x + 1, slope 1, intercept 1 → passes through (0,1) and (3,4) */}
      <line x1={0} y1={80} x2={200} y2={-120} stroke="#2563eb" strokeWidth={2} style={{clipPath:'inset(0)'}}/>
      <line x1={60} y1={200} x2={260} y2={0} stroke="#2563eb" strokeWidth={2}/>
      {/* Line 2: y = -x + 5, slope -1, intercept 5 → passes through (0,5) and (5,0) */}
      <line x1={0} y1={0} x2={240} y2={200} stroke="#7c3aed" strokeWidth={2}/>
      {/* Intersection at (2,3) → x=2 is 40px right of center(140), y=3 is 60px up from center(100) */}
      <circle cx={180} cy={40} r={7} fill="#ef4444" stroke="white" strokeWidth={2}/>
      <rect x={184} y={20} width={64} height={22} rx={4} fill="#fee2e2"/>
      <text x={216} y={29} textAnchor="middle" fontSize={8} fontWeight={700} fill="#b91c1c" fontFamily="sans-serif">Intersection</text>
      <text x={216} y={38} textAnchor="middle" fontSize={9} fontWeight={700} fill="#b91c1c" fontFamily="monospace">(2, 3)</text>
      <rect x={6} y={150} width={80} height={16} rx={3} fill="#dbeafe"/>
      <text x={46} y={161} textAnchor="middle" fontSize={8} fontWeight={700} fill="#1d4ed8" fontFamily="sans-serif">y = x+1  (blue)</text>
      <rect x={6} y={170} width={90} height={16} rx={3} fill="#ede9fe"/>
      <text x={51} y={181} textAnchor="middle" fontSize={8} fontWeight={700} fill="#7c3aed" fontFamily="sans-serif">y = −x+5  (purple)</text>
      <rect x={160} y={150} width={116} height={40} rx={5} fill="#f0fdf4"/>
      <text x={218} y={163} textAnchor="middle" fontSize={8} fontWeight={700} fill="#166534" fontFamily="sans-serif">x+1=−x+5 → x=2</text>
      <text x={218} y={176} textAnchor="middle" fontSize={8} fill="#166534" fontFamily="sans-serif">Solution: (2, 3) ✓</text>
    </svg>
  ),
  3: (
    <svg width="100%" viewBox="0 0 280 200" style={{display:'block',borderRadius:8}}>
      <rect width="280" height="200" fill="#faf5ff"/>
      <text x={140} y={16} textAnchor="middle" fontSize={10} fontWeight={700} fill="#7c3aed" fontFamily="sans-serif">Substitution Method</text>
      <rect x={8} y={24} width={264} height={28} rx={6} fill="white" stroke="#c4b5fd" strokeWidth={1.5}/>
      <text x={140} y={36} textAnchor="middle" fontSize={9} fontWeight={700} fill="#6d28d9" fontFamily="sans-serif">System:</text>
      <text x={140} y={46} textAnchor="middle" fontSize={10} fontWeight={700} fill="#1e293b" fontFamily="monospace">y = 2x − 1   and   x + y = 8</text>
      <text x={70} y={74} textAnchor="middle" fontSize={8} fontWeight={700} fill="#7c3aed" fontFamily="sans-serif">Step 1: y already isolated</text>
      <rect x={10} y={78} width={120} height={18} rx={4} fill="#ede9fe"/>
      <text x={70} y={90} textAnchor="middle" fontSize={10} fontWeight={700} fill="#7c3aed" fontFamily="monospace">y = 2x − 1</text>
      <polygon points="140,84 148,80 148,88" fill="#f59e0b"/>
      <text x={150} y={90} fontSize={8} fontWeight={700} fill="#f59e0b" fontFamily="sans-serif">Substitute!</text>
      <text x={70} y={114} textAnchor="middle" fontSize={8} fontWeight={700} fill="#059669" fontFamily="sans-serif">Step 2: Sub into Eq 2</text>
      <rect x={10} y={118} width={120} height={18} rx={4} fill="#d1fae5"/>
      <text x={70} y={130} textAnchor="middle" fontSize={9} fontWeight={700} fill="#059669" fontFamily="monospace">x + (2x−1) = 8</text>
      <text x={70} y={154} textAnchor="middle" fontSize={8} fontWeight={700} fill="#1d4ed8" fontFamily="sans-serif">Step 3: Solve for x</text>
      <rect x={10} y={158} width={120} height={18} rx={4} fill="#dbeafe"/>
      <text x={70} y={170} textAnchor="middle" fontSize={9} fontWeight={700} fill="#1d4ed8" fontFamily="monospace">3x − 1 = 8 → x = 3</text>
      <rect x={148} y={74} width={124} height={40} rx={6} fill="#fef9c3" stroke="#fde047" strokeWidth={1}/>
      <text x={210} y={87} textAnchor="middle" fontSize={8} fontWeight={700} fill="#854d0e" fontFamily="sans-serif">Step 4: Back-substitute</text>
      <text x={210} y={100} textAnchor="middle" fontSize={9} fontWeight={700} fill="#854d0e" fontFamily="monospace">y = 2(3)−1 = 5</text>
      <rect x={148} y={124} width={124} height={40} rx={6} fill="#dcfce7" stroke="#86efac" strokeWidth={1}/>
      <text x={210} y={137} textAnchor="middle" fontSize={9} fontWeight={700} fill="#166534" fontFamily="sans-serif">Solution: (3, 5)</text>
      <text x={210} y={152} textAnchor="middle" fontSize={8} fill="#166534" fontFamily="sans-serif">3+5=8 ✓  2(3)−1=5 ✓</text>
    </svg>
  ),
  4: (
    <svg width="100%" viewBox="0 0 280 200" style={{display:'block',borderRadius:8}}>
      <rect width="280" height="200" fill="#fff5f5"/>
      <text x={140} y={16} textAnchor="middle" fontSize={10} fontWeight={700} fill="#b91c1c" fontFamily="sans-serif">Elimination by Addition</text>
      <rect x={20} y={24} width={240} height={22} rx={5} fill="white" stroke="#fca5a5" strokeWidth={1.5}/>
      <text x={75} y={39} textAnchor="middle" fontSize={10} fontWeight={700} fill="#1e293b" fontFamily="monospace"> x + y = 7</text>
      <rect x={20} y={50} width={240} height={22} rx={5} fill="white" stroke="#fca5a5" strokeWidth={1.5}/>
      <text x={75} y={65} textAnchor="middle" fontSize={10} fontWeight={700} fill="#1e293b" fontFamily="monospace"> x − y = 3</text>
      <text x={14} y={50} fontSize={16} fontWeight={800} fill="#b91c1c" fontFamily="sans-serif">+</text>
      <line x1={20} y1={76} x2={260} y2={76} stroke="#b91c1c" strokeWidth={2}/>
      <rect x={20} y={82} width={240} height={22} rx={5} fill="#fee2e2" stroke="#fca5a5" strokeWidth={1}/>
      <text x={75} y={97} textAnchor="middle" fontSize={10} fontWeight={700} fill="#b91c1c" fontFamily="monospace">2x + 0 = 10</text>
      <text x={200} y={87} textAnchor="middle" fontSize={8} fontWeight={700} fill="#059669" fontFamily="sans-serif">y eliminated! ✓</text>
      <rect x={20} y={114} width={240} height={22} rx={5} fill="#dbeafe"/>
      <text x={140} y={129} textAnchor="middle" fontSize={10} fontWeight={700} fill="#1d4ed8" fontFamily="monospace">x = 5</text>
      <rect x={20} y={144} width={240} height={22} rx={5} fill="#d1fae5"/>
      <text x={140} y={159} textAnchor="middle" fontSize={10} fontWeight={700} fill="#059669" fontFamily="monospace">5 + y = 7  →  y = 2</text>
      <rect x={20} y={174} width={240} height={20} rx={5} fill="#dcfce7"/>
      <text x={140} y={187} textAnchor="middle" fontSize={9} fontWeight={700} fill="#166534" fontFamily="sans-serif">Solution: (5, 2)  -  Verify: 5+2=7 ✓ and 5−2=3 ✓</text>
    </svg>
  ),
  5: (
    <svg width="100%" viewBox="0 0 280 200" style={{display:'block',borderRadius:8}}>
      <rect width="280" height="200" fill="#fffbeb"/>
      <text x={140} y={15} textAnchor="middle" fontSize={10} fontWeight={700} fill="#b45309" fontFamily="sans-serif">Elimination with Multiplication</text>
      <rect x={12} y={22} width={256} height={20} rx={4} fill="white" stroke="#fde68a" strokeWidth={1.5}/>
      <text x={96} y={36} textAnchor="middle" fontSize={10} fontWeight={700} fill="#1e293b" fontFamily="monospace">2x + 3y = 12</text>
      <text x={220} y={36} textAnchor="middle" fontSize={8} fontWeight={600} fill="#b45309" fontFamily="sans-serif">Eq 1 × 3 →</text>
      <rect x={12} y={46} width={256} height={20} rx={4} fill="white" stroke="#fde68a" strokeWidth={1.5}/>
      <text x={96} y={60} textAnchor="middle" fontSize={10} fontWeight={700} fill="#1e293b" fontFamily="monospace"> x +  y =  5</text>
      <text x={220} y={60} textAnchor="middle" fontSize={8} fontWeight={600} fill="#b45309" fontFamily="sans-serif">Eq 2 × −2 →</text>
      <text x={10} y={90} fontSize={9} fontWeight={700} fill="#b45309" fontFamily="sans-serif">Scaled:</text>
      <rect x={12} y={95} width={256} height={20} rx={4} fill="#fef3c7" stroke="#fde68a" strokeWidth={1}/>
      <text x={96} y={109} textAnchor="middle" fontSize={10} fontWeight={700} fill="#b45309" fontFamily="monospace"> 6x + 9y = 36</text>
      <rect x={12} y={119} width={256} height={20} rx={4} fill="#fef3c7" stroke="#fde68a" strokeWidth={1}/>
      <text x={96} y={133} textAnchor="middle" fontSize={10} fontWeight={700} fill="#b45309" fontFamily="monospace">−2x − 2y = −10</text>
      <text x={14} y={119} fontSize={16} fontWeight={800} fill="#b45309" fontFamily="sans-serif">+</text>
      <line x1={12} y1={143} x2={268} y2={143} stroke="#b45309" strokeWidth={2}/>
      <rect x={12} y={149} width={256} height={20} rx={4} fill="#dcfce7"/>
      <text x={140} y={163} textAnchor="middle" fontSize={10} fontWeight={700} fill="#166534" fontFamily="monospace">4x + 7y = 26  →  y = 2, x = 3</text>
      <rect x={12} y={175} width={256} height={20} rx={4} fill="#d1fae5"/>
      <text x={140} y={188} textAnchor="middle" fontSize={9} fontWeight={700} fill="#166534" fontFamily="sans-serif">Solution: (3, 2) - LCM of 2 and 1 was 2; scaled to cancel x</text>
    </svg>
  ),
  6: (
    <svg width="100%" viewBox="0 0 280 200" style={{display:'block',borderRadius:8}}>
      <CoordBase/>
      {/* Parallel lines: both slope 1 */}
      <line x1={40} y1={200} x2={220} y2={20} stroke="#2563eb" strokeWidth={2}/>
      <line x1={80} y1={200} x2={260} y2={20} stroke="#7c3aed" strokeWidth={2} strokeDasharray="6,3"/>
      <rect x={6} y={100} width={72} height={28} rx={4} fill="#dbeafe"/>
      <text x={42} y={112} textAnchor="middle" fontSize={8} fontWeight={700} fill="#1d4ed8" fontFamily="sans-serif">y = x+2</text>
      <text x={42} y={122} textAnchor="middle" fontSize={7} fill="#1d4ed8" fontFamily="sans-serif">(solid)</text>
      <rect x={202} y={100} width={72} height={28} rx={4} fill="#ede9fe"/>
      <text x={238} y={112} textAnchor="middle" fontSize={8} fontWeight={700} fill="#7c3aed" fontFamily="sans-serif">y = x−1</text>
      <text x={238} y={122} textAnchor="middle" fontSize={7} fill="#7c3aed" fontFamily="sans-serif">(dashed)</text>
      <text x={140} y={50} textAnchor="middle" fontSize={10} fontWeight={800} fill="#dc2626" fontFamily="sans-serif">PARALLEL</text>
      <text x={140} y={64} textAnchor="middle" fontSize={8} fill="#dc2626" fontFamily="sans-serif">Same slope → No intersection</text>
      <rect x={20} y={150} width={108} height={36} rx={6} fill="#fee2e2"/>
      <text x={74} y={163} textAnchor="middle" fontSize={8} fontWeight={700} fill="#b91c1c" fontFamily="sans-serif">Eliminate → 0 = 3</text>
      <text x={74} y={178} textAnchor="middle" fontSize={8} fill="#b91c1c" fontFamily="sans-serif">Contradiction!</text>
      <rect x={148} y={150} width={112} height={36} rx={6} fill="#fef2f2"/>
      <text x={204} y={163} textAnchor="middle" fontSize={8} fontWeight={700} fill="#991b1b" fontFamily="sans-serif">NO SOLUTION (∅)</text>
      <text x={204} y={178} textAnchor="middle" fontSize={8} fill="#991b1b" fontFamily="sans-serif">Inconsistent system</text>
    </svg>
  ),
  7: (
    <svg width="100%" viewBox="0 0 280 200" style={{display:'block',borderRadius:8}}>
      <CoordBase/>
      {/* Shade region above y = x−1 (Inequality 1: y ≥ x−1) */}
      <polygon points="0,100 0,0 280,0 280,180" fill="#bfdbfe" opacity="0.45"/>
      {/* Shade region below y = −x+5 (Inequality 2: y ≤ −x+5) */}
      <polygon points="0,0 280,0 140,200 0,200" fill="#c4b5fd" opacity="0.45"/>
      {/* Boundary 1: y = x−1, slope 1, b=−1 */}
      <line x1={0} y1={120} x2={220} y2={-100} stroke="#2563eb" strokeWidth={2}/>
      <line x1={40} y1={200} x2={240} y2={0} stroke="#2563eb" strokeWidth={2}/>
      {/* Boundary 2: y = -x+5, slope -1, b=5 */}
      <line x1={0} y1={0} x2={240} y2={200} stroke="#7c3aed" strokeWidth={2}/>
      {/* Intersection at (3, 2) */}
      <circle cx={200} cy={60} r={6} fill="#ef4444" stroke="white" strokeWidth={2}/>
      <text x={210} y={55} fontSize={8} fontWeight={700} fill="#b91c1c" fontFamily="sans-serif">(3,2)</text>
      <rect x={6} y={6} width={90} height={26} rx={4} fill="rgba(255,255,255,0.85)"/>
      <text x={51} y={17} textAnchor="middle" fontSize={7} fontWeight={700} fill="#1d4ed8" fontFamily="sans-serif">y ≥ x−1 (blue)</text>
      <text x={51} y={27} textAnchor="middle" fontSize={7} fontWeight={700} fill="#7c3aed" fontFamily="sans-serif">y ≤ −x+5 (purple)</text>
      <rect x={16} y={158} width={248} height={32} rx={5} fill="rgba(255,255,255,0.9)"/>
      <text x={140} y={170} textAnchor="middle" fontSize={9} fontWeight={700} fill="#374151" fontFamily="sans-serif">Overlap (darker area) = solution region</text>
      <text x={140} y={184} textAnchor="middle" fontSize={8} fill="#6b7280" fontFamily="sans-serif">Test (1,2): 2≥0 ✓ and 2≤4 ✓ - in solution</text>
    </svg>
  ),
  8: (
    <svg width="100%" viewBox="0 0 280 200" style={{display:'block',borderRadius:8}}>
      <rect width="280" height="200" fill="#fdf4ff"/>
      <text x={140} y={16} textAnchor="middle" fontSize={10} fontWeight={700} fill="#7c3aed" fontFamily="sans-serif">Triangular Solution Region</text>
      <CoordBase/>
      {/* Triangle region: x≥0, y≥0, x+y≤4 */}
      <polygon points="140,100 220,100 140,20" fill="#c4b5fd" opacity="0.5"/>
      {/* x+y=4 boundary: passes (0,4)→(140,20) and (4,0)→(220,100) */}
      <line x1={140} y1={20} x2={220} y2={100} stroke="#7c3aed" strokeWidth={2.5}/>
      {/* Mark vertices */}
      <circle cx={140} cy={100} r={5} fill="#7c3aed" stroke="white" strokeWidth={2}/>
      <text x={125} y={114} fontSize={8} fontWeight={700} fill="#7c3aed" fontFamily="sans-serif">(0,0)</text>
      <circle cx={220} cy={100} r={5} fill="#7c3aed" stroke="white" strokeWidth={2}/>
      <text x={222} y={114} fontSize={8} fontWeight={700} fill="#7c3aed" fontFamily="sans-serif">(4,0)</text>
      <circle cx={140} cy={20} r={5} fill="#7c3aed" stroke="white" strokeWidth={2}/>
      <text x={144} y={17} fontSize={8} fontWeight={700} fill="#7c3aed" fontFamily="sans-serif">(0,4)</text>
      <rect x={10} y={128} width={260} height={60} rx={6} fill="rgba(255,255,255,0.9)"/>
      <text x={140} y={142} textAnchor="middle" fontSize={9} fontWeight={700} fill="#6d28d9" fontFamily="sans-serif">System: x ≥ 0, y ≥ 0, x + y ≤ 4</text>
      <text x={140} y={155} textAnchor="middle" fontSize={8} fill="#374151" fontFamily="sans-serif">Vertices at intersections of boundary pairs</text>
      <text x={140} y={168} textAnchor="middle" fontSize={8} fill="#374151" fontFamily="sans-serif">(0,0): axes intersect</text>
      <text x={140} y={181} textAnchor="middle" fontSize={8} fill="#374151" fontFamily="sans-serif">(4,0) and (0,4): line meets each axis</text>
    </svg>
  ),
  9: (
    <svg width="100%" viewBox="0 0 280 200" style={{display:'block',borderRadius:8}}>
      <rect width="280" height="200" fill="#f0fdf4"/>
      <text x={140} y={16} textAnchor="middle" fontSize={10} fontWeight={700} fill="#166534" fontFamily="sans-serif">Setting Up a Word Problem</text>
      <rect x={8} y={24} width={264} height={36} rx={8} fill="white" stroke="#86efac" strokeWidth={1.5}/>
      <text x={140} y={38} textAnchor="middle" fontSize={9} fontWeight={600} fill="#374151" fontFamily="sans-serif">"Adult tickets $12, child tickets $7.</text>
      <text x={140} y={52} textAnchor="middle" fontSize={9} fontWeight={600} fill="#374151" fontFamily="sans-serif">50 tickets sold for $450 total."</text>
      <text x={70} y={76} textAnchor="middle" fontSize={9} fontWeight={700} fill="#166534" fontFamily="sans-serif">Define Variables</text>
      <rect x={8} y={80} width={124} height={28} rx={6} fill="#d1fae5"/>
      <text x={70} y={92} textAnchor="middle" fontSize={8} fill="#166534" fontFamily="monospace">a = adult tickets</text>
      <text x={70} y={103} textAnchor="middle" fontSize={8} fill="#166534" fontFamily="monospace">c = child tickets</text>
      <text x={210} y={76} textAnchor="middle" fontSize={9} fontWeight={700} fill="#1d4ed8" fontFamily="sans-serif">Write Equations</text>
      <rect x={148} y={80} width={124} height={28} rx={6} fill="#dbeafe"/>
      <text x={210} y={92} textAnchor="middle" fontSize={8} fill="#1d4ed8" fontFamily="monospace">a + c = 50</text>
      <text x={210} y={103} textAnchor="middle" fontSize={8} fill="#1d4ed8" fontFamily="monospace">12a + 7c = 450</text>
      <text x={140} y={124} textAnchor="middle" fontSize={8} fontWeight={700} fill="#7c3aed" fontFamily="sans-serif">↓ Solve by substitution or elimination ↓</text>
      <rect x={8} y={130} width={264} height={26} rx={6} fill="#ede9fe"/>
      <text x={140} y={147} textAnchor="middle" fontSize={9} fontWeight={700} fill="#7c3aed" fontFamily="monospace">a = 20, c = 30</text>
      <rect x={8} y={162} width={264} height={28} rx={6} fill="#dcfce7"/>
      <text x={140} y={174} textAnchor="middle" fontSize={9} fontWeight={700} fill="#166534" fontFamily="sans-serif">Check: 20+30=50 ✓  12(20)+7(30)=240+210=450 ✓</text>
      <text x={140} y={186} textAnchor="middle" fontSize={8} fill="#166534" fontFamily="sans-serif">Answer: 20 adult tickets and 30 child tickets</text>
    </svg>
  ),
  10: (
    <svg width="100%" viewBox="0 0 280 200" style={{display:'block',borderRadius:8}}>
      <rect width="280" height="200" fill="#fffbeb"/>
      <text x={140} y={15} textAnchor="middle" fontSize={10} fontWeight={700} fill="#b45309" fontFamily="sans-serif">Method Decision Tree</text>
      <rect x={90} y={22} width={100} height={22} rx={6} fill="#fbbf24"/>
      <text x={140} y={37} textAnchor="middle" fontSize={9} fontWeight={700} fill="#92400e" fontFamily="sans-serif">Look at the system</text>
      <line x1={90} y1={33} x2={50} y2={58} stroke="#b45309" strokeWidth={1.5}/>
      <line x1={140} y1={44} x2={140} y2={58} stroke="#b45309" strokeWidth={1.5}/>
      <line x1={190} y1={33} x2={230} y2={58} stroke="#b45309" strokeWidth={1.5}/>
      <rect x={6} y={58} width={88} height={30} rx={6} fill="#eff6ff" stroke="#bfdbfe" strokeWidth={1}/>
      <text x={50} y={70} textAnchor="middle" fontSize={8} fontWeight={700} fill="#1d4ed8" fontFamily="sans-serif">Variable isolated?</text>
      <text x={50} y={82} textAnchor="middle" fontSize={8} fill="#1d4ed8" fontFamily="sans-serif">→ SUBSTITUTION</text>
      <rect x={98} y={58} width={84} height={30} rx={6} fill="#d1fae5" stroke="#6ee7b7" strokeWidth={1}/>
      <text x={140} y={70} textAnchor="middle" fontSize={8} fontWeight={700} fill="#065f46" fontFamily="sans-serif">Both in y=mx+b?</text>
      <text x={140} y={82} textAnchor="middle" fontSize={8} fill="#065f46" fontFamily="sans-serif">→ GRAPHING</text>
      <rect x={186} y={58} width={88} height={30} rx={6} fill="#fee2e2" stroke="#fca5a5" strokeWidth={1}/>
      <text x={230} y={70} textAnchor="middle" fontSize={8} fontWeight={700} fill="#b91c1c" fontFamily="sans-serif">Opposite coeff?</text>
      <text x={230} y={82} textAnchor="middle" fontSize={8} fill="#b91c1c" fontFamily="sans-serif">→ ELIMINATION</text>
      <rect x={16} y={108} width={248} height={26} rx={6} fill="#fef3c7"/>
      <text x={140} y={125} textAnchor="middle" fontSize={9} fontWeight={700} fill="#b45309" fontFamily="sans-serif">Otherwise: scale equations first, then eliminate</text>
      <rect x={16} y={142} width={116} height={48} rx={6} fill="white" stroke="#e5e7eb" strokeWidth={1}/>
      <text x={74} y={156} textAnchor="middle" fontSize={8} fontWeight={700} fill="#374151" fontFamily="sans-serif">Special case signals:</text>
      <text x={74} y={168} textAnchor="middle" fontSize={8} fill="#b91c1c" fontFamily="sans-serif">0 = k (k≠0) → No sol.</text>
      <text x={74} y={180} textAnchor="middle" fontSize={8} fill="#059669" fontFamily="sans-serif">0 = 0 → Infinite sol.</text>
      <rect x={148} y={142} width={116} height={48} rx={6} fill="white" stroke="#e5e7eb" strokeWidth={1}/>
      <text x={206} y={156} textAnchor="middle" fontSize={8} fontWeight={700} fill="#374151" fontFamily="sans-serif">Always verify:</text>
      <text x={206} y={168} textAnchor="middle" fontSize={8} fill="#374151" fontFamily="sans-serif">Sub (x,y) into both</text>
      <text x={206} y={180} textAnchor="middle" fontSize={8} fill="#374151" fontFamily="sans-serif">original equations</text>
    </svg>
  ),
};

const CONFETTI_COLORS = ['#2563eb', '#f59e0b', '#10b981', '#7c3aed', '#ef4444', '#06b6d4'];

// ─── COMPONENT ────────────────────────────────────────────────────────────────
export default function SystemsOfEquationsPage() {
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
  const [showSolution, setShowSolution]             = useState(false);
  const [practiceCorrect, setPracticeCorrect]       = useState(0);
  const [xpPops, setXpPops]                         = useState([]);
  const [answerStreak, setAnswerStreak]             = useState(0);
  const [completedLessons, setCompletedLessons]     = useState(new Set());
  const [completedSections, setCompletedSections]   = useState(new Set([0]));
  const [exampleComplete, setExampleComplete]       = useState([false, false, false]);
  const [practiceDone, setPracticeDone]             = useState(false);
  const [lessonQuizStarted, setLessonQuizStarted]   = useState(false);
  const [lessonQuizIdx, setLessonQuizIdx]           = useState(0);
  const [lessonQuizSelected, setLessonQuizSelected] = useState(null);
  const [lessonQuizScore, setLessonQuizScore]       = useState(0);
  const [lessonQuizDone, setLessonQuizDone]         = useState(false);
  const [heartShopOpen, setHeartShopOpen]           = useState(false);
  const [selectedHeartQty, setSelectedHeartQty]     = useState(1);
  const [showConfetti, setShowConfetti]             = useState(false);
  const [quizModalOpen, setQuizModalOpen]           = useState(false);
  const scrollRef = useRef(null);

  const currentPracticeSet = LESSON_PRACTICE[activeLesson] || LESSON_PRACTICE[1];
  const currentExamples    = LESSON_EXAMPLES[activeLesson]  || LESSON_EXAMPLES[1];
  const lessonInfo         = LESSON_CONTENT[activeLesson]   || LESSON_CONTENT[1];
  const currentLesson      = LESSONS_LIST.find(l => l.id === activeLesson) || LESSONS_LIST[0];
  const currentLessonQuiz  = activeLesson === 11 ? QUIZ_QUESTIONS : (LESSON_QUIZZES[activeLesson] || []);

  function addXP(amount) {
    setXp(prev => prev + amount);
    const id = Date.now() + Math.random();
    setXpPops(prev => [...prev, { id, amount }]);
    setTimeout(() => setXpPops(prev => prev.filter(p => p.id !== id)), 2000);
  }

  function loseHeart() {
    dispatch({ type: ACTIONS.ADJUST_HEARTS, payload: { amount: -1 } });
  }

  function openHeartShop() { setSelectedHeartQty(1); setHeartShopOpen(true); }

  function buyHearts() {
    const heartsToAdd = Math.min(selectedHeartQty, maxHearts - hearts);
    const cost = heartsToAdd * HEART_TOKEN_COST;
    if (heartsToAdd <= 0 || tokens < cost) return;
    dispatch({ type: ACTIONS.ADJUST_HEARTS, payload: { amount: heartsToAdd } });
    dispatch({ type: ACTIONS.ADJUST_TOKENS,  payload: { amount: -cost } });
    setHeartShopOpen(false);
  }

  function selectLesson(id) {
    if (hearts === 0 && id !== activeLesson) return;
    setActiveLesson(id);
    setPracticeIdx(0); setSelectedAnswer(null); setShowSolution(false);
    setActiveExample(0); setEquationStep(0); setPracticeDone(false);
    setExampleComplete([false, false, false]);
    setLessonQuizStarted(false); setLessonQuizIdx(0);
    setLessonQuizSelected(null); setLessonQuizScore(0);
    setLessonQuizDone(false); setQuizModalOpen(false);
    if (scrollRef.current) scrollRef.current.scrollTop = 0;
  }

  function handleExampleTabChange(idx) {
    setActiveExample(idx);
    setEquationStep(0);
  }

  function advanceStep() {
    const ex = currentExamples[activeExample];
    if (equationStep < ex.steps.length - 1) {
      setEquationStep(s => s + 1);
    } else {
      if (!exampleComplete[activeExample]) {
        const updated = [...exampleComplete];
        updated[activeExample] = true;
        setExampleComplete(updated);
        addXP(25);
        setCompletedSections(prev => new Set([...prev, activeExample + 10]));
      }
    }
  }

  function handlePracticeAnswer(idx) {
    if (selectedAnswer !== null || hearts === 0) return;
    setSelectedAnswer(idx);
    const q = currentPracticeSet[practiceIdx];
    if (idx === q.answer) {
      addXP(10 + answerStreak * 2);
      setPracticeCorrect(c => c + 1);
      setAnswerStreak(s => s + 1);
    } else {
      setAnswerStreak(0);
    }
  }

  function nextPractice() {
    if (practiceIdx < currentPracticeSet.length - 1) {
      setPracticeIdx(p => p + 1);
      setSelectedAnswer(null);
      setShowSolution(false);
    } else {
      setPracticeDone(true);
      setCompletedSections(prev => new Set([...prev, 1, 2]));
      addXP(50);
    }
  }

  function handleLessonQuizAnswer(idx) {
    if (lessonQuizSelected !== null || hearts === 0) return;
    setLessonQuizSelected(idx);
    const q = currentLessonQuiz[lessonQuizIdx];
    const tokenKey = `SE::lesson-${activeLesson}::q${lessonQuizIdx}::reward`;
    const heartKey = `SE::lesson-${activeLesson}::q${lessonQuizIdx}::penalty`;
    if (idx === q.answer) {
      addXP(q.xp || 20);
      setLessonQuizScore(s => s + 1);
      dispatch({ type: ACTIONS.CLAIM_SEQUENTIAL_REWARD, payload: { key: tokenKey, tokens: 5 } });
    } else {
      if (!state.profile.rewardClaims?.[heartKey]) {
        loseHeart();
        dispatch({ type: ACTIONS.CLAIM_SEQUENTIAL_REWARD, payload: { key: heartKey } });
      }
    }
  }

  function nextLessonQuizQuestion() {
    if (lessonQuizIdx < currentLessonQuiz.length - 1) {
      setLessonQuizIdx(q => q + 1);
      setLessonQuizSelected(null);
    } else {
      const finalScore = lessonQuizScore + (lessonQuizSelected === currentLessonQuiz[lessonQuizIdx]?.answer ? 1 : 0);
      const passThreshold = activeLesson === 11 ? 15 : 3;
      const passed = finalScore >= passThreshold;
      setLessonQuizDone(true);
      setQuizModalOpen(false);
      if (passed) {
        setCompletedLessons(prev => new Set([...prev, activeLesson]));
        setShowConfetti(true);
        setTimeout(() => setShowConfetti(false), 4000);
      }
    }
  }

  const diffColor = d => d === 'Easy' ? '#16a34a' : d === 'Medium' ? '#d97706' : '#dc2626';
  const diffBg    = d => d === 'Easy' ? '#dcfce7'  : d === 'Medium' ? '#fef3c7'  : '#fee2e2';
  const exColor   = d => d === 'Basic' ? '#059669' : d === 'Intermediate' ? '#2563eb' : '#7c3aed';
  const exBg      = d => d === 'Basic' ? '#d1fae5' : d === 'Intermediate' ? '#dbeafe' : '#ede9fe';

  function answerBtnStyle(idx, correctIdx, selected) {
    const base = {
      width: '100%', padding: '14px 18px', borderRadius: 12, border: '2px solid #e5e7eb',
      background: '#fff', cursor: selected === null ? 'pointer' : 'default',
      fontFamily: 'Plus Jakarta Sans, sans-serif', fontSize: '0.95rem', fontWeight: 600,
      color: '#1e293b', textAlign: 'left', transition: 'all 0.2s',
    };
    if (selected === null) return base;
    if (idx === correctIdx)                    return { ...base, background: '#dcfce7', borderColor: '#16a34a', color: '#14532d' };
    if (idx === selected && idx !== correctIdx) return { ...base, background: '#fee2e2', borderColor: '#dc2626', color: '#7f1d1d' };
    return { ...base, opacity: 0.5 };
  }

  const confettiDots = Array.from({ length: 20 }, (_, i) => ({
    id: i, color: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
    top: `${10 + Math.random() * 70}%`, left: `${5 + Math.random() * 90}%`,
    size: 8 + Math.round(Math.random() * 6), delay: `${(Math.random() * 2).toFixed(2)}s`,
  }));

  const heartsNeeded        = maxHearts - hearts;
  const maxAffordableHearts = Math.min(heartsNeeded, Math.floor(tokens / HEART_TOKEN_COST));
  const currentPractice     = currentPracticeSet[practiceIdx];
  const currentExample      = currentExamples[activeExample];
  const currentQuizQ        = currentLessonQuiz[lessonQuizIdx];
  const quizPassThreshold   = activeLesson === 11 ? 15 : 3;
  const quizDonePassed      = lessonQuizScore >= quizPassThreshold;

  return (
    <div style={{ fontFamily: 'Plus Jakarta Sans, sans-serif', background: '#f1f5f9', minHeight: '100vh' }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');
        @keyframes fadeSlideUp { from { opacity:0; transform:translateY(24px); } to { opacity:1; transform:translateY(0); } }
        @keyframes xpBurst { 0% { opacity:1; transform:translateY(0) scale(1); } 100% { opacity:0; transform:translateY(-60px) scale(1.4); } }
        @keyframes stepReveal { from { opacity:0; transform:translateX(-16px); } to { opacity:1; transform:translateX(0); } }
        @keyframes celebPop { 0% { opacity:1; transform:translateY(0) scale(1); } 100% { opacity:0; transform:translateY(-80px) scale(0.5); } }
        @keyframes scaleIn { from { opacity:0; transform:scale(0.8); } to { opacity:1; transform:scale(1); } }
        .se-lesson-row:not([data-active="true"]):hover { background: #eff6ff !important; }
        .se-ans-btn:hover { transform:scale(1.01); box-shadow:0 2px 8px rgba(37,99,235,0.12); }
        .se-step-btn:hover { background:#1d4ed8 !important; }
        .se-tab-btn:hover { background:rgba(37,99,235,0.08) !important; }
      `}</style>

      {/* ── TOP NAV ── */}
      <nav style={{ position:'sticky', top:0, zIndex:200, background:'#fff', borderBottom:'1px solid #e5e7eb', padding:'0 20px', height:56, display:'flex', alignItems:'center', justifyContent:'space-between', boxShadow:'0 1px 4px rgba(0,0,0,0.06)', gap:12 }}>
        <Link to="/courses/math/algebra-1" style={{ textDecoration:'none', flexShrink:0 }}>
          <div style={{ display:'flex', alignItems:'center', gap:8 }}>
            <img src="/MEMOIMAGE.png" alt="MemoLearning" style={{ width:32, height:32, objectFit:'contain', flexShrink:0 }}/>
            <span style={{ fontWeight:800, fontSize:'0.95rem', color:'#1e293b', letterSpacing:'-0.01em' }}>MemoLearning</span>
          </div>
        </Link>
        <div style={{ display:'flex', alignItems:'center', gap:6, flexWrap:'nowrap', overflow:'hidden' }}>
          <div style={{ display:'flex', alignItems:'center', gap:5, border:'1.5px solid #e5e7eb', borderRadius:999, padding:'4px 11px', fontSize:'0.78rem', fontWeight:600, color:'#374151', background:'#fff', whiteSpace:'nowrap' }}>
            <span style={{ fontSize:'0.9rem' }}>🔥</span><span style={{ fontWeight:700 }}>{state.profile.streak ?? 0}</span><span style={{ color:'#94a3b8', fontWeight:500 }}>day streak</span>
          </div>
          <div style={{ display:'flex', alignItems:'center', gap:5, border:'1.5px solid #e5e7eb', borderRadius:999, padding:'4px 11px', fontSize:'0.78rem', fontWeight:600, color:'#374151', background:'#fff', whiteSpace:'nowrap' }}>
            <span style={{ fontSize:'0.9rem' }}>⚡</span><span style={{ fontWeight:700 }}>{xp}</span><span style={{ color:'#94a3b8', fontWeight:500 }}>XP</span>
          </div>
          <div style={{ display:'flex', alignItems:'center', gap:5, border:'1.5px solid #f59e0b', borderRadius:999, padding:'4px 11px', fontSize:'0.78rem', fontWeight:600, color:'#374151', background:'#fff', whiteSpace:'nowrap' }}>
            <span style={{ fontSize:'0.9rem' }}>🪙</span><span style={{ fontWeight:700 }}>{tokens}</span><span style={{ color:'#94a3b8', fontWeight:500 }}>tokens</span>
          </div>
          <div style={{ display:'flex', alignItems:'center', gap:4, border:`1.5px solid ${hearts === 0 ? '#dc2626' : '#fca5a5'}`, borderRadius:999, padding:'4px 11px', background:'#fff', whiteSpace:'nowrap' }}>
            {Array.from({ length: maxHearts }, (_, i) => (
              <span key={i} style={{ fontSize:'0.85rem', lineHeight:1, opacity: i < hearts ? 1 : 0.2 }}>❤️</span>
            ))}
          </div>
        </div>
        <div style={{ display:'flex', alignItems:'center', gap:8, flexShrink:0 }}>
          <div style={{ width:32, height:32, borderRadius:'50%', background:'linear-gradient(135deg,#7c3aed,#4f46e5)', display:'flex', alignItems:'center', justifyContent:'center', color:'#fff', fontWeight:800, fontSize:'0.82rem', cursor:'pointer' }}>P</div>
        </div>
      </nav>

      {/* ── MAIN LAYOUT ── */}
      <div style={{ display:'flex', gap:24, padding:'24px', alignItems:'flex-start', maxWidth:1280, margin:'0 auto', width:'100%' }}>

        {/* LEFT SIDEBAR */}
        <div style={{ width:230, flexShrink:0, position:'sticky', top:68, height:'fit-content' }}>
          <div style={{ background:'#fff', borderRadius:16, border:'1px solid #e5e7eb', boxShadow:'0 2px 16px rgba(0,0,0,0.07)', padding:14, display:'flex', flexDirection:'column', gap:10 }}>
            <Link to="/courses/math/algebra-1" style={{ textDecoration:'none' }}>
              <button style={{ width:'100%', padding:'9px 14px', background:'#f8fafc', border:'1px solid #e2e8f0', borderRadius:10, fontFamily:'Plus Jakarta Sans, sans-serif', fontSize:'0.82rem', fontWeight:600, color:'#475569', cursor:'pointer', textAlign:'left', display:'flex', alignItems:'center', gap:6 }}>
                ← Back to Dashboard
              </button>
            </Link>
            <div style={{ background:'#f59e0b', borderRadius:12, padding:'13px 16px', display:'flex', alignItems:'center', justifyContent:'center', gap:10 }}>
              <span style={{ fontSize:'1.2rem' }}>🪙</span>
              <span style={{ fontWeight:800, fontSize:'1.5rem', color:'#fff' }}>{tokens}</span>
            </div>
            <button onClick={openHeartShop} style={{ background: hearts === 0 ? '#dc2626' : '#2563eb', borderRadius:12, padding:'11px 14px', display:'flex', alignItems:'center', gap:5, border:'none', cursor:'pointer', width:'100%', transition:'background 0.3s' }}>
              <span style={{ color:'#fff', fontWeight:700, fontSize:'0.85rem', marginRight:2 }}>Hearts:</span>
              {Array.from({ length: maxHearts }, (_, i) => (
                <span key={i} style={{ fontSize:'0.88rem', opacity: i < hearts ? 1 : 0.25 }}>❤️</span>
              ))}
            </button>
            <div style={{ fontWeight:700, fontSize:'0.95rem', color:'#1e293b', paddingTop:2 }}>Topics</div>
            <div style={{ display:'flex', flexDirection:'column', gap:5 }}>
              {LESSONS_LIST.map((lesson, i) => {
                const isDone        = completedLessons.has(lesson.id);
                const isCurrent     = activeLesson === lesson.id;
                const isHeartLocked = hearts === 0 && !isCurrent;
                return (
                  <div
                    key={lesson.id}
                    className={isHeartLocked ? '' : 'se-lesson-row'}
                    onClick={() => selectLesson(lesson.id)}
                    data-active={isCurrent ? 'true' : undefined}
                    style={{ display:'flex', alignItems:'flex-start', gap:10, padding:'10px 12px', background: isCurrent ? '#2563eb' : '#fff', border:`1px solid ${isCurrent ? '#2563eb' : '#e5e7eb'}`, borderRadius:10, cursor: isHeartLocked ? 'not-allowed' : 'pointer', opacity: isHeartLocked ? 0.5 : 1, transition:'background 0.15s' }}
                  >
                    <div style={{ width:24, height:24, borderRadius:'50%', flexShrink:0, marginTop:1, display:'flex', alignItems:'center', justifyContent:'center', fontSize: isHeartLocked ? '0.65rem' : '0.72rem', fontWeight:700, background: isDone ? '#16a34a' : isCurrent ? 'rgba(255,255,255,0.25)' : '#f1f5f9', color: isDone ? '#fff' : isCurrent ? '#fff' : '#64748b' }}>
                      {isHeartLocked ? '🔒' : isDone ? '✓' : i + 1}
                    </div>
                    <div style={{ flex:1, minWidth:0 }}>
                      <div style={{ fontSize:'0.78rem', fontWeight: isCurrent ? 700 : isDone ? 600 : 500, color: isCurrent ? '#fff' : isDone ? '#15803d' : '#374151', lineHeight:1.35 }}>{lesson.title}</div>
                      {isHeartLocked && <div style={{ fontSize:'0.65rem', color:'#dc2626', fontWeight:600, marginTop:2 }}>Locked - no hearts</div>}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* RIGHT CONTENT */}
        <div style={{ flex:1, minWidth:0, background:'#fff', borderRadius:16, border:'1px solid #e5e7eb', boxShadow:'0 2px 16px rgba(0,0,0,0.07)', overflow:'hidden' }}>
          <div style={{ height:4, background:'#e5e7eb' }}>
            <div style={{ height:'100%', background:'#2563eb', width:`${Math.max(5, (completedLessons.size / LESSONS_LIST.length) * 100)}%`, transition:'width 0.4s' }}/>
          </div>
          <div ref={scrollRef} style={{ padding:'24px 32px', overflowY:'auto', maxHeight:'calc(100vh - 84px)' }}>
            <div style={{ fontSize:'0.82rem', color:'#94a3b8', marginBottom:18 }}>
              Algebra 1 → Systems of Equations &amp; Inequalities → {currentLesson.title}
            </div>
            <div style={{ display:'flex', alignItems:'center', gap:12, marginBottom:32 }}>
              <span style={{ fontSize:'2rem' }}>🔗</span>
              <h1 style={{ margin:0, fontSize:'1.9rem', fontWeight:800, color:'#1e293b' }}>{currentLesson.title}</h1>
            </div>

            {/* ══ SECTION 1: Core Concept ══ */}
            <div style={{ background:'#fff', borderRadius:16, padding:32, boxShadow:'0 2px 16px rgba(0,0,0,0.07)', border:'1px solid #e5e7eb', animation:'fadeSlideUp 0.5s ease both', marginBottom:32 }}>
              <div style={{ display:'flex', alignItems:'center', gap:10, marginBottom:18 }}>
                <span style={{ background: lessonInfo.badgeBg, color: lessonInfo.badgeColor, borderRadius:999, padding:'4px 14px', fontSize:'0.8rem', fontWeight:700 }}>
                  📖 {lessonInfo.badge}
                </span>
                {completedSections.has(0) && (
                  <span style={{ background:'#dcfce7', color:'#16a34a', borderRadius:999, padding:'4px 10px', fontSize:'0.78rem', fontWeight:700 }}>✓ Read</span>
                )}
              </div>
              <h2 style={{ margin:'0 0 8px', fontSize:'1.7rem', fontWeight:800, color:'#1e293b' }}>
                {currentLesson.title === 'Final Challenge Quiz' ? 'Final Challenge' : currentLesson.title}
              </h2>
              <p style={{ margin:'0 0 20px', color:'#64748b', fontSize:'0.95rem' }}>{lessonInfo.intro}</p>

              <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:24 }}>
                <div>
                  {lessonInfo.paragraphs.map((text, pi) => (
                    <p key={pi} style={{ margin:'0 0 14px', color:'#374151', lineHeight:1.8, fontSize:'0.97rem' }}>{text}</p>
                  ))}
                  <div style={{ background:'#f0fdf4', border:'1px solid #86efac', borderRadius:10, padding:'14px 16px', marginBottom:14 }}>
                    <div style={{ fontWeight:700, fontSize:'0.82rem', color:'#166534', marginBottom:8 }}>{lessonInfo.greenTitle}</div>
                    {lessonInfo.greenItems.map(item => (
                      <div key={item} style={{ fontFamily:'monospace', fontSize:'0.97rem', fontWeight:700, color:'#15803d', marginBottom:4 }}>  • {item}</div>
                    ))}
                  </div>
                  <div style={{ background:'#fef2f2', border:'1px solid #fca5a5', borderRadius:10, padding:'14px 16px' }}>
                    <div style={{ fontWeight:700, fontSize:'0.82rem', color:'#991b1b', marginBottom:8 }}>{lessonInfo.redTitle}</div>
                    {lessonInfo.redItems.map(item => (
                      <div key={item} style={{ fontFamily:'monospace', fontSize:'0.97rem', fontWeight:700, color:'#dc2626', marginBottom:4 }}>  • {item}</div>
                    ))}
                  </div>
                </div>
                <div>
                  <div style={{ borderRadius:14, marginBottom:16, overflow:'hidden', border:'1px solid #e5e7eb' }}>
                    {LESSON_VISUALS[activeLesson] || null}
                  </div>
                  <div style={{ background:'#fef9c3', border:'1px solid #fde047', borderRadius:10, padding:'14px 16px' }}>
                    <div style={{ fontWeight:700, color:'#854d0e', fontSize:'0.85rem', marginBottom:6 }}>💡 {lessonInfo.insightTitle}</div>
                    <p style={{ margin:0, color:'#713f12', fontSize:'0.9rem', lineHeight:1.7 }}>{lessonInfo.insightBody}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* ══ SECTION 2: Step-by-Step Examples ══ */}
            {activeLesson !== 11 && (
              <div style={{ background:'#fff', borderRadius:16, padding:32, boxShadow:'0 2px 16px rgba(0,0,0,0.07)', border:'1px solid #e5e7eb', marginBottom:32 }}>
                <div style={{ display:'flex', alignItems:'center', gap:10, marginBottom:18 }}>
                  <span style={{ background:'#f0fdf4', color:'#15803d', borderRadius:999, padding:'4px 14px', fontSize:'0.8rem', fontWeight:700 }}>📊 Step-by-Step Examples</span>
                </div>
                <div style={{ display:'flex', gap:10, flexWrap:'wrap', marginBottom:20 }}>
                  {currentExamples.map((ex, idx) => (
                    <button key={ex.title} className="se-tab-btn" onClick={() => handleExampleTabChange(idx)} style={{ borderRadius:999, padding:'9px 16px', fontWeight:700, cursor:'pointer', fontSize:'0.88rem', border: idx === activeExample ? `2px solid ${exColor(ex.difficulty)}` : '1.5px solid #e5e7eb', background: idx === activeExample ? exBg(ex.difficulty) : '#f8fafc', color: idx === activeExample ? exColor(ex.difficulty) : '#475569', transition:'all 0.15s' }}>
                      {exampleComplete[idx] ? '✓ ' : ''}{ex.title}
                    </button>
                  ))}
                </div>
                {currentExample && (
                  <div style={{ display:'grid', gridTemplateColumns:'260px 1fr', gap:20 }}>
                    <div style={{ borderRadius:16, background:exBg(currentExample.difficulty), border:`1px solid ${exColor(currentExample.difficulty)}33`, padding:22 }}>
                      <div style={{ color:exColor(currentExample.difficulty), fontSize:'0.76rem', fontWeight:800, letterSpacing:'.08em', textTransform:'uppercase', marginBottom:8 }}>Example Focus</div>
                      <div style={{ color:'#0f172a', fontWeight:800, fontSize:'1.05rem', marginBottom:12 }}>{currentExample.title}</div>
                      <div style={{ display:'inline-block', background:'#fff', border:`1px solid ${exColor(currentExample.difficulty)}40`, borderRadius:8, padding:'5px 12px', fontSize:'0.78rem', fontWeight:700, color:exColor(currentExample.difficulty), marginBottom:12 }}>{currentExample.difficulty}</div>
                      <div style={{ marginTop:8, fontSize:'0.8rem', color:'#64748b' }}>Step {equationStep + 1} of {currentExample.steps.length}</div>
                      <div style={{ marginTop:6, height:4, background:'#e5e7eb', borderRadius:999, overflow:'hidden' }}>
                        <div style={{ height:'100%', background:exColor(currentExample.difficulty), width:`${((equationStep + 1) / currentExample.steps.length) * 100}%`, transition:'width 0.3s' }}/>
                      </div>
                    </div>
                    <div style={{ display:'flex', flexDirection:'column', gap:0 }}>
                      {currentExample.steps.slice(0, equationStep + 1).map((step, si) => (
                        <div key={si} style={{ border:'1px solid #e5e7eb', borderRadius:14, padding:'16px 18px', background:'#fff', marginBottom:12, animation:'stepReveal 0.3s ease both' }}>
                          <div style={{ display:'flex', alignItems:'center', gap:10, marginBottom:10 }}>
                            <div style={{ width:26, height:26, borderRadius:999, background:'#eff6ff', color:'#2563eb', display:'grid', placeItems:'center', fontWeight:800, fontSize:'0.8rem', flexShrink:0 }}>{si + 1}</div>
                            <div style={{ fontWeight:800, color:'#1f2937' }}>{step.label}</div>
                          </div>
                          <div style={{ color:'#374151', lineHeight:1.8, fontSize:'0.94rem', whiteSpace:'pre-wrap' }}>{step.content}</div>
                        </div>
                      ))}
                      {equationStep < currentExample.steps.length - 1 ? (
                        <button className="se-step-btn" onClick={advanceStep} style={{ alignSelf:'flex-start', background:'#2563eb', color:'#fff', border:'none', borderRadius:12, padding:'11px 22px', fontFamily:'Plus Jakarta Sans, sans-serif', fontSize:'0.88rem', fontWeight:700, cursor:'pointer', transition:'background 0.15s' }}>
                          Next Step →
                        </button>
                      ) : (
                        <div style={{ display:'flex', alignItems:'center', gap:10 }}>
                          <div style={{ background:'#dcfce7', border:'1px solid #86efac', borderRadius:12, padding:'10px 18px', fontWeight:700, color:'#166534', fontSize:'0.88rem' }}>✓ Example complete! +25 XP</div>
                          {activeExample < currentExamples.length - 1 && (
                            <button onClick={() => handleExampleTabChange(activeExample + 1)} style={{ background:'#f8fafc', border:'1px solid #e5e7eb', borderRadius:12, padding:'10px 16px', fontWeight:700, color:'#475569', cursor:'pointer', fontSize:'0.88rem' }}>
                              Next Example →
                            </button>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* ══ SECTION 3: Practice Check ══ */}
            {activeLesson !== 11 && (
              <div style={{ background:'#fff', borderRadius:16, padding:32, boxShadow:'0 2px 16px rgba(0,0,0,0.07)', border:'1px solid #e5e7eb', marginBottom:32 }}>
                <div style={{ display:'flex', alignItems:'center', gap:10, marginBottom:18 }}>
                  <span style={{ background:'#fef3c7', color:'#b45309', borderRadius:999, padding:'4px 14px', fontSize:'0.8rem', fontWeight:700 }}>✏️ Practice Check</span>
                </div>
                {practiceDone ? (
                  <div style={{ background:'#f0fdf4', border:'1px solid #86efac', borderRadius:14, padding:24, textAlign:'center', animation:'scaleIn 0.3s ease' }}>
                    <div style={{ fontSize:'2rem', marginBottom:8 }}>🎉</div>
                    <div style={{ fontWeight:800, color:'#166534', fontSize:'1.1rem', marginBottom:6 }}>Practice Complete!</div>
                    <div style={{ color:'#475569', fontSize:'0.92rem' }}>You answered {practiceCorrect} of {currentPracticeSet.length} questions correctly. +50 XP</div>
                  </div>
                ) : currentPractice ? (
                  <>
                    <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', gap:12, marginBottom:16, flexWrap:'wrap' }}>
                      <div style={{ color:'#64748b', fontWeight:600, fontSize:'0.9rem' }}>Question {practiceIdx + 1} of {currentPracticeSet.length}</div>
                      <div style={{ background: diffBg(currentPractice.difficulty), color: diffColor(currentPractice.difficulty), borderRadius:999, padding:'5px 12px', fontSize:'0.78rem', fontWeight:800 }}>{currentPractice.difficulty}</div>
                    </div>
                    <div style={{ background:'#f8fafc', border:'1px solid #e5e7eb', borderRadius:14, padding:'18px 20px', fontWeight:800, fontSize:'1.02rem', color:'#0f172a', marginBottom:14 }}>
                      {currentPractice.question}
                    </div>
                    <div style={{ display:'grid', gap:10 }}>
                      {currentPractice.choices.map((option, idx) => (
                        <button key={option} className="se-ans-btn" onClick={() => handlePracticeAnswer(idx)} style={answerBtnStyle(idx, currentPractice.answer, selectedAnswer)}>
                          {option}
                        </button>
                      ))}
                    </div>
                    {selectedAnswer !== null && (
                      <div style={{ marginTop:16, borderRadius:14, padding:'16px 18px', background: selectedAnswer === currentPractice.answer ? '#f0fdf4' : '#fef2f2', border:`1px solid ${selectedAnswer === currentPractice.answer ? '#86efac' : '#fca5a5'}`, animation:'fadeSlideUp 0.3s ease' }}>
                        <div style={{ fontWeight:800, color: selectedAnswer === currentPractice.answer ? '#166534' : '#b91c1c', marginBottom:6 }}>
                          {selectedAnswer === currentPractice.answer ? '✅ Correct!' : '❌ Review the reasoning'}
                        </div>
                        <div style={{ color:'#334155', lineHeight:1.7, fontSize:'0.94rem' }}>{currentPractice.explanation}</div>
                        <button onClick={nextPractice} style={{ marginTop:14, background:'#2563eb', color:'#fff', border:'none', borderRadius:12, padding:'11px 18px', fontFamily:'Plus Jakarta Sans, sans-serif', fontWeight:800, cursor:'pointer', fontSize:'0.88rem' }}>
                          {practiceIdx < currentPracticeSet.length - 1 ? 'Next Practice →' : 'Finish Practice'}
                        </button>
                      </div>
                    )}
                  </>
                ) : null}
              </div>
            )}

            {/* ══ SECTION 4: Lesson Quiz Card ══ */}
            <div style={{ background:'#fff', borderRadius:20, padding:'36px 32px', boxShadow:'0 2px 16px rgba(0,0,0,0.07)', border:'1px solid #e5e7eb', marginBottom:32, textAlign:'center' }}>
              {lessonQuizDone ? (
                <div style={{ animation:'scaleIn 0.3s ease' }}>
                  <div style={{ fontSize:'3rem', marginBottom:12 }}>{quizDonePassed ? '🏆' : '📚'}</div>
                  <div style={{ background: quizDonePassed ? '#ede9fe' : '#fee2e2', color: quizDonePassed ? '#7c3aed' : '#b91c1c', borderRadius:999, display:'inline-block', padding:'4px 14px', fontSize:'0.8rem', fontWeight:700, marginBottom:14 }}>
                    {activeLesson === 11 ? '🏆 Final Quiz' : '🗒️ Lesson Quiz'}
                  </div>
                  <div style={{ fontSize:'1.5rem', fontWeight:800, color:'#0f172a', marginBottom:8 }}>
                    {quizDonePassed ? 'Quiz Passed!' : 'Keep Practicing!'}
                  </div>
                  <div style={{ color:'#64748b', fontSize:'0.95rem', lineHeight:1.7, marginBottom:6 }}>
                    You scored <strong style={{ color:'#0f172a' }}>{lessonQuizScore}</strong> out of <strong style={{ color:'#0f172a' }}>{currentLessonQuiz.length}</strong>
                  </div>
                  <div style={{ color:'#64748b', fontSize:'0.88rem', marginBottom:24 }}>
                    {quizDonePassed ? 'Great work - lesson unlocked! ✓' : `Score ${quizPassThreshold} or higher to earn your lesson checkmark ✓`}
                  </div>
                  <button
                    onClick={() => { setLessonQuizStarted(false); setLessonQuizIdx(0); setLessonQuizSelected(null); setLessonQuizScore(0); setLessonQuizDone(false); }}
                    style={{ background:'linear-gradient(135deg,#2563eb,#1d4ed8)', color:'#fff', border:'none', borderRadius:999, padding:'14px 32px', fontFamily:'Plus Jakarta Sans, sans-serif', fontWeight:800, cursor:'pointer', fontSize:'0.95rem', boxShadow:'0 4px 16px rgba(37,99,235,0.35)' }}>
                    Retry Quiz →
                  </button>
                </div>
              ) : (
                <>
                  <div style={{ fontSize:'3.2rem', marginBottom:14 }}>{activeLesson === 11 ? '🏆' : '📝'}</div>
                  <div style={{ background:'#ede9fe', color:'#7c3aed', borderRadius:999, display:'inline-block', padding:'4px 14px', fontSize:'0.8rem', fontWeight:700, marginBottom:16 }}>
                    {activeLesson === 11 ? '🏆 Final Challenge Quiz' : '🗒️ Lesson Quiz'}
                  </div>
                  <div style={{ fontSize:'1.55rem', fontWeight:800, color:'#0f172a', marginBottom:10 }}>
                    {activeLesson === 11 ? 'Systems of Equations Final Quiz' : `${currentLesson.title} Quiz`}
                  </div>
                  <div style={{ color:'#64748b', fontSize:'0.93rem', lineHeight:1.7, marginBottom:6 }}>
                    {activeLesson === 11 ? '20 questions covering the full Systems of Equations & Inequalities unit' : `${currentLessonQuiz.length} questions on ${currentLesson.title}`}
                  </div>
                  <div style={{ color:'#64748b', fontSize:'0.88rem', marginBottom:28 }}>
                    Score {quizPassThreshold}/{currentLessonQuiz.length} or higher to earn your lesson checkmark ✓
                  </div>
                  <button
                    onClick={() => { setLessonQuizStarted(true); setQuizModalOpen(true); }}
                    style={{ background:'linear-gradient(135deg,#2563eb,#1d4ed8)', color:'#fff', border:'none', borderRadius:999, padding:'15px 36px', fontFamily:'Plus Jakarta Sans, sans-serif', fontWeight:800, cursor:'pointer', fontSize:'1rem', boxShadow:'0 4px 20px rgba(37,99,235,0.4)', transition:'transform 0.15s' }}>
                    Start Quiz →
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* ════ FULL-SCREEN QUIZ MODAL ════ */}
      {quizModalOpen && currentQuizQ && (
        <div style={{ position:'fixed', inset:0, zIndex:800, background:'linear-gradient(135deg, #1e3a8a 0%, #2563eb 55%, #1d4ed8 100%)', display:'flex', flexDirection:'column', fontFamily:'Plus Jakarta Sans, sans-serif' }}>
          <div style={{ display:'flex', alignItems:'center', gap:0, padding:'14px 20px', flexShrink:0 }}>
            <button onClick={() => { setQuizModalOpen(false); setLessonQuizStarted(false); setLessonQuizIdx(0); setLessonQuizSelected(null); setLessonQuizScore(0); }} style={{ width:36, height:36, borderRadius:'50%', background:'rgba(255,255,255,0.18)', border:'none', color:'#fff', cursor:'pointer', fontSize:'1.1rem', fontWeight:800, display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0 }}>✕</button>
            <div style={{ flex:1, margin:'0 16px', height:6, borderRadius:999, background:'rgba(255,255,255,0.25)', overflow:'hidden' }}>
              <div style={{ height:'100%', borderRadius:999, background:'#fff', width:`${(lessonQuizIdx / currentLessonQuiz.length) * 100}%`, transition:'width 0.4s ease' }}/>
            </div>
            <div style={{ display:'flex', alignItems:'center', gap:8, flexShrink:0 }}>
              <div style={{ background:'rgba(255,255,255,0.15)', borderRadius:999, padding:'5px 12px', display:'flex', alignItems:'center', gap:5 }}>
                <span style={{ fontSize:'0.95rem' }}>🪙</span><span style={{ color:'#fff', fontWeight:700, fontSize:'0.9rem' }}>{tokens}</span>
              </div>
              <div style={{ background:'rgba(255,255,255,0.15)', borderRadius:999, padding:'5px 12px', display:'flex', alignItems:'center', gap:5 }}>
                <span style={{ fontSize:'0.95rem' }}>❤️</span><span style={{ color:'#fff', fontWeight:700, fontSize:'0.9rem' }}>{hearts}</span>
              </div>
            </div>
          </div>
          <div style={{ flex:1, display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', padding:'24px 20px 40px' }}>
            <div style={{ width:'100%', maxWidth:580 }}>
              <div style={{ textAlign:'center', color:'rgba(255,255,255,0.7)', fontSize:'0.75rem', fontWeight:700, letterSpacing:'0.12em', textTransform:'uppercase', marginBottom:18 }}>
                Question {lessonQuizIdx + 1} of {currentLessonQuiz.length}
              </div>
              <div style={{ textAlign:'center', color:'#fff', fontWeight:800, fontSize:'1.28rem', lineHeight:1.5, marginBottom:34 }}>
                {currentQuizQ.question}
              </div>
              <div style={{ display:'flex', flexDirection:'column', gap:12 }}>
                {currentQuizQ.choices.map((option, idx) => {
                  const letters = ['A','B','C','D'];
                  let bg = '#fff', borderColor = 'transparent', textColor = '#1e293b', letterBg = '#f1f5f9', letterColor = '#475569';
                  if (lessonQuizSelected !== null) {
                    if (idx === currentQuizQ.answer) { bg = '#dcfce7'; borderColor = '#16a34a'; textColor = '#14532d'; letterBg = '#16a34a'; letterColor = '#fff'; }
                    else if (idx === lessonQuizSelected) { bg = '#fee2e2'; borderColor = '#dc2626'; textColor = '#7f1d1d'; letterBg = '#dc2626'; letterColor = '#fff'; }
                    else { bg = 'rgba(255,255,255,0.55)'; textColor = '#475569'; }
                  }
                  return (
                    <button key={idx} onClick={() => handleLessonQuizAnswer(idx)} disabled={lessonQuizSelected !== null}
                      style={{ display:'flex', alignItems:'center', gap:14, background:bg, border:`2px solid ${borderColor}`, borderRadius:14, padding:'16px 20px', cursor: lessonQuizSelected !== null ? 'default' : 'pointer', textAlign:'left', transition:'all 0.2s', width:'100%', fontFamily:'Plus Jakarta Sans, sans-serif' }}>
                      <div style={{ width:32, height:32, borderRadius:'50%', background:letterBg, color:letterColor, display:'flex', alignItems:'center', justifyContent:'center', fontWeight:800, fontSize:'0.85rem', flexShrink:0 }}>{letters[idx]}</div>
                      <span style={{ fontWeight:600, fontSize:'0.97rem', color:textColor, lineHeight:1.4 }}>{option}</span>
                    </button>
                  );
                })}
              </div>
              {lessonQuizSelected !== null && (
                <div style={{ marginTop:24, textAlign:'center', animation:'fadeSlideUp 0.25s ease' }}>
                  <button onClick={nextLessonQuizQuestion} style={{ background:'#fff', color:'#1d4ed8', border:'none', borderRadius:999, padding:'14px 40px', fontFamily:'Plus Jakarta Sans, sans-serif', fontWeight:800, cursor:'pointer', fontSize:'1rem', boxShadow:'0 4px 16px rgba(0,0,0,0.2)' }}>
                    {lessonQuizIdx < currentLessonQuiz.length - 1 ? 'Next →' : 'Finish Quiz'}
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ════ HEART SHOP MODAL ════ */}
      {heartShopOpen && (
        <div onClick={() => setHeartShopOpen(false)} style={{ position:'fixed', inset:0, background:'rgba(0,0,0,0.45)', zIndex:500, display:'flex', alignItems:'center', justifyContent:'center', padding:20 }}>
          <div onClick={e => e.stopPropagation()} style={{ background:'#fff', borderRadius:20, padding:'28px 24px', maxWidth:400, width:'100%', boxShadow:'0 24px 64px rgba(0,0,0,0.22)', animation:'scaleIn 0.25s ease', fontFamily:'Plus Jakarta Sans, sans-serif' }}>
            <div style={{ textAlign:'center', marginBottom:20 }}>
              <div style={{ fontSize:48, marginBottom:10, lineHeight:1 }}>❤️</div>
              <h2 style={{ margin:0, fontSize:22, fontWeight:800, color:'#111827', letterSpacing:'-0.01em' }}>Heart Shop</h2>
              <p style={{ margin:'6px 0 0', color:'#6b7280', fontSize:13 }}>Restore your hearts to keep playing.</p>
            </div>
            <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:12, marginBottom:14 }}>
              <div style={{ background:'#eff6ff', border:'1px solid #bfdbfe', borderRadius:14, padding:'14px 16px', textAlign:'center' }}>
                <div style={{ color:'#6b7280', fontSize:11, fontWeight:700, textTransform:'uppercase', letterSpacing:'.07em', marginBottom:6 }}>Current Hearts</div>
                <div style={{ color:'#1d4ed8', fontSize:26, fontWeight:800 }}>{hearts}/{maxHearts}</div>
              </div>
              <div style={{ background:'#fff7ed', border:'1px solid #fed7aa', borderRadius:14, padding:'14px 16px', textAlign:'center' }}>
                <div style={{ color:'#6b7280', fontSize:11, fontWeight:700, textTransform:'uppercase', letterSpacing:'.07em', marginBottom:6 }}>Your Tokens</div>
                <div style={{ display:'flex', alignItems:'center', justifyContent:'center', gap:6, fontSize:26, fontWeight:800, color:'#c2410c' }}>
                  <span style={{ fontSize:20 }}>🪙</span><span>{tokens}</span>
                </div>
              </div>
            </div>
            <div style={{ background:'#f9fafb', border:'1px solid #e5e7eb', borderRadius:14, padding:'12px 16px', marginBottom:14, textAlign:'center', color:'#374151', fontWeight:700, fontSize:15 }}>
              1 Heart = {HEART_TOKEN_COST} Tokens
            </div>
            {hearts >= maxHearts ? (
              <div style={{ background:'#f0fdf4', border:'1px solid #bbf7d0', borderRadius:14, padding:'12px 16px', color:'#166534', textAlign:'center', fontWeight:700, fontSize:14, marginBottom:16 }}>
                Your hearts are already full.
              </div>
            ) : tokens < HEART_TOKEN_COST ? (
              <div style={{ background:'#fef2f2', border:'1px solid #fecaca', borderRadius:14, padding:'12px 16px', color:'#991b1b', textAlign:'center', fontWeight:600, fontSize:14, marginBottom:16 }}>
                Not enough tokens to buy hearts.
              </div>
            ) : <div style={{ marginBottom:16 }}/>}
            <div style={{ display:'flex', gap:10 }}>
              <button onClick={() => setHeartShopOpen(false)} style={{ flex:1, padding:'13px 0', background:'#f3f4f6', border:'1px solid #e5e7eb', borderRadius:12, fontWeight:700, color:'#374151', cursor:'pointer', fontFamily:'Plus Jakarta Sans, sans-serif', fontSize:14 }}>Cancel</button>
              <button onClick={buyHearts} disabled={hearts >= maxHearts || tokens < HEART_TOKEN_COST} style={{ flex:1.5, padding:'13px 0', background: hearts >= maxHearts || tokens < HEART_TOKEN_COST ? '#d1d5db' : '#2563eb', border:'none', borderRadius:12, fontWeight:800, color: hearts >= maxHearts || tokens < HEART_TOKEN_COST ? '#9ca3af' : '#fff', cursor: hearts >= maxHearts || tokens < HEART_TOKEN_COST ? 'not-allowed' : 'pointer', fontFamily:'Plus Jakarta Sans, sans-serif', fontSize:13 }}>
                Buy 1 Heart ({HEART_TOKEN_COST} tokens)
              </button>
            </div>
          </div>
        </div>
      )}

      {/* XP POPS */}
      {xpPops.map(pop => (
        <div key={pop.id} style={{ position:'fixed', top:'20%', right:32, zIndex:999, background:'#fef9c3', border:'2px solid #fde047', borderRadius:999, padding:'8px 16px', fontWeight:800, color:'#854d0e', fontSize:'1rem', pointerEvents:'none', animation:'xpBurst 2s ease forwards' }}>
          +{pop.amount} XP ⚡
        </div>
      ))}

      {/* CONFETTI */}
      {showConfetti && confettiDots.map(dot => (
        <div key={dot.id} style={{ position:'fixed', top:dot.top, left:dot.left, width:dot.size, height:dot.size, borderRadius:'50%', background:dot.color, zIndex:998, pointerEvents:'none', animation:`celebPop 1.5s ${dot.delay} ease forwards` }}/>
      ))}
    </div>
  );
}
