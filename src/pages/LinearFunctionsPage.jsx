import { useState, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext.jsx';
import { ACTIONS } from '../context/appReducer.js';
import { HEART_TOKEN_COST } from '../data/constants.js';
import { LESSONS_LIST, LESSON_EXAMPLES, LESSON_PRACTICE, LESSON_QUIZZES, QUIZ_QUESTIONS } from '../data/linearFunctionsData.js';

// ─── LESSON CONCEPT DATA ──────────────────────────────────────────────────────

const LESSON_CONTENT = {
  1: {
    badge: 'Core Concept', badgeBg: '#dbeafe', badgeColor: '#1d4ed8',
    intro: 'A function is a rule that assigns exactly one output to every input. The moment one input produces two different outputs, you no longer have a function.',
    paragraphs: [
      'A relation is simply a set of ordered pairs. A function is a special relation where every input (x-value) is paired with exactly one output (y-value). Think of a function like a machine: you feed in one value and exactly one value comes out - never two.',
      'Function notation uses f(x) to name the output. So f(3) = 7 means "when the input is 3, the output is 7." This notation lets you evaluate, compare, and build on functions cleanly. Always substitute carefully and apply the operation to the entire input.',
      'A linear function is a special type of function whose graph is always a perfectly straight line. The rule takes the form f(x) = mx + b. Linear functions change at a constant rate - for every equal step in x, y always changes by the same amount. This constant change is what makes the line straight.',
    ],
    greenTitle: '✅ These ARE functions:',
    greenItems: ['f: {(1,2),(2,4),(3,6)} - each x unique', 'f(x) = 3x − 1 - one rule, one output', '{(0,5),(1,5),(2,5)} - outputs can repeat!', 'y = 7 - constant function, still works'],
    redTitle: '❌ These are NOT functions:',
    redItems: ['{(1,2),(1,5),(3,6)} - x=1 gives 2 AND 5', 'x = 4 - vertical line, fails vertical line test', '{(2,3),(2,7)} - same input, different outputs', 'A mapping where one arrow splits into two'],
    visualIcon: '🤖',
    visualTitle: 'The function machine rule',
    visualEquation: 'Input 3  →  f(x) = 2x+1  →  Output 7',
    visualBody: 'One value enters the machine. Exactly one value exits. If the machine could output two different things for the same input, it breaks the function rule.',
    insightTitle: 'Critical distinction',
    insightBody: 'It is okay for two different inputs to produce the same output - that is still a function. What is NOT allowed is one input giving two different outputs. The input side must be unique.',
  },
  2: {
    badge: 'Domain & Range', badgeBg: '#ede9fe', badgeColor: '#7c3aed',
    intro: 'Domain is every possible input value. Range is every output value the function actually produces. These two sets define the complete behavior of any function.',
    paragraphs: [
      'The domain of a function is the complete set of all valid input (x) values. In pure mathematics, the domain is all real numbers unless something prevents it - like division by zero or a square root of a negative number. In real-world problems, the domain is restricted by the context: you cannot have a negative number of students, for example.',
      'The range of a function is the complete set of all output (y) values that the function actually produces for the given domain. For a linear function f(x) = mx + b with an unrestricted domain, the range is also all real numbers (the line goes infinitely in both directions). But a restricted domain means a restricted range.',
      'Interval notation is a compact way to write domain and range. Square brackets [ ] mean the endpoint is included (≤), and parentheses ( ) mean it is excluded (<). So [−3, 5] means −3 ≤ x ≤ 5. Real-world functions almost always have restricted domains - think about what values make sense in context before declaring the domain.',
    ],
    greenTitle: '✅ Domain & Range rules:',
    greenItems: ['Domain = all x-values (inputs)', 'Range = all y-values (outputs)', '[a, b] means a ≤ x ≤ b (closed/included)', '(a, b) means a < x < b (open/excluded)'],
    redTitle: '⚠️ Common confusions:',
    redItems: ['Swapping domain and range', 'Forgetting real-world restrictions (negative values)', 'Using braces {} for continuous intervals instead of [ ]', 'Thinking range must be as large as domain'],
    visualIcon: '🗺️',
    visualTitle: 'Domain → function → Range',
    visualEquation: 'Domain {1,2,3} → f(x)=2x → Range {2,4,6}',
    visualBody: 'The domain feeds into the function. The range is what comes out. Restrict the domain and the range automatically restricts too.',
    insightTitle: 'Real-world insight',
    insightBody: 'Always ask: "What values make sense here?" Time cannot be negative. The number of people must be a whole number. These restrictions give you the domain, and from it, the range.',
  },
  3: {
    badge: 'Table Skills', badgeBg: '#d1fae5', badgeColor: '#065f46',
    intro: 'Input-output tables are the bridge between an equation and its graph. Every row is an ordered pair, and the pattern in the rows reveals the rule.',
    paragraphs: [
      'To build a table from an equation, choose a set of x-values (usually evenly spaced like −2, −1, 0, 1, 2), substitute each one into the equation, and record the resulting y-value. This gives you ordered pairs you can plot, check, and analyze. Always include x = 0 when possible - it gives you the y-intercept directly.',
      'To find the equation from a table, compute the rate of change (Δy ÷ Δx) between consecutive rows. If the rate is constant, the table is linear. Once you have the slope, use any row as a point and substitute into y = mx + b to find b. The row where x = 0 gives b immediately without extra algebra.',
      'Tables also let you verify equations. Take any row from the table, substitute the x-value into your equation, and check whether you get the correct y-value. If even one row fails, your equation is wrong. Always verify with at least two different rows - especially the first and last.',
    ],
    greenTitle: '✅ What to look for in a linear table:',
    greenItems: ['Constant rate of change (Δy/Δx stays fixed)', 'Row with x=0 → that y is your b value', 'Every row satisfies the same equation', 'Negative slope: y decreases as x increases'],
    redTitle: '⚠️ Common table mistakes:',
    redItems: ['Treating non-constant Δy as linear', 'Forgetting that Δx might not be 1', 'Reading b from the wrong column', 'Not verifying the equation with a second point'],
    visualIcon: '📋',
    visualTitle: 'Identify slope from a table',
    visualEquation: 'x: 0,1,2,3  |  y: −2,1,4,7  →  m = 3',
    visualBody: 'y increases by 3 for every 1 increase in x. Since x=0 gives y=−2, the equation is y = 3x − 2.',
    insightTitle: 'Golden shortcut',
    insightBody: 'When x = 0 is in the table, read b directly - no algebra needed. When x = 0 is not in the table, divide any Δy by the corresponding Δx to get slope, then back-calculate.',
  },
  4: {
    badge: 'Graphing Basics', badgeBg: '#fef3c7', badgeColor: '#b45309',
    intro: 'Every ordered pair is a location on the coordinate plane. When all the ordered pairs of a linear function line up, they form a perfectly straight line.',
    paragraphs: [
      'The coordinate plane has two axes: the horizontal x-axis and the vertical y-axis. They divide the plane into four quadrants. Quadrant I has (+, +), Quadrant II has (−, +), Quadrant III has (−, −), and Quadrant IV has (+, −). Every point (x, y) can be located by moving x units horizontally and y units vertically from the origin (0, 0).',
      'To graph a linear equation, find at least two points - the x-intercept and y-intercept are the most convenient. The y-intercept is found by setting x = 0 and solving for y. The x-intercept is found by setting y = 0 and solving for x. Plot both intercepts, then draw a straight line through them extending in both directions.',
      'The vertical line test determines whether a graph represents a function. Imagine scanning a vertical ruler across the graph from left to right. If the ruler ever crosses the graph at more than one point simultaneously, the graph fails - it is not a function. A straight non-vertical line always passes the test and is always a function.',
    ],
    greenTitle: '✅ Graph mastery checklist:',
    greenItems: ['Y-intercept: set x=0, solve for y → (0, b)', 'X-intercept: set y=0, solve for x → (a, 0)', 'Two points are enough to draw any line', 'Straight non-vertical line = always a function'],
    redTitle: '⚠️ Do not make these errors:',
    redItems: ['Plotting (y, x) instead of (x, y)', 'Forgetting to extend the line with arrows', 'Confusing x-intercept with y-intercept', 'Assuming a vertical line is a function'],
    visualIcon: '📉',
    visualTitle: 'Intercept method',
    visualEquation: '3x + 2y = 12  →  (4,0) and (0,6)',
    visualBody: 'Set y=0: x=4. Set x=0: y=6. Plot both intercepts and connect with a straight line.',
    insightTitle: 'Why intercepts are powerful',
    insightBody: 'The intercept method gives you two exact points instantly from any linear equation. Plot them, draw the line, and you are done - no need to rearrange into slope-intercept form first.',
  },
  5: {
    badge: 'Rate of Change', badgeBg: '#fee2e2', badgeColor: '#b91c1c',
    intro: 'Rate of change is the fundamental measurement of how quickly an output changes relative to its input. For linear functions, this rate is always constant - and that constant is the slope.',
    paragraphs: [
      'Rate of change is computed as change in output divided by change in input: Δy ÷ Δx. From a table, pick any two rows, subtract y-values and divide by the difference in x-values. From a graph, pick two lattice points (intersections of grid lines), compute (y₂−y₁)/(x₂−x₁). The result is the same slope you would get from the equation.',
      'The constancy of the rate of change is what defines a linear function. If you compute Δy/Δx for three different pairs of points on a line and get the same number each time, the function is linear. If the ratio changes at all, the function is nonlinear (quadratic, exponential, etc.). This is a quick test you can apply to any table of values.',
      'Rate of change always carries units, and the units tell you the real-world meaning. If x = hours and y = dollars earned, then rate of change = dollars per hour - that is a wage. If x = seconds and y = meters, rate of change = meters per second - that is speed. The sign tells you direction: positive means increasing, negative means decreasing.',
    ],
    greenTitle: '✅ Calculating rate of change:',
    greenItems: ['Formula: Δy/Δx = (y₂−y₁)/(x₂−x₁)', 'Positive rate: output grows with input', 'Negative rate: output shrinks with input', 'Same rate from any two points (linear only)'],
    redTitle: '⚠️ Watch these traps:',
    redItems: ['Flipping numerator and denominator (Δx/Δy)', 'Ignoring the sign of the result', 'Using non-corresponding x and y values', 'Dropping units from your final answer'],
    visualIcon: '📊',
    visualTitle: 'Computing rate of change',
    visualEquation: '(2, 5) and (6, 17)  →  (17−5)/(6−2)  →  3',
    visualBody: 'Change in y = 12. Change in x = 4. Rate = 12/4 = 3. For every 1 unit increase in x, y increases by 3.',
    insightTitle: 'The key test',
    insightBody: 'Compute rate of change between multiple pairs from a table. If you get the same number every time, the data is linear. If the rate varies, the data is nonlinear - do not try to fit a straight line to it.',
  },
  6: {
    badge: 'Understanding Slope', badgeBg: '#dbeafe', badgeColor: '#1d4ed8',
    intro: 'Slope is the single number that tells you everything about a line\'s steepness and direction. It is rise over run - how much the line goes up or down for each unit it moves right.',
    paragraphs: [
      'Slope m = rise/run. "Rise" is the vertical change (positive upward, negative downward). "Run" is the horizontal change (always positive moving right). Starting from any point on the line, count up or down (rise) then right (run) to reach another point. The ratio rise/run is the slope. This works from any two points on the same line - you always get the same slope.',
      'There are four types of slope: (1) Positive slope (m > 0): the line rises from left to right - like going uphill. (2) Negative slope (m < 0): the line falls from left to right - like going downhill. (3) Zero slope (m = 0): the line is horizontal - perfectly flat. (4) Undefined slope: the line is vertical - a cliff. Vertical lines are x = c and cannot be functions.',
      'The absolute value of the slope tells you steepness. A slope of 5 is steeper than a slope of 2, even though both are positive. A slope of −7 is steeper than a slope of −1 (both go downhill, but −7 goes much faster). When comparing steepness, use |m|. The larger the |m|, the steeper the line on a graph.',
    ],
    greenTitle: '✅ The four slope types:',
    greenItems: ['Positive (m>0): rises left to right', 'Negative (m<0): falls left to right', 'Zero (m=0): horizontal - y = c form', 'Undefined: vertical - x = c form (not a function)'],
    redTitle: '❌ Classic slope mistakes:',
    redItems: ['Confusing zero slope with undefined slope', 'Computing run/rise instead of rise/run', 'Using m = 0 and saying "no slope" (say "zero slope")', 'Thinking y = 5 has "no slope" - it has slope 0'],
    visualIcon: '📐',
    visualTitle: 'Rise over run visualized',
    visualEquation: 'Start (1,2) → rise 6, run 3 → reach (4,8)',
    visualBody: 'Going up 6 and right 3 gives slope = 6/3 = 2. The line rises 2 units for every 1 unit moved right.',
    insightTitle: 'Memory anchor',
    insightBody: 'A horizontal road is flat - slope = 0. A vertical cliff face has no horizontal run - slope is undefined. Picture these two extremes to never confuse them again.',
  },
  7: {
    badge: 'Slope Formula', badgeBg: '#ede9fe', badgeColor: '#7c3aed',
    intro: 'The slope formula lets you calculate slope precisely from any two coordinate points, no graph required. It is one of the most-used formulas in all of algebra.',
    paragraphs: [
      'The slope formula is m = (y₂ − y₁) / (x₂ − x₁). Label one point (x₁, y₁) and the other (x₂, y₂). It does not matter which point you call "1" and which you call "2" - as long as you are consistent. If you put point A in the numerator, you must also put point A in the denominator. Mixing them up is the most common error.',
      'Negative numbers require extra care. When you have x₂ − x₁ = 5 − (−3), you must write 5 + 3 = 8, not 5 − 3 = 2. The double-negative rule is critical here. Similarly, a negative divided by a negative gives a positive slope. Write out all substitution steps rather than doing them mentally - one sign error ruins the whole answer.',
      'You can work backwards with slope. If you know the slope and one coordinate is missing, set up the formula as an equation and solve for the unknown. This skill is essential for writing equations of lines, finding points on parallel or perpendicular lines, and solving many real-world geometry problems.',
    ],
    greenTitle: '✅ Slope formula steps:',
    greenItems: ['Label both points: (x₁,y₁) and (x₂,y₂)', 'Numerator: y₂ − y₁  (vertical change)', 'Denominator: x₂ − x₁  (horizontal change)', 'Simplify the fraction completely'],
    redTitle: '❌ Critical errors to avoid:',
    redItems: ['Subtracting from different points: (y₂−y₁)/(x₁−x₂)', 'Forgetting: 5 − (−3) = 8, NOT 2', 'Leaving slope as 6/2 instead of 3', 'Calling undefined slope "zero"'],
    visualIcon: '🔺',
    visualTitle: 'Slope formula applied',
    visualEquation: '(−3, 7) and (5, −1)  →  (−1−7)/(5−(−3))  →  −1',
    visualBody: 'Numerator: −1 − 7 = −8. Denominator: 5 − (−3) = 8. Slope = −8/8 = −1. The line falls at a 45° angle.',
    insightTitle: 'Consistency rule',
    insightBody: 'Whatever point you subtract FROM in the numerator, subtract FROM in the denominator too. Think: top and bottom both start from the SAME point (always point 2, or always point 1).',
  },
  8: {
    badge: 'Direct Variation', badgeBg: '#d1fae5', badgeColor: '#065f46',
    intro: 'Direct variation is the simplest possible linear function: y = kx. No constant is added or subtracted - the line always passes through the origin, and y and x are proportionally linked.',
    paragraphs: [
      'A direct variation is a linear function of the form y = kx, where k is a non-zero constant called the constant of variation (or constant of proportionality). The defining features are: (1) the equation has no added constant term, and (2) the graph always passes through the origin (0, 0). If x = 0, then y = 0, always. This is the key test - plug in x = 0 and if y ≠ 0, it is not direct variation.',
      'To find k from given values, use the formula k = y/x. As long as the relationship is a direct variation, this ratio stays constant for every pair (x, y). If you compute y/x for several points and get the same number each time, you have direct variation with k equal to that number. If the ratio varies, the function is linear but not direct variation (it has a non-zero y-intercept).',
      'Direct variation has a powerful real-world meaning: y and x change in the same proportion. If x doubles, y doubles. If x triples, y triples. This proportional relationship allows you to solve problems using cross-multiplication: y₁/x₁ = y₂/x₂. This is the same as setting up the constant k and then solving for the unknown.',
    ],
    greenTitle: '✅ Signs of direct variation:',
    greenItems: ['Equation form: y = kx (no extra constant)', 'Graph passes through origin (0, 0)', 'Ratio y/x is constant for all points', 'y and x are proportional - double x, double y'],
    redTitle: '❌ Common misconceptions:',
    redItems: ['y = 3x + 2 is NOT direct variation (has +2)', 'y/x varying means NOT direct variation', 'k can be negative (negative direct variation)', 'k = 0 is excluded - that would be y = 0 always'],
    visualIcon: '⚖️',
    visualTitle: 'The proportionality check',
    visualEquation: 'x: 2,4,6  |  y: 10,20,30  →  k = y/x = 5',
    visualBody: 'Every y/x ratio equals 5. The equation is y = 5x. Double x → double y. This is direct variation.',
    insightTitle: 'Proportional reasoning',
    insightBody: 'Direct variation is the algebraic version of a ratio table. If 3 gallons costs $9, then k = 3 (dollars per gallon). 10 gallons costs 3(10) = $30. Direct variation problems always have a "per" unit in them.',
  },
  9: {
    badge: 'Slope-Intercept', badgeBg: '#fef3c7', badgeColor: '#b45309',
    intro: 'Slope-intercept form y = mx + b is the most widely used form of a linear equation. It puts slope and y-intercept on immediate display, making graphing and comparison instant.',
    paragraphs: [
      'In the equation y = mx + b, m is the slope (rate of change) and b is the y-intercept (the y-value where the line crosses the y-axis). Reading a line in this form is immediate: y = −3x + 8 has slope −3 and y-intercept 8. The starting point for graphing is always (0, b), and from there you apply the slope as rise/run to find additional points.',
      'To graph from slope-intercept form: (1) Plot the y-intercept (0, b). (2) From there, apply the slope - if m = 2/3, go up 2 and right 3. (3) Plot that second point. (4) Draw a line through both points and extend with arrows. Two points determine any unique line. You can also go in the reverse direction: if m = 2/3, go down 2 and left 3 to get a third point as a check.',
      'Many equations arrive in other forms (standard form, point-slope) and must be converted to slope-intercept by isolating y. When isolating y, every operation you perform on one side must be performed on the other. The most common error is dividing only some terms instead of all terms. Always divide the entire right side when solving for y.',
    ],
    greenTitle: '✅ Reading y = mx + b instantly:',
    greenItems: ['m = slope = rate of change', 'b = y-intercept = starting point on y-axis', 'Graph starts at (0, b), then rise/run', 'Compare two lines: same m → parallel'],
    redTitle: '⚠️ Graphing pitfalls:',
    redItems: ['Plotting the slope before the y-intercept', 'Reading b as the x-intercept', 'Not dividing all terms when isolating y', 'Forgetting arrows on both ends of the line'],
    visualIcon: '📈',
    visualTitle: 'Graph in two steps',
    visualEquation: 'y = (2/3)x − 4  →  start (0,−4), rise 2, run 3',
    visualBody: 'Plot (0,−4) first. Then use slope 2/3: up 2, right 3 → (3,−2). Draw through both points.',
    insightTitle: 'Why it is the default form',
    insightBody: 'When someone says "write the equation of the line," they almost always want slope-intercept form. It shows everything useful - slope for direction, b for starting position - without any extra work.',
  },
  10: {
    badge: 'Point-Slope Form', badgeBg: '#fee2e2', badgeColor: '#b91c1c',
    intro: 'Point-slope form y − y₁ = m(x − x₁) is the most flexible tool for writing linear equations. It works any time you know the slope and ANY point - the y-intercept is not required.',
    paragraphs: [
      'The formula y − y₁ = m(x − x₁) takes the slope m and a specific point (x₁, y₁). Substitute directly: whatever value x₁ is, that exact value goes in with a minus sign in the parenthesis. The same for y₁. No preliminary solving needed. This form is ready to use the instant you identify any point on the line and the slope.',
      'To convert from point-slope to slope-intercept: distribute m across the parenthesis, then add y₁ to both sides. For example, y − 5 = 3(x − 2) → y − 5 = 3x − 6 → y = 3x − 1. Always check by substituting the original point: 3(2) − 1 = 5 ✓. This verification step costs 5 seconds and catches every algebra error.',
      'When you have two points, use the slope formula first to find m, then apply point-slope with either point. You will get the same equation regardless of which point you choose - this is a great self-check. Real-world problems often give two data points (like a table or scenario) and ask for the equation, making point-slope the most natural approach.',
    ],
    greenTitle: '✅ When to reach for point-slope:',
    greenItems: ['Given slope + any non-intercept point', 'Given two points (find slope first)', 'Word problems with two data values', 'Fastest path to any linear equation'],
    redTitle: '⚠️ Sign and parenthesis traps:',
    redItems: ['y−(−3) = y+3, NOT y−3', 'x−(−5) = x+5, NOT x−5', 'Don\'t distribute m before writing the formula', 'Don\'t use the wrong point\'s coordinates'],
    visualIcon: '📌',
    visualTitle: 'Point-slope in action',
    visualEquation: 'm=−2, point (3,7)  →  y−7 = −2(x−3)',
    visualBody: 'Substitute directly. Distribute: y−7 = −2x+6. Add 7: y = −2x+13. Verify: −2(3)+13 = 7 ✓.',
    insightTitle: 'Two-point shortcut',
    insightBody: 'Given (x₁,y₁) and (x₂,y₂): find m first, then write y−y₁=m(x−x₁). Check with the other point at the end. This three-step process handles 80% of equation-writing problems.',
  },
  11: {
    badge: 'Standard Form', badgeBg: '#d1fae5', badgeColor: '#065f46',
    intro: 'Standard form Ax + By = C organizes a linear equation with both variables on one side. It is especially efficient for finding intercepts and solving systems of equations.',
    paragraphs: [
      'Standard form is Ax + By = C, where A, B, and C are integers (no fractions or decimals), and A must be non-negative (A ≥ 0). To convert from slope-intercept form, move the x-term across the equals sign. If A ends up negative, multiply the entire equation by −1 to make A positive. Always clear fractions by multiplying through by the LCD before writing the final form.',
      'Standard form is the fastest way to find both intercepts. For the x-intercept, set y = 0 and solve for x. For the y-intercept, set x = 0 and solve for y. The arithmetic is often easier than converting to slope-intercept form first. For example, in 4x + 3y = 24: x-intercept → 4x = 24 → x = 6. Y-intercept → 3y = 24 → y = 8. Clean whole-number answers, no fractions.',
      'Standard form is preferred in systems of equations because it lines up the x and y terms visually, making elimination or substitution easier to organize. When an equation has fractional coefficients in slope-intercept form, converting to standard form clears the fractions and makes the equation look cleaner for presentations and exams.',
    ],
    greenTitle: '✅ Standard form advantages:',
    greenItems: ['Both intercepts found by setting one variable to 0', 'Clean integer coefficients', 'Ideal for systems of equations', 'A ≥ 0 ensures A is non-negative'],
    redTitle: '⚠️ Standard form errors:',
    redItems: ['Leaving fractions in coefficients', 'Putting variable terms on different sides', 'Forgetting to flip signs when multiplying by −1', 'Confusing C with the slope or intercept'],
    visualIcon: '🔢',
    visualTitle: 'Intercepts from standard form',
    visualEquation: '5x + 2y = 20  →  (4,0) and (0,10)',
    visualBody: 'Set y=0: 5x=20, x=4. Set x=0: 2y=20, y=10. Two intercepts found in two division steps.',
    insightTitle: 'Conversion roadmap',
    insightBody: 'Slope-intercept → Standard: move the x-term left (change its sign). Negate if A is negative. Standard → Slope-intercept: solve for y by isolating it. Both directions require one or two algebraic steps.',
  },
  12: {
    badge: 'Parallel & Perp', badgeBg: '#dbeafe', badgeColor: '#1d4ed8',
    intro: 'Two lines are parallel if they have the same slope and different y-intercepts. They are perpendicular if their slopes are negative reciprocals - meaning the slopes multiply to −1.',
    paragraphs: [
      'Parallel lines never intersect because they move in exactly the same direction - they have identical slopes (m₁ = m₂) but different y-intercepts (b₁ ≠ b₂). If both the slope AND y-intercept are the same, the lines are not parallel - they are the same line (coincident). Always check both slope AND intercept when deciding. Lines written in non-slope-intercept form must be converted first.',
      'Perpendicular lines intersect at exactly 90°. Their slopes are negative reciprocals of each other, meaning m₁ × m₂ = −1. To find the perpendicular slope, flip the fraction and change the sign: if the original slope is 3/4, the perpendicular slope is −4/3. A horizontal line (m = 0) is perpendicular to a vertical line (undefined slope) - these are the special case where the product rule cannot be applied numerically.',
      'Writing equations of parallel and perpendicular lines is a common exam skill. For parallel: keep the same slope, use the given point to find b. For perpendicular: compute the negative reciprocal slope, then use the given point. The process in both cases is: (1) identify the required slope, (2) apply point-slope form, (3) simplify to the requested form.',
    ],
    greenTitle: '✅ Parallel and perpendicular rules:',
    greenItems: ['Parallel: m₁ = m₂  (same slope, different b)', 'Perpendicular: m₁ × m₂ = −1', 'Perp slope = −1/m (flip and negate)', 'Always convert equations to y=mx+b to compare'],
    redTitle: '❌ These are wrong:',
    redItems: ['Parallel: m₁ = m₂ AND b₁ = b₂  (that is the same line)', 'Perp slope = 1/m  (you forgot the negative)', 'Thinking perp lines have slopes that add to 0', 'Not converting to slope-intercept before comparing'],
    visualIcon: '🔀',
    visualTitle: 'Slope relationships',
    visualEquation: 'Slope 3/4  →  Parallel: 3/4  |  Perp: −4/3',
    visualBody: 'Same direction = parallel (same slope). Right angle = perpendicular (flip and negate = negative reciprocal).',
    insightTitle: 'Quick product check',
    insightBody: 'Multiply the two slopes. If the product is exactly −1, the lines are perpendicular. If the slopes are equal, the lines are parallel (or identical). Any other result means the lines simply intersect at some angle.',
  },
  13: {
    badge: 'Writing Equations', badgeBg: '#ede9fe', badgeColor: '#7c3aed',
    intro: 'Writing a linear equation means converting given information - points, slope, table, or graph - into a single algebraic rule. This skill combines every concept in the unit into one workflow.',
    paragraphs: [
      'From slope and y-intercept: directly substitute into y = mx + b. From slope and any point: use point-slope y − y₁ = m(x − x₁), then simplify. From two points: use the slope formula first, then apply point-slope. These three pathways cover nearly every equation-writing scenario you will encounter in Algebra 1.',
      'From a table: find the rate of change (slope), check for the row where x = 0 to read b directly, then write y = mx + b. Verify with a row that was not used to build the equation - if it checks out, you are correct. From a graph: read the y-intercept directly from where the line crosses the y-axis, then count rise/run to confirm the slope.',
      'Once you have the equation, convert it to whatever form is requested: slope-intercept (y = mx + b), point-slope, or standard form (Ax + By = C). Know all three conversions cold. Also know that all three forms describe the exact same line - they are different representations, not different lines.',
    ],
    greenTitle: '✅ The universal process:',
    greenItems: ['Step 1: Find slope (from points, table, or graph)', 'Step 2: Use a known point to find b or write point-slope', 'Step 3: Simplify to the required form', 'Step 4: Verify with a second point'],
    redTitle: '⚠️ Process failures:',
    redItems: ['Guessing b instead of solving for it', 'Using slope formula with y values in denominator', 'Not verifying the final equation', 'Writing the equation in the wrong form'],
    visualIcon: '✏️',
    visualTitle: 'Two-point to equation',
    visualEquation: '(−2,5) and (4,−7)  →  m=−2  →  y=−2x+1',
    visualBody: 'Slope = (−7−5)/(4−(−2)) = −12/6 = −2. Using (−2,5): 5=−2(−2)+b → b=1. Equation: y=−2x+1.',
    insightTitle: 'The verification habit',
    insightBody: 'After writing any equation, substitute BOTH original points and confirm both give the correct y-value. This two-second check eliminates arithmetic errors before they cost you points.',
  },
  14: {
    badge: 'Real-World Models', badgeBg: '#fee2e2', badgeColor: '#b91c1c',
    intro: 'Linear models translate real situations into equations of the form y = mx + b. The slope is always a rate (per unit), and the y-intercept is always an initial or fixed amount. Both must be interpreted with units and context.',
    paragraphs: [
      'In any linear model, the slope m represents the rate of change - how much the output changes for each one-unit increase in the input. This rate always carries units: dollars per hour, miles per gallon, calories per serving. The y-intercept b represents the initial value when the input is zero - a starting balance, a base fee, or a fixed cost. Always identify what x and y stand for before interpreting slope or intercept.',
      'Linear models allow two types of problems: (1) Prediction - substitute a known x to find the corresponding y. (2) Solving - set y equal to a target value and solve for x. Both types appear on every exam. Predictions tell you the future state; solving tells you when a condition is met (break-even, reaching a goal, running out of a resource).',
      'When building a model from real data, extract two data points from the problem, calculate slope with the formula, then find b. Always check your model with at least one data point that was not used to build it. If your model does not fit the data well, the relationship may not be linear - watch for clues like exponential growth or diminishing returns that signal a non-linear model.',
    ],
    greenTitle: '✅ Interpreting a linear model:',
    greenItems: ['Slope = rate per unit (with units!)', 'Y-intercept = starting value when x = 0', 'Positive slope: growing over time', 'Negative slope: declining over time'],
    redTitle: '⚠️ Interpretation traps:',
    redItems: ['Calling the slope the "starting" value', 'Forgetting to include units in interpretation', 'Using the model outside its valid domain', 'Treating a curved trend as linear'],
    visualIcon: '💹',
    visualTitle: 'Model anatomy',
    visualEquation: 'C = 1.75m + 5  →  rate $1.75/mile, base $5',
    visualBody: 'Slope = 1.75 means $1.75 per mile. Y-intercept = 5 means $5 flat fee just to get in the cab.',
    insightTitle: 'The full interpretation',
    insightBody: 'Never just write the number. Always say: "The slope of 1.75 means the cost increases by $1.75 for every additional mile driven." That sentence - number, unit, direction, and meaning - is a complete interpretation.',
  },
};

// ─── LESSON SVG VISUALS ──────────────────────────────────────────────────────

const _GV = "M0,0V200 M20,0V200 M40,0V200 M60,0V200 M80,0V200 M100,0V200 M120,0V200 M140,0V200 M160,0V200 M180,0V200 M200,0V200 M220,0V200 M240,0V200 M260,0V200 M280,0V200";
const _GH = "M0,20H280 M0,40H280 M0,60H280 M0,80H280 M0,120H280 M0,140H280 M0,160H280 M0,180H280";

function CoordBase() {
  return (
    <>
      <rect width="280" height="200" fill="#f8fafc"/>
      <path d={_GV} stroke="#e5e7eb" strokeWidth={0.5} fill="none"/>
      <path d={_GH} stroke="#e5e7eb" strokeWidth={0.5} fill="none"/>
      <line x1={0} y1={100} x2={274} y2={100} stroke="#374151" strokeWidth={1.5}/>
      <polygon points="276,97 276,103 282,100" fill="#374151"/>
      <line x1={140} y1={198} x2={140} y2={6} stroke="#374151" strokeWidth={1.5}/>
      <polygon points="137,4 143,4 140,0" fill="#374151"/>
      <text x={152} y={8} fontSize={9} fill="#374151" fontFamily="sans-serif" fontStyle="italic">y</text>
      <text x={272} y={113} fontSize={9} fill="#374151" fontFamily="sans-serif" fontStyle="italic">x</text>
      <text x={180} y={113} textAnchor="middle" fontSize={8} fill="#9ca3af" fontFamily="sans-serif">2</text>
      <text x={220} y={113} textAnchor="middle" fontSize={8} fill="#9ca3af" fontFamily="sans-serif">4</text>
      <text x={100} y={113} textAnchor="middle" fontSize={8} fill="#9ca3af" fontFamily="sans-serif">-2</text>
      <text x={60} y={113} textAnchor="middle" fontSize={8} fill="#9ca3af" fontFamily="sans-serif">-4</text>
      <text x={134} y={63} textAnchor="end" fontSize={8} fill="#9ca3af" fontFamily="sans-serif">2</text>
      <text x={134} y={23} textAnchor="end" fontSize={8} fill="#9ca3af" fontFamily="sans-serif">4</text>
      <text x={134} y={143} textAnchor="end" fontSize={8} fill="#9ca3af" fontFamily="sans-serif">-2</text>
      <text x={134} y={183} textAnchor="end" fontSize={8} fill="#9ca3af" fontFamily="sans-serif">-4</text>
    </>
  );
}

const LESSON_VISUALS = {
  1: (
    <svg width="100%" viewBox="0 0 280 200" style={{display:'block',borderRadius:8}}>
      <rect width="280" height="200" fill="#f0f9ff"/>
      <text x={140} y={18} textAnchor="middle" fontSize={10} fontWeight={700} fill="#1e40af" fontFamily="sans-serif">Every input maps to exactly ONE output</text>
      <ellipse cx={65} cy={112} rx={50} ry={72} fill="#dbeafe" stroke="#3b82f6" strokeWidth={2}/>
      <text x={65} y={52} textAnchor="middle" fontSize={9} fontWeight={700} fill="#1d4ed8" fontFamily="sans-serif">INPUT</text>
      <circle cx={65} cy={78} r={12} fill="#3b82f6"/>
      <text x={65} y={82} textAnchor="middle" fontSize={11} fontWeight={700} fill="white" fontFamily="sans-serif">1</text>
      <circle cx={65} cy={112} r={12} fill="#3b82f6"/>
      <text x={65} y={116} textAnchor="middle" fontSize={11} fontWeight={700} fill="white" fontFamily="sans-serif">2</text>
      <circle cx={65} cy={146} r={12} fill="#3b82f6"/>
      <text x={65} y={150} textAnchor="middle" fontSize={11} fontWeight={700} fill="white" fontFamily="sans-serif">3</text>
      <ellipse cx={215} cy={112} rx={50} ry={72} fill="#d1fae5" stroke="#10b981" strokeWidth={2}/>
      <text x={215} y={52} textAnchor="middle" fontSize={9} fontWeight={700} fill="#065f46" fontFamily="sans-serif">OUTPUT</text>
      <circle cx={215} cy={78} r={12} fill="#10b981"/>
      <text x={215} y={82} textAnchor="middle" fontSize={11} fontWeight={700} fill="white" fontFamily="sans-serif">3</text>
      <circle cx={215} cy={112} r={12} fill="#10b981"/>
      <text x={215} y={116} textAnchor="middle" fontSize={11} fontWeight={700} fill="white" fontFamily="sans-serif">5</text>
      <circle cx={215} cy={146} r={12} fill="#10b981"/>
      <text x={215} y={150} textAnchor="middle" fontSize={11} fontWeight={700} fill="white" fontFamily="sans-serif">7</text>
      <line x1={118} y1={78} x2={200} y2={78} stroke="#6366f1" strokeWidth={1.5}/>
      <polygon points="202,75 202,81 208,78" fill="#6366f1"/>
      <line x1={118} y1={112} x2={200} y2={112} stroke="#6366f1" strokeWidth={1.5}/>
      <polygon points="202,109 202,115 208,112" fill="#6366f1"/>
      <line x1={118} y1={146} x2={200} y2={146} stroke="#6366f1" strokeWidth={1.5}/>
      <polygon points="202,143 202,149 208,146" fill="#6366f1"/>
      <rect x={92} y={28} width={96} height={18} rx={4} fill="#6366f1"/>
      <text x={140} y={41} textAnchor="middle" fontSize={9} fontWeight={700} fill="white" fontFamily="monospace">f(x) = 2x + 1</text>
      <text x={140} y={192} textAnchor="middle" fontSize={9} fill="#475569" fontFamily="sans-serif">f(1)=3  f(2)=5  f(3)=7  ✓  Each input gives exactly one output</text>
    </svg>
  ),
  2: (
    <svg width="100%" viewBox="0 0 280 200" style={{display:'block',borderRadius:8}}>
      <CoordBase/>
      <circle cx={160} cy={60} r={5} fill="#2563eb" stroke="white" strokeWidth={1.5}/>
      <circle cx={180} cy={20} r={5} fill="#2563eb" stroke="white" strokeWidth={1.5}/>
      <circle cx={200} cy={80} r={5} fill="#2563eb" stroke="white" strokeWidth={1.5}/>
      <circle cx={220} cy={40} r={5} fill="#2563eb" stroke="white" strokeWidth={1.5}/>
      <text x={165} y={57} fontSize={9} fill="#1d4ed8" fontFamily="sans-serif">(1,2)</text>
      <text x={185} y={17} fontSize={9} fill="#1d4ed8" fontFamily="sans-serif">(2,4)</text>
      <text x={205} y={77} fontSize={9} fill="#1d4ed8" fontFamily="sans-serif">(3,1)</text>
      <text x={225} y={37} fontSize={9} fill="#1d4ed8" fontFamily="sans-serif">(4,3)</text>
      <line x1={160} y1={115} x2={220} y2={115} stroke="#2563eb" strokeWidth={2}/>
      <line x1={160} y1={112} x2={160} y2={118} stroke="#2563eb" strokeWidth={2}/>
      <line x1={220} y1={112} x2={220} y2={118} stroke="#2563eb" strokeWidth={2}/>
      <text x={190} y={130} textAnchor="middle" fontSize={9} fontWeight={700} fill="#1d4ed8" fontFamily="sans-serif">Domain: x = 1, 2, 3, 4</text>
      <line x1={122} y1={20} x2={122} y2={80} stroke="#7c3aed" strokeWidth={2}/>
      <line x1={119} y1={20} x2={125} y2={20} stroke="#7c3aed" strokeWidth={2}/>
      <line x1={119} y1={80} x2={125} y2={80} stroke="#7c3aed" strokeWidth={2}/>
      <text x={118} y={48} textAnchor="end" fontSize={8} fontWeight={700} fill="#7c3aed" fontFamily="sans-serif">Range:</text>
      <text x={118} y={60} textAnchor="end" fontSize={8} fill="#7c3aed" fontFamily="sans-serif">y=1,2,3,4</text>
      <rect x={16} y={150} width={248} height={18} rx={4} fill="#f1f5f9"/>
      <text x={140} y={163} textAnchor="middle" fontSize={9} fill="#374151" fontFamily="sans-serif">Domain = all x-values (inputs)  |  Range = all y-values (outputs)</text>
    </svg>
  ),
  3: (
    <svg width="100%" viewBox="0 0 280 200" style={{display:'block',borderRadius:8}}>
      <rect width="280" height="200" fill="#f8fafc"/>
      <text x={140} y={16} textAnchor="middle" fontSize={10} fontWeight={700} fill="#1e40af" fontFamily="sans-serif">f(x) = 2x + 1  -  Input/Output Table</text>
      <rect x={28} y={24} width={224} height={150} rx={6} fill="white" stroke="#e5e7eb" strokeWidth={1.5}/>
      <rect x={28} y={24} width={224} height={26} rx={4} fill="#1d4ed8"/>
      <text x={95} y={42} textAnchor="middle" fontSize={10} fontWeight={700} fill="white" fontFamily="sans-serif">Input x</text>
      <text x={178} y={42} textAnchor="middle" fontSize={10} fontWeight={700} fill="white" fontFamily="sans-serif">Rule: 2x + 1</text>
      <text x={240} y={42} textAnchor="middle" fontSize={10} fontWeight={700} fill="white" fontFamily="sans-serif">Output</text>
      <line x1={140} y1={24} x2={140} y2={174} stroke="#e5e7eb" strokeWidth={1}/>
      <line x1={208} y1={24} x2={208} y2={174} stroke="#e5e7eb" strokeWidth={1}/>
      <line x1={28} y1={50} x2={252} y2={50} stroke="#e5e7eb" strokeWidth={1}/>
      <text x={95} y={67} textAnchor="middle" fontSize={13} fontWeight={700} fill="#1d4ed8" fontFamily="monospace">0</text>
      <text x={178} y={67} textAnchor="middle" fontSize={10} fill="#374151" fontFamily="monospace">2(0) + 1</text>
      <text x={240} y={67} textAnchor="middle" fontSize={13} fontWeight={700} fill="#059669" fontFamily="monospace">1</text>
      <line x1={28} y1={75} x2={252} y2={75} stroke="#e5e7eb" strokeWidth={1}/>
      <text x={95} y={92} textAnchor="middle" fontSize={13} fontWeight={700} fill="#1d4ed8" fontFamily="monospace">1</text>
      <text x={178} y={92} textAnchor="middle" fontSize={10} fill="#374151" fontFamily="monospace">2(1) + 1</text>
      <text x={240} y={92} textAnchor="middle" fontSize={13} fontWeight={700} fill="#059669" fontFamily="monospace">3</text>
      <line x1={28} y1={100} x2={252} y2={100} stroke="#e5e7eb" strokeWidth={1}/>
      <text x={95} y={117} textAnchor="middle" fontSize={13} fontWeight={700} fill="#1d4ed8" fontFamily="monospace">2</text>
      <text x={178} y={117} textAnchor="middle" fontSize={10} fill="#374151" fontFamily="monospace">2(2) + 1</text>
      <text x={240} y={117} textAnchor="middle" fontSize={13} fontWeight={700} fill="#059669" fontFamily="monospace">5</text>
      <line x1={28} y1={125} x2={252} y2={125} stroke="#e5e7eb" strokeWidth={1}/>
      <text x={95} y={142} textAnchor="middle" fontSize={13} fontWeight={700} fill="#1d4ed8" fontFamily="monospace">3</text>
      <text x={178} y={142} textAnchor="middle" fontSize={10} fill="#374151" fontFamily="monospace">2(3) + 1</text>
      <text x={240} y={142} textAnchor="middle" fontSize={13} fontWeight={700} fill="#059669" fontFamily="monospace">7</text>
      <line x1={28} y1={150} x2={252} y2={150} stroke="#e5e7eb" strokeWidth={1}/>
      <text x={95} y={167} textAnchor="middle" fontSize={13} fontWeight={700} fill="#1d4ed8" fontFamily="monospace">4</text>
      <text x={178} y={167} textAnchor="middle" fontSize={10} fill="#374151" fontFamily="monospace">2(4) + 1</text>
      <text x={240} y={167} textAnchor="middle" fontSize={13} fontWeight={700} fill="#059669" fontFamily="monospace">9</text>
      <text x={140} y={192} textAnchor="middle" fontSize={9} fill="#475569" fontFamily="sans-serif">Output increases by 2 for each 1-unit increase in input</text>
    </svg>
  ),
  4: (
    <svg width="100%" viewBox="0 0 280 200" style={{display:'block',borderRadius:8}}>
      <CoordBase/>
      <line x1={50} y1={0} x2={260} y2={200} stroke="#6366f1" strokeWidth={1.5} strokeDasharray="5,3" opacity={0.5}/>
      <circle cx={100} cy={40} r={5} fill="#2563eb" stroke="white" strokeWidth={1.5}/>
      <circle cx={140} cy={80} r={5} fill="#2563eb" stroke="white" strokeWidth={1.5}/>
      <circle cx={180} cy={120} r={5} fill="#2563eb" stroke="white" strokeWidth={1.5}/>
      <circle cx={200} cy={140} r={5} fill="#2563eb" stroke="white" strokeWidth={1.5}/>
      <rect x={104} y={28} width={48} height={14} rx={3} fill="white" fillOpacity={0.9}/>
      <text x={128} y={38} textAnchor="middle" fontSize={9} fill="#1e40af" fontFamily="sans-serif" fontWeight={700}>(-2, 3)</text>
      <rect x={144} y={68} width={40} height={14} rx={3} fill="white" fillOpacity={0.9}/>
      <text x={164} y={78} textAnchor="middle" fontSize={9} fill="#1e40af" fontFamily="sans-serif" fontWeight={700}>(0, 1)</text>
      <rect x={184} y={108} width={42} height={14} rx={3} fill="white" fillOpacity={0.9}/>
      <text x={205} y={118} textAnchor="middle" fontSize={9} fill="#1e40af" fontFamily="sans-serif" fontWeight={700}>(2, -1)</text>
      <rect x={204} y={128} width={42} height={14} rx={3} fill="white" fillOpacity={0.9}/>
      <text x={225} y={138} textAnchor="middle" fontSize={9} fill="#1e40af" fontFamily="sans-serif" fontWeight={700}>(3, -2)</text>
      <rect x={20} y={168} width={240} height={22} rx={5} fill="#ede9fe"/>
      <text x={140} y={183} textAnchor="middle" fontSize={9} fontWeight={700} fill="#7c3aed" fontFamily="sans-serif">Each ordered pair (x, y) pinpoints one unique location on the plane</text>
    </svg>
  ),
  5: (
    <svg width="100%" viewBox="0 0 280 200" style={{display:'block',borderRadius:8}}>
      <CoordBase/>
      <line x1={107} y1={200} x2={173} y2={0} stroke="#2563eb" strokeWidth={2}/>
      <circle cx={140} cy={100} r={5} fill="#2563eb" stroke="white" strokeWidth={1.5}/>
      <circle cx={160} cy={40} r={5} fill="#ef4444" stroke="white" strokeWidth={1.5}/>
      <line x1={140} y1={100} x2={160} y2={100} stroke="#f59e0b" strokeWidth={2.5}/>
      <line x1={160} y1={100} x2={160} y2={40} stroke="#ef4444" strokeWidth={2.5}/>
      <rect x={152} y={92} width={8} height={8} fill="none" stroke="#374151" strokeWidth={1}/>
      <text x={150} y={115} textAnchor="middle" fontSize={9} fontWeight={700} fill="#d97706" fontFamily="sans-serif">Δx = 1</text>
      <text x={175} y={73} textAnchor="start" fontSize={9} fontWeight={700} fill="#ef4444" fontFamily="sans-serif">Δy = 3</text>
      <text x={128} y={98} textAnchor="end" fontSize={8} fill="#374151" fontFamily="sans-serif">(0, 0)</text>
      <text x={165} y={37} fontSize={8} fill="#b91c1c" fontFamily="sans-serif">(1, 3)</text>
      <rect x={22} y={154} width={236} height={36} rx={6} fill="#dbeafe"/>
      <text x={140} y={168} textAnchor="middle" fontSize={10} fontWeight={700} fill="#1d4ed8" fontFamily="monospace">Rate of Change = Δy / Δx = 3 / 1 = 3</text>
      <text x={140} y={183} textAnchor="middle" fontSize={9} fill="#1d4ed8" fontFamily="sans-serif">y increases by 3 for every 1-unit increase in x</text>
    </svg>
  ),
  6: (
    <svg width="100%" viewBox="0 0 280 200" style={{display:'block',borderRadius:8}}>
      <CoordBase/>
      <line x1={100} y1={200} x2={200} y2={0} stroke="#2563eb" strokeWidth={2}/>
      <line x1={140} y1={120} x2={180} y2={120} stroke="#f59e0b" strokeWidth={2.5}/>
      <line x1={180} y1={120} x2={180} y2={40} stroke="#ef4444" strokeWidth={2.5}/>
      <rect x={172} y={112} width={8} height={8} fill="none" stroke="#374151" strokeWidth={1}/>
      <circle cx={140} cy={120} r={5} fill="#2563eb" stroke="white" strokeWidth={1.5}/>
      <circle cx={180} cy={40} r={5} fill="#2563eb" stroke="white" strokeWidth={1.5}/>
      <text x={160} y={135} textAnchor="middle" fontSize={9} fontWeight={700} fill="#d97706" fontFamily="sans-serif">Run = 2</text>
      <text x={198} y={83} textAnchor="start" fontSize={9} fontWeight={700} fill="#ef4444" fontFamily="sans-serif">Rise = 4</text>
      <text x={126} y={122} textAnchor="end" fontSize={8} fill="#374151" fontFamily="sans-serif">(0, -1)</text>
      <text x={185} y={38} fontSize={8} fill="#374151" fontFamily="sans-serif">(2, 3)</text>
      <rect x={22} y={154} width={236} height={36} rx={6} fill="#dbeafe"/>
      <text x={140} y={169} textAnchor="middle" fontSize={11} fontWeight={700} fill="#1d4ed8" fontFamily="monospace">m = Rise / Run = 4 / 2 = 2</text>
      <text x={140} y={184} textAnchor="middle" fontSize={9} fill="#1d4ed8" fontFamily="sans-serif">The line rises 2 units for every 1 unit moved right</text>
    </svg>
  ),
  7: (
    <svg width="100%" viewBox="0 0 280 200" style={{display:'block',borderRadius:8}}>
      <CoordBase/>
      <line x1={20} y1={200} x2={220} y2={0} stroke="#2563eb" strokeWidth={2}/>
      <circle cx={100} cy={120} r={7} fill="#7c3aed" stroke="white" strokeWidth={2}/>
      <circle cx={180} cy={40} r={7} fill="#ef4444" stroke="white" strokeWidth={2}/>
      <line x1={100} y1={120} x2={180} y2={120} stroke="#9ca3af" strokeWidth={1} strokeDasharray="3,3"/>
      <line x1={180} y1={120} x2={180} y2={40} stroke="#9ca3af" strokeWidth={1} strokeDasharray="3,3"/>
      <rect x={4} y={130} width={86} height={28} rx={4} fill="#ede9fe"/>
      <text x={47} y={142} textAnchor="middle" fontSize={8} fontWeight={700} fill="#7c3aed" fontFamily="sans-serif">(x₁, y₁)</text>
      <text x={47} y={153} textAnchor="middle" fontSize={8} fill="#7c3aed" fontFamily="sans-serif">= (-2, -1)</text>
      <rect x={188} y={22} width={82} height={28} rx={4} fill="#fee2e2"/>
      <text x={229} y={34} textAnchor="middle" fontSize={8} fontWeight={700} fill="#ef4444" fontFamily="sans-serif">(x₂, y₂)</text>
      <text x={229} y={45} textAnchor="middle" fontSize={8} fill="#ef4444" fontFamily="sans-serif">= (2, 3)</text>
      <rect x={16} y={158} width={248} height={34} rx={6} fill="#ede9fe"/>
      <text x={140} y={172} textAnchor="middle" fontSize={10} fontWeight={700} fill="#7c3aed" fontFamily="monospace">m = (y₂-y₁) / (x₂-x₁)</text>
      <text x={140} y={186} textAnchor="middle" fontSize={10} fontWeight={700} fill="#7c3aed" fontFamily="monospace">= (3-(-1)) / (2-(-2)) = 4/4 = 1</text>
    </svg>
  ),
  8: (
    <svg width="100%" viewBox="0 0 280 200" style={{display:'block',borderRadius:8}}>
      <CoordBase/>
      <line x1={90} y1={200} x2={190} y2={0} stroke="#059669" strokeWidth={2.5}/>
      <circle cx={140} cy={100} r={8} fill="#fbbf24" stroke="#d97706" strokeWidth={2}/>
      <text x={148} y={97} fontSize={8} fontWeight={700} fill="#92400e" fontFamily="sans-serif">Origin</text>
      <text x={148} y={107} fontSize={7} fill="#92400e" fontFamily="sans-serif">(0, 0)</text>
      <circle cx={160} cy={60} r={5} fill="#059669" stroke="white" strokeWidth={1.5}/>
      <circle cx={180} cy={20} r={5} fill="#059669" stroke="white" strokeWidth={1.5}/>
      <text x={165} y={57} fontSize={8} fill="#065f46" fontFamily="sans-serif">(1, 2)</text>
      <text x={185} y={17} fontSize={8} fill="#065f46" fontFamily="sans-serif">(2, 4)</text>
      <rect x={16} y={130} width={108} height={30} rx={6} fill="#d1fae5" stroke="#6ee7b7" strokeWidth={1}/>
      <text x={70} y={143} textAnchor="middle" fontSize={9} fontWeight={700} fill="#065f46" fontFamily="monospace">y = kx,  k=2</text>
      <text x={70} y={156} textAnchor="middle" fontSize={8} fill="#065f46" fontFamily="monospace">k = y/x = const</text>
      <rect x={16} y={168} width={248} height={24} rx={5} fill="#d1fae5"/>
      <text x={140} y={178} textAnchor="middle" fontSize={9} fontWeight={700} fill="#065f46" fontFamily="sans-serif">2/1 = 4/2 = 6/3 = 2 (constant ratio)</text>
      <text x={140} y={190} textAnchor="middle" fontSize={8} fill="#065f46" fontFamily="sans-serif">Direct variation always passes through the origin</text>
    </svg>
  ),
  9: (
    <svg width="100%" viewBox="0 0 280 200" style={{display:'block',borderRadius:8}}>
      <CoordBase/>
      <line x1={0} y1={130} x2={260} y2={0} stroke="#2563eb" strokeWidth={2}/>
      <circle cx={140} cy={60} r={8} fill="#fbbf24" stroke="#d97706" strokeWidth={2}/>
      <text x={148} y={57} fontSize={8} fontWeight={700} fill="#92400e" fontFamily="sans-serif">b = 2</text>
      <text x={148} y={68} fontSize={7} fill="#92400e" fontFamily="sans-serif">y-intercept</text>
      <line x1={140} y1={60} x2={180} y2={60} stroke="#f59e0b" strokeWidth={2}/>
      <line x1={180} y1={60} x2={180} y2={40} stroke="#ef4444" strokeWidth={2}/>
      <rect x={172} y={52} width={8} height={8} fill="none" stroke="#374151" strokeWidth={1}/>
      <text x={160} y={74} textAnchor="middle" fontSize={8} fontWeight={700} fill="#d97706" fontFamily="sans-serif">Run = 2</text>
      <text x={196} y={53} textAnchor="start" fontSize={8} fontWeight={700} fill="#ef4444" fontFamily="sans-serif">Rise = 1</text>
      <rect x={20} y={156} width={240} height={34} rx={6} fill="#fef3c7"/>
      <text x={140} y={170} textAnchor="middle" fontSize={11} fontWeight={700} fill="#b45309" fontFamily="monospace">y = mx + b</text>
      <text x={140} y={184} textAnchor="middle" fontSize={9} fill="#b45309" fontFamily="monospace">m = 1/2 (slope)    b = 2 (y-intercept)</text>
    </svg>
  ),
  10: (
    <svg width="100%" viewBox="0 0 280 200" style={{display:'block',borderRadius:8}}>
      <CoordBase/>
      <line x1={120} y1={200} x2={220} y2={0} stroke="#2563eb" strokeWidth={2}/>
      <circle cx={180} cy={80} r={8} fill="#ef4444" stroke="white" strokeWidth={2}/>
      <rect x={130} y={60} width={48} height={28} rx={4} fill="#fee2e2" stroke="#fca5a5" strokeWidth={1}/>
      <text x={154} y={72} textAnchor="middle" fontSize={8} fontWeight={700} fill="#b91c1c" fontFamily="sans-serif">(x₁, y₁)</text>
      <text x={154} y={83} textAnchor="middle" fontSize={8} fill="#b91c1c" fontFamily="sans-serif">= (2, 1)</text>
      <line x1={180} y1={80} x2={200} y2={80} stroke="#f59e0b" strokeWidth={2}/>
      <line x1={200} y1={80} x2={200} y2={40} stroke="#7c3aed" strokeWidth={2}/>
      <rect x={192} y={72} width={8} height={8} fill="none" stroke="#374151" strokeWidth={1}/>
      <text x={190} y={93} textAnchor="middle" fontSize={8} fontWeight={700} fill="#d97706" fontFamily="sans-serif">run=1</text>
      <text x={214} y={63} textAnchor="start" fontSize={8} fontWeight={700} fill="#7c3aed" fontFamily="sans-serif">rise=2</text>
      <text x={226} y={37} fontSize={8} fill="#374151" fontFamily="sans-serif">m = 2</text>
      <rect x={14} y={152} width={252} height={38} rx={6} fill="#fee2e2"/>
      <text x={140} y={167} textAnchor="middle" fontSize={11} fontWeight={700} fill="#b91c1c" fontFamily="monospace">y − y₁ = m(x − x₁)</text>
      <text x={140} y={183} textAnchor="middle" fontSize={10} fill="#b91c1c" fontFamily="monospace">y − 1 = 2(x − 2)  →  y = 2x − 3</text>
    </svg>
  ),
  11: (
    <svg width="100%" viewBox="0 0 280 200" style={{display:'block',borderRadius:8}}>
      <CoordBase/>
      <line x1={113} y1={0} x2={247} y2={200} stroke="#059669" strokeWidth={2}/>
      <circle cx={180} cy={100} r={8} fill="#2563eb" stroke="white" strokeWidth={2}/>
      <rect x={183} y={103} width={72} height={24} rx={4} fill="#dbeafe" stroke="#93c5fd" strokeWidth={1}/>
      <text x={219} y={113} textAnchor="middle" fontSize={8} fontWeight={700} fill="#1d4ed8" fontFamily="sans-serif">x-intercept</text>
      <text x={219} y={123} textAnchor="middle" fontSize={8} fill="#1d4ed8" fontFamily="sans-serif">(2, 0)</text>
      <circle cx={140} cy={40} r={8} fill="#7c3aed" stroke="white" strokeWidth={2}/>
      <rect x={145} y={20} width={68} height={24} rx={4} fill="#ede9fe" stroke="#c4b5fd" strokeWidth={1}/>
      <text x={179} y={30} textAnchor="middle" fontSize={8} fontWeight={700} fill="#7c3aed" fontFamily="sans-serif">y-intercept</text>
      <text x={179} y={40} textAnchor="middle" fontSize={8} fill="#7c3aed" fontFamily="sans-serif">(0, 3)</text>
      <rect x={16} y={152} width={248} height={38} rx={6} fill="#d1fae5"/>
      <text x={140} y={167} textAnchor="middle" fontSize={11} fontWeight={700} fill="#065f46" fontFamily="monospace">3x + 2y = 6  (Ax + By = C)</text>
      <text x={140} y={183} textAnchor="middle" fontSize={9} fill="#065f46" fontFamily="sans-serif">Set y=0 to find x-intercept. Set x=0 to find y-intercept.</text>
    </svg>
  ),
  12: (
    <svg width="100%" viewBox="0 0 280 200" style={{display:'block',borderRadius:8}}>
      <CoordBase/>
      <line x1={80} y1={200} x2={180} y2={0} stroke="#2563eb" strokeWidth={2}/>
      <line x1={110} y1={200} x2={210} y2={0} stroke="#3b82f6" strokeWidth={2} strokeDasharray="6,3"/>
      <line x1={20} y1={20} x2={260} y2={140} stroke="#ef4444" strokeWidth={2}/>
      <rect x={182} y={0} width={56} height={16} rx={3} fill="#dbeafe"/>
      <text x={210} y={11} textAnchor="middle" fontSize={8} fontWeight={700} fill="#1d4ed8" fontFamily="sans-serif">y=2x+1, m=2</text>
      <rect x={212} y={16} width={60} height={16} rx={3} fill="#bfdbfe"/>
      <text x={242} y={27} textAnchor="middle" fontSize={8} fontWeight={700} fill="#2563eb" fontFamily="sans-serif">y=2x-2, m=2 ∥</text>
      <rect x={16} y={6} width={68} height={16} rx={3} fill="#fee2e2"/>
      <text x={50} y={17} textAnchor="middle" fontSize={8} fontWeight={700} fill="#ef4444" fontFamily="sans-serif">y=-½x+1, m=-½ ⊥</text>
      <rect x={14} y={158} width={252} height={32} rx={6} fill="#f1f5f9"/>
      <text x={140} y={171} textAnchor="middle" fontSize={9} fontWeight={700} fill="#374151" fontFamily="sans-serif">∥ Parallel: m₁ = m₂ (same slope, different intercept)</text>
      <text x={140} y={184} textAnchor="middle" fontSize={9} fontWeight={700} fill="#374151" fontFamily="sans-serif">⊥ Perpendicular: m₁ × m₂ = −1 (negative reciprocal)</text>
    </svg>
  ),
  13: (
    <svg width="100%" viewBox="0 0 280 200" style={{display:'block',borderRadius:8}}>
      <CoordBase/>
      <line x1={110} y1={0} x2={210} y2={200} stroke="#7c3aed" strokeWidth={2}/>
      <circle cx={120} cy={20} r={7} fill="#2563eb" stroke="white" strokeWidth={2}/>
      <circle cx={200} cy={180} r={7} fill="#ef4444" stroke="white" strokeWidth={2}/>
      <rect x={126} y={8} width={56} height={18} rx={3} fill="#dbeafe"/>
      <text x={154} y={20} textAnchor="middle" fontSize={8} fontWeight={700} fill="#1d4ed8" fontFamily="sans-serif">A(-1, 4)</text>
      <rect x={120} y={184} width={56} height={14} rx={3} fill="#fee2e2"/>
      <text x={148} y={194} textAnchor="middle" fontSize={8} fontWeight={700} fill="#b91c1c" fontFamily="sans-serif">B(3, -4)</text>
      <rect x={16} y={114} width={248} height={76} rx={6} fill="#ede9fe"/>
      <text x={140} y={128} textAnchor="middle" fontSize={9} fontWeight={700} fill="#7c3aed" fontFamily="sans-serif">① m = (-4-4) / (3-(-1)) = -8/4 = -2</text>
      <text x={140} y={144} textAnchor="middle" fontSize={9} fill="#7c3aed" fontFamily="sans-serif">② Point A: 4 = -2(-1) + b  →  b = 2</text>
      <text x={140} y={160} textAnchor="middle" fontSize={9} fill="#7c3aed" fontFamily="sans-serif">③ Check B: -2(3) + 2 = -4 ✓</text>
      <text x={140} y={180} textAnchor="middle" fontSize={11} fontWeight={700} fill="#6d28d9" fontFamily="monospace">Equation: y = -2x + 2</text>
    </svg>
  ),
  14: (
    <svg width="100%" viewBox="0 0 280 200" style={{display:'block',borderRadius:8}}>
      <CoordBase/>
      <line x1={80} y1={200} x2={180} y2={0} stroke="#059669" strokeWidth={2.5}/>
      <circle cx={140} cy={80} r={8} fill="#fbbf24" stroke="#d97706" strokeWidth={2}/>
      <rect x={150} y={58} width={94} height={30} rx={4} fill="#fef9c3" stroke="#fde047" strokeWidth={1}/>
      <text x={197} y={70} textAnchor="middle" fontSize={8} fontWeight={700} fill="#92400e" fontFamily="sans-serif">b = 1: Initial value</text>
      <text x={197} y={82} textAnchor="middle" fontSize={8} fill="#92400e" fontFamily="sans-serif">when input x = 0</text>
      <line x1={140} y1={80} x2={160} y2={80} stroke="#f59e0b" strokeWidth={2}/>
      <line x1={160} y1={80} x2={160} y2={40} stroke="#ef4444" strokeWidth={2}/>
      <rect x={165} y={48} width={90} height={30} rx={4} fill="#fee2e2" stroke="#fca5a5" strokeWidth={1}/>
      <text x={210} y={60} textAnchor="middle" fontSize={8} fontWeight={700} fill="#b91c1c" fontFamily="sans-serif">m = 2: Rate of change</text>
      <text x={210} y={72} textAnchor="middle" fontSize={8} fill="#b91c1c" fontFamily="sans-serif">+2 output per 1 input unit</text>
      <rect x={16} y={150} width={248} height={40} rx={6} fill="#d1fae5"/>
      <text x={140} y={165} textAnchor="middle" fontSize={9} fontWeight={700} fill="#065f46" fontFamily="sans-serif">Slope = rate per unit (always carry units)</text>
      <text x={140} y={182} textAnchor="middle" fontSize={9} fontWeight={700} fill="#065f46" fontFamily="sans-serif">y-intercept = starting/initial value when x = 0</text>
    </svg>
  ),
};

const CONFETTI_COLORS = ['#2563eb', '#f59e0b', '#10b981', '#7c3aed', '#ef4444', '#06b6d4'];

// ─── COMPONENT ────────────────────────────────────────────────────────────────

export default function LinearFunctionsPage() {
  const navigate = useNavigate();
  const { state, dispatch } = useAppContext();
  const hearts    = state.profile.hearts;
  const tokens    = state.profile.tokens;
  const maxHearts = state.profile.maxHearts ?? 5;

  // ── State ──────────────────────────────────────────────────────────────────
  const [activeLesson, setActiveLesson]             = useState(1);
  const [xp, setXp]                                 = useState(0);
  const [activeExample, setActiveExample]           = useState(0);
  const [equationStep, setEquationStep]             = useState(0);
  const [practiceIdx, setPracticeIdx]               = useState(0);
  const [selectedAnswer, setSelectedAnswer]         = useState(null);
  const [showSolution, setShowSolution]             = useState(false);
  const [practiceCorrect, setPracticeCorrect]       = useState(0);
  const [xpPops, setXpPops]                         = useState([]);
  const [answerStreak, setAnswerStreak]             = useState(0);
  const [completedLessons, setCompletedLessons]     = useState(new Set());
  const [completedSections, setCompletedSections]   = useState(new Set([0]));
  const [exampleComplete, setExampleComplete]       = useState([false, false, false]);
  const [practiceDone, setPracticeDone]             = useState(false);
  const [lessonQuizStarted, setLessonQuizStarted]   = useState(false);
  const [lessonQuizIdx, setLessonQuizIdx]           = useState(0);
  const [lessonQuizSelected, setLessonQuizSelected] = useState(null);
  const [lessonQuizScore, setLessonQuizScore]       = useState(0);
  const [lessonQuizDone, setLessonQuizDone]         = useState(false);
  const [heartShopOpen, setHeartShopOpen]           = useState(false);
  const [selectedHeartQty, setSelectedHeartQty]     = useState(1);
  const [showConfetti, setShowConfetti]             = useState(false);
  const [quizModalOpen, setQuizModalOpen]           = useState(false);
  const scrollRef = useRef(null);

  const currentPracticeSet = LESSON_PRACTICE[activeLesson] || LESSON_PRACTICE[1];
  const currentExamples    = LESSON_EXAMPLES[activeLesson]  || LESSON_EXAMPLES[1];
  const lessonInfo         = LESSON_CONTENT[activeLesson]   || LESSON_CONTENT[1];
  const currentLesson      = LESSONS_LIST.find(l => l.id === activeLesson) || LESSONS_LIST[0];
  const currentLessonQuiz  = activeLesson === 15 ? QUIZ_QUESTIONS : (LESSON_QUIZZES[activeLesson] || []);

  // ── Helpers ────────────────────────────────────────────────────────────────
  function addXP(amount) {
    setXp(prev => prev + amount);
    const id = Date.now() + Math.random();
    setXpPops(prev => [...prev, { id, amount }]);
    setTimeout(() => setXpPops(prev => prev.filter(p => p.id !== id)), 2000);
  }

  function loseHeart() {
    dispatch({ type: ACTIONS.ADJUST_HEARTS, payload: { amount: -1 } });
  }

  function openHeartShop() { setSelectedHeartQty(1); setHeartShopOpen(true); }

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
    setPracticeIdx(0);
    setSelectedAnswer(null);
    setShowSolution(false);
    setActiveExample(0);
    setEquationStep(0);
    setPracticeDone(false);
    setExampleComplete([false, false, false]);
    setLessonQuizStarted(false);
    setLessonQuizIdx(0);
    setLessonQuizSelected(null);
    setLessonQuizScore(0);
    setLessonQuizDone(false);
    setQuizModalOpen(false);
    if (scrollRef.current) scrollRef.current.scrollTop = 0;
  }

  function handleExampleTabChange(idx) {
    setActiveExample(idx);
    setEquationStep(0);
  }

  function advanceStep() {
    const ex = currentExamples[activeExample];
    if (equationStep < ex.steps.length - 1) {
      setEquationStep(s => s + 1);
    } else {
      if (!exampleComplete[activeExample]) {
        const updated = [...exampleComplete];
        updated[activeExample] = true;
        setExampleComplete(updated);
        addXP(25);
        setCompletedSections(prev => new Set([...prev, activeExample + 10]));
      }
    }
  }

  function handlePracticeAnswer(idx) {
    if (selectedAnswer !== null || hearts === 0) return;
    setSelectedAnswer(idx);
    const q = currentPracticeSet[practiceIdx];
    if (idx === q.answer) {
      addXP(10 + answerStreak * 2);
      setPracticeCorrect(c => c + 1);
      setAnswerStreak(s => s + 1);
    } else {
      setAnswerStreak(0);
    }
  }

  function nextPractice() {
    if (practiceIdx < currentPracticeSet.length - 1) {
      setPracticeIdx(p => p + 1);
      setSelectedAnswer(null);
      setShowSolution(false);
    } else {
      setPracticeDone(true);
      setCompletedSections(prev => new Set([...prev, 1, 2]));
      addXP(50);
    }
  }

  function handleLessonQuizAnswer(idx) {
    if (lessonQuizSelected !== null || hearts === 0) return;
    setLessonQuizSelected(idx);
    const q = currentLessonQuiz[lessonQuizIdx];
    const tokenKey = `LF::lesson-${activeLesson}::q${lessonQuizIdx}::reward`;
    const heartKey = `LF::lesson-${activeLesson}::q${lessonQuizIdx}::penalty`;
    if (idx === q.answer) {
      addXP(q.xp || 20);
      setLessonQuizScore(s => s + 1);
      dispatch({ type: ACTIONS.CLAIM_SEQUENTIAL_REWARD, payload: { key: tokenKey, tokens: 5 } });
    } else {
      if (!state.profile.rewardClaims?.[heartKey]) {
        loseHeart();
        dispatch({ type: ACTIONS.CLAIM_SEQUENTIAL_REWARD, payload: { key: heartKey } });
      }
    }
  }

  function nextLessonQuizQuestion() {
    if (lessonQuizIdx < currentLessonQuiz.length - 1) {
      setLessonQuizIdx(q => q + 1);
      setLessonQuizSelected(null);
    } else {
      const finalScore = lessonQuizScore + (lessonQuizSelected === currentLessonQuiz[lessonQuizIdx]?.answer ? 1 : 0);
      const passThreshold = activeLesson === 15 ? 15 : 3;
      const passed = finalScore >= passThreshold;
      setLessonQuizDone(true);
      setQuizModalOpen(false);
      if (passed) {
        setCompletedLessons(prev => new Set([...prev, activeLesson]));
        setShowConfetti(true);
        setTimeout(() => setShowConfetti(false), 4000);
      }
    }
  }

  // ── Style helpers ──────────────────────────────────────────────────────────
  const diffColor = d => d === 'Easy' ? '#16a34a' : d === 'Medium' ? '#d97706' : '#dc2626';
  const diffBg    = d => d === 'Easy' ? '#dcfce7'  : d === 'Medium' ? '#fef3c7'  : '#fee2e2';

  const exColor = d => d === 'Basic' ? '#059669' : d === 'Intermediate' ? '#2563eb' : '#7c3aed';
  const exBg    = d => d === 'Basic' ? '#d1fae5' : d === 'Intermediate' ? '#dbeafe' : '#ede9fe';

  function answerBtnStyle(idx, correctIdx, selected) {
    const base = {
      width: '100%', padding: '14px 18px', borderRadius: 12, border: '2px solid #e5e7eb',
      background: '#fff', cursor: selected === null ? 'pointer' : 'default',
      fontFamily: 'Plus Jakarta Sans, sans-serif', fontSize: '0.95rem', fontWeight: 600,
      color: '#1e293b', textAlign: 'left', transition: 'all 0.2s',
    };
    if (selected === null) return base;
    if (idx === correctIdx)                   return { ...base, background: '#dcfce7', borderColor: '#16a34a', color: '#14532d' };
    if (idx === selected && idx !== correctIdx) return { ...base, background: '#fee2e2', borderColor: '#dc2626', color: '#7f1d1d' };
    return { ...base, opacity: 0.5 };
  }

  // ── Confetti dots ──────────────────────────────────────────────────────────
  const confettiDots = Array.from({ length: 20 }, (_, i) => ({
    id: i,
    color: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
    top:  `${10 + Math.random() * 70}%`,
    left: `${5 + Math.random() * 90}%`,
    size: 8 + Math.round(Math.random() * 6),
    delay: `${(Math.random() * 2).toFixed(2)}s`,
  }));

  const heartsNeeded        = maxHearts - hearts;
  const maxAffordableHearts = Math.min(heartsNeeded, Math.floor(tokens / HEART_TOKEN_COST));
  const currentPractice     = currentPracticeSet[practiceIdx];
  const currentExample      = currentExamples[activeExample];
  const currentStep         = currentExample?.steps[equationStep];
  const currentQuizQ        = currentLessonQuiz[lessonQuizIdx];
  const quizPassThreshold   = activeLesson === 15 ? 15 : 3;
  const quizDonePassed      = lessonQuizScore >= quizPassThreshold;

  // ─────────────────────────────────────────────────────────────────────────
  // RENDER
  // ─────────────────────────────────────────────────────────────────────────
  return (
    <div style={{ fontFamily: 'Plus Jakarta Sans, sans-serif', background: '#f1f5f9', minHeight: '100vh' }}>

      {/* ── CSS KEYFRAMES ── */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');
        @keyframes fadeSlideUp { from { opacity:0; transform:translateY(24px); } to { opacity:1; transform:translateY(0); } }
        @keyframes xpBurst { 0% { opacity:1; transform:translateY(0) scale(1); } 100% { opacity:0; transform:translateY(-60px) scale(1.4); } }
        @keyframes stepReveal { from { opacity:0; transform:translateX(-16px); } to { opacity:1; transform:translateX(0); } }
        @keyframes celebPop { 0% { opacity:1; transform:translateY(0) scale(1); } 100% { opacity:0; transform:translateY(-80px) scale(0.5); } }
        @keyframes scaleIn { from { opacity:0; transform:scale(0.8); } to { opacity:1; transform:scale(1); } }
        .lesson-row:not([data-active="true"]):hover { background: #eff6ff !important; }
        .ans-btn:hover { transform:scale(1.01); box-shadow:0 2px 8px rgba(37,99,235,0.12); }
        .step-next-btn:hover { background:#1d4ed8 !important; }
        .tab-btn:hover { background:rgba(37,99,235,0.08) !important; }
      `}</style>

      {/* ════════════════════════════════════════════════════
          A. TOP NAV BAR
      ════════════════════════════════════════════════════ */}
      <nav style={{
        position: 'sticky', top: 0, zIndex: 200,
        background: '#fff', borderBottom: '1px solid #e5e7eb',
        padding: '0 20px', height: 56,
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        boxShadow: '0 1px 4px rgba(0,0,0,0.06)', gap: 12,
      }}>

        {/* LEFT: Logo */}
        <Link to="/courses/math/algebra-1" style={{ textDecoration: 'none', flexShrink: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <img src="/MEMOIMAGE.png" alt="MemoLearning logo" style={{ width: 32, height: 32, objectFit: 'contain', flexShrink: 0 }} />
            <span style={{ fontWeight: 800, fontSize: '0.95rem', color: '#1e293b', letterSpacing: '-0.01em' }}>MemoLearning</span>
          </div>
        </Link>

        {/* CENTER: Stats pills */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'nowrap', overflow: 'hidden' }}>
          {/* Streak */}
          <div style={{ display:'flex', alignItems:'center', gap:5, border:'1.5px solid #e5e7eb', borderRadius:999, padding:'4px 11px', fontSize:'0.78rem', fontWeight:600, color:'#374151', background:'#fff', whiteSpace:'nowrap' }}>
            <span style={{ fontSize:'0.9rem' }}>🔥</span>
            <span style={{ fontWeight:700 }}>{state.profile.streak ?? 0}</span>
            <span style={{ color:'#94a3b8', fontWeight:500 }}>day streak</span>
          </div>
          {/* XP */}
          <div style={{ display:'flex', alignItems:'center', gap:5, border:'1.5px solid #e5e7eb', borderRadius:999, padding:'4px 11px', fontSize:'0.78rem', fontWeight:600, color:'#374151', background:'#fff', whiteSpace:'nowrap' }}>
            <span style={{ fontSize:'0.9rem' }}>⚡</span>
            <span style={{ fontWeight:700 }}>{xp}</span>
            <span style={{ color:'#94a3b8', fontWeight:500 }}>XP</span>
          </div>
          {/* Level */}
          <div style={{ display:'flex', alignItems:'center', gap:5, border:'1.5px solid #e5e7eb', borderRadius:999, padding:'4px 11px', fontSize:'0.78rem', fontWeight:600, color:'#374151', background:'#fff', whiteSpace:'nowrap' }}>
            <span style={{ fontSize:'0.9rem' }}>👤</span>
            <span style={{ fontWeight:700, color:'#374151' }}>Level 1</span>
          </div>
          {/* Tokens */}
          <div style={{ display:'flex', alignItems:'center', gap:5, border:'1.5px solid #f59e0b', borderRadius:999, padding:'4px 11px', fontSize:'0.78rem', fontWeight:600, color:'#374151', background:'#fff', whiteSpace:'nowrap' }}>
            <span style={{ fontSize:'0.9rem' }}>🪙</span>
            <span style={{ fontWeight:700 }}>{tokens}</span>
            <span style={{ color:'#94a3b8', fontWeight:500 }}>tokens</span>
          </div>
          {/* Gems */}
          <div style={{ display:'flex', alignItems:'center', gap:5, border:'1.5px solid #60a5fa', borderRadius:999, padding:'4px 11px', fontSize:'0.78rem', fontWeight:600, color:'#374151', background:'#fff', whiteSpace:'nowrap' }}>
            <span style={{ fontSize:'0.9rem' }}>💎</span>
            <span style={{ fontWeight:700 }}>{state.profile.gems ?? 0}</span>
            <span style={{ color:'#94a3b8', fontWeight:500 }}>gems</span>
          </div>
          {/* Hearts */}
          <div style={{ display:'flex', alignItems:'center', gap:4, border:`1.5px solid ${hearts === 0 ? '#dc2626' : '#fca5a5'}`, borderRadius:999, padding:'4px 11px', background:'#fff', whiteSpace:'nowrap' }}>
            {Array.from({ length: maxHearts }, (_, i) => (
              <span key={i} style={{ fontSize:'0.85rem', lineHeight:1, opacity: i < hearts ? 1 : 0.2 }}>❤️</span>
            ))}
          </div>
        </div>

        {/* RIGHT: Actions */}
        <div style={{ display:'flex', alignItems:'center', gap:8, flexShrink:0 }}>
          <button style={{ width:34, height:34, borderRadius:'50%', border:'none', background:'transparent', cursor:'pointer', display:'flex', alignItems:'center', justifyContent:'center', fontSize:'1.1rem', color:'#64748b' }}>🔔</button>
          <button style={{ width:34, height:34, borderRadius:'50%', border:'none', background:'transparent', cursor:'pointer', display:'flex', alignItems:'center', justifyContent:'center', fontSize:'1.1rem', color:'#64748b' }}>🔍</button>
          <div style={{ width:32, height:32, borderRadius:'50%', background:'linear-gradient(135deg,#7c3aed,#4f46e5)', display:'flex', alignItems:'center', justifyContent:'center', color:'#fff', fontWeight:800, fontSize:'0.82rem', cursor:'pointer', flexShrink:0 }}>P</div>
        </div>
      </nav>

      {/* ════════════════════════════════════════════════════
          B. MAIN LAYOUT
      ════════════════════════════════════════════════════ */}
      <div style={{ display:'flex', gap:24, padding:'24px', alignItems:'flex-start', maxWidth:1280, margin:'0 auto', width:'100%' }}>

        {/* ── LEFT SIDEBAR ── */}
        <div style={{ width:230, flexShrink:0, position:'sticky', top:68, height:'fit-content' }}>
          <div style={{ background:'#fff', borderRadius:16, border:'1px solid #e5e7eb', boxShadow:'0 2px 16px rgba(0,0,0,0.07)', padding:14, display:'flex', flexDirection:'column', gap:10 }}>

            {/* Back button */}
            <Link to="/courses/math/algebra-1" style={{ textDecoration:'none' }}>
              <button style={{ width:'100%', padding:'9px 14px', background:'#f8fafc', border:'1px solid #e2e8f0', borderRadius:10, fontFamily:'Plus Jakarta Sans, sans-serif', fontSize:'0.82rem', fontWeight:600, color:'#475569', cursor:'pointer', textAlign:'left', display:'flex', alignItems:'center', gap:6 }}>
                ← Back to Dashboard
              </button>
            </Link>

            {/* Token card */}
            <div style={{ background:'#f59e0b', borderRadius:12, padding:'13px 16px', display:'flex', alignItems:'center', justifyContent:'center', gap:10 }}>
              <span style={{ fontSize:'1.2rem' }}>🪙</span>
              <span style={{ fontWeight:800, fontSize:'1.5rem', color:'#fff' }}>{tokens}</span>
            </div>

            {/* Hearts card */}
            <button onClick={openHeartShop} style={{ background: hearts === 0 ? '#dc2626' : '#2563eb', borderRadius:12, padding:'11px 14px', display:'flex', alignItems:'center', gap:5, border:'none', cursor:'pointer', width:'100%', transition:'background 0.3s' }}>
              <span style={{ color:'#fff', fontWeight:700, fontSize:'0.85rem', marginRight:2 }}>Hearts:</span>
              {Array.from({ length: maxHearts }, (_, i) => (
                <span key={i} style={{ fontSize:'0.88rem', opacity: i < hearts ? 1 : 0.25 }}>❤️</span>
              ))}
            </button>

            {/* Topics heading */}
            <div style={{ fontWeight:700, fontSize:'0.95rem', color:'#1e293b', paddingTop:2 }}>Topics</div>

            {/* Lesson list */}
            <div style={{ display:'flex', flexDirection:'column', gap:5 }}>
              {LESSONS_LIST.map((lesson, i) => {
                const isDone        = completedLessons.has(lesson.id);
                const isCurrent     = activeLesson === lesson.id;
                const isHeartLocked = hearts === 0 && !isCurrent;
                return (
                  <div
                    key={lesson.id}
                    className={isHeartLocked ? '' : 'lesson-row'}
                    onClick={() => selectLesson(lesson.id)}
                    data-active={isCurrent ? 'true' : undefined}
                    style={{
                      display:'flex', alignItems:'flex-start', gap:10,
                      padding:'10px 12px',
                      background: isCurrent ? '#2563eb' : '#fff',
                      border:`1px solid ${isCurrent ? '#2563eb' : '#e5e7eb'}`,
                      borderRadius:10,
                      cursor: isHeartLocked ? 'not-allowed' : 'pointer',
                      opacity: isHeartLocked ? 0.5 : 1,
                      transition:'background 0.15s',
                    }}
                  >
                    <div style={{ width:24, height:24, borderRadius:'50%', flexShrink:0, marginTop:1, display:'flex', alignItems:'center', justifyContent:'center', fontSize: isHeartLocked ? '0.65rem' : '0.72rem', fontWeight:700, background: isDone ? '#16a34a' : isCurrent ? 'rgba(255,255,255,0.25)' : '#f1f5f9', color: isDone ? '#fff' : isCurrent ? '#fff' : '#64748b' }}>
                      {isHeartLocked ? '🔒' : isDone ? '✓' : i + 1}
                    </div>
                    <div style={{ flex:1, minWidth:0 }}>
                      <div style={{ fontSize:'0.78rem', fontWeight: isCurrent ? 700 : isDone ? 600 : 500, color: isCurrent ? '#fff' : isDone ? '#15803d' : '#374151', lineHeight:1.35 }}>{lesson.title}</div>
                      {isHeartLocked && <div style={{ fontSize:'0.65rem', color:'#dc2626', fontWeight:600, marginTop:2 }}>Locked - no hearts</div>}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* ── RIGHT CONTENT ── */}
        <div style={{ flex:1, minWidth:0, background:'#fff', borderRadius:16, border:'1px solid #e5e7eb', boxShadow:'0 2px 16px rgba(0,0,0,0.07)', overflow:'hidden' }}>

          {/* Progress bar */}
          <div style={{ height:4, background:'#e5e7eb' }}>
            <div style={{ height:'100%', background:'#2563eb', width:`${Math.max(5, (completedLessons.size / LESSONS_LIST.length) * 100)}%`, transition:'width 0.4s' }} />
          </div>

          {/* Scrollable inner */}
          <div ref={scrollRef} style={{ padding:'24px 32px', overflowY:'auto', maxHeight:'calc(100vh - 84px)' }}>

            {/* Breadcrumb */}
            <div style={{ fontSize:'0.82rem', color:'#94a3b8', marginBottom:18 }}>
              Algebra 1 → {currentLesson.title}
            </div>

            {/* Lesson title */}
            <div style={{ display:'flex', alignItems:'center', gap:12, marginBottom:32 }}>
              <span style={{ fontSize:'2rem' }}>📈</span>
              <h1 style={{ margin:0, fontSize:'1.9rem', fontWeight:800, color:'#1e293b' }}>
                {currentLesson.title}
              </h1>
            </div>

            {/* ══ SECTION 1: Core Concept ══ */}
            <div style={{ background:'#fff', borderRadius:16, padding:32, boxShadow:'0 2px 16px rgba(0,0,0,0.07)', border:'1px solid #e5e7eb', animation:'fadeSlideUp 0.5s ease both', marginBottom:32 }}>

              {/* Badges */}
              <div style={{ display:'flex', alignItems:'center', gap:10, marginBottom:18 }}>
                <span style={{ background: lessonInfo.badgeBg, color: lessonInfo.badgeColor, borderRadius:999, padding:'4px 14px', fontSize:'0.8rem', fontWeight:700 }}>
                  📖 {lessonInfo.badge}
                </span>
                {completedSections.has(0) && (
                  <span style={{ background:'#dcfce7', color:'#16a34a', borderRadius:999, padding:'4px 10px', fontSize:'0.78rem', fontWeight:700 }}>✓ Read</span>
                )}
              </div>

              <h2 style={{ margin:'0 0 8px', fontSize:'1.7rem', fontWeight:800, color:'#1e293b' }}>
                {currentLesson.title === 'Final Challenge Quiz' ? 'Final Challenge' : currentLesson.title}
              </h2>
              <p style={{ margin:'0 0 20px', color:'#64748b', fontSize:'0.95rem' }}>{lessonInfo.intro}</p>

              <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:24 }}>
                {/* LEFT: text + boxes */}
                <div>
                  {lessonInfo.paragraphs.map((text, pi) => (
                    <p key={pi} style={{ margin:'0 0 14px', color:'#374151', lineHeight:1.8, fontSize:'0.97rem' }}>{text}</p>
                  ))}

                  {/* Green box */}
                  <div style={{ background:'#f0fdf4', border:'1px solid #86efac', borderRadius:10, padding:'14px 16px', marginBottom:14 }}>
                    <div style={{ fontWeight:700, fontSize:'0.82rem', color:'#166534', marginBottom:8 }}>{lessonInfo.greenTitle}</div>
                    {lessonInfo.greenItems.map(item => (
                      <div key={item} style={{ fontFamily:'monospace', fontSize:'0.97rem', fontWeight:700, color:'#15803d', marginBottom:4 }}>  • {item}</div>
                    ))}
                  </div>

                  {/* Red box */}
                  <div style={{ background:'#fef2f2', border:'1px solid #fca5a5', borderRadius:10, padding:'14px 16px' }}>
                    <div style={{ fontWeight:700, fontSize:'0.82rem', color:'#991b1b', marginBottom:8 }}>{lessonInfo.redTitle}</div>
                    {lessonInfo.redItems.map(item => (
                      <div key={item} style={{ fontFamily:'monospace', fontSize:'0.97rem', fontWeight:700, color:'#dc2626', marginBottom:4 }}>  • {item}</div>
                    ))}
                  </div>
                </div>

                {/* RIGHT: visual + yellow callout */}
                <div>
                  <div style={{ borderRadius:14, marginBottom:16, overflow:'hidden', border:'1px solid #e5e7eb' }}>
                    {LESSON_VISUALS[activeLesson] || null}
                  </div>

                  {/* Yellow callout */}
                  <div style={{ background:'#fef9c3', border:'1px solid #fde047', borderRadius:10, padding:'14px 16px' }}>
                    <div style={{ fontWeight:700, color:'#854d0e', fontSize:'0.85rem', marginBottom:6 }}>💡 {lessonInfo.insightTitle}</div>
                    <p style={{ margin:0, color:'#713f12', fontSize:'0.9rem', lineHeight:1.7 }}>{lessonInfo.insightBody}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* ══ SECTION 2: Step-by-Step Examples ══ */}
            {activeLesson === 15 ? null : <div style={{ background:'#fff', borderRadius:16, padding:32, boxShadow:'0 2px 16px rgba(0,0,0,0.07)', border:'1px solid #e5e7eb', marginBottom:32 }}>
              <div style={{ display:'flex', alignItems:'center', gap:10, marginBottom:18 }}>
                <span style={{ background:'#f0fdf4', color:'#15803d', borderRadius:999, padding:'4px 14px', fontSize:'0.8rem', fontWeight:700 }}>📊 Step-by-Step Examples</span>
              </div>

              {/* Tab buttons */}
              <div style={{ display:'flex', gap:10, flexWrap:'wrap', marginBottom:20 }}>
                {currentExamples.map((ex, idx) => (
                  <button
                    key={ex.title}
                    className="tab-btn"
                    onClick={() => handleExampleTabChange(idx)}
                    style={{
                      borderRadius:999, padding:'9px 16px', fontWeight:700, cursor:'pointer', fontSize:'0.88rem',
                      border: idx === activeExample ? `2px solid ${exColor(ex.difficulty)}` : '1.5px solid #e5e7eb',
                      background: idx === activeExample ? exBg(ex.difficulty) : '#f8fafc',
                      color: idx === activeExample ? exColor(ex.difficulty) : '#475569',
                      transition:'all 0.15s',
                    }}
                  >
                    {exampleComplete[idx] ? '✓ ' : ''}{ex.title}
                  </button>
                ))}
              </div>

              {/* Example display */}
              {currentExample && (
                <div style={{ display:'grid', gridTemplateColumns:'260px 1fr', gap:20 }}>
                  {/* Left: example info */}
                  <div style={{ borderRadius:16, background:exBg(currentExample.difficulty), border:`1px solid ${exColor(currentExample.difficulty)}33`, padding:22 }}>
                    <div style={{ color:exColor(currentExample.difficulty), fontSize:'0.76rem', fontWeight:800, letterSpacing:'.08em', textTransform:'uppercase', marginBottom:8 }}>Example Focus</div>
                    <div style={{ color:'#0f172a', fontWeight:800, fontSize:'1.05rem', marginBottom:12 }}>{currentExample.title}</div>
                    <div style={{ display:'inline-block', background:'#fff', border:`1px solid ${exColor(currentExample.difficulty)}40`, borderRadius:8, padding:'5px 12px', fontSize:'0.78rem', fontWeight:700, color:exColor(currentExample.difficulty), marginBottom:12 }}>
                      {currentExample.difficulty}
                    </div>
                    <div style={{ marginTop:8, fontSize:'0.8rem', color:'#64748b' }}>
                      Step {equationStep + 1} of {currentExample.steps.length}
                    </div>
                    <div style={{ marginTop:6, height:4, background:'#e5e7eb', borderRadius:999, overflow:'hidden' }}>
                      <div style={{ height:'100%', background:exColor(currentExample.difficulty), width:`${((equationStep + 1) / currentExample.steps.length) * 100}%`, transition:'width 0.3s' }} />
                    </div>
                  </div>

                  {/* Right: steps */}
                  <div style={{ display:'flex', flexDirection:'column', gap:0 }}>
                    {currentExample.steps.slice(0, equationStep + 1).map((step, si) => (
                      <div key={si} style={{ border:'1px solid #e5e7eb', borderRadius:14, padding:'16px 18px', background:'#fff', marginBottom:12, animation:'stepReveal 0.3s ease both' }}>
                        <div style={{ display:'flex', alignItems:'center', gap:10, marginBottom:10 }}>
                          <div style={{ width:26, height:26, borderRadius:999, background:'#eff6ff', color:'#2563eb', display:'grid', placeItems:'center', fontWeight:800, fontSize:'0.8rem', flexShrink:0 }}>{si + 1}</div>
                          <div style={{ fontWeight:800, color:'#1f2937' }}>{step.label}</div>
                        </div>
                        <div style={{ color:'#374151', lineHeight:1.8, fontSize:'0.94rem', whiteSpace:'pre-wrap' }}>{step.content}</div>
                      </div>
                    ))}

                    {/* Next / Complete button */}
                    {equationStep < currentExample.steps.length - 1 ? (
                      <button
                        className="step-next-btn"
                        onClick={advanceStep}
                        style={{ alignSelf:'flex-start', background:'#2563eb', color:'#fff', border:'none', borderRadius:12, padding:'11px 22px', fontFamily:'Plus Jakarta Sans, sans-serif', fontSize:'0.88rem', fontWeight:700, cursor:'pointer', transition:'background 0.15s' }}
                      >
                        Next Step →
                      </button>
                    ) : (
                      <div style={{ display:'flex', alignItems:'center', gap:10 }}>
                        <div style={{ background:'#dcfce7', border:'1px solid #86efac', borderRadius:12, padding:'10px 18px', fontWeight:700, color:'#166534', fontSize:'0.88rem' }}>
                          ✓ Example complete! +25 XP
                        </div>
                        {activeExample < currentExamples.length - 1 && (
                          <button onClick={() => handleExampleTabChange(activeExample + 1)} style={{ background:'#f8fafc', border:'1px solid #e5e7eb', borderRadius:12, padding:'10px 16px', fontWeight:700, color:'#475569', cursor:'pointer', fontSize:'0.88rem' }}>
                            Next Example →
                          </button>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>}

            {/* ══ SECTION 3: Practice Check ══ */}
            {activeLesson !== 15 && <div style={{ background:'#fff', borderRadius:16, padding:32, boxShadow:'0 2px 16px rgba(0,0,0,0.07)', border:'1px solid #e5e7eb', marginBottom:32 }}>
              <div style={{ display:'flex', alignItems:'center', gap:10, marginBottom:18 }}>
                <span style={{ background:'#fef3c7', color:'#b45309', borderRadius:999, padding:'4px 14px', fontSize:'0.8rem', fontWeight:700 }}>✏️ Practice Check</span>
              </div>

              {practiceDone ? (
                <div style={{ background:'#f0fdf4', border:'1px solid #86efac', borderRadius:14, padding:24, textAlign:'center', animation:'scaleIn 0.3s ease' }}>
                  <div style={{ fontSize:'2rem', marginBottom:8 }}>🎉</div>
                  <div style={{ fontWeight:800, color:'#166534', fontSize:'1.1rem', marginBottom:6 }}>Practice Complete!</div>
                  <div style={{ color:'#475569', fontSize:'0.92rem' }}>You answered {practiceCorrect} of {currentPracticeSet.length} questions correctly. +50 XP</div>
                </div>
              ) : currentPractice ? (
                <>
                  <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', gap:12, marginBottom:16, flexWrap:'wrap' }}>
                    <div style={{ color:'#64748b', fontWeight:600, fontSize:'0.9rem' }}>Question {practiceIdx + 1} of {currentPracticeSet.length}</div>
                    <div style={{ background: diffBg(currentPractice.difficulty), color: diffColor(currentPractice.difficulty), borderRadius:999, padding:'5px 12px', fontSize:'0.78rem', fontWeight:800 }}>{currentPractice.difficulty}</div>
                  </div>

                  <div style={{ background:'#f8fafc', border:'1px solid #e5e7eb', borderRadius:14, padding:'18px 20px', fontWeight:800, fontSize:'1.02rem', color:'#0f172a', marginBottom:14 }}>
                    {currentPractice.question}
                  </div>

                  <div style={{ display:'grid', gap:10 }}>
                    {currentPractice.choices.map((option, idx) => (
                      <button key={option} className="ans-btn" onClick={() => handlePracticeAnswer(idx)} style={answerBtnStyle(idx, currentPractice.answer, selectedAnswer)}>
                        {option}
                      </button>
                    ))}
                  </div>

                  {selectedAnswer !== null && (
                    <div style={{ marginTop:16, borderRadius:14, padding:'16px 18px', background: selectedAnswer === currentPractice.answer ? '#f0fdf4' : '#fef2f2', border:`1px solid ${selectedAnswer === currentPractice.answer ? '#86efac' : '#fca5a5'}`, animation:'fadeSlideUp 0.3s ease' }}>
                      <div style={{ fontWeight:800, color: selectedAnswer === currentPractice.answer ? '#166534' : '#b91c1c', marginBottom:6 }}>
                        {selectedAnswer === currentPractice.answer ? '✅ Correct!' : '❌ Review the reasoning'}
                      </div>
                      <div style={{ color:'#334155', lineHeight:1.7, fontSize:'0.94rem' }}>{currentPractice.explanation}</div>
                      <button onClick={nextPractice} style={{ marginTop:14, background:'#2563eb', color:'#fff', border:'none', borderRadius:12, padding:'11px 18px', fontFamily:'Plus Jakarta Sans, sans-serif', fontWeight:800, cursor:'pointer', fontSize:'0.88rem' }}>
                        {practiceIdx < currentPracticeSet.length - 1 ? 'Next Practice →' : 'Finish Practice'}
                      </button>
                    </div>
                  )}
                </>
              ) : null}
            </div>}

            {/* ══ SECTION 4: Lesson Quiz Card ══ */}
            <div style={{ background:'#fff', borderRadius:20, padding:'36px 32px', boxShadow:'0 2px 16px rgba(0,0,0,0.07)', border:'1px solid #e5e7eb', marginBottom:32, textAlign:'center' }}>
              {lessonQuizDone ? (
                /* ── Post-quiz result card ── */
                <div style={{ animation:'scaleIn 0.3s ease' }}>
                  <div style={{ fontSize:'3rem', marginBottom:12 }}>{quizDonePassed ? '🏆' : '📚'}</div>
                  <div style={{ background: quizDonePassed ? '#ede9fe' : '#fee2e2', color: quizDonePassed ? '#7c3aed' : '#b91c1c', borderRadius:999, display:'inline-block', padding:'4px 14px', fontSize:'0.8rem', fontWeight:700, marginBottom:14 }}>
                    {quizDonePassed ? (activeLesson === 15 ? '🏆 Final Quiz' : '🗒️ Lesson Quiz') : (activeLesson === 15 ? '🏆 Final Quiz' : '🗒️ Lesson Quiz')}
                  </div>
                  <div style={{ fontSize:'1.5rem', fontWeight:800, color:'#0f172a', marginBottom:8 }}>
                    {quizDonePassed ? 'Quiz Passed!' : 'Keep Practicing!'}
                  </div>
                  <div style={{ color:'#64748b', fontSize:'0.95rem', lineHeight:1.7, marginBottom:6 }}>
                    You scored <strong style={{ color:'#0f172a' }}>{lessonQuizScore}</strong> out of <strong style={{ color:'#0f172a' }}>{currentLessonQuiz.length}</strong>
                  </div>
                  <div style={{ color:'#64748b', fontSize:'0.88rem', marginBottom:24 }}>
                    {quizDonePassed ? 'Great work - lesson unlocked! ✓' : `Score ${quizPassThreshold} or higher to earn your lesson checkmark ✓`}
                  </div>
                  <button
                    onClick={() => { setLessonQuizStarted(false); setLessonQuizIdx(0); setLessonQuizSelected(null); setLessonQuizScore(0); setLessonQuizDone(false); }}
                    style={{ background:'linear-gradient(135deg,#2563eb,#1d4ed8)', color:'#fff', border:'none', borderRadius:999, padding:'14px 32px', fontFamily:'Plus Jakarta Sans, sans-serif', fontWeight:800, cursor:'pointer', fontSize:'0.95rem', boxShadow:'0 4px 16px rgba(37,99,235,0.35)' }}>
                    Retry Quiz →
                  </button>
                </div>
              ) : (
                /* ── Quiz entry card ── */
                <>
                  <div style={{ fontSize:'3.2rem', marginBottom:14 }}>{activeLesson === 15 ? '🏆' : '📝'}</div>
                  <div style={{ background:'#ede9fe', color:'#7c3aed', borderRadius:999, display:'inline-block', padding:'4px 14px', fontSize:'0.8rem', fontWeight:700, marginBottom:16 }}>
                    {activeLesson === 15 ? '🏆 Final Challenge Quiz' : '🗒️ Lesson Quiz'}
                  </div>
                  <div style={{ fontSize:'1.55rem', fontWeight:800, color:'#0f172a', marginBottom:10 }}>
                    {activeLesson === 15 ? 'Linear Functions Final Quiz' : `${currentLesson.title} Quiz`}
                  </div>
                  <div style={{ color:'#64748b', fontSize:'0.93rem', lineHeight:1.7, marginBottom:6 }}>
                    {activeLesson === 15 ? '25 questions catered to the full Linear Functions unit' : `${currentLessonQuiz.length} questions catered to ${currentLesson.title}`}
                  </div>
                  <div style={{ color:'#64748b', fontSize:'0.88rem', marginBottom:28 }}>
                    Score {quizPassThreshold}/{currentLessonQuiz.length} or higher to earn your lesson checkmark ✓
                  </div>
                  <button
                    onClick={() => { setLessonQuizStarted(true); setQuizModalOpen(true); }}
                    style={{ background:'linear-gradient(135deg,#2563eb,#1d4ed8)', color:'#fff', border:'none', borderRadius:999, padding:'15px 36px', fontFamily:'Plus Jakarta Sans, sans-serif', fontWeight:800, cursor:'pointer', fontSize:'1rem', boxShadow:'0 4px 20px rgba(37,99,235,0.4)', transition:'transform 0.15s' }}>
                    Start Quiz →
                  </button>
                </>
              )}
            </div>

          </div>
        </div>
      </div>

      {/* ════════════════════════════════════════════════════
          FULL-SCREEN QUIZ MODAL
      ════════════════════════════════════════════════════ */}
      {quizModalOpen && currentQuizQ && (
        <div style={{ position:'fixed', inset:0, zIndex:800, background:'linear-gradient(135deg, #1e3a8a 0%, #2563eb 55%, #1d4ed8 100%)', display:'flex', flexDirection:'column', fontFamily:'Plus Jakarta Sans, sans-serif' }}>

          {/* Top bar */}
          <div style={{ display:'flex', alignItems:'center', gap:0, padding:'14px 20px', flexShrink:0 }}>
            {/* Close button */}
            <button
              onClick={() => { setQuizModalOpen(false); setLessonQuizStarted(false); setLessonQuizIdx(0); setLessonQuizSelected(null); setLessonQuizScore(0); }}
              style={{ width:36, height:36, borderRadius:'50%', background:'rgba(255,255,255,0.18)', border:'none', color:'#fff', cursor:'pointer', fontSize:'1.1rem', fontWeight:800, display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0 }}>
              ✕
            </button>
            {/* Progress bar */}
            <div style={{ flex:1, margin:'0 16px', height:6, borderRadius:999, background:'rgba(255,255,255,0.25)', overflow:'hidden' }}>
              <div style={{ height:'100%', borderRadius:999, background:'#fff', width:`${((lessonQuizIdx) / currentLessonQuiz.length) * 100}%`, transition:'width 0.4s ease' }} />
            </div>
            {/* Stats pills */}
            <div style={{ display:'flex', alignItems:'center', gap:8, flexShrink:0 }}>
              <div style={{ background:'rgba(255,255,255,0.15)', borderRadius:999, padding:'5px 12px', display:'flex', alignItems:'center', gap:5 }}>
                <span style={{ fontSize:'0.95rem' }}>🪙</span>
                <span style={{ color:'#fff', fontWeight:700, fontSize:'0.9rem' }}>{tokens}</span>
              </div>
              <div style={{ background:'rgba(255,255,255,0.15)', borderRadius:999, padding:'5px 12px', display:'flex', alignItems:'center', gap:5 }}>
                <span style={{ fontSize:'0.95rem' }}>❤️</span>
                <span style={{ color:'#fff', fontWeight:700, fontSize:'0.9rem' }}>{hearts}</span>
              </div>
            </div>
          </div>

          {/* Question content */}
          <div style={{ flex:1, display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', padding:'24px 20px 40px' }}>
            <div style={{ width:'100%', maxWidth:580 }}>
              {/* Counter */}
              <div style={{ textAlign:'center', color:'rgba(255,255,255,0.7)', fontSize:'0.75rem', fontWeight:700, letterSpacing:'0.12em', textTransform:'uppercase', marginBottom:18 }}>
                Question {lessonQuizIdx + 1} of {currentLessonQuiz.length}
              </div>
              {/* Question text */}
              <div style={{ textAlign:'center', color:'#fff', fontWeight:800, fontSize:'1.28rem', lineHeight:1.5, marginBottom:34 }}>
                {currentQuizQ.question}
              </div>
              {/* Answer choices */}
              <div style={{ display:'flex', flexDirection:'column', gap:12 }}>
                {currentQuizQ.choices.map((option, idx) => {
                  const letters = ['A','B','C','D'];
                  let bg = '#fff', borderColor = 'transparent', textColor = '#1e293b', letterBg = '#f1f5f9', letterColor = '#475569';
                  if (lessonQuizSelected !== null) {
                    if (idx === currentQuizQ.answer) {
                      bg = '#dcfce7'; borderColor = '#16a34a'; textColor = '#14532d'; letterBg = '#16a34a'; letterColor = '#fff';
                    } else if (idx === lessonQuizSelected && idx !== currentQuizQ.answer) {
                      bg = '#fee2e2'; borderColor = '#dc2626'; textColor = '#7f1d1d'; letterBg = '#dc2626'; letterColor = '#fff';
                    } else {
                      bg = 'rgba(255,255,255,0.55)'; textColor = '#475569';
                    }
                  }
                  return (
                    <button
                      key={idx}
                      onClick={() => handleLessonQuizAnswer(idx)}
                      disabled={lessonQuizSelected !== null}
                      style={{ display:'flex', alignItems:'center', gap:14, background:bg, border:`2px solid ${borderColor}`, borderRadius:14, padding:'16px 20px', cursor: lessonQuizSelected !== null ? 'default' : 'pointer', textAlign:'left', transition:'all 0.2s', width:'100%', fontFamily:'Plus Jakarta Sans, sans-serif' }}>
                      <div style={{ width:32, height:32, borderRadius:'50%', background:letterBg, color:letterColor, display:'flex', alignItems:'center', justifyContent:'center', fontWeight:800, fontSize:'0.85rem', flexShrink:0 }}>
                        {letters[idx]}
                      </div>
                      <span style={{ fontWeight:600, fontSize:'0.97rem', color:textColor, lineHeight:1.4 }}>{option}</span>
                    </button>
                  );
                })}
              </div>
              {/* Next button */}
              {lessonQuizSelected !== null && (
                <div style={{ marginTop:24, textAlign:'center', animation:'fadeSlideUp 0.25s ease' }}>
                  <button
                    onClick={nextLessonQuizQuestion}
                    style={{ background:'#fff', color:'#1d4ed8', border:'none', borderRadius:999, padding:'14px 40px', fontFamily:'Plus Jakarta Sans, sans-serif', fontWeight:800, cursor:'pointer', fontSize:'1rem', boxShadow:'0 4px 16px rgba(0,0,0,0.2)' }}>
                    {lessonQuizIdx < currentLessonQuiz.length - 1 ? 'Next →' : 'Finish Quiz'}
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ════════════════════════════════════════════════════
          HEART SHOP MODAL
      ════════════════════════════════════════════════════ */}
      {heartShopOpen && (
        <div onClick={() => setHeartShopOpen(false)} style={{ position:'fixed', inset:0, background:'rgba(0,0,0,0.45)', zIndex:500, display:'flex', alignItems:'center', justifyContent:'center', padding:20 }}>
          <div onClick={e => e.stopPropagation()} style={{ background:'#fff', borderRadius:20, padding:'28px 24px', maxWidth:400, width:'100%', boxShadow:'0 24px 64px rgba(0,0,0,0.22)', animation:'scaleIn 0.25s ease', fontFamily:'Plus Jakarta Sans, sans-serif' }}>

            {/* Header */}
            <div style={{ textAlign:'center', marginBottom:20 }}>
              <div style={{ fontSize:48, marginBottom:10, lineHeight:1 }}>❤️</div>
              <h2 style={{ margin:0, fontSize:22, fontWeight:800, color:'#111827', letterSpacing:'-0.01em' }}>Heart Shop</h2>
              <p style={{ margin:'6px 0 0', color:'#6b7280', fontSize:13 }}>Restore your hearts to keep playing.</p>
            </div>

            {/* Stats cards */}
            <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:12, marginBottom:14 }}>
              <div style={{ background:'#eff6ff', border:'1px solid #bfdbfe', borderRadius:14, padding:'14px 16px', textAlign:'center' }}>
                <div style={{ color:'#6b7280', fontSize:11, fontWeight:700, textTransform:'uppercase', letterSpacing:'.07em', marginBottom:6 }}>Current Hearts</div>
                <div style={{ color:'#1d4ed8', fontSize:26, fontWeight:800 }}>{hearts}/{maxHearts}</div>
              </div>
              <div style={{ background:'#fff7ed', border:'1px solid #fed7aa', borderRadius:14, padding:'14px 16px', textAlign:'center' }}>
                <div style={{ color:'#6b7280', fontSize:11, fontWeight:700, textTransform:'uppercase', letterSpacing:'.07em', marginBottom:6 }}>Your Tokens</div>
                <div style={{ display:'flex', alignItems:'center', justifyContent:'center', gap:6, fontSize:26, fontWeight:800, color:'#c2410c' }}>
                  <span style={{ fontSize:20 }}>🪙</span>
                  <span>{tokens}</span>
                </div>
              </div>
            </div>

            {/* Rate row */}
            <div style={{ background:'#f9fafb', border:'1px solid #e5e7eb', borderRadius:14, padding:'12px 16px', marginBottom:14, textAlign:'center', color:'#374151', fontWeight:700, fontSize:15 }}>
              1 Heart = {HEART_TOKEN_COST} Tokens
            </div>

            {/* Status message */}
            {hearts >= maxHearts ? (
              <div style={{ background:'#f0fdf4', border:'1px solid #bbf7d0', borderRadius:14, padding:'12px 16px', color:'#166534', textAlign:'center', fontWeight:700, fontSize:14, marginBottom:16 }}>
                Your hearts are already full.
              </div>
            ) : tokens < HEART_TOKEN_COST ? (
              <div style={{ background:'#fef2f2', border:'1px solid #fecaca', borderRadius:14, padding:'12px 16px', color:'#991b1b', textAlign:'center', fontWeight:600, fontSize:14, marginBottom:16 }}>
                Not enough tokens to buy hearts.
              </div>
            ) : (
              <div style={{ marginBottom:16 }} />
            )}

            {/* Action buttons */}
            <div style={{ display:'flex', gap:10 }}>
              <button
                onClick={() => setHeartShopOpen(false)}
                style={{ flex:1, padding:'13px 0', background:'#f3f4f6', border:'1px solid #e5e7eb', borderRadius:12, fontWeight:700, color:'#374151', cursor:'pointer', fontFamily:'Plus Jakarta Sans, sans-serif', fontSize:14 }}
              >
                Cancel
              </button>
              <button
                onClick={buyHearts}
                disabled={hearts >= maxHearts || tokens < HEART_TOKEN_COST}
                style={{ flex:1.5, padding:'13px 0', background: hearts >= maxHearts || tokens < HEART_TOKEN_COST ? '#d1d5db' : '#2563eb', border:'none', borderRadius:12, fontWeight:800, color: hearts >= maxHearts || tokens < HEART_TOKEN_COST ? '#9ca3af' : '#fff', cursor: hearts >= maxHearts || tokens < HEART_TOKEN_COST ? 'not-allowed' : 'pointer', fontFamily:'Plus Jakarta Sans, sans-serif', fontSize:13 }}
              >
                Buy 1 Heart ({HEART_TOKEN_COST} tokens)
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ════════════════════════════════════════════════════
          XP POPS
      ════════════════════════════════════════════════════ */}
      {xpPops.map(pop => (
        <div key={pop.id} style={{ position:'fixed', top:'20%', right:32, zIndex:999, background:'#fef9c3', border:'2px solid #fde047', borderRadius:999, padding:'8px 16px', fontWeight:800, color:'#854d0e', fontSize:'1rem', pointerEvents:'none', animation:'xpBurst 2s ease forwards' }}>
          +{pop.amount} XP ⚡
        </div>
      ))}

      {/* ════════════════════════════════════════════════════
          CONFETTI
      ════════════════════════════════════════════════════ */}
      {showConfetti && confettiDots.map(dot => (
        <div key={dot.id} style={{ position:'fixed', top:dot.top, left:dot.left, width:dot.size, height:dot.size, borderRadius:'50%', background:dot.color, zIndex:998, pointerEvents:'none', animation:`celebPop 1.5s ${dot.delay} ease forwards` }} />
      ))}

    </div>
  );
}
