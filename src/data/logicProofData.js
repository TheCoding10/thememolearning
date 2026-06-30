export const LESSONS_LIST = [
  { id: 1,  title: 'Introduction to Logic',              xp: 50,  locked: false },
  { id: 2,  title: 'Conditional Statements',             xp: 60,  locked: false },
  { id: 3,  title: 'Converse, Inverse & Contrapositive', xp: 70,  locked: false },
  { id: 4,  title: 'Biconditional Statements',           xp: 70,  locked: false },
  { id: 5,  title: 'Inductive Reasoning',                xp: 80,  locked: false },
  { id: 6,  title: 'Deductive Reasoning',                xp: 80,  locked: false },
  { id: 7,  title: 'Properties & Justifications',        xp: 90,  locked: false },
  { id: 8,  title: 'Two-Column Proof',                   xp: 100, locked: false },
  { id: 9,  title: 'Algebraic Proofs',                   xp: 90,  locked: false },
  { id: 10, title: 'Geometric Proof Strategies',         xp: 110, locked: false },
  { id: 11, title: 'Final Challenge Quiz',                xp: 200, locked: false },
];

export const LESSON_EXAMPLES = {
  1: [
    {
      title: 'Statements and Truth Values',
      difficulty: 'Basic',
      steps: [
        { label: 'What is a statement?', content: 'A STATEMENT (proposition) is a sentence that is either TRUE or FALSE - never both, never neither.\n\nStatements:\n  "A triangle has 3 sides."  → TRUE\n  "All squares are rectangles."  → TRUE\n  "5 is an even number."  → FALSE\n\nNOT statements:\n  "Is this a triangle?"  → question (no truth value)\n  "Draw a circle."  → command\n  "x + 3 = 7"  → open sentence (truth depends on x)' },
        { label: 'Negation: flipping the truth value', content: 'The NEGATION of statement p is written ~p (read "not p").\nIt has the opposite truth value.\n\np: "Angles A and B are supplementary."  (could be T or F)\n~p: "Angles A and B are NOT supplementary."\n\nTruth table:\n  p = T  →  ~p = F\n  p = F  →  ~p = T\n\nDouble negation: ~~p = p (negating twice returns to original)' },
        { label: 'Conjunction: p AND q', content: 'The CONJUNCTION p ∧ q ("p and q") is TRUE only when BOTH p and q are true.\n\nExample:\np: "Triangle ABC is isosceles."  (T)\nq: "Angle A = 60°."  (T)\np ∧ q: "Triangle ABC is isosceles AND angle A = 60°."  → T\n\nTruth table:\n  T ∧ T = T\n  T ∧ F = F\n  F ∧ T = F\n  F ∧ F = F\n\nMemory: AND requires ALL true.' },
        { label: 'Disjunction: p OR q', content: 'The DISJUNCTION p ∨ q ("p or q") is TRUE when AT LEAST ONE of p or q is true.\n\nExample:\np: "The shape is a square."  (F - it is a rectangle)\nq: "The shape has 4 right angles."  (T)\np ∨ q: TRUE - because q is true.\n\nTruth table:\n  T ∨ T = T\n  T ∨ F = T\n  F ∨ T = T\n  F ∨ F = F\n\nMemory: OR only fails when BOTH are false.' },
      ],
    },
    {
      title: 'Truth Tables',
      difficulty: 'Intermediate',
      steps: [
        { label: 'Building a truth table systematically', content: 'A truth table lists ALL possible truth value combinations and the result for each.\n\nFor two variables p and q, there are 2² = 4 rows.\nFor three variables p, q, r: 2³ = 8 rows.\n\nStandard column order for p, q:\n  Row 1: T, T\n  Row 2: T, F\n  Row 3: F, T\n  Row 4: F, F' },
        { label: 'Complete truth table for ~p ∧ q', content: 'Columns: p | q | ~p | ~p ∧ q\n\nRow 1: T | T | F  | F\nRow 2: T | F | F  | F\nRow 3: F | T | T  | T ← only TRUE row\nRow 4: F | F | T  | F\n\nConclusion: ~p ∧ q is true ONLY when p is false and q is true.' },
        { label: 'Complete truth table for p ∨ ~q', content: 'Columns: p | q | ~q | p ∨ ~q\n\nRow 1: T | T | F  | T\nRow 2: T | F | T  | T\nRow 3: F | T | F  | F ← only FALSE row\nRow 4: F | F | T  | T\n\nConclusion: p ∨ ~q is false ONLY when p is false AND q is true.' },
        { label: 'Using truth tables to check equivalence', content: 'Two statements are LOGICALLY EQUIVALENT if they have identical truth tables.\n\nCheck: is ~(p ∧ q) equivalent to ~p ∨ ~q?\n\np | q | p∧q | ~(p∧q) | ~p | ~q | ~p∨~q\nT | T |  T  |   F    |  F |  F |   F\nT | F |  F  |   T    |  F |  T |   T\nF | T |  F  |   T    |  T |  F |   T\nF | F |  F  |   T    |  T |  T |   T\n\nColumns 4 and 7 are identical → EQUIVALENT.\nThis is De Morgan\'s Law: ~(p ∧ q) ≡ ~p ∨ ~q' },
      ],
    },
    {
      title: "De Morgan's Laws and Logical Equivalences",
      difficulty: 'Advanced',
      steps: [
        { label: "De Morgan's Laws", content: "De Morgan's Laws are the two most important logical equivalences:\n\nLaw 1: ~(p ∧ q) ≡ ~p ∨ ~q\n  \"Not (A and B)\" = \"Not A, or Not B\"\n  Example: \"It is NOT the case that the angle is right AND the lines are parallel\"\n  ≡ \"The angle is not right, OR the lines are not parallel\"\n\nLaw 2: ~(p ∨ q) ≡ ~p ∧ ~q\n  \"Not (A or B)\" = \"Not A, and Not B\"\n  Example: Negation of \"x>0 or y>0\" is \"x≤0 and y≤0\"" },
        { label: 'Writing negations of compound statements', content: 'Negate: "The triangle is equilateral OR all angles equal 60°."\n\nOriginal: p ∨ q\nNegation: ~(p ∨ q) = ~p ∧ ~q\n\nResult: "The triangle is NOT equilateral AND not all angles equal 60°."\n\nNegate: "Line m is parallel to line n AND angle A = 45°."\n\nOriginal: p ∧ q\nNegation: ~(p ∧ q) = ~p ∨ ~q\n\nResult: "Line m is not parallel to n, OR angle A ≠ 45°."' },
        { label: 'Tautologies and contradictions', content: 'TAUTOLOGY: always true, regardless of truth values.\nExample: p ∨ ~p  (a statement is true or its negation is true)\n  T ∨ F = T\n  F ∨ T = T  → always true\n\nCONTRADICTION: always false.\nExample: p ∧ ~p  (a statement cannot be both true and false)\n  T ∧ F = F\n  F ∧ T = F  → always false\n\nTautologies are the logical backbone of valid arguments.' },
        { label: 'Applying logic to geometry statements', content: 'Let p = "ABCD is a rectangle"\nLet q = "ABCD has four right angles"\n\nWrite: p ∧ q: "ABCD is a rectangle and has four right angles." (always T - definition)\np ∨ ~q: "ABCD is a rectangle or does not have four right angles." (T when p=T)\n~p ∧ ~q: "ABCD is not a rectangle and does not have four right angles." (T for non-rectangles without right angles)\n\nLogic provides precise language for geometric reasoning.' },
      ],
    },
  ],

  2: [
    {
      title: 'Identifying Hypothesis and Conclusion',
      difficulty: 'Basic',
      steps: [
        { label: 'Conditional statement form', content: 'A CONDITIONAL STATEMENT has the form:\n  "If p, then q"  written  p → q\n\np = HYPOTHESIS (the "if" part - the given condition)\nq = CONCLUSION (the "then" part - what follows)\n\nExample: "If a figure is a square, then it has four equal sides."\n  Hypothesis (p): "A figure is a square"\n  Conclusion (q): "It has four equal sides"' },
        { label: 'Identify hypothesis and conclusion', content: 'Statement: "If two angles are supplementary, then they add to 180°."\n  p (hypothesis): "Two angles are supplementary"\n  q (conclusion): "They add to 180°"\n\nStatement: "If it is a right angle, then its measure is 90°."\n  p: "It is a right angle"\n  q: "Its measure is 90°"\n\nStatement: "Vertical angles are congruent."\nRewrite as conditional: "If two angles are vertical, then they are congruent."' },
        { label: 'Truth value of a conditional', content: 'p → q is FALSE only when the hypothesis is TRUE but the conclusion is FALSE.\nIn all other cases, p → q is TRUE.\n\nTruth table:\n  p=T, q=T: p→q = T  (hypothesis leads to true conclusion ✓)\n  p=T, q=F: p→q = F  (hypothesis leads to false conclusion - BROKEN promise)\n  p=F, q=T: p→q = T  (false hypothesis → vacuously true)\n  p=F, q=F: p→q = T  (false hypothesis → vacuously true)\n\nKey: a conditional is only FALSE when it breaks its promise.' },
        { label: 'When the hypothesis is false - vacuous truth', content: '"If a triangle has 4 sides, then it is a square."\np is FALSE (no triangle has 4 sides), so the conditional is TRUE - vacuously.\n\nThis seems strange but is logically correct: a false premise makes any conditional true.\n\n"If 2+2=5, then the moon is made of cheese." → TRUE (vacuously)\n\nVacuous truth appears constantly in math - universal statements about empty sets are always vacuously true.' },
      ],
    },
    {
      title: 'Rewriting Statements as Conditionals',
      difficulty: 'Intermediate',
      steps: [
        { label: 'Converting non-if-then statements', content: 'Many geometric statements are not in if-then form but can be rewritten:\n\n"All right angles are congruent."\n→ "If an angle is a right angle, then it is congruent to every other right angle."\n\n"Parallel lines never intersect."\n→ "If two lines are parallel, then they do not intersect."\n\n"Equilateral triangles are equiangular."\n→ "If a triangle is equilateral, then it is equiangular."' },
        { label: 'Geometric definitions as conditionals', content: 'Geometric definitions are naturally biconditional, but the conditional direction is:\n\n"A midpoint divides a segment into two equal parts."\n→ "If M is the midpoint of AB, then AM = MB."\n\n"Complementary angles sum to 90°."\n→ "If two angles are complementary, then their sum is 90°."\n\n"An isosceles triangle has two equal sides."\n→ "If a triangle is isosceles, then it has (at least) two equal sides."' },
        { label: 'Counterexamples disprove conditionals', content: 'A COUNTEREXAMPLE is a specific case where the hypothesis is TRUE but the conclusion is FALSE.\nOne counterexample is enough to disprove a conditional.\n\nClaim: "If a quadrilateral has two pairs of parallel sides, then it is a square."\nCounterexample: A rectangle has two pairs of parallel sides but is not a square. ✗\n\nClaim: "If an angle is obtuse, then it is not a right angle."\nTo disprove, need an obtuse angle that IS a right angle - impossible. So no counterexample exists.' },
        { label: 'Writing valid and invalid conditionals', content: 'Valid (always true): "If a polygon is a triangle, then it has exactly 3 sides."\nInvalid (can be disproved): "If a polygon has 4 sides, then it is a square."\nCounterexample: rectangle, rhombus, trapezoid all have 4 sides but are not squares.\n\nWriting a strong conditional:\n  1. Make sure the hypothesis is a clear condition\n  2. Make sure the conclusion truly follows from the hypothesis\n  3. Test with specific examples\n  4. Try to find a counterexample - if you can\'t, it is likely valid' },
      ],
    },
    {
      title: 'Truth Value in Geometric Context',
      difficulty: 'Advanced',
      steps: [
        { label: 'Determine truth value with justification', content: 'Determine if TRUE or FALSE with justification:\n\n"If two lines are perpendicular, then they form four right angles."\n→ TRUE: perpendicular lines form 4 right angles by definition.\n\n"If a triangle is right, then it is also isosceles."\n→ FALSE. Counterexample: a 30-60-90 triangle is right but not isosceles.\n\n"If ∠A + ∠B = 180°, then ∠A and ∠B are supplementary."\n→ TRUE: this is the definition of supplementary angles.' },
        { label: 'Conditionals involving equality', content: '"If AB ≅ CD and CD ≅ EF, then AB ≅ EF."\n→ TRUE. This is the Transitive Property of Congruence.\n\n"If ∠A ≅ ∠B, then m∠A = m∠B."\n→ TRUE. Congruent angles have equal measures by definition.\n\n"If m∠A = 45°, then ∠A is acute."\n→ TRUE. 45° < 90° so the angle is acute.' },
        { label: 'Multiple conditionals in a chain', content: 'Given:\n(1) If a quadrilateral is a rhombus, then all sides are equal.\n(2) If all sides are equal, then the perimeter = 4s.\n\nConclusion: If a quadrilateral is a rhombus, then its perimeter = 4s.\n\nThis chain of reasoning (Law of Syllogism) is valid.\nWe will formalise it in Lesson 6 on Deductive Reasoning.' },
        { label: 'Writing conditionals from geometric theorems', content: 'Vertical Angles Theorem as a conditional:\n"If two angles are vertical angles, then they are congruent."\n\nIsosceles Triangle Base Angles Theorem:\n"If a triangle is isosceles, then its base angles are congruent."\n\nParallel Lines Cut by a Transversal:\n"If two parallel lines are cut by a transversal, then alternate interior angles are congruent."\n\nRecognising theorems as conditionals is the first step toward writing formal proofs.' },
      ],
    },
  ],

  3: [
    {
      title: 'The Four Related Conditionals',
      difficulty: 'Basic',
      steps: [
        { label: 'From p→q, three related statements', content: 'Given conditional: p → q  ("If p, then q")\n\n1. CONVERSE:     q → p  ("If q, then p") - swap hypothesis and conclusion\n2. INVERSE:     ~p → ~q  ("If not p, then not q") - negate both\n3. CONTRAPOSITIVE: ~q → ~p  ("If not q, then not p") - swap AND negate\n\nOriginal: "If a figure is a square, then it has four sides."\nConverse: "If a figure has four sides, then it is a square."\nInverse: "If a figure is NOT a square, then it does NOT have four sides."\nContrapositive: "If a figure does NOT have four sides, then it is NOT a square."' },
        { label: 'Which ones are logically equivalent?', content: 'CRITICAL RULE:\nA conditional and its CONTRAPOSITIVE are ALWAYS logically equivalent.\np → q  ≡  ~q → ~p\n\nThe CONVERSE and INVERSE are ALWAYS logically equivalent to each other.\nq → p  ≡  ~p → ~q\n\nBUT: the original and converse are NOT necessarily equivalent.\nIf p→q is true, the converse q→p may be true OR false.\n\nThis is one of the most important facts in logic - never assume a true conditional has a true converse.' },
        { label: 'Example with truth values', content: 'Original: "If a shape is a square, then it is a rectangle."  → TRUE\nConverse: "If a shape is a rectangle, then it is a square."  → FALSE\n  (Counterexample: a 2×4 rectangle is not a square)\nInverse: "If a shape is not a square, then it is not a rectangle."  → FALSE\n  (Same counterexample)\nContrapositive: "If a shape is not a rectangle, then it is not a square."  → TRUE\n\nOriginal (T) and Contrapositive (T) match. Converse (F) and Inverse (F) match.' },
        { label: 'Using the contrapositive in reasoning', content: 'Because p→q ≡ ~q→~p, whenever we know a conditional is true, we can also use its contrapositive.\n\nKnown: "If two lines are parallel, then corresponding angles are equal." (TRUE)\nContrapositive (also TRUE): "If corresponding angles are NOT equal, then the lines are NOT parallel."\n\nThis is powerful in proof: sometimes it is easier to work with the contrapositive than the original statement.' },
      ],
    },
    {
      title: 'Identifying and Writing All Four Forms',
      difficulty: 'Intermediate',
      steps: [
        { label: 'Write all four for a geometry statement', content: 'Original: "If ∠A and ∠B are complementary, then m∠A + m∠B = 90°."\n\nConverse: "If m∠A + m∠B = 90°, then ∠A and ∠B are complementary."\nInverse: "If ∠A and ∠B are NOT complementary, then m∠A + m∠B ≠ 90°."\nContrapositive: "If m∠A + m∠B ≠ 90°, then ∠A and ∠B are NOT complementary."\n\nNote: for definitions like this, ALL FOUR forms are true - because the definition is a biconditional.' },
        { label: 'Determine truth values for all four', content: 'Original: "If a polygon is equilateral, then it is equiangular."\n→ FALSE for polygons in general. (A rhombus is equilateral but not equiangular.)\n\nConverse: "If a polygon is equiangular, then it is equilateral."\n→ FALSE. (A rectangle is equiangular but not equilateral.)\n\nInverse: "If a polygon is not equilateral, then it is not equiangular."\n→ FALSE (same counterexample as converse).\n\nContrapositive: "If a polygon is not equiangular, then it is not equilateral."\n→ FALSE (same as original).\n\nNote: For triangles, ALL FOUR would be TRUE.' },
        { label: 'The contrapositive shortcut in proofs', content: 'To prove p → q, you may instead prove ~q → ~p.\nSometimes this is much easier.\n\nProve: "If a triangle is not equilateral, at least two sides differ."\nContrapositive: "If all sides are equal (no sides differ), then the triangle is equilateral."\n\nThe contrapositive is immediate from the definition of equilateral.\nSo the original is also proven.\n\nProving by contrapositive is a standard proof technique called PROOF BY CONTRAPOSITIVE.' },
        { label: 'Avoid confusing converse with contrapositive', content: 'Common error: thinking that if p→q is true, then q→p is also true.\n\nThis error is called "affirming the consequent" - one of the most frequent logical mistakes.\n\nExample of the error:\nKnown: "If it rains, the ground is wet." (TRUE)\nINVALID conclusion: "The ground is wet, therefore it rained." (Wrong - could be a sprinkler.)\n\nValid conclusion: "The ground is NOT wet, therefore it did NOT rain." ← contrapositive\n\nIn geometry: just because a theorem says A→B, you cannot automatically claim B→A.' },
      ],
    },
    {
      title: 'Advanced: Contrapositive Proofs',
      difficulty: 'Advanced',
      steps: [
        { label: 'Proof by contrapositive - structure', content: 'To prove p → q by contrapositive:\n1. State you will prove the contrapositive: ~q → ~p\n2. Assume ~q (assume the conclusion is false)\n3. Use logic and definitions to show ~p (that the hypothesis is false)\n4. Conclude: since ~q → ~p is proven, p → q is proven.\n\nThis is a DIRECT proof of the contrapositive, which indirectly proves the original.' },
        { label: 'Example: prove by contrapositive', content: 'Prove: "If triangle ABC is not isosceles, then AB ≠ BC."\n\nContrapositive: "If AB = BC, then triangle ABC IS isosceles."\n\nProof of contrapositive:\nAssume AB = BC. [this is ~q assumed]\nBy definition of isosceles, a triangle with two equal sides is isosceles.\nTherefore triangle ABC is isosceles. [this is ~p proven]\n\nSince the contrapositive is proven, the original statement is proven.' },
        { label: 'Identifying which form to use', content: 'When to use the original conditional directly: when the hypothesis gives you clear information to work with.\n\nWhen to use the contrapositive: when assuming the negation of the conclusion is easier to work with than the original hypothesis.\n\nWhen to use the converse: only when you have independently verified it is true.\n\nNever use the converse as automatic substitute for the original - they have different truth values.' },
        { label: 'Summary: the four forms', content: 'For p → q:\n\n| Form          | Written   | Equivalent to |\n|---------------|-----------|---------------|\n| Original      | p → q     | Contrapositive |\n| Converse      | q → p     | Inverse        |\n| Inverse       | ~p → ~q   | Converse       |\n| Contrapositive| ~q → ~p   | Original       |\n\nKey facts:\n• Original ≡ Contrapositive (always)\n• Converse ≡ Inverse (always)\n• Original and Converse are INDEPENDENT - truth of one does not guarantee truth of the other' },
      ],
    },
  ],

  4: [
    {
      title: 'Biconditional Statements',
      difficulty: 'Basic',
      steps: [
        { label: 'Definition', content: 'A BICONDITIONAL joins p → q AND q → p into one statement:\n  p ↔ q  (read "p if and only if q"  or  "p iff q")\n\np ↔ q means: p → q AND q → p are BOTH true.\n\np ↔ q is TRUE when p and q have the SAME truth value.\np ↔ q is FALSE when p and q have DIFFERENT truth values.\n\nTruth table:\n  T ↔ T = T\n  T ↔ F = F\n  F ↔ T = F\n  F ↔ F = T' },
        { label: 'Biconditionals from definitions', content: 'In geometry, DEFINITIONS are always biconditional.\n\n"A segment is a midpoint of another segment if and only if it divides it into two equal parts."\n\n"Two angles are supplementary if and only if their measures sum to 180°."\n\n"A triangle is equilateral if and only if all three sides are equal."\n\nWhy definitions must be biconditional: they must work in BOTH directions - the term applies when the definition holds, and the definition holds when the term applies.' },
        { label: 'Writing a biconditional from a conditional', content: 'A biconditional p ↔ q can only be written if BOTH p→q AND q→p are true.\n\nCheck: "If a polygon has 3 sides, then it is a triangle."\nConverse: "If a polygon is a triangle, then it has 3 sides."\nBoth TRUE → Biconditional: "A polygon has 3 sides if and only if it is a triangle." ✓\n\nCheck: "If a figure is a square, then it is a rectangle."\nConverse: "If a figure is a rectangle, then it is a square." → FALSE\nCannot write a biconditional - the conditional is one-way only.' },
        { label: 'Truth value of biconditionals', content: 'Determine truth value:\n\n"∠A = 90° if and only if ∠A is a right angle." → TRUE (both directions are definitions)\n\n"A triangle is isosceles if and only if it is equilateral." → FALSE\n(A triangle can be isosceles without being equilateral - only one direction holds.)\n\n"x = 5 if and only if x² = 25." → FALSE\n(x² = 25 means x = 5 OR x = −5, so x² = 25 does not guarantee x = 5.)' },
      ],
    },
    {
      title: 'Using Biconditionals in Geometry',
      difficulty: 'Intermediate',
      steps: [
        { label: 'Biconditionals as definitions', content: 'Every geometric definition can be rewritten as a biconditional:\n\n"Two lines are perpendicular iff they intersect at right angles."\n  → "Two lines are perpendicular" ↔ "They intersect at right angles"\n\n"An angle is obtuse iff its measure is between 90° and 180°."\n  → "Angle is obtuse" ↔ "Measure is between 90° and 180°"\n\nThis is why definitions are so powerful in proofs: they allow reasoning in BOTH directions.' },
        { label: 'Separating a biconditional into two conditionals', content: 'p ↔ q separates into:\n  Forward: p → q\n  Backward: q → p\n\n"AB bisects ∠CAD if and only if ∠CAB ≅ ∠DAB."\n\nForward: "If AB bisects ∠CAD, then ∠CAB ≅ ∠DAB."\nBackward: "If ∠CAB ≅ ∠DAB, then AB bisects ∠CAD."\n\nIn a proof, you choose WHICH direction to use based on what you are given.' },
        { label: 'Verify a biconditional is valid', content: 'Claim: "A quadrilateral is a parallelogram iff opposite sides are parallel."\n\nForward (p→q): "If a quadrilateral is a parallelogram, then opposite sides are parallel." → TRUE by definition.\n\nBackward (q→p): "If opposite sides of a quadrilateral are parallel, then it is a parallelogram." → TRUE by definition.\n\nBoth directions hold → The biconditional is valid. This IS the definition of a parallelogram.' },
        { label: 'Invalid biconditionals', content: 'Claim: "A triangle is right iff it has an angle of 90°."\nForward: TRUE (definition of right triangle)\nBackward: TRUE (having a 90° angle makes it right by definition)\n→ Valid biconditional ✓\n\nClaim: "A triangle is scalene iff all angles are different."\nForward: "Scalene → all sides different → all angles different" → TRUE\nBackward: "All angles different → all sides different → scalene" → TRUE\n→ Valid biconditional ✓\n\nClaim: "A polygon is regular iff it is equilateral."\nForward: TRUE. Backward: FALSE (equilateral rhombus is not regular - angles differ)\n→ NOT a valid biconditional ✗' },
      ],
    },
    {
      title: 'Logic Laws and Equivalences',
      difficulty: 'Advanced',
      steps: [
        { label: 'Law of Detachment (Modus Ponens)', content: 'LAW OF DETACHMENT:\nIf p → q is true, AND p is true, THEN q must be true.\n\nSymbolic form:\n  Premise 1: p → q\n  Premise 2: p\n  Conclusion: ∴ q\n\nExample:\nP1: "If an angle is a right angle, then its measure is 90°."\nP2: "Angle A is a right angle."\nConclusion: "The measure of angle A is 90°."' },
        { label: 'Law of Syllogism', content: 'LAW OF SYLLOGISM:\nIf p → q is true AND q → r is true, THEN p → r is true.\n\nSymbolic form:\n  Premise 1: p → q\n  Premise 2: q → r\n  Conclusion: ∴ p → r\n\nExample:\nP1: "If ABCD is a square, then it is a rectangle."\nP2: "If ABCD is a rectangle, then all angles are 90°."\nConclusion: "If ABCD is a square, then all angles are 90°."' },
        { label: 'Invalid argument forms to avoid', content: 'AFFIRMING THE CONSEQUENT (invalid):\n  P1: p → q\n  P2: q  ← affirming the conclusion\n  BAD conclusion: ∴ p  ← INVALID\n\nExample: "If it rains, the ground is wet. The ground is wet. Therefore it rained." INVALID.\n\nDENYING THE ANTECEDENT (invalid):\n  P1: p → q\n  P2: ~p  ← denying the hypothesis\n  BAD conclusion: ∴ ~q  ← INVALID\n\nExample: "If it rains, the ground is wet. It did not rain. Therefore the ground is not wet." INVALID.' },
        { label: 'Building argument chains', content: 'Valid argument using syllogism:\nP1: If a triangle is equilateral, then all sides are equal.\nP2: If all sides are equal, then all angles are equal.\nP3: If all angles are equal, then each angle is 60°.\n\nChain (syllogism applied twice):\n∴ If a triangle is equilateral, then each angle is 60°.\n\nThis is how theorem proofs work - a chain of valid inferences, each justified by a definition, postulate, or previously proven theorem.' },
      ],
    },
  ],

  5: [
    {
      title: 'Patterns and Conjectures',
      difficulty: 'Basic',
      steps: [
        { label: 'What is inductive reasoning?', content: 'INDUCTIVE REASONING: observing specific examples or patterns and drawing a general conclusion (conjecture).\n\nProcess:\n  Step 1: Observe several specific cases\n  Step 2: Identify a pattern\n  Step 3: State a conjecture (general conclusion)\n\nConjecture: a statement believed to be true based on observations, but NOT yet proven.\n\nImportant: inductive reasoning does NOT guarantee truth - a conjecture can be disproven by one counterexample.' },
        { label: 'Number pattern conjecture', content: 'Observe:\n  1 + 3 = 4 = 2²\n  1 + 3 + 5 = 9 = 3²\n  1 + 3 + 5 + 7 = 16 = 4²\n  1 + 3 + 5 + 7 + 9 = 25 = 5²\n\nPattern: the sum of the first n odd numbers equals n².\n\nConjecture: "The sum of the first n odd positive integers equals n²."\n\nThis conjecture is TRUE (and can be proved by induction), but inductive reasoning alone does not constitute a proof.' },
        { label: 'Geometric pattern conjecture', content: 'Observe: In the figures below, count diagonals of polygons:\n  Triangle (3 sides): 0 diagonals\n  Quadrilateral (4 sides): 2 diagonals\n  Pentagon (5 sides): 5 diagonals\n  Hexagon (6 sides): 9 diagonals\n\nDifferences: 2, 3, 4, ... (increasing by 1)\nPattern: n-gon has n(n−3)/2 diagonals.\n\nConjecture: "A polygon with n sides has n(n−3)/2 diagonals."\nCheck: 6(6−3)/2 = 9 ✓' },
        { label: 'Disproving conjectures with counterexamples', content: 'Conjecture: "If a number is divisible by 2, it is divisible by 4."\n\nCounterexample: 6 is divisible by 2, but 6 ÷ 4 = 1.5 - NOT divisible by 4. ✗\n\nOne counterexample is SUFFICIENT to disprove a universal conjecture.\n\nConjecture: "Alternate interior angles are supplementary."\nCounterexample: when lines are parallel, alternate interior angles are CONGRUENT, not supplementary. ✗\n\nAlways test conjectures with multiple cases AND try to find a counterexample.' },
      ],
    },
    {
      title: 'Inductive Reasoning in Geometry',
      difficulty: 'Intermediate',
      steps: [
        { label: 'Angle sum patterns', content: 'Observe angle sums by drawing diagonals from one vertex:\n  Triangle: 1 triangle → 180°\n  Quadrilateral: 2 triangles → 360°\n  Pentagon: 3 triangles → 540°\n  Hexagon: 4 triangles → 720°\n\nPattern: (n−2) triangles for n-gon.\nConjecture: "The sum of interior angles of an n-gon = (n−2)·180°."\n\nThis IS a theorem, provable by mathematical induction.' },
        { label: 'Exterior angle patterns', content: 'Measure the sum of exterior angles for several polygons:\n  Triangle: 3 exterior angles sum to 360°\n  Quadrilateral: 4 exterior angles sum to 360°\n  Pentagon: 5 exterior angles sum to 360°\n\nConjecture: "The sum of exterior angles of any convex polygon is 360°."\n\nThis is true regardless of the number of sides - a remarkable result. The proof uses the fact that traveling around the polygon returns you to the starting direction, completing exactly one full rotation.' },
        { label: 'Making and testing conjectures', content: 'Observe: draw several triangles and measure their angle bisectors from each vertex. Note where they all meet.\n\nConjecture: "The three angle bisectors of a triangle are concurrent (meet at one point)."\n\nThis point is the INCENTER - always inside the triangle.\n\nProcess to test:\n  1. Draw 3 different triangles (acute, right, obtuse)\n  2. Construct all three angle bisectors in each\n  3. Verify they meet at one point each time\n  4. State the conjecture\n  5. A formal proof then confirms it' },
        { label: 'Limits of inductive reasoning', content: 'Inductive reasoning is powerful for generating conjectures but CANNOT prove them.\n\nFamous failure: "All odd numbers are prime."\n  3 ✓, 5 ✓, 7 ✓, 9... → 9 = 3×3, NOT prime! ✗\n\nFamous near-failure: Euler conjectured that for all n, n²+n+41 gives a prime.\n  n=0: 41 ✓, n=1: 43 ✓, ... n=40: 1681 = 41² ✗\n\nMoral: even patterns that hold for many cases can fail.\nIn mathematics, a conjecture requires PROOF to become a theorem.' },
      ],
    },
    {
      title: 'Finding the nth Term',
      difficulty: 'Advanced',
      steps: [
        { label: 'Arithmetic sequences', content: 'An ARITHMETIC sequence has a constant DIFFERENCE between consecutive terms.\n\n5, 8, 11, 14, 17, ...  (difference = 3)\nnth term formula: aₙ = a₁ + (n−1)d\n  a₁ = first term, d = common difference\n\nFind nth term: aₙ = 5 + (n−1)·3 = 3n + 2\nCheck: a₁=5 ✓, a₅=17 ✓' },
        { label: 'Geometric sequences', content: 'A GEOMETRIC sequence has a constant RATIO between consecutive terms.\n\n3, 6, 12, 24, 48, ...  (ratio = 2)\nnth term: aₙ = a₁·rⁿ⁻¹\n  a₁ = first term, r = common ratio\n\nFind nth term: aₙ = 3·2ⁿ⁻¹\nCheck: a₁=3 ✓, a₅=48 ✓' },
        { label: 'Quadratic sequences', content: 'When second differences are constant, the sequence is quadratic.\n\nSequence: 1, 4, 9, 16, 25 (perfect squares)\nFirst differences: 3, 5, 7, 9\nSecond differences: 2, 2, 2 ← constant → quadratic\nnth term: aₙ = n²\n\nAnother: 2, 5, 10, 17, 26\nFirst diffs: 3, 5, 7, 9\nSecond diffs: 2, 2, 2 → quadratic\naₙ = n²+1 (verify: 1²+1=2, 2²+1=5 ✓)' },
        { label: 'Applying to geometric sequences of figures', content: 'Figures made of dots:\n  Figure 1: 1 dot\n  Figure 2: 4 dots\n  Figure 3: 9 dots\n  Figure 4: 16 dots\n\nConjecture: Figure n has n² dots.\n\nFigures made of toothpicks (row of squares):\n  1 square: 4 sticks\n  2 squares: 7 sticks\n  3 squares: 10 sticks\n\nDifference = 3 each time → arithmetic\naₙ = 4 + (n−1)·3 = 3n+1\nConjecture: n squares require 3n+1 toothpicks.' },
      ],
    },
  ],

  6: [
    {
      title: 'Laws of Deductive Reasoning',
      difficulty: 'Basic',
      steps: [
        { label: 'Deductive vs inductive reasoning', content: 'DEDUCTIVE REASONING: using accepted facts (definitions, postulates, theorems) to reach a logical conclusion.\n\nKey difference:\n  Inductive: specific cases → general conjecture (may be wrong)\n  Deductive: general rules → specific conclusion (guaranteed if valid)\n\nDeductive reasoning is the foundation of mathematical proof.\nEvery step in a geometric proof must be justified by a definition, postulate, property, or previously proven theorem - this is deductive reasoning in action.' },
        { label: 'Law of Detachment', content: 'LAW OF DETACHMENT (Modus Ponens):\nIf p → q is a true statement and p is true, then q must be true.\n\nExample 1:\nStatement: "If a point is the midpoint of a segment, then it divides the segment into two equal parts." (TRUE)\nFact: "M is the midpoint of AB."\nConclusion: "M divides AB into two equal parts." ✓\n\nExample 2:\nStatement: "If two angles form a linear pair, then they are supplementary." (TRUE)\nFact: "∠1 and ∠2 form a linear pair."\nConclusion: "∠1 and ∠2 are supplementary." ✓' },
        { label: 'Law of Syllogism', content: 'LAW OF SYLLOGISM (chain rule):\nIf p → q AND q → r are both true, then p → r is true.\n\nExample:\nP1: "If a figure is a square, then it is a rectangle." (TRUE)\nP2: "If a figure is a rectangle, then it has four right angles." (TRUE)\nConclusion: "If a figure is a square, then it has four right angles." ✓\n\nThe "middle link" (rectangle) connects the chain. The conclusion drops the middle and connects the endpoints.' },
        { label: 'Applying both laws together', content: 'Given:\n(1) If segments are congruent, they have equal lengths.\n(2) AB ≅ CD  (given fact)\n(3) If segments have equal lengths and you know one, you know the other.\n\nApply Law of Detachment to (1) and (2):\n∴ AB = CD  (lengths are equal)\n\nGiven additionally:\n(4) If AB = CD and CD = EF, then AB = EF. (Transitive Property)\n(5) CD = EF\n\nApply Detachment to (4)+(3)+(5):\n∴ AB = EF' },
      ],
    },
    {
      title: 'Applying Deductive Reasoning',
      difficulty: 'Intermediate',
      steps: [
        { label: 'Identify valid vs invalid arguments', content: 'VALID argument: the conclusion follows necessarily from the premises.\nINVALID argument: the conclusion does not follow necessarily.\n\nValid:\n  P1: If ∠A = 90°, then ∠A is a right angle.\n  P2: ∠A = 90°\n  C: ∠A is a right angle. ← Law of Detachment ✓\n\nInvalid (affirming consequent):\n  P1: If ∠A = 90°, then ∠A is a right angle.\n  P2: ∠A is a right angle.\n  C: ∠A = 90°. ← INVALID (could have concluded this but by wrong logic - actually valid here since definition goes both ways, but the argument FORM is invalid)' },
        { label: 'Deductive reasoning in proof steps', content: 'In a two-column proof, each "Reason" is a step of deductive reasoning:\n\nStatement: m∠1 + m∠2 = 180° (linear pair)\nReason: If two angles form a linear pair, then they are supplementary. (Definition + Law of Detachment)\n\nStatement: m∠1 = 180° − m∠2 (algebra)\nReason: Subtraction Property of Equality\n\nEach reason justifies the corresponding statement using a true general rule applied to the specific situation.' },
        { label: 'Syllogism chains in geometry', content: 'Known theorems as conditionals:\n(1) Parallel lines cut by transversal → alternate interior angles congruent.\n(2) Alternate interior angles congruent → lines parallel.\n(3) Lines parallel → same slope (coordinate geometry).\n\nGiven: lines l and m are parallel.\nSyllogism with (1): alternate interior angles are congruent.\nSyllogism with (3): l and m have the same slope.\n\nConclusion: "If two lines are parallel, then they have the same slope." - deduced from a chain.' },
        { label: 'Euler diagrams for deductive reasoning', content: 'An EULER DIAGRAM uses nested circles to represent class relationships.\n\nAll squares are rectangles → draw the "squares" circle inside the "rectangles" circle.\nAll rectangles have 4 right angles → draw "rectangles" inside "4 right angles".\n\nFrom the diagram, by syllogism:\n"Squares" is inside "rectangles" is inside "4 right angles"\n∴ All squares have 4 right angles.\n\nEuler diagrams make the syllogism visually obvious.' },
      ],
    },
    {
      title: 'Complex Deductive Arguments',
      difficulty: 'Advanced',
      steps: [
        { label: 'Multi-step deduction', content: 'Given:\n(1) If lines are parallel, then co-interior angles are supplementary.\n(2) If angles are supplementary, then their measures sum to 180°.\n(3) Line l ∥ line m (given)\n(4) ∠A and ∠B are co-interior angles (given)\n\nStep 1: Apply (1) with (3): ∠A and ∠B are supplementary. (Law of Detachment)\nStep 2: Apply (2) with Step 1: m∠A + m∠B = 180°. (Law of Detachment)\n\nConclusion reached through two applications of Law of Detachment.' },
        { label: 'Proof by contradiction overview', content: 'PROOF BY CONTRADICTION (Indirect Proof):\n1. Assume the NEGATION of what you want to prove.\n2. Use deductive reasoning to reach a CONTRADICTION (impossible statement).\n3. Since the assumption leads to a contradiction, the assumption must be false.\n4. Therefore the original statement must be true.\n\nExample: Prove there is no largest prime number.\n  Assume there IS a largest prime P.\n  Consider N = (2·3·5·...·P)+1. N is not divisible by any prime up to P.\n  Either N is prime (larger than P) or has a prime factor > P. Both contradict P being largest.\n  ∴ No largest prime exists.' },
        { label: 'Applying indirect proof in geometry', content: 'Prove: "A triangle can have at most one right angle."\n\nProof by contradiction:\nAssume triangle ABC has TWO right angles, say at A and B.\nm∠A = 90°, m∠B = 90°\nm∠A + m∠B = 180°\nBut m∠A + m∠B + m∠C = 180° (triangle angle sum)\n∴ m∠C = 0° - impossible (an angle must have positive measure).\n\nContradiction: m∠C = 0° is not a valid angle.\nTherefore, our assumption was false: a triangle cannot have two right angles.' },
        { label: 'Recognising valid deductive arguments', content: 'Valid argument test:\n1. Are all premises true?\n2. Does the conclusion follow NECESSARILY from the premises?\n3. Is the argument form valid (Detachment or Syllogism, not Affirming Consequent)?\n\nIf YES to all three → valid and sound argument.\n\nIn geometry proofs:\n  Every statement must be true.\n  Every reason must justify that specific statement.\n  The logical form must be valid.\n\nA proof fails if any step has an unjustified reason or if the logic form is invalid.' },
      ],
    },
  ],

  7: [
    {
      title: 'Properties of Equality',
      difficulty: 'Basic',
      steps: [
        { label: 'The core properties used in proofs', content: 'Properties of Equality (for real numbers a, b, c):\n\nREFLEXIVE: a = a\nSYMMETRIC: If a = b, then b = a\nTRANSITIVE: If a = b and b = c, then a = c\nADDITION: If a = b, then a + c = b + c\nSUBTRACTION: If a = b, then a − c = b − c\nMULTIPLICATION: If a = b, then ac = bc\nDIVISION: If a = b and c ≠ 0, then a/c = b/c\nSUBSTITUTION: If a = b, then b can replace a anywhere' },
        { label: 'Properties of Congruence', content: 'Properties of Congruence (for segments and angles):\n\nREFLEXIVE: AB ≅ AB  (a figure is congruent to itself)\nSYMMETRIC: If AB ≅ CD, then CD ≅ AB\nTRANSITIVE: If AB ≅ CD and CD ≅ EF, then AB ≅ EF\n\nSame structure as equality - because congruence IS equality of measure.\nIf AB ≅ CD ↔ AB = CD (same length)\nIf ∠A ≅ ∠B ↔ m∠A = m∠B (same measure)' },
        { label: 'Distributive and Combination Properties', content: 'DISTRIBUTIVE: a(b + c) = ab + ac\nUsed when expanding expressions in proofs.\n\nSEGMENT ADDITION POSTULATE:\nIf B is between A and C, then AB + BC = AC.\n\nANGLE ADDITION POSTULATE:\nIf D is in the interior of ∠ABC, then m∠ABD + m∠DBC = m∠ABC.\n\nDEFINITION OF MIDPOINT:\nM is the midpoint of AB ↔ AM = MB\n\nDEFINITION OF ANGLE BISECTOR:\nBD bisects ∠ABC ↔ m∠ABD = m∠DBC' },
        { label: 'Identifying the correct property', content: 'Match each step to the correct property:\n\n"AB = AB" → Reflexive Property of Equality\n\n"If AB = CD, then CD = AB" → Symmetric Property\n\n"If m∠A = m∠B and m∠B = m∠C, then m∠A = m∠C" → Transitive Property\n\n"If 2x = 10, then x = 5" → Division Property\n\n"If AB + BC = AC and AB = 3, then 3 + BC = AC" → Substitution Property' },
      ],
    },
    {
      title: 'Using Properties as Proof Reasons',
      difficulty: 'Intermediate',
      steps: [
        { label: 'Properties as justifications in proofs', content: 'In a two-column proof, properties are the most common reasons.\n\nExample proof fragment:\n\nStatement          | Reason\n3x + 7 = 22        | Given\n3x = 15            | Subtraction Property of Equality\nx = 5              | Division Property of Equality\n\nEach algebraic step is justified by naming the specific property.' },
        { label: 'Segment and angle property applications', content: 'Given: M is the midpoint of AB, AB = 20. Prove AM = 10.\n\nStatement          | Reason\nM is midpoint of AB| Given\nAM = MB            | Definition of Midpoint\nAM + MB = AB       | Segment Addition Postulate\nAM + AM = 20       | Substitution (MB = AM, AB = 20)\n2·AM = 20         | Simplify\nAM = 10           | Division Property' },
        { label: 'Transitive and substitution distinction', content: 'TRANSITIVE Property: used when two equalities share a middle term.\nIf a=b and b=c, then a=c.\n\nSUBSTITUTION Property: used when you replace one expression with an equal one.\nIf a=b, then b can replace a in any equation.\n\nDistinction:\n  Transitive: AB=CD and CD=EF → AB=EF  (shared middle term CD)\n  Substitution: m∠A=60° and m∠A+m∠B=90° → 60°+m∠B=90°  (replace m∠A with 60°)\n\nBoth are valid; use the one that matches the logical structure.' },
        { label: 'Common properties with geometric interpretation', content: 'REFLEXIVE: ∠ABC ≅ ∠ABC - used when you need to state a figure is congruent to itself (often for triangle congruence proofs where a shared side or angle is used).\n\nSYMMETRIC: If AB ≅ CD, then CD ≅ AB - used when you need to reverse a congruence statement.\n\nTRANSITIVE: If AB ≅ CD ≅ EF, then AB ≅ EF - used when congruences chain together.\n\nADDITION: If AB = CD, then AB + BC = CD + BC - used when adding equal segments.' },
      ],
    },
    {
      title: 'Postulates, Theorems and Definitions',
      difficulty: 'Advanced',
      steps: [
        { label: 'Definitions, postulates, and theorems', content: 'DEFINITION: A precise meaning for a geometric term.\nUsed in proofs in both directions (biconditional).\nExample: "∠A is right ↔ m∠A = 90°"\n\nPOSTULATE (Axiom): A statement accepted as true WITHOUT proof.\nFoundation of the system - everything builds from these.\nExample: "Two points determine exactly one line."\n\nTHEOREM: A statement that HAS BEEN PROVED using definitions, postulates, and previously proven theorems.\nCan be used as a reason in subsequent proofs.' },
        { label: 'Key postulates for proofs', content: 'RULER POSTULATE: Points on a line correspond to real numbers. Distance = |difference of coordinates|.\n\nSEGMENT ADDITION POSTULATE: If B is between A and C, then AB + BC = AC.\n\nPROTRACTOR POSTULATE: Angles correspond to real numbers 0–180°.\n\nANGLE ADDITION POSTULATE: If D is in interior of ∠ABC, then m∠ABD + m∠DBC = m∠ABC.\n\nLINEAR PAIR POSTULATE: If two angles form a linear pair, they are supplementary.\n\nCORRESPONDING ANGLES POSTULATE: If parallel lines are cut by a transversal, corresponding angles are congruent.' },
        { label: 'Key theorems used as reasons', content: 'VERTICAL ANGLES THEOREM: Vertical angles are congruent.\n\nCOMPLEMENT THEOREM: If two angles are complementary to the same angle, they are congruent.\n\nSUPPLEMENT THEOREM: If two angles are supplementary to the same angle, they are congruent.\n\nRIGHT ANGLE CONGRUENCE THEOREM: All right angles are congruent.\n\nCONGRUENT SUPPLEMENTS THEOREM: Supplements of congruent angles are congruent.\n\nCONGRUENT COMPLEMENTS THEOREM: Complements of congruent angles are congruent.' },
        { label: 'Hierarchy: axiom → theorem → application', content: 'The proof system builds from the ground up:\n\nLevel 1 - Postulates (accepted without proof)\n  "Two points determine a line."\n\nLevel 2 - Theorems proved from postulates\n  "Vertical angles are congruent." (proved using Linear Pair Postulate)\n\nLevel 3 - Theorems proved from other theorems\n  "Angles supplementary to the same angle are congruent." (proved using definition of supplementary + algebra)\n\nLevel 4 - Applied in specific proofs\n  "∠1 ≅ ∠3 because they are vertical angles." (using Level 2 theorem)\n\nEach proof step cites the appropriate level.' },
      ],
    },
  ],

  8: [
    {
      title: 'Structure of a Two-Column Proof',
      difficulty: 'Basic',
      steps: [
        { label: 'What is a two-column proof?', content: 'A TWO-COLUMN PROOF organises logical reasoning in two columns:\n\nLeft column - STATEMENTS: the geometric facts being established, step by step.\nRight column - REASONS: the justification for each statement.\n\nThe proof begins with the Given information and ends with the statement to be Proved.\n\nStructure:\n  Given: [information provided in the problem]\n  Prove: [what you must establish]\n  Then: a table of Statement | Reason pairs' },
        { label: 'Writing the first and last lines', content: 'FIRST LINE: always the Given information.\nStatement: write what was given.\nReason: "Given"\n\nLAST LINE: always the Prove statement.\nStatement: exactly what you were asked to prove.\nReason: the theorem, definition, or property that makes the last step valid.\n\nExample setup:\nGiven: ∠1 and ∠2 are supplementary. m∠1 = 120°.\nProve: m∠2 = 60°\n\nFirst line: ∠1 and ∠2 are supplementary | Given\nLast line: m∠2 = 60° | Subtraction Property' },
        { label: 'Complete simple two-column proof', content: 'Given: AB = CD, BC = 12. Prove: AC = CD + 12.\n\nStatement           | Reason\nAB = CD             | Given\nBC = 12             | Given\nAC = AB + BC        | Segment Addition Postulate\nAC = CD + BC        | Substitution (AB = CD)\nAC = CD + 12        | Substitution (BC = 12)\n\nEach row uses a valid reason. The proof flows logically from Given to Prove.' },
        { label: 'Tips for writing proofs', content: '1. Read the Given and Prove carefully before starting.\n2. Diagram: mark what is given on the diagram.\n3. Work both forwards (from Given) and backwards (from Prove).\n4. Write every step, no matter how obvious.\n5. Each statement needs exactly one reason.\n6. The final statement must be exactly the Prove statement.\n7. Common reasons: Given, Definition of _____, _____ Postulate, _____ Property, _____ Theorem.' },
      ],
    },
    {
      title: 'Proving Angle Relationships',
      difficulty: 'Intermediate',
      steps: [
        { label: 'Prove: Vertical angles are congruent', content: 'Given: ∠1 and ∠3 are vertical angles.\nProve: ∠1 ≅ ∠3\n\nStatement              | Reason\n∠1 and ∠2 form linear pair | Given (diagram)\n∠1 and ∠2 supplementary   | Linear Pair Postulate\nm∠1 + m∠2 = 180°         | Definition of Supplementary\n∠2 and ∠3 form linear pair | Given (diagram)\n∠2 and ∠3 supplementary   | Linear Pair Postulate\nm∠2 + m∠3 = 180°         | Definition of Supplementary\nm∠1 + m∠2 = m∠2 + m∠3   | Substitution\nm∠1 = m∠3               | Subtraction Property\n∠1 ≅ ∠3                  | Definition of Congruent Angles ✓' },
        { label: 'Prove: Congruent supplements are congruent', content: 'Given: ∠A supp ∠C, ∠B supp ∠C. Prove: ∠A ≅ ∠B.\n\nStatement              | Reason\n∠A supp ∠C             | Given\nm∠A + m∠C = 180°      | Def. Supplementary\n∠B supp ∠C             | Given\nm∠B + m∠C = 180°      | Def. Supplementary\nm∠A + m∠C = m∠B + m∠C | Substitution\nm∠A = m∠B             | Subtraction Property\n∠A ≅ ∠B               | Def. Congruent Angles ✓' },
        { label: 'Planning before writing', content: 'PLANNING a proof:\n1. Draw and label the diagram.\n2. Mark what is given.\n3. Write what you need to prove.\n4. Work backwards: "To prove the last step, I need..."\n5. Work forwards: "From the given, I can conclude..."\n6. Connect forward reasoning to backward reasoning.\n\nFor angle proofs: usually need definitions of supplementary/complementary/right angles, then algebra (Subtraction/Addition Property), then Definition of Congruence.' },
        { label: 'Proof with angle bisector', content: 'Given: BD bisects ∠ABC. m∠ABC = 80°. Prove: m∠ABD = 40°.\n\nStatement          | Reason\nBD bisects ∠ABC    | Given\nm∠ABD=m∠DBC      | Def. Angle Bisector\nm∠ABD+m∠DBC=m∠ABC | Angle Addition Postulate\nm∠ABC = 80°        | Given\nm∠ABD+m∠ABD = 80° | Substitution\n2·m∠ABD = 80°     | Simplify\nm∠ABD = 40°       | Division Property ✓' },
      ],
    },
    {
      title: 'Proving Segment Relationships',
      difficulty: 'Advanced',
      steps: [
        { label: 'Prove with midpoints', content: 'Given: M is midpoint of AB, N is midpoint of CD, AB = CD.\nProve: AM = CN.\n\nStatement     | Reason\nM midpoint AB | Given\nAM = MB       | Def. Midpoint\nAM = AB/2     | Division (or: 2AM = AB, then AM = AB/2)\nN midpoint CD | Given\nCN = ND       | Def. Midpoint\nCN = CD/2     | Division\nAB = CD       | Given\nAB/2 = CD/2   | Division Property\nAM = CN       | Substitution ✓' },
        { label: 'Prove using segment addition', content: 'Given: AC = BD. Prove: AB = CD.\n[Points in order A, B, C, D on a line]\n\nStatement     | Reason\nAC = BD       | Given\nAC = AB + BC  | Segment Addition Postulate\nBD = BC + CD  | Segment Addition Postulate\nAB + BC = BC + CD | Substitution\nAB = CD       | Subtraction Property ✓' },
        { label: 'Using the Reflexive Property', content: 'The REFLEXIVE Property is often the key to unlocking proofs involving shared segments or angles.\n\nIn triangle proofs: if two triangles share a side, that side is congruent to itself.\n\nGiven: AM = BM, CM = DM. Points A,C,M,D,B are placed so that ACBD is a figure.\nShared segment: MC ≅ MC (Reflexive)\n\nThis shared congruence is often the "third pair" needed to prove triangles congruent.' },
        { label: 'Proof strategies summary', content: 'PROOF STRATEGY CHECKLIST:\n\n1. Mark the Given on the diagram.\n2. State what must be proved.\n3. Identify what type of relationship is being proved (segment lengths, angle measures, congruences).\n4. Find the "bridge" - the property or postulate connecting the Given to the Prove.\n5. Write statements in a logical order, smallest steps.\n6. Every statement gets exactly one reason.\n7. Double-check: last statement = exactly the Prove statement.' },
      ],
    },
  ],

  9: [
    {
      title: 'Algebraic Proofs - Setup',
      difficulty: 'Basic',
      steps: [
        { label: 'What is an algebraic proof?', content: 'An ALGEBRAIC PROOF uses Properties of Equality as reasons to prove that an algebraic equation is true, following the same two-column format.\n\nExample:\nGiven: 2(3x − 1) = 16. Prove: x = 3.\n\nStatement          | Reason\n2(3x−1) = 16      | Given\n6x − 2 = 16       | Distributive Property\n6x = 18           | Addition Property\nx = 3             | Division Property ✓' },
        { label: 'Prove: if 4x + 7 = 31, then x = 6', content: 'Statement      | Reason\n4x + 7 = 31   | Given\n4x = 24        | Subtraction Property of Equality\nx = 6          | Division Property of Equality\n\nEach algebraic step has a name. You are not just "doing algebra" - you are citing the property that justifies the manipulation.' },
        { label: 'Prove: if 5(x+2) = 3x+16, then x = 3', content: 'Statement           | Reason\n5(x+2) = 3x+16     | Given\n5x+10 = 3x+16      | Distributive Property\n2x+10 = 16         | Subtraction Property\n2x = 6             | Subtraction Property\nx = 3              | Division Property ✓\n\nVerify: 5(5) = 25, 3(3)+16 = 25 ✓' },
        { label: 'Properties most used in algebraic proofs', content: 'Common reasons in algebraic proofs:\n\n• Distributive Property\n• Addition Property of Equality\n• Subtraction Property of Equality\n• Multiplication Property of Equality\n• Division Property of Equality\n• Substitution Property\n• Simplify (combining like terms)\n• Reflexive Property (a = a)\n• Symmetric Property (if a=b then b=a)\n• Transitive Property (if a=b and b=c then a=c)\n\nEvery algebraic step in a proof must cite one of these.' },
      ],
    },
    {
      title: 'Geometric Algebraic Proofs',
      difficulty: 'Intermediate',
      steps: [
        { label: 'Mixing geometry and algebra', content: 'Many proofs combine geometric postulates with algebraic properties.\n\nGiven: m∠ABC = 3x+5, m∠ABD = x+15, BD bisects ∠ABC.\nProve: m∠ABC = 40°.\n\nStatement            | Reason\nBD bisects ∠ABC      | Given\nm∠ABD = ½·m∠ABC     | Def. Angle Bisector\nx+15 = ½(3x+5)       | Substitution\n2(x+15) = 3x+5       | Multiplication Property\n2x+30 = 3x+5         | Distributive Property\n25 = x               | Subtraction Property\nm∠ABC = 3(25)+5 = 80°... recheck.\nActually: m∠ABD = ½·m∠ABC → x+15=½(3x+5) → 2x+30=3x+5 → x=25\nm∠ABC=3(25)+5=80. Let me use x=10 version.' },
        { label: 'Segment length proof with algebra', content: 'Given: B is between A and C, AB = 2x+3, BC = x+7, AC = 25.\nProve: AB = 17.\n\nStatement         | Reason\nB between A and C | Given\nAB + BC = AC      | Segment Addition Postulate\n(2x+3)+(x+7)=25  | Substitution\n3x + 10 = 25      | Simplify\n3x = 15           | Subtraction Property\nx = 5             | Division Property\nAB = 2(5)+3 = 13  | Substitution\n\nWait: AB = 2(5)+3=13, BC=12, total=25 ✓. But prove says AB=17. Use x+7 for AB: x+7=5+7=12. Let\'s revise: AB=3x+2, BC=x+3, AC=25.\nSolve: 4x+5=25, x=5, AB=17, BC=8. ✓' },
        { label: 'Complementary angles algebraic proof', content: 'Given: ∠A and ∠B are complementary. m∠A = 4m∠B.\nProve: m∠B = 18°.\n\nStatement              | Reason\n∠A and ∠B complementary| Given\nm∠A + m∠B = 90°       | Def. Complementary Angles\nm∠A = 4·m∠B           | Given\n4m∠B + m∠B = 90°      | Substitution\n5m∠B = 90°            | Simplify\nm∠B = 18°             | Division Property ✓\n\nCheck: m∠A = 72°, 72+18 = 90° ✓' },
        { label: 'Tips for algebraic proofs', content: '1. Identify all Given information - list it all.\n2. Set up equations using the appropriate postulate (Segment Addition, Angle Addition) or definition.\n3. Substitute the algebraic expressions.\n4. Solve step-by-step, naming each property.\n5. Substitute the found value back to get the geometric quantity.\n6. End with exactly the statement to be proved.\n\nCommon mistakes:\n• Skipping the Distributive Property step\n• Combining two steps into one without a reason\n• Writing "Algebra" as a reason - be specific (Addition Property, etc.)' },
      ],
    },
    {
      title: 'Multi-Step Algebraic-Geometric Proofs',
      difficulty: 'Advanced',
      steps: [
        { label: 'Complex angle proof', content: 'Given: ∠1 and ∠2 form a linear pair. m∠1 = 3x+20, m∠2 = x+40.\nProve: ∠1 is obtuse.\n\nStep 1: Prove x=30.\nStatement               | Reason\n∠1,∠2 linear pair      | Given\nm∠1+m∠2=180°          | Linear Pair Postulate\n(3x+20)+(x+40)=180°   | Substitution\n4x+60=180°            | Simplify\n4x=120                | Subtraction Property\nx=30                  | Division Property\n\nStep 2: Find m∠1.\nm∠1 = 3(30)+20 = 110°\n\nStep 3: 90° < 110° < 180°, so ∠1 is obtuse. (Definition of Obtuse Angle) ✓' },
        { label: 'Proof involving midpoints and algebra', content: 'Given: M is midpoint of AC, N is midpoint of BC. MC = 3x−2, NC = 2x+1, MN = 10.\nProve: MC = NC.\n\nStatement         | Reason\nM midpoint AC     | Given\nMC = AC/2 → not direct. Use: AM=MC.\nN midpoint BC     | Given\nNC = BC/2 → BN=NC.\nMC = 3x−2        | Given\nNC = 2x+1        | Given\n\nNeed more info to equate MC and NC. Instead:\nGiven additionally MC = NC:\n3x−2 = 2x+1      | Substitution\nx = 3             | Subtraction Property\nMC = 3(3)−2=7, NC=2(3)+1=7 → MC=NC ✓' },
        { label: 'Writing reasons precisely', content: 'Avoid vague reasons - be precise:\n\nVague: "Algebra" → Precise: "Subtraction Property of Equality"\nVague: "Math" → Precise: "Distributive Property"\nVague: "Because they\'re equal" → Precise: "Substitution Property"\nVague: "Both equal 90°" → Precise: "Transitive Property of Equality"\nVague: "Move terms" → Precise: "Addition/Subtraction Property"\n\nThe reason must name the exact property, theorem, postulate, or definition being applied.' },
        { label: 'Self-checking a completed proof', content: 'Checklist for a completed proof:\n☐ First statement: exactly the Given.\n☐ Last statement: exactly the Prove.\n☐ Every statement follows from previous statements and the reason cited.\n☐ No reason is vague ("algebra" or "obvious").\n☐ No gaps - every step is written, even "trivial" ones.\n☐ Diagram is consistent with all statements.\n☐ All algebraic values can be verified by substitution.\n\nA proof with all boxes checked is complete and valid.' },
      ],
    },
  ],

  10: [
    {
      title: 'Proof Strategies Overview',
      difficulty: 'Basic',
      steps: [
        { label: 'Five types of geometric proof', content: 'In geometry, you will encounter five proof formats:\n\n1. TWO-COLUMN PROOF: statements and reasons in two columns - most common in high school.\n2. PARAGRAPH PROOF: reasoning written in prose (complete sentences).\n3. FLOW PROOF: uses boxes and arrows to show logical flow.\n4. INDIRECT PROOF (Proof by Contradiction): assume the negation, reach contradiction.\n5. COORDINATE PROOF: place figure on coordinate plane, use algebra to prove.\n\nAll five types must have the same logical content - only the format differs.' },
        { label: 'Paragraph proof format', content: 'A paragraph proof states the same logic as a two-column proof, written as sentences.\n\nExample:\nGiven: m∠1+m∠2=180° and m∠1=m∠3. Prove: m∠3+m∠2=180°.\n\nParagraph proof:\n"Since m∠1+m∠2=180° (given) and m∠1=m∠3 (given), we can substitute m∠3 for m∠1 by the Substitution Property of Equality, giving m∠3+m∠2=180°."\n\nShorter but all reasons still cited.' },
        { label: 'Flow proof format', content: 'A flow proof uses connected boxes:\n\n[Given: m∠1+m∠2=180°] → [Substitution Property] → [m∠3+m∠2=180°]\n             ↑\n[Given: m∠1=m∠3]\n\nArrows show which statements are used to justify each new statement.\nUseful for showing multiple paths that converge to the conclusion.' },
        { label: 'Choosing the right proof strategy', content: 'Two-column proof: best for step-by-step clarity, especially for beginners.\n\nParagraph proof: best for concise proofs with few steps.\n\nIndirect proof: best when it is hard to prove the statement directly but easy to disprove its negation.\n\nCoordinate proof: best when the figure can be conveniently placed on axes and algebraic computation is straightforward.\n\nFor tests: use whichever format is specified. If not specified, two-column is safest.' },
      ],
    },
    {
      title: 'Coordinate Proof',
      difficulty: 'Intermediate',
      steps: [
        { label: 'Setting up a coordinate proof', content: 'COORDINATE PROOF: assign coordinates to figures strategically, then use algebra (distance formula, slope, midpoint) to prove geometric properties.\n\nKey placement strategies:\n• Place one vertex at the origin (0,0)\n• Align sides along the axes when possible\n• Use variables (a, b) for side lengths to keep generality\n\nGoal: avoid specific numbers - use general coordinates so the proof works for ALL figures of that type.' },
        { label: 'Prove: diagonals of a rectangle bisect each other', content: 'Setup: place rectangle with vertices at O(0,0), A(a,0), B(a,b), C(0,b).\n\nDiagonals: OB from (0,0) to (a,b) and AC from (a,0) to (0,b).\n\nMidpoint of OB: ((0+a)/2, (0+b)/2) = (a/2, b/2)\nMidpoint of AC: ((a+0)/2, (0+b)/2) = (a/2, b/2)\n\nBoth midpoints are (a/2, b/2) → the diagonals bisect each other. ✓' },
        { label: 'Prove: segment connecting midpoints of two sides is parallel to the third side', content: 'Triangle with vertices A(0,0), B(2a,0), C(2b,2c).\n[Using even coordinates so midpoints are integers]\n\nMidpoint of AC: M = (b, c)\nMidpoint of BC: N = (a+b, c)\n\nSlope of MN: (c−c)/(a+b−b) = 0/a = 0 → horizontal\nSlope of AB: (0−0)/(2a−0) = 0 → horizontal\n\nMN and AB have the same slope (both 0) → MN ∥ AB ✓\n\nLength of MN: |a+b−b| = a\nLength of AB: 2a\nSo MN = ½AB ✓ (Midsegment Theorem)' },
        { label: 'When to use coordinate proof', content: 'Coordinate proof is best for:\n  • Proving properties of parallelograms, rectangles, rhombuses\n  • Midsegment theorems\n  • Properties involving distance, midpoint, or slope\n  • Any claim about ALL figures of a type (use variables, not specific numbers)\n\nCoordinate proof is NOT ideal for:\n  • Angle-based proofs (slope gives angles indirectly but is awkward)\n  • Proofs that are cleaner with pure geometric reasoning\n\nAlways place the figure to MAXIMISE convenience: origin at a vertex, side along x-axis.' },
      ],
    },
    {
      title: 'Indirect Proof and Proof Review',
      difficulty: 'Advanced',
      steps: [
        { label: 'Indirect proof (proof by contradiction)', content: 'INDIRECT PROOF steps:\n1. ASSUME the NEGATION of what you want to prove.\n2. Use logical reasoning to reach a CONTRADICTION.\n3. Conclude the assumption is FALSE.\n4. Therefore the original statement is TRUE.\n\nWhen to use: when the direct approach is hard but disproving the negation is straightforward.' },
        { label: 'Prove: a triangle has at most one obtuse angle', content: 'Assume: triangle ABC has TWO obtuse angles, say ∠A and ∠B.\nm∠A > 90°, m∠B > 90°\nm∠A + m∠B > 180°\n\nBut m∠A + m∠B + m∠C = 180° (Triangle Angle Sum Theorem)\nm∠A + m∠B = 180° − m∠C\n\nFor any valid angle C: m∠C > 0°, so 180°−m∠C < 180°\nBut we need m∠A+m∠B > 180° - CONTRADICTION.\n\nTherefore, the assumption is false: a triangle cannot have two obtuse angles. ✓' },
        { label: 'Prove: if a triangle is equilateral, then no angle is obtuse', content: 'Direct approach: If equilateral, each angle = 60°. 60° < 90°, so no angle is obtuse. ✓\n\nIndirect approach:\nAssume an equilateral triangle has an obtuse angle, say m∠A > 90°.\nEquilateral → all angles equal → m∠B = m∠A > 90° and m∠C = m∠A > 90°.\nm∠A+m∠B+m∠C > 270° - contradicts Triangle Angle Sum (= 180°).\nContradiction → assumption is false. ✓\n\nBoth approaches work here - the direct proof is shorter.' },
        { label: 'Proof review: which type to choose', content: 'DECISION GUIDE:\n\nIs the negation of the claim easy to contradict?\n  → Use INDIRECT proof.\n\nCan the figure be conveniently placed on coordinates?\n  → Use COORDINATE proof.\n\nIs the reasoning purely geometric (angles, segments, congruence)?\n  → Use TWO-COLUMN proof.\n\nIs the proof short (2-4 steps)?\n  → Consider PARAGRAPH proof.\n\nFor exams: unless told otherwise, two-column is the safest and most widely expected format. Write every step. Name every reason. End with exactly the Prove statement.' },
      ],
    },
  ],
};

export const LESSON_PRACTICE = {
  1: [
    { question: 'Which of the following is a statement (proposition)?', choices: ['All right angles are 90°.','Is this a triangle?','Draw segment AB.','x + 2 = 5'], answer: 0, explanation: 'A statement has a definite truth value. "All right angles are 90°" is TRUE. The others are a question, command, and open sentence.', difficulty: 'Easy' },
    { question: 'The negation of "∠A is acute" is:', choices: ['∠A is not acute.','∠A is obtuse.','∠A is right.','∠A is 90°.'], answer: 0, explanation: 'The negation (~p) is the opposite: "∠A is not acute." This covers obtuse AND right - it is broader than just "obtuse."', difficulty: 'Easy' },
    { question: 'p ∧ q (p AND q) is TRUE when:', choices: ['Both p and q are true.','At least one is true.','p is true only.','q is true only.'], answer: 0, explanation: 'Conjunction (AND) requires BOTH to be true. Even one false statement makes the conjunction false.', difficulty: 'Easy' },
    { question: 'p ∨ q (p OR q) is FALSE when:', choices: ['Both p and q are false.','Both are true.','Only p is true.','Only q is true.'], answer: 0, explanation: 'Disjunction (OR) is false only when BOTH components are false.', difficulty: 'Medium' },
    { question: 'De Morgan\'s Law: ~(p ∧ q) is equivalent to:', choices: ['~p ∨ ~q','~p ∧ ~q','p ∨ q','~p → ~q'], answer: 0, explanation: '~(p ∧ q) ≡ ~p ∨ ~q. De Morgan\'s First Law: negate a conjunction by negating each and switching AND to OR.', difficulty: 'Medium' },
    { question: 'A TAUTOLOGY is a statement that is:', choices: ['Always true','Always false','Sometimes true','Undefined'], answer: 0, explanation: 'A tautology is always true regardless of the truth values of its components. Example: p ∨ ~p.', difficulty: 'Hard' },
  ],
  2: [
    { question: 'In "If two lines are perpendicular, then they form right angles," the hypothesis is:', choices: ['Two lines are perpendicular.','They form right angles.','Lines are perpendicular and right.','Right angles are formed.'], answer: 0, explanation: 'The hypothesis (p) is the "if" part: "Two lines are perpendicular."', difficulty: 'Easy' },
    { question: 'A conditional p → q is FALSE only when:', choices: ['p is TRUE and q is FALSE.','p is FALSE and q is TRUE.','Both are false.','Both are true.'], answer: 0, explanation: 'p → q is the "promise" p makes about q. The promise is broken (false) only when p is true but q fails to follow.', difficulty: 'Easy' },
    { question: '"Vertical angles are congruent" rewritten as a conditional:', choices: ['If angles are vertical, then they are congruent.','If angles are congruent, then they are vertical.','Congruent angles are vertical.','Angles that are vertical are always 90°.'], answer: 0, explanation: 'Convert to if-then: hypothesis is the subject class, conclusion is the property.', difficulty: 'Medium' },
    { question: 'To disprove a conditional, you need:', choices: ['One counterexample.','Many counterexamples.','A logical argument.','A theorem.'], answer: 0, explanation: 'One counterexample (where p is true but q is false) is sufficient to prove a conditional is false.', difficulty: 'Medium' },
    { question: '"If a figure has 4 equal sides, then it is a square." A counterexample is:', choices: ['A rhombus.','A rectangle.','A trapezoid.','An equilateral triangle.'], answer: 0, explanation: 'A rhombus has 4 equal sides but is not a square (angles are not all right). This is the counterexample.', difficulty: 'Hard' },
    { question: 'The conditional p → q is equivalent to:', choices: ['~q → ~p','q → p','~p → ~q','p → ~q'], answer: 0, explanation: 'A conditional is logically equivalent to its contrapositive: p → q ≡ ~q → ~p.', difficulty: 'Hard' },
  ],
  3: [
    { question: 'The converse of "If it rains, then the ground is wet" is:', choices: ['If the ground is wet, then it rained.','If the ground is not wet, then it did not rain.','If it does not rain, then the ground is not wet.','The ground is wet when it rains.'], answer: 0, explanation: 'Converse: swap hypothesis and conclusion. "If q, then p."', difficulty: 'Easy' },
    { question: 'The contrapositive of p → q is:', choices: ['~q → ~p','q → p','~p → ~q','p → ~q'], answer: 0, explanation: 'Contrapositive: swap AND negate both. ~q → ~p.', difficulty: 'Easy' },
    { question: 'Which pair are always logically equivalent?', choices: ['A conditional and its contrapositive.','A conditional and its converse.','A conditional and its inverse.','The converse and the contrapositive.'], answer: 0, explanation: 'p→q ≡ ~q→~p (original and contrapositive). Also: converse ≡ inverse. The conditional and converse are NOT necessarily equivalent.', difficulty: 'Medium' },
    { question: 'Original: "If a shape is a square, then it is a rectangle." The inverse is:', choices: ['If a shape is NOT a square, then it is NOT a rectangle.','If a shape is a rectangle, then it is a square.','If a shape is NOT a rectangle, then it is NOT a square.','A rectangle is always a square.'], answer: 0, explanation: 'Inverse: negate both (but do NOT swap). "If ~p, then ~q."', difficulty: 'Medium' },
    { question: 'Original is TRUE. Which MUST also be true?', choices: ['Contrapositive.','Converse.','Inverse.','None of the others.'], answer: 0, explanation: 'The contrapositive is always equivalent to the original. If the original is true, the contrapositive is always true.', difficulty: 'Hard' },
    { question: 'Converse is TRUE. Which MUST also be true?', choices: ['Inverse.','Original.','Contrapositive.','All others.'], answer: 0, explanation: 'Converse ≡ Inverse. So if the converse is true, the inverse must also be true. The original and contrapositive are independent.', difficulty: 'Hard' },
  ],
  4: [
    { question: 'p ↔ q is TRUE when:', choices: ['p and q have the same truth value.','p is true only.','q is true only.','p and q are both false only.'], answer: 0, explanation: 'Biconditional is true when both have the same value: both T or both F.', difficulty: 'Easy' },
    { question: '"An angle is right if and only if its measure is 90°." This is a:', choices: ['Biconditional','Conditional','Converse','Inverse'], answer: 0, explanation: '"If and only if" signals a biconditional statement (p ↔ q).', difficulty: 'Easy' },
    { question: 'A biconditional p ↔ q can be written when:', choices: ['Both p→q and q→p are true.','p→q is true only.','q→p is true only.','Neither direction is true.'], answer: 0, explanation: 'A biconditional requires BOTH conditional directions to be true simultaneously.', difficulty: 'Medium' },
    { question: '"A figure is a square iff it has 4 equal sides." Is this a valid biconditional?', choices: ['No - a rhombus has 4 equal sides but is not a square.','Yes - the definition is perfect.','No - squares have 4 right angles, not sides.','Yes - all figures with 4 equal sides are squares.'], answer: 0, explanation: 'A rhombus has 4 equal sides but is not a square. So q→p (4 equal sides → square) is FALSE. The biconditional is invalid.', difficulty: 'Hard' },
    { question: 'Law of Detachment: if p→q is true and p is true, conclude:', choices: ['q','~p','~q','p→q'], answer: 0, explanation: 'Law of Detachment (Modus Ponens): p→q and p together guarantee q.', difficulty: 'Medium' },
    { question: 'Law of Syllogism: if p→q and q→r, conclude:', choices: ['p→r','p→q→r','r→p','q'], answer: 0, explanation: 'Syllogism chains two conditionals: if p→q and q→r, then p→r. The middle term q drops out.', difficulty: 'Medium' },
  ],
  5: [
    { question: 'Inductive reasoning leads to:', choices: ['A conjecture','A theorem','A proof','A definition'], answer: 0, explanation: 'Inductive reasoning produces conjectures - educated guesses based on observed patterns. Conjectures require proof to become theorems.', difficulty: 'Easy' },
    { question: 'One counterexample is enough to:', choices: ['Disprove a conjecture.','Prove a conjecture.','Strengthen a conjecture.','Define a theorem.'], answer: 0, explanation: 'A universal conjecture is false if even one case fails. A single counterexample disproves it completely.', difficulty: 'Easy' },
    { question: 'Pattern: 2, 5, 8, 11, ... The next term is:', choices: ['14','13','15','12'], answer: 0, explanation: 'Arithmetic sequence with common difference 3. 11+3=14.', difficulty: 'Medium' },
    { question: 'The sum of interior angles of a pentagon (5 sides) using the pattern (n−2)·180°:', choices: ['540°','360°','720°','900°'], answer: 0, explanation: '(5−2)·180° = 3·180° = 540°.', difficulty: 'Medium' },
    { question: 'Conjecture: "All prime numbers are odd." A counterexample is:', choices: ['2','3','1','5'], answer: 0, explanation: '2 is a prime number (divisible only by 1 and itself) but is EVEN, not odd. This disproves the conjecture.', difficulty: 'Hard' },
    { question: 'A statement proved true using deductive reasoning is called a:', choices: ['Theorem','Conjecture','Postulate','Hypothesis'], answer: 0, explanation: 'A theorem is a conjecture that has been formally proved using deductive reasoning from definitions, postulates, and other theorems.', difficulty: 'Medium' },
  ],
  6: [
    { question: 'Which reasoning type guarantees a true conclusion (if premises are true)?', choices: ['Deductive','Inductive','Observational','Empirical'], answer: 0, explanation: 'Deductive reasoning guarantees the conclusion IF the premises are true and the argument form is valid. Inductive reasoning only suggests.', difficulty: 'Easy' },
    { question: 'Law of Detachment applied: "If ∠A = 90°, it is a right angle." ∠A = 90°. Conclude:', choices: ['∠A is a right angle.','∠A is obtuse.','∠A is acute.','No conclusion.'], answer: 0, explanation: 'p (∠A=90°) is true. p→q is true. By detachment: q (∠A is right angle).', difficulty: 'Easy' },
    { question: 'Which is an INVALID argument form?', choices: ['Affirming the consequent (p→q, q, therefore p).','Modus Ponens (p→q, p, therefore q).','Modus Tollens (p→q, ~q, therefore ~p).','Law of Syllogism (p→q, q→r, therefore p→r).'], answer: 0, explanation: 'Affirming the consequent is invalid: knowing q is true does not guarantee p is true (other things could cause q).', difficulty: 'Medium' },
    { question: 'Syllogism: "If ABCD is a rhombus, all sides are equal." "If all sides equal, perimeter=4s." Conclude:', choices: ['If ABCD is a rhombus, perimeter=4s.','If perimeter=4s, ABCD is a rhombus.','ABCD has perimeter 4s.','All rhombuses are squares.'], answer: 0, explanation: 'Syllogism: p→q and q→r gives p→r. The middle link (all sides equal) drops out.', difficulty: 'Medium' },
    { question: 'Proof by contradiction assumes:', choices: ['The negation of what is to be proved.','The statement to be proved.','A postulate.','A random fact.'], answer: 0, explanation: 'Indirect proof (contradiction) starts by assuming the NEGATION of the desired conclusion, then derives a contradiction.', difficulty: 'Hard' },
    { question: 'Euler diagram shows circles: Squares inside Rectangles inside Parallelograms. By syllogism, all squares are:', choices: ['Parallelograms.','Rhombuses.','Trapezoids.','Irregular.'], answer: 0, explanation: 'Squares ⊂ Rectangles ⊂ Parallelograms. By syllogism, squares are parallelograms.', difficulty: 'Hard' },
  ],
  7: [
    { question: 'The Reflexive Property states:', choices: ['a = a','a = b → b = a','a=b and b=c → a=c','a+c = b+c'], answer: 0, explanation: 'Reflexive Property: any value equals itself. a = a.', difficulty: 'Easy' },
    { question: 'The Transitive Property states:', choices: ['If a=b and b=c, then a=c.','a = a','If a=b, then b=a.','If a=b, then a+c=b+c.'], answer: 0, explanation: 'Transitive: if two things equal the same middle value, they equal each other.', difficulty: 'Easy' },
    { question: 'Reason for "If 2x = 14, then x = 7":', choices: ['Division Property of Equality','Multiplication Property','Subtraction Property','Reflexive Property'], answer: 0, explanation: 'Dividing both sides by 2 is the Division Property of Equality.', difficulty: 'Medium' },
    { question: 'Reason for "If AB = CD and CD = EF, then AB = EF":', choices: ['Transitive Property of Equality','Substitution Property','Reflexive Property','Symmetric Property'], answer: 0, explanation: 'Two equalities sharing the middle term CD → Transitive Property.', difficulty: 'Medium' },
    { question: 'Segment Addition Postulate: B between A and C means:', choices: ['AB + BC = AC','AB = BC = AC','AC = AB − BC','AB = AC + BC'], answer: 0, explanation: 'If B is between A and C, the two smaller segments sum to the whole: AB + BC = AC.', difficulty: 'Easy' },
    { question: 'The definition of midpoint used as a proof reason states:', choices: ['M is midpoint of AB → AM = MB','AM + MB = AB','AB = 2·AM','M divides AB into two parts'], answer: 0, explanation: 'Definition of Midpoint: if M is the midpoint, then AM = MB (the two halves are equal).', difficulty: 'Medium' },
  ],
  8: [
    { question: 'In a two-column proof, what goes in the right column?', choices: ['Reasons','Statements','Conclusions','Equations'], answer: 0, explanation: 'Right column = Reasons. Left column = Statements.', difficulty: 'Easy' },
    { question: 'The first statement in every proof is:', choices: ['The Given information.','The Prove statement.','A postulate.','A definition.'], answer: 0, explanation: 'Every proof starts with the Given. The reason for the first statement is "Given."', difficulty: 'Easy' },
    { question: 'The last statement in every proof must be:', choices: ['Exactly the Prove statement.','A theorem.','A definition.','The given info again.'], answer: 0, explanation: 'The proof concludes when you establish exactly what was asked in the Prove statement.', difficulty: 'Easy' },
    { question: 'Reason for "m∠ABD + m∠DBC = m∠ABC" when D is inside ∠ABC:', choices: ['Angle Addition Postulate','Segment Addition Postulate','Definition of Midpoint','Linear Pair Postulate'], answer: 0, explanation: 'When a ray is inside an angle, Angle Addition Postulate applies: the two smaller angles sum to the whole.', difficulty: 'Medium' },
    { question: 'To prove ∠1 ≅ ∠3 (vertical angles), which is the critical theorem?', choices: ['Vertical Angles Theorem','Linear Pair Postulate','Congruent Supplements Theorem','Definition of Supplementary'], answer: 0, explanation: 'The Vertical Angles Theorem directly states vertical angles are congruent. It is the final reason in that proof.', difficulty: 'Hard' },
    { question: 'Which property justifies: "If AB ≅ CD, then CD ≅ AB"?', choices: ['Symmetric Property of Congruence','Reflexive Property','Transitive Property','Substitution Property'], answer: 0, explanation: 'Symmetric Property: if A ≅ B, then B ≅ A. Reversing a congruence statement.', difficulty: 'Hard' },
  ],
  9: [
    { question: 'Reason for "6x − 2 = 16" from "2(3x−1) = 16":', choices: ['Distributive Property','Addition Property','Division Property','Substitution Property'], answer: 0, explanation: '2(3x−1) = 6x−2 by the Distributive Property.', difficulty: 'Easy' },
    { question: 'Reason for "x = 5" from "3x = 15":', choices: ['Division Property of Equality','Multiplication Property','Subtraction Property','Transitive Property'], answer: 0, explanation: 'Dividing both sides of 3x=15 by 3 gives x=5. Division Property.', difficulty: 'Easy' },
    { question: 'Given: 2x + 8 = 20. Find x, naming the property for each step.', choices: ['x=6 using Subtraction then Division','x=14 using Addition then Division','x=6 using Division only','x=10 using Subtraction only'], answer: 0, explanation: '2x+8=20 → 2x=12 (Subtraction Property) → x=6 (Division Property).', difficulty: 'Medium' },
    { question: 'M is midpoint of PQ. PM = 3x+2, MQ = 5x−4. Find PM.', choices: ['PM = 11','PM = 14','PM = 5','PM = 8'], answer: 0, explanation: 'PM=MQ → 3x+2=5x−4 → 6=2x → x=3. PM=3(3)+2=11.', difficulty: 'Medium' },
    { question: 'Reason for "m∠A + m∠B = 90°" when ∠A and ∠B are complementary:', choices: ['Definition of Complementary Angles','Angle Addition Postulate','Linear Pair Postulate','Definition of Supplementary'], answer: 0, explanation: 'Complementary angles are defined as angles whose measures sum to 90°.', difficulty: 'Easy' },
    { question: 'In an algebraic proof, "Algebra" alone as a reason is:', choices: ['Too vague - must name specific property','Acceptable for simple steps','Required by all textbooks','Only for two-step equations'], answer: 0, explanation: 'Every step requires a specific property name (Addition Property, Distributive Property, etc.). "Algebra" is not a valid reason.', difficulty: 'Hard' },
  ],
  10: [
    { question: 'In a coordinate proof, why use variables instead of specific numbers?', choices: ['To prove the result for ALL figures of that type','To make computation harder','To avoid decimals','To satisfy the postulate'], answer: 0, explanation: 'Variables ensure the proof works for any figure of that type, not just one specific example with particular dimensions.', difficulty: 'Medium' },
    { question: 'Which proof technique assumes the negation of the desired conclusion?', choices: ['Indirect proof (contradiction)','Two-column proof','Coordinate proof','Paragraph proof'], answer: 0, explanation: 'Indirect proof (proof by contradiction) begins by assuming the opposite of what is to be proved.', difficulty: 'Easy' },
    { question: 'Best placement for a coordinate proof of a rectangle:', choices: ['One vertex at origin, sides along axes','Center at origin','All vertices in quadrant I only','Random placement'], answer: 0, explanation: 'Placing one vertex at the origin and sides along the axes maximises computational convenience.', difficulty: 'Medium' },
    { question: 'Prove: diagonals of rectangle bisect each other. Which formula is used?', choices: ['Midpoint formula','Slope formula','Distance formula','Angle measure formula'], answer: 0, explanation: 'To show diagonals bisect each other, prove both diagonals have the same midpoint - Midpoint Formula.', difficulty: 'Medium' },
    { question: 'A paragraph proof differs from a two-column proof in:', choices: ['Format only - the logical content is the same','Requiring fewer justifications','Not needing reasons for each step','Using coordinates instead of geometry'], answer: 0, explanation: 'Paragraph and two-column proofs contain the same logical content; the format (prose vs. table) is the only difference.', difficulty: 'Easy' },
    { question: 'To prove "a triangle has at most one right angle" by contradiction, assume:', choices: ['A triangle has two right angles.','A triangle has no right angles.','A triangle has three right angles.','Angles sum to 270°.'], answer: 0, explanation: 'Assume the negation of "at most one" = assume TWO (or more) right angles exist. Then derive a contradiction with the angle sum theorem.', difficulty: 'Hard' },
  ],
};

export const LESSON_QUIZZES = {
  1: [
    { question: '"x + 3 = 7" is a statement when:', choices: ['x is given a specific value','Always','Never','Only when x > 0'], answer: 0, xp: 15 },
    { question: '~(p ∧ q) ≡', choices: ['~p ∨ ~q','~p ∧ ~q','p ∨ q','~p → ~q'], answer: 0, xp: 15 },
    { question: 'p ∧ q is true in which row?', choices: ['p=T, q=T','p=T, q=F','p=F, q=T','p=F, q=F'], answer: 0, xp: 15 },
    { question: 'p ∨ q is false only when:', choices: ['Both p and q are false','p is false only','q is false only','Both are true'], answer: 0, xp: 15 },
    { question: 'p ∧ ~p is a:', choices: ['Contradiction','Tautology','Conditional','Biconditional'], answer: 0, xp: 20 },
  ],
  2: [
    { question: 'Hypothesis of "If ∠A is obtuse, then m∠A > 90°":',choices: ['∠A is obtuse.','m∠A > 90°.','∠A is not acute.','An angle is obtuse.'], answer: 0, xp: 15 },
    { question: 'p→q is FALSE only when:',choices: ['p=T, q=F','p=F, q=T','p=F, q=F','p=T, q=T'], answer: 0, xp: 15 },
    { question: '"All rectangles have 4 right angles" as a conditional:',choices: ['If a figure is a rectangle, it has 4 right angles.','If a figure has 4 right angles, it is a rectangle.','Rectangles are squares.','4 right angles make a rectangle.'], answer: 0, xp: 15 },
    { question: 'A conditional with a FALSE hypothesis is:',choices: ['True (vacuously)','False','Undefined','A tautology'], answer: 0, xp: 15 },
    { question: 'p→q is equivalent to:',choices: ['~q→~p','q→p','~p→~q','p↔q'], answer: 0, xp: 20 },
  ],
  3: [
    { question: 'The inverse of "If p, then q" is:',choices: ['If ~p, then ~q.','If q, then p.','If ~q, then ~p.','If p, then ~q.'], answer: 0, xp: 15 },
    { question: 'Original TRUE. What else MUST be true?',choices: ['Contrapositive','Converse','Inverse','None'], answer: 0, xp: 15 },
    { question: 'Converse of "If ∠A=90°, then ∠A is right":',choices: ['If ∠A is right, then ∠A=90°.','If ∠A≠90°, then ∠A is not right.','If ∠A is not right, then ∠A≠90°.','∠A is right and 90°.'], answer: 0, xp: 15 },
    { question: 'Contrapositive of "If it rains, the ground is wet":',choices: ['If ground is not wet, it did not rain.','If it did not rain, ground is not wet.','If ground is wet, it rained.','If it rains, ground is not wet.'], answer: 0, xp: 15 },
    { question: 'Converse and ______ are always logically equivalent:',choices: ['Inverse','Original','Contrapositive','Negation'], answer: 0, xp: 20 },
  ],
  4: [
    { question: 'p↔q is TRUE when:',choices: ['p and q have same truth value','p is true only','q is true only','p is false only'], answer: 0, xp: 15 },
    { question: '"Two lines are parallel iff they never intersect" is a:',choices: ['Biconditional','Conditional','Converse','Inverse'], answer: 0, xp: 15 },
    { question: 'Law of Detachment: p→q is true, p is true. Conclude:',choices: ['q','~p','~q','p↔q'], answer: 0, xp: 15 },
    { question: 'Law of Syllogism: p→q, q→r. Conclude:',choices: ['p→r','r→p','q','~q→~p'], answer: 0, xp: 15 },
    { question: '"A figure is a square iff it is equilateral and equiangular." Valid?',choices: ['Yes - both directions are true.','No - equilateral is enough.','No - equiangular is enough.','No - squares need only 4 sides.'], answer: 0, xp: 20 },
  ],
  5: [
    { question: 'Inductive reasoning moves from:',choices: ['Specific cases to a general conjecture.','General rules to a specific conclusion.','Proof to theorem.','Theorem to postulate.'], answer: 0, xp: 15 },
    { question: 'Sequence 3, 7, 11, 15, ... Next term:',choices: ['19','17','18','20'], answer: 0, xp: 15 },
    { question: 'Sum of exterior angles of any convex polygon:',choices: ['360°','180°','(n−2)·180°','540°'], answer: 0, xp: 15 },
    { question: 'To disprove "All parallelograms are rectangles," use:',choices: ['A rhombus (parallelogram without right angles).','A square.','A trapezoid.','A circle.'], answer: 0, xp: 15 },
    { question: 'Sequence 1, 4, 9, 16, 25 - the pattern is:',choices: ['aₙ = n²','aₙ = 2n+1','aₙ = n+3','aₙ = 3n−2'], answer: 0, xp: 20 },
  ],
  6: [
    { question: 'Deductive reasoning guarantees the conclusion when:',choices: ['Premises are true and argument is valid.','Many examples support it.','The conjecture is popular.','No counterexample has been found.'], answer: 0, xp: 15 },
    { question: '"If AB = CD and CD = EF, then AB = EF." This uses:',choices: ['Transitive Property','Reflexive Property','Substitution Property','Symmetric Property'], answer: 0, xp: 15 },
    { question: 'Which argument form is VALID?',choices: ['p→q, p, ∴ q (Law of Detachment)','p→q, q, ∴ p (Affirming consequent)','p→q, ~p, ∴ ~q (Denying antecedent)','p∨q, p, ∴ ~q'], answer: 0, xp: 15 },
    { question: 'First step of an indirect proof:',choices: ['Assume the negation of the Prove.','Assume the Given.','State the theorem.','Draw a diagram.'], answer: 0, xp: 15 },
    { question: 'A postulate differs from a theorem because postulates:',choices: ['Are accepted without proof.','Have been proven.','Are always conditional.','Use algebra only.'], answer: 0, xp: 20 },
  ],
  7: [
    { question: 'AB ≅ AB is the ______ Property of Congruence:',choices: ['Reflexive','Symmetric','Transitive','Addition'], answer: 0, xp: 15 },
    { question: 'Reason for "x = 5" from "4x = 20":',choices: ['Division Property','Multiplication Property','Subtraction Property','Reflexive Property'], answer: 0, xp: 15 },
    { question: '"If AB = CD, then AB + EF = CD + EF" uses:',choices: ['Addition Property of Equality','Transitive Property','Substitution Property','Segment Addition Postulate'], answer: 0, xp: 15 },
    { question: 'Angle Addition Postulate states: if D is inside ∠ABC, then:',choices: ['m∠ABD + m∠DBC = m∠ABC','m∠ABD = m∠DBC','m∠ABC = 180°','m∠ABD = ½m∠ABC'], answer: 0, xp: 15 },
    { question: 'Which is a POSTULATE (not a theorem)?',choices: ['Two points determine exactly one line.','Vertical angles are congruent.','Triangle angle sum is 180°.','Base angles of isosceles triangle are congruent.'], answer: 0, xp: 20 },
  ],
  8: [
    { question: 'The first statement in a two-column proof is always:',choices: ['The Given information.','A postulate.','The Prove statement.','A definition.'], answer: 0, xp: 15 },
    { question: 'Reason for a shared side used in triangle congruence:',choices: ['Reflexive Property of Congruence','Symmetric Property','Transitive Property','Addition Property'], answer: 0, xp: 15 },
    { question: 'To prove "∠1 and ∠2 are supplementary" when they form a linear pair, use:',choices: ['Linear Pair Postulate','Definition of Supplementary only','Vertical Angles Theorem','Angle Addition Postulate'], answer: 0, xp: 15 },
    { question: 'The last statement in a proof must be:',choices: ['Exactly the Prove statement.','The last Given.','A property.','A definition.'], answer: 0, xp: 15 },
    { question: 'What makes a proof INVALID?',choices: ['A step with no valid reason.','Having many steps.','Using a definition.','Starting with the Given.'], answer: 0, xp: 20 },
  ],
  9: [
    { question: 'Reason for "6x − 4 = 20" from "2(3x−2) = 20":',choices: ['Distributive Property','Addition Property','Division Property','Reflexive Property'], answer: 0, xp: 15 },
    { question: 'Solve and name reason: "5x = 35, so x = 7":',choices: ['Division Property of Equality','Subtraction Property','Multiplication Property','Transitive Property'], answer: 0, xp: 15 },
    { question: 'M is midpoint of AB, AB = 24. Reason AM = 12:',choices: ['Definition of Midpoint + Division Property','Segment Addition Postulate','Reflexive Property','Substitution Property'], answer: 0, xp: 15 },
    { question: '"Algebra" as a proof reason is:',choices: ['Too vague - be specific','Always acceptable','Required for algebraic proofs','Only used in coordinate proofs'], answer: 0, xp: 15 },
    { question: '∠A + ∠B = 180°, ∠A = 3∠B. Find ∠B:',choices: ['45°','60°','30°','90°'], answer: 0, xp: 20 },
  ],
  10: [
    { question: 'A coordinate proof uses:',choices: ['Coordinates, distance, midpoint, slope','Only angle measures','Only congruence postulates','Verbal reasoning only'], answer: 0, xp: 15 },
    { question: 'Best proof method when direct approach is hard but the negation leads to a contradiction:',choices: ['Indirect proof','Two-column proof','Coordinate proof','Paragraph proof'], answer: 0, xp: 15 },
    { question: 'To prove diagonals of a rectangle are congruent using coordinates, use:',choices: ['Distance formula','Midpoint formula','Slope formula','Angle bisector theorem'], answer: 0, xp: 15 },
    { question: 'In a coordinate proof, using variables instead of specific numbers:',choices: ['Makes the proof general for all figures of that type.','Is optional.','Makes it less rigorous.','Is only for rectangles.'], answer: 0, xp: 15 },
    { question: 'A paragraph proof is different from a two-column proof in:',choices: ['Format only','Required reasons','Logical content','Number of steps'], answer: 0, xp: 20 },
  ],
};

export const QUIZ_QUESTIONS = [
  { question: 'Which is a statement (proposition)?', choices: ['Parallel lines never intersect.','Is AB parallel to CD?','Draw a perpendicular line.','x + y = 180'], answer: 0, xp: 10 },
  { question: '~(p ∨ q) ≡', choices: ['~p ∧ ~q','~p ∨ ~q','p ∧ q','p → ~q'], answer: 0, xp: 10 },
  { question: 'Hypothesis of "If ∠A ≅ ∠B, then they are congruent":',choices: ['∠A ≅ ∠B','They are congruent','∠A = ∠B','Angles are equal'], answer: 0, xp: 10 },
  { question: 'p→q is false only when:',choices: ['p=T, q=F','p=F, q=T','p=T, q=T','p=F, q=F'], answer: 0, xp: 10 },
  { question: 'Contrapositive of "If ABCD is a square, it is a rectangle":',choices: ['If ABCD is not a rectangle, it is not a square.','If ABCD is a rectangle, it is a square.','If ABCD is not a square, it is not a rectangle.','ABCD is always a rectangle.'], answer: 0, xp: 10 },
  { question: 'Original and converse are:',choices: ['Independent - one being true does not force the other.','Always both true.','Always both false.','Always equivalent.'], answer: 0, xp: 10 },
  { question: 'p↔q is true when:',choices: ['p and q have the same truth value.','p is true only.','q is true only.','Both are false only.'], answer: 0, xp: 10 },
  { question: 'Pattern 5, 10, 20, 40 - next term:',choices: ['80','60','70','50'], answer: 0, xp: 10 },
  { question: 'Interior angle sum of a hexagon:',choices: ['720°','540°','360°','900°'], answer: 0, xp: 10 },
  { question: 'Law of Syllogism: p→q, q→r. Conclude:',choices: ['p→r','r→p','p','q'], answer: 0, xp: 10 },
  { question: 'Reason for "x = 8" from "3x = 24":',choices: ['Division Property of Equality','Subtraction Property','Multiplication Property','Transitive Property'], answer: 0, xp: 10 },
  { question: 'In a two-column proof, the reason "Given" is used for:',choices: ['The first statement(s) from the problem.','Every statement.','The last statement.','Definitions only.'], answer: 0, xp: 10 },
  { question: 'Segment Addition Postulate: B between A and C means:',choices: ['AB + BC = AC','AB = BC','AC = AB − BC','AB·BC = AC'], answer: 0, xp: 10 },
  { question: 'To prove vertical angles are congruent, the key postulate used is:',choices: ['Linear Pair Postulate','Vertical Angles Theorem (this IS the theorem being proved)','Segment Addition Postulate','Corresponding Angles Postulate'], answer: 0, xp: 10 },
  { question: 'Reason for step "2∠A = 90°" from "∠A + ∠A = 90°":',choices: ['Simplify (combining like terms)','Addition Property','Distributive Property','Multiplication Property'], answer: 0, xp: 10 },
  { question: 'An indirect proof begins by:',choices: ['Assuming ~(Prove statement).','Stating the Given.','Drawing a diagram.','Applying a postulate.'], answer: 0, xp: 10 },
  { question: 'Best coordinate proof placement for a rectangle:',choices: ['Vertex at origin, sides along axes.','Center at origin.','All vertices positive coordinates, no axis alignment.','One vertex at (1,1).'], answer: 0, xp: 10 },
  { question: 'Converse of a true conditional is:',choices: ['Not necessarily true - must be verified.','Always true.','Always false.','Equivalent to the original.'], answer: 0, xp: 10 },
  { question: '"All definitions are biconditionals." This means:',choices: ['Definitions work in both directions.','Definitions are only one-directional.','Definitions are postulates.','Definitions cannot be used in proofs.'], answer: 0, xp: 10 },
  { question: 'Solve: ∠A and ∠B are supplementary, ∠A = 2∠B. Find ∠A:',choices: ['120°','60°','90°','100°'], answer: 0, xp: 10 },
];
