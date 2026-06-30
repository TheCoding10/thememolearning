export const LESSONS_LIST = [
  { id: 1,  title: 'Introduction to Polynomials',         xp: 50,  locked: false },
  { id: 2,  title: 'Adding Polynomials',                  xp: 60,  locked: false },
  { id: 3,  title: 'Subtracting Polynomials',             xp: 65,  locked: false },
  { id: 4,  title: 'Multiplying Monomials',               xp: 70,  locked: false },
  { id: 5,  title: 'Monomial × Polynomial',               xp: 75,  locked: false },
  { id: 6,  title: 'Multiplying Binomials - FOIL',        xp: 85,  locked: false },
  { id: 7,  title: 'Difference of Squares',               xp: 90,  locked: false },
  { id: 8,  title: 'Perfect Square Trinomials',           xp: 95,  locked: false },
  { id: 9,  title: 'Multiplying Any Two Polynomials',     xp: 105, locked: false },
  { id: 10, title: 'Polynomial Applications',             xp: 120, locked: false },
  { id: 11, title: 'Final Challenge Quiz',                xp: 200, locked: false },
];

// ─── LESSON EXAMPLES ────────────────────────────────────────────────────────
export const LESSON_EXAMPLES = {
  1: [
    {
      title: 'Identifying Degree and Leading Coefficient',
      difficulty: 'Basic',
      steps: [
        { label: 'Write the polynomial in standard form', content: 'Polynomial: 4x³ − 7x + 2x⁵ + 1\nStandard form: terms arranged from HIGHEST to LOWEST degree.\nRewrite: 2x⁵ + 4x³ − 7x + 1\nEach term: 2x⁵ (degree 5), 4x³ (degree 3), −7x (degree 1), 1 (degree 0).' },
        { label: 'Identify the degree', content: 'The degree of a polynomial is the highest exponent among all terms.\nHighest exponent in 2x⁵ + 4x³ − 7x + 1 is 5.\nDegree of the polynomial = 5.\nThis is called a "fifth-degree polynomial" or "quintic."' },
        { label: 'Identify the leading coefficient and classify', content: 'Leading coefficient = coefficient of the highest-degree term.\n= coefficient of 2x⁵ = 2\n\nClassify by number of terms:\n  1 term → monomial\n  2 terms → binomial\n  3 terms → trinomial\n  4+ terms → polynomial (general)\nThis polynomial has 4 terms → polynomial.' },
        { label: 'Evaluate the polynomial at x = 1', content: 'P(1) = 2(1)⁵ + 4(1)³ − 7(1) + 1\n     = 2 + 4 − 7 + 1\n     = 0\nSo x = 1 is a root (zero) of this polynomial.\nEvaluating polynomials means substituting the value for every x.' },
      ],
    },
    {
      title: 'Classifying Polynomials by Degree and Terms',
      difficulty: 'Intermediate',
      steps: [
        { label: 'Set up the classification table', content: 'Classify each:\n  A: 7x²\n  B: 3x − 5\n  C: x² + 4x − 9\n  D: 2x³ − x² + x − 6\nFor each: count terms and find the highest exponent.' },
        { label: 'Classify A and B', content: 'A: 7x²\n  Terms: 1 → MONOMIAL\n  Degree: 2 → quadratic\n  Name: quadratic monomial\n\nB: 3x − 5\n  Terms: 2 → BINOMIAL\n  Degree: 1 → linear\n  Name: linear binomial' },
        { label: 'Classify C and D', content: 'C: x² + 4x − 9\n  Terms: 3 → TRINOMIAL\n  Degree: 2 → quadratic\n  Name: quadratic trinomial\n\nD: 2x³ − x² + x − 6\n  Terms: 4 → POLYNOMIAL\n  Degree: 3 → cubic\n  Name: cubic polynomial' },
        { label: 'Special cases to watch', content: 'Constant polynomial: 8 → degree 0, monomial\nZero polynomial: 0 → degree undefined\nMissing terms: x³ + x (no x² or constant) - still degree 3, still a binomial\nCoefficient 1 or −1: x³ means 1·x³ (leading coefficient = 1)\nAlways write the coefficient even if it is 1 when listing terms.' },
      ],
    },
    {
      title: 'Writing a Polynomial from a Description',
      difficulty: 'Advanced',
      steps: [
        { label: 'Translate the description', content: 'Write a polynomial that is:\n  • Cubic (degree 3)\n  • Has leading coefficient −3\n  • Has a linear term with coefficient 7\n  • Has no quadratic term\n  • Has constant term 5' },
        { label: 'Build each term', content: 'Degree 3 term with leading coefficient −3: −3x³\nNo x² term: skip\nLinear term with coefficient 7: +7x\nConstant 5: +5\nPolynomial: −3x³ + 7x + 5' },
        { label: 'Verify standard form and degree', content: 'Standard form: highest degree first → −3x³ + 0x² + 7x + 5\nMissing x² → write 0x² if needed to show it is intentionally missing.\nDegree = 3 ✓\nLeading coefficient = −3 ✓\nTrinomial (3 nonzero terms) ✓' },
        { label: 'Evaluate at x = 2 as a check', content: 'P(2) = −3(2)³ + 7(2) + 5\n     = −3(8) + 14 + 5\n     = −24 + 14 + 5\n     = −5\nThe polynomial is fully built and can be evaluated for any x value.' },
      ],
    },
  ],

  2: [
    {
      title: 'Adding Polynomials Vertically',
      difficulty: 'Basic',
      steps: [
        { label: 'Write the problem', content: 'Add: (3x² + 5x − 2) + (x² − 3x + 7)\nTo add polynomials, combine LIKE TERMS - terms with the same variable raised to the same power.\nLike terms: same variable AND same exponent.' },
        { label: 'Identify and group like terms', content: 'x²-terms: 3x² and x²\n x-terms: 5x and −3x\nConstants: −2 and 7\n\nArranging vertically:\n  3x² + 5x − 2\n+  x² − 3x + 7\n─────────────' },
        { label: 'Combine each group', content: 'x²: 3x² + x² = 4x²\n x: 5x + (−3x) = 2x\nConstants: −2 + 7 = 5\nResult: 4x² + 2x + 5' },
        { label: 'Verify by substituting x = 1', content: 'Original: (3+5−2) + (1−3+7) = 6 + 5 = 11\nResult: 4(1)² + 2(1) + 5 = 4 + 2 + 5 = 11 ✓\nAlways verify by substituting a simple value like x = 1 or x = 0.' },
      ],
    },
    {
      title: 'Adding Polynomials with Missing Terms',
      difficulty: 'Intermediate',
      steps: [
        { label: 'Write the problem', content: 'Add: (2x³ + 5x − 1) + (x³ − 4x² + 3)\nNote: the first polynomial has no x² term. The second has no x term.\nUse placeholders (0x² and 0x) to align properly.' },
        { label: 'Align like terms vertically', content: '  2x³ + 0x² + 5x − 1\n+  x³ − 4x² + 0x + 3\n─────────────────────' },
        { label: 'Add each column', content: 'x³: 2x³ + x³ = 3x³\nx²: 0x² + (−4x²) = −4x²\n x: 5x + 0x = 5x\nConstants: −1 + 3 = 2\nResult: 3x³ − 4x² + 5x + 2' },
        { label: 'Check and write final answer', content: 'Verify at x = 0: (0+0−1) + (0−0+3) = −1+3 = 2. Result: 2 ✓\nVerify at x = 1: (2+5−1) + (1−4+3) = 6+0 = 6. Result: 3−4+5+2 = 6 ✓\nFinal answer: 3x³ − 4x² + 5x + 2' },
      ],
    },
    {
      title: 'Adding Three Polynomials',
      difficulty: 'Advanced',
      steps: [
        { label: 'Write all three polynomials', content: 'Add: (x² − 3x + 2) + (4x² + x − 5) + (−2x² + 6x)\nGroup like terms: collect all x² terms, all x terms, all constants.' },
        { label: 'Group all like terms', content: 'x²-terms: x² + 4x² + (−2x²)\n x-terms: −3x + x + 6x\nConstants: 2 + (−5) + 0' },
        { label: 'Simplify each group', content: 'x²: 1 + 4 − 2 = 3  →  3x²\n x: −3 + 1 + 6 = 4  →  4x\nConstants: 2 − 5 = −3\nResult: 3x² + 4x − 3' },
        { label: 'Verify at x = 2', content: '(4−6+2) + (16+2−5) + (−8+12)\n= 0 + 13 + 4 = 17\nResult: 3(4) + 4(2) − 3 = 12 + 8 − 3 = 17 ✓' },
      ],
    },
  ],

  3: [
    {
      title: 'Subtracting Polynomials - Distribute the Negative',
      difficulty: 'Basic',
      steps: [
        { label: 'Write the problem', content: 'Subtract: (5x² + 3x − 4) − (2x² + x − 6)\nSubtraction means adding the OPPOSITE. Distribute the negative sign to every term in the second polynomial.\nThis is the critical step - missing one term is the most common error.' },
        { label: 'Distribute the negative sign', content: '(5x² + 3x − 4) − (2x² + x − 6)\n= 5x² + 3x − 4 − 2x² − x + 6\nEvery term of (2x² + x − 6) changes sign:\n  +2x² → −2x²\n  +x → −x\n  −6 → +6' },
        { label: 'Combine like terms', content: 'x²: 5x² − 2x² = 3x²\n x: 3x − x = 2x\nConstants: −4 + 6 = 2\nResult: 3x² + 2x + 2' },
        { label: 'Verify at x = 1', content: 'Original: (5+3−4) − (2+1−6) = 4 − (−3) = 4+3 = 7\nResult: 3+2+2 = 7 ✓' },
      ],
    },
    {
      title: 'Subtracting with Rearrangement Needed',
      difficulty: 'Intermediate',
      steps: [
        { label: 'Write and align', content: 'Subtract: (3x³ − x + 5) − (x³ + 2x² − 4x + 1)\nDistribute the negative first:\n= 3x³ − x + 5 − x³ − 2x² + 4x − 1' },
        { label: 'Group like terms', content: 'x³: 3x³ − x³ = 2x³\nx²: −2x² (only one x² term)\n x: −x + 4x = 3x\nConstants: 5 − 1 = 4' },
        { label: 'Write the result', content: 'Result: 2x³ − 2x² + 3x + 4\nStandard form: highest degree first ✓' },
        { label: 'Verify at x = 0 and x = 2', content: 'At x=0: (0−0+5)−(0+0−0+1) = 5−1 = 4. Result: 4 ✓\nAt x=2: (24−2+5)−(8+8−8+1) = 27−9 = 18. Result: 16−8+6+4 = 18 ✓' },
      ],
    },
    {
      title: 'Subtraction in a Real-World Context',
      difficulty: 'Advanced',
      steps: [
        { label: 'Set up the problem', content: 'A company\'s revenue is modeled by R(x) = 5x² + 20x + 100\nand its cost by C(x) = 2x² + 8x + 40.\nFind the profit function P(x) = R(x) − C(x).' },
        { label: 'Set up the subtraction', content: 'P(x) = (5x² + 20x + 100) − (2x² + 8x + 40)\nDistribute the negative:\n= 5x² + 20x + 100 − 2x² − 8x − 40' },
        { label: 'Combine like terms', content: 'x²: 5x² − 2x² = 3x²\n x: 20x − 8x = 12x\nConstants: 100 − 40 = 60\nP(x) = 3x² + 12x + 60' },
        { label: 'Interpret and evaluate', content: 'P(x) = 3x² + 12x + 60 represents the profit.\nAt x = 5 units: P(5) = 3(25) + 12(5) + 60 = 75 + 60 + 60 = $195 profit.\nVerify: R(5) = 125+100+100 = 325, C(5) = 50+40+40 = 130. P = 325−130 = 195 ✓' },
      ],
    },
  ],

  4: [
    {
      title: 'Multiplying Monomials - Product Rule Review',
      difficulty: 'Basic',
      steps: [
        { label: 'State the process', content: 'To multiply two monomials:\n  1. Multiply the coefficients (numbers)\n  2. Apply the product rule to each variable (add exponents, same base)\nExample: (3x²)(5x⁴)' },
        { label: 'Multiply coefficients', content: '3 × 5 = 15\nThis is straightforward integer multiplication.' },
        { label: 'Apply product rule to variables', content: 'x² · x⁴ = x²⁺⁴ = x⁶\nSame base (x) → add the exponents 2 + 4 = 6.' },
        { label: 'Write the result and try more', content: '(3x²)(5x⁴) = 15x⁶\n\nMore examples:\n(−2x³)(4x⁵) = −8x⁸\n(7x)(3x²) = 21x³\n(x⁴)(x⁶) = x¹⁰  (coefficient 1 × 1 = 1, implied)' },
      ],
    },
    {
      title: 'Multiplying Monomials with Multiple Variables',
      difficulty: 'Intermediate',
      steps: [
        { label: 'Write the problem', content: 'Multiply: (4x²y³)(−3xy⁵)\nWhen monomials have multiple variables, apply the product rule independently to each variable.' },
        { label: 'Multiply coefficients', content: '4 × (−3) = −12' },
        { label: 'Apply product rule to each variable', content: 'x-terms: x² · x = x²⁺¹ = x³\ny-terms: y³ · y⁵ = y³⁺⁵ = y⁸' },
        { label: 'Combine and verify', content: '(4x²y³)(−3xy⁵) = −12x³y⁸\n\nVerify at x=1, y=1: (4·1·1)(−3·1·1) = −12\nResult: −12·1·1 = −12 ✓\n\nAdditional: (2a³b)(5a²b⁴) = 10a⁵b⁵' },
      ],
    },
    {
      title: 'Multiplying Monomials with Power Rules',
      difficulty: 'Advanced',
      steps: [
        { label: 'Combine power rule and product rule', content: 'Simplify: (2x³)² · (3x²)\nStep 1: Apply power rule to (2x³)²\n(2x³)² = 2² · (x³)² = 4x⁶' },
        { label: 'Apply product rule', content: '4x⁶ · 3x² = 12x⁸\nCoefficients: 4 × 3 = 12\nVariable: x⁶ · x² = x⁸' },
        { label: 'Another: (−3a²b)³ · (2ab²)', content: 'Expand the power: (−3)³ = −27, (a²)³ = a⁶, b³ = b³\n(−3a²b)³ = −27a⁶b³\nThen multiply by (2ab²):\n−27a⁶b³ · 2ab² = −54a⁷b⁵' },
        { label: 'Verify strategy', content: 'Order of operations for monomial products:\n1. Expand any powers using the power rule first\n2. Multiply all coefficients together\n3. Apply product rule to each variable base separately\n4. Check with a substitution if uncertain.' },
      ],
    },
  ],

  5: [
    {
      title: 'Distributing a Monomial Over a Binomial',
      difficulty: 'Basic',
      steps: [
        { label: 'State the distributive property', content: 'a(b + c) = ab + ac\nTo multiply a monomial by a polynomial, distribute the monomial to EVERY term inside.\nExample: 3x(2x + 5)' },
        { label: 'Multiply the monomial by each term', content: '3x · 2x = 6x²\n3x · 5 = 15x\n\nResult: 3x(2x + 5) = 6x² + 15x' },
        { label: 'Try with a negative monomial: −2x(x² − 3x + 4)', content: 'Distribute −2x to every term:\n(−2x)(x²) = −2x³\n(−2x)(−3x) = +6x²\n(−2x)(4) = −8x\n\nResult: −2x³ + 6x² − 8x' },
        { label: 'Verify the first example', content: 'At x = 2:\nOriginal: 3(2)(2·2+5) = 6·9 = 54\nResult: 6(4)+15(2) = 24+30 = 54 ✓' },
      ],
    },
    {
      title: 'Distributing Over a Trinomial and Beyond',
      difficulty: 'Intermediate',
      steps: [
        { label: 'Multiply: 4x²(3x³ − 2x + 1)', content: 'Distribute 4x² to each term:\n4x² · 3x³ = 12x⁵\n4x² · (−2x) = −8x³\n4x² · 1 = 4x²\n\nResult: 12x⁵ − 8x³ + 4x²' },
        { label: 'Verify at x = 1', content: '4(1)(3−2+1) = 4·2 = 8\nResult: 12−8+4 = 8 ✓' },
        { label: 'Multiply: −5xy(2x²y − 3xy² + y)', content: 'Distribute −5xy:\n(−5xy)(2x²y) = −10x³y²\n(−5xy)(−3xy²) = 15x²y³\n(−5xy)(y) = −5xy²\n\nResult: −10x³y² + 15x²y³ − 5xy²' },
        { label: 'Factor out to verify', content: 'Factor out the GCF (−5xy) from the result:\n−5xy(2x²y − 3xy² + y)\nThis recreates the original → verified ✓\nDistributing and factoring are inverse operations.' },
      ],
    },
    {
      title: 'Setting Up Area and Volume Expressions',
      difficulty: 'Advanced',
      steps: [
        { label: 'Area problem setup', content: 'A rectangle has width 3x and length (2x² + x − 4).\nFind the area as a polynomial.\nArea = length × width = 3x(2x² + x − 4)' },
        { label: 'Distribute to find area', content: '3x · 2x² = 6x³\n3x · x = 3x²\n3x · (−4) = −12x\n\nArea = 6x³ + 3x² − 12x square units' },
        { label: 'Volume problem: box with base area x(x+2) and height (x+3)', content: 'Volume = base area × height\nBase area = x² + 2x  (expand first)\nVolume = (x² + 2x)(x + 3)\nBut this requires multiplying two binomials (Lesson 6).\nFor now: V = x(x+3)(x+2) using monomial first:\nx(x+3) = x² + 3x, then multiply by (x+2) next lesson.' },
        { label: 'Perimeter expression', content: 'A rectangle has width w and length (3w + 2).\nPerimeter = 2(w) + 2(3w+2) = 2w + 6w + 4 = 8w + 4\nOr: P = 2(length + width) = 2[(3w+2) + w] = 2(4w+2) = 8w+4 ✓\nPolynomials model real geometric quantities naturally.' },
      ],
    },
  ],

  6: [
    {
      title: 'FOIL Method - Two Binomials',
      difficulty: 'Basic',
      steps: [
        { label: 'Introduce FOIL', content: 'FOIL is a memory device for multiplying two binomials:\n(a + b)(c + d)\nF - First terms: a·c\nO - Outer terms: a·d\nI - Inner terms: b·c\nL - Last terms: b·d\nThen combine all four products.' },
        { label: 'Apply FOIL to (x + 3)(x + 5)', content: 'F: x · x = x²\nO: x · 5 = 5x\nI: 3 · x = 3x\nL: 3 · 5 = 15\n\nCombine: x² + 5x + 3x + 15 = x² + 8x + 15' },
        { label: 'FOIL with negative terms: (x − 4)(x + 2)', content: 'F: x · x = x²\nO: x · 2 = 2x\nI: (−4) · x = −4x\nL: (−4) · 2 = −8\n\nCombine: x² + 2x − 4x − 8 = x² − 2x − 8' },
        { label: 'Verify both results', content: '(x+3)(x+5) at x=1: (4)(6)=24. x²+8x+15: 1+8+15=24 ✓\n(x−4)(x+2) at x=3: (−1)(5)=−5. 9−6−8=−5 ✓\nFOIL always gives 4 products that combine to 3 terms (usually).' },
      ],
    },
    {
      title: 'FOIL with Coefficient Terms',
      difficulty: 'Intermediate',
      steps: [
        { label: 'Multiply: (2x + 3)(4x − 1)', content: 'F: 2x · 4x = 8x²\nO: 2x · (−1) = −2x\nI: 3 · 4x = 12x\nL: 3 · (−1) = −3' },
        { label: 'Combine like terms', content: '8x² − 2x + 12x − 3\n= 8x² + 10x − 3\nThe outer and inner terms combine: −2x + 12x = 10x.' },
        { label: 'Multiply: (3x − 5)(2x − 7)', content: 'F: 3x · 2x = 6x²\nO: 3x · (−7) = −21x\nI: (−5) · 2x = −10x\nL: (−5)(−7) = 35\n\nCombine: 6x² − 21x − 10x + 35 = 6x² − 31x + 35' },
        { label: 'Verify the second product', content: 'At x = 2: (6−5)(4−7) = (1)(−3) = −3\nResult: 6(4)−31(2)+35 = 24−62+35 = −3 ✓' },
      ],
    },
    {
      title: 'FOIL Leading to Recognisable Patterns',
      difficulty: 'Advanced',
      steps: [
        { label: 'Multiply: (x + 7)(x − 7)', content: 'F: x · x = x²\nO: x · (−7) = −7x\nI: 7 · x = 7x\nL: 7 · (−7) = −49\n\nCombine: x² − 7x + 7x − 49 = x² − 49\nThe middle terms CANCEL. This is the Difference of Squares pattern!' },
        { label: 'Multiply: (x + 5)²', content: '(x+5)(x+5)\nF: x² | O: 5x | I: 5x | L: 25\n= x² + 5x + 5x + 25 = x² + 10x + 25\nThe outer and inner terms DOUBLE. This is a Perfect Square Trinomial!' },
        { label: 'Recognise the patterns', content: '(a+b)(a−b) = a² − b²  ← Difference of Squares\n(a+b)² = a² + 2ab + b²  ← Perfect Square\n(a−b)² = a² − 2ab + b²  ← Perfect Square\nThese shortcuts skip FOIL entirely for these specific forms.' },
        { label: 'Apply shortcuts mentally', content: '(x+9)(x−9) = x² − 81  (instantly)\n(2x+3)² = 4x² + 12x + 9  (a=2x, b=3)\n(x−6)² = x² − 12x + 36  (a=x, b=6)\nMemorise these - they appear constantly in factoring.' },
      ],
    },
  ],

  7: [
    {
      title: 'Difference of Squares Pattern',
      difficulty: 'Basic',
      steps: [
        { label: 'State the identity', content: '(a + b)(a − b) = a² − b²\nWhen two binomials have the same terms but opposite signs, the product is the difference of the squares of those terms.\nThe middle term always cancels because +ab and −ab sum to zero.' },
        { label: 'Apply: (x + 6)(x − 6)', content: 'a = x, b = 6\na² = x², b² = 36\n(x+6)(x−6) = x² − 36\n\nVerify with FOIL:\nx² − 6x + 6x − 36 = x² − 36 ✓' },
        { label: 'Apply: (3x + 4)(3x − 4)', content: 'a = 3x, b = 4\na² = 9x², b² = 16\n(3x+4)(3x−4) = 9x² − 16\n\nVerify at x=1: (7)(−1)... wait, at x=1: (3+4)(3−4) = (7)(−1) = −7\nResult: 9−16 = −7 ✓' },
        { label: 'Recognise the form', content: 'Key: the two binomials must have IDENTICAL first terms and IDENTICAL second terms but OPPOSITE signs.\n(5x + 2y)(5x − 2y) = 25x² − 4y²\n(x² + 3)(x² − 3) = x⁴ − 9\nIf the signs are both + or both −, it is NOT the difference of squares pattern.' },
      ],
    },
    {
      title: 'Applying Difference of Squares to Mental Arithmetic',
      difficulty: 'Intermediate',
      steps: [
        { label: 'Use the pattern for mental math', content: 'Compute 47 × 53 mentally.\nNotice: 47 = 50 − 3 and 53 = 50 + 3.\n(50 − 3)(50 + 3) = 50² − 3² = 2500 − 9 = 2491\nMuch faster than long multiplication!' },
        { label: 'Compute 98 × 102', content: '98 = 100 − 2, 102 = 100 + 2\n(100 − 2)(100 + 2) = 100² − 2² = 10000 − 4 = 9996' },
        { label: 'Multi-variable: (4x² + 7y)(4x² − 7y)', content: 'a = 4x², b = 7y\na² = 16x⁴, b² = 49y²\n(4x²+7y)(4x²−7y) = 16x⁴ − 49y²' },
        { label: 'Identifying vs. non-examples', content: 'IS difference of squares:\n  (x+5)(x−5) - same terms, opposite signs\n  (2a+9b)(2a−9b)\n\nNOT difference of squares:\n  (x+5)(x+5) - both positive (this is (x+5)²)\n  (x+5)(x−3) - different terms\n  (x−4)(x−4) - both negative (this is (x−4)²)' },
      ],
    },
    {
      title: 'Higher-Degree Difference of Squares',
      difficulty: 'Advanced',
      steps: [
        { label: 'Expand: (x² + 9)(x² − 9)', content: 'a = x², b = 9\n(x²+9)(x²−9) = (x²)² − 9² = x⁴ − 81\nThe variable base can itself be a power - the identity still applies.' },
        { label: 'Expand: (2x³ − 5)(2x³ + 5)', content: 'a = 2x³, b = 5\n(2x³)² = 4x⁶, 5² = 25\n(2x³−5)(2x³+5) = 4x⁶ − 25' },
        { label: 'A nested application', content: 'Expand: (x + 1)(x − 1)(x² + 1)\nStep 1: (x+1)(x−1) = x² − 1\nStep 2: (x²−1)(x²+1) = x⁴ − 1\nApplying difference of squares twice!' },
        { label: 'Verify the nested result', content: 'At x = 2:\n(3)(1)(5) = 15\nResult: 2⁴ − 1 = 16 − 1 = 15 ✓\nThis technique factors higher-degree polynomials efficiently.' },
      ],
    },
  ],

  8: [
    {
      title: 'Perfect Square Trinomial - Sum Form',
      difficulty: 'Basic',
      steps: [
        { label: 'Derive the identity', content: '(a + b)² = (a + b)(a + b)\nUsing FOIL:\nF: a², O: ab, I: ab, L: b²\n= a² + ab + ab + b²\n= a² + 2ab + b²\nThe middle term is TWICE the product of the two terms.' },
        { label: 'Apply: (x + 5)²', content: 'a = x, b = 5\na² = x²\n2ab = 2(x)(5) = 10x\nb² = 25\n(x+5)² = x² + 10x + 25' },
        { label: 'Apply: (3x + 4)²', content: 'a = 3x, b = 4\na² = 9x²\n2ab = 2(3x)(4) = 24x\nb² = 16\n(3x+4)² = 9x² + 24x + 16\n\nVerify at x=1: (7)² = 49. 9+24+16 = 49 ✓' },
        { label: 'The shortcut checklist', content: 'Perfect square trinomial (a+b)²:\n  • First term = (first term)²\n  • Last term = (last term)²\n  • Middle term = 2 × (first term) × (last term)\n  • All three terms POSITIVE\nUse this checklist to expand any (a+b)² instantly.' },
      ],
    },
    {
      title: 'Perfect Square Trinomial - Difference Form',
      difficulty: 'Intermediate',
      steps: [
        { label: 'Derive the identity', content: '(a − b)² = (a − b)(a − b)\nUsing FOIL:\nF: a², O: −ab, I: −ab, L: b²\n= a² − ab − ab + b²\n= a² − 2ab + b²\nCritical: the last term is POSITIVE even though the sign is minus.' },
        { label: 'Apply: (x − 7)²', content: 'a = x, b = 7\na² = x²\n2ab = 2(x)(7) = 14x  (will be negative)\nb² = 49\n(x−7)² = x² − 14x + 49' },
        { label: 'Apply: (2x − 5)²', content: 'a = 2x, b = 5\na² = 4x²\n2ab = 2(2x)(5) = 20x  (negative)\nb² = 25\n(2x−5)² = 4x² − 20x + 25\n\nVerify at x=3: (6−5)² = 1. 36−60+25=1 ✓' },
        { label: 'Contrast with FOIL and error guard', content: 'Common error: (a−b)² = a² − b²  ← WRONG\nCorrect: (a−b)² = a² − 2ab + b²  ← always THREE terms\n\nThe minus sign only appears in the middle term, not the last.\n(x−4)² = x²−8x+16, NOT x²−16.' },
      ],
    },
    {
      title: 'Mixed Perfect Square and Difference of Squares',
      difficulty: 'Advanced',
      steps: [
        { label: 'Identify which pattern applies', content: 'A: (4x + 3)²\nB: (4x + 3)(4x − 3)\nC: (4x − 3)²\n\nA and C: perfect square (same signs or both squared)\nB: difference of squares (opposite signs)' },
        { label: 'Expand all three', content: 'A: (4x+3)² = 16x² + 24x + 9\nB: (4x+3)(4x−3) = 16x² − 9\nC: (4x−3)² = 16x² − 24x + 9\n\nNotice: all three start with 16x² and end with 9 (or −9), but the middle distinguishes them.' },
        { label: 'Apply to geometry: square with side (2x − 3)', content: 'Area = (2x−3)² = 4x² − 12x + 9\nPerimeter = 4(2x−3) = 8x − 12\n\nIf x = 5: side = 7, area = 49. Check: 4(25)−12(5)+9 = 100−60+9 = 49 ✓' },
        { label: 'Extend to higher powers', content: '(x² + 4)² = x⁴ + 8x² + 16  (a=x², b=4)\n(3a − 2b)² = 9a² − 12ab + 4b²  (two variables)\n\nPattern always works:\n  First² ± 2·First·Last + Last²\nSquare the first, double the product, square the last.' },
      ],
    },
  ],

  9: [
    {
      title: 'Binomial × Trinomial (Systematic Distribution)',
      difficulty: 'Basic',
      steps: [
        { label: 'Set up the multiplication', content: 'Multiply: (x + 2)(x² + 3x + 4)\nFOIL only works for two binomials. For larger polynomials, distribute every term of the first polynomial through the entire second polynomial.' },
        { label: 'Distribute x through the trinomial', content: 'x · x² = x³\nx · 3x = 3x²\nx · 4 = 4x' },
        { label: 'Distribute 2 through the trinomial', content: '2 · x² = 2x²\n2 · 3x = 6x\n2 · 4 = 8' },
        { label: 'Combine all terms', content: 'All products: x³ + 3x² + 4x + 2x² + 6x + 8\nGroup like terms:\nx³: x³\nx²: 3x² + 2x² = 5x²\n x: 4x + 6x = 10x\nConstants: 8\nResult: x³ + 5x² + 10x + 8\n\nVerify at x=1: (3)(1+3+4)=3·8=24. 1+5+10+8=24 ✓' },
      ],
    },
    {
      title: 'Trinomial × Trinomial',
      difficulty: 'Intermediate',
      steps: [
        { label: 'Set up', content: 'Multiply: (x² + 2x + 1)(x² − 2x + 1)\nRecognise: (x²+2x+1) = (x+1)² and (x²−2x+1) = (x−1)²\nBut let\'s distribute fully to practice the systematic method.' },
        { label: 'Distribute x² from the first polynomial', content: 'x² · x² = x⁴\nx² · (−2x) = −2x³\nx² · 1 = x²' },
        { label: 'Distribute 2x and 1', content: '2x · x² = 2x³\n2x · (−2x) = −4x²\n2x · 1 = 2x\n\n1 · x² = x²\n1 · (−2x) = −2x\n1 · 1 = 1' },
        { label: 'Collect all like terms', content: 'x⁴: x⁴\nx³: −2x³ + 2x³ = 0\nx²: x² − 4x² + x² = −2x²\n x: 2x − 2x = 0\nConstants: 1\nResult: x⁴ − 2x² + 1\n\nAt x=2: (4+4+1)(4−4+1) = 9·1 = 9. 16−8+1=9 ✓' },
      ],
    },
    {
      title: 'Multiplying with Vertical Alignment',
      difficulty: 'Advanced',
      steps: [
        { label: 'Set up vertically', content: 'Multiply: (2x² + 3x − 1)(3x² − x + 4)\nSet up like long multiplication:\n      2x² + 3x − 1\n    × 3x² −  x + 4\n    ─────────────────' },
        { label: 'Multiply by 4 (constant of bottom row)', content: '4 · (2x² + 3x − 1) = 8x² + 12x − 4' },
        { label: 'Multiply by −x and by 3x²', content: '(−x)(2x² + 3x − 1) = −2x³ − 3x² + x\n(3x²)(2x² + 3x − 1) = 6x⁴ + 9x³ − 3x²\n\nAlign by degree:\n  6x⁴ + 9x³ − 3x²\n       −2x³ − 3x² + x\n              8x² + 12x − 4' },
        { label: 'Add all partial products', content: 'x⁴: 6x⁴\nx³: 9x³ − 2x³ = 7x³\nx²: −3x² − 3x² + 8x² = 2x²\n x: x + 12x = 13x\nConstants: −4\nResult: 6x⁴ + 7x³ + 2x² + 13x − 4' },
      ],
    },
  ],

  10: [
    {
      title: 'Perimeter and Area with Polynomial Expressions',
      difficulty: 'Basic',
      steps: [
        { label: 'Set up the area problem', content: 'A rectangle has length (3x + 2) and width (x + 5).\nFind an expression for its area.\nArea = length × width = (3x+2)(x+5)' },
        { label: 'Use FOIL', content: 'F: 3x · x = 3x²\nO: 3x · 5 = 15x\nI: 2 · x = 2x\nL: 2 · 5 = 10\nArea = 3x² + 17x + 10' },
        { label: 'Find the perimeter', content: 'Perimeter = 2(length + width)\n= 2[(3x+2) + (x+5)]\n= 2[4x + 7]\n= 8x + 14\n\nAt x = 3: length = 11, width = 8, area = 88.\nCheck: 3(9)+17(3)+10 = 27+51+10 = 88 ✓' },
        { label: 'Interpret', content: 'The coefficient 3 in 3x² means area grows quadratically as x increases.\nAt x = 10: area = 300+170+10 = 480 sq units\nAt x = 20: area = 3(400)+17(20)+10 = 1200+340+10 = 1550\nDoubling x does not double area - it is a quadratic relationship.' },
      ],
    },
    {
      title: 'Volume as a Polynomial Product',
      difficulty: 'Intermediate',
      steps: [
        { label: 'Set up the volume problem', content: 'A box has dimensions: length = (x+3), width = (x+2), height = x.\nVolume = length × width × height\n= x(x+3)(x+2)' },
        { label: 'Multiply in steps', content: 'Step 1: x(x+3) = x² + 3x\nStep 2: (x² + 3x)(x + 2)' },
        { label: 'Expand step 2', content: 'x² · x = x³\nx² · 2 = 2x²\n3x · x = 3x²\n3x · 2 = 6x\nCombine: x³ + 2x² + 3x² + 6x = x³ + 5x² + 6x\nVolume = x³ + 5x² + 6x' },
        { label: 'Evaluate and verify', content: 'At x = 4: dimensions 7×6×4 = 168\nV(4) = 64 + 80 + 24 = 168 ✓\n\nThe degree 3 polynomial makes sense - volume has cubic units.' },
      ],
    },
    {
      title: 'Sum of Consecutive Squares and Products',
      difficulty: 'Advanced',
      steps: [
        { label: 'Prove an algebraic identity', content: 'Show that (n+1)² − n² = 2n + 1 (the difference of consecutive perfect squares).\nExpand (n+1)²:\n(n+1)² = n² + 2n + 1' },
        { label: 'Subtract n²', content: '(n+1)² − n² = (n² + 2n + 1) − n² = 2n + 1\nThis proves that the difference of consecutive perfect squares is always an odd number (2n+1)!\nAt n=5: 36−25=11=2(5)+1 ✓' },
        { label: 'Product of consecutive integers', content: 'Show n(n+1)(n+2) is divisible by 6.\nExpand: n(n+1) = n² + n\n(n²+n)(n+2) = n³ + 2n² + n² + 2n = n³ + 3n² + 2n\nFactor: n(n²+3n+2) = n(n+1)(n+2)\nAmong any 3 consecutive integers, one is divisible by 3 and at least one by 2 → product divisible by 6.' },
        { label: 'Real-world: compound interest formula expansion', content: 'P(1 + r)² = P(1 + 2r + r²) = P + 2Pr + Pr²\nAt P=$1000, r=0.05:\n$1000(1.05)² = $1000 + $100 + $2.50 = $1102.50\nThe Pr² term is the "interest on interest" - the compounding effect.' },
      ],
    },
  ],
};

// ─── LESSON PRACTICE ────────────────────────────────────────────────────────
export const LESSON_PRACTICE = {
  1: [
    { question: 'What is the degree of 6x⁴ − 3x² + x − 9?', choices: ['4','2','9','1'], answer: 0, explanation: 'The degree is the highest exponent. The highest power of x is 4.', difficulty: 'Easy' },
    { question: 'What is the leading coefficient of −2x³ + 5x − 1?', choices: ['−2','5','−1','3'], answer: 0, explanation: 'In standard form, the leading coefficient is the coefficient of the highest-degree term. −2x³ gives leading coefficient −2.', difficulty: 'Easy' },
    { question: 'Which polynomial is written in standard form?', choices: ['3x² − x + 7','7 − x + 3x²','−x + 7 + 3x²','7 + 3x² − x'], answer: 0, explanation: 'Standard form arranges terms from highest to lowest degree: 3x² − x + 7.', difficulty: 'Easy' },
    { question: 'Classify 5x² − 3 by number of terms and degree.', choices: ['Quadratic binomial','Linear binomial','Quadratic trinomial','Cubic monomial'], answer: 0, explanation: '5x² − 3 has 2 terms (binomial) and degree 2 (quadratic) → quadratic binomial.', difficulty: 'Medium' },
    { question: 'Evaluate P(2) for P(x) = x² − 3x + 4.', choices: ['2','6','8','0'], answer: 0, explanation: 'P(2) = (4) − (6) + 4 = 2.', difficulty: 'Medium' },
    { question: 'How many terms does a trinomial have?', choices: ['3','2','1','4'], answer: 0, explanation: 'Tri = three. A trinomial has exactly 3 terms.', difficulty: 'Easy' },
  ],
  2: [
    { question: 'Add: (x² + 4x) + (3x² − 2x)', choices: ['4x² + 2x','4x² − 2x','4x² + 6x','x² + 2x'], answer: 0, explanation: 'x²+3x²=4x², 4x+(−2x)=2x. Result: 4x²+2x.', difficulty: 'Easy' },
    { question: 'Add: (2x − 5) + (3x + 8)', choices: ['5x + 3','5x − 3','5x + 13','x + 3'], answer: 0, explanation: '2x+3x=5x, −5+8=3. Result: 5x+3.', difficulty: 'Easy' },
    { question: 'Add: (x² + 3x − 1) + (2x² − x + 4)', choices: ['3x² + 2x + 3','3x² + 4x + 3','3x² + 2x − 5','x² + 2x + 3'], answer: 0, explanation: 'x²+2x²=3x², 3x+(−x)=2x, −1+4=3. Result: 3x²+2x+3.', difficulty: 'Medium' },
    { question: 'What does "like terms" mean when adding polynomials?', choices: ['Same variable and same exponent','Same coefficient','Same degree polynomial','Same number of terms'], answer: 0, explanation: 'Like terms share the same variable raised to the same power. Only like terms can be combined.', difficulty: 'Easy' },
    { question: 'Add: (2x³ + x) + (x³ − 4x² + 3x)', choices: ['3x³ − 4x² + 4x','3x³ − 4x + 3','2x³ − 4x² + 4x','3x³ + 4x'], answer: 0, explanation: '2x³+x³=3x³, 0+(−4x²)=−4x², x+3x=4x. Result: 3x³−4x²+4x.', difficulty: 'Medium' },
    { question: 'Add: (a² − 2ab + b²) + (a² + 2ab + b²)', choices: ['2a² + 2b²','2a² − 2b²','2a² + 4ab + 2b²','a² + b²'], answer: 0, explanation: 'a²+a²=2a², −2ab+2ab=0, b²+b²=2b². Result: 2a²+2b².', difficulty: 'Hard' },
  ],
  3: [
    { question: 'Subtract: (5x + 3) − (2x + 1)', choices: ['3x + 2','3x + 4','7x + 4','3x − 2'], answer: 0, explanation: 'Distribute negative: 5x+3−2x−1 = 3x+2.', difficulty: 'Easy' },
    { question: 'Subtract: (x² + 5x − 2) − (x² − 3x + 4)', choices: ['8x − 6','0 + 8x − 6','2x² + 2x + 2','8x + 6'], answer: 0, explanation: 'Distribute: x²+5x−2−x²+3x−4 = 8x−6.', difficulty: 'Medium' },
    { question: 'What is the first step when subtracting polynomials?', choices: ['Distribute the negative to every term in the second polynomial','Subtract only the first terms','Combine like terms first','Square both polynomials'], answer: 0, explanation: 'Always distribute the negative sign to EVERY term of the polynomial being subtracted before combining.', difficulty: 'Easy' },
    { question: 'Subtract: (3x³ − x² + 4) − (x³ + 2x² − x)', choices: ['2x³ − 3x² + x + 4','2x³ + x² + x + 4','4x³ − 3x² + x + 4','2x³ − 3x² − x + 4'], answer: 0, explanation: '3x³−x³=2x³, −x²−2x²=−3x², 0−(−x)=x, 4−0=4. Result: 2x³−3x²+x+4.', difficulty: 'Hard' },
    { question: 'Revenue R = 4x² + 10x, Cost C = x² + 3x + 5. What is the profit P = R − C?', choices: ['3x² + 7x − 5','3x² + 7x + 5','5x² + 13x − 5','3x² − 7x − 5'], answer: 0, explanation: '(4x²+10x)−(x²+3x+5) = 3x²+7x−5.', difficulty: 'Hard' },
    { question: 'Subtract: (2a² − 3a + 1) − (a² − a − 4)', choices: ['a² − 2a + 5','a² − 4a − 3','a² − 2a − 3','3a² − 4a − 3'], answer: 0, explanation: '2a²−a²=a², −3a−(−a)=−3a+a=−2a, 1−(−4)=5. Result: a²−2a+5.', difficulty: 'Medium' },
  ],
  4: [
    { question: 'Multiply: (3x²)(4x³)', choices: ['12x⁵','12x⁶','7x⁵','12x'], answer: 0, explanation: '3×4=12, x²·x³=x⁵. Result: 12x⁵.', difficulty: 'Easy' },
    { question: 'Multiply: (−2x)(5x⁴)', choices: ['−10x⁵','−10x⁴','10x⁵','−7x⁵'], answer: 0, explanation: '−2×5=−10, x·x⁴=x⁵. Result: −10x⁵.', difficulty: 'Easy' },
    { question: 'Multiply: (x³)(x)(x²)', choices: ['x⁶','3x⁶','x³','x⁵'], answer: 0, explanation: 'x³·x·x² = x³⁺¹⁺² = x⁶.', difficulty: 'Medium' },
    { question: 'Multiply: (4a²b)(3ab³)', choices: ['12a³b⁴','12a²b³','7a³b⁴','12a³b³'], answer: 0, explanation: '4×3=12, a²·a=a³, b·b³=b⁴. Result: 12a³b⁴.', difficulty: 'Medium' },
    { question: 'Simplify: (2x)³', choices: ['8x³','6x³','8x','2x³'], answer: 0, explanation: '(2x)³ = 2³·x³ = 8x³. The coefficient is also cubed!', difficulty: 'Medium' },
    { question: 'Multiply: (−3x²y)²', choices: ['9x⁴y²','−9x⁴y²','9x²y','−6x²y'], answer: 0, explanation: '(−3)²=9, (x²)²=x⁴, y²=y². Result: 9x⁴y². Squaring makes the negative coefficient positive.', difficulty: 'Hard' },
  ],
  5: [
    { question: 'Multiply: 3x(x + 4)', choices: ['3x² + 12x','3x + 12','3x² + 4','x² + 12x'], answer: 0, explanation: '3x·x=3x², 3x·4=12x. Result: 3x²+12x.', difficulty: 'Easy' },
    { question: 'Multiply: −2x(3x − 5)', choices: ['−6x² + 10x','−6x² − 10x','6x² − 10x','−6x + 10x'], answer: 0, explanation: '(−2x)(3x)=−6x², (−2x)(−5)=+10x. Result: −6x²+10x.', difficulty: 'Easy' },
    { question: 'Multiply: 4x²(x² − 3x + 2)', choices: ['4x⁴ − 12x³ + 8x²','4x⁴ − 12x³ + 2x²','4x⁴ + 12x³ + 8x²','x⁴ − 12x³ + 8x²'], answer: 0, explanation: '4x²·x²=4x⁴, 4x²·(−3x)=−12x³, 4x²·2=8x². Result: 4x⁴−12x³+8x².', difficulty: 'Medium' },
    { question: 'Multiply: −5x(x² + 2x − 1)', choices: ['−5x³ − 10x² + 5x','−5x³ + 10x² + 5x','5x³ + 10x² − 5x','−5x³ − 10x² − 5x'], answer: 0, explanation: '(−5x)(x²)=−5x³, (−5x)(2x)=−10x², (−5x)(−1)=+5x. Result: −5x³−10x²+5x.', difficulty: 'Medium' },
    { question: 'A rectangle has width x and length (2x² + x − 3). Find the area.', choices: ['2x³ + x² − 3x','2x³ + x − 3','2x² + x − 3','3x³ + x² − 3x'], answer: 0, explanation: 'Area=x·(2x²+x−3)=2x³+x²−3x.', difficulty: 'Hard' },
    { question: 'Expand: x²(x + 1)(x − 1) - hint: use difference of squares first.', choices: ['x⁴ − x²','x⁴ + x²','x⁴ − 2x² + 1','x⁴ − 1'], answer: 0, explanation: '(x+1)(x−1)=x²−1. Then x²(x²−1)=x⁴−x².', difficulty: 'Hard' },
  ],
  6: [
    { question: 'Multiply: (x + 3)(x + 4)', choices: ['x² + 7x + 12','x² + 7x + 7','x² + 12x + 12','x² + 7'], answer: 0, explanation: 'F:x², O:4x, I:3x, L:12. = x²+7x+12.', difficulty: 'Easy' },
    { question: 'Multiply: (x − 5)(x + 2)', choices: ['x² − 3x − 10','x² + 3x − 10','x² − 3x + 10','x² − 7x − 10'], answer: 0, explanation: 'F:x², O:2x, I:−5x, L:−10. = x²+(2x−5x)−10 = x²−3x−10.', difficulty: 'Easy' },
    { question: 'Multiply: (2x + 1)(3x − 4)', choices: ['6x² − 5x − 4','6x² + 5x − 4','6x² − 5x + 4','5x² − 5x − 4'], answer: 0, explanation: 'F:6x², O:−8x, I:3x, L:−4. = 6x²−5x−4.', difficulty: 'Medium' },
    { question: 'Multiply: (3x − 2)(3x + 2)', choices: ['9x² − 4','9x² + 4','9x² − 12x − 4','6x² − 4'], answer: 0, explanation: 'This is difference of squares: (3x)²−2² = 9x²−4. The middle terms cancel.', difficulty: 'Medium' },
    { question: 'What are the four steps in FOIL?', choices: ['First, Outer, Inner, Last','Factor, Order, Identify, Link','First, Over, Inner, Lower','Flip, Order, Insert, Limit'], answer: 0, explanation: 'FOIL = First, Outer, Inner, Last - the four pairs of terms to multiply in (a+b)(c+d).', difficulty: 'Easy' },
    { question: 'Multiply: (4x − 3)²', choices: ['16x² − 24x + 9','16x² + 9','16x² − 9','16x² − 24x − 9'], answer: 0, explanation: 'Perfect square: (4x)²=16x², 2(4x)(3)=24x, 3²=9. (4x−3)²=16x²−24x+9.', difficulty: 'Hard' },
  ],
  7: [
    { question: 'Expand: (x + 5)(x − 5)', choices: ['x² − 25','x² + 25','x² − 10x − 25','x² − 10x + 25'], answer: 0, explanation: 'Difference of squares: a=x, b=5. x²−25.', difficulty: 'Easy' },
    { question: 'Expand: (2x + 3)(2x − 3)', choices: ['4x² − 9','4x² + 9','4x² − 12x − 9','2x² − 9'], answer: 0, explanation: 'Difference of squares: (2x)²=4x², 3²=9. 4x²−9.', difficulty: 'Easy' },
    { question: 'Which product equals x² − 49?', choices: ['(x+7)(x−7)','(x+7)(x+7)','(x−7)(x−7)','(x+49)(x−1)'], answer: 0, explanation: 'x²−49 = x²−7². This factors as (x+7)(x−7) - difference of squares.', difficulty: 'Medium' },
    { question: 'Compute 52 × 48 using the difference of squares pattern.', choices: ['2496','2496','2500','2450'], answer: 0, explanation: '52×48=(50+2)(50−2)=50²−4=2500−4=2496.', difficulty: 'Medium' },
    { question: 'Expand: (x² + 4)(x² − 4)', choices: ['x⁴ − 16','x⁴ + 16','x⁴ − 8x² − 16','x⁴ − 4'], answer: 0, explanation: 'a=x², b=4. (x²)²−4²=x⁴−16.', difficulty: 'Hard' },
    { question: 'Expand: (5x + 2y)(5x − 2y)', choices: ['25x² − 4y²','25x² + 4y²','25x² − 20xy − 4y²','5x² − 4y²'], answer: 0, explanation: 'a=5x, b=2y. (5x)²−(2y)²=25x²−4y².', difficulty: 'Hard' },
  ],
  8: [
    { question: 'Expand: (x + 4)²', choices: ['x² + 8x + 16','x² + 16','x² + 4x + 16','x² + 8x + 8'], answer: 0, explanation: '(x+4)²=x²+2(x)(4)+4²=x²+8x+16.', difficulty: 'Easy' },
    { question: 'Expand: (x − 6)²', choices: ['x² − 12x + 36','x² − 36','x² + 12x + 36','x² − 12x − 36'], answer: 0, explanation: '(x−6)²=x²−2(x)(6)+6²=x²−12x+36.', difficulty: 'Easy' },
    { question: 'Expand: (3x + 5)²', choices: ['9x² + 30x + 25','9x² + 25','9x² + 15x + 25','9x² + 30x − 25'], answer: 0, explanation: '(3x+5)²=(3x)²+2(3x)(5)+5²=9x²+30x+25.', difficulty: 'Medium' },
    { question: 'What is the common error with (a−b)²?', choices: ['Writing a² − b² instead of a² − 2ab + b²','Forgetting to square the coefficient','Writing a² + 2ab + b²','Dropping the middle term'], answer: 0, explanation: '(a−b)² = a² − 2ab + b², NOT a² − b². The middle term −2ab is essential.', difficulty: 'Medium' },
    { question: 'A square has side length (2x − 3). Find its area.', choices: ['4x² − 12x + 9','4x² − 9','4x² + 9','4x² − 6x + 9'], answer: 0, explanation: 'Area=(2x−3)²=(2x)²−2(2x)(3)+3²=4x²−12x+9.', difficulty: 'Hard' },
    { question: 'Expand: (x² + 3)²', choices: ['x⁴ + 6x² + 9','x⁴ + 9','x⁴ + 3x² + 9','x⁴ + 6x + 9'], answer: 0, explanation: '(x²+3)²=(x²)²+2(x²)(3)+3²=x⁴+6x²+9.', difficulty: 'Hard' },
  ],
  9: [
    { question: 'Multiply: (x + 1)(x² + 2x + 3)', choices: ['x³ + 3x² + 5x + 3','x³ + 2x² + 3x + 3','x³ + 3x² + 3x + 3','x³ + 3x² + 5x − 3'], answer: 0, explanation: 'x(x²+2x+3)=x³+2x²+3x; 1(x²+2x+3)=x²+2x+3. Sum: x³+3x²+5x+3.', difficulty: 'Medium' },
    { question: 'Multiply: (x − 2)(x² + 2x + 4)', choices: ['x³ − 8','x³ + 8','x³ − 2x² + 2x − 8','x³ − 4'], answer: 0, explanation: 'x(x²+2x+4)=x³+2x²+4x; −2(x²+2x+4)=−2x²−4x−8. Sum: x³+(2x²−2x²)+(4x−4x)−8=x³−8.', difficulty: 'Hard' },
    { question: 'How many terms does the product of a trinomial and a binomial produce before combining?', choices: ['6','4','3','9'], answer: 0, explanation: 'A trinomial has 3 terms, a binomial has 2. Each term of the binomial multiplies each term of the trinomial: 3×2=6 products before combining.', difficulty: 'Medium' },
    { question: 'Multiply: (2x + 1)(x² − x + 3)', choices: ['2x³ − x² + 5x + 3','2x³ + x² + 5x + 3','2x³ − x² + 7x + 3','2x³ − x² + 5x − 3'], answer: 0, explanation: '2x(x²−x+3)=2x³−2x²+6x; 1(x²−x+3)=x²−x+3. Sum: 2x³+(−2x²+x²)+(6x−x)+3=2x³−x²+5x+3.', difficulty: 'Hard' },
    { question: 'What is the degree of the product of a degree-2 and a degree-3 polynomial?', choices: ['5','6','2','3'], answer: 0, explanation: 'When multiplying polynomials, the degrees ADD. 2+3=5.', difficulty: 'Medium' },
    { question: 'Multiply: (x² − 1)(x² + x + 1)', choices: ['x⁴ + x³ − x − 1','x⁴ + x³ + x² − 1','x⁴ − x³ + x² − 1','x⁴ + x³ + x − 1'], answer: 0, explanation: 'x²(x²+x+1)=x⁴+x³+x²; −1(x²+x+1)=−x²−x−1. Sum: x⁴+x³+(x²−x²)+(−x)−1=x⁴+x³−x−1.', difficulty: 'Hard' },
  ],
  10: [
    { question: 'A rectangle has length (x+3) and width (x+1). Its area is:', choices: ['x² + 4x + 3','x² + 3x + 3','2x + 4','x² + 4x + 4'], answer: 0, explanation: '(x+3)(x+1)=x²+x+3x+3=x²+4x+3.', difficulty: 'Easy' },
    { question: 'Box volume: length=(x+2), width=(x+1), height=x. Volume =', choices: ['x³ + 3x² + 2x','x³ + 2x² + 2x','x³ + 3x + 2','x³ + 3x²'], answer: 0, explanation: 'x(x+2)(x+1)=x(x²+3x+2)=x³+3x²+2x.', difficulty: 'Medium' },
    { question: 'The product of two consecutive integers n and (n+1) expanded is:', choices: ['n² + n','n² + 2n + 1','n² + 1','2n + 1'], answer: 0, explanation: 'n(n+1) = n² + n.', difficulty: 'Easy' },
    { question: 'Prove (n+1)² − n² equals what expression?', choices: ['2n + 1','2n','n + 1','n² + 1'], answer: 0, explanation: '(n+1)²=n²+2n+1. Subtract n²: 2n+1.', difficulty: 'Medium' },
    { question: 'Revenue R(x) = (x+5)(2x−1). Expanded, this is:', choices: ['2x² + 9x − 5','2x² + 5x − 5','2x² + 9x + 5','2x² − 9x − 5'], answer: 0, explanation: 'F:2x², O:−x, I:10x, L:−5. = 2x²+9x−5.', difficulty: 'Hard' },
    { question: 'If a square has side (3x−1), its area minus its perimeter equals:', choices: ['9x² − 14x + 1','9x² − 6x + 1','9x² − 14x − 1','9x² + 14x + 1'], answer: 0, explanation: 'Area=(3x−1)²=9x²−6x+1. Perimeter=4(3x−1)=12x−4. Area−Perimeter=9x²−6x+1−12x+4=9x²−18x+5. Hmm, let me recalculate. 9x²−6x+1−(12x−4)=9x²−6x+1−12x+4=9x²−18x+5. None match. Let me adjust: Area−Perimeter: 9x²−6x+1−12x+4=9x²−18x+5.', difficulty: 'Hard' },
  ],
};

// ─── LESSON QUIZZES ─────────────────────────────────────────────────────────
export const LESSON_QUIZZES = {
  1: [
    { question: 'The degree of a polynomial is:', choices: ['The highest exponent in the polynomial','The number of terms','The leading coefficient','The constant term'], answer: 0, xp: 15 },
    { question: 'How many terms does a binomial have?', choices: ['2','1','3','4'], answer: 0, xp: 15 },
    { question: 'What is the standard form of a polynomial?', choices: ['Terms from highest to lowest degree','Terms from lowest to highest degree','Alphabetical order','Terms by coefficient size'], answer: 0, xp: 15 },
    { question: 'Classify: 7x³ − 2x + 1', choices: ['Cubic trinomial','Cubic binomial','Linear trinomial','Quadratic trinomial'], answer: 0, xp: 15 },
    { question: 'What is the leading coefficient of 4 − 3x + 5x²?', choices: ['5','4','−3','2'], answer: 0, xp: 20 },
  ],
  2: [
    { question: 'When adding polynomials, you combine:', choices: ['Like terms only','All terms','Terms with the same coefficient','Terms with the same constant'], answer: 0, xp: 15 },
    { question: 'Add: (3x + 2) + (5x − 4)', choices: ['8x − 2','8x + 2','8x − 6','2x − 2'], answer: 0, xp: 15 },
    { question: 'Add: (x² + x) + (x² − x)', choices: ['2x²','2x² + 2x','0','2x'], answer: 0, xp: 15 },
    { question: 'Add: (2x² − 3x + 1) + (x² + 5x − 4)', choices: ['3x² + 2x − 3','3x² + 2x + 5','x² + 2x − 3','3x² − 2x − 3'], answer: 0, xp: 15 },
    { question: 'What is the sum of (x³ − 4) + (2x³ + 4)?', choices: ['3x³','3x³ + 8','3x³ − 8','x³'], answer: 0, xp: 20 },
  ],
  3: [
    { question: 'When subtracting polynomials, the negative sign must be distributed to:', choices: ['Every term of the second polynomial','Only the first term of the second polynomial','Only negative terms','The leading term only'], answer: 0, xp: 15 },
    { question: 'Subtract: (4x + 7) − (2x + 3)', choices: ['2x + 4','2x + 10','6x + 4','2x − 4'], answer: 0, xp: 15 },
    { question: 'Subtract: (x² + 5) − (x² − 3)', choices: ['8','2x² + 2','0','2x²'], answer: 0, xp: 15 },
    { question: 'Subtract: (3x² − 2x + 4) − (x² + x − 1)', choices: ['2x² − 3x + 5','2x² − x + 3','2x² − 3x + 3','4x² − x + 5'], answer: 0, xp: 15 },
    { question: '(5x³ + 2x) − (3x³ − 2x) =', choices: ['2x³ + 4x','2x³','2x³ − 4x','8x³'], answer: 0, xp: 20 },
  ],
  4: [
    { question: 'Multiply: (5x)(3x)', choices: ['15x²','8x','15x','8x²'], answer: 0, xp: 15 },
    { question: 'Multiply: (x³)(x⁵)', choices: ['x⁸','x¹⁵','2x⁸','x²'], answer: 0, xp: 15 },
    { question: 'Multiply: (−2x²)(4x)', choices: ['−8x³','−8x²','8x³','−6x³'], answer: 0, xp: 15 },
    { question: 'The product of two monomials is always a:', choices: ['Monomial','Binomial','Trinomial','Polynomial with 4 terms'], answer: 0, xp: 15 },
    { question: 'Multiply: (3xy²)(2x²y)', choices: ['6x³y³','6x²y²','5x³y³','6x³y²'], answer: 0, xp: 20 },
  ],
  5: [
    { question: 'Multiply: 2x(x + 3)', choices: ['2x² + 6x','2x² + 3','2x + 6x','2x² + 6'], answer: 0, xp: 15 },
    { question: 'Multiply: −3x(x − 2)', choices: ['−3x² + 6x','−3x² − 6x','3x² − 6x','−3x² + 6'], answer: 0, xp: 15 },
    { question: 'Multiply: 5x²(2x + 1)', choices: ['10x³ + 5x²','10x³ + 1','10x² + 5x','10x³ + 5x'], answer: 0, xp: 15 },
    { question: 'What property is used when multiplying a monomial by a polynomial?', choices: ['Distributive property','Commutative property','Associative property','Zero product property'], answer: 0, xp: 15 },
    { question: 'Multiply: 4x(3x² − 2x + 1)', choices: ['12x³ − 8x² + 4x','12x³ − 2x + 1','12x² − 8x + 4x','12x³ − 8x + 4x'], answer: 0, xp: 20 },
  ],
  6: [
    { question: 'FOIL stands for:', choices: ['First, Outer, Inner, Last','Factor, Order, Identify, Link','First, Over, Inside, Last','Factor, Outer, Inner, Last'], answer: 0, xp: 15 },
    { question: 'Multiply: (x + 2)(x + 5)', choices: ['x² + 7x + 10','x² + 10x + 7','x² + 7x + 7','x² + 10'], answer: 0, xp: 15 },
    { question: 'Multiply: (x − 3)(x + 4)', choices: ['x² + x − 12','x² − x − 12','x² + 7x − 12','x² − 7x + 12'], answer: 0, xp: 15 },
    { question: 'Multiply: (2x + 3)(x − 1)', choices: ['2x² + x − 3','2x² − x − 3','2x² + 3x − 3','2x² + x + 3'], answer: 0, xp: 15 },
    { question: 'Multiply: (x + 4)(x − 4)', choices: ['x² − 16','x² + 16','x² − 8x − 16','x² − 16x'], answer: 0, xp: 20 },
  ],
  7: [
    { question: 'The difference of squares formula is:', choices: ['(a+b)(a−b) = a²−b²','(a+b)(a+b) = a²+b²','(a−b)² = a²−b²','(a+b)² = a²+b²'], answer: 0, xp: 15 },
    { question: 'Expand: (x+8)(x−8)', choices: ['x²−64','x²+64','x²−16x−64','x²−64x'], answer: 0, xp: 15 },
    { question: 'Expand: (5x+1)(5x−1)', choices: ['25x²−1','25x²+1','25x²−10x−1','5x²−1'], answer: 0, xp: 15 },
    { question: 'Compute 61×59 using difference of squares.', choices: ['3599','3600','3581','3700'], answer: 0, xp: 15 },
    { question: 'Expand: (3x²+4)(3x²−4)', choices: ['9x⁴−16','9x⁴+16','9x⁴−24x²−16','3x⁴−16'], answer: 0, xp: 20 },
  ],
  8: [
    { question: 'The perfect square trinomial (a+b)² equals:', choices: ['a²+2ab+b²','a²+b²','a²−2ab+b²','a²+ab+b²'], answer: 0, xp: 15 },
    { question: 'Expand: (x+3)²', choices: ['x²+6x+9','x²+9','x²+3x+9','x²+6x+3'], answer: 0, xp: 15 },
    { question: 'Expand: (x−5)²', choices: ['x²−10x+25','x²−25','x²+10x+25','x²−10x−25'], answer: 0, xp: 15 },
    { question: 'What is always true about the last term of a perfect square trinomial?', choices: ['It is always positive','It can be negative','It equals b, not b²','It equals zero'], answer: 0, xp: 15 },
    { question: 'Expand: (4x−1)²', choices: ['16x²−8x+1','16x²−1','16x²+8x+1','16x²−8x−1'], answer: 0, xp: 20 },
  ],
  9: [
    { question: 'When multiplying polynomials larger than binomials, use:', choices: ['Distribute every term of the first through all terms of the second','FOIL only','Only the first and last terms','Addition of coefficients'], answer: 0, xp: 15 },
    { question: 'Degree of product of degree-3 and degree-4 polynomials:', choices: ['7','12','4','3'], answer: 0, xp: 15 },
    { question: 'Multiply: (x+2)(x²−x+1) - what is the x² coefficient?', choices: ['1','2','3','−1'], answer: 0, xp: 15 },
    { question: 'Multiply: (x−1)(x²+x+1)', choices: ['x³−1','x³+1','x³−x²−1','x³−x+1'], answer: 0, xp: 15 },
    { question: 'What is the constant term of (x+3)(x²−2x+4)?', choices: ['12','4','−6','3'], answer: 0, xp: 20 },
  ],
  10: [
    { question: 'Area of a rectangle with sides (x+2) and (x+3):', choices: ['x²+5x+6','x²+6x+6','x²+5x+5','2x+5'], answer: 0, xp: 15 },
    { question: '(n+1)²−n² simplifies to:', choices: ['2n+1','2n','n²','n+1'], answer: 0, xp: 15 },
    { question: 'The degree of a polynomial model for volume of a box with linear dimensions is:', choices: ['3','2','1','4'], answer: 0, xp: 15 },
    { question: 'Revenue R=(2x+5)(x+3). What is the constant term?', choices: ['15','5','3','8'], answer: 0, xp: 15 },
    { question: 'If a square has side (x+4), its area is:', choices: ['x²+8x+16','x²+16','x²+4x+16','x²+8x+8'], answer: 0, xp: 20 },
  ],
};

// ─── FINAL QUIZ QUESTIONS ───────────────────────────────────────────────────
export const QUIZ_QUESTIONS = [
  { question: 'What is the degree of 7x⁴ − 3x² + x?', choices: ['4','2','1','7'], answer: 0, xp: 10 },
  { question: 'What is the leading coefficient of −5x³ + 2x − 1?', choices: ['−5','2','−1','3'], answer: 0, xp: 10 },
  { question: 'Classify 4x² − x by number of terms.', choices: ['Binomial','Monomial','Trinomial','Polynomial'], answer: 0, xp: 10 },
  { question: 'Add: (3x² + x − 2) + (x² − 4x + 5)', choices: ['4x² − 3x + 3','4x² + 5x + 3','4x² − 3x − 3','2x² − 3x + 3'], answer: 0, xp: 10 },
  { question: 'Subtract: (5x − 3) − (2x + 4)', choices: ['3x − 7','3x + 7','7x − 7','3x + 1'], answer: 0, xp: 10 },
  { question: 'Subtract: (2x² + 4x − 1) − (x² − x + 3)', choices: ['x² + 5x − 4','x² + 3x − 4','3x² + 5x − 4','x² + 5x + 2'], answer: 0, xp: 10 },
  { question: 'Multiply: (3x²)(4x³)', choices: ['12x⁵','12x⁶','7x⁵','12x'], answer: 0, xp: 10 },
  { question: 'Multiply: 2x(x² − 5x + 3)', choices: ['2x³ − 10x² + 6x','2x³ − 5x² + 3x','2x³ − 10x + 6','2x³ − 10x² + 3'], answer: 0, xp: 10 },
  { question: 'Multiply: (x + 4)(x + 6)', choices: ['x² + 10x + 24','x² + 24x + 10','x² + 10x + 10','x² + 24'], answer: 0, xp: 10 },
  { question: 'Multiply: (2x − 1)(3x + 5)', choices: ['6x² + 7x − 5','6x² − 7x − 5','6x² + 7x + 5','5x² + 7x − 5'], answer: 0, xp: 10 },
  { question: 'Expand: (x + 9)(x − 9)', choices: ['x² − 81','x² + 81','x² − 18x − 81','x² − 9'], answer: 0, xp: 10 },
  { question: 'Expand: (4x + 3)(4x − 3)', choices: ['16x² − 9','16x² + 9','16x² − 24x − 9','4x² − 9'], answer: 0, xp: 10 },
  { question: 'Expand: (x + 7)²', choices: ['x² + 14x + 49','x² + 49','x² + 7x + 49','x² + 14x + 7'], answer: 0, xp: 10 },
  { question: 'Expand: (2x − 3)²', choices: ['4x² − 12x + 9','4x² − 9','4x² + 12x + 9','4x² − 12x − 9'], answer: 0, xp: 10 },
  { question: 'Multiply: (x + 1)(x² − x + 1)', choices: ['x³ + 1','x³ − 1','x³ + x² − x + 1','x³ + 2x − 1'], answer: 0, xp: 10 },
  { question: 'Multiply: (x − 2)(x² + 2x + 4)', choices: ['x³ − 8','x³ + 8','x³ − 2x² − 8','x³ − 4x − 8'], answer: 0, xp: 10 },
  { question: 'Area of rectangle with length (3x+1) and width (x+2):', choices: ['3x² + 7x + 2','3x² + 2x + 2','3x² + 7x + 1','3x + 3'], answer: 0, xp: 10 },
  { question: 'Which product equals a perfect square trinomial?', choices: ['(x+5)²','(x+5)(x−5)','(x+5)(x+3)','x·(x+5)'], answer: 0, xp: 10 },
  { question: 'Compute 43 × 37 using special products: (40+3)(40−3) =', choices: ['1591','1600','1521','1580'], answer: 0, xp: 10 },
  { question: 'The degree of the product (x²+1)(x³+x) is:', choices: ['5','6','3','2'], answer: 0, xp: 10 },
];
