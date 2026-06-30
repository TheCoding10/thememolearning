import { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { useAppContext } from '../context/AppContext.jsx';
import { ACTIONS } from '../context/appReducer.js';
import { HEART_TOKEN_COST } from '../data/constants.js';
import { LESSONS_LIST, LESSON_EXAMPLES, LESSON_PRACTICE, LESSON_QUIZZES, QUIZ_QUESTIONS } from '../data/pointsLinesData.js';

const LESSON_CONTENT = {
  1: {
    badge: 'Core Concept', badgeBg: '#dbeafe', badgeColor: '#1d4ed8',
    intro: 'Geometry begins with three undefined terms: point, line, and plane. These are called "undefined" not because they are mysterious, but because they are the foundational building blocks - everything else in geometry is defined using them. You describe their properties rather than defining them with simpler terms.',
    paragraphs: [
      'A POINT has no size - no length, no width, no depth. It represents an exact location in space. When you draw a dot to represent a point, the dot itself has size, but the actual geometric point does not. Points are named with single capital letters: A, B, P, Q. Every geometric figure is ultimately a set of points.',
      'A LINE extends infinitely in both directions. It has one dimension - length only - and no thickness. A line is completely determined by any two points on it. We name a line using two points: line AB (written ↔AB with arrows on both ends), or with a single lowercase letter: line m. Through any two distinct points, there is exactly one line - this is Postulate 1.',
      'A PLANE extends infinitely in two dimensions - flat, with no thickness. Think of the surface of a still lake extending forever. A plane is named with a capital script letter (plane M) or three non-collinear points (plane ABC). Through any three non-collinear points, there is exactly one plane - Postulate 2. A plane contains infinitely many lines.',
    ],
    greenTitle: '✅ Undefined term properties:',
    greenItems: ['Point: no dimensions - represents a location only', 'Line: one dimension, extends infinitely both directions', 'Plane: two dimensions, flat, extends infinitely', 'Three non-collinear points → exactly one plane (Postulate 2)'],
    redTitle: '❌ Common misconceptions:',
    redItems: ['Calling a drawn dot "the point" (the dot has size; the point does not)', 'Thinking a line has endpoints (lines are infinite - segments have endpoints)', '"Non-collinear" is required for the plane postulate (3 collinear → infinitely many planes)', 'Thinking a plane is bounded (it extends infinitely in all flat directions)'],
    visualIcon: '📐', visualTitle: 'Point, line, and plane - notations',
    visualEquation: 'Point A  |  Line ↔AB or line m  |  Plane M or plane ABC',
    visualBody: 'The notation distinguishes figures. Arrows on both ends = line. Bar = segment. Single arrow = ray.',
    insightTitle: 'Everything in geometry is built from these three',
    insightBody: 'Every shape you will study - triangles, circles, polygons - is a set of points. Every side is a segment (part of a line). Every face is part of a plane. Internalising points, lines, and planes as the atoms of geometry makes every later concept feel like a natural extension rather than a new topic.',
  },
  2: {
    badge: 'Segments & Rays', badgeBg: '#d1fae5', badgeColor: '#065f46',
    intro: 'While lines are infinite, we often need to talk about finite parts of lines (segments) or half-lines that start at a point and extend forever in one direction (rays). These are defined terms - built from the undefined term "line."',
    paragraphs: [
      'A LINE SEGMENT (segment) consists of two endpoints and all points between them. Segment AB is written ‾AB (bar over both letters). Its length is written AB (no bar - just the letters). The Segment Addition Postulate states: if B is between A and C, then AB + BC = AC. This postulate is the engine of almost every early geometry proof involving lengths.',
      'A RAY has one endpoint and extends infinitely in one direction. Ray AB (written →AB) starts at A (the endpoint) and passes through B, continuing forever beyond B. The endpoint is ALWAYS written first. →AB and →BA are opposite rays - they share endpoint and point in exactly opposite directions, together forming a complete line.',
      'Congruence of segments means equal lengths: ‾AB ≅ ‾CD if and only if AB = CD. The congruence symbol ≅ refers to the geometric figure; the equals sign = refers to the measurement (number). On diagrams, tick marks indicate congruent segments. The reflexive, symmetric, and transitive properties all apply to segment congruence.',
    ],
    greenTitle: '✅ Segment and ray rules:',
    greenItems: ['Segment ‾AB: two endpoints, finite; length = AB (no bar)', 'Ray →AB: endpoint A first, extends through B forever', '→AB ≠ →BA (opposite rays - same endpoint, opposite direction)', 'Segment Addition: AB+BC=AC when B is between A and C'],
    redTitle: '❌ Segment/ray errors:',
    redItems: ['Confusing segment ‾AB (length AB) with the measure AB (number)', 'Writing →BA thinking it means "from B toward A" when it means "ray from B through A"', 'Forgetting B must be COLLINEAR with A and C for Segment Addition', 'Treating ‾AB and ‾BA as different segments (they are identical)'],
    visualIcon: '→', visualTitle: 'Segment, ray, and line compared',
    visualEquation: '•--•  segment  |  •--→  ray  |  ←--→  line',
    visualBody: 'Solid dots = endpoints. Arrows = infinite extension. Segment has 2 endpoints; ray has 1; line has none.',
    insightTitle: 'The endpoint rule for rays is absolute',
    insightBody: 'The first letter in a ray name is ALWAYS the endpoint. No exceptions. →AB and →AC name the same ray when C is further along the same direction from A. But →AB and →BA name opposite rays - they start at the same point but point in exactly opposite directions. This naming convention removes all ambiguity.',
  },
  3: {
    badge: 'Collinear & Coplanar', badgeBg: '#fef3c7', badgeColor: '#b45309',
    intro: 'Collinear and coplanar describe spatial relationships between sets of points. These terms appear constantly in geometry proofs because they determine which postulates and theorems apply. Understanding the hierarchy - collinear is more restrictive than coplanar - prevents many errors.',
    paragraphs: [
      'COLLINEAR points all lie on the same line. Two points are always collinear (you can always draw one line through them). Three or more points may or may not be collinear. To test algebraically: calculate the slopes between pairs. If slope AB = slope BC, then A, B, C are collinear. The area test: if the signed area of triangle ABC equals zero, the points are collinear.',
      'COPLANAR points all lie in the same plane. Any two or three points are always coplanar (even non-collinear - they determine one plane). Four or more points may or may not be coplanar. All collinear points are automatically coplanar (a line lies in many planes). But coplanar points need not be collinear.',
      'SKEW LINES are two lines that are not parallel, do not intersect, and are NOT in the same plane. Skew lines can only exist in three-dimensional space. In a single plane, two lines are either parallel or intersecting - never skew. Classic example: the top front edge and the bottom back edge of a rectangular box are skew.',
    ],
    greenTitle: '✅ Collinear and coplanar facts:',
    greenItems: ['2 points: always collinear and coplanar', '3 points: always coplanar; may or may not be collinear', '4+ points: may or may not be coplanar', 'Skew lines: non-parallel, non-intersecting, different planes'],
    redTitle: '❌ Collinear/coplanar errors:',
    redItems: ['Assuming 3 points are always collinear (only 2 always are)', 'Confusing coplanar with collinear (coplanar is weaker)', 'Claiming parallel lines can be skew (parallel lines share one plane)', 'Forgetting skew requires 3D space - impossible in a single plane'],
    visualIcon: '⬡', visualTitle: 'Collinear vs coplanar hierarchy',
    visualEquation: 'Collinear ⊂ Coplanar ⊂ In space  |  Skew = different planes',
    visualBody: 'Collinear is the most restrictive. All collinear points are coplanar. Not all coplanar points are collinear.',
    insightTitle: 'Collinear is COL as in column - same line',
    insightBody: 'Memory: COL-linear = same line (column is vertical and linear). CO-PLANAR = same plane. Four legs of a table must be coplanar for it to sit flat - if one leg is off the plane defined by the other three, the table wobbles. Three non-collinear points always fix a unique plane - this is why a three-legged stool never wobbles.',
  },
  4: {
    badge: 'Intersections', badgeBg: '#ede9fe', badgeColor: '#7c3aed',
    intro: 'Intersections describe how geometric figures meet. The type of intersection depends on the dimensions of the figures: two lines meet at a point, two planes meet at a line, and a line meets a plane at a point. These relationships are postulates - accepted without proof.',
    paragraphs: [
      'Two distinct lines can: (1) INTERSECT at exactly one point, (2) be PARALLEL - no intersection, same plane, or (3) be SKEW - no intersection, different planes. When two lines intersect, the intersection is exactly one point (not a segment or region). Three or more lines that all pass through the same point are called CONCURRENT lines; the shared point is the point of concurrency.',
      'Two distinct planes can: (1) INTERSECT in exactly one line, (2) be PARALLEL - no intersection. When two planes intersect, the intersection is always a complete line, not just a segment or point. Example: the floor and a wall of a room intersect in the baseboard line. Notation: Plane M ∩ Plane N = line ℓ.',
      'A line and a plane can: (1) INTERSECT at exactly one point (the line pierces the plane), (2) be PARALLEL - no intersection, or (3) the line LIES IN the plane - infinitely many intersection points. Postulate 3: A line and a point not on the line determine exactly one plane. Postulate 4: If two lines intersect, exactly one plane contains both.',
    ],
    greenTitle: '✅ Intersection rules:',
    greenItems: ['Line ∩ Line = point (or empty if parallel/skew)', 'Plane ∩ Plane = line (or empty if parallel)', 'Line ∩ Plane = point, or line (if in plane), or empty', 'Concurrent lines: all pass through one common point'],
    redTitle: '❌ Intersection errors:',
    redItems: ['Saying two planes intersect at a point (they intersect in a LINE)', 'Forgetting skew lines have no intersection (and are not parallel)', 'Assuming two planes must intersect (they can be parallel)', 'Confusing concurrent (lines through one point) with collinear (points on one line)'],
    visualIcon: '✕', visualTitle: 'Intersection types',
    visualEquation: 'L∩L=pt | P∩P=line | L∩P=pt (or line if L in P)',
    visualBody: 'Dimension drops by 1 at each intersection: plane∩plane=line (2D→1D), line∩plane=point (1D→0D).',
    insightTitle: 'Intersection dimension drops by one',
    insightBody: 'There is a pattern: when two geometric objects intersect, the intersection is one dimension lower than the objects themselves. Two 2D objects (planes) intersect in a 1D object (line). Two 1D objects (lines) intersect in a 0D object (point). This pattern holds throughout geometry and helps you instantly know what kind of intersection to expect.',
  },
  5: {
    badge: 'Distance on a Number Line', badgeBg: '#fee2e2', badgeColor: '#b91c1c',
    intro: 'The Ruler Postulate assigns coordinates to points on a line, letting us measure distances as absolute values of coordinate differences. This postulate bridges geometry and arithmetic, making distance calculations systematic and unambiguous.',
    paragraphs: [
      'The RULER POSTULATE: every point on a line can be paired with a real number (its coordinate). The distance between two points A and B with coordinates a and b is AB = |a − b|. The absolute value ensures distance is always non-negative. AB = |a − b| = |b − a|, so distance is symmetric - direction does not matter.',
      'To verify that B is between A and C on a number line: (1) check that min(A,C) < B < max(A,C) and (2) verify that AB + BC = AC. When an equation |a − x| = d is solved for a missing coordinate, there are always two solutions: x = a + d or x = a − d. Only the solution satisfying the betweenness condition is valid for a between-problem.',
      'The Segment Addition Postulate on the number line: if B is between A(a) and C(c), then AB + BC = AC. This lets you set up equations when segment lengths involve algebraic expressions. After solving for the variable, substitute back and verify all three lengths are positive and the betweenness condition holds.',
    ],
    greenTitle: '✅ Number line distance rules:',
    greenItems: ['AB = |a − b| - absolute value, always non-negative', 'Two solutions when finding unknown coordinate: x = d±r', 'Betweenness: B between A and C iff AB+BC=AC AND A<B<C', 'Verify by substituting back into all three lengths'],
    redTitle: '❌ Distance calculation errors:',
    redItems: ['Forgetting the absolute value: AB = a−b can be negative (wrong)', 'Taking only one solution when |a−x|=d (there are always two)', 'Not verifying betweenness after solving for an unknown', 'Confusing AB (distance/number) with ‾AB (the segment/figure)'],
    visualIcon: '↔', visualTitle: 'Ruler Postulate in action',
    visualEquation: 'A(−4)  B(1)  C(7) → AB=5, BC=6, AC=11=AB+BC ✓',
    visualBody: 'Every coordinate difference is taken as absolute value. B between A and C when the sum of the parts equals the whole.',
    insightTitle: 'Always substitute back to verify',
    insightBody: 'After solving any distance equation, substitute your answer back and verify all three conditions: (1) all lengths are positive, (2) the two shorter lengths sum to the longer, (3) the algebraic expressions make sense. This 10-second check catches sign errors and extraneous solutions before they cost marks.',
  },
  6: {
    badge: 'Distance Formula', badgeBg: '#ecfdf5', badgeColor: '#059669',
    intro: 'The Distance Formula extends the Ruler Postulate to two dimensions. It applies the Pythagorean theorem to the horizontal and vertical distances between two points, giving the straight-line distance between any two points in the coordinate plane.',
    paragraphs: [
      'DISTANCE FORMULA: for points A(x₁, y₁) and B(x₂, y₂), AB = √[(x₂−x₁)² + (y₂−y₁)²]. Derivation: the horizontal distance |x₂−x₁| and vertical distance |y₂−y₁| form the legs of a right triangle with AB as the hypotenuse. By the Pythagorean theorem: AB² = (x₂−x₁)² + (y₂−y₁)². Since squaring removes the sign, you do not need absolute value inside the squares.',
      'Common Pythagorean triples simplify distance calculations. Memorise 3-4-5, 5-12-13, and 8-15-17. When the horizontal and vertical differences match a triple, the distance is the third number without a calculator. For A(0,0) to B(3,4): differences are 3 and 4 → distance = 5 immediately.',
      'Coordinate geometry proofs use distance to classify triangles (equilateral, isosceles, scalene), verify shapes (rectangle, rhombus, square), and show congruence. Always use variables (not specific numbers) when writing a coordinate proof for a general class of figures. Strategic placement - one vertex at the origin, sides along axes - minimises computation.',
    ],
    greenTitle: '✅ Distance formula steps:',
    greenItems: ['d = √[(x₂−x₁)² + (y₂−y₁)²] - always under one radical', 'Pythagorean triples: 3-4-5, 5-12-13, 8-15-17', 'Order of subtraction does not matter (squaring removes sign)', 'Leave in simplified radical form unless told to approximate'],
    redTitle: '❌ Distance formula errors:',
    redItems: ['Adding differences instead of squaring: |x₂−x₁|+|y₂−y₁| (gives perimeter, not distance)', 'Forgetting to take the square root of the whole expression', 'Mixing up x and y coordinates between two points', 'Not simplifying radical: √52 = 2√13 (not √52)'],
    visualIcon: '📏', visualTitle: 'Distance from A(1,2) to B(5,5)',
    visualEquation: 'd=√[(5−1)²+(5−2)²]=√[16+9]=√25=5',
    visualBody: 'Horizontal leg=4, vertical leg=3 → 3-4-5 triple → distance=5. Always look for Pythagorean triples first.',
    insightTitle: 'Pythagorean triples save enormous time',
    insightBody: 'Before applying the full distance formula, check if your horizontal and vertical differences form a Pythagorean triple. The triples 3-4-5, 5-12-13, and 8-15-17 appear constantly in geometry problems. Recognising them instantly gives you the distance without any computation beyond subtraction - a huge time saver on tests.',
  },
  7: {
    badge: 'Midpoints & Bisectors', badgeBg: '#f0f9ff', badgeColor: '#0369a1',
    intro: 'The midpoint of a segment is the unique point that divides it into two congruent halves. The Midpoint Formula finds it by averaging coordinates. Segment bisectors pass through the midpoint; the perpendicular bisector is the unique line that bisects at a right angle.',
    paragraphs: [
      'MIDPOINT FORMULA: the midpoint M of segment ‾AB with A(x₁,y₁) and B(x₂,y₂) is M = ((x₁+x₂)/2, (y₁+y₂)/2). Just average the x-coordinates and average the y-coordinates separately. On a number line: M = (a+b)/2. Every segment has exactly one midpoint.',
      'To find an endpoint when the midpoint is known, set up equations from the midpoint formula and solve. If M(h,k) is the midpoint of ‾AB and A(x₁,y₁) is known: h=(x₁+x₂)/2 → x₂=2h−x₁, and k=(y₁+y₂)/2 → y₂=2k−y₁. This "double the midpoint and subtract the known endpoint" technique works directly.',
      'A SEGMENT BISECTOR is any line, ray, segment, or plane that passes through the midpoint. Infinitely many bisectors exist. The PERPENDICULAR BISECTOR is the unique bisector that is also perpendicular to the segment. Every point on the perpendicular bisector is equidistant from the two endpoints - this is the Perpendicular Bisector Theorem and its converse.',
    ],
    greenTitle: '✅ Midpoint and bisector rules:',
    greenItems: ['Midpoint M = ((x₁+x₂)/2, (y₁+y₂)/2) - average each coordinate', 'Finding endpoint: x₂ = 2·xM − x₁ (double midpoint, subtract known)', 'Perpendicular bisector: unique, perpendicular, through midpoint', 'Every point on ⊥ bisector is equidistant from both endpoints'],
    redTitle: '❌ Midpoint errors:',
    redItems: ['Subtracting instead of averaging: (x₂−x₁)/2 gives half the difference, not midpoint', 'Finding the midpoint when asked for an endpoint (read the problem!)', 'Forgetting the midpoint divides into TWO equal halves (not three or four)', 'Confusing bisector (through midpoint) with perpendicular bisector (also 90°)'],
    visualIcon: '⊥', visualTitle: 'Midpoint formula and endpoint recovery',
    visualEquation: 'M=((x₁+x₂)/2,(y₁+y₂)/2) | endpoint: x₂=2·xM−x₁',
    visualBody: 'Midpoint = average. Endpoint = "unaveraged" by doubling the midpoint and subtracting the known point.',
    insightTitle: 'Double and subtract for missing endpoints',
    insightBody: 'When you know the midpoint M and one endpoint A, the other endpoint B satisfies: B = 2M − A. In coordinates: Bx = 2Mx − Ax and By = 2My − Ay. Memorise this as "double the midpoint coordinates, subtract the known endpoint." It is faster than setting up and solving two separate equations each time.',
  },
  8: {
    badge: 'Angle Basics', badgeBg: '#fdf4ff', badgeColor: '#7c3aed',
    intro: 'An angle is formed by two rays sharing a common endpoint (the vertex). Angles are measured in degrees using a protractor, and classified by their measure. The Angle Addition Postulate mirrors the Segment Addition Postulate, letting you decompose angles into parts.',
    paragraphs: [
      'NAMING: angle ABC (written ∠ABC) has vertex at the middle letter B. Sides are rays →BA and →BC. An angle can also be named by its vertex alone (∠B) when unambiguous, or by a number (∠1). The measure is written m∠ABC. The PROTRACTOR POSTULATE: to each angle corresponds a unique number between 0° and 180°.',
      'CLASSIFICATION: Acute (0° < m∠ < 90°), Right (m∠ = 90°, marked with a small square), Obtuse (90° < m∠ < 180°), Straight (m∠ = 180° - a straight line), Reflex (180° < m∠ < 360°). The ANGLE ADDITION POSTULATE: if ray BD is in the interior of ∠ABC, then m∠ABD + m∠DBC = m∠ABC.',
      'An ANGLE BISECTOR is a ray that divides an angle into two congruent angles. If →BD bisects ∠ABC, then m∠ABD = m∠DBC = ½·m∠ABC. Congruent angles (∠A ≅ ∠B) have equal measures and are marked with matching arc marks on diagrams. The three congruence properties (reflexive, symmetric, transitive) apply to angles just as they do to segments.',
    ],
    greenTitle: '✅ Angle basics:',
    greenItems: ['∠ABC: vertex is the MIDDLE letter B', 'Angle Addition: m∠ABD + m∠DBC = m∠ABC (D interior)', 'Angle bisector: splits into two equal halves', 'Reflex angle > 180°; straight = 180°; right = 90°'],
    redTitle: '❌ Angle naming errors:',
    redItems: ['Putting the vertex first or last instead of MIDDLE in three-letter name', 'Confusing m∠ABC (the measure) with ∠ABC (the geometric figure)', 'Using the bisector to find each half instead of doubling to find the whole', 'Calling a 180° angle "straight line" in a proof without citing the definition'],
    visualIcon: '∠', visualTitle: 'Angle classification chart',
    visualEquation: 'Acute<90° | Right=90° | Obtuse>90° | Straight=180° | Reflex>180°',
    visualBody: 'Right angle gets the small square symbol. Obtuse is the largest "normal" angle. Reflex wraps more than halfway around.',
    insightTitle: 'Middle letter = vertex - every time',
    insightBody: 'The vertex of ∠ABC is ALWAYS the middle letter (B). This is a hard rule with no exceptions. When naming an angle with three letters, the vertex must be sandwiched between the two side letters. If a diagram has many angles at one vertex, use a number (∠1, ∠2) or a full three-letter name to distinguish them - never use just the vertex letter if it would be ambiguous.',
  },
  9: {
    badge: 'Angle Relationships', badgeBg: '#fff7ed', badgeColor: '#c2410c',
    intro: 'Four angle relationships appear in nearly every geometry proof: complementary (sum 90°), supplementary (sum 180°), linear pairs (adjacent and supplementary), and vertical angles (congruent). Mastering these four relationships and their theorems provides the justifications for countless proof steps.',
    paragraphs: [
      'COMPLEMENTARY: two angles whose measures sum to 90°. SUPPLEMENTARY: two angles whose measures sum to 180°. Neither pair needs to be adjacent. Memory trick: C comes before S, 90° before 180°. Theorem: supplements of the same angle are congruent. Theorem: complements of the same angle are congruent. These two theorems generate congruence without any other information.',
      'A LINEAR PAIR is two adjacent angles whose non-common sides form a straight line (opposite rays). Linear Pair Postulate: if two angles form a linear pair, they are supplementary. This postulate is the gateway to the Vertical Angles Theorem. When two lines intersect, they form two pairs of vertical angles - angles that are across the intersection from each other.',
      'VERTICAL ANGLES THEOREM: vertical angles are congruent. Proof: ∠1 and ∠2 form a linear pair → supplementary → m∠1 + m∠2 = 180°. Also ∠2 and ∠3 form a linear pair → m∠2 + m∠3 = 180°. Substitution gives m∠1 = m∠3, so ∠1 ≅ ∠3. This theorem is used in almost every proof involving intersecting lines.',
    ],
    greenTitle: '✅ Angle relationship rules:',
    greenItems: ['Complementary: sum = 90° (C before S; 90 before 180)', 'Supplementary: sum = 180°', 'Linear pair: adjacent AND non-common sides are opposite rays → supplementary', 'Vertical angles: congruent (not supplementary - common error!)'],
    redTitle: '❌ Angle relationship errors:',
    redItems: ['Confusing complementary (90°) with supplementary (180°)', 'Assuming vertical angles are supplementary (they are CONGRUENT)', 'Calling non-adjacent supplementary angles a "linear pair" (linear pair must be adjacent)', 'Forgetting that linear pair angles are always supplementary (not just sometimes)'],
    visualIcon: '✕', visualTitle: 'Vertical angles and linear pairs',
    visualEquation: '∠1=∠3 (vertical) | ∠2=∠4 (vertical) | ∠1+∠2=180° (linear pair)',
    visualBody: 'Two intersecting lines create four angles. Opposite pairs are equal (vertical). Adjacent pairs sum to 180° (linear pair).',
    insightTitle: 'All four angles at an intersection from one',
    insightBody: 'When two lines intersect and you know one angle (say 65°), you immediately know all four: the vertical angle is also 65°, and both linear-pair angles are 180°−65°=115°. You never need more information - one angle determines all four. This is the fastest possible way to find missing angle measures at an intersection, and it appears in every geometry unit.',
  },
  10: {
    badge: 'Perimeter, Area & Circumference', badgeBg: '#f0fdf4', badgeColor: '#15803d',
    intro: 'Perimeter is the total boundary length of a figure. Area is the surface enclosed. Circumference is the perimeter of a circle. These measurements connect geometry to real-world applications and are foundations for surface area and volume in later units.',
    paragraphs: [
      'PERIMETER formulas: Square (side s): P=4s. Rectangle (l,w): P=2(l+w). Triangle (sides a,b,c): P=a+b+c. Regular polygon (n sides, side s): P=ns. AREA formulas: Square: A=s². Rectangle: A=lw. Triangle: A=½bh. Parallelogram: A=bh. Trapezoid: A=½(b₁+b₂)h. For composite figures, break into simpler shapes and add (or subtract for holes).',
      'CIRCLE: Circumference C=2πr=πd. Area A=πr². The ratio of circumference to diameter equals π for every circle - this is why π is defined as C/d. Leave answers in terms of π unless told to approximate. Arc length and sector area use the central angle: arc length = (θ/360°)×2πr, sector area = (θ/360°)×πr².',
      'In the coordinate plane, find perimeter by calculating side lengths with the distance formula and adding. Find area of triangles using the Shoelace Formula: A=½|x₁(y₂−y₃)+x₂(y₃−y₁)+x₃(y₁−y₂)|. This formula works for any triangle given coordinates, bypassing the need to find base and height separately.',
    ],
    greenTitle: '✅ Measurement formulas:',
    greenItems: ['Perimeter = sum of all sides | Area = surface enclosed', 'Circle: C=2πr, A=πr² | Leave in terms of π unless told otherwise', 'Composite area: add simpler shapes (subtract cutouts)', 'Coordinate area: use Shoelace Formula for triangles'],
    redTitle: '❌ Measurement errors:',
    redItems: ['Using diameter when radius is required in A=πr² (radius = diameter ÷ 2)', 'Adding areas when perimeter is asked (perimeter = boundary only)', 'Forgetting the ½ in triangle area: A=½bh not bh', 'Using a slant height for h in A=bh (h must be perpendicular to the base)'],
    visualIcon: '📐', visualTitle: 'Key area and perimeter formulas',
    visualEquation: 'Rect: P=2(l+w), A=lw | Triangle: A=½bh | Circle: C=2πr, A=πr²',
    visualBody: 'Perimeter traces the boundary. Area fills the interior. Height h is always perpendicular - never a slant side.',
    insightTitle: 'Height is always perpendicular - never slant',
    insightBody: 'In every area formula involving height (triangle, parallelogram, trapezoid), the height h must be perpendicular to the base. If you are given a slant side instead of the perpendicular height, you cannot use it directly as h - you must find the actual perpendicular height first using the Pythagorean theorem or trigonometry. Using the slant as h is the single most common area formula error.',
  },
};

const LESSON_VISUALS = {
  1:(
    <svg width="100%" viewBox="0 0 280 200" style={{display:'block',borderRadius:8}}>
      <rect width="280" height="200" fill="#eff6ff"/>
      <text x={140} y={14} textAnchor="middle" fontSize={10} fontWeight={700} fill="#1e40af" fontFamily="sans-serif">The Three Undefined Terms</text>
      <rect x={8} y={22} width={80} height={54} rx={6} fill="white" stroke="#93c5fd" strokeWidth={1.5}/>
      <circle cx={48} cy={40} r={3} fill="#1d4ed8"/>
      <text x={48} y={38} textAnchor="middle" fontSize={7} fill="#374151" fontFamily="sans-serif" dy={-6}>A</text>
      <text x={48} y={65} textAnchor="middle" fontSize={8} fontWeight={700} fill="#1d4ed8" fontFamily="sans-serif">POINT</text>
      <text x={48} y={74} textAnchor="middle" fontSize={7} fill="#6b7280" fontFamily="sans-serif">0 dimensions</text>
      <rect x={98} y={22} width={84} height={54} rx={6} fill="white" stroke="#93c5fd" strokeWidth={1.5}/>
      <line x1={104} y1={48} x2={176} y2={48} stroke="#1d4ed8" strokeWidth={2}/>
      <text x={104} y={44} fontSize={8} fill="#374151" fontFamily="sans-serif">←</text>
      <text x={168} y={44} fontSize={8} fill="#374151" fontFamily="sans-serif">→</text>
      <circle cx={130} cy={48} r={2} fill="#1d4ed8"/><text x={130} y={43} textAnchor="middle" fontSize={7} fill="#374151" fontFamily="sans-serif">A</text>
      <circle cx={156} cy={48} r={2} fill="#1d4ed8"/><text x={156} y={43} textAnchor="middle" fontSize={7} fill="#374151" fontFamily="sans-serif">B</text>
      <text x={140} y={65} textAnchor="middle" fontSize={8} fontWeight={700} fill="#1d4ed8" fontFamily="sans-serif">LINE</text>
      <text x={140} y={74} textAnchor="middle" fontSize={7} fill="#6b7280" fontFamily="sans-serif">1 dimension, ∞</text>
      <rect x={192} y={22} width={80} height={54} rx={6} fill="white" stroke="#93c5fd" strokeWidth={1.5}/>
      <ellipse cx={232} cy={46} rx={34} ry={14} fill="#dbeafe" stroke="#93c5fd" strokeWidth={1}/>
      <text x={232} y={50} textAnchor="middle" fontSize={7} fill="#1d4ed8" fontFamily="sans-serif">M</text>
      <text x={232} y={65} textAnchor="middle" fontSize={8} fontWeight={700} fill="#1d4ed8" fontFamily="sans-serif">PLANE</text>
      <text x={232} y={74} textAnchor="middle" fontSize={7} fill="#6b7280" fontFamily="sans-serif">2 dimensions, ∞</text>
      <rect x={8} y={84} width={264} height={24} rx={5} fill="#dbeafe"/>
      <text x={140} y={100} textAnchor="middle" fontSize={8} fontWeight={700} fill="#1d4ed8" fontFamily="sans-serif">Postulate 1: 2 pts → 1 line | Postulate 2: 3 non-collinear pts → 1 plane</text>
      <rect x={8} y={114} width={264} height={38} rx={5} fill="white" stroke="#e5e7eb" strokeWidth={1}/>
      <text x={14} y={128} fontSize={8} fontWeight={700} fill="#374151" fontFamily="sans-serif">Notation:</text>
      <text x={14} y={141} fontSize={8} fill="#374151" fontFamily="monospace">Point A  |  Line ↔AB or line m  |  Plane M or plane ABC</text>
      <text x={14} y={152} fontSize={7} fill="#6b7280" fontFamily="sans-serif">Bar over = segment | Single arrow = ray | Double arrow = line</text>
      <rect x={8} y={158} width={264} height={34} rx={5} fill="#fee2e2" stroke="#fca5a5" strokeWidth={1}/>
      <text x={140} y={172} textAnchor="middle" fontSize={8} fontWeight={700} fill="#b91c1c" fontFamily="sans-serif">⚠ Common mistake: a drawn dot has size - the geometric point does NOT</text>
      <text x={140} y={185} textAnchor="middle" fontSize={8} fill="#b91c1c" fontFamily="sans-serif">A plane extends infinitely - a drawn parallelogram is just a picture of it</text>
    </svg>
  ),
  2:(
    <svg width="100%" viewBox="0 0 280 200" style={{display:'block',borderRadius:8}}>
      <rect width="280" height="200" fill="#f0fdf4"/>
      <text x={140} y={14} textAnchor="middle" fontSize={10} fontWeight={700} fill="#166534" fontFamily="sans-serif">Segments, Rays, and Lines</text>
      {[['Segment ‾AB','•--•','Has 2 endpoints, finite length','#1d4ed8','#dbeafe','22'],
        ['Ray →AB','•--→','Endpoint A, extends through B forever','#059669','#d1fae5','60'],
        ['Line ↔AB','←--→','No endpoints, infinite both ways','#7c3aed','#ede9fe','98']].map(([name,sym,desc,tc,bg,y])=>(
        <g key={name}>
          <rect x={8} y={Number(y)} width={264} height={32} rx={6} fill={bg}/>
          <text x={14} y={Number(y)+13} fontSize={8} fontWeight={800} fill={tc} fontFamily="sans-serif">{name}:</text>
          <text x={100} y={Number(y)+13} fontSize={10} fontWeight={700} fill={tc} fontFamily="monospace">{sym}</text>
          <text x={14} y={Number(y)+27} fontSize={7} fill={tc} fontFamily="sans-serif">{desc}</text>
        </g>
      ))}
      <rect x={8} y={138} width={264} height={26} rx={5} fill="white" stroke="#6ee7b7" strokeWidth={1.5}/>
      <text x={140} y={151} textAnchor="middle" fontSize={8} fontWeight={700} fill="#166534" fontFamily="monospace">Segment Addition: AB + BC = AC (B between A and C)</text>
      <text x={140} y={162} textAnchor="middle" fontSize={7} fill="#6b7280" fontFamily="sans-serif">Most-used postulate in early geometry proofs</text>
      <rect x={8} y={170} width={264} height={24} rx={5} fill="#fee2e2" stroke="#fca5a5" strokeWidth={1}/>
      <text x={140} y={183} textAnchor="middle" fontSize={8} fontWeight={700} fill="#b91c1c" fontFamily="sans-serif">⚠ →AB ≠ →BA - endpoint is ALWAYS the first letter</text>
    </svg>
  ),
  3:(
    <svg width="100%" viewBox="0 0 280 200" style={{display:'block',borderRadius:8}}>
      <rect width="280" height="200" fill="#fffbeb"/>
      <text x={140} y={14} textAnchor="middle" fontSize={10} fontWeight={700} fill="#b45309" fontFamily="sans-serif">Collinear, Coplanar, and Skew</text>
      <rect x={8} y={20} width={264} height={34} rx={6} fill="#dbeafe"/>
      <text x={14} y={33} fontSize={8} fontWeight={800} fill="#1d4ed8" fontFamily="sans-serif">COLLINEAR: all on ONE LINE</text>
      <line x1={100} y1={44} x2={258} y2={44} stroke="#1d4ed8" strokeWidth={1.5}/>
      <circle cx={120} cy={44} r={3} fill="#1d4ed8"/><text x={120} y={39} textAnchor="middle" fontSize={7} fill="#1d4ed8" fontFamily="sans-serif">A</text>
      <circle cx={170} cy={44} r={3} fill="#1d4ed8"/><text x={170} y={39} textAnchor="middle" fontSize={7} fill="#1d4ed8" fontFamily="sans-serif">B</text>
      <circle cx={230} cy={44} r={3} fill="#1d4ed8"/><text x={230} y={39} textAnchor="middle" fontSize={7} fill="#1d4ed8" fontFamily="sans-serif">C</text>
      <rect x={8} y={60} width={264} height={46} rx={6} fill="#d1fae5"/>
      <text x={14} y={73} fontSize={8} fontWeight={800} fill="#166534" fontFamily="sans-serif">COPLANAR: all in ONE PLANE</text>
      <ellipse cx={180} cy={90} rx={70} ry={20} fill="rgba(6,95,70,0.1)" stroke="#166534" strokeWidth={1} strokeDasharray="4,2"/>
      <circle cx={130} cy={92} r={3} fill="#166534"/><text x={130} y={88} textAnchor="middle" fontSize={7} fill="#166534" fontFamily="sans-serif">A</text>
      <circle cx={160} cy={88} r={3} fill="#166534"/><text x={160} y={84} textAnchor="middle" fontSize={7} fill="#166534" fontFamily="sans-serif">B</text>
      <circle cx={200} cy={94} r={3} fill="#166534"/><text x={200} y={90} textAnchor="middle" fontSize={7} fill="#166534" fontFamily="sans-serif">D</text>
      <rect x={8} y={112} width={264} height={44} rx={6} fill="#fef3c7"/>
      <text x={14} y={125} fontSize={8} fontWeight={800} fill="#b45309" fontFamily="sans-serif">SKEW LINES: non-parallel, non-intersecting, different planes</text>
      <line x1={20} y1={146} x2={120} y2={130} stroke="#b45309" strokeWidth={2}/>
      <line x1={80} y1={148} x2={180} y2={134} stroke="#b45309" strokeWidth={2} strokeDasharray="4,2"/>
      <text x={200} y={143} fontSize={7} fill="#b45309" fontFamily="sans-serif">3D only!</text>
      <rect x={8} y={162} width={264} height={32} rx={5} fill="#fee2e2" stroke="#fca5a5" strokeWidth={1}/>
      <text x={140} y={175} textAnchor="middle" fontSize={8} fontWeight={700} fill="#b91c1c" fontFamily="sans-serif">Hierarchy: Collinear ⊂ Coplanar ⊂ In space</text>
      <text x={140} y={188} textAnchor="middle" fontSize={7} fill="#b91c1c" fontFamily="sans-serif">All collinear pts are coplanar. Not all coplanar pts are collinear.</text>
    </svg>
  ),
  4:(
    <svg width="100%" viewBox="0 0 280 200" style={{display:'block',borderRadius:8}}>
      <rect width="280" height="200" fill="#faf5ff"/>
      <text x={140} y={14} textAnchor="middle" fontSize={10} fontWeight={700} fill="#7c3aed" fontFamily="sans-serif">Intersection Types</text>
      {[['Line ∩ Line','= one POINT (or ∅ if parallel/skew)','#2563eb','#dbeafe','20'],
        ['Plane ∩ Plane','= one LINE (or ∅ if parallel)','#7c3aed','#ede9fe','56'],
        ['Line ∩ Plane','= one POINT (or line if in plane, or ∅)','#059669','#d1fae5','92']].map(([a,b,tc,bg,y])=>(
        <g key={a}>
          <rect x={8} y={Number(y)} width={264} height={30} rx={6} fill={bg}/>
          <text x={14} y={Number(y)+14} fontSize={8} fontWeight={800} fill={tc} fontFamily="monospace">{a}</text>
          <text x={14} y={Number(y)+26} fontSize={8} fontWeight={700} fill={tc} fontFamily="sans-serif">{b}</text>
        </g>
      ))}
      <rect x={8} y={130} width={264} height={28} rx={5} fill="white" stroke="#c4b5fd" strokeWidth={1}/>
      <text x={140} y={143} textAnchor="middle" fontSize={8} fontWeight={700} fill="#7c3aed" fontFamily="sans-serif">Concurrent lines: 3+ lines through one common point</text>
      <text x={140} y={156} textAnchor="middle" fontSize={7} fill="#6b7280" fontFamily="sans-serif">Postulate: intersecting lines → exactly one plane contains both</text>
      <rect x={8} y={164} width={264} height={30} rx={5} fill="#fee2e2" stroke="#fca5a5" strokeWidth={1}/>
      <text x={140} y={177} textAnchor="middle" fontSize={8} fontWeight={700} fill="#b91c1c" fontFamily="sans-serif">⚠ Two planes NEVER intersect at a point - always a line</text>
      <text x={140} y={190} textAnchor="middle" fontSize={7} fill="#b91c1c" fontFamily="sans-serif">Dimension drops by 1: plane(2D)∩plane(2D) = line(1D)</text>
    </svg>
  ),
  5:(
    <svg width="100%" viewBox="0 0 280 200" style={{display:'block',borderRadius:8}}>
      <rect width="280" height="200" fill="#fff5f5"/>
      <text x={140} y={14} textAnchor="middle" fontSize={10} fontWeight={700} fill="#b91c1c" fontFamily="sans-serif">Ruler Postulate - Distance on a Number Line</text>
      <rect x={8} y={20} width={264} height={24} rx={5} fill="#b91c1c"/>
      <text x={140} y={36} textAnchor="middle" fontSize={9} fontWeight={700} fill="white" fontFamily="monospace">AB = |a − b| = |b − a|</text>
      <line x1={20} y1={70} x2={260} y2={70} stroke="#374151" strokeWidth={2}/>
      {[['−4','20'],['1','108'],['7','196']].map(([val,x])=>(
        <g key={val}><line x1={Number(x)} y1={64} x2={Number(x)} y2={76} stroke="#374151" strokeWidth={2}/>
        <text x={x} y={60} textAnchor="middle" fontSize={9} fontWeight={700} fill="#374151" fontFamily="monospace">{val}</text></g>
      ))}
      <text x={20} y={84} fontSize={8} fill="#1d4ed8" fontFamily="sans-serif">P</text><text x={108} y={84} fontSize={8} fill="#059669" fontFamily="sans-serif">Q</text><text x={196} y={84} fontSize={8} fill="#7c3aed" fontFamily="sans-serif">R</text>
      <rect x={8} y={96} width={82} height={30} rx={5} fill="#dbeafe"/>
      <text x={49} y={108} textAnchor="middle" fontSize={8} fontWeight={700} fill="#1d4ed8" fontFamily="sans-serif">PQ = |−4−1|</text>
      <text x={49} y={120} textAnchor="middle" fontSize={9} fontWeight={800} fill="#1d4ed8" fontFamily="monospace">= 5</text>
      <rect x={98} y={96} width={82} height={30} rx={5} fill="#d1fae5"/>
      <text x={139} y={108} textAnchor="middle" fontSize={8} fontWeight={700} fill="#166534" fontFamily="sans-serif">QR = |1−7|</text>
      <text x={139} y={120} textAnchor="middle" fontSize={9} fontWeight={800} fill="#166534" fontFamily="monospace">= 6</text>
      <rect x={188} y={96} width={82} height={30} rx={5} fill="#ede9fe"/>
      <text x={229} y={108} textAnchor="middle" fontSize={8} fontWeight={700} fill="#7c3aed" fontFamily="sans-serif">PR = |−4−7|</text>
      <text x={229} y={120} textAnchor="middle" fontSize={9} fontWeight={800} fill="#7c3aed" fontFamily="monospace">= 11</text>
      <rect x={8} y={134} width={264} height={22} rx={5} fill="#dcfce7"/>
      <text x={140} y={149} textAnchor="middle" fontSize={8} fontWeight={700} fill="#166534" fontFamily="monospace">PQ + QR = 5 + 6 = 11 = PR ✓ (Q between P and R)</text>
      <rect x={8} y={162} width={264} height={30} rx={5} fill="#fef3c7"/>
      <text x={140} y={175} textAnchor="middle" fontSize={8} fontWeight={700} fill="#b45309" fontFamily="sans-serif">|a−x|=d → two solutions: x=a+d OR x=a−d</text>
      <text x={140} y={188} textAnchor="middle" fontSize={7} fill="#b45309" fontFamily="sans-serif">Check betweenness to choose correct solution</text>
    </svg>
  ),
  6:(
    <svg width="100%" viewBox="0 0 280 200" style={{display:'block',borderRadius:8}}>
      <rect width="280" height="200" fill="#ecfdf5"/>
      <text x={140} y={14} textAnchor="middle" fontSize={10} fontWeight={700} fill="#166534" fontFamily="sans-serif">Distance Formula - from Pythagorean Theorem</text>
      <rect x={20} y={20} width={130} height={110} rx={4} fill="white" stroke="#e5e7eb" strokeWidth={1}/>
      <line x1={30} y1={110} x2={130} y2={110} stroke="#1d4ed8" strokeWidth={2}/>
      <line x1={130} y1={110} x2={130} y2={40} stroke="#7c3aed" strokeWidth={2}/>
      <line x1={30} y1={110} x2={130} y2={40} stroke="#b91c1c" strokeWidth={2.5}/>
      <circle cx={30} cy={110} r={3} fill="#166534"/><text x={24} y={122} fontSize={7} fill="#374151" fontFamily="sans-serif">A(1,2)</text>
      <circle cx={130} cy={110} r={3} fill="#166534"/><text x={116} y={122} fontSize={7} fill="#374151" fontFamily="sans-serif">(5,2)</text>
      <circle cx={130} cy={40} r={3} fill="#166534"/><text x={133} y={44} fontSize={7} fill="#374151" fontFamily="sans-serif">B(5,5)</text>
      <text x={80} y={122} textAnchor="middle" fontSize={8} fontWeight={700} fill="#1d4ed8" fontFamily="sans-serif">|5−1|=4</text>
      <text x={138} y={78} fontSize={8} fontWeight={700} fill="#7c3aed" fontFamily="sans-serif">3</text>
      <text x={72} y={74} textAnchor="middle" fontSize={10} fontWeight={800} fill="#b91c1c" fontFamily="monospace">5</text>
      <rect x={158} y={20} width={114} height={110} rx={6} fill="white" stroke="#e5e7eb" strokeWidth={1}/>
      <text x={215} y={36} textAnchor="middle" fontSize={8} fontWeight={700} fill="#166534" fontFamily="sans-serif">Distance Formula</text>
      <text x={215} y={52} textAnchor="middle" fontSize={8} fontWeight={700} fill="#374151" fontFamily="monospace">d=√[(x₂−x₁)²</text>
      <text x={215} y={64} textAnchor="middle" fontSize={8} fontWeight={700} fill="#374151" fontFamily="monospace">   +(y₂−y₁)²]</text>
      <rect x={162} y={72} width={106} height={22} rx={4} fill="#d1fae5"/>
      <text x={215} y={87} textAnchor="middle" fontSize={8} fontWeight={700} fill="#166534" fontFamily="monospace">=√[16+9]=√25=5</text>
      <text x={215} y={106} textAnchor="middle" fontSize={8} fontWeight={700} fill="#374151" fontFamily="sans-serif">3-4-5 triple ✓</text>
      <text x={215} y={120} textAnchor="middle" fontSize={7} fill="#6b7280" fontFamily="sans-serif">Recognise triples!</text>
      <rect x={8} y={140} width={264} height={24} rx={5} fill="#fef3c7"/>
      <text x={140} y={153} textAnchor="middle" fontSize={8} fontWeight={700} fill="#b45309" fontFamily="sans-serif">Common triples: 3-4-5 | 5-12-13 | 8-15-17 | 7-24-25</text>
      <text x={140} y={164} textAnchor="middle" fontSize={7} fill="#b45309" fontFamily="sans-serif">Check differences against these before computing</text>
      <rect x={8} y={170} width={264} height={24} rx={5} fill="#fee2e2" stroke="#fca5a5" strokeWidth={1}/>
      <text x={140} y={186} textAnchor="middle" fontSize={8} fontWeight={700} fill="#b91c1c" fontFamily="sans-serif">⚠ √(16+9) ≠ √16+√9 = 4+3 = 7  (incorrect - must add FIRST, then root)</text>
    </svg>
  ),
  7:(
    <svg width="100%" viewBox="0 0 280 200" style={{display:'block',borderRadius:8}}>
      <rect width="280" height="200" fill="#f0f9ff"/>
      <text x={140} y={14} textAnchor="middle" fontSize={10} fontWeight={700} fill="#0369a1" fontFamily="sans-serif">Midpoint Formula and Bisectors</text>
      <rect x={8} y={20} width={264} height={28} rx={5} fill="#0369a1"/>
      <text x={140} y={33} textAnchor="middle" fontSize={9} fontWeight={700} fill="white" fontFamily="monospace">M = ((x₁+x₂)/2 ,  (y₁+y₂)/2)</text>
      <text x={140} y={44} textAnchor="middle" fontSize={7} fill="rgba(255,255,255,0.8)" fontFamily="sans-serif">Average the x-coordinates | Average the y-coordinates</text>
      <rect x={8} y={56} width={264} height={46} rx={5} fill="white" stroke="#bae6fd" strokeWidth={1.5}/>
      <text x={14} y={70} fontSize={8} fontWeight={700} fill="#0369a1" fontFamily="sans-serif">Example: A(2,−3) and B(8,7)</text>
      <text x={14} y={84} fontSize={8} fill="#374151" fontFamily="monospace">M = ((2+8)/2, (−3+7)/2) = (5, 2)</text>
      <text x={14} y={97} fontSize={7} fill="#6b7280" fontFamily="sans-serif">Verify: AM = MB = √34 ✓</text>
      <rect x={8} y={110} width={264} height={42} rx={5} fill="#dbeafe"/>
      <text x={14} y={123} fontSize={8} fontWeight={700} fill="#1d4ed8" fontFamily="sans-serif">Finding missing endpoint: M(3,5), A(1,2). Find B.</text>
      <text x={14} y={136} fontSize={8} fill="#1d4ed8" fontFamily="monospace">x_B = 2(3)−1 = 5   y_B = 2(5)−2 = 8</text>
      <text x={14} y={149} fontSize={8} fontWeight={700} fill="#1d4ed8" fontFamily="sans-serif">B = (5, 8)  [double midpoint, subtract known endpoint]</text>
      <rect x={8} y={158} width={264} height={36} rx={5} fill="#d1fae5"/>
      <text x={14} y={172} fontSize={8} fontWeight={700} fill="#166534" fontFamily="sans-serif">Perpendicular bisector: passes through midpoint AND is ⊥ to segment</text>
      <text x={14} y={185} fontSize={7} fill="#166534" fontFamily="sans-serif">Every point on ⊥ bisector is equidistant from both endpoints</text>
    </svg>
  ),
  8:(
    <svg width="100%" viewBox="0 0 280 200" style={{display:'block',borderRadius:8}}>
      <rect width="280" height="200" fill="#fdf4ff"/>
      <text x={140} y={14} textAnchor="middle" fontSize={10} fontWeight={700} fill="#7c3aed" fontFamily="sans-serif">Angle Classifications and Addition</text>
      <rect x={8} y={20} width={264} height={20} rx={4} fill="#7c3aed"/>
      <text x={140} y={34} textAnchor="middle" fontSize={8} fontWeight={700} fill="white" fontFamily="sans-serif">Vertex = MIDDLE letter in ∠ABC</text>
      {[['Acute','0°–90°','#1d4ed8','#dbeafe','46'],
        ['Right','= 90°','#166534','#dcfce7','70'],
        ['Obtuse','90°–180°','#b45309','#fef3c7','94'],
        ['Straight','= 180°','#7c3aed','#ede9fe','118'],
        ['Reflex','180°–360°','#b91c1c','#fee2e2','142']].map(([name,desc,tc,bg,y])=>(
        <g key={name}>
          <rect x={8} y={Number(y)} width={264} height={20} rx={4} fill={bg}/>
          <text x={80} y={Number(y)+14} textAnchor="middle" fontSize={8} fontWeight={800} fill={tc} fontFamily="sans-serif">{name}</text>
          <text x={200} y={Number(y)+14} textAnchor="middle" fontSize={8} fill={tc} fontFamily="monospace">{desc}</text>
        </g>
      ))}
      <rect x={8} y={168} width={264} height={26} rx={5} fill="#dbeafe"/>
      <text x={140} y={181} textAnchor="middle" fontSize={8} fontWeight={700} fill="#1d4ed8" fontFamily="sans-serif">Angle Addition: D interior to ∠ABC → m∠ABD + m∠DBC = m∠ABC</text>
      <text x={140} y={193} textAnchor="middle" fontSize={7} fill="#1d4ed8" fontFamily="sans-serif">Angle bisector: m∠ABD = m∠DBC = ½ m∠ABC</text>
    </svg>
  ),
  9:(
    <svg width="100%" viewBox="0 0 280 200" style={{display:'block',borderRadius:8}}>
      <rect width="280" height="200" fill="#fff7ed"/>
      <text x={140} y={14} textAnchor="middle" fontSize={10} fontWeight={700} fill="#c2410c" fontFamily="sans-serif">The Four Angle Relationships</text>
      {[['Complementary','Sum = 90°  |  Each is the other\'s complement','C before S → 90 before 180','#1d4ed8','#dbeafe','20'],
        ['Supplementary','Sum = 180°  |  Each is the other\'s supplement','Supplements of same ∠ are ≅','#7c3aed','#ede9fe','58'],
        ['Linear Pair','Adjacent + opposite rays → supplementary','Always supplementary - no exceptions','#059669','#d1fae5','96'],
        ['Vertical Angles','Formed by 2 intersecting lines, not adjacent','CONGRUENT (not supplementary!)','#b91c1c','#fee2e2','134']].map(([name,rule,note,tc,bg,y])=>(
        <g key={name}>
          <rect x={8} y={Number(y)} width={264} height={32} rx={6} fill={bg}/>
          <text x={14} y={Number(y)+13} fontSize={8} fontWeight={800} fill={tc} fontFamily="sans-serif">{name}:</text>
          <text x={14} y={Number(y)+25} fontSize={7} fill={tc} fontFamily="sans-serif">{rule}</text>
          <text x={264} y={Number(y)+25} textAnchor="end" fontSize={6} fill={tc} fontFamily="sans-serif">{note}</text>
        </g>
      ))}
      <rect x={8} y={174} width={264} height={20} rx={4} fill="#b91c1c"/>
      <text x={140} y={188} textAnchor="middle" fontSize={8} fontWeight={700} fill="white" fontFamily="sans-serif">Vertical angles theorem proof: Linear Pair Postulate × 2 → Subtraction Property</text>
    </svg>
  ),
  10:(
    <svg width="100%" viewBox="0 0 280 200" style={{display:'block',borderRadius:8}}>
      <rect width="280" height="200" fill="#f0fdf4"/>
      <text x={140} y={14} textAnchor="middle" fontSize={10} fontWeight={700} fill="#166534" fontFamily="sans-serif">Perimeter, Area & Circumference</text>
      {[['Rectangle','P=2(l+w)','A=l·w','#1d4ed8','#dbeafe','20'],
        ['Triangle','P=a+b+c','A=½bh','#7c3aed','#ede9fe','54'],
        ['Circle','C=2πr=πd','A=πr²','#059669','#d1fae5','88'],
        ['Trapezoid','P=a+b+c+d','A=½(b₁+b₂)h','#b45309','#fef3c7','122']].map(([shape,p,a,tc,bg,y])=>(
        <g key={shape}>
          <rect x={8} y={Number(y)} width={264} height={28} rx={5} fill={bg}/>
          <text x={70} y={Number(y)+17} textAnchor="middle" fontSize={8} fontWeight={800} fill={tc} fontFamily="sans-serif">{shape}</text>
          <text x={170} y={Number(y)+12} textAnchor="middle" fontSize={8} fontWeight={700} fill={tc} fontFamily="monospace">{p}</text>
          <text x={170} y={Number(y)+24} textAnchor="middle" fontSize={8} fontWeight={700} fill={tc} fontFamily="monospace">{a}</text>
        </g>
      ))}
      <rect x={8} y={158} width={264} height={36} rx={5} fill="#fee2e2" stroke="#fca5a5" strokeWidth={1}/>
      <text x={140} y={171} textAnchor="middle" fontSize={8} fontWeight={700} fill="#b91c1c" fontFamily="sans-serif">⚠ Height h is ALWAYS perpendicular to base - never use slant</text>
      <text x={140} y={184} textAnchor="middle" fontSize={7} fill="#b91c1c" fontFamily="sans-serif">Composite figures: add sub-areas (or subtract for cutouts)</text>
    </svg>
  ),
};

const CONFETTI_COLORS=['#2563eb','#f59e0b','#10b981','#7c3aed','#ef4444','#06b6d4'];

export default function PointsLinesPage() {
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
  function handleLessonQuizAnswer(idx){if(lessonQuizSelected!==null||hearts===0)return;setLessonQuizSelected(idx);const q=clq[lessonQuizIdx];const tk=`PL::lesson-${activeLesson}::q${lessonQuizIdx}::reward`;const hk=`PL::lesson-${activeLesson}::q${lessonQuizIdx}::penalty`;if(idx===q.answer){addXP(q.xp||20);setLessonQuizScore(s=>s+1);dispatch({type:ACTIONS.CLAIM_SEQUENTIAL_REWARD,payload:{key:tk,tokens:5}});}else if(!state.profile.rewardClaims?.[hk]){loseHeart();dispatch({type:ACTIONS.CLAIM_SEQUENTIAL_REWARD,payload:{key:hk}});}}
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
        .pl-row:not([data-active="true"]):hover{background:#eff6ff!important}
        .pl-ans:hover{transform:scale(1.01);box-shadow:0 2px 8px rgba(37,99,235,.12)}
        .pl-step:hover{background:#1d4ed8!important}
        .pl-tab:hover{background:rgba(37,99,235,.08)!important}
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
                  <div key={lesson.id} className={locked?'':'pl-row'} onClick={()=>selectLesson(lesson.id)} data-active={cur?'true':undefined}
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
            <div style={{fontSize:'0.82rem',color:'#94a3b8',marginBottom:18}}>Geometry → Points, Lines &amp; Planes → {cl.title}</div>
            <div style={{display:'flex',alignItems:'center',gap:12,marginBottom:32}}>
              <span style={{fontSize:'2rem'}}>📐</span>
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
                    <button key={ex.title} className="pl-tab" onClick={()=>{setActiveExample(idx);setEquationStep(0);}}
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
                        <button className="pl-step" onClick={advanceStep} style={{alignSelf:'flex-start',background:'#2563eb',color:'#fff',border:'none',borderRadius:12,padding:'11px 22px',fontFamily:'Plus Jakarta Sans, sans-serif',fontSize:'0.88rem',fontWeight:700,cursor:'pointer',transition:'background 0.15s'}}>Next Step →</button>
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
                        <button key={opt} className="pl-ans" onClick={()=>handlePracticeAnswer(idx)} style={aB(idx,cp.answer,selectedAnswer)}>{opt}</button>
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
                  <div style={{fontSize:'1.55rem',fontWeight:800,color:'#0f172a',marginBottom:10}}>{activeLesson===11?'Points, Lines & Planes - Final Quiz':`${cl.title} Quiz`}</div>
                  <div style={{color:'#64748b',fontSize:'0.93rem',marginBottom:6}}>{activeLesson===11?'20 questions covering all Points, Lines & Planes topics':`${clq.length} questions on ${cl.title}`}</div>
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
