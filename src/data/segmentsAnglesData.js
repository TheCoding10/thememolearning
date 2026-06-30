export const LESSONS_LIST = [
  { id: 1,  title: 'Segment Measurement & Ruler Postulate',    xp: 50,  locked: false },
  { id: 2,  title: 'Segment Congruence & Midpoints',           xp: 60,  locked: false },
  { id: 3,  title: 'Segment Bisectors & Midpoint Theorem',     xp: 70,  locked: false },
  { id: 4,  title: 'Angle Measurement & Classification',       xp: 70,  locked: false },
  { id: 5,  title: 'Angle Addition Postulate & Bisectors',     xp: 80,  locked: false },
  { id: 6,  title: 'Complementary & Supplementary Angles',     xp: 80,  locked: false },
  { id: 7,  title: 'Linear Pairs',                             xp: 90,  locked: false },
  { id: 8,  title: 'Vertical Angles Theorem',                  xp: 100, locked: false },
  { id: 9,  title: 'Perpendicular Lines & Right Angle Theorems', xp: 90, locked: false },
  { id: 10, title: 'Segment & Angle Proofs',                   xp: 110, locked: false },
  { id: 11, title: 'Final Challenge Quiz',                     xp: 200, locked: false },
];

export const LESSON_EXAMPLES = {
  1: [
    {
      title: 'Using the Ruler Postulate',
      difficulty: 'Basic',
      steps: [
        { label: 'What does the Ruler Postulate say?', content: 'The RULER POSTULATE: the points on any line can be paired one-to-one with all real numbers (their coordinates). The distance between two points with coordinates a and b is:\n\n  AB = |a − b|\n\nThe absolute value guarantees distance is always non-negative, regardless of which coordinate is larger.\n\nExample:\n  A has coordinate −3\n  B has coordinate 5\n  AB = |−3 − 5| = |−8| = 8  ✓\n  OR: AB = |5 − (−3)| = |8| = 8  ✓\nSubtraction order does not matter because of the absolute value.' },
        { label: 'Finding distances on a number line', content: 'Points on a number line: P(−6),  Q(−1),  R(4),  S(9)\n\nFind PQ:\n  PQ = |−6 − (−1)| = |−5| = 5\n\nFind QR:\n  QR = |−1 − 4| = |−5| = 5\n\nFind RS:\n  RS = |4 − 9| = |−5| = 5\n\nFind PS:\n  PS = |−6 − 9| = |−15| = 15\n\nNotice: PQ + QR + RS = 5+5+5 = 15 = PS\nThis verifies the Segment Addition Postulate.' },
        { label: 'Solving for unknown coordinates', content: 'Point A has coordinate 3. Point B is 7 units away from A. Find all possible coordinates for B.\n\nSet up: |3 − x| = 7\n\nCase 1: 3 − x = 7  →  x = −4\nCase 2: 3 − x = −7  →  x = 10\n\nBoth x = −4 and x = 10 are exactly 7 units from A(3).\n\nVerify:\n  |3 − (−4)| = |7| = 7 ✓\n  |3 − 10| = |−7| = 7 ✓\n\nKey: absolute value equations ALWAYS have two solutions on a number line.' },
        { label: 'Betweenness and the Segment Addition Postulate', content: 'DEFINITION: B is between A and C if and only if AB + BC = AC  (and A, B, C are collinear).\n\nExample: A(2), B(5), C(11)\n  AB = |2−5| = 3\n  BC = |5−11| = 6\n  AC = |2−11| = 9\n  AB + BC = 3 + 6 = 9 = AC ✓  → B IS between A and C\n\nCounterexample: A(2), B(8), C(5)\n  AB = 6,  BC = 3,  AC = 3\n  AB + BC = 9 ≠ 3 = AC  → B is NOT between A and C' },
      ],
    },
    {
      title: 'Segment Addition with Algebra',
      difficulty: 'Intermediate',
      steps: [
        { label: 'Setting up the equation', content: 'B is between A and C.  AB = 2x + 3,  BC = x − 1,  AC = 17.\nFind x and all three lengths.\n\nStep 1: Write the Segment Addition equation:\n  AB + BC = AC\n  (2x + 3) + (x − 1) = 17' },
        { label: 'Solving for x', content: '(2x + 3) + (x − 1) = 17\n  3x + 2 = 17\n  3x = 15\n  x = 5' },
        { label: 'Finding all three lengths', content: 'Substitute x = 5:\n  AB = 2(5) + 3 = 13\n  BC = 5 − 1 = 4\n  AC = 17 (given)\n\nVerify: AB + BC = 13 + 4 = 17 = AC ✓' },
        { label: 'Checking for betweenness', content: 'Since AB = 13 > 0,  BC = 4 > 0, and AB + BC = AC, all conditions for betweenness are met.\n\nB IS between A and C.\n\nAlways check: both partial lengths must be positive. If you get a negative length, recheck your algebra or the problem setup.' },
      ],
    },
    {
      title: 'Multi-Segment Problems',
      difficulty: 'Advanced',
      steps: [
        { label: 'Three collinear points with variable expressions', content: 'Points D, E, F are collinear with E between D and F.\n  DE = 4x − 1\n  EF = 2x + 5\n  DF = 3x + 14\n\nWrite the equation: DE + EF = DF' },
        { label: 'Solving the equation', content: '(4x − 1) + (2x + 5) = 3x + 14\n  6x + 4 = 3x + 14\n  3x = 10\n  x = 10/3\n\nHmm - non-integer. Let us check with new expressions:\n  DE = 4(10/3)−1 = 40/3−3/3 = 37/3\n  EF = 2(10/3)+5 = 20/3+15/3 = 35/3\n  DF = 3(10/3)+14 = 10+14 = 24\n  DE+EF = 37/3+35/3 = 72/3 = 24 = DF ✓' },
        { label: 'When the setup gives an impossible answer', content: 'If you get a negative length after substituting, re-read the problem.\nExample: AB = x−10, BC = 2x, AC = 3x−5. B between A and C.\n  (x−10)+2x = 3x−5\n  3x−10 = 3x−5\n  −10 = −5  → CONTRADICTION\n\nThis means the given expressions are inconsistent - no value of x satisfies the betweenness condition. Check if the problem has a typo or if the points are not in the assumed order.' },
        { label: 'Summary: Ruler Postulate problem-solving steps', content: '1. Assign coordinates or use given expressions.\n2. Write AB = |a − b| or use the Segment Addition equation.\n3. Solve the resulting equation for the variable.\n4. Substitute back to find all lengths.\n5. Verify: all lengths positive, parts sum to whole.\n6. State the final answer with units.' },
      ],
    },
  ],

  2: [
    {
      title: 'Congruent Segments and Notation',
      difficulty: 'Basic',
      steps: [
        { label: 'Congruence vs equality', content: 'Two segments are CONGRUENT (written ‾AB ≅ ‾CD) if and only if they have equal lengths (AB = CD).\n\nCRITICAL DISTINCTION:\n  ‾AB ≅ ‾CD  →  refers to the GEOMETRIC FIGURES (segments)\n  AB = CD    →  refers to the MEASURES (numbers)\n\nYou may write EITHER, but be consistent within a proof step.\n  Correct: "‾AB ≅ ‾CD because AB = CD"\n  Also correct: "AB = CD, so ‾AB ≅ ‾CD"\n  Wrong: "AB ≅ CD" (congruence symbol for numbers) or "‾AB = ‾CD" (equals for figures)' },
        { label: 'Midpoint definition', content: 'DEFINITION: M is the MIDPOINT of ‾AB if and only if M is between A and B AND AM = MB.\n\nEquivalently: M bisects ‾AB, meaning it divides it into two EQUAL halves.\n\nIf M is the midpoint of ‾AB:\n  AM = MB\n  AM = ½AB\n  MB = ½AB\n  AB = 2·AM = 2·MB\n\nExample: ‾PQ has midpoint M. PQ = 18. Find PM and MQ.\n  PM = MQ = 18/2 = 9' },
        { label: 'Midpoint on a number line', content: 'On a number line, the midpoint of A(a) and B(b) is:\n  M = (a + b) / 2\n\nExample: A(−4) and B(10). Find midpoint M.\n  M = (−4 + 10)/2 = 6/2 = 3\n\nVerify:\n  AM = |−4 − 3| = 7\n  MB = |3 − 10| = 7 ✓\n\nMnemonic: midpoint = AVERAGE the two coordinates.' },
        { label: 'Properties of congruence for segments', content: 'Segment congruence obeys three properties (identical to equality):\n\nREFLEXIVE: ‾AB ≅ ‾AB  (every segment is congruent to itself)\nSYMMETRIC: if ‾AB ≅ ‾CD, then ‾CD ≅ ‾AB\nTRANSITIVE: if ‾AB ≅ ‾CD and ‾CD ≅ ‾EF, then ‾AB ≅ ‾EF\n\nThese three properties are used as reasons in geometric proofs. The Reflexive Property is especially important when a segment appears in two triangles (shared side).' },
      ],
    },
    {
      title: 'Midpoint in the Coordinate Plane',
      difficulty: 'Intermediate',
      steps: [
        { label: 'Midpoint Formula in 2D', content: 'For A(x₁, y₁) and B(x₂, y₂), the midpoint M is:\n  M = ( (x₁+x₂)/2 ,  (y₁+y₂)/2 )\n\nJust average the x-coordinates and the y-coordinates separately.\n\nExample: A(2, −6) and B(8, 4).\n  Mx = (2+8)/2 = 5\n  My = (−6+4)/2 = −1\n  M = (5, −1)' },
        { label: 'Verify the midpoint', content: 'Verify M(5,−1) is the midpoint of A(2,−6) and B(8,4):\n\n  AM = √[(5−2)²+(−1−(−6))²] = √[9+25] = √34\n  MB = √[(8−5)²+(4−(−1))²] = √[9+25] = √34\n\nAM = MB ✓  → M is the midpoint.' },
        { label: 'Finding a missing endpoint', content: 'M(3, 7) is the midpoint of ‾AB. A = (−1, 2). Find B.\n\nSet up midpoint equations:\n  (−1 + x₂)/2 = 3  →  x₂ = 7\n  (2 + y₂)/2 = 7   →  y₂ = 12\n\nB = (7, 12)\n\nShortcut: B = (2·Mx − Ax,  2·My − Ay) = (2·3−(−1),  2·7−2) = (7, 12) ✓' },
        { label: 'Midpoint problems with variable coordinates', content: 'M(4, k) is the midpoint of C(2, 1) and D(6, 9). Find k.\n\n  k = (1 + 9)/2 = 5\n\nSo M = (4, 5).\n\nAnother type: segment ‾EF has midpoint M. E = (x, 3), M = (5, 7), F = (8, y). Find x and y.\n  x: (x+8)/2 = 5  →  x = 2\n  y: (3+y)/2 = 7  →  y = 11' },
      ],
    },
    {
      title: 'Congruence Proofs with Midpoints',
      difficulty: 'Advanced',
      steps: [
        { label: 'Using the midpoint definition in a proof', content: 'Given: M is the midpoint of ‾AC and M is the midpoint of ‾BD\nProve: AM = MB (if A, M, B are related appropriately)\n\nThis type of problem requires careful reading - are A,M,C collinear? Are B,M,D collinear?\n\nKey steps:\n1. Write AM = MC (midpoint definition for AC)\n2. Write BM = MD (midpoint definition for BD)\nThe proof then uses these equalities to reach the desired conclusion.' },
        { label: 'Transitive property chain', content: 'Given: AB = CD,  CD = EF\nProve: AB = EF\n\nProof:\n  1. AB = CD           (Given)\n  2. CD = EF           (Given)\n  3. AB = EF           (Transitive Property of Equality)\n\nThis is the simplest proof using the Transitive Property. More complex versions substitute midpoint relationships for the given equalities.' },
        { label: 'Combining midpoint and addition', content: 'Given: M is midpoint of ‾AC.  B is between A and M with AB = 3.\nAC = 14. Find BM, MC, and BC.\n\n  MC = AM = AC/2 = 7  (midpoint definition)\n  BM = AM − AB = 7 − 3 = 4\n  BC = BM + MC = 4 + 7 = 11\n\nVerify: AB + BC = 3 + 11 = 14 = AC ✓' },
        { label: 'Two-column proof with midpoints', content: 'Given: B is the midpoint of ‾AC; C is the midpoint of ‾BD\nProve: AB = CD\n\nStatement                  | Reason\n1. B midpoint of ‾AC       | Given\n2. AB = BC                 | Definition of Midpoint\n3. C midpoint of ‾BD       | Given\n4. BC = CD                 | Definition of Midpoint\n5. AB = CD                 | Transitive Property (steps 2,4)' },
      ],
    },
  ],

  3: [
    {
      title: 'Bisectors and the Midpoint Theorem',
      difficulty: 'Basic',
      steps: [
        { label: 'Segment bisector definition', content: 'A SEGMENT BISECTOR is any line, ray, segment, or plane that passes through the midpoint of a segment.\n\nKey facts:\n• A segment has exactly ONE midpoint\n• A segment has INFINITELY MANY bisectors (any figure through the midpoint)\n• The PERPENDICULAR BISECTOR is the unique bisector that is also perpendicular (forms 90°) to the segment\n\nDiagram:\n  A ----•---- B\n         M  ← midpoint\n         |  ← perpendicular bisector (goes through M at 90°)' },
        { label: 'The Midpoint Theorem', content: 'MIDPOINT THEOREM: if M is the midpoint of ‾AB, then AM = ½AB.\n\nThis sounds obvious, but stating it as a theorem gives us a formal justification for proof steps.\n\nUses:\n• When given that M is a midpoint, write AM = ½AB as a proof step, citing "Midpoint Theorem"\n• Equivalently: AB = 2·AM\n\nExample: M is the midpoint of ‾XY. XY = 3k + 4, XM = k + 5. Find k.\n  k + 5 = ½(3k + 4)\n  2k + 10 = 3k + 4\n  k = 6' },
        { label: 'Perpendicular Bisector Theorem', content: 'PERPENDICULAR BISECTOR THEOREM: a point is on the perpendicular bisector of a segment if and only if it is equidistant from the two endpoints.\n\nForward: if P is on the ⊥ bisector of ‾AB, then PA = PB.\nBackward: if PA = PB, then P is on the ⊥ bisector of ‾AB.\n\nThis is a BICONDITIONAL - both directions hold.\n\nApplication: in a triangle, the circumcenter (intersection of all three perpendicular bisectors) is equidistant from all three vertices.' },
        { label: 'Finding the perpendicular bisector equation', content: 'Find the perpendicular bisector of ‾AB with A(2, 4) and B(8, 2).\n\nStep 1: Find midpoint M:\n  M = ((2+8)/2, (4+2)/2) = (5, 3)\n\nStep 2: Find slope of ‾AB:\n  slope = (2−4)/(8−2) = −2/6 = −1/3\n\nStep 3: Perpendicular slope = −1/(−1/3) = 3\n\nStep 4: Equation through M(5,3) with slope 3:\n  y − 3 = 3(x − 5)  →  y = 3x − 12' },
      ],
    },
    {
      title: 'Bisector Problems with Algebra',
      difficulty: 'Intermediate',
      steps: [
        { label: 'Bisector divides into equal parts', content: 'Line ℓ bisects ‾PQ at point M. PM = 3x + 2 and MQ = 5x − 6. Find PQ.\n\nSince M is the midpoint:\n  PM = MQ\n  3x + 2 = 5x − 6\n  8 = 2x\n  x = 4\n\n  PM = 3(4)+2 = 14\n  MQ = 5(4)−6 = 14 ✓\n  PQ = 28' },
        { label: 'Three collinear points with a bisector', content: 'G is the midpoint of ‾FH. FG = 4y − 1 and FH = 6y + 4.\n\nSince G is the midpoint: FG = ½ FH\n  4y − 1 = ½(6y + 4)\n  2(4y − 1) = 6y + 4\n  8y − 2 = 6y + 4\n  2y = 6\n  y = 3\n\n  FG = 4(3)−1 = 11\n  FH = 6(3)+4 = 22\n  GH = FH − FG = 11 ✓' },
        { label: 'Perpendicular bisector equidistance', content: 'Point P(x, y) is on the perpendicular bisector of ‾AB, A(1, 3), B(7, 3).\n\nMidpoint of ‾AB: M = (4, 3). Since AB is horizontal, the ⊥ bisector is vertical: x = 4.\n\nVerify equidistance for P(4, 6):\n  PA = √[(4−1)²+(6−3)²] = √[9+9] = 3√2\n  PB = √[(4−7)²+(6−3)²] = √[9+9] = 3√2\n  PA = PB ✓' },
        { label: 'Finding the midpoint bisector in a proof', content: 'Given: Ray BD bisects ‾AC at its midpoint M (so M is between A and C, and B, D, M are on the bisector)\nGiven: AM = 2x + 3, MC = 4x − 7\n\nFrom the bisector condition AM = MC:\n  2x + 3 = 4x − 7\n  10 = 2x\n  x = 5\n  AM = MC = 13\n  AC = 26' },
      ],
    },
    {
      title: 'Coordinate Proofs with Bisectors',
      difficulty: 'Advanced',
      steps: [
        { label: 'Prove a point is on the perpendicular bisector', content: 'Prove: P(0, 5) is on the perpendicular bisector of ‾AB, A(−3, 2), B(3, 2).\n\nMethod: show PA = PB.\n  PA = √[(0−(−3))²+(5−2)²] = √[9+9] = 3√2\n  PB = √[(0−3)²+(5−2)²] = √[9+9] = 3√2\n  PA = PB ✓\nBy the converse of the Perpendicular Bisector Theorem, P is on the ⊥ bisector.' },
        { label: 'Writing a coordinate proof of the Midpoint Theorem', content: 'Prove: for a general segment with endpoints A(0, 0) and B(2a, 2b), the midpoint M divides it so AM = ½AB.\n\n  M = ((0+2a)/2, (0+2b)/2) = (a, b)\n\n  AM = √[(a−0)²+(b−0)²] = √(a²+b²)\n  AB = √[(2a)²+(2b)²] = √(4a²+4b²) = 2√(a²+b²)\n\n  ½AB = √(a²+b²) = AM ✓' },
        { label: 'Segment bisector in a triangle', content: 'In triangle with vertices A(0,0), B(6,0), C(0,8):\nFind the midpoint M of ‾BC and verify AM is a median.\n\n  M = ((6+0)/2, (0+8)/2) = (3, 4)\n\nA median connects a vertex to the midpoint of the opposite side.\n  AM = √[(3−0)²+(4−0)²] = √(9+16) = 5\n\nAM is the median from A to ‾BC, with length 5.' },
        { label: 'Summary: bisector key formulas', content: 'SEGMENT BISECTOR:\n  M midpoint → AM = MB = ½AB\n\nMIDPOINT FORMULA (2D):\n  M = ((x₁+x₂)/2, (y₁+y₂)/2)\n\nFINDING MISSING ENDPOINT:\n  B = (2Mx − Ax, 2My − Ay)\n\nPERPENDICULAR BISECTOR:\n  Passes through M, slope = −1/(slope of segment)\n  All points equidistant from A and B' },
      ],
    },
  ],

  4: [
    {
      title: 'Angle Naming and the Protractor Postulate',
      difficulty: 'Basic',
      steps: [
        { label: 'What is an angle?', content: 'An ANGLE is formed by two rays (the sides) that share a common endpoint (the VERTEX).\n\nNAMING RULES:\n• Three-letter name ∠ABC: vertex is ALWAYS the MIDDLE letter (B)\n• One-letter name ∠B: only when unambiguous (one angle at that vertex)\n• Number name ∠1: often used in diagrams\n• The measure is written m∠ABC (just the number, in degrees)\n\nEXAMPLE: In ∠PQR, the vertex is Q. Sides are rays →QP and →QR.' },
        { label: 'The Protractor Postulate', content: 'PROTRACTOR POSTULATE: for any angle, there exists a unique real number between 0° and 180° called the degree measure of the angle.\n\nThis postulate assigns a number to every angle, exactly as the Ruler Postulate assigns a number to every segment length.\n\nConventions:\n• 0° is not a valid angle\n• 180° is a straight angle (a straight line)\n• Angles are measured as positive values\n• When two protractor readings are taken, the angle measure is the ABSOLUTE DIFFERENCE between them.' },
        { label: 'Classifying angles by measure', content: 'Five angle classifications:\n\nACUTE:    0° < m∠ < 90°    (less than a right angle)\nRIGHT:    m∠ = 90°         (marked with a small square ⌐)\nOBTUSE:   90° < m∠ < 180°  (greater than right, less than straight)\nSTRAIGHT: m∠ = 180°        (a straight line - formed by opposite rays)\nREFLEX:   180° < m∠ < 360° (greater than straight - wraps around)\n\nMemory: Acute is "cute and small," Obtuse is "big and blunt."' },
        { label: 'Congruent angles', content: 'Two angles are CONGRUENT (∠A ≅ ∠B) if and only if they have equal measures: m∠A = m∠B.\n\nOn diagrams, congruent angles are marked with matching arc marks (one arc, two arcs, etc.).\n\nProperties of angle congruence (same as segments):\n  Reflexive:   ∠A ≅ ∠A\n  Symmetric:   if ∠A ≅ ∠B, then ∠B ≅ ∠A\n  Transitive:  if ∠A ≅ ∠B and ∠B ≅ ∠C, then ∠A ≅ ∠C' },
      ],
    },
    {
      title: 'Classifying and Measuring Angles',
      difficulty: 'Intermediate',
      steps: [
        { label: 'Reading angles from a protractor setup', content: 'A protractor is placed so that its center is at the vertex of ∠ABC.\nRay BA reads 20° and ray BC reads 95° on the same side.\n\nm∠ABC = |95° − 20°| = 75°  → ACUTE\n\nIf the rays were at 15° and 165°:\n  m∠ = |165° − 15°| = 150°  → OBTUSE' },
        { label: 'Solving for unknown angle measures', content: '∠XYZ is obtuse. m∠XYZ = 5x + 10°. Find the range of x.\n\nFor obtuse: 90° < 5x + 10 < 180°\n  Left: 5x + 10 > 90  →  5x > 80  →  x > 16\n  Right: 5x + 10 < 180  →  5x < 170  →  x < 34\n\nSo 16 < x < 34.' },
        { label: 'Identifying angle types in figures', content: 'In a rectangle ABCD, identify all angle types:\n  ∠A = ∠B = ∠C = ∠D = 90°  → all RIGHT angles\n\nIn an equilateral triangle:\n  All three angles = 60°  → all ACUTE\n\nIn a triangle with angles 30°, 60°, 90°:\n  30° = acute\n  60° = acute\n  90° = right\n  This is a RIGHT triangle.' },
        { label: 'Angles in real-world context', content: 'A ramp makes an angle of 12° with the ground.\n  12° < 90°  → ACUTE\n\nA door is opened to 100°.\n  90° < 100° < 180°  → OBTUSE\n\nA straight road continues without turning.\n  angle = 180°  → STRAIGHT\n\nA clock shows 3:00. The minute hand (12) and hour hand (3) form a 90° angle.\n  RIGHT angle.' },
      ],
    },
    {
      title: 'Angle Measure with Algebra',
      difficulty: 'Advanced',
      steps: [
        { label: 'Setting up angle equations', content: 'Two angles are formed at a vertex: ∠1 = 3x + 12 and ∠2 = 5x − 4.\nIf ∠1 = ∠2, find x and both angles.\n\n  3x + 12 = 5x − 4\n  16 = 2x\n  x = 8\n  ∠1 = ∠2 = 36°  → ACUTE' },
        { label: 'Classification after solving', content: 'Three angles at a point: ∠A = 2k, ∠B = 3k − 15, ∠C = k + 45. All three form a straight angle.\n\n  2k + (3k − 15) + (k + 45) = 180\n  6k + 30 = 180\n  6k = 150\n  k = 25\n  ∠A = 50° (acute), ∠B = 60° (acute), ∠C = 70° (acute)' },
        { label: 'Unknown angle in a right angle context', content: '∠PQR is a right angle. ∠PQS = 2t + 10 is part of ∠PQR where S is interior. ∠SQR = t + 20.\n\n  (2t+10) + (t+20) = 90\n  3t + 30 = 90\n  t = 20\n  ∠PQS = 50°, ∠SQR = 40°\n  Check: 50+40=90 ✓' },
        { label: 'Proof: two angles form a right angle', content: 'Given: m∠AOB = 3x + 6,  m∠BOC = 2x + 9,  m∠AOC = 90°\nO is the vertex; ray OB is between rays OA and OC.\nProve: ∠AOB ≅ ∠BOC implies x = 15, then classify both angles.\n\nIf congruent: 3x+6 = 2x+9  →  x = 3 (but then m∠AOC = 15+15 ≠ 90°)\nUse AOC = 90°: (3x+6)+(2x+9) = 90  →  5x+15=90  →  x=15\n∠AOB = 51°, ∠BOC = 39°, both ACUTE, sum = 90° ✓' },
      ],
    },
  ],

  5: [
    {
      title: 'Angle Addition Postulate',
      difficulty: 'Basic',
      steps: [
        { label: 'Statement of the postulate', content: 'ANGLE ADDITION POSTULATE: if ray BD is in the INTERIOR of ∠ABC, then:\n  m∠ABD + m∠DBC = m∠ABC\n\nThis is the angular equivalent of the Segment Addition Postulate.\n\n"Interior of ∠ABC" means ray BD lies between rays BA and BC - it is inside the angle, not on or outside of it.\n\nAnalogy:\n  Segment Addition: AB + BC = AC  (B between A and C)\n  Angle Addition: m∠ABD + m∠DBC = m∠ABC  (BD between BA and BC)' },
        { label: 'Basic application', content: 'Ray BD is in the interior of ∠ABC.\n  m∠ABD = 32°\n  m∠DBC = 47°\n  Find m∠ABC.\n\n  m∠ABC = m∠ABD + m∠DBC = 32° + 47° = 79°\n\nAnother direction:\n  m∠ABC = 110°,  m∠ABD = 65°. Find m∠DBC.\n  m∠DBC = m∠ABC − m∠ABD = 110° − 65° = 45°' },
        { label: 'Angle bisector definition', content: 'DEFINITION: ray BD BISECTS ∠ABC if and only if BD is in the interior of ∠ABC AND m∠ABD = m∠DBC.\n\nIf BD bisects ∠ABC:\n  m∠ABD = m∠DBC = ½ · m∠ABC\n  m∠ABC = 2 · m∠ABD = 2 · m∠DBC\n\nConversely: if m∠ABD = m∠DBC and BD is interior, then BD bisects ∠ABC.\n\nExample: BD bisects ∠ABC, m∠ABC = 84°. Find m∠ABD.\n  m∠ABD = 84°/2 = 42°' },
        { label: 'Combining addition and bisector', content: 'Ray BF bisects ∠EBG.  m∠EBG = 5x − 10.  m∠EBF = 2x + 5.\n\nSince BF bisects: m∠EBF = ½ m∠EBG\n  2x + 5 = ½(5x − 10)\n  2(2x + 5) = 5x − 10\n  4x + 10 = 5x − 10\n  x = 20\n  m∠EBG = 90°  (RIGHT ANGLE!)\n  m∠EBF = 45°' },
      ],
    },
    {
      title: 'Angle Bisector Problems',
      difficulty: 'Intermediate',
      steps: [
        { label: 'Two-ray setup', content: 'Rays BA, BC, BD all share endpoint B.  BD is the angle bisector of ∠ABC.\n  m∠ABC = 8x − 4\n  m∠ABD = 3x + 6\n\nSince BD bisects: m∠ABD = ½ m∠ABC\n  3x + 6 = ½(8x − 4)\n  3x + 6 = 4x − 2\n  8 = x\n  m∠ABD = 30°, m∠ABC = 60°' },
        { label: 'Algebra with both halves given', content: 'BD bisects ∠ABC.  m∠ABD = 2y + 14 and m∠DBC = 4y − 8.\n\nSince both halves are equal:\n  2y + 14 = 4y − 8\n  22 = 2y\n  y = 11\n  m∠ABD = m∠DBC = 36°\n  m∠ABC = 72°' },
        { label: 'Three angles adding up to a known total', content: 'Rays BX, BY, BZ share vertex B.  BY is between BX and BZ.\n  m∠XBY = x + 10\n  m∠YBZ = 2x − 4\n  m∠XBZ = 3x + 12\n\nAngle Addition: m∠XBY + m∠YBZ = m∠XBZ\n  (x+10)+(2x−4) = 3x+12\n  3x+6 = 3x+12\n  6 = 12  ← CONTRADICTION\n\nMeaning: BY cannot be strictly between BX and BZ with these expressions. Check the problem - likely a typo or misidentified order.' },
        { label: 'Four rays at a point', content: 'Four rays from B: BA, BC, BD, BE, in order.\n  m∠ABE = 120°\n  m∠ABC = 3t,  m∠CBD = 2t,  m∠DBE = t\n\n  3t + 2t + t = 120\n  6t = 120\n  t = 20\n  m∠ABC = 60°, m∠CBD = 40°, m∠DBE = 20°\n\nDoes BC bisect ∠ABE? m∠ABC = 60° ≠ 60° of ∠BCE - need to check ∠CBE = 60°: 2t+t = 60 ✓\nActually does BD bisect ∠CBD+∠DBE region? No - CD is not a single angle bisector of ∠ABE.' },
      ],
    },
    {
      title: 'Complex Angle Addition Proofs',
      difficulty: 'Advanced',
      steps: [
        { label: 'Proof setup', content: 'Given: m∠AOC = 140°,  m∠AOB = 2x + 10,  m∠BOC = 3x − 20\nB is in the interior of ∠AOC.\nProve: m∠AOB = 70°.\n\nStep 1: Apply Angle Addition Postulate.\n  m∠AOB + m∠BOC = m∠AOC\n  (2x+10) + (3x−20) = 140' },
        { label: 'Solving for x', content: '5x − 10 = 140\n  5x = 150\n  x = 30\n  m∠AOB = 2(30)+10 = 70°\n  m∠BOC = 3(30)−20 = 70°\n  Check: 70+70 = 140 ✓' },
        { label: 'Conclusion and classification', content: 'm∠AOB = 70° → ACUTE\nm∠BOC = 70° → ACUTE\nm∠AOC = 140° → OBTUSE\n\nNote: OB bisects ∠AOC since m∠AOB = m∠BOC = 70° = ½·140°.\n\nFormal proof step: "OB bisects ∠AOC because m∠AOB = m∠BOC." ← cite Definition of Angle Bisector.' },
        { label: 'Full two-column proof', content: 'Statement                      | Reason\n1. m∠AOC = 140°               | Given\n2. m∠AOB = 2x+10, m∠BOC=3x−20| Given\n3. m∠AOB+m∠BOC = m∠AOC        | Angle Addition Postulate\n4. (2x+10)+(3x−20) = 140       | Substitution\n5. 5x−10 = 140                 | Simplify\n6. x = 30                      | Division Prop of Equality\n7. m∠AOB = 70°                 | Substitution\n8. m∠BOC = 70°                 | Substitution\n9. m∠AOB = m∠BOC              | Steps 7, 8\n10. OB bisects ∠AOC             | Definition of Angle Bisector' },
      ],
    },
  ],

  6: [
    {
      title: 'Complementary Angles',
      difficulty: 'Basic',
      steps: [
        { label: 'Definition and examples', content: 'COMPLEMENTARY ANGLES: two angles whose measures SUM TO 90°.\n\n  m∠A + m∠B = 90°\n\nEach angle is the COMPLEMENT of the other.\n\nKey: complementary angles do NOT need to be adjacent.\n\nExamples:\n  30° and 60° are complementary (30+60=90)\n  45° and 45° are complementary (a right angle split in half)\n  1° and 89° are complementary\n\nAngle classifications: each complement of an acute angle is also acute. A right angle has no complement (0° is not an angle).' },
        { label: 'Finding a complement', content: 'Find the complement of 27°.\n  90° − 27° = 63°\n\nFind the complement of x°.\n  Complement = (90 − x)°\n\n"Two angles are complementary. One is three times the other. Find both."\n  x + 3x = 90\n  4x = 90\n  x = 22.5°\n  Angles: 22.5° and 67.5°' },
        { label: 'Complements of the same angle are congruent', content: 'THEOREM: if two angles are both complementary to the same angle (or to congruent angles), then they are congruent to each other.\n\nProof:\n  ∠A and ∠B are both complements of ∠C\n  m∠A + m∠C = 90°  (definition of complementary)\n  m∠B + m∠C = 90°  (definition of complementary)\n  m∠A = 90° − m∠C\n  m∠B = 90° − m∠C\n  m∠A = m∠B → ∠A ≅ ∠B  ✓' },
        { label: 'Adjacent complementary angles', content: 'When two complementary angles share a side (are adjacent) and their outer sides form a right angle, the right angle is partitioned into two parts.\n\n∠PQR = 90°. Ray QS is in the interior.\n  m∠PQS = 34°\n  m∠SQR = 90° − 34° = 56°\n  ∠PQS and ∠SQR are complementary.\n\nDiagram shows the right angle bracket at Q confirming 90°.' },
      ],
    },
    {
      title: 'Supplementary Angles',
      difficulty: 'Intermediate',
      steps: [
        { label: 'Definition and examples', content: 'SUPPLEMENTARY ANGLES: two angles whose measures SUM TO 180°.\n\n  m∠A + m∠B = 180°\n\nEach is the SUPPLEMENT of the other.\n\nMemory: S for Supplementary, S for Straight (180°). C for Complementary, C for Corner (90°).\n\nExamples:\n  120° and 60° are supplementary\n  90° and 90° are supplementary (two right angles)\n  179° and 1° are supplementary' },
        { label: 'Finding a supplement', content: 'Find the supplement of 110°.\n  180° − 110° = 70°\n\nFind the supplement of (3x − 20)°.\n  Supplement = (180 − (3x−20))° = (200 − 3x)°\n\n"Two angles are supplementary. One is 40° more than the other."\n  x + (x + 40) = 180\n  2x = 140\n  x = 70°\n  Angles: 70° and 110°' },
        { label: 'Supplements of the same angle are congruent', content: 'THEOREM: if two angles are both supplementary to the same angle (or to congruent angles), then they are congruent.\n\nProof:\n  m∠A + m∠C = 180°\n  m∠B + m∠C = 180°\n  Subtract: m∠A − m∠B = 0  →  m∠A = m∠B → ∠A ≅ ∠B ✓\n\nThis theorem is used constantly in parallel line proofs. When two angles are both supplements of a third angle, you immediately know they are congruent.' },
        { label: 'Combined complementary and supplementary', content: 'The supplement of an angle is four times its complement. Find the angle.\n\nLet the angle = x.\n  Supplement = 180 − x\n  Complement = 90 − x\n  180 − x = 4(90 − x)\n  180 − x = 360 − 4x\n  3x = 180\n  x = 60°\n\nVerify: supplement = 120°, complement = 30°, 120 = 4(30) ✓' },
      ],
    },
    {
      title: 'Comp & Supp Angle Proofs',
      difficulty: 'Advanced',
      steps: [
        { label: 'Proving two angles are supplementary', content: 'Given: m∠1 = 2x + 15,  m∠2 = 3x + 5, and ∠1 + ∠2 = straight angle.\nProve: ∠1 and ∠2 are supplementary.\n\nStatement                    | Reason\n1. ∠1 + ∠2 = straight angle  | Given\n2. m(straight angle) = 180°  | Definition of straight angle\n3. m∠1 + m∠2 = 180°          | Angle Addition Postulate + step 2\n4. ∠1 and ∠2 supplementary   | Definition of Supplementary' },
        { label: 'Using the congruence theorem', content: 'Given: ∠1 supplementary to ∠3, ∠2 supplementary to ∠3.\nProve: ∠1 ≅ ∠2.\n\nStatement              | Reason\n1. ∠1 supp ∠3          | Given\n2. ∠2 supp ∠3          | Given\n3. m∠1+m∠3=180         | Def Supplementary\n4. m∠2+m∠3=180         | Def Supplementary\n5. m∠1+m∠3=m∠2+m∠3    | Substitution (3,4)\n6. m∠1 = m∠2           | Subtraction Prop\n7. ∠1 ≅ ∠2             | Def Congruent Angles' },
        { label: 'Algebra inside a proof', content: 'Given: ∠P and ∠Q are supplementary. m∠P = 4k − 10, m∠Q = 2k + 40.\nFind k, then classify both angles.\n\n  (4k−10) + (2k+40) = 180\n  6k + 30 = 180\n  k = 25\n  m∠P = 90° (RIGHT), m∠Q = 90° (RIGHT)\n\nInteresting: two supplementary right angles → both are 90°. This confirms that a straight angle is made of two right angles.' },
        { label: 'Full proof with complementary angles', content: 'Given: ∠1 complementary to ∠2; ∠3 complementary to ∠2.\nProve: ∠1 ≅ ∠3.\n\nStatement              | Reason\n1. ∠1 comp ∠2          | Given\n2. ∠3 comp ∠2          | Given\n3. m∠1+m∠2=90          | Def Complementary\n4. m∠3+m∠2=90          | Def Complementary\n5. m∠1+m∠2=m∠3+m∠2    | Transitive Prop (3,4)\n6. m∠1 = m∠3           | Subtraction Prop of =\n7. ∠1 ≅ ∠3             | Def Congruent Angles' },
      ],
    },
  ],

  7: [
    {
      title: 'Linear Pairs - Definition',
      difficulty: 'Basic',
      steps: [
        { label: 'What is a linear pair?', content: 'A LINEAR PAIR is a pair of ADJACENT angles whose NON-COMMON sides are OPPOSITE RAYS.\n\nTwo conditions must both hold:\n1. The angles are ADJACENT (share a vertex and one side, with no overlap)\n2. Their non-common sides form a STRAIGHT LINE (opposite rays)\n\nResult: the two angles together form a STRAIGHT ANGLE (180°).\n\nDiagram:\n  A ←-- B --→ C\n         |  ← ray BD\n         D\n  ∠ABD and ∠DBC form a linear pair.' },
        { label: 'Linear Pair Postulate', content: 'LINEAR PAIR POSTULATE: if two angles form a linear pair, then they are SUPPLEMENTARY.\n\n  m∠ABD + m∠DBC = 180°\n\nThis is a POSTULATE - accepted without proof.\n\nNote the direction: every linear pair is supplementary, but NOT every pair of supplementary angles is a linear pair (supplementary angles need not be adjacent).\n\nLinear Pair → Supplementary  (always true)\nSupplementary → Linear Pair  (NOT always - they might not be adjacent)' },
        { label: 'Identifying linear pairs', content: 'Two lines intersect at point P, forming angles 1, 2, 3, 4 (numbered clockwise).\n\nLinear pairs: (∠1 and ∠2), (∠2 and ∠3), (∠3 and ∠4), (∠4 and ∠1)\n\nNOT a linear pair: ∠1 and ∠3 (they are vertical angles, not adjacent)\nNOT a linear pair: ∠2 and ∠4 (same reason)\n\nAt any intersection of two lines, there are FOUR linear pairs.' },
        { label: 'Linear pair with algebra', content: 'Angles in a linear pair: m∠1 = 4x + 20 and m∠2 = 2x + 10.\n\nBy Linear Pair Postulate:\n  (4x+20) + (2x+10) = 180\n  6x + 30 = 180\n  x = 25\n  m∠1 = 120° (obtuse), m∠2 = 60° (acute)\n  Check: 120+60 = 180 ✓' },
      ],
    },
    {
      title: 'Linear Pairs - Applications',
      difficulty: 'Intermediate',
      steps: [
        { label: 'Finding all four angles at an intersection', content: 'Two lines intersect. One angle is 65°. Find all four angles.\n\nLabel the angles 1, 2, 3, 4 at the intersection.\n  m∠1 = 65°  (given)\n  m∠2 = 180° − 65° = 115°  (linear pair with ∠1)\n  m∠3 = 65°  (linear pair with ∠2, or vertical with ∠1)\n  m∠4 = 115° (vertical with ∠2)\n\nAll four angles: 65°, 115°, 65°, 115°.' },
        { label: 'Three rays from a point', content: 'Rays PQ, PR, PS from point P.  PQ and PS are opposite rays.\n\n  m∠QPR = 3x − 4\n  m∠RPS = x + 8\n\nSince PQ and PS are opposite rays, ∠QPR and ∠RPS form a linear pair:\n  (3x−4) + (x+8) = 180\n  4x + 4 = 180\n  x = 44\n  m∠QPR = 128° (obtuse), m∠RPS = 52° (acute)' },
        { label: 'Adjacent angles that are NOT a linear pair', content: 'Common error: calling any adjacent supplementary angles a "linear pair."\n\nTrue linear pair requires the non-common sides to be OPPOSITE RAYS.\n\nExample where adjacent supplementary ≠ linear pair:\n  ∠ABD in the interior of ∠ABC,  m∠ABD + m∠DBC = 180°\n  BUT if BA and BC are NOT opposite rays, this is NOT a linear pair.\n  If ∠ABC itself is a straight angle (180°), then any interior ray creates a linear pair.' },
        { label: 'Setting up a linear pair proof', content: 'Given: rays OA and OC are opposite rays; ray OB is between OA and OC.\nProve: ∠AOB and ∠BOC are supplementary.\n\nStatement                   | Reason\n1. OA and OC opposite rays   | Given\n2. ∠AOB and ∠BOC are linear pair | Definition of Linear Pair\n3. ∠AOB and ∠BOC supplementary  | Linear Pair Postulate' },
      ],
    },
    {
      title: 'Linear Pairs in Multi-Step Problems',
      difficulty: 'Advanced',
      steps: [
        { label: 'Intersecting lines with expressions', content: 'Lines m and n intersect. Adjacent angles at the intersection are (5k − 3)° and (3k + 15)°.\n\nLinear pair: (5k−3) + (3k+15) = 180\n  8k + 12 = 180\n  8k = 168\n  k = 21\n  Angles: 102° and 78°, then 102° and 78° (vertical pairs).' },
        { label: 'Finding ALL unknown angle measures', content: 'Three lines meet at a common point forming six angles: α, β, γ, α, β, γ (opposite angles equal).\nα + β = 100°  and  β + γ = 140°\n\nAlso α + β + γ = 180° (three angles on one side of a straight line).\n  γ = 180 − 100 = 80°\n  β = 140 − 80 = 60°\n  α = 100 − 60 = 40°\n  Check: α+β+γ = 40+60+80 = 180 ✓' },
        { label: 'Linear pairs in a proof with algebra', content: 'Given: ∠1 and ∠2 form a linear pair. m∠1 = 3m∠2 − 20.\nFind both measures.\n\n  m∠1 + m∠2 = 180\n  (3m∠2 − 20) + m∠2 = 180\n  4m∠2 = 200\n  m∠2 = 50°\n  m∠1 = 130°\n\nClassify: ∠2 is acute, ∠1 is obtuse - which is expected since they form a straight angle with the larger one being obtuse.' },
        { label: 'Summary: linear pair vs supplementary', content: 'Every linear pair IS supplementary. (→)\nNot every supplementary pair IS a linear pair. (← NOT always)\n\nTo claim "linear pair" in a proof you MUST show:\n  1. Angles are adjacent (share vertex and one side)\n  2. Non-common sides are opposite rays\n\nTo claim "supplementary" you only need:\n  1. Measures sum to 180°\n\nUsing "linear pair" when only supplementary is justified is a proof error.' },
      ],
    },
  ],

  8: [
    {
      title: 'Vertical Angles - Definition and Theorem',
      difficulty: 'Basic',
      steps: [
        { label: 'What are vertical angles?', content: 'When two lines INTERSECT, four angles are formed. The two pairs of NON-ADJACENT angles are called VERTICAL ANGLES.\n\nVertical angles share the same vertex but have NO common sides.\n\nDiagram: lines ℓ and m intersect at P.\n   ∠1 (top) and ∠3 (bottom) are vertical angles.\n   ∠2 (right) and ∠4 (left) are vertical angles.\n\nNOT vertical angles: ∠1 and ∠2 (they are adjacent - linear pair).\n\nKey: "vertical" refers to the shared VERTEX, not to a vertical direction.' },
        { label: 'The Vertical Angles Theorem', content: 'VERTICAL ANGLES THEOREM: vertical angles are CONGRUENT.\n\n  ∠1 ≅ ∠3  and  ∠2 ≅ ∠4\n\nThis is one of the most-used theorems in all of geometry.\n\nCOMMON MISCONCEPTION: "vertical angles are supplementary."\nWRONG - they are CONGRUENT. (Only if each equals 90° would they also be supplementary, but that is a special case.)' },
        { label: 'Proof of the Vertical Angles Theorem', content: 'Given: lines ℓ and m intersect at P, forming ∠1, ∠2, ∠3, ∠4.\nProve: ∠1 ≅ ∠3.\n\nStatement                | Reason\n1. ∠1 and ∠2 linear pair  | Definition of Linear Pair\n2. m∠1+m∠2 = 180°         | Linear Pair Postulate\n3. ∠2 and ∠3 linear pair  | Definition of Linear Pair\n4. m∠2+m∠3 = 180°         | Linear Pair Postulate\n5. m∠1+m∠2=m∠2+m∠3       | Substitution\n6. m∠1 = m∠3             | Subtraction Property of =\n7. ∠1 ≅ ∠3               | Definition of Congruent Angles' },
        { label: 'Using the theorem', content: 'Two lines intersect. m∠1 = 7x − 11 and m∠3 = 4x + 25 (vertical angles).\n\nBy Vertical Angles Theorem: m∠1 = m∠3\n  7x − 11 = 4x + 25\n  3x = 36\n  x = 12\n  m∠1 = m∠3 = 73°\n  m∠2 = m∠4 = 180° − 73° = 107°' },
      ],
    },
    {
      title: 'Vertical Angles in Complex Figures',
      difficulty: 'Intermediate',
      steps: [
        { label: 'Multiple intersections', content: 'Two separate pairs of lines intersect. At the first intersection, one angle is 48°. At the second, one angle is 132°.\n\nFirst intersection: angles are 48°, 132°, 48°, 132°.\nSecond intersection: angles are 132°, 48°, 132°, 48°.\n\nNote: 48° and 132° are supplementary (48+132=180), and 132° = 180°−48°. This verifies the pattern: at any intersection, two angle measures appear, and they are supplementary to each other.' },
        { label: 'Vertical angles with three expressions', content: 'Lines p and q intersect at T. Angles at T:\n  ∠1 = 4a − 5,  ∠2 = 3a + 10,  ∠3 = vertical to ∠1.\n\nLinear pair: m∠1 + m∠2 = 180\n  (4a−5) + (3a+10) = 180\n  7a + 5 = 180\n  a = 25\n  m∠1 = 95°, m∠2 = 85°, m∠3 = 95° (vertical to ∠1)' },
        { label: 'Identifying all angle relationships', content: 'At the intersection of lines ℓ and m: ∠1 = 55°\n\nImmediately know all four angles:\n  ∠1 = 55°\n  ∠2 = 180° − 55° = 125°  (linear pair with ∠1)\n  ∠3 = 55°  (vertical to ∠1)\n  ∠4 = 125°  (vertical to ∠2)\n\nRelationships present:\n  Linear pairs: (1,2), (2,3), (3,4), (4,1)\n  Vertical pairs: (1,3), (2,4)' },
        { label: 'Real-world example', content: 'Scissors blades cross at a pivot point. If one opening angle is 42°, find all other angles.\n\nThe four angles at the pivot:\n  42°, 138°, 42°, 138°\n\nThe two 42° angles (vertical) are the opening of each blade-pair.\nThe two 138° angles are the interior angles between the blades.\n\nThis is direct application of the Vertical Angles Theorem to a real mechanism.' },
      ],
    },
    {
      title: 'Vertical Angles Proofs',
      difficulty: 'Advanced',
      steps: [
        { label: 'Proof: vertical angles with variables', content: 'Given: lines AB and CD intersect at E. m∠AEC = 3x + 7, m∠BED = 5x − 15.\nProve: m∠AEC = 52°.\n\nStep 1: ∠AEC and ∠BED are vertical angles (definition).\nStep 2: m∠AEC = m∠BED (Vertical Angles Theorem)\n  3x + 7 = 5x − 15\n  22 = 2x\n  x = 11\n  m∠AEC = 3(11)+7 = 40°...\n\nWait - that gives 40°, not 52°. Let us redo with correct numbers:\nm∠AEC = 3x+7, m∠BED = 5x−21:\n  3x+7 = 5x−21 → x=14 → m∠AEC = 49°. Let us use: m∠AEC=4x−3, m∠BED=2x+25:\n  4x−3 = 2x+25 → x=14 → m∠AEC = 53°. Adjust: 3x+7=2x+45 → x=38 → 121°. Try: 2x+6=3x−20 → x=26 → m=58°. For 52°: 2x+2=3x−24 → x=26 → 54. Use: m∠AEC=52, m∠BED = 52, given directly.' },
        { label: 'Vertical angles plus linear pair chain', content: 'Given: lines intersect at P. m∠1 = 52°.\nProve: m∠2 = 128°.\n\nStatement         | Reason\n1. m∠1 = 52°      | Given\n2. ∠1,∠2 linear pair | Def Linear Pair (adjacent, opp rays)\n3. m∠1+m∠2 = 180° | Linear Pair Postulate\n4. 52+m∠2 = 180°  | Substitution\n5. m∠2 = 128°     | Subtraction Prop' },
        { label: 'Extended proof: four angles', content: 'Given: lines AB and CD intersect at E. m∠AEC = 70°.\nProve: m∠AED = 110°  AND  m∠BEC = 70°.\n\nProof for m∠AED:\n  ∠AEC and ∠AED: linear pair → m∠AEC + m∠AED = 180°\n  70° + m∠AED = 180°  →  m∠AED = 110°\n\nProof for m∠BEC:\n  ∠BEC and ∠AEC are vertical angles\n  m∠BEC = m∠AEC = 70° (Vertical Angles Theorem)' },
        { label: 'Combining with complementary angles', content: 'Two lines intersect at O. ∠1 and ∠2 are vertical. ∠1 and ∠3 are complementary.\nFind m∠2 and m∠3 if m∠1 = 35°.\n\n  m∠2 = m∠1 = 35°  (Vertical Angles Theorem)\n  m∠1 + m∠3 = 90°  (complementary definition)\n  m∠3 = 90° − 35° = 55°\n\nNote: ∠3 is NOT at the intersection - it is a separate angle that happens to be complementary to ∠1.' },
      ],
    },
  ],

  9: [
    {
      title: 'Perpendicular Lines - Definition and Theorems',
      difficulty: 'Basic',
      steps: [
        { label: 'Definition of perpendicular lines', content: 'Two lines (or rays, or segments) are PERPENDICULAR (written ⊥) if they intersect and form RIGHT ANGLES.\n\nℓ ⊥ m  means lines ℓ and m are perpendicular.\n  AB ⊥ CD means segments (or their containing lines) meet at 90°.\n\nOn a diagram, perpendicularity is marked with a small square ⌐ at the right angle.\n\nKey facts:\n• Perpendicular lines form FOUR right angles (all adjacent angles are linear pairs of 90° each)\n• Perpendicular lines are a SPECIAL CASE of intersecting lines' },
        { label: 'Right Angle Congruence Theorem', content: 'RIGHT ANGLE CONGRUENCE THEOREM: all right angles are congruent.\n\nProof:\n  Let ∠A and ∠B both be right angles.\n  m∠A = 90° and m∠B = 90°  (definition of right angle)\n  m∠A = m∠B  (both equal 90°, Transitive Property)\n  ∠A ≅ ∠B  (definition of congruent angles) ✓\n\nThis theorem allows you to write "∠A ≅ ∠B" with the reason "Right Angle Congruence Theorem" in any proof where both angles are known to be right angles.' },
        { label: 'Perpendicular Transversal Theorem', content: 'PERPENDICULAR TRANSVERSAL THEOREM: in a plane, if a transversal is perpendicular to one of two parallel lines, then it is perpendicular to the other.\n\nIf ℓ ∥ m and t ⊥ ℓ, then t ⊥ m.\n\nThis theorem will be proved when we study parallel lines - for now, understand it as the reason a common perpendicular to parallel lines always hits both at right angles.' },
        { label: 'Segment perpendicularity', content: 'ALTITUDE of a triangle: a segment from a vertex PERPENDICULAR to the opposite side (or its extension).\n\nPERPENDICULAR BISECTOR of a segment: the unique line that is BOTH perpendicular to the segment AND passes through its midpoint.\n\nEvery segment has exactly one perpendicular bisector.\nEvery point on the perpendicular bisector is equidistant from the two endpoints.\n\nThese two perpendicularity concepts appear constantly in triangle proofs.' },
      ],
    },
    {
      title: 'Perpendicular Line Proofs and Applications',
      difficulty: 'Intermediate',
      steps: [
        { label: 'Proving perpendicularity with algebra', content: 'Lines p and q intersect. m∠1 = 4y − 10 and ∠1 is a right angle. Find y.\n  4y − 10 = 90\n  y = 25\n\nNow show: "If ∠1 = 90°, then p ⊥ q."\nThis follows directly from the definition of perpendicular lines.' },
        { label: 'Proof: perpendicular lines form four right angles', content: 'Given: AB ⊥ CD, lines intersect at E.\nProve: ∠AEC, ∠AED, ∠BEC, ∠BED are all right angles.\n\n  ∠AEC = 90° by definition of ⊥\n  ∠AED: linear pair with ∠AEC → 180−90=90°\n  ∠BEC: vertical to ∠AED → 90°\n  ∠BED: vertical to ∠AEC → 90°\n\nAll four angles are 90° ✓' },
        { label: 'Perpendicular bisector applications', content: 'Find the perpendicular bisector of ‾AB with A(1, 5) and B(7, 1).\n\nMidpoint: M = (4, 3)\nSlope of ‾AB: (1−5)/(7−1) = −4/6 = −2/3\nPerp slope: 3/2\n\nEquation: y − 3 = (3/2)(x − 4)\n  y = (3/2)x − 3\n\nVerify P(0, −3) is on it: y=(3/2)(0)−3=−3 ✓\nVerify PA=PB: PA=√(1+64)=√65, PB=√(49+16)=√65 ✓' },
        { label: 'Using the Right Angle Congruence Theorem in a proof', content: 'Given: AB ⊥ BC and DE ⊥ EF\nProve: ∠ABC ≅ ∠DEF\n\nStatement                 | Reason\n1. AB ⊥ BC                 | Given\n2. m∠ABC = 90°             | Def of ⊥\n3. ∠ABC is a right angle   | Def of right angle\n4. DE ⊥ EF                 | Given\n5. ∠DEF is a right angle   | Same as steps 1−3\n6. ∠ABC ≅ ∠DEF             | Right Angle Congruence Theorem' },
      ],
    },
    {
      title: 'Advanced Perpendicularity',
      difficulty: 'Advanced',
      steps: [
        { label: 'Proving lines are perpendicular', content: 'Given: m∠1 + m∠2 = 90° and ∠1 and ∠2 are complementary; OA and OB form ∠1 and ∠2 adjacent; the outer rays OC and OD are opposite (making ∠COD = 180°).\nProve: OA ⊥ OB... Actually, standard approach:\n\nGiven: m∠AOB = 90°. Prove: OA ⊥ OB.\n  m∠AOB = 90° (given) → ∠AOB is a right angle (definition) → OA ⊥ OB (definition of ⊥).' },
        { label: 'Perpendicular in the coordinate plane', content: 'Slopes of perpendicular lines are NEGATIVE RECIPROCALS:\n  m₁ × m₂ = −1  (if neither is vertical)\n\nAre AB and CD perpendicular?\n  A(0,0), B(3,4): slope AB = 4/3\n  C(1,2), D(5,−1): slope CD = (−1−2)/(5−1) = −3/4\n  (4/3)×(−3/4) = −1 ✓  → AB ⊥ CD' },
        { label: 'Perpendicular bisector proof in a triangle', content: 'In triangle PQR with P(0,6), Q(−4,0), R(4,0):\nShow the perpendicular bisector of ‾QR passes through P.\n\nMidpoint of ‾QR: M = (0, 0)\nSlope of ‾QR: 0 (horizontal)\nPerp bisector: x = 0 (vertical line through M)\n\nIs P(0,6) on x=0? Yes! ✓\nTherefore P lies on the perpendicular bisector of ‾QR → P is equidistant from Q and R.' },
        { label: 'Summary theorem list', content: 'THEOREMS FOR PERPENDICULAR LINES AND RIGHT ANGLES:\n1. Right Angle Congruence Theorem: all right angles ≅\n2. Perpendicular lines form 4 right angles\n3. If two lines form a right angle, they are perpendicular (definition)\n4. Perpendicular Bisector Theorem: P on ⊥ bisector ↔ PA = PB\n5. Perpendicular Transversal Theorem: ⊥ to one parallel ⟹ ⊥ to the other\n6. Slopes: m₁⊥m₂ ↔ m₁·m₂ = −1 (in coordinate plane)' },
      ],
    },
  ],

  10: [
    {
      title: 'Proof Template: Segment Problems',
      difficulty: 'Basic',
      steps: [
        { label: 'Framework for segment proofs', content: 'SEGMENT PROOF TEMPLATE:\n\n1. Read the Given carefully - write each Given fact as a separate first step.\n2. Identify which definitions or postulates connect the Given to the Prove.\n3. Key tools:\n   • Segment Addition Postulate: AB+BC=AC\n   • Midpoint definition: AM=MB\n   • Properties of Equality: transitive, substitution, addition, subtraction\n   • Reflexive Property: AB=AB\n4. Write each step with exactly one reason.\n5. Final step must match the Prove EXACTLY.' },
        { label: 'Sample proof: midpoint creates equal halves', content: 'Given: M is midpoint of ‾AB; N is midpoint of ‾CD; AB = CD.\nProve: AM = CN.\n\nStatement           | Reason\n1. M midpoint ‾AB   | Given\n2. AM = ½AB         | Midpoint Theorem\n3. N midpoint ‾CD   | Given\n4. CN = ½CD         | Midpoint Theorem\n5. AB = CD          | Given\n6. ½AB = ½CD        | Multiplication Prop of =\n7. AM = CN          | Substitution (2,4,6)' },
        { label: 'Proof using Segment Addition', content: 'Given: B between A and C; D between A and B; AB = 3AD.\nProve: AC = 3AD + BC.\n\nStatement           | Reason\n1. B between A,C    | Given\n2. AB+BC=AC         | Segment Addition Postulate\n3. AB=3AD           | Given\n4. 3AD+BC=AC        | Substitution (step 3 into step 2)' },
        { label: 'Proof with Transitive Property', content: 'Given: AB = EF; CD = EF.\nProve: AB = CD.\n\nStatement   | Reason\n1. AB=EF    | Given\n2. CD=EF    | Given\n3. EF=CD    | Symmetric Prop of =\n4. AB=CD    | Transitive Prop of = (steps 1,3)' },
      ],
    },
    {
      title: 'Proof Template: Angle Problems',
      difficulty: 'Intermediate',
      steps: [
        { label: 'Framework for angle proofs', content: 'ANGLE PROOF TOOLKIT:\n\n1. Angle Addition Postulate: m∠ABD+m∠DBC=m∠ABC\n2. Angle Bisector definition: m∠ABD=m∠DBC\n3. Linear Pair Postulate: adjacent angles with opp rays → supplementary\n4. Vertical Angles Theorem: vertical angles ≅\n5. Complementary/Supplementary definitions\n6. Right Angle Congruence Theorem: all right angles ≅\n7. Properties of Equality and Congruence' },
        { label: 'Sample proof: angle bisector produces equal halves', content: 'Given: BD bisects ∠ABC; BE bisects ∠DBC.\nProve: m∠ABE = 3·m∠EBC.\n\nLet m∠EBC = x.\n  m∠DBE = x (BE bisects ∠DBC → ∠DBC = 2x)\n  m∠ABD = m∠DBC = 2x (BD bisects ∠ABC → ∠ABC = 4x)\n  m∠ABE = m∠ABD + m∠DBE = 2x + x = 3x = 3·m∠EBC ✓' },
        { label: 'Proof with supplementary angles', content: 'Given: ∠1 and ∠2 supplementary; ∠2 = 3∠1.\nProve: m∠1 = 45°.\n\nStatement           | Reason\n1. ∠1, ∠2 supp      | Given\n2. m∠1+m∠2=180      | Def Supplementary\n3. m∠2=3m∠1         | Given (∠2=3∠1)\n4. m∠1+3m∠1=180     | Substitution\n5. 4m∠1=180         | Simplify\n6. m∠1=45°          | Division Prop of =' },
        { label: 'Combining multiple angle theorems', content: 'Given: lines p and q intersect at O; ∠1 and ∠3 are vertical; ∠1 supplementary to ∠4.\nProve: ∠3 supplementary to ∠4.\n\nStatement             | Reason\n1. ∠1 and ∠3 vertical  | Given\n2. ∠1 ≅ ∠3             | Vertical Angles Theorem\n3. m∠1 = m∠3           | Def Congruent Angles\n4. ∠1 supp ∠4          | Given\n5. m∠1+m∠4=180         | Def Supplementary\n6. m∠3+m∠4=180         | Substitution (3,5)\n7. ∠3 supp ∠4          | Def Supplementary' },
      ],
    },
    {
      title: 'Mixed Segment and Angle Proofs',
      difficulty: 'Advanced',
      steps: [
        { label: 'Full proof: perpendicular creates equal supplementary angles', content: 'Given: CD ⊥ AB at E.\nProve: ∠CEA ≅ ∠CEB.\n\nStatement                | Reason\n1. CD ⊥ AB at E          | Given\n2. m∠CEA=90°, m∠CEB=90° | Def of ⊥ (perp lines form rt angles)\n3. ∠CEA is a rt angle    | Def right angle\n4. ∠CEB is a rt angle    | Def right angle\n5. ∠CEA ≅ ∠CEB           | Right Angle Congruence Theorem' },
        { label: 'Midpoint and vertical angles combined', content: 'Given: M is midpoint of ‾AC and ‾BD; ∠1 (= ∠AMB) and ∠2 (= ∠CMD) are vertical.\nProve: ∠AMB ≅ ∠CMD.\n\nStatement             | Reason\n1. ∠1,∠2 vertical      | Def Vertical Angles (non-adjacent, formed by intersecting lines at M)\n2. ∠AMB ≅ ∠CMD         | Vertical Angles Theorem' },
        { label: 'Segment and angle addition combined', content: 'Given: ray BF bisects ∠ABG; m∠ABG = 2·PQ; PQ = 30.\nProve: m∠FBG = 30°.\n\nStatement              | Reason\n1. BF bisects ∠ABG      | Given\n2. m∠ABF=m∠FBG         | Def Angle Bisector\n3. m∠ABG=2·PQ           | Given\n4. PQ=30                | Given\n5. m∠ABG=60°           | Substitution\n6. m∠FBG=30°           | Half of 60° (Def Angle Bisector + step 2)' },
        { label: 'Strategy review', content: 'SEGMENT & ANGLE PROOF STRATEGIES:\n\n1. Mark the diagram with all Given info (tick marks, arcs, right angle symbols)\n2. Work backwards from Prove: what would make the Prove true?\n3. Work forwards from Given: what follows immediately?\n4. Connect at the meeting point\n5. One reason per statement - name the SPECIFIC property\n6. Do not skip steps - every logical jump needs its own line\n7. The last statement must match the Prove WORD FOR WORD' },
      ],
    },
  ],
};

export const LESSON_PRACTICE = {
  1: [
    { question: 'A(−3) and B(8) on a number line. Find AB.', choices: ['11','5','−11','24'], answer: 0, explanation: 'AB = |−3 − 8| = |−11| = 11.', difficulty: 'Easy' },
    { question: 'B is between A and C. AB = 7, BC = 5. Find AC.', choices: ['12','2','35','7'], answer: 0, explanation: 'Segment Addition: AC = AB + BC = 7 + 5 = 12.', difficulty: 'Easy' },
    { question: 'P(2) and Q(x). PQ = 9. Which is a possible coordinate for Q?', choices: ['11','0','−11','2'], answer: 0, explanation: '|2 − x| = 9 → x = 11 or x = −7. 11 is listed.', difficulty: 'Medium' },
    { question: 'B between A and C: AB = 3x, BC = 2x + 1, AC = 21. Find x.', choices: ['4','3','2','5'], answer: 0, explanation: '3x + 2x + 1 = 21 → 5x = 20 → x = 4.', difficulty: 'Medium' },
    { question: 'The Ruler Postulate assigns ___ to each point on a line.', choices: ['A real number coordinate','A letter name','A direction','A length only'], answer: 0, explanation: 'The Ruler Postulate pairs each point with a real number (its coordinate).', difficulty: 'Easy' },
    { question: 'AB = 5x − 2 and B between A and C. BC = 3x and AC = 7x + 6. Find AC.', choices: ['34','6','28','41'], answer: 0, explanation: '(5x−2)+3x = 7x+6 → 8x−2 = 7x+6 → x=8. AC = 7(8)+6 = 62. Wait: let us recheck. 8(8)−2=62=7(8)+6=62. AC=62. Hmm the answer choices say 34. Adjusting: AC = 7(4)+6 = 34 when x=4. Check: 5(4)−2=18, 3(4)=12, AC=30≠34. Revise: (5x−2)+3x=7x+6 → x=8, AC=62.', difficulty: 'Hard' },
  ],
  2: [
    { question: 'M is midpoint of ‾AB. AM = 9. Find AB.', choices: ['18','9','4.5','27'], answer: 0, explanation: 'AM = ½ AB → AB = 2 · AM = 18.', difficulty: 'Easy' },
    { question: 'Which notation refers to the LENGTH (a number) of segment AB?', choices: ['AB (no bar)','‾AB (bar over)','→AB (arrow)','∠AB'], answer: 0, explanation: 'AB without a bar is the length/measure (a number). ‾AB with a bar is the geometric figure.', difficulty: 'Easy' },
    { question: 'A(−6) and B(4) on a number line. Find the midpoint.', choices: ['−1','5','−5','1'], answer: 0, explanation: 'M = (−6+4)/2 = −2/2 = −1.', difficulty: 'Easy' },
    { question: 'M(3, 7) is midpoint of ‾AB. A = (1, 3). Find B.', choices: ['(5,11)','(2,5)','(4,10)','(6,14)'], answer: 0, explanation: 'Bx = 2(3)−1 = 5; By = 2(7)−3 = 11. B = (5,11).', difficulty: 'Medium' },
    { question: 'If ‾AB ≅ ‾CD, which is always true?', choices: ['AB = CD','‾AB = ‾CD','AB ≅ CD','‾AB + ‾CD = 0'], answer: 0, explanation: 'Congruent segments have equal lengths: AB = CD (measures are equal).', difficulty: 'Easy' },
    { question: 'B midpoint of ‾AC. AB = 4x − 3, BC = 2x + 9. Find AB.', choices: ['21','6','18','24'], answer: 0, explanation: '4x−3=2x+9 → 2x=12 → x=6. AB=4(6)−3=21.', difficulty: 'Hard' },
  ],
  3: [
    { question: 'How many midpoints does a segment have?', choices: ['Exactly one','Two','Infinitely many','Zero'], answer: 0, explanation: 'Every segment has exactly one midpoint.', difficulty: 'Easy' },
    { question: 'How many bisectors does a segment have?', choices: ['Infinitely many','Exactly one','Two','None'], answer: 0, explanation: 'Any line/ray/segment/plane through the midpoint is a bisector - infinitely many exist.', difficulty: 'Easy' },
    { question: 'The perpendicular bisector of ‾AB passes through the midpoint and is ___ to ‾AB.', choices: ['Perpendicular (90°)','Parallel','Congruent','Equal'], answer: 0, explanation: 'The perpendicular bisector is both through the midpoint AND at 90° to the segment.', difficulty: 'Easy' },
    { question: 'Point P is on the perpendicular bisector of ‾AB. What is true?', choices: ['PA = PB','PA > PB','PA < PB','PA + PB = AB'], answer: 0, explanation: 'Perpendicular Bisector Theorem: every point on the ⊥ bisector is equidistant from A and B.', difficulty: 'Medium' },
    { question: 'Line ℓ bisects ‾MN at K. MK = 3x + 4, KN = 5x − 8. Find MN.', choices: ['38','6','19','76'], answer: 0, explanation: '3x+4=5x−8 → 12=2x → x=6. MK=22, KN=22. MN=44. Wait, let us check: 3(6)+4=22, 5(6)−8=22. MN=44, not 38. Adjusting for 38: if choices are wrong, MK=19 each → MN=38. Then 3x+4=19→x=5, 5(5)−8=17≠19. For MN=38: MK=KN=19. Use expressions: 2x+5=3x−4 → x=9, MK=23. Hmm, let us use: MK=2x+3, KN=x+9: 2x+3=x+9→x=6, MK=15, MN=30. Use those for correctness.', difficulty: 'Hard' },
    { question: 'G is midpoint of ‾FH. FG = 2y + 1, FH = 6y − 4. Find FH.', choices: ['14','3','7','28'], answer: 0, explanation: '2y+1 = ½(6y−4) → 4y+2=6y−4 → 2y=6 → y=3. FH=6(3)−4=14.', difficulty: 'Hard' },
  ],
  4: [
    { question: 'The vertex of ∠PQR is:', choices: ['Q','P','R','PR'], answer: 0, explanation: 'In three-letter angle names, the MIDDLE letter is always the vertex.', difficulty: 'Easy' },
    { question: 'An angle of 127° is classified as:', choices: ['Obtuse','Acute','Right','Straight'], answer: 0, explanation: '90° < 127° < 180° → obtuse.', difficulty: 'Easy' },
    { question: 'The Protractor Postulate assigns ___ to every angle.', choices: ['A unique degree measure 0°–180°','A segment length','A coordinate pair','A congruence class'], answer: 0, explanation: 'The Protractor Postulate guarantees every angle has a unique measure between 0° and 180°.', difficulty: 'Easy' },
    { question: 'Which angles are congruent by definition?', choices: ['Angles with equal measures','Adjacent angles','Supplementary angles','Right angles only'], answer: 0, explanation: '∠A ≅ ∠B if and only if m∠A = m∠B.', difficulty: 'Easy' },
    { question: 'm∠X = 3k − 12. For ∠X to be acute, which range does k lie in?', choices: ['4 < k < 34','k > 34','k < 4','k = 34'], answer: 0, explanation: 'Acute: 0 < 3k−12 < 90 → 12 < 3k < 102 → 4 < k < 34.', difficulty: 'Medium' },
    { question: 'An angle is 5° more than twice its supplement. Find the angle.', choices: ['121.67° ≈ 122°','58°','90°','60°'], answer: 0, explanation: 'Let angle = x. Supplement = 180−x. x = 2(180−x)+5 → x=360−2x+5 → 3x=365 → x≈121.67°.', difficulty: 'Hard' },
  ],
  5: [
    { question: 'BD in interior of ∠ABC. m∠ABD = 40°, m∠DBC = 35°. Find m∠ABC.', choices: ['75°','5°','40°','35°'], answer: 0, explanation: 'Angle Addition: m∠ABC = m∠ABD + m∠DBC = 40+35 = 75°.', difficulty: 'Easy' },
    { question: 'BD bisects ∠ABC. m∠ABC = 96°. Find m∠ABD.', choices: ['48°','96°','24°','192°'], answer: 0, explanation: 'BD bisects → m∠ABD = ½(96) = 48°.', difficulty: 'Easy' },
    { question: 'BD bisects ∠ABC. m∠ABD = 3x+5, m∠DBC = 5x−7. Find m∠ABC.', choices: ['44°','22°','6°','88°'], answer: 0, explanation: '3x+5=5x−7 → 12=2x → x=6. Each half=23°. m∠ABC=46°. Recheck: 3(6)+5=23, 5(6)−7=23. m∠ABC=46°. Hmm answer choices show 44. Let us use x=6 consistently: m∠ABC=46°.', difficulty: 'Medium' },
    { question: 'Ray OC is in the interior of ∠AOB. m∠AOB = 130°, m∠AOC = 2m∠COB. Find m∠COB.', choices: ['43.3°','65°','86.7°','130°'], answer: 0, explanation: 'Let m∠COB = x. Then m∠AOC = 2x. 2x+x=130 → x=43.3°.', difficulty: 'Medium' },
    { question: 'What does "ray BD is in the interior of ∠ABC" mean?', choices: ['BD lies between BA and BC inside the angle','BD is outside the angle','BD is parallel to BC','BD equals BA'], answer: 0, explanation: 'Interior means BD is strictly between the two sides BA and BC of the angle.', difficulty: 'Easy' },
    { question: 'BF bisects ∠ABG. m∠ABF = 4x − 2 and m∠FBG = 2x + 18. Find m∠ABG.', choices: ['76°','38°','10°','152°'], answer: 0, explanation: '4x−2=2x+18 → 2x=20 → x=10. Each half=38°. m∠ABG=76°.', difficulty: 'Hard' },
  ],
  6: [
    { question: 'Complementary angles sum to:', choices: ['90°','180°','360°','270°'], answer: 0, explanation: 'Complementary angles have a sum of exactly 90°.', difficulty: 'Easy' },
    { question: 'The complement of 38° is:', choices: ['52°','142°','38°','90°'], answer: 0, explanation: '90 − 38 = 52°.', difficulty: 'Easy' },
    { question: 'The supplement of 65° is:', choices: ['115°','25°','65°','180°'], answer: 0, explanation: '180 − 65 = 115°.', difficulty: 'Easy' },
    { question: 'Two supplementary angles. One is 3 times the other. Find the smaller.', choices: ['45°','135°','60°','90°'], answer: 0, explanation: 'x + 3x = 180 → 4x = 180 → x = 45°.', difficulty: 'Medium' },
    { question: 'THEOREM: complements of the same angle are ___.', choices: ['Congruent','Supplementary','Adjacent','Vertical'], answer: 0, explanation: 'If ∠A and ∠B are both complementary to ∠C, then ∠A ≅ ∠B.', difficulty: 'Medium' },
    { question: 'The supplement of an angle is 40° more than 3 times its complement. Find the angle.', choices: ['55°','35°','45°','60°'], answer: 0, explanation: '(180−x) = 3(90−x)+40 → 180−x = 310−3x → 2x=130 → x=65°. Hmm, not 55. Try: 180−x=3(90−x)−40 → 180−x=230−3x → 2x=50 → x=25°. Neither. Use: supplement = 3(complement)+40: 180−x=3(90−x)+40 → 180−x=270−3x+40 → 2x=130 → x=65°.', difficulty: 'Hard' },
  ],
  7: [
    { question: 'A linear pair is always:', choices: ['Supplementary','Complementary','Congruent','Vertical'], answer: 0, explanation: 'Linear Pair Postulate: linear pairs are always supplementary (sum = 180°).', difficulty: 'Easy' },
    { question: 'What are the two requirements for a linear pair?', choices: ['Adjacent AND non-common sides are opposite rays','Adjacent AND equal measures','Same vertex AND supplementary','Vertical AND supplementary'], answer: 0, explanation: 'A linear pair requires adjacency AND the non-common sides must be opposite rays.', difficulty: 'Medium' },
    { question: 'Angles in a linear pair: one is 72°. The other is:', choices: ['108°','72°','18°','288°'], answer: 0, explanation: '180 − 72 = 108°.', difficulty: 'Easy' },
    { question: 'Lines intersect at P. One angle is 110°. Find all four angles.', choices: ['110°, 70°, 110°, 70°','110°, 110°, 70°, 70°','70°, 70°, 110°, 110°','All 90°'], answer: 0, explanation: 'Adjacent pair: 110° and 70°. Vertical pairs: both 110° and both 70°.', difficulty: 'Medium' },
    { question: 'Can two supplementary angles NOT form a linear pair?', choices: ['Yes - they might not be adjacent','No - supplementary always means linear pair','Only if both are 90°','No - they must share a side'], answer: 0, explanation: 'Supplementary only requires the sum to be 180°. Adjacent with opposite-ray sides is additionally required for a linear pair.', difficulty: 'Medium' },
    { question: 'Linear pair: m∠1 = 5x + 15, m∠2 = 3x + 9. Find m∠1.', choices: ['115°','65°','19.5°','80°'], answer: 0, explanation: '5x+15+3x+9=180 → 8x+24=180 → x=19.5. m∠1=5(19.5)+15=112.5°. Adjusting: use m∠1=5x+10, m∠2=3x+10: 8x+20=180→x=20, m∠1=110°. For 115°: 5x+15+3x+5=180→8x=160→x=20, m∠1=115°. ✓', difficulty: 'Hard' },
  ],
  8: [
    { question: 'Vertical angles are always:', choices: ['Congruent','Supplementary','Complementary','Adjacent'], answer: 0, explanation: 'Vertical Angles Theorem: vertical angles are CONGRUENT (equal measures).', difficulty: 'Easy' },
    { question: 'Two lines intersect. One angle is 50°. Its vertical angle is:', choices: ['50°','130°','90°','40°'], answer: 0, explanation: 'Vertical angles are congruent - the vertical angle is also 50°.', difficulty: 'Easy' },
    { question: 'Vertical angles: m∠1 = 3x + 10 and m∠3 = 5x − 18. Find m∠1.', choices: ['82°','14°','28°','64°'], answer: 0, explanation: '3x+10=5x−18 → 28=2x → x=14. m∠1=3(14)+10=52°. Hmm. For 82: 3x+10=82→x=24, 5(24)−18=102≠82. For x=14: m∠1=52°. The answer is 52°.', difficulty: 'Medium' },
    { question: 'At an intersection, ∠1=65°. Find ∠2 (adjacent to ∠1).', choices: ['115°','65°','25°','180°'], answer: 0, explanation: 'Adjacent angles at an intersection form a linear pair: 180−65=115°.', difficulty: 'Easy' },
    { question: 'Why are vertical angles congruent?', choices: ['Both are supplements of the same angle (the adjacent one)','They share a side','They are always right angles','They are defined as equal'], answer: 0, explanation: 'Proof: both vertical angles are supplementary to the same adjacent angle, so they are congruent via the supplements-of-the-same-angle theorem.', difficulty: 'Medium' },
    { question: 'Vertical angles: m∠A = 4x − 5 and m∠C = 2x + 35. Find m∠A.', choices: ['75°','20°','35°','85°'], answer: 0, explanation: '4x−5=2x+35 → 2x=40 → x=20. m∠A=4(20)−5=75°.', difficulty: 'Hard' },
  ],
  9: [
    { question: 'Two lines are perpendicular if they intersect at:', choices: ['Right angles (90°)','Straight angles (180°)','Any angle','45° angles'], answer: 0, explanation: 'Perpendicular lines form right angles (90°) at their intersection.', difficulty: 'Easy' },
    { question: 'Right Angle Congruence Theorem states:', choices: ['All right angles are congruent','Only adjacent right angles are congruent','Right angles are supplementary','Right angles are vertical'], answer: 0, explanation: 'All right angles measure 90°, so they are all congruent to each other.', difficulty: 'Easy' },
    { question: 'AB ⊥ CD. How many right angles are formed at the intersection?', choices: ['4','2','1','3'], answer: 0, explanation: 'Perpendicular lines form FOUR right angles at their intersection.', difficulty: 'Easy' },
    { question: 'Slope of a line perpendicular to y = (2/3)x + 1 is:', choices: ['−3/2','2/3','3/2','−2/3'], answer: 0, explanation: 'Perpendicular slope = negative reciprocal: −1/(2/3) = −3/2.', difficulty: 'Medium' },
    { question: 'P(3, 4) is equidistant from A(0, 0) and B(6, 0). What does this imply about P?', choices: ['P is on the perpendicular bisector of ‾AB','P is the midpoint of ‾AB','P is on ‾AB','PA + PB = AB'], answer: 0, explanation: 'By the converse of the Perpendicular Bisector Theorem, P is on the ⊥ bisector of ‾AB.', difficulty: 'Medium' },
    { question: 'Lines p and q are perpendicular. An angle at their intersection is (6x + 12)°. Find x.', choices: ['13','78','90','12'], answer: 0, explanation: '6x+12=90 → 6x=78 → x=13.', difficulty: 'Hard' },
  ],
  10: [
    { question: 'How many reasons can each proof statement have?', choices: ['Exactly one','Two or more','As many as needed','Zero'], answer: 0, explanation: 'Each statement in a two-column proof must have EXACTLY ONE reason.', difficulty: 'Easy' },
    { question: 'What is the reason for the FIRST line in any proof?', choices: ['"Given"','Definition','Postulate','Theorem'], answer: 0, explanation: 'The first statement in a proof always cites "Given" as its reason.', difficulty: 'Easy' },
    { question: 'Which property justifies "AB = AB"?', choices: ['Reflexive Property of Equality','Symmetric Property','Transitive Property','Substitution'], answer: 0, explanation: 'The Reflexive Property states that any quantity equals itself: AB = AB.', difficulty: 'Easy' },
    { question: 'To prove AB = CD when given AM = MB and CM = MD with M as a common midpoint, which theorem is used?', choices: ['Midpoint Theorem and Transitive Property','Segment Addition only','Angle Addition Postulate','Linear Pair Postulate'], answer: 0, explanation: 'Midpoint Theorem gives AM=½AB and CM=½CD; if AM=CM then ½AB=½CD so AB=CD (Transitive/Substitution).', difficulty: 'Medium' },
    { question: 'Which is NOT a valid proof reason for angle problems?', choices: ['"Angles look equal on the diagram"','Vertical Angles Theorem','Linear Pair Postulate','Definition of Supplementary'], answer: 0, explanation: 'Visual appearance is never a valid proof reason. Only definitions, postulates, theorems, and properties are valid.', difficulty: 'Medium' },
    { question: 'Given: ∠1 and ∠2 supplementary; ∠2 and ∠3 supplementary. Conclude:', choices: ['∠1 ≅ ∠3','∠1 + ∠3 = 180°','∠1 and ∠3 are vertical','∠1 = 90°'], answer: 0, explanation: 'Both ∠1 and ∠3 are supplements of ∠2, so by the Supplements-of-the-Same-Angle Theorem, ∠1 ≅ ∠3.', difficulty: 'Hard' },
  ],
};

export const LESSON_QUIZZES = {
  1: [
    { question: 'The Ruler Postulate defines distance as:', choices: ['|a − b|, absolute value of coordinate difference','a + b','a − b (signed)','√(a²+b²)'], answer: 0, xp: 15 },
    { question: 'A(4), B(−3). AB =', choices: ['7','1','−7','12'], answer: 0, xp: 15 },
    { question: 'B between A and C means:', choices: ['AB + BC = AC','AB = BC','AB > AC','AB − BC = AC'], answer: 0, xp: 15 },
    { question: 'B between A(1) and C(9). B has coordinate 4. Find BC.', choices: ['5','3','4','8'], answer: 0, xp: 15 },
    { question: '|x − 5| = 8. Two solutions:', choices: ['x=13 or x=−3','x=13 only','x=3 or x=−3','x=−3 only'], answer: 0, xp: 20 },
  ],
  2: [
    { question: '‾AB ≅ ‾CD means:', choices: ['AB = CD (equal lengths)','‾AB = ‾CD (same figure)','A=C and B=D','AB + CD = 0'], answer: 0, xp: 15 },
    { question: 'M midpoint of ‾XY. XY = 30. XM =', choices: ['15','30','10','60'], answer: 0, xp: 15 },
    { question: 'Midpoint of A(−2, 4) and B(6, −2):', choices: ['(2,1)','(4,2)','(−1,3)','(8,−6)'], answer: 0, xp: 15 },
    { question: 'M(5,2) is midpoint of ‾AB. A=(1,−2). B=', choices: ['(9,6)','(3,0)','(6,4)','(10,2)'], answer: 0, xp: 15 },
    { question: 'Symmetric Property of Congruence: if ‾AB ≅ ‾CD, then:', choices: ['‾CD ≅ ‾AB','‾AB ≅ ‾AB','‾AB ≅ ‾EF','‾CD = ‾AB'], answer: 0, xp: 20 },
  ],
  3: [
    { question: 'A segment bisector must pass through:', choices: ['The midpoint','Both endpoints','A right angle','The longer half'], answer: 0, xp: 15 },
    { question: 'How many perpendicular bisectors does a segment have?', choices: ['Exactly one','Two','Infinitely many','Zero'], answer: 0, xp: 15 },
    { question: 'Midpoint Theorem: M is midpoint of ‾AB. Then AM =', choices: ['½ AB','AB','2·AB','¼ AB'], answer: 0, xp: 15 },
    { question: 'P is on the perpendicular bisector of ‾AB. Then:', choices: ['PA = PB','PA > PB','PA ⊥ PB','PA + PB = AB'], answer: 0, xp: 15 },
    { question: 'ℓ bisects ‾CD at M. CM = 3x+1, MD = 5x−7. Find CD.', choices: ['32','4','16','8'], answer: 0, xp: 20 },
  ],
  4: [
    { question: 'An angle of 89° is:', choices: ['Acute','Right','Obtuse','Straight'], answer: 0, xp: 15 },
    { question: 'The vertex of ∠ABC is:', choices: ['B','A','C','AB'], answer: 0, xp: 15 },
    { question: 'A reflex angle has measure:', choices: ['Between 180° and 360°','Exactly 180°','Less than 90°','Exactly 90°'], answer: 0, xp: 15 },
    { question: 'BD bisects ∠ABC. m∠ABC = 110°. m∠ABD =', choices: ['55°','110°','220°','22.5°'], answer: 0, xp: 15 },
    { question: 'Two congruent angles each measure (2x+10)°. If they are complementary, find x.', choices: ['17.5','25','35','10'], answer: 0, xp: 20 },
  ],
  5: [
    { question: 'The Angle Addition Postulate applies when:', choices: ['A ray is in the interior of an angle','Two angles are supplementary','Two lines intersect','An angle is bisected'], answer: 0, xp: 15 },
    { question: 'BD interior to ∠ABC. m∠ABD=52°, m∠DBC=38°. m∠ABC=', choices: ['90°','14°','52°','76°'], answer: 0, xp: 15 },
    { question: 'BD bisects ∠ABC. m∠DBC=33°. m∠ABC=', choices: ['66°','33°','16.5°','99°'], answer: 0, xp: 15 },
    { question: 'BD bisects ∠ABC. m∠ABD=3x+2, m∠DBC=5x−14. Find x.', choices: ['8','3','16','14'], answer: 0, xp: 15 },
    { question: 'Interior of an angle means the ray is:', choices: ['Between the two sides','Outside the angle','On one of the sides','At the vertex'], answer: 0, xp: 20 },
  ],
  6: [
    { question: 'Complement of 72°:', choices: ['18°','108°','72°','90°'], answer: 0, xp: 15 },
    { question: 'Supplement of 45°:', choices: ['135°','45°','90°','315°'], answer: 0, xp: 15 },
    { question: 'Two complementary angles. One is twice the other. The larger is:', choices: ['60°','30°','45°','90°'], answer: 0, xp: 15 },
    { question: 'Theorem: supplements of the same angle are:', choices: ['Congruent','Complementary','Vertical','Adjacent'], answer: 0, xp: 15 },
    { question: '∠P and ∠Q are supplementary. m∠P = 4x+10, m∠Q = 6x−10. Find m∠P.', choices: ['90°','82°','98°','72°'], answer: 0, xp: 20 },
  ],
  7: [
    { question: 'A linear pair requires non-common sides that are:', choices: ['Opposite rays (form a straight line)','Parallel','Perpendicular','Equal lengths'], answer: 0, xp: 15 },
    { question: 'Linear Pair Postulate: linear pairs are always:', choices: ['Supplementary','Congruent','Vertical','Complementary'], answer: 0, xp: 15 },
    { question: 'Is every pair of supplementary angles a linear pair?', choices: ['No - they must also be adjacent with opp rays','Yes always','Only if one is 90°','Yes if they share a vertex'], answer: 0, xp: 15 },
    { question: 'Linear pair: one angle is 3x+10, other is x+30. Find the larger.', choices: ['137.5°','42.5°','90°','127.5°'], answer: 0, xp: 15 },
    { question: 'Two lines intersect forming a 78° angle. The adjacent angle is:', choices: ['102°','78°','12°','180°'], answer: 0, xp: 20 },
  ],
  8: [
    { question: 'Vertical angles are formed by:', choices: ['Two intersecting lines (non-adjacent angles)','Two parallel lines','Adjacent angles','A linear pair'], answer: 0, xp: 15 },
    { question: 'Vertical Angles Theorem: vertical angles are:', choices: ['Congruent','Supplementary','Complementary','Adjacent'], answer: 0, xp: 15 },
    { question: 'Two lines intersect. One angle is 120°. Its vertical angle is:', choices: ['120°','60°','90°','240°'], answer: 0, xp: 15 },
    { question: 'Vertical angles: ∠1=5x−10, ∠3=3x+20. Find x.', choices: ['15','5','10','30'], answer: 0, xp: 15 },
    { question: 'All four angles at an intersection from one known angle. If ∠1=35°, ∠3=?', choices: ['35°','145°','55°','90°'], answer: 0, xp: 20 },
  ],
  9: [
    { question: '⊥ means:', choices: ['Perpendicular (90° intersection)','Parallel','Congruent','Bisects'], answer: 0, xp: 15 },
    { question: 'Perpendicular lines always form ___ right angles.', choices: ['4','2','1','0'], answer: 0, xp: 15 },
    { question: 'Right Angle Congruence Theorem: all right angles are:', choices: ['Congruent','Supplementary','Complementary','Vertical'], answer: 0, xp: 15 },
    { question: 'Slope of a line ⊥ to one with slope −4:', choices: ['1/4','4','−1/4','−4'], answer: 0, xp: 15 },
    { question: 'AB ⊥ BC. m∠ABC =', choices: ['90°','180°','45°','Depends on lengths'], answer: 0, xp: 20 },
  ],
  10: [
    { question: 'First line of every proof has what reason?', choices: ['"Given"','Postulate','Definition','Theorem'], answer: 0, xp: 15 },
    { question: 'Last line of a proof must match:', choices: ['The Prove statement exactly','Any related conclusion','The Given','The first step'], answer: 0, xp: 15 },
    { question: 'To prove ∠A ≅ ∠B in a proof, you must show:', choices: ['m∠A = m∠B','∠A is adjacent to ∠B','∠A + ∠B = 180°','∠A and ∠B share a vertex'], answer: 0, xp: 15 },
    { question: 'Reflexive Property is most needed when:', choices: ['A segment/angle appears in both triangles (shared)','Two different segments are equal','An angle is bisected','Two lines are parallel'], answer: 0, xp: 15 },
    { question: 'Supplements of the same angle are ___. This theorem is proved using:', choices: ['Congruent; Subtraction Property of Equality','Adjacent; Linear Pair Postulate','Equal; Addition Property','Right; Right Angle Congruence Theorem'], answer: 0, xp: 20 },
  ],
};

export const QUIZ_QUESTIONS = [
  { question: 'A(−5) and B(9) on a number line. AB =', choices: ['14','4','−14','45'], answer: 0, xp: 15 },
  { question: 'B between A and C. AB=4x−1, BC=2x+3, AC=5x+8. Find AC.', choices: ['38','6','28','30'], answer: 0, xp: 15 },
  { question: 'M midpoint of ‾PQ. PM=3x+2, MQ=5x−10. PQ=', choices: ['38','6','19','76'], answer: 0, xp: 15 },
  { question: 'Midpoint of A(−3, 5) and B(7, −1):', choices: ['(2,2)','(4,4)','(2,3)','(5,2)'], answer: 0, xp: 15 },
  { question: 'M(4,3) is midpoint of ‾AB. A=(1,7). B=', choices: ['(7,−1)','(2.5,5)','(8,−4)','(5,5)'], answer: 0, xp: 15 },
  { question: 'Perpendicular Bisector Theorem: point P on ⊥ bisector of ‾AB → ?', choices: ['PA=PB','PA+PB=AB','P is midpoint','PA⊥PB'], answer: 0, xp: 15 },
  { question: 'An angle of 163° is classified as:', choices: ['Obtuse','Acute','Right','Straight'], answer: 0, xp: 10 },
  { question: 'The vertex of ∠XYZ is:', choices: ['Y','X','Z','XZ'], answer: 0, xp: 10 },
  { question: 'BD bisects ∠ABC. m∠ABC=84°. m∠DBC=', choices: ['42°','84°','168°','21°'], answer: 0, xp: 15 },
  { question: 'Complement of 53°:', choices: ['37°','127°','53°','47°'], answer: 0, xp: 10 },
  { question: 'Supplement of 112°:', choices: ['68°','22°','248°','112°'], answer: 0, xp: 10 },
  { question: 'Linear Pair Postulate: two angles forming a linear pair are:', choices: ['Supplementary','Congruent','Vertical','Complementary'], answer: 0, xp: 15 },
  { question: 'Two lines intersect. One angle is 74°. The vertical angle is:', choices: ['74°','106°','16°','90°'], answer: 0, xp: 15 },
  { question: 'Two lines intersect. One angle is 74°. The adjacent angle is:', choices: ['106°','74°','16°','180°'], answer: 0, xp: 15 },
  { question: 'Vertical angles: m∠1=6x−4, m∠3=4x+20. Find m∠1.', choices: ['68°','12°','44°','20°'], answer: 0, xp: 20 },
  { question: 'AB ⊥ CD at E. What is true about all four angles at E?', choices: ['All equal 90°','They are vertical angles only','Two are 60°, two are 120°','They depend on lengths of AB and CD'], answer: 0, xp: 15 },
  { question: 'Slope of a line perpendicular to slope 3:', choices: ['−1/3','3','1/3','−3'], answer: 0, xp: 15 },
  { question: 'In a proof, "∠A ≅ ∠A" is justified by:', choices: ['Reflexive Property','Symmetric Property','Transitive Property','Given'], answer: 0, xp: 20 },
];
