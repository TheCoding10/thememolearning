export const LESSONS_LIST = [
  { id: 1,  title: 'Introduction to Exponents',       xp: 50,  locked: false },
  { id: 2,  title: 'Product of Powers Rule',           xp: 65,  locked: false },
  { id: 3,  title: 'Quotient of Powers Rule',          xp: 70,  locked: false },
  { id: 4,  title: 'Power of a Power Rule',            xp: 75,  locked: false },
  { id: 5,  title: 'Zero & Negative Exponents',        xp: 80,  locked: false },
  { id: 6,  title: 'Scientific Notation',              xp: 90,  locked: false },
  { id: 7,  title: 'Exponential Growth',               xp: 100, locked: false },
  { id: 8,  title: 'Exponential Decay',                xp: 100, locked: false },
  { id: 9,  title: 'Graphing Exponential Functions',   xp: 110, locked: false },
  { id: 10, title: 'Linear vs. Exponential Growth',   xp: 120, locked: false },
  { id: 11, title: 'Final Challenge Quiz',             xp: 200, locked: false },
];

// ─── LESSON EXAMPLES ────────────────────────────────────────────────────────
export const LESSON_EXAMPLES = {
  1: [
    {
      title: 'Evaluating Integer Powers',
      difficulty: 'Basic',
      steps: [
        { label: 'Understand the notation', content: 'In the expression 3⁴, the number 3 is the BASE and 4 is the EXPONENT (also called the power).\nThe exponent tells you how many times to use the base as a factor.\n3⁴ means 3 × 3 × 3 × 3 - four factors of 3.' },
        { label: 'Write the expanded form', content: '3⁴ = 3 × 3 × 3 × 3\nExpanded form shows every multiplication step. Always write it out when learning - it prevents errors.' },
        { label: 'Multiply step by step', content: '3 × 3 = 9\n9 × 3 = 27\n27 × 3 = 81\nSo 3⁴ = 81.' },
        { label: 'Evaluate two more powers', content: '2⁵ = 2×2×2×2×2 = 32\n5² = 5×5 = 25\n10³ = 10×10×10 = 1000\nMemorise perfect squares (1,4,9,16,25,36,49,64,81,100) and perfect cubes (1,8,27,64,125).' },
      ],
    },
    {
      title: 'Distinguishing Base from Coefficient',
      difficulty: 'Intermediate',
      steps: [
        { label: 'State the problem', content: 'Evaluate (−3)² and compare it to −3².\nThese look similar but mean very different things. Parentheses change which number the exponent applies to.' },
        { label: 'Evaluate (−3)²', content: '(−3)² means the base is −3.\nExpand: (−3) × (−3) = +9\nNegative × Negative = Positive.\n(−3)² = 9' },
        { label: 'Evaluate −3²', content: '−3² means the exponent applies ONLY to 3, not the negative sign.\nExpand: −(3 × 3) = −(9) = −9\nThe negative is applied AFTER squaring.\n−3² = −9' },
        { label: 'Key rule and more examples', content: 'Rule: parentheses change the base.\n(−2)³ = (−2)(−2)(−2) = −8  (base is −2)\n−2³ = −(2³) = −8  (same here - odd power)\n(−2)⁴ = 16  (positive - even power)\n−2⁴ = −16  (negative - exponent on 2 only)\nFor EVEN exponents: (−a)ⁿ = aⁿ. For ODD: (−a)ⁿ = −aⁿ.' },
      ],
    },
    {
      title: 'Identifying Base, Exponent, and Value in Expressions',
      difficulty: 'Advanced',
      steps: [
        { label: 'Write the expressions', content: 'Analyze each expression: 4x³, (4x)³, and 4³x.\nFor each: identify the base and the exponent, then write what the expression means.' },
        { label: 'Analyze 4x³', content: '4x³: the exponent 3 applies only to x (not to 4).\nMeaning: 4 × x × x × x\nThe coefficient 4 is not raised to the power.\nIf x = 2: 4(2³) = 4(8) = 32' },
        { label: 'Analyze (4x)³', content: '(4x)³: the exponent 3 applies to the entire product (4x).\nMeaning: (4x)(4x)(4x) = 64x³\nUsing the power of a product rule: 4³ · x³ = 64x³\nIf x = 2: 64(8) = 512 - very different from 4x³!' },
        { label: 'Analyze 4³x and compare all three', content: '4³x: only 4 is raised to the power, x stays as is.\n4³x = 64x\nIf x = 2: 64(2) = 128\nSummary when x = 2:\n  4x³ = 32\n  (4x)³ = 512\n  4³x = 128\nParentheses are not cosmetic - they fundamentally change the expression.' },
      ],
    },
  ],

  2: [
    {
      title: 'Product Rule with the Same Variable Base',
      difficulty: 'Basic',
      steps: [
        { label: 'State the rule', content: 'Product of Powers Rule: when multiplying two powers with the SAME base, ADD the exponents.\n  xᵃ · xᵇ = xᵃ⁺ᵇ\nThe base stays the same. Only the exponents are added. This rule only works when the bases are identical.' },
        { label: 'Apply to x⁴ · x³', content: 'x⁴ · x³\nSame base (x) → add exponents: 4 + 3 = 7\nx⁴ · x³ = x⁷\nVerify by expanding: (x·x·x·x)(x·x·x) = x·x·x·x·x·x·x = x⁷ ✓' },
        { label: 'Apply to 2³ · 2⁵', content: '2³ · 2⁵\nSame base (2) → add exponents: 3 + 5 = 8\n2³ · 2⁵ = 2⁸ = 256\nVerify: 8 × 32 = 256 ✓' },
        { label: 'Apply to coefficients too: 3x² · 5x⁴', content: '3x² · 5x⁴\nMultiply coefficients: 3 × 5 = 15\nApply product rule to x: x² · x⁴ = x⁶\nResult: 15x⁶\nAlways handle coefficients and variable parts separately.' },
      ],
    },
    {
      title: 'Product Rule with Multiple Variables',
      difficulty: 'Intermediate',
      steps: [
        { label: 'Simplify: 4a³b² · 6a²b⁵', content: 'When multiple variables are present, apply the product rule to each variable independently.\nGroup same bases together:\n  Coefficients: 4 × 6 = 24\n  a-terms: a³ · a² = a⁵\n  b-terms: b² · b⁵ = b⁷' },
        { label: 'Write the result', content: '4a³b² · 6a²b⁵ = 24a⁵b⁷\nThe product rule applies to each variable base separately. Different bases are kept distinct - never add exponents across different bases.' },
        { label: 'Another example: (−2x³y)(5x²y⁴)', content: 'Coefficients: (−2)(5) = −10\nx-terms: x³ · x² = x⁵\ny-terms: y¹ · y⁴ = y⁵  ← remember y = y¹\nResult: −10x⁵y⁵' },
        { label: 'Common mistake check', content: 'WRONG: x² · y³ = xy⁵  ← NEVER add exponents of DIFFERENT bases!\nRIGHT: x² · y³ = x²y³  (different bases, keep separate)\nOnly add exponents when the BASE is identical.' },
      ],
    },
    {
      title: 'Chaining the Product Rule',
      difficulty: 'Advanced',
      steps: [
        { label: 'Simplify: (3x²)(2x³)(x⁴)', content: 'Three factors. Apply the product rule across all three:\nCoefficients: 3 · 2 · 1 = 6\nx-terms: x² · x³ · x⁴ = x²⁺³⁺⁴ = x⁹\nResult: 6x⁹' },
        { label: 'Simplify: (2a²b³)(3ab²)(a³)', content: 'Coefficients: 2 · 3 · 1 = 6\na-terms: a² · a¹ · a³ = a⁶\nb-terms: b³ · b² · b⁰ = b⁵  (the last factor has no b → b⁰ = 1)\nResult: 6a⁶b⁵' },
        { label: 'Simplify: (2x)³ · x²', content: 'First expand (2x)³ using the power-of-a-product rule:\n(2x)³ = 2³ · x³ = 8x³\nNow apply product rule:\n8x³ · x² = 8x⁵\nAlways expand powers before applying the product rule.' },
        { label: 'Verify and reflect', content: 'Check 6x⁹ when x = 1: (3)(2)(1) = 6 ✓\nCheck 8x⁵ when x = 1: (2)³ · 1² = 8 · 1 = 8 ✓\nThe product rule is the most used exponent rule - master it and the others follow naturally.' },
      ],
    },
  ],

  3: [
    {
      title: 'Quotient Rule with a Variable Base',
      difficulty: 'Basic',
      steps: [
        { label: 'State the rule', content: 'Quotient of Powers Rule: when dividing two powers with the SAME base, SUBTRACT the exponents (numerator minus denominator).\n  xᵃ / xᵇ = xᵃ⁻ᵇ  (x ≠ 0)\nThe base stays the same. You always subtract bottom from top.' },
        { label: 'Apply to x⁷ / x³', content: 'x⁷ / x³\nSame base (x) → subtract: 7 − 3 = 4\nx⁷ / x³ = x⁴\nVerify: (x·x·x·x·x·x·x) / (x·x·x) = x·x·x·x = x⁴ ✓' },
        { label: 'Apply to 5⁶ / 5²', content: '5⁶ / 5² = 5⁶⁻² = 5⁴ = 625\nVerify: 15625 / 25 = 625 ✓' },
        { label: 'Coefficients too: 12x⁵ / 4x²', content: 'Divide coefficients: 12 / 4 = 3\nApply quotient rule to x: x⁵ / x² = x³\nResult: 3x³\nHandle numerical coefficients by regular division, variable parts by the quotient rule.' },
      ],
    },
    {
      title: 'Quotient Rule with Multiple Variables',
      difficulty: 'Intermediate',
      steps: [
        { label: 'Simplify: 18a⁵b⁶ / 6a²b', content: 'Apply quotient rule to each part independently.\nCoefficients: 18 / 6 = 3\na-terms: a⁵ / a² = a³\nb-terms: b⁶ / b¹ = b⁵  (remember b = b¹)\nResult: 3a³b⁵' },
        { label: 'Simplify: 20x⁴y³ / (−4x²y²)', content: 'Coefficients: 20 / (−4) = −5\nx-terms: x⁴ / x² = x²\ny-terms: y³ / y² = y¹ = y\nResult: −5x²y' },
        { label: 'When the result has exponent 1 or 0', content: 'x⁵ / x⁴ = x¹ = x  (exponent 1 means just the base)\nx⁵ / x⁵ = x⁰ = 1  (any nonzero base to the zero power equals 1)\nx⁵ / x⁶ = x⁻¹ = 1/x  (negative exponent - covered in Lesson 5)' },
        { label: 'Simplify: 15a³b² / 5a⁵b', content: 'Coefficients: 15 / 5 = 3\na-terms: a³ / a⁵ = a⁻² = 1/a²\nb-terms: b² / b¹ = b\nResult: 3b/a²  (rewrite negative exponent as fraction)' },
      ],
    },
    {
      title: 'Combining Product and Quotient Rules',
      difficulty: 'Advanced',
      steps: [
        { label: 'Simplify: (6x⁴ · 2x³) / (4x⁵)', content: 'Step 1 - simplify the numerator using the product rule:\n6x⁴ · 2x³ = 12x⁷\nStep 2 - apply the quotient rule:\n12x⁷ / 4x⁵ = 3x²' },
        { label: 'Simplify: (8a⁶b⁴) / (2a²b³ · 2ab)', content: 'Step 1 - simplify the denominator:\n2a²b³ · 2ab = 4a³b⁴\nStep 2 - apply quotient rule:\n8a⁶b⁴ / 4a³b⁴ = 2a³ · b⁰ = 2a³ · 1 = 2a³' },
        { label: 'Simplify: 15x³y² / (3xy · x²)', content: 'Denominator: 3xy · x² = 3x³y\nQuotient: 15x³y² / 3x³y\n= (15/3) · (x³/x³) · (y²/y)\n= 5 · x⁰ · y\n= 5y' },
        { label: 'Reflection on strategy', content: 'For complex expressions:\n1. Simplify numerator and denominator separately first\n2. Then apply quotient rule\n3. Write all remaining exponents as positive (move negatives across the fraction bar)\n4. Verify by substituting x = 2 or x = 1 into both original and simplified forms' },
      ],
    },
  ],

  4: [
    {
      title: 'Power of a Power Rule',
      difficulty: 'Basic',
      steps: [
        { label: 'State the rule', content: 'Power of a Power Rule: when raising a power to another power, MULTIPLY the exponents.\n  (xᵃ)ᵇ = xᵃ·ᵇ\nThe base stays the same. The two exponents are multiplied together.' },
        { label: 'Apply to (x³)⁴', content: '(x³)⁴\nMultiply exponents: 3 × 4 = 12\n(x³)⁴ = x¹²\nVerify by expanding: (x³)⁴ = x³ · x³ · x³ · x³ = x³⁺³⁺³⁺³ = x¹² ✓' },
        { label: 'Apply to (2³)⁴', content: '(2³)⁴ = 2³·⁴ = 2¹² = 4096\nAlternatively: (2³)⁴ = 8⁴ = 4096 ✓ (same answer, two paths)' },
        { label: 'Power of a Product Rule: (xy)ⁿ = xⁿyⁿ', content: 'When a product is raised to a power, distribute the exponent to each factor.\n(xy)ⁿ = xⁿ · yⁿ\nExample: (3x²)³ = 3³ · (x²)³ = 27 · x⁶ = 27x⁶\nThe exponent applies to EVERY factor inside the parentheses.' },
      ],
    },
    {
      title: 'Power of a Quotient and Combined Rules',
      difficulty: 'Intermediate',
      steps: [
        { label: 'Power of a Quotient Rule', content: 'When a quotient is raised to a power, distribute to numerator AND denominator.\n  (x/y)ⁿ = xⁿ/yⁿ  (y ≠ 0)\nExample: (a/b)³ = a³/b³\nExample: (2x/3)² = (2x)²/3² = 4x²/9' },
        { label: 'Simplify: (3a²b)³', content: '(3a²b)³\nDistribute the exponent 3 to each factor:\n  3³ = 27\n  (a²)³ = a⁶\n  b³ = b³\nResult: 27a⁶b³' },
        { label: 'Simplify: (2x³/y²)⁴', content: '(2x³/y²)⁴\nNumerator: (2x³)⁴ = 2⁴ · (x³)⁴ = 16x¹²\nDenominator: (y²)⁴ = y⁸\nResult: 16x¹²/y⁸' },
        { label: 'Combine power-of-power with product rule', content: 'Simplify: (x²)³ · (x⁴)²\n= x⁶ · x⁸\n= x¹⁴\nAlways apply the power-of-power rule first, then the product rule.' },
      ],
    },
    {
      title: 'Combining All Four Rules',
      difficulty: 'Advanced',
      steps: [
        { label: 'Simplify: (2x³y²)² · (3xy⁴)³', content: 'Step 1 - expand each power:\n(2x³y²)² = 4x⁶y⁴\n(3xy⁴)³ = 27x³y¹²\nStep 2 - apply product rule:\n4x⁶y⁴ · 27x³y¹² = 108x⁹y¹⁶' },
        { label: 'Simplify: (4a²b)³ / (2ab²)²', content: 'Numerator: (4a²b)³ = 64a⁶b³\nDenominator: (2ab²)² = 4a²b⁴\nQuotient: 64a⁶b³ / 4a²b⁴\n= 16a⁴ · b³⁻⁴ = 16a⁴b⁻¹ = 16a⁴/b' },
        { label: 'Simplify: ((3x²)² · x) / (9x³)', content: 'Numerator: (3x²)² · x = 9x⁴ · x = 9x⁵\nDenominator: 9x³\nResult: 9x⁵ / 9x³ = x²' },
        { label: 'Strategy for complex problems', content: 'Order of operations for exponent simplification:\n1. Expand any power-of-a-power or power-of-a-product\n2. Apply the product rule in each numerator/denominator\n3. Apply the quotient rule to reduce fractions\n4. Convert all negative exponents to positive form\n5. Verify with a substitution check (x = 1 or x = 2)' },
      ],
    },
  ],

  5: [
    {
      title: 'Zero Exponent Rule',
      difficulty: 'Basic',
      steps: [
        { label: 'Derive the zero exponent rule', content: 'Use the quotient rule: x⁵/x⁵ = x⁵⁻⁵ = x⁰\nBut also: x⁵/x⁵ = 1 (any nonzero number divided by itself equals 1)\nTherefore: x⁰ = 1 for any x ≠ 0.\nThis is not a definition invented arbitrarily - it follows directly from the quotient rule.' },
        { label: 'Apply the zero exponent rule', content: 'Any nonzero base raised to the 0 power equals 1:\n7⁰ = 1\n(−3)⁰ = 1\n(xy)⁰ = 1  (provided x ≠ 0 and y ≠ 0)\n5x⁰ = 5 · 1 = 5  ← the coefficient 5 is NOT raised to 0!\n(5x)⁰ = 1  ← parentheses include the coefficient' },
        { label: 'Critical distinction: 5x⁰ vs. (5x)⁰', content: '5x⁰: the exponent 0 applies only to x → 5 · (x⁰) = 5 · 1 = 5\n(5x)⁰: the exponent 0 applies to the entire product → 1\nAlways check what the exponent applies to before evaluating.' },
        { label: 'Evaluate mixed expressions', content: '3a⁰b² with a = 4, b = 2:\n= 3(4⁰)(2²) = 3(1)(4) = 12\n\n2x⁰ + (2x)⁰ with x = 5:\n= 2(5⁰) + (10)⁰ = 2(1) + 1 = 3\n\n0⁰ is undefined (the one exception to the zero power rule).' },
      ],
    },
    {
      title: 'Negative Exponent Rule',
      difficulty: 'Intermediate',
      steps: [
        { label: 'Derive the negative exponent rule', content: 'Use the quotient rule: x²/x⁵ = x²⁻⁵ = x⁻³\nBut expanding: (x·x)/(x·x·x·x·x) = 1/x³\nTherefore: x⁻³ = 1/x³\nGeneral rule: x⁻ⁿ = 1/xⁿ (x ≠ 0)\nA negative exponent means RECIPROCAL - it does NOT mean negative number.' },
        { label: 'Apply the negative exponent rule', content: 'x⁻⁴ = 1/x⁴\n2⁻³ = 1/2³ = 1/8\n(1/3)⁻² = 3² = 9  (flipping the fraction and making exponent positive)\na⁻¹ = 1/a' },
        { label: 'Rewrite with positive exponents: 3x⁻²y', content: '3x⁻²y = 3 · (1/x²) · y = 3y/x²\nMove negative-exponent factors to the other side of the fraction bar, making the exponent positive.\nPositive exponents stay where they are; only negative-exponent factors move.' },
        { label: 'Evaluate and simplify', content: '5⁻² = 1/25\n(2/3)⁻³ = (3/2)³ = 27/8\n4x⁻³ / 2x⁻¹ = 2 · x⁻³⁺¹ = 2x⁻² = 2/x²\n\nKey: negative exponent ≠ negative value\n2⁻³ = 1/8  (positive fraction, not −8!)' },
      ],
    },
    {
      title: 'Simplifying Expressions with Zero and Negative Exponents',
      difficulty: 'Advanced',
      steps: [
        { label: 'Simplify: (3x⁻²y⁴) / (x³y⁻¹)', content: 'Apply quotient rule to each variable:\nx: x⁻²/x³ = x⁻²⁻³ = x⁻⁵\ny: y⁴/y⁻¹ = y⁴⁻(⁻¹) = y⁵\nCoefficients: 3/1 = 3\nResult with negative exponents: 3x⁻⁵y⁵\nWith positive exponents: 3y⁵/x⁵' },
        { label: 'Simplify: (2a⁻³b²)² / (4a⁻¹b)', content: 'Numerator: (2a⁻³b²)² = 4a⁻⁶b⁴\nDenominator: 4a⁻¹b¹\nQuotient: (4/4) · a⁻⁶⁻(⁻¹) · b⁴⁻¹ = a⁻⁵b³\nPositive form: b³/a⁵' },
        { label: 'Simplify: (x²y⁻¹)³ · (x⁻¹y²)²', content: 'Expand each power:\n(x²y⁻¹)³ = x⁶y⁻³\n(x⁻¹y²)² = x⁻²y⁴\nApply product rule:\nx⁶⁺(⁻²) · y⁻³⁺⁴ = x⁴y¹\nResult: x⁴y' },
        { label: 'Final strategy check', content: 'When simplifying:\n• Move factors with NEGATIVE exponents across the fraction bar (exponent becomes positive)\n• Keep factors with POSITIVE exponents where they are\n• Factor with ZERO exponent = 1 (disappears)\nFinal answer should have all positive exponents unless problem says otherwise.' },
      ],
    },
  ],

  6: [
    {
      title: 'Writing Numbers in Scientific Notation',
      difficulty: 'Basic',
      steps: [
        { label: 'What is scientific notation?', content: 'Scientific notation expresses any number as:\n  a × 10ⁿ\nwhere 1 ≤ |a| < 10 and n is an integer.\nThe factor a (called the significand) is always between 1 and 10 (may include 1, must exclude 10).\nThe power of 10 shifts the decimal point.' },
        { label: 'Convert 47,000,000 to scientific notation', content: 'Step 1: Place the decimal after the first nonzero digit:\n  4.7000000\nStep 2: Count how many places the decimal moved (7 places to the left).\nStep 3: That count is the exponent: 10⁷\nResult: 4.7 × 10⁷\nLeft move → positive exponent.' },
        { label: 'Convert 0.000052 to scientific notation', content: 'Step 1: Move the decimal after the first nonzero digit:\n  5.2\nStep 2: Count decimal places moved (5 places to the right).\nStep 3: Right move → negative exponent: 10⁻⁵\nResult: 5.2 × 10⁻⁵\nRight move → negative exponent.' },
        { label: 'Convert back to standard form', content: '3.8 × 10⁴: positive exponent → move decimal RIGHT 4 places → 38,000\n6.1 × 10⁻³: negative exponent → move decimal LEFT 3 places → 0.0061\nMemory trick: BIG numbers (≥ 1) have POSITIVE exponents; small numbers (< 1) have NEGATIVE exponents.' },
      ],
    },
    {
      title: 'Multiplying and Dividing in Scientific Notation',
      difficulty: 'Intermediate',
      steps: [
        { label: 'Multiply: (3 × 10⁵) × (2 × 10³)', content: 'Step 1 - multiply the significands: 3 × 2 = 6\nStep 2 - apply product rule to powers of 10: 10⁵ × 10³ = 10⁸\nResult: 6 × 10⁸\nIf the product of significands ≥ 10, adjust: e.g., 15 × 10⁸ = 1.5 × 10⁹.' },
        { label: 'Divide: (8.4 × 10⁷) ÷ (4 × 10³)', content: 'Step 1 - divide the significands: 8.4 / 4 = 2.1\nStep 2 - apply quotient rule: 10⁷ / 10³ = 10⁴\nResult: 2.1 × 10⁴ = 21,000' },
        { label: 'Multiply: (4.5 × 10⁶) × (2 × 10⁻⁴)', content: 'Significands: 4.5 × 2 = 9.0\nPowers of 10: 10⁶ × 10⁻⁴ = 10²\nResult: 9.0 × 10² = 900\nNegative exponents in the power follow the same rules.' },
        { label: 'Real-world application', content: 'Speed of light ≈ 3 × 10⁸ m/s\nDistance to the Moon ≈ 3.84 × 10⁸ m\nTime = Distance / Speed\n= (3.84 × 10⁸) / (3 × 10⁸)\n= 1.28 × 10⁰ = 1.28 seconds\nLight takes about 1.28 seconds to reach the Moon.' },
      ],
    },
    {
      title: 'Adding, Subtracting, and Complex Operations',
      difficulty: 'Advanced',
      steps: [
        { label: 'Adding in scientific notation: same powers', content: 'Add: 3.2 × 10⁵ + 1.4 × 10⁵\nSame power of 10 → add significands:\n(3.2 + 1.4) × 10⁵ = 4.6 × 10⁵\nThis is like adding like terms.' },
        { label: 'Adding with different powers: align first', content: 'Add: 4.5 × 10⁴ + 3 × 10³\nConvert to same power: 3 × 10³ = 0.3 × 10⁴\nNow add: (4.5 + 0.3) × 10⁴ = 4.8 × 10⁴\nAlways convert to the LARGER power before adding or subtracting.' },
        { label: 'Complex: (6 × 10³)² ÷ (9 × 10⁻²)', content: 'Numerator: (6 × 10³)² = 36 × 10⁶ = 3.6 × 10⁷\nDivide by (9 × 10⁻²):\nSignificands: 3.6 / 9 = 0.4 → adjust: 0.4 × 10⁷⁺² = 4 × 10⁸\nPowers: 10⁷ / 10⁻² = 10⁹  ← then significand 3.6/9=0.4: 4×10⁸\nResult: 4 × 10⁸' },
        { label: 'Estimating with scientific notation', content: 'Estimate: (5.2 × 10¹²) ÷ (2.6 × 10⁴)\nEstimate significands: 5.2/2.6 ≈ 2\nPowers: 10¹²⁻⁴ = 10⁸\nAnswer ≈ 2 × 10⁸\nScientific notation makes astronomical and microscopic calculations manageable.' },
      ],
    },
  ],

  7: [
    {
      title: 'Identifying Exponential Growth from an Equation',
      difficulty: 'Basic',
      steps: [
        { label: 'The exponential growth model', content: 'Exponential growth: y = a · bˣ where:\n  a = initial value (y-intercept when x = 0)\n  b = growth factor (b > 1 for growth)\n  x = time period\nThe output MULTIPLIES by b for each unit increase in x - growth is multiplicative, not additive.' },
        { label: 'Analyze y = 500 · 1.06ˣ', content: 'a = 500: initial value (e.g., $500 at the start)\nb = 1.06: growth factor\nGrowth RATE = b − 1 = 1.06 − 1 = 0.06 = 6%\nEvery time x increases by 1, the output multiplies by 1.06 (increases by 6%).' },
        { label: 'Build a table for y = 500 · 1.06ˣ', content: 'x = 0: y = 500 · 1.06⁰ = 500\nx = 1: y = 500 · 1.06¹ = 530\nx = 2: y = 500 · 1.06² = 561.80\nx = 3: y = 500 · 1.06³ ≈ 595.51\nx = 5: y = 500 · 1.06⁵ ≈ 669.11\nEach row is the previous row multiplied by 1.06.' },
        { label: 'Evaluate and interpret', content: 'How much is $500 worth after 10 years at 6% annual growth?\ny = 500 · 1.06¹⁰ ≈ 500 · 1.7908 ≈ $895.42\nThe amount nearly doubled in 10 years - a hallmark of exponential growth.\nCompound interest, population growth, and bacterial growth all follow y = a · bˣ.' },
      ],
    },
    {
      title: 'Writing an Exponential Growth Equation from Context',
      difficulty: 'Intermediate',
      steps: [
        { label: 'Set up the problem', content: 'A city had 50,000 people in 2010 and grows at 3% per year.\nWrite an equation for population P after t years since 2010.\nIdentify a and b:\n  a = 50,000 (initial population)\n  Rate = 3% → b = 1 + 0.03 = 1.03' },
        { label: 'Write the equation', content: 'P = 50,000 · (1.03)ᵗ\nThis models continuous 3% annual growth starting from 50,000.' },
        { label: 'Find the population in 2025', content: '2025 is 15 years after 2010, so t = 15:\nP = 50,000 · (1.03)¹⁵\n(1.03)¹⁵ ≈ 1.5580\nP ≈ 50,000 · 1.5580 ≈ 77,900 people' },
        { label: 'Identify when population reaches 100,000', content: 'Set P = 100,000:\n100,000 = 50,000 · (1.03)ᵗ\n2 = (1.03)ᵗ\nThis requires logarithms to solve exactly, but we can estimate:\n(1.03)²³ ≈ 1.974 and (1.03)²⁴ ≈ 2.033\nSo approximately t ≈ 23–24 years after 2010 → around 2033–2034.' },
      ],
    },
    {
      title: 'Distinguishing Growth Rate from Growth Factor',
      difficulty: 'Advanced',
      steps: [
        { label: 'Growth rate vs. growth factor', content: 'Growth RATE (r): the percent change per period (as a decimal)\nGrowth FACTOR (b): the multiplier each period → b = 1 + r\nIf r = 25% → b = 1.25 (output is 125% of previous value)\nIf r = 100% → b = 2 (output doubles each period)' },
        { label: 'Convert between rate and factor', content: 'b = 1.15 → rate = 15% growth per period\nb = 2 → rate = 100% growth (doubles)\nb = 1.005 → rate = 0.5% (monthly bank interest)\nGiven r = 8%: b = 1.08\nGiven r = 200%: b = 3 (triples each period)' },
        { label: 'Build equation: tripling every period, starts at 4', content: 'a = 4, growth factor b = 3 (triples)\ny = 4 · 3ˣ\nx=0: 4, x=1: 12, x=2: 36, x=3: 108\nNotice: each value is 3× the previous.' },
        { label: 'Double-time calculation', content: '"Doubling time" - how long to double?\nIf y = 1000 · 1.07ˣ, when does y = 2000?\n1.07ˣ = 2\nRule of 72: divide 72 by the percent rate → 72/7 ≈ 10.3 years\nVerify: 1.07¹⁰ ≈ 1.967 (close to double at about 10.2 years).' },
      ],
    },
  ],

  8: [
    {
      title: 'Identifying Exponential Decay from an Equation',
      difficulty: 'Basic',
      steps: [
        { label: 'The exponential decay model', content: 'Exponential decay: y = a · bˣ where:\n  a = initial value\n  0 < b < 1 (decay factor - less than 1 but greater than 0)\n  x = time period\nThe output MULTIPLIES by b each period - but since b < 1, the output DECREASES.' },
        { label: 'Analyze y = 1000 · 0.85ˣ', content: 'a = 1000: initial value\nb = 0.85: decay factor\nDecay RATE = 1 − b = 1 − 0.85 = 0.15 = 15%\nEvery period, the value is 85% of what it was - it decays by 15%.' },
        { label: 'Build a table for y = 1000 · 0.85ˣ', content: 'x = 0: 1000\nx = 1: 850\nx = 2: 722.50\nx = 3: 614.13\nx = 5: 443.71\nEach row = previous × 0.85. The values approach 0 but never reach it.' },
        { label: 'Real-world interpretation', content: 'A car worth $20,000 depreciates at 12% per year:\ny = 20,000 · (0.88)ˣ\nAfter 5 years: y = 20,000 · (0.88)⁵ ≈ 20,000 · 0.5277 ≈ $10,554\nThe car lost almost half its value in 5 years - exponential decay in action.' },
      ],
    },
    {
      title: 'Half-Life Problems',
      difficulty: 'Intermediate',
      steps: [
        { label: 'What is half-life?', content: 'Half-life is the time it takes for a quantity to reduce to half its initial value.\nDecay factor for half-life: b = 0.5 (50% remains each half-life period)\nGeneral model: y = a · (0.5)^(t/h)\n  a = initial amount\n  t = time elapsed\n  h = half-life length' },
        { label: 'Problem: iodine-131 has a half-life of 8 days', content: 'Starting amount: 200 mg. How much remains after 24 days?\nNumber of half-lives: 24 / 8 = 3\ny = 200 · (0.5)³ = 200 · 0.125 = 25 mg\nAfter 3 half-lives, only 1/8 of the original remains.' },
        { label: 'Write the equation for any time t', content: 'y = 200 · (0.5)^(t/8)\nAt t = 0: y = 200 ✓\nAt t = 8: y = 200 · 0.5 = 100 ✓\nAt t = 16: y = 200 · 0.25 = 50 ✓\nThe formula handles any value of t, not just exact multiples of the half-life.' },
        { label: 'Find time when amount reaches 12.5 mg', content: '12.5 = 200 · (0.5)^(t/8)\n0.0625 = (0.5)^(t/8)\n(0.5)⁴ = 0.0625\nt/8 = 4 → t = 32 days\nFour half-lives to reach 1/16 of the original amount.' },
      ],
    },
    {
      title: 'Writing a Decay Equation from Data',
      difficulty: 'Advanced',
      steps: [
        { label: 'Set up from a table', content: 'Time (yr): 0, 1, 2, 3\nValue ($): 8000, 6400, 5120, 4096\nCheck the ratio between consecutive values:\n6400/8000 = 0.8, 5120/6400 = 0.8, 4096/5120 = 0.8\nConstant ratio = 0.8 → this is exponential decay with b = 0.8.' },
        { label: 'Write the equation', content: 'a = 8000 (initial value at t = 0)\nb = 0.8 (constant ratio = decay factor)\nDecay rate = 1 − 0.8 = 20% per year\nEquation: y = 8000 · (0.8)ᵗ' },
        { label: 'Predict future values', content: 'After 5 years: y = 8000 · (0.8)⁵ = 8000 · 0.32768 ≈ $2621.44\nAfter 10 years: y = 8000 · (0.8)¹⁰ ≈ 8000 · 0.1074 ≈ $859.13\nThe value decreases rapidly at first and then levels off toward zero.' },
        { label: 'Decay vs. Growth identification', content: 'GROWTH: ratio > 1 (each term is LARGER than the previous)\nDECAY: 0 < ratio < 1 (each term is SMALLER than the previous)\nFrom a table, always divide consecutive terms to identify the type.\nIf ratio = constant → exponential. If difference = constant → linear.' },
      ],
    },
  ],

  9: [
    {
      title: 'Key Features of y = bˣ',
      difficulty: 'Basic',
      steps: [
        { label: 'Graph y = 2ˣ - build a table', content: 'x = −3: 2⁻³ = 1/8 = 0.125\nx = −2: 2⁻² = 1/4 = 0.25\nx = −1: 2⁻¹ = 1/2 = 0.5\nx = 0:  2⁰ = 1\nx = 1:  2¹ = 2\nx = 2:  2² = 4\nx = 3:  2³ = 8\nPlot and connect with a smooth curve.' },
        { label: 'Identify key features', content: 'Domain: all real numbers (−∞, ∞)\nRange: y > 0 (always positive - the curve never touches or crosses the x-axis)\nY-intercept: (0, 1) - every exponential y = bˣ passes through (0, 1)\nHorizontal asymptote: y = 0 (the x-axis)\nNo x-intercept (curve approaches but never reaches y = 0)' },
        { label: 'Effect of different bases', content: 'Larger b → steeper growth: 3ˣ rises faster than 2ˣ\nSmaller b (0 < b < 1) → decay curve (falling from left to right)\nb = 1 → y = 1 (horizontal line - not exponential)\nAll share the same y-intercept (0, 1) and asymptote y = 0' },
        { label: 'Recognize growth vs. decay from graph', content: 'Growth (b > 1): rises steeply on the right, hugs x-axis on the left\nDecay (0 < b < 1): hugs x-axis on the right, rises steeply on the left\nBoth are always above the x-axis (positive range)\nBoth have a horizontal asymptote at y = 0' },
      ],
    },
    {
      title: 'Graphing y = a · bˣ (Transformations)',
      difficulty: 'Intermediate',
      steps: [
        { label: 'Effect of the parameter a', content: 'In y = a · bˣ, the coefficient a:\n  • Stretches the graph vertically (if a > 1) or compresses (if 0 < a < 1)\n  • Reflects over x-axis (if a < 0)\n  • Changes the y-intercept to (0, a)\nThe horizontal asymptote remains y = 0 regardless of a.' },
        { label: 'Graph y = 3 · 2ˣ vs y = 2ˣ', content: 'y = 2ˣ: passes through (0,1), (1,2), (2,4)\ny = 3 · 2ˣ: each y-value is 3 times larger\n  (0,3), (1,6), (2,12)\nSame shape, same growth factor, different y-intercept and stretch.' },
        { label: 'Effect of vertical shift: y = 2ˣ + k', content: 'y = 2ˣ + 3: every y-value shifts UP by 3\nNew horizontal asymptote: y = 3 (shifted from y = 0)\nNew y-intercept: (0, 1+3) = (0, 4)\nVertical shift moves the asymptote along with the curve.' },
        { label: 'Negative a: reflection', content: 'y = −2ˣ: all y-values are negative\nCurve is below the x-axis\nHorizontal asymptote: y = 0 (approached from below)\nY-intercept: (0, −1)\nThe reflection does not change the rate of growth - only the direction.' },
      ],
    },
    {
      title: 'Identifying the Equation from a Graph',
      difficulty: 'Advanced',
      steps: [
        { label: 'Read key points from the graph', content: 'A graph passes through (0, 5) and (1, 10).\nThe y-intercept is (0, 5) → a = 5\nAt x = 1: y = 10 → 5 · b¹ = 10 → b = 2\nEquation: y = 5 · 2ˣ' },
        { label: 'Verify with a second point', content: 'At x = 2: y = 5 · 2² = 5 · 4 = 20\nCheck against the graph at x = 2 - if the graph shows 20, the equation is confirmed.\nAlways verify with at least one point not used to build the equation.' },
        { label: 'A decay example: passes through (0, 80) and (1, 60)', content: 'a = 80 (from y-intercept)\nb = 60/80 = 0.75 (from the ratio)\nEquation: y = 80 · (0.75)ˣ\nDecay rate = 1 − 0.75 = 25% per period\nAt x = 3: y = 80 · (0.75)³ = 80 · 0.421875 = 33.75 ✓' },
        { label: 'Horizontal asymptote clue', content: 'If the graph asymptotes to y = c (not y = 0), the equation has a vertical shift:\ny = a · bˣ + c\nThe asymptote shifts from 0 to c.\nExample: asymptote at y = 2, passes through (0, 5) and (1, 3.5):\na = 5 − 2 = 3 (subtract the shift)\nb = (3.5−2)/3 = 0.5\nEquation: y = 3 · (0.5)ˣ + 2' },
      ],
    },
  ],

  10: [
    {
      title: 'Linear vs. Exponential from a Table',
      difficulty: 'Basic',
      steps: [
        { label: 'Two identification tests', content: 'Given a table of (x, y) values:\n  LINEAR test: check if differences of consecutive y-values are CONSTANT\n  EXPONENTIAL test: check if RATIOS of consecutive y-values are CONSTANT\nIf differences are constant → linear. If ratios are constant → exponential.' },
        { label: 'Test Table A: x=0,1,2,3 and y=5,8,11,14', content: 'Differences: 8−5=3, 11−8=3, 14−11=3\nConstant difference = 3 → LINEAR\nEquation: y = 3x + 5 (slope=3, y-intercept=5)' },
        { label: 'Test Table B: x=0,1,2,3 and y=5,10,20,40', content: 'Differences: 10−5=5, 20−10=10, 40−20=20 → NOT constant\nRatios: 10/5=2, 20/10=2, 40/20=2\nConstant ratio = 2 → EXPONENTIAL\nEquation: y = 5 · 2ˣ (a=5, b=2)' },
        { label: 'Mixed identification and equation writing', content: 'x=0,1,2,3 and y=100,50,25,12.5\nRatios: 50/100=0.5, 25/50=0.5 → EXPONENTIAL DECAY\nEquation: y = 100 · (0.5)ˣ\nDecay rate = 50% per period (halves each period).' },
      ],
    },
    {
      title: 'Long-Term Behavior: Why Exponential Beats Linear',
      difficulty: 'Intermediate',
      steps: [
        { label: 'Set up the comparison', content: 'Linear: y = 10x + 100 (adds 10 each unit)\nExponential: y = 100 · (1.1)ˣ (multiplies by 1.1 each unit)\nBoth start near 100. Which is larger in the long run?' },
        { label: 'Compare at small x values', content: 'x=0: Linear=100, Exponential=100 (tied at start)\nx=5: Linear=150, Exponential≈161 (exponential slightly ahead)\nx=10: Linear=200, Exponential≈259\nx=20: Linear=300, Exponential≈673' },
        { label: 'Compare at large x values', content: 'x=50: Linear=600, Exponential≈11,739\nx=100: Linear=1,100, Exponential≈1,378,061\nThe exponential function eventually DOMINATES any linear function, no matter how large the linear slope.' },
        { label: 'Identify which context fits which model', content: 'Use LINEAR when:\n  • A fixed amount is added each period (salary raise of $500/year)\n  • The rate of change is constant\nUse EXPONENTIAL when:\n  • A fixed PERCENT is applied each period (10% annual return)\n  • The rate of change itself is growing\nKey question: "Does it grow by a fixed AMOUNT or a fixed PERCENT?"' },
      ],
    },
    {
      title: 'Choosing the Right Model from Context',
      difficulty: 'Advanced',
      steps: [
        { label: 'Scenario A: temperature cools by 5°C every hour', content: '"Cools by 5°C" → fixed amount subtracted → LINEAR (decreasing)\nModel: T = T₀ − 5t\nIf T₀ = 80°C: T = 80 − 5t\nAt t=10: T = 30°C. Simple, constant rate of change.' },
        { label: 'Scenario B: bacteria doubles every 20 minutes', content: '"Doubles" → multiplied by 2 every 20 min → EXPONENTIAL GROWTH\nLet t = time in 20-min intervals.\nModel: y = y₀ · 2ᵗ\nIf y₀ = 100 bacteria: y = 100 · 2ᵗ\nAt t=5 (100 min): y = 100 · 32 = 3,200 bacteria' },
        { label: 'Scenario C: car depreciates by 15% per year', content: '"Depreciates by 15%" → multiplied by 0.85 per year → EXPONENTIAL DECAY\nModel: V = V₀ · (0.85)ᵗ\nIf V₀ = $25,000: V = 25,000 · (0.85)ᵗ\nAt t=5: V ≈ 25,000 · 0.444 ≈ $11,090' },
        { label: 'Decision framework', content: 'Additive change per period → LINEAR: y = mx + b\nMultiplicative change per period → EXPONENTIAL: y = a · bˣ\n\nSignal words:\n  "increases/decreases by [fixed number]" → linear\n  "increases/decreases by [percent]" → exponential\n  "doubles/triples/halves" → exponential\n  "gains/loses [same amount]" → linear' },
      ],
    },
  ],
};

// ─── LESSON PRACTICE ────────────────────────────────────────────────────────
export const LESSON_PRACTICE = {
  1: [
    { question: 'Evaluate 2⁶.', choices: ['64', '12', '32', '128'], answer: 0, explanation: '2⁶ = 2×2×2×2×2×2 = 64.', difficulty: 'Easy' },
    { question: 'Evaluate (−4)².', choices: ['16', '−16', '8', '−8'], answer: 0, explanation: '(−4)² = (−4)(−4) = 16. Negative × Negative = Positive.', difficulty: 'Easy' },
    { question: 'Evaluate −4².', choices: ['16', '−16', '8', '−8'], answer: 1, explanation: '−4² = −(4²) = −(16) = −16. The exponent applies only to 4, not the negative sign.', difficulty: 'Medium' },
    { question: 'In 5x³, which part is the base for the exponent 3?', choices: ['5', 'x', '5x', '15'], answer: 1, explanation: 'In 5x³, the exponent 3 applies only to x (not to 5). It means 5 · x · x · x.', difficulty: 'Easy' },
    { question: 'What is 10⁰?', choices: ['0', '1', '10', 'undefined'], answer: 1, explanation: 'Any nonzero base raised to the 0 power equals 1. 10⁰ = 1.', difficulty: 'Easy' },
    { question: 'Evaluate (2³)², then verify by expanding.', choices: ['64', '12', '32', '16'], answer: 0, explanation: '(2³)² = 2⁶ = 64. Verify: (8)² = 64 ✓. Power of a power: multiply exponents 3×2=6.', difficulty: 'Medium' },
  ],
  2: [
    { question: 'Simplify: x⁵ · x³', choices: ['x⁸', 'x¹⁵', '2x⁸', 'x²'], answer: 0, explanation: 'Same base (x), add exponents: 5 + 3 = 8. Result: x⁸.', difficulty: 'Easy' },
    { question: 'Simplify: 4x² · 3x⁴', choices: ['12x⁶', '12x⁸', '7x⁶', '12x²'], answer: 0, explanation: 'Coefficients: 4×3=12. x-terms: x²·x⁴=x⁶. Result: 12x⁶.', difficulty: 'Easy' },
    { question: 'Simplify: 2³ · 2⁴', choices: ['2⁷', '2¹²', '4⁷', '4¹²'], answer: 0, explanation: 'Same base (2), add exponents: 3+4=7. 2⁷=128.', difficulty: 'Easy' },
    { question: 'Simplify: (3a²b)(4ab³)', choices: ['12a³b⁴', '12a²b³', '7a³b⁴', '12a³b³'], answer: 0, explanation: 'Coefficients: 12. a: a²·a=a³. b: b·b³=b⁴. Result: 12a³b⁴.', difficulty: 'Medium' },
    { question: 'Which rule explains why x² · x³ = x⁵?', choices: ['Quotient rule - subtract exponents', 'Product rule - add exponents', 'Power rule - multiply exponents', 'Zero exponent rule'], answer: 1, explanation: 'The Product of Powers Rule: when multiplying same-base powers, add the exponents. x²·x³ = x²⁺³ = x⁵.', difficulty: 'Easy' },
    { question: 'Can you apply the product rule to x³ · y⁵?', choices: ['Yes: (xy)⁸', 'No - different bases; keep separate as x³y⁵', 'Yes: x³y⁵ = xy⁸', 'No - must first convert to the same base'], answer: 1, explanation: 'The product rule requires the SAME base. x and y are different bases, so x³·y⁵ = x³y⁵ (cannot be combined further).', difficulty: 'Medium' },
  ],
  3: [
    { question: 'Simplify: x⁹ / x³', choices: ['x⁶', 'x³', 'x¹²', 'x²⁷'], answer: 0, explanation: 'Same base, subtract exponents: 9−3=6. x⁶.', difficulty: 'Easy' },
    { question: 'Simplify: 15x⁷ / 3x²', choices: ['5x⁵', '12x⁵', '5x⁹', '5x²'], answer: 0, explanation: 'Coefficients: 15/3=5. x-terms: x⁷/x²=x⁵. Result: 5x⁵.', difficulty: 'Easy' },
    { question: 'Simplify: 8a⁵b⁶ / 2a³b²', choices: ['4a²b⁴', '4a²b³', '6a²b⁴', '4a⁸b⁸'], answer: 0, explanation: '8/2=4, a⁵/a³=a², b⁶/b²=b⁴. Result: 4a²b⁴.', difficulty: 'Medium' },
    { question: 'Simplify: x⁴ / x⁴', choices: ['x⁰ = 1', 'x', '0', 'x⁸'], answer: 0, explanation: 'x⁴/x⁴ = x⁴⁻⁴ = x⁰ = 1. Any nonzero base to the zero power is 1.', difficulty: 'Easy' },
    { question: 'Simplify: 6x² / 9x⁵ (write with positive exponents)', choices: ['2/(3x³)', '2x³/3', '3/(2x³)', '2/3x³'], answer: 0, explanation: '6/9=2/3. x²/x⁵=x⁻³=1/x³. Result: 2/(3x³).', difficulty: 'Hard' },
    { question: 'Simplify: (4x³·2x²) / (4x⁴)', choices: ['2x', '2x²', '8x', 'x'], answer: 0, explanation: 'Numerator: 8x⁵. Denominator: 4x⁴. Result: 2x.', difficulty: 'Hard' },
  ],
  4: [
    { question: 'Simplify: (x⁴)³', choices: ['x¹²', 'x⁷', 'x⁴³', '3x⁴'], answer: 0, explanation: 'Power of a power: multiply exponents. 4×3=12. (x⁴)³=x¹².', difficulty: 'Easy' },
    { question: 'Simplify: (2x³)²', choices: ['4x⁶', '2x⁶', '4x⁵', '2x⁵'], answer: 0, explanation: '(2x³)²=2²·(x³)²=4x⁶.', difficulty: 'Easy' },
    { question: 'Simplify: (3a²b)³', choices: ['27a⁶b³', '9a⁶b³', '27a⁵b³', '3a⁶b³'], answer: 0, explanation: '3³=27, (a²)³=a⁶, b³=b³. Result: 27a⁶b³.', difficulty: 'Medium' },
    { question: 'Simplify: (x²/y)⁴', choices: ['x⁸/y⁴', 'x⁶/y⁴', 'x⁸/y', '4x²/4y'], answer: 0, explanation: '(x²)⁴=x⁸, y⁴=y⁴. Result: x⁸/y⁴.', difficulty: 'Medium' },
    { question: 'Simplify: (x³)² · (x²)³', choices: ['x¹²', 'x¹⁰', 'x⁷', 'x¹⁸'], answer: 0, explanation: '(x³)²=x⁶, (x²)³=x⁶. Product: x⁶·x⁶=x¹².', difficulty: 'Hard' },
    { question: 'Simplify: (4x²y³)² / (2xy)', choices: ['8x³y⁵', '16x³y⁵', '8x⁴y⁶', '4x³y⁵'], answer: 0, explanation: 'Numerator: 16x⁴y⁶. Divide: 16/2=8, x⁴/x=x³, y⁶/y=y⁵. Result: 8x³y⁵.', difficulty: 'Hard' },
  ],
  5: [
    { question: 'Evaluate 7⁰.', choices: ['7', '0', '1', 'undefined'], answer: 2, explanation: 'Any nonzero base to the 0 power equals 1. 7⁰=1.', difficulty: 'Easy' },
    { question: 'Evaluate 3⁻².', choices: ['1/9', '−9', '−6', '9'], answer: 0, explanation: '3⁻²=1/3²=1/9. Negative exponent means reciprocal.', difficulty: 'Easy' },
    { question: 'Rewrite x⁻⁵ with a positive exponent.', choices: ['1/x⁵', '−x⁵', 'x⁵', '5/x'], answer: 0, explanation: 'x⁻⁵=1/x⁵. Negative exponent means move to denominator and make exponent positive.', difficulty: 'Easy' },
    { question: 'Evaluate 4 · 5⁰.', choices: ['4', '0', '20', '1'], answer: 0, explanation: '5⁰=1. Then 4·1=4. The exponent applies only to 5.', difficulty: 'Medium' },
    { question: 'Simplify: x⁻³ · x⁵ (positive exponents only)', choices: ['x²', 'x⁸', '1/x²', 'x⁻¹⁵'], answer: 0, explanation: 'Add exponents: −3+5=2. x⁻³·x⁵=x².', difficulty: 'Medium' },
    { question: 'Simplify: (2x⁻²y)³ (positive exponents only)', choices: ['8y³/x⁶', '8x⁶y³', '6x⁻⁶y³', '8/x⁶y³'], answer: 0, explanation: '2³=8, (x⁻²)³=x⁻⁶=1/x⁶, y³=y³. Result: 8y³/x⁶.', difficulty: 'Hard' },
  ],
  6: [
    { question: 'Write 5,400,000 in scientific notation.', choices: ['5.4 × 10⁶', '54 × 10⁵', '0.54 × 10⁷', '5.4 × 10⁷'], answer: 0, explanation: 'Move decimal 6 places left: 5.4. Exponent: 10⁶. Result: 5.4×10⁶.', difficulty: 'Easy' },
    { question: 'Write 0.00037 in scientific notation.', choices: ['3.7 × 10⁻⁴', '37 × 10⁻⁵', '3.7 × 10⁴', '0.37 × 10⁻³'], answer: 0, explanation: 'Move decimal 4 places right: 3.7. Right move → negative exponent. 3.7×10⁻⁴.', difficulty: 'Easy' },
    { question: 'Convert 2.9 × 10⁵ to standard form.', choices: ['290,000', '29,000', '2,900,000', '0.000029'], answer: 0, explanation: 'Positive exponent 5: move decimal right 5 places. 2.9→290,000.', difficulty: 'Easy' },
    { question: 'Multiply: (3×10⁴)(2×10³)', choices: ['6×10⁷', '6×10¹²', '5×10⁷', '6×10¹'], answer: 0, explanation: '3×2=6. 10⁴×10³=10⁷. Result: 6×10⁷.', difficulty: 'Medium' },
    { question: 'Divide: (9×10⁸) ÷ (3×10⁵)', choices: ['3×10³', '6×10³', '3×10¹³', '3×10⁴'], answer: 0, explanation: '9/3=3. 10⁸/10⁵=10³. Result: 3×10³.', difficulty: 'Medium' },
    { question: 'Multiply: (4×10⁻³)(5×10⁶)', choices: ['2×10⁴', '20×10³', '2×10³', '9×10³'], answer: 0, explanation: '4×5=20. 10⁻³×10⁶=10³. 20×10³=2×10⁴ (adjust significand). Result: 2×10⁴.', difficulty: 'Hard' },
  ],
  7: [
    { question: 'In y = a·bˣ, exponential growth requires:', choices: ['b > 1', '0 < b < 1', 'b = 1', 'b < 0'], answer: 0, explanation: 'Growth requires the base b to be greater than 1. Each period multiplies by b, increasing the output.', difficulty: 'Easy' },
    { question: 'A population of 1000 grows at 5% per year. The growth factor b is:', choices: ['1.05', '0.05', '1.5', '0.95'], answer: 0, explanation: 'Growth rate 5% → growth factor b = 1 + 0.05 = 1.05.', difficulty: 'Easy' },
    { question: 'Evaluate y = 200·1.1ˣ at x = 3.', choices: ['266.20', '260', '600', '2000·3'], answer: 0, explanation: '1.1³=1.331. 200×1.331=266.20.', difficulty: 'Medium' },
    { question: 'The growth RATE for y = 500·1.08ˣ is:', choices: ['8%', '1.08%', '108%', '0.08%'], answer: 0, explanation: 'Growth rate = b−1 = 1.08−1 = 0.08 = 8%.', difficulty: 'Easy' },
    { question: 'Which equation models starting at 300 and tripling every year?', choices: ['y = 300·3ˣ', 'y = 3·300ˣ', 'y = 300+3x', 'y = 300·0.3ˣ'], answer: 0, explanation: 'Initial value a=300, growth factor b=3 (triples). Equation: y=300·3ˣ.', difficulty: 'Medium' },
    { question: 'Using the Rule of 72, how long does it take to double at 6% growth?', choices: ['12 years', '6 years', '72 years', '18 years'], answer: 0, explanation: '72 ÷ 6 = 12 years approximate doubling time.', difficulty: 'Hard' },
  ],
  8: [
    { question: 'In y = a·bˣ, exponential decay requires:', choices: ['b > 1', '0 < b < 1', 'b = 0', 'b < 0'], answer: 1, explanation: 'Decay requires 0 < b < 1. The output multiplies by a fraction each period, decreasing over time.', difficulty: 'Easy' },
    { question: 'A car worth $30,000 depreciates at 10% per year. The decay factor b is:', choices: ['0.90', '0.10', '1.10', '0.09'], answer: 0, explanation: 'Decay rate 10% → decay factor b = 1 − 0.10 = 0.90.', difficulty: 'Easy' },
    { question: 'After 3 half-lives, what fraction of the original substance remains?', choices: ['1/8', '1/4', '1/6', '1/3'], answer: 0, explanation: 'Each half-life: ×(1/2). After 3: (1/2)³ = 1/8 remains.', difficulty: 'Medium' },
    { question: 'Evaluate y = 400·(0.75)ˣ at x = 2.', choices: ['225', '400·1.5', '200', '300'], answer: 0, explanation: '(0.75)²=0.5625. 400×0.5625=225.', difficulty: 'Medium' },
    { question: 'An isotope has a half-life of 5 years. Starting with 640g, how much remains after 20 years?', choices: ['40g', '80g', '20g', '160g'], answer: 0, explanation: '20 years = 4 half-lives. 640×(1/2)⁴ = 640/16 = 40g.', difficulty: 'Hard' },
    { question: 'What is the decay rate of y = 1000·(0.92)ˣ?', choices: ['8%', '92%', '0.92%', '8 per year'], answer: 0, explanation: 'Decay rate = 1−b = 1−0.92 = 0.08 = 8% per period.', difficulty: 'Medium' },
  ],
  9: [
    { question: 'What is the y-intercept of y = 5·2ˣ?', choices: ['(0, 5)', '(0, 2)', '(0, 1)', '(5, 0)'], answer: 0, explanation: 'At x=0: y=5·2⁰=5·1=5. Y-intercept: (0,5). In y=a·bˣ, the y-intercept is always (0,a).', difficulty: 'Easy' },
    { question: 'The horizontal asymptote of y = 3·2ˣ is:', choices: ['y = 0', 'y = 3', 'y = 2', 'x = 0'], answer: 0, explanation: 'All exponential functions y=a·bˣ have horizontal asymptote y=0 (the x-axis), since the function approaches but never reaches 0.', difficulty: 'Easy' },
    { question: 'The range of y = 4·(0.5)ˣ is:', choices: ['y > 0', 'all real numbers', 'y ≥ 0', 'y < 0'], answer: 0, explanation: 'Exponential functions (with positive a) are always positive. Range: y > 0.', difficulty: 'Easy' },
    { question: 'The graph of y = 3ˣ compared to y = 2ˣ is:', choices: ['Steeper (rises faster)', 'Less steep', 'Same steepness', 'Reflected over x-axis'], answer: 0, explanation: 'Larger base → steeper exponential curve. 3ˣ grows faster than 2ˣ.', difficulty: 'Medium' },
    { question: 'A graph passes through (0, 6) and (1, 18). The equation is:', choices: ['y = 6·3ˣ', 'y = 3·6ˣ', 'y = 6ˣ+3', 'y = 18·6ˣ'], answer: 0, explanation: 'a=6 (from y-intercept). b=18/6=3. Equation: y=6·3ˣ.', difficulty: 'Medium' },
    { question: 'How does a vertical shift affect the horizontal asymptote of y = 2ˣ + 4?', choices: ['Asymptote moves to y=4', 'Asymptote stays at y=0', 'Asymptote moves to y=2', 'No asymptote'], answer: 0, explanation: 'Adding 4 shifts every y-value up by 4, including the asymptote. New asymptote: y=4.', difficulty: 'Hard' },
  ],
  10: [
    { question: 'A table shows y increasing by 6 each time x increases by 1. The model is:', choices: ['Linear', 'Exponential growth', 'Exponential decay', 'Quadratic'], answer: 0, explanation: 'A constant DIFFERENCE (additive change) indicates a LINEAR model.', difficulty: 'Easy' },
    { question: 'A table shows y multiplied by 1.5 each time x increases by 1. The model is:', choices: ['Exponential growth', 'Linear', 'Exponential decay', 'Constant'], answer: 0, explanation: 'A constant RATIO greater than 1 indicates EXPONENTIAL GROWTH.', difficulty: 'Easy' },
    { question: 'Values: x=0→100, x=1→80, x=2→64, x=3→51.2. What is the model?', choices: ['Exponential decay (b=0.8)', 'Linear (slope=−20)', 'Exponential growth', 'Linear (slope=−16)'], answer: 0, explanation: 'Ratios: 80/100=0.8, 64/80=0.8. Constant ratio <1 → EXPONENTIAL DECAY with b=0.8.', difficulty: 'Medium' },
    { question: 'At large x values, the exponential function 1.01ˣ eventually surpasses the linear function 1000x. This is:', choices: ['True', 'False - linear always wins for large slopes', 'True only if the exponent is large', 'False - they are eventually equal'], answer: 0, explanation: 'Exponential functions always eventually outgrow any linear function, regardless of how large the linear coefficient is.', difficulty: 'Hard' },
    { question: '"Salary increases by $2,000 per year" is best modeled by:', choices: ['Linear: S = S₀ + 2000t', 'Exponential: S = S₀·(1.02)ᵗ', 'Exponential: S = 2000·bˣ', 'Quadratic: S = 2000t²'], answer: 0, explanation: 'A fixed dollar increase per year is ADDITIVE (constant difference) → LINEAR model.', difficulty: 'Medium' },
    { question: '"Investment grows by 7% per year" is best modeled by:', choices: ['Exponential: V = V₀·(1.07)ᵗ', 'Linear: V = V₀ + 0.07t', 'Linear: V = 1.07t', 'Exponential: V = 1.07·t'], answer: 0, explanation: 'A fixed PERCENT increase per year is MULTIPLICATIVE (constant ratio) → EXPONENTIAL model.', difficulty: 'Medium' },
  ],
};

// ─── LESSON QUIZZES ─────────────────────────────────────────────────────────
export const LESSON_QUIZZES = {
  1: [
    { question: 'Evaluate 3⁴.', choices: ['81', '12', '64', '27'], answer: 0, xp: 15 },
    { question: 'What does the exponent tell you?', choices: ['How many times to add the base', 'How many times to multiply the base by itself', 'The base divided by the exponent', 'The value of the expression'], answer: 1, xp: 15 },
    { question: 'Evaluate (−2)⁴.', choices: ['−16', '16', '−8', '8'], answer: 1, xp: 15 },
    { question: 'Evaluate −2⁴.', choices: ['16', '−16', '8', '−8'], answer: 1, xp: 15 },
    { question: 'In 5x³, the exponent 3 applies to:', choices: ['5 only', 'x only', 'both 5 and x', 'neither 5 nor x'], answer: 1, xp: 20 },
  ],
  2: [
    { question: 'Simplify: x³ · x⁴', choices: ['x⁷', 'x¹²', '2x⁷', 'x⁴³'], answer: 0, xp: 15 },
    { question: 'The Product of Powers Rule states:', choices: ['Multiply exponents when multiplying same-base powers', 'Add exponents when multiplying same-base powers', 'Divide exponents when multiplying same-base powers', 'Add bases when exponents match'], answer: 1, xp: 15 },
    { question: 'Simplify: 2x⁴ · 3x²', choices: ['6x⁶', '5x⁶', '6x⁸', '6x²'], answer: 0, xp: 15 },
    { question: 'Can you apply the product rule to x³ · y²?', choices: ['Yes, result is (xy)⁵', 'No - different bases, keep as x³y²', 'Yes, result is x⁶y⁴', 'Yes, result is xy⁵'], answer: 1, xp: 15 },
    { question: 'Simplify: a²b · a³b²', choices: ['a⁵b³', 'a⁶b²', 'a⁵b', 'a⁵b²'], answer: 0, xp: 20 },
  ],
  3: [
    { question: 'Simplify: x⁸ / x³', choices: ['x⁵', 'x¹¹', 'x²⁴', 'x²'], answer: 0, xp: 15 },
    { question: 'The Quotient of Powers Rule states:', choices: ['Add exponents when dividing same-base powers', 'Subtract exponents (numerator minus denominator) for same base', 'Multiply exponents when dividing', 'Divide the bases'], answer: 1, xp: 15 },
    { question: 'Simplify: 20x⁶ / 4x²', choices: ['5x⁴', '5x³', '16x⁴', '5x⁸'], answer: 0, xp: 15 },
    { question: 'Simplify: x⁵ / x⁵', choices: ['x⁰ = 1', 'x', '0', '25'], answer: 0, xp: 15 },
    { question: 'Simplify: 12a⁴b³ / 3a²b', choices: ['4a²b²', '4a²b³', '9a²b²', '4a⁶b⁴'], answer: 0, xp: 20 },
  ],
  4: [
    { question: 'Simplify: (x⁵)³', choices: ['x¹⁵', 'x⁸', 'x⁵³', '3x⁵'], answer: 0, xp: 15 },
    { question: 'Power of a product rule: (ab)ⁿ =', choices: ['aⁿ · bⁿ', 'aⁿ + bⁿ', 'a · bⁿ', 'n·ab'], answer: 0, xp: 15 },
    { question: 'Simplify: (2x²)⁴', choices: ['16x⁸', '8x⁸', '16x⁶', '2x⁸'], answer: 0, xp: 15 },
    { question: 'Simplify: (a³b²)²', choices: ['a⁶b⁴', 'a⁵b⁴', 'a⁶b²', '2a³b²'], answer: 0, xp: 15 },
    { question: 'Simplify: (3x²y)³', choices: ['27x⁶y³', '9x⁶y³', '27x⁵y³', '27x⁶y'], answer: 0, xp: 20 },
  ],
  5: [
    { question: 'Any nonzero number raised to the 0 power equals:', choices: ['0', '1', 'itself', 'undefined'], answer: 1, xp: 15 },
    { question: 'Evaluate 2⁻⁴.', choices: ['1/16', '−16', '−8', '8'], answer: 0, xp: 15 },
    { question: 'Rewrite 5x⁻³ with positive exponents.', choices: ['5/x³', '1/(5x³)', '−5x³', '5x³'], answer: 0, xp: 15 },
    { question: 'Simplify: x⁻² · x⁶', choices: ['x⁴', 'x⁸', '1/x⁴', 'x⁻¹²'], answer: 0, xp: 15 },
    { question: 'Simplify: (x³y⁻²)² (positive exponents only)', choices: ['x⁶/y⁴', 'x⁶y⁴', 'x⁵/y', 'x⁶y⁻⁴'], answer: 0, xp: 20 },
  ],
  6: [
    { question: '450,000 in scientific notation is:', choices: ['4.5 × 10⁵', '4.5 × 10⁴', '45 × 10⁴', '4.5 × 10⁶'], answer: 0, xp: 15 },
    { question: '0.0000072 in scientific notation is:', choices: ['7.2 × 10⁻⁶', '7.2 × 10⁶', '0.72 × 10⁻⁵', '72 × 10⁻⁷'], answer: 0, xp: 15 },
    { question: '(6 × 10³) × (3 × 10⁴) =', choices: ['1.8 × 10⁸', '18 × 10⁷', '1.8 × 10⁷', '9 × 10⁷'], answer: 0, xp: 15 },
    { question: '(8 × 10⁶) ÷ (2 × 10²) =', choices: ['4 × 10⁴', '6 × 10⁴', '4 × 10³', '4 × 10⁸'], answer: 0, xp: 15 },
    { question: 'Which is a valid scientific notation?', choices: ['3.7 × 10⁵', '37 × 10⁴', '0.37 × 10⁶', 'All three are valid'], answer: 0, xp: 20 },
  ],
  7: [
    { question: 'The growth factor b in y=a·bˣ must be:', choices: ['greater than 1', 'between 0 and 1', 'negative', 'equal to 1'], answer: 0, xp: 15 },
    { question: 'In y=200·(1.05)ˣ, the growth rate is:', choices: ['5%', '1.05%', '95%', '105%'], answer: 0, xp: 15 },
    { question: 'Which is an exponential growth equation?', choices: ['y=3·(1.2)ˣ', 'y=3·(0.8)ˣ', 'y=3x+2', 'y=3x²'], answer: 0, xp: 15 },
    { question: 'y=1000·(1.1)ˣ evaluated at x=2 is:', choices: ['1210', '1200', '1100', '2200'], answer: 0, xp: 15 },
    { question: 'What does the initial value a represent in y=a·bˣ?', choices: ['The value when x=0', 'The rate of change', 'The growth factor', 'The exponent'], answer: 0, xp: 20 },
  ],
  8: [
    { question: 'The decay factor b must satisfy:', choices: ['0 < b < 1', 'b > 1', 'b < 0', 'b = 0'], answer: 0, xp: 15 },
    { question: 'In y=500·(0.9)ˣ, the decay rate is:', choices: ['10%', '90%', '9%', '0.9%'], answer: 0, xp: 15 },
    { question: 'After 2 half-lives, what fraction remains?', choices: ['1/4', '1/2', '1/8', '3/4'], answer: 0, xp: 15 },
    { question: 'y=800·(0.5)ˣ at x=3 equals:', choices: ['100', '200', '400', '50'], answer: 0, xp: 15 },
    { question: 'Which equation models exponential decay starting at 2000, decreasing 20% per year?', choices: ['y=2000·(0.8)ˣ', 'y=2000·(1.2)ˣ', 'y=2000−20x', 'y=2000·(0.2)ˣ'], answer: 0, xp: 20 },
  ],
  9: [
    { question: 'The y-intercept of y=a·bˣ is always:', choices: ['(0, a)', '(0, b)', '(0, 1)', '(0, 0)'], answer: 0, xp: 15 },
    { question: 'The horizontal asymptote of y=4·3ˣ is:', choices: ['y=0', 'y=4', 'y=3', 'y=12'], answer: 0, xp: 15 },
    { question: 'The domain of any exponential function y=a·bˣ (b>0, b≠1) is:', choices: ['All real numbers', 'x>0 only', 'x≥0 only', 'Integers only'], answer: 0, xp: 15 },
    { question: 'A graph passes through (0,2) and (1,8). What is b?', choices: ['4', '2', '8', '16'], answer: 0, xp: 15 },
    { question: 'The graph of y=−3ˣ is:', choices: ['A decaying curve below the x-axis', 'A growing curve above the x-axis', 'A straight line', 'A growing curve below the x-axis'], answer: 3, xp: 20 },
  ],
  10: [
    { question: 'A constant difference in y values indicates:', choices: ['Linear growth', 'Exponential growth', 'Exponential decay', 'No pattern'], answer: 0, xp: 15 },
    { question: 'A constant ratio in y values indicates:', choices: ['Exponential model', 'Linear model', 'Quadratic model', 'No pattern'], answer: 0, xp: 15 },
    { question: 'Which real-world scenario is exponential?', choices: ['Population doubling every 20 years', 'Salary increasing by $1000/year', 'Distance walked at constant speed', 'Temperature rising 3°C/hour'], answer: 0, xp: 15 },
    { question: '"Decreases by 30% each year" corresponds to decay factor b =', choices: ['0.70', '0.30', '1.30', '0.70x'], answer: 0, xp: 15 },
    { question: 'For very large x, the function 2ˣ compared to 100x:', choices: ['2ˣ eventually exceeds 100x by far', '100x always exceeds 2ˣ', 'They are always equal', '100x exceeds 2ˣ for all x'], answer: 0, xp: 20 },
  ],
};

// ─── FINAL QUIZ QUESTIONS ───────────────────────────────────────────────────
export const QUIZ_QUESTIONS = [
  { question: 'Evaluate 4³.', choices: ['64', '12', '81', '16'], answer: 0, xp: 10 },
  { question: 'Evaluate (−3)².', choices: ['9', '−9', '6', '−6'], answer: 0, xp: 10 },
  { question: 'Simplify: x⁴ · x⁶', choices: ['x¹⁰', 'x²⁴', '2x¹⁰', 'x²'], answer: 0, xp: 10 },
  { question: 'Simplify: 5x³ · 4x²', choices: ['20x⁵', '9x⁵', '20x⁶', '20x¹'], answer: 0, xp: 10 },
  { question: 'Simplify: x¹⁰ / x⁴', choices: ['x⁶', 'x¹⁴', 'x⁴⁰', 'x²·⁵'], answer: 0, xp: 10 },
  { question: 'Simplify: 18a⁶ / 3a²', choices: ['6a⁴', '6a³', '15a⁴', '6a⁸'], answer: 0, xp: 10 },
  { question: 'Simplify: (x³)⁵', choices: ['x¹⁵', 'x⁸', 'x³⁵', '5x³'], answer: 0, xp: 10 },
  { question: 'Simplify: (3x²)³', choices: ['27x⁶', '9x⁶', '27x⁵', '3x⁶'], answer: 0, xp: 10 },
  { question: 'Evaluate 5⁰.', choices: ['1', '0', '5', 'undefined'], answer: 0, xp: 10 },
  { question: 'Evaluate 2⁻³.', choices: ['1/8', '−8', '−6', '8'], answer: 0, xp: 10 },
  { question: 'Rewrite 4x⁻² with positive exponents.', choices: ['4/x²', '−4x²', '4x²', '1/(4x²)'], answer: 0, xp: 10 },
  { question: 'Write 0.00062 in scientific notation.', choices: ['6.2 × 10⁻⁴', '6.2 × 10⁴', '62 × 10⁻⁵', '0.62 × 10⁻³'], answer: 0, xp: 10 },
  { question: '(5 × 10³)(4 × 10⁵) =', choices: ['2 × 10⁹', '20 × 10⁸', '2 × 10⁸', '9 × 10⁸'], answer: 0, xp: 10 },
  { question: 'Which equation shows exponential GROWTH?', choices: ['y = 2·(1.3)ˣ', 'y = 2·(0.7)ˣ', 'y = 2x + 3', 'y = 2·(1)ˣ'], answer: 0, xp: 10 },
  { question: 'Growth factor b = 1.25 corresponds to a growth rate of:', choices: ['25%', '1.25%', '75%', '125%'], answer: 0, xp: 10 },
  { question: 'After 4 half-lives, what fraction of the original remains?', choices: ['1/16', '1/8', '1/4', '1/2'], answer: 0, xp: 10 },
  { question: 'The y-intercept of y = 7·(2)ˣ is:', choices: ['(0, 7)', '(0, 2)', '(0, 14)', '(7, 0)'], answer: 0, xp: 10 },
  { question: 'The horizontal asymptote of y = 3·(0.5)ˣ is:', choices: ['y = 0', 'y = 3', 'y = 0.5', 'x = 0'], answer: 0, xp: 10 },
  { question: 'A table shows ratios of 0.6 between consecutive y-values. The model is:', choices: ['Exponential decay (b=0.6)', 'Linear decay', 'Exponential growth', 'Constant'], answer: 0, xp: 10 },
  { question: '"Population grows 8% per year" - which equation fits best?', choices: ['P = P₀·(1.08)ᵗ', 'P = P₀ + 0.08t', 'P = 1.08t', 'P = P₀·(0.92)ᵗ'], answer: 0, xp: 10 },
];
