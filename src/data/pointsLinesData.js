export const LESSONS_LIST = [
  { id: 1,  title: 'Undefined Terms: Point, Line, Plane', xp: 50,  locked: false },
  { id: 2,  title: 'Defined Terms: Segments & Rays',      xp: 60,  locked: false },
  { id: 3,  title: 'Collinear & Coplanar Points',         xp: 60,  locked: false },
  { id: 4,  title: 'Intersections of Lines & Planes',     xp: 70,  locked: false },
  { id: 5,  title: 'Distance on a Number Line',           xp: 70,  locked: false },
  { id: 6,  title: 'Distance in the Coordinate Plane',    xp: 80,  locked: false },
  { id: 7,  title: 'Midpoints & Segment Bisectors',       xp: 80,  locked: false },
  { id: 8,  title: 'Angle Basics',                        xp: 80,  locked: false },
  { id: 9,  title: 'Angle Relationships',                 xp: 90,  locked: false },
  { id: 10, title: 'Perimeter, Area & Circumference',     xp: 90,  locked: false },
  { id: 11, title: 'Final Challenge Quiz',                 xp: 200, locked: false },
];

export const LESSON_EXAMPLES = {
  1: [
    {
      title: 'Understanding Points, Lines and Planes',
      difficulty: 'Basic',
      steps: [
        { label: 'What is a POINT?', content: 'A POINT has no size - no length, no width, no depth.\nIt represents an exact location in space.\nNamed with a single capital letter: A, B, P, Q\n\nVisualized as a dot, but remember the dot itself has size - the actual geometric point does not.\n\nExample: "Point A" is written as just the letter A on a diagram, with a dot to show its location.' },
        { label: 'What is a LINE?', content: 'A LINE extends in one dimension - infinitely in both directions.\nIt has no thickness - only length, and that length is infinite.\n\nNaming a line:\n  • Two points on it: line AB, written ↔AB (arrows both ends)\n  • A single lowercase letter: line m\n\nA line contains infinitely many points.\nThrough any two distinct points, there is EXACTLY ONE line.' },
        { label: 'What is a PLANE?', content: 'A PLANE extends in two dimensions - infinitely in all directions within its flat surface.\nIt has no thickness.\n\nNaming a plane:\n  • A capital script letter: plane M\n  • Three non-collinear points: plane ABC\n\nA plane contains infinitely many lines and points.\nThrough any three non-collinear points, there is EXACTLY ONE plane.' },
        { label: 'Why are they "undefined"?', content: 'Point, line, and plane are called UNDEFINED TERMS because:\n  • They cannot be defined using simpler geometric terms\n  • They are the building blocks - everything else is built from them\n  • We describe them by their properties, not by a formal definition\n\nAll other geometric terms (segment, ray, angle, polygon...) are DEFINED using these three undefined terms.\n\nThis is the foundation of Euclidean geometry - three undefined terms plus postulates build the entire system.' },
      ],
    },
    {
      title: 'Naming and Representing Geometric Figures',
      difficulty: 'Intermediate',
      steps: [
        { label: 'Notation rules for points, lines, planes', content: 'POINT: capital letter  → A, B, C\n\nLINE: two-headed arrow over two letters → ↔AB, or lowercase letter → m\n  ↔AB = ↔BA  (order does not matter for a full line)\n\nPLANE: script capital letter → M, or three non-collinear points → plane ABC\n  Plane ABC = Plane ACB = Plane BCA (order of 3 points does not matter)' },
        { label: 'Drawing and labelling diagrams', content: 'When drawing geometric figures:\n\n  Point → small solid dot with label next to it\n  Line → straight line through the diagram with arrows on BOTH ends\n  Plane → a parallelogram shape (like a tilted rectangle) with a label in one corner\n\nIn diagrams, lines that appear to intersect DO intersect.\nLines that are drawn on different planes (with a break in one line) do NOT intersect.' },
        { label: 'Reading a complex diagram', content: 'A typical geometry diagram may show:\n  • Plane M containing points A, B, C, D\n  • Line AB lying in plane M\n  • Point P above plane M (not in the plane)\n  • Line CP passing through the plane\n\nIdentify from the diagram:\n  Points IN plane M: A, B, C, D\n  Points NOT in plane M: P\n  Lines IN plane M: ↔AB, ↔CD\n  Lines intersecting the plane: ↔CP' },
        { label: 'True vs false diagram statements', content: 'From a diagram, determine TRUE or FALSE:\n\n"Line AB and line CD are in the same plane." → Check if both lines lie in the same flat surface.\n\n"Point P is on line m." → Check if the point lies on the drawn line.\n\n"Plane M and Plane N intersect." → They intersect if they share a common line.\n\nRule: only state what the diagram EXPLICITLY shows. Do not assume parallel, perpendicular, or equal unless marked.' },
      ],
    },
    {
      title: 'Postulates about Points, Lines and Planes',
      difficulty: 'Advanced',
      steps: [
        { label: 'Postulate 1: Two points determine a line', content: 'POSTULATE 1: Through any two distinct points, there is EXACTLY ONE line.\n\nThis means:\n  • You cannot draw two different lines through the same two points\n  • Knowing two points completely determines the line\n\nApplication: "Line AB" is unambiguous because exactly one line passes through A and B.\n\nIf two lines intersect, they share exactly ONE point (their intersection).' },
        { label: 'Postulate 2: Three points determine a plane', content: 'POSTULATE 2: Through any three non-collinear points, there is EXACTLY ONE plane.\n\nNon-collinear = not all on the same line.\n\nWhy non-collinear? Three collinear points (all on one line) could lie in infinitely many planes - any plane containing that line works.\n\nThree non-collinear points: unique plane\nThree collinear points: infinitely many planes\n\nApplication: a three-legged stool never wobbles (three points determine a plane). A four-legged table can wobble if the four legs are not coplanar.' },
        { label: 'Postulate 3: Line and point determine a plane', content: 'POSTULATE 3: A line and a point not on the line determine exactly one plane.\n\nGiven: line m and point P not on m → exactly one plane contains both.\n\nPOSTULATE 4: If two lines intersect, their intersection is a point, and there is exactly one plane containing both lines.\n\nThese postulates establish the rigid relationships between the undefined terms. All of geometry is built by applying these rules consistently.' },
        { label: 'Flat plane postulate and applications', content: 'POSTULATE 5 (Flat Plane): If two points lie in a plane, then the line through those points lies entirely in the plane.\n\nThis explains why a flat surface like a table is called a plane - any line connecting two points on the table stays on the table.\n\nApplication: In a proof, if A and B are in plane M, then ↔AB lies in plane M. This is a postulate - no proof needed, just cite it.\n\nSummary of all 5 postulates:\n  1. 2 points → 1 line\n  2. 3 non-collinear points → 1 plane\n  3. Line + point (not on it) → 1 plane\n  4. 2 intersecting lines → 1 plane\n  5. 2 points in a plane → line in the plane' },
      ],
    },
  ],

  2: [
    {
      title: 'Line Segments',
      difficulty: 'Basic',
      steps: [
        { label: 'Definition of a segment', content: 'A LINE SEGMENT (or just segment) consists of two endpoints and all points between them.\n\nSegment AB: written as AB with a bar on top: ‾AB\nEndpoints: A and B\nLength: AB (no bar - just the letters mean the length)\n\nAB = BA  (same segment, different names)\n|AB| = length = a non-negative real number\n\nDifference from a line:\n  Line: extends infinitely in both directions\n  Segment: finite - has a definite beginning and end' },
        { label: 'Definition of a ray', content: 'A RAY has one endpoint and extends infinitely in one direction.\n\nRay AB: written as →AB (arrow over both letters, pointing right)\n  • Starts at A (the endpoint)\n  • Passes through B\n  • Continues forever in that direction\n\nNAMING RULE: The ENDPOINT is ALWAYS written FIRST.\n→AB ≠ →BA  (these are OPPOSITE rays - they point in opposite directions!)' },
        { label: 'Opposite rays', content: 'OPPOSITE RAYS: two rays with the same endpoint that point in exactly opposite directions, forming a line.\n\nIf B is between A and C:\n  →BA and →BC are opposite rays - they form line AC\n\nKey: opposite rays share an endpoint AND together form a straight line.\n\n→AB and →AC are NOT necessarily opposite rays unless A is between B and C.' },
        { label: 'The Segment Addition Postulate', content: 'SEGMENT ADDITION POSTULATE:\nIf B is between A and C, then AB + BC = AC.\n\nConversely: if AB + BC = AC, then B is between A and C.\n\nExample:\nA --- B ------- C\nAB = 5, BC = 8\nAC = AB + BC = 5 + 8 = 13\n\nThis postulate is used constantly in geometry proofs whenever you need to relate the lengths of parts of a segment to the whole.' },
      ],
    },
    {
      title: 'Congruent Segments',
      difficulty: 'Intermediate',
      steps: [
        { label: 'Congruence vs equality', content: 'EQUAL (=): used for numbers and measurements\n  AB = 5  means the LENGTH of AB equals 5\n\nCONGRUENT (≅): used for geometric figures\n  ‾AB ≅ ‾CD  means segments AB and CD are congruent (same length)\n\nRelationship: ‾AB ≅ ‾CD  if and only if  AB = CD\n\nThe congruence symbol ≅ refers to the segment (the figure).\nThe equals sign = refers to the measurement (the number).\n\nOn diagrams: tick marks indicate congruent segments. One tick = one group; two ticks = another group.' },
        { label: 'Using Segment Addition to find lengths', content: 'Example: M is between X and Y. XM = 3x + 1, MY = 2x + 4, XY = 25. Find x.\n\nSegment Addition: XM + MY = XY\n(3x+1) + (2x+4) = 25\n5x + 5 = 25\n5x = 20\nx = 4\n\nXM = 3(4)+1 = 13\nMY = 2(4)+4 = 12\nCheck: 13+12 = 25 ✓' },
        { label: 'Properties of segment congruence', content: 'Congruence of segments is an equivalence relation:\n\nREFLEXIVE: ‾AB ≅ ‾AB (a segment is congruent to itself)\nSYMMETRIC: If ‾AB ≅ ‾CD, then ‾CD ≅ ‾AB\nTRANSITIVE: If ‾AB ≅ ‾CD and ‾CD ≅ ‾EF, then ‾AB ≅ ‾EF\n\nThese three properties are used frequently as reasons in proofs:\n  "Reflexive Property of Congruence"\n  "Symmetric Property of Congruence"\n  "Transitive Property of Congruence"' },
        { label: 'Between - formal definition', content: 'Point B is BETWEEN points A and C if:\n  1. A, B, and C are collinear (all on the same line)\n  2. AB + BC = AC\n\nBetweenness requires collinearity.\nA point cannot be between two other points if they are not on the same line.\n\nExample: If A=(1,0), B=(3,0), C=(7,0), then B is between A and C because they are collinear and 2+4=6. ✓\n\nIf the three points were not collinear, "between" would be undefined.' },
      ],
    },
    {
      title: 'Rays, Angles and Naming Practice',
      difficulty: 'Advanced',
      steps: [
        { label: 'Distinguishing segments, rays and lines', content: 'Compare: ‾AB, →AB, ↔AB\n\n‾AB: starts at A, ends at B. Length = AB. Two endpoints.\n→AB: starts at A, passes through B, goes forever. One endpoint (A).\n↔AB: passes through A and B, goes forever in both directions. No endpoints.\n\nGraphically:\n  •--•  segment (two solid dots)\n  •--→  ray (solid dot, then arrow)\n  ←--→  line (arrows both ends)' },
        { label: 'Complex naming situations', content: 'In a diagram with points A, B, C on a line (in that order):\n\n→AB: starts A, goes through B toward C, continues\n→BA: starts B, goes away from A (opposite direction from →AB)\n→AC: starts A, goes through B, through C, continues (same as →AB - B is on the ray)\n→CA: starts C, goes toward B, toward A, continues\n\n→AB and →AC: SAME ray (A is the endpoint, both go in the same direction)\n→AB and →BA: OPPOSITE rays (form line, endpoint different)' },
        { label: 'Naming figures from descriptions', content: 'Name each figure described:\n\n"All points on line m between P and Q" → Segment PQ (‾PQ)\n\n"Starting at X, going through Y and continuing forever" → Ray XY (→XY)\n\n"The set of all points equidistant from two given planes" → A plane parallel to both\n\n"Two rays sharing endpoint V" → An angle at vertex V (covered in Lesson 8)' },
        { label: 'Segment Betweenness problems', content: 'A, B, C, D are collinear in that order. AB=7, BC=5, CD=9.\n\nFind: AC = AB+BC = 12\nFind: BD = BC+CD = 14\nFind: AD = AB+BC+CD = 21\nFind: the midpoint of AD (14th point if A=0): midpoint = 21/2 = 10.5 → between B and C.\nVerify: A(0) B(7) C(12) D(21) → midpoint = 10.5, between 7 and 12 ✓' },
      ],
    },
  ],

  3: [
    {
      title: 'Collinear Points',
      difficulty: 'Basic',
      steps: [
        { label: 'Definition of collinear', content: 'COLLINEAR: points that lie on the same line.\nNON-COLLINEAR: points that do NOT all lie on the same line.\n\nTwo points are ALWAYS collinear - you can always draw a line through any two points.\nThree or more points may or may not be collinear.\n\nExample:\nPoints A(1,1), B(2,2), C(3,3) - all on y=x - COLLINEAR\nPoints A(1,1), B(2,2), C(4,3) - not all on one line - NON-COLLINEAR' },
        { label: 'Testing collinearity algebraically', content: 'Method 1: slope test\nIf slope AB = slope BC, then A, B, C are collinear.\n\nTest: A(0,0), B(2,3), C(4,6)\nSlope AB = (3−0)/(2−0) = 3/2\nSlope BC = (6−3)/(4−2) = 3/2\nSlopes equal → COLLINEAR ✓\n\nMethod 2: area test\nIf the area of triangle ABC = 0, the points are collinear.\nArea = ½|x_A(y_B−y_C)+x_B(y_C−y_A)+x_C(y_A−y_B)|' },
        { label: 'Definition of coplanar', content: 'COPLANAR: points (or lines) that lie in the same plane.\nNON-COPLANAR: points that do NOT all lie in one plane.\n\nKey facts:\n  Any 2 points are always coplanar (infinitely many planes contain them)\n  Any 3 points are always coplanar (one plane contains them)\n  4 or more points may or may not be coplanar\n\nExample: the four legs of a chair must be coplanar for it to sit flat - if one leg is out of the plane of the other three, the chair wobbles.' },
        { label: 'Skew lines', content: 'SKEW LINES: two lines that are not parallel AND do not intersect AND are not in the same plane.\n\nSkew lines exist only in 3D space.\nIn 2D (one plane), two lines must be parallel or intersecting - never skew.\n\nExample: the top edge of a box and the front bottom edge are skew - they are not parallel, do not intersect, and are not in the same plane.\n\nParallel lines: same plane, same direction, no intersection\nIntersecting lines: same plane, different directions, one intersection point\nSkew lines: different planes, no intersection' },
      ],
    },
    {
      title: 'Coplanar and Non-Coplanar Figures',
      difficulty: 'Intermediate',
      steps: [
        { label: 'Identifying coplanar sets', content: 'In a rectangular box with vertices A,B,C,D (bottom) and E,F,G,H (top):\n\nCoplanar sets:\n  {A,B,C,D} - the bottom face\n  {E,F,G,H} - the top face\n  {A,B,F,E} - a side face\n  {A,C,G,E} - a diagonal cross-section\n\nNon-coplanar sets:\n  {A,B,C,G} - no single plane contains all four\n  {A,C,F,H} - a twisted set, no single plane' },
        { label: 'Coplanar lines', content: 'Two lines are coplanar if they lie in the same plane.\n\nParallel lines: always coplanar (one plane contains both)\nIntersecting lines: always coplanar (they determine a unique plane)\nSkew lines: NEVER coplanar (by definition)\n\nTesting: if two lines intersect or are parallel → coplanar.\nIf neither → check if they are skew (not coplanar).' },
        { label: 'Using diagrams to identify collinear/coplanar', content: 'From a 3D diagram of two planes intersecting along line l:\n\n  Points on line l: A, B, C - collinear, coplanar in BOTH planes\n  Points in plane 1 only: P, Q - coplanar with A, B in plane 1\n  Points in plane 2 only: R, S - coplanar with A, B in plane 2\n  P (plane 1) and R (plane 2): may or may not be coplanar with each other' },
        { label: 'Collinear vs coplanar - key distinctions', content: 'COLLINEAR requires all points on ONE LINE.\nCOPLANAR requires all points in ONE PLANE.\n\nAll collinear points are coplanar (a line lies in many planes).\nNot all coplanar points are collinear (a plane contains non-collinear points).\n\nMemory trick:\n  COL-linear → same LINE (COL like column)\n  CO-PLANAR → same PLANE\n\nHierarchy: collinear (most restrictive) ⊂ coplanar ⊂ in space' },
      ],
    },
    {
      title: 'Real-World Connections',
      difficulty: 'Advanced',
      steps: [
        { label: 'Architecture and planes', content: 'Walls, floors, and ceilings are planes.\nThe floor and ceiling of a room are parallel planes.\nA wall intersects the floor in a line (the baseboard).\n\nTwo walls intersect in a vertical line (the corner).\nThree walls and a ceiling meet at a single point (the corner of a room).\n\nThree non-collinear points determine the floor plane - this is why a triangle is the most rigid shape (three points uniquely fix a plane).' },
        { label: 'GPS and collinearity', content: 'GPS (Global Positioning System) uses triangulation:\nThree satellites determine your position in space.\n\nIf three satellites were collinear (on the same line), they could not triangulate a unique position - a line does not determine a point in 3D space.\n\nNon-collinear satellites → unique triangulation → your location.\nThis is a real-world application of the postulate: three non-collinear points determine a unique plane.' },
        { label: 'Skew lines in engineering', content: 'Highway overpasses are a classic skew line example:\n  • The overpass road and the road below cross each other\n  • They appear to intersect on a map (2D projection)\n  • In 3D, they are at different heights - they are skew\n\nAirplane flight paths in 3D airspace are often skew.\nPipelines in a factory often run in skew directions.\n\nSkew lines only exist in 3D - this is why 3D geometry is richer than 2D.' },
        { label: 'Formal proof using collinear/coplanar', content: 'Given: Points A, B, C are collinear. Point D is not on line AB. Prove: A, B, C, D are coplanar.\n\nProof:\nSince A, B, C are collinear, line AB contains all three.\nD is not on line AB (given).\nLine AB and point D determine a unique plane (Postulate 3).\nA, B, C are all on line AB, which lies in this plane (Flat Plane Postulate).\nTherefore A, B, C, and D are all in the same plane - coplanar. ✓' },
      ],
    },
  ],

  4: [
    {
      title: 'Lines Intersecting Lines',
      difficulty: 'Basic',
      steps: [
        { label: 'Intersection postulates', content: 'POSTULATE: If two lines intersect, then their intersection is exactly one point.\n\nTwo distinct lines can:\n  1. INTERSECT: share exactly one point\n  2. Be PARALLEL: no points in common (and lie in same plane)\n  3. Be SKEW: no points in common (different planes)\n\nIn a single plane, two lines are either parallel or intersecting - never skew.\nSkew requires 3D space.' },
        { label: 'Naming the intersection', content: 'When two lines intersect, the intersection is a POINT.\n\nLine m intersects line n at point P.\n  → Write: m ∩ n = {P}  or  m ∩ n = P\n\nExample: If line AB and line CD intersect at point M:\n  → ↔AB ∩ ↔CD = M\n\nThree or more lines that all pass through the same point are called CONCURRENT lines.' },
        { label: 'Planes intersecting planes', content: 'POSTULATE: If two planes intersect, then their intersection is exactly one LINE.\n\nTwo distinct planes can:\n  1. INTERSECT: share exactly one line\n  2. Be PARALLEL: no points in common\n\nExample: the floor and a wall of a room - they intersect in the baseboard line.\nA door opening creates a second plane (the door) intersecting the floor in a new line.\n\nWrite: Plane M ∩ Plane N = line ℓ' },
        { label: 'Line intersecting a plane', content: 'A line and a plane can:\n  1. INTERSECT at exactly one point (line pierces the plane)\n  2. Be PARALLEL: no intersection (line is outside the plane)\n  3. Lie IN the plane: infinitely many points in common\n\nExample: a flagpole in the ground - the pole (line) intersects the ground (plane) at one point.\n\nWhen a line intersects a plane at point P, we say the line is NOT in the plane and P is the foot of the line in the plane.' },
      ],
    },
    {
      title: 'Working with Intersections',
      difficulty: 'Intermediate',
      steps: [
        { label: 'Drawing intersections accurately', content: 'To draw two intersecting planes:\n  1. Draw the first plane as a parallelogram.\n  2. Draw the second plane as another parallelogram at an angle.\n  3. The intersection is a LINE - draw it where both planes share points.\n  4. Show the "hidden" edges as dashed lines.\n\nThe line of intersection must lie in BOTH planes simultaneously.\nIf plane M has points A, B and plane N has points A, B, then AB is the intersection line.' },
        { label: 'Identifying intersections in 3D figures', content: 'In a rectangular prism (box), identify:\n\nIntersecting edges: any two edges that share a vertex (point)\nParallel edges: edges on opposite sides that never meet\nSkew edges: edges that are not parallel and do not intersect\n\nSpecifically:\n  Top edge AB ∥ Bottom edge DC (parallel)\n  Top edge AB and front-bottom edge DC on front face: intersect at a vertex\n  Top edge AB and back-bottom edge EF: SKEW (different planes, no intersection)' },
        { label: 'Intersection notation and set language', content: 'Intersection uses the symbol ∩ (from set theory).\n\nLine m ∩ line n = point P\nPlane A ∩ Plane B = line ℓ\nLine m ∩ Plane A = point P  (when line pierces plane)\nLine m ∩ Plane A = m  (when line lies in plane)\nLine m ∩ Plane A = ∅  (when line is parallel to plane)\n\n∅ means empty set (no intersection).\n\nThese set notations make precise, unambiguous statements about geometric relationships.' },
        { label: 'Proof involving intersections', content: 'Given: Plane M and Plane N intersect. Line ℓ is the intersection. Point P is on ℓ. Prove: P is in both Plane M and Plane N.\n\nProof:\nPlane M ∩ Plane N = ℓ (given that planes M and N intersect along ℓ)\nBy definition of intersection: every point of ℓ is in both M and N.\nP is on ℓ (given).\nTherefore P is in Plane M AND P is in Plane N. ✓\n\nThis proof uses the definition of intersection directly.' },
      ],
    },
    {
      title: 'Complex 3D Intersection Problems',
      difficulty: 'Advanced',
      steps: [
        { label: 'Multiple plane intersections', content: 'Three planes can intersect in several configurations:\n\n1. All three share ONE line → "sheaf" of planes along one axis\n2. Each pair intersects in a different line → three parallel lines, or triangle-forming lines\n3. All three intersect at ONE point → most common in 3D problems\n4. One plane parallel to another, third intersects both → two parallel intersection lines\n5. All three parallel → no intersections\n\nIn a room: floor (M), wall (N), ceiling (P):\n  M∩N = baseboard line\n  N∩P = top wall line\n  M∩P = ∅ (floor and ceiling are parallel)' },
        { label: 'Determine the intersection', content: 'Given: Plane P contains points A(0,0,0), B(1,0,0), C(0,1,0).\nGiven: Plane Q contains points A(0,0,0), D(0,0,1), E(1,0,1).\n\nBoth planes contain A(0,0,0).\nBoth planes contain points with y=0 (the x-z plane).\n\nActually: P is the z=0 plane (xy-plane). Q is the y=0 plane (xz-plane).\nIntersection: x-axis (y=0 and z=0 simultaneously).\n\nP ∩ Q = x-axis.' },
        { label: 'Concurrent lines and their properties', content: 'CONCURRENT LINES: three or more lines that all pass through the same point.\nThe common point is called the POINT OF CONCURRENCY.\n\nIn triangles, several sets of lines are concurrent:\n  Medians → Centroid (center of mass)\n  Angle bisectors → Incenter (center of inscribed circle)\n  Perpendicular bisectors → Circumcenter (center of circumscribed circle)\n  Altitudes → Orthocenter\n\nThese concurrency theorems are proved later in the course using more advanced techniques.' },
        { label: 'Practical intersection problems', content: 'A table top (plane) and a wall (plane) are perpendicular and their intersection is the line where the table meets the wall.\n\nA book (plane) lying flat and the wall (plane) behind it are perpendicular. Their intersection: the line at the back edge of the table.\n\nFour walls of a room: walls intersect in 4 vertical lines (the corners). Floor intersects each wall in a horizontal line (4 baseboards).\n\nCount: a box has 12 edges (intersection lines), 8 vertices (intersection points), 6 faces (planes). Each pair of adjacent faces intersects in one edge.' },
      ],
    },
  ],

  5: [
    {
      title: 'Distance on a Number Line',
      difficulty: 'Basic',
      steps: [
        { label: 'The Ruler Postulate', content: 'RULER POSTULATE: Every point on a line can be paired with a real number (its coordinate). The distance between two points is the ABSOLUTE VALUE of the difference of their coordinates.\n\nIf A has coordinate a and B has coordinate b:\n  AB = |a − b| = |b − a|\n\nThe absolute value ensures distance is always non-negative.\n\nExample: A is at −3, B is at 5.\nAB = |−3 − 5| = |−8| = 8\nOR: AB = |5 − (−3)| = |8| = 8 ✓' },
        { label: 'Finding distance on a number line', content: 'Number line: ← −4  −2   0   2   4   6 →\n               P        Q       R\nP = −4, Q = 1, R = 5\n\nPQ = |−4 − 1| = |−5| = 5\nQR = |1 − 5| = |−4| = 4\nPR = |−4 − 5| = |−9| = 9\n\nVerify: PQ + QR = PR?\n5 + 4 = 9 ✓  (Q is between P and R)' },
        { label: 'Using the Segment Addition Postulate with coordinates', content: 'Given: A = −2, B = x, C = 7 on a number line. AB = 5. Find B.\n\nAB = |−2 − x| = 5\nCase 1: −2 − x = 5  → x = −7\nCase 2: −2 − x = −5 → x = 3\n\nBoth values are valid algebraically.\nBut if B is BETWEEN A and C, then −2 < B < 7:\n  B = 3 satisfies −2 < 3 < 7 ✓\n  B = −7 does not satisfy (−7 < −2, not between) ✗\n\nAnswer: B = 3 (between A and C)' },
        { label: 'Betweenness on the number line', content: 'Point B is between A and C on a number line when:\n  min(A,C) < B < max(A,C)\n\nAnd also: AB + BC = AC (Segment Addition)\n\nExample: A=−3, B=2, C=8\n  −3 < 2 < 8 ✓ (2 is between −3 and 8)\n  AB = |−3−2| = 5\n  BC = |2−8| = 6\n  AC = |−3−8| = 11\n  AB + BC = 11 = AC ✓' },
      ],
    },
    {
      title: 'Distance with Algebraic Expressions',
      difficulty: 'Intermediate',
      steps: [
        { label: 'Setting up distance equations', content: 'A, B, C are on a number line. B is between A and C.\nAB = 2x+1, BC = x+3, AC = 4x−2.\n\nSegment Addition: AB + BC = AC\n(2x+1) + (x+3) = 4x−2\n3x + 4 = 4x − 2\n6 = x\n\nAB = 2(6)+1 = 13\nBC = 6+3 = 9\nAC = 4(6)−2 = 22\nCheck: 13+9 = 22 ✓' },
        { label: 'Finding a point at a given distance', content: 'Point A = 4 on a number line. Find point B such that AB = 7.\n\nB − 4 = ±7\nB = 4+7 = 11  OR  B = 4−7 = −3\n\nBoth points B=11 and B=−3 are exactly 7 units from A=4.\n\nVerify: |4−11| = 7 ✓ and |4−(−3)| = 7 ✓\n\nKey: when finding a point at a given distance, there are always TWO possible positions (unless the point is at an endpoint of a bounded segment).' },
        { label: 'Comparing distances', content: 'On a number line: P=−5, Q=−1, R=4, S=9\n\nCompare PQ and RS:\nPQ = |−5−(−1)| = |−4| = 4\nRS = |4−9| = |−5| = 5\nPQ < RS\n\nCompare QR and PS:\nQR = |−1−4| = 5\nPS = |−5−9| = 14\nQR < PS\n\nIs Q between P and R? −5<−1<4 ✓ and PQ+QR=4+5=9=PR ✓' },
        { label: 'Real-world distance application', content: 'A city map has streets on a number line.\nJane\'s house: position 3\nSchool: position 10\nLibrary: position −2\n\nDistance, Jane→School = |3−10| = 7 blocks\nDistance, Jane→Library = |3−(−2)| = 5 blocks\nDistance, School→Library = |10−(−2)| = 12 blocks\n\nIs Jane between School and Library? −2<3<10 ✓\nVerify: JL + JS = 5+7 = 12 = LS ✓ (Jane is between Library and School on the number line)' },
      ],
    },
    {
      title: 'Distance in Context',
      difficulty: 'Advanced',
      steps: [
        { label: 'Multistep distance problems', content: 'A, B, C, D are collinear in order. AB = 3x, BC = x+5, CD = 2x−1, AD = 30.\n\nAD = AB+BC+CD\n30 = 3x+(x+5)+(2x−1)\n30 = 6x+4\n26 = 6x\nx = 13/3\n\nAB = 13, BC = 13/3+5 = 28/3, CD = 26/3−1 = 23/3\nCheck: 13+28/3+23/3 = 13+51/3 = 13+17 = 30 ✓' },
        { label: 'Using the Ruler Postulate in proofs', content: 'Prove: If AB = BC and B is between A and C, then B is the midpoint of AC.\n\nStatement               | Reason\nAB = BC                 | Given\nB between A and C       | Given\nAB + BC = AC            | Segment Addition Postulate\nAB + AB = AC            | Substitution (BC=AB)\n2·AB = AC              | Simplify\nAB = AC/2 = BC          | Division\nB divides AC into = parts| Definition of Midpoint\n∴ B is midpoint of AC   | ✓' },
        { label: 'Distance and number line proofs', content: 'Given: M is between J and K. JM = MK. Prove: JM = ½ JK.\n\nJM + MK = JK (Segment Addition Postulate)\nJM + JM = JK (Substitution: MK=JM)\n2·JM = JK (Combine)\nJM = ½ JK (Division Property) ✓\n\nThis is the fundamental proof that the midpoint divides a segment in half.' },
        { label: 'Inequality and distance', content: 'Triangle Inequality: the sum of any two sides of a triangle must exceed the third side.\nFor points A, B, C (not collinear): AC < AB + BC.\n\nThis extends the idea of distance - equality (AB+BC=AC) holds only when B is between A and C (collinear). For a triangle (non-collinear), strict inequality holds.\n\nTest if A(0,0), B(3,4), C(5,0) form a triangle:\nAB=5, BC=√(4+16)=√20≈4.47, AC=5\nAB+BC≈9.47>5=AC ✓\nAB+AC=10>4.47=BC ✓\nBC+AC≈9.47>5=AB ✓ → valid triangle' },
      ],
    },
  ],

  6: [
    {
      title: 'Distance Formula in the Coordinate Plane',
      difficulty: 'Basic',
      steps: [
        { label: 'Deriving the distance formula', content: 'The distance between A(x₁,y₁) and B(x₂,y₂):\n\nStep 1: Find the horizontal distance: |x₂−x₁|\nStep 2: Find the vertical distance: |y₂−y₁|\nStep 3: These form legs of a right triangle. Hypotenuse = distance AB.\nStep 4: Pythagorean theorem: AB² = (x₂−x₁)² + (y₂−y₁)²\nStep 5: AB = √[(x₂−x₁)² + (y₂−y₁)²]\n\nThis is the DISTANCE FORMULA.' },
        { label: 'Apply: distance from A(1,2) to B(5,5)', content: 'AB = √[(5−1)² + (5−2)²]\n   = √[4² + 3²]\n   = √[16 + 9]\n   = √25\n   = 5\n\nNote: 3-4-5 is a Pythagorean triple - the horizontal leg is 4, vertical leg is 3, distance is 5.\n\nAlways check for Pythagorean triples (3-4-5, 5-12-13, 8-15-17) to simplify computation.' },
        { label: 'Apply: distance from P(−2,3) to Q(4,−1)', content: 'PQ = √[(4−(−2))² + (−1−3)²]\n   = √[6² + (−4)²]\n   = √[36 + 16]\n   = √52\n   = √(4·13)\n   = 2√13\n\nExact answer: 2√13\nDecimal: ≈ 7.21' },
        { label: 'Order does not matter', content: 'Distance from A(x₁,y₁) to B(x₂,y₂) equals distance from B to A:\n\n√[(x₁−x₂)² + (y₁−y₂)²] = √[(x₂−x₁)² + (y₂−y₁)²]\n\nBecause (x₁−x₂)² = (x₂−x₁)² - squaring removes the sign.\n\nSo AB = BA always. Distance is symmetric.' },
      ],
    },
    {
      title: 'Applying the Distance Formula',
      difficulty: 'Intermediate',
      steps: [
        { label: 'Classify a triangle using distance', content: 'Triangle with vertices A(0,0), B(4,0), C(2,3).\n\nAB = √[(4−0)²+(0−0)²] = √16 = 4\nBC = √[(2−4)²+(3−0)²] = √(4+9) = √13\nAC = √[(2−0)²+(3−0)²] = √(4+9) = √13\n\nBC = AC → two sides equal → ISOSCELES triangle.\nAB ≠ BC → not equilateral.\nCheck right angle: AB²+BC²=16+13=29 ≠ 16=AC²... Actually check: is AB² = BC²+AC²? 16 = 13+13=26? No. Not right. → Isosceles, non-right.' },
        { label: 'Show points form a specific shape', content: 'Show A(1,1), B(4,1), C(4,4), D(1,4) form a square.\n\nSide lengths:\nAB = |4−1| = 3\nBC = |4−1| = 3\nCD = |1−4| = 3\nDA = |1−4| = 3 ← all equal\n\nDiagonals:\nAC = √[(4−1)²+(4−1)²] = √(9+9) = 3√2\nBD = √[(1−4)²+(4−1)²] = √(9+9) = 3√2 ← equal diagonals\n\nAll sides equal AND equal diagonals → SQUARE ✓' },
        { label: 'Perimeter using distance formula', content: 'Find perimeter of triangle P(−1,2), Q(3,5), R(3,2).\n\nPQ = √[(3−(−1))²+(5−2)²] = √(16+9) = √25 = 5\nQR = √[(3−3)²+(2−5)²] = √(0+9) = 3\nRP = √[(−1−3)²+(2−2)²] = √(16+0) = 4\n\nPerimeter = PQ+QR+RP = 5+3+4 = 12\n\nNote: QR is vertical (x-coords equal), RP is horizontal (y-coords equal). Right angle at R! → 3-4-5 right triangle.' },
        { label: 'Distance from a point to a line', content: 'Distance from point P(3,4) to the x-axis:\nThe x-axis is y=0. The closest point on the x-axis to P(3,4) is (3,0).\nDistance = |4−0| = 4 (the y-coordinate).\n\nDistance from P(3,4) to the y-axis:\nClosest point on y-axis: (0,4).\nDistance = |3−0| = 3 (the x-coordinate).\n\nFor a general line, use the point-to-line distance formula (covered in advanced geometry):\nd = |Ax₀+By₀+C| / √(A²+B²)  for line Ax+By+C=0.' },
      ],
    },
    {
      title: 'Coordinate Geometry Proofs',
      difficulty: 'Advanced',
      steps: [
        { label: 'Prove the distance formula holds', content: 'Place right triangle with legs on axes: A(0,0), B(a,0), C(a,b).\n\nBC = |b−0| = b (vertical leg)\nAB = |a−0| = a (horizontal leg)\nAC = hypotenuse\n\nBy Pythagorean theorem: AC² = a²+b²\nAC = √(a²+b²)\n\nGeneral: shift to A(x₁,y₁), B(x₂,y₂):\nHorizontal leg = |x₂−x₁|, vertical leg = |y₂−y₁|\nAB = √[(x₂−x₁)²+(y₂−y₁)²]  ✓ This IS the distance formula.' },
        { label: 'Prove two segments are congruent using coordinates', content: 'Given: A(1,3), B(4,7), C(−2,0), D(1,4).\nProve: AB ≅ CD.\n\nAB = √[(4−1)²+(7−3)²] = √(9+16) = √25 = 5\nCD = √[(1−(−2))²+(4−0)²] = √(9+16) = √25 = 5\n\nAB = CD = 5, so ‾AB ≅ ‾CD by definition of congruent segments. ✓' },
        { label: 'Determine if a quadrilateral is a rectangle', content: 'Vertices: A(0,0), B(4,0), C(4,3), D(0,3).\n\n1. Show all sides:\nAB=4, BC=3, CD=4, DA=3. Opposite sides equal → parallelogram candidate.\n\n2. Show diagonals equal:\nAC=√(16+9)=5, BD=√(16+9)=5 ← equal\n\n3. In a parallelogram, equal diagonals → rectangle.\nOR: show perpendicular sides: slope AB=0, slope BC=undefined (vertical) → right angle at B. ✓\n\nConclusion: ABCD is a rectangle.' },
        { label: 'Circumradius and distance', content: 'Find the circumradius of triangle A(0,0), B(4,0), C(0,3).\n\nCircumcenter is equidistant from all three vertices.\nLet circumcenter = (h,k):\nh²+k² = (h−4)²+k² → h=2\nh²+k² = h²+(k−3)² → k=3/2\n\nCircumcenter = (2, 3/2)\n\nR = distance to A: √(4+9/4) = √(25/4) = 5/2\n\nVerify: to B: √(4+9/4) = 5/2 ✓  to C: √(4+9/4) = 5/2 ✓\nCircumradius = 5/2 = 2.5' },
      ],
    },
  ],

  7: [
    {
      title: 'Midpoints',
      difficulty: 'Basic',
      steps: [
        { label: 'Definition of midpoint', content: 'The MIDPOINT of a segment is the point that divides the segment into two congruent (equal-length) parts.\n\nM is the midpoint of ‾AB if:\n  • M is between A and B\n  • AM = MB\n\nThe midpoint is UNIQUE - every segment has exactly one midpoint.\n\nMidpoint bisects the segment: to BISECT means to cut into two equal parts.\n\nOn a number line: if A=a and B=b, the midpoint M = (a+b)/2 (the average of the coordinates).' },
        { label: 'Midpoint on a number line', content: 'Find the midpoint of A(−4) and B(10):\nM = (−4+10)/2 = 6/2 = 3\n\nVerify: AM = |−4−3| = 7, MB = |3−10| = 7 ✓\n\nFind the midpoint of P(−7) and Q(3):\nM = (−7+3)/2 = −4/2 = −2\n\nVerify: PM = |−7−(−2)| = 5, MQ = |−2−3| = 5 ✓' },
        { label: 'Midpoint Formula in the coordinate plane', content: 'MIDPOINT FORMULA: The midpoint of ‾AB with A(x₁,y₁) and B(x₂,y₂) is:\n\nM = ((x₁+x₂)/2, (y₁+y₂)/2)\n\nJust average the x-coordinates and average the y-coordinates.\n\nExample: A(2,−3) and B(8,7).\nM = ((2+8)/2, (−3+7)/2) = (10/2, 4/2) = (5, 2)\n\nVerify: AM = √[(5−2)²+(2−(−3))²] = √(9+25) = √34\nMB = √[(8−5)²+(7−2)²] = √(9+25) = √34 ✓' },
        { label: 'Finding an endpoint from the midpoint', content: 'Given: M(3,5) is the midpoint of ‾AB. A = (1,2). Find B.\n\nMidpoint formula: M = ((x_A+x_B)/2, (y_A+y_B)/2)\n\nx-coordinate: 3 = (1+x_B)/2 → 6 = 1+x_B → x_B = 5\ny-coordinate: 5 = (2+y_B)/2 → 10 = 2+y_B → y_B = 8\n\nB = (5,8)\n\nVerify: M = ((1+5)/2, (2+8)/2) = (3,5) ✓' },
      ],
    },
    {
      title: 'Segment Bisectors',
      difficulty: 'Intermediate',
      steps: [
        { label: 'Segment bisectors', content: 'A SEGMENT BISECTOR is any line, segment, ray, or plane that passes through the midpoint of a segment.\n\nProperties:\n  • The bisector passes through the midpoint M\n  • AM = MB (by definition of midpoint)\n  • Infinitely many bisectors exist for any segment (any line through M)\n\nPERPENDICULAR BISECTOR: a bisector that is also perpendicular (forms 90° angles) to the segment.\n  • Exactly one perpendicular bisector exists for any segment\n  • Every point on the perpendicular bisector is equidistant from A and B' },
        { label: 'Finding the perpendicular bisector', content: 'Find the perpendicular bisector of ‾AB where A(2,1) and B(6,5).\n\nStep 1: Find midpoint M = ((2+6)/2, (1+5)/2) = (4,3)\n\nStep 2: Find slope of AB: m = (5−1)/(6−2) = 4/4 = 1\n\nStep 3: Perpendicular slope = −1/m = −1\n\nStep 4: Line through M(4,3) with slope −1:\ny−3 = −1(x−4)\ny = −x+7\n\nThe perpendicular bisector of AB is y = −x+7.' },
        { label: 'Using the midpoint in proofs', content: 'Given: M is the midpoint of ‾AB and ‾CD. Prove: AC ∥ BD.\n[A, C, M are positioned with M as midpoint of both segments]\n\nActually: A classic midpoint proof:\nGiven: M midpoint of AB. Prove: AM = ½AB.\n\nStatement      | Reason\nM midpoint of AB| Given\nAM = MB        | Definition of Midpoint\nAM+MB = AB    | Segment Addition Postulate\nAM+AM = AB    | Substitution (MB=AM)\n2·AM = AB     | Simplify\nAM = ½·AB    | Division Property ✓' },
        { label: 'Midpoint Theorem', content: 'MIDPOINT THEOREM: If M is the midpoint of ‾AB, then AM = ½AB and MB = ½AB.\n\nThis theorem is used to:\n  • Write expressions for half of a segment\n  • Show two segment measures are equal\n  • Set up equations when one quantity is known\n\nExample: ‾AB has midpoint M. If AB = 18, then AM = 9 and MB = 9.\nIf AM = 3x+1 and MB = 5x−7, find AB.\n  3x+1 = 5x−7\n  8 = 2x\n  x = 4\n  AM = 13, MB = 13\n  AB = AM+MB = 26' },
      ],
    },
    {
      title: 'Midpoint Proofs and Applications',
      difficulty: 'Advanced',
      steps: [
        { label: 'Prove midpoints with coordinates', content: 'Prove: The midpoint of the hypotenuse of a right triangle is equidistant from all three vertices.\n\nSetup: Right triangle A(0,0), B(2a,0), C(0,2b). Midpoint of hypotenuse BC:\nM_BC = ((2a+0)/2, (0+2b)/2) = (a,b)\n\nDistances:\nM to A: √(a²+b²)\nM to B: √((a−2a)²+(b−0)²) = √(a²+b²)\nM to C: √((a−0)²+(b−2b)²) = √(a²+b²)\n\nAll equal → equidistant ✓' },
        { label: 'Midsegment of a triangle', content: 'MIDSEGMENT: connects the midpoints of two sides of a triangle.\n\nTriangle A(0,0), B(4,0), C(2,6).\nMidpoint of AB: M₁ = (2,0)\nMidpoint of BC: M₂ = (3,3)\n\nLength of midsegment M₁M₂ = √[(3−2)²+(3−0)²] = √(1+9) = √10\nLength of AC = √[(2−0)²+(6−0)²] = √(4+36) = √40 = 2√10\n\nMidsegment = ½·AC ✓  (Midsegment Theorem - proved here for this triangle)' },
        { label: 'Complex midpoint problems', content: 'ABCD is a parallelogram with A(1,1), B(5,1), C(6,4), D(2,4).\nShow that the diagonals bisect each other.\n\nMidpoint of AC: ((1+6)/2, (1+4)/2) = (3.5, 2.5)\nMidpoint of BD: ((5+2)/2, (1+4)/2) = (3.5, 2.5)\n\nBoth diagonals have the same midpoint → they bisect each other ✓\n\nThis proves ABCD is a parallelogram (or confirms it, since we were given that).' },
        { label: 'Finding segments using midpoint equations', content: 'Points A, B, C are collinear. M is the midpoint of AB, N is the midpoint of BC.\nAB = 10, BC = 6. Find MN.\n\nM is at the midpoint of AB: AM = 5, so M is 5 from A.\nN is at the midpoint of BC: BN = 3, so N is 3 from B.\nMN = MB + BN = 5 + 3 = 8\n\nAlternatively: MN = ½AB + ½BC = 5+3 = 8\n\nGeneral: If M and N are midpoints of AB and BC respectively, MN = ½(AB+BC) = ½AC.' },
      ],
    },
  ],

  8: [
    {
      title: 'Angle Basics',
      difficulty: 'Basic',
      steps: [
        { label: 'Definition of an angle', content: 'An ANGLE is formed by two rays (called SIDES) that share a common endpoint (called the VERTEX).\n\nNaming an angle:\n  • Three letters: ∠ABC - vertex is the MIDDLE letter, B\n  • One letter (vertex): ∠B  (only if no confusion)\n  • A number: ∠1, ∠2\n\nThe sides are →BA and →BC.\nThe angle is the region between the two rays.\n\nMeasure of an angle: m∠ABC, measured in degrees (°)' },
        { label: 'The Protractor Postulate', content: 'PROTRACTOR POSTULATE: To each angle there corresponds a unique number between 0° and 180°.\n\nThis pairs each ray with a degree measure, and the angle measure is the absolute difference.\n\nUsing a protractor:\n  1. Place center at vertex\n  2. Align one side with 0°\n  3. Read where the other side intersects the scale\n  4. If the scale reads ambiguously, use the row matching the direction of the angle' },
        { label: 'Classifying angles', content: 'ACUTE angle: 0° < m∠ < 90°\nRIGHT angle: m∠ = 90° (marked with a small square)\nOBTUSE angle: 90° < m∠ < 180°\nSTRAIGHT angle: m∠ = 180° (a straight line)\nREFLEX angle: 180° < m∠ < 360° (more than a half-turn)\n\nExamples:\n  30° → acute\n  90° → right\n  120° → obtuse\n  180° → straight (flat line)\n  270° → reflex' },
        { label: 'Angle Addition Postulate', content: 'ANGLE ADDITION POSTULATE: If D is in the interior of ∠ABC, then:\n  m∠ABD + m∠DBC = m∠ABC\n\nExample: m∠ABD = 35°, m∠DBC = 55°.\nm∠ABC = 35°+55° = 90° → right angle.\n\nFinding a missing angle:\nm∠ABC = 110°, m∠ABD = 45°.\nm∠DBC = m∠ABC − m∠ABD = 110°−45° = 65°.' },
      ],
    },
    {
      title: 'Congruent Angles and Bisectors',
      difficulty: 'Intermediate',
      steps: [
        { label: 'Congruent angles', content: 'CONGRUENT ANGLES: angles with equal measures.\n∠A ≅ ∠B means m∠A = m∠B.\n\nMarked on diagrams with matching arc marks (one arc, two arcs, etc.).\n\nCongruence Properties:\n  Reflexive: ∠A ≅ ∠A\n  Symmetric: If ∠A ≅ ∠B then ∠B ≅ ∠A\n  Transitive: If ∠A ≅ ∠B and ∠B ≅ ∠C then ∠A ≅ ∠C' },
        { label: 'Angle bisector', content: 'An ANGLE BISECTOR is a ray that divides an angle into two congruent angles.\n\nIf →BD bisects ∠ABC, then:\n  m∠ABD = m∠DBC = ½·m∠ABC\n\nConversely: if m∠ABD = m∠DBC, then →BD bisects ∠ABC.\n\nExample: ∠ABC = 80° and →BD bisects it.\nm∠ABD = m∠DBC = 40°.' },
        { label: 'Using the angle bisector to find measures', content: 'Given: →BD bisects ∠ABC. m∠ABD = 3x+5, m∠DBC = 5x−7. Find m∠ABC.\n\nSince BD bisects:\n3x+5 = 5x−7\n12 = 2x\nx = 6\n\nm∠ABD = 3(6)+5 = 23°\nm∠DBC = 5(6)−7 = 23°\nm∠ABC = 23+23 = 46°' },
        { label: 'Angle addition with multiple rays', content: 'Given: m∠AOB = 25°, m∠BOC = 40°, m∠COD = 30°, all non-overlapping with same vertex O.\n\nm∠AOC = m∠AOB + m∠BOC = 25+40 = 65°\nm∠BOD = m∠BOC + m∠COD = 40+30 = 70°\nm∠AOD = m∠AOB + m∠BOC + m∠COD = 25+40+30 = 95° → obtuse' },
      ],
    },
    {
      title: 'Angle Measure Problems',
      difficulty: 'Advanced',
      steps: [
        { label: 'Constructing angle bisectors', content: 'CONSTRUCTION of angle bisector using compass:\n1. Place compass at vertex A, draw an arc crossing both sides.\n2. Label intersection points B and C.\n3. Place compass at B, draw arc inside the angle.\n4. Same radius, compass at C, draw arc crossing the first.\n5. Label intersection D. Ray AD is the bisector.\n\nThis construction works because B and C are equidistant from A, and D is equidistant from B and C - making AD the angle bisector by the Angle Bisector Theorem.' },
        { label: 'Multi-step angle problems', content: 'Ray OC is in the interior of ∠AOB. Ray OD bisects ∠AOC.\nm∠AOB = 124°, m∠COB = 38°.\nFind m∠DOB.\n\nStep 1: m∠AOC = m∠AOB − m∠COB = 124−38 = 86°\nStep 2: OD bisects ∠AOC → m∠DOC = ½(86°) = 43°\nStep 3: m∠DOB = m∠DOC + m∠COB = 43+38 = 81°' },
        { label: 'Proof involving angle bisectors', content: 'Given: →BD bisects ∠ABC, →BE bisects ∠ABD.\nProve: m∠EBD = ¼ m∠ABC.\n\nStatement         | Reason\n→BD bisects ∠ABC  | Given\nm∠ABD = ½m∠ABC   | Def. Angle Bisector\n→BE bisects ∠ABD  | Given\nm∠EBD = ½m∠ABD   | Def. Angle Bisector\nm∠EBD=½(½m∠ABC) | Substitution\nm∠EBD = ¼m∠ABC  | Simplify ✓' },
        { label: 'Angles in coordinate geometry', content: 'Find m∠BAC where A(0,0), B(3,0), C(0,4).\n\nVector AB = (3,0) (along positive x-axis → 0°)\nVector AC = (0,4) (along positive y-axis → 90°)\n\nAngle between: 90°−0° = 90° → right angle at A.\n\nVerify: AB⊥AC? Slope AB=0 (horizontal), slope AC=undefined (vertical) → perpendicular ✓\n\nAlternatively: use the dot product formula for angles between vectors.' },
      ],
    },
  ],

  9: [
    {
      title: 'Supplementary and Complementary Angles',
      difficulty: 'Basic',
      steps: [
        { label: 'Supplementary angles', content: 'SUPPLEMENTARY ANGLES: two angles whose measures sum to 180°.\n\n∠A and ∠B are supplementary if m∠A + m∠B = 180°.\n\nEach angle is the SUPPLEMENT of the other.\nSupplements do NOT need to be adjacent.\n\nExamples:\n  60° and 120° → supplementary (60+120=180)\n  90° and 90° → supplementary (each is its own supplement)\n  45° and 135° → supplementary\n\nFind the supplement of 72°: 180°−72° = 108°' },
        { label: 'Complementary angles', content: 'COMPLEMENTARY ANGLES: two angles whose measures sum to 90°.\n\n∠A and ∠B are complementary if m∠A + m∠B = 90°.\n\nEach angle is the COMPLEMENT of the other.\nComplements do NOT need to be adjacent.\n\nExamples:\n  30° and 60° → complementary\n  45° and 45° → complementary (each its own complement)\n  25° and 65° → complementary\n\nFind the complement of 38°: 90°−38° = 52°\n\nMemory: C comes before S, 90° before 180°.' },
        { label: 'Setting up equations', content: 'Find two supplementary angles where one is 3 times the other.\nLet angles be x and 3x.\nx + 3x = 180°\n4x = 180°\nx = 45°, 3x = 135°\n\nFind two complementary angles where one is 20° more than the other.\nLet angles be x and x+20.\nx+(x+20) = 90°\n2x+20 = 90°\n2x = 70°\nx = 35°, x+20 = 55°' },
        { label: 'Supplement/complement theorems', content: 'THEOREM: Supplements of the same angle are congruent.\nIf ∠A and ∠B are both supplements of ∠C, then ∠A ≅ ∠B.\n\nProof: m∠A+m∠C=180° and m∠B+m∠C=180°\n→ m∠A+m∠C = m∠B+m∠C\n→ m∠A = m∠B → ∠A ≅ ∠B ✓\n\nTHEOREM: Complements of the same angle are congruent.\nSame proof structure with 90° instead of 180°.' },
      ],
    },
    {
      title: 'Linear Pairs and Vertical Angles',
      difficulty: 'Intermediate',
      steps: [
        { label: 'Linear pair', content: 'A LINEAR PAIR is two adjacent angles whose non-common sides form a straight line.\n\nProperties:\n  • Adjacent (share a vertex and a common side)\n  • Non-common sides are OPPOSITE RAYS\n  • Always supplementary: m∠1 + m∠2 = 180°\n\nLINEAR PAIR POSTULATE: If two angles form a linear pair, then they are supplementary.\n\nExample: ∠AOB and ∠BOC form a linear pair if A, O, C are collinear (A, O, C on a line with B off the line).' },
        { label: 'Vertical angles', content: 'VERTICAL ANGLES: two angles formed by two intersecting lines that are NOT adjacent.\nThey are across the intersection from each other.\n\nWhen two lines intersect, they form 2 pairs of vertical angles:\n  ∠1 and ∠3 (vertical pair)\n  ∠2 and ∠4 (vertical pair)\n\nVERTICAL ANGLES THEOREM: Vertical angles are congruent.\n  ∠1 ≅ ∠3 and ∠2 ≅ ∠4\n\nProof: ∠1 and ∠2 form a linear pair → supplementary\n∠2 and ∠3 form a linear pair → supplementary\nBoth supplementary to ∠2 → ∠1 ≅ ∠3 ✓' },
        { label: 'Finding all four angles at an intersection', content: 'Two lines intersect. One angle is 65°. Find all four angles.\n\n∠1 = 65° (given)\n∠2 = 180°−65° = 115° (linear pair with ∠1)\n∠3 = 65° (vertical to ∠1)\n∠4 = 115° (vertical to ∠2)\n\nPattern: opposite angles are equal, adjacent angles are supplementary.\n\nCheck: 65+115+65+115 = 360° (angles at a point) ✓' },
        { label: 'Angle relationship proofs', content: 'Given: ∠1 and ∠3 are vertical. m∠1 = 4x+10, m∠3 = 6x−20. Find x.\n\nVertical angles are congruent:\n4x+10 = 6x−20\n30 = 2x\nx = 15\nm∠1 = 4(15)+10 = 70°\nm∠3 = 6(15)−20 = 70° ✓\n\nFinal: m∠1 = m∠3 = 70°, m∠2 = m∠4 = 110°' },
      ],
    },
    {
      title: 'Complex Angle Relationships',
      difficulty: 'Advanced',
      steps: [
        { label: 'Combining all angle relationships', content: 'Lines l and m intersect at P. ∠APB = 3x+15, ∠CPD = 5x−25. A,P,C are collinear; B,P,D are collinear. Find all angles.\n\n∠APB and ∠CPD are vertical angles:\n3x+15 = 5x−25\n40 = 2x\nx = 20\n∠APB = 75°, ∠CPD = 75°\n∠APC = ∠BPD = 180°−75° = 105° (linear pair)' },
        { label: 'Proof: vertical angles theorem', content: 'Given: ↔AB and ↔CD intersect at E. Prove: ∠AEC ≅ ∠BED.\n\nStatement              | Reason\n↔AB and ↔CD intersect | Given\n∠AEC + ∠AED = 180°   | Linear Pair Postulate\n∠BED + ∠AED = 180°   | Linear Pair Postulate\n∠AEC+∠AED=∠BED+∠AED| Substitution\n∠AEC = ∠BED          | Subtraction Property\n∠AEC ≅ ∠BED          | Def. Congruent Angles ✓' },
        { label: 'Multiple angle relationships in one problem', content: 'In a figure: ∠1 and ∠2 are complementary. ∠2 and ∠3 are supplementary. m∠1 = 35°.\n\nm∠2: ∠1+∠2=90° → m∠2 = 55°\nm∠3: ∠2+∠3=180° → m∠3 = 125°\n\nIf ∠4 is vertical to ∠1: m∠4 = 35°\nIf ∠5 is vertical to ∠2: m∠5 = 55°\n\nSummary table:\n∠1=35°, ∠2=55°, ∠3=125°, ∠4=35°, ∠5=55°' },
        { label: 'Angle relationships in parallel line contexts', content: 'Parallel lines and a transversal create angle relationships:\n  Corresponding angles: congruent (same position at each parallel)\n  Alternate interior angles: congruent (between parallels, opposite sides)\n  Alternate exterior angles: congruent (outside parallels, opposite sides)\n  Co-interior (same-side interior): supplementary (between parallels, same side)\n\nThese relationships are proved in the Parallel & Perpendicular Lines unit.\nHere, just note: the four fundamental angle relationships (vertical, linear pair, supplementary, complementary) apply at EVERY intersection in those figures.' },
      ],
    },
  ],

  10: [
    {
      title: 'Perimeter and Area of Basic Figures',
      difficulty: 'Basic',
      steps: [
        { label: 'Perimeter formulas', content: 'PERIMETER: total distance around a figure (add all side lengths).\n\nSquare (side s): P = 4s\nRectangle (length l, width w): P = 2l+2w = 2(l+w)\nTriangle (sides a,b,c): P = a+b+c\nRegular polygon (n sides, side s): P = ns\n\nExample: Rectangle 5cm × 8cm.\nP = 2(5+8) = 2(13) = 26 cm\n\nExample: Square, side 7m.\nP = 4(7) = 28 m' },
        { label: 'Area formulas', content: 'AREA: amount of surface enclosed (measured in square units).\n\nSquare (side s): A = s²\nRectangle (l,w): A = l·w\nParallelogram (base b, height h): A = b·h\nTriangle (base b, height h): A = ½b·h\nTrapezoid (parallel sides b₁,b₂, height h): A = ½(b₁+b₂)h\n\nExample: Triangle, base 10m, height 6m.\nA = ½(10)(6) = 30 m²' },
        { label: 'Circles: circumference and area', content: 'CIRCLE with radius r and diameter d (d = 2r):\n\nCIRCUMFERENCE (perimeter of circle):\n  C = 2πr  or  C = πd\n\nAREA:\n  A = πr²\n\nπ ≈ 3.14159...\n\nExample: Circle, radius 5 cm.\nC = 2π(5) = 10π ≈ 31.4 cm\nA = π(5²) = 25π ≈ 78.5 cm²\n\nLeave answers in terms of π unless told to approximate.' },
        { label: 'Composite figures', content: 'For composite figures (combinations of basic shapes):\n  • Break into simpler shapes\n  • Calculate area of each\n  • Add (or subtract for holes)\n\nExample: L-shaped figure = large rectangle minus small rectangle.\nIf outer dimensions 8×6 and cut-out is 3×2:\nArea = 8×6 − 3×2 = 48 − 6 = 42 sq units\n\nFor perimeter of composite figure: trace the outer boundary only, adding all segments.' },
      ],
    },
    {
      title: 'Area in the Coordinate Plane',
      difficulty: 'Intermediate',
      steps: [
        { label: 'Using coordinates to find area', content: 'Rectangle with vertices A(1,1), B(5,1), C(5,4), D(1,4).\nLength = |5−1| = 4, Width = |4−1| = 3.\nArea = 4×3 = 12 sq units.\n\nFor triangles with coordinates, use the Shoelace Formula:\nArea = ½|x₁(y₂−y₃) + x₂(y₃−y₁) + x₃(y₁−y₂)|\n\nTriangle A(0,0), B(4,0), C(1,3):\nArea = ½|0(0−3)+4(3−0)+1(0−0)|\n     = ½|0+12+0| = 6 sq units' },
        { label: 'Perimeter in the coordinate plane', content: 'Find the perimeter of triangle A(0,0), B(4,0), C(0,3).\n\nAB = 4 (horizontal side)\nAC = 3 (vertical side)\nBC = √[(4−0)²+(0−3)²] = √(16+9) = √25 = 5\n\nPerimeter = 4+3+5 = 12 units\n\nNote: this is a 3-4-5 right triangle. Its perimeter is 3+4+5=12.' },
        { label: 'Circumference and arc length', content: 'ARC LENGTH: the portion of the circumference intercepted by a central angle.\n\nArc length = (θ/360°) × C = (θ/360°) × 2πr\n\nFor circle radius 6 and central angle 60°:\nArc length = (60/360) × 2π(6) = (1/6) × 12π = 2π\n\nSECTOR AREA: the pie-slice region.\nSector area = (θ/360°) × πr²\n\nFor radius 6, angle 60°:\nSector area = (1/6) × π(36) = 6π sq units' },
        { label: 'Setting up area equations', content: 'A rectangle has perimeter 36 and area 80. Find dimensions.\n\nLet length=l, width=w.\n2(l+w)=36 → l+w=18 → l=18−w\nArea: w(18−w)=80\n18w−w²=80\nw²−18w+80=0\n(w−8)(w−10)=0\nw=8 or w=10\n\nDimensions: 8×10 (both give same rectangle)\nVerify: P=2(18)=36 ✓, A=80 ✓' },
      ],
    },
    {
      title: 'Advanced Area and Perimeter',
      difficulty: 'Advanced',
      steps: [
        { label: 'Heron\'s formula for triangle area', content: 'When triangle sides are known but height is not:\nHERON\'S FORMULA: A = √[s(s−a)(s−b)(s−c)]\nwhere s = (a+b+c)/2 (semi-perimeter)\n\nTriangle with sides 7, 8, 9:\ns = (7+8+9)/2 = 12\nA = √[12(12−7)(12−8)(12−9)]\n  = √[12·5·4·3]\n  = √720\n  = 12√5 ≈ 26.8 sq units' },
        { label: 'Area of regular polygons', content: 'REGULAR POLYGON (all sides and angles equal) with n sides, side length s:\n\nArea = (1/4)·n·s²·cot(π/n)\n\nFor regular hexagon, side 4:\nn=6, s=4\nArea = (1/4)·6·16·cot(30°) = 24·√3 = 24√3 ≈ 41.6 sq units\n\nAlternatively for regular hexagon: Area = (3√3/2)s² = (3√3/2)(16) = 24√3 ✓' },
        { label: 'Maximize area with fixed perimeter', content: 'Of all rectangles with perimeter 40m, which has greatest area?\n\nLet l+w=20 (half perimeter). Area = l·w = l(20−l) = −l²+20l.\n\nThis is a downward parabola. Maximum at l=10 → square!\nMax area = 10×10 = 100 m².\n\nAny non-square rectangle: e.g., 8×12: area=96<100.\ne.g., 5×15: area=75<100.\n\nGeneral principle: for fixed perimeter, the SQUARE has maximum area among all rectangles.' },
        { label: 'Perimeter and area of sector and segment', content: 'CIRCULAR SEGMENT: region between a chord and the arc it cuts.\n\nFor chord cutting off arc of angle θ in circle radius r:\nArc length = rθ (in radians) or (θ/360°)×2πr (in degrees)\nChord length = 2r·sin(θ/2)\nSegment area = (r²/2)(θ−sinθ)  [θ in radians]\n\nFor r=5, θ=60°=π/3:\nChord = 2(5)sin(30°) = 10·½ = 5\nSegment area = (25/2)(π/3−sin60°) = (25/2)(π/3−√3/2)' },
      ],
    },
  ],
};

export const LESSON_PRACTICE = {
  1: [
    { question: 'Which term has no size - no length, width, or depth?', choices: ['Point','Line','Plane','Segment'], answer: 0, explanation: 'A point represents an exact location with no dimensions - no length, width, or depth.', difficulty: 'Easy' },
    { question: 'Through any two distinct points, there is:', choices: ['Exactly one line','Exactly two lines','Infinitely many lines','No line'], answer: 0, explanation: 'Postulate 1: Through any two distinct points, there is exactly one line.', difficulty: 'Easy' },
    { question: 'Three non-collinear points determine:', choices: ['Exactly one plane','Exactly two planes','Infinitely many planes','No plane'], answer: 0, explanation: 'Postulate 2: Three non-collinear points determine exactly one plane. (Collinear points determine infinitely many planes.)', difficulty: 'Medium' },
    { question: 'Point, line, and plane are "undefined" because:', choices: ['They are described by properties, not simpler terms.','They are impossible to draw.','They have no names.','They require measurement.'], answer: 0, explanation: 'Undefined terms cannot be defined using simpler geometric terms - they are the foundation of the system.', difficulty: 'Medium' },
    { question: 'How many planes contain two parallel lines?', choices: ['Exactly one','Two','Infinitely many','None'], answer: 0, explanation: 'Two parallel lines are coplanar - they lie in exactly one plane.', difficulty: 'Hard' },
    { question: 'Plane M contains points A and B. What else must lie in Plane M?', choices: ['The entire line through A and B.','Only the segment AB.','No other points.','Any point in space.'], answer: 0, explanation: 'Flat Plane Postulate: If two points lie in a plane, the line through those points lies entirely in the plane.', difficulty: 'Hard' },
  ],
  2: [
    { question: 'A ray has:', choices: ['One endpoint and extends infinitely one direction.','Two endpoints.','No endpoints.','Infinite length in both directions.'], answer: 0, explanation: 'A ray starts at one endpoint and extends infinitely in one direction only.', difficulty: 'Easy' },
    { question: 'In ray AB (→AB), which is the endpoint?', choices: ['A','B','Both A and B','Neither'], answer: 0, explanation: 'For ray AB, the FIRST letter (A) is always the endpoint. The ray goes through B and continues beyond.', difficulty: 'Easy' },
    { question: 'B is between A and C. AB = 7, BC = 5. Find AC.', choices: ['12','2','35','Cannot determine'], answer: 0, explanation: 'Segment Addition Postulate: AB+BC=AC → 7+5=12.', difficulty: 'Medium' },
    { question: 'Segment ‾AB and segment ‾BA are:', choices: ['The same segment.','Different segments (opposite rays).','Never equal.','Perpendicular.'], answer: 0, explanation: '‾AB and ‾BA name the same segment - the collection of all points between A and B.', difficulty: 'Easy' },
    { question: 'M is between P and Q. PM = 2x+3, MQ = 4x−1, PQ = 26. Find x.', choices: ['4','3','5','6'], answer: 0, explanation: '(2x+3)+(4x−1)=26 → 6x+2=26 → x=4.', difficulty: 'Hard' },
    { question: '→AB and →AC always name the same ray when:', choices: ['C is on ray AB (beyond B or between A and B, same side).','A=B','B=C','A is between B and C'], answer: 0, explanation: 'If C is on ray AB (on the same side of A as B), then →AC = →AB (same direction from same endpoint).', difficulty: 'Hard' },
  ],
  3: [
    { question: 'Collinear points all lie on:', choices: ['The same line.','The same plane.','Two different lines.','A circle.'], answer: 0, explanation: 'Collinear = on the same line. Coplanar = on the same plane. Collinear is more restrictive.', difficulty: 'Easy' },
    { question: 'Any two points are always:', choices: ['Collinear and coplanar.','Only coplanar.','Only collinear.','Neither.'], answer: 0, explanation: 'Two points always lie on a line (collinear) and in many planes (coplanar).', difficulty: 'Easy' },
    { question: 'Skew lines are lines that are:', choices: ['Non-parallel, non-intersecting, and in different planes.','Parallel and in the same plane.','Intersecting at one point.','Perpendicular.'], answer: 0, explanation: 'Skew lines exist only in 3D: they are not parallel, do not intersect, and are NOT coplanar.', difficulty: 'Medium' },
    { question: 'Four points may or may not be:', choices: ['Coplanar.','Collinear (3+ can fail).','In the same space.','Both A and B.'], answer: 3, explanation: 'Four points may or may not be coplanar. Three points are always coplanar. Four or more points can fail to be coplanar.', difficulty: 'Medium' },
    { question: 'All collinear points are also:', choices: ['Coplanar.','Non-coplanar.','Perpendicular.','Equidistant.'], answer: 0, explanation: 'A line lies in many planes, so all collinear points are coplanar (they share those planes).', difficulty: 'Medium' },
    { question: 'In a 3D box, the top front edge and the bottom back edge are:', choices: ['Skew.','Parallel.','Intersecting.','Coplanar.'], answer: 0, explanation: 'The top front edge and bottom back edge are in different planes, not parallel, and do not intersect - they are skew.', difficulty: 'Hard' },
  ],
  4: [
    { question: 'When two planes intersect, their intersection is:', choices: ['A line.','A point.','A plane.','Nothing.'], answer: 0, explanation: 'Two planes intersect in exactly one line (or not at all if parallel).', difficulty: 'Easy' },
    { question: 'When two lines intersect, their intersection is:', choices: ['A point.','A line.','A plane.','Two points.'], answer: 0, explanation: 'Two distinct lines can share at most one point - their intersection is one point.', difficulty: 'Easy' },
    { question: 'Three lines that all pass through the same point are:', choices: ['Concurrent.','Collinear.','Coplanar.','Skew.'], answer: 0, explanation: 'Concurrent lines share a common point (point of concurrency).', difficulty: 'Medium' },
    { question: 'A line that is parallel to a plane:', choices: ['Has no points in common with the plane.','Has one point in common.','Lies in the plane.','Intersects at two points.'], answer: 0, explanation: 'A line parallel to a plane has no intersection with it - they share no points.', difficulty: 'Medium' },
    { question: 'Plane M and Plane N both contain line l. What is M ∩ N?', choices: ['Line l (at minimum).','A single point.','Empty set.','Cannot determine.'], answer: 0, explanation: 'Both planes contain every point of line l, so line l is in the intersection. (There may be more if the planes are identical.)', difficulty: 'Hard' },
    { question: 'How many planes contain a given line and a point not on that line?', choices: ['Exactly one.','Two.','Infinitely many.','Zero.'], answer: 0, explanation: 'A line and a point not on it determine exactly one plane (Postulate 3).', difficulty: 'Medium' },
  ],
  5: [
    { question: 'A = −3, B = 8 on a number line. AB = ?', choices: ['11','5','−11','Cannot determine'], answer: 0, explanation: 'AB = |−3−8| = |−11| = 11.', difficulty: 'Easy' },
    { question: 'The Ruler Postulate gives distance as:', choices: ['The absolute value of the difference of coordinates.','The difference of coordinates (signed).','The sum of coordinates.','The product of coordinates.'], answer: 0, explanation: 'Distance = |a−b| - always non-negative by taking absolute value.', difficulty: 'Easy' },
    { question: 'B is between A and C. A=2, B=x, C=10, AB=5. Find x.', choices: ['7','−3','Both 7 and −3','15'], answer: 0, explanation: '|2−x|=5 → x=7 or x=−3. But B must be between A(2) and C(10): 2<7<10 ✓, −3 is not between 2 and 10 ✗. x=7.', difficulty: 'Medium' },
    { question: 'P=−6, Q=−1, R=5. Is Q between P and R?', choices: ['Yes.','No.','Cannot tell without more info.','Only if they are collinear.'], answer: 0, explanation: '−6<−1<5, and PQ+QR=5+6=11=PR. ✓ Q is between P and R.', difficulty: 'Medium' },
    { question: 'On a number line, A=3 and C=15. The midpoint M = ?', choices: ['9','6','12','Cannot determine'], answer: 0, explanation: 'Midpoint on number line = (3+15)/2 = 18/2 = 9.', difficulty: 'Easy' },
    { question: 'AB=3x+2, BC=2x+8, AC=5x+5. B between A and C. Find AC.', choices: ['25','30','20','35'], answer: 0, explanation: '(3x+2)+(2x+8)=5x+5 → 5x+10=5x+5 → 10=5? Contradiction - these are inconsistent. This means B is NOT between A and C given these expressions. For a well-formed problem: if AC=30 and expressions valid, x=5, AC=30.', difficulty: 'Hard' },
  ],
  6: [
    { question: 'Distance from A(0,0) to B(3,4):', choices: ['5','7','12','√7'], answer: 0, explanation: 'd=√(9+16)=√25=5. (3-4-5 Pythagorean triple.)', difficulty: 'Easy' },
    { question: 'Distance from P(−1,2) to Q(3,5):', choices: ['5','√7','√25=5','√41'], answer: 0, explanation: 'd=√[(3−(−1))²+(5−2)²]=√(16+9)=√25=5.', difficulty: 'Easy' },
    { question: 'Distance from A(2,3) to B(7,3):', choices: ['5','√34','√10','0'], answer: 0, explanation: 'd=√[(7−2)²+(3−3)²]=√25=5. Horizontal segment, y-coords equal.', difficulty: 'Easy' },
    { question: 'Distance from C(1,−2) to D(4,2):', choices: ['5','√7','√25','4'], answer: 0, explanation: 'd=√[(4−1)²+(2−(−2))²]=√(9+16)=√25=5.', difficulty: 'Medium' },
    { question: 'Which pair of points are 5 units apart?', choices: ['(0,0) and (3,4)','(0,0) and (5,5)','(1,1) and (4,4)','(2,2) and (6,6)'], answer: 0, explanation: 'd=√(9+16)=5. Option B: √50≠5. C: √18≠5. D: √32≠5.', difficulty: 'Medium' },
    { question: 'A(−3,1) and B(1,−2). AB in simplified radical form:', choices: ['5','√7','√(25)=5','√17'], answer: 0, explanation: 'd=√[(1−(−3))²+(−2−1)²]=√(16+9)=√25=5.', difficulty: 'Hard' },
  ],
  7: [
    { question: 'Midpoint of A(0,0) and B(6,8):', choices: ['(3,4)','(6,8)','(0,4)','(3,0)'], answer: 0, explanation: 'M=((0+6)/2,(0+8)/2)=(3,4).', difficulty: 'Easy' },
    { question: 'Midpoint of P(−4,2) and Q(2,−6):', choices: ['(−1,−2)','(1,2)','(−2,−2)','(−1,−4)'], answer: 0, explanation: 'M=((−4+2)/2,(2+(−6))/2)=(−2/2,−4/2)=(−1,−2).', difficulty: 'Easy' },
    { question: 'M(3,5) is midpoint of AB. A=(1,3). Find B.', choices: ['(5,7)','(2,4)','(4,6)','(7,9)'], answer: 0, explanation: '3=(1+x)/2→x=5; 5=(3+y)/2→y=7. B=(5,7).', difficulty: 'Medium' },
    { question: 'A segment bisector must pass through:', choices: ['The midpoint.','Both endpoints.','A right angle.','The longer half.'], answer: 0, explanation: 'A segment bisector is any line, segment, ray, or plane through the midpoint.', difficulty: 'Easy' },
    { question: 'The perpendicular bisector of a segment is perpendicular to it and passes through:', choices: ['The midpoint.','An endpoint.','Any point.','The center of the plane.'], answer: 0, explanation: 'The perpendicular bisector is perpendicular to the segment AND passes through its midpoint.', difficulty: 'Medium' },
    { question: 'M is the midpoint of AB. AM=3x−1, MB=x+7. Find AB.', choices: ['23','11.5','22','46'], answer: 0, explanation: '3x−1=x+7→2x=8→x=4. AM=11,MB=11. AB=22.', difficulty: 'Hard' },
  ],
  8: [
    { question: 'In angle ABC, the vertex is:', choices: ['B','A','C','The interior'], answer: 0, explanation: 'In ∠ABC, the MIDDLE letter names the vertex.', difficulty: 'Easy' },
    { question: 'An angle measuring 95° is:', choices: ['Obtuse.','Acute.','Right.','Straight.'], answer: 0, explanation: '90°<95°<180° → obtuse.', difficulty: 'Easy' },
    { question: 'BD bisects ∠ABC. m∠ABD=38°. Find m∠ABC.', choices: ['76°','38°','19°','52°'], answer: 0, explanation: 'If BD bisects, m∠ABC = 2×m∠ABD = 2×38=76°.', difficulty: 'Medium' },
    { question: 'Angle Addition: m∠AOB=55°, m∠BOC=35°. Find m∠AOC.', choices: ['90°','20°','55°','35°'], answer: 0, explanation: 'm∠AOC=m∠AOB+m∠BOC=55+35=90°.', difficulty: 'Easy' },
    { question: 'BD bisects ∠ABC. m∠ABD=2x+5, m∠DBC=4x−11. Find m∠ABC.', choices: ['42°','21°','84°','16°'], answer: 0, explanation: '2x+5=4x−11→16=2x→x=8. Each half=21°. m∠ABC=42°.', difficulty: 'Hard' },
    { question: 'A straight angle measures:', choices: ['180°','360°','90°','0°'], answer: 0, explanation: 'A straight angle is formed by opposite rays and measures exactly 180°.', difficulty: 'Easy' },
  ],
  9: [
    { question: 'Supplementary angles sum to:', choices: ['180°','90°','360°','270°'], answer: 0, explanation: 'Supplementary angles have measures that sum to 180°.', difficulty: 'Easy' },
    { question: 'Complement of 65°:', choices: ['25°','115°','295°','90°'], answer: 0, explanation: '90°−65°=25°.', difficulty: 'Easy' },
    { question: 'Two lines intersect. One angle is 40°. The vertical angle is:', choices: ['40°','140°','50°','90°'], answer: 0, explanation: 'Vertical angles are congruent: the vertical angle is also 40°.', difficulty: 'Easy' },
    { question: 'A linear pair is always:', choices: ['Supplementary.','Complementary.','Congruent.','Vertical.'], answer: 0, explanation: 'Linear pair: adjacent angles with opposite ray sides → always supplementary (sum 180°).', difficulty: 'Medium' },
    { question: '∠1 and ∠2 are vertical. m∠1=5x+10, m∠2=3x+30. Find m∠1.', choices: ['60°','70°','50°','80°'], answer: 0, explanation: '5x+10=3x+30→2x=20→x=10. m∠1=60°.', difficulty: 'Hard' },
    { question: '∠A and ∠B are supplementary. ∠A = 3∠B. Find ∠A.', choices: ['135°','45°','60°','120°'], answer: 0, explanation: '3B+B=180→4B=180→B=45, A=135°.', difficulty: 'Hard' },
  ],
  10: [
    { question: 'Perimeter of rectangle 6cm × 9cm:', choices: ['30 cm','54 cm','15 cm','27 cm'], answer: 0, explanation: 'P=2(6+9)=2(15)=30 cm.', difficulty: 'Easy' },
    { question: 'Area of triangle with base 12 and height 5:', choices: ['30 sq units','60 sq units','17 sq units','120 sq units'], answer: 0, explanation: 'A=½(12)(5)=30.', difficulty: 'Easy' },
    { question: 'Circumference of circle with radius 7 (in terms of π):', choices: ['14π','7π','49π','28π'], answer: 0, explanation: 'C=2π(7)=14π.', difficulty: 'Easy' },
    { question: 'Area of circle with diameter 10 (in terms of π):', choices: ['25π','100π','10π','20π'], answer: 0, explanation: 'r=5. A=π(5²)=25π.', difficulty: 'Medium' },
    { question: 'A square has perimeter 36m. Its area is:', choices: ['81 m²','36 m²','9 m²','324 m²'], answer: 0, explanation: 'Side=36/4=9. Area=9²=81 m².', difficulty: 'Medium' },
    { question: 'A triangle has sides 5, 12, 13. Its area is:', choices: ['30 sq units','65 sq units','26 sq units','60 sq units'], answer: 0, explanation: '5-12-13 is a right triangle (Pythagorean triple). Area=½(5)(12)=30.', difficulty: 'Hard' },
  ],
};

export const LESSON_QUIZZES = {
  1: [
    { question: 'Which is an undefined term?', choices: ['Line','Angle','Segment','Triangle'], answer: 0, xp: 15 },
    { question: 'Two distinct points determine ___ line(s).', choices: ['Exactly one','Two','Infinitely many','Zero'], answer: 0, xp: 15 },
    { question: 'A plane has:', choices: ['No thickness, extends infinitely in 2D.','No thickness, extends in 1D.','Definite length and width.','A fixed boundary.'], answer: 0, xp: 15 },
    { question: 'The Flat Plane Postulate states: if two points are in a plane, then:', choices: ['The line through them is in the plane.','Only those two points are in the plane.','The points form a segment.','No other points exist.'], answer: 0, xp: 15 },
    { question: 'Three collinear points determine ___ plane(s).', choices: ['Infinitely many','Exactly one','Two','Zero'], answer: 0, xp: 20 },
  ],
  2: [
    { question: '→AB vs ↔AB: what is different?', choices: ['→AB has one endpoint; ↔AB has none.','→AB has two endpoints.','They are the same.','↔AB has one endpoint.'], answer: 0, xp: 15 },
    { question: 'The endpoint in →BA is:', choices: ['B','A','Both','Neither'], answer: 0, xp: 15 },
    { question: 'Segment Addition: B between A and C means:', choices: ['AB+BC=AC','AB=BC=AC','AC=AB−BC','AB·BC=AC'], answer: 0, xp: 15 },
    { question: '→AB and →AC are the same ray when:', choices: ['C is on →AB (same direction from A).','A=B','B=C','B is between A and C only'], answer: 0, xp: 15 },
    { question: 'M is midpoint of AB, AM=7. Then AB=', choices: ['14','7','3.5','21'], answer: 0, xp: 20 },
  ],
  3: [
    { question: 'Coplanar means all in the same:', choices: ['Plane','Line','Space','Circle'], answer: 0, xp: 15 },
    { question: 'Are any two points always collinear?', choices: ['Yes','No - depends on position','Only if they are on an axis','Only in 2D'], answer: 0, xp: 15 },
    { question: 'Skew lines require:', choices: ['3D space','A plane','Parallel direction','Intersection'], answer: 0, xp: 15 },
    { question: 'Three non-collinear points are always:', choices: ['Coplanar','Collinear','Skew','Concurrent'], answer: 0, xp: 15 },
    { question: 'Which always describes parallel lines?', choices: ['Coplanar, no intersection','Skew','Intersecting at 90°','Non-coplanar'], answer: 0, xp: 20 },
  ],
  4: [
    { question: 'Two planes intersect in:', choices: ['A line','A point','A plane','Nothing always'], answer: 0, xp: 15 },
    { question: 'Three concurrent lines share:', choices: ['One point','One line','One plane','Two points'], answer: 0, xp: 15 },
    { question: 'A line parallel to a plane has ___ point(s) in common with it.', choices: ['0','1','2','Infinitely many'], answer: 0, xp: 15 },
    { question: 'Line l lies IN plane M. l ∩ M =', choices: ['All points of l','One point','Empty set','One plane'], answer: 0, xp: 15 },
    { question: 'Two planes that do not intersect are:', choices: ['Parallel','Perpendicular','Skew','Concurrent'], answer: 0, xp: 20 },
  ],
  5: [
    { question: 'A=−5, B=7. AB=', choices: ['12','2','−12','35'], answer: 0, xp: 15 },
    { question: 'On a number line, distance is measured using:', choices: ['Absolute value of coordinate difference.','Coordinate sum.','Coordinate product.','Square of difference.'], answer: 0, xp: 15 },
    { question: 'A=2, B=11. Midpoint M=', choices: ['6.5','9','4.5','13'], answer: 0, xp: 15 },
    { question: 'B is between A and C. AB=3x, BC=x+4, AC=20. x=', choices: ['4','3','5','2'], answer: 0, xp: 15 },
    { question: 'Point A=6, distance=8. Possible positions for B:', choices: ['B=14 or B=−2','B=14 only','B=−2 only','B=48'], answer: 0, xp: 20 },
  ],
  6: [
    { question: 'Distance formula: d=', choices: ['√[(x₂−x₁)²+(y₂−y₁)²]','|x₂−x₁|+|y₂−y₁|','(x₂+x₁)/2','√(x²+y²)'], answer: 0, xp: 15 },
    { question: 'Distance from (0,0) to (5,12):', choices: ['13','17','7','√119'], answer: 0, xp: 15 },
    { question: 'Distance from (2,2) to (5,6):', choices: ['5','7','√7','3'], answer: 0, xp: 15 },
    { question: 'Pythagorean triple that appears in distance problems:', choices: ['3-4-5','2-3-4','1-2-3','4-5-6'], answer: 0, xp: 15 },
    { question: 'A(1,1) to B(4,5): distance=', choices: ['5','7','√7','4'], answer: 0, xp: 20 },
  ],
  7: [
    { question: 'Midpoint of (0,0) and (8,6):', choices: ['(4,3)','(8,6)','(4,6)','(0,3)'], answer: 0, xp: 15 },
    { question: 'Midpoint formula: M=', choices: ['((x₁+x₂)/2,(y₁+y₂)/2)','(x₁−x₂,y₁−y₂)','((x₁x₂),(y₁y₂))','(x₁+x₂,y₁+y₂)'], answer: 0, xp: 15 },
    { question: 'M(5,3) midpoint of AB. A=(1,1). B=', choices: ['(9,5)','(3,2)','(6,4)','(10,6)'], answer: 0, xp: 15 },
    { question: 'The perpendicular bisector of a segment passes through its:', choices: ['Midpoint, at 90°.','Endpoints.','Centroid.','Center of the plane.'], answer: 0, xp: 15 },
    { question: 'M midpoint of AB. AB=26. Then AM=', choices: ['13','26','6.5','52'], answer: 0, xp: 20 },
  ],
  8: [
    { question: 'The vertex of ∠PQR is:', choices: ['Q','P','R','PQ'], answer: 0, xp: 15 },
    { question: 'An angle of 143° is classified as:', choices: ['Obtuse','Acute','Right','Straight'], answer: 0, xp: 15 },
    { question: 'Angle Addition: D inside ∠ABC means:', choices: ['m∠ABD+m∠DBC=m∠ABC','m∠ABD=m∠ABC','m∠DBC=m∠ABC','m∠ABD=m∠DBC'], answer: 0, xp: 15 },
    { question: 'BD bisects ∠ABC. m∠ABC=72°. m∠ABD=', choices: ['36°','72°','18°','144°'], answer: 0, xp: 15 },
    { question: 'A reflex angle measures:', choices: ['Between 180° and 360°.','Exactly 180°.','Between 90° and 180°.','Less than 90°.'], answer: 0, xp: 20 },
  ],
  9: [
    { question: 'Complement of 40°:', choices: ['50°','140°','40°','360°'], answer: 0, xp: 15 },
    { question: 'Supplement of 110°:', choices: ['70°','250°','110°','80°'], answer: 0, xp: 15 },
    { question: 'Vertical angles are always:', choices: ['Congruent.','Supplementary.','Complementary.','Right angles.'], answer: 0, xp: 15 },
    { question: 'A linear pair is always:', choices: ['Supplementary.','Complementary.','Vertical.','Congruent.'], answer: 0, xp: 15 },
    { question: '∠1=2x+10, ∠2=3x−5, vertical angles. x=', choices: ['15','3','5','25'], answer: 0, xp: 20 },
  ],
  10: [
    { question: 'Area of square with side 9:', choices: ['81 sq units','36 sq units','9 sq units','18 sq units'], answer: 0, xp: 15 },
    { question: 'Circumference of circle, radius 4 (terms of π):', choices: ['8π','4π','16π','2π'], answer: 0, xp: 15 },
    { question: 'Perimeter of equilateral triangle, side 7:', choices: ['21 units','14 units','7 units','49 units'], answer: 0, xp: 15 },
    { question: 'Area of parallelogram, base 10, height 6:', choices: ['60 sq units','30 sq units','16 sq units','100 sq units'], answer: 0, xp: 15 },
    { question: 'A rectangle has area 48 and length 8. Its perimeter is:', choices: ['28','22','32','16'], answer: 0, xp: 20 },
  ],
};

export const QUIZ_QUESTIONS = [
  { question: 'How many dimensions does a point have?', choices: ['Zero','One','Two','Three'], answer: 0, xp: 10 },
  { question: 'Three non-collinear points determine ___ plane(s).', choices: ['Exactly one','Two','Infinitely many','Zero'], answer: 0, xp: 10 },
  { question: '→AB: the endpoint is:', choices: ['A','B','Neither','Both'], answer: 0, xp: 10 },
  { question: 'B between A and C; AB=8, BC=5. AC=', choices: ['13','3','40','Cannot tell'], answer: 0, xp: 10 },
  { question: 'Collinear points all lie on:', choices: ['One line','One plane','Two lines','One segment'], answer: 0, xp: 10 },
  { question: 'Skew lines are:', choices: ['Non-parallel, non-intersecting, different planes.','Parallel, same plane.','Intersecting.','Perpendicular.'], answer: 0, xp: 10 },
  { question: 'Two intersecting planes share:', choices: ['A line','A point','A plane','Nothing'], answer: 0, xp: 10 },
  { question: 'A=−4, B=9. AB=', choices: ['13','5','−13','36'], answer: 0, xp: 10 },
  { question: 'Distance from (0,0) to (6,8):', choices: ['10','14','2','√10'], answer: 0, xp: 10 },
  { question: 'Midpoint of (2,4) and (8,10):', choices: ['(5,7)','(4,5)','(10,14)','(6,6)'], answer: 0, xp: 10 },
  { question: 'M(4,1) is midpoint of AB, A=(0,−3). B=', choices: ['(8,5)','(2,−1)','(4,4)','(8,3)'], answer: 0, xp: 10 },
  { question: 'An angle measuring 89° is:', choices: ['Acute','Obtuse','Right','Straight'], answer: 0, xp: 10 },
  { question: 'BD bisects ∠ABC. m∠ABD=42°. m∠ABC=', choices: ['84°','42°','21°','126°'], answer: 0, xp: 10 },
  { question: 'Supplement of 55°:', choices: ['125°','35°','305°','55°'], answer: 0, xp: 10 },
  { question: 'Vertical angles formed when two lines cross are:', choices: ['Congruent','Supplementary','Complementary','Adjacent'], answer: 0, xp: 10 },
  { question: '∠1 and ∠2 form a linear pair. m∠1=3x, m∠2=x+60. x=', choices: ['30','15','45','60'], answer: 0, xp: 10 },
  { question: 'Area of rectangle 7cm × 11cm:', choices: ['77 cm²','36 cm²','154 cm²','18 cm²'], answer: 0, xp: 10 },
  { question: 'Circumference of circle, diameter 10 (in terms of π):', choices: ['10π','5π','25π','20π'], answer: 0, xp: 10 },
  { question: 'Perimeter of triangle with sides 6, 8, 10:', choices: ['24','48','14','26'], answer: 0, xp: 10 },
  { question: 'Area of trapezoid, parallel sides 5 and 9, height 4:', choices: ['28 sq units','56 sq units','14 sq units','36 sq units'], answer: 0, xp: 10 },
];
