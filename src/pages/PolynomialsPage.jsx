import { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { useAppContext } from '../context/AppContext.jsx';
import { ACTIONS } from '../context/appReducer.js';
import { HEART_TOKEN_COST } from '../data/constants.js';
import { LESSONS_LIST, LESSON_EXAMPLES, LESSON_PRACTICE, LESSON_QUIZZES, QUIZ_QUESTIONS } from '../data/polynomialsData.js';

// ─── LESSON CONCEPT DATA ─────────────────────────────────────────────────────
const LESSON_CONTENT = {
  1: {
    badge: 'Core Concept', badgeBg: '#dbeafe', badgeColor: '#1d4ed8',
    intro: 'A polynomial is a mathematical expression made up of terms, where each term is a product of a coefficient and one or more variables raised to whole-number exponents. Understanding the vocabulary is the foundation for every operation in this unit.',
    paragraphs: [
      'A polynomial is a sum of terms of the form axⁿ, where a is any real number (the coefficient), x is the variable, and n is a non-negative integer (the exponent). Terms are separated by addition or subtraction. A single term is a monomial. Two terms form a binomial. Three terms form a trinomial. Four or more terms are simply called a polynomial. The degree of a single term is the exponent. The degree of a polynomial is the highest degree among all its terms.',
      'Standard form organises terms from the highest degree to the lowest. The term with the highest degree is the leading term, and its coefficient is the leading coefficient. In 5x³ − 2x² + x − 7, the leading term is 5x³, the leading coefficient is 5, and the degree is 3. Writing polynomials in standard form makes every operation - addition, subtraction, and multiplication - easier to organise and verify.',
      'Evaluating a polynomial means substituting a specific number for the variable and computing the result. For P(x) = 2x² − 3x + 1, P(4) = 2(16) − 3(4) + 1 = 32 − 12 + 1 = 21. This skill connects algebraic expressions to real numbers and is used to verify the result of every polynomial operation - if your answer gives the same value as the original at a test point, it is almost certainly correct.',
    ],
    greenTitle: '✅ Polynomial vocabulary:',
    greenItems: ['Monomial: 1 term  |  Binomial: 2  |  Trinomial: 3', 'Degree = highest exponent in the polynomial', 'Standard form: highest degree term first', 'Leading coefficient = coefficient of the highest-degree term'],
    redTitle: '❌ Common errors:',
    redItems: ['Calling 5x + 3x² standard form (must reorder: 3x² + 5x)', 'Confusing degree with the number of terms', 'Forgetting that a constant like 7 has degree 0', 'Treating x + x as x² (it is 2x - addition, not exponentiation)'],
    visualIcon: '🧮', visualTitle: 'Anatomy of a polynomial',
    visualEquation: '4x³ − 2x² + 7x − 1 : degree 3, leading coeff 4',
    visualBody: 'Each term has a coefficient and an exponent. The polynomial is named by its degree and number of terms.',
    insightTitle: 'Evaluate to verify everything',
    insightBody: 'After any polynomial operation, substitute x = 1 or x = 2 into both the original and the result. If they match, you are almost certainly right. This 5-second check catches sign errors, missing terms, and arithmetic mistakes before they cost marks.',
  },
  2: {
    badge: 'Adding Polynomials', badgeBg: '#d1fae5', badgeColor: '#065f46',
    intro: 'Adding polynomials means combining like terms - terms that share the same variable raised to the same power. The variable part is never changed; only the coefficients are added.',
    paragraphs: [
      'Like terms have identical variable parts. 3x² and −7x² are like terms (both x²) and can be combined: 3x² + (−7x²) = −4x². But 3x² and 5x³ are unlike terms - different exponents - and cannot be combined. 3x² and 5y² are unlike terms - different variables. The key check is: do the variable parts match exactly? If yes, add the coefficients and keep the variable part unchanged.',
      'The vertical method aligns like terms in columns before adding. Write each polynomial on a separate line, lining up terms of the same degree. Then add column by column, just like adding whole numbers in columns. When a polynomial is missing a term of a particular degree, leave that column blank or write 0x^n as a placeholder. This prevents accidentally adding unlike terms together.',
      'The horizontal method groups like terms using parentheses and the commutative property of addition. Rewrite the sum, collect all terms of the same degree in parentheses, then simplify each group. Both methods give identical results - choose whichever you find more intuitive. The horizontal method is faster for simple problems; the vertical method is safer for polynomials with many terms or missing degrees.',
    ],
    greenTitle: '✅ Adding polynomials correctly:',
    greenItems: ['Combine ONLY like terms (same variable, same exponent)', 'Add the coefficients - variable part stays the same', 'The degree of the sum ≤ degree of the higher-degree polynomial', 'Verify by evaluating both expressions at x = 1'],
    redTitle: '❌ Addition errors:',
    redItems: ['Combining unlike terms: 3x² + 5x ≠ 8x³', 'Adding exponents: x² + x³ ≠ x⁵ (only for multiplication!)', 'Dropping terms without like pairs', 'Forgetting a term when collecting horizontally'],
    visualIcon: '➕', visualTitle: 'Combining like terms',
    visualEquation: '(3x² + 5x) + (x² − 2x) = (3+1)x² + (5−2)x = 4x² + 3x',
    visualBody: 'Only the coefficients change. The variable part x² stays x² after combining. x and x combine to give coefficients summed, not exponents.',
    insightTitle: 'Like terms: same variable, same power - period',
    insightBody: 'Before combining any two terms, ask two questions: (1) Are the variables the same letter? (2) Are the exponents the same number? If both answers are yes, the terms are like and can be combined by adding coefficients. If either answer is no, leave the terms separate.',
  },
  3: {
    badge: 'Subtracting Polynomials', badgeBg: '#fef3c7', badgeColor: '#b45309',
    intro: 'Subtracting polynomials requires one additional step before combining like terms: distribute the negative sign to every term of the polynomial being subtracted. Skipping this step - or applying it to only some terms - is the single most common polynomial error.',
    paragraphs: [
      'Subtraction is addition of the opposite. (A) − (B) = A + (−B). Distributing −1 to every term of B means: every positive term becomes negative and every negative term becomes positive. For (x² + 5x − 3) − (2x² − x + 4): distribute the negative to get x² + 5x − 3 − 2x² + x − 4. Then combine like terms: (x² − 2x²) + (5x + x) + (−3 − 4) = −x² + 6x − 7.',
      'The parentheses are not optional notation - they signal that the entire second polynomial is being subtracted. Removing the parentheses without distributing the negative first is the fundamental error: x² + 5x − 3 − 2x² − x + 4 gives −x² + 4x + 1, which is wrong. Every minus sign in the second polynomial actually represents its original sign flipped.',
      'The column (vertical) method is especially safe for subtraction. Write the first polynomial on top, align the second below it, and then change the sign of every term of the second polynomial before adding. This "change the signs, then add" strategy is identical to what you do when subtracting integers using the additive inverse - it is the same concept, just applied to multi-term expressions.',
    ],
    greenTitle: '✅ Subtraction process:',
    greenItems: ['Distribute −1 to EVERY term of the second polynomial', 'Every sign in the second polynomial flips', 'Then add like terms normally', 'Verify: substitute x = 0 and x = 1 into both forms'],
    redTitle: '❌ Subtraction errors:',
    redItems: ['Distributing the negative to only the first term of the second polynomial', 'Dropping the parentheses without changing signs', 'Forgetting: −(−x) = +x (double negative)', 'Not distributing to the constant term'],
    visualIcon: '➖', visualTitle: 'Distribute the negative - every term',
    visualEquation: '−(3x² − x + 2) = −3x² + x − 2   ← ALL signs flip',
    visualBody: 'The negative distributes to every term inside: positive becomes negative, negative becomes positive. No exceptions.',
    insightTitle: 'Underline the second polynomial before subtracting',
    insightBody: 'Circle or underline every term of the polynomial being subtracted. Before removing the parentheses, physically write the flipped sign next to each underlined term. This visual step forces you to address every term and prevents the most common subtraction error.',
  },
  4: {
    badge: 'Multiplying Monomials', badgeBg: '#ede9fe', badgeColor: '#7c3aed',
    intro: 'Multiplying two monomials combines two skills already mastered: multiplying real numbers and applying the Product of Powers exponent rule. The result is always a single monomial.',
    paragraphs: [
      'To multiply two monomials: (1) multiply the numerical coefficients using real-number arithmetic, and (2) apply the Product of Powers Rule to each variable: for the same base, add the exponents. For (4x²y)(−3xy³): coefficients give 4 × (−3) = −12; x-terms give x² · x = x³; y-terms give y · y³ = y⁴. Result: −12x³y⁴. Handle each base independently - the rule for x does not interfere with the rule for y.',
      'The Power of a Product Rule extends this to cases where a monomial is raised to a power: (2x³)⁴ = 2⁴ · (x³)⁴ = 16x¹². Every factor inside the parentheses receives the outer exponent - the coefficient too, not just the variable. Forgetting to raise the coefficient to the power is the most common error when applying this rule.',
      'When three or more monomials are multiplied, the process is the same: collect all coefficients and multiply them together, then apply the product rule to each variable base. For (2x)(3x²)(x⁴): coefficient product = 6; x-exponent sum = 1 + 2 + 4 = 7; result = 6x⁷. Commutativity and associativity allow you to regroup factors in any convenient order.',
    ],
    greenTitle: '✅ Monomial multiplication steps:',
    greenItems: ['Multiply the coefficients (include negative signs!)', 'Add exponents for matching variable bases (Product Rule)', 'Apply power rule before product rule if needed', 'Handle each variable base independently'],
    redTitle: '❌ Monomial errors:',
    redItems: ['Adding coefficients instead of multiplying them', 'Multiplying exponents when multiplying (only for power rule)', 'Forgetting to cube/square the coefficient in (ax)ⁿ', 'Combining x-terms with y-terms: x² · y³ ≠ x²y⁵ or (xy)⁵'],
    visualIcon: '×', visualTitle: 'Coefficient × coefficient, then exponent + exponent',
    visualEquation: '(4x²)(3x⁵) = (4·3)x²⁺⁵ = 12x⁷',
    visualBody: 'Two completely separate operations: multiply the numbers, add the exponents. Do not confuse which rule applies where.',
    insightTitle: 'Coefficients multiply; exponents add - never swap these',
    insightBody: 'The most reliable way to avoid errors: say out loud "multiply the numbers, add the exponents" for every problem. After a few dozen repetitions, the rule becomes instinctive and you stop accidentally adding coefficients or multiplying exponents.',
  },
  5: {
    badge: 'Monomial × Polynomial', badgeBg: '#fee2e2', badgeColor: '#b91c1c',
    intro: 'Multiplying a monomial by a polynomial uses the Distributive Property: multiply the monomial by every single term of the polynomial. There are no exceptions - every term gets multiplied.',
    paragraphs: [
      'The Distributive Property states a(b + c + d + …) = ab + ac + ad + …. To multiply a monomial by a polynomial, apply this property term by term. For 3x(2x² − 5x + 4): multiply 3x by 2x² to get 6x³; multiply 3x by −5x to get −15x²; multiply 3x by 4 to get 12x. The result is 6x³ − 15x² + 12x. A polynomial with n terms produces n products before simplification.',
      'When the monomial has a negative coefficient, extra care is required. For −2x(x² + 3x − 1): the product of −2x and x² is −2x³; the product of −2x and +3x is −6x²; the product of −2x and −1 is +2x. The double negative in the last term is critical - many students leave it as −2x, losing 2 marks. Distributing a negative monomial flips the sign of every term in the polynomial.',
      'This skill appears in geometry when computing areas. If a rectangle has width w and length P(x), its area is w · P(x). The resulting polynomial describes how area scales with x. It also appears in simplifying expressions within larger algebraic problems. Mastering this prepares you directly for FOIL (two binomials), since FOIL is just distributing a binomial - distributing each of its terms, which you already know how to do.',
    ],
    greenTitle: '✅ Monomial × polynomial process:',
    greenItems: ['Multiply the monomial by EVERY term in the polynomial', 'Use monomial multiplication rules for each product', 'A negative monomial flips every sign in the polynomial', 'The result has the same number of terms as the original polynomial'],
    redTitle: '❌ Distribution errors:',
    redItems: ['Multiplying only the first term of the polynomial', 'Forgetting to distribute to the constant term', 'Losing the sign when the monomial is negative', 'Thinking the result is a polynomial with fewer terms (terms don\'t combine unless like)'],
    visualIcon: '📤', visualTitle: 'Every term gets the monomial',
    visualEquation: '3x(x² − 4x + 2) = 3x³ − 12x² + 6x',
    visualBody: 'The 3x arrow points to every term. Three terms in → three terms out. No term escapes the distribution.',
    insightTitle: 'Count the arrows before you finish',
    insightBody: 'After distributing, count the terms in your answer. The count must match the number of terms in the polynomial you distributed into. If the polynomial had 4 terms and your answer has 3, you missed a term. This counting check takes one second and catches distribution errors immediately.',
  },
  6: {
    badge: 'FOIL Method', badgeBg: '#ecfdf5', badgeColor: '#059669',
    intro: 'FOIL is a systematic method for multiplying two binomials. It ensures that every term of the first binomial is multiplied by every term of the second, producing four products that are then combined.',
    paragraphs: [
      'FOIL stands for First, Outer, Inner, Last - describing the four pairs of terms to multiply in (a + b)(c + d). First: a·c. Outer: a·d. Inner: b·c. Last: b·d. Combining gives ac + ad + bc + bd. For like terms (which usually occur in the middle two products), combine before writing the final answer. FOIL is a memory device for a specific case of the Distributive Property applied twice: first distribute (a+b) into c, then into d.',
      'The outer and inner products (terms 2 and 3) are usually like terms when both binomials have single-variable terms - they combine into one middle term. For (x + p)(x + q) = x² + (p+q)x + pq: the coefficient of x is the SUM of the constants, and the constant term is the PRODUCT of the constants. This pattern (sum and product) is fundamental to factoring trinomials in the next unit.',
      'Watch carefully when either binomial has a negative term. In (2x − 3)(x + 4): F = 2x², O = 8x, I = −3x, L = −12. Combine: 2x² + (8x − 3x) − 12 = 2x² + 5x − 12. A sign error in any one of the four products corrupts the whole answer. For the inner product, write (−3)(x) = −3x explicitly - do not skip the sign.',
    ],
    greenTitle: '✅ FOIL checklist:',
    greenItems: ['F - First terms multiplied', 'O - Outer terms multiplied', 'I - Inner terms multiplied', 'L - Last terms multiplied; then combine like terms'],
    redTitle: '❌ FOIL errors:',
    redItems: ['Forgetting the Outer or Inner product (getting only 3 products)', 'Sign error on the Inner product when a term is negative', 'Not combining the Outer + Inner like terms at the end', 'Using FOIL on expressions that are NOT two binomials'],
    visualIcon: '🔀', visualTitle: 'The four FOIL products',
    visualEquation: '(x+3)(x+5): F=x², O=5x, I=3x, L=15 → x²+8x+15',
    visualBody: 'Four separate multiplications, then combine the middle two (Outer + Inner). The result is always a trinomial for distinct linear binomials.',
    insightTitle: 'FOIL is just double distribution',
    insightBody: 'FOIL is the Distributive Property applied twice: (a+b)(c+d) = a(c+d) + b(c+d) = ac+ad+bc+bd. Thinking of it this way means you never need to memorise FOIL separately - it follows from distribution you already know. For polynomials larger than binomials, use full distribution (not FOIL).',
  },
  7: {
    badge: 'Difference of Squares', badgeBg: '#f0f9ff', badgeColor: '#0369a1',
    intro: 'The Difference of Squares identity (a + b)(a − b) = a² − b² is the most efficient product pattern in algebra. Recognising it lets you skip FOIL entirely and write the answer in one step.',
    paragraphs: [
      'The pattern activates when two binomials share the same two terms but have opposite signs: one has a sum (a + b) and the other has a difference (a − b). When you FOIL this, the outer product is +ab and the inner product is −ab - they cancel completely, leaving only the difference of the squares of the first and last terms. Result: a² − b².',
      'Recognising the pattern requires checking three conditions: (1) the two binomials have the same first term, (2) the two binomials have the same second term, and (3) the signs are opposite (+/−). If all three are met, apply the identity instantly. The result is always a binomial: the square of the first term minus the square of the second term. There is no middle term.',
      'The pattern extends to any algebraic expression in the role of a or b. For (x² + 5)(x² − 5): a = x², b = 5; result = x⁴ − 25. For (3a + 4b)(3a − 4b): a = 3a, b = 4b; result = 9a² − 16b². This flexibility makes the difference of squares one of the most useful identities in algebra, trigonometry, and calculus.',
    ],
    greenTitle: '✅ Difference of squares pattern:',
    greenItems: ['(a+b)(a−b) = a² − b²  - always just two terms', 'Requires: same first term, same second term, opposite signs', 'Square each part separately - no middle term', 'Works for any expression in the a or b position'],
    redTitle: '❌ Difference of squares errors:',
    redItems: ['Applying to (a+b)(a+b) - BOTH must have same sign pattern', 'Forgetting to square the coefficient: (3x+2)(3x−2) ≠ x²−4', 'Writing a middle term that should cancel: (x+5)(x−5) ≠ x²−10x−25', 'Confusing with perfect square trinomial'],
    visualIcon: '◻️', visualTitle: 'Cancellation of the middle term',
    visualEquation: '(x+7)(x−7): outer +7x, inner −7x → cancel → x²−49',
    visualBody: 'The outer and inner products are always equal and opposite. They cancel - leaving only the difference of two perfect squares.',
    insightTitle: 'Spot it, skip FOIL',
    insightBody: 'Train yourself to look for the (a+b)(a−b) pattern BEFORE reaching for FOIL. Same first term? Same second term? Opposite signs? If yes - write a² − b² immediately. This shortcut becomes especially powerful when factoring polynomials in the next unit.',
  },
  8: {
    badge: 'Perfect Square Trinomials', badgeBg: '#fdf4ff', badgeColor: '#7c3aed',
    intro: 'A perfect square trinomial results from squaring a binomial. The pattern produces a predictable three-term result: first term squared, twice the product of both terms, second term squared.',
    paragraphs: [
      'Two perfect square identities: (a + b)² = a² + 2ab + b² and (a − b)² = a² − 2ab + b². Both produce three terms. The first and last terms are perfect squares of a and b respectively. The middle term is twice the product of a and b - positive for (a+b)² and negative for (a−b)². The last term is ALWAYS positive in both cases, because squaring any quantity produces a positive result.',
      'To apply the identity, identify a and b from the binomial being squared. For (5x + 3)²: a = 5x, b = 3. Compute a² = 25x², 2ab = 30x, b² = 9. Result: 25x² + 30x + 9. Verify by FOIL: 25x² + 15x + 15x + 9 = 25x² + 30x + 9 ✓. The middle term 2ab is where most errors occur - especially when coefficients are involved in both a and b.',
      'The most persistent error with (a − b)² is writing a² − b² instead. This confuses the difference of squares pattern (multiplication of two different binomials) with the perfect square (squaring a single binomial). (a − b)² always has three terms; (a+b)(a−b) always has two terms. The number of terms distinguishes the results instantly.',
    ],
    greenTitle: '✅ Perfect square formulas:',
    greenItems: ['(a+b)² = a² + 2ab + b²  (3 terms, all positive)', '(a−b)² = a² − 2ab + b²  (3 terms, last positive)', 'Middle term = 2 × (first term) × (last term)', 'Last term is always POSITIVE - squaring removes negatives'],
    redTitle: '❌ Perfect square errors:',
    redItems: ['(a+b)² = a² + b²  (WRONG - missing the middle term 2ab)', '(a−b)² = a² − b²  (WRONG - that is difference of squares!)', 'Getting the sign of the middle term wrong', 'Forgetting to square the coefficient of a or b'],
    visualIcon: '⬛', visualTitle: 'Geometric proof of (a+b)²',
    visualEquation: '(a+b)² = a² + ab + ab + b² = a² + 2ab + b²',
    visualBody: 'Think of a square with side (a+b). It contains four regions: a square of side a, a square of side b, and two rectangles of sides a and b. Total area: a² + 2ab + b².',
    insightTitle: 'The middle term is 2ab - not ab',
    insightBody: 'The middle term of a perfect square trinomial is TWICE the product. Students consistently write ab instead of 2ab. Say it aloud every time: "2 times a times b." At x = 1, check: (1+b)² should equal 1 + 2b + b². If your middle coefficient is not 2b, you missed the factor of 2.',
  },
  9: {
    badge: 'Multiplying Any Two Polynomials', badgeBg: '#fff7ed', badgeColor: '#c2410c',
    intro: 'When multiplying polynomials larger than two binomials, the Distributive Property scales up: every term of the first polynomial multiplies every term of the second. The total number of products before combining equals m × n, where m and n are the numbers of terms.',
    paragraphs: [
      'The systematic method: multiply every term of the first polynomial by each term of the second polynomial in turn, recording all products, then collect like terms. For (x + 2)(x² + 3x + 4): distribute x through the trinomial to get x³ + 3x² + 4x; distribute 2 through the trinomial to get 2x² + 6x + 8. Combine: x³ + 5x² + 10x + 8. Total products before combining: 2 × 3 = 6. Total terms after combining: 4 (since no like terms between the two distribution steps remain).',
      'The vertical (column) method mirrors long multiplication with integers. Write one polynomial on top, the other below. Multiply the top polynomial by each term of the bottom polynomial, shifting each partial result one degree to the left (just as you shift one place left in integer long multiplication). Then add all partial products, aligning like-degree terms in columns. This method is the most reliable for products of polynomials with 3 or more terms each.',
      'A powerful result: the degree of the product equals the sum of the degrees of the factors. A degree-2 polynomial times a degree-3 polynomial always produces a degree-5 polynomial. The leading term of the product is always the product of the leading terms of the factors. These two facts let you predict and verify the structure of the answer before doing all the arithmetic.',
    ],
    greenTitle: '✅ Multiplying polynomial strategy:',
    greenItems: ['Every term of P₁ multiplies every term of P₂ (m×n total products)', 'Degree of product = degree of P₁ + degree of P₂', 'Leading term = product of the two leading terms', 'Collect like-degree terms carefully after all products are listed'],
    redTitle: '❌ Multi-term multiplication errors:',
    redItems: ['Missing some of the m×n cross-products', 'Misaligning like-degree terms when collecting', 'Assuming FOIL works for three-term polynomials (it does not)', 'Not verifying the leading term and constant term at minimum'],
    visualIcon: '🔢', visualTitle: 'Systematic distribution: every × every',
    visualEquation: '(x+2)(x²+3x+1): x distributes, then 2 distributes → 6 products',
    visualBody: 'First term of the first polynomial distributes: x·x², x·3x, x·1. Second term distributes: 2·x², 2·3x, 2·1. Six products total. Then combine.',
    insightTitle: 'Count products before combining',
    insightBody: 'Before combining, count all the products you wrote. For a binomial times a trinomial, you must have exactly 6 products listed. If you have 5, you missed one. If you have 7, you duplicated one. This count takes two seconds and prevents the most expensive polynomial multiplication error.',
  },
  10: {
    badge: 'Applications', badgeBg: '#f0fdf4', badgeColor: '#15803d',
    intro: 'Polynomial expressions model real-world quantities including area, volume, revenue, and sequences. The ability to set up and simplify polynomial expressions from context is essential in algebra and every field that uses mathematics.',
    paragraphs: [
      'Geometric applications: the area of a rectangle is length × width. When one or both dimensions are polynomial expressions, the area is found by polynomial multiplication. A rectangle with length (3x + 5) and width (x + 2) has area (3x + 5)(x + 2) = 3x² + 11x + 10. The variable x often represents a quantity that can change - the resulting polynomial gives area as a function of x. Volume adds another dimension, often requiring a three-factor product that produces a cubic polynomial.',
      'Business applications: revenue equals price times quantity. If price is P(x) and quantity is Q(x), revenue is P(x)·Q(x). Profit is revenue minus cost, which requires subtracting polynomials. These quadratic or higher-degree polynomial models appear in economics and business mathematics. The break-even point (profit = 0) connects to root-finding, which is a major application of factoring in the next unit.',
      'Number theory applications: polynomial algebra proves general results about integers. Proving that (n+1)² − n² = 2n+1 shows that the difference of consecutive perfect squares is always odd. Proving that n(n+1)(n+2) is divisible by 6 uses the structure of three consecutive integers and polynomial expansion. These applications demonstrate that algebra is not just a tool for computation - it is a language for proving universal mathematical truths.',
    ],
    greenTitle: '✅ Application strategy:',
    greenItems: ['Read the problem and identify what expression represents the unknown', 'Write the polynomial expression for each quantity', 'Perform the required operation (add, subtract, multiply)', 'Evaluate at a specific value to check your model'],
    redTitle: '⚠️ Application errors:',
    redItems: ['Multiplying when addition is needed (perimeter vs. area)', 'Forgetting to subtract to find profit (Revenue − Cost)', 'Not interpreting the result in context (what do the coefficients mean?)', 'Stopping at the expanded form without answering the actual question'],
    visualIcon: '💼', visualTitle: 'Area model for polynomial multiplication',
    visualEquation: 'Area = (x+3)(x+2) = x²+5x+6 - each sub-rectangle contributes a term',
    visualBody: 'The rectangle is split into four sub-regions: x², 2x, 3x, 6. Their sum is the area polynomial.',
    insightTitle: 'Polynomials answer "how much as a function of x?"',
    insightBody: 'In every application, the variable x represents something concrete: time, quantity, distance, or price. The polynomial answer is a formula that computes the answer for any value of x - not just one specific value. Always label what x represents before starting, and always interpret the final polynomial with those units in mind.',
  },
};

// ─── SVG VISUALS ─────────────────────────────────────────────────────────────
const GV='M0,0V200 M20,0V200 M40,0V200 M60,0V200 M80,0V200 M100,0V200 M120,0V200 M140,0V200 M160,0V200 M180,0V200 M200,0V200 M220,0V200 M240,0V200 M260,0V200 M280,0V200';
const GH='M0,20H280 M0,40H280 M0,60H280 M0,80H280 M0,120H280 M0,140H280 M0,160H280 M0,180H280';

const LESSON_VISUALS = {
  1:(
    <svg width="100%" viewBox="0 0 280 200" style={{display:'block',borderRadius:8}}>
      <rect width="280" height="200" fill="#eff6ff"/>
      <text x={140} y={16} textAnchor="middle" fontSize={10} fontWeight={700} fill="#1e40af" fontFamily="sans-serif">Anatomy of a Polynomial</text>
      <rect x={8} y={26} width={264} height={26} rx={6} fill="white" stroke="#bfdbfe" strokeWidth={1.5}/>
      <text x={140} y={43} textAnchor="middle" fontSize={13} fontWeight={800} fill="#1e293b" fontFamily="monospace">4x³ − 2x² + 7x − 1</text>
      {[['4','x³','Degree 3','#2563eb','34'],['−2','x²','Degree 2','#7c3aed','94'],['7','x','Degree 1','#059669','150'],['−1','','Degree 0','#b45309','210']].map(([c,v,d,col,x])=>(
        <g key={d}>
          <rect x={Number(x)-24} y={62} width={48} height={52} rx={6} fill="white" stroke={col} strokeWidth={1.5}/>
          <text x={x} y={78} textAnchor="middle" fontSize={10} fontWeight={700} fill={col} fontFamily="monospace">{c}{v}</text>
          <text x={x} y={92} textAnchor="middle" fontSize={7} fill="#6b7280" fontFamily="sans-serif">coeff: {c}</text>
          <text x={x} y={105} textAnchor="middle" fontSize={7} fill={col} fontFamily="sans-serif">{d}</text>
        </g>
      ))}
      <rect x={8} y={126} width={264} height={18} rx={5} fill="#dbeafe"/>
      <text x={140} y={138} textAnchor="middle" fontSize={8} fontWeight={700} fill="#1d4ed8" fontFamily="sans-serif">Degree = 3 (highest)  |  Leading coefficient = 4  |  4 terms → Polynomial</text>
      <rect x={8} y={150} width={264} height={18} rx={5} fill="#d1fae5"/>
      <text x={140} y={162} textAnchor="middle" fontSize={8} fontWeight={700} fill="#166534" fontFamily="sans-serif">Standard form: highest degree first ✓</text>
      <rect x={8} y={174} width={264} height={18} rx={5} fill="#fef3c7"/>
      <text x={140} y={186} textAnchor="middle" fontSize={8} fill="#b45309" fontFamily="sans-serif">Evaluate P(2): 4(8)−2(4)+7(2)−1 = 32−8+14−1 = 37</text>
    </svg>
  ),
  2:(
    <svg width="100%" viewBox="0 0 280 200" style={{display:'block',borderRadius:8}}>
      <rect width="280" height="200" fill="#f0fdf4"/>
      <text x={140} y={16} textAnchor="middle" fontSize={10} fontWeight={700} fill="#166534" fontFamily="sans-serif">Adding Polynomials - Column Method</text>
      <rect x={20} y={28} width={240} height={20} rx={4} fill="white" stroke="#86efac" strokeWidth={1}/>
      <text x={80} y={42} textAnchor="middle" fontSize={10} fontWeight={700} fill="#1e293b" fontFamily="monospace">3x² + 5x − 2</text>
      <rect x={20} y={52} width={240} height={20} rx={4} fill="white" stroke="#86efac" strokeWidth={1}/>
      <text x={14} y={66} fontSize={14} fontWeight={800} fill="#059669">+</text>
      <text x={80} y={66} textAnchor="middle" fontSize={10} fontWeight={700} fill="#1e293b" fontFamily="monospace"> x² − 3x + 7</text>
      <line x1={20} y1={76} x2={260} y2={76} stroke="#059669" strokeWidth={2}/>
      <rect x={20} y={82} width={240} height={22} rx={4} fill="#dcfce7"/>
      <text x={80} y={97} textAnchor="middle" fontSize={11} fontWeight={800} fill="#166534" fontFamily="monospace">4x² + 2x + 5</text>
      <rect x={20} y={116} width={70} height={36} rx={5} fill="#dbeafe"/>
      <text x={55} y={130} textAnchor="middle" fontSize={8} fontWeight={700} fill="#1d4ed8" fontFamily="sans-serif">x²-terms</text>
      <text x={55} y={144} textAnchor="middle" fontSize={9} fontWeight={700} fill="#1d4ed8" fontFamily="monospace">3+1=4</text>
      <rect x={105} y={116} width={70} height={36} rx={5} fill="#ede9fe"/>
      <text x={140} y={130} textAnchor="middle" fontSize={8} fontWeight={700} fill="#7c3aed" fontFamily="sans-serif">x-terms</text>
      <text x={140} y={144} textAnchor="middle" fontSize={9} fontWeight={700} fill="#7c3aed" fontFamily="monospace">5+(−3)=2</text>
      <rect x={190} y={116} width={70} height={36} rx={5} fill="#fef3c7"/>
      <text x={225} y={130} textAnchor="middle" fontSize={8} fontWeight={700} fill="#b45309" fontFamily="sans-serif">constants</text>
      <text x={225} y={144} textAnchor="middle" fontSize={9} fontWeight={700} fill="#b45309" fontFamily="monospace">−2+7=5</text>
      <rect x={20} y={162} width={240} height={28} rx={5} fill="#fee2e2"/>
      <text x={140} y={174} textAnchor="middle" fontSize={8} fontWeight={700} fill="#b91c1c" fontFamily="sans-serif">⚠ Like terms only: 3x² + 5x ≠ 8x³</text>
      <text x={140} y={186} textAnchor="middle" fontSize={8} fill="#b91c1c" fontFamily="sans-serif">Same variable AND same exponent required</text>
    </svg>
  ),
  3:(
    <svg width="100%" viewBox="0 0 280 200" style={{display:'block',borderRadius:8}}>
      <rect width="280" height="200" fill="#fffbeb"/>
      <text x={140} y={16} textAnchor="middle" fontSize={10} fontWeight={700} fill="#b45309" fontFamily="sans-serif">Subtracting Polynomials - Distribute the Negative</text>
      <rect x={8} y={26} width={264} height={22} rx={5} fill="white" stroke="#fde68a" strokeWidth={1.5}/>
      <text x={140} y={41} textAnchor="middle" fontSize={10} fontWeight={700} fill="#1e293b" fontFamily="monospace">(5x²+3x−4) − (2x²+x−6)</text>
      <text x={140} y={64} textAnchor="middle" fontSize={9} fontWeight={700} fill="#b45309" fontFamily="sans-serif">Step 1: Distribute the negative to EVERY term</text>
      <rect x={8} y={70} width={264} height={22} rx={5} fill="#fef3c7"/>
      <text x={140} y={85} textAnchor="middle" fontSize={9} fontWeight={700} fill="#b45309" fontFamily="monospace">= 5x²+3x−4 − 2x² − x + 6</text>
      <text x={140} y={106} textAnchor="middle" fontSize={9} fontWeight={700} fill="#374151" fontFamily="sans-serif">Step 2: Combine like terms</text>
      <rect x={8} y={112} width={264} height={22} rx={5} fill="#dcfce7"/>
      <text x={140} y={127} textAnchor="middle" fontSize={10} fontWeight={800} fill="#166534" fontFamily="monospace">= 3x² + 2x + 2</text>
      <rect x={8} y={144} width={264} height={44} rx={5} fill="#fee2e2" stroke="#fca5a5" strokeWidth={1}/>
      <text x={140} y={158} textAnchor="middle" fontSize={9} fontWeight={700} fill="#b91c1c" fontFamily="sans-serif">⚠ ALL signs in the second polynomial flip:</text>
      <text x={140} y={171} textAnchor="middle" fontSize={9} fill="#b91c1c" fontFamily="monospace">+2x² → −2x²   +x → −x   −6 → +6</text>
      <text x={140} y={184} textAnchor="middle" fontSize={8} fill="#b91c1c" fontFamily="sans-serif">Missing even ONE sign flip gives the wrong answer</text>
    </svg>
  ),
  4:(
    <svg width="100%" viewBox="0 0 280 200" style={{display:'block',borderRadius:8}}>
      <rect width="280" height="200" fill="#faf5ff"/>
      <text x={140} y={16} textAnchor="middle" fontSize={10} fontWeight={700} fill="#7c3aed" fontFamily="sans-serif">Multiplying Monomials</text>
      <rect x={8} y={26} width={264} height={24} rx={5} fill="white" stroke="#c4b5fd" strokeWidth={1.5}/>
      <text x={140} y={42} textAnchor="middle" fontSize={11} fontWeight={800} fill="#1e293b" fontFamily="monospace">(4x²y)(−3xy³)</text>
      <rect x={8} y={58} width={124} height={38} rx={6} fill="#dbeafe"/>
      <text x={70} y={72} textAnchor="middle" fontSize={8} fontWeight={700} fill="#1d4ed8" fontFamily="sans-serif">Multiply coefficients</text>
      <text x={70} y={88} textAnchor="middle" fontSize={11} fontWeight={800} fill="#1d4ed8" fontFamily="monospace">4×(−3) = −12</text>
      <rect x={148} y={58} width={124} height={38} rx={6} fill="#d1fae5"/>
      <text x={210} y={72} textAnchor="middle" fontSize={8} fontWeight={700} fill="#166534" fontFamily="sans-serif">Add exponents (each base)</text>
      <text x={210} y={88} textAnchor="middle" fontSize={10} fontWeight={800} fill="#166534" fontFamily="monospace">x²·x=x³  y·y³=y⁴</text>
      <rect x={8} y={106} width={264} height={26} rx={6} fill="#ede9fe"/>
      <text x={140} y={123} textAnchor="middle" fontSize={12} fontWeight={800} fill="#7c3aed" fontFamily="monospace">Result: −12x³y⁴</text>
      <rect x={8} y={142} width={264} height={44} rx={5} fill="#fee2e2" stroke="#fca5a5" strokeWidth={1}/>
      <text x={140} y={156} textAnchor="middle" fontSize={8} fontWeight={700} fill="#b91c1c" fontFamily="sans-serif">Rules summary:</text>
      <text x={140} y={169} textAnchor="middle" fontSize={8} fill="#b91c1c" fontFamily="monospace">Coefficients: MULTIPLY  |  Exponents: ADD</text>
      <text x={140} y={182} textAnchor="middle" fontSize={8} fill="#b91c1c" fontFamily="sans-serif">Never swap: don't add coefficients or multiply exponents</text>
    </svg>
  ),
  5:(
    <svg width="100%" viewBox="0 0 280 200" style={{display:'block',borderRadius:8}}>
      <rect width="280" height="200" fill="#fff5f5"/>
      <text x={140} y={16} textAnchor="middle" fontSize={10} fontWeight={700} fill="#b91c1c" fontFamily="sans-serif">Distributive Property: Monomial × Polynomial</text>
      <rect x={8} y={26} width={264} height={22} rx={5} fill="white" stroke="#fca5a5" strokeWidth={1.5}/>
      <text x={140} y={41} textAnchor="middle" fontSize={10} fontWeight={800} fill="#1e293b" fontFamily="monospace">3x(2x² − 5x + 4)</text>
      <line x1={60} y1={50} x2={60} y2={62} stroke="#b91c1c" strokeWidth={1.5}/>
      <line x1={140} y1={50} x2={140} y2={62} stroke="#b91c1c" strokeWidth={1.5}/>
      <line x1={220} y1={50} x2={220} y2={62} stroke="#b91c1c" strokeWidth={1.5}/>
      {[['3x·2x²','=6x³','#1d4ed8','16','62'],['3x·(−5x)','=−15x²','#7c3aed','136','62'],['3x·4','=12x','#059669','230','62']].map(([top,bot,col,x,y])=>(
        <g key={top}>
          <rect x={Number(x)-36} y={Number(y)} width={72} height={36} rx={6} fill="white" stroke={col} strokeWidth={1.5}/>
          <text x={x} y={Number(y)+14} textAnchor="middle" fontSize={8} fontWeight={600} fill="#374151" fontFamily="monospace">{top}</text>
          <text x={x} y={Number(y)+28} textAnchor="middle" fontSize={10} fontWeight={800} fill={col} fontFamily="monospace">{bot}</text>
        </g>
      ))}
      <rect x={8} y={110} width={264} height={24} rx={5} fill="#dcfce7"/>
      <text x={140} y={126} textAnchor="middle" fontSize={11} fontWeight={800} fill="#166534" fontFamily="monospace">= 6x³ − 15x² + 12x</text>
      <rect x={8} y={144} width={264} height={46} rx={5} fill="#fef3c7"/>
      <text x={140} y={158} textAnchor="middle" fontSize={8} fontWeight={700} fill="#b45309" fontFamily="sans-serif">Count check: 3 terms in → 3 terms out</text>
      <text x={140} y={172} textAnchor="middle" fontSize={8} fill="#b45309" fontFamily="sans-serif">If input has n terms, output must have n terms (before any combining)</text>
      <text x={140} y={184} textAnchor="middle" fontSize={8} fill="#b45309" fontFamily="sans-serif">Every term of the polynomial must be multiplied - no exceptions</text>
    </svg>
  ),
  6:(
    <svg width="100%" viewBox="0 0 280 200" style={{display:'block',borderRadius:8}}>
      <rect width="280" height="200" fill="#ecfdf5"/>
      <text x={140} y={16} textAnchor="middle" fontSize={10} fontWeight={700} fill="#166534" fontFamily="sans-serif">FOIL: (x+3)(x+5)</text>
      <rect x={20} y={26} width={240} height={22} rx={5} fill="white" stroke="#6ee7b7" strokeWidth={1.5}/>
      <text x={140} y={41} textAnchor="middle" fontSize={12} fontWeight={800} fill="#1e293b" fontFamily="monospace">(x + 3)(x + 5)</text>
      {[['F: First','x·x = x²','#2563eb','50','72'],['O: Outer','x·5 = 5x','#7c3aed','150','72'],['I: Inner','3·x = 3x','#059669','50','124'],['L: Last','3·5 = 15','#b91c1c','150','124']].map(([lbl,prod,col,x,y])=>(
        <g key={lbl}>
          <rect x={Number(x)-40} y={Number(y)-2} width={80} height={38} rx={6} fill="white" stroke={col} strokeWidth={1.5}/>
          <text x={x} y={Number(y)+12} textAnchor="middle" fontSize={8} fontWeight={700} fill={col} fontFamily="sans-serif">{lbl}</text>
          <text x={x} y={Number(y)+26} textAnchor="middle" fontSize={10} fontWeight={800} fill="#1e293b" fontFamily="monospace">{prod}</text>
        </g>
      ))}
      <rect x={8} y={170} width={264} height={24} rx={5} fill="#dcfce7"/>
      <text x={140} y={186} textAnchor="middle" fontSize={10} fontWeight={800} fill="#166534" fontFamily="monospace">x² + 5x + 3x + 15 = x² + 8x + 15</text>
    </svg>
  ),
  7:(
    <svg width="100%" viewBox="0 0 280 200" style={{display:'block',borderRadius:8}}>
      <rect width="280" height="200" fill="#f0f9ff"/>
      <text x={140} y={16} textAnchor="middle" fontSize={10} fontWeight={700} fill="#0369a1" fontFamily="sans-serif">Difference of Squares</text>
      <rect x={8} y={26} width={264} height={24} rx={5} fill="white" stroke="#7dd3fc" strokeWidth={1.5}/>
      <text x={140} y={43} textAnchor="middle" fontSize={13} fontWeight={800} fill="#0369a1" fontFamily="monospace">(a+b)(a−b) = a²−b²</text>
      <rect x={8} y={60} width={264} height={56} rx={6} fill="white" stroke="#e5e7eb" strokeWidth={1}/>
      <text x={140} y={76} textAnchor="middle" fontSize={10} fontWeight={700} fill="#1e293b" fontFamily="sans-serif">Example: (x+7)(x−7)</text>
      <text x={140} y={92} textAnchor="middle" fontSize={8} fill="#6b7280" fontFamily="sans-serif">F: x² | O: −7x | I: 7x | L: −49</text>
      <text x={140} y={108} textAnchor="middle" fontSize={9} fontWeight={700} fill="#0369a1" fontFamily="monospace">−7x + 7x = 0  ← middle cancels!</text>
      <rect x={8} y={126} width={264} height={22} rx={5} fill="#dbeafe"/>
      <text x={140} y={141} textAnchor="middle" fontSize={11} fontWeight={800} fill="#1d4ed8" fontFamily="monospace">Result: x² − 49</text>
      <rect x={8} y={156} width={124} height={34} rx={5} fill="#dcfce7"/>
      <text x={70} y={170} textAnchor="middle" fontSize={8} fontWeight={700} fill="#166534" fontFamily="sans-serif">IS diff. of squares:</text>
      <text x={70} y={183} textAnchor="middle" fontSize={8} fill="#166534" fontFamily="sans-serif">(x+5)(x−5) ✓</text>
      <rect x={148} y={156} width={124} height={34} rx={5} fill="#fee2e2"/>
      <text x={210} y={170} textAnchor="middle" fontSize={8} fontWeight={700} fill="#b91c1c" fontFamily="sans-serif">NOT diff. of squares:</text>
      <text x={210} y={183} textAnchor="middle" fontSize={8} fill="#b91c1c" fontFamily="sans-serif">(x+5)(x+5) ✗</text>
    </svg>
  ),
  8:(
    <svg width="100%" viewBox="0 0 280 200" style={{display:'block',borderRadius:8}}>
      <rect width="280" height="200" fill="#fdf4ff"/>
      <text x={140} y={16} textAnchor="middle" fontSize={10} fontWeight={700} fill="#7c3aed" fontFamily="sans-serif">Perfect Square Trinomial Patterns</text>
      <rect x={8} y={26} width={264} height={28} rx={6} fill="#d1fae5" stroke="#6ee7b7" strokeWidth={1}/>
      <text x={140} y={39} textAnchor="middle" fontSize={9} fontWeight={700} fill="#166534" fontFamily="monospace">(a+b)² = a² + 2ab + b²</text>
      <text x={140} y={50} textAnchor="middle" fontSize={8} fill="#166534" fontFamily="sans-serif">All positive  |  Last term always +</text>
      <rect x={8} y={62} width={264} height={28} rx={6} fill="#ede9fe" stroke="#c4b5fd" strokeWidth={1}/>
      <text x={140} y={75} textAnchor="middle" fontSize={9} fontWeight={700} fill="#7c3aed" fontFamily="monospace">(a−b)² = a² − 2ab + b²</text>
      <text x={140} y={86} textAnchor="middle" fontSize={8} fill="#7c3aed" fontFamily="sans-serif">Middle negative  |  Last term still +</text>
      <rect x={8} y={100} width={264} height={32} rx={5} fill="white" stroke="#e5e7eb" strokeWidth={1}/>
      <text x={140} y={113} textAnchor="middle" fontSize={8} fontWeight={700} fill="#374151" fontFamily="sans-serif">Example: (3x+4)² with a=3x, b=4</text>
      <text x={140} y={127} textAnchor="middle" fontSize={9} fontWeight={700} fill="#374151" fontFamily="monospace">9x² + 24x + 16</text>
      <rect x={8} y={140} width={264} height={46} rx={5} fill="#fee2e2" stroke="#fca5a5" strokeWidth={1}/>
      <text x={140} y={154} textAnchor="middle" fontSize={9} fontWeight={700} fill="#b91c1c" fontFamily="sans-serif">⚠ Critical error to avoid:</text>
      <text x={140} y={168} textAnchor="middle" fontSize={10} fontWeight={800} fill="#b91c1c" fontFamily="monospace">(a−b)² ≠ a² − b²</text>
      <text x={140} y={182} textAnchor="middle" fontSize={8} fill="#b91c1c" fontFamily="sans-serif">(x−4)² = x²−8x+16  NOT x²−16</text>
    </svg>
  ),
  9:(
    <svg width="100%" viewBox="0 0 280 200" style={{display:'block',borderRadius:8}}>
      <rect width="280" height="200" fill="#fff7ed"/>
      <text x={140} y={16} textAnchor="middle" fontSize={10} fontWeight={700} fill="#c2410c" fontFamily="sans-serif">Multiplying Any Two Polynomials</text>
      <rect x={8} y={26} width={264} height={20} rx={5} fill="white" stroke="#fed7aa" strokeWidth={1.5}/>
      <text x={140} y={40} textAnchor="middle" fontSize={10} fontWeight={700} fill="#1e293b" fontFamily="monospace">(x+2)(x²+3x+4)</text>
      <rect x={8} y={52} width={264} height={54} rx={5} fill="white" stroke="#e5e7eb" strokeWidth={1}/>
      <text x={20} y={66} fontSize={8} fontWeight={700} fill="#c2410c" fontFamily="sans-serif">Distribute x:</text>
      <text x={20} y={80} fontSize={8} fill="#1d4ed8" fontFamily="monospace">x·x²=x³  x·3x=3x²  x·4=4x</text>
      <text x={20} y={94} fontSize={8} fontWeight={700} fill="#c2410c" fontFamily="sans-serif">Distribute 2:</text>
      <text x={20} y={108} fontSize={8} fill="#7c3aed" fontFamily="monospace">2·x²=2x²  2·3x=6x  2·4=8</text>
      <text x={140} y={126} textAnchor="middle" fontSize={8} fontWeight={700} fill="#374151" fontFamily="sans-serif">6 products total → collect like terms:</text>
      <rect x={8} y={132} width={264} height={22} rx={5} fill="#dcfce7"/>
      <text x={140} y={147} textAnchor="middle" fontSize={10} fontWeight={800} fill="#166534" fontFamily="monospace">x³ + 5x² + 10x + 8</text>
      <rect x={8} y={162} width={264} height={30} rx={5} fill="#fef3c7"/>
      <text x={140} y={174} textAnchor="middle" fontSize={8} fontWeight={700} fill="#b45309" fontFamily="sans-serif">Degree: 1+2=3 ✓  |  Verify at x=1: (3)(8)=24, 1+5+10+8=24 ✓</text>
      <text x={140} y={187} textAnchor="middle" fontSize={8} fill="#b45309" fontFamily="sans-serif">m×n = 2×3 = 6 products before combining</text>
    </svg>
  ),
  10:(
    <svg width="100%" viewBox="0 0 280 200" style={{display:'block',borderRadius:8}}>
      <rect width="280" height="200" fill="#f0fdf4"/>
      <text x={140} y={16} textAnchor="middle" fontSize={10} fontWeight={700} fill="#166534" fontFamily="sans-serif">Area Model for Polynomial Multiplication</text>
      <rect x={30} y={28} width={220} height={100} rx={4} fill="white" stroke="#374151" strokeWidth={2}/>
      <line x1={140} y1={28} x2={140} y2={128} stroke="#374151" strokeWidth={1.5}/>
      <line x1={30} y1={78} x2={250} y2={78} stroke="#374151" strokeWidth={1.5}/>
      <text x={85} y={22} textAnchor="middle" fontSize={10} fontWeight={700} fill="#1d4ed8" fontFamily="monospace">x</text>
      <text x={195} y={22} textAnchor="middle" fontSize={10} fontWeight={700} fill="#1d4ed8" fontFamily="monospace">3</text>
      <text x={22} y={56} textAnchor="middle" fontSize={10} fontWeight={700} fill="#7c3aed" fontFamily="monospace">x</text>
      <text x={22} y={106} textAnchor="middle" fontSize={10} fontWeight={700} fill="#7c3aed" fontFamily="monospace">2</text>
      <rect x={31} y={29} width={108} height={48} fill="#dbeafe" opacity="0.7"/>
      <text x={85} y={57} textAnchor="middle" fontSize={13} fontWeight={800} fill="#1d4ed8" fontFamily="monospace">x²</text>
      <rect x={141} y={29} width={108} height={48} fill="#ede9fe" opacity="0.7"/>
      <text x={195} y={57} textAnchor="middle" fontSize={13} fontWeight={800} fill="#7c3aed" fontFamily="monospace">3x</text>
      <rect x={31} y={79} width={108} height={48} fill="#d1fae5" opacity="0.7"/>
      <text x={85} y={107} textAnchor="middle" fontSize={13} fontWeight={800} fill="#059669" fontFamily="monospace">2x</text>
      <rect x={141} y={79} width={108} height={48} fill="#fef3c7" opacity="0.7"/>
      <text x={195} y={107} textAnchor="middle" fontSize={13} fontWeight={800} fill="#b45309" fontFamily="monospace">6</text>
      <rect x={8} y={140} width={264} height={50} rx={6} fill="white" stroke="#e5e7eb" strokeWidth={1}/>
      <text x={140} y={155} textAnchor="middle" fontSize={9} fontWeight={700} fill="#374151" fontFamily="sans-serif">(x+3)(x+2) = x² + 3x + 2x + 6</text>
      <text x={140} y={170} textAnchor="middle" fontSize={11} fontWeight={800} fill="#166534" fontFamily="monospace">= x² + 5x + 6</text>
      <text x={140} y={184} textAnchor="middle" fontSize={8} fill="#6b7280" fontFamily="sans-serif">Each sub-rectangle contributes one term to the product</text>
    </svg>
  ),
};

const CONFETTI_COLORS=['#2563eb','#f59e0b','#10b981','#7c3aed','#ef4444','#06b6d4'];

// ─── COMPONENT ────────────────────────────────────────────────────────────────
export default function PolynomialsPage() {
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

  const currentPracticeSet=LESSON_PRACTICE[activeLesson]||LESSON_PRACTICE[1];
  const currentExamples=LESSON_EXAMPLES[activeLesson]||LESSON_EXAMPLES[1];
  const lessonInfo=LESSON_CONTENT[activeLesson]||LESSON_CONTENT[1];
  const currentLesson=LESSONS_LIST.find(l=>l.id===activeLesson)||LESSONS_LIST[0];
  const currentLessonQuiz=activeLesson===11?QUIZ_QUESTIONS:(LESSON_QUIZZES[activeLesson]||[]);

  function addXP(amount){setXp(p=>p+amount);const id=Date.now()+Math.random();setXpPops(p=>[...p,{id,amount}]);setTimeout(()=>setXpPops(p=>p.filter(x=>x.id!==id)),2000);}
  function loseHeart(){dispatch({type:ACTIONS.ADJUST_HEARTS,payload:{amount:-1}});}
  function buyHearts(){
    const add=Math.min(1,maxHearts-hearts);const cost=add*HEART_TOKEN_COST;
    if(add<=0||tokens<cost)return;
    dispatch({type:ACTIONS.ADJUST_HEARTS,payload:{amount:add}});
    dispatch({type:ACTIONS.ADJUST_TOKENS,payload:{amount:-cost}});
    setHeartShopOpen(false);
  }
  function selectLesson(id){
    if(hearts===0&&id!==activeLesson)return;
    setActiveLesson(id);setPracticeIdx(0);setSelectedAnswer(null);
    setActiveExample(0);setEquationStep(0);setPracticeDone(false);
    setExampleComplete([false,false,false]);
    setLessonQuizStarted(false);setLessonQuizIdx(0);
    setLessonQuizSelected(null);setLessonQuizScore(0);
    setLessonQuizDone(false);setQuizModalOpen(false);
    if(scrollRef.current)scrollRef.current.scrollTop=0;
  }
  function advanceStep(){
    const ex=currentExamples[activeExample];
    if(equationStep<ex.steps.length-1){setEquationStep(s=>s+1);}
    else if(!exampleComplete[activeExample]){
      const u=[...exampleComplete];u[activeExample]=true;
      setExampleComplete(u);addXP(25);
      setCompletedSections(p=>new Set([...p,activeExample+10]));
    }
  }
  function handlePracticeAnswer(idx){
    if(selectedAnswer!==null||hearts===0)return;
    setSelectedAnswer(idx);
    const q=currentPracticeSet[practiceIdx];
    if(idx===q.answer){addXP(10+answerStreak*2);setPracticeCorrect(c=>c+1);setAnswerStreak(s=>s+1);}
    else{setAnswerStreak(0);}
  }
  function nextPractice(){
    if(practiceIdx<currentPracticeSet.length-1){setPracticeIdx(p=>p+1);setSelectedAnswer(null);}
    else{setPracticeDone(true);setCompletedSections(p=>new Set([...p,1,2]));addXP(50);}
  }
  function handleLessonQuizAnswer(idx){
    if(lessonQuizSelected!==null||hearts===0)return;
    setLessonQuizSelected(idx);
    const q=currentLessonQuiz[lessonQuizIdx];
    const tk=`PO::lesson-${activeLesson}::q${lessonQuizIdx}::reward`;
    const hk=`PO::lesson-${activeLesson}::q${lessonQuizIdx}::penalty`;
    if(idx===q.answer){addXP(q.xp||20);setLessonQuizScore(s=>s+1);dispatch({type:ACTIONS.CLAIM_SEQUENTIAL_REWARD,payload:{key:tk,tokens:5}});}
    else if(!state.profile.rewardClaims?.[hk]){loseHeart();dispatch({type:ACTIONS.CLAIM_SEQUENTIAL_REWARD,payload:{key:hk}});}
  }
  function nextLessonQuizQuestion(){
    if(lessonQuizIdx<currentLessonQuiz.length-1){setLessonQuizIdx(q=>q+1);setLessonQuizSelected(null);}
    else{
      const final=lessonQuizScore+(lessonQuizSelected===currentLessonQuiz[lessonQuizIdx]?.answer?1:0);
      const passed=final>=(activeLesson===11?15:3);
      setLessonQuizDone(true);setQuizModalOpen(false);
      if(passed){setCompletedLessons(p=>new Set([...p,activeLesson]));setShowConfetti(true);setTimeout(()=>setShowConfetti(false),4000);}
    }
  }

  const diffColor=d=>d==='Easy'?'#16a34a':d==='Medium'?'#d97706':'#dc2626';
  const diffBg=d=>d==='Easy'?'#dcfce7':d==='Medium'?'#fef3c7':'#fee2e2';
  const exColor=d=>d==='Basic'?'#059669':d==='Intermediate'?'#2563eb':'#7c3aed';
  const exBg=d=>d==='Basic'?'#d1fae5':d==='Intermediate'?'#dbeafe':'#ede9fe';
  function ansBtn(idx,correct,sel){
    const b={width:'100%',padding:'14px 18px',borderRadius:12,border:'2px solid #e5e7eb',background:'#fff',cursor:sel===null?'pointer':'default',fontFamily:'Plus Jakarta Sans, sans-serif',fontSize:'0.95rem',fontWeight:600,color:'#1e293b',textAlign:'left',transition:'all 0.2s'};
    if(sel===null)return b;
    if(idx===correct)return{...b,background:'#dcfce7',borderColor:'#16a34a',color:'#14532d'};
    if(idx===sel&&idx!==correct)return{...b,background:'#fee2e2',borderColor:'#dc2626',color:'#7f1d1d'};
    return{...b,opacity:0.5};
  }
  const dots=Array.from({length:20},(_,i)=>({id:i,color:CONFETTI_COLORS[i%6],top:`${10+Math.random()*70}%`,left:`${5+Math.random()*90}%`,size:8+Math.round(Math.random()*6),delay:`${(Math.random()*2).toFixed(2)}s`}));
  const qpt=activeLesson===11?15:3;
  const qdp=lessonQuizScore>=qpt;
  const cp=currentPracticeSet[practiceIdx];
  const ce=currentExamples[activeExample];
  const cq=currentLessonQuiz[lessonQuizIdx];

  return (
    <div style={{fontFamily:'Plus Jakarta Sans, sans-serif',background:'#f1f5f9',minHeight:'100vh'}}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');
        @keyframes fadeSlideUp{from{opacity:0;transform:translateY(24px)}to{opacity:1;transform:translateY(0)}}
        @keyframes xpBurst{0%{opacity:1;transform:translateY(0) scale(1)}100%{opacity:0;transform:translateY(-60px) scale(1.4)}}
        @keyframes stepReveal{from{opacity:0;transform:translateX(-16px)}to{opacity:1;transform:translateX(0)}}
        @keyframes celebPop{0%{opacity:1;transform:translateY(0) scale(1)}100%{opacity:0;transform:translateY(-80px) scale(0.5)}}
        @keyframes scaleIn{from{opacity:0;transform:scale(0.8)}to{opacity:1;transform:scale(1)}}
        .po-row:not([data-active="true"]):hover{background:#eff6ff!important}
        .po-ans:hover{transform:scale(1.01);box-shadow:0 2px 8px rgba(37,99,235,.12)}
        .po-step:hover{background:#1d4ed8!important}
        .po-tab:hover{background:rgba(37,99,235,.08)!important}
      `}</style>

      {/* NAV */}
      <nav style={{position:'sticky',top:0,zIndex:200,background:'#fff',borderBottom:'1px solid #e5e7eb',padding:'0 20px',height:56,display:'flex',alignItems:'center',justifyContent:'space-between',boxShadow:'0 1px 4px rgba(0,0,0,0.06)',gap:12}}>
        <Link to="/courses/math/algebra-1" style={{textDecoration:'none',flexShrink:0}}>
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

      {/* LAYOUT */}
      <div style={{display:'flex',gap:24,padding:'24px',alignItems:'flex-start',maxWidth:1280,margin:'0 auto',width:'100%'}}>
        {/* SIDEBAR */}
        <div style={{width:230,flexShrink:0,position:'sticky',top:68,height:'fit-content'}}>
          <div style={{background:'#fff',borderRadius:16,border:'1px solid #e5e7eb',boxShadow:'0 2px 16px rgba(0,0,0,0.07)',padding:14,display:'flex',flexDirection:'column',gap:10}}>
            <Link to="/courses/math/algebra-1" style={{textDecoration:'none'}}>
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
                return (
                  <div key={lesson.id} className={locked?'':'po-row'} onClick={()=>selectLesson(lesson.id)} data-active={cur?'true':undefined}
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

        {/* CONTENT */}
        <div style={{flex:1,minWidth:0,background:'#fff',borderRadius:16,border:'1px solid #e5e7eb',boxShadow:'0 2px 16px rgba(0,0,0,0.07)',overflow:'hidden'}}>
          <div style={{height:4,background:'#e5e7eb'}}>
            <div style={{height:'100%',background:'#2563eb',width:`${Math.max(5,(completedLessons.size/LESSONS_LIST.length)*100)}%`,transition:'width 0.4s'}}/>
          </div>
          <div ref={scrollRef} style={{padding:'24px 32px',overflowY:'auto',maxHeight:'calc(100vh - 84px)'}}>
            <div style={{fontSize:'0.82rem',color:'#94a3b8',marginBottom:18}}>Algebra 1 → Polynomials → {currentLesson.title}</div>
            <div style={{display:'flex',alignItems:'center',gap:12,marginBottom:32}}>
              <span style={{fontSize:'2rem'}}>🧮</span>
              <h1 style={{margin:0,fontSize:'1.9rem',fontWeight:800,color:'#1e293b'}}>{currentLesson.title}</h1>
            </div>

            {/* SECTION 1 - Concept */}
            <div style={{background:'#fff',borderRadius:16,padding:32,boxShadow:'0 2px 16px rgba(0,0,0,0.07)',border:'1px solid #e5e7eb',animation:'fadeSlideUp 0.5s ease both',marginBottom:32}}>
              <div style={{display:'flex',alignItems:'center',gap:10,marginBottom:18}}>
                <span style={{background:lessonInfo.badgeBg,color:lessonInfo.badgeColor,borderRadius:999,padding:'4px 14px',fontSize:'0.8rem',fontWeight:700}}>📖 {lessonInfo.badge}</span>
                {completedSections.has(0)&&<span style={{background:'#dcfce7',color:'#16a34a',borderRadius:999,padding:'4px 10px',fontSize:'0.78rem',fontWeight:700}}>✓ Read</span>}
              </div>
              <h2 style={{margin:'0 0 8px',fontSize:'1.7rem',fontWeight:800,color:'#1e293b'}}>{currentLesson.title==='Final Challenge Quiz'?'Final Challenge':currentLesson.title}</h2>
              <p style={{margin:'0 0 20px',color:'#64748b',fontSize:'0.95rem'}}>{lessonInfo.intro}</p>
              <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:24}}>
                <div>
                  {lessonInfo.paragraphs.map((t,pi)=><p key={pi} style={{margin:'0 0 14px',color:'#374151',lineHeight:1.8,fontSize:'0.97rem'}}>{t}</p>)}
                  <div style={{background:'#f0fdf4',border:'1px solid #86efac',borderRadius:10,padding:'14px 16px',marginBottom:14}}>
                    <div style={{fontWeight:700,fontSize:'0.82rem',color:'#166534',marginBottom:8}}>{lessonInfo.greenTitle}</div>
                    {lessonInfo.greenItems.map(it=><div key={it} style={{fontFamily:'monospace',fontSize:'0.97rem',fontWeight:700,color:'#15803d',marginBottom:4}}>  • {it}</div>)}
                  </div>
                  <div style={{background:'#fef2f2',border:'1px solid #fca5a5',borderRadius:10,padding:'14px 16px'}}>
                    <div style={{fontWeight:700,fontSize:'0.82rem',color:'#991b1b',marginBottom:8}}>{lessonInfo.redTitle}</div>
                    {lessonInfo.redItems.map(it=><div key={it} style={{fontFamily:'monospace',fontSize:'0.97rem',fontWeight:700,color:'#dc2626',marginBottom:4}}>  • {it}</div>)}
                  </div>
                </div>
                <div>
                  <div style={{borderRadius:14,marginBottom:16,overflow:'hidden',border:'1px solid #e5e7eb'}}>{LESSON_VISUALS[activeLesson]||null}</div>
                  <div style={{background:'#fef9c3',border:'1px solid #fde047',borderRadius:10,padding:'14px 16px'}}>
                    <div style={{fontWeight:700,color:'#854d0e',fontSize:'0.85rem',marginBottom:6}}>💡 {lessonInfo.insightTitle}</div>
                    <p style={{margin:0,color:'#713f12',fontSize:'0.9rem',lineHeight:1.7}}>{lessonInfo.insightBody}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* SECTION 2 - Examples */}
            {activeLesson!==11&&(
              <div style={{background:'#fff',borderRadius:16,padding:32,boxShadow:'0 2px 16px rgba(0,0,0,0.07)',border:'1px solid #e5e7eb',marginBottom:32}}>
                <div style={{display:'flex',alignItems:'center',gap:10,marginBottom:18}}>
                  <span style={{background:'#f0fdf4',color:'#15803d',borderRadius:999,padding:'4px 14px',fontSize:'0.8rem',fontWeight:700}}>📊 Step-by-Step Examples</span>
                </div>
                <div style={{display:'flex',gap:10,flexWrap:'wrap',marginBottom:20}}>
                  {currentExamples.map((ex,idx)=>(
                    <button key={ex.title} className="po-tab" onClick={()=>{setActiveExample(idx);setEquationStep(0);}}
                      style={{borderRadius:999,padding:'9px 16px',fontWeight:700,cursor:'pointer',fontSize:'0.88rem',border:idx===activeExample?`2px solid ${exColor(ex.difficulty)}`:'1.5px solid #e5e7eb',background:idx===activeExample?exBg(ex.difficulty):'#f8fafc',color:idx===activeExample?exColor(ex.difficulty):'#475569',transition:'all 0.15s'}}>
                      {exampleComplete[idx]?'✓ ':''}{ex.title}
                    </button>
                  ))}
                </div>
                {ce&&(
                  <div style={{display:'grid',gridTemplateColumns:'260px 1fr',gap:20}}>
                    <div style={{borderRadius:16,background:exBg(ce.difficulty),border:`1px solid ${exColor(ce.difficulty)}33`,padding:22}}>
                      <div style={{color:exColor(ce.difficulty),fontSize:'0.76rem',fontWeight:800,letterSpacing:'.08em',textTransform:'uppercase',marginBottom:8}}>Example Focus</div>
                      <div style={{color:'#0f172a',fontWeight:800,fontSize:'1.05rem',marginBottom:12}}>{ce.title}</div>
                      <div style={{display:'inline-block',background:'#fff',border:`1px solid ${exColor(ce.difficulty)}40`,borderRadius:8,padding:'5px 12px',fontSize:'0.78rem',fontWeight:700,color:exColor(ce.difficulty),marginBottom:12}}>{ce.difficulty}</div>
                      <div style={{marginTop:8,fontSize:'0.8rem',color:'#64748b'}}>Step {equationStep+1} of {ce.steps.length}</div>
                      <div style={{marginTop:6,height:4,background:'#e5e7eb',borderRadius:999,overflow:'hidden'}}>
                        <div style={{height:'100%',background:exColor(ce.difficulty),width:`${((equationStep+1)/ce.steps.length)*100}%`,transition:'width 0.3s'}}/>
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
                        <button className="po-step" onClick={advanceStep} style={{alignSelf:'flex-start',background:'#2563eb',color:'#fff',border:'none',borderRadius:12,padding:'11px 22px',fontFamily:'Plus Jakarta Sans, sans-serif',fontSize:'0.88rem',fontWeight:700,cursor:'pointer',transition:'background 0.15s'}}>Next Step →</button>
                      ):(
                        <div style={{display:'flex',alignItems:'center',gap:10}}>
                          <div style={{background:'#dcfce7',border:'1px solid #86efac',borderRadius:12,padding:'10px 18px',fontWeight:700,color:'#166534',fontSize:'0.88rem'}}>✓ Example complete! +25 XP</div>
                          {activeExample<currentExamples.length-1&&<button onClick={()=>{setActiveExample(activeExample+1);setEquationStep(0);}} style={{background:'#f8fafc',border:'1px solid #e5e7eb',borderRadius:12,padding:'10px 16px',fontWeight:700,color:'#475569',cursor:'pointer',fontSize:'0.88rem'}}>Next Example →</button>}
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* SECTION 3 - Practice */}
            {activeLesson!==11&&(
              <div style={{background:'#fff',borderRadius:16,padding:32,boxShadow:'0 2px 16px rgba(0,0,0,0.07)',border:'1px solid #e5e7eb',marginBottom:32}}>
                <div style={{display:'flex',alignItems:'center',gap:10,marginBottom:18}}>
                  <span style={{background:'#fef3c7',color:'#b45309',borderRadius:999,padding:'4px 14px',fontSize:'0.8rem',fontWeight:700}}>✏️ Practice Check</span>
                </div>
                {practiceDone?(
                  <div style={{background:'#f0fdf4',border:'1px solid #86efac',borderRadius:14,padding:24,textAlign:'center',animation:'scaleIn 0.3s ease'}}>
                    <div style={{fontSize:'2rem',marginBottom:8}}>🎉</div>
                    <div style={{fontWeight:800,color:'#166534',fontSize:'1.1rem',marginBottom:6}}>Practice Complete!</div>
                    <div style={{color:'#475569',fontSize:'0.92rem'}}>You answered {practiceCorrect} of {currentPracticeSet.length} correctly. +50 XP</div>
                  </div>
                ):cp?(
                  <>
                    <div style={{display:'flex',alignItems:'center',justifyContent:'space-between',gap:12,marginBottom:16,flexWrap:'wrap'}}>
                      <div style={{color:'#64748b',fontWeight:600,fontSize:'0.9rem'}}>Question {practiceIdx+1} of {currentPracticeSet.length}</div>
                      <div style={{background:diffBg(cp.difficulty),color:diffColor(cp.difficulty),borderRadius:999,padding:'5px 12px',fontSize:'0.78rem',fontWeight:800}}>{cp.difficulty}</div>
                    </div>
                    <div style={{background:'#f8fafc',border:'1px solid #e5e7eb',borderRadius:14,padding:'18px 20px',fontWeight:800,fontSize:'1.02rem',color:'#0f172a',marginBottom:14}}>{cp.question}</div>
                    <div style={{display:'grid',gap:10}}>
                      {cp.choices.map((opt,idx)=>(
                        <button key={opt} className="po-ans" onClick={()=>handlePracticeAnswer(idx)} style={ansBtn(idx,cp.answer,selectedAnswer)}>{opt}</button>
                      ))}
                    </div>
                    {selectedAnswer!==null&&(
                      <div style={{marginTop:16,borderRadius:14,padding:'16px 18px',background:selectedAnswer===cp.answer?'#f0fdf4':'#fef2f2',border:`1px solid ${selectedAnswer===cp.answer?'#86efac':'#fca5a5'}`,animation:'fadeSlideUp 0.3s ease'}}>
                        <div style={{fontWeight:800,color:selectedAnswer===cp.answer?'#166534':'#b91c1c',marginBottom:6}}>{selectedAnswer===cp.answer?'✅ Correct!':'❌ Review the reasoning'}</div>
                        <div style={{color:'#334155',lineHeight:1.7,fontSize:'0.94rem'}}>{cp.explanation}</div>
                        <button onClick={nextPractice} style={{marginTop:14,background:'#2563eb',color:'#fff',border:'none',borderRadius:12,padding:'11px 18px',fontFamily:'Plus Jakarta Sans, sans-serif',fontWeight:800,cursor:'pointer',fontSize:'0.88rem'}}>{practiceIdx<currentPracticeSet.length-1?'Next Practice →':'Finish Practice'}</button>
                      </div>
                    )}
                  </>
                ):null}
              </div>
            )}

            {/* SECTION 4 - Quiz Card */}
            <div style={{background:'#fff',borderRadius:20,padding:'36px 32px',boxShadow:'0 2px 16px rgba(0,0,0,0.07)',border:'1px solid #e5e7eb',marginBottom:32,textAlign:'center'}}>
              {lessonQuizDone?(
                <div style={{animation:'scaleIn 0.3s ease'}}>
                  <div style={{fontSize:'3rem',marginBottom:12}}>{qdp?'🏆':'📚'}</div>
                  <div style={{background:qdp?'#ede9fe':'#fee2e2',color:qdp?'#7c3aed':'#b91c1c',borderRadius:999,display:'inline-block',padding:'4px 14px',fontSize:'0.8rem',fontWeight:700,marginBottom:14}}>{activeLesson===11?'🏆 Final Quiz':'🗒️ Lesson Quiz'}</div>
                  <div style={{fontSize:'1.5rem',fontWeight:800,color:'#0f172a',marginBottom:8}}>{qdp?'Quiz Passed!':'Keep Practicing!'}</div>
                  <div style={{color:'#64748b',fontSize:'0.95rem',marginBottom:6}}>You scored <strong style={{color:'#0f172a'}}>{lessonQuizScore}</strong> out of <strong style={{color:'#0f172a'}}>{currentLessonQuiz.length}</strong></div>
                  <div style={{color:'#64748b',fontSize:'0.88rem',marginBottom:24}}>{qdp?'Great work - lesson unlocked! ✓':`Score ${qpt} or higher to earn your lesson checkmark ✓`}</div>
                  <button onClick={()=>{setLessonQuizStarted(false);setLessonQuizIdx(0);setLessonQuizSelected(null);setLessonQuizScore(0);setLessonQuizDone(false);}} style={{background:'linear-gradient(135deg,#2563eb,#1d4ed8)',color:'#fff',border:'none',borderRadius:999,padding:'14px 32px',fontFamily:'Plus Jakarta Sans, sans-serif',fontWeight:800,cursor:'pointer',fontSize:'0.95rem',boxShadow:'0 4px 16px rgba(37,99,235,0.35)'}}>Retry Quiz →</button>
                </div>
              ):(
                <>
                  <div style={{fontSize:'3.2rem',marginBottom:14}}>{activeLesson===11?'🏆':'📝'}</div>
                  <div style={{background:'#ede9fe',color:'#7c3aed',borderRadius:999,display:'inline-block',padding:'4px 14px',fontSize:'0.8rem',fontWeight:700,marginBottom:16}}>{activeLesson===11?'🏆 Final Challenge Quiz':'🗒️ Lesson Quiz'}</div>
                  <div style={{fontSize:'1.55rem',fontWeight:800,color:'#0f172a',marginBottom:10}}>{activeLesson===11?'Polynomials Final Quiz':`${currentLesson.title} Quiz`}</div>
                  <div style={{color:'#64748b',fontSize:'0.93rem',marginBottom:6}}>{activeLesson===11?'20 questions covering all Polynomials topics':`${currentLessonQuiz.length} questions on ${currentLesson.title}`}</div>
                  <div style={{color:'#64748b',fontSize:'0.88rem',marginBottom:28}}>Score {qpt}/{currentLessonQuiz.length} or higher to earn your lesson checkmark ✓</div>
                  <button onClick={()=>{setLessonQuizStarted(true);setQuizModalOpen(true);}} style={{background:'linear-gradient(135deg,#2563eb,#1d4ed8)',color:'#fff',border:'none',borderRadius:999,padding:'15px 36px',fontFamily:'Plus Jakarta Sans, sans-serif',fontWeight:800,cursor:'pointer',fontSize:'1rem',boxShadow:'0 4px 20px rgba(37,99,235,0.4)'}}>Start Quiz →</button>
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* QUIZ MODAL */}
      {quizModalOpen&&cq&&(
        <div style={{position:'fixed',inset:0,zIndex:800,background:'linear-gradient(135deg,#1e3a8a 0%,#2563eb 55%,#1d4ed8 100%)',display:'flex',flexDirection:'column',fontFamily:'Plus Jakarta Sans, sans-serif'}}>
          <div style={{display:'flex',alignItems:'center',padding:'14px 20px',flexShrink:0}}>
            <button onClick={()=>{setQuizModalOpen(false);setLessonQuizStarted(false);setLessonQuizIdx(0);setLessonQuizSelected(null);setLessonQuizScore(0);}} style={{width:36,height:36,borderRadius:'50%',background:'rgba(255,255,255,0.18)',border:'none',color:'#fff',cursor:'pointer',fontSize:'1.1rem',fontWeight:800,display:'flex',alignItems:'center',justifyContent:'center',flexShrink:0}}>✕</button>
            <div style={{flex:1,margin:'0 16px',height:6,borderRadius:999,background:'rgba(255,255,255,0.25)',overflow:'hidden'}}>
              <div style={{height:'100%',borderRadius:999,background:'#fff',width:`${(lessonQuizIdx/currentLessonQuiz.length)*100}%`,transition:'width 0.4s'}}/>
            </div>
            <div style={{display:'flex',gap:8,flexShrink:0}}>
              <div style={{background:'rgba(255,255,255,0.15)',borderRadius:999,padding:'5px 12px',display:'flex',alignItems:'center',gap:5}}><span>🪙</span><span style={{color:'#fff',fontWeight:700,fontSize:'0.9rem'}}>{tokens}</span></div>
              <div style={{background:'rgba(255,255,255,0.15)',borderRadius:999,padding:'5px 12px',display:'flex',alignItems:'center',gap:5}}><span>❤️</span><span style={{color:'#fff',fontWeight:700,fontSize:'0.9rem'}}>{hearts}</span></div>
            </div>
          </div>
          <div style={{flex:1,display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center',padding:'24px 20px 40px'}}>
            <div style={{width:'100%',maxWidth:580}}>
              <div style={{textAlign:'center',color:'rgba(255,255,255,0.7)',fontSize:'0.75rem',fontWeight:700,letterSpacing:'0.12em',textTransform:'uppercase',marginBottom:18}}>Question {lessonQuizIdx+1} of {currentLessonQuiz.length}</div>
              <div style={{textAlign:'center',color:'#fff',fontWeight:800,fontSize:'1.28rem',lineHeight:1.5,marginBottom:34}}>{cq.question}</div>
              <div style={{display:'flex',flexDirection:'column',gap:12}}>
                {cq.choices.map((opt,idx)=>{
                  const ltrs=['A','B','C','D'];
                  let bg='#fff',bc='transparent',tc='#1e293b',lb='#f1f5f9',lc='#475569';
                  if(lessonQuizSelected!==null){
                    if(idx===cq.answer){bg='#dcfce7';bc='#16a34a';tc='#14532d';lb='#16a34a';lc='#fff';}
                    else if(idx===lessonQuizSelected){bg='#fee2e2';bc='#dc2626';tc='#7f1d1d';lb='#dc2626';lc='#fff';}
                    else{bg='rgba(255,255,255,0.55)';tc='#475569';}
                  }
                  return (
                    <button key={idx} onClick={()=>handleLessonQuizAnswer(idx)} disabled={lessonQuizSelected!==null}
                      style={{display:'flex',alignItems:'center',gap:14,background:bg,border:`2px solid ${bc}`,borderRadius:14,padding:'16px 20px',cursor:lessonQuizSelected!==null?'default':'pointer',textAlign:'left',transition:'all 0.2s',width:'100%',fontFamily:'Plus Jakarta Sans, sans-serif'}}>
                      <div style={{width:32,height:32,borderRadius:'50%',background:lb,color:lc,display:'flex',alignItems:'center',justifyContent:'center',fontWeight:800,fontSize:'0.85rem',flexShrink:0}}>{ltrs[idx]}</div>
                      <span style={{fontWeight:600,fontSize:'0.97rem',color:tc,lineHeight:1.4}}>{opt}</span>
                    </button>
                  );
                })}
              </div>
              {lessonQuizSelected!==null&&(
                <div style={{marginTop:24,textAlign:'center',animation:'fadeSlideUp 0.25s ease'}}>
                  <button onClick={nextLessonQuizQuestion} style={{background:'#fff',color:'#1d4ed8',border:'none',borderRadius:999,padding:'14px 40px',fontFamily:'Plus Jakarta Sans, sans-serif',fontWeight:800,cursor:'pointer',fontSize:'1rem',boxShadow:'0 4px 16px rgba(0,0,0,0.2)'}}>
                    {lessonQuizIdx<currentLessonQuiz.length-1?'Next →':'Finish Quiz'}
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* HEART SHOP */}
      {heartShopOpen&&(
        <div onClick={()=>setHeartShopOpen(false)} style={{position:'fixed',inset:0,background:'rgba(0,0,0,0.45)',zIndex:500,display:'flex',alignItems:'center',justifyContent:'center',padding:20}}>
          <div onClick={e=>e.stopPropagation()} style={{background:'#fff',borderRadius:20,padding:'28px 24px',maxWidth:400,width:'100%',boxShadow:'0 24px 64px rgba(0,0,0,0.22)',animation:'scaleIn 0.25s ease',fontFamily:'Plus Jakarta Sans, sans-serif'}}>
            <div style={{textAlign:'center',marginBottom:20}}>
              <div style={{fontSize:48,marginBottom:10,lineHeight:1}}>❤️</div>
              <h2 style={{margin:0,fontSize:22,fontWeight:800,color:'#111827',letterSpacing:'-0.01em'}}>Heart Shop</h2>
              <p style={{margin:'6px 0 0',color:'#6b7280',fontSize:13}}>Restore your hearts to keep playing.</p>
            </div>
            <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:12,marginBottom:14}}>
              <div style={{background:'#eff6ff',border:'1px solid #bfdbfe',borderRadius:14,padding:'14px 16px',textAlign:'center'}}>
                <div style={{color:'#6b7280',fontSize:11,fontWeight:700,textTransform:'uppercase',letterSpacing:'.07em',marginBottom:6}}>Current Hearts</div>
                <div style={{color:'#1d4ed8',fontSize:26,fontWeight:800}}>{hearts}/{maxHearts}</div>
              </div>
              <div style={{background:'#fff7ed',border:'1px solid #fed7aa',borderRadius:14,padding:'14px 16px',textAlign:'center'}}>
                <div style={{color:'#6b7280',fontSize:11,fontWeight:700,textTransform:'uppercase',letterSpacing:'.07em',marginBottom:6}}>Your Tokens</div>
                <div style={{display:'flex',alignItems:'center',justifyContent:'center',gap:6,fontSize:26,fontWeight:800,color:'#c2410c'}}><span style={{fontSize:20}}>🪙</span><span>{tokens}</span></div>
              </div>
            </div>
            <div style={{background:'#f9fafb',border:'1px solid #e5e7eb',borderRadius:14,padding:'12px 16px',marginBottom:14,textAlign:'center',color:'#374151',fontWeight:700,fontSize:15}}>1 Heart = {HEART_TOKEN_COST} Tokens</div>
            {hearts>=maxHearts?<div style={{background:'#f0fdf4',border:'1px solid #bbf7d0',borderRadius:14,padding:'12px 16px',color:'#166534',textAlign:'center',fontWeight:700,fontSize:14,marginBottom:16}}>Your hearts are already full.</div>
              :tokens<HEART_TOKEN_COST?<div style={{background:'#fef2f2',border:'1px solid #fecaca',borderRadius:14,padding:'12px 16px',color:'#991b1b',textAlign:'center',fontWeight:600,fontSize:14,marginBottom:16}}>Not enough tokens to buy hearts.</div>
              :<div style={{marginBottom:16}}/>}
            <div style={{display:'flex',gap:10}}>
              <button onClick={()=>setHeartShopOpen(false)} style={{flex:1,padding:'13px 0',background:'#f3f4f6',border:'1px solid #e5e7eb',borderRadius:12,fontWeight:700,color:'#374151',cursor:'pointer',fontFamily:'Plus Jakarta Sans, sans-serif',fontSize:14}}>Cancel</button>
              <button onClick={buyHearts} disabled={hearts>=maxHearts||tokens<HEART_TOKEN_COST} style={{flex:1.5,padding:'13px 0',background:hearts>=maxHearts||tokens<HEART_TOKEN_COST?'#d1d5db':'#2563eb',border:'none',borderRadius:12,fontWeight:800,color:hearts>=maxHearts||tokens<HEART_TOKEN_COST?'#9ca3af':'#fff',cursor:hearts>=maxHearts||tokens<HEART_TOKEN_COST?'not-allowed':'pointer',fontFamily:'Plus Jakarta Sans, sans-serif',fontSize:13}}>Buy 1 Heart ({HEART_TOKEN_COST} tokens)</button>
            </div>
          </div>
        </div>
      )}

      {xpPops.map(p=><div key={p.id} style={{position:'fixed',top:'20%',right:32,zIndex:999,background:'#fef9c3',border:'2px solid #fde047',borderRadius:999,padding:'8px 16px',fontWeight:800,color:'#854d0e',fontSize:'1rem',pointerEvents:'none',animation:'xpBurst 2s ease forwards'}}>+{p.amount} XP ⚡</div>)}
      {showConfetti&&dots.map(d=><div key={d.id} style={{position:'fixed',top:d.top,left:d.left,width:d.size,height:d.size,borderRadius:'50%',background:d.color,zIndex:998,pointerEvents:'none',animation:`celebPop 1.5s ${d.delay} ease forwards`}}/>)}
    </div>
  );
}
