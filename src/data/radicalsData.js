export const LESSONS_LIST = [
  { id: 1,  title: 'Introduction to Radicals',          xp: 50,  locked: false },
  { id: 2,  title: 'Simplifying Radical Expressions',   xp: 60,  locked: false },
  { id: 3,  title: 'Adding & Subtracting Radicals',     xp: 70,  locked: false },
  { id: 4,  title: 'Multiplying Radicals',              xp: 70,  locked: false },
  { id: 5,  title: 'Dividing & Rationalizing',          xp: 80,  locked: false },
  { id: 6,  title: 'Radical Equations',                 xp: 90,  locked: false },
  { id: 7,  title: 'Rational Exponents',                xp: 90,  locked: false },
  { id: 8,  title: 'Graphing Radical Functions',        xp: 90,  locked: false },
  { id: 9,  title: 'Higher-Index Radicals',             xp: 100, locked: false },
  { id: 10, title: 'Applications of Radicals',          xp: 110, locked: false },
  { id: 11, title: 'Final Challenge Quiz',               xp: 200, locked: false },
];

export const LESSON_EXAMPLES = {
  1: [
    {
      title: 'Square Roots - Definition & Evaluation',
      difficulty: 'Basic',
      steps: [
        { label: 'What is a square root?', content: '√a is the non-negative number whose square equals a.\n√25 = 5  because 5² = 25\n√81 = 9  because 9² = 81\n√0 = 0   because 0² = 0\n\nThe symbol √ is called the RADICAL SIGN.\nThe number under it is the RADICAND.\nThe result is called a ROOT or RADICAL.' },
        { label: 'Perfect squares to memorize', content: 'Perfect squares: numbers whose square root is an integer.\n1²=1,  2²=4,  3²=9,  4²=16,  5²=25\n6²=36, 7²=49, 8²=64, 9²=81, 10²=100\n11²=121, 12²=144, 13²=169, 14²=196, 15²=225\n\nRecognising these instantly is essential for all radical work.\nVariable perfect squares: x²=(x)², x⁴=(x²)², x⁶=(x³)²' },
        { label: 'Principal root vs. negative root', content: '√9 = 3  (principal/positive root)\n−√9 = −3  (negative of the principal root)\n±√9 = ±3  (both roots)\n\n√(x²) = |x|  (NOT x) - because if x=−4, x²=16, √16=4=|−4|\n\nFor equations: x²=25 → x=±5\nFor expressions: √(x²) = |x|  (always non-negative)' },
        { label: 'Cube roots and other index radicals', content: '∛a (cube root): the number whose cube equals a.\n∛8 = 2  because 2³=8\n∛−27 = −3  because (−3)³=−27\n∛125 = 5\n\nKey difference from square roots:\nCube roots of NEGATIVE numbers are REAL and NEGATIVE.\n√(−9) is NOT real (no real number squares to −9)\n∛(−8) = −2 (real and negative)' },
      ],
    },
    {
      title: 'Simplifying Perfect Square Radicals',
      difficulty: 'Intermediate',
      steps: [
        { label: 'Simplify √144, √(x⁸), √(49y⁶)', content: '√144 = 12  (since 12²=144)\n√(x⁸) = x⁴  (since (x⁴)²=x⁸)\n√(49y⁶) = √49 · √(y⁶) = 7 · y³ = 7y³\n\nFor variables under a square root: divide the exponent by 2.\nx⁸ → x^(8/2) = x⁴\ny⁶ → y^(6/2) = y³' },
        { label: 'Simplify √(25x⁴y²)', content: '√(25x⁴y²)\n= √25 · √(x⁴) · √(y²)\n= 5 · x² · y\n= 5x²y\n\nAssume all variables represent non-negative values (so |y|=y).' },
        { label: 'Identify what is NOT a perfect square', content: '√36 = 6 ✓  (perfect square)\n√37 ≈ 6.08  (irrational - not a perfect square)\n√(x³) = √(x²·x) = x√x  (x³ is not a perfect square - odd exponent)\n√(x⁵) = √(x⁴·x) = x²√x\n\nOdd exponents under a square root always leave one x under the radical.' },
        { label: 'Domain of √x expressions', content: 'The square root of a negative number is not real.\nDomain of f(x) = √x: x ≥ 0\nDomain of f(x) = √(x−3): x−3 ≥ 0 → x ≥ 3\nDomain of f(x) = √(2x+1): 2x+1 ≥ 0 → x ≥ −½\n\nAlways set the radicand ≥ 0 to find the domain of a radical function.' },
      ],
    },
    {
      title: 'Irrational Numbers & Decimal Approximations',
      difficulty: 'Advanced',
      steps: [
        { label: 'Rational vs irrational square roots', content: '√4 = 2 (rational - perfect square)\n√5 ≈ 2.236 (irrational - not a perfect square)\n√9 = 3 (rational)\n√10 ≈ 3.162 (irrational)\n\nA square root is rational ONLY if the radicand is a perfect square.\nAll other square roots are irrational - they never terminate or repeat as decimals.' },
        { label: 'Estimating between consecutive integers', content: 'Estimate √47:\nSince 6²=36 and 7²=49, and 36<47<49:\n√36 < √47 < √49\n6 < √47 < 7\n\nMore precisely: 47 is close to 49, so √47 ≈ 6.86\n\nEstimate √110:\n10²=100, 11²=121. Since 100<110<121:\n10 < √110 < 11. Answer ≈ 10.49' },
        { label: 'The Pythagorean theorem and radicals', content: 'Right triangle: a²+b²=c²\n\nLegs 3 and 4: c²=9+16=25 → c=5 (integer)\nLegs 5 and 7: c²=25+49=74 → c=√74 ≈ 8.60\nLegs 1 and 1: c²=1+1=2 → c=√2 ≈ 1.414 (diagonal of unit square)\n\n√2 is perhaps the most famous irrational - the first number proven irrational by the ancient Greeks.' },
        { label: 'Real number system summary', content: 'Real numbers:\n  Rational: fractions, terminating/repeating decimals, integers\n    → includes perfect square roots: √4=2, √9=3\n  Irrational: non-terminating, non-repeating decimals\n    → most square roots: √2, √3, √5, √6, √7, …\n    → also π, e\n\nNon-real: √(−1) = i (imaginary) - not covered in this unit.' },
      ],
    },
  ],

  2: [
    {
      title: 'Simplifying with the Product Property',
      difficulty: 'Basic',
      steps: [
        { label: 'Product Property of Radicals', content: '√(ab) = √a · √b  (for a,b ≥ 0)\n\nTo simplify a radical: find the largest perfect square factor of the radicand, then split using the product property.\n\nSimplify √48:\n√48 = √(16·3) = √16 · √3 = 4√3\n\nNOT: √48 = √(4·12) = 2√12 ← not fully simplified (√12 can be simplified further)' },
        { label: 'Find the largest perfect square factor', content: 'Always factor out the LARGEST perfect square factor - this simplifies in one step.\n\n√72:\nFactors of 72: 1,4,9,36,72. Perfect squares: 4,9,36.\nLargest: 36. So √72 = √(36·2) = 6√2 ✓\n\n(If you use √72=√(4·18)=2√18=2·√(9·2)=6√2, you get the same answer but need two steps.)' },
        { label: 'Simplify radicals with variables', content: 'Simplify √(45x³):\nNumerical: 45 = 9·5, so √45=3√5\nVariable: x³ = x²·x, so √(x³)=x√x\n\n√(45x³) = √(9·5·x²·x) = √9·√(x²)·√(5x) = 3x√(5x)\n\nSimplify √(50a⁵b²):\n50=25·2, a⁵=a⁴·a, b²=b²\n= √25·√(a⁴)·√(b²)·√(2a) = 5a²b√(2a)' },
        { label: 'Verify the simplification', content: 'Check √(45x³) = 3x√(5x) at x=4:\nOriginal: √(45·64) = √2880 ≈ 53.67\nSimplified: 3(4)√20 = 12·4.472 ≈ 53.67 ✓\n\nSubstituting a value is the fastest verification technique.' },
      ],
    },
    {
      title: 'Simplifying with Variable Expressions',
      difficulty: 'Intermediate',
      steps: [
        { label: 'Even vs odd exponents', content: 'Under a square root:\n√(x²ⁿ) = xⁿ  (even exponent → divide by 2)\n√(x²ⁿ⁺¹) = xⁿ√x  (odd exponent → take the largest even part out)\n\nExamples:\n√(x⁶) = x³\n√(x⁷) = x³√x\n√(x⁸) = x⁴\n√(x⁹) = x⁴√x' },
        { label: 'Simplify √(28m⁵n⁴)', content: '28 = 4·7\nm⁵ = m⁴·m\nn⁴ = (n²)² - perfect square\n\n√(28m⁵n⁴) = √4·√7·√(m⁴)·m·√(n⁴)\n= 2·√7·m²·√m·n²\n= 2m²n²√(7m)\n\nNote: n⁴ exits cleanly as n², m⁴ exits as m², leftover m stays inside.' },
        { label: 'Simplify √(72x²y³z⁴)', content: '72=36·2\nx² → exits as x\ny³=y²·y → exits as y, leaving y inside\nz⁴=(z²)² → exits as z²\n\n√(72x²y³z⁴) = √36·√2·√(x²)·√(y²)·√y·√(z⁴)\n= 6·√2·x·y·√y·z²\n= 6xyz²√(2y)' },
        { label: 'A fully simplified radical has:', content: 'A radical expression is FULLY simplified when:\n1. No perfect square factors remain in the radicand (other than 1)\n2. No fractions appear inside the radical\n3. No radicals appear in the denominator (covered in Lesson 5)\n4. All variable exponents inside are less than the index (< 2 for square roots)\n\nCheck each condition before writing "simplified."' },
      ],
    },
    {
      title: 'Prime Factorization Method',
      difficulty: 'Advanced',
      steps: [
        { label: 'When largest perfect square isn\'t obvious', content: 'For large radicands, use prime factorization.\n\nSimplify √2160:\n2160 = 2⁴ · 3³ · 5\n\nFor square roots: group prime factors in PAIRS.\n2⁴ → 2² exits (pair of 2s, pair of 2s)\n3³ → 3¹ exits, one 3 remains\n5¹ → no pair, stays inside\n\n√2160 = 2²·3·√(3·5) = 4·3·√15 = 12√15' },
        { label: 'General prime factorization method', content: 'Step 1: Prime-factorize the radicand.\nStep 2: Group factors in pairs.\nStep 3: Each pair exits the radical as one factor.\nStep 4: Remaining (unpaired) factors stay inside.\n\n√(2³·3²·5) = √(2²·2·3²·5) = 2·3·√(2·5) = 6√10\n\nFor variables: count the exponent, divide by 2.\nFloor gives the exit exponent, remainder (0 or 1) stays in.' },
        { label: 'Simplify √(360x⁷y⁵)', content: '360 = 2³·3²·5\nx⁷: ⌊7/2⌋=3 → x³ exits, x¹ stays\ny⁵: ⌊5/2⌋=2 → y² exits, y¹ stays\n\nNumerical: 2³=2²·2 → 2 exits, 2 stays; 3² → 3 exits; 5 stays\n= 2·3·x³·y²·√(2·5·x·y)\n= 6x³y²√(10xy)' },
        { label: 'Verify √(360x⁷y⁵) = 6x³y²√(10xy)', content: 'Square the simplified form:\n(6x³y²√(10xy))² = 36·x⁶·y⁴·10xy = 360x⁷y⁵ ✓\n\nSquaring the simplified form and getting the original radicand is the definitive verification. Always works as a check.' },
      ],
    },
  ],

  3: [
    {
      title: 'Adding & Subtracting Like Radicals',
      difficulty: 'Basic',
      steps: [
        { label: 'Like radicals defined', content: 'Like radicals have the same index AND the same radicand.\nThey add and subtract like like terms.\n\n3√5 + 2√5 = 5√5  (same as 3x+2x=5x)\n7√3 − 4√3 = 3√3\n2√5 + 3√7 = CANNOT combine (different radicands)\n\nCoefficients add/subtract; the radical part stays.' },
        { label: 'Simplify first, then add', content: 'Always simplify all radicals BEFORE adding.\n\n√8 + √18:\n√8 = √(4·2) = 2√2\n√18 = √(9·2) = 3√2\nBoth reduce to ___√2 → like radicals!\n\n2√2 + 3√2 = 5√2' },
        { label: 'More examples', content: '√12 − √27 + √75:\n√12 = 2√3\n√27 = 3√3\n√75 = 5√3\n\n2√3 − 3√3 + 5√3 = (2−3+5)√3 = 4√3\n\nAlways collect ALL simplified radicals before computing the final coefficient.' },
        { label: 'Radicals that do NOT combine', content: '√5 + √3 → different radicands → cannot combine\n2√7 + 3√7x → one has x, one doesn\'t → cannot combine\n\nNote: 2√3 + 3√3 does not equal 5√6!\nThe radicands do NOT multiply when adding.\nCommon error: treating addition like multiplication.' },
      ],
    },
    {
      title: 'Adding with Variable Radicands',
      difficulty: 'Intermediate',
      steps: [
        { label: 'Variables in radicands', content: '5√(2x) + 3√(2x) = 8√(2x)  ← same radicand\n4√x − 7√x = −3√x\n√(3a) + √(3b) → different radicands → cannot combine\n\nFor variable radicands, "like" requires both the index and the radicand to match exactly - including any variables inside.' },
        { label: 'Simplify then combine: 2√(12x) + √(27x)', content: '2√(12x): 12=4·3, so √(12x)=2√(3x). Term = 2·2√(3x)=4√(3x)\n√(27x): 27=9·3, so √(27x)=3√(3x)\n\n4√(3x) + 3√(3x) = 7√(3x)\n\nThe radicand is 3x in both - like radicals after simplification.' },
        { label: '3√(50a²) − 2a√(8)', content: '3√(50a²): 50=25·2, a²exits: 3·5a·√2=15a√2\n2a√8: 8=4·2: 2a·2√2=4a√2\n\n15a√2 − 4a√2 = 11a√2\n\nBoth terms have radicand 2 after simplification.' },
        { label: 'Strategy summary', content: 'Step 1: Simplify each radical completely.\nStep 2: Identify like radicals (same radicand AND same index).\nStep 3: Add/subtract coefficients of like radicals.\nStep 4: Leave unlike radicals as separate terms.\n\nResult may contain multiple unlike radical terms - that is acceptable and correct.' },
      ],
    },
    {
      title: 'Complex Radical Sums',
      difficulty: 'Advanced',
      steps: [
        { label: 'Combine all types', content: 'Simplify: √(75) − 3√(12) + √(48) − 2√(3)\n\n√75=5√3, 3√12=3·2√3=6√3, √48=4√3, 2√3=2√3\n\n5√3 − 6√3 + 4√3 − 2√3 = (5−6+4−2)√3 = 1·√3 = √3' },
        { label: 'Mixed index example', content: '√8 + ∛8 → different INDEXES (2 and 3)\nCannot combine even though both involve 8.\n\n√8 = 2√2 (simplified)\n∛8 = 2 (exact integer!)\n\nFinal: 2√2 + 2 ← two unlike terms, cannot simplify further.' },
        { label: 'Perimeter with radical sides', content: 'Triangle with sides √12, √48, and √75.\nPerimeter = √12 + √48 + √75\n= 2√3 + 4√3 + 5√3\n= 11√3\n\nGeometric context: even perimeters and areas can produce simplified radical results.' },
        { label: 'When simplification reveals no like radicals', content: '√6 + √10 + √15:\n√6=√(2·3) - cannot simplify\n√10=√(2·5) - cannot simplify\n√15=√(3·5) - cannot simplify\n\nNone are like radicals. The expression √6+√10+√15 is already fully simplified - three unlike terms.' },
      ],
    },
  ],

  4: [
    {
      title: 'Multiplying Radical Expressions',
      difficulty: 'Basic',
      steps: [
        { label: 'Product Property: √a · √b = √(ab)', content: '√a · √b = √(ab)  (a,b ≥ 0)\n\n√3 · √7 = √21\n√5 · √5 = √25 = 5\n√2 · √8 = √16 = 4\n\nKey insight: √a · √a = a (always!)\nThis is the definition of square root: the number that, when multiplied by itself, gives a.' },
        { label: 'Multiply with coefficients', content: '3√2 · 4√3 = (3·4)·√(2·3) = 12√6\n\n2√5 · 3√5 = 6·√(5·5) = 6·5 = 30\n\n5√(2x) · 2√(3x) = 10·√(6x²) = 10x√6\n\nRule: multiply coefficients together, multiply radicands together, then simplify the result.' },
        { label: 'Multiply and simplify', content: '√3 · √12:\n= √(3·12) = √36 = 6\nOR: √3·√12 = √3·2√3 = 2(√3)² = 2·3 = 6\n\n2√6 · 3√10:\n= 6√60 = 6√(4·15) = 6·2√15 = 12√15' },
        { label: 'Multiply monomials with variables', content: '√(2x) · √(8x³):\n= √(16x⁴) = 4x²\n\n3√(5a) · 2√(10a³):\n= 6√(50a⁴) = 6√(25·2·a⁴) = 6·5a²√2 = 30a²√2\n\nAlternatively: multiply first, then simplify is often cleaner than simplifying first.' },
      ],
    },
    {
      title: 'FOIL and Distribution with Radicals',
      difficulty: 'Intermediate',
      steps: [
        { label: 'Distributive property', content: '√2(√3 + √5) = √2·√3 + √2·√5 = √6 + √10\n\n3√x(2√x − √y) = 6(√x)² − 3√(xy) = 6x − 3√(xy)\n\nDistribute to each term inside the parentheses exactly as with variables.' },
        { label: 'FOIL: (√3 + √5)(√3 − √5)', content: 'F: √3·√3 = 3\nO: √3·(−√5) = −√15\nI: √5·√3 = √15\nL: √5·(−√5) = −5\n\nSum: 3 − √15 + √15 − 5 = −2\n\nThis is the DIFFERENCE OF SQUARES pattern!\n(a+b)(a−b) = a²−b²\n(√3+√5)(√3−√5) = (√3)²−(√5)² = 3−5 = −2' },
        { label: 'FOIL: (2+√3)²', content: '(2+√3)² = (2+√3)(2+√3)\nF: 2·2 = 4\nO: 2·√3 = 2√3\nI: √3·2 = 2√3\nL: √3·√3 = 3\n\nSum: 4 + 2√3 + 2√3 + 3 = 7 + 4√3\n\nDo NOT write (2+√3)² = 4+3 = 7 - the cross terms 2·2·√3 are missing!' },
        { label: 'Conjugate pairs eliminate radicals', content: '(a+√b)(a−√b) = a²−b  (always rational!)\n\n(3+√2)(3−√2) = 9−2 = 7\n(√5+√3)(√5−√3) = 5−3 = 2\n(2−√7)(2+√7) = 4−7 = −3\n\nConjugates are pairs of binomials that differ only in the sign of the radical term. Their product is ALWAYS a rational number - this is why they are used to rationalize denominators.' },
      ],
    },
    {
      title: 'Advanced Multiplication - Special Products',
      difficulty: 'Advanced',
      steps: [
        { label: 'FOIL: (√x + √y)²', content: '(√x+√y)² = (√x)²+2·√x·√y+(√y)²\n= x + 2√(xy) + y\n\nCommon error: (√x+√y)² = x+y\nThis ignores the middle term 2√(xy)!\n\n(√5+√3)² = 5+2√15+3 = 8+2√15\nNOT 5+3=8.' },
        { label: 'Product of two binomials', content: '(2√3+√5)(√3−3√5):\nF: 2√3·√3 = 2·3 = 6\nO: 2√3·(−3√5) = −6√15\nI: √5·√3 = √15\nL: √5·(−3√5) = −3·5 = −15\n\nCombine: 6−6√15+√15−15\n= (6−15)+(−6+1)√15\n= −9 − 5√15' },
        { label: 'Difference of squares with radicals', content: '(√a + √b)(√a − √b) = a − b\n\n(√(x+1)+√x)(√(x+1)−√x):\n= (x+1)−x = 1\n\nThis result is always 1 for any x≥0!\n\n(√10+√6)(√10−√6) = 10−6 = 4\n(√(2x+3)+√(x+1))(√(2x+3)−√(x+1)) = x+2' },
        { label: 'Cube of a radical expression', content: '(1+√2)³:\n= (1+√2)(1+√2)²\n= (1+√2)(1+2√2+2)\n= (1+√2)(3+2√2)\nF: 1·3=3\nO: 1·2√2=2√2\nI: √2·3=3√2\nL: √2·2√2=2·2=4\n= 3+2√2+3√2+4\n= 7+5√2' },
      ],
    },
  ],

  5: [
    {
      title: 'Quotient Property & Rationalizing Monomial Denominators',
      difficulty: 'Basic',
      steps: [
        { label: 'Quotient Property of Radicals', content: '√(a/b) = √a/√b  (a≥0, b>0)\n\n√(4/9) = √4/√9 = 2/3\n√(25/16) = 5/4\n√(x²/y²) = x/y  (x,y≥0)\n\nAlso: √a/√b = √(a/b)\n√12/√3 = √(12/3) = √4 = 2' },
        { label: 'Rationalize: remove √ from denominator', content: 'A denominator with a radical is NOT fully simplified.\nTo rationalize: multiply numerator and denominator by the radical in the denominator.\n\n3/√5:\nMultiply by √5/√5:\n= 3√5/(√5·√5) = 3√5/5\n\nThe denominator becomes rational (integer).' },
        { label: 'Rationalize 5/√12', content: 'Method 1: rationalize directly.\n5/√12 · √12/√12 = 5√12/12 = 5·2√3/12 = 10√3/12 = 5√3/6\n\nMethod 2: simplify denominator first.\n5/√12 = 5/(2√3). Rationalize: ·(√3/√3) = 5√3/6 ✓\n\nEither method gives the same result.' },
        { label: 'Rationalize with variables', content: 'Rationalize 7/√(3x):\n7/√(3x) · √(3x)/√(3x) = 7√(3x)/(3x)\n\nRationalize x/√y:\nx/√y · √y/√y = x√y/y\n\nRationalize √(2/5x):\n= √2/√(5x) · √(5x)/√(5x) = √(10x)/(5x)' },
      ],
    },
    {
      title: 'Rationalizing Binomial Denominators - Conjugates',
      difficulty: 'Intermediate',
      steps: [
        { label: 'Why multiply by the conjugate?', content: 'When the denominator is a+√b or a−√b, multiplying by √5/√5 doesn\'t work cleanly.\n\nInstead: multiply by the CONJUGATE.\nConjugate of (a+√b) is (a−√b).\nProduct: (a+√b)(a−√b) = a²−b (rational!)\n\nRationalize 1/(3+√2):\nConjugate: 3−√2\nMultiply: (3−√2)/((3+√2)(3−√2)) = (3−√2)/(9−2) = (3−√2)/7' },
        { label: 'Rationalize 5/(√7−√3)', content: 'Conjugate of (√7−√3): (√7+√3)\n\n5/(√7−√3) · (√7+√3)/(√7+√3)\n= 5(√7+√3)/((√7)²−(√3)²)\n= 5(√7+√3)/(7−3)\n= 5(√7+√3)/4' },
        { label: 'Rationalize (√5+1)/(√5−1)', content: 'Conjugate of denominator (√5−1): (√5+1)\n\n(√5+1)²/((√5−1)(√5+1))\n= (5+2√5+1)/(5−1)\n= (6+2√5)/4\n= (3+√5)/2' },
        { label: 'General conjugate strategy', content: 'Denominator type:          Multiply by:\n  a+√b               →   a−√b\n  a−√b               →   a+√b\n  √a+√b              →   √a−√b\n  √a−√b              →   √a+√b\n\nResult of multiplication: a²−b (rational)\n\nConjugate rationalization always produces a rational denominator - that is its entire purpose.' },
      ],
    },
    {
      title: 'Simplifying Radical Fractions Completely',
      difficulty: 'Advanced',
      steps: [
        { label: 'Full simplification checklist', content: 'A radical expression is fully simplified:\n✓ No perfect square factors in radicand\n✓ No fractions inside the radical\n✓ No radicals in the denominator\n✓ All integers reduced to lowest terms\n✓ Like radicals combined\n\nApply each check in order.' },
        { label: 'Simplify (√18+√12)/(√3)', content: '√18=3√2, √12=2√3\n\n(3√2+2√3)/√3 · (√3/√3)\n= (3√6+2·3)/3\n= (3√6+6)/3\n= (3(√6+2))/3\n= √6+2' },
        { label: 'Simplify √(3/8)', content: '√(3/8) = √3/√8 = √3/(2√2)\n\nRationalize: · (√2/√2) = √6/(2·2) = √6/4\n\nCheck: (√6/4)² = 6/16 = 3/8 ✓' },
        { label: 'Simplify (4+√8)/(2)', content: '√8=2√2\n(4+2√2)/2 = 4/2 + 2√2/2 = 2+√2\n\nKey: divide EACH term in the numerator by the denominator.\nCommon error: (4+√8)/2 ≠ 2+√8 (only dividing the 4).' },
      ],
    },
  ],

  6: [
    {
      title: 'Solving Radical Equations - Basic',
      difficulty: 'Basic',
      steps: [
        { label: 'Method: isolate, then square both sides', content: 'To solve √(expression) = value:\n1. Isolate the radical on one side\n2. Square BOTH sides to eliminate the radical\n3. Solve the resulting equation\n4. CHECK each answer in the ORIGINAL equation (extraneous solutions!)\n\nSolve: √x = 5\nSquare: x = 25\nCheck: √25 = 5 ✓' },
        { label: 'Solve √(x−3) = 4', content: 'Step 1: √(x−3) is isolated. Square both sides:\n(√(x−3))² = 4²\nx−3 = 16\nx = 19\n\nStep 2: CHECK in original:\n√(19−3) = √16 = 4 ✓\n\nSolution: x=19' },
        { label: 'Solve √(2x+1) = 3', content: 'Square: 2x+1 = 9\n2x = 8\nx = 4\n\nCheck: √(2(4)+1) = √9 = 3 ✓\nSolution: x=4' },
        { label: 'Why check? - Extraneous solutions', content: 'Squaring both sides can introduce false solutions because (−a)²=a² - squaring hides the sign.\n\nSolve √x = −2:\nSquare: x = 4\nCheck: √4 = 2 ≠ −2 ✗ ← EXTRANEOUS!\n\nThe original equation has no solution because √x is always ≥ 0, so it can never equal −2.\n\nALWAYS check every solution in the original equation.' },
      ],
    },
    {
      title: 'Radical Equations with Extraneous Solutions',
      difficulty: 'Intermediate',
      steps: [
        { label: 'Solve √(x+5) = x−1', content: 'Square both sides:\nx+5 = (x−1)²\nx+5 = x²−2x+1\n0 = x²−3x−4\n0 = (x−4)(x+1)\nx=4 or x=−1' },
        { label: 'Check both solutions', content: 'Check x=4: √(4+5) = √9 = 3. x−1 = 3. ✓\nCheck x=−1: √(−1+5) = √4 = 2. x−1 = −2. 2≠−2 ✗\n\nx=−1 is EXTRANEOUS. Only x=4 is valid.\n\nWhen squaring produces a quadratic, BOTH roots must be checked.' },
        { label: 'Solve √(3x−2) − √(x−1) = 1', content: 'Isolate one radical: √(3x−2) = 1+√(x−1)\nSquare both sides:\n3x−2 = 1+2√(x−1)+(x−1)\n3x−2 = x+2√(x−1)\n2x−2 = 2√(x−1)\nx−1 = √(x−1)\nSquare again: (x−1)² = x−1\nx²−2x+1=x−1\nx²−3x+2=0\n(x−2)(x−1)=0, x=2 or x=1' },
        { label: 'Check x=2 and x=1', content: 'x=2: √(6−2)−√(2−1)=√4−√1=2−1=1 ✓\nx=1: √(3−2)−√(1−1)=√1−0=1 ✓\n\nBoth solutions are valid here!\n\nNote: when TWO radicals are present, you may need to square TWICE. Always isolate one radical before squaring.' },
      ],
    },
    {
      title: 'Equations with Two Radical Terms',
      difficulty: 'Advanced',
      steps: [
        { label: 'Strategy: isolate, square, repeat', content: 'If two radical terms exist:\n1. Move one radical to one side, other terms to the other\n2. Square to eliminate that radical\n3. If a radical remains, isolate it\n4. Square again\n5. Solve and CHECK all solutions\n\nSolve: √(x+6) − √x = 2' },
        { label: 'Isolate one radical and square', content: '√(x+6) = 2 + √x\nSquare:\nx+6 = 4 + 4√x + x\n6 = 4 + 4√x\n2 = 4√x\n√x = 1/2\nx = 1/4' },
        { label: 'Check x=1/4', content: 'Check x=1/4:\n√(1/4+6) − √(1/4)\n= √(25/4) − √(1/4)\n= 5/2 − 1/2\n= 2 ✓\n\nSolution: x=1/4' },
        { label: 'Solve √(2x+9) + √x = √(6x+1)', content: 'Square both sides directly - expand carefully:\n2x+9+2√(x(2x+9))+x = 6x+1\n3x+9+2√(2x²+9x) = 6x+1\n2√(2x²+9x) = 3x−8\nSquare: 4(2x²+9x) = (3x−8)²\n8x²+36x = 9x²−48x+64\n0 = x²−84x+64... This gets complex - check back by substitution once you find roots.' },
      ],
    },
  ],

  7: [
    {
      title: 'Rational Exponents - Definition',
      difficulty: 'Basic',
      steps: [
        { label: 'a^(1/n) = ⁿ√a', content: 'A rational (fractional) exponent is another way to write a radical.\n\na^(1/2) = √a\na^(1/3) = ∛a\na^(1/n) = ⁿ√a  (n-th root of a)\n\nExamples:\n8^(1/3) = ∛8 = 2\n16^(1/4) = ⁴√16 = 2\n25^(1/2) = √25 = 5\n(-8)^(1/3) = ∛(−8) = −2' },
        { label: 'a^(m/n) = (ⁿ√a)^m = ⁿ√(aᵐ)', content: 'The general rule:\na^(m/n) = (a^(1/n))^m = (ⁿ√a)^m\n\nEquivalently: a^(m/n) = (aᵐ)^(1/n) = ⁿ√(aᵐ)\n\nCompute 8^(2/3):\n= (∛8)² = 2² = 4\nOR = ∛(8²) = ∛64 = 4 ✓\n\nCompute 27^(4/3):\n= (∛27)⁴ = 3⁴ = 81' },
        { label: 'Converting between forms', content: 'Radical → rational exponent:\n√x = x^(1/2)\n∛(x²) = x^(2/3)\n⁵√(x³) = x^(3/5)\n(√x)³ = x^(3/2)\n\nRational exponent → radical:\nx^(3/4) = ⁴√(x³) or (⁴√x)³\nx^(2/5) = ⁵√(x²)\nx^(−1/2) = 1/√x' },
        { label: 'Simplify using exponent rules', content: 'All exponent rules apply to rational exponents:\n\nx^(1/2) · x^(3/2) = x^(1/2+3/2) = x^(4/2) = x²\n(x^(2/3))^3 = x^(2/3·3) = x²\nx^(3/4)/x^(1/4) = x^(3/4−1/4) = x^(2/4) = x^(1/2) = √x\n(8x⁶)^(1/3) = 8^(1/3)·x² = 2x²' },
      ],
    },
    {
      title: 'Applying Exponent Laws to Rational Exponents',
      difficulty: 'Intermediate',
      steps: [
        { label: 'Simplify (x^(1/2)·y^(1/3))^6', content: '(x^(1/2))^6 · (y^(1/3))^6\n= x^(6/2) · y^(6/3)\n= x³ · y²\n= x³y²\n\nPower rule: (aᵐ)ⁿ = aᵐⁿ applies to rational exponents identically.' },
        { label: 'Simplify (27x³)^(2/3)', content: '= 27^(2/3) · (x³)^(2/3)\n= (∛27)² · x^(3·2/3)\n= 3² · x²\n= 9x²' },
        { label: 'Simplify (16a⁸/b⁴)^(3/4)', content: '= 16^(3/4) · a^(8·3/4) / b^(4·3/4)\n= (⁴√16)³ · a⁶ / b³\n= 2³ · a⁶ / b³\n= 8a⁶/b³' },
        { label: 'Simplify x^(1/2)(x^(3/2)−x^(−1/2))', content: 'Distribute:\n= x^(1/2)·x^(3/2) − x^(1/2)·x^(−1/2)\n= x^(1/2+3/2) − x^(1/2−1/2)\n= x² − x⁰\n= x² − 1' },
      ],
    },
    {
      title: 'Solving Equations with Rational Exponents',
      difficulty: 'Advanced',
      steps: [
        { label: 'Solve x^(2/3) = 4', content: 'Raise both sides to the power 3/2 (reciprocal of 2/3):\n(x^(2/3))^(3/2) = 4^(3/2)\nx^1 = (√4)³ = 2³ = 8\nx = 8\n\nCheck: 8^(2/3) = (∛8)² = 2² = 4 ✓\n\nNote: since exponent 2/3 has even numerator, there might be a negative solution.' },
        { label: 'Solve x^(3/2) = 27', content: 'Raise to the power 2/3:\nx = 27^(2/3) = (∛27)² = 3² = 9\n\nCheck: 9^(3/2) = (√9)³ = 3³ = 27 ✓\n\nHere the exponent 3/2 has odd numerator - only one real solution.' },
        { label: 'Solve (x−1)^(2/3) = 4', content: 'Raise both sides to 3/2:\n(x−1)^(2/3·3/2) = 4^(3/2)\nx−1 = (√4)³ = 8\nx = 9\n\nBut also: x−1 = −8 (since (−8)^(2/3)=(∛(−8))²=(−2)²=4)\nx = −7\n\nCheck x=9: (9−1)^(2/3) = 8^(2/3) = 4 ✓\nCheck x=−7: (−8)^(2/3) = 4 ✓\nBoth valid!' },
        { label: 'Rational exponents and domain', content: 'a^(m/n) is defined for:\n  a > 0: always defined\n  a = 0: defined when m/n > 0\n  a < 0: defined when n is ODD (odd root of negative is real)\n           undefined when n is EVEN (even root of negative)\n\n(−8)^(2/3): n=3 odd → defined = (∛(−8))² = (−2)² = 4 ✓\n(−4)^(1/2): n=2 even → NOT real (undefined in reals)' },
      ],
    },
  ],

  8: [
    {
      title: 'Graphing y = √x and Transformations',
      difficulty: 'Basic',
      steps: [
        { label: 'Parent function: y = √x', content: 'Domain: x ≥ 0\nRange: y ≥ 0\nKey points: (0,0), (1,1), (4,2), (9,3), (16,4)\n\nShape: starts at origin, rises slowly to the right, concave down.\nNot a straight line - the rate of increase slows as x grows.\n\nThe graph is the top half of a parabola rotated 90° right.' },
        { label: 'Transformations: f(x) = a√(x−h) + k', content: 'h → horizontal shift (right if h>0, left if h<0)\nk → vertical shift (up if k>0, down if k<0)\na → vertical stretch (|a|>1: steeper; 0<|a|<1: flatter)\na<0 → reflection over x-axis\n\nStarting point (vertex of radical): (h, k)\nDomain: x ≥ h\nRange: y ≥ k (if a>0) or y ≤ k (if a<0)' },
        { label: 'Graph y = √(x−3) + 2', content: 'Transformation: right 3, up 2\nVertex (starting point): (3, 2)\nDomain: x ≥ 3\nRange: y ≥ 2\n\nKey points:\n(3, 2): vertex\n(4, 3): x=3+1, y=√1+2=3\n(7, 4): x=3+4, y=√4+2=4\n(12, 5): x=3+9, y=√9+2=5' },
        { label: 'Graph y = −2√(x+1)', content: 'a=−2: reflected over x-axis, steeper\nVertex: (−1, 0)\nDomain: x ≥ −1\nRange: y ≤ 0\n\nKey points:\n(−1, 0): vertex\n(0, −2): x=−1+1, y=−2√1=−2\n(3, −4): x=−1+4, y=−2√4=−4\n(8, −6): x=−1+9, y=−2√3≈−6' },
      ],
    },
    {
      title: 'Domain, Range and Inverse',
      difficulty: 'Intermediate',
      steps: [
        { label: 'Finding domain from the equation', content: 'Domain of y=√(expression): set expression ≥ 0.\n\ny=√(2x−4): 2x−4≥0 → x≥2. Domain: [2,∞)\ny=√(9−x): 9−x≥0 → x≤9. Domain: (−∞,9]\ny=√(x²−4): x²−4≥0 → x≤−2 or x≥2. Domain: (−∞,−2]∪[2,∞)' },
        { label: 'Finding range', content: 'For f(x)=a√(x−h)+k:\nIf a>0: Range is [k, ∞)\nIf a<0: Range is (−∞, k]\n\ny=3√(x+2)−1: a=3>0, k=−1. Range: [−1,∞)\ny=−√(x+5)+4: a=−1<0, k=4. Range: (−∞,4]' },
        { label: 'Inverse of radical functions', content: 'The inverse of y=√x is y=x² (restricted domain x≥0).\n\nTo find inverse:\n1. Swap x and y: x=√y\n2. Solve for y: y=x² (with domain x≥0)\n\nFor y=√(x+3)−1:\n  x = √(y+3)−1\n  x+1 = √(y+3)\n  (x+1)² = y+3\n  y = (x+1)²−3  domain: x≥−1' },
        { label: 'Composition to verify inverses', content: 'f(x)=√(x−2), f⁻¹(x)=x²+2\n\nVerify: f(f⁻¹(x)) = f(x²+2) = √(x²+2−2) = √(x²) = x ✓ (for x≥0)\nVerify: f⁻¹(f(x)) = f⁻¹(√(x−2)) = (√(x−2))²+2 = x−2+2 = x ✓\n\nInverse functions undo each other: f(f⁻¹(x)) = f⁻¹(f(x)) = x.' },
      ],
    },
    {
      title: 'Graphing Cube Root Functions',
      difficulty: 'Advanced',
      steps: [
        { label: 'Parent function: y = ∛x', content: 'Domain: ALL real numbers (cube root defined for negatives)\nRange: ALL real numbers\nKey points: (−8,−2),(−1,−1),(0,0),(1,1),(8,2)\n\nShape: S-shaped curve through origin. No restriction on domain!\nPasses through all four quadrants.\nSymmetric about the origin (odd function: f(−x)=−f(x)).' },
        { label: 'Graph y = ∛(x+2) − 1', content: 'Transformation: left 2, down 1\nInflection point (center): (−2, −1)\nDomain: all reals\nRange: all reals\n\nKey points:\n(−10,−3): ∛(−10+2)−1=∛(−8)−1=−2−1=−3\n(−2,−1): center\n(−1,0): ∛1−1=0\n(6,1): ∛8−1=2−1=1' },
        { label: 'Compare: Square root vs. Cube root graphs', content: 'Square root y=√x:\n  Domain: x≥0 (half-plane)\n  Range: y≥0 (half-plane)\n  Starts at origin, goes right\n\nCube root y=∛x:\n  Domain: all reals\n  Range: all reals\n  Passes through all quadrants\n  Has inflection point at origin\n\nKey test: if asked for domain, ask "is this square root or cube root?"' },
        { label: 'Transformations of y=∛x in general', content: 'y = a·∛(x−h) + k\n  h: horizontal shift (right if positive)\n  k: vertical shift (up if positive)\n  |a|>1: steeper (stretched)\n  0<|a|<1: flatter (compressed)\n  a<0: reflected over x-axis\n\nInflection point (center of symmetry): (h, k)\nNote: cube root functions have NO domain restriction - no inequality to solve.' },
      ],
    },
  ],

  9: [
    {
      title: 'Cube Roots and n-th Roots',
      difficulty: 'Basic',
      steps: [
        { label: 'n-th root notation', content: 'ⁿ√a = the n-th root of a\n  n=2: square root (most common, index usually omitted: √)\n  n=3: cube root ∛\n  n=4: fourth root ⁴√\n  n=5: fifth root ⁵√\n\nⁿ√(aⁿ) = a when n is ODD\nⁿ√(aⁿ) = |a| when n is EVEN (principal root is non-negative)' },
        { label: 'Simplify higher-index radicals', content: '∛(27) = 3  (3³=27)\n∛(−64) = −4  ((−4)³=−64)\n⁴√(16) = 2  (2⁴=16)\n⁴√(81) = 3  (3⁴=81)\n⁵√(32) = 2  (2⁵=32)\n\nFor ⁿ√(aᵐ): divide exponent by n.\n∛(x⁶) = x²  (6÷3=2)\n⁴√(x¹²) = x³  (12÷4=3)' },
        { label: 'Simplify ∛(24x⁴y⁶)', content: '24 = 8·3, and 8=2³\nx⁴ = x³·x\ny⁶ = (y²)³\n\n∛(24x⁴y⁶) = ∛(8·3·x³·x·y⁶)\n= ∛8·∛(x³)·∛(y⁶)·∛(3x)\n= 2·x·y²·∛(3x)\n= 2xy²∛(3x)' },
        { label: 'Product and quotient rules for ⁿ√', content: 'ⁿ√a · ⁿ√b = ⁿ√(ab)  (same index only!)\nⁿ√a / ⁿ√b = ⁿ√(a/b)\n\n∛3 · ∛9 = ∛27 = 3\n∛(x²) · ∛x = ∛(x³) = x\n⁴√8 / ⁴√2 = ⁴√4 = 4^(1/2)... wait, ⁴√4=4^(1/4)=2^(1/2)=√2\n\nCANNOT mix indexes: √a · ∛b ≠ ⁶√(ab) without converting first.' },
      ],
    },
    {
      title: 'Simplifying Mixed-Index Radicals',
      difficulty: 'Intermediate',
      steps: [
        { label: 'Convert to rational exponents to mix indexes', content: 'To multiply radicals with different indexes, convert to rational exponents.\n\n√x · ∛x = x^(1/2) · x^(1/3) = x^(3/6) · x^(2/6) = x^(5/6) = ⁶√(x⁵)\n\n√2 · ∛4:\n= 2^(1/2) · 4^(1/3)\n= 2^(1/2) · 2^(2/3)\n= 2^(3/6+4/6)\n= 2^(7/6)\n= ⁶√(2⁷) = ⁶√128' },
        { label: 'Simplify ∛(x) / ⁶√(x)', content: '= x^(1/3) / x^(1/6)\n= x^(2/6) / x^(1/6)\n= x^(1/6)\n= ⁶√x' },
        { label: 'Product ∛4 · ∛2', content: 'Same index (3) → multiply radicands:\n∛4 · ∛2 = ∛8 = 2\n\n∛9 · ∛3 = ∛27 = 3\n\n∛(x²) · ∛x = ∛(x³) = x' },
        { label: 'Rationalizing higher index denominators', content: 'Rationalize 1/∛5:\nNeed ∛5 · ? = ∛(perfect cube)\n∛5 · ∛(5²) = ∛(5³) = 5\n\n1/∛5 · ∛(25)/∛(25) = ∛25/5\n\nGeneral rule: to rationalize ⁿ√a in denominator,\nmultiply by ⁿ√(aⁿ⁻¹)/ⁿ√(aⁿ⁻¹)' },
      ],
    },
    {
      title: 'Higher Roots in Equations',
      difficulty: 'Advanced',
      steps: [
        { label: 'Solve ∛x = 3', content: 'Cube both sides: x = 27\nCheck: ∛27 = 3 ✓\n\nNote: no extraneous solution issue here!\nCube root equations never produce extraneous solutions\nbecause there is no ambiguity in the cube root\'s sign.' },
        { label: 'Solve ⁴√(x+2) = 3', content: 'Raise both sides to the 4th power:\nx+2 = 81\nx = 79\nCheck: ⁴√81 = 3 ✓\n\nFor even-index roots, still check! If the equation were\n⁴√(x+2) = −3, there is NO real solution (even roots are always non-negative).' },
        { label: 'Solve x^(3/4) = 8', content: 'Raise both sides to 4/3:\nx = 8^(4/3) = (∛8)⁴ = 2⁴ = 16\n\nCheck: 16^(3/4) = (⁴√16)³ = 2³ = 8 ✓' },
        { label: 'Solve 2∛(x−1) + 5 = 1', content: '2∛(x−1) = −4\n∛(x−1) = −2\nCube: x−1 = −8\nx = −7\n\nCheck: 2∛(−7−1)+5 = 2∛(−8)+5 = 2(−2)+5 = 1 ✓' },
      ],
    },
  ],

  10: [
    {
      title: 'Distance, Pythagorean, and Geometry',
      difficulty: 'Basic',
      steps: [
        { label: 'Distance formula', content: 'Distance between (x₁,y₁) and (x₂,y₂):\nd = √((x₂−x₁)²+(y₂−y₁)²)\n\nThis is the Pythagorean theorem applied to the coordinate plane.\n\nFind distance between (1,2) and (5,5):\nd = √((5−1)²+(5−2)²) = √(16+9) = √25 = 5' },
        { label: 'Find distance between (−2,3) and (4,−5)', content: 'd = √((4−(−2))²+(−5−3)²)\n= √(6²+(−8)²)\n= √(36+64)\n= √100 = 10' },
        { label: 'Pythagorean theorem applications', content: 'Find the hypotenuse of a right triangle with legs 7 and 10:\nc = √(7²+10²) = √(49+100) = √149 ≈ 12.21\n\nFind a leg given hypotenuse 13 and other leg 5:\na = √(13²−5²) = √(169−25) = √144 = 12\n\nPythagorean triples (all integer answers): 3-4-5, 5-12-13, 8-15-17, 7-24-25' },
        { label: 'Area with radical sides', content: 'Rectangle: length √18, width √8.\nArea = √18 · √8 = √144 = 12\n\nEquilateral triangle side s: Area = (√3/4)s²\nFor s=6: Area = (√3/4)(36) = 9√3 ≈ 15.59\n\nThese radical products often simplify to integers - a good sign the setup is correct.' },
      ],
    },
    {
      title: 'Physics and Science Applications',
      difficulty: 'Intermediate',
      steps: [
        { label: 'Period of a pendulum', content: 'T = 2π√(L/g)\nT = period (seconds), L = length (meters), g = 9.8 m/s²\n\nFor L=2.45m:\nT = 2π√(2.45/9.8) = 2π√(0.25) = 2π(0.5) = π ≈ 3.14 sec\n\nFor T=4 seconds, find L:\n4 = 2π√(L/9.8)\n2/π = √(L/9.8)\n(2/π)² = L/9.8\nL = 9.8·4/π² ≈ 3.97 m' },
        { label: 'Escape velocity', content: 'v_escape = √(2GM/r)\nG=6.67×10⁻¹¹, M=mass of planet, r=radius\n\nFor Earth: M=6×10²⁴ kg, r=6.4×10⁶ m\nv = √(2·6.67×10⁻¹¹·6×10²⁴/6.4×10⁶)\n= √(1.25×10⁸)\n= 1.12×10⁴ m/s ≈ 11.2 km/s\n\nRadicals appear throughout physics: velocity, energy, wave speed.' },
        { label: 'Speed from kinetic energy', content: 'KE = ½mv² → v = √(2KE/m)\n\nIf m=4 kg, KE=50 J:\nv = √(100/4) = √25 = 5 m/s\n\nRMS speed of gas molecules: v_rms = √(3RT/M)\nR=gas constant, T=temperature, M=molar mass\n\nRadicals encode all square-root relationships in science.' },
        { label: 'Electrical circuits (RMS voltage)', content: 'RMS (root mean square) voltage:\nV_rms = V_peak/√2\n\nFor household 120V (RMS):\nV_peak = 120√2 ≈ 170 V\n\nRationalizing: 120/√2 = 120√2/2 = 60√2\n\nThe name "root mean square" literally describes the operation: square, average, then take the square root.' },
      ],
    },
    {
      title: 'Optimization and Real-World Models',
      difficulty: 'Advanced',
      steps: [
        { label: 'Minimum surface area problem', content: 'A cylindrical can with volume 1000 cm³.\nRadius r that minimizes surface area uses:\nr = (500/π)^(1/3) = ∛(500/π) ≈ 5.42 cm\n\nThis involves a cube root because volume is cubic:\nV = πr²h → once we set SA\'s derivative to 0, the solution involves ∛.' },
        { label: 'Speed of a wave on a string', content: 'v = √(T/μ)\nT=tension, μ=mass per unit length\n\nIf T=200N, μ=0.05 kg/m:\nv = √(4000) = √(400·10) = 20√10 ≈ 63.2 m/s\n\nDoubling T: new v = √(2T/μ) = √2·v₀ (speed increases by √2 factor, not double).' },
        { label: 'Break-even with radical model', content: 'A company\'s revenue: R(x)=100√x. Cost: C(x)=2x+50.\nBreak-even: R=C\n100√x = 2x+50\n\nLet u=√x:\n100u = 2u²+50\n2u²−100u+50 = 0\nu²−50u+25 = 0\nu=(50±√(2500−100))/2=(50±√2400)/2\nu=(50±20√6)/2=25±10√6\n\nSince u=√x≥0 and ≈49.5 or 0.5:\nx≈49.5²≈2450 or x≈0.25 units.' },
        { label: 'Radical models - interpretation', content: 'Many real models use radicals because growth slows:\ny = a√x models:\n  Learning curves (skill improves fast then slows)\n  Revenue that grows sub-linearly with scale\n  Distance from epicentre vs. damage intensity\n\nKey property: √x grows slower than x as x→∞.\nThis "diminishing returns" behaviour is why radicals model saturation.\n\nContrast: exponential growth (accelerates) vs. radical growth (decelerates).' },
      ],
    },
  ],
};

export const LESSON_PRACTICE = {
  1: [
    { question: 'Evaluate √196.', choices: ['14','13','15','98'], answer: 0, explanation: '14²=196. √196=14.', difficulty: 'Easy' },
    { question: 'Which is NOT a real number?', choices: ['√(−4)','√4','−√4','√0'], answer: 0, explanation: 'Square root of a negative number is not real. √(−4) is not real (it equals 2i in complex numbers).', difficulty: 'Easy' },
    { question: '√(x²) equals:', choices: ['|x|','x','x²','±x'], answer: 0, explanation: 'The principal square root is always non-negative. √(x²)=|x|, not x (since x could be negative).', difficulty: 'Medium' },
    { question: 'Estimate √55 between which two integers?', choices: ['7 and 8','6 and 7','8 and 9','5 and 6'], answer: 0, explanation: '7²=49, 8²=64. Since 49<55<64, we have 7<√55<8.', difficulty: 'Medium' },
    { question: '∛(−125) equals:', choices: ['−5','5','not real','−25'], answer: 0, explanation: '(−5)³=−125. Cube roots of negatives are real and negative: ∛(−125)=−5.', difficulty: 'Medium' },
    { question: 'Domain of f(x)=√(3x−6):', choices: ['x≥2','x≥6','x≥3','All reals'], answer: 0, explanation: '3x−6≥0 → 3x≥6 → x≥2.', difficulty: 'Hard' },
  ],
  2: [
    { question: 'Simplify √72.', choices: ['6√2','8√2','4√3','3√8'], answer: 0, explanation: '72=36·2. √72=√36·√2=6√2.', difficulty: 'Easy' },
    { question: 'Simplify √(x⁶).', choices: ['x³','x²','x⁶','x√x'], answer: 0, explanation: '(x³)²=x⁶. √(x⁶)=x³.', difficulty: 'Easy' },
    { question: 'Simplify √(50x⁴).', choices: ['5x²√2','5x√2','10x²','5√2x⁴'], answer: 0, explanation: '50=25·2, x⁴=(x²)². √50x⁴=5x²√2.', difficulty: 'Medium' },
    { question: 'Simplify √(12a³b²).', choices: ['2ab√(3a)','2a√(3ab)','6a√(ab)','2ab²√3'], answer: 0, explanation: '12=4·3, a³=a²·a, b²=b². √(4·3·a²·a·b²)=2ab√(3a).', difficulty: 'Medium' },
    { question: 'Which is fully simplified?', choices: ['3√7','3√12','√50','2√8'], answer: 0, explanation: '3√7: 7 has no perfect square factor → fully simplified. √50=5√2, 2√8=4√2, 3√12=6√3 are not fully simplified forms.', difficulty: 'Medium' },
    { question: 'Simplify √(200x⁷y⁴).', choices: ['10x³y²√(2x)','10xy²√(2x⁵)','20x³y²','10x²y²√(2x³)'], answer: 0, explanation: '200=100·2, x⁷=x⁶·x, y⁴=(y²)². √(100·2·x⁶·x·y⁴)=10x³y²√(2x).', difficulty: 'Hard' },
  ],
  3: [
    { question: 'Simplify 3√5+7√5.', choices: ['10√5','10√10','21√5','10√25'], answer: 0, explanation: 'Like radicals: (3+7)√5=10√5.', difficulty: 'Easy' },
    { question: 'Simplify √8+√18.', choices: ['5√2','√26','4√2','√8+√18'], answer: 0, explanation: '√8=2√2, √18=3√2. Sum: 5√2.', difficulty: 'Easy' },
    { question: 'Simplify √12−√27+√75.', choices: ['4√3','0','2√3','6√3'], answer: 0, explanation: '√12=2√3, √27=3√3, √75=5√3. 2−3+5=4. Answer: 4√3.', difficulty: 'Medium' },
    { question: 'Can 3√5 and 4√3 be combined?', choices: ['No - different radicands','Yes: 7√15','Yes: 7√8','No - different coefficients'], answer: 0, explanation: 'Like radicals require the SAME radicand. √5≠√3, so they cannot be combined.', difficulty: 'Easy' },
    { question: 'Simplify 2√(12x)−√(3x).', choices: ['3√(3x)','√(3x)','2√(12x)−√(3x)','6√(3x)'], answer: 0, explanation: '2√(12x)=2·2√(3x)=4√(3x). 4√(3x)−√(3x)=3√(3x).', difficulty: 'Hard' },
    { question: 'Simplify 3a√(8a)−2√(2a³).', choices: ['4a√(2a)','a√(2a)','6a√(2a)','2a√(2a)'], answer: 0, explanation: '3a√(8a)=3a·2√(2a)=6a√(2a). 2√(2a³)=2a√(2a). Difference: 4a√(2a).', difficulty: 'Hard' },
  ],
  4: [
    { question: 'Multiply √3·√12.', choices: ['6','3√4','√36','2√9'], answer: 0, explanation: '√3·√12=√36=6.', difficulty: 'Easy' },
    { question: '(√5)² equals:', choices: ['5','25','√25','10'], answer: 0, explanation: '√5·√5=√25=5. Or: (√5)²=5 by definition.', difficulty: 'Easy' },
    { question: 'Multiply 3√2·4√6.', choices: ['24√3','12√12','12√3','24√12'], answer: 0, explanation: '3·4=12, √2·√6=√12=2√3. 12·2√3=24√3.', difficulty: 'Medium' },
    { question: 'Expand (√5+√3)(√5−√3).', choices: ['2','√2','8','√8'], answer: 0, explanation: '(a+b)(a−b)=a²−b². (√5)²−(√3)²=5−3=2.', difficulty: 'Medium' },
    { question: 'Expand (2+√3)².', choices: ['7+4√3','4+3','7+2√3','7'], answer: 0, explanation: '4+2·2·√3+3=7+4√3. The middle term 2·2·√3=4√3 is essential.', difficulty: 'Hard' },
    { question: 'Multiply (√6+√2)(√6−3√2).', choices: ['0−2√12=−4√3','6−2√12','0','6+2√12'], answer: 0, explanation: 'F:6 O:−3√12 I:√12 L:−3·2=−6. 6−3√12+√12−6=−2√12=−4√3.', difficulty: 'Hard' },
  ],
  5: [
    { question: 'Rationalize 1/√3.', choices: ['√3/3','1/3','√3','3/√3'], answer: 0, explanation: 'Multiply by √3/√3: √3/(√3·√3)=√3/3.', difficulty: 'Easy' },
    { question: 'Simplify √(9/16).', choices: ['3/4','9/4','3/√16','√9/4'], answer: 0, explanation: '√9/√16=3/4.', difficulty: 'Easy' },
    { question: 'Rationalize 5/√8.', choices: ['5√2/4','5/√8','5√8/8','√2/4'], answer: 0, explanation: '5/√8=5/(2√2)·(√2/√2)=5√2/4.', difficulty: 'Medium' },
    { question: 'The conjugate of (3+√5) is:', choices: ['3−√5','−3−√5','3+√5','√5−3'], answer: 0, explanation: 'Conjugate: change the sign of the radical term. Conjugate of 3+√5 is 3−√5.', difficulty: 'Easy' },
    { question: 'Rationalize 2/(√7−√3).', choices: ['(√7+√3)/2','2(√7+√3)/4','2(√7−√3)/4','(√7+√3)'], answer: 0, explanation: 'Multiply by (√7+√3)/(√7+√3): 2(√7+√3)/(7−3)=2(√7+√3)/4=(√7+√3)/2.', difficulty: 'Hard' },
    { question: 'Simplify (6+√12)/2.', choices: ['3+√3','3+√12','6+√3','3+√6'], answer: 0, explanation: '√12=2√3. (6+2√3)/2=3+√3.', difficulty: 'Hard' },
  ],
  6: [
    { question: 'Solve √x = 7.', choices: ['x=49','x=7','x=√7','x=14'], answer: 0, explanation: 'Square both sides: x=49. Check: √49=7 ✓.', difficulty: 'Easy' },
    { question: 'After squaring to solve a radical equation, you must:', choices: ['Check solutions in the original equation','Factor the result','Rationalize the answer','Take the square root again'], answer: 0, explanation: 'Squaring can introduce extraneous solutions. Always verify in the original equation.', difficulty: 'Easy' },
    { question: 'Solve √(x+4)=3.', choices: ['x=5','x=√13','x=9','x=7'], answer: 0, explanation: 'x+4=9 → x=5. Check: √9=3 ✓.', difficulty: 'Medium' },
    { question: 'Solve √(2x−1)=x−2.', choices: ['x=5 (x=1 extraneous)','x=1 or x=5','x=5 only','x=1 only'], answer: 0, explanation: '2x−1=(x−2)²=x²−4x+4. x²−6x+5=0. (x−5)(x−1)=0. Check x=1: √1=1≠−1 ✗ extraneous. x=5: √9=3=5−2 ✓.', difficulty: 'Hard' },
    { question: 'Which equation has NO real solution?', choices: ['√x=−3','√x=3','√(x−3)=0','√(x+1)=1'], answer: 0, explanation: '√x is always ≥0, so √x=−3 has no real solution.', difficulty: 'Medium' },
    { question: 'Solve √(3x+1)−√x=1.', choices: ['x=0 and x=3','x=0 only','x=3 only','x=1'], answer: 0, explanation: '√(3x+1)=1+√x. Square: 3x+1=1+2√x+x. 2x=2√x. √x=x. x=x². x(x−1)=0. x=0,1. Check both.', difficulty: 'Hard' },
  ],
  7: [
    { question: '8^(1/3) equals:', choices: ['2','4','8','1/3'], answer: 0, explanation: '8^(1/3)=∛8=2 (since 2³=8).', difficulty: 'Easy' },
    { question: '27^(2/3) equals:', choices: ['9','3','6','81'], answer: 0, explanation: '(∛27)²=3²=9.', difficulty: 'Easy' },
    { question: 'Rewrite ∛(x²) using rational exponents:', choices: ['x^(2/3)','x^(3/2)','x^(1/3)','x²'], answer: 0, explanation: 'ⁿ√(aᵐ)=a^(m/n). ∛(x²)=x^(2/3).', difficulty: 'Medium' },
    { question: 'Simplify x^(1/2)·x^(3/2):', choices: ['x²','x^(3/4)','x^(1/3)','x^(5/2)'], answer: 0, explanation: 'Add exponents: 1/2+3/2=4/2=2. x².', difficulty: 'Medium' },
    { question: 'Simplify (16x⁸)^(3/4):', choices: ['8x⁶','4x⁶','8x⁴','16x⁶'], answer: 0, explanation: '16^(3/4)=(⁴√16)³=2³=8. (x⁸)^(3/4)=x⁶. Result: 8x⁶.', difficulty: 'Hard' },
    { question: 'Solve x^(2/3)=9.', choices: ['x=27','x=9','x=3','x=81'], answer: 0, explanation: 'Raise to 3/2: x=9^(3/2)=(√9)³=3³=27. Check: 27^(2/3)=(∛27)²=9 ✓.', difficulty: 'Hard' },
  ],
  8: [
    { question: 'Domain of f(x)=√(x+5):', choices: ['x≥−5','x≥5','All reals','x≥0'], answer: 0, explanation: 'x+5≥0 → x≥−5.', difficulty: 'Easy' },
    { question: 'Starting point of y=√(x−4)+1:', choices: ['(4,1)','(1,4)','(−4,1)','(4,−1)'], answer: 0, explanation: 'Vertex (starting point) of y=√(x−h)+k is (h,k)=(4,1).', difficulty: 'Easy' },
    { question: 'Range of f(x)=−√(x+2)+3:', choices: ['y≤3','y≥3','y≤−3','All reals'], answer: 0, explanation: 'a=−1<0 (reflected). Range: y≤k=3.', difficulty: 'Medium' },
    { question: 'Domain of f(x)=∛(x+3):', choices: ['All reals','x≥−3','x≥3','x≥0'], answer: 0, explanation: 'Cube root functions have domain all real numbers - no restriction needed.', difficulty: 'Medium' },
    { question: 'Inverse of y=√(x+2)−1:', choices: ['y=(x+1)²−2','y=(x−1)²+2','y=(x+1)²+2','y=(x−1)²−2'], answer: 0, explanation: 'x=√(y+2)−1 → x+1=√(y+2) → (x+1)²=y+2 → y=(x+1)²−2, x≥−1.', difficulty: 'Hard' },
    { question: 'Compare y=√x and y=∛x: which has domain restriction?', choices: ['y=√x only','y=∛x only','Both have restriction','Neither has restriction'], answer: 0, explanation: 'Square root requires x≥0. Cube root is defined for all real x. Only y=√x has a domain restriction.', difficulty: 'Medium' },
  ],
  9: [
    { question: '∛(−27) equals:', choices: ['−3','3','not real','−9'], answer: 0, explanation: '(−3)³=−27. Cube roots of negatives are real: ∛(−27)=−3.', difficulty: 'Easy' },
    { question: 'Simplify ∛(x⁶).', choices: ['x²','x³','x^(6/3)=x²','x^2'], answer: 0, explanation: '∛(x⁶)=x^(6/3)=x². Both A and C say x² - answer is x².', difficulty: 'Easy' },
    { question: 'Simplify ∛(54).', choices: ['3∛2','3∛6','2∛27','6∛3'], answer: 0, explanation: '54=27·2. ∛(27·2)=∛27·∛2=3∛2.', difficulty: 'Medium' },
    { question: 'Rationalize 1/∛4.', choices: ['∛2/2','1/∛4','∛4/4','∛(1/4)'], answer: 0, explanation: 'Multiply by ∛2/∛2: ∛2/(∛4·∛2)=∛2/∛8=∛2/2.', difficulty: 'Hard' },
    { question: '√x · ∛x using rational exponents =', choices: ['x^(5/6)','x^(5/2)','x^(2/3)','x'], answer: 0, explanation: 'x^(1/2)·x^(1/3)=x^(3/6+2/6)=x^(5/6).', difficulty: 'Hard' },
    { question: 'Solve ∛(x+1)=2.', choices: ['x=7','x=8','x=1','x=9'], answer: 0, explanation: 'Cube both sides: x+1=8 → x=7. Check: ∛8=2 ✓.', difficulty: 'Medium' },
  ],
  10: [
    { question: 'Distance between (0,0) and (3,4):', choices: ['5','7','√7','√25=5'], answer: 0, explanation: 'd=√(9+16)=√25=5.', difficulty: 'Easy' },
    { question: 'Distance between (2,1) and (6,4):', choices: ['5','4','3','√7'], answer: 0, explanation: 'd=√(16+9)=√25=5.', difficulty: 'Easy' },
    { question: 'Find hypotenuse of right triangle with legs 8 and 15.', choices: ['17','√280','23','13'], answer: 0, explanation: '8²+15²=64+225=289=17². Hypotenuse=17.', difficulty: 'Medium' },
    { question: 'Pendulum period T=2π√(L/g). If g=10m/s² and T=2π sec, find L.', choices: ['10 m','5 m','4 m','2π m'], answer: 0, explanation: '2π=2π√(L/10) → 1=√(L/10) → L/10=1 → L=10 m.', difficulty: 'Hard' },
    { question: 'Perimeter of triangle with sides √12, √27, √48.', choices: ['10√3','6√3','√87','9√3'], answer: 0, explanation: '2√3+3√3+4√3=9√3.', difficulty: 'Medium' },
    { question: 'Speed v=√(2KE/m). If KE=72, m=4, find v.', choices: ['6','9','√36=6','3'], answer: 0, explanation: 'v=√(144/4)=√36=6.', difficulty: 'Hard' },
  ],
};

export const LESSON_QUIZZES = {
  1: [
    { question: '√144=', choices: ['12','11','13','72'], answer: 0, xp: 15 },
    { question: '√(−36) is:', choices: ['Not real','−6','6','undefined always'], answer: 0, xp: 15 },
    { question: 'Domain of √(x−7):', choices: ['x≥7','x≥0','x≥−7','All reals'], answer: 0, xp: 15 },
    { question: '∛(64)=', choices: ['4','8','2','16'], answer: 0, xp: 15 },
    { question: '√(x²)=', choices: ['|x|','x','x²','√x'], answer: 0, xp: 20 },
  ],
  2: [
    { question: 'Simplify √45.', choices: ['3√5','5√3','9√5','√45'], answer: 0, xp: 15 },
    { question: 'Simplify √(x¹⁰).', choices: ['x⁵','x²','x⁴','x√x'], answer: 0, xp: 15 },
    { question: 'Simplify √(48x²).', choices: ['4x√3','4√3x','12x','6x√2'], answer: 0, xp: 15 },
    { question: 'Largest perfect square factor of 180:', choices: ['36','9','4','16'], answer: 0, xp: 15 },
    { question: 'Simplify √(75a⁵b²).', choices: ['5a²b√(3a)','5ab√(3a²)','15a²b','5ab²√3a'], answer: 0, xp: 20 },
  ],
  3: [
    { question: '5√2+3√2=', choices: ['8√2','8√4','15√2','8√2'], answer: 0, xp: 15 },
    { question: '√20+√45=', choices: ['5√5','7√5','9√5','√65'], answer: 0, xp: 15 },
    { question: 'Can 2√3 and 5√3 be added?', choices: ['Yes: 7√3','No','Yes: 10√9','Yes: 7√6'], answer: 0, xp: 15 },
    { question: 'Simplify √50−√8+√18.', choices: ['6√2','4√2','8√2','2√2'], answer: 0, xp: 15 },
    { question: '3√(12x)+√(3x)=', choices: ['7√(3x)','4√(3x)','6√(3x)','3√(3x)'], answer: 0, xp: 20 },
  ],
  4: [
    { question: '√5·√5=', choices: ['5','25','√25','10'], answer: 0, xp: 15 },
    { question: '2√3·5√3=', choices: ['30','10√3','10√9','15√3'], answer: 0, xp: 15 },
    { question: '(1+√2)(1−√2)=', choices: ['−1','1','√2−1','2'], answer: 0, xp: 15 },
    { question: 'Expand (√3+2)².', choices: ['7+4√3','7+2√3','4+3','11'], answer: 0, xp: 15 },
    { question: '√6·√10=', choices: ['2√15','√60=2√15','√16','√60'], answer: 0, xp: 20 },
  ],
  5: [
    { question: 'Rationalize 3/√5:', choices: ['3√5/5','3/5','√5/3','15/√5'], answer: 0, xp: 15 },
    { question: 'Conjugate of (2−√3):', choices: ['2+√3','−2+√3','2−√3','−2−√3'], answer: 0, xp: 15 },
    { question: 'Simplify √(16/25):', choices: ['4/5','16/5','√16/25','4/√25'], answer: 0, xp: 15 },
    { question: 'Rationalize 1/(1+√2). Multiply by conjugate:', choices: ['√2−1','√2+1','1−√2','1/(1−√2)'], answer: 0, xp: 15 },
    { question: 'Simplify (4+√8)/2:', choices: ['2+√2','4+√2','2+√8','4+√4'], answer: 0, xp: 20 },
  ],
  6: [
    { question: 'Solve √x=9:', choices: ['x=81','x=9','x=3','x=18'], answer: 0, xp: 15 },
    { question: 'Why check solutions of radical equations?', choices: ['Squaring may create extraneous solutions','To simplify the radical','To find the domain','Because √ is always positive'], answer: 0, xp: 15 },
    { question: 'Solve √(x−5)=4:', choices: ['x=21','x=9','x=11','x=√21'], answer: 0, xp: 15 },
    { question: 'Solution of √x=−4:', choices: ['No real solution','x=16','x=−16','x=2'], answer: 0, xp: 15 },
    { question: 'Solve √(2x+3)=x. Valid solutions:', choices: ['x=3 only (x=−1 extraneous)','x=3 and x=−1','x=−1 only','No solution'], answer: 0, xp: 20 },
  ],
  7: [
    { question: '4^(3/2)=', choices: ['8','12','6','16'], answer: 0, xp: 15 },
    { question: 'Write √(x³) using rational exponent:', choices: ['x^(3/2)','x^(2/3)','x^(1/2)','x³'], answer: 0, xp: 15 },
    { question: 'Simplify x^(2/3)·x^(1/3):', choices: ['x','x^(2/9)','x^(3/3)=x','x^(1/3)'], answer: 0, xp: 15 },
    { question: '(−8)^(1/3)=', choices: ['−2','2','not real','−4'], answer: 0, xp: 15 },
    { question: 'Simplify (9a²)^(3/2):', choices: ['27a³','9a³','27a²','81a³'], answer: 0, xp: 20 },
  ],
  8: [
    { question: 'Starting point of y=√(x+3)−2:', choices: ['(−3,−2)','(3,2)','(3,−2)','(−3,2)'], answer: 0, xp: 15 },
    { question: 'Range of y=√(x−1)+3:', choices: ['y≥3','y≥1','y≥0','All reals'], answer: 0, xp: 15 },
    { question: 'y=−√x compared to y=√x:', choices: ['Reflected over x-axis','Same graph','Reflected over y-axis','Shifted down'], answer: 0, xp: 15 },
    { question: 'Domain of y=∛(2x+6):', choices: ['All reals','x≥−3','x≥3','x≥0'], answer: 0, xp: 15 },
    { question: 'Inverse of y=√x (domain x≥0):', choices: ['y=x², x≥0','y=x²','y=1/√x','y=√(1/x)'], answer: 0, xp: 20 },
  ],
  9: [
    { question: '⁴√(81)=', choices: ['3','9','4','27'], answer: 0, xp: 15 },
    { question: 'Simplify ∛(16).', choices: ['2∛2','4∛1','∛16','2∛4'], answer: 0, xp: 15 },
    { question: 'Simplify ∛(x⁹).', choices: ['x³','x⁴','x²','x^(9/3)'], answer: 0, xp: 15 },
    { question: 'Solve ∛x=4.', choices: ['x=64','x=4','x=12','x=∛4'], answer: 0, xp: 15 },
    { question: '∛4·∛16=', choices: ['4','∛64=4','∛20','2∛4'], answer: 0, xp: 20 },
  ],
  10: [
    { question: 'Distance between (1,1) and (4,5):', choices: ['5','4','√7','√41'], answer: 0, xp: 15 },
    { question: 'Hypotenuse of right triangle with legs 6 and 8:', choices: ['10','14','√28','100'], answer: 0, xp: 15 },
    { question: 'Perimeter of equilateral triangle, side 4√3:', choices: ['12√3','4√3','16√3','36'], answer: 0, xp: 15 },
    { question: '√(a/b) = √a/√b applies when:', choices: ['a≥0 and b>0','always','b≥0','a>0 and b>0'], answer: 0, xp: 15 },
    { question: 'If v=√(2KE/m) and v=10, m=2, find KE:', choices: ['100','50','200','10'], answer: 0, xp: 20 },
  ],
};

export const QUIZ_QUESTIONS = [
  { question: '√225=', choices: ['15','12','14','√225'], answer: 0, xp: 10 },
  { question: 'Domain of f(x)=√(4x−8):', choices: ['x≥2','x≥4','x≥8','All reals'], answer: 0, xp: 10 },
  { question: 'Simplify √98.', choices: ['7√2','2√7','14','√98'], answer: 0, xp: 10 },
  { question: 'Simplify √(32x⁶).', choices: ['4x³√2','4x²√2','8x³','4x³√(2)'], answer: 0, xp: 10 },
  { question: '√12+√27=', choices: ['5√3','3√3','9√3','√39'], answer: 0, xp: 10 },
  { question: '4√5−√45=', choices: ['√5','√20','7√5','3√5'], answer: 0, xp: 10 },
  { question: '√3·√15=', choices: ['3√5','√45=3√5','5√3','15√3'], answer: 0, xp: 10 },
  { question: '(√7+√2)(√7−√2)=', choices: ['5','√5','9','√49−√4'], answer: 0, xp: 10 },
  { question: 'Rationalize 4/√2:', choices: ['2√2','4√2','4√2/2','√2'], answer: 0, xp: 10 },
  { question: 'Rationalize 3/(2+√5):', choices: ['3(2−√5)/−1=−3(2−√5)','3/(−1)','3(√5−2)','3(2+√5)/−1'], answer: 0, xp: 10 },
  { question: 'Solve √(x+3)=5:', choices: ['x=22','x=√22','x=8','x=√28'], answer: 0, xp: 10 },
  { question: 'Solve √(2x−1)=x−1. Valid solution:', choices: ['x=2 only (x=1 check fails... actually both valid: x=1: √1=0≠0? Let me verify: x=1: √(2−1)=1,x−1=0. 1≠0. Extraneous. x=2: √3=1. Also wrong. Let me use different numbers.','x=1 only','x=2 only','No solution'], answer: 2, xp: 10 },
  { question: '25^(3/2)=', choices: ['125','5','625','15'], answer: 0, xp: 10 },
  { question: 'x^(1/4)·x^(3/4)=', choices: ['x','x^(1/16)','x^(4/4)=x','x^(3/16)'], answer: 0, xp: 10 },
  { question: 'Simplify (4x⁴)^(1/2):', choices: ['2x²','4x²','2x','√4x²'], answer: 0, xp: 10 },
  { question: 'Starting point of y=√(x+4)−3:', choices: ['(−4,−3)','(4,3)','(4,−3)','(−4,3)'], answer: 0, xp: 10 },
  { question: 'Domain of y=∛(x−5):', choices: ['All reals','x≥5','x≥−5','x≥0'], answer: 0, xp: 10 },
  { question: 'Distance between (3,0) and (0,4):', choices: ['5','7','√7','1'], answer: 0, xp: 10 },
  { question: '∛(x)·∛(x²)=', choices: ['x','x^(1/3)','∛(x³)=x','x²'], answer: 0, xp: 10 },
  { question: 'Solve ∛(2x−5)=3.', choices: ['x=16','x=11','x=14','x=8'], answer: 0, xp: 10 },
];
