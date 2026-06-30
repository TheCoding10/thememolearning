import { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { useAppContext } from '../context/AppContext.jsx';
import { ACTIONS } from '../context/appReducer.js';
import { HEART_TOKEN_COST } from '../data/constants.js';
import { LESSONS_LIST, LESSON_EXAMPLES, LESSON_PRACTICE, LESSON_QUIZZES, QUIZ_QUESTIONS } from '../data/exponentsData.js';

// ─── LESSON CONCEPT DATA ─────────────────────────────────────────────────────
const LESSON_CONTENT = {
  1: {
    badge: 'Core Concept', badgeBg: '#dbeafe', badgeColor: '#1d4ed8',
    intro: 'An exponent tells you how many times to use a base as a factor. Exponential notation is a compact shorthand for repeated multiplication, and every rule in this unit is derived from that single idea.',
    paragraphs: [
      'In the expression bⁿ, b is the BASE (the number being multiplied) and n is the EXPONENT (how many times to multiply). So 2⁵ means 2 × 2 × 2 × 2 × 2 = 32 - five factors of 2. The result is called a POWER. Understanding this expanded form is not optional: every exponent rule is just a shortcut for counting factors. When a rule feels confusing, go back to expanded form to see why it works.',
      'Parentheses fundamentally change what the exponent applies to. In 5x³, the exponent 3 applies only to x, giving 5·x·x·x. In (5x)³, the exponent applies to the entire product 5x, giving 5³·x³ = 125x³. The difference in value can be enormous. Similarly, (−3)² = 9 because the base is −3, while −3² = −9 because the exponent applies only to 3 and the negative sign is applied afterward.',
      'Perfect powers are worth memorising: squares (1, 4, 9, 16, 25, 36, 49, 64, 81, 100, 121, 144) and cubes (1, 8, 27, 64, 125, 216). Recognising these instantly speeds up every calculation that follows - simplifying, factoring, and evaluating expressions all become faster when you know the perfect powers by heart.',
    ],
    greenTitle: '✅ Exponent fundamentals:',
    greenItems: ['bⁿ = b × b × b × … × b  (n factors)', 'Base is the number being repeatedly multiplied', 'Exponent counts how many times the base is used', 'Expanded form proves every exponent rule'],
    redTitle: '❌ Classic beginning errors:',
    redItems: ['2³ = 6  (WRONG - that is multiplication, not exponentiation)', '(−3)² = −9  (WRONG - negative × negative = positive)', '5x³ means (5x)³  (WRONG - exponent applies to x only)', 'x² · x³ = x⁶  (WRONG - use the product rule, not multiplication)'],
    visualIcon: '🔢', visualTitle: 'Expanded vs. exponential form',
    visualEquation: '2⁵ = 2×2×2×2×2 = 32   |   3⁴ = 3×3×3×3 = 81',
    visualBody: 'The exponent simply counts factors of the base. Every rule in this unit is derived from this counting idea.',
    insightTitle: 'Always check what the exponent applies to',
    insightBody: 'Before evaluating any expression with exponents, identify the base precisely. The parentheses (or lack of them) determine the base. Getting this wrong leads to every other error in the unit.',
  },
  2: {
    badge: 'Product Rule', badgeBg: '#d1fae5', badgeColor: '#065f46',
    intro: 'When multiplying two powers that share the same base, keep the base and ADD the exponents. This rule works because adding exponents is the same as counting all the factors together.',
    paragraphs: [
      'The Product of Powers Rule: xᵃ · xᵇ = xᵃ⁺ᵇ. The proof is simple: xᵃ contributes a factors of x and xᵇ contributes b factors of x. Multiplied together, you have a + b factors of x total, which is xᵃ⁺ᵇ. The rule only works when the BASE is identical - you cannot add exponents across different bases.',
      'When expressions include coefficients (numbers in front), handle them separately. For 3x² · 5x⁴: multiply the coefficients (3 × 5 = 15) and apply the product rule to the x-terms (x²·x⁴ = x⁶) to get 15x⁶. For multiple different variables, apply the product rule independently to each variable. The rule for x has no effect on y, and vice versa.',
      'The most common error is applying the product rule across different bases: x³ · y⁵ ≠ (xy)⁸. The exponents 3 and 5 belong to different bases and cannot be added. The answer is simply x³y⁵. If the problem involves the same base expressed differently (e.g., 4 and 2² are both powers of 2), convert to a common base first, then apply the rule.',
    ],
    greenTitle: '✅ Product rule checklist:',
    greenItems: ['Confirm both factors have the SAME base', 'Add the exponents: xᵃ · xᵇ = xᵃ⁺ᵇ', 'Multiply coefficients separately', 'Apply independently to each variable in a multi-variable expression'],
    redTitle: '❌ Product rule mistakes:',
    redItems: ['Adding exponents of DIFFERENT bases (x³·y² ≠ xy⁵)', 'Multiplying the exponents instead of adding (x²·x³ ≠ x⁶)', 'Also multiplying the base (x·x³ ≠ 2x⁴)', 'Forgetting to multiply the numerical coefficients'],
    visualIcon: '➕', visualTitle: 'Counting factors',
    visualEquation: 'x² · x³ = (x·x)(x·x·x) = x⁵   |   2+3 = 5',
    visualBody: 'Adding exponents just counts the total number of factors. Two factors from x² plus three factors from x³ equals five factors total.',
    insightTitle: 'SAME base is the prerequisite',
    insightBody: 'Before applying the product rule, verify the bases are identical. If they are not, the rule does not apply. Write out both factors and compare bases visually before adding any exponents.',
  },
  3: {
    badge: 'Quotient Rule', badgeBg: '#fef3c7', badgeColor: '#b45309',
    intro: 'When dividing two powers with the same base, keep the base and SUBTRACT the denominator exponent from the numerator exponent. Division cancels common factors - and subtracting exponents counts how many factors remain.',
    paragraphs: [
      'The Quotient of Powers Rule: xᵃ / xᵇ = xᵃ⁻ᵇ (x ≠ 0). The proof: writing xᵃ and xᵇ in expanded form and cancelling common x-factors leaves a − b factors. This naturally leads to the zero exponent (xⁿ/xⁿ = x⁰ = 1) and negative exponents (xᵃ/xᵇ when a < b), so understanding the quotient rule unlocks those rules too.',
      'Apply the quotient rule to coefficients and each variable independently. For 18a⁵b⁶ / 6a²b: divide 18 by 6 to get 3, subtract exponents for a (5−2 = 3), subtract exponents for b (6−1 = 5), giving 3a³b⁵. When the denominator exponent exceeds the numerator, the result is a negative exponent (covered in Lesson 5), which you rewrite as a fraction with a positive exponent.',
      'Order matters in subtraction: always numerator exponent MINUS denominator exponent. The most common error is reversing this order. To guard against it, write the subtraction as a fraction reference: (top exponent) − (bottom exponent). If the result is negative, the variable belongs in the denominator with a positive exponent.',
    ],
    greenTitle: '✅ Quotient rule steps:',
    greenItems: ['Same base required (just like product rule)', 'Subtract: (numerator exponent) − (denominator exponent)', 'Divide numerical coefficients normally', 'Negative result → variable moves to denominator'],
    redTitle: '⚠️ Quotient rule errors:',
    redItems: ['Subtracting in the wrong order (bottom − top)', 'Dividing exponents instead of subtracting', 'Applying to different bases', 'Leaving negative exponents in the final answer'],
    visualIcon: '➗', visualTitle: 'Cancelling common factors',
    visualEquation: 'x⁵/x² = (x·x·x·x·x)/(x·x) = x·x·x = x³   |   5−2=3',
    visualBody: 'Two x-factors cancel from numerator and denominator. Three remain. Subtraction in the exponent counts the survivors.',
    insightTitle: 'Top minus bottom - always',
    insightBody: 'Write it as a mantra: "top minus bottom." If the top exponent is larger, you get a positive exponent. If the bottom exponent is larger, you get a negative exponent (which becomes a fraction). Never reverse the order.',
  },
  4: {
    badge: 'Power Rule', badgeBg: '#ede9fe', badgeColor: '#7c3aed',
    intro: 'Raising a power to another power means multiplying the exponents. This extends naturally to products and quotients: every factor inside parentheses receives the outer exponent.',
    paragraphs: [
      'Power of a Power Rule: (xᵃ)ᵇ = xᵃ·ᵇ. The proof: (xᵃ)ᵇ means xᵃ multiplied b times, which is the product of b copies of xᵃ. By the product rule, add those b copies of the exponent a: a + a + … + a (b times) = a·b. So the two exponents multiply. Example: (x³)⁴ = x¹² because you are multiplying four factors of x³, each contributing 3 to the exponent count.',
      'Power of a Product Rule: (xy)ⁿ = xⁿ · yⁿ. When a product is inside parentheses and an exponent is outside, every factor in the product receives the exponent. This includes numerical coefficients. For (3x²)³: the 3 gets cubed (3³ = 27) and x² gets cubed ((x²)³ = x⁶), giving 27x⁶. Many students forget to apply the outer exponent to the coefficient - this is one of the most frequent errors in the unit.',
      'Power of a Quotient Rule: (x/y)ⁿ = xⁿ/yⁿ. The outer exponent distributes to both the numerator and denominator of the fraction. These three power rules - power of a power, power of a product, power of a quotient - combine with the product and quotient rules to handle any exponent simplification. The strategy is always: expand powers first, then simplify using product/quotient rules.',
    ],
    greenTitle: '✅ Power rule forms:',
    greenItems: ['(xᵃ)ᵇ = xᵃᵇ  (multiply the exponents)', '(xy)ⁿ = xⁿyⁿ  (distribute to EVERY factor)', '(x/y)ⁿ = xⁿ/yⁿ  (distribute to top AND bottom)', 'Expand power first, then apply product/quotient rule'],
    redTitle: '❌ Power rule pitfalls:',
    redItems: ['Forgetting to apply the outer exponent to the coefficient', 'Adding instead of multiplying: (x³)⁴ ≠ x⁷', 'Not distributing to all factors: (2x)³ ≠ 2x³', 'Applying power-of-power when product rule is needed'],
    visualIcon: '⬆️', visualTitle: 'Distributing the outer exponent',
    visualEquation: '(2x³)² = 2² · (x³)² = 4 · x⁶ = 4x⁶',
    visualBody: 'The exponent 2 distributes to every factor inside the parentheses - the coefficient 2 AND the variable x³ both get squared.',
    insightTitle: 'Every factor gets the exponent',
    insightBody: 'When you see parentheses with an outside exponent, mentally point to every single factor inside and ask: "Did I apply the exponent to this one?" Coefficients are the most commonly missed - they get the exponent too.',
  },
  5: {
    badge: 'Zero & Negative Exponents', badgeBg: '#fee2e2', badgeColor: '#b91c1c',
    intro: 'Zero and negative exponents are not arbitrary definitions - they follow directly from the quotient rule. Once you see the pattern, these rules feel inevitable rather than surprising.',
    paragraphs: [
      'Zero exponent: x⁰ = 1 (for any x ≠ 0). Proof via quotient rule: x³/x³ = x³⁻³ = x⁰, and x³/x³ = 1 (anything divided by itself). Therefore x⁰ = 1. This works for any nonzero base: 7⁰ = 1, (−5)⁰ = 1, (3xy)⁰ = 1. The critical exception is 0⁰, which is undefined. Also watch parentheses: 5x⁰ = 5·(x⁰) = 5·1 = 5, but (5x)⁰ = 1.',
      'Negative exponent: x⁻ⁿ = 1/xⁿ. Proof: x²/x⁵ = x²⁻⁵ = x⁻³, and expanding gives (x·x)/(x·x·x·x·x) = 1/x³. So x⁻³ = 1/x³. A negative exponent signals a reciprocal - it does NOT produce a negative number. 2⁻³ = 1/8, not −8. To write an expression with only positive exponents, move every factor with a negative exponent to the other side of the fraction bar and change the sign of the exponent.',
      'To simplify an expression with negative exponents: identify every factor with a negative exponent, move it across the fraction bar (from numerator to denominator or vice versa), and change the exponent sign. Factors with positive exponents stay exactly where they are. Factors with zero exponents vanish (equal to 1). The final answer should have only positive exponents unless instructed otherwise.',
    ],
    greenTitle: '✅ Zero and negative exponent rules:',
    greenItems: ['x⁰ = 1 for any x ≠ 0', 'x⁻ⁿ = 1/xⁿ  (negative → reciprocal)', 'Move negative-exponent factors across the fraction bar', 'Only factors with negative exponents move - positive ones stay'],
    redTitle: '❌ Zero and negative exponent errors:',
    redItems: ['x⁻² = −x²  (WRONG - negative exponent ≠ negative number)', '0⁰ = 1  (WRONG - this is undefined)', '5x⁰ = 1  (WRONG - x⁰=1 but the 5 remains)', 'Moving ALL factors across the bar, not just negative-exponent ones'],
    visualIcon: '🔄', visualTitle: 'Negative exponent = reciprocal',
    visualEquation: 'x⁻³ = 1/x³   |   2⁻⁴ = 1/16   |   (1/3)⁻² = 9',
    visualBody: 'A negative exponent flips the base to the other side of the fraction bar and makes the exponent positive. It is a reciprocal operation, not a negation.',
    insightTitle: 'Pattern recognition prevents errors',
    insightBody: 'The pattern x³, x², x¹, x⁰, x⁻¹, x⁻²… shows values dividing by x each step (for x=2: 8,4,2,1,½,¼…). Zero and negative exponents simply continue this pattern - they are not exceptions but logical extensions of it.',
  },
  6: {
    badge: 'Scientific Notation', badgeBg: '#ecfdf5', badgeColor: '#059669',
    intro: 'Scientific notation expresses very large or very small numbers as a product of a number between 1 and 10 and a power of 10. It makes calculations with extreme values manageable and immediately communicates the scale of a quantity.',
    paragraphs: [
      'A number is in scientific notation when written as a × 10ⁿ, where 1 ≤ |a| < 10 and n is an integer. The factor a (the significand) contains all the significant digits. The power of 10 determines the magnitude. To convert from standard form: place the decimal point after the first nonzero digit, then count how many places it moved - that count is n. Moving left (large numbers) gives a positive n; moving right (small numbers) gives a negative n.',
      'Operations in scientific notation use the exponent rules you already know. To multiply: multiply the significands and add the powers of 10 (product rule). To divide: divide the significands and subtract the powers of 10 (quotient rule). After each operation, check that the significand is still between 1 and 10. If it is ≥ 10, divide by 10 and increase n by 1. If it is < 1, multiply by 10 and decrease n by 1.',
      'Scientific notation is essential in science and engineering because it communicates precision and scale simultaneously. The distance from Earth to the nearest star is about 4.0 × 10¹³ km - the 10¹³ tells you immediately this is a 14-digit number. The mass of a proton is about 1.67 × 10⁻²⁷ kg - the 10⁻²⁷ signals an almost unimaginably small quantity. Practicing with real data from physics, biology, and astronomy makes the notation intuitive.',
    ],
    greenTitle: '✅ Scientific notation rules:',
    greenItems: ['Form: a × 10ⁿ where 1 ≤ |a| < 10', 'Left-moving decimal → positive n (large number)', 'Right-moving decimal → negative n (small number)', 'Multiply: multiply significands, add powers of 10'],
    redTitle: '⚠️ Scientific notation errors:',
    redItems: ['Significand ≥ 10 or < 1 (e.g., 23 × 10⁴ instead of 2.3 × 10⁵)', 'Wrong sign on exponent (confusing large and small numbers)', 'Adding significands when multiplying (multiply them - don\'t add)', 'Forgetting to adjust significand after operations'],
    visualIcon: '🔭', visualTitle: 'Powers of 10 as scale',
    visualEquation: '6,500,000 = 6.5 × 10⁶   |   0.000031 = 3.1 × 10⁻⁵',
    visualBody: 'The power of 10 acts as a scale indicator. Positive powers: large numbers (decimal moves right). Negative powers: tiny numbers (decimal moves left).',
    insightTitle: 'The significand must stay between 1 and 10',
    insightBody: 'After every calculation, check your significand. If it is 15 × 10⁴, rewrite as 1.5 × 10⁵. If it is 0.3 × 10⁷, rewrite as 3 × 10⁶. This adjustment is the most commonly forgotten step in multiplication and division problems.',
  },
  7: {
    badge: 'Exponential Growth', badgeBg: '#dbeafe', badgeColor: '#1d4ed8',
    intro: 'Exponential growth occurs when a quantity increases by a fixed PERCENTAGE each period - not a fixed amount. The result is an output that multiplies by the same factor repeatedly, producing rapid escalation over time.',
    paragraphs: [
      'The exponential growth model is y = a · bˣ, where a is the initial value, b is the growth factor (b > 1), and x is the number of time periods. The growth factor b equals 1 plus the growth rate r: b = 1 + r. A growth rate of 8% gives b = 1.08, meaning the output is 108% of the previous value each period. This multiplicative structure is what separates exponential growth from linear growth (which is additive).',
      'Building a table from y = a · bˣ reveals the pattern: each y-value is the previous one multiplied by b. For y = 100 · (1.5)ˣ: x=0→100, x=1→150, x=2→225, x=3→337.5. The absolute increases are 50, 75, 112.5 - growing themselves. This accelerating nature of exponential growth is what makes compound interest so powerful and unchecked population growth so alarming.',
      'To find the equation from context: identify a from the initial condition (when x=0) and b from the constant ratio between consecutive values or from the stated rate. The Rule of 72 gives a useful estimate for doubling time: divide 72 by the annual percentage growth rate to get the approximate number of years to double. At 6% annual growth, doubling takes about 72/6 = 12 years.',
    ],
    greenTitle: '✅ Exponential growth model:',
    greenItems: ['y = a · bˣ with b > 1', 'a = initial value (value at x=0)', 'b = growth factor = 1 + growth rate', 'Constant multiplicative ratio between consecutive outputs'],
    redTitle: '❌ Growth model errors:',
    redItems: ['Confusing growth RATE (8%) with growth FACTOR (1.08)', 'Using b < 1 for a growth problem', 'Thinking additive growth is exponential', 'Not verifying: table ratios must be constant'],
    visualIcon: '📈', visualTitle: 'Multiplicative growth pattern',
    visualEquation: 'y = 100·(1.2)ˣ → 100, 120, 144, 172.8, 207.4…',
    visualBody: 'Each term is 1.2 times the previous. The absolute increases grow each period - 20, 24, 28.8, 34.6 - the hallmark of exponential growth.',
    insightTitle: 'Percent of previous, not percent of original',
    insightBody: 'Exponential growth applies the rate to the CURRENT value each period, not the original. That is why it accelerates. Linear growth applies a fixed amount to the original every time - it does not accelerate.',
  },
  8: {
    badge: 'Exponential Decay', badgeBg: '#fdf4ff', badgeColor: '#7c3aed',
    intro: 'Exponential decay occurs when a quantity decreases by a fixed percentage each period. The decay factor is between 0 and 1, causing the output to shrink toward zero while never actually reaching it.',
    paragraphs: [
      'The exponential decay model is y = a · bˣ where 0 < b < 1. The decay factor b equals 1 minus the decay rate r: b = 1 − r. A decay rate of 20% gives b = 0.80, meaning each period the output is 80% of what it was before - a 20% reduction. The output approaches zero asymptotically: it can get arbitrarily close but never touches zero (assuming the model holds exactly).',
      'Half-life is a special decay scenario where b = 0.5 - the quantity halves every period. The formula becomes y = a · (0.5)^(t/h), where t is elapsed time and h is the half-life duration. After 1 half-life: 50% remains. After 2: 25%. After 3: 12.5%. After n half-lives: (1/2)ⁿ remains. Half-life models appear in radioactive decay, medication clearance, and carbon dating.',
      'To write a decay equation from a table: compute the ratio of consecutive y-values. A constant ratio less than 1 confirms exponential decay. The ratio is the decay factor b, and the initial y-value (at x=0) is the initial value a. To distinguish from exponential growth: growth has ratio > 1 (each term is larger), decay has ratio between 0 and 1 (each term is smaller). A constant difference (not ratio) signals linear, not exponential.',
    ],
    greenTitle: '✅ Exponential decay model:',
    greenItems: ['y = a · bˣ with 0 < b < 1', 'Decay rate r = 1 − b (as a decimal)', 'Half-life: y = a · (0.5)^(t/h)', 'Constant ratio between 0 and 1 in consecutive table values'],
    redTitle: '❌ Decay model errors:',
    redItems: ['Using b > 1 for a decay problem', 'Confusing decay rate and decay factor (10% decay → b = 0.9, not b = 0.10)', 'Thinking the output reaches zero eventually', 'Checking differences instead of ratios to identify the model'],
    visualIcon: '📉', visualTitle: 'Multiplicative decay pattern',
    visualEquation: 'y = 1000·(0.75)ˣ → 1000, 750, 562.5, 421.9…',
    visualBody: 'Each term is 0.75 times the previous - a 25% reduction each period. The output shrinks toward zero but never arrives.',
    insightTitle: 'The output never reaches zero',
    insightBody: 'Exponential decay approaches zero as a horizontal asymptote - it gets closer and closer but never actually becomes zero. In real-world contexts (radioactive decay, medication dosage) this means there is always some trace amount remaining, even after many half-lives.',
  },
  9: {
    badge: 'Graphing', badgeBg: '#f0f9ff', badgeColor: '#0369a1',
    intro: 'The graph of an exponential function y = a · bˣ has a distinctive shape: a smooth curve that rises steeply (growth) or falls steeply (decay), always staying on one side of a horizontal asymptote.',
    paragraphs: [
      'Key features of y = bˣ (with b > 0, b ≠ 1): the domain is all real numbers (any x is allowed as an exponent); the range is y > 0 (the output is always positive for positive a and b); the y-intercept is always (0, 1) since b⁰ = 1; there is no x-intercept (the curve never crosses the x-axis); the horizontal asymptote is y = 0. For b > 1 the graph rises steeply to the right. For 0 < b < 1 the graph falls steeply to the left. Both curves have the same y-intercept (0,1) and asymptote y = 0.',
      'In the general model y = a · bˣ, the parameter a shifts everything vertically: it becomes the new y-intercept (0, a) and stretches the curve by a factor of a. The horizontal asymptote remains y = 0 unless a vertical shift c is added (y = a · bˣ + c), which moves the asymptote to y = c. A negative value of a reflects the curve below the x-axis. These are transformations - same shape, different position and orientation.',
      'To identify the equation from a graph: read the y-intercept to find a; then pick a second readable point (x, y) and solve b = (y/a)^(1/x). Verify with a third point. If the asymptote is not y = 0, identify the vertical shift c = asymptote value, and use a = (y-intercept) − c. The shape of the curve (rising = growth, falling = decay) confirms whether b > 1 or b < 1.',
    ],
    greenTitle: '✅ Graph features:',
    greenItems: ['Y-intercept at (0, a) - always above x-axis for positive a', 'Horizontal asymptote at y = 0 (or y = c with vertical shift)', 'Domain: all real numbers; Range: y > 0 (for a > 0)', 'Rising curve → b > 1 (growth); Falling → 0 < b < 1 (decay)'],
    redTitle: '❌ Graph reading errors:',
    redItems: ['Claiming the curve touches or crosses the x-axis (it never does)', 'Confusing the asymptote y=0 with the x-axis as an intercept', 'Reading the base b from the y-intercept (it is the coefficient a)', 'Forgetting that a vertical shift moves the asymptote'],
    visualIcon: '📊', visualTitle: 'Growth vs. decay curve shapes',
    visualEquation: 'y=2ˣ: rises right  |  y=(0.5)ˣ: falls right  |  Both pass through (0,1)',
    visualBody: 'Growth curves rise to the right and hug the x-axis on the left. Decay curves fall to the right and hug the x-axis on the right. Both approach y=0 asymptotically.',
    insightTitle: 'The y-intercept gives you a - instantly',
    insightBody: 'When reading an exponential graph, always locate the y-intercept first. Its y-coordinate is a. Then find one more point to compute b. Two points are all you need to pin down the entire equation y = a · bˣ.',
  },
  10: {
    badge: 'Linear vs. Exponential', badgeBg: '#fef9c3', badgeColor: '#854d0e',
    intro: 'Linear and exponential functions both model change over time, but they grow in fundamentally different ways. Recognising which model fits is one of the most important modelling skills in algebra.',
    paragraphs: [
      'The defining test: compute differences (subtract consecutive y-values) and ratios (divide consecutive y-values) from a table. If the DIFFERENCES are constant, the model is LINEAR with slope equal to that difference. If the RATIOS are constant, the model is EXPONENTIAL with growth/decay factor equal to that ratio. If neither is constant, the model is neither linear nor exponential (could be quadratic, etc.).',
      'Long-term behaviour: for large x values, any exponential function with b > 1 eventually outpaces any linear function, regardless of how large the linear slope is. This is a mathematical fact. A salary that grows by $1000 per year (linear) will eventually be overtaken by one that grows by 1% per year (exponential), given enough time. The exponential is slower at first, but its accelerating nature means it always wins in the long run.',
      'Real-world signal words help identify the correct model. "Increases by [fixed dollar amount]" → linear (additive). "Increases by [fixed percentage]" → exponential (multiplicative). "Doubles", "triples", "halves" → exponential. "Gains 5 units each period" → linear. Getting the model right determines whether your predictions are accurate. Using a linear model for exponential data understates the long-run growth dramatically.',
    ],
    greenTitle: '✅ Identification guide:',
    greenItems: ['Constant DIFFERENCE → Linear (slope = difference)', 'Constant RATIO → Exponential (b = ratio)', '"By [amount]" → linear; "by [percent]" → exponential', '"Doubles/halves" → always exponential'],
    redTitle: '❌ Model selection errors:',
    redItems: ['Checking only differences without checking ratios', 'Assuming percent growth is always small and thus linear', 'Using linear model for bacterial or population growth', 'Forgetting to verify with a third data point after finding the model'],
    visualIcon: '🗺️', visualTitle: 'Linear vs. Exponential side by side',
    visualEquation: 'Linear: 5,10,15,20 (+5 each)  |  Exponential: 5,10,20,40 (×2 each)',
    visualBody: 'Both start the same. By the 4th step the exponential is already larger. The gap widens dramatically as x increases.',
    insightTitle: 'One question identifies the model',
    insightBody: '"Does the output change by a fixed AMOUNT or a fixed PERCENT?" Amount → linear. Percent → exponential. Ask this question every time you encounter a data table or word problem, and model selection becomes automatic.',
  },
};

// ─── SVG VISUALS ─────────────────────────────────────────────────────────────
const GV = 'M0,0V200 M20,0V200 M40,0V200 M60,0V200 M80,0V200 M100,0V200 M120,0V200 M140,0V200 M160,0V200 M180,0V200 M200,0V200 M220,0V200 M240,0V200 M260,0V200 M280,0V200';
const GH = 'M0,20H280 M0,40H280 M0,60H280 M0,80H280 M0,120H280 M0,140H280 M0,160H280 M0,180H280';
function CoordBase() {
  return (<>
    <rect width="280" height="200" fill="#f8fafc"/>
    <path d={GV} stroke="#e5e7eb" strokeWidth={0.5} fill="none"/>
    <path d={GH} stroke="#e5e7eb" strokeWidth={0.5} fill="none"/>
    <line x1={0} y1={100} x2={274} y2={100} stroke="#374151" strokeWidth={1.5}/>
    <polygon points="276,97 276,103 282,100" fill="#374151"/>
    <line x1={140} y1={198} x2={140} y2={6} stroke="#374151" strokeWidth={1.5}/>
    <polygon points="137,4 143,4 140,0" fill="#374151"/>
    <text x={272} y={113} fontSize={9} fill="#374151" fontFamily="sans-serif" fontStyle="italic">x</text>
    <text x={152} y={8} fontSize={9} fill="#374151" fontFamily="sans-serif" fontStyle="italic">y</text>
    <text x={180} y={113} textAnchor="middle" fontSize={8} fill="#9ca3af" fontFamily="sans-serif">2</text>
    <text x={220} y={113} textAnchor="middle" fontSize={8} fill="#9ca3af" fontFamily="sans-serif">4</text>
    <text x={100} y={113} textAnchor="middle" fontSize={8} fill="#9ca3af" fontFamily="sans-serif">-2</text>
    <text x={60} y={113} textAnchor="middle" fontSize={8} fill="#9ca3af" fontFamily="sans-serif">-4</text>
    <text x={134} y={63} textAnchor="end" fontSize={8} fill="#9ca3af" fontFamily="sans-serif">2</text>
    <text x={134} y={23} textAnchor="end" fontSize={8} fill="#9ca3af" fontFamily="sans-serif">4</text>
    <text x={134} y={143} textAnchor="end" fontSize={8} fill="#9ca3af" fontFamily="sans-serif">-2</text>
    <text x={134} y={183} textAnchor="end" fontSize={8} fill="#9ca3af" fontFamily="sans-serif">-4</text>
  </>);
}

const LESSON_VISUALS = {
  1: (
    <svg width="100%" viewBox="0 0 280 200" style={{display:'block',borderRadius:8}}>
      <rect width="280" height="200" fill="#eff6ff"/>
      <text x={140} y={16} textAnchor="middle" fontSize={10} fontWeight={700} fill="#1e40af" fontFamily="sans-serif">Exponential Notation</text>
      <rect x={14} y={24} width={120} height={80} rx={8} fill="white" stroke="#bfdbfe" strokeWidth={1.5}/>
      <text x={74} y={42} textAnchor="middle" fontSize={11} fontWeight={800} fill="#1d4ed8" fontFamily="monospace">2⁵ = 32</text>
      <text x={74} y={58} textAnchor="middle" fontSize={8} fill="#6b7280" fontFamily="sans-serif">Expanded form:</text>
      <text x={74} y={72} textAnchor="middle" fontSize={9} fontWeight={700} fill="#1e293b" fontFamily="monospace">2×2×2×2×2</text>
      <text x={74} y={88} textAnchor="middle" fontSize={8} fill="#6b7280" fontFamily="sans-serif">Five factors of 2</text>
      <rect x={146} y={24} width={120} height={80} rx={8} fill="white" stroke="#bfdbfe" strokeWidth={1.5}/>
      <text x={206} y={42} textAnchor="middle" fontSize={11} fontWeight={800} fill="#7c3aed" fontFamily="monospace">3⁴ = 81</text>
      <text x={206} y={58} textAnchor="middle" fontSize={8} fill="#6b7280" fontFamily="sans-serif">Expanded form:</text>
      <text x={206} y={72} textAnchor="middle" fontSize={9} fontWeight={700} fill="#1e293b" fontFamily="monospace">3×3×3×3</text>
      <text x={206} y={88} textAnchor="middle" fontSize={8} fill="#6b7280" fontFamily="sans-serif">Four factors of 3</text>
      <rect x={14} y={116} width={252} height={30} rx={6} fill="#fef3c7" stroke="#fde68a" strokeWidth={1}/>
      <text x={140} y={130} textAnchor="middle" fontSize={9} fontWeight={700} fill="#b45309" fontFamily="sans-serif">Parentheses change the base!</text>
      <text x={140} y={142} textAnchor="middle" fontSize={8} fill="#b45309" fontFamily="sans-serif">(−3)² = 9  vs.  −3² = −9</text>
      <rect x={14} y={156} width={120} height={34} rx={6} fill="#dcfce7"/>
      <text x={74} y={169} textAnchor="middle" fontSize={8} fontWeight={700} fill="#166534" fontFamily="sans-serif">(−3)² = (+9)</text>
      <text x={74} y={183} textAnchor="middle" fontSize={7} fill="#166534" fontFamily="sans-serif">base = −3, square it</text>
      <rect x={146} y={156} width={120} height={34} rx={6} fill="#fee2e2"/>
      <text x={206} y={169} textAnchor="middle" fontSize={8} fontWeight={700} fill="#b91c1c" fontFamily="sans-serif">−3² = −(9) = −9</text>
      <text x={206} y={183} textAnchor="middle" fontSize={7} fill="#b91c1c" fontFamily="sans-serif">base = 3, then negate</text>
    </svg>
  ),
  2: (
    <svg width="100%" viewBox="0 0 280 200" style={{display:'block',borderRadius:8}}>
      <rect width="280" height="200" fill="#f0fdf4"/>
      <text x={140} y={16} textAnchor="middle" fontSize={10} fontWeight={700} fill="#166534" fontFamily="sans-serif">Product of Powers Rule</text>
      <rect x={14} y={26} width={252} height={24} rx={5} fill="white" stroke="#86efac" strokeWidth={1.5}/>
      <text x={140} y={43} textAnchor="middle" fontSize={12} fontWeight={800} fill="#166534" fontFamily="monospace">xᵃ · xᵇ = xᵃ⁺ᵇ</text>
      <text x={140} y={70} textAnchor="middle" fontSize={9} fontWeight={700} fill="#374151" fontFamily="sans-serif">Why it works - count the factors:</text>
      <rect x={14} y={78} width={120} height={44} rx={6} fill="#dbeafe"/>
      <text x={74} y={93} textAnchor="middle" fontSize={10} fontWeight={700} fill="#1d4ed8" fontFamily="monospace">x²</text>
      <text x={74} y={110} textAnchor="middle" fontSize={8} fill="#1d4ed8" fontFamily="monospace">= x · x</text>
      <rect x={146} y={78} width={120} height={44} rx={6} fill="#ede9fe"/>
      <text x={206} y={93} textAnchor="middle" fontSize={10} fontWeight={700} fill="#7c3aed" fontFamily="monospace">x³</text>
      <text x={206} y={110} textAnchor="middle" fontSize={8} fill="#7c3aed" fontFamily="monospace">= x · x · x</text>
      <text x={140} y={138} textAnchor="middle" fontSize={9} fontWeight={700} fill="#374151" fontFamily="sans-serif">Multiply: x · x · x · x · x = x⁵</text>
      <rect x={14} y={148} width={252} height={22} rx={5} fill="#dcfce7" stroke="#86efac" strokeWidth={1}/>
      <text x={140} y={163} textAnchor="middle" fontSize={11} fontWeight={800} fill="#166534" fontFamily="monospace">x² · x³ = x²⁺³ = x⁵</text>
      <rect x={14} y={176} width={252} height={18} rx={5} fill="#fee2e2"/>
      <text x={140} y={188} textAnchor="middle" fontSize={8} fontWeight={700} fill="#b91c1c" fontFamily="sans-serif">⚠ Only works with the SAME base: x³·y² ≠ xy⁵</text>
    </svg>
  ),
  3: (
    <svg width="100%" viewBox="0 0 280 200" style={{display:'block',borderRadius:8}}>
      <rect width="280" height="200" fill="#fffbeb"/>
      <text x={140} y={16} textAnchor="middle" fontSize={10} fontWeight={700} fill="#b45309" fontFamily="sans-serif">Quotient of Powers Rule</text>
      <rect x={14} y={26} width={252} height={24} rx={5} fill="white" stroke="#fde68a" strokeWidth={1.5}/>
      <text x={140} y={43} textAnchor="middle" fontSize={12} fontWeight={800} fill="#b45309" fontFamily="monospace">xᵃ / xᵇ = xᵃ⁻ᵇ</text>
      <text x={140} y={68} textAnchor="middle" fontSize={9} fontWeight={700} fill="#374151" fontFamily="sans-serif">Cancelling factors: x⁵ / x² = ?</text>
      <rect x={90} y={76} width={100} height={68} rx={8} fill="white" stroke="#fde68a" strokeWidth={1.5}/>
      <text x={140} y={96} textAnchor="middle" fontSize={10} fontWeight={700} fill="#1e293b" fontFamily="monospace">x·x·x·x·x</text>
      <line x1={94} y1={102} x2={186} y2={102} stroke="#374151" strokeWidth={1}/>
      <text x={140} y={118} textAnchor="middle" fontSize={10} fontWeight={700} fill="#1e293b" fontFamily="monospace">x · x</text>
      <text x={140} y={136} textAnchor="middle" fontSize={8} fill="#b91c1c" fontFamily="sans-serif">Cancel 2 pairs → x·x·x left</text>
      <rect x={14} y={152} width={252} height={22} rx={5} fill="#fef3c7" stroke="#fde68a" strokeWidth={1}/>
      <text x={140} y={167} textAnchor="middle" fontSize={11} fontWeight={800} fill="#b45309" fontFamily="monospace">x⁵ / x² = x⁵⁻² = x³</text>
      <rect x={14} y={180} width={252} height={16} rx={5} fill="#d1fae5"/>
      <text x={140} y={191} textAnchor="middle" fontSize={8} fontWeight={700} fill="#166534" fontFamily="sans-serif">Top exponent MINUS bottom exponent - always</text>
    </svg>
  ),
  4: (
    <svg width="100%" viewBox="0 0 280 200" style={{display:'block',borderRadius:8}}>
      <rect width="280" height="200" fill="#faf5ff"/>
      <text x={140} y={16} textAnchor="middle" fontSize={10} fontWeight={700} fill="#7c3aed" fontFamily="sans-serif">Power Rule - Three Forms</text>
      <rect x={8} y={26} width={264} height={28} rx={6} fill="white" stroke="#c4b5fd" strokeWidth={1.5}/>
      <text x={140} y={38} textAnchor="middle" fontSize={9} fontWeight={700} fill="#7c3aed" fontFamily="sans-serif">Power of a Power</text>
      <text x={140} y={50} textAnchor="middle" fontSize={11} fontWeight={800} fill="#1e293b" fontFamily="monospace">(x³)⁴ = x³·⁴ = x¹²</text>
      <rect x={8} y={62} width={264} height={28} rx={6} fill="white" stroke="#c4b5fd" strokeWidth={1.5}/>
      <text x={140} y={74} textAnchor="middle" fontSize={9} fontWeight={700} fill="#7c3aed" fontFamily="sans-serif">Power of a Product</text>
      <text x={140} y={86} textAnchor="middle" fontSize={11} fontWeight={800} fill="#1e293b" fontFamily="monospace">(2x²)³ = 2³·(x²)³ = 8x⁶</text>
      <rect x={8} y={98} width={264} height={28} rx={6} fill="white" stroke="#c4b5fd" strokeWidth={1.5}/>
      <text x={140} y={110} textAnchor="middle" fontSize={9} fontWeight={700} fill="#7c3aed" fontFamily="sans-serif">Power of a Quotient</text>
      <text x={140} y={122} textAnchor="middle" fontSize={11} fontWeight={800} fill="#1e293b" fontFamily="monospace">(x/y)⁴ = x⁴/y⁴</text>
      <rect x={8} y={136} width={264} height={50} rx={6} fill="#fee2e2" stroke="#fca5a5" strokeWidth={1}/>
      <text x={140} y={150} textAnchor="middle" fontSize={9} fontWeight={700} fill="#b91c1c" fontFamily="sans-serif">⚠ Every factor inside gets the exponent!</text>
      <text x={140} y={164} textAnchor="middle" fontSize={10} fontWeight={800} fill="#b91c1c" fontFamily="monospace">(3x²)³ ≠ 3x⁶</text>
      <text x={140} y={180} textAnchor="middle" fontSize={8} fill="#b91c1c" fontFamily="sans-serif">Correct: 3³ · (x²)³ = 27x⁶ - cube the 3 too!</text>
    </svg>
  ),
  5: (
    <svg width="100%" viewBox="0 0 280 200" style={{display:'block',borderRadius:8}}>
      <rect width="280" height="200" fill="#fff5f5"/>
      <text x={140} y={16} textAnchor="middle" fontSize={10} fontWeight={700} fill="#b91c1c" fontFamily="sans-serif">Zero & Negative Exponents</text>
      <rect x={8} y={24} width={264} height={30} rx={6} fill="#dbeafe"/>
      <text x={140} y={37} textAnchor="middle" fontSize={9} fontWeight={700} fill="#1d4ed8" fontFamily="sans-serif">Zero Exponent: any nonzero base → 1</text>
      <text x={140} y={50} textAnchor="middle" fontSize={11} fontWeight={800} fill="#1d4ed8" fontFamily="monospace">7⁰ = 1   (3xy)⁰ = 1   x⁰ = 1</text>
      <rect x={8} y={62} width={264} height={30} rx={6} fill="#d1fae5"/>
      <text x={140} y={75} textAnchor="middle" fontSize={9} fontWeight={700} fill="#166534" fontFamily="sans-serif">Negative Exponent: reciprocal</text>
      <text x={140} y={88} textAnchor="middle" fontSize={11} fontWeight={800} fill="#166534" fontFamily="monospace">x⁻³ = 1/x³   2⁻⁴ = 1/16</text>
      <rect x={8} y={100} width={264} height={30} rx={6} fill="#fef3c7"/>
      <text x={140} y={113} textAnchor="middle" fontSize={9} fontWeight={700} fill="#b45309" fontFamily="sans-serif">The pattern (base = 2):</text>
      <text x={140} y={126} textAnchor="middle" fontSize={10} fontWeight={700} fill="#b45309" fontFamily="monospace">2³=8  2²=4  2¹=2  2⁰=1  2⁻¹=½  2⁻²=¼</text>
      <rect x={8} y={138} width={264} height={50} rx={6} fill="#fee2e2" stroke="#fca5a5" strokeWidth={1}/>
      <text x={140} y={152} textAnchor="middle" fontSize={9} fontWeight={700} fill="#b91c1c" fontFamily="sans-serif">⚠ Common errors:</text>
      <text x={140} y={165} textAnchor="middle" fontSize={8} fill="#b91c1c" fontFamily="monospace">x⁻² ≠ −x²   |   2⁻³ ≠ −8   |   5x⁰ ≠ 1</text>
      <text x={140} y={180} textAnchor="middle" fontSize={8} fill="#b91c1c" fontFamily="sans-serif">Negative exponent = RECIPROCAL, not negative value</text>
    </svg>
  ),
  6: (
    <svg width="100%" viewBox="0 0 280 200" style={{display:'block',borderRadius:8}}>
      <rect width="280" height="200" fill="#ecfdf5"/>
      <text x={140} y={16} textAnchor="middle" fontSize={10} fontWeight={700} fill="#166534" fontFamily="sans-serif">Scientific Notation</text>
      <rect x={8} y={24} width={264} height={24} rx={5} fill="white" stroke="#6ee7b7" strokeWidth={1.5}/>
      <text x={140} y={40} textAnchor="middle" fontSize={10} fontWeight={800} fill="#166534" fontFamily="monospace">{'a × 10ⁿ  where 1 ≤ |a| < 10'}</text>
      <rect x={8} y={56} width={126} height={48} rx={6} fill="#d1fae5"/>
      <text x={71} y={70} textAnchor="middle" fontSize={8} fontWeight={700} fill="#166534" fontFamily="sans-serif">{'Large number (n > 0)'}</text>
      <text x={71} y={84} textAnchor="middle" fontSize={9} fontWeight={700} fill="#166534" fontFamily="monospace">4,700,000</text>
      <text x={71} y={98} textAnchor="middle" fontSize={9} fontWeight={800} fill="#166534" fontFamily="monospace">= 4.7 × 10⁶</text>
      <rect x={146} y={56} width={126} height={48} rx={6} fill="#dbeafe"/>
      <text x={209} y={70} textAnchor="middle" fontSize={8} fontWeight={700} fill="#1d4ed8" fontFamily="sans-serif">{'Small number (n < 0)'}</text>
      <text x={209} y={84} textAnchor="middle" fontSize={9} fontWeight={700} fill="#1d4ed8" fontFamily="monospace">0.000031</text>
      <text x={209} y={98} textAnchor="middle" fontSize={9} fontWeight={800} fill="#1d4ed8" fontFamily="monospace">= 3.1 × 10⁻⁵</text>
      <rect x={8} y={112} width={264} height={30} rx={6} fill="#fef3c7"/>
      <text x={140} y={125} textAnchor="middle" fontSize={8} fontWeight={700} fill="#b45309" fontFamily="sans-serif">Operations use exponent rules:</text>
      <text x={140} y={138} textAnchor="middle" fontSize={9} fontWeight={700} fill="#b45309" fontFamily="monospace">(3×10⁴)(2×10³) = 6×10⁷</text>
      <rect x={8} y={150} width={264} height={40} rx={6} fill="white" stroke="#6ee7b7" strokeWidth={1}/>
      <text x={140} y={163} textAnchor="middle" fontSize={8} fontWeight={700} fill="#374151" fontFamily="sans-serif">After multiplying - adjust if needed:</text>
      <text x={140} y={176} textAnchor="middle" fontSize={9} fontWeight={700} fill="#374151" fontFamily="monospace">15×10⁴ → 1.5×10⁵  (significand must be &lt;10)</text>
    </svg>
  ),
  7: (
    <svg width="100%" viewBox="0 0 280 200" style={{display:'block',borderRadius:8}}>
      <CoordBase/>
      {/* Growth curve y = 2^x, plotted: x=-4→0.0625, x=-2→0.25, x=0→1, x=1→2, x=2→4, x=3→8 */}
      {/* Scale: center at (140,160), x-unit=30px, y-unit=15px */}
      <polyline points="20,195 60,190 100,174 140,160 160,130 180,90 200,20" fill="none" stroke="#2563eb" strokeWidth={2.5}/>
      <circle cx={140} cy={160} r={5} fill="#2563eb" stroke="white" strokeWidth={2}/>
      <rect x={144} y={150} width={50} height={16} rx={3} fill="#dbeafe"/>
      <text x={169} y={161} textAnchor="middle" fontSize={8} fontWeight={700} fill="#1d4ed8" fontFamily="sans-serif">(0, 1) y-int</text>
      <circle cx={160} cy={130} r={4} fill="#2563eb" stroke="white" strokeWidth={2}/>
      <text x={170} y={128} fontSize={8} fill="#1d4ed8" fontFamily="monospace">(1, 2)</text>
      <circle cx={180} cy={90} r={4} fill="#2563eb" stroke="white" strokeWidth={2}/>
      <text x={190} y={88} fontSize={8} fill="#1d4ed8" fontFamily="monospace">(2, 4)</text>
      <line x1={0} y1={160} x2={280} y2={160} stroke="#f59e0b" strokeWidth={1.5} strokeDasharray="6,4"/>
      <rect x={6} y={6} width={120} height={40} rx={5} fill="rgba(255,255,255,0.9)"/>
      <text x={66} y={20} textAnchor="middle" fontSize={9} fontWeight={700} fill="#1d4ed8" fontFamily="sans-serif">y = 2ˣ (growth)</text>
      <text x={66} y={33} textAnchor="middle" fontSize={7} fill="#374151" fontFamily="sans-serif">b=2 &gt; 1 → rises right</text>
      <text x={66} y={43} textAnchor="middle" fontSize={7} fill="#f59e0b" fontFamily="sans-serif">── Asymptote y = 0</text>
    </svg>
  ),
  8: (
    <svg width="100%" viewBox="0 0 280 200" style={{display:'block',borderRadius:8}}>
      <CoordBase/>
      {/* Decay curve y = (0.5)^x: x=0→1, x=1→0.5, x=2→0.25, x=-1→2, x=-2→4, x=-3→8 */}
      {/* Scale: x-unit=30, center(140,160), y-unit=15 */}
      <polyline points="20,20 60,90 100,130 140,160 180,175 220,183 260,187" fill="none" stroke="#7c3aed" strokeWidth={2.5}/>
      <circle cx={140} cy={160} r={5} fill="#7c3aed" stroke="white" strokeWidth={2}/>
      <rect x={144} y={150} width={50} height={16} rx={3} fill="#ede9fe"/>
      <text x={169} y={161} textAnchor="middle" fontSize={8} fontWeight={700} fill="#7c3aed" fontFamily="sans-serif">(0, 1) y-int</text>
      <circle cx={180} cy={175} r={4} fill="#7c3aed" stroke="white" strokeWidth={2}/>
      <text x={185} y={172} fontSize={8} fill="#7c3aed" fontFamily="monospace">(1, 0.5)</text>
      <line x1={0} y1={160} x2={280} y2={160} stroke="#f59e0b" strokeWidth={1.5} strokeDasharray="6,4"/>
      <rect x={6} y={6} width={132} height={40} rx={5} fill="rgba(255,255,255,0.9)"/>
      <text x={72} y={20} textAnchor="middle" fontSize={9} fontWeight={700} fill="#7c3aed" fontFamily="sans-serif">y = (0.5)ˣ (decay)</text>
      <text x={72} y={33} textAnchor="middle" fontSize={7} fill="#374151" fontFamily="sans-serif">0&lt;b&lt;1 → falls right, near 0</text>
      <text x={72} y={43} textAnchor="middle" fontSize={7} fill="#f59e0b" fontFamily="sans-serif">── Asymptote y = 0</text>
    </svg>
  ),
  9: (
    <svg width="100%" viewBox="0 0 280 200" style={{display:'block',borderRadius:8}}>
      <CoordBase/>
      {/* y = 2^x - blue */}
      <polyline points="20,195 60,190 100,174 140,160 160,130 180,90 200,20" fill="none" stroke="#2563eb" strokeWidth={2}/>
      {/* y = 3^x - red */}
      <polyline points="20,198 60,194 100,182 140,160 155,124 167,70 176,10" fill="none" stroke="#ef4444" strokeWidth={2}/>
      {/* y = (0.5)^x - green */}
      <polyline points="20,20 60,90 100,130 140,160 180,175 220,183 260,187" fill="none" stroke="#059669" strokeWidth={2}/>
      {/* common y-intercept */}
      <circle cx={140} cy={160} r={6} fill="#fbbf24" stroke="white" strokeWidth={2}/>
      <text x={150} y={155} fontSize={7} fontWeight={700} fill="#92400e" fontFamily="sans-serif">(0,1) shared</text>
      <line x1={0} y1={160} x2={280} y2={160} stroke="#94a3b8" strokeWidth={1} strokeDasharray="4,3"/>
      <rect x={6} y={6} width={90} height={55} rx={5} fill="rgba(255,255,255,0.92)"/>
      <text x={51} y={18} textAnchor="middle" fontSize={7} fontWeight={700} fill="#2563eb" fontFamily="sans-serif">- y = 2ˣ</text>
      <text x={51} y={29} textAnchor="middle" fontSize={7} fontWeight={700} fill="#ef4444" fontFamily="sans-serif">- y = 3ˣ (steeper)</text>
      <text x={51} y={40} textAnchor="middle" fontSize={7} fontWeight={700} fill="#059669" fontFamily="sans-serif">- y=(0.5)ˣ decay</text>
      <text x={51} y={51} textAnchor="middle" fontSize={6} fill="#374151" fontFamily="sans-serif">All share (0,1) and y=0</text>
    </svg>
  ),
  10: (
    <svg width="100%" viewBox="0 0 280 200" style={{display:'block',borderRadius:8}}>
      <rect width="280" height="200" fill="#fffbeb"/>
      <text x={140} y={16} textAnchor="middle" fontSize={10} fontWeight={700} fill="#b45309" fontFamily="sans-serif">Linear vs. Exponential Growth</text>
      <rect x={8} y={24} width={264} height={22} rx={5} fill="#dbeafe"/>
      <text x={140} y={39} textAnchor="middle" fontSize={9} fontWeight={700} fill="#1d4ed8" fontFamily="monospace">Linear: +5 each step  |  Exponential: ×2 each step</text>
      <rect x={8} y={52} width={264} height={70} rx={6} fill="white" stroke="#e5e7eb" strokeWidth={1}/>
      <text x={50} y={66} textAnchor="middle" fontSize={8} fontWeight={700} fill="#374151" fontFamily="sans-serif">x</text>
      <text x={120} y={66} textAnchor="middle" fontSize={8} fontWeight={700} fill="#1d4ed8" fontFamily="sans-serif">Linear (y=5x+5)</text>
      <text x={220} y={66} textAnchor="middle" fontSize={8} fontWeight={700} fill="#7c3aed" fontFamily="sans-serif">Exp (y=5·2ˣ)</text>
      {[['0','5','5'],['1','10','10'],['2','15','20'],['3','20','40'],['4','25','80']].map(([x,l,e],i)=>(
        <g key={i}>
          <text x={50} y={80+i*10} textAnchor="middle" fontSize={8} fill="#374151" fontFamily="monospace">{x}</text>
          <text x={120} y={80+i*10} textAnchor="middle" fontSize={8} fill="#1d4ed8" fontFamily="monospace">{l}</text>
          <text x={220} y={80+i*10} textAnchor="middle" fontSize={8} fill="#7c3aed" fontFamily="monospace">{e}</text>
        </g>
      ))}
      <rect x={8} y={128} width={264} height={24} rx={5} fill="#fee2e2"/>
      <text x={140} y={143} textAnchor="middle" fontSize={8} fontWeight={700} fill="#b91c1c" fontFamily="sans-serif">Constant DIFFERENCE → Linear  |  Constant RATIO → Exponential</text>
      <rect x={8} y={158} width={124} height={34} rx={5} fill="#dbeafe"/>
      <text x={70} y={172} textAnchor="middle" fontSize={8} fontWeight={700} fill="#1d4ed8" fontFamily="sans-serif">By a fixed AMOUNT?</text>
      <text x={70} y={185} textAnchor="middle" fontSize={8} fill="#1d4ed8" fontFamily="sans-serif">→ Linear</text>
      <rect x={148} y={158} width={124} height={34} rx={5} fill="#ede9fe"/>
      <text x={210} y={172} textAnchor="middle" fontSize={8} fontWeight={700} fill="#7c3aed" fontFamily="sans-serif">By a fixed PERCENT?</text>
      <text x={210} y={185} textAnchor="middle" fontSize={8} fill="#7c3aed" fontFamily="sans-serif">→ Exponential</text>
    </svg>
  ),
};

const CONFETTI_COLORS = ['#2563eb','#f59e0b','#10b981','#7c3aed','#ef4444','#06b6d4'];

// ─── COMPONENT ────────────────────────────────────────────────────────────────
export default function ExponentsPage() {
  const { state, dispatch } = useAppContext();
  const hearts    = state.profile.hearts;
  const tokens    = state.profile.tokens;
  const maxHearts = state.profile.maxHearts ?? 5;

  const [activeLesson, setActiveLesson]             = useState(1);
  const [xp, setXp]                                 = useState(0);
  const [activeExample, setActiveExample]           = useState(0);
  const [equationStep, setEquationStep]             = useState(0);
  const [practiceIdx, setPracticeIdx]               = useState(0);
  const [selectedAnswer, setSelectedAnswer]         = useState(null);
  const [practiceCorrect, setPracticeCorrect]       = useState(0);
  const [xpPops, setXpPops]                         = useState([]);
  const [answerStreak, setAnswerStreak]             = useState(0);
  const [completedLessons, setCompletedLessons]     = useState(new Set());
  const [completedSections, setCompletedSections]   = useState(new Set([0]));
  const [exampleComplete, setExampleComplete]       = useState([false,false,false]);
  const [practiceDone, setPracticeDone]             = useState(false);
  const [lessonQuizStarted, setLessonQuizStarted]   = useState(false);
  const [lessonQuizIdx, setLessonQuizIdx]           = useState(0);
  const [lessonQuizSelected, setLessonQuizSelected] = useState(null);
  const [lessonQuizScore, setLessonQuizScore]       = useState(0);
  const [lessonQuizDone, setLessonQuizDone]         = useState(false);
  const [heartShopOpen, setHeartShopOpen]           = useState(false);
  const [selectedHeartQty]                          = useState(1);
  const [showConfetti, setShowConfetti]             = useState(false);
  const [quizModalOpen, setQuizModalOpen]           = useState(false);
  const scrollRef = useRef(null);

  const currentPracticeSet = LESSON_PRACTICE[activeLesson] || LESSON_PRACTICE[1];
  const currentExamples    = LESSON_EXAMPLES[activeLesson]  || LESSON_EXAMPLES[1];
  const lessonInfo         = LESSON_CONTENT[activeLesson]   || LESSON_CONTENT[1];
  const currentLesson      = LESSONS_LIST.find(l => l.id === activeLesson) || LESSONS_LIST[0];
  const currentLessonQuiz  = activeLesson === 11 ? QUIZ_QUESTIONS : (LESSON_QUIZZES[activeLesson] || []);

  function addXP(amount) {
    setXp(prev => prev + amount);
    const id = Date.now() + Math.random();
    setXpPops(prev => [...prev, { id, amount }]);
    setTimeout(() => setXpPops(prev => prev.filter(p => p.id !== id)), 2000);
  }
  function loseHeart() { dispatch({ type: ACTIONS.ADJUST_HEARTS, payload: { amount: -1 } }); }
  function openHeartShop() { setHeartShopOpen(true); }
  function buyHearts() {
    const heartsToAdd = Math.min(selectedHeartQty, maxHearts - hearts);
    const cost = heartsToAdd * HEART_TOKEN_COST;
    if (heartsToAdd <= 0 || tokens < cost) return;
    dispatch({ type: ACTIONS.ADJUST_HEARTS, payload: { amount: heartsToAdd } });
    dispatch({ type: ACTIONS.ADJUST_TOKENS,  payload: { amount: -cost } });
    setHeartShopOpen(false);
  }
  function selectLesson(id) {
    if (hearts === 0 && id !== activeLesson) return;
    setActiveLesson(id);
    setPracticeIdx(0); setSelectedAnswer(null); setActiveExample(0);
    setEquationStep(0); setPracticeDone(false);
    setExampleComplete([false,false,false]);
    setLessonQuizStarted(false); setLessonQuizIdx(0);
    setLessonQuizSelected(null); setLessonQuizScore(0);
    setLessonQuizDone(false); setQuizModalOpen(false);
    if (scrollRef.current) scrollRef.current.scrollTop = 0;
  }
  function advanceStep() {
    const ex = currentExamples[activeExample];
    if (equationStep < ex.steps.length - 1) { setEquationStep(s => s + 1); }
    else if (!exampleComplete[activeExample]) {
      const u = [...exampleComplete]; u[activeExample] = true;
      setExampleComplete(u); addXP(25);
      setCompletedSections(prev => new Set([...prev, activeExample + 10]));
    }
  }
  function handlePracticeAnswer(idx) {
    if (selectedAnswer !== null || hearts === 0) return;
    setSelectedAnswer(idx);
    const q = currentPracticeSet[practiceIdx];
    if (idx === q.answer) { addXP(10 + answerStreak * 2); setPracticeCorrect(c => c + 1); setAnswerStreak(s => s + 1); }
    else { setAnswerStreak(0); }
  }
  function nextPractice() {
    if (practiceIdx < currentPracticeSet.length - 1) { setPracticeIdx(p => p + 1); setSelectedAnswer(null); }
    else { setPracticeDone(true); setCompletedSections(prev => new Set([...prev, 1, 2])); addXP(50); }
  }
  function handleLessonQuizAnswer(idx) {
    if (lessonQuizSelected !== null || hearts === 0) return;
    setLessonQuizSelected(idx);
    const q = currentLessonQuiz[lessonQuizIdx];
    const tk = `EX::lesson-${activeLesson}::q${lessonQuizIdx}::reward`;
    const hk = `EX::lesson-${activeLesson}::q${lessonQuizIdx}::penalty`;
    if (idx === q.answer) {
      addXP(q.xp || 20); setLessonQuizScore(s => s + 1);
      dispatch({ type: ACTIONS.CLAIM_SEQUENTIAL_REWARD, payload: { key: tk, tokens: 5 } });
    } else if (!state.profile.rewardClaims?.[hk]) {
      loseHeart(); dispatch({ type: ACTIONS.CLAIM_SEQUENTIAL_REWARD, payload: { key: hk } });
    }
  }
  function nextLessonQuizQuestion() {
    if (lessonQuizIdx < currentLessonQuiz.length - 1) { setLessonQuizIdx(q => q + 1); setLessonQuizSelected(null); }
    else {
      const final = lessonQuizScore + (lessonQuizSelected === currentLessonQuiz[lessonQuizIdx]?.answer ? 1 : 0);
      const passed = final >= (activeLesson === 11 ? 15 : 3);
      setLessonQuizDone(true); setQuizModalOpen(false);
      if (passed) { setCompletedLessons(prev => new Set([...prev, activeLesson])); setShowConfetti(true); setTimeout(() => setShowConfetti(false), 4000); }
    }
  }

  const diffColor = d => d==='Easy'?'#16a34a':d==='Medium'?'#d97706':'#dc2626';
  const diffBg    = d => d==='Easy'?'#dcfce7':d==='Medium'?'#fef3c7':'#fee2e2';
  const exColor   = d => d==='Basic'?'#059669':d==='Intermediate'?'#2563eb':'#7c3aed';
  const exBg      = d => d==='Basic'?'#d1fae5':d==='Intermediate'?'#dbeafe':'#ede9fe';

  function ansBtn(idx, correct, sel) {
    const b = { width:'100%', padding:'14px 18px', borderRadius:12, border:'2px solid #e5e7eb', background:'#fff', cursor:sel===null?'pointer':'default', fontFamily:'Plus Jakarta Sans, sans-serif', fontSize:'0.95rem', fontWeight:600, color:'#1e293b', textAlign:'left', transition:'all 0.2s' };
    if (sel===null) return b;
    if (idx===correct) return {...b, background:'#dcfce7', borderColor:'#16a34a', color:'#14532d'};
    if (idx===sel&&idx!==correct) return {...b, background:'#fee2e2', borderColor:'#dc2626', color:'#7f1d1d'};
    return {...b, opacity:0.5};
  }

  const dots = Array.from({length:20},(_,i)=>({id:i,color:CONFETTI_COLORS[i%6],top:`${10+Math.random()*70}%`,left:`${5+Math.random()*90}%`,size:8+Math.round(Math.random()*6),delay:`${(Math.random()*2).toFixed(2)}s`}));
  const quizPassThreshold = activeLesson === 11 ? 15 : 3;
  const quizDonePassed    = lessonQuizScore >= quizPassThreshold;
  const currentPractice   = currentPracticeSet[practiceIdx];
  const currentExample    = currentExamples[activeExample];
  const currentQuizQ      = currentLessonQuiz[lessonQuizIdx];

  return (
    <div style={{fontFamily:'Plus Jakarta Sans, sans-serif', background:'#f1f5f9', minHeight:'100vh'}}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');
        @keyframes fadeSlideUp{from{opacity:0;transform:translateY(24px)}to{opacity:1;transform:translateY(0)}}
        @keyframes xpBurst{0%{opacity:1;transform:translateY(0) scale(1)}100%{opacity:0;transform:translateY(-60px) scale(1.4)}}
        @keyframes stepReveal{from{opacity:0;transform:translateX(-16px)}to{opacity:1;transform:translateX(0)}}
        @keyframes celebPop{0%{opacity:1;transform:translateY(0) scale(1)}100%{opacity:0;transform:translateY(-80px) scale(0.5)}}
        @keyframes scaleIn{from{opacity:0;transform:scale(0.8)}to{opacity:1;transform:scale(1)}}
        .ex-row:not([data-active="true"]):hover{background:#eff6ff!important}
        .ex-ans:hover{transform:scale(1.01);box-shadow:0 2px 8px rgba(37,99,235,.12)}
        .ex-step:hover{background:#1d4ed8!important}
        .ex-tab:hover{background:rgba(37,99,235,.08)!important}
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
          {[['🔥',state.profile.streak??0,'day streak','#e5e7eb'],['⚡',xp,'XP','#e5e7eb'],['🪙',tokens,'tokens','#f59e0b']].map(([icon,val,label,border])=>(
            <div key={label} style={{display:'flex',alignItems:'center',gap:5,border:`1.5px solid ${border}`,borderRadius:999,padding:'4px 11px',fontSize:'0.78rem',fontWeight:600,color:'#374151',background:'#fff',whiteSpace:'nowrap'}}>
              <span style={{fontSize:'0.9rem'}}>{icon}</span><span style={{fontWeight:700}}>{val}</span><span style={{color:'#94a3b8',fontWeight:500}}>{label}</span>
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
            <button onClick={openHeartShop} style={{background:hearts===0?'#dc2626':'#2563eb',borderRadius:12,padding:'11px 14px',display:'flex',alignItems:'center',gap:5,border:'none',cursor:'pointer',width:'100%'}}>
              <span style={{color:'#fff',fontWeight:700,fontSize:'0.85rem',marginRight:2}}>Hearts:</span>
              {Array.from({length:maxHearts},(_,i)=><span key={i} style={{fontSize:'0.88rem',opacity:i<hearts?1:0.25}}>❤️</span>)}
            </button>
            <div style={{fontWeight:700,fontSize:'0.95rem',color:'#1e293b',paddingTop:2}}>Topics</div>
            <div style={{display:'flex',flexDirection:'column',gap:5}}>
              {LESSONS_LIST.map((lesson,i)=>{
                const done=completedLessons.has(lesson.id), cur=activeLesson===lesson.id, locked=hearts===0&&!cur;
                return (
                  <div key={lesson.id} className={locked?'':'ex-row'} onClick={()=>selectLesson(lesson.id)} data-active={cur?'true':undefined}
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
            <div style={{fontSize:'0.82rem',color:'#94a3b8',marginBottom:18}}>Algebra 1 → Exponents &amp; Exponential Functions → {currentLesson.title}</div>
            <div style={{display:'flex',alignItems:'center',gap:12,marginBottom:32}}>
              <span style={{fontSize:'2rem'}}>🚀</span>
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
                    <button key={ex.title} className="ex-tab" onClick={()=>{setActiveExample(idx);setEquationStep(0);}}
                      style={{borderRadius:999,padding:'9px 16px',fontWeight:700,cursor:'pointer',fontSize:'0.88rem',border:idx===activeExample?`2px solid ${exColor(ex.difficulty)}`:'1.5px solid #e5e7eb',background:idx===activeExample?exBg(ex.difficulty):'#f8fafc',color:idx===activeExample?exColor(ex.difficulty):'#475569',transition:'all 0.15s'}}>
                      {exampleComplete[idx]?'✓ ':''}{ex.title}
                    </button>
                  ))}
                </div>
                {currentExample&&(
                  <div style={{display:'grid',gridTemplateColumns:'260px 1fr',gap:20}}>
                    <div style={{borderRadius:16,background:exBg(currentExample.difficulty),border:`1px solid ${exColor(currentExample.difficulty)}33`,padding:22}}>
                      <div style={{color:exColor(currentExample.difficulty),fontSize:'0.76rem',fontWeight:800,letterSpacing:'.08em',textTransform:'uppercase',marginBottom:8}}>Example Focus</div>
                      <div style={{color:'#0f172a',fontWeight:800,fontSize:'1.05rem',marginBottom:12}}>{currentExample.title}</div>
                      <div style={{display:'inline-block',background:'#fff',border:`1px solid ${exColor(currentExample.difficulty)}40`,borderRadius:8,padding:'5px 12px',fontSize:'0.78rem',fontWeight:700,color:exColor(currentExample.difficulty),marginBottom:12}}>{currentExample.difficulty}</div>
                      <div style={{marginTop:8,fontSize:'0.8rem',color:'#64748b'}}>Step {equationStep+1} of {currentExample.steps.length}</div>
                      <div style={{marginTop:6,height:4,background:'#e5e7eb',borderRadius:999,overflow:'hidden'}}>
                        <div style={{height:'100%',background:exColor(currentExample.difficulty),width:`${((equationStep+1)/currentExample.steps.length)*100}%`,transition:'width 0.3s'}}/>
                      </div>
                    </div>
                    <div style={{display:'flex',flexDirection:'column'}}>
                      {currentExample.steps.slice(0,equationStep+1).map((step,si)=>(
                        <div key={si} style={{border:'1px solid #e5e7eb',borderRadius:14,padding:'16px 18px',background:'#fff',marginBottom:12,animation:'stepReveal 0.3s ease both'}}>
                          <div style={{display:'flex',alignItems:'center',gap:10,marginBottom:10}}>
                            <div style={{width:26,height:26,borderRadius:999,background:'#eff6ff',color:'#2563eb',display:'grid',placeItems:'center',fontWeight:800,fontSize:'0.8rem',flexShrink:0}}>{si+1}</div>
                            <div style={{fontWeight:800,color:'#1f2937'}}>{step.label}</div>
                          </div>
                          <div style={{color:'#374151',lineHeight:1.8,fontSize:'0.94rem',whiteSpace:'pre-wrap'}}>{step.content}</div>
                        </div>
                      ))}
                      {equationStep<currentExample.steps.length-1?(
                        <button className="ex-step" onClick={advanceStep} style={{alignSelf:'flex-start',background:'#2563eb',color:'#fff',border:'none',borderRadius:12,padding:'11px 22px',fontFamily:'Plus Jakarta Sans, sans-serif',fontSize:'0.88rem',fontWeight:700,cursor:'pointer',transition:'background 0.15s'}}>Next Step →</button>
                      ):(
                        <div style={{display:'flex',alignItems:'center',gap:10}}>
                          <div style={{background:'#dcfce7',border:'1px solid #86efac',borderRadius:12,padding:'10px 18px',fontWeight:700,color:'#166534',fontSize:'0.88rem'}}>✓ Example complete! +25 XP</div>
                          {activeExample<currentExamples.length-1&&(
                            <button onClick={()=>{setActiveExample(activeExample+1);setEquationStep(0);}} style={{background:'#f8fafc',border:'1px solid #e5e7eb',borderRadius:12,padding:'10px 16px',fontWeight:700,color:'#475569',cursor:'pointer',fontSize:'0.88rem'}}>Next Example →</button>
                          )}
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
                ):currentPractice?(
                  <>
                    <div style={{display:'flex',alignItems:'center',justifyContent:'space-between',gap:12,marginBottom:16,flexWrap:'wrap'}}>
                      <div style={{color:'#64748b',fontWeight:600,fontSize:'0.9rem'}}>Question {practiceIdx+1} of {currentPracticeSet.length}</div>
                      <div style={{background:diffBg(currentPractice.difficulty),color:diffColor(currentPractice.difficulty),borderRadius:999,padding:'5px 12px',fontSize:'0.78rem',fontWeight:800}}>{currentPractice.difficulty}</div>
                    </div>
                    <div style={{background:'#f8fafc',border:'1px solid #e5e7eb',borderRadius:14,padding:'18px 20px',fontWeight:800,fontSize:'1.02rem',color:'#0f172a',marginBottom:14}}>{currentPractice.question}</div>
                    <div style={{display:'grid',gap:10}}>
                      {currentPractice.choices.map((opt,idx)=>(
                        <button key={opt} className="ex-ans" onClick={()=>handlePracticeAnswer(idx)} style={ansBtn(idx,currentPractice.answer,selectedAnswer)}>{opt}</button>
                      ))}
                    </div>
                    {selectedAnswer!==null&&(
                      <div style={{marginTop:16,borderRadius:14,padding:'16px 18px',background:selectedAnswer===currentPractice.answer?'#f0fdf4':'#fef2f2',border:`1px solid ${selectedAnswer===currentPractice.answer?'#86efac':'#fca5a5'}`,animation:'fadeSlideUp 0.3s ease'}}>
                        <div style={{fontWeight:800,color:selectedAnswer===currentPractice.answer?'#166534':'#b91c1c',marginBottom:6}}>{selectedAnswer===currentPractice.answer?'✅ Correct!':'❌ Review the reasoning'}</div>
                        <div style={{color:'#334155',lineHeight:1.7,fontSize:'0.94rem'}}>{currentPractice.explanation}</div>
                        <button onClick={nextPractice} style={{marginTop:14,background:'#2563eb',color:'#fff',border:'none',borderRadius:12,padding:'11px 18px',fontFamily:'Plus Jakarta Sans, sans-serif',fontWeight:800,cursor:'pointer',fontSize:'0.88rem'}}>
                          {practiceIdx<currentPracticeSet.length-1?'Next Practice →':'Finish Practice'}
                        </button>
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
                  <div style={{fontSize:'3rem',marginBottom:12}}>{quizDonePassed?'🏆':'📚'}</div>
                  <div style={{background:quizDonePassed?'#ede9fe':'#fee2e2',color:quizDonePassed?'#7c3aed':'#b91c1c',borderRadius:999,display:'inline-block',padding:'4px 14px',fontSize:'0.8rem',fontWeight:700,marginBottom:14}}>{activeLesson===11?'🏆 Final Quiz':'🗒️ Lesson Quiz'}</div>
                  <div style={{fontSize:'1.5rem',fontWeight:800,color:'#0f172a',marginBottom:8}}>{quizDonePassed?'Quiz Passed!':'Keep Practicing!'}</div>
                  <div style={{color:'#64748b',fontSize:'0.95rem',marginBottom:6}}>You scored <strong style={{color:'#0f172a'}}>{lessonQuizScore}</strong> out of <strong style={{color:'#0f172a'}}>{currentLessonQuiz.length}</strong></div>
                  <div style={{color:'#64748b',fontSize:'0.88rem',marginBottom:24}}>{quizDonePassed?'Great work - lesson unlocked! ✓':`Score ${quizPassThreshold} or higher to earn your lesson checkmark ✓`}</div>
                  <button onClick={()=>{setLessonQuizStarted(false);setLessonQuizIdx(0);setLessonQuizSelected(null);setLessonQuizScore(0);setLessonQuizDone(false);}} style={{background:'linear-gradient(135deg,#2563eb,#1d4ed8)',color:'#fff',border:'none',borderRadius:999,padding:'14px 32px',fontFamily:'Plus Jakarta Sans, sans-serif',fontWeight:800,cursor:'pointer',fontSize:'0.95rem',boxShadow:'0 4px 16px rgba(37,99,235,0.35)'}}>Retry Quiz →</button>
                </div>
              ):(
                <>
                  <div style={{fontSize:'3.2rem',marginBottom:14}}>{activeLesson===11?'🏆':'📝'}</div>
                  <div style={{background:'#ede9fe',color:'#7c3aed',borderRadius:999,display:'inline-block',padding:'4px 14px',fontSize:'0.8rem',fontWeight:700,marginBottom:16}}>{activeLesson===11?'🏆 Final Challenge Quiz':'🗒️ Lesson Quiz'}</div>
                  <div style={{fontSize:'1.55rem',fontWeight:800,color:'#0f172a',marginBottom:10}}>{activeLesson===11?'Exponents & Exponential Functions Final Quiz':`${currentLesson.title} Quiz`}</div>
                  <div style={{color:'#64748b',fontSize:'0.93rem',marginBottom:6}}>{activeLesson===11?'20 questions covering all Exponents & Exponential Functions topics':`${currentLessonQuiz.length} questions on ${currentLesson.title}`}</div>
                  <div style={{color:'#64748b',fontSize:'0.88rem',marginBottom:28}}>Score {quizPassThreshold}/{currentLessonQuiz.length} or higher to earn your lesson checkmark ✓</div>
                  <button onClick={()=>{setLessonQuizStarted(true);setQuizModalOpen(true);}} style={{background:'linear-gradient(135deg,#2563eb,#1d4ed8)',color:'#fff',border:'none',borderRadius:999,padding:'15px 36px',fontFamily:'Plus Jakarta Sans, sans-serif',fontWeight:800,cursor:'pointer',fontSize:'1rem',boxShadow:'0 4px 20px rgba(37,99,235,0.4)'}}>Start Quiz →</button>
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* QUIZ MODAL */}
      {quizModalOpen&&currentQuizQ&&(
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
              <div style={{textAlign:'center',color:'#fff',fontWeight:800,fontSize:'1.28rem',lineHeight:1.5,marginBottom:34}}>{currentQuizQ.question}</div>
              <div style={{display:'flex',flexDirection:'column',gap:12}}>
                {currentQuizQ.choices.map((opt,idx)=>{
                  const letters=['A','B','C','D'];
                  let bg='#fff',bc='transparent',tc='#1e293b',lb='#f1f5f9',lc='#475569';
                  if(lessonQuizSelected!==null){
                    if(idx===currentQuizQ.answer){bg='#dcfce7';bc='#16a34a';tc='#14532d';lb='#16a34a';lc='#fff';}
                    else if(idx===lessonQuizSelected){bg='#fee2e2';bc='#dc2626';tc='#7f1d1d';lb='#dc2626';lc='#fff';}
                    else{bg='rgba(255,255,255,0.55)';tc='#475569';}
                  }
                  return (
                    <button key={idx} onClick={()=>handleLessonQuizAnswer(idx)} disabled={lessonQuizSelected!==null}
                      style={{display:'flex',alignItems:'center',gap:14,background:bg,border:`2px solid ${bc}`,borderRadius:14,padding:'16px 20px',cursor:lessonQuizSelected!==null?'default':'pointer',textAlign:'left',transition:'all 0.2s',width:'100%',fontFamily:'Plus Jakarta Sans, sans-serif'}}>
                      <div style={{width:32,height:32,borderRadius:'50%',background:lb,color:lc,display:'flex',alignItems:'center',justifyContent:'center',fontWeight:800,fontSize:'0.85rem',flexShrink:0}}>{letters[idx]}</div>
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
            {hearts>=maxHearts?(
              <div style={{background:'#f0fdf4',border:'1px solid #bbf7d0',borderRadius:14,padding:'12px 16px',color:'#166534',textAlign:'center',fontWeight:700,fontSize:14,marginBottom:16}}>Your hearts are already full.</div>
            ):tokens<HEART_TOKEN_COST?(
              <div style={{background:'#fef2f2',border:'1px solid #fecaca',borderRadius:14,padding:'12px 16px',color:'#991b1b',textAlign:'center',fontWeight:600,fontSize:14,marginBottom:16}}>Not enough tokens to buy hearts.</div>
            ):<div style={{marginBottom:16}}/>}
            <div style={{display:'flex',gap:10}}>
              <button onClick={()=>setHeartShopOpen(false)} style={{flex:1,padding:'13px 0',background:'#f3f4f6',border:'1px solid #e5e7eb',borderRadius:12,fontWeight:700,color:'#374151',cursor:'pointer',fontFamily:'Plus Jakarta Sans, sans-serif',fontSize:14}}>Cancel</button>
              <button onClick={buyHearts} disabled={hearts>=maxHearts||tokens<HEART_TOKEN_COST} style={{flex:1.5,padding:'13px 0',background:hearts>=maxHearts||tokens<HEART_TOKEN_COST?'#d1d5db':'#2563eb',border:'none',borderRadius:12,fontWeight:800,color:hearts>=maxHearts||tokens<HEART_TOKEN_COST?'#9ca3af':'#fff',cursor:hearts>=maxHearts||tokens<HEART_TOKEN_COST?'not-allowed':'pointer',fontFamily:'Plus Jakarta Sans, sans-serif',fontSize:13}}>Buy 1 Heart ({HEART_TOKEN_COST} tokens)</button>
            </div>
          </div>
        </div>
      )}

      {/* XP POPS */}
      {xpPops.map(p=><div key={p.id} style={{position:'fixed',top:'20%',right:32,zIndex:999,background:'#fef9c3',border:'2px solid #fde047',borderRadius:999,padding:'8px 16px',fontWeight:800,color:'#854d0e',fontSize:'1rem',pointerEvents:'none',animation:'xpBurst 2s ease forwards'}}>+{p.amount} XP ⚡</div>)}

      {/* CONFETTI */}
      {showConfetti&&dots.map(d=><div key={d.id} style={{position:'fixed',top:d.top,left:d.left,width:d.size,height:d.size,borderRadius:'50%',background:d.color,zIndex:998,pointerEvents:'none',animation:`celebPop 1.5s ${d.delay} ease forwards`}}/>)}
    </div>
  );
}
