import { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { useAppContext } from '../context/AppContext.jsx';
import { ACTIONS } from '../context/appReducer.js';
import { HEART_TOKEN_COST } from '../data/constants.js';
import { LESSONS_LIST, LESSON_EXAMPLES, LESSON_PRACTICE, LESSON_QUIZZES, QUIZ_QUESTIONS } from '../data/segmentsAnglesData.js';

const LESSON_CONTENT = {
  1: {
    badge: 'Ruler Postulate', badgeBg: '#dbeafe', badgeColor: '#1d4ed8',
    intro: 'The Ruler Postulate bridges geometry and arithmetic by assigning a real number coordinate to every point on a line. Once every point has a coordinate, distance between any two points is simply the absolute value of the difference of their coordinates: AB = |a − b|. This postulate is the foundation of all segment measurement in geometry.',
    paragraphs: [
      'Every point on a line can be paired with a unique real number called its COORDINATE. This one-to-one pairing, guaranteed by the Ruler Postulate, means that measuring a segment is equivalent to subtracting two numbers. The absolute value is essential because distance is always positive - subtracting in either order gives the same non-negative result: |a − b| = |b − a|.',
      'The SEGMENT ADDITION POSTULATE follows directly: if B is between A and C (meaning B lies on segment AC, strictly between the two endpoints), then AB + BC = AC. "Between" has a precise geometric meaning - B is collinear with A and C, and its coordinate falls strictly between theirs. Betweenness cannot be assumed from a diagram; it must be stated or calculated.',
      'When solving for unknown coordinates, absolute value equations yield TWO solutions. If point B is 7 units from A(3), then |3 − x| = 7 gives x = 10 or x = −4. Both are valid distances from A. Context (such as a betweenness condition) determines which solution is geometrically meaningful. Always check your answer by substituting back and verifying all lengths are positive.',
    ],
    greenTitle: '✅ Ruler Postulate rules:',
    greenItems: ['AB = |a − b| - absolute value, always non-negative', 'B between A and C ↔ AB + BC = AC', '|a − x| = d → two solutions: x = a+d or x = a−d', 'Verify: all lengths positive AND parts sum to whole'],
    redTitle: '❌ Common errors:',
    redItems: ['Forgetting absolute value: AB = a−b can be negative (wrong)', 'Taking only one solution from |a−x|=d', 'Assuming betweenness from a diagram without proof', 'Using Segment Addition without confirming B is between A and C'],
    visualIcon: '📏', visualTitle: 'Ruler Postulate - distance on a number line',
    visualEquation: 'A(−3)  B(2)  C(8) → AB=5, BC=6, AC=11=AB+BC ✓',
    visualBody: 'Distance = absolute value of coordinate difference. Betweenness requires AB+BC=AC.',
    insightTitle: 'Absolute value removes the direction',
    insightBody: 'Geometry cares about length, not direction. The absolute value in AB = |a − b| ensures you always get a positive distance regardless of which coordinate is larger. Without absolute value, you would need to know which endpoint comes "first" - with it, the formula works in any order. This is why you never get a "negative segment."',
  },
  2: {
    badge: 'Congruence & Midpoints', badgeBg: '#d1fae5', badgeColor: '#065f46',
    intro: 'Segment congruence says two segments are the same size. The midpoint of a segment is the unique point that divides it into two congruent halves. The Midpoint Formula extends this to the coordinate plane by averaging coordinates. These concepts are the building blocks for every proof involving equal lengths.',
    paragraphs: [
      'NOTATION matters in proofs: ‾AB ≅ ‾CD refers to the geometric segments (figures), while AB = CD refers to their lengths (numbers). Using the wrong notation in a proof step earns no credit. In practice, both notations appear in geometry proofs - you may write either, but you must be internally consistent. The congruence symbol ≅ is for figures; the equals sign = is for measures.',
      'The MIDPOINT of segment ‾AB is the unique point M such that M is between A and B and AM = MB. In the coordinate plane, the Midpoint Formula gives M = ((x₁+x₂)/2, (y₁+y₂)/2) - simply average each coordinate separately. Every segment has exactly one midpoint. To find a missing endpoint when the midpoint is known, use the "double and subtract" technique: B = (2Mx − Ax, 2My − Ay).',
      'Segment congruence satisfies the Reflexive, Symmetric, and Transitive Properties - the same properties as equality. The Reflexive Property (‾AB ≅ ‾AB) is especially critical in triangle congruence proofs where a segment is shared between two triangles. Without it, you cannot establish that the shared side is congruent to itself, and the congruence proof breaks down.',
    ],
    greenTitle: '✅ Congruence & midpoint rules:',
    greenItems: ['‾AB ≅ ‾CD (figures) ↔ AB = CD (measures)', 'Midpoint M: AM = MB = ½AB', 'Midpoint Formula: M = ((x₁+x₂)/2, (y₁+y₂)/2)', 'Missing endpoint: Bx = 2Mx − Ax, By = 2My − Ay'],
    redTitle: '❌ Notation & midpoint errors:',
    redItems: ['Writing AB ≅ CD (congruence for numbers) or ‾AB = ‾CD (equals for figures)', 'Subtracting instead of averaging: (x₂−x₁)/2 ≠ midpoint', 'Finding midpoint when the problem asks for an endpoint', 'Forgetting midpoint divides into TWO equal halves (not two equal parts of the whole, each = ½ AB)'],
    visualIcon: '⊙', visualTitle: 'Midpoint formula and endpoint recovery',
    visualEquation: 'M=((x₁+x₂)/2,(y₁+y₂)/2) | missing endpoint: Bx=2Mx−Ax',
    visualBody: 'Midpoint = average. Missing endpoint = double the midpoint minus the known point.',
    insightTitle: 'Double and subtract for missing endpoints',
    insightBody: 'When you know midpoint M and endpoint A, find B with: B = 2M − A. In coordinates: Bx = 2Mx − Ax and By = 2My − Ay. This is faster than setting up two separate midpoint equations each time. It comes directly from the midpoint formula: (Ax + Bx)/2 = Mx → Bx = 2Mx − Ax.',
  },
  3: {
    badge: 'Segment Bisectors', badgeBg: '#fef3c7', badgeColor: '#b45309',
    intro: 'A segment bisector is any geometric figure that passes through the midpoint of a segment, dividing it into two congruent halves. While any figure can bisect a segment, the perpendicular bisector - the unique line through the midpoint at 90° - has special properties that make it one of the most important constructions in geometry.',
    paragraphs: [
      'A segment has exactly ONE midpoint but INFINITELY MANY bisectors. Any line, ray, segment, or plane that passes through the midpoint qualifies as a bisector. The PERPENDICULAR BISECTOR is the special bisector that is also perpendicular (90°) to the segment. It is unique: only one line satisfies both conditions simultaneously. In the coordinate plane, finding the perpendicular bisector requires computing the midpoint and the negative-reciprocal slope.',
      'The PERPENDICULAR BISECTOR THEOREM states: a point is on the perpendicular bisector of ‾AB if and only if it is equidistant from A and B. This biconditional works in BOTH directions: if you know P is on the ⊥ bisector, you conclude PA = PB; and if you know PA = PB, you conclude P is on the ⊥ bisector. This theorem underlies the construction of the circumcenter of a triangle.',
      'The MIDPOINT THEOREM (a corollary of the midpoint definition) provides the formal proof step: if M is the midpoint of ‾AB, then AM = ½AB. This theorem is cited as the reason when you write the half-length relationship in a proof. Many students confuse "midpoint definition" (which says AM = MB) with the "Midpoint Theorem" (which says AM = ½AB) - both are valid but they express slightly different things.',
    ],
    greenTitle: '✅ Bisector key facts:',
    greenItems: ['One midpoint; infinitely many bisectors', 'Perpendicular bisector: through midpoint AND at 90° - UNIQUE', 'P on ⊥ bisector ↔ PA = PB (biconditional)', 'Midpoint Theorem: AM = ½AB'],
    redTitle: '❌ Bisector errors:',
    redItems: ['Confusing "any bisector" (infinitely many) with "perpendicular bisector" (unique)', 'Using the converse of the ⊥ Bisector Theorem without stating it explicitly', 'Treating AM = MB and AM = ½AB as different facts (they are equivalent)', 'Forgetting that bisector equations produce TWO equal halves, so any expression equates the two halves'],
    visualIcon: '⊥', visualTitle: 'Perpendicular bisector construction',
    visualEquation: 'Perp bisector slope = −1/(slope of AB) | passes through M',
    visualBody: 'Perpendicular bisector is the locus of all points equidistant from both endpoints.',
    insightTitle: 'The ⊥ bisector is the locus of equidistant points',
    insightBody: 'Every point on the perpendicular bisector of ‾AB is equidistant from A and B - and every equidistant point is on the bisector. This "locus" definition is why the circumcenter of a triangle (intersection of all three perpendicular bisectors) is equidistant from all three vertices: it lies on all three bisectors simultaneously.',
  },
  4: {
    badge: 'Angle Classification', badgeBg: '#ede9fe', badgeColor: '#7c3aed',
    intro: 'An angle is formed by two rays sharing a common endpoint called the vertex. The Protractor Postulate guarantees every angle has a unique degree measure between 0° and 180°. Angles are classified by their measure into five types, and the notation rules for naming angles are strict and non-negotiable in formal proofs.',
    paragraphs: [
      'When naming an angle with three letters (∠ABC), the MIDDLE letter is ALWAYS the vertex. No exceptions. The first and third letters identify points on the two sides (rays). Writing the vertex in the wrong position (first or last) is an error. When a vertex has only one angle, the angle may be named by just the vertex letter (∠B). Numbers (∠1, ∠2) are used in diagrams where multiple angles share a vertex.',
      'The five angle classifications: ACUTE (0° < m < 90°), RIGHT (m = 90°, marked with a small square), OBTUSE (90° < m < 180°), STRAIGHT (m = 180°, formed by opposite rays), and REFLEX (180° < m < 360°). In most geometry courses, "angle" refers to non-reflex angles unless specified. Straight angles appear in proofs about linear pairs; right angles are the basis for perpendicularity.',
      'Angle CONGRUENCE (∠A ≅ ∠B) means equal measures: m∠A = m∠B. On diagrams, congruent angles are marked with matching arc marks. Angle congruence satisfies the Reflexive, Symmetric, and Transitive Properties - identical to segment congruence. The Reflexive Property (∠A ≅ ∠A) is used in proofs when an angle appears in two triangles (shared angle).',
    ],
    greenTitle: '✅ Angle classification rules:',
    greenItems: ['∠ABC: vertex is ALWAYS the MIDDLE letter (B)', 'Acute: 0°–90° | Right: 90° | Obtuse: 90°–180°', 'Straight: 180° (formed by opposite rays)', '∠A ≅ ∠B iff m∠A = m∠B'],
    redTitle: '❌ Angle naming & classification errors:',
    redItems: ['Putting vertex first or last in three-letter angle name', 'Confusing m∠ABC (the number) with ∠ABC (the figure)', 'Calling a 180° angle "a straight line" in a proof (must say "straight angle")', 'Confusing reflex angles with obtuse (reflex > 180°)'],
    visualIcon: '∠', visualTitle: 'Five angle types',
    visualEquation: 'Acute<90° | Right=90°□ | Obtuse<180° | Straight=180° | Reflex>180°',
    visualBody: 'Classification depends ONLY on the degree measure. Right angle gets the square symbol on diagrams.',
    insightTitle: 'Vertex is sandwiched in three-letter names',
    insightBody: 'In ∠PQR, P-Q-R spells out the two sides (PQ and QR) meeting at the middle vertex Q. Think of it as a sandwich: the vertex is the filling, the two letters on the outside are the bread (the rays). This structure is absolute - no exceptions in any geometry notation system.',
  },
  5: {
    badge: 'Angle Addition', badgeBg: '#fee2e2', badgeColor: '#b91c1c',
    intro: 'The Angle Addition Postulate states that when a ray lies inside an angle, the whole angle equals the sum of its two parts. This mirrors the Segment Addition Postulate exactly. The angle bisector definition extends this: a ray that divides an angle into two equal halves. Together, these two tools handle nearly every angle-equation problem in geometry.',
    paragraphs: [
      'ANGLE ADDITION POSTULATE: if ray BD is in the interior of ∠ABC, then m∠ABD + m∠DBC = m∠ABC. The phrase "interior of ∠ABC" has a precise meaning: ray BD lies strictly between rays BA and BC. It cannot coincide with either side. In problems, "B is in the interior of ∠ABC" provides the condition needed to apply this postulate. When the problem gives three angle measures with one as a sum of two others, Angle Addition is the reason to cite.',
      'ANGLE BISECTOR DEFINITION: ray BD bisects ∠ABC if and only if BD is in the interior of ∠ABC and m∠ABD = m∠DBC. This biconditional means the definition works in both directions. Forward: if BD bisects, then each half equals ½ m∠ABC. Backward: if m∠ABD = m∠DBC and BD is interior, then BD bisects. In algebraic problems, the bisector gives you the equation m∠ABD = m∠DBC to solve for a variable.',
      'Combining Angle Addition with the bisector: if BD bisects ∠ABC and m∠ABD is expressed algebraically, you can find the whole angle by doubling. Or, if the whole angle is given and you need each half, divide by 2. The most common algebraic setup: set the two half-angle expressions equal (bisector condition), solve for x, substitute back to find each angle, then classify each as acute, right, or obtuse.',
    ],
    greenTitle: '✅ Angle addition & bisector rules:',
    greenItems: ['Angle Addition: m∠ABD + m∠DBC = m∠ABC (BD interior)', 'Bisector: m∠ABD = m∠DBC = ½ m∠ABC', 'Both are biconditionals - work forward AND backward', 'Cite "Angle Addition Postulate" or "Definition of Angle Bisector" in proofs'],
    redTitle: '❌ Angle addition errors:',
    redItems: ['Applying Angle Addition when BD is NOT in the interior', 'Writing m∠ABD + m∠DBC > m∠ABC (impossible if BD interior)', 'Confusing bisector (equal halves) with any interior ray (unequal parts)', 'Using "divides" as a proof reason instead of "Definition of Angle Bisector"'],
    visualIcon: '∡', visualTitle: 'Angle Addition Postulate and bisector',
    visualEquation: 'BD interior: m∠ABD+m∠DBC=m∠ABC | bisector: m∠ABD=m∠DBC=½m∠ABC',
    visualBody: 'Addition: the whole equals the sum of its parts. Bisector: the two parts are equal.',
    insightTitle: 'Bisector gives you an equation immediately',
    insightBody: 'Whenever a problem says "BD bisects ∠ABC," you have an instant equation: m∠ABD = m∠DBC. Set the two algebraic expressions for each half equal to each other and solve for x. This is one of the most automatic problem-solving triggers in geometry. Spotting "bisects" should immediately make you write the equal-halves equation.',
  },
  6: {
    badge: 'Comp & Supp Angles', badgeBg: '#ecfdf5', badgeColor: '#059669',
    intro: 'Complementary angles sum to 90°; supplementary angles sum to 180°. These definitions, along with the theorems that follow from them, generate congruence relationships that power dozens of proofs. The memory trick: C comes before S in the alphabet, and 90° comes before 180° - Complementary is the smaller sum.',
    paragraphs: [
      'COMPLEMENTARY ANGLES: two angles whose measures sum to exactly 90°. SUPPLEMENTARY ANGLES: two angles whose measures sum to exactly 180°. Neither pair needs to be adjacent - the definitions are purely about the sum of measures. When two angles are both complementary (or supplementary) to the same third angle, a powerful theorem follows: they are congruent to each other. This theorem eliminates the need to know either angle\'s exact measure.',
      'The proof of the COMPLEMENTS THEOREM (complements of the same angle are congruent): Let m∠A + m∠C = 90° and m∠B + m∠C = 90°. By substitution, m∠A + m∠C = m∠B + m∠C. Subtracting m∠C from both sides gives m∠A = m∠B, so ∠A ≅ ∠B. The SUPPLEMENTS THEOREM has an identical proof with 180° instead of 90°. Both proofs use ONLY the Subtraction Property of Equality - no trigonometry, no measurement.',
      'Algebraic problems with complementary or supplementary angles follow a clear pattern: write one sum-equation (sum = 90° or sum = 180°), substitute the algebraic expressions for the two angle measures, solve for the variable, find each angle, and classify. When the problem says one angle is k times the other, substitute the multiple: x + kx = 90 (or 180), giving x(1+k) = sum, so x = sum/(1+k).',
    ],
    greenTitle: '✅ Comp & supp rules:',
    greenItems: ['Complementary: sum = 90° | Supplementary: sum = 180°', 'Neither requires adjacency - just the sum', 'Complements of same angle are ≅ | Supplements of same angle are ≅', 'C before S → 90° before 180°'],
    redTitle: '❌ Comp & supp errors:',
    redItems: ['Confusing complementary (90°) with supplementary (180°)', 'Assuming complementary or supplementary angles must be adjacent', 'Applying the theorem when angles are complementary to DIFFERENT angles', 'Forgetting the "same angle" condition in the congruence theorems'],
    visualIcon: '⊕', visualTitle: 'Complementary and supplementary',
    visualEquation: 'Comp: ∠A+∠B=90° | Supp: ∠A+∠B=180° | Same-angle → congruent',
    visualBody: 'Sum defines the relationship. Adjacency is irrelevant to the definition.',
    insightTitle: 'Same-angle theorem - the silent congruence generator',
    insightBody: 'The supplements-of-the-same-angle theorem does not require you to know any angle measure. Just knowing that both ∠A and ∠B are supplements of ∠C immediately gives ∠A ≅ ∠B - for free. This is used constantly in parallel line proofs. Keep it in mind whenever you see two angles each forming a straight angle with the same third angle.',
  },
  7: {
    badge: 'Linear Pairs', badgeBg: '#f0f9ff', badgeColor: '#0369a1',
    intro: 'A linear pair is a specific type of supplementary angle pair formed at an intersection. Two requirements must both hold: the angles must be adjacent (share a vertex and one ray), and their non-common sides must be opposite rays forming a straight line. The Linear Pair Postulate then guarantees they are supplementary.',
    paragraphs: [
      'DEFINITION: two angles form a LINEAR PAIR if (1) they are adjacent - sharing a vertex and one common side - and (2) their non-common sides form a straight angle (opposite rays). The key insight is that a linear pair must be adjacent; two supplementary angles that do not share a side are NOT a linear pair. This distinction matters in proofs: you can cite "Linear Pair Postulate" only after establishing both conditions.',
      'LINEAR PAIR POSTULATE: if two angles form a linear pair, then they are supplementary. This postulate is the foundation for proving the Vertical Angles Theorem. The proof of vertical angles works by showing that each of the two vertical angles is supplementary to the same adjacent angle (via the Linear Pair Postulate applied twice), then applying the Supplements-of-the-Same-Angle Theorem.',
      'At the intersection of two lines, four angles are formed. Every pair of adjacent angles is a linear pair (supplementary); every pair of non-adjacent angles is a vertical pair (congruent). This means you can find all four angles from just one. If one angle is θ, the adjacent angles are (180° − θ) and the vertical angle is θ again. Knowing one angle immediately determines all four.',
    ],
    greenTitle: '✅ Linear pair rules:',
    greenItems: ['Linear pair = adjacent AND non-common sides form opposite rays', 'Linear Pair Postulate: linear pairs are always supplementary', 'Every linear pair is supplementary; NOT vice versa', 'At intersection of 2 lines: 4 linear pairs, 2 vertical pairs'],
    redTitle: '❌ Linear pair errors:',
    redItems: ['Calling non-adjacent supplementary angles a "linear pair"', 'Forgetting the adjacency requirement', 'Confusing "linear pair" with "vertical pair" (opposite vs adjacent)', 'Citing "Linear Pair" without establishing both required conditions'],
    visualIcon: '←→', visualTitle: 'Linear pairs at an intersection',
    visualEquation: '∠1+∠2=180° | ∠2+∠3=180° | ∠1≅∠3 (vertical) | ∠2≅∠4 (vertical)',
    visualBody: 'Adjacent angles at a crossing form linear pairs (supplementary). Opposite angles are vertical (congruent).',
    insightTitle: 'Linear pairs are the engine of the Vertical Angles proof',
    insightBody: 'The Vertical Angles Theorem is NOT a postulate - it is proved using the Linear Pair Postulate twice: ∠1 + ∠2 = 180° and ∠2 + ∠3 = 180°. Setting these equal and subtracting m∠2 from both sides gives m∠1 = m∠3. Without the Linear Pair Postulate, vertical angles would have to be declared congruent by fiat rather than by proof.',
  },
  8: {
    badge: 'Vertical Angles', badgeBg: '#fdf4ff', badgeColor: '#7c3aed',
    intro: 'Vertical angles are the non-adjacent angles formed when two lines intersect. The Vertical Angles Theorem - one of the most-used theorems in all of geometry - states that vertical angles are always congruent. This theorem is proved using the Linear Pair Postulate and the Subtraction Property of Equality.',
    paragraphs: [
      'When two lines intersect at a point, four angles are formed. The two pairs of angles that are ACROSS the intersection from each other (sharing the vertex but NO sides) are called vertical angles. The term "vertical" refers to the shared vertex, not to any vertical direction. A common misconception is that vertical angles are supplementary - they are CONGRUENT. They would also be supplementary only in the special case where each equals exactly 90°.',
      'VERTICAL ANGLES THEOREM: vertical angles are congruent. PROOF: let ∠1 and ∠3 be vertical angles at intersection point P. ∠1 and ∠2 form a linear pair, so m∠1 + m∠2 = 180°. ∠2 and ∠3 also form a linear pair, so m∠2 + m∠3 = 180°. By substitution, m∠1 + m∠2 = m∠2 + m∠3. Subtracting m∠2 from both sides: m∠1 = m∠3, so ∠1 ≅ ∠3. This proof also establishes ∠2 ≅ ∠4 by symmetry.',
      'The theorem is used mechanically in proofs: whenever two lines intersect and you need to establish that two non-adjacent angles are equal, cite "Vertical Angles Theorem" as the reason. In algebraic problems, set the two vertical angle expressions equal to each other, solve for the variable, verify the answer gives a valid angle measure, and use the adjacent linear pair to find the supplementary angle.',
    ],
    greenTitle: '✅ Vertical angle rules:',
    greenItems: ['Vertical angles: non-adjacent angles at an intersection', '"Vertical" = share vertex, NOT share sides', 'Vertical Angles Theorem: vertical angles are CONGRUENT', 'Proof uses: Linear Pair Postulate + Subtraction Property of ='],
    redTitle: '❌ Vertical angle errors:',
    redItems: ['Saying vertical angles are supplementary (they are CONGRUENT)', 'Confusing "vertical" (across the vertex) with "adjacent" (sharing a side)', 'Applying Vertical Angles Theorem to non-intersecting lines', 'Forgetting that "vertical" refers to the vertex, not a direction'],
    visualIcon: '✕', visualTitle: 'Vertical angles at an intersection',
    visualEquation: '∠1≅∠3 | ∠2≅∠4 | ∠1+∠2=180° | "Vertical" → share vertex, not sides',
    visualBody: 'Vertical angles are across from each other. Adjacent angles form linear pairs. Both exist at every intersection.',
    insightTitle: 'One angle tells you all four',
    insightBody: 'At any intersection of two lines, knowing ONE angle gives you all four: the vertical angle is equal, and both adjacent angles are (180° − θ). No further information needed. This is one of the most efficient facts in geometry: a single given angle degree generates three more answers instantly via the Vertical Angles Theorem and the Linear Pair Postulate.',
  },
  9: {
    badge: 'Perpendicular Lines', badgeBg: '#fff7ed', badgeColor: '#c2410c',
    intro: 'Perpendicular lines intersect at right angles (90°). The symbol ⊥ denotes perpendicularity. Several important theorems follow: all right angles are congruent, perpendicular lines form four right angles, and the perpendicular bisector theorem relates equidistance to perpendicularity. In the coordinate plane, perpendicular slopes are negative reciprocals.',
    paragraphs: [
      'DEFINITION: two lines (rays, segments) are PERPENDICULAR (ℓ ⊥ m) if they intersect and form a right angle. Because four angles are formed at any intersection, and since right angles in a linear pair give 180° = 90° + 90°, perpendicular lines automatically form FOUR right angles - not just one. The small square symbol □ on diagrams marks each right angle. Claiming perpendicularity without marking a right angle is incomplete in a proof.',
      'RIGHT ANGLE CONGRUENCE THEOREM: all right angles are congruent. This follows immediately because every right angle measures exactly 90°, so any two right angles have equal measures. In proofs, this theorem lets you write ∠A ≅ ∠B with the reason "Right Angle Congruence Theorem" whenever both angles are established as right angles. It avoids having to separately state m∠A = 90° and m∠B = 90° and then apply Transitive Property.',
      'In the coordinate plane, two non-vertical lines are perpendicular if and only if the product of their slopes is −1: m₁ × m₂ = −1. Equivalently, the slopes are NEGATIVE RECIPROCALS of each other. A vertical line (undefined slope) is perpendicular to every horizontal line (slope 0). Finding the perpendicular bisector of a segment combines both ideas: locate the midpoint, then use the negative-reciprocal slope.',
    ],
    greenTitle: '✅ Perpendicular line rules:',
    greenItems: ['⊥ definition: intersect at 90° (right angle)', 'Perpendicular lines form 4 right angles at their intersection', 'Right Angle Congruence Theorem: all right angles ≅', 'Coordinate plane: m₁ · m₂ = −1 ↔ lines are perpendicular'],
    redTitle: '❌ Perpendicular errors:',
    redItems: ['Claiming ⊥ from a diagram without a right-angle mark or proof', 'Saying perpendicular lines form only 2 right angles (they form 4)', 'Slope rule: m₁ · m₂ = +1 means parallel, NOT perpendicular', 'Forgetting vertical lines: vertical ⊥ horizontal even though slopes are undefined/0'],
    visualIcon: '⊥', visualTitle: 'Perpendicular lines and slope rule',
    visualEquation: 'ℓ⊥m ↔ 4 right angles | Coord plane: m₁·m₂=−1 | Perp bisector: through M, slope=−1/m_seg',
    visualBody: 'Perpendicular creates four right angles. In the coordinate plane, slopes multiply to −1.',
    insightTitle: 'Perpendicular slopes are negative reciprocals - flip and negate',
    insightBody: 'To find the perpendicular slope: take the original slope, flip it (reciprocal), and change its sign (negate). Slope of 2/3 → perpendicular slope is −3/2. Slope of −4 → perpendicular slope is 1/4. The product always equals −1: (2/3)(−3/2) = −1. Memorise "flip and negate" - it is faster than remembering the product rule.',
  },
  10: {
    badge: 'Proof Strategies', badgeBg: '#fef9c3', badgeColor: '#854d0e',
    intro: 'Writing proofs for segment and angle problems combines all the tools from this unit: the Ruler Postulate, Segment Addition, midpoint and bisector definitions, Angle Addition, complementary and supplementary relationships, the Linear Pair Postulate, the Vertical Angles Theorem, and properties of equality and congruence. Strategy and structure matter as much as content.',
    paragraphs: [
      'PROOF FRAMEWORK: (1) Read the Given and mark every piece of information on the diagram. (2) Identify what the Prove statement asks for. (3) Work backwards from Prove: "to prove this, I need..." (4) Work forwards from Given: "from this, I can conclude..." (5) Connect the two chains. (6) Write the formal two-column proof: each Statement on the left, one Reason on the right. The first line is always the Given (reason: "Given"). The last line must match the Prove statement word for word.',
      'Common SEGMENT PROOF PATTERNS: (1) Use Segment Addition to write a sum equation, then substitute algebraic expressions. (2) Use the Midpoint Definition or Theorem to write half-length equations, then chain them with Transitive Property. (3) Use the Reflexive Property for shared sides. Common ANGLE PROOF PATTERNS: (1) Apply the Angle Addition Postulate to split or combine angles. (2) Apply the Angle Bisector definition to equate two halves. (3) Use Linear Pair Postulate and Subtraction Property to prove congruence.',
      'REASONS must be precise and specific. "By math" or "algebra" are never valid reasons. Instead: name the EXACT property (Addition Property of Equality, Subtraction Property of Equality, Substitution Property, Transitive Property, Symmetric Property, Reflexive Property) or cite the EXACT theorem or postulate (Segment Addition Postulate, Angle Addition Postulate, Linear Pair Postulate, Vertical Angles Theorem, Right Angle Congruence Theorem, Definition of Midpoint, Definition of Angle Bisector).',
    ],
    greenTitle: '✅ Proof best practices:',
    greenItems: ['Mark ALL Given info on the diagram before writing', 'Work backwards from Prove AND forwards from Given', 'One statement = one reason - no combining steps', 'Final statement = Prove statement EXACTLY (word for word)'],
    redTitle: '❌ Proof errors:',
    redItems: ['Vague reasons: "by algebra," "by math," "obvious"', 'Combining two logical steps into one statement', 'Last statement not matching the Prove statement exactly', 'Using a theorem before it has been established in the course'],
    visualIcon: '📝', visualTitle: 'Two-column proof structure',
    visualEquation: 'Statement | Reason\nGiven... | Given\n... | Def/Postulate/Theorem/Property\nProve statement | Final reason',
    visualBody: 'Every step is justified. No reason is implicit. Prove is the last line.',
    insightTitle: 'Work backwards first, then write forwards',
    insightBody: 'The hardest part of a proof is getting started. Work backwards from the Prove: "To show AB = CD, I need..." This reveals which intermediate facts are necessary. Then work forwards from the Given to generate those facts. Write the formal proof ONLY after you understand the full logical path. Never start writing a two-column proof without this planning step - it produces random, disconnected statements.',
  },
};

const LESSON_VISUALS = {
  1:(
    <svg width="100%" viewBox="0 0 280 200" style={{display:'block',borderRadius:8}}>
      <rect width="280" height="200" fill="#eff6ff"/>
      <text x={140} y={14} textAnchor="middle" fontSize={10} fontWeight={700} fill="#1e40af" fontFamily="sans-serif">Ruler Postulate - Distance on a Number Line</text>
      <rect x={8} y={20} width={264} height={24} rx={5} fill="#1d4ed8"/>
      <text x={140} y={36} textAnchor="middle" fontSize={9} fontWeight={700} fill="white" fontFamily="monospace">AB = |a − b|  (always non-negative)</text>
      <line x1={20} y1={70} x2={260} y2={70} stroke="#374151" strokeWidth={2}/>
      {[['-5','20'],['0','95'],['4','152'],['9','218']].map(([val,x])=>(
        <g key={val}><line x1={Number(x)} y1={64} x2={Number(x)} y2={76} stroke="#374151" strokeWidth={2}/>
        <text x={x} y={60} textAnchor="middle" fontSize={9} fontWeight={700} fill="#374151" fontFamily="monospace">{val}</text></g>
      ))}
      <text x={20} y={84} fontSize={8} fill="#1d4ed8" fontFamily="sans-serif">A</text><text x={95} y={84} fontSize={8} fill="#059669" fontFamily="sans-serif">B</text>
      <text x={152} y={84} fontSize={8} fill="#7c3aed" fontFamily="sans-serif">C</text><text x={218} y={84} fontSize={8} fill="#b91c1c" fontFamily="sans-serif">D</text>
      <rect x={8} y={92} width={82} height={28} rx={5} fill="#dbeafe"/>
      <text x={49} y={104} textAnchor="middle" fontSize={8} fontWeight={700} fill="#1d4ed8" fontFamily="sans-serif">AB=|−5−0|</text>
      <text x={49} y={116} textAnchor="middle" fontSize={9} fontWeight={800} fill="#1d4ed8" fontFamily="monospace">=5</text>
      <rect x={98} y={92} width={82} height={28} rx={5} fill="#d1fae5"/>
      <text x={139} y={104} textAnchor="middle" fontSize={8} fontWeight={700} fill="#166534" fontFamily="sans-serif">BC=|0−4|</text>
      <text x={139} y={116} textAnchor="middle" fontSize={9} fontWeight={800} fill="#166534" fontFamily="monospace">=4</text>
      <rect x={188} y={92} width={82} height={28} rx={5} fill="#ede9fe"/>
      <text x={229} y={104} textAnchor="middle" fontSize={8} fontWeight={700} fill="#7c3aed" fontFamily="sans-serif">CD=|4−9|</text>
      <text x={229} y={116} textAnchor="middle" fontSize={9} fontWeight={800} fill="#7c3aed" fontFamily="monospace">=5</text>
      <rect x={8} y={128} width={264} height={22} rx={5} fill="#dcfce7"/>
      <text x={140} y={143} textAnchor="middle" fontSize={8} fontWeight={700} fill="#166534" fontFamily="monospace">AB+BC+CD = 5+4+5 = 14 = AD = |−5−9| ✓</text>
      <rect x={8} y={156} width={264} height={22} rx={5} fill="#fef3c7"/>
      <text x={140} y={169} textAnchor="middle" fontSize={8} fontWeight={700} fill="#b45309" fontFamily="sans-serif">|x−5|=8 → x=13 or x=−3  (two solutions!)</text>
      <rect x={8} y={184} width={264} height={12} rx={4} fill="#fee2e2"/>
      <text x={140} y={194} textAnchor="middle" fontSize={7} fontWeight={700} fill="#b91c1c" fontFamily="sans-serif">⚠ Always use absolute value - distance is never negative</text>
    </svg>
  ),
  2:(
    <svg width="100%" viewBox="0 0 280 200" style={{display:'block',borderRadius:8}}>
      <rect width="280" height="200" fill="#f0fdf4"/>
      <text x={140} y={14} textAnchor="middle" fontSize={10} fontWeight={700} fill="#166534" fontFamily="sans-serif">Midpoint Formula and Congruence</text>
      <rect x={8} y={20} width={264} height={24} rx={5} fill="#166534"/>
      <text x={140} y={36} textAnchor="middle" fontSize={9} fontWeight={700} fill="white" fontFamily="monospace">M = ((x₁+x₂)/2 ,  (y₁+y₂)/2)</text>
      <rect x={8} y={50} width={264} height={46} rx={5} fill="white" stroke="#86efac" strokeWidth={1.5}/>
      <text x={14} y={64} fontSize={8} fontWeight={700} fill="#166534" fontFamily="sans-serif">A(2,−4)  B(8,6):</text>
      <text x={14} y={78} fontSize={8} fill="#374151" fontFamily="monospace">  Mx=(2+8)/2=5   My=(−4+6)/2=1</text>
      <text x={14} y={90} fontSize={8} fontWeight={700} fill="#166534" fontFamily="monospace">  M = (5, 1)</text>
      <rect x={8} y={102} width={264} height={42} rx={5} fill="#dbeafe"/>
      <text x={14} y={116} fontSize={8} fontWeight={700} fill="#1d4ed8" fontFamily="sans-serif">Missing endpoint: M(3,5), A(1,2). Find B.</text>
      <text x={14} y={130} fontSize={8} fill="#1d4ed8" fontFamily="monospace">  Bx = 2(3)−1 = 5</text>
      <text x={14} y={142} fontSize={8} fontWeight={700} fill="#1d4ed8" fontFamily="monospace">  By = 2(5)−2 = 8  →  B=(5,8)</text>
      <rect x={8} y={150} width={264} height={22} rx={5} fill="#fef3c7"/>
      <text x={140} y={164} textAnchor="middle" fontSize={8} fontWeight={700} fill="#b45309" fontFamily="sans-serif">‾AB ≅ ‾CD means AB=CD (lengths equal, NOT figures identical)</text>
      <rect x={8} y={178} width={264} height={18} rx={4} fill="#fee2e2"/>
      <text x={140} y={191} textAnchor="middle" fontSize={7} fontWeight={700} fill="#b91c1c" fontFamily="sans-serif">⚠ (x₂−x₁)/2 gives HALF the difference, not the midpoint!</text>
    </svg>
  ),
  3:(
    <svg width="100%" viewBox="0 0 280 200" style={{display:'block',borderRadius:8}}>
      <rect width="280" height="200" fill="#fffbeb"/>
      <text x={140} y={14} textAnchor="middle" fontSize={10} fontWeight={700} fill="#b45309" fontFamily="sans-serif">Segment Bisectors and ⊥ Bisector</text>
      <rect x={8} y={20} width={264} height={24} rx={5} fill="#b45309"/>
      <text x={140} y={36} textAnchor="middle" fontSize={9} fontWeight={700} fill="white" fontFamily="sans-serif">1 midpoint | ∞ bisectors | 1 perpendicular bisector</text>
      <line x1={30} y1={80} x2={250} y2={80} stroke="#b45309" strokeWidth={2.5}/>
      <circle cx={30} cy={80} r={4} fill="#b45309"/>
      <circle cx={250} cy={80} r={4} fill="#b45309"/>
      <circle cx={140} cy={80} r={5} fill="#1d4ed8"/>
      <text x={30} y={95} textAnchor="middle" fontSize={8} fill="#374151" fontFamily="sans-serif">A</text>
      <text x={250} y={95} textAnchor="middle" fontSize={8} fill="#374151" fontFamily="sans-serif">B</text>
      <text x={140} y={72} textAnchor="middle" fontSize={8} fontWeight={700} fill="#1d4ed8" fontFamily="sans-serif">M (midpoint)</text>
      <line x1={140} y1={50} x2={140} y2={110} stroke="#1d4ed8" strokeWidth={2} strokeDasharray="5,3"/>
      <rect x={135} y={75} width={10} height={10} fill="none" stroke="#1d4ed8" strokeWidth={1.5}/>
      <text x={155} y={58} fontSize={7} fill="#1d4ed8" fontFamily="sans-serif">⊥ bisector</text>
      <rect x={8} y={118} width={264} height={26} rx={5} fill="#d1fae5"/>
      <text x={140} y={131} textAnchor="middle" fontSize={8} fontWeight={800} fill="#166534" fontFamily="sans-serif">⊥ Bisector Theorem: P on ⊥ bisector ↔ PA = PB</text>
      <text x={140} y={142} textAnchor="middle" fontSize={7} fill="#166534" fontFamily="sans-serif">Biconditional - works in BOTH directions</text>
      <rect x={8} y={150} width={264} height={24} rx={5} fill="#dbeafe"/>
      <text x={140} y={163} textAnchor="middle" fontSize={8} fontWeight={700} fill="#1d4ed8" fontFamily="sans-serif">Midpoint Theorem: M midpoint → AM = ½AB</text>
      <text x={140} y={173} textAnchor="middle" fontSize={7} fill="#1d4ed8" fontFamily="sans-serif">Use this as the proof reason for half-segment steps</text>
      <rect x={8} y={180} width={264} height={16} rx={4} fill="#fee2e2"/>
      <text x={140} y={191} textAnchor="middle" fontSize={7} fontWeight={700} fill="#b91c1c" fontFamily="sans-serif">⚠ Segment has ∞ bisectors - only ONE is the perpendicular bisector</text>
    </svg>
  ),
  4:(
    <svg width="100%" viewBox="0 0 280 200" style={{display:'block',borderRadius:8}}>
      <rect width="280" height="200" fill="#faf5ff"/>
      <text x={140} y={14} textAnchor="middle" fontSize={10} fontWeight={700} fill="#7c3aed" fontFamily="sans-serif">Angle Classification and Naming</text>
      <rect x={8} y={20} width={264} height={20} rx={4} fill="#7c3aed"/>
      <text x={140} y={34} textAnchor="middle" fontSize={8} fontWeight={700} fill="white" fontFamily="sans-serif">∠ABC: vertex = MIDDLE letter B | m∠ABC = measure (a number)</text>
      {[['Acute','0°–89°','sharp corner','#1d4ed8','#dbeafe','46'],
        ['Right','exactly 90° □','marked with square','#166534','#dcfce7','68'],
        ['Obtuse','91°–179°','wider than right','#b45309','#fef3c7','90'],
        ['Straight','exactly 180°','a straight line','#7c3aed','#ede9fe','112'],
        ['Reflex','181°–359°','wraps around','#b91c1c','#fee2e2','134']].map(([name,range,desc,tc,bg,y])=>(
        <g key={name}>
          <rect x={8} y={Number(y)} width={264} height={20} rx={4} fill={bg}/>
          <text x={68} y={Number(y)+14} textAnchor="middle" fontSize={8} fontWeight={800} fill={tc} fontFamily="sans-serif">{name}</text>
          <text x={155} y={Number(y)+14} textAnchor="middle" fontSize={8} fontWeight={700} fill={tc} fontFamily="monospace">{range}</text>
          <text x={264} y={Number(y)+14} textAnchor="end" fontSize={7} fill={tc} fontFamily="sans-serif">{desc}</text>
        </g>
      ))}
      <rect x={8} y={160} width={264} height={34} rx={5} fill="#fee2e2" stroke="#fca5a5" strokeWidth={1}/>
      <text x={140} y={173} textAnchor="middle" fontSize={8} fontWeight={700} fill="#b91c1c" fontFamily="sans-serif">⚠ ∠A ≅ ∠B means m∠A = m∠B (equal measures)</text>
      <text x={140} y={187} textAnchor="middle" fontSize={7} fill="#b91c1c" fontFamily="sans-serif">m∠ABC is a NUMBER | ∠ABC is a FIGURE - don't swap the notation</text>
    </svg>
  ),
  5:(
    <svg width="100%" viewBox="0 0 280 200" style={{display:'block',borderRadius:8}}>
      <rect width="280" height="200" fill="#fff5f5"/>
      <text x={140} y={14} textAnchor="middle" fontSize={10} fontWeight={700} fill="#b91c1c" fontFamily="sans-serif">Angle Addition Postulate and Bisector</text>
      <rect x={8} y={20} width={264} height={20} rx={5} fill="#b91c1c"/>
      <text x={140} y={34} textAnchor="middle" fontSize={8} fontWeight={700} fill="white" fontFamily="sans-serif">BD interior to ∠ABC → m∠ABD + m∠DBC = m∠ABC</text>
      <rect x={8} y={46} width={264} height={40} rx={5} fill="white" stroke="#fca5a5" strokeWidth={1.5}/>
      <text x={14} y={60} fontSize={8} fontWeight={700} fill="#b91c1c" fontFamily="sans-serif">Example: m∠ABD=47°, m∠DBC=38°, BD interior</text>
      <text x={14} y={75} fontSize={8} fill="#374151" fontFamily="monospace">  m∠ABC = 47+38 = 85°  (acute)</text>
      <rect x={8} y={92} width={264} height={42} rx={5} fill="#d1fae5"/>
      <text x={14} y={106} fontSize={8} fontWeight={800} fill="#166534" fontFamily="sans-serif">ANGLE BISECTOR: BD bisects ∠ABC</text>
      <text x={14} y={120} fontSize={8} fill="#374151" fontFamily="monospace">  m∠ABD = m∠DBC = ½·m∠ABC</text>
      <text x={14} y={132} fontSize={7} fill="#166534" fontFamily="sans-serif">  Bisector → set two half-angle expressions equal to solve</text>
      <rect x={8} y={140} width={264} height={28} rx={5} fill="#dbeafe"/>
      <text x={140} y={153} textAnchor="middle" fontSize={8} fontWeight={700} fill="#1d4ed8" fontFamily="sans-serif">Algebra pattern: 3x+2 = 5x−14 → x=8 → each half=26°</text>
      <text x={140} y={165} textAnchor="middle" fontSize={7} fill="#1d4ed8" fontFamily="sans-serif">∠ABC = 52° (set from bisector: double one half)</text>
      <rect x={8} y={174} width={264} height={22} rx={4} fill="#fef3c7"/>
      <text x={140} y={187} textAnchor="middle" fontSize={8} fontWeight={700} fill="#b45309" fontFamily="sans-serif">Seeing "bisects" → INSTANTLY write the equal-halves equation</text>
    </svg>
  ),
  6:(
    <svg width="100%" viewBox="0 0 280 200" style={{display:'block',borderRadius:8}}>
      <rect width="280" height="200" fill="#ecfdf5"/>
      <text x={140} y={14} textAnchor="middle" fontSize={10} fontWeight={700} fill="#166534" fontFamily="sans-serif">Complementary and Supplementary Angles</text>
      {[['COMPLEMENTARY','Sum = 90°','C before S → 90° before 180°','#1d4ed8','#dbeafe','20'],
        ['SUPPLEMENTARY','Sum = 180°','S for Supplementary, Straight','#7c3aed','#ede9fe','56']].map(([name,sum,note,tc,bg,y])=>(
        <g key={name}>
          <rect x={8} y={Number(y)} width={264} height={30} rx={6} fill={bg}/>
          <text x={80} y={Number(y)+14} textAnchor="middle" fontSize={9} fontWeight={800} fill={tc} fontFamily="sans-serif">{name}</text>
          <text x={80} y={Number(y)+25} textAnchor="middle" fontSize={8} fontWeight={700} fill={tc} fontFamily="monospace">{sum}</text>
          <text x={264} y={Number(y)+25} textAnchor="end" fontSize={7} fill={tc} fontFamily="sans-serif">{note}</text>
        </g>
      ))}
      <rect x={8} y={92} width={264} height={36} rx={5} fill="white" stroke="#6ee7b7" strokeWidth={1.5}/>
      <text x={14} y={106} fontSize={8} fontWeight={800} fill="#166534" fontFamily="sans-serif">SAME-ANGLE THEOREMS (most important!):</text>
      <text x={14} y={120} fontSize={8} fill="#374151" fontFamily="monospace">Complements of same ∠ are ≅</text>
      <text x={14} y={133} fontSize={8} fill="#374151" fontFamily="monospace">Supplements of same ∠ are ≅</text>
      <rect x={8} y={134} width={264} height={30} rx={5} fill="#fef3c7"/>
      <text x={14} y={148} fontSize={8} fontWeight={700} fill="#b45309" fontFamily="sans-serif">Proof: m∠A+m∠C=90° AND m∠B+m∠C=90°</text>
      <text x={14} y={162} fontSize={8} fill="#b45309" fontFamily="monospace">  → m∠A=90−m∠C=m∠B  → ∠A≅∠B ✓</text>
      <rect x={8} y={170} width={264} height={26} rx={4} fill="#fee2e2"/>
      <text x={140} y={183} textAnchor="middle" fontSize={8} fontWeight={700} fill="#b91c1c" fontFamily="sans-serif">⚠ Comp/Supp angles need NOT be adjacent - just check the sum</text>
    </svg>
  ),
  7:(
    <svg width="100%" viewBox="0 0 280 200" style={{display:'block',borderRadius:8}}>
      <rect width="280" height="200" fill="#f0f9ff"/>
      <text x={140} y={14} textAnchor="middle" fontSize={10} fontWeight={700} fill="#0369a1" fontFamily="sans-serif">Linear Pairs and the Intersection</text>
      <rect x={8} y={20} width={264} height={24} rx={5} fill="#0369a1"/>
      <text x={140} y={36} textAnchor="middle" fontSize={9} fontWeight={700} fill="white" fontFamily="sans-serif">Linear Pair = Adjacent + Non-common sides are opposite rays</text>
      <line x1={30} y1={100} x2={250} y2={100} stroke="#374151" strokeWidth={2}/>
      <line x1={140} y1={50} x2={140} y2={150} stroke="#374151" strokeWidth={2}/>
      <text x={85} y={88} textAnchor="middle" fontSize={11} fontWeight={800} fill="#1d4ed8">∠1</text>
      <text x={195} y={88} textAnchor="middle" fontSize={11} fontWeight={800} fill="#7c3aed">∠2</text>
      <text x={195} y={125} textAnchor="middle" fontSize={11} fontWeight={800} fill="#1d4ed8">∠3</text>
      <text x={85} y={125} textAnchor="middle" fontSize={11} fontWeight={800} fill="#7c3aed">∠4</text>
      <rect x={8} y={158} width={124} height={36} rx={5} fill="#dbeafe"/>
      <text x={70} y={172} textAnchor="middle" fontSize={8} fontWeight={700} fill="#1d4ed8" fontFamily="sans-serif">Linear pairs:</text>
      <text x={70} y={186} textAnchor="middle" fontSize={8} fill="#1d4ed8" fontFamily="monospace">(1,2)(2,3)(3,4)(4,1)</text>
      <rect x={140} y={158} width={132} height={36} rx={5} fill="#ede9fe"/>
      <text x={206} y={172} textAnchor="middle" fontSize={8} fontWeight={700} fill="#7c3aed" fontFamily="sans-serif">Vertical pairs:</text>
      <text x={206} y={186} textAnchor="middle" fontSize={8} fill="#7c3aed" fontFamily="monospace">(1,3)  and  (2,4)</text>
    </svg>
  ),
  8:(
    <svg width="100%" viewBox="0 0 280 200" style={{display:'block',borderRadius:8}}>
      <rect width="280" height="200" fill="#fdf4ff"/>
      <text x={140} y={14} textAnchor="middle" fontSize={10} fontWeight={700} fill="#7c3aed" fontFamily="sans-serif">Vertical Angles Theorem and Proof</text>
      <line x1={30} y1={110} x2={250} y2={90} stroke="#374151" strokeWidth={2}/>
      <line x1={40} y1={80} x2={240} y2={120} stroke="#374151" strokeWidth={2}/>
      <text x={100} y={83} textAnchor="middle" fontSize={12} fontWeight={800} fill="#1d4ed8">∠1</text>
      <text x={185} y={125} textAnchor="middle" fontSize={12} fontWeight={800} fill="#1d4ed8">∠3</text>
      <text x={195} y={85} textAnchor="middle" fontSize={12} fontWeight={800} fill="#b91c1c">∠2</text>
      <text x={85} y={120} textAnchor="middle" fontSize={12} fontWeight={800} fill="#b91c1c">∠4</text>
      <text x={140} y={101} textAnchor="middle" fontSize={7} fill="#374151" fontFamily="sans-serif">P</text>
      <rect x={8} y={138} width={264} height={24} rx={5} fill="#1d4ed8"/>
      <text x={140} y={154} textAnchor="middle" fontSize={9} fontWeight={700} fill="white" fontFamily="sans-serif">VERTICAL ANGLES THEOREM: ∠1 ≅ ∠3  and  ∠2 ≅ ∠4</text>
      <rect x={8} y={168} width={264} height={26} rx={5} fill="#dbeafe"/>
      <text x={140} y={181} textAnchor="middle" fontSize={8} fontWeight={700} fill="#1d4ed8" fontFamily="sans-serif">PROOF: ∠1+∠2=180° and ∠2+∠3=180° (linear pairs)</text>
      <text x={140} y={193} textAnchor="middle" fontSize={8} fill="#1d4ed8" fontFamily="monospace">  → m∠1=180−m∠2=m∠3  → ∠1≅∠3 ✓</text>
    </svg>
  ),
  9:(
    <svg width="100%" viewBox="0 0 280 200" style={{display:'block',borderRadius:8}}>
      <rect width="280" height="200" fill="#fff7ed"/>
      <text x={140} y={14} textAnchor="middle" fontSize={10} fontWeight={700} fill="#c2410c" fontFamily="sans-serif">Perpendicular Lines and Right Angles</text>
      <line x1={50} y1={100} x2={230} y2={100} stroke="#374151" strokeWidth={2.5}/>
      <line x1={140} y1={40} x2={140} y2={160} stroke="#c2410c" strokeWidth={2.5}/>
      <rect x={140} y={90} width={14} height={14} fill="none" stroke="#c2410c" strokeWidth={2}/>
      <text x={90} y={88} textAnchor="middle" fontSize={9} fontWeight={800} fill="#7c3aed">90°</text>
      <text x={195} y={88} textAnchor="middle" fontSize={9} fontWeight={800} fill="#7c3aed">90°</text>
      <text x={195} y={120} textAnchor="middle" fontSize={9} fontWeight={800} fill="#7c3aed">90°</text>
      <text x={90} y={120} textAnchor="middle" fontSize={9} fontWeight={800} fill="#7c3aed">90°</text>
      <text x={50} y={95} fontSize={8} fill="#374151" fontFamily="sans-serif">ℓ</text>
      <text x={145} y={44} fontSize={8} fill="#c2410c" fontFamily="sans-serif">m</text>
      <text x={90} y={140} textAnchor="middle" fontSize={7} fill="#c2410c" fontFamily="sans-serif">ℓ ⊥ m</text>
      <rect x={8} y={168} width={264} height={14} rx={4} fill="#c2410c"/>
      <text x={140} y={179} textAnchor="middle" fontSize={8} fontWeight={700} fill="white" fontFamily="sans-serif">⊥ lines → 4 right angles | All right angles are ≅</text>
      <rect x={8} y={184} width={264} height={12} rx={4} fill="#fef3c7"/>
      <text x={140} y={194} textAnchor="middle" fontSize={8} fontWeight={700} fill="#b45309" fontFamily="sans-serif">Coordinate: m₁·m₂=−1 ↔ perpendicular (negative reciprocals)</text>
    </svg>
  ),
  10:(
    <svg width="100%" viewBox="0 0 280 200" style={{display:'block',borderRadius:8}}>
      <rect width="280" height="200" fill="#fef9c3"/>
      <text x={140} y={14} textAnchor="middle" fontSize={10} fontWeight={700} fill="#854d0e" fontFamily="sans-serif">Two-Column Proof Structure</text>
      <rect x={8} y={20} width={264} height={20} rx={4} fill="#854d0e"/>
      <text x={140} y={34} textAnchor="middle" fontSize={8} fontWeight={700} fill="white" fontFamily="sans-serif">Statement  |  Reason  (one reason per statement)</text>
      {[['Given information','Given','#166534','#dcfce7'],
        ['Definition / Postulate step','Def of Midpoint / Segment Addition','#1d4ed8','#dbeafe'],
        ['Algebraic step','Addition / Subtraction Property of =','#7c3aed','#ede9fe'],
        ['Congruence from theorem','Vertical Angles / Right ∠ Congruence','#b45309','#fef3c7'],
        ['PROVE statement (last!)','Final theorem / definition','#b91c1c','#fee2e2']].map(([s,r,tc,bg],i)=>(
        <g key={i}>
          <rect x={8} y={44+i*26} width={264} height={22} rx={4} fill={bg}/>
          <text x={14} y={59+i*26} fontSize={7} fontWeight={700} fill={tc} fontFamily="sans-serif">{s}</text>
          <text x={264} y={59+i*26} textAnchor="end" fontSize={7} fill={tc} fontFamily="sans-serif">{r}</text>
        </g>
      ))}
      <rect x={8} y={178} width={264} height={18} rx={4} fill="#fee2e2" stroke="#fca5a5" strokeWidth={1}/>
      <text x={140} y={191} textAnchor="middle" fontSize={7} fontWeight={700} fill="#b91c1c" fontFamily="sans-serif">⚠ "By algebra" is NOT valid - name the specific property every time</text>
    </svg>
  ),
};

const CONFETTI_COLORS=['#2563eb','#f59e0b','#10b981','#7c3aed','#ef4444','#06b6d4'];

export default function SegmentsAnglesPage() {
  const {state,dispatch}=useAppContext();
  const hearts=state.profile.hearts;
  const tokens=state.profile.tokens;
  const maxHearts=state.profile.maxHearts??5;

  const [activeLesson,setActiveLesson]=useState(1);
  const [xp,setXp]=useState(0);
  const [activeExample,setActiveExample]=useState(0);
  const [equationStep,setEquationStep]=useState(0);
  const [practiceIdx,setPracticeIdx]=useState(0);
  const [selectedAnswer,setSelectedAnswer]=useState(null);
  const [practiceCorrect,setPracticeCorrect]=useState(0);
  const [xpPops,setXpPops]=useState([]);
  const [answerStreak,setAnswerStreak]=useState(0);
  const [completedLessons,setCompletedLessons]=useState(new Set());
  const [completedSections,setCompletedSections]=useState(new Set([0]));
  const [exampleComplete,setExampleComplete]=useState([false,false,false]);
  const [practiceDone,setPracticeDone]=useState(false);
  const [lessonQuizStarted,setLessonQuizStarted]=useState(false);
  const [lessonQuizIdx,setLessonQuizIdx]=useState(0);
  const [lessonQuizSelected,setLessonQuizSelected]=useState(null);
  const [lessonQuizScore,setLessonQuizScore]=useState(0);
  const [lessonQuizDone,setLessonQuizDone]=useState(false);
  const [heartShopOpen,setHeartShopOpen]=useState(false);
  const [showConfetti,setShowConfetti]=useState(false);
  const [quizModalOpen,setQuizModalOpen]=useState(false);
  const scrollRef=useRef(null);

  const cps=LESSON_PRACTICE[activeLesson]||LESSON_PRACTICE[1];
  const ces=LESSON_EXAMPLES[activeLesson]||LESSON_EXAMPLES[1];
  const li=LESSON_CONTENT[activeLesson]||LESSON_CONTENT[1];
  const cl=LESSONS_LIST.find(l=>l.id===activeLesson)||LESSONS_LIST[0];
  const clq=activeLesson===11?QUIZ_QUESTIONS:(LESSON_QUIZZES[activeLesson]||[]);

  function addXP(a){setXp(p=>p+a);const id=Date.now()+Math.random();setXpPops(p=>[...p,{id,amount:a}]);setTimeout(()=>setXpPops(p=>p.filter(x=>x.id!==id)),2000);}
  function loseHeart(){dispatch({type:ACTIONS.ADJUST_HEARTS,payload:{amount:-1}});}
  function buyHearts(){const add=Math.min(1,maxHearts-hearts);const cost=add*HEART_TOKEN_COST;if(add<=0||tokens<cost)return;dispatch({type:ACTIONS.ADJUST_HEARTS,payload:{amount:add}});dispatch({type:ACTIONS.ADJUST_TOKENS,payload:{amount:-cost}});setHeartShopOpen(false);}
  function selectLesson(id){if(hearts===0&&id!==activeLesson)return;setActiveLesson(id);setPracticeIdx(0);setSelectedAnswer(null);setActiveExample(0);setEquationStep(0);setPracticeDone(false);setExampleComplete([false,false,false]);setLessonQuizStarted(false);setLessonQuizIdx(0);setLessonQuizSelected(null);setLessonQuizScore(0);setLessonQuizDone(false);setQuizModalOpen(false);if(scrollRef.current)scrollRef.current.scrollTop=0;}
  function advanceStep(){const ex=ces[activeExample];if(equationStep<ex.steps.length-1){setEquationStep(s=>s+1);}else if(!exampleComplete[activeExample]){const u=[...exampleComplete];u[activeExample]=true;setExampleComplete(u);addXP(25);setCompletedSections(p=>new Set([...p,activeExample+10]));}}
  function handlePracticeAnswer(idx){if(selectedAnswer!==null||hearts===0)return;setSelectedAnswer(idx);const q=cps[practiceIdx];if(idx===q.answer){addXP(10+answerStreak*2);setPracticeCorrect(c=>c+1);setAnswerStreak(s=>s+1);}else{setAnswerStreak(0);}}
  function nextPractice(){if(practiceIdx<cps.length-1){setPracticeIdx(p=>p+1);setSelectedAnswer(null);}else{setPracticeDone(true);setCompletedSections(p=>new Set([...p,1,2]));addXP(50);}}
  function handleLessonQuizAnswer(idx){if(lessonQuizSelected!==null||hearts===0)return;setLessonQuizSelected(idx);const q=clq[lessonQuizIdx];const tk=`SA::lesson-${activeLesson}::q${lessonQuizIdx}::reward`;const hk=`SA::lesson-${activeLesson}::q${lessonQuizIdx}::penalty`;if(idx===q.answer){addXP(q.xp||20);setLessonQuizScore(s=>s+1);dispatch({type:ACTIONS.CLAIM_SEQUENTIAL_REWARD,payload:{key:tk,tokens:5}});}else if(!state.profile.rewardClaims?.[hk]){loseHeart();dispatch({type:ACTIONS.CLAIM_SEQUENTIAL_REWARD,payload:{key:hk}});}}
  function nextLessonQuizQuestion(){if(lessonQuizIdx<clq.length-1){setLessonQuizIdx(q=>q+1);setLessonQuizSelected(null);}else{const final=lessonQuizScore+(lessonQuizSelected===clq[lessonQuizIdx]?.answer?1:0);const passed=final>=(activeLesson===11?15:3);setLessonQuizDone(true);setQuizModalOpen(false);if(passed){setCompletedLessons(p=>new Set([...p,activeLesson]));setShowConfetti(true);setTimeout(()=>setShowConfetti(false),4000);}}}

  const dC=d=>d==='Easy'?'#16a34a':d==='Medium'?'#d97706':'#dc2626';
  const dB=d=>d==='Easy'?'#dcfce7':d==='Medium'?'#fef3c7':'#fee2e2';
  const eC=d=>d==='Basic'?'#059669':d==='Intermediate'?'#2563eb':'#7c3aed';
  const eB=d=>d==='Basic'?'#d1fae5':d==='Intermediate'?'#dbeafe':'#ede9fe';
  function aB(idx,correct,sel){const b={width:'100%',padding:'14px 18px',borderRadius:12,border:'2px solid #e5e7eb',background:'#fff',cursor:sel===null?'pointer':'default',fontFamily:'Plus Jakarta Sans, sans-serif',fontSize:'0.95rem',fontWeight:600,color:'#1e293b',textAlign:'left',transition:'all 0.2s'};if(sel===null)return b;if(idx===correct)return{...b,background:'#dcfce7',borderColor:'#16a34a',color:'#14532d'};if(idx===sel&&idx!==correct)return{...b,background:'#fee2e2',borderColor:'#dc2626',color:'#7f1d1d'};return{...b,opacity:0.5};}
  const dots=Array.from({length:20},(_,i)=>({id:i,color:CONFETTI_COLORS[i%6],top:`${10+Math.random()*70}%`,left:`${5+Math.random()*90}%`,size:8+Math.round(Math.random()*6),delay:`${(Math.random()*2).toFixed(2)}s`}));
  const qpt=activeLesson===11?15:3;
  const qdp=lessonQuizScore>=qpt;
  const cp=cps[practiceIdx];
  const ce=ces[activeExample];
  const cq=clq[lessonQuizIdx];

  return(
    <div style={{fontFamily:'Plus Jakarta Sans, sans-serif',background:'#f1f5f9',minHeight:'100vh'}}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');
        @keyframes fadeSlideUp{from{opacity:0;transform:translateY(24px)}to{opacity:1;transform:translateY(0)}}
        @keyframes xpBurst{0%{opacity:1;transform:translateY(0) scale(1)}100%{opacity:0;transform:translateY(-60px) scale(1.4)}}
        @keyframes stepReveal{from{opacity:0;transform:translateX(-16px)}to{opacity:1;transform:translateX(0)}}
        @keyframes celebPop{0%{opacity:1;transform:translateY(0) scale(1)}100%{opacity:0;transform:translateY(-80px) scale(0.5)}}
        @keyframes scaleIn{from{opacity:0;transform:scale(0.8)}to{opacity:1;transform:scale(1)}}
        .sa-row:not([data-active="true"]):hover{background:#eff6ff!important}
        .sa-ans:hover{transform:scale(1.01);box-shadow:0 2px 8px rgba(37,99,235,.12)}
        .sa-step:hover{background:#1d4ed8!important}
        .sa-tab:hover{background:rgba(37,99,235,.08)!important}
      `}</style>

      {xpPops.map(p=>(
        <div key={p.id} style={{position:'fixed',top:'15%',right:24,zIndex:9999,background:'#2563eb',color:'#fff',borderRadius:999,padding:'6px 16px',fontWeight:800,fontSize:'1rem',pointerEvents:'none',animation:'xpBurst 2s ease forwards'}}>+{p.amount} XP</div>
      ))}

      {showConfetti&&dots.map(d=>(
        <div key={d.id} style={{position:'fixed',top:d.top,left:d.left,width:d.size,height:d.size,background:d.color,borderRadius:'50%',zIndex:9998,pointerEvents:'none',animation:`celebPop 1.5s ${d.delay} ease forwards`}}/>
      ))}

      <nav style={{position:'sticky',top:0,zIndex:200,background:'#fff',borderBottom:'1px solid #e5e7eb',padding:'0 20px',height:56,display:'flex',alignItems:'center',justifyContent:'space-between',boxShadow:'0 1px 4px rgba(0,0,0,0.06)',gap:12}}>
        <Link to="/courses/math/geometry" style={{textDecoration:'none',flexShrink:0}}>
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

      <div style={{display:'flex',gap:24,padding:'24px',alignItems:'flex-start',maxWidth:1280,margin:'0 auto',width:'100%'}}>
        <div style={{width:230,flexShrink:0,position:'sticky',top:68,height:'fit-content'}}>
          <div style={{background:'#fff',borderRadius:16,border:'1px solid #e5e7eb',boxShadow:'0 2px 16px rgba(0,0,0,0.07)',padding:14,display:'flex',flexDirection:'column',gap:10}}>
            <Link to="/courses/math/geometry" style={{textDecoration:'none'}}>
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
                const done=completedLessons.has(lesson.id),cur=activeLesson===lesson.id,locked=hearts===0&&!cur;
                return(
                  <div key={lesson.id} className={locked?'':'sa-row'} onClick={()=>selectLesson(lesson.id)} data-active={cur?'true':undefined}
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

        <div style={{flex:1,minWidth:0,background:'#fff',borderRadius:16,border:'1px solid #e5e7eb',boxShadow:'0 2px 16px rgba(0,0,0,0.07)',overflow:'hidden'}}>
          <div style={{height:4,background:'#e5e7eb'}}>
            <div style={{height:'100%',background:'#2563eb',width:`${Math.max(5,(completedLessons.size/LESSONS_LIST.length)*100)}%`,transition:'width 0.4s'}}/>
          </div>
          <div ref={scrollRef} style={{padding:'24px 32px',overflowY:'auto',maxHeight:'calc(100vh - 84px)'}}>
            <div style={{fontSize:'0.82rem',color:'#94a3b8',marginBottom:18}}>Geometry → Segments &amp; Angles → {cl.title}</div>
            <div style={{display:'flex',alignItems:'center',gap:12,marginBottom:32}}>
              <span style={{fontSize:'2rem'}}>📏</span>
              <h1 style={{margin:0,fontSize:'1.9rem',fontWeight:800,color:'#1e293b'}}>{cl.title}</h1>
            </div>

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

            {activeLesson!==11&&(
              <div style={{background:'#fff',borderRadius:16,padding:32,boxShadow:'0 2px 16px rgba(0,0,0,0.07)',border:'1px solid #e5e7eb',marginBottom:32}}>
                <div style={{display:'flex',alignItems:'center',gap:10,marginBottom:18}}>
                  <span style={{background:'#f0fdf4',color:'#15803d',borderRadius:999,padding:'4px 14px',fontSize:'0.8rem',fontWeight:700}}>📊 Step-by-Step Examples</span>
                </div>
                <div style={{display:'flex',gap:10,flexWrap:'wrap',marginBottom:20}}>
                  {ces.map((ex,idx)=>(
                    <button key={ex.title} className="sa-tab" onClick={()=>{setActiveExample(idx);setEquationStep(0);}}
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
                        <button className="sa-step" onClick={advanceStep} style={{alignSelf:'flex-start',background:'#2563eb',color:'#fff',border:'none',borderRadius:12,padding:'11px 22px',fontFamily:'Plus Jakarta Sans, sans-serif',fontSize:'0.88rem',fontWeight:700,cursor:'pointer',transition:'background 0.15s'}}>Next Step →</button>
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
                        <button key={opt} className="sa-ans" onClick={()=>handlePracticeAnswer(idx)} style={aB(idx,cp.answer,selectedAnswer)}>{opt}</button>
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
                  <div style={{fontSize:'1.55rem',fontWeight:800,color:'#0f172a',marginBottom:10}}>{activeLesson===11?'Segments & Angles - Final Quiz':`${cl.title} Quiz`}</div>
                  <div style={{color:'#64748b',fontSize:'0.93rem',marginBottom:6}}>{activeLesson===11?'18 questions covering all Segments & Angles topics':`${clq.length} questions on ${cl.title}`}</div>
                  <div style={{color:'#64748b',fontSize:'0.88rem',marginBottom:28}}>Score {qpt}/{clq.length} or higher to earn your lesson checkmark ✓</div>
                  <button onClick={()=>{setLessonQuizStarted(true);setQuizModalOpen(true);}} style={{background:'linear-gradient(135deg,#2563eb,#1d4ed8)',color:'#fff',border:'none',borderRadius:999,padding:'15px 36px',fontFamily:'Plus Jakarta Sans, sans-serif',fontWeight:800,cursor:'pointer',fontSize:'1rem',boxShadow:'0 4px 20px rgba(37,99,235,0.4)'}}>Start Quiz →</button>
                </>
              )}
            </div>
          </div>
        </div>
      </div>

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
                  if(lessonQuizSelected!==null){if(idx===cq.answer){bg='#dcfce7';bc='#16a34a';tc='#14532d';lb='#16a34a';lc='#fff';}else if(idx===lessonQuizSelected){bg='#fee2e2';bc='#dc2626';tc='#7f1d1d';lb='#dc2626';lc='#fff';}else{bg='rgba(255,255,255,0.55)';tc='#475569';}}
                  return(<button key={idx} onClick={()=>handleLessonQuizAnswer(idx)} disabled={lessonQuizSelected!==null} style={{display:'flex',alignItems:'center',gap:14,background:bg,border:`2px solid ${bc}`,borderRadius:14,padding:'16px 20px',cursor:lessonQuizSelected!==null?'default':'pointer',textAlign:'left',transition:'all 0.2s',width:'100%',fontFamily:'Plus Jakarta Sans, sans-serif'}}>
                    <div style={{width:32,height:32,borderRadius:'50%',background:lb,color:lc,display:'flex',alignItems:'center',justifyContent:'center',fontWeight:800,fontSize:'0.85rem',flexShrink:0}}>{ltrs[idx]}</div>
                    <span style={{fontWeight:600,fontSize:'0.97rem',color:tc,lineHeight:1.4}}>{opt}</span>
                  </button>);
                })}
              </div>
              {lessonQuizSelected!==null&&(<div style={{marginTop:24,textAlign:'center',animation:'fadeSlideUp 0.25s ease'}}>
                <button onClick={nextLessonQuizQuestion} style={{background:'#fff',color:'#1d4ed8',border:'none',borderRadius:999,padding:'14px 40px',fontFamily:'Plus Jakarta Sans, sans-serif',fontWeight:800,cursor:'pointer',fontSize:'1rem',boxShadow:'0 4px 16px rgba(0,0,0,0.2)'}}>{lessonQuizIdx<clq.length-1?'Next →':'Finish Quiz'}</button>
              </div>)}
            </div>
          </div>
        </div>
      )}

      {heartShopOpen&&(
        <div onClick={()=>setHeartShopOpen(false)} style={{position:'fixed',inset:0,background:'rgba(0,0,0,0.45)',zIndex:500,display:'flex',alignItems:'center',justifyContent:'center',padding:20}}>
          <div onClick={e=>e.stopPropagation()} style={{background:'#fff',borderRadius:20,padding:'28px 24px',maxWidth:400,width:'100%',boxShadow:'0 24px 64px rgba(0,0,0,0.22)',animation:'scaleIn 0.25s ease',fontFamily:'Plus Jakarta Sans, sans-serif'}}>
            <div style={{textAlign:'center',marginBottom:20}}>
              <div style={{fontSize:48,marginBottom:10,lineHeight:1}}>❤️</div>
              <h2 style={{margin:0,fontSize:22,fontWeight:800,color:'#111827'}}>Heart Shop</h2>
              <p style={{margin:'6px 0 0',color:'#6b7280',fontSize:13}}>Restore your hearts to keep playing.</p>
            </div>
            <div style={{background:'#f9fafb',borderRadius:14,padding:'16px 18px',marginBottom:18,display:'flex',alignItems:'center',justifyContent:'space-between'}}>
              <div><div style={{fontWeight:700,color:'#111827',fontSize:15}}>+1 Heart</div><div style={{color:'#6b7280',fontSize:13,marginTop:2}}>{HEART_TOKEN_COST} tokens</div></div>
              <div style={{display:'flex',alignItems:'center',gap:4}}><span style={{fontSize:'1.1rem'}}>🪙</span><span style={{fontWeight:800,color:'#f59e0b',fontSize:16}}>{HEART_TOKEN_COST}</span></div>
            </div>
            <div style={{display:'flex',gap:10}}>
              <button onClick={()=>setHeartShopOpen(false)} style={{flex:1,padding:'12px',borderRadius:12,border:'1.5px solid #e5e7eb',background:'#fff',fontFamily:'Plus Jakarta Sans, sans-serif',fontWeight:600,cursor:'pointer',fontSize:14,color:'#374151'}}>Cancel</button>
              <button onClick={buyHearts} disabled={tokens<HEART_TOKEN_COST||hearts>=maxHearts} style={{flex:2,padding:'12px',borderRadius:12,border:'none',background:tokens<HEART_TOKEN_COST||hearts>=maxHearts?'#e5e7eb':'#2563eb',color:tokens<HEART_TOKEN_COST||hearts>=maxHearts?'#9ca3af':'#fff',fontFamily:'Plus Jakarta Sans, sans-serif',fontWeight:800,cursor:tokens<HEART_TOKEN_COST||hearts>=maxHearts?'not-allowed':'pointer',fontSize:14}}>Buy Heart ❤️</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
