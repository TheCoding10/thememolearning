import { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { useAppContext } from '../context/AppContext.jsx';
import { ACTIONS } from '../context/appReducer.js';
import { HEART_TOKEN_COST } from '../data/constants.js';
import { LESSONS_LIST, LESSON_EXAMPLES, LESSON_PRACTICE, LESSON_QUIZZES, QUIZ_QUESTIONS } from '../data/rationalData.js';

const LESSON_CONTENT = {
  1: {
    badge: 'Core Concept', badgeBg: '#dbeafe', badgeColor: '#1d4ed8',
    intro: 'A rational expression is a fraction with polynomial numerator and denominator. The foundational skill is identifying where the expression is undefined - the domain restrictions that arise whenever a denominator could equal zero.',
    paragraphs: [
      'Every rational expression has the form P(x)/Q(x) where P and Q are polynomials and Q ≠ 0. The requirement Q ≠ 0 is non-negotiable: division by zero is undefined in mathematics. Setting Q(x) = 0 and solving gives the excluded values - the x-values that must be removed from the domain. These restrictions never go away, even after simplification.',
      'To find restrictions: factor the denominator completely, set each factor equal to zero, and solve. For (x+3)/((x−2)(x+5)), the denominator is zero at x=2 and x=−5, so both are excluded. The domain is all real numbers except x=2 and x=−5. Always factor before reading off the restrictions - unfactored denominators hide restrictions that are easy to miss.',
      'Rational expressions appear constantly in algebra: rates (distance/time), unit costs (total cost/quantity), concentrations (amount/volume), and proportions. Understanding them as fractions - governed by the same rules as numeric fractions - is the key mental model. Every rule for simplifying, multiplying, and adding numeric fractions carries over directly to rational expressions.',
    ],
    greenTitle: '✅ Domain and restriction rules:',
    greenItems: ['Set denominator = 0 and solve → excluded values', 'Factor denominator completely before finding restrictions', 'State all restrictions as "x ≠ a, x ≠ b"', 'Restrictions survive even after simplification'],
    redTitle: '❌ Common errors with restrictions:',
    redItems: ['Setting the NUMERATOR to zero to find restrictions (wrong)', 'Losing a restriction after simplifying', 'Not factoring the denominator before finding restrictions', 'Forgetting that the expression is simply UNDEFINED (not zero) at excluded values'],
    visualIcon: '➗', visualTitle: 'Rational expression anatomy',
    visualEquation: '(x+3)/((x−2)(x+5)) → x≠2, x≠−5',
    visualBody: 'Each factor in the denominator that can equal zero produces one restriction on the domain.',
    insightTitle: 'Factor first, then find restrictions',
    insightBody: 'x²−5x+6 in the denominator looks like one piece but hides two restrictions: x=2 and x=3. Always factor completely before declaring the domain. Unfactored quadratic denominators are the single biggest source of missed restrictions in this unit.',
  },
  2: {
    badge: 'Simplifying', badgeBg: '#d1fae5', badgeColor: '#065f46',
    intro: 'Simplifying rational expressions means cancelling common factors from the numerator and denominator. The cardinal rule: cancel FACTORS only, never terms. Factor everything first, then cancel what matches.',
    paragraphs: [
      'The only legal cancellation is of common factors - expressions that multiply the entire numerator and the entire denominator. Cancelling terms (pieces connected by + or −) is always wrong. (x+3)/(x+5) cannot be simplified by "cancelling the x" because x is a term, not a factor. But x(x+3)/(x·2) = (x+3)/2 is valid because x multiplies all of both pieces.',
      'The process: (1) Factor the numerator completely. (2) Factor the denominator completely. (3) Write as a product of factors. (4) Cancel factors that appear in both numerator and denominator. (5) State the restrictions from the original denominator. A special pattern: (a−b)/(b−a) = −1 because b−a = −(a−b). This "opposite factor" pattern is common and worth memorizing.',
      'After cancellation, you must still state the restrictions from the ORIGINAL denominator. If (x−2) was in the original denominator and was cancelled, x=2 is still excluded from the domain. The simplified expression and the original are equivalent everywhere the original is defined - but at x=2 the original is still undefined, even though the simplified form is not.',
    ],
    greenTitle: '✅ Simplification process:',
    greenItems: ['Factor numerator completely', 'Factor denominator completely', 'Cancel matching factors (not terms)', 'State restrictions from the ORIGINAL denominator'],
    redTitle: '❌ Simplification errors:',
    redItems: ['Cancelling terms: (x+3)/(x+5) ≠ 3/5', 'Losing the restriction after cancelling a factor', 'Not factoring fully before cancelling', 'Forgetting opposite factors: (a−b)/(b−a) = −1'],
    visualIcon: '✂️', visualTitle: 'Cancel factors, not terms',
    visualEquation: 'x(x+3)/[2(x+3)] = x/2   |   (x+3)/(x+5) CANNOT simplify',
    visualBody: '(x+3) is a factor - it multiplies both top and bottom, so it cancels. x in (x+3) is a term - it cannot be cancelled.',
    insightTitle: 'Verify by substitution',
    insightBody: 'After simplifying, substitute a non-excluded value and check both original and simplified forms give the same output. If they don\'t match, the simplification was wrong. This takes 10 seconds and catches almost every cancellation error.',
  },
  3: {
    badge: 'Multiply & Divide', badgeBg: '#fef3c7', badgeColor: '#b45309',
    intro: 'Multiplication: factor everything, cancel across any numerator-denominator pair, then multiply what remains. Division: flip the second fraction (multiply by reciprocal), then follow the multiplication steps.',
    paragraphs: [
      'For multiplication, the rule is A/B · C/D = AC/BD. But applying this directly - multiplying first, then simplifying - is inefficient. Factor all four pieces first, identify and cancel all common factor pairs across numerator and denominator (regardless of which fraction they come from), then multiply the survivors. This keeps numbers manageable and reveals structure that multiplying first would hide.',
      'For division, A/B ÷ C/D = A/B · D/C. The ONLY change is flipping the second fraction before multiplying. Do not flip the first fraction; do not change signs; do not do anything else. After flipping, apply the multiplication procedure exactly. One important detail: identify restrictions from the ORIGINAL division expression - including values that make the flipped denominator zero - before beginning the calculation.',
      'When a chain of multiplications and divisions is given, convert all divisions to multiplications first (by flipping the appropriate fractions), then factor everything and cancel. A product of several rational expressions often collapses dramatically - sometimes to a single integer - because many factors cancel. This is a good signal that the approach is correct.',
    ],
    greenTitle: '✅ Multiply and divide process:',
    greenItems: ['Factor ALL numerators and denominators first', 'Division: flip the second fraction → multiplication', 'Cancel across ANY numerator-denominator pair', 'State ALL restrictions from the original expression'],
    redTitle: '❌ Multiplication/division errors:',
    redItems: ['Multiplying before factoring (hard to simplify after)', 'Flipping the wrong fraction in division', 'Forgetting restrictions from the flipped denominator', 'Cancelling factors from the same fraction (must cross numerator/denominator)'],
    visualIcon: '🔢', visualTitle: 'Factor-cancel-multiply',
    visualEquation: '(x+2)/(x−3) · (x²−9)/(x+2) → cancel (x+2),(x−3) → x+3',
    visualBody: 'Cancel first, multiply last. Factoring before multiplying keeps everything visible and manageable.',
    insightTitle: 'Cancel across fractions, not within them',
    insightBody: 'In a product A/B · C/D, you can cancel a factor in A with one in D, or one in B with one in C - across the fraction boundaries. You cannot cancel within a single fraction (that would change the value). The cross-cancellation is what makes this technique powerful.',
  },
  4: {
    badge: 'Adding/Subtracting (Like)', badgeBg: '#ede9fe', badgeColor: '#7c3aed',
    intro: 'Adding or subtracting rational expressions with identical denominators is direct: combine the numerators, keep the denominator, simplify the result. The only trap is the subtraction sign - it must distribute to every term in the subtracted numerator.',
    paragraphs: [
      'With like denominators, A/C + B/C = (A+B)/C and A/C − B/C = (A−B)/C. The denominator is unchanged. All the action happens in the numerator. For addition, just combine like terms. For subtraction, write (A−B) with explicit parentheses around B - then expand: A minus all of B, not just the first term. Missing a sign in the subtracted numerator is the single most common arithmetic error in this topic.',
      'After combining the numerators, always attempt to factor the result and check whether any factor matches something in the denominator. If they share a common factor, simplify. If the result does not simplify, state the restrictions and write the final answer. Never skip the simplification check - it is frequently possible and changes the form of the answer significantly.',
      'The like-denominator case also arises in applications: combining rates (fraction of job per hour), combining concentrations, or summing terms in a sequence. In each case, the rational expressions share a denominator by the structure of the problem, and combining them numerically is the direct path to the solution.',
    ],
    greenTitle: '✅ Adding/subtracting with like denominators:',
    greenItems: ['Keep denominator unchanged', 'Combine numerators: (A+B)/C or (A−B)/C', 'Parentheses around subtracted numerator - distribute the −', 'Factor and simplify the result'],
    redTitle: '❌ Like-denominator errors:',
    redItems: ['Subtracting only the first term of the second numerator', 'Adding the denominators (they stay the same)', 'Forgetting to simplify the result', 'Forgetting restrictions from the common denominator'],
    visualIcon: '➕', visualTitle: 'Same denominator → combine numerators',
    visualEquation: '(3x+2)/(x+1) − (x−4)/(x+1) = (3x+2−(x−4))/(x+1) = (2x+6)/(x+1)',
    visualBody: 'Parentheses around (x−4) distribute the minus: −x+4, not −x−4. This sign error is the most common mistake.',
    insightTitle: 'Always use parentheses when subtracting numerators',
    insightBody: 'Write (A − (B)) every single time, not A − B. Expanding the parentheses forces you to negate every term in B. The extra two keystrokes prevent the most common sign error in rational expressions.',
  },
  5: {
    badge: 'Adding/Subtracting (Unlike)', badgeBg: '#fee2e2', badgeColor: '#b91c1c',
    intro: 'When denominators differ, find the LCD (Least Common Denominator), rewrite each fraction with that LCD, then add or subtract the numerators. The LCD is the smallest expression divisible by all denominators.',
    paragraphs: [
      'Finding the LCD: factor each denominator completely, list all distinct factors, and use the highest power of each. For 1/(x+2) and 1/((x+2)(x−3)), the LCD is (x+2)(x−3) - not (x+2)²(x−3). The LCD is the LEAST common denominator, meaning you take each factor to the minimum power needed to cover all denominators.',
      'Rewriting with the LCD: for each fraction, multiply numerator and denominator by whatever is missing from that fraction\'s denominator to make it equal the LCD. This is the same as multiplying by 1 in disguise - the value of the fraction is unchanged, only its form. Then, with identical denominators, combine the numerators exactly as in the like-denominator case.',
      'After combining, the numerator is often a polynomial that may factor and share a factor with the denominator. Always attempt this simplification step. The final answer must include all restrictions from all original denominators - not just the LCD, since the LCD itself may not surface restrictions that cancelled early in the process.',
    ],
    greenTitle: '✅ Unlike denominator process:',
    greenItems: ['Factor each denominator completely', 'LCD = product of all factors at highest power', 'Multiply each fraction top and bottom by missing factors', 'Combine numerators; factor and simplify result'],
    redTitle: '❌ Unlike denominator errors:',
    redItems: ['Using the product of all denominators instead of LCD (works but creates extra simplification)', 'Forgetting to multiply the NUMERATOR when adjusting the denominator', 'Sign error when subtracting after rewriting', 'Missing a restriction because a factor cancelled in the LCD step'],
    visualIcon: '🔗', visualTitle: 'LCD links unlike denominators',
    visualEquation: '1/(x+1)+2/(x−3): LCD=(x+1)(x−3) → (x−3+2x+2)/LCD = (3x−1)/LCD',
    visualBody: 'Multiply each fraction by what is missing from its denominator. The LCD is the bridge that makes both fractions compatible.',
    insightTitle: 'LCD is a common multiple - use the LEAST to keep things simple',
    insightBody: 'Using a larger common denominator (like the full product when an LCD exists) always works, but creates larger polynomials to simplify at the end. The LCD is the most efficient choice. When in doubt between two candidate LCDs, the smaller one is correct.',
  },
  6: {
    badge: 'Complex Fractions', badgeBg: '#f0f9ff', badgeColor: '#0369a1',
    intro: 'A complex fraction has a fraction in its numerator, denominator, or both. Two methods work: (1) simplify the main numerator and denominator separately, then divide; or (2) multiply top and bottom by the LCD of all inner fractions.',
    paragraphs: [
      'Method 1 is conceptually clear. Simplify the main numerator to a single fraction. Simplify the main denominator to a single fraction. Then divide by multiplying the numerator fraction by the reciprocal of the denominator fraction. The result is a standard rational expression that can then be simplified. This method works well when the inner fractions combine easily.',
      'Method 2 is usually faster. Identify the LCD of all the small fractions inside the complex fraction. Multiply every term in the main numerator and every term in the main denominator by this LCD. The small denominators cancel out immediately, leaving a simpler expression. This is particularly efficient when all inner denominators are monomials (like x, y, xy).',
      'Complex fractions with negative exponents are the same problem in disguise: x⁻¹ = 1/x, so an expression like (x⁻¹ + y⁻¹)/(x⁻¹ − y⁻¹) is just (1/x + 1/y)/(1/x − 1/y). Convert negative exponents to fractions, identify the LCD (xy in this case), multiply through, and simplify. Never try to cancel negative-exponent terms directly without converting first.',
    ],
    greenTitle: '✅ Complex fraction methods:',
    greenItems: ['Method 1: simplify top, simplify bottom, then divide', 'Method 2: multiply ALL terms by LCD of inner fractions', 'Convert x⁻¹ to 1/x before starting', 'State restrictions from ALL denominators (original and inner)'],
    redTitle: '❌ Complex fraction errors:',
    redItems: ['Multiplying only the numerator by the LCD (must do both)', 'Forgetting inner denominator restrictions', 'Not converting negative exponents to fractions first', 'Stopping before the final simplification step'],
    visualIcon: '🏗️', visualTitle: 'Two methods, same result',
    visualEquation: '(1+1/x)/(1−1/x) → ×x → (x+1)/(x−1), x≠0,1',
    visualBody: 'Multiplying every term by x clears both inner fractions simultaneously - the fastest path through a complex fraction.',
    insightTitle: 'Method 2 almost always wins on speed',
    insightBody: 'When the inner fractions all have monomial denominators (x, y, a, etc.), the LCD is just their product, and multiplying through takes one step. Only use Method 1 when the inner fractions already have unlike polynomial denominators that would make the LCD hard to spot.',
  },
  7: {
    badge: 'Solving Equations', badgeBg: '#ecfdf5', badgeColor: '#059669',
    intro: 'To solve a rational equation, multiply both sides by the LCD to clear all denominators, solve the resulting polynomial equation, then check every solution against the original restrictions. Any solution equal to a restricted value is extraneous and must be discarded.',
    paragraphs: [
      'The multiplication by the LCD is valid only because we are working with an equation, not an expression - we can multiply both sides by the same non-zero quantity. However, the LCD contains variables, so it could equal zero. That is exactly why we check: if a solution makes the LCD zero, multiplying by it was illegal for that value, producing a spurious (extraneous) result.',
      'The check is not optional. Every rational equation problem requires it. The check has two parts: (1) confirm the value is not among the restricted values from the original equation, and (2) substitute back into the original equation to verify it balances. If either check fails, discard the solution. An equation might end up with no valid solutions after discarding extraneous ones.',
      'Rational equations sometimes produce linear equations (one or zero solutions) and sometimes produce quadratics (up to two solutions). When clearing denominators yields a quadratic, factor or use the quadratic formula - the same techniques from the previous unit. The extraneous check must still be applied to all roots of the quadratic before declaring solutions.',
    ],
    greenTitle: '✅ Solving rational equations:',
    greenItems: ['State restrictions first (from all denominators)', 'Multiply both sides by LCD', 'Solve resulting linear or quadratic equation', 'CHECK: discard any solution equal to a restricted value'],
    redTitle: '❌ Solving errors:',
    redItems: ['Skipping the extraneous solution check', 'Finding LCD of one side only', 'Forgetting to distribute LCD to every term', 'Treating no valid solution as an error (it is a valid conclusion)'],
    visualIcon: '⚖️', visualTitle: 'Solve then CHECK',
    visualEquation: 'x/(x−3)=3/(x−3)+2: multiply by (x−3) → x=3+2(x−3) → x=3 EXCLUDED → no solution',
    visualBody: 'The algebra gives x=3, but x=3 is excluded. This is extraneous. The equation has no solution.',
    insightTitle: 'No valid solution is a valid answer',
    insightBody: 'Students often re-check their algebra repeatedly when all solutions are extraneous, thinking they made an error. But "no solution" is a perfectly valid conclusion. State it clearly: "The only solution found (x=a) is extraneous; the equation has no solution."',
  },
  8: {
    badge: 'Proportions', badgeBg: '#fdf4ff', badgeColor: '#7c3aed',
    intro: 'A proportion is an equation equating two ratios: a/b = c/d. Cross multiplication (ad = bc) converts it to a linear or quadratic equation. Proportions model similar figures, scale, unit rates, and constant ratio relationships.',
    paragraphs: [
      'Cross multiplication is valid only for proportions - two fractions set equal to each other. It is a shortcut for multiplying both sides by bd. It does not apply to sums or differences of fractions; it applies only when a single fraction equals a single fraction. Writing a/b = c/d → ad = bc takes one step and eliminates both denominators simultaneously.',
      'Similar triangles and scale problems are the most common geometric applications. Corresponding sides of similar figures are proportional: set up the ratio of one pair equal to the ratio of another pair, and solve. Maps and models use scale ratios the same way. The key is identifying which quantities are "corresponding" and setting up the proportion with matching positions.',
      'When the unknown appears in a denominator, cross multiplication typically produces a linear equation. When the unknown appears in both the numerator and denominator of one fraction, cross multiplication produces a quadratic. Always solve for all solutions and check them - an x-value that makes any denominator zero must be discarded.',
    ],
    greenTitle: '✅ Proportion method:',
    greenItems: ['Identify: one fraction = one fraction', 'Cross multiply: ad = bc', 'Solve the resulting equation', 'Check: both ratios must be equal at the solution'],
    redTitle: '❌ Proportion errors:',
    redItems: ['Cross-multiplying when fractions are added (not equal)', 'Setting up inverted ratios (mismatching corresponding pairs)', 'Forgetting to check solutions in original proportion', 'Using cross-multiplication for inequalities without reversing the sign'],
    visualIcon: '⚖️', visualTitle: 'Cross multiplication',
    visualEquation: 'a/b = c/d → a·d = b·c (multiply diagonals)',
    visualBody: 'Cross multiplication is multiplying both sides by bd. The result is a polynomial equation with no fractions.',
    insightTitle: 'Proportions require exactly one fraction on each side',
    insightBody: '3/x = 5/10 is a proportion - cross multiply freely. 3/x + 1 = 5/10 is NOT a proportion - use LCD multiplication instead. Misapplying cross multiplication to non-proportion equations is one of the most common errors in this topic.',
  },
  9: {
    badge: 'Work & Rate', badgeBg: '#fff7ed', badgeColor: '#c2410c',
    intro: 'Work rate problems use the equation: (rate₁ + rate₂)·time = 1 complete job. If a job takes t hours alone, the rate is 1/t per hour. Setting up the rate equation and solving the resulting rational equation gives the combined time.',
    paragraphs: [
      'The core formula: if worker A takes a hours and worker B takes b hours, together they complete 1/a + 1/b of the job per hour. To find the combined time T, solve (1/a + 1/b)·T = 1, giving T = ab/(a+b). This formula is worth deriving from first principles each time rather than memorizing blindly - it follows directly from the rate equation, and understanding the derivation prevents setup errors.',
      'Filling/draining problems use the same rate structure: filling adds to the work done, draining subtracts from it. Net rate = filling rate − draining rate. If a pipe fills a tank in 3 hours and a drain empties it in 5 hours, net rate = 1/3 − 1/5 = 2/15 per hour, so filling time = 15/2 = 7.5 hours with both open. The structure is identical to worker problems once you assign positive rate to filling and negative to draining.',
      'Distance-rate-time problems with rational equations arise when two objects travel the same time (set distances/speeds equal as fractions), or when the total time is given and individual times (distance/speed) must sum to it. D = rt means t = D/r, so time is a rational expression in speed. These equations often simplify to linear equations after clearing denominators, but can also yield quadratics.',
    ],
    greenTitle: '✅ Work rate setup:',
    greenItems: ['Rate = 1/t (fraction of job per hour)', 'Equation: t/a + t/b = 1 (each term = fraction of job done)', 'Fill: add rates. Drain: subtract rates', 'Solve by multiplying both sides by LCD'],
    redTitle: '❌ Work rate errors:',
    redItems: ['Adding times instead of rates (1/a+1/b≠1/(a+b))', 'Setting up t·a+t·b=1 (wrong - should be t/a+t/b=1)', 'Forgetting to subtract draining rate', 'Not checking answer is physically reasonable'],
    visualIcon: '⏱️', visualTitle: 'Rates add, times do not',
    visualEquation: 'A: 6 hrs, B: 4 hrs → 1/6+1/4=5/12/hr → time=12/5=2.4 hrs',
    visualBody: 'Add RATES (1/6+1/4), not times. Take the reciprocal of the combined rate to get the combined time.',
    insightTitle: '1/a + 1/b ≠ 1/(a+b)',
    insightBody: '1/6+1/4 = 5/12, NOT 1/10. Adding rates means adding fractions with LCD - the result is NOT 1 over the sum of the denominators. This is the single most common work-rate error. Always find LCD and add fractions properly.',
  },
  10: {
    badge: 'Variation', badgeBg: '#fef9c3', badgeColor: '#854d0e',
    intro: 'Variation describes how two quantities change relative to each other. Direct variation (y = kx) means proportional growth. Inverse variation (y = k/x) means as one increases, the other decreases. Joint and combined variation mix these patterns.',
    paragraphs: [
      'Direct variation y = kx has three signatures: (1) the graph passes through the origin, (2) y/x = k is constant, and (3) doubling x doubles y. To find k, substitute one known (x, y) pair. To find any other y: use the equation, or use the proportion y₁/x₁ = y₂/x₂ (since both equal k). Variations involving powers - y = kxⁿ - are also direct: test by checking y/xⁿ for constancy.',
      'Inverse variation y = k/x has three signatures: (1) the graph is a hyperbola, (2) xy = k is constant, and (3) doubling x halves y. The proportion for inverse variation is x₁y₁ = x₂y₂ (both equal k). Combined variation mixes the two: y = kx/z means y is directly proportional to x and inversely proportional to z. Real-world examples include pressure-volume (Boyle\'s Law), gravitational force (inverse square law), and electrical resistance.',
      'To solve any variation problem: (1) write the equation using the stated type of variation with constant k; (2) substitute the known (x, y) values to find k; (3) rewrite the equation with k; (4) substitute the new x to find the new y (or vice versa). This four-step process is identical for all variation types - only the structure of the equation changes.',
    ],
    greenTitle: '✅ Variation summary:',
    greenItems: ['Direct: y=kx → y/x=k constant', 'Inverse: y=k/x → xy=k constant', 'Joint: y=kxz (directly as product)', 'Combined: y=kx/z (direct and inverse mixed)'],
    redTitle: '❌ Variation errors:',
    redItems: ['Confusing direct (y/x=k) with inverse (xy=k)', 'Using y=kx for inverse problems', 'Not finding k before answering the question', 'Treating "varies as x²" as linear instead of quadratic'],
    visualIcon: '📈', visualTitle: 'Direct vs. Inverse',
    visualEquation: 'Direct y=3x: double x→double y | Inverse y=12/x: double x→halve y',
    visualBody: 'Direct: same direction. Inverse: opposite direction. The constant k scales the relationship - its value is problem-specific.',
    insightTitle: 'Find k first - always',
    insightBody: 'Every variation problem gives you enough information to find k before asking you to find another value. Never skip this step. Writing the equation y=kx and then immediately trying to answer without finding k is a setup for errors. Two lines of work - find k, then use it - solve every variation problem correctly.',
  },
};

const GV='M0,0V200 M20,0V200 M40,0V200 M60,0V200 M80,0V200 M100,0V200 M120,0V200 M140,0V200 M160,0V200 M180,0V200 M200,0V200 M220,0V200 M240,0V200 M260,0V200 M280,0V200';
const GH='M0,20H280 M0,40H280 M0,60H280 M0,80H280 M0,120H280 M0,140H280 M0,160H280 M0,180H280';

const LESSON_VISUALS = {
  1:(
    <svg width="100%" viewBox="0 0 280 200" style={{display:'block',borderRadius:8}}>
      <rect width="280" height="200" fill="#eff6ff"/>
      <text x={140} y={14} textAnchor="middle" fontSize={10} fontWeight={700} fill="#1e40af" fontFamily="sans-serif">Rational Expression Domain</text>
      <rect x={8} y={20} width={264} height={22} rx={5} fill="#1d4ed8"/>
      <text x={140} y={35} textAnchor="middle" fontSize={10} fontWeight={800} fill="white" fontFamily="monospace">(x+3) / ((x−2)(x+5))</text>
      {[['Numerator','x+3','Any polynomial','#059669','#d1fae5','50'],
        ['Denominator','(x−2)(x+5)','Set = 0 for restrictions','#dc2626','#fee2e2','80'],
        ['Restriction 1','x−2=0 → x=2','Excluded from domain','#b45309','#fef3c7','110'],
        ['Restriction 2','x+5=0 → x=−5','Excluded from domain','#b45309','#fef3c7','140'],
        ['Domain','x≠2 and x≠−5','All other real numbers','#7c3aed','#ede9fe','170']].map(([lbl,val,note,tc,bg,y])=>(
        <g key={lbl}>
          <rect x={8} y={Number(y)} width={264} height={24} rx={5} fill={bg}/>
          <text x={14} y={Number(y)+11} fontSize={7} fontWeight={700} fill={tc} fontFamily="sans-serif">{lbl}:</text>
          <text x={80} y={Number(y)+15} fontSize={8} fontWeight={700} fill={tc} fontFamily="monospace">{val}</text>
          <text x={260} y={Number(y)+15} textAnchor="end" fontSize={7} fill={tc} fontFamily="sans-serif">{note}</text>
        </g>
      ))}
    </svg>
  ),
  2:(
    <svg width="100%" viewBox="0 0 280 200" style={{display:'block',borderRadius:8}}>
      <rect width="280" height="200" fill="#f0fdf4"/>
      <text x={140} y={14} textAnchor="middle" fontSize={10} fontWeight={700} fill="#166534" fontFamily="sans-serif">Simplify: Factor → Cancel</text>
      <rect x={8} y={20} width={264} height={22} rx={5} fill="white" stroke="#86efac" strokeWidth={1.5}/>
      <text x={140} y={35} textAnchor="middle" fontSize={11} fontWeight={800} fill="#1e293b" fontFamily="monospace">(x²+5x+6) / (x²+3x+2)</text>
      {[['Factor numerator','(x+2)(x+3)','#1d4ed8','#dbeafe','50'],
        ['Factor denominator','(x+1)(x+2)','#7c3aed','#ede9fe','78'],
        ['Cancel (x+2)','(x+3)/(x+1)','#166534','#dcfce7','106'],
        ['Restrictions','x≠−1, x≠−2','#b91c1c','#fee2e2','134']].map(([lbl,val,tc,bg,y])=>(
        <g key={lbl}>
          <rect x={8} y={Number(y)} width={264} height={24} rx={5} fill={bg}/>
          <text x={14} y={Number(y)+12} fontSize={7} fontWeight={700} fill={tc} fontFamily="sans-serif">{lbl}:</text>
          <text x={140} y={Number(y)+18} textAnchor="middle" fontSize={10} fontWeight={700} fill={tc} fontFamily="monospace">{val}</text>
        </g>
      ))}
      <rect x={8} y={164} width={264} height={28} rx={5} fill="#fee2e2" stroke="#fca5a5" strokeWidth={1}/>
      <text x={140} y={176} textAnchor="middle" fontSize={8} fontWeight={700} fill="#b91c1c" fontFamily="sans-serif">⚠ Cancel FACTORS only - never TERMS</text>
      <text x={140} y={187} textAnchor="middle" fontSize={7} fill="#b91c1c" fontFamily="sans-serif">(x+3)/(x+5) → cannot simplify (x is a term, not a factor)</text>
    </svg>
  ),
  3:(
    <svg width="100%" viewBox="0 0 280 200" style={{display:'block',borderRadius:8}}>
      <rect width="280" height="200" fill="#fffbeb"/>
      <text x={140} y={14} textAnchor="middle" fontSize={10} fontWeight={700} fill="#b45309" fontFamily="sans-serif">Multiply: Factor First, Cancel, Multiply</text>
      <rect x={8} y={20} width={264} height={22} rx={5} fill="white" stroke="#fde68a" strokeWidth={1.5}/>
      <text x={140} y={35} textAnchor="middle" fontSize={9} fontWeight={700} fill="#1e293b" fontFamily="monospace">(x+2)/(x−3) · (x²−9)/(x+2)</text>
      {[['Factor x²−9','(x+3)(x−3)','Difference of squares','#1d4ed8','#dbeafe','50'],
        ['Cancel (x+2)','1 and 1','Across numerator/denominator','#166534','#dcfce7','80'],
        ['Cancel (x−3)','1 and 1','Across denominator/numerator','#7c3aed','#ede9fe','110'],
        ['Result','x+3','x≠3, x≠−2','#b45309','#fef3c7','140']].map(([lbl,val,note,tc,bg,y])=>(
        <g key={lbl}>
          <rect x={8} y={Number(y)} width={264} height={24} rx={5} fill={bg}/>
          <text x={14} y={Number(y)+12} fontSize={7} fontWeight={700} fill={tc} fontFamily="sans-serif">{lbl}:</text>
          <text x={100} y={Number(y)+17} fontSize={9} fontWeight={700} fill={tc} fontFamily="monospace">{val}</text>
          <text x={264} y={Number(y)+17} textAnchor="end" fontSize={7} fill={tc} fontFamily="sans-serif">{note}</text>
        </g>
      ))}
      <rect x={8} y={170} width={264} height={22} rx={5} fill="#1d4ed8"/>
      <text x={140} y={185} textAnchor="middle" fontSize={8} fontWeight={700} fill="white" fontFamily="sans-serif">Division: flip second fraction → then multiply</text>
    </svg>
  ),
  4:(
    <svg width="100%" viewBox="0 0 280 200" style={{display:'block',borderRadius:8}}>
      <rect width="280" height="200" fill="#faf5ff"/>
      <text x={140} y={14} textAnchor="middle" fontSize={10} fontWeight={700} fill="#7c3aed" fontFamily="sans-serif">Adding/Subtracting - Like Denominators</text>
      <rect x={8} y={20} width={264} height={22} rx={5} fill="#7c3aed"/>
      <text x={140} y={35} textAnchor="middle" fontSize={9} fontWeight={700} fill="white" fontFamily="monospace">(3x+2)/(x+1) − (x−4)/(x+1)</text>
      <rect x={8} y={48} width={264} height={40} rx={5} fill="#ede9fe" stroke="#c4b5fd" strokeWidth={1}/>
      <text x={140} y={63} textAnchor="middle" fontSize={8} fontWeight={700} fill="#7c3aed" fontFamily="sans-serif">Step 1: Keep denominator, use parentheses</text>
      <text x={140} y={79} textAnchor="middle" fontSize={9} fontWeight={700} fill="#7c3aed" fontFamily="monospace">(3x+2 − (x−4)) / (x+1)</text>
      <rect x={8} y={94} width={264} height={30} rx={5} fill="#dcfce7"/>
      <text x={140} y={107} textAnchor="middle" fontSize={8} fontWeight={700} fill="#166534" fontFamily="sans-serif">Step 2: Distribute the negative</text>
      <text x={140} y={119} textAnchor="middle" fontSize={9} fontWeight={700} fill="#166534" fontFamily="monospace">(3x+2−x+4) / (x+1) = (2x+6)/(x+1)</text>
      <rect x={8} y={130} width={264} height={30} rx={5} fill="#d1fae5"/>
      <text x={140} y={143} textAnchor="middle" fontSize={8} fontWeight={700} fill="#166534" fontFamily="sans-serif">Step 3: Simplify</text>
      <text x={140} y={155} textAnchor="middle" fontSize={9} fontWeight={700} fill="#166534" fontFamily="monospace">2(x+3)/(x+1), x≠−1</text>
      <rect x={8} y={166} width={264} height={28} rx={5} fill="#fee2e2" stroke="#fca5a5" strokeWidth={1}/>
      <text x={140} y={178} textAnchor="middle" fontSize={8} fontWeight={700} fill="#b91c1c" fontFamily="sans-serif">⚠ Without parentheses: −x−4 becomes −x+4</text>
      <text x={140} y={190} textAnchor="middle" fontSize={7} fill="#b91c1c" fontFamily="sans-serif">Missing the parentheses is the #1 subtraction error</text>
    </svg>
  ),
  5:(
    <svg width="100%" viewBox="0 0 280 200" style={{display:'block',borderRadius:8}}>
      <rect width="280" height="200" fill="#fff5f5"/>
      <text x={140} y={14} textAnchor="middle" fontSize={10} fontWeight={700} fill="#b91c1c" fontFamily="sans-serif">Unlike Denominators - LCD Process</text>
      <rect x={8} y={20} width={264} height={22} rx={5} fill="white" stroke="#fca5a5" strokeWidth={1.5}/>
      <text x={140} y={35} textAnchor="middle" fontSize={9} fontWeight={700} fill="#1e293b" fontFamily="monospace">2/(x+1) + 3/(x−2)</text>
      {[['Step 1: LCD','(x+1)(x−2)','Both denominators, no common factor','#1d4ed8','#dbeafe','50'],
        ['Step 2: Rewrite','2(x−2)/LCD + 3(x+1)/LCD','Multiply each by missing factor','#7c3aed','#ede9fe','80'],
        ['Step 3: Combine','(2x−4+3x+3)/LCD','Expand and add numerators','#059669','#d1fae5','110'],
        ['Step 4: Simplify','(5x−1)/((x+1)(x−2))','x≠−1, x≠2','#b45309','#fef3c7','140']].map(([lbl,val,note,tc,bg,y])=>(
        <g key={lbl}>
          <rect x={8} y={Number(y)} width={264} height={24} rx={5} fill={bg}/>
          <text x={14} y={Number(y)+12} fontSize={7} fontWeight={700} fill={tc} fontFamily="sans-serif">{lbl}:</text>
          <text x={90} y={Number(y)+17} fontSize={7} fontWeight={700} fill={tc} fontFamily="monospace">{val}</text>
        </g>
      ))}
      <rect x={8} y={170} width={264} height={22} rx={5} fill="#166534"/>
      <text x={140} y={185} textAnchor="middle" fontSize={8} fontWeight={700} fill="white" fontFamily="sans-serif">LCD = least common multiple of all denominators</text>
    </svg>
  ),
  6:(
    <svg width="100%" viewBox="0 0 280 200" style={{display:'block',borderRadius:8}}>
      <rect width="280" height="200" fill="#f0f9ff"/>
      <text x={140} y={14} textAnchor="middle" fontSize={10} fontWeight={700} fill="#0369a1" fontFamily="sans-serif">Complex Fraction - Method 2</text>
      <rect x={8} y={20} width={264} height={22} rx={5} fill="white" stroke="#7dd3fc" strokeWidth={1.5}/>
      <text x={140} y={35} textAnchor="middle" fontSize={11} fontWeight={800} fill="#0369a1" fontFamily="monospace">(1+1/x) / (1−1/x)</text>
      <rect x={8} y={48} width={264} height={20} rx={4} fill="#dbeafe"/>
      <text x={140} y={62} textAnchor="middle" fontSize={8} fontWeight={700} fill="#1d4ed8" fontFamily="sans-serif">Inner denominators: x → LCD = x</text>
      <rect x={8} y={74} width={264} height={40} rx={5} fill="#d1fae5"/>
      <text x={140} y={88} textAnchor="middle" fontSize={8} fontWeight={700} fill="#166534" fontFamily="sans-serif">Multiply EVERY term by x:</text>
      <text x={140} y={104} textAnchor="middle" fontSize={9} fontWeight={700} fill="#166534" fontFamily="monospace">Numerator: x·1+x·(1/x) = x+1</text>
      <rect x={8} y={120} width={264} height={26} rx={5} fill="#d1fae5"/>
      <text x={140} y={137} textAnchor="middle" fontSize={9} fontWeight={700} fill="#166534" fontFamily="monospace">Denominator: x·1−x·(1/x) = x−1</text>
      <rect x={8} y={152} width={264} height={22} rx={5} fill="#1d4ed8"/>
      <text x={140} y={167} textAnchor="middle" fontSize={10} fontWeight={800} fill="white" fontFamily="monospace">Result: (x+1)/(x−1), x≠0,1</text>
      <rect x={8} y={178} width={264} height={16} rx={4} fill="#fef3c7"/>
      <text x={140} y={189} textAnchor="middle" fontSize={7} fontWeight={700} fill="#b45309" fontFamily="sans-serif">Must multiply BOTH numerator AND denominator by LCD</text>
    </svg>
  ),
  7:(
    <svg width="100%" viewBox="0 0 280 200" style={{display:'block',borderRadius:8}}>
      <rect width="280" height="200" fill="#ecfdf5"/>
      <text x={140} y={14} textAnchor="middle" fontSize={10} fontWeight={700} fill="#166534" fontFamily="sans-serif">Solving Rational Equations</text>
      <rect x={8} y={20} width={264} height={22} rx={5} fill="white" stroke="#6ee7b7" strokeWidth={1.5}/>
      <text x={140} y={35} textAnchor="middle" fontSize={9} fontWeight={700} fill="#1e293b" fontFamily="monospace">3/(x−2) = 6/(x+1)</text>
      {[['Restrictions','x≠2, x≠−1','Before anything else','#b91c1c','#fee2e2','50'],
        ['LCD=(x−2)(x+1)','Multiply both sides','3(x+1)=6(x−2)','#1d4ed8','#dbeafe','78'],
        ['Solve','3x+3=6x−12','15=3x → x=5','#7c3aed','#ede9fe','106'],
        ['CHECK x=5','5≠2 and 5≠−1 ✓','3/3=6/6=1 ✓','#166534','#dcfce7','134']].map(([lbl,val,note,tc,bg,y])=>(
        <g key={lbl}>
          <rect x={8} y={Number(y)} width={264} height={24} rx={5} fill={bg}/>
          <text x={14} y={Number(y)+12} fontSize={7} fontWeight={700} fill={tc} fontFamily="sans-serif">{lbl}:</text>
          <text x={100} y={Number(y)+17} fontSize={8} fontWeight={700} fill={tc} fontFamily="monospace">{val}</text>
          <text x={264} y={Number(y)+17} textAnchor="end" fontSize={7} fill={tc} fontFamily="sans-serif">{note}</text>
        </g>
      ))}
      <rect x={8} y={164} width={264} height={28} rx={5} fill="#fee2e2" stroke="#fca5a5" strokeWidth={1}/>
      <text x={140} y={176} textAnchor="middle" fontSize={8} fontWeight={700} fill="#b91c1c" fontFamily="sans-serif">If solution = restricted value → EXTRANEOUS → discard</text>
      <text x={140} y={188} textAnchor="middle" fontSize={7} fill="#b91c1c" fontFamily="sans-serif">"No solution" is a valid conclusion</text>
    </svg>
  ),
  8:(
    <svg width="100%" viewBox="0 0 280 200" style={{display:'block',borderRadius:8}}>
      <rect width="280" height="200" fill="#fdf4ff"/>
      <text x={140} y={14} textAnchor="middle" fontSize={10} fontWeight={700} fill="#7c3aed" fontFamily="sans-serif">Cross Multiplication</text>
      <rect x={8} y={20} width={264} height={24} rx={5} fill="#7c3aed"/>
      <text x={140} y={36} textAnchor="middle" fontSize={12} fontWeight={800} fill="white" fontFamily="monospace">a/b = c/d  →  a·d = b·c</text>
      {[['Example: 3/x = 5/10','3·10 = 5·x → x=6','#1d4ed8','#dbeafe','52'],
        ['(x+1)/4 = (x+3)/6','6(x+1)=4(x+3) → x=3','#059669','#d1fae5','82'],
        ['x/3 = 12/x','x²=36 → x=±6','#b45309','#fef3c7','112']].map(([eq,sol,tc,bg,y])=>(
        <g key={eq}>
          <rect x={8} y={Number(y)} width={264} height={26} rx={5} fill={bg}/>
          <text x={14} y={Number(y)+13} fontSize={7} fontWeight={700} fill={tc} fontFamily="monospace">{eq}</text>
          <text x={264} y={Number(y)+20} textAnchor="end" fontSize={8} fontWeight={700} fill={tc} fontFamily="monospace">{sol}</text>
        </g>
      ))}
      <rect x={8} y={144} width={264} height={50} rx={5} fill="#fee2e2" stroke="#fca5a5" strokeWidth={1}/>
      <text x={140} y={158} textAnchor="middle" fontSize={8} fontWeight={700} fill="#b91c1c" fontFamily="sans-serif">⚠ Only for PROPORTION (one fraction = one fraction)</text>
      <text x={140} y={171} textAnchor="middle" fontSize={7} fill="#b91c1c" fontFamily="sans-serif">WRONG use: a/b + c/d → cross multiply</text>
      <text x={140} y={185} textAnchor="middle" fontSize={7} fill="#b91c1c" fontFamily="sans-serif">RIGHT use: a/b = c/d → cross multiply</text>
    </svg>
  ),
  9:(
    <svg width="100%" viewBox="0 0 280 200" style={{display:'block',borderRadius:8}}>
      <rect width="280" height="200" fill="#fff7ed"/>
      <text x={140} y={14} textAnchor="middle" fontSize={10} fontWeight={700} fill="#c2410c" fontFamily="sans-serif">Work Rate: A=6hrs, B=4hrs Together</text>
      <rect x={8} y={20} width={264} height={22} rx={5} fill="#c2410c"/>
      <text x={140} y={35} textAnchor="middle" fontSize={9} fontWeight={700} fill="white" fontFamily="monospace">t/6 + t/4 = 1  (total job = 1)</text>
      {[['A\'s rate','1/6 job/hr','In t hours: t/6','#1d4ed8','#dbeafe','50'],
        ['B\'s rate','1/4 job/hr','In t hours: t/4','#7c3aed','#ede9fe','78'],
        ['LCD=12','Multiply by 12','2t+3t=12','#059669','#d1fae5','106'],
        ['Solve','5t=12','t=12/5=2.4 hrs','#b45309','#fef3c7','134']].map(([lbl,val,note,tc,bg,y])=>(
        <g key={lbl}>
          <rect x={8} y={Number(y)} width={264} height={24} rx={5} fill={bg}/>
          <text x={14} y={Number(y)+12} fontSize={7} fontWeight={700} fill={tc} fontFamily="sans-serif">{lbl}:</text>
          <text x={90} y={Number(y)+17} fontSize={9} fontWeight={700} fill={tc} fontFamily="monospace">{val}</text>
          <text x={264} y={Number(y)+17} textAnchor="end" fontSize={7} fill={tc} fontFamily="sans-serif">{note}</text>
        </g>
      ))}
      <rect x={8} y={164} width={264} height={28} rx={5} fill="#fee2e2" stroke="#fca5a5" strokeWidth={1}/>
      <text x={140} y={176} textAnchor="middle" fontSize={8} fontWeight={700} fill="#b91c1c" fontFamily="sans-serif">⚠ Add RATES (1/6+1/4), not times (6+4)</text>
      <text x={140} y={188} textAnchor="middle" fontSize={7} fill="#b91c1c" fontFamily="sans-serif">1/6+1/4 = 5/12, NOT 1/10</text>
    </svg>
  ),
  10:(
    <svg width="100%" viewBox="0 0 280 200" style={{display:'block',borderRadius:8}}>
      <rect width="280" height="200" fill="#fef9c3"/>
      <text x={140} y={14} textAnchor="middle" fontSize={10} fontWeight={700} fill="#854d0e" fontFamily="sans-serif">Direct vs. Inverse Variation</text>
      <rect x={8} y={20} width={124} height={80} rx={6} fill="#dbeafe" stroke="#93c5fd" strokeWidth={1}/>
      <text x={70} y={35} textAnchor="middle" fontSize={9} fontWeight={800} fill="#1d4ed8" fontFamily="sans-serif">DIRECT</text>
      <text x={70} y={50} textAnchor="middle" fontSize={10} fontWeight={800} fill="#1d4ed8" fontFamily="monospace">y = kx</text>
      <text x={70} y={65} textAnchor="middle" fontSize={7} fill="#1d4ed8" fontFamily="sans-serif">y/x = k (constant)</text>
      <text x={70} y={79} textAnchor="middle" fontSize={7} fill="#1d4ed8" fontFamily="sans-serif">2x → 2y (proportional)</text>
      <text x={70} y={92} textAnchor="middle" fontSize={7} fill="#1d4ed8" fontFamily="sans-serif">Graph: line through origin</text>
      <rect x={148} y={20} width={124} height={80} rx={6} fill="#fee2e2" stroke="#fca5a5" strokeWidth={1}/>
      <text x={210} y={35} textAnchor="middle" fontSize={9} fontWeight={800} fill="#b91c1c" fontFamily="sans-serif">INVERSE</text>
      <text x={210} y={50} textAnchor="middle" fontSize={10} fontWeight={800} fill="#b91c1c" fontFamily="monospace">y = k/x</text>
      <text x={210} y={65} textAnchor="middle" fontSize={7} fill="#b91c1c" fontFamily="sans-serif">xy = k (constant)</text>
      <text x={210} y={79} textAnchor="middle" fontSize={7} fill="#b91c1c" fontFamily="sans-serif">2x → y/2 (opposite)</text>
      <text x={210} y={92} textAnchor="middle" fontSize={7} fill="#b91c1c" fontFamily="sans-serif">Graph: hyperbola</text>
      <rect x={8} y={108} width={264} height={42} rx={5} fill="white" stroke="#e5e7eb" strokeWidth={1}/>
      <text x={140} y={122} textAnchor="middle" fontSize={8} fontWeight={700} fill="#374151" fontFamily="sans-serif">Joint: y=kxz | Combined: y=kx/z</text>
      <text x={140} y={136} textAnchor="middle" fontSize={7} fill="#374151" fontFamily="sans-serif">Step 1: Write equation. Step 2: Find k. Step 3: Solve.</text>
      <text x={140} y={146} textAnchor="middle" fontSize={7} fill="#374151" fontFamily="sans-serif">ALWAYS find k before answering the question.</text>
      <rect x={8} y={156} width={264} height={38} rx={5} fill="#dcfce7"/>
      <text x={140} y={170} textAnchor="middle" fontSize={8} fontWeight={700} fill="#166534" fontFamily="sans-serif">Check: y/x=const → direct | xy=const → inverse</text>
      <text x={140} y={185} textAnchor="middle" fontSize={7} fill="#166534" fontFamily="sans-serif">Test the table before assuming variation type</text>
    </svg>
  ),
};

const CONFETTI_COLORS=['#2563eb','#f59e0b','#10b981','#7c3aed','#ef4444','#06b6d4'];

export default function RationalExpressionsPage() {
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
    const tk=`RE::lesson-${activeLesson}::q${lessonQuizIdx}::reward`;
    const hk=`RE::lesson-${activeLesson}::q${lessonQuizIdx}::penalty`;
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
        .re-row:not([data-active="true"]):hover{background:#eff6ff!important}
        .re-ans:hover{transform:scale(1.01);box-shadow:0 2px 8px rgba(37,99,235,.12)}
        .re-step:hover{background:#1d4ed8!important}
        .re-tab:hover{background:rgba(37,99,235,.08)!important}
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
                  <div key={lesson.id} className={locked?'':'re-row'} onClick={()=>selectLesson(lesson.id)} data-active={cur?'true':undefined}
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
            <div style={{fontSize:'0.82rem',color:'#94a3b8',marginBottom:18}}>Algebra 1 → Rational Expressions &amp; Equations → {cl.title}</div>
            <div style={{display:'flex',alignItems:'center',gap:12,marginBottom:32}}>
              <span style={{fontSize:'2rem'}}>➗</span>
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
                    <button key={ex.title} className="re-tab" onClick={()=>{setActiveExample(idx);setEquationStep(0);}}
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
                        <button className="re-step" onClick={advanceStep} style={{alignSelf:'flex-start',background:'#2563eb',color:'#fff',border:'none',borderRadius:12,padding:'11px 22px',fontFamily:'Plus Jakarta Sans, sans-serif',fontSize:'0.88rem',fontWeight:700,cursor:'pointer',transition:'background 0.15s'}}>Next Step →</button>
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
                        <button key={opt} className="re-ans" onClick={()=>handlePracticeAnswer(idx)} style={aB(idx,cp.answer,selectedAnswer)}>{opt}</button>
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
                  <div style={{fontSize:'1.55rem',fontWeight:800,color:'#0f172a',marginBottom:10}}>{activeLesson===11?'Rational Expressions & Equations Final Quiz':`${cl.title} Quiz`}</div>
                  <div style={{color:'#64748b',fontSize:'0.93rem',marginBottom:6}}>{activeLesson===11?'20 questions covering all Rational Expressions & Equations topics':`${clq.length} questions on ${cl.title}`}</div>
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
