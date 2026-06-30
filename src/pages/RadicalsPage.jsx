import { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { useAppContext } from '../context/AppContext.jsx';
import { ACTIONS } from '../context/appReducer.js';
import { HEART_TOKEN_COST } from '../data/constants.js';
import { LESSONS_LIST, LESSON_EXAMPLES, LESSON_PRACTICE, LESSON_QUIZZES, QUIZ_QUESTIONS } from '../data/radicalsData.js';

const LESSON_CONTENT = {
  1: {
    badge: 'Core Concept', badgeBg: '#dbeafe', badgeColor: '#1d4ed8',
    intro: 'A radical expression uses the root symbol √ to express a root of a number or expression. The square root is the most common: √a is the non-negative number whose square equals a. Understanding perfect squares and domain restrictions underpins every radical technique.',
    paragraphs: [
      'The square root notation √a always returns the PRINCIPAL (non-negative) root. So √25 = 5, not ±5. The ± sign appears when solving equations like x² = 25 (giving x = ±5), but the expression √25 alone means 5. This distinction matters constantly: √(x²) = |x|, not x, because if x = −3, then x² = 9 and √9 = 3 = |−3|, not −3.',
      'The radicand (expression under the radical) determines the domain. For square roots: radicand ≥ 0, since the square root of a negative is not real. For cube roots: any real number is allowed - (−2)³ = −8, so ∛(−8) = −2. This is why cube root functions have domain "all reals" while square root functions are restricted to where the radicand is non-negative.',
      'Perfect squares are numbers with integer square roots: 1, 4, 9, 16, 25, 36, 49, 64, 81, 100, 121, 144, 169, 196, 225. Memorising these up to 15² = 225 dramatically speeds up all simplification work. Variable perfect squares follow the pattern x²ⁿ = (xⁿ)², so exponents divisible by 2 exit cleanly from square roots.',
    ],
    greenTitle: '✅ Radical fundamentals:',
    greenItems: ['√a = principal (non-negative) root', '√(x²) = |x| - not simply x', 'Cube roots of negatives are real: ∛(−8) = −2', 'Domain of √(expression): set expression ≥ 0'],
    redTitle: '❌ Classic radical errors:',
    redItems: ['√25 = ±5  (WRONG - √25 = 5 only; ± appears in equations)', '√(x²) = x  (WRONG - must use |x|)', '√(−9) is real  (WRONG - no real square root of negatives)', 'Ignoring domain restrictions on radical functions'],
    visualIcon: '√', visualTitle: 'Square root vs. cube root',
    visualEquation: '√25=5  ∛(−8)=−2  √(x²)=|x|',
    visualBody: 'Square root: non-negative only. Cube root: defined for all reals. Both share the index-radicand-root structure.',
    insightTitle: 'Perfect squares are your best tools',
    insightBody: 'Speed through this entire unit depends on instant recognition of perfect squares. 1,4,9,16,25,36,49,64,81,100,121,144,169,196,225 - memorise all 15 of these and every simplification, estimation, and solving step becomes dramatically faster.',
  },
  2: {
    badge: 'Simplifying', badgeBg: '#d1fae5', badgeColor: '#065f46',
    intro: 'To simplify √a: extract the largest perfect square factor from the radicand. Use the Product Property √(ab) = √a · √b to split the radical, then evaluate the perfect square part. For variables, the exponent inside halves when it exits.',
    paragraphs: [
      'The Product Property of Radicals: √(ab) = √a · √b for a, b ≥ 0. This is the engine of all simplification. To use it: factor the radicand so that one factor is the largest possible perfect square, split using the product property, and evaluate √(perfect square). The word "largest" is important - using a smaller perfect square factor requires extra steps. For √72: use 36 (not 4 or 9) as the perfect square factor to get 6√2 in one step.',
      'For variable exponents under a square root: divide the exponent by 2. The quotient goes outside; the remainder (0 or 1) stays inside. So √(x⁷) = √(x⁶ · x) = x³√x - the exponent 7 divides as 7÷2 = 3 remainder 1, giving x³ outside and x¹ inside. This "divide by 2" rule is faster than always writing out the perfect-square factoring explicitly.',
      'A radical is fully simplified when: (1) no perfect square factors remain in the radicand, (2) no fractions appear inside the radical, and (3) no radicals appear in the denominator. Condition (2) and (3) are addressed in Lesson 5. For now, focus on removing all perfect square factors and reducing all variable exponents below 2 inside the radical.',
    ],
    greenTitle: '✅ Simplification steps:',
    greenItems: ['Find largest perfect square factor of radicand', '√(a²·b) = a√b (split, evaluate)', 'Variable exponent ÷ 2: quotient exits, remainder stays', 'Check: no perfect square factor remains inside'],
    redTitle: '❌ Simplification errors:',
    redItems: ['Using a non-largest perfect square (requires extra steps)', 'Leaving √12 unsimplified when 2√3 is the correct form', 'Thinking √(a+b) = √a+√b (WRONG - no product property for sums)', 'Forgetting to simplify after multiplying two radicals'],
    visualIcon: '🔢', visualTitle: 'Largest perfect square factor',
    visualEquation: '√72=√(36·2)=6√2 (one step) vs √(4·18)=2√18→4√2... (more steps)',
    visualBody: 'Using the LARGEST perfect square factor simplifies in one step. Smaller factors work but take more steps and invite errors.',
    insightTitle: 'The "÷2 rule" for variable exponents',
    insightBody: 'To simplify √(xⁿ): divide n by 2. The floor goes outside (x^⌊n/2⌋). If n is odd, one x stays inside. This works for any exponent and is faster than re-factoring every time: √(x¹¹) → 11÷2=5R1 → x⁵√x.',
  },
  3: {
    badge: 'Adding & Subtracting', badgeBg: '#fef3c7', badgeColor: '#b45309',
    intro: 'Radical expressions add and subtract like like terms: you combine the coefficients when the radicands (and indices) are identical. Always simplify every radical first - expressions that look unlike often become like after simplification.',
    paragraphs: [
      'Like radicals have the same index AND the same radicand. 3√5 and 7√5 are like (same radicand 5, same index 2). 2√3 and 5√7 are unlike and cannot be combined. The combination rule mirrors like terms: a√k + b√k = (a+b)√k. The coefficients add; the radical part is unchanged. Never add the radicands: 3√5 + 2√5 ≠ 5√10.',
      'The crucial step: simplify BEFORE determining whether radicals are like. √8 and √50 look unlike, but √8 = 2√2 and √50 = 5√2 - both simplify to multiples of √2 and can then be combined. Students who skip simplification conclude that many expressions cannot be combined when they actually can. Always simplify first, then scan for matching radicands.',
      'Unlike radicals that remain unlike after simplification cannot be combined and are left as separate terms. √5 + √3 is already fully simplified - these two unlike radicals just sit next to each other as a sum. This is not an error; it is the correct final form. Just as 3x + 2y cannot be combined, √5 + √3 cannot be combined.',
    ],
    greenTitle: '✅ Adding/subtracting radicals:',
    greenItems: ['SIMPLIFY each radical first (always)', 'Identify like radicals: same index AND radicand', 'Add/subtract coefficients only', 'Unlike radicals cannot be combined - leave as sum'],
    redTitle: '❌ Addition errors:',
    redItems: ['3√5+2√5=5√10  (WRONG - add coefficients, not radicands)', 'Skipping simplification before checking if like', 'Combining radicals with different indexes', 'Combining 2√3+5√3 as 7√9 (WRONG - √9 is not the right radicand)'],
    visualIcon: '➕', visualTitle: 'Simplify first, then combine',
    visualEquation: '√8+√18=2√2+3√2=5√2   |   √5+√3 cannot combine',
    visualBody: 'After simplification, √8 and √18 share the radicand 2 and can be added. √5 and √3 remain unlike.',
    insightTitle: 'Radical addition is NOT radicand addition',
    insightBody: '3√5 + 2√5 = 5√5, NOT 5√10. The radicands do not add. Think of it as "3 copies of √5" plus "2 copies of √5" equals "5 copies of √5." The copy (√5) stays unchanged; only the count (coefficient) changes.',
  },
  4: {
    badge: 'Multiplying', badgeBg: '#ede9fe', badgeColor: '#7c3aed',
    intro: 'To multiply radical expressions: multiply coefficients together, multiply radicands together (when indices match), then simplify the result. For binomials, apply FOIL and use the conjugate pattern (a+√b)(a−√b) = a²−b.',
    paragraphs: [
      'The Product Property works both ways: √a · √b = √(ab). For monomial multiplication: (c√a)(d√b) = cd·√(ab). Always simplify the result after multiplying. The special case √a · √a = a is fundamental: squaring a square root recovers the radicand. This is why (√5)² = 5, not 25 - the squaring and square root cancel.',
      'For binomials, apply FOIL exactly as with polynomial expressions. The most important pattern is the conjugate product: (a+√b)(a−√b) = a²−b. This always yields a rational result because the cross terms (±a√b) cancel. Recognising conjugate pairs is essential for rationalising denominators in Lesson 5.',
      'A critical non-rule: √(a+b) ≠ √a + √b. This fails for every example: √(9+16) = √25 = 5, but √9 + √16 = 3 + 4 = 7 ≠ 5. The Product Property applies to products under the radical, not sums. This is probably the most common algebraic error students make with radicals.',
    ],
    greenTitle: '✅ Multiplication rules:',
    greenItems: ['√a · √b = √(ab) - multiply radicands', 'Coefficients multiply separately', 'FOIL for binomials', '(a+√b)(a−√b) = a²−b - conjugate pattern'],
    redTitle: '❌ Multiplication errors:',
    redItems: ['√(a+b) = √a+√b  (WRONG - only for products, not sums)', '(√5)² = 25  (WRONG - (√5)²=5)', '(2+√3)² = 4+3  (WRONG - missing middle term 4√3)', 'Forgetting to simplify √(ab) after multiplying'],
    visualIcon: '✖️', visualTitle: 'Product Property',
    visualEquation: '√3·√12=√36=6  |  (√5+1)(√5−1)=5−1=4',
    visualBody: 'Multiply radicands, simplify result. Conjugates eliminate the radical entirely from the product.',
    insightTitle: '√a · √a = a, NOT a²',
    insightBody: '(√a)² = a. The square root and squaring undo each other. Students who write (√5)²=25 have confused √5·√5=5 with 5²=25. Practice this: (√7)²=7, (√12)²=12, (3√5)²=9·5=45.',
  },
  5: {
    badge: 'Dividing & Rationalizing', badgeBg: '#fee2e2', badgeColor: '#b91c1c',
    intro: 'To simplify radical expressions, no radical may appear in the denominator. Rationalizing the denominator eliminates radicals from the bottom by multiplying numerator and denominator by a carefully chosen expression - either the radical itself (monomial denominator) or its conjugate (binomial denominator).',
    paragraphs: [
      'For a monomial denominator with a single radical, multiply numerator and denominator by that radical. This produces a perfect square in the denominator: √n · √n = n. For 3/√5: multiply by √5/√5 to get 3√5/5. The denominator is now rational (the integer 5), which is the goal.',
      'For a binomial denominator like (3 + √2), multiplying by √2/√2 does not clear the radical - you get a more complex expression. Instead, multiply by the CONJUGATE (3 − √2). The product (3+√2)(3−√2) = 9−2 = 7, a rational number. The conjugate is always formed by changing the sign between the two terms of the binomial.',
      'The Quotient Property of Radicals: √(a/b) = √a/√b, which is equivalent to √a/√b = √(a/b). This lets you simplify fractions inside radicals and radicals of fractions interchangeably. Combined with rationalising, it gives you full control over radical fractions: simplify the radicand first, then rationalise the denominator.',
    ],
    greenTitle: '✅ Rationalizing strategy:',
    greenItems: ['Monomial denominator √a: multiply by √a/√a', 'Binomial denominator (a±√b): multiply by conjugate', 'Result: rational (no radical) in denominator', 'Quotient Property: √(a/b) = √a/√b'],
    redTitle: '❌ Rationalizing errors:',
    redItems: ['Multiplying 1/(a+√b) by √b/√b (does not clear radical)', 'Using the same sign in the conjugate (must CHANGE the sign)', 'Forgetting to multiply the NUMERATOR too (must do both)', 'Leaving a rational denominator unsimplified (e.g., 6/4 → reduce to 3/2)'],
    visualIcon: '🔄', visualTitle: 'Monomial vs. Binomial denominator',
    visualEquation: '1/√5 · √5/√5 = √5/5   |   1/(2+√3)·(2−√3)/(2−√3) = (2−√3)/1',
    visualBody: 'Monomial: multiply by the radical. Binomial: multiply by the conjugate. Both produce a rational denominator.',
    insightTitle: 'Conjugate: change ONE sign only',
    insightBody: 'The conjugate of (a+b) is (a−b) - change the sign between the terms, nothing else. The conjugate of (2+√5) is (2−√5), NOT (−2−√5) or (−2+√5). Getting the conjugate wrong is the #1 error when rationalising binomial denominators.',
  },
  6: {
    badge: 'Radical Equations', badgeBg: '#f0f9ff', badgeColor: '#0369a1',
    intro: 'To solve a radical equation: isolate the radical, square both sides to eliminate it, solve the resulting equation, then CHECK every solution in the original - squaring can create extraneous solutions.',
    paragraphs: [
      'The squaring step is the source of potential error. Squaring both sides of an equation is not reversible: if a = b then a² = b², but a² = b² does NOT guarantee a = b (since a could equal −b). This asymmetry means squaring can "inject" a false solution. The check step catches this: if a proposed solution makes the original equation false (typically by making a radical equal to a negative number), it is extraneous and must be discarded.',
      'When two radical terms appear in the equation, a single squaring step may not eliminate all radicals. The strategy: isolate ONE radical on one side, square, simplify - if a second radical remains, isolate it and square again. Keep careful track of all terms during each squaring step, especially the cross term that arises when squaring a binomial (a + b)² = a² + 2ab + b².',
      '"No real solution" is a valid and common conclusion for radical equations, especially when the equation has the form √(expression) = negative number (impossible since square roots are non-negative) or when all proposed solutions turn out to be extraneous. Do not search for an error when the correct answer is "no solution" - state it clearly.',
    ],
    greenTitle: '✅ Solving radical equations:',
    greenItems: ['Isolate the radical on one side', 'Square both sides to eliminate the radical', 'Solve the resulting equation', 'CHECK every solution - discard extraneous ones'],
    redTitle: '❌ Radical equation errors:',
    redItems: ['Not isolating the radical before squaring', 'Squaring incorrectly: (a+√b)²=a²+b (missing 2a√b)', 'Forgetting to check solutions (extraneous are invisible otherwise)', 'Treating "no solution" as an error - it is often the correct answer'],
    visualIcon: '⚖️', visualTitle: 'Isolate → Square → Check',
    visualEquation: '√(x−3)=4 → x−3=16 → x=19 → check: √16=4 ✓',
    visualBody: 'Three steps, but the CHECK is mandatory. Every proposed solution must satisfy the original equation.',
    insightTitle: 'Extraneous solutions always make a √ negative',
    insightBody: 'An extraneous solution typically appears when, upon substitution, one side of the original equation is positive (√something) and the other is negative. For example, x=−1 in √(x+5)=x+1 gives √4=0, which fails (2≠0). Recognising this pattern lets you spot extraneous solutions immediately during the check.',
  },
  7: {
    badge: 'Rational Exponents', badgeBg: '#ecfdf5', badgeColor: '#059669',
    intro: 'Rational (fractional) exponents are another notation for radicals: a^(1/n) = ⁿ√a and a^(m/n) = (ⁿ√a)^m. Every exponent rule from the Exponents unit applies unchanged to rational exponents.',
    paragraphs: [
      'The connection: a^(1/n) = ⁿ√a. The denominator of the fractional exponent is the index of the radical. For a^(m/n), the numerator m is the power and the denominator n is the root: a^(m/n) = (ⁿ√a)^m = ⁿ√(aᵐ). Either interpretation gives the same result - choose whichever makes computation easier. For 8^(2/3): ∛8 first gives 2, then 2² = 4. Computing 8² first gives 64, then ∛64 = 4. Same answer, but the first approach involves smaller numbers.',
      'All six exponent rules (product, quotient, power, zero, negative, and combination rules) apply without modification to rational exponents. x^(1/2) · x^(3/2) = x^(1/2+3/2) = x^2. (x^(3/4))^8 = x^6. (4x²)^(1/2) = 4^(1/2) · x^1 = 2x. This is the power of rational exponents: they reduce radical simplification to algebra, using the exponent rules already mastered.',
      'Negative rational exponents add one more layer: a^(−m/n) = 1/a^(m/n) = 1/(ⁿ√a)^m. So x^(−1/2) = 1/√x, and 9^(−3/2) = 1/(√9)³ = 1/27. Converting negative rational exponents to positive ones is the standard final step before writing an answer, just as with integer negative exponents.',
    ],
    greenTitle: '✅ Rational exponent rules:',
    greenItems: ['a^(1/n) = ⁿ√a  (denominator = index)', 'a^(m/n) = (ⁿ√a)^m = ⁿ√(aᵐ)', 'All exponent laws apply identically', 'a^(−m/n) = 1/a^(m/n)'],
    redTitle: '❌ Rational exponent errors:',
    redItems: ['Confusing numerator and denominator: a^(m/n) = aᵐ/aⁿ (WRONG)', '8^(2/3) = 8²/8³ (WRONG - apply root, then power)', 'Forgetting negative exponent = reciprocal', 'Only applying power to coefficient, not variable: (4x²)^(1/2)=4x (WRONG - should be 2x)'],
    visualIcon: '📐', visualTitle: 'Radical ↔ Rational exponent',
    visualEquation: '∛(x²)=x^(2/3)   8^(2/3)=(∛8)²=4   x^(−1/2)=1/√x',
    visualBody: 'The fraction exponent encodes both the power (numerator) and the root (denominator). Convert freely between forms.',
    insightTitle: 'Root first, power second - avoids large numbers',
    insightBody: 'For a^(m/n), compute the root ⁿ√a first, then raise to the power m. This keeps numbers small. 64^(5/6): ⁶√64=2, then 2⁵=32. If you computed 64⁵=1073741824 first, taking the 6th root would be much harder. Root first, power second.',
  },
  8: {
    badge: 'Graphing', badgeBg: '#fdf4ff', badgeColor: '#7c3aed',
    intro: 'The parent function y = √x starts at the origin, curves right and upward, with domain x ≥ 0. Transformations (shifts, stretches, reflections) move and reshape the curve. Cube root functions y = ∛x have domain all reals and an S-shape.',
    paragraphs: [
      'For y = a√(x − h) + k: the "starting point" (vertex of the radical) is (h, k). The domain is x ≥ h. The range is y ≥ k when a > 0, or y ≤ k when a < 0. The sign of h in the equation is OPPOSITE to the shift direction: (x − 3) shifts RIGHT 3, and (x + 2) shifts LEFT 2 (since x + 2 = x − (−2) means h = −2). This is the same sign trap as vertex form of quadratics.',
      'For y = ∛x: domain is all real numbers (no restriction), range is all reals, and the graph passes through (−8,−2), (−1,−1), (0,0), (1,1), (8,2). It is an S-shaped curve symmetric about the origin (an odd function). The same transformation rules apply: a·∛(x−h)+k has its inflection point (centre) at (h, k), no domain restriction, and the sign of a determines whether it curves upward (a>0) or downward (a<0).',
      'To find the inverse of y = √x: swap x and y to get x = √y, then solve for y: y = x². The domain of the inverse is x ≥ 0 (matching the range of the original). Radical functions and their inverses are parabolas/square-root pairs - graphically, they are reflections over the line y = x.',
    ],
    greenTitle: '✅ Graphing radical functions:',
    greenItems: ['y=√(x−h)+k: starting point (h,k), domain x≥h', 'y=∛(x−h)+k: centre (h,k), domain all reals', 'a>0: increasing; a<0: reflected (decreasing start)', 'Inverse of y=√x is y=x² (with x≥0)'],
    redTitle: '❌ Graphing errors:',
    redItems: ['Applying square root domain restriction to cube root functions', 'Starting point wrong: y=√(x+3) starts at (−3,0) not (3,0)', 'Thinking range of y=−√x+5 is y≥5 (it is y≤5, reflected)', 'Incorrect inverse: inverse of √x is 1/√x (WRONG - it is x²)'],
    visualIcon: '📊', visualTitle: 'Square root vs. Cube root',
    visualEquation: 'y=√x: domain x≥0  |  y=∛x: domain all reals',
    visualBody: 'Square root: starts at a point and curves right. Cube root: S-shape through the origin, all quadrants.',
    insightTitle: 'Ask: square root or cube root?',
    insightBody: 'Before writing the domain, ask: is this a square root or cube root (or higher even/odd root)? Even-index roots require radicand ≥ 0. Odd-index roots (cube, 5th, 7th…) require nothing - they are defined for all reals. This single question determines the domain in every graphing problem.',
  },
  9: {
    badge: 'Higher Roots', badgeBg: '#fff7ed', badgeColor: '#c2410c',
    intro: 'Higher-index radicals ⁿ√a follow the same product and quotient rules as square roots, with one key difference: even-index roots (4th, 6th…) behave like square roots (non-negative results, domain restrictions), while odd-index roots (cube, 5th…) behave like cube roots (defined for all reals).',
    paragraphs: [
      'For ⁿ√(aⁿ): when n is ODD, ⁿ√(aⁿ) = a (sign preserved). When n is EVEN, ⁿ√(aⁿ) = |a| (principal root, non-negative). So ∛(−2)³ = −2 (odd, sign preserved), but ⁴√(−2)⁴ = |−2| = 2 (even, absolute value). This mirrors the square root rule √(x²) = |x| and extends it to all even roots.',
      'Simplifying ⁿ√(aᵐ): divide m by n. The quotient is the exit exponent; the remainder stays inside. For ∛(x⁷): 7÷3 = 2 remainder 1, so ∛(x⁷) = x²∛x. For ⁴√(x¹⁰): 10÷4 = 2 remainder 2, so ⁴√(x¹⁰) = x²·⁴√(x²). The same "divide by index" shortcut from square roots generalises completely.',
      'To multiply or divide radicals with different indexes, convert to rational exponents, apply the exponent rules, then convert back. √x · ∛x = x^(1/2) · x^(1/3) = x^(3/6) · x^(2/6) = x^(5/6) = ⁶√(x⁵). The common denominator of the exponent fractions determines the new index. This conversion technique handles any mixed-index product or quotient.',
    ],
    greenTitle: '✅ Higher root rules:',
    greenItems: ['Odd index: ⁿ√(aⁿ)=a (all reals)', 'Even index: ⁿ√(aⁿ)=|a| (non-negative only)', 'Simplify: divide exponent by index', 'Mix indexes: convert to rational exponents first'],
    redTitle: '❌ Higher root errors:',
    redItems: ['∛(−8) is not real  (WRONG - cube root of negative IS real)', 'Mixing indexes without converting: ∛x·√x ≠ x directly', 'Forgetting |a| for even-index roots of negative numbers', 'Using square root simplification rules for cube roots without adjustment'],
    visualIcon: '🔢', visualTitle: 'Odd vs Even index',
    visualEquation: '∛(−27)=−3 (odd, real)  |  ⁴√(−16)=not real (even)',
    visualBody: 'Odd-index roots: defined for all reals. Even-index roots: require non-negative radicand.',
    insightTitle: 'Divide exponent by index to simplify',
    insightBody: '∛(x⁷): 7÷3=2 remainder 1. So x² exits and x¹ stays inside: x²∛x. ⁵√(x¹³): 13÷5=2 remainder 3. So x² exits and x³ stays: x²⁵√(x³). This works for any index - just divide the exponent by the index.',
  },
  10: {
    badge: 'Applications', badgeBg: '#fef9c3', badgeColor: '#854d0e',
    intro: 'Radicals appear in geometry (distance formula, Pythagorean theorem, triangle areas), physics (pendulum period, wave speed, escape velocity), and optimization (minimum surface area). The key skill is setting up the equation and interpreting the radical result.',
    paragraphs: [
      'The distance formula d = √((x₂−x₁)² + (y₂−y₁)²) is the Pythagorean theorem applied to coordinate geometry. It always produces a non-negative value (the principal root). When the answer is a perfect square under the radical, the distance is rational (an integer or fraction). When not a perfect square, leave the answer in simplified radical form unless a decimal approximation is requested.',
      'Physics formulas involving radicals typically arise from squared relationships. If KE = ½mv², solving for v gives v = √(2KE/m). If T = 2π√(L/g) for a pendulum, solving for L gives L = g(T/2π)². Squaring both sides to eliminate the radical in these physical contexts does not create extraneous solutions because the physical quantities are non-negative - no checking required (unlike algebraic equations).',
      'Radical models describe phenomena with "diminishing returns" - growth that slows as the input increases. The area of a square as a function of side length s is s² (quadratic), but side length as a function of area is √A (radical). Revenue models that grow as √units capture market saturation. The ½-power relationship between input and output is one of the most common in nature and economics.',
    ],
    greenTitle: '✅ Application strategy:',
    greenItems: ['Set up equation from context', 'Isolate and simplify radical or solve for radical', 'Leave in exact (radical) form unless decimal requested', 'Pythagorean triple check: 3-4-5, 5-12-13, 8-15-17'],
    redTitle: '❌ Application errors:',
    redItems: ['Approximating when exact form is required', 'Forgetting to take the positive root for physical quantities', 'Missing a factor in the distance formula (squaring only the difference, not both coordinates)', 'Confusing d=rt (linear) with distance formula (Pythagorean)'],
    visualIcon: '📐', visualTitle: 'Distance formula',
    visualEquation: 'd=√((x₂−x₁)²+(y₂−y₁)²) = Pythagorean theorem in coordinates',
    visualBody: 'The horizontal and vertical differences form the legs of a right triangle; d is the hypotenuse.',
    insightTitle: 'Pythagorean triples save time',
    insightBody: 'Legs 3 and 4 → hypotenuse 5. Legs 5 and 12 → hypotenuse 13. Legs 8 and 15 → hypotenuse 17. Recognising these instantly avoids computing √(9+16)=√25 or √(25+144)=√169. There are infinitely many Pythagorean triples, but these three appear constantly in textbook problems.',
  },
};

const GV='M0,0V200 M20,0V200 M40,0V200 M60,0V200 M80,0V200 M100,0V200 M120,0V200 M140,0V200 M160,0V200 M180,0V200 M200,0V200 M220,0V200 M240,0V200 M260,0V200 M280,0V200';
const GH='M0,20H280 M0,40H280 M0,60H280 M0,80H280 M0,120H280 M0,140H280 M0,160H280 M0,180H280';

const LESSON_VISUALS = {
  1:(
    <svg width="100%" viewBox="0 0 280 200" style={{display:'block',borderRadius:8}}>
      <rect width="280" height="200" fill="#eff6ff"/>
      <text x={140} y={14} textAnchor="middle" fontSize={10} fontWeight={700} fill="#1e40af" fontFamily="sans-serif">Radical Anatomy</text>
      <rect x={8} y={20} width={264} height={22} rx={5} fill="#1d4ed8"/>
      <text x={140} y={35} textAnchor="middle" fontSize={13} fontWeight={800} fill="white" fontFamily="monospace">√ radicand = root</text>
      {[['Perfect Squares','1,4,9,16,25,36,49,64,81,100','#059669','#d1fae5','50'],
        ['Square root','√25=5  √144=12  √(x⁶)=x³','#1d4ed8','#dbeafe','78'],
        ['Cube root','∛8=2  ∛(−27)=−3  ∛(x⁶)=x²','#7c3aed','#ede9fe','106'],
        ['Domain rule','√: radicand≥0   ∛: all reals','#b45309','#fef3c7','134'],
        ['Principal root','√25=5 (NOT ±5)   √(x²)=|x|','#b91c1c','#fee2e2','162']].map(([lbl,val,tc,bg,y])=>(
        <g key={lbl}>
          <rect x={8} y={Number(y)} width={264} height={24} rx={5} fill={bg}/>
          <text x={14} y={Number(y)+11} fontSize={7} fontWeight={700} fill={tc} fontFamily="sans-serif">{lbl}:</text>
          <text x={90} y={Number(y)+17} fontSize={8} fontWeight={700} fill={tc} fontFamily="monospace">{val}</text>
        </g>
      ))}
    </svg>
  ),
  2:(
    <svg width="100%" viewBox="0 0 280 200" style={{display:'block',borderRadius:8}}>
      <rect width="280" height="200" fill="#f0fdf4"/>
      <text x={140} y={14} textAnchor="middle" fontSize={10} fontWeight={700} fill="#166534" fontFamily="sans-serif">Simplify Using Largest Perfect Square</text>
      <rect x={8} y={20} width={264} height={22} rx={5} fill="#166534"/>
      <text x={140} y={35} textAnchor="middle" fontSize={11} fontWeight={800} fill="white" fontFamily="monospace">√72 = √(36·2) = 6√2</text>
      {[['Step 1: Factor','72 = 36 × 2','36 is largest perfect square','#1d4ed8','#dbeafe','50'],
        ['Step 2: Split','√(36·2) = √36·√2','Product Property','#059669','#d1fae5','78'],
        ['Step 3: Evaluate','√36·√2 = 6√2','Final answer','#b45309','#fef3c7','106'],
        ['Variable rule','√(x⁷)=x³√x   (7÷2=3 R1)','Exponent÷2: quotient out','#7c3aed','#ede9fe','134']].map(([lbl,val,note,tc,bg,y])=>(
        <g key={lbl}>
          <rect x={8} y={Number(y)} width={264} height={24} rx={5} fill={bg}/>
          <text x={14} y={Number(y)+11} fontSize={7} fontWeight={700} fill={tc} fontFamily="sans-serif">{lbl}:</text>
          <text x={90} y={Number(y)+17} fontSize={8} fontWeight={700} fill={tc} fontFamily="monospace">{val}</text>
          <text x={264} y={Number(y)+17} textAnchor="end" fontSize={7} fill={tc} fontFamily="sans-serif">{note}</text>
        </g>
      ))}
      <rect x={8} y={164} width={264} height={28} rx={5} fill="#fee2e2" stroke="#fca5a5" strokeWidth={1}/>
      <text x={140} y={176} textAnchor="middle" fontSize={8} fontWeight={700} fill="#b91c1c" fontFamily="sans-serif">⚠ √(a+b) ≠ √a+√b (only works for products!)</text>
      <text x={140} y={188} textAnchor="middle" fontSize={7} fill="#b91c1c" fontFamily="sans-serif">√(9+16)=√25=5 ≠ √9+√16=3+4=7</text>
    </svg>
  ),
  3:(
    <svg width="100%" viewBox="0 0 280 200" style={{display:'block',borderRadius:8}}>
      <rect width="280" height="200" fill="#fffbeb"/>
      <text x={140} y={14} textAnchor="middle" fontSize={10} fontWeight={700} fill="#b45309" fontFamily="sans-serif">Add/Subtract: Simplify First</text>
      <rect x={8} y={20} width={264} height={22} rx={5} fill="#b45309"/>
      <text x={140} y={35} textAnchor="middle" fontSize={10} fontWeight={700} fill="white" fontFamily="monospace">√8 + √18 = ?</text>
      {[['Simplify √8','= 2√2','√(4·2)=2√2','#1d4ed8','#dbeafe','50'],
        ['Simplify √18','= 3√2','√(9·2)=3√2','#7c3aed','#ede9fe','78'],
        ['Both have √2!','Like radicals ✓','Same radicand','#059669','#d1fae5','106'],
        ['Add coefficients','2√2+3√2 = 5√2','Final answer','#b45309','#fef3c7','134']].map(([lbl,val,note,tc,bg,y])=>(
        <g key={lbl}>
          <rect x={8} y={Number(y)} width={264} height={24} rx={5} fill={bg}/>
          <text x={14} y={Number(y)+11} fontSize={7} fontWeight={700} fill={tc} fontFamily="sans-serif">{lbl}:</text>
          <text x={100} y={Number(y)+17} fontSize={9} fontWeight={700} fill={tc} fontFamily="monospace">{val}</text>
          <text x={264} y={Number(y)+17} textAnchor="end" fontSize={7} fill={tc} fontFamily="sans-serif">{note}</text>
        </g>
      ))}
      <rect x={8} y={164} width={264} height={28} rx={5} fill="#fee2e2" stroke="#fca5a5" strokeWidth={1}/>
      <text x={140} y={176} textAnchor="middle" fontSize={8} fontWeight={700} fill="#b91c1c" fontFamily="sans-serif">⚠ 3√5+2√5 = 5√5, NOT 5√10</text>
      <text x={140} y={188} textAnchor="middle" fontSize={7} fill="#b91c1c" fontFamily="sans-serif">Add coefficients ONLY - radicand stays the same</text>
    </svg>
  ),
  4:(
    <svg width="100%" viewBox="0 0 280 200" style={{display:'block',borderRadius:8}}>
      <rect width="280" height="200" fill="#faf5ff"/>
      <text x={140} y={14} textAnchor="middle" fontSize={10} fontWeight={700} fill="#7c3aed" fontFamily="sans-serif">Multiplying Radicals</text>
      <rect x={8} y={20} width={264} height={22} rx={5} fill="#7c3aed"/>
      <text x={140} y={35} textAnchor="middle" fontSize={10} fontWeight={700} fill="white" fontFamily="monospace">√a·√b = √(ab)</text>
      {[['Basic','√3·√12 = √36 = 6','#1d4ed8','#dbeafe','50'],
        ['With coeff','3√2·4√3 = 12√6','#7c3aed','#ede9fe','78'],
        ['Conjugate','(√5+√3)(√5−√3)=5−3=2','#059669','#d1fae5','106'],
        ['FOIL (2+√3)²','=4+4√3+3=7+4√3','#b45309','#fef3c7','134']].map(([lbl,val,tc,bg,y])=>(
        <g key={lbl}>
          <rect x={8} y={Number(y)} width={264} height={24} rx={5} fill={bg}/>
          <text x={14} y={Number(y)+11} fontSize={7} fontWeight={700} fill={tc} fontFamily="sans-serif">{lbl}:</text>
          <text x={90} y={Number(y)+17} fontSize={9} fontWeight={700} fill={tc} fontFamily="monospace">{val}</text>
        </g>
      ))}
      <rect x={8} y={164} width={264} height={28} rx={5} fill="#fee2e2" stroke="#fca5a5" strokeWidth={1}/>
      <text x={140} y={176} textAnchor="middle" fontSize={8} fontWeight={700} fill="#b91c1c" fontFamily="sans-serif">⚠ (2+√3)²≠4+3=7 (missing 2·2·√3=4√3!)</text>
      <text x={140} y={188} textAnchor="middle" fontSize={7} fill="#b91c1c" fontFamily="sans-serif">Always expand with FOIL - middle terms are real</text>
    </svg>
  ),
  5:(
    <svg width="100%" viewBox="0 0 280 200" style={{display:'block',borderRadius:8}}>
      <rect width="280" height="200" fill="#fff5f5"/>
      <text x={140} y={14} textAnchor="middle" fontSize={10} fontWeight={700} fill="#b91c1c" fontFamily="sans-serif">Rationalizing the Denominator</text>
      <rect x={8} y={20} width={264} height={24} rx={5} fill="#b91c1c"/>
      <text x={140} y={36} textAnchor="middle" fontSize={9} fontWeight={700} fill="white" fontFamily="sans-serif">No radicals allowed in denominator!</text>
      {[['Monomial: 3/√5','Multiply by √5/√5','3√5/(√5·√5)=3√5/5','#1d4ed8','#dbeafe','52'],
        ['Binomial: 1/(2+√3)','Conjugate: 2−√3','(2−√3)/((2+√3)(2−√3))=(2−√3)/1','#7c3aed','#ede9fe','84']].map(([lbl,mul,res,tc,bg,y])=>(
        <g key={lbl}>
          <rect x={8} y={Number(y)} width={264} height={26} rx={5} fill={bg}/>
          <text x={14} y={Number(y)+12} fontSize={7} fontWeight={700} fill={tc} fontFamily="monospace">{lbl}</text>
          <text x={14} y={Number(y)+22} fontSize={7} fill={tc} fontFamily="sans-serif">{mul}: {res}</text>
        </g>
      ))}
      <rect x={8} y={118} width={264} height={36} rx={5} fill="#fef3c7"/>
      <text x={140} y={132} textAnchor="middle" fontSize={8} fontWeight={700} fill="#b45309" fontFamily="sans-serif">Conjugate pairs:</text>
      <text x={140} y={146} textAnchor="middle" fontSize={8} fill="#b45309" fontFamily="monospace">(a+√b)(a−√b) = a²−b (always rational!)</text>
      <rect x={8} y={160} width={264} height={32} rx={5} fill="#fee2e2" stroke="#fca5a5" strokeWidth={1}/>
      <text x={140} y={173} textAnchor="middle" fontSize={8} fontWeight={700} fill="#b91c1c" fontFamily="sans-serif">⚠ Change ONE sign only in conjugate</text>
      <text x={140} y={186} textAnchor="middle" fontSize={7} fill="#b91c1c" fontFamily="sans-serif">Conjugate of (3+√5) is (3−√5), not (−3+√5)</text>
    </svg>
  ),
  6:(
    <svg width="100%" viewBox="0 0 280 200" style={{display:'block',borderRadius:8}}>
      <rect width="280" height="200" fill="#f0f9ff"/>
      <text x={140} y={14} textAnchor="middle" fontSize={10} fontWeight={700} fill="#0369a1" fontFamily="sans-serif">Solving Radical Equations</text>
      <rect x={8} y={20} width={264} height={22} rx={5} fill="#0369a1"/>
      <text x={140} y={35} textAnchor="middle" fontSize={9} fontWeight={700} fill="white" fontFamily="monospace">√(x+5) = x−1</text>
      {[['Step 1: Square both sides','x+5=(x−1)²=x²−2x+1','#1d4ed8','#dbeafe','50'],
        ['Step 2: Solve quadratic','x²−3x−4=0 → x=4 or x=−1','#7c3aed','#ede9fe','78'],
        ['Check x=4','√9=3, 4−1=3 ✓ VALID','#166534','#dcfce7','106'],
        ['Check x=−1','√4=2, −1−1=−2 ✗ EXTRANEOUS','#b91c1c','#fee2e2','134']].map(([lbl,val,tc,bg,y])=>(
        <g key={lbl}>
          <rect x={8} y={Number(y)} width={264} height={24} rx={5} fill={bg}/>
          <text x={14} y={Number(y)+11} fontSize={7} fontWeight={700} fill={tc} fontFamily="sans-serif">{lbl}:</text>
          <text x={90} y={Number(y)+17} fontSize={8} fontWeight={700} fill={tc} fontFamily="monospace">{val}</text>
        </g>
      ))}
      <rect x={8} y={164} width={264} height={28} rx={5} fill="#1d4ed8"/>
      <text x={140} y={176} textAnchor="middle" fontSize={8} fontWeight={700} fill="white" fontFamily="sans-serif">Solution: x=4 only. Always CHECK - always!</text>
    </svg>
  ),
  7:(
    <svg width="100%" viewBox="0 0 280 200" style={{display:'block',borderRadius:8}}>
      <rect width="280" height="200" fill="#ecfdf5"/>
      <text x={140} y={14} textAnchor="middle" fontSize={10} fontWeight={700} fill="#166534" fontFamily="sans-serif">Rational Exponents</text>
      <rect x={8} y={20} width={264} height={22} rx={5} fill="#166534"/>
      <text x={140} y={35} textAnchor="middle" fontSize={11} fontWeight={800} fill="white" fontFamily="monospace">a^(m/n) = (ⁿ√a)^m</text>
      {[['a^(1/2)','= √a','8^(1/2)=√8=2√2','#1d4ed8','#dbeafe','50'],
        ['a^(1/3)','= ∛a','27^(1/3)=3','#7c3aed','#ede9fe','78'],
        ['a^(2/3)','= (∛a)²','8^(2/3)=(∛8)²=4','#059669','#d1fae5','106'],
        ['a^(3/2)','= (√a)³','4^(3/2)=(√4)³=8','#b45309','#fef3c7','134'],
        ['a^(−m/n)','= 1/a^(m/n)','9^(−1/2)=1/3','#b91c1c','#fee2e2','162']].map(([lbl,def,ex,tc,bg,y])=>(
        <g key={lbl}>
          <rect x={8} y={Number(y)} width={264} height={22} rx={4} fill={bg}/>
          <text x={14} y={Number(y)+14} fontSize={9} fontWeight={800} fill={tc} fontFamily="monospace">{lbl} {def}</text>
          <text x={264} y={Number(y)+14} textAnchor="end" fontSize={8} fill={tc} fontFamily="monospace">{ex}</text>
        </g>
      ))}
    </svg>
  ),
  8:(
    <svg width="100%" viewBox="0 0 280 200" style={{display:'block',borderRadius:8}}>
      <rect width="280" height="200" fill="#fdf4ff"/>
      <text x={140} y={14} textAnchor="middle" fontSize={10} fontWeight={700} fill="#7c3aed" fontFamily="sans-serif">Graphing Radical Functions</text>
      <rect x={8} y={18} width={264} height={18} rx={4} fill="#7c3aed"/>
      <text x={140} y={30} textAnchor="middle" fontSize={8} fontWeight={700} fill="white" fontFamily="sans-serif">y = a√(x−h)+k: starting point (h,k)</text>
      <rect x={8} y={40} width={124} height={70} rx={5} fill="#dbeafe"/>
      <text x={70} y={54} textAnchor="middle" fontSize={8} fontWeight={700} fill="#1d4ed8" fontFamily="sans-serif">y = √x</text>
      <text x={70} y={67} textAnchor="middle" fontSize={7} fill="#1d4ed8" fontFamily="sans-serif">Domain: x≥0</text>
      <text x={70} y={79} textAnchor="middle" fontSize={7} fill="#1d4ed8" fontFamily="sans-serif">Range: y≥0</text>
      <text x={70} y={91} textAnchor="middle" fontSize={7} fill="#1d4ed8" fontFamily="sans-serif">Starts at (0,0)</text>
      <text x={70} y={103} textAnchor="middle" fontSize={7} fill="#1d4ed8" fontFamily="sans-serif">Curves right/up</text>
      <rect x={148} y={40} width={124} height={70} rx={5} fill="#fee2e2"/>
      <text x={210} y={54} textAnchor="middle" fontSize={8} fontWeight={700} fill="#b91c1c" fontFamily="sans-serif">y = ∛x</text>
      <text x={210} y={67} textAnchor="middle" fontSize={7} fill="#b91c1c" fontFamily="sans-serif">Domain: ALL reals</text>
      <text x={210} y={79} textAnchor="middle" fontSize={7} fill="#b91c1c" fontFamily="sans-serif">Range: ALL reals</text>
      <text x={210} y={91} textAnchor="middle" fontSize={7} fill="#b91c1c" fontFamily="sans-serif">Centre at (0,0)</text>
      <text x={210} y={103} textAnchor="middle" fontSize={7} fill="#b91c1c" fontFamily="sans-serif">S-shape, all quadrants</text>
      <rect x={8} y={116} width={264} height={22} rx={4} fill="#fef3c7"/>
      <text x={140} y={131} textAnchor="middle" fontSize={8} fontWeight={700} fill="#b45309" fontFamily="sans-serif">Transformation: y=√(x+3)−2 starts at (−3,−2)</text>
      <rect x={8} y={144} width={264} height={22} rx={4} fill="#d1fae5"/>
      <text x={140} y={159} textAnchor="middle" fontSize={8} fontWeight={700} fill="#166534" fontFamily="sans-serif">Inverse of y=√x is y=x² (domain x≥0)</text>
      <rect x={8} y={172} width={264} height={22} rx={4} fill="#fee2e2"/>
      <text x={140} y={187} textAnchor="middle" fontSize={8} fontWeight={700} fill="#b91c1c" fontFamily="sans-serif">⚠ y=√(x+3) starts at (−3,0) NOT (3,0)</text>
    </svg>
  ),
  9:(
    <svg width="100%" viewBox="0 0 280 200" style={{display:'block',borderRadius:8}}>
      <rect width="280" height="200" fill="#fff7ed"/>
      <text x={140} y={14} textAnchor="middle" fontSize={10} fontWeight={700} fill="#c2410c" fontFamily="sans-serif">Higher-Index Radicals</text>
      <rect x={8} y={20} width={264} height={22} rx={5} fill="#c2410c"/>
      <text x={140} y={35} textAnchor="middle" fontSize={10} fontWeight={700} fill="white" fontFamily="monospace">ⁿ√(aᵐ): divide m÷n</text>
      {[['ODD index ∛','∛(−8)=−2 (real!)','∛(x⁷)=x²∛x (7÷3=2R1)','#7c3aed','#ede9fe','50'],
        ['EVEN index ⁴√','⁴√(−16)=not real','⁴√(x¹²)=x³ (12÷4=3)','#b91c1c','#fee2e2','82'],
        ['Mix indexes','√x·∛x=x^(1/2)·x^(1/3)','=x^(5/6)=⁶√(x⁵)','#059669','#d1fae5','114'],
        ['Rationalize ∛','1/∛5 · ∛(25)/∛(25)','=∛25/5','#1d4ed8','#dbeafe','146']].map(([lbl,val1,val2,tc,bg,y])=>(
        <g key={lbl}>
          <rect x={8} y={Number(y)} width={264} height={26} rx={5} fill={bg}/>
          <text x={14} y={Number(y)+13} fontSize={7} fontWeight={700} fill={tc} fontFamily="sans-serif">{lbl}:</text>
          <text x={90} y={Number(y)+13} fontSize={7} fontWeight={700} fill={tc} fontFamily="monospace">{val1}</text>
          <text x={264} y={Number(y)+21} textAnchor="end" fontSize={7} fill={tc} fontFamily="monospace">{val2}</text>
        </g>
      ))}
    </svg>
  ),
  10:(
    <svg width="100%" viewBox="0 0 280 200" style={{display:'block',borderRadius:8}}>
      <rect width="280" height="200" fill="#fef9c3"/>
      <text x={140} y={14} textAnchor="middle" fontSize={10} fontWeight={700} fill="#854d0e" fontFamily="sans-serif">Applications of Radicals</text>
      <rect x={8} y={20} width={264} height={22} rx={5} fill="#854d0e"/>
      <text x={140} y={35} textAnchor="middle" fontSize={9} fontWeight={700} fill="white" fontFamily="monospace">d = √((x₂−x₁)²+(y₂−y₁)²)</text>
      {[['(1,2)→(5,5)','d=√(16+9)=√25=5','Pythagorean triple 3-4-5','#1d4ed8','#dbeafe','50'],
        ['Pythagorean triples','3-4-5, 5-12-13, 8-15-17','Memorise these!','#059669','#d1fae5','78'],
        ['Pendulum T=2π√(L/g)','L=2.45m: T=π sec','Physics with √','#7c3aed','#ede9fe','106'],
        ['v=√(2KE/m)','KE=50,m=4: v=5 m/s','Solve for v','#b45309','#fef3c7','134']].map(([lbl,val,note,tc,bg,y])=>(
        <g key={lbl}>
          <rect x={8} y={Number(y)} width={264} height={24} rx={5} fill={bg}/>
          <text x={14} y={Number(y)+11} fontSize={7} fontWeight={700} fill={tc} fontFamily="sans-serif">{lbl}:</text>
          <text x={100} y={Number(y)+17} fontSize={8} fontWeight={700} fill={tc} fontFamily="monospace">{val}</text>
          <text x={264} y={Number(y)+17} textAnchor="end" fontSize={7} fill={tc} fontFamily="sans-serif">{note}</text>
        </g>
      ))}
      <rect x={8} y={164} width={264} height={28} rx={5} fill="#d1fae5"/>
      <text x={140} y={176} textAnchor="middle" fontSize={8} fontWeight={700} fill="#166534" fontFamily="sans-serif">Leave exact form (radical) unless decimal asked for</text>
      <text x={140} y={188} textAnchor="middle" fontSize={7} fill="#166534" fontFamily="sans-serif">Pythagorean triples give integer answers - check first</text>
    </svg>
  ),
};

const CONFETTI_COLORS=['#2563eb','#f59e0b','#10b981','#7c3aed','#ef4444','#06b6d4'];

export default function RadicalsPage() {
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
    const ex=ces[activeExample];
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
    const q=cps[practiceIdx];
    if(idx===q.answer){addXP(10+answerStreak*2);setPracticeCorrect(c=>c+1);setAnswerStreak(s=>s+1);}
    else{setAnswerStreak(0);}
  }
  function nextPractice(){
    if(practiceIdx<cps.length-1){setPracticeIdx(p=>p+1);setSelectedAnswer(null);}
    else{setPracticeDone(true);setCompletedSections(p=>new Set([...p,1,2]));addXP(50);}
  }
  function handleLessonQuizAnswer(idx){
    if(lessonQuizSelected!==null||hearts===0)return;
    setLessonQuizSelected(idx);
    const q=clq[lessonQuizIdx];
    const tk=`RD::lesson-${activeLesson}::q${lessonQuizIdx}::reward`;
    const hk=`RD::lesson-${activeLesson}::q${lessonQuizIdx}::penalty`;
    if(idx===q.answer){addXP(q.xp||20);setLessonQuizScore(s=>s+1);dispatch({type:ACTIONS.CLAIM_SEQUENTIAL_REWARD,payload:{key:tk,tokens:5}});}
    else if(!state.profile.rewardClaims?.[hk]){loseHeart();dispatch({type:ACTIONS.CLAIM_SEQUENTIAL_REWARD,payload:{key:hk}});}
  }
  function nextLessonQuizQuestion(){
    if(lessonQuizIdx<clq.length-1){setLessonQuizIdx(q=>q+1);setLessonQuizSelected(null);}
    else{
      const final=lessonQuizScore+(lessonQuizSelected===clq[lessonQuizIdx]?.answer?1:0);
      const passed=final>=(activeLesson===11?15:3);
      setLessonQuizDone(true);setQuizModalOpen(false);
      if(passed){setCompletedLessons(p=>new Set([...p,activeLesson]));setShowConfetti(true);setTimeout(()=>setShowConfetti(false),4000);}
    }
  }

  const dC=d=>d==='Easy'?'#16a34a':d==='Medium'?'#d97706':'#dc2626';
  const dB=d=>d==='Easy'?'#dcfce7':d==='Medium'?'#fef3c7':'#fee2e2';
  const eC=d=>d==='Basic'?'#059669':d==='Intermediate'?'#2563eb':'#7c3aed';
  const eB=d=>d==='Basic'?'#d1fae5':d==='Intermediate'?'#dbeafe':'#ede9fe';
  function aB(idx,correct,sel){
    const b={width:'100%',padding:'14px 18px',borderRadius:12,border:'2px solid #e5e7eb',background:'#fff',cursor:sel===null?'pointer':'default',fontFamily:'Plus Jakarta Sans, sans-serif',fontSize:'0.95rem',fontWeight:600,color:'#1e293b',textAlign:'left',transition:'all 0.2s'};
    if(sel===null)return b;
    if(idx===correct)return{...b,background:'#dcfce7',borderColor:'#16a34a',color:'#14532d'};
    if(idx===sel&&idx!==correct)return{...b,background:'#fee2e2',borderColor:'#dc2626',color:'#7f1d1d'};
    return{...b,opacity:0.5};
  }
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
        .rd-row:not([data-active="true"]):hover{background:#eff6ff!important}
        .rd-ans:hover{transform:scale(1.01);box-shadow:0 2px 8px rgba(37,99,235,.12)}
        .rd-step:hover{background:#1d4ed8!important}
        .rd-tab:hover{background:rgba(37,99,235,.08)!important}
      `}</style>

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

      <div style={{display:'flex',gap:24,padding:'24px',alignItems:'flex-start',maxWidth:1280,margin:'0 auto',width:'100%'}}>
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
                return(
                  <div key={lesson.id} className={locked?'':'rd-row'} onClick={()=>selectLesson(lesson.id)} data-active={cur?'true':undefined}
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
            <div style={{fontSize:'0.82rem',color:'#94a3b8',marginBottom:18}}>Algebra 1 → Radicals &amp; Radical Functions → {cl.title}</div>
            <div style={{display:'flex',alignItems:'center',gap:12,marginBottom:32}}>
              <span style={{fontSize:'2rem'}}>√</span>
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
                    <button key={ex.title} className="rd-tab" onClick={()=>{setActiveExample(idx);setEquationStep(0);}}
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
                        <button className="rd-step" onClick={advanceStep} style={{alignSelf:'flex-start',background:'#2563eb',color:'#fff',border:'none',borderRadius:12,padding:'11px 22px',fontFamily:'Plus Jakarta Sans, sans-serif',fontSize:'0.88rem',fontWeight:700,cursor:'pointer',transition:'background 0.15s'}}>Next Step →</button>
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
                        <button key={opt} className="rd-ans" onClick={()=>handlePracticeAnswer(idx)} style={aB(idx,cp.answer,selectedAnswer)}>{opt}</button>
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
                  <div style={{fontSize:'1.55rem',fontWeight:800,color:'#0f172a',marginBottom:10}}>{activeLesson===11?'Radicals & Radical Functions Final Quiz':`${cl.title} Quiz`}</div>
                  <div style={{color:'#64748b',fontSize:'0.93rem',marginBottom:6}}>{activeLesson===11?'20 questions covering all Radicals & Radical Functions topics':`${clq.length} questions on ${cl.title}`}</div>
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
                  if(lessonQuizSelected!==null){
                    if(idx===cq.answer){bg='#dcfce7';bc='#16a34a';tc='#14532d';lb='#16a34a';lc='#fff';}
                    else if(idx===lessonQuizSelected){bg='#fee2e2';bc='#dc2626';tc='#7f1d1d';lb='#dc2626';lc='#fff';}
                    else{bg='rgba(255,255,255,0.55)';tc='#475569';}
                  }
                  return(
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
                    {lessonQuizIdx<clq.length-1?'Next →':'Finish Quiz'}
                  </button>
                </div>
              )}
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
