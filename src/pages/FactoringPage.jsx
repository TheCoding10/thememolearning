import { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { useAppContext } from '../context/AppContext.jsx';
import { ACTIONS } from '../context/appReducer.js';
import { HEART_TOKEN_COST } from '../data/constants.js';
import { LESSONS_LIST, LESSON_EXAMPLES, LESSON_PRACTICE, LESSON_QUIZZES, QUIZ_QUESTIONS } from '../data/factoringData.js';

// ─── LESSON CONCEPT DATA ─────────────────────────────────────────────────────
const LESSON_CONTENT = {
  1: {
    badge: 'Core Concept', badgeBg: '#dbeafe', badgeColor: '#1d4ed8',
    intro: 'Factoring is the reverse of multiplying. It rewrites a polynomial as a product of simpler expressions. Every factoring technique in this unit undoes one of the multiplication techniques from the Polynomials unit.',
    paragraphs: [
      'When you expanded 3(x + 4) = 3x + 12, you multiplied. Factoring reverses this: given 3x + 12, you recognise the common factor 3 and write 3(x + 4). The two expressions are equivalent - identical in value for every x - but the factored form reveals the structure of the expression in ways the expanded form hides. Factoring is not simplification; it is restructuring.',
      'A universal factoring strategy prevents wasted effort. First: always look for and factor out the Greatest Common Factor (GCF). This one step makes every subsequent technique easier. Second: count the remaining terms - 2 terms suggests Difference of Squares; 3 terms suggests a trinomial technique; 4 terms suggests grouping. Third: after factoring, check whether any factor can be factored further. Fourth: verify by multiplying the factors back together.',
      'Factoring powers problem-solving in algebra: it is the tool that solves quadratic equations, simplifies rational expressions, and finds x-intercepts of parabolas. Everything in algebra that involves quadratics - physics projectile problems, area equations, revenue models - relies on factoring. Mastering the pattern recognition and the systematic approach in this unit pays dividends across every topic that follows.',
    ],
    greenTitle: '✅ Factoring strategy (always in this order):',
    greenItems: ['Step 1: Factor out the GCF (always first!)', 'Step 2: 2 terms → Diff. of Squares; 3 terms → Trinomial; 4 terms → Group', 'Step 3: Check each factor - can it factor further?', 'Step 4: Verify by expanding (multiplying back)'],
    redTitle: '❌ Factoring errors to avoid:',
    redItems: ['Skipping the GCF step - leaving the answer incompletely factored', 'Thinking factoring changes the value of the expression (it does not)', 'Declaring a trinomial "prime" without testing all factor pairs', 'Forgetting to verify - the only way to catch errors'],
    visualIcon: '🔍', visualTitle: 'Factoring = reverse of multiplying',
    visualEquation: '3(x + 4) = 3x + 12 ← multiply    3x + 12 = 3(x + 4) ← factor',
    visualBody: 'The arrow simply reverses. Both expressions are identical in value - factoring is restructuring, not simplifying.',
    insightTitle: 'GCF first - every single time',
    insightBody: 'Students who skip the GCF step often do more work, get wrong answers, or factor only partially. Scanning for the GCF takes five seconds and either solves the problem outright or dramatically simplifies what follows. Build the habit: GCF first, always.',
  },
  2: {
    badge: 'GCF Factoring', badgeBg: '#d1fae5', badgeColor: '#065f46',
    intro: 'The Greatest Common Factor of a polynomial is the largest monomial that divides every term evenly. Factoring it out is the most important and most frequently applied factoring technique.',
    paragraphs: [
      'To find the GCF of a polynomial: (1) find the GCF of the numerical coefficients using prime factorisation or the factor-list method; (2) find the GCF of the variable parts by taking the lowest power of each variable that appears in ALL terms; (3) multiply those together. For 12x³ + 8x² − 4x: coefficient GCF is GCF(12,8,4) = 4; variable GCF is x (lowest power of x appearing in all terms); polynomial GCF = 4x.',
      'After identifying the GCF, divide every term of the polynomial by the GCF. The quotients form the polynomial inside the parentheses. Write the GCF outside and the quotients inside. A critical detail: when a term is exactly equal to the GCF, dividing it produces 1 - not zero and not nothing. The 1 must appear inside the parentheses to maintain the correct number of terms.',
      'Factoring out a negative GCF is sometimes preferred when the leading coefficient of the polynomial is negative. This keeps the leading term inside the parentheses positive, making subsequent factoring steps cleaner. For −6x² + 3x − 9: factor out −3 to get −3(2x² − x + 3). The signs of all terms inside the parentheses flip when a negative GCF is factored out.',
    ],
    greenTitle: '✅ GCF factoring process:',
    greenItems: ['GCF of coefficients = largest integer dividing all coefficients', 'GCF of variables = lowest power of each variable present in ALL terms', 'Divide each term by the GCF to get the polynomial inside', 'Term ÷ GCF = 1 (not zero) when the term equals the GCF'],
    redTitle: '❌ GCF errors:',
    redItems: ['Taking too high a power for the variable GCF (must be the LOWEST)', 'Leaving a term out of the brackets', 'Writing 0 instead of 1 when a term equals the GCF', 'Using the LCM instead of the GCF'],
    visualIcon: '🔢', visualTitle: 'Find GCF - divide - write result',
    visualEquation: '12x³+8x²−4x → GCF=4x → 4x(3x²+2x−1)',
    visualBody: 'Each term is divided by 4x. The quotients 3x², 2x, and −1 form the polynomial inside the parentheses.',
    insightTitle: 'Verify: distribute back and match exactly',
    insightBody: 'After factoring out the GCF, always redistribute to confirm you get the original polynomial. If even one term does not match, recheck your GCF or your division. The entire point of factoring is that the factored and expanded forms are identical - proving they match is the only real verification.',
  },
  3: {
    badge: 'Factor by Grouping', badgeBg: '#fef3c7', badgeColor: '#b45309',
    intro: 'Factoring by grouping handles four-term polynomials by splitting them into two pairs, factoring the GCF from each pair, and then factoring out the resulting common binomial.',
    paragraphs: [
      'The grouping method works in four stages: (1) split the four terms into two pairs of two terms each; (2) factor the GCF from each pair separately - you will get expressions like a(cx + d) + b(cx + d); (3) the binomial (cx + d) appears as a common factor - factor it out to get (cx + d)(a + b); (4) verify by expanding. If the two groups do not produce a shared binomial factor after step 2, either the polynomial is prime, or you need to rearrange the terms and try a different grouping.',
      'The order of the four terms matters. The standard left-to-right grouping (first two + last two) usually works, but not always. If the first grouping fails to produce a shared binomial, try rearranging the polynomial. For example, x² + 5x + 2x + 10 and x² + 2x + 5x + 10 both group to give (x + 2)(x + 5), but starting with a different arrangement of the middle two terms shows the method works for any order.',
      'Factoring by grouping is also the final step in the AC method for trinomials with leading coefficient a ≠ 1. After rewriting the middle term using the AC pair, you have four terms that group perfectly. This connection - grouping as the engine powering the AC method - makes the grouping technique central to the entire factoring unit, not just a niche technique for four-term polynomials.',
    ],
    greenTitle: '✅ Grouping procedure:',
    greenItems: ['Split 4 terms into two pairs', 'Factor GCF from each pair', 'Both pairs must yield the SAME binomial factor', 'Factor out that shared binomial to get the final answer'],
    redTitle: '❌ Grouping errors:',
    redItems: ['Grouping when no shared binomial results - try rearranging first', 'Forgetting to factor the GCF from a pair (leaving coefficients inside)', 'Incorrect sign when factoring a negative from the second pair', 'Not checking whether the final factors can be factored further'],
    visualIcon: '🤝', visualTitle: 'Two pairs → two groups → one factored form',
    visualEquation: 'x³+2x²+3x+6 → x²(x+2)+3(x+2) → (x+2)(x²+3)',
    visualBody: 'The shared binomial (x+2) emerges from both groups. Factor it out and the remaining factor (x²+3) comes from the two group coefficients.',
    insightTitle: 'If grouping fails, rearrange - do not give up',
    insightBody: 'Grouping requires a specific arrangement of terms to work. If your first grouping produces two different binomials, do not declare the polynomial prime - try a different pairing of the four terms. In most algebra problems, if grouping is the expected method, one of the arrangements will work.',
  },
  4: {
    badge: 'Trinomials (a = 1)', badgeBg: '#ede9fe', badgeColor: '#7c3aed',
    intro: 'To factor x² + bx + c, find two numbers whose product is c and whose sum is b. These two numbers become the constants in the binomial factors (x + p)(x + q).',
    paragraphs: [
      'The factored form of x² + bx + c is (x + p)(x + q) where pq = c and p + q = b. To find p and q: list all factor pairs of c (including negative pairs), compute the sum of each pair, and identify which pair has sum equal to b. The sign of c determines whether p and q have the same sign or opposite signs. If c > 0, p and q share the sign of b. If c < 0, p and q have opposite signs, and the larger absolute value takes the sign of b.',
      'Listing factor pairs systematically prevents missed solutions. For c = 24: pairs are (1,24), (2,12), (3,8), (4,6) and their negatives. Checking all ensures you do not miss the correct pair. Once you find the pair with the required sum, write (x + p)(x + q) immediately. Verify by FOIL: the outer + inner terms should give bx and the last term should give c.',
      'If no integer pair of factors of c sums to b, the trinomial is prime over the integers - it cannot be factored using integer coefficients. This is not an error; it is a conclusion. But confirm by exhausting all factor pairs before declaring primality. A trinomial with c as a prime number (2, 3, 5, 7…) has very few pairs to check, making primality fast to confirm.',
    ],
    greenTitle: '✅ Factoring x² + bx + c:',
    greenItems: ['List all factor pairs of c (try both signs)', 'Find the pair whose SUM equals b', 'Write (x + p)(x + q) using that pair', 'Verify with FOIL - middle term must equal bx'],
    redTitle: '❌ Trinomial (a=1) errors:',
    redItems: ['Stopping after finding a product that works without checking the sum', 'Getting p and q confused (sum vs. product)', 'Missing negative factor pairs when c is positive', 'Not checking all pairs before declaring prime'],
    visualIcon: '🎯', visualTitle: 'Product = c, Sum = b',
    visualEquation: 'x²+7x+12: need ×=12, +=7 → (3)(4) ✓ → (x+3)(x+4)',
    visualBody: 'Find two numbers that multiply to the constant and add to the x-coefficient. Those two numbers are p and q in (x+p)(x+q).',
    insightTitle: 'Sum AND product - both must be satisfied',
    insightBody: 'Many students find a pair that satisfies one condition and stop. Both conditions must be met simultaneously - the pair must multiply to c AND add to b. Write both conditions before starting your search: "×=___, +=___" - then cross off pairs that fail either condition.',
  },
  5: {
    badge: 'Trinomials (a ≠ 1)', badgeBg: '#fee2e2', badgeColor: '#b91c1c',
    intro: 'When the leading coefficient is not 1, the AC method finds two numbers that split the middle term, enabling factoring by grouping. This method works for any factorable trinomial with any leading coefficient.',
    paragraphs: [
      'The AC method for ax² + bx + c: multiply a × c to get the AC product. Find two integers whose product equals AC and whose sum equals b - call them p and q. Rewrite bx as px + qx in the original trinomial, producing four terms. Factor these four terms by grouping. The result is two binomial factors. This method reduces the harder problem (a ≠ 1) to the grouping technique already mastered.',
      'Finding the AC pair follows the same rules as the a=1 case: if AC > 0 and b > 0, both numbers are positive; if AC > 0 and b < 0, both are negative; if AC < 0, the numbers have opposite signs with the larger absolute value taking the sign of b. Listing factor pairs of |AC| and testing their sums is systematic and guaranteed to find the pair if one exists.',
      'Trial and error is an alternative for small values of a and c. Write all factor pairs of a as the first terms and all factor pairs of c as the last terms, then test the outer + inner combination for each arrangement until the correct middle term appears. For large or prime values of a or c, the AC method is more reliable. Develop fluency with both methods and choose the faster one based on the numbers in front of you.',
    ],
    greenTitle: '✅ AC method steps:',
    greenItems: ['Compute AC = a × c', 'Find p, q: p×q = AC and p+q = b', 'Rewrite middle term: bx = px + qx (4 terms)', 'Factor by grouping to get two binomial factors'],
    redTitle: '❌ AC method errors:',
    redItems: ['Computing a+c instead of a×c for the AC product', 'Rewriting bx incorrectly (wrong split or wrong signs)', 'Grouping the wrong pairs after rewriting', 'Forgetting to factor out the GCF before applying AC'],
    visualIcon: '⚡', visualTitle: 'AC method in action',
    visualEquation: '2x²+7x+3: AC=6, need ×=6,+=7 → (1,6) → 2x²+x+6x+3 → (2x+1)(x+3)',
    visualBody: 'Split 7x into 1x+6x. Group (2x²+x)+(6x+3). Factor each pair: x(2x+1)+3(2x+1). Result: (2x+1)(x+3).',
    insightTitle: 'When AC fails, check for a GCF you missed',
    insightBody: 'If you cannot find an integer AC pair, check whether you missed a GCF. Factor it out first, then re-apply AC to the simpler trinomial inside. A common scenario: 6x²+12x+6 looks hard for AC, but factoring out 6 gives 6(x²+2x+1) = 6(x+1)² - trivial once the GCF is removed.',
  },
  6: {
    badge: 'Difference of Squares', badgeBg: '#f0f9ff', badgeColor: '#0369a1',
    intro: 'The Difference of Squares pattern a² − b² = (a + b)(a − b) applies whenever a binomial has a minus sign between two perfect square terms. Recognising this pattern lets you factor instantly without any trial.',
    paragraphs: [
      'Three conditions must all be true for the Difference of Squares pattern to apply: (1) there are exactly two terms; (2) the sign between them is minus; (3) both terms are perfect squares. If all three hold, factor as (√first + √second)(√first − √second). For 25x² − 49: √(25x²) = 5x and √49 = 7, so the factorisation is (5x + 7)(5x − 7). If any condition fails, this pattern does not apply.',
      'Recognising perfect squares is a prerequisite. Perfect square numbers: 1, 4, 9, 16, 25, 36, 49, 64, 81, 100, 121, 144, 169, 196, 225. Perfect square variable terms: x², x⁴, x⁶, 4x², 9x², 16x⁴, etc. A term like 3x² is NOT a perfect square (3 is not a perfect square). A term like 8x² is NOT a perfect square (8 is not a perfect square). When in doubt: take the square root of the coefficient - if it is irrational, the term is not a perfect square.',
      'Always combine the GCF step with the Difference of Squares step. For 2x² − 50: factor out 2 first to get 2(x² − 25), then apply the pattern: 2(x + 5)(x − 5). Applying Difference of Squares before removing the GCF often produces factors with a common factor still inside - the sign that the GCF was skipped. Also check whether the factored result can apply the pattern again - some quartic polynomials factor twice.',
    ],
    greenTitle: '✅ Difference of Squares checklist:',
    greenItems: ['Two terms (binomial) only', 'Minus sign between the terms', 'Both terms are perfect squares', 'Result: (a+b)(a−b) - two factors, never three'],
    redTitle: '❌ Difference of Squares errors:',
    redItems: ['Trying to factor a PLUS: a²+b² is prime over integers', 'Using when terms are not perfect squares', 'Forgetting the GCF before applying the pattern', 'Not checking if a resulting factor can be factored again'],
    visualIcon: '◻️', visualTitle: 'Two squares, one minus, two factors',
    visualEquation: 'x²−49 = (x)²−(7)² = (x+7)(x−7)',
    visualBody: 'Take the square root of each term. Put one in a sum factor, one in a difference factor. The middle term always cancels when you verify by FOIL.',
    insightTitle: 'Sum of squares is prime - do not confuse them',
    insightBody: 'x² + 49 cannot be factored over the integers. Only the DIFFERENCE (minus sign) of two squares factors. This is one of the most common errors - writing (x+7)² or (x+7)(x−7) for x²+49. Neither is correct. When you see a plus sign, move on and try another approach.',
  },
  7: {
    badge: 'Perfect Square Trinomials', badgeBg: '#fdf4ff', badgeColor: '#7c3aed',
    intro: 'A perfect square trinomial is the result of squaring a binomial. Recognising the pattern lets you skip all factoring steps and write the answer as a squared binomial in one step.',
    paragraphs: [
      'A perfect square trinomial satisfies three tests: (1) the first and last terms are perfect squares; (2) the middle term equals twice the product of the square roots of the first and last terms; (3) the middle term is either positive (→ (a+b)²) or negative (→ (a−b)²). If all three tests pass, factor as a squared binomial. The test is quick: take the square root of the first term (that is a), take the square root of the last term (that is b), double their product (that is 2ab) - if it matches the middle term, you have a perfect square trinomial.',
      'The last term is always positive in a perfect square trinomial, regardless of whether the middle term is positive or negative. (a−b)² = a² − 2ab + b² - the b² is positive because squaring removes the negative sign. This is the most important distinction from the Difference of Squares pattern: a² − b² has a negative last term (it is a product of two different binomials), while (a−b)² has a positive last term (it is a single binomial squared).',
      'When a trinomial passes all three perfect square tests, there is no need for the AC method or trial and error - the factorisation is immediate. For 9x² − 30x + 25: first term √(9x²) = 3x; last term √25 = 5; 2(3x)(5) = 30x; middle is −30x ✓; factor as (3x−5)². But when one test fails, do not force this pattern - use AC or trial and error instead.',
    ],
    greenTitle: '✅ Perfect square trinomial checklist:',
    greenItems: ['First term is a perfect square: √(first) = a', 'Last term is a perfect square: √(last) = b (always positive!)', 'Middle term = ±2ab  (2 × first root × last root)', 'Factor: (a+b)² if middle is positive, (a−b)² if negative'],
    redTitle: '❌ Perfect square trinomial errors:',
    redItems: ['(a−b)² = a²−b²  ← WRONG - confusing with difference of squares', 'Forgetting the last term must be POSITIVE', 'Checking only the first and last terms without verifying the middle', 'Writing (a+b)² when the middle is negative (should be (a−b)²)'],
    visualIcon: '⬛', visualTitle: 'Three-test identification',
    visualEquation: 'x²−10x+25: √(x²)=x, √25=5, 2(x)(5)=10x ✓ → (x−5)²',
    visualBody: 'All three tests pass. The middle is −10x (negative), so the pattern is (a−b)². Factor: (x−5)².',
    insightTitle: 'The middle term reveals the sign',
    insightBody: 'Once you confirm the first and last terms are perfect squares and 2ab matches the middle term\'s magnitude, the sign of the middle term tells you everything: positive middle → (a+b)², negative middle → (a−b)². There is no ambiguity - one test, one answer.',
  },
  8: {
    badge: 'Factor Completely', badgeBg: '#ecfdf5', badgeColor: '#059669',
    intro: 'Factoring completely means applying factoring techniques in sequence until no factor can be reduced further. A polynomial is fully factored when every factor is prime over the integers.',
    paragraphs: [
      'The complete factoring algorithm: (1) Factor out the GCF from the entire polynomial. (2) Look at what remains inside: if it is a binomial, test for Difference of Squares; if it is a trinomial, apply the appropriate trinomial technique; if it has four terms, use grouping. (3) After each step, examine every factor produced - can any of them be factored further? Keep factoring until every factor is prime. (4) Write the complete factored form and verify by expanding.',
      'A particularly common multi-step scenario: GCF followed by Difference of Squares. For 4x⁴ − 64: GCF = 4, giving 4(x⁴ − 16). Then x⁴ − 16 = (x² + 4)(x² − 4). Then x² − 4 = (x + 2)(x − 2). And x² + 4 is a sum of squares - prime over integers. Final answer: 4(x² + 4)(x + 2)(x − 2). Three rounds of factoring from one polynomial.',
      'Another common multi-step scenario: GCF followed by a perfect square trinomial. For 2x² + 8x + 8: GCF = 2, giving 2(x² + 4x + 4). Then x² + 4x + 4 = (x + 2)². Final answer: 2(x + 2)². Without factoring the GCF first, you would be trying to factor a non-monic trinomial when the problem is actually simpler - another reason the GCF step is mandatory.',
    ],
    greenTitle: '✅ Factoring completely:',
    greenItems: ['GCF first - always, every time', 'After each step: look at ALL factors, check each one for further factoring', 'Sum of squares (a²+b²) is prime - stop there', 'Verify by expanding the complete factored form'],
    redTitle: '❌ Incomplete factoring errors:',
    redItems: ['Stopping after the GCF without checking if factors simplify further', 'Applying Difference of Squares only once when it applies again', 'Treating a²+b² as factorable (it is not - over the integers)', 'Losing track of the GCF in the final answer'],
    visualIcon: '✅', visualTitle: 'Multi-step: GCF → Difference of Squares',
    visualEquation: '2x²−18 → 2(x²−9) → 2(x+3)(x−3)  ← fully factored',
    visualBody: 'Step 1: GCF=2. Step 2: x²−9 is difference of squares. Step 3: neither (x+3) nor (x−3) can factor further. Done.',
    insightTitle: 'Ask after every step: "Can this factor again?"',
    insightBody: 'After each factoring step, point at every individual factor and ask the question: "Is this prime?" If any factor has degree ≥ 2, it might factor further. Only when every factor passes the prime test is the polynomial truly completely factored.',
  },
  9: {
    badge: 'Zero Product Property', badgeBg: '#fff7ed', badgeColor: '#c2410c',
    intro: 'The Zero Product Property connects factoring to equation solving. If a product of factors equals zero, at least one factor must be zero. Setting each factor equal to zero and solving gives all solutions of the equation.',
    paragraphs: [
      'The Zero Product Property: if A × B = 0, then A = 0 or B = 0. This extends to any number of factors: if A × B × C = 0, then A = 0 or B = 0 or C = 0. The property works only when the product equals ZERO - if the product equals any other number (like 6), you cannot split it into individual factor equations. This is why moving all terms to one side before factoring is the essential first step.',
      'The solving process: (1) Write the equation with all terms on one side, zero on the other. (2) Factor the polynomial on the non-zero side completely. (3) Set each factor equal to zero and solve each resulting linear equation. (4) Check all solutions in the original equation. A quadratic equation has at most 2 solutions (from the Fundamental Theorem of Algebra, the degree determines the maximum count of solutions).',
      'The most common error when applying this property to equations like x² = 5x is dividing both sides by x. This loses the solution x = 0. Instead, move all terms to one side: x² − 5x = 0, factor out x: x(x − 5) = 0, then apply the property: x = 0 or x = 5. Dividing by a variable is never safe - factoring is always the correct approach when a variable appears on both sides.',
    ],
    greenTitle: '✅ Solving by factoring:',
    greenItems: ['Move ALL terms to one side first (= 0)', 'Factor the polynomial completely', 'Set each factor = 0 and solve each mini-equation', 'Check all solutions in the ORIGINAL equation'],
    redTitle: '❌ Zero Product Property errors:',
    redItems: ['Using it when the product ≠ 0 (e.g., AB=6 does NOT split)', 'Dividing by a variable - loses the x=0 solution', 'Not setting the equation to zero before factoring', 'Forgetting one of the solutions when a factor appears twice'],
    visualIcon: '🎯', visualTitle: 'Factor → set each factor to zero → solve',
    visualEquation: 'x²−5x+6=0 → (x−2)(x−3)=0 → x=2 or x=3',
    visualBody: 'Two factors: each can independently be zero. Setting each to zero gives a separate linear equation with its own solution.',
    insightTitle: 'Never divide by a variable',
    insightBody: 'Dividing both sides of x² = 5x by x gives x = 5 - correct but INCOMPLETE. The solution x = 0 is lost because division by zero is undefined. The factoring path x(x−5)=0 catches both solutions every time. This error appears on virtually every algebra test - avoid it by always moving terms to one side first.',
  },
  10: {
    badge: 'Applications', badgeBg: '#fef9c3', badgeColor: '#854d0e',
    intro: 'Factoring translates directly into solving geometric area problems, finding the zeros (x-intercepts) of parabolas, solving number puzzles, and modelling real-world scenarios like projectile motion.',
    paragraphs: [
      'Geometric applications: the area of a rectangle is length × width. If the area is given as a trinomial, factoring reveals the dimensions. For area = x² + 10x + 24 = (x + 4)(x + 6), the dimensions are (x + 4) and (x + 6) - the variable x represents some base measurement. Given one dimension, the other is found by division (or recognising the factor). Given the area value, set the polynomial equal to that value and solve by factoring.',
      'Zeros and x-intercepts: the zeros of a polynomial P(x) are the values where P(x) = 0 - equivalently, the x-coordinates where the graph crosses the x-axis. Setting P(x) = 0 and factoring solves for these zeros. For a parabola, the zeros are the x-intercepts of the U-shaped graph. A factored quadratic ax² + bx + c = a(x − r)(x − s) immediately reveals the x-intercepts as x = r and x = s without graphing.',
      'Physics applications: projectile height is modelled by h = −16t² + v₀t + h₀, where t is time, v₀ is initial speed, and h₀ is initial height. Setting h = 0 and factoring gives the time when the object hits the ground. For h = −16t² + 64t: factor out −16t to get −16t(t − 4) = 0, giving t = 0 (launch) and t = 4 seconds (landing). Number problems - "find two numbers whose product is P and sum is S" - are set up as quadratics and solved the same way.',
    ],
    greenTitle: '✅ Application strategy:',
    greenItems: ['Write a polynomial equation from the given information', 'Move all terms to one side (= 0)', 'Factor completely', 'Interpret all solutions in context - reject negatives for physical quantities'],
    redTitle: '⚠️ Application errors:',
    redItems: ['Forgetting to reject negative/non-physical solutions', 'Not setting up the equation equal to zero before factoring', 'Confusing zeros with y-intercepts (zeros are on the x-axis)', 'Using the polynomial value instead of setting it to zero'],
    visualIcon: '📐', visualTitle: 'Zeros = x-intercepts of the parabola',
    visualEquation: 'P(x)=x²−5x+6=(x−2)(x−3) → zeros at x=2 and x=3',
    visualBody: 'The factored form reveals the x-intercepts immediately. The parabola crosses the x-axis at x=2 and x=3.',
    insightTitle: 'Reject solutions that make no physical sense',
    insightBody: 'A quadratic often gives two mathematical solutions. In context, only some are valid. Negative time, negative length, and negative count are all physically impossible. Always state which solution is rejected and why - this interpretation is part of the complete answer in any application problem.',
  },
};

// ─── SVG VISUALS ─────────────────────────────────────────────────────────────
const LESSON_VISUALS = {
  1:(
    <svg width="100%" viewBox="0 0 280 200" style={{display:'block',borderRadius:8}}>
      <rect width="280" height="200" fill="#eff6ff"/>
      <text x={140} y={16} textAnchor="middle" fontSize={10} fontWeight={700} fill="#1e40af" fontFamily="sans-serif">Factoring Roadmap</text>
      <rect x={90} y={24} width={100} height={22} rx={5} fill="#2563eb"/>
      <text x={140} y={39} textAnchor="middle" fontSize={9} fontWeight={700} fill="white" fontFamily="sans-serif">Factor out GCF first!</text>
      <line x1={80} y1={58} x2={80} y2={68} stroke="#374151" strokeWidth={1.5}/>
      <line x1={140} y1={58} x2={140} y2={68} stroke="#374151" strokeWidth={1.5}/>
      <line x1={200} y1={58} x2={200} y2={68} stroke="#374151" strokeWidth={1.5}/>
      <text x={140} y={56} textAnchor="middle" fontSize={8} fontWeight={700} fill="#374151" fontFamily="sans-serif">How many terms remain?</text>
      {[['2 terms','Diff. of Squares','#0369a1','#dbeafe','#0369a1','26','72'],
        ['3 terms','Trinomial','#7c3aed','#ede9fe','#7c3aed','112','72'],
        ['4 terms','Grouping','#b45309','#fef3c7','#b45309','194','72']].map(([t,m,bg,fill,tc,x,y])=>(
        <g key={t}>
          <rect x={Number(x)-30} y={Number(y)} width={60} height={32} rx={5} fill={fill} stroke={bg} strokeWidth={1}/>
          <text x={x} y={Number(y)+13} textAnchor="middle" fontSize={8} fontWeight={700} fill={tc} fontFamily="sans-serif">{t}</text>
          <text x={x} y={Number(y)+25} textAnchor="middle" fontSize={7} fill={tc} fontFamily="sans-serif">{m}</text>
        </g>
      ))}
      <rect x={8} y={118} width={264} height={18} rx={5} fill="#d1fae5"/>
      <text x={140} y={130} textAnchor="middle" fontSize={8} fontWeight={700} fill="#166534" fontFamily="sans-serif">After each step: can any factor be factored further?</text>
      <rect x={8} y={142} width={264} height={18} rx={5} fill="#fef3c7"/>
      <text x={140} y={154} textAnchor="middle" fontSize={8} fontWeight={700} fill="#b45309" fontFamily="sans-serif">Always verify by expanding the factored form back!</text>
      <rect x={8} y={166} width={264} height={26} rx={5} fill="#fee2e2"/>
      <text x={140} y={178} textAnchor="middle" fontSize={8} fontWeight={700} fill="#b91c1c" fontFamily="sans-serif">Factoring = restructuring, NOT simplifying</text>
      <text x={140} y={190} textAnchor="middle" fontSize={7} fill="#b91c1c" fontFamily="sans-serif">Original and factored forms have identical values</text>
    </svg>
  ),
  2:(
    <svg width="100%" viewBox="0 0 280 200" style={{display:'block',borderRadius:8}}>
      <rect width="280" height="200" fill="#f0fdf4"/>
      <text x={140} y={16} textAnchor="middle" fontSize={10} fontWeight={700} fill="#166534" fontFamily="sans-serif">GCF Factoring Process</text>
      <rect x={8} y={24} width={264} height={22} rx={5} fill="white" stroke="#86efac" strokeWidth={1.5}/>
      <text x={140} y={39} textAnchor="middle" fontSize={10} fontWeight={700} fill="#1e293b" fontFamily="monospace">12x³ + 8x² − 4x</text>
      <rect x={8} y={52} width={80} height={40} rx={5} fill="#dbeafe"/>
      <text x={48} y={66} textAnchor="middle" fontSize={7} fontWeight={700} fill="#1d4ed8" fontFamily="sans-serif">Coeff GCF</text>
      <text x={48} y={80} textAnchor="middle" fontSize={9} fontWeight={800} fill="#1d4ed8" fontFamily="monospace">GCF(12,8,4)=4</text>
      <rect x={100} y={52} width={80} height={40} rx={5} fill="#d1fae5"/>
      <text x={140} y={66} textAnchor="middle" fontSize={7} fontWeight={700} fill="#166534" fontFamily="sans-serif">Variable GCF</text>
      <text x={140} y={80} textAnchor="middle" fontSize={9} fontWeight={800} fill="#166534" fontFamily="monospace">x³,x²,x → x</text>
      <rect x={192} y={52} width={80} height={40} rx={5} fill="#fef3c7"/>
      <text x={232} y={66} textAnchor="middle" fontSize={7} fontWeight={700} fill="#b45309" fontFamily="sans-serif">Poly GCF</text>
      <text x={232} y={80} textAnchor="middle" fontSize={9} fontWeight={800} fill="#b45309" fontFamily="monospace">4x</text>
      <text x={140} y={106} textAnchor="middle" fontSize={8} fontWeight={700} fill="#374151" fontFamily="sans-serif">Divide each term by GCF:</text>
      <rect x={8} y={112} width={264} height={30} rx={5} fill="white" stroke="#e5e7eb" strokeWidth={1}/>
      <text x={140} y={126} textAnchor="middle" fontSize={9} fill="#374151" fontFamily="monospace">12x³÷4x=3x²   8x²÷4x=2x   −4x÷4x=−1</text>
      <rect x={8} y={148} width={264} height={22} rx={5} fill="#dcfce7"/>
      <text x={140} y={163} textAnchor="middle" fontSize={11} fontWeight={800} fill="#166534" fontFamily="monospace">4x(3x² + 2x − 1)</text>
      <rect x={8} y={176} width={264} height={18} rx={5} fill="#fee2e2"/>
      <text x={140} y={188} textAnchor="middle" fontSize={8} fontWeight={700} fill="#b91c1c" fontFamily="sans-serif">⚠ term ÷ GCF = 1 (never 0) when term = GCF</text>
    </svg>
  ),
  3:(
    <svg width="100%" viewBox="0 0 280 200" style={{display:'block',borderRadius:8}}>
      <rect width="280" height="200" fill="#fffbeb"/>
      <text x={140} y={16} textAnchor="middle" fontSize={10} fontWeight={700} fill="#b45309" fontFamily="sans-serif">Factor by Grouping</text>
      <rect x={8} y={24} width={264} height={22} rx={5} fill="white" stroke="#fde68a" strokeWidth={1.5}/>
      <text x={140} y={39} textAnchor="middle" fontSize={10} fontWeight={700} fill="#1e293b" fontFamily="monospace">x³ + 2x² + 3x + 6</text>
      <text x={140} y={58} textAnchor="middle" fontSize={8} fontWeight={700} fill="#b45309" fontFamily="sans-serif">Step 1: Split into two pairs</text>
      <rect x={8} y={64} width={124} height={24} rx={4} fill="#dbeafe"/>
      <text x={70} y={80} textAnchor="middle" fontSize={9} fontWeight={700} fill="#1d4ed8" fontFamily="monospace">(x³ + 2x²)</text>
      <rect x={148} y={64} width={124} height={24} rx={4} fill="#ede9fe"/>
      <text x={210} y={80} textAnchor="middle" fontSize={9} fontWeight={700} fill="#7c3aed" fontFamily="monospace">(3x + 6)</text>
      <text x={140} y={102} textAnchor="middle" fontSize={8} fontWeight={700} fill="#b45309" fontFamily="sans-serif">Step 2: Factor GCF from each pair</text>
      <rect x={8} y={108} width={124} height={24} rx={4} fill="#dbeafe"/>
      <text x={70} y={124} textAnchor="middle" fontSize={9} fontWeight={700} fill="#1d4ed8" fontFamily="monospace">x²(x + 2)</text>
      <rect x={148} y={108} width={124} height={24} rx={4} fill="#ede9fe"/>
      <text x={210} y={124} textAnchor="middle" fontSize={9} fontWeight={700} fill="#7c3aed" fontFamily="monospace">3(x + 2)</text>
      <text x={140} y={146} textAnchor="middle" fontSize={8} fontWeight={700} fill="#166534" fontFamily="sans-serif">Step 3: Factor out common binomial (x+2)</text>
      <rect x={8} y={152} width={264} height={24} rx={5} fill="#dcfce7"/>
      <text x={140} y={168} textAnchor="middle" fontSize={12} fontWeight={800} fill="#166534" fontFamily="monospace">(x + 2)(x² + 3)</text>
      <rect x={8} y={180} width={264} height={14} rx={4} fill="#fef3c7"/>
      <text x={140} y={190} textAnchor="middle" fontSize={7} fontWeight={700} fill="#b45309" fontFamily="sans-serif">Both pairs MUST share the same binomial - if not, rearrange the terms</text>
    </svg>
  ),
  4:(
    <svg width="100%" viewBox="0 0 280 200" style={{display:'block',borderRadius:8}}>
      <rect width="280" height="200" fill="#faf5ff"/>
      <text x={140} y={16} textAnchor="middle" fontSize={10} fontWeight={700} fill="#7c3aed" fontFamily="sans-serif">Factoring x² + bx + c</text>
      <rect x={8} y={24} width={264} height={22} rx={5} fill="white" stroke="#c4b5fd" strokeWidth={1.5}/>
      <text x={140} y={39} textAnchor="middle" fontSize={11} fontWeight={800} fill="#1e293b" fontFamily="monospace">x² + 7x + 12</text>
      <rect x={8} y={52} width={264} height={28} rx={5} fill="#ede9fe"/>
      <text x={140} y={64} textAnchor="middle" fontSize={8} fontWeight={700} fill="#7c3aed" fontFamily="sans-serif">Find p and q:  p × q = 12  and  p + q = 7</text>
      <text x={140} y={76} textAnchor="middle" fontSize={8} fill="#7c3aed" fontFamily="sans-serif">List factor pairs of 12: (1,12) (2,6) (3,4)</text>
      <rect x={8} y={86} width={264} height={44} rx={5} fill="white" stroke="#e5e7eb" strokeWidth={1}/>
      <text x={55} y={100} textAnchor="middle" fontSize={8} fill="#9ca3af" fontFamily="monospace">1×12=12, 1+12=13 ✗</text>
      <text x={55} y={112} textAnchor="middle" fontSize={8} fill="#9ca3af" fontFamily="monospace">2×6=12,  2+6=8  ✗</text>
      <text x={200} y={100} textAnchor="middle" fontSize={9} fontWeight={700} fill="#166534" fontFamily="monospace">3×4=12 ✓</text>
      <text x={200} y={114} textAnchor="middle" fontSize={9} fontWeight={700} fill="#166534" fontFamily="monospace">3+4=7  ✓</text>
      <rect x={8} y={136} width={264} height={24} rx={5} fill="#dcfce7"/>
      <text x={140} y={152} textAnchor="middle" fontSize={12} fontWeight={800} fill="#166534" fontFamily="monospace">x² + 7x + 12 = (x+3)(x+4)</text>
      <rect x={8} y={166} width={264} height={26} rx={5} fill="#fef3c7"/>
      <text x={140} y={178} textAnchor="middle" fontSize={8} fontWeight={700} fill="#b45309" fontFamily="sans-serif">Verify: (x+3)(x+4)=x²+7x+12 ✓</text>
      <text x={140} y={188} textAnchor="middle" fontSize={7} fill="#b45309" fontFamily="sans-serif">FOIL confirms: F=x², O=4x, I=3x, L=12</text>
    </svg>
  ),
  5:(
    <svg width="100%" viewBox="0 0 280 200" style={{display:'block',borderRadius:8}}>
      <rect width="280" height="200" fill="#fff5f5"/>
      <text x={140} y={16} textAnchor="middle" fontSize={10} fontWeight={700} fill="#b91c1c" fontFamily="sans-serif">AC Method: 2x² + 7x + 3</text>
      {[['Step 1: AC = a×c','2×3 = 6','#1d4ed8','#dbeafe','24'],
        ['Step 2: Find p,q (×=6, +=7)','(1)(6): 1+6=7 ✓','#166534','#dcfce7','58'],
        ['Step 3: Rewrite middle term','2x²+ x +6x +3','#b45309','#fef3c7','92'],
        ['Step 4: Group','(2x²+x)+(6x+3)','#7c3aed','#ede9fe','126']].map(([lbl,val,tc,bg,y])=>(
        <g key={lbl}>
          <rect x={8} y={Number(y)} width={264} height={26} rx={5} fill={bg}/>
          <text x={14} y={Number(y)+12} fontSize={7} fontWeight={700} fill={tc} fontFamily="sans-serif">{lbl}</text>
          <text x={140} y={Number(y)+20} textAnchor="middle" fontSize={10} fontWeight={800} fill={tc} fontFamily="monospace">{val}</text>
        </g>
      ))}
      <text x={140} y={167} textAnchor="middle" fontSize={8} fontWeight={700} fill="#374151" fontFamily="sans-serif">= x(2x+1)+3(2x+1) = (2x+1)(x+3)</text>
      <rect x={8} y={174} width={264} height={20} rx={5} fill="#dcfce7"/>
      <text x={140} y={187} textAnchor="middle" fontSize={9} fontWeight={800} fill="#166534" fontFamily="monospace">Result: (2x+1)(x+3)  ←  verify by FOIL ✓</text>
    </svg>
  ),
  6:(
    <svg width="100%" viewBox="0 0 280 200" style={{display:'block',borderRadius:8}}>
      <rect width="280" height="200" fill="#f0f9ff"/>
      <text x={140} y={16} textAnchor="middle" fontSize={10} fontWeight={700} fill="#0369a1" fontFamily="sans-serif">Difference of Squares: 3 Conditions</text>
      {[['✓ Condition 1: Two terms (binomial)','x² − 49','#0369a1','#dbeafe','24'],
        ['✓ Condition 2: MINUS sign between them','x² − 49','#059669','#d1fae5','56'],
        ['✓ Condition 3: Both are perfect squares','x²=(x)²  49=7²','#7c3aed','#ede9fe','88']].map(([c,ex,tc,bg,y])=>(
        <g key={c}>
          <rect x={8} y={Number(y)} width={264} height={26} rx={5} fill={bg}/>
          <text x={14} y={Number(y)+12} fontSize={7} fontWeight={700} fill={tc} fontFamily="sans-serif">{c}</text>
          <text x={250} y={Number(y)+20} textAnchor="end" fontSize={9} fontWeight={700} fill={tc} fontFamily="monospace">{ex}</text>
        </g>
      ))}
      <rect x={8} y={124} width={264} height={24} rx={5} fill="#0369a1"/>
      <text x={140} y={140} textAnchor="middle" fontSize={11} fontWeight={800} fill="white" fontFamily="monospace">x² − 49 = (x+7)(x−7)</text>
      <rect x={8} y={154} width={264} height={36} rx={5} fill="#fee2e2" stroke="#fca5a5" strokeWidth={1}/>
      <text x={140} y={167} textAnchor="middle" fontSize={9} fontWeight={700} fill="#b91c1c" fontFamily="sans-serif">⚠ x² + 49  →  PLUS sign = CANNOT factor!</text>
      <text x={140} y={182} textAnchor="middle" fontSize={8} fill="#b91c1c" fontFamily="sans-serif">Sum of squares is prime over the integers</text>
    </svg>
  ),
  7:(
    <svg width="100%" viewBox="0 0 280 200" style={{display:'block',borderRadius:8}}>
      <rect width="280" height="200" fill="#fdf4ff"/>
      <text x={140} y={16} textAnchor="middle" fontSize={10} fontWeight={700} fill="#7c3aed" fontFamily="sans-serif">Perfect Square Trinomial - 3-Test Check</text>
      <rect x={8} y={24} width={264} height={22} rx={5} fill="white" stroke="#c4b5fd" strokeWidth={1.5}/>
      <text x={140} y={39} textAnchor="middle" fontSize={11} fontWeight={800} fill="#1e293b" fontFamily="monospace">x² − 10x + 25</text>
      {[['Test 1: √(first) = a','√(x²) = x → a = x','✓','#1d4ed8','56'],
        ['Test 2: √(last) = b','√(25) = 5 → b = 5','✓','#059669','84'],
        ['Test 3: middle = ±2ab','2(x)(5)=10x, middle is −10x','✓','#7c3aed','112']].map(([t,v,chk,tc,y])=>(
        <g key={t}>
          <rect x={8} y={Number(y)} width={230} height={22} rx={4} fill="#f9fafb" stroke="#e5e7eb" strokeWidth={1}/>
          <text x={14} y={Number(y)+9} fontSize={7} fontWeight={700} fill="#374151" fontFamily="sans-serif">{t}</text>
          <text x={14} y={Number(y)+19} fontSize={8} fontWeight={700} fill={tc} fontFamily="monospace">{v}</text>
          <rect x={244} y={Number(y)} width={28} height={22} rx={4} fill="#dcfce7"/>
          <text x={258} y={Number(y)+15} textAnchor="middle" fontSize={12} fontWeight={800} fill="#166534" fontFamily="sans-serif">{chk}</text>
        </g>
      ))}
      <rect x={8} y={144} width={264} height={24} rx={5} fill="#ede9fe"/>
      <text x={140} y={160} textAnchor="middle" fontSize={11} fontWeight={800} fill="#7c3aed" fontFamily="monospace">x² − 10x + 25 = (x − 5)²</text>
      <rect x={8} y={174} width={264} height={20} rx={5} fill="#fee2e2"/>
      <text x={140} y={187} textAnchor="middle" fontSize={8} fontWeight={700} fill="#b91c1c" fontFamily="sans-serif">Middle negative → (a−b)²  |  Middle positive → (a+b)²</text>
    </svg>
  ),
  8:(
    <svg width="100%" viewBox="0 0 280 200" style={{display:'block',borderRadius:8}}>
      <rect width="280" height="200" fill="#ecfdf5"/>
      <text x={140} y={16} textAnchor="middle" fontSize={10} fontWeight={700} fill="#166534" fontFamily="sans-serif">Factoring Completely - Multi-Step Example</text>
      <rect x={8} y={24} width={264} height={22} rx={5} fill="white" stroke="#6ee7b7" strokeWidth={1.5}/>
      <text x={140} y={39} textAnchor="middle" fontSize={11} fontWeight={700} fill="#1e293b" fontFamily="monospace">4x⁴ − 64</text>
      {[['Step 1: GCF = 4','4(x⁴ − 16)','#1d4ed8','#dbeafe','52'],
        ['Step 2: x⁴−16 = Diff. of Sq.','4(x²+4)(x²−4)','#7c3aed','#ede9fe','84'],
        ['Step 3: x²−4 = Diff. of Sq. again','4(x²+4)(x+2)(x−2)','#166534','#dcfce7','116'],
        ['Step 4: Is x²+4 factorable?','No - sum of squares → STOP','#b45309','#fef3c7','148']].map(([lbl,val,tc,bg,y])=>(
        <g key={lbl}>
          <rect x={8} y={Number(y)} width={264} height={26} rx={5} fill={bg}/>
          <text x={14} y={Number(y)+11} fontSize={7} fontWeight={700} fill={tc} fontFamily="sans-serif">{lbl}</text>
          <text x={140} y={Number(y)+22} textAnchor="middle" fontSize={9} fontWeight={700} fill={tc} fontFamily="monospace">{val}</text>
        </g>
      ))}
      <rect x={8} y={180} width={264} height={16} rx={4} fill="#166534"/>
      <text x={140} y={191} textAnchor="middle" fontSize={8} fontWeight={700} fill="white" fontFamily="sans-serif">Complete: 4(x²+4)(x+2)(x−2)</text>
    </svg>
  ),
  9:(
    <svg width="100%" viewBox="0 0 280 200" style={{display:'block',borderRadius:8}}>
      <rect width="280" height="200" fill="#fff7ed"/>
      <text x={140} y={16} textAnchor="middle" fontSize={10} fontWeight={700} fill="#c2410c" fontFamily="sans-serif">Zero Product Property</text>
      <rect x={8} y={24} width={264} height={22} rx={5} fill="white" stroke="#fed7aa" strokeWidth={1.5}/>
      <text x={140} y={39} textAnchor="middle" fontSize={10} fontWeight={700} fill="#1e293b" fontFamily="monospace">x² − 5x + 6 = 0</text>
      {[['Step 1: Already = 0 ✓  →  Factor','(x−2)(x−3) = 0','#1d4ed8','#dbeafe','52'],
        ['Step 2: Set each factor = 0','x−2=0  |  x−3=0','#7c3aed','#ede9fe','84'],
        ['Step 3: Solve each','x=2  |  x=3','#166534','#dcfce7','116']].map(([lbl,val,tc,bg,y])=>(
        <g key={lbl}>
          <rect x={8} y={Number(y)} width={264} height={26} rx={5} fill={bg}/>
          <text x={14} y={Number(y)+11} fontSize={7} fontWeight={700} fill={tc} fontFamily="sans-serif">{lbl}</text>
          <text x={140} y={Number(y)+22} textAnchor="middle" fontSize={10} fontWeight={700} fill={tc} fontFamily="monospace">{val}</text>
        </g>
      ))}
      <rect x={8} y={150} width={264} height={18} rx={4} fill="#dcfce7"/>
      <text x={140} y={162} textAnchor="middle" fontSize={9} fontWeight={800} fill="#166534" fontFamily="sans-serif">Solutions: x = 2 or x = 3  ← verify in original!</text>
      <rect x={8} y={174} width={264} height={20} rx={5} fill="#fee2e2"/>
      <text x={140} y={182} textAnchor="middle" fontSize={7} fontWeight={700} fill="#b91c1c" fontFamily="sans-serif">⚠ NEVER divide by a variable - you lose solutions!</text>
      <text x={140} y={192} textAnchor="middle" fontSize={7} fill="#b91c1c" fontFamily="sans-serif">x²=5x → divide by x gives x=5 only - WRONG. Factor: x(x−5)=0 → x=0 or 5</text>
    </svg>
  ),
  10:(
    <svg width="100%" viewBox="0 0 280 200" style={{display:'block',borderRadius:8}}>
      <rect width="280" height="200" fill="#fef9c3"/>
      <text x={140} y={16} textAnchor="middle" fontSize={10} fontWeight={700} fill="#854d0e" fontFamily="sans-serif">Applications of Factoring</text>
      <rect x={8} y={24} width={264} height={40} rx={6} fill="white" stroke="#fde68a" strokeWidth={1.5}/>
      <text x={140} y={38} textAnchor="middle" fontSize={8} fontWeight={700} fill="#374151" fontFamily="sans-serif">Area = x² + 8x + 15 = (x+3)(x+5)</text>
      <text x={140} y={54} textAnchor="middle" fontSize={8} fill="#6b7280" fontFamily="sans-serif">Dimensions: length=(x+5), width=(x+3)</text>
      <rect x={8} y={72} width={264} height={40} rx={6} fill="white" stroke="#fde68a" strokeWidth={1.5}/>
      <text x={140} y={86} textAnchor="middle" fontSize={8} fontWeight={700} fill="#374151" fontFamily="sans-serif">Zeros of P(x) = x²−7x+10 = (x−2)(x−5)</text>
      <text x={140} y={102} textAnchor="middle" fontSize={8} fill="#6b7280" fontFamily="sans-serif">x-intercepts: x=2 and x=5 (where graph crosses x-axis)</text>
      <rect x={8} y={120} width={264} height={40} rx={6} fill="white" stroke="#fde68a" strokeWidth={1.5}/>
      <text x={140} y={134} textAnchor="middle" fontSize={8} fontWeight={700} fill="#374151" fontFamily="sans-serif">Projectile: h=−16t²+64t=−16t(t−4)</text>
      <text x={140} y={150} textAnchor="middle" fontSize={8} fill="#6b7280" fontFamily="sans-serif">Lands when h=0: t=0 (launch) or t=4 seconds</text>
      <rect x={8} y={168} width={264} height={24} rx={5} fill="#fee2e2"/>
      <text x={140} y={180} textAnchor="middle" fontSize={8} fontWeight={700} fill="#b91c1c" fontFamily="sans-serif">Always reject solutions that are physically impossible</text>
      <text x={140} y={190} textAnchor="middle" fontSize={7} fill="#b91c1c" fontFamily="sans-serif">(negative time, negative length, etc.)</text>
    </svg>
  ),
};

const CONFETTI_COLORS=['#2563eb','#f59e0b','#10b981','#7c3aed','#ef4444','#06b6d4'];

// ─── COMPONENT ────────────────────────────────────────────────────────────────
export default function FactoringPage() {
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
    const tk=`FA::lesson-${activeLesson}::q${lessonQuizIdx}::reward`;
    const hk=`FA::lesson-${activeLesson}::q${lessonQuizIdx}::penalty`;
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
        .fa-row:not([data-active="true"]):hover{background:#eff6ff!important}
        .fa-ans:hover{transform:scale(1.01);box-shadow:0 2px 8px rgba(37,99,235,.12)}
        .fa-step:hover{background:#1d4ed8!important}
        .fa-tab:hover{background:rgba(37,99,235,.08)!important}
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
                return(
                  <div key={lesson.id} className={locked?'':'fa-row'} onClick={()=>selectLesson(lesson.id)} data-active={cur?'true':undefined}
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
            <div style={{fontSize:'0.82rem',color:'#94a3b8',marginBottom:18}}>Algebra 1 → Factoring → {cl.title}</div>
            <div style={{display:'flex',alignItems:'center',gap:12,marginBottom:32}}>
              <span style={{fontSize:'2rem'}}>🔍</span>
              <h1 style={{margin:0,fontSize:'1.9rem',fontWeight:800,color:'#1e293b'}}>{cl.title}</h1>
            </div>

            {/* CONCEPT */}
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

            {/* EXAMPLES */}
            {activeLesson!==11&&(
              <div style={{background:'#fff',borderRadius:16,padding:32,boxShadow:'0 2px 16px rgba(0,0,0,0.07)',border:'1px solid #e5e7eb',marginBottom:32}}>
                <div style={{display:'flex',alignItems:'center',gap:10,marginBottom:18}}>
                  <span style={{background:'#f0fdf4',color:'#15803d',borderRadius:999,padding:'4px 14px',fontSize:'0.8rem',fontWeight:700}}>📊 Step-by-Step Examples</span>
                </div>
                <div style={{display:'flex',gap:10,flexWrap:'wrap',marginBottom:20}}>
                  {ces.map((ex,idx)=>(
                    <button key={ex.title} className="fa-tab" onClick={()=>{setActiveExample(idx);setEquationStep(0);}}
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
                        <button className="fa-step" onClick={advanceStep} style={{alignSelf:'flex-start',background:'#2563eb',color:'#fff',border:'none',borderRadius:12,padding:'11px 22px',fontFamily:'Plus Jakarta Sans, sans-serif',fontSize:'0.88rem',fontWeight:700,cursor:'pointer',transition:'background 0.15s'}}>Next Step →</button>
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

            {/* PRACTICE */}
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
                        <button key={opt} className="fa-ans" onClick={()=>handlePracticeAnswer(idx)} style={aB(idx,cp.answer,selectedAnswer)}>{opt}</button>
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

            {/* QUIZ CARD */}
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
                  <div style={{fontSize:'1.55rem',fontWeight:800,color:'#0f172a',marginBottom:10}}>{activeLesson===11?'Factoring Final Quiz':`${cl.title} Quiz`}</div>
                  <div style={{color:'#64748b',fontSize:'0.93rem',marginBottom:6}}>{activeLesson===11?'20 questions covering all Factoring topics':`${clq.length} questions on ${cl.title}`}</div>
                  <div style={{color:'#64748b',fontSize:'0.88rem',marginBottom:28}}>Score {qpt}/{clq.length} or higher to earn your lesson checkmark ✓</div>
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
