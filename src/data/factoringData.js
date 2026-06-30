export const LESSONS_LIST = [
  { id: 1,  title: 'Introduction to Factoring',         xp: 50,  locked: false },
  { id: 2,  title: 'Greatest Common Factor (GCF)',       xp: 60,  locked: false },
  { id: 3,  title: 'Factoring by Grouping',             xp: 70,  locked: false },
  { id: 4,  title: 'Factoring x² + bx + c',            xp: 80,  locked: false },
  { id: 5,  title: 'Factoring ax² + bx + c',           xp: 90,  locked: false },
  { id: 6,  title: 'Factoring Difference of Squares',   xp: 85,  locked: false },
  { id: 7,  title: 'Factoring Perfect Square Trinomials',xp: 90,  locked: false },
  { id: 8,  title: 'Factoring Completely',              xp: 100, locked: false },
  { id: 9,  title: 'Zero Product Property',             xp: 110, locked: false },
  { id: 10, title: 'Applications of Factoring',         xp: 120, locked: false },
  { id: 11, title: 'Final Challenge Quiz',              xp: 200, locked: false },
];

// ─── LESSON EXAMPLES ────────────────────────────────────────────────────────
export const LESSON_EXAMPLES = {
  1: [
    {
      title: 'What is Factoring? Reversing Multiplication',
      difficulty: 'Basic',
      steps: [
        { label: 'Factoring defined', content: 'Factoring is the reverse of multiplying. If multiplication expands:\n  3(x + 4) = 3x + 12\nthen factoring compresses:\n  3x + 12 = 3(x + 4)\nFactoring rewrites a polynomial as a product of simpler expressions (its factors).' },
        { label: 'Factor integers first - find factor pairs', content: 'Factor 24:\n  24 = 1 × 24 = 2 × 12 = 3 × 8 = 4 × 6\nThe factors of 24 are: 1, 2, 3, 4, 6, 8, 12, 24.\nTo find the GCF of two numbers, list factor pairs of each and find the greatest shared factor.\nGCF(24, 36): factors of 24 = {1,2,3,4,6,8,12,24}; of 36 = {1,2,3,4,6,9,12,18,36}. GCF = 12.' },
        { label: 'Check by multiplying back', content: 'The number one rule of factoring:\nAfter factoring, ALWAYS multiply back to verify you get the original expression.\n3(x + 4) = 3·x + 3·4 = 3x + 12 ✓\nIf your factored form does not expand back to the original, your answer is wrong.' },
        { label: 'The factoring roadmap - always follow this order', content: 'Every factoring problem: follow this order:\n  Step 1: Factor out the GCF first (always!)\n  Step 2: Count the terms:\n    2 terms → Difference of Squares or Sum/Difference of Cubes\n    3 terms → Trinomial factoring (x²+bx+c or ax²+bx+c)\n    4 terms → Factor by Grouping\n  Step 3: Check if any factor can be factored further\n  Step 4: Verify by expanding.' },
      ],
    },
    {
      title: 'Factor Trees and GCF of Numbers',
      difficulty: 'Intermediate',
      steps: [
        { label: 'Use a factor tree for prime factorisation', content: 'Find the prime factorisation of 60 and 84:\n60 = 2 × 30 = 2 × 2 × 15 = 2 × 2 × 3 × 5 = 2² × 3 × 5\n84 = 2 × 42 = 2 × 2 × 21 = 2 × 2 × 3 × 7 = 2² × 3 × 7' },
        { label: 'Find GCF using prime factorisations', content: 'GCF = product of primes shared by BOTH, using the LOWER power:\n60 = 2² × 3 × 5\n84 = 2² × 3 × 7\nShared primes: 2² and 3 (5 and 7 are not shared)\nGCF(60, 84) = 2² × 3 = 4 × 3 = 12' },
        { label: 'Verify: 60 ÷ 12 and 84 ÷ 12', content: '60 ÷ 12 = 5\n84 ÷ 12 = 7\nSo 60 = 12 × 5 and 84 = 12 × 7\nThe GCF is the largest number that divides evenly into all terms.' },
        { label: 'GCF of three numbers', content: 'GCF(18, 30, 42):\n18 = 2 × 3²\n30 = 2 × 3 × 5\n42 = 2 × 3 × 7\nShared by all three: 2¹ and 3¹\nGCF = 2 × 3 = 6\nVerify: 18÷6=3, 30÷6=5, 42÷6=7 ✓' },
      ],
    },
    {
      title: 'Identifying What Can Be Factored',
      difficulty: 'Advanced',
      steps: [
        { label: 'Look before you factor', content: 'Before factoring, examine the polynomial:\n  A: 6x² + 9x\n  B: x² + 5x + 6\n  C: x² − 16\n  D: 4x² − 12x + 9\nEach one suggests a different technique. Identifying the right method first saves time.' },
        { label: 'Match each to a method', content: 'A: 6x² + 9x - GCF visible (3x)\nB: x² + 5x + 6 - trinomial with leading coefficient 1\nC: x² − 16 - difference of two perfect squares (x² and 4²)\nD: 4x² − 12x + 9 - perfect square trinomial (2x−3)²' },
        { label: 'Quick-factor each one', content: 'A: 6x² + 9x = 3x(2x + 3)\nB: x² + 5x + 6 = (x + 2)(x + 3)\nC: x² − 16 = (x + 4)(x − 4)\nD: 4x² − 12x + 9 = (2x − 3)²' },
        { label: 'Verify all four by expanding', content: 'A: 3x(2x+3) = 6x²+9x ✓\nB: (x+2)(x+3) = x²+5x+6 ✓\nC: (x+4)(x−4) = x²−16 ✓\nD: (2x−3)² = 4x²−12x+9 ✓\nVerification is mandatory - it costs 10 seconds and proves the answer.' },
      ],
    },
  ],

  2: [
    {
      title: 'Factoring GCF from a Polynomial',
      difficulty: 'Basic',
      steps: [
        { label: 'Find the GCF of all terms', content: 'Factor: 12x³ + 8x² − 4x\nStep 1 - GCF of coefficients: GCF(12, 8, 4) = 4\nStep 2 - GCF of variable parts: x³, x², x → lowest power = x\nGCF of the polynomial = 4x' },
        { label: 'Divide each term by the GCF', content: '12x³ ÷ 4x = 3x²\n8x² ÷ 4x = 2x\n−4x ÷ 4x = −1\nThese quotients form the polynomial inside the parentheses.' },
        { label: 'Write the factored form', content: '12x³ + 8x² − 4x = 4x(3x² + 2x − 1)\nThe GCF goes outside the parentheses. The quotients go inside.' },
        { label: 'Verify by expanding', content: '4x(3x² + 2x − 1)\n= 4x·3x² + 4x·2x + 4x·(−1)\n= 12x³ + 8x² − 4x ✓' },
      ],
    },
    {
      title: 'GCF with Multi-Variable Terms',
      difficulty: 'Intermediate',
      steps: [
        { label: 'Identify the GCF', content: 'Factor: 15a³b² − 10a²b³ + 5a²b\nCoefficients: GCF(15, 10, 5) = 5\na-powers: a³, a², a² → lowest = a²\nb-powers: b², b³, b → lowest = b\nGCF = 5a²b' },
        { label: 'Divide each term', content: '15a³b² ÷ 5a²b = 3ab\n−10a²b³ ÷ 5a²b = −2b²\n5a²b ÷ 5a²b = 1\n\nNote: when a term equals the GCF, dividing gives 1 - never 0 or nothing!' },
        { label: 'Write factored form', content: '15a³b² − 10a²b³ + 5a²b = 5a²b(3ab − 2b² + 1)' },
        { label: 'Verify and reflect', content: '5a²b(3ab − 2b² + 1)\n= 15a³b² − 10a²b³ + 5a²b ✓\n\nReflection: factoring out the GCF does not "simplify" - it restructures. The value is identical. Check by substituting a=1, b=1:\nOriginal: 15−10+5 = 10\nFactored: 5(3−2+1) = 5(2) = 10 ✓' },
      ],
    },
    {
      title: 'Factoring a Negative GCF',
      difficulty: 'Advanced',
      steps: [
        { label: 'When to factor out a negative', content: 'Factor: −6x² + 9x − 3\nSometimes it is neater to factor out a negative GCF so the leading term inside the parentheses is positive.\nGCF of absolute values: GCF(6, 9, 3) = 3\nFactor out −3:' },
        { label: 'Divide by −3', content: '−6x² ÷ (−3) = 2x²\n9x ÷ (−3) = −3x\n−3 ÷ (−3) = 1\n\nFactored form: −3(2x² − 3x + 1)' },
        { label: 'Verify', content: '−3(2x² − 3x + 1)\n= −6x² + 9x − 3 ✓\n\nWhen is factoring out a negative useful?\nWhen the original leading coefficient is negative, factoring it out gives a positive leading term inside the brackets - making it easier to apply further factoring techniques.' },
        { label: 'Factor completely: −2x³ + 4x² − 6x', content: 'GCF = −2x (factor out negative since leading term is negative)\n−2x³ ÷ (−2x) = x²\n4x² ÷ (−2x) = −2x\n−6x ÷ (−2x) = 3\n\nFactored: −2x(x² − 2x + 3)\nVerify: −2x·x²+−2x·(−2x)+−2x·3 = −2x³+4x²−6x ✓' },
      ],
    },
  ],

  3: [
    {
      title: 'Factor by Grouping - 4-Term Polynomial',
      difficulty: 'Basic',
      steps: [
        { label: 'When to use grouping', content: 'Factor by grouping is used on polynomials with FOUR terms.\nStrategy: split the 4 terms into two pairs, factor the GCF from each pair, then factor out the common binomial.\n\nFactor: x³ + 2x² + 3x + 6' },
        { label: 'Group and factor each pair', content: 'Group: (x³ + 2x²) + (3x + 6)\nFactor GCF from each group:\n  x²(x + 2) + 3(x + 2)\nBoth groups now share the factor (x + 2) - this must happen for grouping to work!' },
        { label: 'Factor out the common binomial', content: 'x²(x + 2) + 3(x + 2)\n= (x + 2)(x² + 3)\nThe common binomial (x + 2) is factored out. What remains from each group forms the second factor.' },
        { label: 'Verify by expanding', content: '(x + 2)(x² + 3)\n= x·x² + x·3 + 2·x² + 2·3\n= x³ + 3x + 2x² + 6\n= x³ + 2x² + 3x + 6 ✓' },
      ],
    },
    {
      title: 'Regrouping When Necessary',
      difficulty: 'Intermediate',
      steps: [
        { label: 'Try standard grouping', content: 'Factor: 6x² + 4xy − 9xy − 6y²\nSplit as written: (6x² + 4xy) + (−9xy − 6y²)\nGCF of first pair: 2x(3x + 2y)\nGCF of second pair: −3y(3x + 2y)\nShared factor: (3x + 2y) ✓' },
        { label: 'Factor out common binomial', content: '2x(3x + 2y) + (−3y)(3x + 2y)\n= (3x + 2y)(2x − 3y)' },
        { label: 'Verify', content: '(3x + 2y)(2x − 3y)\n= 6x² − 9xy + 4xy − 6y²\n= 6x² − 5xy − 6y²\n\nBut the original was 6x² + 4xy − 9xy − 6y² = 6x² − 5xy − 6y² ✓' },
        { label: 'When first grouping fails, rearrange', content: 'If the first grouping does not yield a common binomial, try a different arrangement of the four terms.\nExample: 3ac + 2bd + 3bc + 2ad\nRearrange: 3ac + 3bc + 2ad + 2bd\n= 3c(a+b) + 2d(a+b)\n= (a+b)(3c+2d)\nFlexibility in grouping is key - the order of terms matters.' },
      ],
    },
    {
      title: 'Grouping with a Leading GCF',
      difficulty: 'Advanced',
      steps: [
        { label: 'Always factor GCF first', content: 'Factor: 4x³ − 8x² + 6x − 12\nStep 1 - GCF of all 4 terms: GCF(4, 8, 6, 12) = 2\n4x³ − 8x² + 6x − 12 = 2(2x³ − 4x² + 3x − 6)' },
        { label: 'Apply grouping to the inner polynomial', content: '2(2x³ − 4x² + 3x − 6)\nGroup: 2[(2x³ − 4x²) + (3x − 6)]\n= 2[2x²(x − 2) + 3(x − 2)]' },
        { label: 'Factor out common binomial', content: '2[2x²(x − 2) + 3(x − 2)]\n= 2[(x − 2)(2x² + 3)]\n= 2(x − 2)(2x² + 3)' },
        { label: 'Verify completely', content: '2(x−2)(2x²+3)\nFirst expand (x−2)(2x²+3) = 2x³+3x−4x²−6\nThen × 2: 4x³−8x²+6x−12 ✓\n\nRule: ALWAYS factor out the GCF first - it makes every subsequent step easier and prevents partially-factored answers.' },
      ],
    },
  ],

  4: [
    {
      title: 'Factoring x² + bx + c - Find Two Numbers',
      difficulty: 'Basic',
      steps: [
        { label: 'The goal: find two numbers', content: 'To factor x² + bx + c into (x + p)(x + q):\nWe need two numbers p and q such that:\n  p × q = c   (product equals the constant)\n  p + q = b   (sum equals the x-coefficient)\n\nFactor: x² + 7x + 12' },
        { label: 'List factor pairs of c = 12', content: 'Factor pairs of 12 (both positive since c > 0 and b > 0):\n  1 × 12 → sum = 13\n  2 × 6 → sum = 8\n  3 × 4 → sum = 7 ✓  ← this pair works!\np = 3, q = 4' },
        { label: 'Write the factored form', content: 'x² + 7x + 12 = (x + 3)(x + 4)\nCheck: product = 3×4 = 12 ✓, sum = 3+4 = 7 ✓' },
        { label: 'Verify by FOIL', content: '(x + 3)(x + 4)\nF: x² | O: 4x | I: 3x | L: 12\n= x² + 7x + 12 ✓' },
      ],
    },
    {
      title: 'Factoring with Negative Constants',
      difficulty: 'Intermediate',
      steps: [
        { label: 'Sign rules for p and q', content: 'For x² + bx + c = (x + p)(x + q):\n  If c > 0 and b > 0: both p, q are positive\n  If c > 0 and b < 0: both p, q are negative\n  If c < 0: one positive, one negative (the larger has the sign of b)\n\nFactor: x² − 2x − 15' },
        { label: 'Find p and q: product −15, sum −2', content: 'c = −15 → one positive, one negative.\nFactor pairs of 15: (1,15), (3,5)\nWith opposite signs:\n  (1, −15) → sum = −14\n  (−1, 15) → sum = 14\n  (3, −5) → sum = −2 ✓\n  (−3, 5) → sum = 2\np = 3, q = −5' },
        { label: 'Write factored form', content: 'x² − 2x − 15 = (x + 3)(x − 5)\nCheck: 3 × (−5) = −15 ✓, 3 + (−5) = −2 ✓' },
        { label: 'Verify by FOIL', content: '(x + 3)(x − 5)\n= x² − 5x + 3x − 15\n= x² − 2x − 15 ✓' },
      ],
    },
    {
      title: 'When the Trinomial is Prime (Cannot Factor)',
      difficulty: 'Advanced',
      steps: [
        { label: 'Try to factor: x² + 3x + 5', content: 'We need p × q = 5 and p + q = 3.\nFactor pairs of 5: (1, 5) only (since 5 is prime)\n  1 + 5 = 6 ≠ 3\n  (−1, −5): sum = −6 ≠ 3\nNo integer pair works. x² + 3x + 5 is PRIME over the integers.' },
        { label: 'Try to factor: x² − 4x + 6', content: 'p × q = 6, p + q = −4, both negative.\nNegative factor pairs of 6: (−1,−6) → sum = −7; (−2,−3) → sum = −5\nNeither gives −4. This trinomial is also PRIME over the integers.' },
        { label: 'Try to factor: x² + 5x − 14', content: 'p × q = −14, p + q = 5. One pos, one neg.\nPairs of 14: (1,14), (2,7)\nWith signs: (−2, 7) → sum = 5 ✓\nx² + 5x − 14 = (x − 2)(x + 7)\nVerify: −2 × 7 = −14 ✓, −2+7=5 ✓. FOIL: x²+7x−2x−14 = x²+5x−14 ✓' },
        { label: 'How to report a prime trinomial', content: 'If no integer pair satisfies both conditions simultaneously, the polynomial is prime over the integers - it cannot be factored using integer coefficients.\nAlways check all factor pairs before declaring prime.\nFor x²+3x+5: listed all pairs of 5 (only one pair), neither worked → confirmed prime.' },
      ],
    },
  ],

  5: [
    {
      title: 'Factoring ax² + bx + c - AC Method',
      difficulty: 'Basic',
      steps: [
        { label: 'The AC method explained', content: 'When a ≠ 1, use the AC method:\n  Step 1: Multiply a × c  (called the "ac product")\n  Step 2: Find two numbers that multiply to ac and add to b\n  Step 3: Rewrite the middle term using those two numbers\n  Step 4: Factor by grouping\n\nFactor: 2x² + 7x + 3' },
        { label: 'Find the magic pair: ac = 6, sum = 7', content: 'a = 2, c = 3 → ac = 6\nFind p, q: p × q = 6 and p + q = 7\nPairs of 6: (1,6) → sum 7 ✓\np = 1, q = 6' },
        { label: 'Rewrite and group', content: 'Replace 7x with 1x + 6x:\n2x² + x + 6x + 3\nGroup: (2x² + x) + (6x + 3)\n= x(2x + 1) + 3(2x + 1)\n= (2x + 1)(x + 3)' },
        { label: 'Verify', content: '(2x + 1)(x + 3)\n= 2x² + 6x + x + 3\n= 2x² + 7x + 3 ✓' },
      ],
    },
    {
      title: 'AC Method with Negative Terms',
      difficulty: 'Intermediate',
      steps: [
        { label: 'Set up: 6x² − 11x − 10', content: 'a = 6, b = −11, c = −10\nac = 6 × (−10) = −60\nFind p, q: p × q = −60 and p + q = −11\nOne positive, one negative (since ac < 0).' },
        { label: 'Find the pair', content: 'Factor pairs of 60: look for those with difference 11:\n  (4, 15): 15−4=11 → with signs: 4 and −15 → sum = −11 ✓\np = 4, q = −15' },
        { label: 'Rewrite and group', content: 'Replace −11x with 4x − 15x:\n6x² + 4x − 15x − 10\nGroup: (6x² + 4x) + (−15x − 10)\n= 2x(3x + 2) + (−5)(3x + 2)\n= (3x + 2)(2x − 5)' },
        { label: 'Verify', content: '(3x + 2)(2x − 5)\n= 6x² − 15x + 4x − 10\n= 6x² − 11x − 10 ✓' },
      ],
    },
    {
      title: 'Trial and Error Method for ax² + bx + c',
      difficulty: 'Advanced',
      steps: [
        { label: 'When trial and error is faster', content: 'For small values of a and c, trial and error can be quicker than AC.\nFactor: 3x² + 10x + 8\nFactor pairs of 3: (3x)(x) only.\nFactor pairs of 8: (1,8), (2,4), (8,1), (4,2)' },
        { label: 'Test combinations systematically', content: 'Try (3x + 1)(x + 8): outer+inner = 24x + x = 25x ✗\nTry (3x + 8)(x + 1): outer+inner = 3x + 8x = 11x ✗\nTry (3x + 2)(x + 4): outer+inner = 12x + 2x = 14x ✗\nTry (3x + 4)(x + 2): outer+inner = 6x + 4x = 10x ✓' },
        { label: 'Write the answer', content: '3x² + 10x + 8 = (3x + 4)(x + 2)' },
        { label: 'Verify', content: '(3x + 4)(x + 2)\n= 3x² + 6x + 4x + 8\n= 3x² + 10x + 8 ✓\n\nChoose between AC and trial-and-error based on the size of a and c. Small values → trial. Large or prime values → AC method is more systematic.' },
      ],
    },
  ],

  6: [
    {
      title: 'Factoring Difference of Squares',
      difficulty: 'Basic',
      steps: [
        { label: 'The pattern', content: 'Difference of Squares: a² − b² = (a + b)(a − b)\nRequirements:\n  1. Exactly TWO terms (binomial)\n  2. A MINUS sign between them\n  3. BOTH terms are perfect squares\n\nFactor: x² − 49' },
        { label: 'Identify a and b', content: 'x² − 49\na² = x² → a = x\nb² = 49 = 7² → b = 7\nBoth terms are perfect squares, minus sign between them → Difference of Squares ✓' },
        { label: 'Apply the formula', content: 'x² − 49 = (x + 7)(x − 7)' },
        { label: 'Verify', content: '(x + 7)(x − 7) = x² − 7x + 7x − 49 = x² − 49 ✓\n\nMore examples:\n4x² − 25 = (2x + 5)(2x − 5)  [a=2x, b=5]\n9a² − 16b² = (3a + 4b)(3a − 4b)  [a=3a, b=4b]' },
      ],
    },
    {
      title: 'Difference of Squares with Coefficient Recognition',
      difficulty: 'Intermediate',
      steps: [
        { label: 'Recognise perfect square terms', content: 'Factor: 25x² − 64\nIs 25x² a perfect square? 25x² = (5x)² ✓\nIs 64 a perfect square? 64 = 8² ✓\nSign: minus ✓ → Difference of Squares' },
        { label: 'Apply the formula', content: '25x² − 64 = (5x)² − 8²\n= (5x + 8)(5x − 8)' },
        { label: 'Verify', content: '(5x + 8)(5x − 8) = 25x² − 40x + 40x − 64 = 25x² − 64 ✓' },
        { label: 'What is NOT a difference of squares', content: 'x² + 49 - sum (not difference) → cannot factor over integers\nx² − 3 - 3 is not a perfect square → cannot use this pattern\nx³ − 8 - not both squares (this is difference of cubes, not in scope)\n2x² − 18 - first pull out GCF: 2(x²−9) = 2(x+3)(x−3) ✓' },
      ],
    },
    {
      title: 'Repeated Difference of Squares',
      difficulty: 'Advanced',
      steps: [
        { label: 'Factor completely: x⁴ − 81', content: 'x⁴ − 81 = (x²)² − 9²\n= (x² + 9)(x² − 9)\nBut wait - can (x² − 9) be factored further?' },
        { label: 'Factor x² − 9 again', content: 'x² − 9 = (x + 3)(x − 3)\nSo: x⁴ − 81 = (x² + 9)(x + 3)(x − 3)\nNote: (x² + 9) is a SUM of squares - it cannot be factored over the integers.' },
        { label: 'Verify the complete factorisation', content: '(x² + 9)(x + 3)(x − 3)\nFirst: (x+3)(x−3) = x² − 9\nThen: (x²+9)(x²−9) = x⁴ − 9x² + 9x² − 81 = x⁴ − 81 ✓\n\nFull factorisation: (x² + 9)(x + 3)(x − 3)' },
        { label: 'Another: 16x⁴ − 1', content: '16x⁴ − 1 = (4x²)² − 1²\n= (4x² + 1)(4x² − 1)\n= (4x² + 1)(2x + 1)(2x − 1)\n\nVerify at x=1: 16−1=15\n(5)(3)(1) = 15 ✓' },
      ],
    },
  ],

  7: [
    {
      title: 'Recognising Perfect Square Trinomials',
      difficulty: 'Basic',
      steps: [
        { label: 'The two patterns', content: 'Perfect Square Trinomials:\n  (a + b)² = a² + 2ab + b²\n  (a − b)² = a² − 2ab + b²\n\nTest for a perfect square trinomial:\n  1. First and last terms must be perfect squares\n  2. Middle term = ±2 × √(first) × √(last)\n\nTest: x² + 10x + 25' },
        { label: 'Apply the three tests', content: 'x² + 10x + 25\nTest 1: x² = (x)² ✓   25 = 5² ✓  (both perfect squares)\nTest 2: 2 × x × 5 = 10x ✓  (middle term matches)\nTest 3: middle term sign is +, so pattern is (a + b)²\n\nFactor: x² + 10x + 25 = (x + 5)²' },
        { label: 'Another: 4x² − 12x + 9', content: 'Test 1: 4x² = (2x)² ✓   9 = 3² ✓\nTest 2: 2 × 2x × 3 = 12x ✓  (magnitude matches)\nTest 3: middle is −12x → pattern is (a − b)²\n\nFactor: 4x² − 12x + 9 = (2x − 3)²' },
        { label: 'Verify both', content: '(x+5)² = x²+10x+25 ✓\n(2x−3)² = 4x²−12x+9 ✓\n\nQuick check rule: take √(first term) and √(last term), double their product - if it equals the middle term\'s absolute value, it is a perfect square trinomial.' },
      ],
    },
    {
      title: 'Distinguishing Perfect Squares from Regular Trinomials',
      difficulty: 'Intermediate',
      steps: [
        { label: 'Is it a perfect square?', content: 'A: x² + 8x + 16\nB: x² + 8x + 15\nC: 9x² − 6x + 1\nD: 9x² − 6x + 2\n\nApply the three tests to each.' },
        { label: 'Test A and B', content: 'A: √(x²)=x, √(16)=4, 2(x)(4)=8x ✓ → (x+4)²\nB: √(x²)=x, √(15)≈3.87 - NOT a perfect square!\n   15 is not a perfect square → B is a regular trinomial\n   B: x²+8x+15 = (x+3)(x+5)  [3×5=15, 3+5=8]' },
        { label: 'Test C and D', content: 'C: √(9x²)=3x, √(1)=1, 2(3x)(1)=6x ✓ → (3x−1)²\n   Sign: middle is −6x → (a−b)²\nD: √(9x²)=3x, √(2)≈1.41 - NOT a perfect square!\n   D: 9x²−6x+2 is prime over the integers.' },
        { label: 'Summary of results', content: 'A: (x+4)²  ← perfect square trinomial\nB: (x+3)(x+5)  ← regular trinomial\nC: (3x−1)²  ← perfect square trinomial\nD: prime (cannot factor over integers)\n\nThe three-test checklist catches all cases quickly.' },
      ],
    },
    {
      title: 'Perfect Squares with Variable Coefficients',
      difficulty: 'Advanced',
      steps: [
        { label: 'Factor: 25x² + 20xy + 4y²', content: 'Test 1: 25x² = (5x)² ✓   4y² = (2y)² ✓\nTest 2: 2(5x)(2y) = 20xy ✓\nTest 3: middle term is +20xy → (a + b)²\n\nFactor: 25x² + 20xy + 4y² = (5x + 2y)²' },
        { label: 'Verify', content: '(5x + 2y)² = (5x)² + 2(5x)(2y) + (2y)²\n= 25x² + 20xy + 4y² ✓' },
        { label: 'Factor: 16a⁴ − 24a²b + 9b²', content: 'Test 1: 16a⁴ = (4a²)² ✓   9b² = (3b)² ✓\nTest 2: 2(4a²)(3b) = 24a²b ✓\nTest 3: middle is −24a²b → (a − b)²\n\nFactor: 16a⁴ − 24a²b + 9b² = (4a² − 3b)²' },
        { label: 'Verify the complex case', content: '(4a² − 3b)² = 16a⁴ − 24a²b + 9b² ✓\n\nAt a=1, b=1: 16−24+9 = 1. (4−3)² = 1 ✓' },
      ],
    },
  ],

  8: [
    {
      title: 'Factoring Completely - Multiple Steps',
      difficulty: 'Basic',
      steps: [
        { label: 'Always start with the GCF', content: 'Factor completely: 2x² − 8\nStep 1 - GCF: GCF(2, 8) = 2\n2x² − 8 = 2(x² − 4)\nStep 2 - Is x² − 4 factorable?\nx² − 4 = x² − 2² → Difference of Squares!' },
        { label: 'Apply the second factoring', content: 'x² − 4 = (x + 2)(x − 2)\n\nComplete factorisation:\n2x² − 8 = 2(x + 2)(x − 2)' },
        { label: 'Verify', content: '2(x+2)(x−2) = 2(x²−4) = 2x²−8 ✓\n\nThis is "factored completely" because:\n  • The GCF (2) is factored out\n  • Each remaining factor is prime (cannot be factored further)\n  • No further factoring techniques apply' },
        { label: 'Another: 3x³ − 12x', content: 'GCF: 3x\n3x³ − 12x = 3x(x² − 4) = 3x(x+2)(x−2)\nVerify at x=2: 3(8)−24=0. 3(2)(4)(0)=0 ✓\nVerify at x=3: 3(27)−36=45. 3(3)(5)(1)=45 ✓' },
      ],
    },
    {
      title: 'Multi-Step: GCF then Trinomial',
      difficulty: 'Intermediate',
      steps: [
        { label: 'Factor completely: 5x³ + 15x² − 50x', content: 'Step 1 - GCF: GCF(5,15,50) = 5; variable GCF = x\nGCF = 5x\n5x³ + 15x² − 50x = 5x(x² + 3x − 10)' },
        { label: 'Factor the trinomial inside', content: 'x² + 3x − 10\nNeed p, q: p×q = −10, p+q = 3\nPairs of 10 with opposite signs:\n  (−2, 5): sum = 3 ✓\nx² + 3x − 10 = (x − 2)(x + 5)' },
        { label: 'Write the complete factorisation', content: '5x³ + 15x² − 50x = 5x(x − 2)(x + 5)' },
        { label: 'Verify at x = 1', content: 'Original: 5+15−50 = −30\nFactored: 5(1)(1−2)(1+5) = 5(−1)(6) = −30 ✓' },
      ],
    },
    {
      title: 'Multi-Step: GCF then Grouping or Advanced Pattern',
      difficulty: 'Advanced',
      steps: [
        { label: 'Factor completely: 4x⁴ − 64', content: 'Step 1 - GCF: 4\n4x⁴ − 64 = 4(x⁴ − 16)' },
        { label: 'Apply difference of squares twice', content: 'x⁴ − 16 = (x²)² − 4² = (x²+4)(x²−4)\nx² − 4 = (x+2)(x−2)\n\nFull: 4(x²+4)(x+2)(x−2)' },
        { label: 'Is (x²+4) factorable?', content: 'x² + 4 is a SUM of squares - it cannot be factored over the integers.\nOnly DIFFERENCE of squares factors: a² − b².\nSo the complete factorisation is: 4(x² + 4)(x + 2)(x − 2)' },
        { label: 'Verify at x = 0 and x = 2', content: 'At x=0: 4(0)−64 = −64\nFactored: 4(4)(2)(−2) = 4·4·(−4) = −64 ✓\nAt x=2: 4(16)−64 = 0\nFactored: 4(8)(4)(0) = 0 ✓' },
      ],
    },
  ],

  9: [
    {
      title: 'Zero Product Property - Solve by Factoring',
      difficulty: 'Basic',
      steps: [
        { label: 'The Zero Product Property', content: 'Zero Product Property:\nIf A × B = 0, then A = 0 OR B = 0 (or both).\n\nThis is the bridge between factoring and solving equations.\nIf (x + 3)(x − 2) = 0, then x + 3 = 0 OR x − 2 = 0.' },
        { label: 'Solve: x² + x − 6 = 0', content: 'Step 1 - Factor the left side:\nx² + x − 6 = (x + 3)(x − 2)\n\nEquation becomes: (x + 3)(x − 2) = 0' },
        { label: 'Apply Zero Product Property', content: 'x + 3 = 0  OR  x − 2 = 0\nx = −3        x = 2\n\nSolution set: x = −3 or x = 2' },
        { label: 'Verify both solutions', content: 'x = −3: (−3)² + (−3) − 6 = 9 − 3 − 6 = 0 ✓\nx = 2: (2)² + (2) − 6 = 4 + 2 − 6 = 0 ✓\nBoth solutions satisfy the original equation.' },
      ],
    },
    {
      title: 'Setting the Equation Equal to Zero First',
      difficulty: 'Intermediate',
      steps: [
        { label: 'Must equal zero before factoring', content: 'Solve: x² − 3x = 10\nCRITICAL: must move all terms to one side first.\nSubtract 10: x² − 3x − 10 = 0\nNOW factor.' },
        { label: 'Factor the left side', content: 'x² − 3x − 10\np × q = −10, p + q = −3\nPairs: (2, −5) → sum = −3 ✓\n\nx² − 3x − 10 = (x + 2)(x − 5)' },
        { label: 'Apply Zero Product Property', content: '(x + 2)(x − 5) = 0\nx + 2 = 0  OR  x − 5 = 0\nx = −2  OR  x = 5' },
        { label: 'Verify in the ORIGINAL equation', content: 'x = −2: (−2)² − 3(−2) = 4 + 6 = 10 ✓\nx = 5: (5)² − 3(5) = 25 − 15 = 10 ✓\n\nAlways verify in the original (not the rearranged) form.' },
      ],
    },
    {
      title: 'Equations with GCF - Extra Solution at Zero',
      difficulty: 'Advanced',
      steps: [
        { label: 'Solve: 3x² + 6x = 0', content: 'Move all terms to one side (already done).\nStep 1 - Factor out GCF: 3x\n3x² + 6x = 3x(x + 2) = 0' },
        { label: 'Apply Zero Product Property', content: '3x = 0  OR  x + 2 = 0\nx = 0   OR  x = −2\n\nCOMMON ERROR: dividing both sides by x loses the solution x = 0!\nNEVER divide by a variable - always factor instead.' },
        { label: 'Solve: 2x² = 8x', content: 'Move all terms to one side:\n2x² − 8x = 0\nFactor GCF (2x):\n2x(x − 4) = 0\n2x = 0 → x = 0\nx − 4 = 0 → x = 4' },
        { label: 'Verify all solutions', content: 'Original: 2x² = 8x\nx=0: 0 = 0 ✓\nx=4: 2(16) = 8(4) → 32 = 32 ✓\n\nThe equation has TWO solutions because the highest degree is 2. Quadratics always have at most 2 real solutions.' },
      ],
    },
  ],

  10: [
    {
      title: 'Geometric Applications - Area Problems',
      difficulty: 'Basic',
      steps: [
        { label: 'Set up from context', content: 'A rectangular garden has area x² + 8x + 15 square metres.\nExpress the dimensions as binomial factors.\nFactor x² + 8x + 15.' },
        { label: 'Factor the area expression', content: 'p × q = 15, p + q = 8\nPairs of 15: (1,15) sum=16; (3,5) sum=8 ✓\n\nx² + 8x + 15 = (x + 3)(x + 5)' },
        { label: 'Interpret the result', content: 'Dimensions of the garden:\n  Length = (x + 5) metres\n  Width = (x + 3) metres\n\nAt x = 4: length = 9m, width = 7m\nArea = 9 × 7 = 63 = 4² + 8(4) + 15 = 16 + 32 + 15 = 63 ✓' },
        { label: 'Find x when area = 63', content: 'Set area = 63:\nx² + 8x + 15 = 63\nx² + 8x − 48 = 0\n(x + 12)(x − 4) = 0\nx = −12 (rejected - negative length) or x = 4\n\nSo x = 4 metres. Length = 9m, Width = 7m.' },
      ],
    },
    {
      title: 'Finding Zeros and x-Intercepts',
      difficulty: 'Intermediate',
      steps: [
        { label: 'Zeros of a polynomial', content: 'The zeros of a polynomial P(x) are the values of x where P(x) = 0.\nGeometrically, these are the x-intercepts of the graph y = P(x).\n\nFind the zeros of P(x) = 2x² − 6x − 8.' },
        { label: 'Factor completely', content: 'Step 1 - GCF: 2\nP(x) = 2(x² − 3x − 4)\nStep 2 - Factor trinomial:\np × q = −4, p + q = −3\n(1, −4): sum = −3 ✓\nP(x) = 2(x + 1)(x − 4)' },
        { label: 'Set each factor equal to zero', content: 'x + 1 = 0 → x = −1\nx − 4 = 0 → x = 4\n\nZeros: x = −1 and x = 4\nThe parabola crosses the x-axis at (−1, 0) and (4, 0).' },
        { label: 'Verify', content: 'P(−1) = 2(1) + 6 − 8 = 0 ✓\nP(4) = 2(16) − 24 − 8 = 32 − 32 = 0 ✓' },
      ],
    },
    {
      title: 'Number Problems and Projectile Applications',
      difficulty: 'Advanced',
      steps: [
        { label: 'Number problem setup', content: 'The product of two consecutive integers is 72. Find the integers.\nLet the integers be n and n + 1.\nn(n + 1) = 72\nn² + n − 72 = 0' },
        { label: 'Factor and solve', content: 'p × q = −72, p + q = 1\nPairs of 72 with difference 1: (8, 9) → 9−8=1 and 9×(−8)=−72\n  Wait: p+q=1, p×q=−72 → (9)(−8): 9+(−8)=1 ✓\n\n(n + 9)(n − 8) = 0\nn = −9 or n = 8' },
        { label: 'Interpret both solutions', content: 'n = 8: integers are 8 and 9. Product = 72 ✓\nn = −9: integers are −9 and −8. Product = (−9)(−8) = 72 ✓\nBoth are valid - there are two pairs of consecutive integers with product 72.' },
        { label: 'Projectile problem', content: 'Height h = −16t² + 48t. When does the object hit the ground?\nSet h = 0:\n−16t² + 48t = 0\n−16t(t − 3) = 0\nt = 0 (launch) or t = 3 seconds (landing)\n\nThe object hits the ground after 3 seconds.' },
      ],
    },
  ],
};

// ─── LESSON PRACTICE ────────────────────────────────────────────────────────
export const LESSON_PRACTICE = {
  1: [
    { question: 'What is the GCF of 12 and 18?', choices: ['6','3','12','36'], answer: 0, explanation: 'Factors of 12: 1,2,3,4,6,12. Factors of 18: 1,2,3,6,9,18. Greatest common: 6.', difficulty: 'Easy' },
    { question: 'Factoring is the reverse of:', choices: ['Multiplying','Adding','Subtracting','Dividing'], answer: 0, explanation: 'Factoring rewrites a polynomial as a product. Multiplying expands a product into a sum. They are inverse operations.', difficulty: 'Easy' },
    { question: 'After factoring, you should always:', choices: ['Multiply back to verify','Divide by the GCF again','Add all terms','Rewrite in standard form'], answer: 0, explanation: 'Expanding the factored form must reproduce the original expression. This verification step is mandatory.', difficulty: 'Easy' },
    { question: 'What is the first step in ANY factoring problem?', choices: ['Look for and factor out the GCF','Apply FOIL','Check for difference of squares','Count the terms'], answer: 0, explanation: 'Always factor out the GCF first - it simplifies every subsequent step and prevents leaving answers incompletely factored.', difficulty: 'Medium' },
    { question: 'Which technique applies to a 4-term polynomial?', choices: ['Factoring by grouping','FOIL method','Difference of squares','Zero product property'], answer: 0, explanation: 'Four-term polynomials are factored by grouping: split into two pairs, factor each, then factor the common binomial.', difficulty: 'Medium' },
    { question: 'What is the GCF of 15x³, 10x², and 25x?', choices: ['5x','5x³','15x','10x²'], answer: 0, explanation: 'GCF of coefficients: GCF(15,10,25)=5. GCF of x-terms: lowest power = x. GCF = 5x.', difficulty: 'Hard' },
  ],
  2: [
    { question: 'Factor out the GCF: 6x + 9', choices: ['3(2x + 3)','6(x + 1.5)','3(2x + 9)','9(x + 1)'], answer: 0, explanation: 'GCF(6,9)=3. 6x÷3=2x, 9÷3=3. Result: 3(2x+3).', difficulty: 'Easy' },
    { question: 'Factor: 4x² − 12x', choices: ['4x(x − 3)','4(x² − 3)','2x(2x − 6)','4x(x − 12)'], answer: 0, explanation: 'GCF=4x. 4x²÷4x=x, −12x÷4x=−3. Result: 4x(x−3).', difficulty: 'Easy' },
    { question: 'Factor: 15a²b + 10ab²', choices: ['5ab(3a + 2b)','5a(3a + 2b)','10ab(a + b)','5ab(3 + 2b)'], answer: 0, explanation: 'GCF of coefficients=5, GCF of variables=ab. Result: 5ab(3a+2b).', difficulty: 'Medium' },
    { question: 'Factor: 7x³ + 14x² − 21x', choices: ['7x(x² + 2x − 3)','7(x³ + 2x − 3)','7x²(x + 2)','x(7x² + 14x − 21)'], answer: 0, explanation: 'GCF=7x. Divide each term: x², 2x, −3. Result: 7x(x²+2x−3).', difficulty: 'Medium' },
    { question: 'When a term equals the GCF, dividing it leaves:', choices: ['1','0','The term itself','The GCF'], answer: 0, explanation: 'Any nonzero expression divided by itself equals 1. This 1 must appear inside the parentheses - never omit it.', difficulty: 'Medium' },
    { question: 'Factor completely: 12x⁴ − 8x³ + 4x²', choices: ['4x²(3x² − 2x + 1)','4x(3x³ − 2x² + x)','4(3x⁴ − 2x³ + x²)','4x²(3x² − 2 + 1)'], answer: 0, explanation: 'GCF=4x². Dividing: 3x², −2x, 1. Result: 4x²(3x²−2x+1).', difficulty: 'Hard' },
  ],
  3: [
    { question: 'Factor by grouping: x²(x + 3) + 4(x + 3)', choices: ['(x + 3)(x² + 4)','(x² + 4)(x + 3)²','(x + 3)²(x²)','x²(x + 3 + 4)'], answer: 0, explanation: 'The common factor is (x+3). Factor it out: (x+3)(x²+4).', difficulty: 'Easy' },
    { question: 'Factor: x³ + x² + 2x + 2', choices: ['(x + 1)(x² + 2)','(x² + 1)(x + 2)','(x + 2)(x² + 1)','x(x² + 2) + 2'], answer: 0, explanation: 'Group: x²(x+1)+2(x+1) = (x+1)(x²+2).', difficulty: 'Medium' },
    { question: 'Factor: 3x³ − 6x² + x − 2', choices: ['(x − 2)(3x² + 1)','(3x² − 1)(x + 2)','(x + 2)(3x² − 1)','3x²(x − 2) + 1'], answer: 0, explanation: 'Group: 3x²(x−2)+1(x−2) = (x−2)(3x²+1).', difficulty: 'Medium' },
    { question: 'For grouping to work, both groups must produce:', choices: ['The same binomial factor','The same coefficient','A difference of squares','A perfect square'], answer: 0, explanation: 'After factoring the GCF from each pair, both results must share an identical binomial factor that can then be factored out.', difficulty: 'Medium' },
    { question: 'Factor: 2x³ + 3x² + 4x + 6', choices: ['(x² + 2)(2x + 3)','(2x + 3)(x² + 2)','(2x²+ 3)(x + 2)','2(x³ + 2x) + 3(x² + 2)'], answer: 0, explanation: 'Group: x²(2x+3)+2(2x+3) = (2x+3)(x²+2).', difficulty: 'Hard' },
    { question: 'Factor: 6x³ − 4x² − 9x + 6 (GCF first, then group)', choices: ['(3x − 2)(2x² − 3)','(2x − 3)(3x² − 2)','(6x − 4)(x² − 1.5)','2(3x³ − 2x² − 4x + 3)'], answer: 0, explanation: 'Group: 2x²(3x−2)−3(3x−2) = (3x−2)(2x²−3).', difficulty: 'Hard' },
  ],
  4: [
    { question: 'Factor: x² + 6x + 8', choices: ['(x + 2)(x + 4)','(x + 3)(x + 3)','(x + 1)(x + 8)','(x + 8)(x − 2)'], answer: 0, explanation: 'Need p×q=8, p+q=6. Pairs: 2×4=8, 2+4=6 ✓. Result: (x+2)(x+4).', difficulty: 'Easy' },
    { question: 'Factor: x² − 8x + 15', choices: ['(x − 3)(x − 5)','(x + 3)(x − 5)','(x − 3)(x + 5)','(x − 1)(x − 15)'], answer: 0, explanation: 'p×q=15, p+q=−8, both negative. −3×−5=15, −3+(−5)=−8 ✓.', difficulty: 'Easy' },
    { question: 'Factor: x² + x − 12', choices: ['(x + 4)(x − 3)','(x − 4)(x + 3)','(x + 6)(x − 2)','(x − 12)(x + 1)'], answer: 0, explanation: 'p×q=−12, p+q=1. Try (4,−3): 4×−3=−12, 4+(−3)=1 ✓.', difficulty: 'Medium' },
    { question: 'Factor: x² − 9x + 20', choices: ['(x − 4)(x − 5)','(x + 4)(x − 5)','(x − 4)(x + 5)','(x − 2)(x − 10)'], answer: 0, explanation: 'p×q=20, p+q=−9, both negative. −4×−5=20, −4+(−5)=−9 ✓.', difficulty: 'Medium' },
    { question: 'Which pair has product 18 and sum −9?', choices: ['−3 and −6','3 and 6','−2 and −9','2 and 9'], answer: 0, explanation: '−3×−6=18 and −3+(−6)=−9 ✓. This gives (x−3)(x−6).', difficulty: 'Medium' },
    { question: 'Is x² + 4x + 7 factorable over the integers?', choices: ['No - no integer pair has product 7 and sum 4','Yes - (x+1)(x+7)','Yes - (x+2)(x+2)','Yes - (x+3)(x+4) with remainder'], answer: 0, explanation: 'Pairs of 7: only (1,7). Sum=8≠4 and (−1,−7): sum=−8≠4. Cannot factor - it is prime over integers.', difficulty: 'Hard' },
  ],
  5: [
    { question: 'Factor: 2x² + 5x + 3', choices: ['(2x + 3)(x + 1)','(2x + 1)(x + 3)','(x + 3)(2x − 1)','(2x + 3)(x − 1)'], answer: 0, explanation: 'ac=6. Need product 6, sum 5: (2,3). Rewrite: 2x²+2x+3x+3=2x(x+1)+3(x+1)=(2x+3)(x+1).', difficulty: 'Medium' },
    { question: 'Factor: 3x² + 7x + 2', choices: ['(3x + 1)(x + 2)','(3x + 2)(x + 1)','(x + 2)(3x − 1)','(3x − 1)(x + 2)'], answer: 0, explanation: 'ac=6, need sum 7: (1,6). Rewrite: 3x²+x+6x+2=x(3x+1)+2(3x+1)=(3x+1)(x+2).', difficulty: 'Medium' },
    { question: 'Factor: 4x² − 4x − 3', choices: ['(2x − 3)(2x + 1)','(2x + 3)(2x − 1)','(4x − 3)(x + 1)','(4x + 1)(x − 3)'], answer: 0, explanation: 'ac=−12, need sum −4: (−6,2) → 2x²+2x−6x−3? Let me recalculate: 4x²+2x−6x−3=2x(2x+1)−3(2x+1)=(2x+1)(2x−3). Recheck with (2x−3)(2x+1)=4x²+2x−6x−3=4x²−4x−3 ✓.', difficulty: 'Hard' },
    { question: 'In the AC method, what does "AC" stand for?', choices: ['The product of the leading coefficient and constant term','The sum a+c','The average of a and c','The coefficients in order'], answer: 0, explanation: 'AC = the product of a (leading coefficient) × c (constant term). You find two numbers that multiply to AC and add to b.', difficulty: 'Easy' },
    { question: 'Factor: 6x² − x − 2', choices: ['(2x + 1)(3x − 2)','(3x + 1)(2x − 2)','(6x − 2)(x + 1)','(2x − 1)(3x + 2)'], answer: 0, explanation: 'ac=−12, sum=−1: (−4,3) → 6x²+3x−4x−2=3x(2x+1)−2(2x+1)=(2x+1)(3x−2).', difficulty: 'Hard' },
    { question: 'Factor: 5x² + 13x − 6', choices: ['(5x − 2)(x + 3)','(5x + 2)(x − 3)','(x + 3)(5x + 2)','(5x − 3)(x + 2)'], answer: 0, explanation: 'ac=−30, sum=13: (−2,15)? 15+(−2)=13 and 15×(−2)=−30 ✓. Rewrite: 5x²+15x−2x−6=5x(x+3)−2(x+3)=(5x−2)(x+3).', difficulty: 'Hard' },
  ],
  6: [
    { question: 'Factor: x² − 36', choices: ['(x + 6)(x − 6)','(x − 6)²','(x + 6)²','(x − 3)(x + 12)'], answer: 0, explanation: 'x²−36=x²−6²=(x+6)(x−6). Difference of squares.', difficulty: 'Easy' },
    { question: 'Factor: 4x² − 25', choices: ['(2x + 5)(2x − 5)','(4x + 5)(x − 5)','(2x − 5)²','(2x + 25)(2x − 1)'], answer: 0, explanation: '(2x)²−5²=(2x+5)(2x−5).', difficulty: 'Easy' },
    { question: 'Which of these is a difference of squares?', choices: ['9x² − 16','9x² + 16','x² − 8','3x² − 4'], answer: 0, explanation: '9x²=(3x)² and 16=4² and there is a minus sign → (3x+4)(3x−4). The others: 9x²+16 is sum (unfactorable), x²−8 (8 not perfect square), 3 not perfect square.', difficulty: 'Medium' },
    { question: 'Factor: 49a² − 64b²', choices: ['(7a + 8b)(7a − 8b)','(7a − 8b)²','(49a + 8b)(a − 8b)','(7a + 8)(7a − 8)b'], answer: 0, explanation: '(7a)²−(8b)²=(7a+8b)(7a−8b).', difficulty: 'Medium' },
    { question: 'Factor completely: 3x² − 75', choices: ['3(x + 5)(x − 5)','3(x² − 25)','(3x + 5)(x − 5)','3(x + 5)²'], answer: 0, explanation: 'GCF=3: 3(x²−25). Then x²−25=(x+5)(x−5). Complete: 3(x+5)(x−5).', difficulty: 'Hard' },
    { question: 'Factor completely: x⁴ − 16', choices: ['(x² + 4)(x + 2)(x − 2)','(x² − 4)(x² + 4)','(x + 2)²(x − 2)²','(x⁴ − 4)(x + 2)'], answer: 0, explanation: 'x⁴−16=(x²+4)(x²−4)=(x²+4)(x+2)(x−2). Cannot factor (x²+4) over integers.', difficulty: 'Hard' },
  ],
  7: [
    { question: 'Factor: x² + 14x + 49', choices: ['(x + 7)²','(x + 7)(x − 7)','(x + 14)(x + 1)','(x + 49)(x + 1)'], answer: 0, explanation: '√(x²)=x, √49=7, 2(x)(7)=14x ✓. Perfect square: (x+7)².', difficulty: 'Easy' },
    { question: 'Factor: x² − 16x + 64', choices: ['(x − 8)²','(x + 8)²','(x − 8)(x + 8)','(x − 4)²'], answer: 0, explanation: '√(x²)=x, √64=8, 2(x)(8)=16x ✓ and middle is −16x → (x−8)².', difficulty: 'Easy' },
    { question: 'Factor: 9x² + 12x + 4', choices: ['(3x + 2)²','(3x − 2)²','(3x + 4)(3x + 1)','(9x + 2)(x + 2)'], answer: 0, explanation: '√(9x²)=3x, √4=2, 2(3x)(2)=12x ✓. (3x+2)².', difficulty: 'Medium' },
    { question: 'What is the last term always equal to in a perfect square trinomial?', choices: ['b² (the square of half the middle coefficient divided by 2a)','2ab','a²','The middle coefficient squared'], answer: 0, explanation: 'In a²±2ab+b², the last term is b². It is always POSITIVE regardless of the sign of the middle term.', difficulty: 'Medium' },
    { question: 'Is 4x² − 12x + 9 a perfect square trinomial?', choices: ['Yes: (2x − 3)²','No - middle term sign is wrong','No - last term is not a perfect square','Yes: (4x − 3)²'], answer: 0, explanation: '√(4x²)=2x, √9=3, 2(2x)(3)=12x ✓. Middle is −12x → (2x−3)². Last term 9=3² ✓.', difficulty: 'Hard' },
    { question: 'Factor: 16x² + 40x + 25', choices: ['(4x + 5)²','(4x − 5)²','(4x + 5)(4x − 5)','(8x + 5)(2x + 5)'], answer: 0, explanation: '√16x²=4x, √25=5, 2(4x)(5)=40x ✓. Middle is +40x → (4x+5)².', difficulty: 'Hard' },
  ],
  8: [
    { question: 'Factor completely: 3x² − 27', choices: ['3(x + 3)(x − 3)','3(x² − 9)','(3x + 9)(x − 3)','3(x − 3)²'], answer: 0, explanation: 'GCF=3: 3(x²−9). Then x²−9=(x+3)(x−3). Complete: 3(x+3)(x−3).', difficulty: 'Easy' },
    { question: 'Factor completely: 2x³ − 8x', choices: ['2x(x + 2)(x − 2)','2x(x² − 4)','2(x³ − 4x)','2x(x² − 8)'], answer: 0, explanation: 'GCF=2x: 2x(x²−4). Then x²−4=(x+2)(x−2). Complete: 2x(x+2)(x−2).', difficulty: 'Medium' },
    { question: 'Factor completely: 5x³ − 20x² − 60x', choices: ['5x(x − 6)(x + 2)','5x(x + 6)(x − 2)','5(x³ − 4x² − 12x)','5x²(x − 4)−60x'], answer: 0, explanation: 'GCF=5x: 5x(x²−4x−12). Factor x²−4x−12: (−6)(2)=−12, −6+2=−4 ✓. 5x(x−6)(x+2).', difficulty: 'Hard' },
    { question: 'When is a polynomial "factored completely"?', choices: ['When no factor can be factored further and the GCF has been removed','When it has only two factors','When all factors are binomials','When the leading coefficient is 1'], answer: 0, explanation: 'A polynomial is fully factored when: (1) GCF is removed, (2) each remaining factor is prime (cannot be factored further over the integers).', difficulty: 'Medium' },
    { question: 'Factor completely: 4x⁴ − 100x²', choices: ['4x²(x + 5)(x − 5)','4x²(x² − 25)','4(x⁴ − 25x²)','4x(x + 5)(x − 5)'], answer: 0, explanation: 'GCF=4x²: 4x²(x²−25). Then x²−25=(x+5)(x−5). Complete: 4x²(x+5)(x−5).', difficulty: 'Hard' },
    { question: 'Factor completely: 2x² + 8x + 8', choices: ['2(x + 2)²','2(x² + 4x + 4)','(2x + 4)²','2(x + 2)(x + 4)'], answer: 0, explanation: 'GCF=2: 2(x²+4x+4). Then x²+4x+4=(x+2)². Complete: 2(x+2)².', difficulty: 'Hard' },
  ],
  9: [
    { question: 'Solve: (x + 3)(x − 5) = 0', choices: ['x = −3 or x = 5','x = 3 or x = −5','x = 3 or x = 5','x = −3 or x = −5'], answer: 0, explanation: 'Zero product property: x+3=0 → x=−3; x−5=0 → x=5.', difficulty: 'Easy' },
    { question: 'Solve: x² − 7x + 12 = 0', choices: ['x = 3 or x = 4','x = −3 or x = −4','x = 3 or x = −4','x = −3 or x = 4'], answer: 0, explanation: 'Factor: (x−3)(x−4)=0. x=3 or x=4.', difficulty: 'Medium' },
    { question: 'What must you do BEFORE factoring to solve a quadratic?', choices: ['Set one side equal to zero','Move all terms to the right','Multiply both sides by the leading coefficient','Divide by x'], answer: 0, explanation: 'The zero product property only applies when the product equals ZERO. Move all terms to one side first.', difficulty: 'Easy' },
    { question: 'Solve: x² + 5x = 0', choices: ['x = 0 or x = −5','x = −5 only','x = 5 or x = 0','x = 0 only'], answer: 0, explanation: 'Factor: x(x+5)=0. x=0 or x+5=0 → x=−5. NEVER divide by x - you\'d lose x=0.', difficulty: 'Medium' },
    { question: 'Solve: 2x² − x − 3 = 0', choices: ['x = 3/2 or x = −1','x = −3/2 or x = 1','x = 3 or x = −1','x = 1 or x = 3/2'], answer: 0, explanation: 'Factor: (2x−3)(x+1)=0. 2x−3=0 → x=3/2; x+1=0 → x=−1.', difficulty: 'Hard' },
    { question: 'How many real solutions can a quadratic equation have at most?', choices: ['2','1','3','4'], answer: 0, explanation: 'A quadratic (degree 2) has at most 2 real solutions. It may have 0, 1, or 2 depending on the discriminant.', difficulty: 'Medium' },
  ],
  10: [
    { question: 'A rectangle has area x² + 10x + 24. One dimension is (x + 4). The other is:', choices: ['x + 6','x + 8','x + 3','x + 24'], answer: 0, explanation: 'Factor x²+10x+24=(x+4)(x+6). Since one dimension is (x+4), the other is (x+6).', difficulty: 'Medium' },
    { question: 'Find the zeros of P(x) = x² − 3x − 10.', choices: ['x = 5 or x = −2','x = −5 or x = 2','x = 5 or x = 2','x = 10 or x = −1'], answer: 0, explanation: 'Factor: (x−5)(x+2)=0. x=5 or x=−2.', difficulty: 'Medium' },
    { question: 'The product of two consecutive integers is 56. The positive integers are:', choices: ['7 and 8','6 and 8','7 and 9','4 and 14'], answer: 0, explanation: 'n(n+1)=56 → n²+n−56=0 → (n+8)(n−7)=0. n=7 (positive). Integers: 7 and 8.', difficulty: 'Hard' },
    { question: 'A projectile height is h = −16t² + 64t. When (t > 0) does it hit the ground?', choices: ['t = 4 seconds','t = 2 seconds','t = 8 seconds','t = 64 seconds'], answer: 0, explanation: '0=−16t(t−4). t=0 (launch) or t=4 (landing).', difficulty: 'Hard' },
    { question: 'The x-intercepts of a parabola are the same as the ___ of its polynomial.', choices: ['Zeros (roots)','Leading coefficient','Degree','Constant term'], answer: 0, explanation: 'The x-intercepts occur where y=0. Setting the polynomial equal to zero and solving gives the zeros, which are the x-intercepts.', difficulty: 'Easy' },
    { question: 'Solve: A square has area x² + 6x + 9. If the area is 25, find x.', choices: ['x = 2','x = 5','x = 4','x = 3'], answer: 0, explanation: 'x²+6x+9=25 → (x+3)²=25 → x+3=±5 → x=2 or x=−8. Since x must give positive side: x=2 (side=5, area=25 ✓).', difficulty: 'Hard' },
  ],
};

// ─── LESSON QUIZZES ─────────────────────────────────────────────────────────
export const LESSON_QUIZZES = {
  1: [
    { question: 'Factoring is the reverse of:', choices: ['Multiplying','Dividing','Adding','Squaring'], answer: 0, xp: 15 },
    { question: 'GCF(20, 30) =', choices: ['10','5','20','30'], answer: 0, xp: 15 },
    { question: 'The first step in any factoring problem is:', choices: ['Factor out the GCF','Check for difference of squares','Apply FOIL','Count the terms'], answer: 0, xp: 15 },
    { question: 'After factoring, you verify by:', choices: ['Multiplying the factors back together','Dividing by the GCF','Adding all terms','Substituting x=0 only'], answer: 0, xp: 15 },
    { question: 'A 4-term polynomial is best factored by:', choices: ['Grouping','FOIL','Difference of squares','GCF only'], answer: 0, xp: 20 },
  ],
  2: [
    { question: 'Factor: 8x + 12', choices: ['4(2x + 3)','8(x + 1.5)','2(4x + 6)','4(2x + 12)'], answer: 0, xp: 15 },
    { question: 'Factor: 6x³ − 9x²', choices: ['3x²(2x − 3)','3x(2x² − 3x)','6x²(x − 1.5)','3(2x³ − 3x²)'], answer: 0, xp: 15 },
    { question: 'GCF of 12x³, 18x², 6x is:', choices: ['6x','6x³','12x','3x²'], answer: 0, xp: 15 },
    { question: 'Factor: 10a²b − 15ab²', choices: ['5ab(2a − 3b)','5a(2ab − 3b²)','5b(2a² − 3ab)','10ab(a − 1.5b)'], answer: 0, xp: 15 },
    { question: 'When a term equals the GCF, dividing leaves:', choices: ['1','0','The term','Nothing'], answer: 0, xp: 20 },
  ],
  3: [
    { question: 'Factor by grouping: x²(x−1) + 5(x−1)', choices: ['(x−1)(x²+5)','(x+1)(x²+5)','(x−1)²(x+5)','x²(x−1+5)'], answer: 0, xp: 15 },
    { question: 'Factor: x³ + 2x² + 5x + 10', choices: ['(x²+5)(x+2)','(x+2)(x+5)','(x+5)(x²+2)','x(x²+2)+5(x+2)'], answer: 0, xp: 15 },
    { question: 'For grouping to succeed, both pairs must yield:', choices: ['The same common binomial','The same coefficient','A perfect square','A prime factor'], answer: 0, xp: 15 },
    { question: 'Factor: 6x² + 9x − 4x − 6', choices: ['(2x+3)(3x−2)','(3x+2)(2x−3)','(6x−4)(x+1.5)','(2x−3)(3x+2)'], answer: 0, xp: 15 },
    { question: 'GCF must be factored out BEFORE grouping because:', choices: ['It simplifies the grouping and prevents missed factors','It makes all coefficients equal','It changes the degree','It eliminates one pair of terms'], answer: 0, xp: 20 },
  ],
  4: [
    { question: 'To factor x²+bx+c, find two numbers with product ___ and sum ___:', choices: ['c and b','b and c','a and c','b and a'], answer: 0, xp: 15 },
    { question: 'Factor: x² + 9x + 18', choices: ['(x+3)(x+6)','(x+9)(x+2)','(x+1)(x+18)','(x+4)(x+5)'], answer: 0, xp: 15 },
    { question: 'Factor: x² − 5x − 14', choices: ['(x+2)(x−7)','(x−2)(x+7)','(x+7)(x−2)','(x−14)(x+1)'], answer: 0, xp: 15 },
    { question: 'If c > 0 and b < 0, both factors are:', choices: ['Negative','Positive','One of each','Zero'], answer: 0, xp: 15 },
    { question: 'Factor: x² − x − 30', choices: ['(x+5)(x−6)','(x−5)(x+6)','(x+6)(x−5)','(x−10)(x+3)'], answer: 0, xp: 20 },
  ],
  5: [
    { question: 'In the AC method for ax²+bx+c, what is the AC product used for?', choices: ['Finding two numbers that split the middle term','Finding the GCF of a and c','Dividing both sides of the equation','Checking the discriminant'], answer: 0, xp: 15 },
    { question: 'Factor: 2x² + 9x + 4', choices: ['(2x+1)(x+4)','(2x+4)(x+1)','(x+4)(2x+2)','(2x+9)(x+4)'], answer: 0, xp: 15 },
    { question: 'Factor: 3x² − 5x − 2', choices: ['(3x+1)(x−2)','(3x−1)(x+2)','(3x−2)(x+1)','(x−2)(3x+2)'], answer: 0, xp: 15 },
    { question: 'For 6x²+11x+3, the AC product is:', choices: ['18','9','11','6'], answer: 0, xp: 15 },
    { question: 'Factor: 4x² + 4x − 3', choices: ['(2x+3)(2x−1)','(4x−1)(x+3)','(2x−3)(2x+1)','(4x+3)(x−1)'], answer: 0, xp: 20 },
  ],
  6: [
    { question: 'The difference of squares formula is:', choices: ['a²−b²=(a+b)(a−b)','a²+b²=(a+b)²','a²−b²=(a−b)²','a²−b²=(a+b)²'], answer: 0, xp: 15 },
    { question: 'Factor: x² − 100', choices: ['(x+10)(x−10)','(x−10)²','(x+100)(x−1)','(x+10)²'], answer: 0, xp: 15 },
    { question: 'Factor: 36x² − 1', choices: ['(6x+1)(6x−1)','(6x−1)²','(36x+1)(x−1)','(6x+1)²'], answer: 0, xp: 15 },
    { question: 'Which is NOT factorable as difference of squares?', choices: ['x² + 9','x² − 9','4x² − 9','25 − x²'], answer: 0, xp: 15 },
    { question: 'Factor completely: 5x² − 45', choices: ['5(x+3)(x−3)','5(x²−9)','(5x+9)(x−5)','5(x−3)²'], answer: 0, xp: 20 },
  ],
  7: [
    { question: 'The formula (a+b)² equals:', choices: ['a²+2ab+b²','a²+b²','a²−2ab+b²','a²+ab+b²'], answer: 0, xp: 15 },
    { question: 'Factor: x² + 18x + 81', choices: ['(x+9)²','(x−9)²','(x+9)(x−9)','(x+81)(x+1)'], answer: 0, xp: 15 },
    { question: 'Factor: 4x² − 28x + 49', choices: ['(2x−7)²','(2x+7)²','(2x−7)(2x+7)','(4x−7)(x−7)'], answer: 0, xp: 15 },
    { question: 'The last term of every perfect square trinomial is always:', choices: ['Positive','Negative','Zero','Equal to the middle term'], answer: 0, xp: 15 },
    { question: 'Factor: 9x² + 24x + 16', choices: ['(3x+4)²','(3x−4)²','(9x+4)(x+4)','(3x+4)(3x−4)'], answer: 0, xp: 20 },
  ],
  8: [
    { question: 'Factor completely: 4x² − 36', choices: ['4(x+3)(x−3)','4(x²−9)','(2x+6)(2x−6)','4(x−3)²'], answer: 0, xp: 15 },
    { question: 'Factor completely: x³ − x', choices: ['x(x+1)(x−1)','x(x²−1)','x(x−1)²','(x²+x)(x−1)'], answer: 0, xp: 15 },
    { question: '"Factored completely" means:', choices: ['GCF removed AND no factor can be factored further','Having exactly 2 binomial factors','All coefficients are 1','Having a monomial factor'], answer: 0, xp: 15 },
    { question: 'Factor completely: 3x² + 18x + 27', choices: ['3(x+3)²','3(x²+6x+9)','(3x+9)²','3x(x+6)+27'], answer: 0, xp: 15 },
    { question: 'Factor completely: 2x⁴ − 32', choices: ['2(x²+4)(x+2)(x−2)','2(x⁴−16)','2(x+2)²(x−2)²','2(x²−4)²'], answer: 0, xp: 20 },
  ],
  9: [
    { question: 'The Zero Product Property states: if AB=0 then:', choices: ['A=0 or B=0','A=0 and B=0','A=B','A+B=0'], answer: 0, xp: 15 },
    { question: 'Solve: (x−4)(x+1) = 0', choices: ['x=4 or x=−1','x=−4 or x=1','x=4 or x=1','x=−4 or x=−1'], answer: 0, xp: 15 },
    { question: 'Solve: x² − 5x + 6 = 0', choices: ['x=2 or x=3','x=−2 or x=−3','x=2 or x=−3','x=1 or x=6'], answer: 0, xp: 15 },
    { question: 'Before applying the zero product property, the equation must:', choices: ['Equal zero','Equal the GCF','Be in standard form only','Have the variable on the left'], answer: 0, xp: 15 },
    { question: 'Solve: 3x² = 12x', choices: ['x=0 or x=4','x=4 only','x=0 only','x=2 or x=6'], answer: 0, xp: 20 },
  ],
  10: [
    { question: 'The x-intercepts of a parabola correspond to the ___ of the polynomial.', choices: ['Zeros (roots)','Leading coefficient','Degree','Y-intercept'], answer: 0, xp: 15 },
    { question: 'A rectangular area is x²+7x+10. Factored dimensions are:', choices: ['(x+2) and (x+5)','(x+1) and (x+10)','(x+7) and (x+1)','(x+2) and (x+3)'], answer: 0, xp: 15 },
    { question: 'Two consecutive integers have product 42. The positive pair is:', choices: ['6 and 7','5 and 8','4 and 9','3 and 14'], answer: 0, xp: 15 },
    { question: 'h = −16t² + 32t. When does the object land (t > 0)?', choices: ['t=2 seconds','t=4 seconds','t=1 second','t=32 seconds'], answer: 0, xp: 15 },
    { question: 'Which correctly uses factoring to solve x² = 9?', choices: ['x²−9=0 → (x+3)(x−3)=0 → x=±3','x=√9=3','x²=9 → x=3 only','x²−9=0 → x=9'], answer: 0, xp: 20 },
  ],
};

// ─── FINAL QUIZ QUESTIONS ───────────────────────────────────────────────────
export const QUIZ_QUESTIONS = [
  { question: 'GCF(18, 24, 30) =', choices: ['6','3','18','12'], answer: 0, xp: 10 },
  { question: 'Factor: 9x² − 15x', choices: ['3x(3x − 5)','3(3x² − 5x)','9x(x − 5/3)','3x²(3 − 5/x)'], answer: 0, xp: 10 },
  { question: 'Factor by grouping: x³ + 3x² + 4x + 12', choices: ['(x²+4)(x+3)','(x+3)(x+4)','(x+12)(x²+1)','(x³+4)(x+3)'], answer: 0, xp: 10 },
  { question: 'Factor: x² + 11x + 30', choices: ['(x+5)(x+6)','(x+3)(x+10)','(x+2)(x+15)','(x+6)(x+5)'], answer: 0, xp: 10 },
  { question: 'Factor: x² − 7x + 10', choices: ['(x−2)(x−5)','(x+2)(x−5)','(x−2)(x+5)','(x−1)(x−10)'], answer: 0, xp: 10 },
  { question: 'Factor: x² + 2x − 24', choices: ['(x+6)(x−4)','(x−6)(x+4)','(x+8)(x−3)','(x+4)(x−6)'], answer: 0, xp: 10 },
  { question: 'Factor: 2x² + 11x + 5', choices: ['(2x+1)(x+5)','(2x+5)(x+1)','(x+5)(2x−1)','(2x+11)(x+5)'], answer: 0, xp: 10 },
  { question: 'Factor: 3x² − 10x + 8', choices: ['(3x−4)(x−2)','(x−4)(3x−2)','(3x−2)(x−4)','(3x+4)(x−2)'], answer: 0, xp: 10 },
  { question: 'Factor: x² − 64', choices: ['(x+8)(x−8)','(x−8)²','(x+64)(x−1)','(x+8)²'], answer: 0, xp: 10 },
  { question: 'Factor: 9x² − 25', choices: ['(3x+5)(3x−5)','(3x−5)²','(9x+5)(x−5)','(3x+5)²'], answer: 0, xp: 10 },
  { question: 'Factor: x² + 12x + 36', choices: ['(x+6)²','(x−6)²','(x+6)(x−6)','(x+4)(x+9)'], answer: 0, xp: 10 },
  { question: 'Factor: 4x² − 20x + 25', choices: ['(2x−5)²','(2x+5)²','(2x−5)(2x+5)','(4x−5)(x−5)'], answer: 0, xp: 10 },
  { question: 'Factor completely: 2x³ + 4x² − 30x', choices: ['2x(x+5)(x−3)','2x(x−5)(x+3)','2(x³+2x²−15x)','2x²(x+5)−30x'], answer: 0, xp: 10 },
  { question: 'Factor completely: 3x⁴ − 48', choices: ['3(x²+4)(x+2)(x−2)','3(x⁴−16)','3(x²−4)²','3x²(x+4)(x−4)'], answer: 0, xp: 10 },
  { question: 'Solve: x² + 3x − 18 = 0', choices: ['x=3 or x=−6','x=−3 or x=6','x=3 or x=6','x=−3 or x=−6'], answer: 0, xp: 10 },
  { question: 'Solve: 2x² − 8 = 0', choices: ['x=2 or x=−2','x=4 only','x=2 only','x=√4'], answer: 0, xp: 10 },
  { question: 'Solve: x² = 5x', choices: ['x=0 or x=5','x=5 only','x=0 only','x=√5'], answer: 0, xp: 10 },
  { question: 'Area = x²+9x+20. One dimension is (x+4). The other is:', choices: ['x+5','x+6','x+20','x+9'], answer: 0, xp: 10 },
  { question: 'The zeros of P(x) = x² − 2x − 8 are:', choices: ['x=4 or x=−2','x=−4 or x=2','x=4 or x=2','x=8 or x=−1'], answer: 0, xp: 10 },
  { question: 'Factor completely: 6x² + 3x − 9', choices: ['3(2x+3)(x−1)','3(x+3)(2x−3)','3(2x−3)(x+3)','(6x+9)(x−1)'], answer: 0, xp: 10 },
];
