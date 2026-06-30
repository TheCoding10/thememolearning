import { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext.jsx';
import { ACTIONS } from '../context/appReducer.js';
import { HEART_TOKEN_COST, HEART_REGEN_MS } from '../data/constants.js';

// ─── CONSTANTS ───────────────────────────────────────────────────────────────

const LESSONS_LIST = [
  { id: 1,  title: 'Introduction to Inequalities',      xp: 50,  done: true  },
  { id: 2,  title: 'One-Step Inequalities',             xp: 50,  done: false },
  { id: 3,  title: 'Two-Step Inequalities',             xp: 75,  done: false },
  { id: 4,  title: 'Multi-Step Inequalities',           xp: 75,  done: false },
  { id: 5,  title: 'Compound Inequalities',             xp: 100, done: false },
  { id: 6,  title: 'Absolute Value Inequalities',       xp: 100, done: false },
  { id: 7,  title: 'Graphing on a Number Line',         xp: 100, done: false },
  { id: 8,  title: 'Graphing Linear Inequalities',      xp: 125, done: false },
  { id: 9,  title: 'Systems of Inequalities',           xp: 125, done: false },
  { id: 10, title: 'Word Problems with Inequalities',   xp: 150, done: false },
  { id: 11, title: 'Final Challenge Quiz',              xp: 200, done: false },
];

const LESSON_EXAMPLES = {
  1: [
    { title: 'Greater Than', equation: 'x > 3', color: '#2563eb', steps: [
      { eq: 'x > 3',        action: 'Start with the inequality',     note: 'An inequality says one side is larger or smaller than the other.', changed: null },
      { eq: 'x > 3',        action: 'Read it: x is greater than 3',  note: 'x can be 4, 5, 100 - any number MORE than 3. Not 3 itself!',       changed: null },
      { eq: 'x ∈ (3, ∞)',   action: '✓ Solution: all numbers > 3',   note: 'On a number line: open circle at 3, arrow pointing right.',         changed: 'open circle' },
    ]},
    { title: 'Less Than or Equal To', equation: 'x ≤ 7', color: '#7c3aed', steps: [
      { eq: 'x ≤ 7',        action: 'Start with the inequality',     note: 'The ≤ symbol means "less than OR equal to".',                      changed: null },
      { eq: 'x ≤ 7',        action: 'x can equal 7 or be below it',  note: 'x can be 7, 6, 0, −10 - anything 7 or less.',                      changed: null },
      { eq: 'x ∈ (−∞, 7]',  action: '✓ Solution: all numbers ≤ 7',  note: 'On a number line: closed (filled) circle at 7, arrow pointing left.', changed: 'closed circle' },
    ]},
    { title: 'Solving a Basic Inequality', equation: 'x + 2 > 5', color: '#059669', steps: [
      { eq: 'x + 2 > 5',    action: 'Start with the inequality',     note: 'Treat it like an equation - do the same to both sides.',           changed: null },
      { eq: 'x + 2 − 2 > 5 − 2', action: 'Subtract 2 from both sides', note: 'This isolates x.',                                             changed: '− 2' },
      { eq: 'x > 3',        action: '✓ Solution!',                   note: 'Check: try x = 4 → 4 + 2 = 6 > 5 ✓',                             changed: 'x > 3' },
    ]},
  ],
  2: [
    { title: 'Addition Inequality', equation: 'x + 4 > 9', color: '#2563eb', steps: [
      { eq: 'x + 4 > 9',       action: 'Start with the inequality', note: 'Undo the +4 by subtracting 4 from both sides.',         changed: null },
      { eq: 'x + 4 − 4 > 9 − 4', action: 'Subtract 4 from both sides', note: 'Same step as solving equations.',                   changed: '− 4' },
      { eq: 'x > 5',           action: '✓ Solution!',               note: 'All numbers greater than 5. Open circle at 5, arrow right.', changed: 'x > 5' },
    ]},
    { title: 'Subtraction Inequality', equation: 'x − 3 ≤ 8', color: '#7c3aed', steps: [
      { eq: 'x − 3 ≤ 8',       action: 'Start with the inequality', note: 'Add 3 to both sides to undo the subtraction.',          changed: null },
      { eq: 'x − 3 + 3 ≤ 8 + 3', action: 'Add 3 to both sides',   note: 'Isolating x.',                                           changed: '+ 3' },
      { eq: 'x ≤ 11',          action: '✓ Solution!',               note: 'All numbers ≤ 11. Closed circle at 11, arrow left.',    changed: 'x ≤ 11' },
    ]},
    { title: 'Division - Flip the Sign!', equation: '−2x > 8', color: '#dc2626', steps: [
      { eq: '−2x > 8',         action: 'Start with the inequality', note: 'To isolate x, divide both sides by −2.',                changed: null },
      { eq: '−2x ÷ (−2) > 8 ÷ (−2)', action: '⚠️ Dividing by a NEGATIVE - flip the sign!', note: 'CRITICAL RULE: whenever you multiply or divide by a negative number, reverse the inequality symbol.', changed: 'flip >' },
      { eq: 'x < −4',          action: '✓ Solution!',               note: 'Notice > became <. Check: x = −5 → −2(−5) = 10 > 8 ✓', changed: 'x < −4' },
    ]},
  ],
  3: [
    { title: 'Two-Step: Add then Divide', equation: '2x + 3 > 11', color: '#2563eb', steps: [
      { eq: '2x + 3 > 11',     action: 'Start with the inequality', note: 'Two steps needed - undo addition first, then division.', changed: null },
      { eq: '2x > 8',          action: 'Subtract 3 from both sides', note: '11 − 3 = 8.',                                         changed: '− 3' },
      { eq: 'x > 4',           action: '✓ Divide both sides by 2',  note: 'No sign flip - dividing by positive 2.',               changed: 'x > 4' },
    ]},
    { title: 'Two-Step: Subtract then Divide', equation: '3x − 5 ≤ 10', color: '#7c3aed', steps: [
      { eq: '3x − 5 ≤ 10',    action: 'Start with the inequality',  note: 'Undo subtraction first.',                              changed: null },
      { eq: '3x ≤ 15',         action: 'Add 5 to both sides',        note: '10 + 5 = 15.',                                        changed: '+ 5' },
      { eq: 'x ≤ 5',           action: '✓ Divide both sides by 3',   note: 'All values of x that are 5 or less.',                 changed: 'x ≤ 5' },
    ]},
    { title: 'Two-Step with Negative - Flip!', equation: '−4x + 2 ≥ −14', color: '#dc2626', steps: [
      { eq: '−4x + 2 ≥ −14',   action: 'Start with the inequality', note: 'Subtract 2 first.',                                   changed: null },
      { eq: '−4x ≥ −16',       action: 'Subtract 2 from both sides', note: '−14 − 2 = −16.',                                    changed: '− 2' },
      { eq: 'x ≤ 4',           action: '✓ Divide by −4 - FLIP sign!', note: 'Dividing by −4 reverses ≥ to ≤. Check: x=4 → −4(4)+2=−14 ≥ −14 ✓', changed: 'x ≤ 4' },
    ]},
  ],
  4: [
    { title: 'Combine Like Terms First', equation: '5x + 3 − 2x > 12', color: '#2563eb', steps: [
      { eq: '5x + 3 − 2x > 12', action: 'Combine like terms',       note: '5x − 2x = 3x.',                                      changed: null },
      { eq: '3x + 3 > 12',      action: 'Subtract 3 from both sides', note: '12 − 3 = 9.',                                      changed: '3x' },
      { eq: 'x > 3',            action: '✓ Divide both sides by 3',  note: 'All values greater than 3.',                         changed: 'x > 3' },
    ]},
    { title: 'Distribute First', equation: '2(x + 4) ≤ 20', color: '#7c3aed', steps: [
      { eq: '2(x + 4) ≤ 20',   action: 'Distribute the 2',          note: '2 × x = 2x, 2 × 4 = 8.',                            changed: null },
      { eq: '2x + 8 ≤ 20',      action: 'Subtract 8 from both sides', note: '20 − 8 = 12.',                                     changed: 'distribute' },
      { eq: 'x ≤ 6',            action: '✓ Divide both sides by 2',  note: 'All values of x that are 6 or less.',               changed: 'x ≤ 6' },
    ]},
    { title: 'Distribute + Combine', equation: '3(x − 2) + 4 ≥ 10', color: '#059669', steps: [
      { eq: '3(x − 2) + 4 ≥ 10', action: 'Distribute the 3',        note: '3x − 6 + 4.',                                       changed: null },
      { eq: '3x − 2 ≥ 10',       action: 'Combine −6 + 4 = −2, add 2', note: '10 + 2 = 12.',                                    changed: 'combine' },
      { eq: 'x ≥ 4',             action: '✓ Divide both sides by 3', note: 'All values of x that are 4 or greater.',            changed: 'x ≥ 4' },
    ]},
  ],
  5: [
    { title: 'AND Compound Inequality', equation: '−1 < x < 5', color: '#2563eb', steps: [
      { eq: '−1 < x < 5',      action: 'Read: x is between −1 and 5', note: 'x must satisfy BOTH conditions at the same time.',  changed: null },
      { eq: '−1 < x AND x < 5', action: 'Split into two inequalities', note: 'x > −1 and x < 5 - both must be true.',           changed: 'AND' },
      { eq: 'x ∈ (−1, 5)',      action: '✓ Graph: open circles at −1 and 5', note: 'Shade the region BETWEEN the two values.',    changed: 'shaded between' },
    ]},
    { title: 'OR Compound Inequality', equation: 'x < −2  OR  x > 4', color: '#7c3aed', steps: [
      { eq: 'x < −2 OR x > 4', action: 'Read: x satisfies either condition', note: 'x only needs to satisfy ONE of the two.',  changed: null },
      { eq: 'x < −2 OR x > 4', action: 'Graph both on number line',  note: 'Two arrows pointing outward - away from each other.', changed: 'OR' },
      { eq: 'x ∈ (−∞,−2) ∪ (4,∞)', action: '✓ Two separate regions', note: 'Any number to the left of −2 or to the right of 4.', changed: 'two regions' },
    ]},
    { title: 'Solving an AND Inequality', equation: '1 ≤ 2x + 3 ≤ 9', color: '#059669', steps: [
      { eq: '1 ≤ 2x + 3 ≤ 9',  action: 'Subtract 3 from ALL three parts', note: 'Whatever you do to one part, do to all three.', changed: null },
      { eq: '−2 ≤ 2x ≤ 6',     action: 'After subtracting 3',          note: '1−3=−2 and 9−3=6.',                              changed: '− 3' },
      { eq: '−1 ≤ x ≤ 3',      action: '✓ Divide all parts by 2',      note: 'x is between −1 and 3, inclusive.',              changed: '−1 ≤ x ≤ 3' },
    ]},
  ],
  6: [
    { title: '|x| < 4  →  AND', equation: '|x| < 4', color: '#2563eb', steps: [
      { eq: '|x| < 4',         action: 'Absolute value "less than" rule', note: '|x| < a means −a < x < a.',                   changed: null },
      { eq: '−4 < x < 4',      action: 'Rewrite as compound AND',       note: 'x must be within 4 units of 0 in either direction.', changed: '−4 < x < 4' },
      { eq: 'x ∈ (−4, 4)',     action: '✓ Open circles at −4 and 4',    note: 'Check: |3| = 3 < 4 ✓',                          changed: 'solution' },
    ]},
    { title: '|x| ≥ 3  →  OR', equation: '|x| ≥ 3', color: '#7c3aed', steps: [
      { eq: '|x| ≥ 3',         action: 'Absolute value "greater than" rule', note: '|x| ≥ a means x ≤ −a OR x ≥ a.',          changed: null },
      { eq: 'x ≤ −3 OR x ≥ 3', action: 'Rewrite as compound OR',        note: 'x is 3 or more units from 0.',                  changed: 'OR' },
      { eq: 'x ∈ (−∞,−3] ∪ [3,∞)', action: '✓ Closed circles at ±3',  note: 'Check: |−4| = 4 ≥ 3 ✓',                        changed: 'solution' },
    ]},
    { title: 'Solving |x − 2| < 5', equation: '|x − 2| < 5', color: '#059669', steps: [
      { eq: '|x − 2| < 5',     action: 'Apply the < rule',              note: '−5 < x − 2 < 5.',                               changed: null },
      { eq: '−5 < x − 2 < 5',  action: 'Add 2 to all three parts',      note: 'Isolate x in the middle.',                       changed: '+ 2' },
      { eq: '−3 < x < 7',      action: '✓ Solution!',                   note: 'Check: x = 0 → |0−2| = 2 < 5 ✓',               changed: '−3 < x < 7' },
    ]},
  ],
  7: [
    { title: 'Open Circle (strict)', equation: 'x > 2', color: '#2563eb', steps: [
      { eq: 'x > 2',           action: 'Strict inequality - does NOT include 2', note: 'The > symbol means "greater than" but not equal.', changed: null },
      { eq: '○ at 2',          action: 'Draw an OPEN circle at 2',       note: 'Open = not included. The point itself is empty.',  changed: 'open ○' },
      { eq: '→ arrow right',   action: '✓ Shade/arrow to the right',    note: 'All numbers to the right of 2 are solutions.',    changed: 'shade right' },
    ]},
    { title: 'Closed Circle (inclusive)', equation: 'x ≤ −1', color: '#7c3aed', steps: [
      { eq: 'x ≤ −1',          action: 'Includes −1 (≤ means or equal to)', note: 'The ≤ symbol means "less than or equal to".',  changed: null },
      { eq: '● at −1',         action: 'Draw a CLOSED (filled) circle at −1', note: 'Filled = included. The point itself is a solution.', changed: 'closed ●' },
      { eq: '← arrow left',   action: '✓ Shade/arrow to the left',     note: 'All numbers to the left of −1, including −1.',    changed: 'shade left' },
    ]},
    { title: 'Compound Graph', equation: '−3 ≤ x < 2', color: '#059669', steps: [
      { eq: '−3 ≤ x < 2',      action: 'Two boundaries: −3 and 2',      note: '−3 is included (≤), 2 is NOT included (<).',      changed: null },
      { eq: '● at −3,  ○ at 2', action: 'Closed circle at −3, open at 2', note: 'Mixed: one endpoint included, one not.',         changed: '● and ○' },
      { eq: 'shade between',    action: '✓ Shade the region between them', note: 'Only the segment from −3 to 2 (not including 2).', changed: 'shaded segment' },
    ]},
  ],
  8: [
    { title: 'y > x + 1 (dashed, shade above)', equation: 'y > x + 1', color: '#2563eb', steps: [
      { eq: 'y > x + 1',        action: 'Graph the boundary line y = x + 1', note: 'Use a DASHED line because > is strict (not equal).', changed: null },
      { eq: 'dashed line',       action: 'Test a point - try (0, 0)',   note: '0 > 0 + 1 → 0 > 1 is FALSE. Shade the OPPOSITE side.', changed: 'dashed' },
      { eq: 'shade above line',  action: '✓ Shade above the dashed line', note: 'Any point above y = x + 1 satisfies y > x + 1.',  changed: 'shade above' },
    ]},
    { title: 'y ≤ 2x − 3 (solid, shade below)', equation: 'y ≤ 2x − 3', color: '#7c3aed', steps: [
      { eq: 'y ≤ 2x − 3',       action: 'Graph y = 2x − 3 as SOLID line', note: 'Solid because ≤ includes the boundary.',          changed: null },
      { eq: 'solid line',        action: 'Test (0, 0): 0 ≤ 2(0) − 3 = −3', note: '0 ≤ −3 is FALSE. Shade the OPPOSITE side (below).', changed: 'solid' },
      { eq: 'shade below line',  action: '✓ Shade below the solid line', note: 'Check (0, −4): −4 ≤ −3 ✓ Correct side.',           changed: 'shade below' },
    ]},
    { title: 'y ≥ −x + 4 (solid, shade above)', equation: 'y ≥ −x + 4', color: '#059669', steps: [
      { eq: 'y ≥ −x + 4',       action: 'Graph y = −x + 4 as SOLID line', note: 'Slope is −1, y-intercept is 4.',                  changed: null },
      { eq: 'solid line',        action: 'Test (0, 0): 0 ≥ −0 + 4 = 4',  note: '0 ≥ 4 is FALSE. Shade opposite side (above the line).', changed: 'solid' },
      { eq: 'shade above line',  action: '✓ Shade above the solid line', note: 'Check (0, 5): 5 ≥ 4 ✓ Correct.',                   changed: 'shade above' },
    ]},
  ],
  9: [
    { title: 'System: y > x  and  y < 4', equation: 'y > x  and  y < 4', color: '#2563eb', steps: [
      { eq: 'y > x  AND  y < 4', action: 'Graph both inequalities',      note: 'Graph y = x (dashed) shade above; y = 4 (dashed) shade below.', changed: null },
      { eq: 'overlapping region', action: 'Find where shading overlaps',  note: 'The solution is the region satisfying BOTH at once.', changed: 'overlap' },
      { eq: '✓ Solution region', action: 'The overlap is the answer',    note: 'Any point in the overlap satisfies the whole system.', changed: 'solution region' },
    ]},
    { title: 'System: y ≥ 2x − 1  and  y ≤ −x + 5', equation: 'y ≥ 2x−1  and  y ≤ −x+5', color: '#7c3aed', steps: [
      { eq: 'y ≥ 2x − 1',       action: 'Graph line 1 (solid, shade above)', note: 'Slope 2, y-intercept −1. ≥ means solid line.', changed: null },
      { eq: 'y ≤ −x + 5',       action: 'Graph line 2 (solid, shade below)', note: 'Slope −1, y-intercept 5. ≤ means solid line.',  changed: null },
      { eq: '✓ Overlap region',  action: 'The wedge-shaped overlap is the solution', note: 'The two lines intersect at (2, 3).',     changed: 'overlap' },
    ]},
    { title: 'No Solution System', equation: 'y > 3  and  y < 1', color: '#dc2626', steps: [
      { eq: 'y > 3  AND  y < 1', action: 'Graph both inequalities',      note: 'y must be above 3 AND below 1 at the same time.', changed: null },
      { eq: 'no overlap',        action: 'Shade y > 3 (above) and y < 1 (below)', note: 'The two regions never touch. No overlap!', changed: 'no overlap' },
      { eq: '✗ No Solution',     action: 'No point satisfies both',      note: 'A number cannot be greater than 3 AND less than 1 simultaneously.', changed: 'no solution' },
    ]},
  ],
  10: [
    { title: 'Budget Problem', equation: '8b ≤ 50', color: '#2563eb', steps: [
      { eq: 'b = books, cost = $8 each', action: 'Define the variable',  note: 'You have $50 total. Each book costs $8.',          changed: null },
      { eq: '8b ≤ 50',           action: 'Write the inequality',         note: 'Total cost must be AT MOST $50.',                  changed: '8b ≤ 50' },
      { eq: 'b ≤ 6.25 → b ≤ 6', action: '✓ Divide: b ≤ 6.25, round down', note: 'You can buy at most 6 books (must be whole number).', changed: 'b ≤ 6' },
    ]},
    { title: 'Minimum Average Score', equation: '(85 + 92 + x) / 3 ≥ 90', color: '#7c3aed', steps: [
      { eq: '(85 + 92 + x) / 3 ≥ 90', action: 'Write the inequality', note: 'Average of three tests must be at least 90.',        changed: null },
      { eq: '177 + x ≥ 270',    action: 'Multiply both sides by 3',    note: '90 × 3 = 270.',                                     changed: '× 3' },
      { eq: 'x ≥ 93',           action: '✓ Subtract 177',              note: 'You need at least 93 on the third test.',           changed: 'x ≥ 93' },
    ]},
    { title: 'Age Restriction', equation: 'a ≥ 18', color: '#059669', steps: [
      { eq: 'Must be at least 18', action: 'Identify the condition',     note: '"At least 18" means 18 or older.',                 changed: null },
      { eq: 'a ≥ 18',           action: 'Write the inequality',         note: 'a = age in years.',                                changed: 'a ≥ 18' },
      { eq: '✓ a ∈ [18, ∞)',   action: 'All ages 18 and above',        note: 'Closed circle at 18, arrow to the right.',          changed: 'solution' },
    ]},
  ],
};

const LESSON_PRACTICE = {
  1: [
    { q: 'Which symbol means "less than or equal to"?', options: ['<', '>', '≤', '≥'], correct: 2, difficulty: 'Easy' },
    { q: 'Is x = 3 a solution to x > 3?', options: ['Yes', 'No, 3 is not included', 'Only if x is positive', 'Yes, because 3 = 3'], correct: 1, difficulty: 'Easy' },
    { q: 'Solve: x + 5 > 9', options: ['x > 4', 'x > 14', 'x < 4', 'x = 4'], correct: 0, difficulty: 'Easy' },
    { q: 'What circle do you use for x ≤ 4 on a number line?', options: ['Open circle', 'Closed circle', 'No circle', 'Dashed circle'], correct: 1, difficulty: 'Easy' },
  ],
  2: [
    { q: 'Solve: x − 6 > 2', options: ['x > 8', 'x > −4', 'x < 8', 'x > 4'], correct: 0, difficulty: 'Easy' },
    { q: 'Solve: 4x ≤ 20', options: ['x ≤ 5', 'x ≤ 80', 'x ≥ 5', 'x ≤ 16'], correct: 0, difficulty: 'Easy' },
    { q: 'Solve: −3x > 12 (watch the sign!)', options: ['x > −4', 'x < −4', 'x > 4', 'x < 4'], correct: 1, difficulty: 'Medium' },
    { q: 'Solve: x/5 ≥ 3', options: ['x ≥ 15', 'x ≥ 8', 'x ≤ 15', 'x ≥ 0.6'], correct: 0, difficulty: 'Medium' },
  ],
  3: [
    { q: 'Solve: 2x + 1 > 7', options: ['x > 3', 'x > 4', 'x > 8', 'x > 6'], correct: 0, difficulty: 'Easy' },
    { q: 'Solve: 3x − 4 ≤ 11', options: ['x ≤ 5', 'x ≤ 7', 'x ≤ 3', 'x ≤ 15'], correct: 0, difficulty: 'Medium' },
    { q: 'Solve: −2x + 6 ≥ 14', options: ['x ≥ −4', 'x ≤ −4', 'x ≥ 4', 'x ≤ 4'], correct: 1, difficulty: 'Medium' },
    { q: 'Solve: 5x + 3 < 28', options: ['x < 5', 'x < 6', 'x < 25', 'x < 31'], correct: 0, difficulty: 'Hard' },
  ],
  4: [
    { q: 'Simplify 4x − x + 2 > 11', options: ['3x > 9, x > 3', '5x > 9', '3x > 13', '4x > 9'], correct: 0, difficulty: 'Medium' },
    { q: 'Solve: 3(x + 2) ≤ 18', options: ['x ≤ 4', 'x ≤ 6', 'x ≤ 16', 'x ≤ 2'], correct: 0, difficulty: 'Medium' },
    { q: 'Solve: 2(x − 1) + 4 ≥ 8', options: ['x ≥ 3', 'x ≥ 2', 'x ≥ 5', 'x ≥ 1'], correct: 0, difficulty: 'Medium' },
    { q: 'Solve: 5x + 2 − 3x < 12', options: ['x < 5', 'x < 7', 'x < 3', 'x < 10'], correct: 0, difficulty: 'Hard' },
  ],
  5: [
    { q: 'Solve: −2 < x + 1 < 5', options: ['−3 < x < 4', '−1 < x < 6', '−3 < x < 6', '−2 < x < 4'], correct: 0, difficulty: 'Medium' },
    { q: 'Which describes "x < −1 OR x > 3"?', options: ['AND inequality', 'OR inequality', 'Absolute value', 'Equation'], correct: 1, difficulty: 'Easy' },
    { q: 'Solve: 0 ≤ 3x − 6 ≤ 12', options: ['2 ≤ x ≤ 6', '6 ≤ x ≤ 18', '−2 ≤ x ≤ 2', '0 ≤ x ≤ 4'], correct: 0, difficulty: 'Hard' },
    { q: 'The solution to an AND inequality is the...', options: ['Union of both sets', 'Intersection of both sets', 'Empty set', 'All real numbers'], correct: 1, difficulty: 'Medium' },
  ],
  6: [
    { q: 'Solve: |x| < 6', options: ['−6 < x < 6', 'x > 6 or x < −6', 'x < 6', 'x > −6'], correct: 0, difficulty: 'Easy' },
    { q: 'Solve: |x| > 2', options: ['−2 < x < 2', 'x > 2 or x < −2', 'x > 2', 'x < −2'], correct: 1, difficulty: 'Easy' },
    { q: 'Solve: |x + 3| ≤ 5', options: ['−8 ≤ x ≤ 2', '−2 ≤ x ≤ 8', 'x ≤ 2', 'x ≥ −8'], correct: 0, difficulty: 'Medium' },
    { q: '|x − 1| > 4 gives...', options: ['x > 5 or x < −3', '−3 < x < 5', 'x > 3', 'x < −3'], correct: 0, difficulty: 'Hard' },
  ],
  7: [
    { q: 'x ≥ −2 on a number line uses a...', options: ['Open circle, arrow right', 'Closed circle, arrow right', 'Open circle, arrow left', 'Closed circle, arrow left'], correct: 1, difficulty: 'Easy' },
    { q: 'x < 5 uses which circle?', options: ['Open', 'Closed', 'Either', 'Neither'], correct: 0, difficulty: 'Easy' },
    { q: 'Which graph shows −1 < x ≤ 4?', options: ['Open at −1, closed at 4, shaded between', 'Closed at both, shaded between', 'Open at both, shaded between', 'Closed at −1, open at 4'], correct: 0, difficulty: 'Medium' },
    { q: 'A closed circle at x = 3 with arrow right represents...', options: ['x > 3', 'x < 3', 'x ≥ 3', 'x ≤ 3'], correct: 2, difficulty: 'Medium' },
  ],
  8: [
    { q: 'For y > x + 2, the boundary line is...', options: ['Solid', 'Dashed', 'Dotted', 'Bold'], correct: 1, difficulty: 'Easy' },
    { q: 'For y ≤ 3x − 1, you shade...', options: ['Above the line', 'Below the line', 'Left of the line', 'On the line only'], correct: 1, difficulty: 'Medium' },
    { q: 'Test point (0,0) in y < x − 4: 0 < −4 is false, so shade...', options: ['Above the line', 'Below the line', 'The line itself', 'Through origin'], correct: 0, difficulty: 'Hard' },
    { q: 'y ≥ 2x uses which line?', options: ['Dashed, shade above', 'Solid, shade above', 'Solid, shade below', 'Dashed, shade below'], correct: 1, difficulty: 'Medium' },
  ],
  9: [
    { q: 'The solution to a system of inequalities is...', options: ['The union of all shaded regions', 'The intersection (overlap) of all shaded regions', 'Only points on the boundary lines', 'An empty set always'], correct: 1, difficulty: 'Easy' },
    { q: 'If two shaded regions do not overlap, the system has...', options: ['One solution', 'Infinitely many solutions', 'No solution', 'Two solutions'], correct: 2, difficulty: 'Medium' },
    { q: 'To solve a system of inequalities you must...', options: ['Graph each inequality and find the overlap', 'Add the inequalities', 'Only solve the first one', 'Multiply the inequalities'], correct: 0, difficulty: 'Medium' },
    { q: 'A point on the boundary of a ≥ inequality is...', options: ['Not a solution', 'Part of the solution', 'Only sometimes a solution', 'Outside the solution'], correct: 1, difficulty: 'Hard' },
  ],
  10: [
    { q: 'Translate: "A number is at most 15"', options: ['x > 15', 'x < 15', 'x ≤ 15', 'x ≥ 15'], correct: 2, difficulty: 'Easy' },
    { q: 'You earn $12/hr and want at least $96. How many hours (h)?', options: ['h ≥ 8', 'h > 8', 'h ≤ 8', 'h < 8'], correct: 0, difficulty: 'Medium' },
    { q: '"No more than 30" means...', options: ['x ≥ 30', 'x > 30', 'x ≤ 30', 'x < 30'], correct: 2, difficulty: 'Easy' },
    { q: 'A box holds at most 50 lbs. You have boxes of 8 lbs each. Max boxes (b)?', options: ['b ≤ 6', 'b ≤ 7', 'b ≥ 6', 'b < 6'], correct: 0, difficulty: 'Hard' },
  ],
};

const LESSON_QUIZZES = {
  1: [
    { q: 'What does x ≥ 5 mean?', options: ['x is less than 5', 'x is greater than 5', 'x is 5 or greater', 'x equals 5'], correct: 2, xp: 15 },
    { q: 'Solve: x − 3 > 1', options: ['x > 4', 'x > −2', 'x < 4', 'x = 4'], correct: 0, xp: 15 },
    { q: 'Which is NOT a solution to x > 2?', options: ['3', '5', '2', '100'], correct: 2, xp: 15 },
    { q: 'An open circle on a number line means...', options: ['The value IS included', 'The value is NOT included', 'The value equals zero', 'The direction reverses'], correct: 1, xp: 20 },
    { q: 'Solve: x + 7 ≤ 10', options: ['x ≤ 3', 'x ≤ 17', 'x ≥ 3', 'x = 3'], correct: 0, xp: 20 },
  ],
  2: [
    { q: 'Solve: x + 3 < 8', options: ['x < 5', 'x < 11', 'x > 5', 'x < 3'], correct: 0, xp: 15 },
    { q: 'Solve: 3x > 21', options: ['x > 7', 'x > 63', 'x < 7', 'x > 18'], correct: 0, xp: 15 },
    { q: 'When dividing an inequality by a negative number, you must...', options: ['Keep the sign the same', 'Flip the inequality sign', 'Add the negative', 'Square both sides'], correct: 1, xp: 20 },
    { q: 'Solve: −5x ≤ 25', options: ['x ≤ −5', 'x ≥ −5', 'x ≤ 5', 'x ≥ 5'], correct: 1, xp: 20 },
    { q: 'Solve: x/4 > 3', options: ['x > 12', 'x > 7', 'x > 0.75', 'x < 12'], correct: 0, xp: 20 },
  ],
  3: [
    { q: 'Solve: 2x + 4 > 10', options: ['x > 3', 'x > 7', 'x > 14', 'x > 1'], correct: 0, xp: 15 },
    { q: 'Solve: 4x − 8 ≤ 12', options: ['x ≤ 5', 'x ≤ 4', 'x ≤ 1', 'x ≤ 20'], correct: 0, xp: 15 },
    { q: 'Solve: −3x + 9 > 0', options: ['x < 3', 'x > 3', 'x < −3', 'x > −3'], correct: 0, xp: 20 },
    { q: 'First step to solve 5x − 2 ≥ 13?', options: ['Divide by 5', 'Add 2 to both sides', 'Subtract 13', 'Multiply by 5'], correct: 1, xp: 15 },
    { q: 'Solve: 7 − 2x < 3', options: ['x > 2', 'x < 2', 'x > −2', 'x < 5'], correct: 0, xp: 20 },
  ],
  4: [
    { q: 'Solve: 3x + x − 4 > 12', options: ['x > 4', 'x > 2', 'x > 16', 'x > 8'], correct: 0, xp: 20 },
    { q: 'Solve: 4(x − 3) ≥ 8', options: ['x ≥ 5', 'x ≥ 2', 'x ≥ 11', 'x ≥ 3'], correct: 0, xp: 20 },
    { q: 'Solve: 2(x + 5) − 3 ≤ 15', options: ['x ≤ 4', 'x ≤ 9', 'x ≤ 1', 'x ≤ 7'], correct: 0, xp: 20 },
    { q: 'Which step comes first in solving 5x + 3 − 2x > 9?', options: ['Divide by 5', 'Combine like terms', 'Add 9 to both sides', 'Subtract 2x'], correct: 1, xp: 15 },
    { q: 'Solve: 6 − 3(x + 1) < 0', options: ['x > 1', 'x < 1', 'x > 3', 'x < −1'], correct: 0, xp: 25 },
  ],
  5: [
    { q: 'Solve: 2 < x + 4 < 9', options: ['−2 < x < 5', '6 < x < 13', '2 < x < 9', '−2 < x < 9'], correct: 0, xp: 20 },
    { q: '"x < −3 OR x > 6" describes which type?', options: ['AND inequality', 'OR inequality', 'Absolute value', 'Linear equation'], correct: 1, xp: 15 },
    { q: 'Solve: −4 ≤ 2x + 2 ≤ 10', options: ['−3 ≤ x ≤ 4', '−2 ≤ x ≤ 4', '−3 ≤ x ≤ 6', '0 ≤ x ≤ 4'], correct: 0, xp: 25 },
    { q: 'The intersection of x > 2 and x < 8 is...', options: ['x > 2 or x < 8', '2 < x < 8', 'All real numbers', 'No solution'], correct: 1, xp: 20 },
    { q: 'Solve: x + 1 < −2 OR x − 3 > 4', options: ['x < −3 or x > 7', 'x < −1 or x > 7', 'x < −3 or x > 1', '−3 < x < 7'], correct: 0, xp: 25 },
  ],
  6: [
    { q: 'Solve: |x| < 9', options: ['−9 < x < 9', 'x > 9 or x < −9', 'x < 9', '−9 ≤ x ≤ 9'], correct: 0, xp: 20 },
    { q: 'Solve: |x| ≥ 5', options: ['−5 ≤ x ≤ 5', 'x ≥ 5 or x ≤ −5', 'x ≥ 5', 'x ≤ −5'], correct: 1, xp: 20 },
    { q: 'Solve: |x − 4| < 3', options: ['1 < x < 7', '−7 < x < 7', 'x > 7 or x < 1', '1 ≤ x ≤ 7'], correct: 0, xp: 25 },
    { q: '|x + 2| > 6 means...', options: ['x > 4 or x < −8', '−8 < x < 4', 'x > 8 or x < −4', 'x > 4'], correct: 0, xp: 25 },
    { q: 'Which rule applies to |x| > a?', options: ['AND: −a < x < a', 'OR: x > a or x < −a', 'Just x > a', 'Just x < −a'], correct: 1, xp: 20 },
  ],
  7: [
    { q: 'x > −3 on a number line: circle at −3 is...', options: ['Open, arrow right', 'Closed, arrow right', 'Open, arrow left', 'Closed, arrow left'], correct: 0, xp: 15 },
    { q: 'Which circle represents ≤?', options: ['Open', 'Closed', 'Dashed', 'Bold'], correct: 1, xp: 15 },
    { q: 'Graph of 2 ≤ x < 7 has...', options: ['Open at 2, closed at 7', 'Closed at 2, open at 7', 'Open at both', 'Closed at both'], correct: 1, xp: 20 },
    { q: 'An arrow pointing LEFT represents...', options: ['x is getting larger', 'x is getting smaller (solutions extend left)', 'x equals zero', 'x is positive'], correct: 1, xp: 20 },
    { q: 'Where does x ≥ 0 start on a number line?', options: ['Open circle at 0, arrow right', 'Closed circle at 0, arrow right', 'Closed circle at 0, arrow left', 'Open circle at 0, arrow left'], correct: 1, xp: 20 },
  ],
  8: [
    { q: 'A strict inequality (> or <) uses a __ boundary line when graphing.', options: ['Solid', 'Dashed', 'Dotted', 'Wavy'], correct: 1, xp: 15 },
    { q: 'For y ≥ x + 3, you shade...', options: ['Below the line', 'Above the line', 'To the left', 'To the right'], correct: 1, xp: 20 },
    { q: 'Testing point (0,0) in y > 2x − 1 gives 0 > −1, which is TRUE. So shade...', options: ['Away from origin', 'Toward the origin (same side)', 'The line itself', 'Both sides'], correct: 1, xp: 25 },
    { q: 'y < 3 graphs as a __ line with shading __.', options: ['Dashed, above', 'Dashed, below', 'Solid, above', 'Solid, below'], correct: 1, xp: 20 },
    { q: 'Which is the boundary line for y ≥ −2x + 5?', options: ['y = 2x + 5', 'y = −2x + 5', 'y = −2x − 5', 'y = 2x − 5'], correct: 1, xp: 15 },
  ],
  9: [
    { q: 'The solution to a system of two inequalities is...', options: ['Only points on one boundary', 'The overlapping shaded region', 'The union of both regions', 'No points'], correct: 1, xp: 15 },
    { q: 'If two shading regions don\'t overlap, there is...', options: ['One solution', 'No solution', 'Infinite solutions', 'Two solutions'], correct: 1, xp: 20 },
    { q: 'To check if (1, 2) is a solution, substitute into...', options: ['Only the first inequality', 'Only the second inequality', 'Both inequalities', 'Neither'], correct: 2, xp: 20 },
    { q: 'A corner point of the solution region occurs where...', options: ['Both lines are parallel', 'The two boundary lines intersect', 'A line hits the x-axis', 'Shading is heaviest'], correct: 1, xp: 25 },
    { q: 'Systems of inequalities have ___ solutions (usually).', options: ['Zero', 'Exactly one', 'Infinitely many (a region)', 'Exactly two'], correct: 2, xp: 20 },
  ],
  10: [
    { q: '"At least" translates to which symbol?', options: ['<', '>', '≤', '≥'], correct: 3, xp: 15 },
    { q: '"No more than 20" translates to...', options: ['x > 20', 'x ≥ 20', 'x ≤ 20', 'x < 20'], correct: 2, xp: 15 },
    { q: 'You need to sell at least 50 tickets at $5 each to break even. If s = tickets sold: ', options: ['5s < 50', '5s ≥ 250', '5s > 250', 's ≥ 50'], correct: 3, xp: 20 },
    { q: 'A car can carry at most 5 people. c ≤ 5 means...', options: ['c must be exactly 5', 'c can be 0 to 5', 'c must be more than 5', 'c is negative'], correct: 1, xp: 20 },
    { q: 'Solve: A plumber charges $75 + $50/hr. Budget is $275. Max hours (h)?', options: ['h ≤ 4', 'h ≤ 5', 'h ≤ 3', 'h ≤ 7'], correct: 0, xp: 25 },
  ],
};

const QUIZ_QUESTIONS = [
  // Topic 1: Introduction to Inequalities
  { q: 'What does the symbol ≥ mean?',
    options: ['Less than', 'Greater than', 'Greater than or equal to', 'Not equal to'],
    correct: 2, xp: 10 },
  { q: 'Which value is a solution to x > 5?',
    options: ['5', '4', '3', '6'],
    correct: 3, xp: 10 },

  // Topic 2: One-Step Inequalities
  { q: 'Solve: x + 8 > 13',
    options: ['x > 5', 'x > 21', 'x < 5', 'x = 5'],
    correct: 0, xp: 10 },
  { q: 'Solve: −4x ≤ 20',
    options: ['x ≤ −5', 'x ≥ −5', 'x ≤ 5', 'x ≥ 5'],
    correct: 1, xp: 15 },

  // Topic 3: Two-Step Inequalities
  { q: 'Solve: 3x + 2 > 11',
    options: ['x > 3', 'x > 4', 'x > 13', 'x > 1'],
    correct: 0, xp: 15 },
  { q: 'Solve: −2x + 4 ≥ 10',
    options: ['x ≥ 3', 'x ≤ −3', 'x ≥ −3', 'x ≤ 3'],
    correct: 1, xp: 15 },

  // Topic 4: Multi-Step Inequalities
  { q: 'Solve: 2(x + 3) < 14',
    options: ['x < 4', 'x < 8', 'x < 11', 'x < 5'],
    correct: 0, xp: 20 },
  { q: 'Solve: 5x − 2x + 1 ≤ 10',
    options: ['x ≤ 3', 'x ≤ 4', 'x ≤ 11', 'x ≤ 1'],
    correct: 0, xp: 20 },

  // Topic 5: Compound Inequalities
  { q: 'Solve: 1 < x + 3 < 7',
    options: ['−2 < x < 4', '4 < x < 10', '1 < x < 7', '−2 < x < 7'],
    correct: 0, xp: 20 },
  { q: '"x < 0 OR x > 5" - which values satisfy this?',
    options: ['Only x = 2.5', 'x = −1 and x = 6', 'Only x = 5', 'Only x = 0'],
    correct: 1, xp: 20 },

  // Topic 6: Absolute Value Inequalities
  { q: 'Solve: |x| < 7',
    options: ['x > 7 or x < −7', '−7 < x < 7', 'x < 7', 'x > −7'],
    correct: 1, xp: 20 },
  { q: 'Solve: |x − 3| ≥ 4',
    options: ['−1 ≤ x ≤ 7', 'x ≥ 7 or x ≤ −1', 'x ≥ 1', 'x ≤ −1'],
    correct: 1, xp: 20 },

  // Topic 7: Graphing on a Number Line
  { q: 'x ≤ 4 on a number line uses...',
    options: ['Open circle, arrow right', 'Open circle, arrow left', 'Closed circle, arrow left', 'Closed circle, arrow right'],
    correct: 2, xp: 15 },
  { q: 'Which graph represents −2 < x ≤ 5?',
    options: ['Closed at −2, open at 5', 'Open at −2, closed at 5', 'Open at both', 'Closed at both'],
    correct: 1, xp: 20 },

  // Topic 8: Graphing Linear Inequalities
  { q: 'The boundary line for y > x − 2 is drawn as...',
    options: ['Solid', 'Dashed', 'Bold', 'Dotted'],
    correct: 1, xp: 15 },
  { q: 'For y ≤ −x + 4, shade...',
    options: ['Above the line', 'Below the line', 'To the left', 'To the right'],
    correct: 1, xp: 20 },

  // Topic 9: Systems of Inequalities
  { q: 'The solution to a system of inequalities is...',
    options: ['A single point', 'A line', 'The overlapping region', 'The entire plane'],
    correct: 2, xp: 20 },
  { q: 'If no region is shaded by all inequalities, the system has...',
    options: ['One solution', 'Infinite solutions', 'No solution', 'Two solutions'],
    correct: 2, xp: 20 },

  // Topic 10: Word Problems
  { q: 'You have $40. Shirts cost $12 each. At most how many shirts (s) can you buy?',
    options: ['s ≤ 4', 's ≤ 3', 's ≥ 3', 's < 3'],
    correct: 1, xp: 25 },
  { q: 'Translate: "The temperature must be at least 32°F"',
    options: ['T < 32', 'T > 32', 'T ≤ 32', 'T ≥ 32'],
    correct: 3, xp: 25 },
];

const FLOATING_EXPRS = ['x > 5', '2x + 3 ≤ 11', 'x < −2', '3x − 1 ≥ 8', '|x| ≤ 4', 'x + 7 > 10'];

const FLOAT_POSITIONS = [
  { top: '12%', left: '6%'  },
  { top: '28%', left: '78%' },
  { top: '55%', left: '12%' },
  { top: '70%', left: '65%' },
  { top: '42%', left: '45%' },
  { top: '18%', left: '55%' },
];

const FLOAT_DELAYS    = ['0s', '1.2s', '2.4s', '0.6s', '1.8s', '3s'];
const FLOAT_DURATIONS = ['6s', '7s',   '8s',   '5.5s', '6.5s', '7.5s'];
const FLOAT_SIZES     = ['1.4rem', '1.6rem', '1.2rem', '1.8rem', '1.5rem', '1.3rem'];
const CONFETTI_COLORS = ['#2563eb', '#f59e0b', '#10b981', '#7c3aed', '#ef4444', '#06b6d4'];

// ─── COMPONENT ───────────────────────────────────────────────────────────────

export default function SolvingGraphingInequalitiesPage() {
  const navigate = useNavigate();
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
  const [showSolution, setShowSolution]             = useState(false);
  const [practiceCorrect, setPracticeCorrect]       = useState(0);
  const [quizMode, setQuizMode]                     = useState(false);
  const [quizIdx, setQuizIdx]                       = useState(0);
  const [quizScore, setQuizScore]                   = useState(0);
  const [quizSelectedAnswer, setQuizSelectedAnswer] = useState(null);
  const [quizDone, setQuizDone]                     = useState(false);
  const [xpPops, setXpPops]                         = useState([]);
  const [answerStreak, setAnswerStreak]             = useState(0);
  const [completedSections, setCompletedSections]   = useState(new Set([0]));
  const [challengeMode, setChallengeMode]           = useState(false);
  const [challengeIdx, setChallengeIdx]             = useState(0);
  const [challengeScore, setChallengeScore]         = useState(0);
  const [challengeDone, setChallengeDone]           = useState(false);
  const [showConfetti, setShowConfetti]             = useState(false);
  const [lessonDone, setLessonDone]                 = useState(false);
  const [exampleComplete, setExampleComplete]       = useState([false, false, false]);
  const [challengeAnswer, setChallengeAnswer]       = useState(null);
  const [challengeTimer, setChallengeTimer]         = useState(60);
  const [practiceDone, setPracticeDone]             = useState(false);
  const [lessonQuizStarted, setLessonQuizStarted]   = useState(false);
  const [lessonQuizIdx, setLessonQuizIdx]           = useState(0);
  const [lessonQuizSelected, setLessonQuizSelected] = useState(null);
  const [lessonQuizScore, setLessonQuizScore]       = useState(0);
  const [lessonQuizDone, setLessonQuizDone]         = useState(false);
  const [lessonQuizFullscreen, setLessonQuizFullscreen] = useState(false);
  const [completedLessons, setCompletedLessons]     = useState(new Set());
  const [heartShopOpen, setHeartShopOpen]           = useState(false);
  const [selectedHeartQty, setSelectedHeartQty]     = useState(1);
  const contentRef = useRef(null);
  const scrollRef  = useRef(null);
  const timerRef   = useRef(null);

  const currentPracticeSet = LESSON_PRACTICE[activeLesson] || LESSON_PRACTICE[1];
  const currentExamples    = LESSON_EXAMPLES[activeLesson] || LESSON_EXAMPLES[1];

  useEffect(() => {
    if (lessonQuizDone && activeLesson >= 1 && activeLesson <= 10) {
      if (lessonQuizScore >= 3) setCompletedLessons(prev => new Set([...prev, activeLesson]));
    }
  }, [lessonQuizDone]);

  useEffect(() => {
    if (challengeMode && !challengeDone) {
      timerRef.current = setInterval(() => {
        setChallengeTimer(t => {
          if (t <= 1) { clearInterval(timerRef.current); setChallengeDone(true); return 0; }
          return t - 1;
        });
      }, 1000);
    }
    return () => clearInterval(timerRef.current);
  }, [challengeMode, challengeDone]);

  function addXP(amount) {
    setXp(prev => prev + amount);
    const id = Date.now() + Math.random();
    setXpPops(prev => [...prev, { id, amount }]);
    setTimeout(() => setXpPops(prev => prev.filter(p => p.id !== id)), 2000);
  }

  function loseHeart() { dispatch({ type: ACTIONS.ADJUST_HEARTS, payload: { amount: -1 } }); }
  function openHeartShop() { setSelectedHeartQty(1); setHeartShopOpen(true); }
  function buyHearts() {
    const heartsToAdd = Math.min(selectedHeartQty, maxHearts - hearts);
    const cost = heartsToAdd * HEART_TOKEN_COST;
    if (heartsToAdd <= 0 || tokens < cost) return;
    dispatch({ type: ACTIONS.ADJUST_HEARTS, payload: { amount: heartsToAdd } });
    dispatch({ type: ACTIONS.ADJUST_TOKENS, payload: { amount: -cost } });
    setHeartShopOpen(false);
  }

  function handlePracticeAnswer(idx) {
    if (selectedAnswer !== null || hearts === 0) return;
    setSelectedAnswer(idx);
    const q = currentPracticeSet[practiceIdx];
    if (idx === q.correct) { addXP(10 + answerStreak * 2); setPracticeCorrect(c => c + 1); setAnswerStreak(s => s + 1); }
    else { setAnswerStreak(0); }
  }

  function nextPractice() {
    if (practiceIdx < currentPracticeSet.length - 1) {
      setPracticeIdx(p => p + 1); setSelectedAnswer(null); setShowSolution(false);
    } else {
      setPracticeDone(true); setCompletedSections(prev => new Set([...prev, 1, 2])); addXP(50);
    }
  }

  function handleQuizAnswer(idx) {
    if (quizSelectedAnswer !== null || hearts === 0) return;
    setQuizSelectedAnswer(idx);
    const q = QUIZ_QUESTIONS[quizIdx];
    const tokenKey = `SGI::final::q${quizIdx}::reward`;
    const heartKey = `SGI::final::q${quizIdx}::penalty`;
    if (idx === q.correct) {
      addXP(q.xp); setQuizScore(s => s + 1);
      dispatch({ type: ACTIONS.CLAIM_SEQUENTIAL_REWARD, payload: { key: tokenKey, tokens: 5 } });
    } else {
      if (!state.profile.rewardClaims[heartKey]) {
        loseHeart();
        dispatch({ type: ACTIONS.CLAIM_SEQUENTIAL_REWARD, payload: { key: heartKey } });
      }
    }
  }

  function nextQuizQuestion() {
    if (quizIdx < QUIZ_QUESTIONS.length - 1) {
      setQuizIdx(q => q + 1); setQuizSelectedAnswer(null);
    } else {
      setQuizDone(true);
      const pct = Math.round((quizScore / QUIZ_QUESTIONS.length) * 100);
      if (pct >= 70) { setShowConfetti(true); setLessonDone(true); addXP(100); setTimeout(() => setShowConfetti(false), 4000); }
    }
  }

  function handleExampleTabChange(idx) { setActiveExample(idx); setEquationStep(0); }

  function advanceStep() {
    const ex = currentExamples[activeExample];
    if (equationStep < ex.steps.length - 1) {
      setEquationStep(s => s + 1);
    } else {
      if (!exampleComplete[activeExample]) {
        const updated = [...exampleComplete]; updated[activeExample] = true;
        setExampleComplete(updated); addXP(25);
        setCompletedSections(prev => new Set([...prev, activeExample + 10]));
      }
    }
  }

  function handleChallengeAnswer(idx) {
    if (challengeAnswer !== null || hearts === 0) return;
    setChallengeAnswer(idx);
    const q = currentPracticeSet[challengeIdx % currentPracticeSet.length];
    if (idx === q.correct) {
      setChallengeScore(s => s + 1); addXP(15);
      setTimeout(() => {
        if (challengeIdx < currentPracticeSet.length - 1) { setChallengeIdx(i => i + 1); setChallengeAnswer(null); }
        else { setChallengeDone(true); clearInterval(timerRef.current); }
      }, 600);
    } else {
      setTimeout(() => {
        if (challengeIdx < currentPracticeSet.length - 1) { setChallengeIdx(i => i + 1); setChallengeAnswer(null); }
        else { setChallengeDone(true); clearInterval(timerRef.current); }
      }, 900);
    }
  }

  function handleLessonQuizAnswer(idx) {
    if (lessonQuizSelected !== null || hearts === 0) return;
    setLessonQuizSelected(idx);
    const q = LESSON_QUIZZES[activeLesson][lessonQuizIdx];
    const tokenKey = `SGI::lesson-${activeLesson}::q${lessonQuizIdx}::reward`;
    const heartKey = `SGI::lesson-${activeLesson}::q${lessonQuizIdx}::penalty`;
    if (idx === q.correct) {
      addXP(q.xp || 20); setLessonQuizScore(s => s + 1);
      dispatch({ type: ACTIONS.CLAIM_SEQUENTIAL_REWARD, payload: { key: tokenKey, tokens: 5 } });
    } else {
      if (!state.profile.rewardClaims[heartKey]) {
        loseHeart();
        dispatch({ type: ACTIONS.CLAIM_SEQUENTIAL_REWARD, payload: { key: heartKey } });
      }
    }
  }

  function nextLessonQuizQuestion() {
    const questions = LESSON_QUIZZES[activeLesson];
    if (lessonQuizIdx < questions.length - 1) { setLessonQuizIdx(q => q + 1); setLessonQuizSelected(null); }
    else { setLessonQuizDone(true); setLessonQuizFullscreen(false); }
  }

  const currentExample  = currentExamples[activeExample];
  const currentPractice = currentPracticeSet[practiceIdx];
  const xpBarPct        = Math.min((xp / 500) * 100, 100);
  const quizPct         = quizDone ? Math.round((quizScore / QUIZ_QUESTIONS.length) * 100) : 0;
  const quizPassed      = quizPct >= 70;
  const showChallenge   = quizDone && quizPassed;

  const diffColor = d => d === 'Easy' ? '#16a34a' : d === 'Medium' ? '#d97706' : '#dc2626';
  const diffBg    = d => d === 'Easy' ? '#dcfce7'  : d === 'Medium' ? '#fef3c7'  : '#fee2e2';

  function answerBtnStyle(idx, correctIdx, selected) {
    const base = { width: '100%', padding: '14px 18px', borderRadius: 12, border: '2px solid #e5e7eb', background: '#fff', cursor: selected === null ? 'pointer' : 'default', fontFamily: 'Plus Jakarta Sans, sans-serif', fontSize: '0.95rem', fontWeight: 600, color: '#1e293b', textAlign: 'left', transition: 'all 0.2s' };
    if (selected === null) return base;
    if (idx === correctIdx) return { ...base, background: '#dcfce7', borderColor: '#16a34a', color: '#14532d' };
    if (idx === selected && idx !== correctIdx) return { ...base, background: '#fee2e2', borderColor: '#dc2626', color: '#7f1d1d' };
    return { ...base, opacity: 0.5 };
  }

  function quizBtnStyle(idx, correctIdx, selected) {
    const base = { width: '100%', padding: '16px 20px', borderRadius: 12, background: '#fff', border: '2px solid transparent', cursor: selected === null ? 'pointer' : 'default', fontFamily: 'Plus Jakarta Sans, sans-serif', fontSize: '1rem', fontWeight: 600, color: '#1e293b', textAlign: 'left', transition: 'all 0.2s' };
    if (selected === null) return { ...base, border: '2px solid rgba(255,255,255,0.3)', color: '#1e293b' };
    if (idx === correctIdx) return { ...base, background: '#dcfce7', borderColor: '#16a34a' };
    if (idx === selected && idx !== correctIdx) return { ...base, background: '#fee2e2', borderColor: '#dc2626' };
    return { ...base, opacity: 0.55 };
  }

  const confettiDots = Array.from({ length: 20 }, (_, i) => ({
    id: i, color: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
    top: `${10 + Math.random() * 70}%`, left: `${5 + Math.random() * 90}%`,
    size: 8 + Math.round(Math.random() * 6), delay: `${(Math.random() * 2).toFixed(2)}s`,
  }));

  const heartsNeeded       = maxHearts - hearts;
  const maxAffordableHearts = Math.min(heartsNeeded, Math.floor(tokens / HEART_TOKEN_COST));

  // ── Helper: reset lesson state when switching topics ───────────────────────
  function selectLesson(lessonId) {
    setActiveLesson(lessonId);
    setActiveExample(0); setEquationStep(0);
    setPracticeIdx(0); setSelectedAnswer(null); setShowSolution(false); setPracticeCorrect(0);
    setPracticeDone(false); setAnswerStreak(0); setExampleComplete([false, false, false]);
    setLessonQuizStarted(false); setLessonQuizIdx(0); setLessonQuizSelected(null);
    setLessonQuizScore(0); setLessonQuizDone(false); setLessonQuizFullscreen(false);
    setQuizMode(false); setQuizIdx(0); setQuizScore(0); setQuizSelectedAnswer(null); setQuizDone(false);
    setChallengeMode(false); setChallengeIdx(0); setChallengeScore(0); setChallengeDone(false);
    setChallengeAnswer(null); setChallengeTimer(60); setCompletedSections(new Set([0]));
    if (scrollRef.current) scrollRef.current.scrollTop = 0;
  }

  return (
    <div style={{ fontFamily: 'Plus Jakarta Sans, sans-serif', background: '#f1f5f9', minHeight: '100vh' }}>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');
        @keyframes floatEq { 0%{transform:translateY(0px);opacity:0.3} 50%{transform:translateY(-18px);opacity:0.65} 100%{transform:translateY(0px);opacity:0.3} }
        @keyframes fadeSlideUp { from{opacity:0;transform:translateY(24px)} to{opacity:1;transform:translateY(0)} }
        @keyframes xpBurst { 0%{opacity:1;transform:translateY(0) scale(1)} 100%{opacity:0;transform:translateY(-60px) scale(1.4)} }
        @keyframes pulseGlow { 0%,100%{box-shadow:0 0 0 0 rgba(37,99,235,0)} 50%{box-shadow:0 0 12px 4px rgba(37,99,235,0.4)} }
        @keyframes stepReveal { from{opacity:0;transform:translateX(-16px)} to{opacity:1;transform:translateX(0)} }
        @keyframes scaleIn { from{opacity:0;transform:scale(0.8)} to{opacity:1;transform:scale(1)} }
        @keyframes celebPop { 0%{opacity:1;transform:translateY(0) scale(1)} 100%{opacity:0;transform:translateY(-80px) scale(0.5)} }
        @keyframes timerPulse { 0%,100%{color:#ef4444} 50%{color:#fca5a5} }
        .sgi-lesson-row:not([data-active="true"]):hover { background:#eff6ff !important; }
        .sgi-ans-btn:hover { transform:scale(1.01); box-shadow:0 2px 8px rgba(37,99,235,0.12); }
        .sgi-step-btn:hover { background:#1d4ed8 !important; }
        .sgi-quiz-launch-btn:hover { background:#eff6ff !important; transform:scale(1.02); }
      `}</style>

      {/* ── NAVBAR ── */}
      <nav style={{ position:'sticky', top:0, zIndex:200, background:'#fff', borderBottom:'1px solid #e5e7eb', height:56, display:'flex', alignItems:'center', justifyContent:'space-between', padding:'0 24px', boxShadow:'0 1px 4px rgba(0,0,0,0.06)' }}>
        <Link to="/courses/math/algebra-1" style={{ textDecoration:'none', flexShrink:0 }}>
          <div style={{ display:'flex', alignItems:'center', gap:8 }}>
            <img src="/MEMOIMAGE.png" alt="MemoLearning logo" style={{ width:32, height:32, objectFit:'contain' }} />
            <span style={{ fontWeight:800, fontSize:'0.95rem', color:'#1e293b' }}>MemoLearning</span>
          </div>
        </Link>
        <div style={{ display:'flex', alignItems:'center', gap:6 }}>
          <div style={{ display:'flex', alignItems:'center', gap:5, border:'1.5px solid #e5e7eb', borderRadius:999, padding:'4px 11px', fontSize:'0.78rem', fontWeight:600, color:'#374151', background:'#fff' }}>
            🔥 <span>0 day streak</span>
          </div>
          <div style={{ display:'flex', alignItems:'center', gap:5, border:'1.5px solid #e5e7eb', borderRadius:999, padding:'4px 11px', fontSize:'0.78rem', fontWeight:600, color:'#374151', background:'#fff' }}>
            ⚡ <span>{xp} XP</span>
          </div>
          <div style={{ display:'flex', alignItems:'center', gap:5, border:'1.5px solid #e5e7eb', borderRadius:999, padding:'4px 11px', fontSize:'0.78rem', fontWeight:600, background:'#fff7ed', color:'#92400e', borderColor:'#fed7aa' }}>
            🪙 <span>{tokens} tokens</span>
          </div>
          <div style={{ display:'flex', alignItems:'center', gap:4, border:`1.5px solid ${hearts === 0 ? '#fca5a5' : '#fce7f3'}`, borderRadius:999, padding:'4px 11px', fontSize:'0.78rem', fontWeight:600, background: hearts === 0 ? '#fef2f2' : '#fff', color:'#374151' }}>
            {Array.from({ length: maxHearts }, (_, i) => (
              <span key={i} style={{ fontSize:'0.8rem', opacity: i < hearts ? 1 : 0.2 }}>❤️</span>
            ))}
            <span style={{ marginLeft:3 }}>hearts</span>
          </div>
        </div>
        <div style={{ width:80 }} />
      </nav>

      {/* ── MAIN LAYOUT ── */}
      <div ref={contentRef} style={{ display:'flex', gap:24, padding:'24px', alignItems:'flex-start', maxWidth:1280, margin:'0 auto', width:'100%' }}>

        {/* ── LEFT SIDEBAR ── */}
        <div style={{ width:230, flexShrink:0, position:'sticky', top:68, height:'fit-content' }}>
          <div style={{ background:'#fff', borderRadius:16, border:'1px solid #e5e7eb', boxShadow:'0 2px 16px rgba(0,0,0,0.07)', padding:14, display:'flex', flexDirection:'column', gap:10 }}>

            <Link to="/courses/math/algebra-1" style={{ textDecoration:'none' }}>
              <div style={{ display:'flex', alignItems:'center', gap:8, padding:'9px 14px', borderRadius:10, border:'1.5px solid #e5e7eb', background:'#f8fafc', color:'#374151', fontWeight:600, fontSize:'0.82rem', cursor:'pointer' }}>
                ← Back to Dashboard
              </div>
            </Link>

            {/* Tokens card */}
            <div style={{ background:'linear-gradient(135deg,#f59e0b,#d97706)', borderRadius:12, padding:'11px 14px', display:'flex', alignItems:'center', gap:8 }}>
              <span style={{ fontSize:'1.2rem' }}>🪙</span>
              <span style={{ fontWeight:800, fontSize:'1.5rem', color:'#fff' }}>{tokens}</span>
            </div>

            {/* Hearts card */}
            <button onClick={openHeartShop} style={{ background: hearts === 0 ? '#dc2626' : '#2563eb', borderRadius:12, padding:'11px 14px', display:'flex', alignItems:'center', gap:5, transition:'background 0.3s', border:'none', cursor:'pointer', width:'100%' }}>
              <span style={{ color:'#fff', fontWeight:700, fontSize:'0.85rem', marginRight:2 }}>Hearts:</span>
              {Array.from({ length: maxHearts }, (_, i) => (
                <span key={i} style={{ fontSize:'0.88rem', opacity: i < hearts ? 1 : 0.25 }}>❤️</span>
              ))}
            </button>

            <div style={{ fontWeight:700, fontSize:'0.95rem', color:'#1e293b', paddingTop:2 }}>Topics</div>

            <div style={{ display:'flex', flexDirection:'column', gap:6 }}>
              {LESSONS_LIST.map((lesson, i) => {
                const isCurrent     = lesson.id === activeLesson;
                const isDone        = completedLessons.has(lesson.id);
                const isHeartLocked = hearts === 0 && !isCurrent;
                return (
                  <div
                    key={lesson.id}
                    className="sgi-lesson-row"
                    data-active={isCurrent ? 'true' : 'false'}
                    onClick={() => {
                      if (isHeartLocked) return;
                      selectLesson(lesson.id);
                    }}
                    style={{ display:'flex', alignItems:'center', gap:9, padding:'9px 10px', borderRadius:10, cursor: isHeartLocked ? 'not-allowed' : 'pointer', background: isCurrent ? '#2563eb' : isDone ? '#f0fdf4' : '#f8fafc', border: isCurrent ? '2px solid #2563eb' : isDone ? '2px solid #bbf7d0' : '2px solid #e5e7eb', opacity: isHeartLocked ? 0.5 : 1, transition:'all 0.15s' }}
                  >
                    <div style={{ width:26, height:26, borderRadius:'50%', flexShrink:0, display:'flex', alignItems:'center', justifyContent:'center', fontSize:'0.72rem', fontWeight:700, background: isCurrent ? 'rgba(255,255,255,0.25)' : isDone ? '#16a34a' : '#e5e7eb', color: isCurrent ? '#fff' : isDone ? '#fff' : '#64748b' }}>
                      {isHeartLocked ? '🔒' : isDone ? '✓' : i + 1}
                    </div>
                    <div style={{ flex:1, minWidth:0 }}>
                      <div style={{ fontSize:'0.78rem', fontWeight: isCurrent ? 700 : isDone ? 600 : 500, color: isCurrent ? '#fff' : isDone ? '#15803d' : '#374151', lineHeight:1.35 }}>{lesson.title}</div>
                      {isHeartLocked ? <div style={{ fontSize:'0.65rem', color:'#dc2626', fontWeight:600, marginTop:2 }}>Locked - no hearts</div> : null}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* ── RIGHT CONTENT ── */}
        <div style={{ flex:1, minWidth:0, background:'#fff', borderRadius:16, border:'1px solid #e5e7eb', boxShadow:'0 2px 16px rgba(0,0,0,0.07)', overflow:'hidden' }}>
          <div style={{ height:4, background:'#e5e7eb' }}>
            <div style={{ height:'100%', background:'#2563eb', width:`${xpBarPct}%`, transition:'width 0.5s' }} />
          </div>

          <div ref={scrollRef} style={{ overflowY:'auto', maxHeight:'calc(100vh - 84px)', padding:'28px 32px' }}>

            {/* Breadcrumb */}
            <div style={{ fontSize:'0.78rem', color:'#94a3b8', marginBottom:12 }}>
              Algebra 1 → {LESSONS_LIST.find(l => l.id === activeLesson)?.title}
            </div>

            {/* Lesson title */}
            <h1 style={{ fontSize:'1.7rem', fontWeight:800, color:'#1e293b', margin:'0 0 24px', display:'flex', alignItems:'center', gap:10 }}>
              📉 {LESSONS_LIST.find(l => l.id === activeLesson)?.title}
            </h1>

            {/* ── LESSON CONTENT ── */}
            <div style={{ display:'flex', flexDirection:'column', gap:32 }}>

            {/* ══ LESSON 1: Introduction to Inequalities ══ */}
            {activeLesson === 1 && <>
              <div style={{ background:'#fff', borderRadius:16, padding:32, boxShadow:'0 2px 16px rgba(0,0,0,0.07)', border:'1px solid #e5e7eb', animation:'fadeSlideUp 0.5s ease both' }}>
                <div style={{ display:'flex', alignItems:'center', gap:10, marginBottom:18 }}>
                  <span style={{ background:'#dbeafe', color:'#1d4ed8', borderRadius:999, padding:'4px 14px', fontSize:'0.8rem', fontWeight:700 }}>📖 Core Concept</span>
                  {completedSections.has(0) && <span style={{ background:'#dcfce7', color:'#16a34a', borderRadius:999, padding:'4px 10px', fontSize:'0.78rem', fontWeight:700 }}>✓ Read</span>}
                </div>
                <h2 style={{ margin:'0 0 8px', fontSize:'1.7rem', fontWeight:800, color:'#1e293b' }}>What Is an Inequality?</h2>
                <p style={{ margin:'0 0 20px', color:'#64748b', fontSize:'0.95rem' }}>Unlike equations that say two things are equal, inequalities say one side is <em>greater than</em> or <em>less than</em> the other.</p>
                <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:24 }}>
                  <div>
                    <p style={{ margin:'0 0 14px', color:'#374151', lineHeight:1.8, fontSize:'0.97rem' }}>
                      An <strong style={{ color:'#2563eb' }}>inequality</strong> is a mathematical statement that compares two expressions using symbols like &lt;, &gt;, ≤, or ≥. Instead of one exact answer, inequalities have a <em>range</em> of solutions.
                    </p>
                    <div style={{ background:'#f0fdf4', border:'1px solid #86efac', borderRadius:10, padding:'14px 16px', marginBottom:14 }}>
                      <div style={{ fontWeight:700, fontSize:'0.82rem', color:'#166534', marginBottom:8 }}>✅ The four inequality symbols:</div>
                      {[['<', 'Less than - does NOT include the boundary'], ['>', 'Greater than - does NOT include the boundary'], ['≤', 'Less than or equal to - INCLUDES the boundary'], ['≥', 'Greater than or equal to - INCLUDES the boundary']].map(([sym, desc]) => (
                        <div key={sym} style={{ fontFamily:'monospace', fontSize:'0.92rem', color:'#15803d', marginBottom:5 }}>  <strong>{sym}</strong> - {desc}</div>
                      ))}
                    </div>
                    <div style={{ background:'#fef2f2', border:'1px solid #fca5a5', borderRadius:10, padding:'14px 16px' }}>
                      <div style={{ fontWeight:700, fontSize:'0.82rem', color:'#991b1b', marginBottom:8 }}>⚠️ Key difference from equations:</div>
                      <div style={{ color:'#dc2626', fontSize:'0.9rem', lineHeight:1.7 }}>An equation like x = 5 has ONE answer. But x &gt; 5 has <strong>infinitely many answers</strong>: 6, 7, 5.1, 100, 1000…</div>
                    </div>
                  </div>
                  <div>
                    <div style={{ background:'linear-gradient(135deg,#f0f9ff,#faf5ff)', borderRadius:14, border:'1px solid #e5e7eb', padding:24, marginBottom:16, textAlign:'center' }}>
                      <div style={{ fontSize:'2rem', marginBottom:8 }}>📉</div>
                      <div style={{ fontWeight:700, color:'#64748b', fontSize:'0.82rem', marginBottom:14 }}>Inequality vs Equation</div>
                      <div style={{ display:'flex', flexDirection:'column', gap:10 }}>
                        <div style={{ padding:'10px 16px', borderRadius:10, background:'#dbeafe', border:'2px solid #93c5fd', fontFamily:'monospace', fontWeight:800, fontSize:'1rem', color:'#1d4ed8' }}>x = 5 → only {'{5}'}</div>
                        <div style={{ padding:'10px 16px', borderRadius:10, background:'#d1fae5', border:'2px solid #6ee7b7', fontFamily:'monospace', fontWeight:800, fontSize:'1rem', color:'#065f46' }}>x &gt; 5 → {'{6, 7, 8, …}'}</div>
                      </div>
                    </div>
                    <div style={{ background:'#fef9c3', border:'1px solid #fde047', borderRadius:10, padding:'14px 16px' }}>
                      <div style={{ fontWeight:700, color:'#854d0e', fontSize:'0.85rem', marginBottom:6 }}>💡 The Flip Rule</div>
                      <p style={{ margin:0, color:'#713f12', fontSize:'0.9rem', lineHeight:1.7 }}>When you multiply or divide both sides by a <strong>negative number</strong>, you must <strong>reverse the inequality symbol</strong>. This is the most important rule in solving inequalities!</p>
                    </div>
                  </div>
                </div>
              </div>
            </>}

            {/* ══ LESSON 2: One-Step Inequalities ══ */}
            {activeLesson === 2 && <>
              <div style={{ background:'#fff', borderRadius:16, padding:32, boxShadow:'0 2px 16px rgba(0,0,0,0.07)', border:'1px solid #e5e7eb' }}>
                <div style={{ display:'flex', alignItems:'center', gap:10, marginBottom:18 }}>
                  <span style={{ background:'#ede9fe', color:'#7c3aed', borderRadius:999, padding:'4px 14px', fontSize:'0.8rem', fontWeight:700 }}>📐 Lesson 2</span>
                </div>
                <h2 style={{ margin:'0 0 8px', fontSize:'1.7rem', fontWeight:800, color:'#1e293b' }}>One-Step Inequalities</h2>
                <p style={{ margin:'0 0 20px', color:'#64748b', fontSize:'0.95rem' }}>Solve in a single step - add, subtract, multiply, or divide. Just remember the flip rule for negatives!</p>
                <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:24 }}>
                  <div>
                    <p style={{ margin:'0 0 14px', color:'#374151', lineHeight:1.8, fontSize:'0.97rem' }}>Solve a one-step inequality exactly like a one-step equation - <strong style={{ color:'#2563eb' }}>undo the operation</strong> on both sides. The only extra rule: dividing or multiplying by a negative flips the sign.</p>
                    <div style={{ background:'#f0fdf4', border:'1px solid #86efac', borderRadius:10, padding:'14px 16px', marginBottom:14 }}>
                      <div style={{ fontWeight:700, fontSize:'0.82rem', color:'#166534', marginBottom:8 }}>✅ Steps to solve one-step inequalities:</div>
                      {['Identify what operation is applied to x', 'Apply the inverse operation to both sides', 'If dividing/multiplying by negative - FLIP the sign', 'Write the solution and graph it'].map((s,i) => (
                        <div key={i} style={{ fontSize:'0.88rem', color:'#15803d', marginBottom:4 }}>  {i+1}. {s}</div>
                      ))}
                    </div>
                    <div style={{ background:'#fef2f2', border:'1px solid #fca5a5', borderRadius:10, padding:'14px 16px' }}>
                      <div style={{ fontWeight:700, fontSize:'0.82rem', color:'#991b1b', marginBottom:8 }}>⚠️ Common mistake:</div>
                      <div style={{ color:'#dc2626', fontSize:'0.88rem', lineHeight:1.7 }}>Forgetting to flip the sign when dividing by negative! <br/>−3x &gt; 9 → x <strong>&lt;</strong> −3 (NOT x &gt; −3)</div>
                    </div>
                  </div>
                  <div>
                    <div style={{ background:'linear-gradient(135deg,#f0f9ff,#faf5ff)', borderRadius:14, border:'1px solid #e5e7eb', padding:24, marginBottom:16 }}>
                      <div style={{ fontWeight:700, color:'#64748b', fontSize:'0.82rem', marginBottom:12, textAlign:'center' }}>Positive vs Negative divisor</div>
                      <div style={{ display:'flex', flexDirection:'column', gap:10 }}>
                        <div style={{ background:'#d1fae5', border:'2px solid #6ee7b7', borderRadius:10, padding:'10px 14px' }}>
                          <div style={{ fontFamily:'monospace', fontWeight:800, color:'#065f46' }}>2x &gt; 8 → x &gt; 4</div>
                          <div style={{ fontSize:'0.75rem', color:'#16a34a', marginTop:4 }}>÷ by +2: sign stays the same ✓</div>
                        </div>
                        <div style={{ background:'#fef2f2', border:'2px solid #fca5a5', borderRadius:10, padding:'10px 14px' }}>
                          <div style={{ fontFamily:'monospace', fontWeight:800, color:'#991b1b' }}>−2x &gt; 8 → x &lt; −4</div>
                          <div style={{ fontSize:'0.75rem', color:'#dc2626', marginTop:4 }}>÷ by −2: sign FLIPS! ⚠️</div>
                        </div>
                      </div>
                    </div>
                    <div style={{ background:'#fef9c3', border:'1px solid #fde047', borderRadius:10, padding:'14px 16px' }}>
                      <div style={{ fontWeight:700, color:'#854d0e', fontSize:'0.85rem', marginBottom:6 }}>💡 Tip: Always check your answer!</div>
                      <p style={{ margin:0, color:'#713f12', fontSize:'0.88rem', lineHeight:1.7 }}>Substitute a value from your solution set back into the original inequality to verify it's correct.</p>
                    </div>
                  </div>
                </div>
              </div>
            </>}

            {/* ══ LESSON 3: Two-Step Inequalities ══ */}
            {activeLesson === 3 && <>
              <div style={{ background:'#fff', borderRadius:16, padding:32, boxShadow:'0 2px 16px rgba(0,0,0,0.07)', border:'1px solid #e5e7eb' }}>
                <div style={{ display:'flex', alignItems:'center', gap:10, marginBottom:18 }}>
                  <span style={{ background:'#d1fae5', color:'#065f46', borderRadius:999, padding:'4px 14px', fontSize:'0.8rem', fontWeight:700 }}>✌️ Lesson 3</span>
                </div>
                <h2 style={{ margin:'0 0 8px', fontSize:'1.7rem', fontWeight:800, color:'#1e293b' }}>Two-Step Inequalities</h2>
                <p style={{ margin:'0 0 20px', color:'#64748b', fontSize:'0.95rem' }}>Two operations to undo - always undo addition/subtraction first, then multiplication/division.</p>
                <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:24 }}>
                  <div>
                    <p style={{ margin:'0 0 14px', color:'#374151', lineHeight:1.8, fontSize:'0.97rem' }}>Just like two-step equations, two-step inequalities require <strong style={{ color:'#059669' }}>two inverse operations</strong> applied in the correct order. Undo addition or subtraction first, then undo multiplication or division.</p>
                    <div style={{ background:'#f0fdf4', border:'1px solid #86efac', borderRadius:10, padding:'14px 16px', marginBottom:14 }}>
                      <div style={{ fontWeight:700, fontSize:'0.82rem', color:'#166534', marginBottom:10 }}>✅ Example: Solve 3x − 4 ≤ 11</div>
                      {[['Step 1', 'Add 4 to both sides', '3x ≤ 15'], ['Step 2', 'Divide both sides by 3', 'x ≤ 5']].map(([step, action, result]) => (
                        <div key={step} style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:6, padding:'6px 10px', background:'rgba(255,255,255,0.7)', borderRadius:8 }}>
                          <span style={{ fontWeight:700, color:'#166534', fontSize:'0.78rem' }}>{step}</span>
                          <span style={{ color:'#374151', fontSize:'0.82rem' }}>{action}</span>
                          <span style={{ fontFamily:'monospace', fontWeight:800, color:'#16a34a' }}>{result}</span>
                        </div>
                      ))}
                    </div>
                    <div style={{ background:'#fef2f2', border:'1px solid #fca5a5', borderRadius:10, padding:'14px 16px' }}>
                      <div style={{ fontWeight:700, fontSize:'0.82rem', color:'#991b1b', marginBottom:6 }}>⚠️ Watch for negative coefficients!</div>
                      <div style={{ fontFamily:'monospace', color:'#dc2626', fontSize:'0.9rem' }}>−4x + 2 ≥ −14<br/>→ −4x ≥ −16<br/>→ x <strong>≤</strong> 4  (flipped!)</div>
                    </div>
                  </div>
                  <div>
                    <div style={{ background:'linear-gradient(135deg,#f0f9ff,#faf5ff)', borderRadius:14, border:'1px solid #e5e7eb', padding:24, marginBottom:16 }}>
                      <div style={{ fontWeight:700, color:'#1d4ed8', fontSize:'0.9rem', marginBottom:12, textAlign:'center' }}>Order of Operations (reversed)</div>
                      <div style={{ display:'flex', flexDirection:'column', gap:8 }}>
                        {[['1st undo', 'Addition / Subtraction', '#d1fae5', '#166534'], ['2nd undo', 'Multiplication / Division', '#dbeafe', '#1d4ed8']].map(([n, op, bg, color]) => (
                          <div key={n} style={{ background:bg, borderRadius:10, padding:'10px 14px' }}>
                            <span style={{ fontWeight:700, color, fontSize:'0.82rem' }}>{n}: </span>
                            <span style={{ color:'#374151', fontSize:'0.88rem' }}>{op}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                    <div style={{ background:'#fef9c3', border:'1px solid #fde047', borderRadius:10, padding:'14px 16px' }}>
                      <div style={{ fontWeight:700, color:'#854d0e', fontSize:'0.85rem', marginBottom:6 }}>💡 Think PEMDAS backwards</div>
                      <p style={{ margin:0, color:'#713f12', fontSize:'0.88rem', lineHeight:1.7 }}>When solving, you undo operations in the <em>reverse</em> of the order they were applied - so addition/subtraction is undone before multiplication/division.</p>
                    </div>
                  </div>
                </div>
              </div>
            </>}

            {/* ══ LESSON 4: Multi-Step Inequalities ══ */}
            {activeLesson === 4 && <>
              <div style={{ background:'#fff', borderRadius:16, padding:32, boxShadow:'0 2px 16px rgba(0,0,0,0.07)', border:'1px solid #e5e7eb' }}>
                <div style={{ display:'flex', alignItems:'center', gap:10, marginBottom:18 }}>
                  <span style={{ background:'#fef3c7', color:'#b45309', borderRadius:999, padding:'4px 14px', fontSize:'0.8rem', fontWeight:700 }}>🔢 Lesson 4</span>
                </div>
                <h2 style={{ margin:'0 0 8px', fontSize:'1.7rem', fontWeight:800, color:'#1e293b' }}>Multi-Step Inequalities</h2>
                <p style={{ margin:'0 0 20px', color:'#64748b', fontSize:'0.95rem' }}>Combine like terms, distribute, and then isolate the variable - same as equations but watch that sign flip!</p>
                <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:24 }}>
                  <div>
                    <p style={{ margin:'0 0 14px', color:'#374151', lineHeight:1.8, fontSize:'0.97rem' }}>Multi-step inequalities follow the exact same strategy as multi-step equations. The two key pre-steps before isolating are: <strong style={{ color:'#d97706' }}>distribute</strong> parentheses and <strong style={{ color:'#d97706' }}>combine like terms</strong>.</p>
                    <div style={{ background:'#f0fdf4', border:'1px solid #86efac', borderRadius:10, padding:'14px 16px', marginBottom:14 }}>
                      <div style={{ fontWeight:700, fontSize:'0.82rem', color:'#166534', marginBottom:10 }}>✅ Full solution: 2(x + 4) ≤ 20</div>
                      {[['Distribute', '2x + 8 ≤ 20'], ['Subtract 8', '2x ≤ 12'], ['Divide by 2', 'x ≤ 6']].map(([action, result]) => (
                        <div key={action} style={{ display:'flex', justifyContent:'space-between', marginBottom:5, padding:'5px 10px', background:'rgba(255,255,255,0.7)', borderRadius:7 }}>
                          <span style={{ color:'#374151', fontSize:'0.82rem' }}>{action}</span>
                          <span style={{ fontFamily:'monospace', fontWeight:800, color:'#16a34a', fontSize:'0.9rem' }}>{result}</span>
                        </div>
                      ))}
                    </div>
                    <div style={{ display:'flex', gap:8, flexWrap:'wrap' }}>
                      {[{label:'combine like terms',color:'#d97706',bg:'#fef3c7'},{label:'distribute',color:'#7c3aed',bg:'#ede9fe'},{label:'flip the sign',color:'#dc2626',bg:'#fef2f2'}].map(v => (
                        <div key={v.label} style={{ background:v.bg, color:v.color, borderRadius:999, padding:'5px 12px', fontSize:'0.78rem', fontWeight:700 }}>{v.label}</div>
                      ))}
                    </div>
                  </div>
                  <div>
                    <div style={{ background:'linear-gradient(135deg,#fffbeb,#fef9c3)', borderRadius:14, border:'1px solid #fde68a', padding:22, marginBottom:16 }}>
                      <div style={{ fontWeight:700, color:'#b45309', fontSize:'0.88rem', marginBottom:12 }}>Multi-step strategy order:</div>
                      {[['1', 'Distribute parentheses'], ['2', 'Combine like terms on each side'], ['3', 'Add/subtract to isolate variable terms'], ['4', 'Multiply/divide to solve (flip if negative)']].map(([n, s]) => (
                        <div key={n} style={{ display:'flex', gap:10, alignItems:'flex-start', marginBottom:8 }}>
                          <div style={{ width:22, height:22, borderRadius:'50%', background:'#d97706', color:'#fff', display:'flex', alignItems:'center', justifyContent:'center', fontSize:'0.75rem', fontWeight:800, flexShrink:0 }}>{n}</div>
                          <span style={{ color:'#374151', fontSize:'0.88rem', lineHeight:1.5 }}>{s}</span>
                        </div>
                      ))}
                    </div>
                    <div style={{ background:'#fef9c3', border:'1px solid #fde047', borderRadius:10, padding:'14px 16px' }}>
                      <div style={{ fontWeight:700, color:'#854d0e', fontSize:'0.85rem', marginBottom:6 }}>💡 Pro tip</div>
                      <p style={{ margin:0, color:'#713f12', fontSize:'0.88rem', lineHeight:1.7 }}>Always simplify <em>each side completely</em> before moving terms across the inequality. Rushing leads to sign errors.</p>
                    </div>
                  </div>
                </div>
              </div>
            </>}

            {/* ══ LESSON 5: Compound Inequalities ══ */}
            {activeLesson === 5 && <>
              <div style={{ background:'#fff', borderRadius:16, padding:32, boxShadow:'0 2px 16px rgba(0,0,0,0.07)', border:'1px solid #e5e7eb' }}>
                <div style={{ display:'flex', alignItems:'center', gap:10, marginBottom:18 }}>
                  <span style={{ background:'#ede9fe', color:'#7c3aed', borderRadius:999, padding:'4px 14px', fontSize:'0.8rem', fontWeight:700 }}>🔗 Lesson 5</span>
                </div>
                <h2 style={{ margin:'0 0 8px', fontSize:'1.7rem', fontWeight:800, color:'#1e293b' }}>Compound Inequalities</h2>
                <p style={{ margin:'0 0 20px', color:'#64748b', fontSize:'0.95rem' }}>Two inequalities joined by AND or OR - each has a different solution structure.</p>
                <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:24 }}>
                  <div>
                    <div style={{ background:'#eff6ff', border:'1px solid #bfdbfe', borderRadius:12, padding:'18px 20px', marginBottom:16 }}>
                      <div style={{ fontWeight:800, color:'#1d4ed8', fontSize:'0.95rem', marginBottom:8 }}>AND Inequalities</div>
                      <p style={{ margin:'0 0 10px', color:'#374151', fontSize:'0.88rem', lineHeight:1.7 }}>Both conditions must be true simultaneously. The solution is the <strong>intersection</strong> - values that satisfy both.</p>
                      <div style={{ fontFamily:'monospace', background:'#dbeafe', padding:'8px 12px', borderRadius:8, color:'#1d4ed8', fontWeight:700 }}>−1 &lt; x &lt; 5</div>
                      <div style={{ fontSize:'0.78rem', color:'#64748b', marginTop:6 }}>Graph: shaded BETWEEN the two values</div>
                    </div>
                    <div style={{ background:'#faf5ff', border:'1px solid #ddd6fe', borderRadius:12, padding:'18px 20px' }}>
                      <div style={{ fontWeight:800, color:'#7c3aed', fontSize:'0.95rem', marginBottom:8 }}>OR Inequalities</div>
                      <p style={{ margin:'0 0 10px', color:'#374151', fontSize:'0.88rem', lineHeight:1.7 }}>At least one condition must be true. The solution is the <strong>union</strong> - values satisfying either one.</p>
                      <div style={{ fontFamily:'monospace', background:'#ede9fe', padding:'8px 12px', borderRadius:8, color:'#7c3aed', fontWeight:700 }}>x &lt; −2  OR  x &gt; 4</div>
                      <div style={{ fontSize:'0.78rem', color:'#64748b', marginTop:6 }}>Graph: two arrows pointing OUTWARD</div>
                    </div>
                  </div>
                  <div>
                    <div style={{ background:'linear-gradient(135deg,#f0f9ff,#faf5ff)', borderRadius:14, border:'1px solid #e5e7eb', padding:22, marginBottom:16 }}>
                      <div style={{ fontWeight:700, color:'#64748b', fontSize:'0.82rem', marginBottom:12, textAlign:'center' }}>AND vs OR at a glance</div>
                      <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:10 }}>
                        {[['AND', 'Intersection', '∩', '#dbeafe', '#1d4ed8'], ['OR', 'Union', '∪', '#ede9fe', '#7c3aed']].map(([type, set, sym, bg, color]) => (
                          <div key={type} style={{ background:bg, borderRadius:10, padding:'12px', textAlign:'center' }}>
                            <div style={{ fontSize:'1.5rem', fontWeight:900, color, fontFamily:'monospace' }}>{sym}</div>
                            <div style={{ fontWeight:700, color, fontSize:'0.85rem' }}>{type}</div>
                            <div style={{ color:'#64748b', fontSize:'0.75rem' }}>{set}</div>
                          </div>
                        ))}
                      </div>
                    </div>
                    <div style={{ background:'#fef9c3', border:'1px solid #fde047', borderRadius:10, padding:'14px 16px' }}>
                      <div style={{ fontWeight:700, color:'#854d0e', fontSize:'0.85rem', marginBottom:6 }}>💡 Solving AND inequalities</div>
                      <p style={{ margin:0, color:'#713f12', fontSize:'0.88rem', lineHeight:1.7 }}>Apply the same operation to <em>all three parts</em> at once: <br/><code style={{ fontFamily:'monospace' }}>1 ≤ 2x + 3 ≤ 9</code> → subtract 3 from all → divide all by 2.</p>
                    </div>
                  </div>
                </div>
              </div>
            </>}

            {/* ══ LESSON 6: Absolute Value Inequalities ══ */}
            {activeLesson === 6 && <>
              <div style={{ background:'#fff', borderRadius:16, padding:32, boxShadow:'0 2px 16px rgba(0,0,0,0.07)', border:'1px solid #e5e7eb' }}>
                <div style={{ display:'flex', alignItems:'center', gap:10, marginBottom:18 }}>
                  <span style={{ background:'#fee2e2', color:'#dc2626', borderRadius:999, padding:'4px 14px', fontSize:'0.8rem', fontWeight:700 }}>| | Lesson 6</span>
                </div>
                <h2 style={{ margin:'0 0 8px', fontSize:'1.7rem', fontWeight:800, color:'#1e293b' }}>Absolute Value Inequalities</h2>
                <p style={{ margin:'0 0 20px', color:'#64748b', fontSize:'0.95rem' }}>Absolute value measures distance from zero. The &lt; rule gives AND; the &gt; rule gives OR.</p>
                <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:24 }}>
                  <div>
                    <div style={{ background:'#eff6ff', border:'1px solid #bfdbfe', borderRadius:12, padding:'18px 20px', marginBottom:16 }}>
                      <div style={{ fontWeight:800, color:'#1d4ed8', fontSize:'0.95rem', marginBottom:8 }}>|x| &lt; a  →  AND rule</div>
                      <p style={{ margin:'0 0 10px', color:'#374151', fontSize:'0.88rem', lineHeight:1.7 }}>"Less than" absolute value creates a bounded solution:</p>
                      <div style={{ fontFamily:'monospace', background:'#dbeafe', padding:'8px 12px', borderRadius:8, color:'#1d4ed8', fontWeight:700, marginBottom:4 }}>|x| &lt; 4  →  −4 &lt; x &lt; 4</div>
                      <div style={{ fontSize:'0.78rem', color:'#64748b' }}>Think: x is within 4 units of zero</div>
                    </div>
                    <div style={{ background:'#fef2f2', border:'1px solid #fca5a5', borderRadius:12, padding:'18px 20px' }}>
                      <div style={{ fontWeight:800, color:'#dc2626', fontSize:'0.95rem', marginBottom:8 }}>|x| &gt; a  →  OR rule</div>
                      <p style={{ margin:'0 0 10px', color:'#374151', fontSize:'0.88rem', lineHeight:1.7 }}>"Greater than" absolute value creates an unbounded solution:</p>
                      <div style={{ fontFamily:'monospace', background:'#fee2e2', padding:'8px 12px', borderRadius:8, color:'#dc2626', fontWeight:700, marginBottom:4 }}>|x| &gt; 3  →  x &lt; −3 OR x &gt; 3</div>
                      <div style={{ fontSize:'0.78rem', color:'#64748b' }}>Think: x is more than 3 units from zero</div>
                    </div>
                  </div>
                  <div>
                    <div style={{ background:'linear-gradient(135deg,#f0f9ff,#fef2f2)', borderRadius:14, border:'1px solid #e5e7eb', padding:22, marginBottom:16 }}>
                      <div style={{ fontWeight:700, color:'#374151', fontSize:'0.88rem', marginBottom:14, textAlign:'center' }}>The Two Rules Side by Side</div>
                      <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:10 }}>
                        <div style={{ background:'#dbeafe', borderRadius:10, padding:'10px 12px', textAlign:'center' }}>
                          <div style={{ fontFamily:'monospace', fontWeight:900, color:'#1d4ed8', fontSize:'1.1rem' }}>|x| &lt; a</div>
                          <div style={{ fontSize:'0.72rem', color:'#1d4ed8', marginTop:4 }}>−a &lt; x &lt; a<br/>AND compound</div>
                        </div>
                        <div style={{ background:'#fee2e2', borderRadius:10, padding:'10px 12px', textAlign:'center' }}>
                          <div style={{ fontFamily:'monospace', fontWeight:900, color:'#dc2626', fontSize:'1.1rem' }}>|x| &gt; a</div>
                          <div style={{ fontSize:'0.72rem', color:'#dc2626', marginTop:4 }}>x &lt; −a OR x &gt; a<br/>OR compound</div>
                        </div>
                      </div>
                    </div>
                    <div style={{ background:'#fef9c3', border:'1px solid #fde047', borderRadius:10, padding:'14px 16px' }}>
                      <div style={{ fontWeight:700, color:'#854d0e', fontSize:'0.85rem', marginBottom:6 }}>💡 Memory trick</div>
                      <p style={{ margin:0, color:'#713f12', fontSize:'0.88rem', lineHeight:1.7 }}>"Less than" → <strong>AND</strong> (the solution is a <em>narrow</em> range between two values)<br/>"Greater than" → <strong>OR</strong> (the solution <em>spreads out</em> in two directions)</p>
                    </div>
                  </div>
                </div>
              </div>
            </>}

            {/* ══ LESSON 7: Graphing on a Number Line ══ */}
            {activeLesson === 7 && <>
              <div style={{ background:'#fff', borderRadius:16, padding:32, boxShadow:'0 2px 16px rgba(0,0,0,0.07)', border:'1px solid #e5e7eb' }}>
                <div style={{ display:'flex', alignItems:'center', gap:10, marginBottom:18 }}>
                  <span style={{ background:'#d1fae5', color:'#065f46', borderRadius:999, padding:'4px 14px', fontSize:'0.8rem', fontWeight:700 }}>📏 Lesson 7</span>
                </div>
                <h2 style={{ margin:'0 0 8px', fontSize:'1.7rem', fontWeight:800, color:'#1e293b' }}>Graphing on a Number Line</h2>
                <p style={{ margin:'0 0 20px', color:'#64748b', fontSize:'0.95rem' }}>Visualize inequality solutions as regions on a number line using open/closed circles and arrows.</p>
                <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:24 }}>
                  <div>
                    <div style={{ background:'#f0fdf4', border:'1px solid #86efac', borderRadius:12, padding:'18px 20px', marginBottom:16 }}>
                      <div style={{ fontWeight:800, color:'#166534', fontSize:'0.95rem', marginBottom:12 }}>Circle Types</div>
                      {[['○ Open circle', 'Used for strict inequalities (&lt; or &gt;)', 'The endpoint is NOT a solution', '#fef2f2', '#dc2626'], ['● Closed circle', 'Used for inclusive inequalities (≤ or ≥)', 'The endpoint IS a solution', '#f0fdf4', '#16a34a']].map(([type, when, meaning, bg, color]) => (
                        <div key={type} style={{ background:bg, borderRadius:10, padding:'10px 14px', marginBottom:8 }}>
                          <div style={{ fontWeight:700, color, fontSize:'0.88rem' }}>{type}</div>
                          <div style={{ fontSize:'0.78rem', color:'#374151', marginTop:3 }}>{when}</div>
                          <div style={{ fontSize:'0.75rem', color:'#64748b', fontStyle:'italic', marginTop:2 }}>{meaning}</div>
                        </div>
                      ))}
                    </div>
                    <div style={{ background:'#fef2f2', border:'1px solid #fca5a5', borderRadius:10, padding:'14px 16px' }}>
                      <div style={{ fontWeight:700, fontSize:'0.82rem', color:'#991b1b', marginBottom:6 }}>⚠️ Most common error:</div>
                      <div style={{ color:'#dc2626', fontSize:'0.88rem', lineHeight:1.7 }}>Using an open circle when the problem has ≤ or ≥. Always check whether the boundary value itself is included!</div>
                    </div>
                  </div>
                  <div>
                    <div style={{ background:'linear-gradient(135deg,#f0f9ff,#f0fdf4)', borderRadius:14, border:'1px solid #e5e7eb', padding:22, marginBottom:16 }}>
                      <div style={{ fontWeight:700, color:'#374151', fontSize:'0.88rem', marginBottom:14, textAlign:'center' }}>Graphing Examples</div>
                      {[['x > 2', '○', '→', 'Open at 2, arrow right'], ['x ≤ −1', '●', '←', 'Closed at −1, arrow left'], ['−3 ≤ x < 2', '● shade ○', '', 'Closed −3, open 2, shade between']].map(([ineq, circle, arrow, desc]) => (
                        <div key={ineq} style={{ background:'#fff', borderRadius:8, padding:'8px 12px', marginBottom:8, border:'1px solid #e2e8f0' }}>
                          <div style={{ fontFamily:'monospace', fontWeight:700, color:'#1e293b', marginBottom:2 }}>{ineq}</div>
                          <div style={{ fontSize:'0.75rem', color:'#64748b' }}>{desc}</div>
                        </div>
                      ))}
                    </div>
                    <div style={{ background:'#fef9c3', border:'1px solid #fde047', borderRadius:10, padding:'14px 16px' }}>
                      <div style={{ fontWeight:700, color:'#854d0e', fontSize:'0.85rem', marginBottom:6 }}>💡 Arrow direction</div>
                      <p style={{ margin:0, color:'#713f12', fontSize:'0.88rem', lineHeight:1.7 }}>The arrow points in the direction of all solutions. Arrow right = larger values; arrow left = smaller values. For AND, shade between two points.</p>
                    </div>
                  </div>
                </div>
              </div>
            </>}

            {/* ══ LESSON 8: Graphing Linear Inequalities ══ */}
            {activeLesson === 8 && <>
              <div style={{ background:'#fff', borderRadius:16, padding:32, boxShadow:'0 2px 16px rgba(0,0,0,0.07)', border:'1px solid #e5e7eb' }}>
                <div style={{ display:'flex', alignItems:'center', gap:10, marginBottom:18 }}>
                  <span style={{ background:'#dbeafe', color:'#1d4ed8', borderRadius:999, padding:'4px 14px', fontSize:'0.8rem', fontWeight:700 }}>📈 Lesson 8</span>
                </div>
                <h2 style={{ margin:'0 0 8px', fontSize:'1.7rem', fontWeight:800, color:'#1e293b' }}>Graphing Linear Inequalities</h2>
                <p style={{ margin:'0 0 20px', color:'#64748b', fontSize:'0.95rem' }}>Graph the boundary line, then shade the half-plane that satisfies the inequality.</p>
                <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:24 }}>
                  <div>
                    <p style={{ margin:'0 0 14px', color:'#374151', lineHeight:1.8, fontSize:'0.97rem' }}>Linear inequalities in two variables (x and y) have solutions that are entire <strong style={{ color:'#2563eb' }}>half-planes</strong> - one side of a boundary line on the coordinate plane.</p>
                    <div style={{ background:'#f0fdf4', border:'1px solid #86efac', borderRadius:10, padding:'14px 16px', marginBottom:14 }}>
                      <div style={{ fontWeight:700, fontSize:'0.82rem', color:'#166534', marginBottom:8 }}>✅ Steps to graph a linear inequality:</div>
                      {['Graph the boundary line y = mx + b', 'Use DASHED line for strict (< or >)', 'Use SOLID line for inclusive (≤ or ≥)', 'Pick a test point (usually origin (0,0))', 'If true → shade that side; if false → shade opposite'].map((s,i) => (
                        <div key={i} style={{ fontSize:'0.85rem', color:'#15803d', marginBottom:4 }}>  {i+1}. {s}</div>
                      ))}
                    </div>
                    <div style={{ background:'#fef2f2', border:'1px solid #fca5a5', borderRadius:10, padding:'14px 16px' }}>
                      <div style={{ fontWeight:700, fontSize:'0.82rem', color:'#991b1b', marginBottom:6 }}>⚠️ Dashed vs Solid:</div>
                      <div style={{ color:'#dc2626', fontSize:'0.88rem', lineHeight:1.7 }}>A dashed line means the line itself is NOT part of the solution. A solid line IS included.</div>
                    </div>
                  </div>
                  <div>
                    <div style={{ background:'linear-gradient(135deg,#f0f9ff,#faf5ff)', borderRadius:14, border:'1px solid #e5e7eb', padding:22, marginBottom:16 }}>
                      <div style={{ fontWeight:700, color:'#374151', fontSize:'0.88rem', marginBottom:12, textAlign:'center' }}>Quick Reference</div>
                      {[['y > mx + b', 'Dashed, shade ABOVE'], ['y < mx + b', 'Dashed, shade BELOW'], ['y ≥ mx + b', 'Solid, shade ABOVE'], ['y ≤ mx + b', 'Solid, shade BELOW']].map(([ineq, rule]) => (
                        <div key={ineq} style={{ display:'flex', justifyContent:'space-between', padding:'6px 10px', background:'#fff', borderRadius:8, marginBottom:6, border:'1px solid #e2e8f0' }}>
                          <span style={{ fontFamily:'monospace', fontWeight:700, color:'#1e293b', fontSize:'0.82rem' }}>{ineq}</span>
                          <span style={{ color:'#64748b', fontSize:'0.78rem' }}>{rule}</span>
                        </div>
                      ))}
                    </div>
                    <div style={{ background:'#fef9c3', border:'1px solid #fde047', borderRadius:10, padding:'14px 16px' }}>
                      <div style={{ fontWeight:700, color:'#854d0e', fontSize:'0.85rem', marginBottom:6 }}>💡 Test point trick</div>
                      <p style={{ margin:0, color:'#713f12', fontSize:'0.88rem', lineHeight:1.7 }}>Always test (0,0) first - it's the easiest point to calculate. If the line passes through the origin, test (0,1) or (1,0) instead.</p>
                    </div>
                  </div>
                </div>
              </div>
            </>}

            {/* ══ LESSON 9: Systems of Inequalities ══ */}
            {activeLesson === 9 && <>
              <div style={{ background:'#fff', borderRadius:16, padding:32, boxShadow:'0 2px 16px rgba(0,0,0,0.07)', border:'1px solid #e5e7eb' }}>
                <div style={{ display:'flex', alignItems:'center', gap:10, marginBottom:18 }}>
                  <span style={{ background:'#ede9fe', color:'#7c3aed', borderRadius:999, padding:'4px 14px', fontSize:'0.8rem', fontWeight:700 }}>🔗 Lesson 9</span>
                </div>
                <h2 style={{ margin:'0 0 8px', fontSize:'1.7rem', fontWeight:800, color:'#1e293b' }}>Systems of Inequalities</h2>
                <p style={{ margin:'0 0 20px', color:'#64748b', fontSize:'0.95rem' }}>Two or more inequalities graphed together - the solution is the overlapping region.</p>
                <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:24 }}>
                  <div>
                    <p style={{ margin:'0 0 14px', color:'#374151', lineHeight:1.8, fontSize:'0.97rem' }}>A system of inequalities has a solution that is the set of all points satisfying <strong style={{ color:'#7c3aed' }}>every inequality simultaneously</strong>. Graphically, this is the region where all shaded areas overlap.</p>
                    <div style={{ background:'#f0fdf4', border:'1px solid #86efac', borderRadius:10, padding:'14px 16px', marginBottom:14 }}>
                      <div style={{ fontWeight:700, fontSize:'0.82rem', color:'#166534', marginBottom:8 }}>✅ How to solve a system:</div>
                      {['Graph each inequality separately', 'Shade the solution region for each', 'Identify the overlapping shaded area', 'Verify a test point works in ALL inequalities'].map((s,i) => (
                        <div key={i} style={{ fontSize:'0.85rem', color:'#15803d', marginBottom:4 }}>  {i+1}. {s}</div>
                      ))}
                    </div>
                    <div style={{ background:'#fef2f2', border:'1px solid #fca5a5', borderRadius:10, padding:'14px 16px' }}>
                      <div style={{ fontWeight:700, fontSize:'0.82rem', color:'#991b1b', marginBottom:6 }}>❌ No solution:</div>
                      <div style={{ color:'#dc2626', fontSize:'0.88rem', lineHeight:1.7 }}>If the shaded regions don't overlap at all, the system has NO solution (e.g., y &gt; 3 and y &lt; 1 simultaneously).</div>
                    </div>
                  </div>
                  <div>
                    <div style={{ background:'linear-gradient(135deg,#faf5ff,#eff6ff)', borderRadius:14, border:'1px solid #e5e7eb', padding:22, marginBottom:16 }}>
                      <div style={{ fontWeight:700, color:'#374151', fontSize:'0.88rem', marginBottom:12, textAlign:'center' }}>Solution Types</div>
                      {[['Bounded region', 'Finite polygon-shaped area', '#d1fae5', '#166534'], ['Unbounded region', 'Infinite shaded area', '#dbeafe', '#1d4ed8'], ['No solution', 'No overlap at all', '#fee2e2', '#dc2626']].map(([type, desc, bg, color]) => (
                        <div key={type} style={{ background:bg, borderRadius:10, padding:'8px 12px', marginBottom:8 }}>
                          <div style={{ fontWeight:700, color, fontSize:'0.82rem' }}>{type}</div>
                          <div style={{ fontSize:'0.75rem', color:'#64748b' }}>{desc}</div>
                        </div>
                      ))}
                    </div>
                    <div style={{ background:'#fef9c3', border:'1px solid #fde047', borderRadius:10, padding:'14px 16px' }}>
                      <div style={{ fontWeight:700, color:'#854d0e', fontSize:'0.85rem', marginBottom:6 }}>💡 Check any corner point</div>
                      <p style={{ margin:0, color:'#713f12', fontSize:'0.88rem', lineHeight:1.7 }}>A point on the boundary of the overlapping region satisfies the inequalities with ≤ or ≥ (but not strict &lt; or &gt;). Always verify with test points.</p>
                    </div>
                  </div>
                </div>
              </div>
            </>}

            {/* ══ LESSON 10: Word Problems ══ */}
            {activeLesson === 10 && <>
              <div style={{ background:'#fff', borderRadius:16, padding:32, boxShadow:'0 2px 16px rgba(0,0,0,0.07)', border:'1px solid #e5e7eb' }}>
                <div style={{ display:'flex', alignItems:'center', gap:10, marginBottom:18 }}>
                  <span style={{ background:'#fef3c7', color:'#b45309', borderRadius:999, padding:'4px 14px', fontSize:'0.8rem', fontWeight:700 }}>📝 Lesson 10</span>
                </div>
                <h2 style={{ margin:'0 0 8px', fontSize:'1.7rem', fontWeight:800, color:'#1e293b' }}>Word Problems with Inequalities</h2>
                <p style={{ margin:'0 0 20px', color:'#64748b', fontSize:'0.95rem' }}>Translate real-world scenarios into inequalities and solve for practical answers.</p>
                <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:24 }}>
                  <div>
                    <p style={{ margin:'0 0 14px', color:'#374151', lineHeight:1.8, fontSize:'0.97rem' }}>Word problems become much easier once you know the key <strong style={{ color:'#d97706' }}>translation phrases</strong>. These phrases always signal which inequality symbol to use.</p>
                    <div style={{ background:'#f0fdf4', border:'1px solid #86efac', borderRadius:10, padding:'14px 16px', marginBottom:14 }}>
                      <div style={{ fontWeight:700, fontSize:'0.82rem', color:'#166534', marginBottom:10 }}>✅ Key translation phrases:</div>
                      {[['at least / no less than / minimum', '≥'], ['at most / no more than / maximum', '≤'], ['more than / exceeds / greater than', '>'], ['less than / fewer than / below', '<'], ['between (exclusive)', '< x <'], ['between (inclusive)', '≤ x ≤']].map(([phrase, sym]) => (
                        <div key={phrase} style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:5, padding:'5px 8px', background:'rgba(255,255,255,0.7)', borderRadius:7 }}>
                          <span style={{ color:'#374151', fontSize:'0.8rem', fontStyle:'italic' }}>{phrase}</span>
                          <span style={{ fontFamily:'monospace', fontWeight:800, color:'#16a34a', fontSize:'1rem' }}>{sym}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div>
                    <div style={{ background:'linear-gradient(135deg,#fffbeb,#fef9c3)', borderRadius:14, border:'1px solid #fde68a', padding:22, marginBottom:16 }}>
                      <div style={{ fontWeight:700, color:'#b45309', fontSize:'0.88rem', marginBottom:12 }}>Problem-solving steps:</div>
                      {[['1', 'Read the problem carefully - identify what you\'re finding'], ['2', 'Define the variable (let x = ...)'], ['3', 'Translate the condition into an inequality'], ['4', 'Solve the inequality'], ['5', 'Check: does your answer make real-world sense?']].map(([n, s]) => (
                        <div key={n} style={{ display:'flex', gap:10, alignItems:'flex-start', marginBottom:8 }}>
                          <div style={{ width:22, height:22, borderRadius:'50%', background:'#d97706', color:'#fff', display:'flex', alignItems:'center', justifyContent:'center', fontSize:'0.75rem', fontWeight:800, flexShrink:0 }}>{n}</div>
                          <span style={{ color:'#374151', fontSize:'0.85rem', lineHeight:1.5 }}>{s}</span>
                        </div>
                      ))}
                    </div>
                    <div style={{ background:'#fef9c3', border:'1px solid #fde047', borderRadius:10, padding:'14px 16px' }}>
                      <div style={{ fontWeight:700, color:'#854d0e', fontSize:'0.85rem', marginBottom:6 }}>💡 Whole number answers</div>
                      <p style={{ margin:0, color:'#713f12', fontSize:'0.88rem', lineHeight:1.7 }}>When context requires whole numbers (people, books, items), always round your answer in the direction that keeps the inequality true - never round the "wrong" way!</p>
                    </div>
                  </div>
                </div>
              </div>
            </>}

            {/* ── EXAMPLES SECTION (all lessons 1–10) ── */}
            {activeLesson <= 10 && (
              <div style={{ background:'#f8fafc', borderRadius:14, border:'1px solid #e2e8f0', padding:'20px 24px' }}>
                <h2 style={{ fontSize:'1rem', fontWeight:700, color:'#1e293b', marginBottom:14 }}>📚 Step-by-Step Examples</h2>
                <div style={{ display:'flex', gap:8, marginBottom:18, flexWrap:'wrap' }}>
                  {currentExamples.map((ex, i) => (
                    <button key={i} onClick={() => handleExampleTabChange(i)}
                      style={{ padding:'7px 16px', borderRadius:8, border:'1.5px solid', borderColor: activeExample === i ? '#2563eb' : '#e2e8f0', background: activeExample === i ? '#eff6ff' : '#fff', color: activeExample === i ? '#2563eb' : '#64748b', fontWeight:600, fontSize:'0.82rem', cursor:'pointer' }}>
                      {ex.title} {exampleComplete[i] ? '✓' : ''}
                    </button>
                  ))}
                </div>
                {(() => {
                  const ex = currentExamples[activeExample];
                  const step = ex.steps[equationStep];
                  return (
                    <div style={{ animation:'fadeSlideUp 0.3s ease' }}>
                      <div style={{ background: ex.color, borderRadius:12, padding:'20px 24px', marginBottom:14, textAlign:'center' }}>
                        <div style={{ color:'rgba(255,255,255,0.7)', fontSize:'0.75rem', fontWeight:600, marginBottom:6, textTransform:'uppercase', letterSpacing:1 }}>Step {equationStep + 1} of {ex.steps.length}</div>
                        <div style={{ color:'#fff', fontSize:'1.5rem', fontWeight:800, letterSpacing:1 }}>{step.eq}</div>
                      </div>
                      <div style={{ background:'#fff', border:'1.5px solid #e2e8f0', borderRadius:10, padding:'14px 18px', marginBottom:10 }}>
                        <div style={{ fontWeight:700, color:'#1e293b', marginBottom:4 }}>{step.action}</div>
                        <div style={{ color:'#64748b', fontSize:'0.88rem', lineHeight:1.5 }}>{step.note}</div>
                      </div>
                      <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center' }}>
                        <div style={{ display:'flex', gap:6 }}>
                          {ex.steps.map((_, si) => (
                            <div key={si} style={{ width:8, height:8, borderRadius:'50%', background: si <= equationStep ? ex.color : '#e2e8f0', transition:'background 0.3s' }} />
                          ))}
                        </div>
                        <button className="sgi-step-btn" onClick={advanceStep}
                          style={{ background: equationStep < ex.steps.length - 1 ? '#2563eb' : '#16a34a', color:'#fff', border:'none', borderRadius:10, padding:'10px 22px', fontWeight:700, fontSize:'0.88rem', cursor:'pointer' }}>
                          {equationStep < ex.steps.length - 1 ? 'Next Step →' : exampleComplete[activeExample] ? '✓ Done' : 'Complete ✓'}
                        </button>
                      </div>
                    </div>
                  );
                })()}
              </div>
            )}

            {/* ── PRACTICE SECTION (all lessons 1–10) ── */}
            {activeLesson <= 10 && (
              <div style={{ background:'#f0fdf4', borderRadius:14, border:'1px solid #bbf7d0', padding:'20px 24px' }}>
                <h2 style={{ fontSize:'1rem', fontWeight:700, color:'#14532d', marginBottom:14 }}>✏️ Practice Problems</h2>
                {practiceDone ? (
                  <div style={{ textAlign:'center', padding:'24px 0' }}>
                    <div style={{ fontSize:'2.5rem', marginBottom:8 }}>🎉</div>
                    <div style={{ fontWeight:700, color:'#14532d', fontSize:'1.1rem' }}>Practice Complete!</div>
                    <div style={{ color:'#16a34a', marginTop:4 }}>{practiceCorrect}/{currentPracticeSet.length} correct</div>
                  </div>
                ) : (
                  <div style={{ animation:'fadeSlideUp 0.3s ease' }}>
                    <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:12 }}>
                      <span style={{ fontSize:'0.78rem', color:'#64748b', fontWeight:600 }}>Question {practiceIdx + 1} of {currentPracticeSet.length}</span>
                      <span style={{ fontSize:'0.72rem', fontWeight:700, padding:'3px 10px', borderRadius:999, background: diffBg(currentPracticeSet[practiceIdx].difficulty), color: diffColor(currentPracticeSet[practiceIdx].difficulty) }}>{currentPracticeSet[practiceIdx].difficulty}</span>
                    </div>
                    <div style={{ fontWeight:600, color:'#1e293b', fontSize:'0.95rem', marginBottom:14, lineHeight:1.45 }}>{currentPracticeSet[practiceIdx].q}</div>
                    <div style={{ display:'flex', flexDirection:'column', gap:8, marginBottom:14 }}>
                      {currentPracticeSet[practiceIdx].options.map((opt, oi) => (
                        <button key={oi} className="sgi-ans-btn" onClick={() => handlePracticeAnswer(oi)} style={answerBtnStyle(oi, currentPracticeSet[practiceIdx].correct, selectedAnswer)}>
                          <span style={{ display:'inline-flex', alignItems:'center', justifyContent:'center', width:24, height:24, borderRadius:'50%', background:'#f1f5f9', fontWeight:700, fontSize:'0.78rem', marginRight:10 }}>{['A','B','C','D'][oi]}</span>
                          {opt}
                        </button>
                      ))}
                    </div>
                    {selectedAnswer !== null && (
                      <div style={{ display:'flex', justifyContent:'flex-end' }}>
                        <button onClick={nextPractice} style={{ background:'#2563eb', color:'#fff', border:'none', borderRadius:10, padding:'10px 22px', fontWeight:700, cursor:'pointer' }}>
                          {practiceIdx < currentPracticeSet.length - 1 ? 'Next →' : 'Finish Practice'}
                        </button>
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}

            {/* ── LESSON QUIZ LAUNCH (all lessons 1–10) ── */}
            {activeLesson <= 10 && !lessonQuizStarted && !lessonQuizDone && (
              <div style={{ background:'linear-gradient(135deg,#1e40af,#2563eb)', borderRadius:14, padding:'24px 28px', textAlign:'center' }}>
                <div style={{ fontSize:'2rem', marginBottom:8 }}>📝</div>
                <div style={{ color:'#fff', fontWeight:800, fontSize:'1.1rem', marginBottom:6 }}>Topic Quiz</div>
                <div style={{ color:'rgba(255,255,255,0.8)', fontSize:'0.88rem', marginBottom:18 }}>Test your knowledge - {LESSON_QUIZZES[activeLesson]?.length || 5} questions on {LESSONS_LIST.find(l => l.id === activeLesson)?.title}</div>
                <button className="sgi-quiz-launch-btn" onClick={() => { setLessonQuizStarted(true); setLessonQuizFullscreen(true); }}
                  style={{ background:'#fff', color:'#2563eb', border:'none', borderRadius:10, padding:'12px 28px', fontWeight:700, fontSize:'0.95rem', cursor:'pointer' }}>
                  Start Quiz →
                </button>
              </div>
            )}
            {activeLesson <= 10 && lessonQuizDone && (
              <div style={{ background:'#f0fdf4', borderRadius:14, border:'2px solid #bbf7d0', padding:'24px', textAlign:'center' }}>
                <div style={{ fontSize:'2.5rem', marginBottom:8 }}>🏆</div>
                <div style={{ fontWeight:800, color:'#14532d', fontSize:'1.1rem', marginBottom:4 }}>Quiz Complete!</div>
                <div style={{ color:'#16a34a' }}>{lessonQuizScore}/{LESSON_QUIZZES[activeLesson]?.length} correct</div>
              </div>
            )}

            </div>{/* end lesson content flex */}

            {/* ── LESSON 11: FINAL CHALLENGE QUIZ ── */}
            {activeLesson === 11 && <>
              {!quizMode && !quizDone && (
                <div style={{ background:'linear-gradient(135deg,#1e40af,#7c3aed)', borderRadius:16, padding:36, textAlign:'center' }}>
                  <div style={{ fontSize:'3rem', marginBottom:12 }}>🏆</div>
                  <h2 style={{ color:'#fff', fontWeight:800, fontSize:'1.5rem', marginBottom:8 }}>Final Challenge Quiz</h2>
                  <p style={{ color:'rgba(255,255,255,0.85)', marginBottom:24 }}>{QUIZ_QUESTIONS.length} questions covering all Solving & Graphing Inequalities topics</p>
                  <button onClick={() => setQuizMode(true)} style={{ background:'#fff', color:'#2563eb', border:'none', borderRadius:12, padding:'14px 36px', fontSize:'1rem', fontWeight:800, cursor:'pointer' }}>
                    Start Final Quiz →
                  </button>
                </div>
              )}
              {quizDone && (
                <div style={{ textAlign:'center', padding:'32px 0', animation:'scaleIn 0.4s ease' }}>
                  <div style={{ fontSize:'3.5rem', marginBottom:12 }}>{quizPassed ? '🎉' : '📚'}</div>
                  <h2 style={{ fontWeight:800, color: quizPassed ? '#16a34a' : '#dc2626', marginBottom:8 }}>{quizPassed ? 'Congratulations!' : 'Keep Practicing!'}</h2>
                  <div style={{ fontSize:'2rem', fontWeight:800, color:'#1e293b', marginBottom:4 }}>{quizPct}%</div>
                  <div style={{ color:'#64748b', marginBottom:24 }}>{quizScore} / {QUIZ_QUESTIONS.length} correct</div>
                  <button onClick={() => { setQuizMode(false); setQuizIdx(0); setQuizScore(0); setQuizSelectedAnswer(null); setQuizDone(false); }}
                    style={{ background:'#2563eb', color:'#fff', border:'none', borderRadius:10, padding:'12px 28px', fontWeight:700, cursor:'pointer' }}>
                    Retry Quiz
                  </button>
                </div>
              )}
            </>}

          </div>{/* end scrollable */}
        </div>{/* end right content */}
      </div>{/* end main layout */}

      {/* ── HEART SHOP MODAL ── */}
      {heartShopOpen && (
        <div onClick={() => setHeartShopOpen(false)} style={{ position:'fixed', inset:0, background:'rgba(0,0,0,0.45)', zIndex:600, display:'flex', alignItems:'center', justifyContent:'center', padding:24 }}>
          <div onClick={e => e.stopPropagation()} style={{ background:'#fff', borderRadius:20, padding:28, width:'100%', maxWidth:460, boxShadow:'0 24px 64px rgba(0,0,0,.22)' }}>
            <div style={{ textAlign:'center', marginBottom:22 }}>
              <div style={{ fontSize:44, marginBottom:8 }}>❤️</div>
              <h2 style={{ margin:0, fontSize:24, color:'#111827', fontWeight:800 }}>Heart Shop</h2>
              <p style={{ marginTop:8, color:'#6b7280', fontSize:14 }}>Restore your hearts to keep playing.</p>
            </div>
            <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:12, marginBottom:18 }}>
              <div style={{ background:'#eff6ff', border:'1px solid #bfdbfe', borderRadius:14, padding:16, textAlign:'center' }}>
                <div style={{ color:'#6b7280', fontSize:12, fontWeight:700, textTransform:'uppercase', letterSpacing:.6, marginBottom:6 }}>Current Hearts</div>
                <div style={{ color:'#1d4ed8', fontSize:24, fontWeight:800 }}>{hearts}/{maxHearts}</div>
              </div>
              <div style={{ background:'#fff7ed', border:'1px solid #fed7aa', borderRadius:14, padding:16, textAlign:'center' }}>
                <div style={{ color:'#6b7280', fontSize:12, fontWeight:700, textTransform:'uppercase', letterSpacing:.6, marginBottom:6 }}>Your Tokens</div>
                <div style={{ color:'#c2410c', fontSize:24, fontWeight:800 }}>🪙 {tokens}</div>
              </div>
            </div>
            <div style={{ background:'#f9fafb', border:'1px solid #e5e7eb', borderRadius:14, padding:14, marginBottom:18, textAlign:'center', color:'#374151', fontWeight:700 }}>1 Heart = {HEART_TOKEN_COST} Tokens</div>
            {hearts >= maxHearts ? (
              <div style={{ background:'#f0fdf4', border:'1px solid #bbf7d0', borderRadius:14, padding:14, color:'#166534', textAlign:'center', fontWeight:700, marginBottom:18 }}>Your hearts are already full.</div>
            ) : (
              <>
                <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit, minmax(88px, 1fr))', gap:10, marginBottom:18 }}>
                  {Array.from({ length: heartsNeeded }, (_, i) => i + 1).map(qty => {
                    const disabled = tokens < qty * HEART_TOKEN_COST;
                    const selected = selectedHeartQty === qty;
                    return (
                      <button key={qty} onClick={() => !disabled && setSelectedHeartQty(qty)} disabled={disabled}
                        style={{ borderRadius:12, padding:'12px 10px', border: selected ? '2px solid #2563eb' : '1px solid #d1d5db', background: selected ? '#eff6ff' : '#fff', color: disabled ? '#9ca3af' : '#111827', cursor: disabled ? 'not-allowed' : 'pointer', fontWeight:700 }}>
                        <div>{qty} ❤️</div>
                        <div style={{ fontSize:12, marginTop:4 }}>{qty * HEART_TOKEN_COST} tokens</div>
                      </button>
                    );
                  })}
                </div>
                {tokens < HEART_TOKEN_COST && <div style={{ background:'#fef2f2', border:'1px solid #fecaca', borderRadius:14, padding:12, color:'#991b1b', textAlign:'center', fontWeight:600, marginBottom:18 }}>Not enough tokens to buy hearts.</div>}
              </>
            )}
            <div style={{ display:'flex', gap:10 }}>
              <button onClick={() => setHeartShopOpen(false)} style={{ flex:1, padding:'13px 0', background:'#f3f4f6', border:'1px solid #e5e7eb', borderRadius:12, fontWeight:700, color:'#374151', cursor:'pointer' }}>Cancel</button>
              <button onClick={buyHearts} disabled={hearts >= maxHearts || maxAffordableHearts <= 0}
                style={{ flex:1.2, padding:'13px 0', background: hearts >= maxHearts || maxAffordableHearts <= 0 ? '#d1d5db' : 'linear-gradient(135deg,#f59e0b,#fbbf24)', border:'none', borderRadius:12, fontWeight:800, color:'#fff', cursor: hearts >= maxHearts || maxAffordableHearts <= 0 ? 'not-allowed' : 'pointer' }}>
                Buy {selectedHeartQty} Heart{selectedHeartQty > 1 ? 's' : ''} ({selectedHeartQty * HEART_TOKEN_COST} tokens)
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ── FINAL QUIZ FULLSCREEN OVERLAY ── */}
      {quizMode && !quizDone && (
        <div style={{ position:'fixed', inset:0, zIndex:500, background:'linear-gradient(180deg,#1e3a8a 0%,#2563eb 100%)', display:'flex', flexDirection:'column' }}>
          <div style={{ height:4, background:'rgba(255,255,255,0.2)' }}>
            <div style={{ height:'100%', background:'#fff', width:`${((quizIdx + 1) / QUIZ_QUESTIONS.length) * 100}%`, transition:'width 0.3s' }} />
          </div>
          <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', padding:'14px 24px' }}>
            <button onClick={() => { setQuizMode(false); setQuizIdx(0); setQuizSelectedAnswer(null); setQuizScore(0); }} style={{ background:'rgba(255,255,255,0.15)', border:'none', color:'#fff', borderRadius:'50%', width:36, height:36, cursor:'pointer', fontSize:18, display:'flex', alignItems:'center', justifyContent:'center' }}>✕</button>
            <div style={{ display:'flex', gap:10 }}>
              <div style={{ background:'rgba(255,255,255,0.2)', borderRadius:999, padding:'5px 14px', color:'#fff', fontWeight:700, fontSize:'0.82rem' }}>🪙 {tokens}</div>
              <div style={{ background:'rgba(255,255,255,0.2)', borderRadius:999, padding:'5px 14px', color:'#fff', fontWeight:700, fontSize:'0.82rem' }}>❤️ {hearts}</div>
            </div>
          </div>
          <div style={{ flex:1, display:'flex', alignItems:'center', justifyContent:'center', padding:'0 24px' }}>
            <div style={{ width:'100%', maxWidth:620 }}>
              <div style={{ color:'rgba(255,255,255,0.75)', fontSize:'0.75rem', fontWeight:700, textTransform:'uppercase', letterSpacing:2, marginBottom:20, textAlign:'center' }}>
                QUESTION {quizIdx + 1} OF {QUIZ_QUESTIONS.length}
              </div>
              <div style={{ color:'#fff', fontSize:'1.25rem', fontWeight:700, marginBottom:28, textAlign:'center', lineHeight:1.4 }}>{QUIZ_QUESTIONS[quizIdx].q}</div>
              <div style={{ display:'flex', flexDirection:'column', gap:12, marginBottom:24 }}>
                {QUIZ_QUESTIONS[quizIdx].options.map((opt, oi) => (
                  <button key={oi} onClick={() => handleQuizAnswer(oi)} style={quizBtnStyle(oi, QUIZ_QUESTIONS[quizIdx].correct, quizSelectedAnswer)}>
                    <span style={{ display:'inline-flex', alignItems:'center', justifyContent:'center', width:28, height:28, borderRadius:'50%', background:'rgba(37,99,235,0.15)', fontWeight:700, marginRight:12, fontSize:'0.82rem', flexShrink:0 }}>{['A','B','C','D'][oi]}</span>
                    {opt}
                  </button>
                ))}
              </div>
              {quizSelectedAnswer !== null && (
                <div style={{ display:'flex', justifyContent:'center' }}>
                  <button onClick={nextQuizQuestion} style={{ background:'#fff', color:'#2563eb', border:'none', borderRadius:12, padding:'13px 36px', fontWeight:800, fontSize:'1rem', cursor:'pointer' }}>
                    {quizIdx < QUIZ_QUESTIONS.length - 1 ? 'Next Question →' : 'Finish Quiz'}
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ── LESSON QUIZ FULLSCREEN OVERLAY ── */}
      {lessonQuizFullscreen && lessonQuizStarted && !lessonQuizDone && (() => {
        const questions = LESSON_QUIZZES[activeLesson] || [];
        const q = questions[lessonQuizIdx];
        if (!q) return null;
        return (
          <div style={{ position:'fixed', inset:0, zIndex:500, background:'linear-gradient(180deg,#1e3a8a 0%,#2563eb 100%)', display:'flex', flexDirection:'column' }}>
            <div style={{ height:4, background:'rgba(255,255,255,0.2)' }}>
              <div style={{ height:'100%', background:'#fff', width:`${((lessonQuizIdx + 1) / questions.length) * 100}%`, transition:'width 0.3s' }} />
            </div>
            <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', padding:'14px 24px' }}>
              <button onClick={() => { setLessonQuizFullscreen(false); setLessonQuizStarted(false); setLessonQuizIdx(0); setLessonQuizSelected(null); setLessonQuizScore(0); }} style={{ background:'rgba(255,255,255,0.15)', border:'none', color:'#fff', borderRadius:'50%', width:36, height:36, cursor:'pointer', fontSize:18, display:'flex', alignItems:'center', justifyContent:'center' }}>✕</button>
              <div style={{ display:'flex', gap:10 }}>
                <div style={{ background:'rgba(255,255,255,0.2)', borderRadius:999, padding:'5px 14px', color:'#fff', fontWeight:700, fontSize:'0.82rem' }}>🪙 {tokens}</div>
                <div style={{ background:'rgba(255,255,255,0.2)', borderRadius:999, padding:'5px 14px', color:'#fff', fontWeight:700, fontSize:'0.82rem' }}>❤️ {hearts}</div>
              </div>
            </div>
            <div style={{ flex:1, display:'flex', alignItems:'center', justifyContent:'center', padding:'0 24px' }}>
              <div style={{ width:'100%', maxWidth:620 }}>
                <div style={{ color:'rgba(255,255,255,0.75)', fontSize:'0.75rem', fontWeight:700, textTransform:'uppercase', letterSpacing:2, marginBottom:20, textAlign:'center' }}>
                  QUESTION {lessonQuizIdx + 1} OF {questions.length}
                </div>
                <div style={{ color:'#fff', fontSize:'1.25rem', fontWeight:700, marginBottom:28, textAlign:'center', lineHeight:1.4 }}>{q.q}</div>
                <div style={{ display:'flex', flexDirection:'column', gap:12, marginBottom:24 }}>
                  {q.options.map((opt, oi) => (
                    <button key={oi} onClick={() => handleLessonQuizAnswer(oi)} style={quizBtnStyle(oi, q.correct, lessonQuizSelected)}>
                      <span style={{ display:'inline-flex', alignItems:'center', justifyContent:'center', width:28, height:28, borderRadius:'50%', background:'rgba(37,99,235,0.15)', fontWeight:700, marginRight:12, fontSize:'0.82rem', flexShrink:0 }}>{['A','B','C','D'][oi]}</span>
                      {opt}
                    </button>
                  ))}
                </div>
                {lessonQuizSelected !== null && (
                  <div style={{ display:'flex', justifyContent:'center' }}>
                    <button onClick={nextLessonQuizQuestion} style={{ background:'#fff', color:'#2563eb', border:'none', borderRadius:12, padding:'13px 36px', fontWeight:800, fontSize:'1rem', cursor:'pointer' }}>
                      {lessonQuizIdx < questions.length - 1 ? 'Next Question →' : 'Finish Quiz'}
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        );
      })()}

      {/* ── XP POPS ── */}
      <div style={{ position:'fixed', bottom:90, right:30, zIndex:600, display:'flex', flexDirection:'column', gap:6, alignItems:'flex-end' }}>
        {xpPops.map(pop => (
          <div key={pop.id} style={{ background:'#16a34a', color:'#fff', borderRadius:999, padding:'5px 14px', fontWeight:700, fontSize:'0.88rem', animation:'xpBurst 2s ease forwards', pointerEvents:'none' }}>
            +{pop.amount} XP
          </div>
        ))}
      </div>

      {/* ── CONFETTI ── */}
      {showConfetti && confettiDots.map(dot => (
        <div key={dot.id} style={{ position:'fixed', top:dot.top, left:dot.left, width:dot.size, height:dot.size, borderRadius:'50%', background:dot.color, zIndex:9999, animation:`celebPop 1.5s ${dot.delay} ease forwards`, pointerEvents:'none' }} />
      ))}
    </div>
  );
}
