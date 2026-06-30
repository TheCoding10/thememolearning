import { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext.jsx';
import { ACTIONS } from '../context/appReducer.js';
import { HEART_TOKEN_COST, HEART_REGEN_MS } from '../data/constants.js';

// ─── CONSTANTS ───────────────────────────────────────────────────────────────

const LESSONS_LIST = [
  { id: 1,  title: 'Introduction to Equations',    xp: 50,  done: true  },
  { id: 2,  title: 'Variables and Constants',       xp: 50,  done: false },
  { id: 3,  title: 'One-Step Equations',            xp: 75,  done: false },
  { id: 4,  title: 'Two-Step Equations',            xp: 75,  done: false },
  { id: 5,  title: 'Multi-Step Equations',          xp: 100, done: false },
  { id: 6,  title: 'Variables on Both Sides',       xp: 100, done: false },
  { id: 7,  title: 'Distributive Property',         xp: 100, done: false },
  { id: 8,  title: 'Fractions in Equations',        xp: 125, done: false },
  { id: 9,  title: 'Decimals in Equations',         xp: 125, done: false },
  { id: 10, title: 'Word Problems',                 xp: 150, done: false },
  { id: 11, title: 'Final Challenge Quiz',          xp: 200, done: false },
];

const LESSON_EXAMPLES = {
  1: [ // Introduction to Equations
    { title: 'Addition Equation', equation: 'x + 5 = 9', color: '#2563eb', steps: [
      { eq: 'x + 5 = 9',         action: 'Start with the equation',        note: 'An equation says two sides are equal. We need to find what x is.', changed: null    },
      { eq: 'x + 5 − 5 = 9 − 5', action: 'Subtract 5 from BOTH sides',    note: 'Golden Rule: same operation on both sides keeps balance.',         changed: '− 5'   },
      { eq: 'x = 4',             action: '✓ Solution found!',              note: 'Check: 4 + 5 = 9 ✓ Always verify your answer.',                   changed: 'x = 4' },
    ]},
    { title: 'Subtraction Equation', equation: 'x − 4 = 7', color: '#7c3aed', steps: [
      { eq: 'x − 4 = 7',         action: 'Start with the equation',        note: '4 is subtracted from x. The inverse of subtraction is addition.', changed: null     },
      { eq: 'x − 4 + 4 = 7 + 4', action: 'Add 4 to BOTH sides',           note: 'Adding 4 cancels the −4 on the left side.',                       changed: '+ 4'    },
      { eq: 'x = 11',            action: '✓ Solution found!',              note: 'Check: 11 − 4 = 7 ✓',                                            changed: 'x = 11' },
    ]},
    { title: 'Multiplication Equation', equation: '3x = 15', color: '#059669', steps: [
      { eq: '3x = 15',           action: 'Start with the equation',        note: 'x is multiplied by 3. The inverse of multiplication is division.', changed: null     },
      { eq: '3x ÷ 3 = 15 ÷ 3',  action: 'Divide BOTH sides by 3',        note: 'Dividing by 3 cancels the coefficient 3.',                         changed: '÷ 3'    },
      { eq: 'x = 5',             action: '✓ Solution found!',              note: 'Check: 3(5) = 15 ✓',                                              changed: 'x = 5'  },
    ]},
  ],
  2: [ // Variables and Constants
    { title: 'Evaluating an Expression', equation: '4x + 3  when x = 5', color: '#7c3aed', steps: [
      { eq: '4x + 3',             action: 'Start with the expression',      note: 'x is the variable (unknown). 4 is the coefficient. 3 is the constant.', changed: null        },
      { eq: '4(5) + 3',           action: 'Substitute x = 5',              note: 'Replace every x with 5.',                                              changed: '(5)'        },
      { eq: '20 + 3',             action: 'Multiply the coefficient',       note: '4 × 5 = 20. Now add the constant.',                                    changed: '20'         },
      { eq: '= 23',               action: '✓ Value of the expression!',    note: 'When x = 5, the expression 4x + 3 equals 23.',                          changed: '= 23'       },
    ]},
    { title: 'Combining Like Terms', equation: '3x + 2x + 6 = 26', color: '#2563eb', steps: [
      { eq: '3x + 2x + 6 = 26',  action: 'Start with the equation',        note: '3x and 2x are like terms (same variable). 6 is a constant.',           changed: null         },
      { eq: '5x + 6 = 26',        action: 'Combine like terms: 3x + 2x',   note: '3x + 2x = 5x. Constants (6) stay separate.',                           changed: '5x'         },
      { eq: '5x = 20',            action: 'Subtract 6 from both sides',     note: 'Undo the constant term.',                                               changed: '5x = 20'    },
      { eq: 'x = 4',              action: '✓ Divide both sides by 5',      note: 'Check: 3(4)+2(4)+6 = 12+8+6 = 26 ✓',                                   changed: 'x = 4'      },
    ]},
    { title: 'Identifying & Solving', equation: '6x − 9 = 21', color: '#dc2626', steps: [
      { eq: '6x − 9 = 21',        action: 'Identify the parts',            note: 'Variable: x. Coefficient: 6. Constants: −9 (left) and 21 (right).',     changed: null         },
      { eq: '6x − 9 + 9 = 21 + 9', action: 'Add 9 to both sides',         note: 'Undo the constant −9 first.',                                            changed: '+ 9'        },
      { eq: '6x = 30',            action: 'Simplify',                      note: 'Now only the variable term remains on the left.',                        changed: '6x = 30'    },
      { eq: 'x = 5',              action: '✓ Divide both sides by 6',     note: 'Check: 6(5)−9 = 30−9 = 21 ✓',                                           changed: 'x = 5'      },
    ]},
  ],
  3: [ // One-Step Equations
    { title: 'Addition → Subtract', equation: 'x + 9 = 16', color: '#2563eb', steps: [
      { eq: 'x + 9 = 16',         action: 'Start with the equation',        note: 'Only one operation: +9. Undo it with subtraction.',                    changed: null     },
      { eq: 'x + 9 − 9 = 16 − 9', action: 'Subtract 9 from BOTH sides',    note: '+9 and −9 cancel each other. The equation stays balanced.',            changed: '− 9'    },
      { eq: 'x = 7',              action: '✓ Done in one step!',            note: 'Check: 7 + 9 = 16 ✓',                                                 changed: 'x = 7'  },
    ]},
    { title: 'Multiplication → Divide', equation: '8x = 56', color: '#7c3aed', steps: [
      { eq: '8x = 56',            action: 'Start with the equation',        note: 'Only one operation: ×8. Undo it with division.',                       changed: null     },
      { eq: '8x ÷ 8 = 56 ÷ 8',   action: 'Divide BOTH sides by 8',        note: '8 ÷ 8 = 1, so the coefficient disappears.',                            changed: '÷ 8'    },
      { eq: 'x = 7',              action: '✓ Done in one step!',            note: 'Check: 8(7) = 56 ✓',                                                   changed: 'x = 7'  },
    ]},
    { title: 'Division → Multiply', equation: 'x / 6 = 4', color: '#059669', steps: [
      { eq: 'x / 6 = 4',          action: 'Start with the equation',        note: 'Only one operation: ÷6. Undo it with multiplication.',                 changed: null     },
      { eq: 'x / 6 × 6 = 4 × 6', action: 'Multiply BOTH sides by 6',      note: '÷6 × 6 = 1, so the denominator disappears.',                           changed: '× 6'    },
      { eq: 'x = 24',             action: '✓ Done in one step!',            note: 'Check: 24 / 6 = 4 ✓',                                                  changed: 'x = 24' },
    ]},
  ],
  4: [ // Two-Step Equations
    { title: 'Add then Divide', equation: '2x + 5 = 13', color: '#2563eb', steps: [
      { eq: '2x + 5 = 13',         action: 'Start - two operations to undo', note: 'Operations on x: ×2 and +5. Undo in reverse: subtract 5 first.',      changed: null     },
      { eq: '2x + 5 − 5 = 13 − 5', action: 'Step 1: Subtract 5 from both sides', note: 'Undo the +5 (outermost operation).',                              changed: '− 5'    },
      { eq: '2x = 8',              action: 'Simplify',                       note: 'One operation left.',                                                   changed: '2x = 8' },
      { eq: '2x ÷ 2 = 8 ÷ 2',     action: 'Step 2: Divide both sides by 2', note: 'Undo the ×2 (the coefficient).',                                       changed: '÷ 2'    },
      { eq: 'x = 4',               action: '✓ Solution!',                   note: 'Check: 2(4)+5 = 8+5 = 13 ✓',                                           changed: 'x = 4'  },
    ]},
    { title: 'Subtract then Divide', equation: '3x − 7 = 14', color: '#7c3aed', steps: [
      { eq: '3x − 7 = 14',         action: 'Start - two operations to undo', note: 'Operations on x: ×3 and −7. Undo in reverse: add 7 first.',           changed: null     },
      { eq: '3x − 7 + 7 = 14 + 7', action: 'Step 1: Add 7 to both sides',   note: 'Undo the −7.',                                                          changed: '+ 7'    },
      { eq: '3x = 21',             action: 'Simplify',                       note: 'Clean equation now.',                                                    changed: '3x = 21'},
      { eq: '3x ÷ 3 = 21 ÷ 3',    action: 'Step 2: Divide both sides by 3', note: 'Undo the ×3.',                                                           changed: '÷ 3'    },
      { eq: 'x = 7',               action: '✓ Solution!',                   note: 'Check: 3(7)−7 = 21−7 = 14 ✓',                                          changed: 'x = 7'  },
    ]},
    { title: 'Subtract then Multiply', equation: 'x/4 + 3 = 8', color: '#059669', steps: [
      { eq: 'x/4 + 3 = 8',         action: 'Start - two operations to undo', note: 'Operations: ÷4 and +3. Undo in reverse: subtract 3 first.',           changed: null     },
      { eq: 'x/4 + 3 − 3 = 8 − 3', action: 'Step 1: Subtract 3 from both sides', note: 'Undo the +3.',                                                    changed: '− 3'    },
      { eq: 'x/4 = 5',             action: 'Simplify',                       note: 'The fraction is isolated.',                                              changed: 'x/4 = 5'},
      { eq: 'x/4 × 4 = 5 × 4',    action: 'Step 2: Multiply both sides by 4', note: 'Undo the ÷4.',                                                        changed: '× 4'    },
      { eq: 'x = 20',              action: '✓ Solution!',                    note: 'Check: 20/4+3 = 5+3 = 8 ✓',                                             changed: 'x = 20' },
    ]},
  ],
  5: [ // Multi-Step Equations
    { title: 'Combine Like Terms First', equation: '3x + 2x − 4 = 21', color: '#059669', steps: [
      { eq: '3x + 2x − 4 = 21',    action: 'Start - identify like terms',   note: '3x and 2x are like terms. Combine them first.',                        changed: null        },
      { eq: '5x − 4 = 21',         action: 'Combine: 3x + 2x = 5x',        note: 'Now it is a simpler two-step equation.',                                changed: '5x'        },
      { eq: '5x = 25',             action: 'Add 4 to both sides',            note: 'Undo the −4.',                                                          changed: '5x = 25'   },
      { eq: 'x = 5',               action: '✓ Divide both sides by 5',     note: 'Check: 3(5)+2(5)−4 = 15+10−4 = 21 ✓',                                  changed: 'x = 5'     },
    ]},
    { title: 'Mix of Terms Both Sides', equation: '5x + 8 − 2x = 23', color: '#2563eb', steps: [
      { eq: '5x + 8 − 2x = 23',    action: 'Start - group like terms',      note: '5x and −2x are like terms. 8 is a constant.',                          changed: null        },
      { eq: '3x + 8 = 23',         action: 'Combine: 5x − 2x = 3x',        note: 'Simplified to a two-step equation.',                                    changed: '3x'        },
      { eq: '3x = 15',             action: 'Subtract 8 from both sides',     note: 'Undo the constant.',                                                    changed: '3x = 15'   },
      { eq: 'x = 5',               action: '✓ Divide both sides by 3',     note: 'Check: 5(5)+8−2(5) = 25+8−10 = 23 ✓',                                  changed: 'x = 5'     },
    ]},
    { title: 'Constants on Both Sides', equation: '4x + 3 = x + 18', color: '#7c3aed', steps: [
      { eq: '4x + 3 = x + 18',     action: 'Start - variable on both sides', note: 'Move all x-terms left, all constants right.',                         changed: null        },
      { eq: '4x − x + 3 = 18',     action: 'Subtract x from both sides',    note: '4x − x = 3x. Right side: x − x = 0.',                                  changed: '3x'        },
      { eq: '3x = 15',             action: 'Subtract 3 from both sides',     note: 'Isolate the variable term.',                                            changed: '3x = 15'   },
      { eq: 'x = 5',               action: '✓ Divide both sides by 3',     note: 'Check: 4(5)+3=23 and 5+18=23 ✓',                                        changed: 'x = 5'     },
    ]},
  ],
  6: [ // Variables on Both Sides
    { title: 'Collect Variable Terms Left', equation: '5x + 3 = 2x + 12', color: '#dc2626', steps: [
      { eq: '5x + 3 = 2x + 12',    action: 'Variable appears on both sides', note: 'Goal: move all x-terms to one side, constants to the other.',         changed: null        },
      { eq: '5x − 2x + 3 = 12',    action: 'Subtract 2x from BOTH sides',   note: 'This eliminates x from the right side.',                               changed: '−2x'       },
      { eq: '3x + 3 = 12',         action: 'Simplify: 5x − 2x = 3x',        note: 'All x-terms are now on the left.',                                     changed: '3x'        },
      { eq: '3x = 9',              action: 'Subtract 3 from both sides',     note: 'Isolate 3x.',                                                           changed: '3x = 9'    },
      { eq: 'x = 3',               action: '✓ Divide both sides by 3',     note: 'Check: 5(3)+3=18 and 2(3)+12=18 ✓',                                     changed: 'x = 3'     },
    ]},
    { title: 'Larger Coefficient on Right', equation: '3x + 10 = 7x − 2', color: '#7c3aed', steps: [
      { eq: '3x + 10 = 7x − 2',    action: 'Variable on both sides',         note: 'Move x-terms to right (larger coefficient) or left - your choice.',   changed: null        },
      { eq: '10 = 7x − 3x − 2',    action: 'Subtract 3x from BOTH sides',   note: 'Moving to the right keeps the coefficient positive.',                  changed: '−3x'       },
      { eq: '10 + 2 = 4x',         action: 'Add 2 to both sides',            note: 'Isolate the variable term.',                                           changed: '12 = 4x'   },
      { eq: 'x = 3',               action: '✓ Divide both sides by 4',     note: 'Check: 3(3)+10=19 and 7(3)−2=19 ✓',                                     changed: 'x = 3'     },
    ]},
    { title: 'With Negatives', equation: '2x − 3 = −x + 9', color: '#059669', steps: [
      { eq: '2x − 3 = −x + 9',     action: 'Variable on both sides',         note: 'Watch the negative sign on −x. Add x to both sides.',                 changed: null        },
      { eq: '2x + x − 3 = 9',      action: 'Add x to BOTH sides',            note: '2x + x = 3x. Right side: −x + x = 0.',                                changed: '+x'        },
      { eq: '3x = 12',             action: 'Add 3 to both sides',             note: 'Move the constant to the right.',                                      changed: '3x = 12'   },
      { eq: 'x = 4',               action: '✓ Divide both sides by 3',     note: 'Check: 2(4)−3=5 and −4+9=5 ✓',                                          changed: 'x = 4'     },
    ]},
  ],
  7: [ // Distributive Property
    { title: 'Positive Multiplier', equation: '3(x + 4) = 21', color: '#2563eb', steps: [
      { eq: '3(x + 4) = 21',       action: 'Start - parentheses first!',     note: 'Apply distributive property: multiply 3 by EVERY term inside.',       changed: null        },
      { eq: '3·x + 3·4 = 21',      action: 'Distribute 3 to each term',      note: '3 × x = 3x and 3 × 4 = 12.',                                          changed: '3x + 12'   },
      { eq: '3x + 12 = 21',        action: 'Simplify',                        note: 'Now a standard two-step equation.',                                    changed: '3x + 12'   },
      { eq: '3x = 9',              action: 'Subtract 12 from both sides',     note: 'Undo the constant.',                                                    changed: '3x = 9'    },
      { eq: 'x = 3',               action: '✓ Divide both sides by 3',      note: 'Check: 3(3+4) = 3(7) = 21 ✓',                                          changed: 'x = 3'     },
    ]},
    { title: 'Negative Inside Parens', equation: '2(x − 5) = 8', color: '#7c3aed', steps: [
      { eq: '2(x − 5) = 8',        action: 'Start - distribute first',       note: 'Distribute 2: multiply by x AND by −5.',                               changed: null        },
      { eq: '2x − 10 = 8',         action: 'Distribute: 2×x=2x, 2×(−5)=−10', note: 'The negative sign stays! 2 × (−5) = −10.',                           changed: '2x − 10'   },
      { eq: '2x = 18',             action: 'Add 10 to both sides',            note: 'Undo the −10.',                                                         changed: '2x = 18'   },
      { eq: 'x = 9',               action: '✓ Divide both sides by 2',      note: 'Check: 2(9−5) = 2(4) = 8 ✓',                                            changed: 'x = 9'     },
    ]},
    { title: 'Both Sides Distributed', equation: '3(x + 2) = 2(x + 5)', color: '#059669', steps: [
      { eq: '3(x + 2) = 2(x + 5)',  action: 'Distribute on BOTH sides',      note: 'Left: 3(x+2). Right: 2(x+5). Distribute each.',                       changed: null        },
      { eq: '3x + 6 = 2x + 10',    action: 'Simplified after distributing', note: '3×x=3x, 3×2=6 on left; 2×x=2x, 2×5=10 on right.',                     changed: 'both'      },
      { eq: 'x + 6 = 10',          action: 'Subtract 2x from both sides',    note: '3x − 2x = x.',                                                          changed: 'x + 6'     },
      { eq: 'x = 4',               action: '✓ Subtract 6 from both sides', note: 'Check: 3(6)=18 and 2(9)=18 ✓',                                           changed: 'x = 4'     },
    ]},
  ],
  8: [ // Fractions in Equations
    { title: 'Clear Single Fraction', equation: 'x/4 + 2 = 7', color: '#7c3aed', steps: [
      { eq: 'x/4 + 2 = 7',         action: 'Start - isolate the fraction',   note: 'Deal with the constant (+2) before clearing the fraction.',            changed: null        },
      { eq: 'x/4 = 5',             action: 'Subtract 2 from both sides',      note: 'Fraction is now isolated.',                                            changed: 'x/4 = 5'  },
      { eq: 'x/4 × 4 = 5 × 4',    action: 'Multiply BOTH sides by 4',        note: 'Multiplying by the denominator cancels the fraction.',                 changed: '× 4'       },
      { eq: 'x = 20',              action: '✓ Solution!',                    note: 'Check: 20/4+2 = 5+2 = 7 ✓',                                            changed: 'x = 20'    },
    ]},
    { title: 'Fraction with Subtraction', equation: 'x/3 − 1 = 5', color: '#2563eb', steps: [
      { eq: 'x/3 − 1 = 5',         action: 'Start - undo constant first',    note: 'Add 1 to both sides before clearing the fraction.',                    changed: null        },
      { eq: 'x/3 = 6',             action: 'Add 1 to both sides',             note: 'Fraction is now alone on the left.',                                   changed: 'x/3 = 6'  },
      { eq: 'x = 18',              action: '✓ Multiply both sides by 3',     note: 'Check: 18/3 − 1 = 6 − 1 = 5 ✓',                                       changed: 'x = 18'    },
    ]},
    { title: 'LCD Method (Two Fractions)', equation: 'x/2 + x/4 = 9', color: '#059669', steps: [
      { eq: 'x/2 + x/4 = 9',       action: 'Start - find the LCD',           note: 'LCD of 2 and 4 is 4. Multiply every term by 4.',                       changed: null        },
      { eq: '4·(x/2) + 4·(x/4) = 4·9', action: 'Multiply ALL terms by LCD = 4', note: 'Distribute 4 to every single term on both sides.',               changed: '× 4'       },
      { eq: '2x + x = 36',         action: 'Simplify: fractions cancel',      note: '4×(x/2)=2x and 4×(x/4)=x. 4×9=36.',                                  changed: '2x + x'    },
      { eq: '3x = 36',             action: 'Combine like terms: 2x + x = 3x', note: 'All fractions are gone!',                                             changed: '3x = 36'   },
      { eq: 'x = 12',              action: '✓ Divide both sides by 3',      note: 'Check: 12/2+12/4 = 6+3 = 9 ✓',                                         changed: 'x = 12'    },
    ]},
  ],
  9: [ // Decimals in Equations
    { title: 'Multiply by 10', equation: '0.5x + 2 = 7', color: '#059669', steps: [
      { eq: '0.5x + 2 = 7',        action: 'Start - count decimal places',   note: '0.5 has 1 decimal place → multiply all terms by 10.',                  changed: null        },
      { eq: '10(0.5x) + 10(2) = 10(7)', action: 'Multiply ALL terms by 10', note: 'Apply to every term on both sides.',                                    changed: '× 10'      },
      { eq: '5x + 20 = 70',        action: 'Simplified - whole numbers!',    note: 'Decimals are gone. Now a normal two-step equation.',                    changed: '5x + 20'   },
      { eq: '5x = 50',             action: 'Subtract 20 from both sides',     note: 'Undo the constant.',                                                    changed: '5x = 50'   },
      { eq: 'x = 10',              action: '✓ Divide both sides by 5',      note: 'Check: 0.5(10)+2 = 5+2 = 7 ✓',                                         changed: 'x = 10'    },
    ]},
    { title: 'Direct Decimal Solving', equation: '1.5x − 3 = 9', color: '#2563eb', steps: [
      { eq: '1.5x − 3 = 9',        action: 'Start - solve directly',         note: 'You can also solve without clearing. Add 3 to both sides.',            changed: null        },
      { eq: '1.5x = 12',           action: 'Add 3 to both sides',             note: 'Constant is eliminated.',                                              changed: '1.5x = 12' },
      { eq: 'x = 12 ÷ 1.5',       action: 'Divide both sides by 1.5',        note: '12 ÷ 1.5 = 8. Think of it as 12 ÷ (3/2) = 12 × (2/3) = 8.',          changed: '÷ 1.5'     },
      { eq: 'x = 8',               action: '✓ Solution!',                    note: 'Check: 1.5(8)−3 = 12−3 = 9 ✓',                                         changed: 'x = 8'     },
    ]},
    { title: 'Multiply by 100', equation: '0.3x − 0.12 = 0.18', color: '#7c3aed', steps: [
      { eq: '0.3x − 0.12 = 0.18',  action: 'Start - 2 decimal places',       note: '0.12 has 2 decimal places (most) → multiply all terms by 100.',        changed: null        },
      { eq: '30x − 12 = 18',       action: 'Multiply ALL terms by 100',       note: '0.3×100=30, 0.12×100=12, 0.18×100=18. Clean whole numbers!',           changed: '× 100'     },
      { eq: '30x = 30',            action: 'Add 12 to both sides',             note: 'Undo the −12.',                                                         changed: '30x = 30'  },
      { eq: 'x = 1',               action: '✓ Divide both sides by 30',      note: 'Check: 0.3(1)−0.12 = 0.3−0.12 = 0.18 ✓',                              changed: 'x = 1'     },
    ]},
  ],
  10: [ // Word Problems
    { title: 'Number Problem', equation: '"Twice a number plus 8 equals 26"', color: '#c2410c', steps: [
      { eq: '"Twice a number plus 8 equals 26"', action: 'Read and identify unknown', note: 'Let x = the unknown number.',                                  changed: null          },
      { eq: '2x + 8 = 26',          action: 'Translate to algebra',           note: '"Twice" → ×2, "plus 8" → +8, "equals" → =, "26" → 26.',               changed: '2x + 8 = 26' },
      { eq: '2x = 18',              action: 'Subtract 8 from both sides',      note: 'Undo the +8.',                                                          changed: '2x = 18'     },
      { eq: 'x = 9',                action: '✓ Divide both sides by 2',      note: 'Check: 2(9)+8 = 18+8 = 26 ✓  The number is 9.',                        changed: 'x = 9'       },
    ]},
    { title: 'Age Problem', equation: '"Sara is 5 years older than Tom. Together they are 37."', color: '#7c3aed', steps: [
      { eq: '"Sara is 5 older. Together = 37."', action: 'Define the variable', note: 'Let x = Tom\'s age. Then Sara = x + 5.',                            changed: null              },
      { eq: 'x + (x + 5) = 37',    action: 'Translate to algebra',            note: 'Tom\'s age + Sara\'s age = 37.',                                        changed: 'x+(x+5)=37'    },
      { eq: '2x + 5 = 37',         action: 'Combine like terms',               note: 'x + x = 2x.',                                                          changed: '2x + 5 = 37'   },
      { eq: '2x = 32',             action: 'Subtract 5 from both sides',        note: 'Undo the constant.',                                                   changed: '2x = 32'       },
      { eq: 'x = 16',              action: '✓ Tom is 16, Sara is 21',         note: 'Check: 16 + 21 = 37 ✓',                                                 changed: 'x = 16'        },
    ]},
    { title: 'Perimeter Problem', equation: '"Perimeter = 40. Length = Width + 4."', color: '#059669', steps: [
      { eq: '"P = 40, L = W + 4"',  action: 'Define the variable',            note: 'Let w = width. Then length = w + 4.',                                   changed: null             },
      { eq: '2(w+4) + 2w = 40',    action: 'Write perimeter formula',          note: 'Perimeter = 2L + 2W = 2(w+4) + 2w.',                                   changed: 'P formula'      },
      { eq: '2w + 8 + 2w = 40',    action: 'Distribute the 2',                note: '2×w=2w and 2×4=8.',                                                     changed: 'distribute'     },
      { eq: '4w + 8 = 40',         action: 'Combine like terms',               note: '2w + 2w = 4w.',                                                         changed: '4w + 8'         },
      { eq: 'w = 8',               action: '✓ Width=8, Length=12',            note: 'Check: 2(12)+2(8)=24+16=40 ✓',                                          changed: 'w = 8'          },
    ]},
  ],
};

const LESSON_PRACTICE = {
  1: [ // Introduction to Equations
    { equation: 'Is x + 4 = 9 a linear equation?',         options: ['Yes - x is to the 1st power', 'No - it has an equals sign', 'No - x should be x²', 'Yes - only if x > 0'], correct: 0, explanation: 'A linear equation has variables raised to the 1st power only. x + 4 = 9 qualifies.',                difficulty: 'Easy'   },
    { equation: 'Which is a linear equation?',              options: ['x² + 1 = 5', '√x = 3', '2x − 7 = 11', 'x³ = 27'],                                                          correct: 2, explanation: '2x − 7 = 11 has x to the 1st power - it is linear. The others have x², √x, or x³.',           difficulty: 'Easy'   },
    { equation: 'Solve: x + 6 = 10',                       options: ['x = 16', 'x = 4', 'x = 6', 'x = −4'],                                                                       correct: 1, explanation: 'Subtract 6 from both sides: x = 10 − 6 = 4. Check: 4 + 6 = 10 ✓',                             difficulty: 'Easy'   },
    { equation: 'Solve: x − 3 = 8',                        options: ['x = 5', 'x = 11', 'x = 24', 'x = −5'],                                                                      correct: 1, explanation: 'Add 3 to both sides: x = 8 + 3 = 11. Check: 11 − 3 = 8 ✓',                                    difficulty: 'Easy'   },
    { equation: 'The "Golden Rule" of equations says:',     options: ['Move x to the left', 'Do the same thing to both sides', 'Always divide to solve', 'Add before multiplying'], correct: 1, explanation: 'Whatever operation you apply to one side, you must apply the same to the other side.',           difficulty: 'Medium' },
    { equation: 'What does "solve for x" mean?',            options: ['Guess x', 'Find the value of x that makes the equation true', 'Simplify the left side', 'Move all numbers to the right'], correct: 1, explanation: 'Solving means finding the specific value of x that makes both sides equal.',       difficulty: 'Medium' },
  ],
  2: [ // Variables and Constants
    { equation: 'In 7x + 3 = 24, what is the coefficient?', options: ['3', '24', '7', 'x'],                                                                                       correct: 2, explanation: 'The coefficient is the number multiplying the variable. In 7x, the coefficient is 7.',          difficulty: 'Easy'   },
    { equation: 'In 5x − 8 = 12, which are constants?',     options: ['5 and x', 'x only', '−8 and 12', '5 and −8'],                                                              correct: 2, explanation: 'Constants are fixed numbers with no variable. −8 and 12 are both constants.',                 difficulty: 'Easy'   },
    { equation: 'Evaluate 3x + 7 when x = 4',               options: ['19', '15', '22', '28'],                                                                                    correct: 0, explanation: 'Substitute x = 4: 3(4) + 7 = 12 + 7 = 19',                                                    difficulty: 'Easy'   },
    { equation: 'Evaluate 2x − 5 when x = 6',               options: ['7', '−7', '17', '1'],                                                                                      correct: 0, explanation: 'Substitute x = 6: 2(6) − 5 = 12 − 5 = 7',                                                    difficulty: 'Medium' },
    { equation: 'Can 4x and 4 be combined?',                 options: ['Yes → 8x', 'Yes → 8', 'No - they are unlike terms', 'Yes → 4x + 4 = 4(x+1)'],                             correct: 2, explanation: '4x is a variable term; 4 is a constant. Unlike terms cannot be combined by addition/subtraction.', difficulty: 'Medium' },
    { equation: 'Simplify: 5x + 3x − 2x + 6',               options: ['6x + 6', '8x + 6', '6x − 6', '10x + 6'],                                                                  correct: 0, explanation: 'Combine like terms: 5x + 3x − 2x = 6x. The constant 6 stays: 6x + 6',                      difficulty: 'Hard'   },
  ],
  3: [ // One-Step Equations
    { equation: 'x + 8 = 15',    options: ['x = 23', 'x = 7', 'x = 8', 'x = −7'],   correct: 1, explanation: 'Subtract 8 from both sides: x = 15 − 8 = 7. Check: 7 + 8 = 15 ✓',    difficulty: 'Easy'   },
    { equation: 'x − 5 = 9',     options: ['x = 4', 'x = 14', 'x = 45', 'x = −4'],  correct: 1, explanation: 'Add 5 to both sides: x = 9 + 5 = 14. Check: 14 − 5 = 9 ✓',           difficulty: 'Easy'   },
    { equation: '6x = 42',       options: ['x = 48', 'x = 36', 'x = 7', 'x = 252'], correct: 2, explanation: 'Divide both sides by 6: x = 42 ÷ 6 = 7. Check: 6(7) = 42 ✓',         difficulty: 'Easy'   },
    { equation: 'x / 4 = 9',     options: ['x = 36', 'x = 13', 'x = 2.25', 'x = 4'], correct: 0, explanation: 'Multiply both sides by 4: x = 9 × 4 = 36. Check: 36/4 = 9 ✓',      difficulty: 'Easy'   },
    { equation: '−3x = 21',      options: ['x = 7', 'x = −7', 'x = 63', 'x = −63'], correct: 1, explanation: 'Divide both sides by −3: x = 21 ÷ (−3) = −7. Check: −3(−7) = 21 ✓', difficulty: 'Medium' },
    { equation: 'x / −5 = 8',   options: ['x = −40', 'x = 40', 'x = −3', 'x = 1.6'], correct: 0, explanation: 'Multiply both sides by −5: x = 8 × (−5) = −40. Check: −40/−5 = 8 ✓', difficulty: 'Hard' },
  ],
  4: [ // Two-Step Equations
    { equation: '2x + 3 = 11',  options: ['x = 7', 'x = 4', 'x = 5', 'x = 14'],    correct: 1, explanation: 'Subtract 3 → 2x = 8 → divide by 2 → x = 4. Check: 2(4)+3=11 ✓',    difficulty: 'Easy'   },
    { equation: '3x − 4 = 14',  options: ['x = 6', 'x = 3', 'x = 10', 'x = 18'],   correct: 0, explanation: 'Add 4 → 3x = 18 → divide by 3 → x = 6. Check: 3(6)−4=14 ✓',         difficulty: 'Easy'   },
    { equation: 'x/2 + 5 = 11', options: ['x = 12', 'x = 3', 'x = 8', 'x = 32'],   correct: 0, explanation: 'Subtract 5 → x/2 = 6 → multiply by 2 → x = 12. Check: 12/2+5=11 ✓', difficulty: 'Medium' },
    { equation: '4x − 7 = 13',  options: ['x = 5', 'x = 1.5', 'x = 20', 'x = 6'],  correct: 0, explanation: 'Add 7 → 4x = 20 → divide by 4 → x = 5. Check: 4(5)−7=13 ✓',         difficulty: 'Medium' },
    { equation: '−2x + 9 = 1',  options: ['x = 4', 'x = −4', 'x = 5', 'x = −5'],   correct: 0, explanation: 'Subtract 9 → −2x = −8 → divide by −2 → x = 4. Check: −2(4)+9=1 ✓',  difficulty: 'Hard'   },
    { equation: 'x/3 − 2 = 7',  options: ['x = 15', 'x = 27', 'x = 3', 'x = 30'],  correct: 1, explanation: 'Add 2 → x/3 = 9 → multiply by 3 → x = 27. Check: 27/3−2=7 ✓',       difficulty: 'Hard'   },
  ],
  5: [ // Multi-Step Equations
    { equation: '3x + 2x − 5 = 20',        options: ['x = 5', 'x = 3', 'x = 7', 'x = 4'],   correct: 0, explanation: 'Combine like terms: 5x − 5 = 20 → 5x = 25 → x = 5',                                  difficulty: 'Easy'   },
    { equation: '6x + 4 − 2x = 20',        options: ['x = 4', 'x = 6', 'x = 3', 'x = 8'],   correct: 0, explanation: 'Combine: 4x + 4 = 20 → 4x = 16 → x = 4',                                               difficulty: 'Easy'   },
    { equation: '2x + 3x + 7 = 32',        options: ['x = 5', 'x = 7', 'x = 8', 'x = 3'],   correct: 0, explanation: 'Combine: 5x + 7 = 32 → 5x = 25 → x = 5',                                               difficulty: 'Medium' },
    { equation: '4x − x + 2 = 17',         options: ['x = 5', 'x = 3', 'x = 7', 'x = 4'],   correct: 0, explanation: 'Combine: 3x + 2 = 17 → 3x = 15 → x = 5',                                               difficulty: 'Medium' },
    { equation: '2x + 3 + 4x − 1 = 26',   options: ['x = 4', 'x = 6', 'x = 3', 'x = 5'],   correct: 0, explanation: 'Combine x-terms: 6x; combine constants: +2. So 6x + 2 = 26 → 6x = 24 → x = 4',        difficulty: 'Hard'   },
    { equation: '5x − 2 − 3x + 8 = 18',   options: ['x = 4', 'x = 6', 'x = 3', 'x = 7'],   correct: 1, explanation: 'Combine: 2x + 6 = 18 → 2x = 12 → x = 6',                                               difficulty: 'Hard'   },
  ],
  6: [ // Variables on Both Sides
    { equation: '5x + 3 = 2x + 12',   options: ['x = 3', 'x = 5', 'x = 4', 'x = 9'],   correct: 0, explanation: 'Subtract 2x: 3x + 3 = 12 → 3x = 9 → x = 3',                                   difficulty: 'Easy'   },
    { equation: '6x − 4 = 3x + 8',    options: ['x = 4', 'x = 2', 'x = 6', 'x = 12'],  correct: 0, explanation: 'Subtract 3x: 3x − 4 = 8 → 3x = 12 → x = 4',                                   difficulty: 'Easy'   },
    { equation: '8x + 1 = 5x + 13',   options: ['x = 4', 'x = 2', 'x = 7', 'x = 14'],  correct: 0, explanation: 'Subtract 5x: 3x + 1 = 13 → 3x = 12 → x = 4',                                  difficulty: 'Medium' },
    { equation: '7x − 5 = 4x + 10',   options: ['x = 5', 'x = 3', 'x = 1', 'x = 15'],  correct: 0, explanation: 'Subtract 4x: 3x − 5 = 10 → 3x = 15 → x = 5',                                  difficulty: 'Medium' },
    { equation: '9x + 2 = 6x + 14',   options: ['x = 4', 'x = 6', 'x = 2', 'x = 3'],   correct: 0, explanation: 'Subtract 6x: 3x + 2 = 14 → 3x = 12 → x = 4',                                  difficulty: 'Hard'   },
    { equation: '2x − 3 = −x + 9',    options: ['x = 4', 'x = 2', 'x = 6', 'x = 3'],   correct: 0, explanation: 'Add x: 3x − 3 = 9 → 3x = 12 → x = 4. Check: 2(4)−3=5 and −4+9=5 ✓',         difficulty: 'Hard'   },
  ],
  7: [ // Distributive Property
    { equation: '3(x + 4) = 21',    options: ['x = 7', 'x = 3', 'x = 9', 'x = 17'],  correct: 1, explanation: 'Distribute: 3x + 12 = 21 → 3x = 9 → x = 3. Check: 3(7)=21 ✓... wait 3(3+4)=3(7)=21 ✓', difficulty: 'Easy'   },
    { equation: '2(x − 5) = 8',     options: ['x = 9', 'x = 4', 'x = 1', 'x = 14'],  correct: 0, explanation: 'Distribute: 2x − 10 = 8 → 2x = 18 → x = 9. Check: 2(9−5)=2(4)=8 ✓',            difficulty: 'Easy'   },
    { equation: '4(2x + 1) = 36',   options: ['x = 9', 'x = 4', 'x = 5', 'x = 11'],  correct: 1, explanation: 'Distribute: 8x + 4 = 36 → 8x = 32 → x = 4. Check: 4(8+1)=4(9)=36 ✓',           difficulty: 'Medium' },
    { equation: '5(x − 3) = 20',    options: ['x = 7', 'x = 4', 'x = 1', 'x = 23'],  correct: 0, explanation: 'Distribute: 5x − 15 = 20 → 5x = 35 → x = 7. Check: 5(7−3)=5(4)=20 ✓',          difficulty: 'Medium' },
    { equation: '−2(x + 3) = 10',   options: ['x = −8', 'x = 8', 'x = −2', 'x = 2'], correct: 0, explanation: 'Distribute: −2x − 6 = 10 → −2x = 16 → x = −8. Check: −2(−8+3)=−2(−5)=10 ✓',   difficulty: 'Hard'   },
    { equation: '3(2x − 4) = 18',   options: ['x = 5', 'x = 3', 'x = 1', 'x = 7'],   correct: 0, explanation: 'Distribute: 6x − 12 = 18 → 6x = 30 → x = 5. Check: 3(10−4)=3(6)=18 ✓',         difficulty: 'Hard'   },
  ],
  8: [ // Fractions in Equations
    { equation: 'x/4 + 2 = 7',       options: ['x = 20', 'x = 36', 'x = 5', 'x = 9'],    correct: 0, explanation: 'Subtract 2 → x/4 = 5 → multiply by 4 → x = 20. Check: 20/4+2=7 ✓',         difficulty: 'Easy'   },
    { equation: 'x/3 − 1 = 5',       options: ['x = 6', 'x = 18', 'x = 12', 'x = 4'],    correct: 1, explanation: 'Add 1 → x/3 = 6 → multiply by 3 → x = 18. Check: 18/3−1=5 ✓',             difficulty: 'Easy'   },
    { equation: 'x/5 + 4 = 9',       options: ['x = 25', 'x = 13', 'x = 65', 'x = 1'],   correct: 0, explanation: 'Subtract 4 → x/5 = 5 → multiply by 5 → x = 25. Check: 25/5+4=9 ✓',         difficulty: 'Medium' },
    { equation: '(1/2)x + 3 = 11',   options: ['x = 16', 'x = 7', 'x = 8', 'x = 28'],   correct: 0, explanation: 'Subtract 3 → (1/2)x = 8 → multiply by 2 → x = 16. Check: 8+3=11 ✓',         difficulty: 'Medium' },
    { equation: 'x/2 + x/4 = 9',     options: ['x = 12', 'x = 6', 'x = 18', 'x = 36'],   correct: 0, explanation: 'LCD = 4: multiply all by 4 → 2x + x = 36 → 3x = 36 → x = 12',              difficulty: 'Hard'   },
    { equation: 'x/3 − x/6 = 4',     options: ['x = 24', 'x = 8', 'x = 12', 'x = 6'],    correct: 0, explanation: 'LCD = 6: multiply all by 6 → 2x − x = 24 → x = 24',                         difficulty: 'Hard'   },
  ],
  9: [ // Decimals in Equations
    { equation: '0.5x + 2 = 7',        options: ['x = 10', 'x = 4.5', 'x = 18', 'x = 9'],  correct: 0, explanation: 'Subtract 2 → 0.5x = 5 → divide by 0.5 → x = 10. Check: 0.5(10)+2=7 ✓',   difficulty: 'Easy'   },
    { equation: '0.2x = 6',            options: ['x = 1.2', 'x = 30', 'x = 0.6', 'x = 6.2'], correct: 1, explanation: 'Divide by 0.2: x = 6 ÷ 0.2 = 30. Check: 0.2(30)=6 ✓',                   difficulty: 'Easy'   },
    { equation: '1.5x − 3 = 9',        options: ['x = 8', 'x = 4', 'x = 6', 'x = 12'],     correct: 0, explanation: 'Add 3 → 1.5x = 12 → divide by 1.5 → x = 8. Check: 1.5(8)−3=9 ✓',         difficulty: 'Medium' },
    { equation: '0.4x + 0.6 = 2.2',    options: ['x = 4', 'x = 7', 'x = 2', 'x = 6'],      correct: 0, explanation: 'Subtract 0.6 → 0.4x = 1.6 → divide by 0.4 → x = 4',                       difficulty: 'Medium' },
    { equation: '0.3x − 0.12 = 0.18',  options: ['x = 1', 'x = 0.1', 'x = 3', 'x = 10'],   correct: 0, explanation: 'Multiply by 100: 30x − 12 = 18 → 30x = 30 → x = 1',                       difficulty: 'Hard'   },
    { equation: '1.2x + 3.6 = 9.6',    options: ['x = 5', 'x = 6', 'x = 11', 'x = 2'],     correct: 0, explanation: 'Subtract 3.6 → 1.2x = 6 → divide by 1.2 → x = 5',                        difficulty: 'Hard'   },
  ],
  10: [ // Word Problems
    { equation: '"8 more than twice a number is 26. Find it."',       options: ['x = 9', 'x = 7', 'x = 17', 'x = 34'],  correct: 0, explanation: 'Translate: 2x + 8 = 26 → 2x = 18 → x = 9. Check: 2(9)+8=26 ✓',               difficulty: 'Easy'   },
    { equation: '"A number decreased by 5 is 13. Find it."',          options: ['x = 8', 'x = 18', 'x = 65', 'x = 7'],  correct: 1, explanation: 'Translate: x − 5 = 13 → x = 18. Check: 18−5=13 ✓',                            difficulty: 'Easy'   },
    { equation: '"Three times a number plus 4 equals 19. Find it."',  options: ['x = 5', 'x = 7', 'x = 4', 'x = 23'],  correct: 0, explanation: 'Translate: 3x + 4 = 19 → 3x = 15 → x = 5',                                    difficulty: 'Medium' },
    { equation: '"Half a number minus 3 equals 7. Find it."',         options: ['x = 20', 'x = 8', 'x = 14', 'x = 5'], correct: 0, explanation: 'Translate: x/2 − 3 = 7 → x/2 = 10 → x = 20',                                   difficulty: 'Medium' },
    { equation: '"Two friends split $54. One pays $8 more. Each pays?"', options: ['$23 and $31', '$27 and $27', '$20 and $34', '$22 and $32'], correct: 0, explanation: 'x + (x+8) = 54 → 2x+8=54 → 2x=46 → x=23. So $23 and $31.', difficulty: 'Hard' },
    { equation: '"Perimeter of a rectangle is 36. Length = width + 4. Width?"', options: ['w = 7', 'w = 9', 'w = 5', 'w = 11'], correct: 0, explanation: '2(w+4)+2w=36 → 4w+8=36 → 4w=28 → w=7. Length=11.',                     difficulty: 'Hard'   },
  ],
};

const LESSON_QUIZZES = {
  1: [
    { q: 'Which of the following is a linear equation?',           options: ['x² + 3 = 7', '√x = 4', '2x − 5 = 11', 'x³ = 8'],                                              correct: 2, xp: 15 },
    { q: 'Solve: x + 9 = 17',                                      options: ['x = 8', 'x = 26', 'x = 9', 'x = −8'],                                                          correct: 0, xp: 15 },
    { q: 'The "Golden Rule" of equations means:',                   options: ['Always add first', 'Do the same operation to both sides', 'Move x to the right', 'Divide by 2'], correct: 1, xp: 15 },
    { q: 'Solve: x − 6 = 14',                                      options: ['x = 8', 'x = 20', 'x = 84', 'x = −8'],                                                         correct: 1, xp: 15 },
    { q: 'What does "solving for x" mean?',                         options: ['Simplify the expression', 'Find the value that makes the equation true', 'Move all terms left', 'Guess a number'], correct: 1, xp: 20 },
  ],
  2: [
    { q: 'In 6x + 4 = 28, what is the coefficient of x?',          options: ['4', '28', '6', 'x'],                                                                            correct: 2, xp: 15 },
    { q: 'Evaluate 4x − 3 when x = 5',                             options: ['17', '7', '23', '12'],                                                                          correct: 0, xp: 15 },
    { q: 'Which pair are like terms?',                              options: ['3x and 3', '5x and 7x', '2x and 2y', '4 and 4x'],                                               correct: 1, xp: 15 },
    { q: 'Simplify: 7x + 2x − 3x',                                 options: ['6x', '12x', '4x', '8x'],                                                                        correct: 0, xp: 15 },
    { q: 'In 10 − 5x = 0, which is the constant on the left?',     options: ['5', 'x', '10', '0'],                                                                            correct: 2, xp: 20 },
  ],
  3: [
    { q: 'Solve: x + 12 = 20',                                     options: ['x = 32', 'x = 8', 'x = 12', 'x = 240'],                                                        correct: 1, xp: 15 },
    { q: 'Solve: x − 7 = 15',                                      options: ['x = 8', 'x = 22', 'x = 105', 'x = −8'],                                                        correct: 1, xp: 15 },
    { q: 'Solve: 9x = 63',                                         options: ['x = 54', 'x = 567', 'x = 7', 'x = 72'],                                                         correct: 2, xp: 15 },
    { q: 'Solve: x / 7 = 6',                                       options: ['x = 42', 'x = 13', 'x = 0.86', 'x = 1'],                                                        correct: 0, xp: 15 },
    { q: 'Solve: −5x = 40',                                        options: ['x = 8', 'x = −8', 'x = 35', 'x = 45'],                                                          correct: 1, xp: 20 },
  ],
  4: [
    { q: 'Solve: 3x + 4 = 19',                                     options: ['x = 5', 'x = 7', 'x = 23', 'x = 15'],                                                          correct: 0, xp: 15 },
    { q: 'Solve: 2x − 7 = 11',                                     options: ['x = 2', 'x = 9', 'x = 4', 'x = 18'],                                                           correct: 1, xp: 15 },
    { q: 'Solve: x/3 + 2 = 8',                                     options: ['x = 18', 'x = 2', 'x = 30', 'x = 6'],                                                          correct: 0, xp: 15 },
    { q: 'What is the FIRST step to solve 4x − 9 = 11?',           options: ['Divide by 4', 'Add 9 to both sides', 'Subtract 11', 'Multiply by 4'],                           correct: 1, xp: 15 },
    { q: 'Solve: −2x + 8 = 2',                                     options: ['x = −3', 'x = 3', 'x = 5', 'x = −5'],                                                          correct: 1, xp: 20 },
  ],
  5: [
    { q: 'Solve: 3x + 5x − 4 = 28',                               options: ['x = 4', 'x = 6', 'x = 3', 'x = 8'],                                                            correct: 0, xp: 15 },
    { q: 'Solve: 7x − 3x + 6 = 22',                               options: ['x = 2', 'x = 4', 'x = 7', 'x = 3'],                                                            correct: 1, xp: 15 },
    { q: 'What is the first step for 4x + 2x − 5 = 19?',          options: ['Add 5 to both sides', 'Combine like terms: 4x + 2x = 6x', 'Divide by 4', 'Subtract 2x'],        correct: 1, xp: 15 },
    { q: 'Solve: 2x + 4 + 3x − 9 = 15',                           options: ['x = 4', 'x = 3', 'x = 6', 'x = 5'],                                                            correct: 0, xp: 15 },
    { q: 'Solve: 6x − x − 4 + 2 = 23',                            options: ['x = 5', 'x = 4', 'x = 6', 'x = 3'],                                                            correct: 0, xp: 20 },
  ],
  6: [
    { q: 'Solve: 7x + 2 = 4x + 14',                               options: ['x = 4', 'x = 2', 'x = 6', 'x = 3'],                                                            correct: 0, xp: 15 },
    { q: 'Solve: 9x − 5 = 4x + 15',                               options: ['x = 2', 'x = 4', 'x = 1', 'x = 10'],                                                           correct: 1, xp: 15 },
    { q: 'What is the first step for 5x + 3 = 2x + 12?',          options: ['Subtract 3', 'Subtract 2x from both sides', 'Divide by 5', 'Add 12'],                            correct: 1, xp: 15 },
    { q: 'Solve: 6x − 1 = 3x + 14',                               options: ['x = 5', 'x = 3', 'x = 7', 'x = 13'],                                                           correct: 0, xp: 15 },
    { q: 'Solve: 2x + 7 = −x + 19',                               options: ['x = 4', 'x = 6', 'x = 2', 'x = 8'],                                                            correct: 0, xp: 20 },
  ],
  7: [
    { q: 'Expand: 4(x + 5)',                                       options: ['4x + 5', '4x + 20', 'x + 20', '4x + 9'],                                                        correct: 1, xp: 15 },
    { q: 'Solve: 3(x + 4) = 24',                                   options: ['x = 4', 'x = 6', 'x = 8', 'x = 20'],                                                           correct: 0, xp: 15 },
    { q: 'Solve: 5(2x − 3) = 35',                                  options: ['x = 5', 'x = 4', 'x = 7', 'x = 3'],                                                            correct: 0, xp: 15 },
    { q: 'Expand: −3(x − 6)',                                      options: ['−3x − 18', '−3x + 18', '3x − 18', '−3x + 6'],                                                   correct: 1, xp: 15 },
    { q: 'Solve: 2(3x + 1) = 26',                                  options: ['x = 4', 'x = 3', 'x = 5', 'x = 13'],                                                           correct: 0, xp: 20 },
  ],
  8: [
    { q: 'Solve: x/5 + 3 = 8',                                    options: ['x = 25', 'x = 11', 'x = 55', 'x = 1'],                                                          correct: 0, xp: 15 },
    { q: 'To solve x/4 − 2 = 7, what is the FIRST step?',         options: ['Multiply both sides by 4', 'Add 2 to both sides', 'Subtract 7', 'Divide by 4'],                  correct: 1, xp: 15 },
    { q: 'Solve: x/3 − 4 = 8',                                    options: ['x = 36', 'x = 12', 'x = 24', 'x = 4'],
      correct: 0, xp: 15 },
    { q: 'To clear fractions from x/2 + x/6 = 10, multiply by:', options: ['2', '6', '12', '3'],                                                                              correct: 1, xp: 15 },
    { q: 'Solve: x/2 + x/4 = 12',                                 options: ['x = 16', 'x = 8', 'x = 24', 'x = 6'],                                                           correct: 0, xp: 20 },
  ],
  9: [
    { q: 'Solve: 0.5x + 1 = 6',                                   options: ['x = 10', 'x = 7', 'x = 14', 'x = 5'],                                                           correct: 0, xp: 15 },
    { q: 'To clear decimals from 0.4x + 1.2 = 4, multiply by:',  options: ['4', '10', '100', '40'],                                                                           correct: 1, xp: 15 },
    { q: 'Solve: 1.5x = 12',                                      options: ['x = 8', 'x = 6', 'x = 18', 'x = 10.5'],                                                          correct: 0, xp: 15 },
    { q: 'Solve: 0.2x − 3 = 1',                                   options: ['x = 10', 'x = 20', 'x = 5', 'x = 0.8'],                                                         correct: 1, xp: 15 },
    { q: 'Solve: 0.3x + 0.9 = 3',                                 options: ['x = 7', 'x = 10', 'x = 4', 'x = 13'],                                                           correct: 0, xp: 20 },
  ],
  10: [
    { q: '"Five more than three times a number is 20." Find it.',  options: ['x = 5', 'x = 8', 'x = 15', 'x = 3'],                                                            correct: 0, xp: 15 },
    { q: '"A number decreased by 9 equals 14." Find the number.', options: ['x = 5', 'x = 23', 'x = 126', 'x = 14'],                                                          correct: 1, xp: 15 },
    { q: '"Half a number plus 4 equals 12." Find it.',            options: ['x = 16', 'x = 8', 'x = 4', 'x = 32'],                                                            correct: 0, xp: 15 },
    { q: '"Two numbers sum to 50. One is 8 more. Find the smaller."', options: ['x = 21', 'x = 29', 'x = 19', 'x = 25'],                                                      correct: 0, xp: 15 },
    { q: '"Perimeter of a square is 52. Find the side length."',  options: ['x = 13', 'x = 26', 'x = 4', 'x = 48'],                                                           correct: 0, xp: 20 },
  ],
};

const QUIZ_QUESTIONS = [
  // ── Topic 1: Introduction to Equations ──────────────────────────────────
  { q: 'What does it mean to "solve" an equation?',
    options: ['Simplify the left side only', 'Find the value of the variable that makes both sides equal', 'Move all numbers to one side', 'Cancel out all terms'],
    correct: 1, xp: 10 },
  { q: 'Which property allows you to do the same operation to both sides of an equation?',
    options: ['Distributive Property', 'Commutative Property', 'Equality Property', 'Zero Property'],
    correct: 2, xp: 10 },

  // ── Topic 2: Variables and Constants ────────────────────────────────────
  { q: 'In the expression 7x + 4, what is the constant?',
    options: ['7', 'x', '4', '7x'],
    correct: 2, xp: 10 },
  { q: 'Evaluate 3x − 5 when x = 4.',
    options: ['7', '17', '12', '2'],
    correct: 0, xp: 15 },

  // ── Topic 3: One-Step Equations ─────────────────────────────────────────
  { q: 'Solve: x + 9 = 14',
    options: ['x = 23', 'x = 5', 'x = −5', 'x = 4'],
    correct: 1, xp: 10 },
  { q: 'Solve: x ÷ 6 = 5',
    options: ['x = 1', 'x = 11', 'x = 30', 'x = 0.8'],
    correct: 2, xp: 10 },

  // ── Topic 4: Two-Step Equations ─────────────────────────────────────────
  { q: 'Solve: 2x + 7 = 19',
    options: ['x = 6', 'x = 13', 'x = 5', 'x = 26'],
    correct: 0, xp: 15 },
  { q: 'Solve: 3x − 4 = 11',
    options: ['x = 5', 'x = 7', 'x = 3', 'x = 2'],
    correct: 0, xp: 15 },

  // ── Topic 5: Multi-Step Equations ───────────────────────────────────────
  { q: 'Solve: 5x + 3 − 2x = 18',
    options: ['x = 5', 'x = 7', 'x = 3', 'x = 4'],
    correct: 0, xp: 20 },
  { q: 'Solve: 4(x + 1) − 3 = 17',
    options: ['x = 4', 'x = 5', 'x = 3', 'x = 6'],
    correct: 0, xp: 20 },

  // ── Topic 6: Variables on Both Sides ────────────────────────────────────
  { q: 'Solve: 5x − 3 = 3x + 7',
    options: ['x = 2', 'x = 5', 'x = 10', 'x = 4'],
    correct: 1, xp: 20 },
  { q: 'Solve: 8x + 2 = 6x + 10',
    options: ['x = 6', 'x = 4', 'x = 2', 'x = 8'],
    correct: 1, xp: 20 },

  // ── Topic 7: Distributive Property ──────────────────────────────────────
  { q: 'Expand: 3(2x − 5)',
    options: ['6x − 5', '6x − 15', '3x − 15', '5x − 15'],
    correct: 1, xp: 15 },
  { q: 'Solve: 2(x + 4) = 22',
    options: ['x = 7', 'x = 9', 'x = 11', 'x = 13'],
    correct: 1, xp: 20 },

  // ── Topic 8: Fractions in Equations ─────────────────────────────────────
  { q: 'Solve: x/3 + 2 = 6',
    options: ['x = 12', 'x = 8', 'x = 4', 'x = 24'],
    correct: 0, xp: 20 },
  { q: 'Solve: (2x)/5 = 4',
    options: ['x = 2', 'x = 10', 'x = 20', 'x = 8'],
    correct: 1, xp: 20 },

  // ── Topic 9: Decimals in Equations ──────────────────────────────────────
  { q: 'Solve: 0.5x = 3.5',
    options: ['x = 7', 'x = 3', 'x = 1.75', 'x = 4'],
    correct: 0, xp: 20 },
  { q: 'Solve: 1.2x − 0.6 = 4.2',
    options: ['x = 3', 'x = 4', 'x = 5', 'x = 2'],
    correct: 2, xp: 20 },

  // ── Topic 10: Word Problems ──────────────────────────────────────────────
  { q: 'A number increased by 12 equals 29. What is the number?',
    options: ['41', '17', '16', '14'],
    correct: 1, xp: 25 },
  { q: 'Maria earns $15 per hour. She wants to earn $180 total. How many hours must she work?',
    options: ['10', '12', '14', '9'],
    correct: 1, xp: 25 },
];

const FLOATING_EQUATIONS = ['2x + 5 = 13', '3(x − 2) = 12', 'x/4 = 7', '5x + 8 = 2x + 20', 'x − 9 = 15', '4x = 28'];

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

export default function SolvingLinearEquationsPage() {
  const navigate = useNavigate();
  const { state, dispatch } = useAppContext();
  const hearts = state.profile.hearts;
  const tokens = state.profile.tokens;
  const maxHearts = state.profile.maxHearts ?? 5;

  // ── State ──────────────────────────────────────────────────────────────────
  const [activeLesson, setActiveLesson]         = useState(1);
  const [xp, setXp]                             = useState(0);
  const [activeExample, setActiveExample]       = useState(0);
  const [equationStep, setEquationStep]         = useState(0);
  const [practiceIdx, setPracticeIdx]           = useState(0);
  const [selectedAnswer, setSelectedAnswer]     = useState(null);
  const [showSolution, setShowSolution]         = useState(false);
  const [practiceCorrect, setPracticeCorrect]   = useState(0);
  const [quizMode, setQuizMode]                 = useState(false);
  const [quizIdx, setQuizIdx]                   = useState(0);
  const [quizScore, setQuizScore]               = useState(0);
  const [quizSelectedAnswer, setQuizSelectedAnswer] = useState(null);
  const [quizDone, setQuizDone]                 = useState(false);
  const [xpPops, setXpPops]                     = useState([]);
  const [answerStreak, setAnswerStreak]         = useState(0);
  const [completedSections, setCompletedSections] = useState(new Set([0]));
  const [challengeMode, setChallengeMode]       = useState(false);
  const [challengeIdx, setChallengeIdx]         = useState(0);
  const [challengeScore, setChallengeScore]     = useState(0);
  const [challengeDone, setChallengeDone]       = useState(false);
  const [showConfetti, setShowConfetti]         = useState(false);
  const [lessonDone, setLessonDone]             = useState(false);
  const [exampleComplete, setExampleComplete]   = useState([false, false, false]);
  const [challengeAnswer, setChallengeAnswer]   = useState(null);
  const [challengeTimer, setChallengeTimer]     = useState(60);
  const [practiceDone, setPracticeDone]         = useState(false);
  const [lessonQuizStarted, setLessonQuizStarted] = useState(false);
  const [lessonQuizIdx, setLessonQuizIdx]       = useState(0);
  const [lessonQuizSelected, setLessonQuizSelected] = useState(null);
  const [lessonQuizScore, setLessonQuizScore]   = useState(0);
  const [lessonQuizDone, setLessonQuizDone]     = useState(false);
  const [lessonQuizFullscreen, setLessonQuizFullscreen] = useState(false);
  const [completedLessons, setCompletedLessons] = useState(new Set());
  const [heartShopOpen, setHeartShopOpen]       = useState(false);
  const [selectedHeartQty, setSelectedHeartQty] = useState(1);
  const contentRef = useRef(null);
  const scrollRef  = useRef(null);
  const timerRef   = useRef(null);

  // practice set for the currently active lesson (lessons 1-10)
  const currentPracticeSet = LESSON_PRACTICE[activeLesson] || LESSON_PRACTICE[1];
  // solver examples for the currently active lesson
  const currentExamples = LESSON_EXAMPLES[activeLesson] || LESSON_EXAMPLES[1];

  // ── Mark lesson complete when quiz finishes ────────────────────────────────
  useEffect(() => {
    if (lessonQuizDone && activeLesson >= 1 && activeLesson <= 10) {
      const passed = lessonQuizScore >= 3;
      if (passed) {
        setCompletedLessons(prev => new Set([...prev, activeLesson]));
      } else {
      }
    }
  }, [lessonQuizDone]);

  // ── Challenge timer ────────────────────────────────────────────────────────
  useEffect(() => {
    if (challengeMode && !challengeDone) {
      timerRef.current = setInterval(() => {
        setChallengeTimer(t => {
          if (t <= 1) {
            clearInterval(timerRef.current);
            setChallengeDone(true);
            return 0;
          }
          return t - 1;
        });
      }, 1000);
    }
    return () => clearInterval(timerRef.current);
  }, [challengeMode, challengeDone]);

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
    dispatch({ type: ACTIONS.ADJUST_TOKENS, payload: { amount: -cost } });
    setHeartShopOpen(false);
  }

  function handlePracticeAnswer(idx) {
    if (selectedAnswer !== null || hearts === 0) return;
    setSelectedAnswer(idx);
    const q = currentPracticeSet[practiceIdx];
    if (idx === q.correct) {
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

  function handleQuizAnswer(idx) {
    if (quizSelectedAnswer !== null || hearts === 0) return;
    setQuizSelectedAnswer(idx);
    const q = QUIZ_QUESTIONS[quizIdx];
    const tokenKey = `SLE::final::q${quizIdx}::reward`;
    const heartKey = `SLE::final::q${quizIdx}::penalty`;
    if (idx === q.correct) {
      addXP(q.xp);
      setQuizScore(s => s + 1);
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
      setQuizIdx(q => q + 1);
      setQuizSelectedAnswer(null);
    } else {
      setQuizDone(true);
      const pct = Math.round((quizScore / QUIZ_QUESTIONS.length) * 100);
      if (pct >= 70) {
        setShowConfetti(true);
        setLessonDone(true);
        addXP(100);
        setTimeout(() => setShowConfetti(false), 4000);
      } else {
      }
    }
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
      // Mark complete
      if (!exampleComplete[activeExample]) {
        const updated = [...exampleComplete];
        updated[activeExample] = true;
        setExampleComplete(updated);
        addXP(25);
        setCompletedSections(prev => new Set([...prev, activeExample + 10]));
      }
    }
  }

  function handleChallengeAnswer(idx) {
    if (challengeAnswer !== null || hearts === 0) return;
    setChallengeAnswer(idx);
    const q = currentPracticeSet[challengeIdx % currentPracticeSet.length];
    if (idx === q.correct) {
      setChallengeScore(s => s + 1);
      addXP(15);
      setTimeout(() => {
        if (challengeIdx < currentPracticeSet.length - 1) {
          setChallengeIdx(i => i + 1);
          setChallengeAnswer(null);
        } else {
          setChallengeDone(true);
          clearInterval(timerRef.current);
        }
      }, 600);
    } else {
      setTimeout(() => {
        if (challengeIdx < currentPracticeSet.length - 1) {
          setChallengeIdx(i => i + 1);
          setChallengeAnswer(null);
        } else {
          setChallengeDone(true);
          clearInterval(timerRef.current);
        }
      }, 900);
    }
  }

  function handleLessonQuizAnswer(idx) {
    if (lessonQuizSelected !== null || hearts === 0) return;
    setLessonQuizSelected(idx);
    const q = LESSON_QUIZZES[activeLesson][lessonQuizIdx];
    const tokenKey = `SLE::lesson-${activeLesson}::q${lessonQuizIdx}::reward`;
    const heartKey = `SLE::lesson-${activeLesson}::q${lessonQuizIdx}::penalty`;
    if (idx === q.correct) {
      addXP(q.xp || 20);
      setLessonQuizScore(s => s + 1);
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
    if (lessonQuizIdx < questions.length - 1) {
      setLessonQuizIdx(q => q + 1);
      setLessonQuizSelected(null);
    } else {
      setLessonQuizDone(true);
      setLessonQuizFullscreen(false);
    }
  }

  // ── Derived ────────────────────────────────────────────────────────────────
  const currentExample   = currentExamples[activeExample];
  const currentPractice  = currentPracticeSet[practiceIdx];
  const currentQuizQ     = QUIZ_QUESTIONS[quizIdx];
  const xpBarPct         = Math.min((xp / 500) * 100, 100);
  const quizPct          = quizDone ? Math.round((quizScore / QUIZ_QUESTIONS.length) * 100) : 0;
  const quizPassed       = quizPct >= 70;
  const showChallenge    = quizDone && quizPassed;

  // ── Style helpers ──────────────────────────────────────────────────────────
  const diffColor = d => d === 'Easy' ? '#16a34a' : d === 'Medium' ? '#d97706' : '#dc2626';
  const diffBg    = d => d === 'Easy' ? '#dcfce7'  : d === 'Medium' ? '#fef3c7'  : '#fee2e2';

  function answerBtnStyle(idx, correctIdx, selected) {
    const base = {
      width: '100%', padding: '14px 18px', borderRadius: 12, border: '2px solid #e5e7eb',
      background: '#fff', cursor: selected === null ? 'pointer' : 'default',
      fontFamily: 'Plus Jakarta Sans, sans-serif', fontSize: '0.95rem', fontWeight: 600,
      color: '#1e293b', textAlign: 'left', transition: 'all 0.2s',
    };
    if (selected === null) return base;
    if (idx === correctIdx)  return { ...base, background: '#dcfce7', borderColor: '#16a34a', color: '#14532d' };
    if (idx === selected && idx !== correctIdx) return { ...base, background: '#fee2e2', borderColor: '#dc2626', color: '#7f1d1d' };
    return { ...base, opacity: 0.5 };
  }

  function quizBtnStyle(idx, correctIdx, selected) {
    const base = {
      width: '100%', padding: '16px 20px', borderRadius: 12,
      background: '#fff', border: '2px solid transparent',
      cursor: selected === null ? 'pointer' : 'default',
      fontFamily: 'Plus Jakarta Sans, sans-serif', fontSize: '1rem', fontWeight: 600,
      color: '#1e293b', textAlign: 'left', transition: 'all 0.2s',
    };
    if (selected === null) return { ...base, border: '2px solid rgba(255,255,255,0.3)', color: '#1e293b' };
    if (idx === correctIdx)  return { ...base, background: '#dcfce7', borderColor: '#16a34a' };
    if (idx === selected && idx !== correctIdx) return { ...base, background: '#fee2e2', borderColor: '#dc2626' };
    return { ...base, opacity: 0.55 };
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

  // ─────────────────────────────────────────────────────────────────────────
  // RENDER
  // ─────────────────────────────────────────────────────────────────────────
  const heartsNeeded = maxHearts - hearts;
  const maxAffordableHearts = Math.min(heartsNeeded, Math.floor(tokens / HEART_TOKEN_COST));

  return (
    <div style={{ fontFamily: 'Plus Jakarta Sans, sans-serif', background: '#f1f5f9', minHeight: '100vh' }}>

      {/* ── CSS KEYFRAMES ── */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');

        @keyframes floatEq {
          0%   { transform: translateY(0px);    opacity: 0.3; }
          50%  { transform: translateY(-18px);  opacity: 0.65; }
          100% { transform: translateY(0px);    opacity: 0.3; }
        }
        @keyframes fadeSlideUp {
          from { opacity: 0; transform: translateY(24px); }
          to   { opacity: 1; transform: translateY(0);    }
        }
        @keyframes xpBurst {
          0%   { opacity: 1; transform: translateY(0)     scale(1);   }
          100% { opacity: 0; transform: translateY(-60px) scale(1.4); }
        }
        @keyframes pulseGlow {
          0%, 100% { box-shadow: 0 0 0 0 rgba(37,99,235,0); }
          50%       { box-shadow: 0 0 12px 4px rgba(37,99,235,0.4); }
        }
        @keyframes stepReveal {
          from { opacity: 0; transform: translateX(-16px); }
          to   { opacity: 1; transform: translateX(0);     }
        }
        @keyframes botBounce {
          0%, 100% { transform: translateY(0px);  }
          50%       { transform: translateY(-6px); }
        }
        @keyframes shimmer {
          0%   { background-position: -200% center; }
          100% { background-position:  200% center; }
        }
        @keyframes scaleIn {
          from { opacity: 0; transform: scale(0.8); }
          to   { opacity: 1; transform: scale(1);   }
        }
        @keyframes celebPop {
          0%   { opacity: 1; transform: translateY(0)     scale(1);   }
          100% { opacity: 0; transform: translateY(-80px) scale(0.5); }
        }
        @keyframes blink {
          0%, 100% { opacity: 1; }
          50%       { opacity: 0; }
        }
        @keyframes timerPulse {
          0%, 100% { color: #ef4444; }
          50%       { color: #fca5a5; }
        }

        .lesson-row:not([data-active="true"]):hover { background: #eff6ff !important; }
        .ans-btn:hover { transform: scale(1.01); box-shadow: 0 2px 8px rgba(37,99,235,0.12); }
        .nav-link-back:hover { color: #2563eb !important; }
        .hero-btn-primary:hover { background: #eff6ff !important; }
        .hero-btn-outline:hover { background: rgba(255,255,255,0.15) !important; }
        .tab-btn:hover { background: rgba(37,99,235,0.08) !important; }
        .step-next-btn:hover { background: #1d4ed8 !important; }
        .start-quiz-btn:hover { background: #eff6ff !important; transform: scale(1.02); }
        .challenge-btn:hover  { background: #fbbf24 !important; transform: scale(1.02); }
        .vocab-chip:hover { transform: scale(1.05); box-shadow: 0 2px 8px rgba(37,99,235,0.2); }
      `}</style>

      {/* ════════════════════════════════════════════════════════════════
          A. TOP NAV BAR
      ════════════════════════════════════════════════════════════════ */}
      <nav style={{
        position: 'sticky', top: 0, zIndex: 200,
        background: '#fff', borderBottom: '1px solid #e5e7eb',
        padding: '0 20px', height: 56,
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        boxShadow: '0 1px 4px rgba(0,0,0,0.06)',
        gap: 12,
      }}>

        {/* ── LEFT: Logo ── */}
        <Link to="/courses/math/algebra-1" style={{ textDecoration: 'none', flexShrink: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <img src="/MEMOIMAGE.png" alt="MemoLearning logo" style={{ width: 32, height: 32, objectFit: 'contain', display: 'block', flexShrink: 0 }} />
            <span style={{ fontWeight: 800, fontSize: '0.95rem', color: '#1e293b', letterSpacing: '-0.01em' }}>MemoLearning</span>
          </div>
        </Link>

        {/* ── CENTER: Stats pills ── */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'nowrap', overflow: 'hidden' }}>

          {/* Streak */}
          <div style={{
            display: 'flex', alignItems: 'center', gap: 5,
            border: '1.5px solid #e5e7eb', borderRadius: 999, padding: '4px 11px',
            fontSize: '0.78rem', fontWeight: 600, color: '#374151', background: '#fff', whiteSpace: 'nowrap',
          }}>
            <span style={{ fontSize: '0.9rem' }}>🔥</span>
            <span style={{ fontWeight: 700 }}>0</span>
            <span style={{ color: '#94a3b8', fontWeight: 500 }}>day streak</span>
          </div>

          {/* XP */}
          <div style={{
            display: 'flex', alignItems: 'center', gap: 5,
            border: '1.5px solid #e5e7eb', borderRadius: 999, padding: '4px 11px',
            fontSize: '0.78rem', fontWeight: 600, color: '#374151', background: '#fff', whiteSpace: 'nowrap',
          }}>
            <span style={{ fontSize: '0.9rem' }}>⚡</span>
            <span style={{ fontWeight: 700 }}>{xp}</span>
            <span style={{ color: '#94a3b8', fontWeight: 500 }}>XP</span>
          </div>

          {/* Level */}
          <div style={{
            display: 'flex', alignItems: 'center', gap: 5,
            border: '1.5px solid #e5e7eb', borderRadius: 999, padding: '4px 11px',
            fontSize: '0.78rem', fontWeight: 600, color: '#374151', background: '#fff', whiteSpace: 'nowrap',
          }}>
            <span style={{ fontSize: '0.9rem' }}>👤</span>
            <span style={{ fontWeight: 700, color: '#374151' }}>Level 1</span>
          </div>

          {/* Tokens */}
          <div style={{
            display: 'flex', alignItems: 'center', gap: 5,
            border: '1.5px solid #f59e0b', borderRadius: 999, padding: '4px 11px',
            fontSize: '0.78rem', fontWeight: 600, color: '#374151', background: '#fff', whiteSpace: 'nowrap',
          }}>
            <span style={{ fontSize: '0.9rem' }}>🪙</span>
            <span style={{ fontWeight: 700 }}>{tokens}</span>
            <span style={{ color: '#94a3b8', fontWeight: 500 }}>tokens</span>
          </div>

          {/* Gems */}
          <div style={{
            display: 'flex', alignItems: 'center', gap: 5,
            border: '1.5px solid #60a5fa', borderRadius: 999, padding: '4px 11px',
            fontSize: '0.78rem', fontWeight: 600, color: '#374151', background: '#fff', whiteSpace: 'nowrap',
          }}>
            <span style={{ fontSize: '0.9rem' }}>💎</span>
            <span style={{ fontWeight: 700 }}>{state.profile.gems}</span>
            <span style={{ color: '#94a3b8', fontWeight: 500 }}>gems</span>
          </div>

          {/* Hearts */}
          <div style={{
            display: 'flex', alignItems: 'center', gap: 4,
            border: `1.5px solid ${hearts === 0 ? '#dc2626' : '#fca5a5'}`, borderRadius: 999, padding: '4px 11px',
            background: '#fff', whiteSpace: 'nowrap',
          }}>
            {Array.from({ length: state.profile.maxHearts }, (_, i) => (
              <span key={i} style={{ fontSize: '0.85rem', lineHeight: 1, opacity: i < hearts ? 1 : 0.2 }}>❤️</span>
            ))}
          </div>

        </div>

        {/* ── RIGHT: Actions ── */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexShrink: 0 }}>
          {/* Bell */}
          <button style={{
            width: 34, height: 34, borderRadius: '50%', border: 'none',
            background: 'transparent', cursor: 'pointer',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: '1.1rem', color: '#64748b', transition: 'background 0.15s',
          }}>🔔</button>

          {/* Search */}
          <button style={{
            width: 34, height: 34, borderRadius: '50%', border: 'none',
            background: 'transparent', cursor: 'pointer',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: '1.1rem', color: '#64748b', transition: 'background 0.15s',
          }}>🔍</button>

          {/* Avatar */}
          <div style={{
            width: 32, height: 32, borderRadius: '50%',
            background: 'linear-gradient(135deg,#7c3aed,#4f46e5)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: '#fff', fontWeight: 800, fontSize: '0.82rem', cursor: 'pointer',
            flexShrink: 0,
          }}>P</div>
        </div>

      </nav>

      {/* ════════════════════════════════════════════════════════════════
          B. HERO SECTION (removed)
      ════════════════════════════════════════════════════════════════ */}
      {false && <div style={{
        position: 'relative', height: 340, overflow: 'hidden',
        background: 'linear-gradient(135deg, #1e3a8a 0%, #2563eb 50%, #3b82f6 100%)',
      }}>
        {/* Floating equations */}
        {FLOATING_EQUATIONS.map((eq, i) => (
          <div key={i} style={{
            position: 'absolute',
            top: FLOAT_POSITIONS[i].top,
            left: FLOAT_POSITIONS[i].left,
            fontSize: FLOAT_SIZES[i],
            color: 'rgba(255,255,255,0.18)',
            fontWeight: 800,
            fontFamily: 'monospace',
            animation: `floatEq ${FLOAT_DURATIONS[i]} ${FLOAT_DELAYS[i]} ease-in-out infinite`,
            userSelect: 'none',
            pointerEvents: 'none',
            whiteSpace: 'nowrap',
          }}>{eq}</div>
        ))}

        {/* Center hero content */}
        <div style={{
          position: 'relative', zIndex: 2,
          display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
          height: '100%', padding: '0 24px', textAlign: 'center',
          animation: 'fadeSlideUp 0.5s ease both',
        }}>
          <div style={{ fontSize: '3rem', marginBottom: 8 }}>📐</div>
          <h1 style={{
            margin: '0 0 8px', fontSize: '2.8rem', fontWeight: 800,
            color: '#fff', letterSpacing: '-0.03em', lineHeight: 1.1,
          }}>Solving Linear Equations</h1>
          <p style={{ margin: '0 0 20px', color: 'rgba(255,255,255,0.8)', fontSize: '1.05rem', fontWeight: 500 }}>
            Master the golden rule: whatever you do to one side, do to the other.
          </p>

          {/* Chips row */}
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', justifyContent: 'center', marginBottom: 20 }}>
            {['📚 Beginner', '⏱ 45 min', '⭐ 500 XP max'].map(chip => (
              <div key={chip} style={{
                background: 'rgba(255,255,255,0.15)', backdropFilter: 'blur(6px)',
                borderRadius: 999, padding: '6px 14px',
                color: '#fff', fontSize: '0.85rem', fontWeight: 600,
                border: '1px solid rgba(255,255,255,0.3)',
              }}>{chip}</div>
            ))}
          </div>

          {/* XP Progress bar */}
          <div style={{ width: '100%', maxWidth: 360, marginBottom: 20 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 5 }}>
              <span style={{ color: 'rgba(255,255,255,0.75)', fontSize: '0.78rem', fontWeight: 600 }}>Progress</span>
              <span style={{ color: 'rgba(255,255,255,0.75)', fontSize: '0.78rem', fontWeight: 600 }}>{xp} / 500 XP</span>
            </div>
            <div style={{ height: 8, background: 'rgba(255,255,255,0.2)', borderRadius: 999, overflow: 'hidden' }}>
              <div style={{
                height: '100%', borderRadius: 999,
                width: `${xpBarPct}%`,
                background: 'linear-gradient(90deg,#60a5fa,#fff)',
                transition: 'width 0.6s ease',
              }} />
            </div>
          </div>

          {/* CTA buttons */}
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', justifyContent: 'center' }}>
            <button
              className="hero-btn-primary"
              onClick={() => contentRef.current?.scrollIntoView({ behavior: 'smooth' })}
              style={{
                background: '#fff', color: '#2563eb',
                border: 'none', borderRadius: 12, padding: '12px 28px',
                fontFamily: 'Plus Jakarta Sans, sans-serif', fontSize: '0.95rem', fontWeight: 700,
                cursor: 'pointer', transition: 'background 0.2s, transform 0.2s',
                boxShadow: '0 4px 14px rgba(0,0,0,0.15)',
              }}
            >Start Lesson ▶</button>
            <Link
              to="/courses/math/algebra-1"
              className="hero-btn-outline"
              style={{
                background: 'transparent', color: '#fff',
                border: '2px solid rgba(255,255,255,0.7)', borderRadius: 12, padding: '12px 24px',
                fontFamily: 'Plus Jakarta Sans, sans-serif', fontSize: '0.95rem', fontWeight: 700,
                cursor: 'pointer', textDecoration: 'none', transition: 'background 0.2s',
                display: 'inline-flex', alignItems: 'center',
              }}
            >View Roadmap</Link>
          </div>
        </div>
      </div>}

      {/* ════════════════════════════════════════════════════════════════
          C. MAIN LAYOUT
      ════════════════════════════════════════════════════════════════ */}
      <div ref={contentRef} style={{
        display: 'flex', gap: 24,
        padding: '24px',
        alignItems: 'flex-start',
        maxWidth: 1280, margin: '0 auto', width: '100%',
      }}>

        {/* ── LEFT SIDEBAR ── */}
        <div style={{
          width: 230, flexShrink: 0,
          position: 'sticky', top: 68,
          height: 'fit-content',
        }}>
          <div style={{
            background: '#fff', borderRadius: 16, border: '1px solid #e5e7eb',
            boxShadow: '0 2px 16px rgba(0,0,0,0.07)',
            padding: 14, display: 'flex', flexDirection: 'column', gap: 10,
          }}>

            {/* Back button */}
            <Link to="/courses/math/algebra-1" style={{ textDecoration: 'none' }}>
              <button style={{
                width: '100%', padding: '9px 14px',
                background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: 10,
                fontFamily: 'Plus Jakarta Sans, sans-serif', fontSize: '0.82rem', fontWeight: 600,
                color: '#475569', cursor: 'pointer', textAlign: 'left',
                display: 'flex', alignItems: 'center', gap: 6,
              }}>← Back to Dashboard</button>
            </Link>

            {/* Token card */}
            <div style={{
              background: '#f59e0b', borderRadius: 12, padding: '13px 16px',
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10,
            }}>
              <span style={{ fontSize: '1.2rem' }}>🪙</span>
              <span style={{ fontWeight: 800, fontSize: '1.5rem', color: '#fff' }}>{tokens}</span>
            </div>

            {/* Hearts card */}
            <button onClick={openHeartShop} style={{
              background: hearts === 0 ? '#dc2626' : '#2563eb', borderRadius: 12, padding: '11px 14px',
              display: 'flex', alignItems: 'center', gap: 5, transition: 'background 0.3s',
              border: 'none', cursor: 'pointer', width: '100%',
            }}>
              <span style={{ color: '#fff', fontWeight: 700, fontSize: '0.85rem', marginRight: 2 }}>Hearts:</span>
              {Array.from({ length: maxHearts }, (_, i) => (
                <span key={i} style={{ fontSize: '0.88rem', opacity: i < hearts ? 1 : 0.25 }}>❤️</span>
              ))}
            </button>

            {/* Topics heading */}
            <div style={{ fontWeight: 700, fontSize: '0.95rem', color: '#1e293b', paddingTop: 2 }}>Topics</div>

            {/* Lesson list */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
              {LESSONS_LIST.map((lesson, i) => {
                const isDone       = completedLessons.has(lesson.id);
                const isCurrent    = activeLesson === lesson.id;
                const isQuiz       = lesson.id === 11;
                const isLocked     = !isDone && !isCurrent;
                const isHeartLocked = hearts === 0 && !isCurrent;

                const handleLessonClick = () => {
                  if (hearts === 0 && !isCurrent) return;
                  setActiveLesson(lesson.id);
                  setPracticeIdx(0);
                  setSelectedAnswer(null);
                  setShowSolution(false);
                  setActiveExample(0);
                  setEquationStep(0);
                  setPracticeDone(false);
                  setLessonQuizStarted(false);
                  setLessonQuizIdx(0);
                  setLessonQuizSelected(null);
                  setLessonQuizScore(0);
                  setLessonQuizDone(false);
                  if (isQuiz) setQuizMode(true);
                  if (scrollRef.current) {
                    scrollRef.current.scrollTop = 0;
                  }
                };

                return (
                  <div
                    key={lesson.id}
                    className={isHeartLocked ? '' : 'lesson-row'}
                    onClick={handleLessonClick}
                    style={{
                      display: 'flex', alignItems: 'flex-start', gap: 10,
                      padding: '10px 12px',
                      background: isCurrent ? '#2563eb' : isHeartLocked ? '#fafafa' : '#fff',
                      border: '1px solid ' + (isCurrent ? '#2563eb' : '#e5e7eb'),
                      borderRadius: 10,
                      cursor: isHeartLocked ? 'not-allowed' : 'pointer',
                      opacity: isHeartLocked ? 0.5 : 1,
                      transition: 'background 0.15s, opacity 0.2s',
                    }}
                  >
                    <div style={{
                      width: 24, height: 24, borderRadius: '50%', flexShrink: 0, marginTop: 1,
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontSize: isHeartLocked ? '0.65rem' : '0.72rem', fontWeight: 700,
                      background: isDone ? '#16a34a' : isCurrent ? 'rgba(255,255,255,0.25)' : '#f1f5f9',
                      color: isDone ? '#fff' : isCurrent ? '#fff' : '#64748b',
                    }}>
                      {isHeartLocked ? '🔒' : isDone ? '✓' : i + 1}
                    </div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{
                        fontSize: '0.78rem', fontWeight: isCurrent ? 700 : isDone ? 600 : 500,
                        color: isCurrent ? '#fff' : isDone ? '#15803d' : '#374151',
                        lineHeight: 1.35,
                      }}>{lesson.title}</div>
                      {isHeartLocked ? (
                        <div style={{ fontSize: '0.65rem', color: '#dc2626', fontWeight: 600, marginTop: 2 }}>
                          Locked - no hearts
                        </div>
                      ) : null}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* ── RIGHT CONTENT ── */}
        <div style={{ flex: 1, minWidth: 0, background: '#fff', borderRadius: 16, border: '1px solid #e5e7eb', boxShadow: '0 2px 16px rgba(0,0,0,0.07)', overflow: 'hidden' }}>

          {/* Progress bar */}
          <div style={{ height: 4, background: '#e5e7eb' }}>
            <div style={{
              height: '100%', background: '#2563eb',
              width: `${Math.max(5, (completedLessons.size / LESSONS_LIST.length) * 100)}%`,
              transition: 'width 0.4s',
            }} />
          </div>

          {/* Scrollable inner content */}
          <div ref={scrollRef} style={{ padding: '24px 32px', overflowY: 'auto', maxHeight: 'calc(100vh - 84px)' }}>

            {/* Breadcrumb */}
            <div style={{ fontSize: '0.82rem', color: '#94a3b8', marginBottom: 18 }}>
              Algebra 1 → {LESSONS_LIST.find(l => l.id === activeLesson)?.title}
            </div>

            {/* Lesson title */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 32 }}>
              <span style={{ fontSize: '2rem' }}>📐</span>
              <h1 style={{ margin: 0, fontSize: '1.9rem', fontWeight: 800, color: '#1e293b' }}>
                {LESSONS_LIST.find(l => l.id === activeLesson)?.title}
              </h1>
            </div>

            {/* Lesson content */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 32 }}>

          {activeLesson === 1 && <>

          {/* ══ SECTION 1: What Is a Linear Equation? ══ */}
          <div id="section-1" style={{ background: '#fff', borderRadius: 16, padding: 32, boxShadow: '0 2px 16px rgba(0,0,0,0.07)', border: '1px solid #e5e7eb', animation: 'fadeSlideUp 0.5s ease both' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 18 }}>
              <span style={{ background: '#dbeafe', color: '#1d4ed8', borderRadius: 999, padding: '4px 14px', fontSize: '0.8rem', fontWeight: 700 }}>📖 Core Concept</span>
              {completedSections.has(0) && <span style={{ background: '#dcfce7', color: '#16a34a', borderRadius: 999, padding: '4px 10px', fontSize: '0.78rem', fontWeight: 700 }}>✓ Read</span>}
            </div>
            <h2 style={{ margin: '0 0 8px', fontSize: '1.7rem', fontWeight: 800, color: '#1e293b' }}>What Is a Linear Equation?</h2>
            <p style={{ margin: '0 0 20px', color: '#64748b', fontSize: '0.95rem' }}>Before you can solve equations, you need to deeply understand what they are and why they work.</p>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
              <div>
                <p style={{ margin: '0 0 14px', color: '#374151', lineHeight: 1.8, fontSize: '0.97rem' }}>
                  A <strong style={{ color: '#2563eb' }}>linear equation</strong> is a mathematical statement asserting that two expressions have the same value - they are <em>equal</em>. The word "linear" comes from the Latin <em>linearis</em> (relating to a line) - because when you graph a linear equation, it always produces a perfectly straight line.
                </p>
                <p style={{ margin: '0 0 14px', color: '#374151', lineHeight: 1.8, fontSize: '0.97rem' }}>
                  The defining characteristic: every variable in a linear equation appears to the <strong style={{ color: '#7c3aed' }}>first power only</strong>. You will never see x², x³, √x, or 1/x in a linear equation - those belong to higher-degree equations.
                </p>
                <div style={{ background: '#f0fdf4', border: '1px solid #86efac', borderRadius: 10, padding: '14px 16px', marginBottom: 14 }}>
                  <div style={{ fontWeight: 700, fontSize: '0.82rem', color: '#166534', marginBottom: 8 }}>✅ These ARE linear equations:</div>
                  {['x + 3 = 7', '2x − 5 = 11', '4x + 2 = 3x + 9', '(x / 3) + 1 = 5'].map(ex => (
                    <div key={ex} style={{ fontFamily: 'monospace', fontSize: '0.97rem', fontWeight: 700, color: '#15803d', marginBottom: 4 }}>  • {ex}</div>
                  ))}
                </div>
                <div style={{ background: '#fef2f2', border: '1px solid #fca5a5', borderRadius: 10, padding: '14px 16px', marginBottom: 16 }}>
                  <div style={{ fontWeight: 700, fontSize: '0.82rem', color: '#991b1b', marginBottom: 8 }}>❌ These are NOT linear (variable is squared/rooted):</div>
                  {['x² + 3 = 7   (quadratic)', '√x = 4   (radical)', 'x³ − 1 = 26   (cubic)'].map(ex => (
                    <div key={ex} style={{ fontFamily: 'monospace', fontSize: '0.97rem', fontWeight: 700, color: '#dc2626', marginBottom: 4 }}>  • {ex}</div>
                  ))}
                </div>
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                  {[{ label: 'variable 🔤', color: '#7c3aed', bg: '#ede9fe', tip: 'An unknown value (x, y, n)' }, { label: 'constant 🔢', color: '#2563eb', bg: '#dbeafe', tip: 'A fixed number (3, −5, 12)' }, { label: 'coefficient ×', color: '#059669', bg: '#d1fae5', tip: 'Number multiplying the variable' }, { label: 'solution ✓', color: '#d97706', bg: '#fef3c7', tip: 'Value of x that makes equation true' }].map(v => (
                    <div key={v.label} title={v.tip} style={{ background: v.bg, color: v.color, borderRadius: 999, padding: '5px 12px', fontSize: '0.78rem', fontWeight: 700, cursor: 'help' }}>{v.label}</div>
                  ))}
                </div>
              </div>
              <div>
                <div style={{ background: 'linear-gradient(135deg,#f0f9ff,#faf5ff)', borderRadius: 14, border: '1px solid #e5e7eb', padding: 24, marginBottom: 16, textAlign: 'center' }}>
                  <div style={{ fontSize: '2.5rem', marginBottom: 8 }}>⚖️</div>
                  <div style={{ fontWeight: 700, color: '#64748b', fontSize: '0.82rem', marginBottom: 14 }}>Think of it as a balance scale!</div>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 12, marginBottom: 12 }}>
                    <div style={{ padding: '10px 16px', borderRadius: 10, background: '#dbeafe', border: '2px solid #93c5fd', fontFamily: 'monospace', fontWeight: 800, fontSize: '1.1rem', color: '#1d4ed8' }}>x + 3</div>
                    <div style={{ fontWeight: 800, color: '#7c3aed', fontSize: '1.5rem' }}>=</div>
                    <div style={{ padding: '10px 16px', borderRadius: 10, background: '#d1fae5', border: '2px solid #6ee7b7', fontFamily: 'monospace', fontWeight: 800, fontSize: '1.1rem', color: '#065f46' }}>7</div>
                  </div>
                  <div style={{ width: '100%', height: 5, background: '#94a3b8', borderRadius: 3, marginBottom: 4 }} />
                  <div style={{ width: 4, height: 24, background: '#94a3b8', borderRadius: 2, margin: '0 auto 8px' }} />
                  <div style={{ fontSize: '0.78rem', color: '#64748b', fontWeight: 600 }}>Both sides must always stay equal</div>
                </div>
                <div style={{ background: '#fef9c3', border: '1px solid #fde047', borderRadius: 10, padding: '14px 16px' }}>
                  <div style={{ fontWeight: 700, color: '#854d0e', fontSize: '0.85rem', marginBottom: 6 }}>💡 The Golden Rule</div>
                  <p style={{ margin: 0, color: '#713f12', fontSize: '0.9rem', lineHeight: 1.7 }}>
                    <strong>Whatever you do to one side of the equation, you MUST do the exact same thing to the other side.</strong> This is the single most important rule in all of algebra. Breaking this rule destroys the balance and gives you wrong answers.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* ══ SECTION: Anatomy of a Linear Equation ══ */}
          <div style={{ background: '#fff', borderRadius: 16, padding: 32, boxShadow: '0 2px 16px rgba(0,0,0,0.07)', border: '1px solid #e5e7eb' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 18 }}>
              <span style={{ background: '#ede9fe', color: '#7c3aed', borderRadius: 999, padding: '4px 14px', fontSize: '0.8rem', fontWeight: 700 }}>🔬 Deep Dive</span>
            </div>
            <h2 style={{ margin: '0 0 8px', fontSize: '1.7rem', fontWeight: 800, color: '#1e293b' }}>Anatomy of a Linear Equation</h2>
            <p style={{ margin: '0 0 24px', color: '#64748b', fontSize: '0.95rem' }}>Every linear equation is made of specific parts. Knowing each part by name gives you precision when solving.</p>

            {/* Annotated equation display */}
            <div style={{ background: 'linear-gradient(135deg,#f8faff,#faf5ff)', border: '1px solid #e5e7eb', borderRadius: 14, padding: '24px 32px', marginBottom: 28, textAlign: 'center' }}>
              <div style={{ fontFamily: 'monospace', fontSize: '2.8rem', fontWeight: 900, letterSpacing: 4, color: '#1e293b', marginBottom: 8 }}>
                <span style={{ color: '#059669' }}>3</span>
                <span style={{ color: '#7c3aed' }}>x</span>
                <span style={{ color: '#374151' }}> + </span>
                <span style={{ color: '#2563eb' }}>5</span>
                <span style={{ color: '#475569' }}> = </span>
                <span style={{ color: '#dc2626' }}>20</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'center', gap: 32, flexWrap: 'wrap', marginTop: 12 }}>
                {[{ label: 'Coefficient', color: '#059669', bg: '#d1fae5', desc: 'Multiplies the variable' }, { label: 'Variable', color: '#7c3aed', bg: '#ede9fe', desc: 'The unknown (x)' }, { label: 'Constant', color: '#2563eb', bg: '#dbeafe', desc: 'A fixed number (+5)' }, { label: 'Right Side', color: '#dc2626', bg: '#fee2e2', desc: 'The other expression (20)' }].map(p => (
                  <div key={p.label} style={{ textAlign: 'center' }}>
                    <div style={{ background: p.bg, color: p.color, borderRadius: 8, padding: '4px 10px', fontWeight: 700, fontSize: '0.8rem', marginBottom: 4 }}>{p.label}</div>
                    <div style={{ color: '#64748b', fontSize: '0.75rem' }}>{p.desc}</div>
                  </div>
                ))}
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
              {[
                { term: 'Variable', icon: '🔤', color: '#7c3aed', bg: '#faf5ff', border: '#ddd6fe', def: 'A letter (usually x, y, or n) that represents an unknown number we are trying to find. Variables can hold different values until we solve the equation.', example: 'In 3x + 5 = 20, the variable is x. Its value is unknown until we solve.' },
                { term: 'Coefficient', icon: '✖️', color: '#059669', bg: '#f0fdf4', border: '#bbf7d0', def: 'The number directly in front of (multiplied by) the variable. If no number appears, the coefficient is 1. A negative sign means the coefficient is −1.', example: 'In 3x, the coefficient is 3. In −x, the coefficient is −1. In x alone, it is 1.' },
                { term: 'Constant', icon: '🔢', color: '#2563eb', bg: '#eff6ff', border: '#bfdbfe', def: 'A fixed number with no variable attached. Constants never change. They are the numbers added to or subtracted from the variable terms.', example: 'In 3x + 5 = 20, both 5 and 20 are constants - they are fixed values.' },
                { term: 'Equals Sign (=)', icon: '⚖️', color: '#dc2626', bg: '#fef2f2', border: '#fecaca', def: 'The equals sign is a statement of balance. It means "the expression on the left has exactly the same value as the expression on the right." This balance must be preserved throughout solving.', example: '3x + 5 = 20 means: whatever 3x + 5 evaluates to equals 20.' },
              ].map(item => (
                <div key={item.term} style={{ background: item.bg, border: `1px solid ${item.border}`, borderRadius: 12, padding: 18 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
                    <span style={{ fontSize: '1.2rem' }}>{item.icon}</span>
                    <span style={{ fontWeight: 800, color: item.color, fontSize: '1rem' }}>{item.term}</span>
                  </div>
                  <p style={{ margin: '0 0 10px', color: '#374151', fontSize: '0.88rem', lineHeight: 1.7 }}>{item.def}</p>
                  <div style={{ background: 'rgba(255,255,255,0.7)', borderRadius: 8, padding: '8px 12px', fontSize: '0.82rem', color: '#64748b', fontStyle: 'italic' }}>
                    Example: {item.example}
                  </div>
                </div>
              ))}
            </div>
          </div>

          </>} {/* end lesson 1 */}

          {activeLesson === 2 && <>

          {/* ══ SECTION: Variables and Constants ══ */}
          <div id="section-2" style={{ background: '#fff', borderRadius: 16, padding: 32, boxShadow: '0 2px 16px rgba(0,0,0,0.07)', border: '1px solid #e5e7eb' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 18 }}>
              <span style={{ background: '#faf5ff', color: '#7c3aed', borderRadius: 999, padding: '4px 14px', fontSize: '0.8rem', fontWeight: 700 }}>🔤 Lesson 2</span>
            </div>
            <h2 style={{ margin: '0 0 8px', fontSize: '1.7rem', fontWeight: 800, color: '#1e293b' }}>Variables and Constants</h2>
            <p style={{ margin: '0 0 20px', color: '#64748b', fontSize: '0.95rem' }}>These are the two types of quantities inside every equation. Understanding the difference is the foundation of all algebra.</p>

            {/* Variables deep-dive */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24, marginBottom: 28 }}>
              <div>
                <div style={{ background: '#faf5ff', border: '1px solid #ddd6fe', borderRadius: 14, padding: 22, marginBottom: 18 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
                    <div style={{ width: 36, height: 36, background: '#7c3aed', borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.2rem', flexShrink: 0 }}>🔤</div>
                    <div style={{ fontWeight: 800, fontSize: '1.05rem', color: '#6d28d9' }}>What Is a Variable?</div>
                  </div>
                  <p style={{ margin: '0 0 12px', color: '#374151', lineHeight: 1.8, fontSize: '0.9rem' }}>
                    A <strong style={{ color: '#7c3aed' }}>variable</strong> is a letter or symbol that represents an <em>unknown or changeable quantity</em>. Think of it as a labeled box - the box exists and has a value, but we don't know what that value is yet. Our job is to find it.
                  </p>
                  <p style={{ margin: '0 0 12px', color: '#374151', lineHeight: 1.8, fontSize: '0.9rem' }}>
                    The word comes from Latin <em>variabilis</em> - "able to change." In an equation, the variable is the mystery number we solve for. In a formula, it can represent different values each time you use it.
                  </p>
                  <div style={{ background: 'rgba(255,255,255,0.8)', borderRadius: 10, padding: '12px 14px' }}>
                    <div style={{ fontWeight: 700, color: '#7c3aed', fontSize: '0.82rem', marginBottom: 8 }}>Any letter can be a variable:</div>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                      {[['x', 'most common in algebra'], ['y', 'used for 2nd unknown or graphing'], ['n', 'used for counting/whole numbers'], ['t', 'used for time in problems'], ['d', 'used for distance'], ['r', 'used for rate or radius']].map(([v, use]) => (
                        <div key={v} style={{ background: '#ede9fe', borderRadius: 8, padding: '6px 10px', textAlign: 'center' }}>
                          <div style={{ fontFamily: 'monospace', fontWeight: 900, fontSize: '1.1rem', color: '#6d28d9' }}>{v}</div>
                          <div style={{ fontSize: '0.65rem', color: '#7c3aed', lineHeight: 1.3 }}>{use}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div style={{ background: '#fef9c3', border: '1px solid #fde047', borderRadius: 12, padding: 16 }}>
                  <div style={{ fontWeight: 700, color: '#854d0e', marginBottom: 8, fontSize: '0.88rem' }}>🧠 The Mystery Box Analogy</div>
                  <p style={{ margin: '0 0 10px', color: '#713f12', fontSize: '0.88rem', lineHeight: 1.7 }}>
                    Imagine x is a box with a sticker on it. The sticker says exactly one number is inside. You don't know what it is - but it's fixed and specific. Solving the equation means figuring out what number is in the box.
                  </p>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 12 }}>
                    <div style={{ padding: '10px 14px', background: '#fff', border: '2px dashed #fbbf24', borderRadius: 10, fontFamily: 'monospace', fontWeight: 800, fontSize: '1.1rem', color: '#b45309' }}>x = ?</div>
                    <div style={{ fontSize: '1.3rem' }}>→</div>
                    <div style={{ padding: '10px 14px', background: '#dcfce7', border: '2px solid #86efac', borderRadius: 10, fontFamily: 'monospace', fontWeight: 800, fontSize: '1.1rem', color: '#166534' }}>x = 7</div>
                  </div>
                </div>
              </div>

              <div>
                <div style={{ background: '#eff6ff', border: '1px solid #bfdbfe', borderRadius: 14, padding: 22, marginBottom: 18 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
                    <div style={{ width: 36, height: 36, background: '#2563eb', borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.2rem', flexShrink: 0 }}>🔢</div>
                    <div style={{ fontWeight: 800, fontSize: '1.05rem', color: '#1d4ed8' }}>What Is a Constant?</div>
                  </div>
                  <p style={{ margin: '0 0 12px', color: '#374151', lineHeight: 1.8, fontSize: '0.9rem' }}>
                    A <strong style={{ color: '#2563eb' }}>constant</strong> is a fixed number - it never changes, no matter what. Constants are the solid, known quantities in an equation. They provide the context that lets you figure out the variable.
                  </p>
                  <p style={{ margin: '0 0 12px', color: '#374151', lineHeight: 1.8, fontSize: '0.9rem' }}>
                    Constants can be any real number: positive, negative, zero, fractions, or decimals. They always appear without a variable attached.
                  </p>
                  <div style={{ background: 'rgba(255,255,255,0.8)', borderRadius: 10, padding: '12px 14px' }}>
                    <div style={{ fontWeight: 700, color: '#1d4ed8', fontSize: '0.82rem', marginBottom: 8 }}>Constants come in all forms:</div>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
                      {[['Positive integers', '3, 15, 100'], ['Negative integers', '−5, −21, −8'], ['Zero', '0 (always a constant)'], ['Fractions', '1/2, 3/4, −2/3'], ['Decimals', '0.5, 3.14, −1.7'], ['Large numbers', '250, 1000, −84']].map(([type, ex]) => (
                        <div key={type} style={{ fontSize: '0.78rem' }}>
                          <span style={{ fontWeight: 600, color: '#1d4ed8' }}>{type}: </span>
                          <span style={{ fontFamily: 'monospace', color: '#374151' }}>{ex}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div style={{ background: '#f0fdf4', border: '1px solid #86efac', borderRadius: 12, padding: 16 }}>
                  <div style={{ fontWeight: 700, color: '#166534', marginBottom: 8, fontSize: '0.88rem' }}>⚖️ Side by Side Comparison</div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                    {[
                      { feature: 'Definition', variable: 'Unknown quantity', constant: 'Known, fixed number' },
                      { feature: 'Changes?', variable: 'Changes per problem', constant: 'Never changes' },
                      { feature: 'Example in 3x + 5 = 20', variable: 'x (what we solve for)', constant: '3, 5, 20' },
                      { feature: 'Has a variable?', variable: '✅ Yes, it IS the variable', constant: '❌ No variable attached' },
                    ].map(row => (
                      <div key={row.feature} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 6, fontSize: '0.76rem' }}>
                        <div style={{ fontWeight: 700, color: '#475569' }}>{row.feature}</div>
                        <div style={{ color: '#7c3aed', fontWeight: 600 }}>{row.variable}</div>
                        <div style={{ color: '#2563eb', fontWeight: 600 }}>{row.constant}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Terms: variable terms, constant terms, coefficients */}
            <div style={{ background: '#f8fafc', border: '1px solid #e5e7eb', borderRadius: 14, padding: 24, marginBottom: 24 }}>
              <div style={{ fontWeight: 800, color: '#1e293b', fontSize: '1rem', marginBottom: 16 }}>🧩 The 3 Types of Terms in an Equation</div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16 }}>
                {[
                  { type: 'Variable Term', icon: '🔤', color: '#7c3aed', bg: '#faf5ff', border: '#ddd6fe', def: 'A term that contains a variable. It represents an unknown amount.', examples: ['x', '3x', '−2y', '5n', '(1/4)t'], pattern: '[coefficient] × variable' },
                  { type: 'Constant Term', icon: '🔢', color: '#2563eb', bg: '#eff6ff', border: '#bfdbfe', def: 'A standalone number with no variable. It is always a fixed value.', examples: ['5', '−3', '12', '0', '−1/2'], pattern: 'Just the number itself' },
                  { type: 'Coefficient', icon: '✖️', color: '#059669', bg: '#f0fdf4', border: '#bbf7d0', def: 'The number multiplied by the variable in a variable term. It scales how much of the variable you have.', examples: ['3 in 3x', '−2 in −2y', '1 in x (invisible)', '−1 in −x'], pattern: '[THIS] × variable' },
                ].map(item => (
                  <div key={item.type} style={{ background: item.bg, border: `1px solid ${item.border}`, borderRadius: 12, padding: 18 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10 }}>
                      <span style={{ fontSize: '1.2rem' }}>{item.icon}</span>
                      <span style={{ fontWeight: 800, color: item.color, fontSize: '0.92rem' }}>{item.type}</span>
                    </div>
                    <p style={{ margin: '0 0 10px', color: '#374151', fontSize: '0.85rem', lineHeight: 1.6 }}>{item.def}</p>
                    <div style={{ background: 'rgba(255,255,255,0.8)', borderRadius: 8, padding: '8px 10px', marginBottom: 8 }}>
                      <div style={{ fontSize: '0.75rem', color: '#64748b', fontWeight: 600, marginBottom: 4 }}>Examples:</div>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4 }}>
                        {item.examples.map(e => <span key={e} style={{ fontFamily: 'monospace', fontSize: '0.82rem', fontWeight: 700, color: item.color, background: 'rgba(255,255,255,0.7)', borderRadius: 6, padding: '2px 6px' }}>{e}</span>)}
                      </div>
                    </div>
                    <div style={{ fontSize: '0.74rem', color: '#94a3b8', fontStyle: 'italic' }}>Pattern: {item.pattern}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Expressions vs Equations */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, marginBottom: 24 }}>
              <div style={{ background: '#fff7ed', border: '1px solid #fed7aa', borderRadius: 14, padding: 22 }}>
                <div style={{ fontWeight: 800, color: '#c2410c', marginBottom: 12, fontSize: '1rem' }}>📝 Expression vs. Equation</div>
                <p style={{ color: '#374151', fontSize: '0.88rem', lineHeight: 1.7, margin: '0 0 14px' }}>
                  An <strong style={{ color: '#c2410c' }}>expression</strong> is a combination of variables, constants, and operations - but with <em>no equals sign</em>. It has a value but doesn't make a claim about equality.
                </p>
                <p style={{ color: '#374151', fontSize: '0.88rem', lineHeight: 1.7, margin: '0 0 14px' }}>
                  An <strong style={{ color: '#2563eb' }}>equation</strong> is two expressions set equal to each other using "=". It makes a claim that can be true or false.
                </p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  {[
                    { label: 'Expression (no =)', examples: ['3x + 5', '2y − 7', '4(n + 1)'], color: '#c2410c', bg: '#fef3c7' },
                    { label: 'Equation (has =)', examples: ['3x + 5 = 20', '2y − 7 = 11', '4(n+1) = 16'], color: '#2563eb', bg: '#dbeafe' },
                  ].map(row => (
                    <div key={row.label} style={{ background: row.bg, borderRadius: 8, padding: '10px 12px' }}>
                      <div style={{ fontWeight: 700, color: row.color, fontSize: '0.78rem', marginBottom: 6 }}>{row.label}</div>
                      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                        {row.examples.map(e => <span key={e} style={{ fontFamily: 'monospace', fontSize: '0.88rem', fontWeight: 700, color: row.color }}>{e}</span>)}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div style={{ background: '#f8fafc', border: '1px solid #e5e7eb', borderRadius: 14, padding: 22 }}>
                <div style={{ fontWeight: 800, color: '#1e293b', marginBottom: 12, fontSize: '1rem' }}>🔄 Evaluating Expressions (Substitution)</div>
                <p style={{ color: '#374151', fontSize: '0.88rem', lineHeight: 1.7, margin: '0 0 14px' }}>
                  When you <strong>evaluate</strong> an expression, you replace the variable with a specific number and calculate the result. This is also how you <strong>verify an equation's solution</strong>.
                </p>
                <div style={{ background: '#dcfce7', border: '1px solid #86efac', borderRadius: 10, padding: '14px 16px', marginBottom: 12 }}>
                  <div style={{ fontWeight: 700, color: '#166534', fontSize: '0.82rem', marginBottom: 8 }}>Example: Evaluate 4x − 3 when x = 5</div>
                  <div style={{ fontFamily: 'monospace', fontSize: '0.9rem', color: '#374151', display: 'flex', flexDirection: 'column', gap: 4 }}>
                    <div>→ Replace x with 5: 4(5) − 3</div>
                    <div>→ Multiply first: 20 − 3</div>
                    <div style={{ fontWeight: 800, color: '#166534' }}>→ Result: 17</div>
                  </div>
                </div>
                <div style={{ background: '#dbeafe', border: '1px solid #93c5fd', borderRadius: 10, padding: '14px 16px' }}>
                  <div style={{ fontWeight: 700, color: '#1d4ed8', fontSize: '0.82rem', marginBottom: 8 }}>Example: Evaluate 2x + 7x − 3 when x = 4</div>
                  <div style={{ fontFamily: 'monospace', fontSize: '0.9rem', color: '#374151', display: 'flex', flexDirection: 'column', gap: 4 }}>
                    <div>→ Combine like terms first: 9x − 3</div>
                    <div>→ Replace x with 4: 9(4) − 3</div>
                    <div>→ Multiply: 36 − 3</div>
                    <div style={{ fontWeight: 800, color: '#1d4ed8' }}>→ Result: 33</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Identifying variables and constants in the wild */}
            <div style={{ background: '#fef9c3', border: '1px solid #fde047', borderRadius: 14, padding: 24, marginBottom: 20 }}>
              <div style={{ fontWeight: 800, color: '#854d0e', marginBottom: 16, fontSize: '1rem' }}>🔬 Practice: Identify the Parts of Each Equation</div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                {[
                  { eq: '5x + 12 = 32', parts: [{ label: 'Variable', val: 'x', color: '#7c3aed' }, { label: 'Coefficient of x', val: '5', color: '#059669' }, { label: 'Constants', val: '12 and 32', color: '#2563eb' }, { label: 'Variable term', val: '5x', color: '#7c3aed' }] },
                  { eq: '−3y − 7 = y + 1', parts: [{ label: 'Variable', val: 'y', color: '#7c3aed' }, { label: 'Coefficients', val: '−3 (left) and 1 (right, invisible)', color: '#059669' }, { label: 'Constants', val: '−7 and 1', color: '#2563eb' }, { label: 'Variable terms', val: '−3y and y', color: '#7c3aed' }] },
                  { eq: '2(n + 4) = 18', parts: [{ label: 'Variable', val: 'n', color: '#7c3aed' }, { label: 'Coefficient (after distributing)', val: '2', color: '#059669' }, { label: 'Constants', val: '4 and 18', color: '#2563eb' }, { label: 'After distributing', val: '2n + 8 = 18', color: '#374151' }] },
                  { eq: '(x/3) − 2 = 5', parts: [{ label: 'Variable', val: 'x', color: '#7c3aed' }, { label: 'Coefficient (fraction)', val: '1/3', color: '#059669' }, { label: 'Constants', val: '−2 and 5', color: '#2563eb' }, { label: 'Variable term', val: 'x/3 (same as (1/3)x)', color: '#7c3aed' }] },
                ].map((item, i) => (
                  <div key={i} style={{ background: 'rgba(255,255,255,0.85)', borderRadius: 10, padding: 16 }}>
                    <div style={{ fontFamily: 'monospace', fontSize: '1.1rem', fontWeight: 800, color: '#1e293b', textAlign: 'center', marginBottom: 12, background: '#f8fafc', borderRadius: 8, padding: '8px 0' }}>{item.eq}</div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
                      {item.parts.map((p, j) => (
                        <div key={j} style={{ display: 'flex', gap: 8, fontSize: '0.8rem' }}>
                          <span style={{ color: '#94a3b8', fontWeight: 600, minWidth: 140 }}>{p.label}:</span>
                          <span style={{ fontFamily: 'monospace', fontWeight: 700, color: p.color }}>{p.val}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Like terms */}
            <div style={{ background: '#fff', border: '1px solid #e5e7eb', borderRadius: 14, padding: 24 }}>
              <div style={{ fontWeight: 800, color: '#1e293b', fontSize: '1rem', marginBottom: 12 }}>🧮 Like Terms - What They Are and Why They Matter</div>
              <p style={{ color: '#374151', fontSize: '0.92rem', lineHeight: 1.8, margin: '0 0 16px' }}>
                <strong style={{ color: '#dc2626' }}>Like terms</strong> are terms that have <em>exactly the same variable raised to the same power</em>. You can add or subtract like terms together - you cannot combine unlike terms.
              </p>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 16 }}>
                <div style={{ background: '#f0fdf4', border: '1px solid #86efac', borderRadius: 10, padding: 14 }}>
                  <div style={{ fontWeight: 700, color: '#166534', marginBottom: 8, fontSize: '0.85rem' }}>✅ LIKE Terms (can be combined)</div>
                  {[['3x and 7x', '→ 10x (same variable x)'], ['5y and −2y', '→ 3y (same variable y)'], ['4 and −9', '→ −5 (both constants)'], ['2n and n', '→ 3n (n = 1n)']].map(([pair, result]) => (
                    <div key={pair} style={{ fontFamily: 'monospace', fontSize: '0.82rem', color: '#374151', marginBottom: 4 }}>
                      <span style={{ fontWeight: 700, color: '#059669' }}>{pair}</span>
                      <span style={{ color: '#166534' }}> {result}</span>
                    </div>
                  ))}
                </div>
                <div style={{ background: '#fef2f2', border: '1px solid #fca5a5', borderRadius: 10, padding: 14 }}>
                  <div style={{ fontWeight: 700, color: '#991b1b', marginBottom: 8, fontSize: '0.85rem' }}>❌ UNLIKE Terms (cannot be combined)</div>
                  {[['3x and 7', 'variable vs constant - different'], ['5x and 5y', 'different variables (x ≠ y)'], ['2x and 2x²', 'different powers (x¹ ≠ x²)'], ['4 and 4x', 'constant vs variable term']].map(([pair, reason]) => (
                    <div key={pair} style={{ fontFamily: 'monospace', fontSize: '0.82rem', color: '#374151', marginBottom: 4 }}>
                      <span style={{ fontWeight: 700, color: '#dc2626' }}>{pair}</span>
                      <span style={{ color: '#991b1b', fontFamily: 'sans-serif', fontSize: '0.76rem' }}> - {reason}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div style={{ background: '#eff6ff', border: '1px solid #bfdbfe', borderRadius: 10, padding: 14 }}>
                <div style={{ fontWeight: 700, color: '#1d4ed8', marginBottom: 6, fontSize: '0.85rem' }}>📌 Combining Like Terms - Worked Example</div>
                <div style={{ fontFamily: 'monospace', fontSize: '0.9rem', color: '#374151', display: 'flex', flexDirection: 'column', gap: 4 }}>
                  <div>Start: <span style={{ fontWeight: 700, color: '#7c3aed' }}>6x</span> + <span style={{ fontWeight: 700, color: '#2563eb' }}>4</span> − <span style={{ fontWeight: 700, color: '#7c3aed' }}>2x</span> + <span style={{ fontWeight: 700, color: '#2563eb' }}>9</span> = 25</div>
                  <div>Group x-terms: (<span style={{ color: '#7c3aed', fontWeight: 700 }}>6x − 2x</span>) + (<span style={{ color: '#2563eb', fontWeight: 700 }}>4 + 9</span>) = 25</div>
                  <div>Combine: <span style={{ color: '#7c3aed', fontWeight: 700 }}>4x</span> + <span style={{ color: '#2563eb', fontWeight: 700 }}>13</span> = 25</div>
                  <div>Subtract 13: 4x = 12</div>
                  <div style={{ fontWeight: 800, color: '#166534' }}>Divide by 4: x = 3 ✓</div>
                </div>
              </div>
            </div>
          </div>

          </>} {/* end lesson 2 */}

          {activeLesson === 3 && <>

          {/* ══ SECTION: Inverse Operations - The Key to Solving ══ */}
          <div style={{ background: '#fff', borderRadius: 16, padding: 32, boxShadow: '0 2px 16px rgba(0,0,0,0.07)', border: '1px solid #e5e7eb' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 18 }}>
              <span style={{ background: '#d1fae5', color: '#065f46', borderRadius: 999, padding: '4px 14px', fontSize: '0.8rem', fontWeight: 700 }}>🔑 Key Strategy</span>
            </div>
            <h2 style={{ margin: '0 0 8px', fontSize: '1.7rem', fontWeight: 800, color: '#1e293b' }}>Inverse Operations - The Key to Solving</h2>
            <p style={{ margin: '0 0 20px', color: '#64748b', fontSize: '0.95rem' }}>Every operation has an "opposite" that undoes it. This is the entire engine behind solving equations.</p>

            <p style={{ margin: '0 0 20px', color: '#374151', lineHeight: 1.8 }}>
              To isolate the variable (get x alone), you <strong>undo</strong> every operation that was done to it - by applying the <strong style={{ color: '#059669' }}>inverse (opposite) operation</strong> to <em>both sides</em>. Think of it like wrapping and unwrapping a gift: to open it, you reverse exactly what was done to close it.
            </p>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 24 }}>
              {[
                { op: 'Addition (+)', inv: 'Subtraction (−)', color: '#2563eb', bg: '#eff6ff', ex: 'x + 5 = 12  →  subtract 5 from both sides  →  x = 7' },
                { op: 'Subtraction (−)', inv: 'Addition (+)', color: '#7c3aed', bg: '#faf5ff', ex: 'x − 3 = 9  →  add 3 to both sides  →  x = 12' },
                { op: 'Multiplication (×)', inv: 'Division (÷)', color: '#059669', bg: '#f0fdf4', ex: '4x = 20  →  divide both sides by 4  →  x = 5' },
                { op: 'Division (÷)', inv: 'Multiplication (×)', color: '#dc2626', bg: '#fef2f2', ex: 'x/3 = 7  →  multiply both sides by 3  →  x = 21' },
              ].map(row => (
                <div key={row.op} style={{ background: row.bg, borderRadius: 12, padding: 16 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
                    <div style={{ fontWeight: 700, color: row.color, fontSize: '0.95rem' }}>{row.op}</div>
                    <div style={{ color: '#94a3b8', fontSize: '1.2rem' }}>→</div>
                    <div style={{ fontWeight: 700, color: row.color, fontSize: '0.95rem' }}>undo with {row.inv}</div>
                  </div>
                  <div style={{ fontFamily: 'monospace', fontSize: '0.82rem', color: '#475569', background: 'rgba(255,255,255,0.7)', borderRadius: 8, padding: '8px 12px' }}>{row.ex}</div>
                </div>
              ))}
            </div>
            <div style={{ background: '#fef9c3', border: '1px solid #fde047', borderRadius: 12, padding: 18 }}>
              <div style={{ fontWeight: 700, color: '#854d0e', marginBottom: 8, fontSize: '0.95rem' }}>⚡ The Process - 4 Steps for Every Equation</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {['1. Identify what operation(s) are being done to the variable', '2. Choose the inverse operation to undo it', '3. Apply that inverse operation to BOTH sides equally', '4. Simplify and check your answer by substituting it back in'].map((s, i) => (
                  <div key={i} style={{ display: 'flex', gap: 10, alignItems: 'flex-start', color: '#713f12', fontSize: '0.9rem', lineHeight: 1.6 }}>
                    <span style={{ fontWeight: 800, flexShrink: 0 }}>→</span><span>{s}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* ══ SECTION: Solving One-Step Equations ══ */}
          <div id="section-3" style={{ background: '#fff', borderRadius: 16, padding: 32, boxShadow: '0 2px 16px rgba(0,0,0,0.07)', border: '1px solid #e5e7eb' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 18 }}>
              <span style={{ background: '#eff6ff', color: '#2563eb', borderRadius: 999, padding: '4px 14px', fontSize: '0.8rem', fontWeight: 700 }}>1️⃣ One-Step Equations</span>
            </div>
            <h2 style={{ margin: '0 0 8px', fontSize: '1.7rem', fontWeight: 800, color: '#1e293b' }}>Solving One-Step Equations</h2>
            <p style={{ margin: '0 0 20px', color: '#64748b', fontSize: '0.95rem' }}>A one-step equation requires only a single inverse operation to isolate x. These are your foundation - master them before moving on.</p>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, marginBottom: 24 }}>
              {[
                { type: 'Type 1: Addition Equations', eq: 'x + 8 = 15', color: '#2563eb', bg: '#eff6ff', border: '#bfdbfe', steps: ['x + 8 = 15   (start)', 'x + 8 − 8 = 15 − 8   (subtract 8 from both sides)', 'x = 7   ✓'], why: 'x has +8 added to it. Subtraction is the inverse of addition, so we subtract 8 from both sides to cancel it out.' },
                { type: 'Type 2: Subtraction Equations', eq: 'x − 6 = 10', color: '#7c3aed', bg: '#faf5ff', border: '#ddd6fe', steps: ['x − 6 = 10   (start)', 'x − 6 + 6 = 10 + 6   (add 6 to both sides)', 'x = 16   ✓'], why: 'x has 6 subtracted from it. Addition is the inverse of subtraction, so we add 6 to both sides.' },
                { type: 'Type 3: Multiplication Equations', eq: '5x = 35', color: '#059669', bg: '#f0fdf4', border: '#bbf7d0', steps: ['5x = 35   (start)', '5x ÷ 5 = 35 ÷ 5   (divide both sides by 5)', 'x = 7   ✓'], why: 'x is multiplied by 5. Division is the inverse of multiplication, so we divide both sides by 5.' },
                { type: 'Type 4: Division Equations', eq: 'x / 4 = 9', color: '#dc2626', bg: '#fef2f2', border: '#fecaca', steps: ['x / 4 = 9   (start)', 'x / 4 × 4 = 9 × 4   (multiply both sides by 4)', 'x = 36   ✓'], why: 'x is divided by 4. Multiplication is the inverse of division, so we multiply both sides by 4.' },
              ].map(item => (
                <div key={item.type} style={{ background: item.bg, border: `1px solid ${item.border}`, borderRadius: 12, padding: 18 }}>
                  <div style={{ fontWeight: 800, color: item.color, fontSize: '0.88rem', marginBottom: 10 }}>{item.type}</div>
                  <div style={{ fontFamily: 'monospace', fontSize: '1.3rem', fontWeight: 700, color: item.color, marginBottom: 12, textAlign: 'center' }}>{item.eq}</div>
                  <div style={{ marginBottom: 12 }}>
                    {item.steps.map((s, i) => (
                      <div key={i} style={{ fontFamily: 'monospace', fontSize: '0.85rem', color: i === item.steps.length - 1 ? '#166534' : '#374151', fontWeight: i === item.steps.length - 1 ? 800 : 500, marginBottom: 4, padding: '4px 8px', background: i === item.steps.length - 1 ? '#dcfce7' : 'transparent', borderRadius: 6 }}>{s}</div>
                    ))}
                  </div>
                  <div style={{ background: 'rgba(255,255,255,0.6)', borderRadius: 8, padding: '8px 10px', fontSize: '0.8rem', color: '#475569', lineHeight: 1.6 }}>
                    <strong>Why?</strong> {item.why}
                  </div>
                </div>
              ))}
            </div>
            <div style={{ background: '#f0fdf4', border: '1px solid #86efac', borderRadius: 12, padding: 18 }}>
              <div style={{ fontWeight: 700, color: '#166534', marginBottom: 8 }}>✅ Always Check Your Answer!</div>
              <p style={{ margin: 0, color: '#15803d', fontSize: '0.9rem', lineHeight: 1.7 }}>
                Substitute your answer back into the <em>original</em> equation. If both sides are equal, your answer is correct. For x + 8 = 15 with x = 7: plug in → 7 + 8 = 15 → 15 = 15 ✓. This step catches all arithmetic mistakes.
              </p>
            </div>
          </div>

          </>} {/* end lesson 3 */}

          {activeLesson === 4 && <>

          {/* ══ SECTION: Two-Step Equations ══ */}
          <div id="section-4" style={{ background: '#fff', borderRadius: 16, padding: 32, boxShadow: '0 2px 16px rgba(0,0,0,0.07)', border: '1px solid #e5e7eb' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 18 }}>
              <span style={{ background: '#faf5ff', color: '#7c3aed', borderRadius: 999, padding: '4px 14px', fontSize: '0.8rem', fontWeight: 700 }}>2️⃣ Two-Step Equations</span>
            </div>
            <h2 style={{ margin: '0 0 8px', fontSize: '1.7rem', fontWeight: 800, color: '#1e293b' }}>Solving Two-Step Equations</h2>
            <p style={{ margin: '0 0 20px', color: '#64748b', fontSize: '0.95rem' }}>Two-step equations require exactly two inverse operations. Always undo them in <strong style={{ color: '#7c3aed' }}>reverse order</strong> - the opposite of how they were applied.</p>

            <div style={{ background: '#faf5ff', border: '1px solid #ddd6fe', borderRadius: 14, padding: 24, marginBottom: 24 }}>
              <div style={{ fontWeight: 700, color: '#7c3aed', fontSize: '1rem', marginBottom: 12 }}>🧠 The Reverse-PEMDAS Strategy</div>
              <p style={{ color: '#374151', fontSize: '0.9rem', lineHeight: 1.8, margin: '0 0 12px' }}>
                When solving, you work in <em>reverse order</em> of the order of operations. The equation was built by first multiplying/dividing the variable, then adding/subtracting. To undo it, you first deal with the addition/subtraction, then the multiplication/division.
              </p>
              <div style={{ background: 'rgba(255,255,255,0.7)', borderRadius: 10, padding: 16, fontFamily: 'monospace' }}>
                <div style={{ fontWeight: 700, color: '#7c3aed', marginBottom: 12, fontSize: '0.9rem' }}>Example: Solve 3x + 7 = 22</div>
                {[
                  { step: 'Step 1: Identify what was done to x', eq: '3x + 7 = 22', note: 'x was multiplied by 3, then 7 was added. Undo in reverse: subtract 7 first.' },
                  { step: 'Step 2: Subtract 7 from both sides', eq: '3x + 7 − 7 = 22 − 7', note: 'Undo the +7 (outermost operation).' },
                  { step: 'Step 3: Simplify', eq: '3x = 15', note: '' },
                  { step: 'Step 4: Divide both sides by 3', eq: '3x ÷ 3 = 15 ÷ 3', note: 'Undo the ×3 (the coefficient).' },
                  { step: 'Step 5: Solution!', eq: 'x = 5   ✓', note: 'Check: 3(5) + 7 = 15 + 7 = 22 ✓' },
                ].map((s, i) => (
                  <div key={i} style={{ marginBottom: 12, background: i === 4 ? '#dcfce7' : 'transparent', borderRadius: 8, padding: i === 4 ? '8px 10px' : 0 }}>
                    <div style={{ fontSize: '0.75rem', color: '#8b5cf6', fontWeight: 700, marginBottom: 2, fontFamily: 'Plus Jakarta Sans, sans-serif' }}>{s.step}</div>
                    <div style={{ fontSize: '1.1rem', fontWeight: i === 4 ? 800 : 600, color: i === 4 ? '#166534' : '#1e293b' }}>{s.eq}</div>
                    {s.note && <div style={{ fontSize: '0.78rem', color: '#64748b', marginTop: 2, fontFamily: 'Plus Jakarta Sans, sans-serif' }}>↳ {s.note}</div>}
                  </div>
                ))}
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
              {[
                { eq: '2x − 3 = 11', steps: ['2x − 3 + 3 = 11 + 3', '2x = 14', '2x ÷ 2 = 14 ÷ 2', 'x = 7'], check: '2(7) − 3 = 14 − 3 = 11 ✓' },
                { eq: 'x/5 + 4 = 9', steps: ['x/5 + 4 − 4 = 9 − 4', 'x/5 = 5', 'x/5 × 5 = 5 × 5', 'x = 25'], check: '25/5 + 4 = 5 + 4 = 9 ✓' },
              ].map((ex, i) => (
                <div key={i} style={{ background: '#f8fafc', border: '1px solid #e5e7eb', borderRadius: 12, padding: 18 }}>
                  <div style={{ fontFamily: 'monospace', fontSize: '1.2rem', fontWeight: 700, color: '#7c3aed', textAlign: 'center', marginBottom: 14 }}>{ex.eq}</div>
                  {ex.steps.map((s, j) => <div key={j} style={{ fontFamily: 'monospace', fontSize: '0.88rem', color: j === ex.steps.length - 1 ? '#166534' : '#374151', fontWeight: j === ex.steps.length - 1 ? 800 : 500, marginBottom: 5, background: j === ex.steps.length - 1 ? '#dcfce7' : 'transparent', padding: j === ex.steps.length - 1 ? '4px 8px' : 0, borderRadius: 6 }}>{s}</div>)}
                  <div style={{ marginTop: 10, fontSize: '0.8rem', color: '#059669', fontWeight: 700 }}>Check: {ex.check}</div>
                </div>
              ))}
            </div>
          </div>

          </>} {/* end lesson 4 */}

          {activeLesson === 5 && <>

          {/* ══ SECTION: Multi-Step & Distributive Property ══ */}
          <div id="section-5" style={{ background: '#fff', borderRadius: 16, padding: 32, boxShadow: '0 2px 16px rgba(0,0,0,0.07)', border: '1px solid #e5e7eb' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 18 }}>
              <span style={{ background: '#f0fdf4', color: '#059669', borderRadius: 999, padding: '4px 14px', fontSize: '0.8rem', fontWeight: 700 }}>🔀 Multi-Step</span>
            </div>
            <h2 style={{ margin: '0 0 8px', fontSize: '1.7rem', fontWeight: 800, color: '#1e293b' }}>Multi-Step Equations & Combining Like Terms</h2>
            <p style={{ margin: '0 0 20px', color: '#64748b', fontSize: '0.95rem' }}>Many equations need simplification before you can isolate x. Two key tools: combining like terms and the distributive property.</p>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, marginBottom: 24 }}>
              <div style={{ background: '#f0fdf4', border: '1px solid #86efac', borderRadius: 12, padding: 20 }}>
                <div style={{ fontWeight: 800, color: '#166534', fontSize: '1rem', marginBottom: 12 }}>🧩 Combining Like Terms</div>
                <p style={{ color: '#374151', fontSize: '0.88rem', lineHeight: 1.7, margin: '0 0 12px' }}>
                  <strong>Like terms</strong> are terms with the same variable and the same exponent. You can add or subtract like terms to simplify before solving.
                </p>
                <div style={{ fontFamily: 'monospace', background: 'rgba(255,255,255,0.7)', borderRadius: 8, padding: 12, marginBottom: 10 }}>
                  <div style={{ fontWeight: 700, color: '#059669', marginBottom: 6 }}>Example: 3x + 5 + 2x − 1 = 19</div>
                  <div style={{ color: '#374151', marginBottom: 4, fontSize: '0.85rem' }}>→ Combine x terms: 3x + 2x = 5x</div>
                  <div style={{ color: '#374151', marginBottom: 4, fontSize: '0.85rem' }}>→ Combine constants: 5 − 1 = 4</div>
                  <div style={{ color: '#374151', marginBottom: 8, fontSize: '0.85rem' }}>→ Simplified: 5x + 4 = 19</div>
                  <div style={{ color: '#374151', marginBottom: 4, fontSize: '0.85rem' }}>→ 5x = 15</div>
                  <div style={{ color: '#166534', fontWeight: 800, fontSize: '0.9rem' }}>→ x = 3   ✓</div>
                </div>
                <div style={{ background: '#dcfce7', borderRadius: 8, padding: '8px 12px', fontSize: '0.8rem', color: '#166534' }}>
                  ✅ You can ONLY combine terms that have the same variable. 3x + 2x = 5x, but 3x + 2 cannot be combined.
                </div>
              </div>
              <div style={{ background: '#eff6ff', border: '1px solid #bfdbfe', borderRadius: 12, padding: 20 }}>
                <div style={{ fontWeight: 800, color: '#1d4ed8', fontSize: '1rem', marginBottom: 12 }}>📦 The Distributive Property</div>
                <p style={{ color: '#374151', fontSize: '0.88rem', lineHeight: 1.7, margin: '0 0 12px' }}>
                  When a number is outside parentheses, <strong>multiply it by every term inside</strong>. This is written as: <strong style={{ color: '#2563eb' }}>a(b + c) = ab + ac</strong>
                </p>
                <div style={{ fontFamily: 'monospace', background: 'rgba(255,255,255,0.7)', borderRadius: 8, padding: 12, marginBottom: 10 }}>
                  <div style={{ fontWeight: 700, color: '#2563eb', marginBottom: 6 }}>Example: 4(2x − 3) = 28</div>
                  <div style={{ color: '#374151', marginBottom: 4, fontSize: '0.85rem' }}>→ Distribute 4: 4×2x − 4×3</div>
                  <div style={{ color: '#374151', marginBottom: 4, fontSize: '0.85rem' }}>→ 8x − 12 = 28</div>
                  <div style={{ color: '#374151', marginBottom: 4, fontSize: '0.85rem' }}>→ 8x = 40</div>
                  <div style={{ color: '#166534', fontWeight: 800, fontSize: '0.9rem' }}>→ x = 5   ✓</div>
                </div>
                <div style={{ background: '#fee2e2', borderRadius: 8, padding: '8px 12px', fontSize: '0.8rem', color: '#991b1b' }}>
                  ⚠️ Common mistake: 4(2x − 3) ≠ 8x − 3. You must multiply by EVERY term: 4×2x AND 4×(−3).
                </div>
              </div>
            </div>

            <div style={{ background: '#fef9c3', border: '1px solid #fde047', borderRadius: 12, padding: 20 }}>
              <div style={{ fontWeight: 700, color: '#854d0e', marginBottom: 12, fontSize: '1rem' }}>📋 Multi-Step Strategy - Always Follow This Order</div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12 }}>
                {[{ n: '1', title: 'Distribute', desc: 'Eliminate parentheses using distributive property', color: '#2563eb' }, { n: '2', title: 'Combine', desc: 'Combine like terms on each side separately', color: '#7c3aed' }, { n: '3', title: 'Move Constants', desc: 'Add or subtract to get x terms on one side', color: '#059669' }, { n: '4', title: 'Divide/Multiply', desc: 'Divide or multiply to get x = (answer)', color: '#dc2626' }].map(s => (
                  <div key={s.n} style={{ background: 'rgba(255,255,255,0.8)', borderRadius: 10, padding: 14, textAlign: 'center' }}>
                    <div style={{ width: 32, height: 32, background: s.color, color: '#fff', borderRadius: '50%', fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 8px', fontSize: '1.1rem' }}>{s.n}</div>
                    <div style={{ fontWeight: 700, color: s.color, fontSize: '0.85rem', marginBottom: 4 }}>{s.title}</div>
                    <div style={{ fontSize: '0.75rem', color: '#64748b', lineHeight: 1.5 }}>{s.desc}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          </>} {/* end lesson 5 */}

          {activeLesson === 6 && <>

          {/* ══ SECTION: Variables on Both Sides ══ */}
          <div id="section-6" style={{ background: '#fff', borderRadius: 16, padding: 32, boxShadow: '0 2px 16px rgba(0,0,0,0.07)', border: '1px solid #e5e7eb' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 18 }}>
              <span style={{ background: '#fee2e2', color: '#dc2626', borderRadius: 999, padding: '4px 14px', fontSize: '0.8rem', fontWeight: 700 }}>⚡ Advanced</span>
            </div>
            <h2 style={{ margin: '0 0 8px', fontSize: '1.7rem', fontWeight: 800, color: '#1e293b' }}>Variables on Both Sides</h2>
            <p style={{ margin: '0 0 20px', color: '#64748b', fontSize: '0.95rem' }}>When x appears on both sides of the equation, your first goal is to collect all x terms on one side.</p>

            <p style={{ margin: '0 0 20px', color: '#374151', lineHeight: 1.8 }}>
              Equations like <strong style={{ color: '#dc2626' }}>5x + 3 = 2x + 12</strong> have the variable on both sides. The strategy: use inverse operations to move all variable terms to one side and all constants to the other side, then solve the resulting one-step equation.
            </p>

            <div style={{ background: '#fef2f2', border: '1px solid #fca5a5', borderRadius: 14, padding: 24, marginBottom: 20 }}>
              <div style={{ fontWeight: 700, color: '#dc2626', marginBottom: 16, fontSize: '1rem' }}>Worked Example: Solve 5x + 3 = 2x + 12</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {[
                  { step: 'Start', eq: '5x + 3 = 2x + 12', note: 'Variable appears on both sides.' },
                  { step: 'Subtract 2x from both sides', eq: '5x − 2x + 3 = 2x − 2x + 12', note: 'This eliminates x from the right side.' },
                  { step: 'Simplify', eq: '3x + 3 = 12', note: 'All x terms are now on the left.' },
                  { step: 'Subtract 3 from both sides', eq: '3x + 3 − 3 = 12 − 3', note: 'Eliminate the constant on the left.' },
                  { step: 'Simplify', eq: '3x = 9', note: '' },
                  { step: 'Divide both sides by 3', eq: 'x = 3   ✓', note: 'Check: 5(3)+3=18 and 2(3)+12=18 ✓' },
                ].map((s, i) => (
                  <div key={i} style={{ display: 'flex', gap: 14, alignItems: 'flex-start', background: i === 5 ? '#dcfce7' : 'rgba(255,255,255,0.6)', borderRadius: 8, padding: '10px 14px' }}>
                    <div style={{ fontWeight: 700, color: '#dc2626', fontSize: '0.78rem', minWidth: 120, paddingTop: 2 }}>{s.step}</div>
                    <div style={{ fontFamily: 'monospace', fontWeight: i === 5 ? 800 : 600, color: i === 5 ? '#166534' : '#1e293b', fontSize: '1rem' }}>{s.eq}</div>
                    {s.note && <div style={{ fontSize: '0.78rem', color: '#64748b', paddingTop: 2 }}>← {s.note}</div>}
                  </div>
                ))}
              </div>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
              <div style={{ background: '#f0fdf4', border: '1px solid #86efac', borderRadius: 10, padding: 14 }}>
                <div style={{ fontWeight: 700, color: '#166534', marginBottom: 6, fontSize: '0.88rem' }}>✅ What TO Do</div>
                <ul style={{ margin: 0, paddingLeft: 18, color: '#15803d', fontSize: '0.85rem', lineHeight: 1.8 }}>
                  <li>Subtract the smaller x-term from both sides</li>
                  <li>Keep x-terms on the side where the coefficient stays positive</li>
                  <li>Combine, then solve the simpler equation</li>
                </ul>
              </div>
              <div style={{ background: '#fef2f2', border: '1px solid #fca5a5', borderRadius: 10, padding: 14 }}>
                <div style={{ fontWeight: 700, color: '#991b1b', marginBottom: 6, fontSize: '0.88rem' }}>❌ Common Mistake</div>
                <p style={{ margin: 0, color: '#dc2626', fontSize: '0.85rem', lineHeight: 1.8 }}>
                  Forgetting to subtract the x-term from BOTH sides - or moving a constant when you meant to move a variable term. Always double-check which type of term you are moving.
                </p>
              </div>
            </div>
          </div>

          {/* ══ SECTION: Common Mistakes ══ */}
          <div style={{ background: '#fff', borderRadius: 16, padding: 32, boxShadow: '0 2px 16px rgba(0,0,0,0.07)', border: '1px solid #e5e7eb' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 18 }}>
              <span style={{ background: '#fef9c3', color: '#854d0e', borderRadius: 999, padding: '4px 14px', fontSize: '0.8rem', fontWeight: 700 }}>⚠️ Watch Out</span>
            </div>
            <h2 style={{ margin: '0 0 8px', fontSize: '1.7rem', fontWeight: 800, color: '#1e293b' }}>Top 5 Mistakes & How to Avoid Them</h2>
            <p style={{ margin: '0 0 24px', color: '#64748b', fontSize: '0.95rem' }}>These are the most common errors students make. Knowing them in advance helps you avoid them entirely.</p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              {[
                { n: 1, title: 'Doing the operation to only ONE side', wrong: '2x + 5 = 13  →  2x = 13  (subtracted 5 from left only)', right: '2x + 5 = 13  →  2x + 5 − 5 = 13 − 5  →  2x = 8', why: 'Equality is destroyed if you change only one side. ALWAYS do the same thing to both sides.' },
                { n: 2, title: 'Wrong inverse operation', wrong: '3x = 21  →  x = 21 − 3 = 18  (subtracted instead of divided)', right: '3x = 21  →  x = 21 ÷ 3 = 7  (divided, the correct inverse of multiplication)', why: 'Multiplication is undone by division - NOT subtraction. Match each operation to its true inverse.' },
                { n: 3, title: 'Incomplete distribution', wrong: '3(x + 4) = 21  →  3x + 4 = 21  (forgot to multiply 4 by 3)', right: '3(x + 4) = 21  →  3x + 12 = 21  →  3x = 9  →  x = 3', why: 'The number outside the parentheses multiplies EVERY term inside. No exceptions.' },
                { n: 4, title: 'Sign errors with negatives', wrong: '−2x = 10  →  x = 10 ÷ 2 = 5  (lost the negative sign)', right: '−2x = 10  →  x = 10 ÷ (−2) = −5  (divided by negative 2)', why: 'When dividing by a negative number, the sign of the result changes. Always include the sign in your division.' },
                { n: 5, title: 'Not verifying the answer', wrong: 'Stopping at x = (number) without checking', right: 'Always substitute your answer back into the original equation and verify both sides are equal.', why: 'Checking catches arithmetic mistakes before they cost you points on a test. It takes 10 seconds and can save you.' },
              ].map(item => (
                <div key={item.n} style={{ border: '1px solid #e5e7eb', borderRadius: 12, overflow: 'hidden' }}>
                  <div style={{ background: '#fef9c3', padding: '10px 18px', display: 'flex', alignItems: 'center', gap: 10 }}>
                    <div style={{ width: 28, height: 28, background: '#f59e0b', color: '#fff', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: '0.9rem', flexShrink: 0 }}>{item.n}</div>
                    <div style={{ fontWeight: 700, color: '#854d0e', fontSize: '0.95rem' }}>{item.title}</div>
                  </div>
                  <div style={{ padding: '14px 18px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                    <div style={{ background: '#fef2f2', border: '1px solid #fca5a5', borderRadius: 8, padding: 12 }}>
                      <div style={{ fontWeight: 700, color: '#dc2626', fontSize: '0.78rem', marginBottom: 6 }}>❌ WRONG</div>
                      <div style={{ fontFamily: 'monospace', fontSize: '0.82rem', color: '#991b1b' }}>{item.wrong}</div>
                    </div>
                    <div style={{ background: '#f0fdf4', border: '1px solid #86efac', borderRadius: 8, padding: 12 }}>
                      <div style={{ fontWeight: 700, color: '#166534', fontSize: '0.78rem', marginBottom: 6 }}>✅ CORRECT</div>
                      <div style={{ fontFamily: 'monospace', fontSize: '0.82rem', color: '#15803d' }}>{item.right}</div>
                    </div>
                  </div>
                  <div style={{ padding: '8px 18px 14px', color: '#64748b', fontSize: '0.83rem', lineHeight: 1.6 }}>
                    💡 <strong>Why:</strong> {item.why}
                  </div>
                </div>
              ))}
            </div>
          </div>

          </>} {/* end lesson 6 */}

          {activeLesson === 7 && <>

          {/* ══ SECTION: Distributive Property (Deep Dive) ══ */}
          <div id="section-7" style={{ background: '#fff', borderRadius: 16, padding: 32, boxShadow: '0 2px 16px rgba(0,0,0,0.07)', border: '1px solid #e5e7eb' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 18 }}>
              <span style={{ background: '#eff6ff', color: '#2563eb', borderRadius: 999, padding: '4px 14px', fontSize: '0.8rem', fontWeight: 700 }}>📦 Distributive Property</span>
            </div>
            <h2 style={{ margin: '0 0 8px', fontSize: '1.7rem', fontWeight: 800, color: '#1e293b' }}>The Distributive Property - Unlocking Parentheses</h2>
            <p style={{ margin: '0 0 20px', color: '#64748b', fontSize: '0.95rem' }}>Parentheses in an equation are like a locked box. The distributive property is the key that opens them so you can solve.</p>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24, marginBottom: 28 }}>
              <div>
                <p style={{ margin: '0 0 14px', color: '#374151', lineHeight: 1.8, fontSize: '0.97rem' }}>
                  The <strong style={{ color: '#2563eb' }}>distributive property</strong> states that when a number is multiplied by a group of terms inside parentheses, that number must be multiplied by <em>every single term</em> inside:
                </p>
                <div style={{ background: '#eff6ff', border: '1px solid #bfdbfe', borderRadius: 12, padding: '16px 20px', marginBottom: 16, textAlign: 'center' }}>
                  <div style={{ fontFamily: 'monospace', fontSize: '1.6rem', fontWeight: 800, color: '#1d4ed8', marginBottom: 8 }}>a(b + c) = ab + ac</div>
                  <div style={{ fontFamily: 'monospace', fontSize: '1.6rem', fontWeight: 800, color: '#7c3aed' }}>a(b − c) = ab − ac</div>
                </div>
                <p style={{ margin: '0 0 14px', color: '#374151', lineHeight: 1.8, fontSize: '0.9rem' }}>
                  Think of it as <strong>distributing</strong> the outside number to every term inside, like sharing equally. The multiplication "reaches in" through the parentheses and touches every term.
                </p>
                <div style={{ background: '#fef2f2', border: '1px solid #fca5a5', borderRadius: 10, padding: '12px 14px' }}>
                  <div style={{ fontWeight: 700, color: '#dc2626', fontSize: '0.82rem', marginBottom: 6 }}>⚠️ The #1 Distributive Property Mistake</div>
                  <div style={{ fontFamily: 'monospace', fontSize: '0.9rem', color: '#991b1b', marginBottom: 4 }}>❌ Wrong: 3(x + 5) = 3x + 5</div>
                  <div style={{ fontFamily: 'monospace', fontSize: '0.9rem', color: '#166534' }}>✅ Right: 3(x + 5) = 3x + 15</div>
                  <div style={{ fontSize: '0.8rem', color: '#64748b', marginTop: 8 }}>You must multiply the 3 by BOTH x AND 5 - not just x!</div>
                </div>
              </div>
              <div>
                <div style={{ background: '#f0fdf4', border: '1px solid #86efac', borderRadius: 12, padding: 20, marginBottom: 16 }}>
                  <div style={{ fontWeight: 800, color: '#166534', marginBottom: 14, fontSize: '0.95rem' }}>Step-by-Step: Solve 4(x + 3) = 28</div>
                  {[
                    { step: 'Step 1: Distribute 4 to both terms inside', eq: '4·x + 4·3 = 28', detail: '4 multiplies x → 4x, and 4 multiplies 3 → 12' },
                    { step: 'Step 2: Simplify', eq: '4x + 12 = 28', detail: '' },
                    { step: 'Step 3: Subtract 12 from both sides', eq: '4x = 16', detail: 'Undo the +12' },
                    { step: 'Step 4: Divide both sides by 4', eq: 'x = 4   ✓', detail: 'Check: 4(4+3)=4(7)=28 ✓' },
                  ].map((s, i) => (
                    <div key={i} style={{ marginBottom: 10, background: i === 3 ? '#dcfce7' : 'rgba(255,255,255,0.6)', borderRadius: 8, padding: '8px 12px' }}>
                      <div style={{ fontSize: '0.75rem', fontWeight: 700, color: '#059669', marginBottom: 2 }}>{s.step}</div>
                      <div style={{ fontFamily: 'monospace', fontWeight: i === 3 ? 800 : 600, color: i === 3 ? '#166534' : '#1e293b', fontSize: '1rem' }}>{s.eq}</div>
                      {s.detail && <div style={{ fontSize: '0.76rem', color: '#64748b', marginTop: 2 }}>↳ {s.detail}</div>}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div style={{ background: '#fef9c3', border: '1px solid #fde047', borderRadius: 12, padding: 20, marginBottom: 20 }}>
              <div style={{ fontWeight: 700, color: '#854d0e', marginBottom: 12, fontSize: '0.95rem' }}>🧩 Three Types You'll See</div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16 }}>
                {[
                  { type: 'Positive multiplier', ex: '2(x + 6) = 2x + 12', note: 'All signs stay the same - multiply normally' },
                  { type: 'Negative multiplier', ex: '−3(x − 4) = −3x + 12', note: 'Negative × negative = positive! Watch signs carefully.' },
                  { type: 'Variable on both sides', ex: '5(x − 2) = 3x + 4', note: 'Distribute first, then move variable terms to one side' },
                ].map(t => (
                  <div key={t.type} style={{ background: 'rgba(255,255,255,0.8)', borderRadius: 10, padding: 14 }}>
                    <div style={{ fontWeight: 700, color: '#854d0e', fontSize: '0.82rem', marginBottom: 6 }}>{t.type}</div>
                    <div style={{ fontFamily: 'monospace', fontSize: '0.88rem', color: '#1e293b', fontWeight: 700, marginBottom: 6 }}>{t.ex}</div>
                    <div style={{ fontSize: '0.76rem', color: '#64748b', lineHeight: 1.5 }}>{t.note}</div>
                  </div>
                ))}
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
              {[
                { label: 'Harder example with negatives', eq: '−2(3x − 5) = 14', steps: ['Distribute: −6x + 10 = 14', 'Subtract 10: −6x = 4', 'Divide by −6: x = −2/3'], check: '−2(3(−2/3)−5)=−2(−2−5)=−2(−7)=14 ✓' },
                { label: 'Both sides with distribution', eq: '3(x + 2) = 2(x + 5)', steps: ['Distribute left: 3x + 6 = 2x + 10', 'Subtract 2x: x + 6 = 10', 'Subtract 6: x = 4'], check: '3(4+2)=3(6)=18 and 2(4+5)=2(9)=18 ✓' },
              ].map((ex, i) => (
                <div key={i} style={{ background: '#f8fafc', border: '1px solid #e5e7eb', borderRadius: 12, padding: 18 }}>
                  <div style={{ fontWeight: 700, color: '#64748b', fontSize: '0.8rem', marginBottom: 6 }}>{ex.label}</div>
                  <div style={{ fontFamily: 'monospace', fontSize: '1.15rem', fontWeight: 700, color: '#2563eb', textAlign: 'center', marginBottom: 12 }}>{ex.eq}</div>
                  {ex.steps.map((s, j) => <div key={j} style={{ fontFamily: 'monospace', fontSize: '0.86rem', color: j === ex.steps.length - 1 ? '#166534' : '#374151', fontWeight: j === ex.steps.length - 1 ? 800 : 500, marginBottom: 5, background: j === ex.steps.length - 1 ? '#dcfce7' : 'transparent', padding: j === ex.steps.length - 1 ? '4px 8px' : 0, borderRadius: 6 }}>{s}</div>)}
                  <div style={{ marginTop: 8, fontSize: '0.78rem', color: '#059669', fontWeight: 700 }}>Check: {ex.check}</div>
                </div>
              ))}
            </div>
          </div>

          </>} {/* end lesson 7 */}

          {activeLesson === 8 && <>

          {/* ══ SECTION: Fractions in Equations ══ */}
          <div id="section-8" style={{ background: '#fff', borderRadius: 16, padding: 32, boxShadow: '0 2px 16px rgba(0,0,0,0.07)', border: '1px solid #e5e7eb' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 18 }}>
              <span style={{ background: '#faf5ff', color: '#7c3aed', borderRadius: 999, padding: '4px 14px', fontSize: '0.8rem', fontWeight: 700 }}>½ Fractions in Equations</span>
            </div>
            <h2 style={{ margin: '0 0 8px', fontSize: '1.7rem', fontWeight: 800, color: '#1e293b' }}>Fractions in Equations - Don't Fear Them</h2>
            <p style={{ margin: '0 0 20px', color: '#64748b', fontSize: '0.95rem' }}>Fractions look intimidating, but there's a powerful trick: multiply both sides by the denominator to eliminate them entirely.</p>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24, marginBottom: 28 }}>
              <div>
                <p style={{ margin: '0 0 14px', color: '#374151', lineHeight: 1.8, fontSize: '0.97rem' }}>
                  When a fraction contains the variable (like x/3 or x/5), you can <strong style={{ color: '#7c3aed' }}>multiply both sides by the denominator</strong> to cancel it out. This is called <em>clearing the fraction</em> - and it's the fastest way to deal with fractions.
                </p>
                <div style={{ background: '#faf5ff', border: '1px solid #ddd6fe', borderRadius: 12, padding: 20, marginBottom: 16 }}>
                  <div style={{ fontWeight: 800, color: '#7c3aed', marginBottom: 12 }}>The LCD Method (Least Common Denominator)</div>
                  <p style={{ color: '#374151', fontSize: '0.88rem', lineHeight: 1.7, margin: '0 0 10px' }}>
                    When multiple fractions are present, multiply every term on both sides by the <strong>LCD</strong> (the smallest number divisible by all the denominators). This clears all fractions in one step.
                  </p>
                  <div style={{ fontFamily: 'monospace', fontSize: '0.9rem', color: '#6d28d9', background: 'rgba(255,255,255,0.7)', borderRadius: 8, padding: 10 }}>
                    x/2 + x/3 = 5<br />
                    LCD = 6<br />
                    6(x/2) + 6(x/3) = 6(5)<br />
                    3x + 2x = 30<br />
                    5x = 30 → x = 6 ✓
                  </div>
                </div>
                <div style={{ background: '#d1fae5', border: '1px solid #6ee7b7', borderRadius: 10, padding: '12px 14px' }}>
                  <div style={{ fontWeight: 700, color: '#065f46', fontSize: '0.85rem', marginBottom: 4 }}>💡 Pro Tip: Cross-Multiplication</div>
                  <p style={{ margin: 0, color: '#047857', fontSize: '0.85rem', lineHeight: 1.6 }}>
                    When you have one fraction = one fraction (a/b = c/d), you can cross-multiply: a×d = b×c. This instantly clears both fractions.
                  </p>
                </div>
              </div>
              <div>
                <div style={{ background: '#f8fafc', border: '1px solid #e5e7eb', borderRadius: 12, padding: 20, marginBottom: 16 }}>
                  <div style={{ fontWeight: 800, color: '#7c3aed', marginBottom: 12, fontSize: '0.95rem' }}>Worked Example 1: Simple Fraction</div>
                  <div style={{ fontFamily: 'monospace', fontSize: '1.15rem', fontWeight: 700, color: '#7c3aed', textAlign: 'center', marginBottom: 14 }}>x/4 + 2 = 7</div>
                  {[
                    { step: 'Subtract 2 from both sides', eq: 'x/4 = 5', note: 'Isolate the fraction first' },
                    { step: 'Multiply both sides by 4', eq: '4 · (x/4) = 5 · 4', note: '4 cancels the denominator 4' },
                    { step: 'Simplify', eq: 'x = 20   ✓', note: 'Check: 20/4 + 2 = 5 + 2 = 7 ✓' },
                  ].map((s, i) => (
                    <div key={i} style={{ marginBottom: 8, background: i === 2 ? '#dcfce7' : 'rgba(255,255,255,0.6)', borderRadius: 8, padding: '8px 10px' }}>
                      <div style={{ fontSize: '0.73rem', fontWeight: 700, color: '#7c3aed', marginBottom: 2 }}>{s.step}</div>
                      <div style={{ fontFamily: 'monospace', fontWeight: i === 2 ? 800 : 600, color: i === 2 ? '#166534' : '#1e293b' }}>{s.eq}</div>
                      {s.note && <div style={{ fontSize: '0.74rem', color: '#64748b', marginTop: 2 }}>↳ {s.note}</div>}
                    </div>
                  ))}
                </div>
                <div style={{ background: '#f8fafc', border: '1px solid #e5e7eb', borderRadius: 12, padding: 20 }}>
                  <div style={{ fontWeight: 800, color: '#7c3aed', marginBottom: 12, fontSize: '0.95rem' }}>Worked Example 2: Mixed Fractions</div>
                  <div style={{ fontFamily: 'monospace', fontSize: '1.15rem', fontWeight: 700, color: '#7c3aed', textAlign: 'center', marginBottom: 14 }}>x/3 − 1 = x/6 + 2</div>
                  {[
                    { step: 'Multiply ALL terms by LCD = 6', eq: '2x − 6 = x + 12', note: '6·(x/3)=2x, 6·1=6, 6·(x/6)=x, 6·2=12' },
                    { step: 'Subtract x from both sides', eq: 'x − 6 = 12', note: '' },
                    { step: 'Add 6 to both sides', eq: 'x = 18   ✓', note: 'Check: 18/3−1=5 and 18/6+2=5 ✓' },
                  ].map((s, i) => (
                    <div key={i} style={{ marginBottom: 8, background: i === 2 ? '#dcfce7' : 'rgba(255,255,255,0.6)', borderRadius: 8, padding: '8px 10px' }}>
                      <div style={{ fontSize: '0.73rem', fontWeight: 700, color: '#7c3aed', marginBottom: 2 }}>{s.step}</div>
                      <div style={{ fontFamily: 'monospace', fontWeight: i === 2 ? 800 : 600, color: i === 2 ? '#166534' : '#1e293b' }}>{s.eq}</div>
                      {s.note && <div style={{ fontSize: '0.74rem', color: '#64748b', marginTop: 2 }}>↳ {s.note}</div>}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div style={{ background: '#fef9c3', border: '1px solid #fde047', borderRadius: 12, padding: 20 }}>
              <div style={{ fontWeight: 700, color: '#854d0e', marginBottom: 12 }}>📋 Fraction Strategy - Step by Step</div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12 }}>
                {[
                  { n: '1', title: 'Find the LCD', desc: 'Find the smallest number divisible by all denominators in the equation', color: '#7c3aed' },
                  { n: '2', title: 'Multiply Everything', desc: 'Multiply every single term on both sides by the LCD', color: '#2563eb' },
                  { n: '3', title: 'Simplify', desc: 'Cancel fractions - you should now have a whole-number equation', color: '#059669' },
                  { n: '4', title: 'Solve & Check', desc: 'Solve normally with inverse operations, then verify your answer', color: '#dc2626' },
                ].map(s => (
                  <div key={s.n} style={{ background: 'rgba(255,255,255,0.8)', borderRadius: 10, padding: 14, textAlign: 'center' }}>
                    <div style={{ width: 32, height: 32, background: s.color, color: '#fff', borderRadius: '50%', fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 8px', fontSize: '1.1rem' }}>{s.n}</div>
                    <div style={{ fontWeight: 700, color: s.color, fontSize: '0.85rem', marginBottom: 4 }}>{s.title}</div>
                    <div style={{ fontSize: '0.75rem', color: '#64748b', lineHeight: 1.5 }}>{s.desc}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          </>} {/* end lesson 8 */}

          {activeLesson === 9 && <>

          {/* ══ SECTION: Decimals in Equations ══ */}
          <div id="section-9" style={{ background: '#fff', borderRadius: 16, padding: 32, boxShadow: '0 2px 16px rgba(0,0,0,0.07)', border: '1px solid #e5e7eb' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 18 }}>
              <span style={{ background: '#ecfdf5', color: '#065f46', borderRadius: 999, padding: '4px 14px', fontSize: '0.8rem', fontWeight: 700 }}>0.5 Decimals in Equations</span>
            </div>
            <h2 style={{ margin: '0 0 8px', fontSize: '1.7rem', fontWeight: 800, color: '#1e293b' }}>Decimals in Equations - The Eliminate-and-Solve Trick</h2>
            <p style={{ margin: '0 0 20px', color: '#64748b', fontSize: '0.95rem' }}>Just like fractions, decimals can be eliminated entirely by multiplying both sides by a power of 10 - turning the equation into clean whole numbers.</p>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24, marginBottom: 24 }}>
              <div>
                <p style={{ margin: '0 0 14px', color: '#374151', lineHeight: 1.8, fontSize: '0.97rem' }}>
                  <strong style={{ color: '#059669' }}>Decimal equations</strong> are linear equations where coefficients or constants are decimal numbers (0.5x, 1.2x + 3.6 = 9, etc.). The core solving method is identical - but decimals introduce precision challenges when doing mental arithmetic.
                </p>
                <div style={{ background: '#ecfdf5', border: '1px solid #6ee7b7', borderRadius: 12, padding: 18, marginBottom: 16 }}>
                  <div style={{ fontWeight: 800, color: '#065f46', marginBottom: 10, fontSize: '0.95rem' }}>🔑 The Power-of-10 Trick</div>
                  <p style={{ color: '#374151', fontSize: '0.88rem', lineHeight: 1.7, margin: '0 0 10px' }}>
                    Count the most decimal places in any number in the equation. Multiply all terms by 10 raised to that count:
                  </p>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                    {[
                      { places: '1 decimal place (0.5)', mult: '× 10' },
                      { places: '2 decimal places (0.25)', mult: '× 100' },
                      { places: '3 decimal places (0.125)', mult: '× 1000' },
                    ].map(r => (
                      <div key={r.places} style={{ display: 'flex', justifyContent: 'space-between', background: 'rgba(255,255,255,0.7)', borderRadius: 8, padding: '6px 10px', fontFamily: 'monospace', fontSize: '0.85rem' }}>
                        <span style={{ color: '#374151' }}>{r.places}</span>
                        <span style={{ fontWeight: 700, color: '#059669' }}>{r.mult}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div style={{ background: '#fef2f2', border: '1px solid #fca5a5', borderRadius: 10, padding: '12px 14px' }}>
                  <div style={{ fontWeight: 700, color: '#dc2626', fontSize: '0.85rem', marginBottom: 4 }}>⚠️ Precision Warning</div>
                  <p style={{ margin: 0, color: '#991b1b', fontSize: '0.85rem', lineHeight: 1.6 }}>
                    You CAN solve decimal equations without clearing them - just be extremely careful with arithmetic. One misplaced decimal point gives you a completely wrong answer. Clearing decimals first is the safer approach.
                  </p>
                </div>
              </div>
              <div>
                <div style={{ background: '#f8fafc', border: '1px solid #e5e7eb', borderRadius: 12, padding: 20, marginBottom: 16 }}>
                  <div style={{ fontWeight: 800, color: '#059669', marginBottom: 12 }}>Worked Example 1: One Decimal Place</div>
                  <div style={{ fontFamily: 'monospace', fontSize: '1.15rem', fontWeight: 700, color: '#059669', textAlign: 'center', marginBottom: 14 }}>0.5x + 1.5 = 4</div>
                  {[
                    { step: 'Multiply all terms by 10', eq: '5x + 15 = 40', note: '0.5×10=5, 1.5×10=15, 4×10=40' },
                    { step: 'Subtract 15 from both sides', eq: '5x = 25', note: '' },
                    { step: 'Divide both sides by 5', eq: 'x = 5   ✓', note: 'Check: 0.5(5)+1.5=2.5+1.5=4 ✓' },
                  ].map((s, i) => (
                    <div key={i} style={{ marginBottom: 8, background: i === 2 ? '#dcfce7' : 'rgba(255,255,255,0.6)', borderRadius: 8, padding: '8px 10px' }}>
                      <div style={{ fontSize: '0.73rem', fontWeight: 700, color: '#059669', marginBottom: 2 }}>{s.step}</div>
                      <div style={{ fontFamily: 'monospace', fontWeight: i === 2 ? 800 : 600, color: i === 2 ? '#166534' : '#1e293b' }}>{s.eq}</div>
                      {s.note && <div style={{ fontSize: '0.74rem', color: '#64748b', marginTop: 2 }}>↳ {s.note}</div>}
                    </div>
                  ))}
                </div>
                <div style={{ background: '#f8fafc', border: '1px solid #e5e7eb', borderRadius: 12, padding: 20 }}>
                  <div style={{ fontWeight: 800, color: '#059669', marginBottom: 12 }}>Worked Example 2: Two Decimal Places</div>
                  <div style={{ fontFamily: 'monospace', fontSize: '1.15rem', fontWeight: 700, color: '#059669', textAlign: 'center', marginBottom: 14 }}>0.3x − 0.12 = 0.18</div>
                  {[
                    { step: 'Multiply all terms by 100', eq: '30x − 12 = 18', note: '0.3×100=30, 0.12×100=12, 0.18×100=18' },
                    { step: 'Add 12 to both sides', eq: '30x = 30', note: '' },
                    { step: 'Divide both sides by 30', eq: 'x = 1   ✓', note: 'Check: 0.3(1)−0.12=0.3−0.12=0.18 ✓' },
                  ].map((s, i) => (
                    <div key={i} style={{ marginBottom: 8, background: i === 2 ? '#dcfce7' : 'rgba(255,255,255,0.6)', borderRadius: 8, padding: '8px 10px' }}>
                      <div style={{ fontSize: '0.73rem', fontWeight: 700, color: '#059669', marginBottom: 2 }}>{s.step}</div>
                      <div style={{ fontFamily: 'monospace', fontWeight: i === 2 ? 800 : 600, color: i === 2 ? '#166534' : '#1e293b' }}>{s.eq}</div>
                      {s.note && <div style={{ fontSize: '0.74rem', color: '#64748b', marginTop: 2 }}>↳ {s.note}</div>}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div style={{ background: '#ecfdf5', border: '1px solid #6ee7b7', borderRadius: 12, padding: 18 }}>
              <div style={{ fontWeight: 700, color: '#065f46', marginBottom: 10 }}>✅ Direct Solving (Without Clearing Decimals)</div>
              <p style={{ margin: '0 0 10px', color: '#374151', fontSize: '0.9rem', lineHeight: 1.7 }}>
                You can also solve decimal equations using inverse operations directly - just treat decimals like normal numbers:
              </p>
              <div style={{ fontFamily: 'monospace', background: 'rgba(255,255,255,0.7)', borderRadius: 8, padding: 12, fontSize: '0.88rem', color: '#374151' }}>
                1.2x + 3.6 = 9.6<br />
                → Subtract 3.6: 1.2x = 6<br />
                → Divide by 1.2: x = 6 ÷ 1.2 = 5   ✓
              </div>
            </div>
          </div>

          </>} {/* end lesson 9 */}

          {activeLesson === 10 && <>

          {/* ══ SECTION: Word Problems ══ */}
          <div id="section-10" style={{ background: '#fff', borderRadius: 16, padding: 32, boxShadow: '0 2px 16px rgba(0,0,0,0.07)', border: '1px solid #e5e7eb' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 18 }}>
              <span style={{ background: '#fff7ed', color: '#c2410c', borderRadius: 999, padding: '4px 14px', fontSize: '0.8rem', fontWeight: 700 }}>📝 Word Problems</span>
            </div>
            <h2 style={{ margin: '0 0 8px', fontSize: '1.7rem', fontWeight: 800, color: '#1e293b' }}>Word Problems - Translating English to Algebra</h2>
            <p style={{ margin: '0 0 20px', color: '#64748b', fontSize: '0.95rem' }}>Word problems aren't harder math - they're just equations hiding inside English sentences. The skill is learning to translate the words into math symbols.</p>

            <div style={{ background: '#fff7ed', border: '1px solid #fed7aa', borderRadius: 14, padding: 24, marginBottom: 24 }}>
              <div style={{ fontWeight: 700, color: '#c2410c', marginBottom: 14, fontSize: '1rem' }}>📖 The Translation Dictionary</div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                {[
                  { words: '"is", "equals", "gives", "results in", "is the same as"', symbol: '=', color: '#dc2626' },
                  { words: '"plus", "added to", "increased by", "more than", "sum of"', symbol: '+', color: '#2563eb' },
                  { words: '"minus", "less than", "decreased by", "subtracted from", "difference"', symbol: '−', color: '#7c3aed' },
                  { words: '"times", "multiplied by", "product of", "twice" (×2), "triple" (×3)', symbol: '×', color: '#059669' },
                  { words: '"divided by", "quotient of", "split equally", "per", "ratio"', symbol: '÷', color: '#d97706' },
                  { words: '"a number", "some number", "an unknown quantity", "it", "the value"', symbol: 'x (variable)', color: '#6d28d9' },
                ].map(r => (
                  <div key={r.symbol} style={{ display: 'flex', gap: 12, alignItems: 'flex-start', background: 'rgba(255,255,255,0.7)', borderRadius: 8, padding: '10px 12px' }}>
                    <div style={{ fontFamily: 'monospace', fontWeight: 900, fontSize: '1.3rem', color: r.color, minWidth: 48, textAlign: 'center', flexShrink: 0 }}>{r.symbol}</div>
                    <div style={{ fontSize: '0.82rem', color: '#64748b', lineHeight: 1.5 }}>{r.words}</div>
                  </div>
                ))}
              </div>
            </div>

            <div style={{ fontWeight: 700, color: '#0f172a', fontSize: '1rem', marginBottom: 16 }}>🔎 Fully Worked Word Problem Examples</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 20, marginBottom: 24 }}>
              {[
                {
                  problem: 'Five more than three times a number is twenty-six. Find the number.',
                  color: '#2563eb', bg: '#eff6ff', border: '#bfdbfe',
                  translate: ['Three times a number → 3x', 'Five more than → + 5', 'Is twenty-six → = 26'],
                  equation: '3x + 5 = 26',
                  steps: ['3x + 5 − 5 = 26 − 5', '3x = 21', 'x = 7'],
                  verify: '3(7) + 5 = 21 + 5 = 26 ✓',
                  answer: 'The number is 7.',
                },
                {
                  problem: 'Two friends share a bill. One friend pays $8 more than the other. The total bill is $54. How much does each pay?',
                  color: '#059669', bg: '#f0fdf4', border: '#86efac',
                  translate: ['Let x = amount one friend pays', 'Other friend pays x + 8', 'Total = 54'],
                  equation: 'x + (x + 8) = 54',
                  steps: ['2x + 8 = 54', '2x = 46', 'x = 23'],
                  verify: '23 + (23+8) = 23 + 31 = 54 ✓',
                  answer: 'One friend pays $23, the other pays $31.',
                },
                {
                  problem: 'A rectangle has a perimeter of 40 cm. Its length is 4 cm more than its width. Find the dimensions.',
                  color: '#7c3aed', bg: '#faf5ff', border: '#ddd6fe',
                  translate: ['Let w = width', 'Length = w + 4', 'Perimeter = 2(length) + 2(width) = 40'],
                  equation: '2(w + 4) + 2w = 40',
                  steps: ['2w + 8 + 2w = 40', '4w + 8 = 40', '4w = 32', 'w = 8'],
                  verify: '2(12) + 2(8) = 24 + 16 = 40 ✓',
                  answer: 'Width = 8 cm, Length = 12 cm.',
                },
              ].map((ex, i) => (
                <div key={i} style={{ border: `1px solid ${ex.border}`, borderRadius: 14, overflow: 'hidden' }}>
                  <div style={{ background: ex.bg, padding: '12px 20px', borderBottom: `1px solid ${ex.border}` }}>
                    <div style={{ fontWeight: 700, color: ex.color, fontSize: '0.82rem', marginBottom: 4 }}>Word Problem {i + 1}</div>
                    <div style={{ color: '#1e293b', fontSize: '0.95rem', fontStyle: 'italic', lineHeight: 1.6 }}>"{ex.problem}"</div>
                  </div>
                  <div style={{ padding: '16px 20px', display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 16 }}>
                    <div>
                      <div style={{ fontWeight: 700, color: '#64748b', fontSize: '0.75rem', marginBottom: 8 }}>STEP 1: TRANSLATE</div>
                      {ex.translate.map((t, j) => <div key={j} style={{ fontSize: '0.82rem', color: '#374151', marginBottom: 4, lineHeight: 1.5 }}>• {t}</div>)}
                    </div>
                    <div>
                      <div style={{ fontWeight: 700, color: '#64748b', fontSize: '0.75rem', marginBottom: 8 }}>STEP 2: EQUATION & SOLVE</div>
                      <div style={{ fontFamily: 'monospace', fontWeight: 700, color: ex.color, fontSize: '0.95rem', marginBottom: 8 }}>{ex.equation}</div>
                      {ex.steps.map((s, j) => <div key={j} style={{ fontFamily: 'monospace', fontSize: '0.82rem', color: j === ex.steps.length - 1 ? '#166534' : '#374151', fontWeight: j === ex.steps.length - 1 ? 800 : 500, marginBottom: 4 }}>{s}</div>)}
                    </div>
                    <div>
                      <div style={{ fontWeight: 700, color: '#64748b', fontSize: '0.75rem', marginBottom: 8 }}>STEP 3: ANSWER & CHECK</div>
                      <div style={{ fontWeight: 700, color: ex.color, fontSize: '0.88rem', marginBottom: 8 }}>{ex.answer}</div>
                      <div style={{ background: '#dcfce7', borderRadius: 8, padding: '6px 10px', fontSize: '0.8rem', color: '#166534', fontFamily: 'monospace' }}>{ex.verify}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div style={{ background: '#fef9c3', border: '1px solid #fde047', borderRadius: 12, padding: 20 }}>
              <div style={{ fontWeight: 700, color: '#854d0e', marginBottom: 12, fontSize: '0.95rem' }}>🧭 The 4-Step Word Problem Process</div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12 }}>
                {[
                  { n: '1', title: 'Read Carefully', desc: 'Read the problem twice. Identify what quantity is unknown - that becomes your variable x', color: '#2563eb' },
                  { n: '2', title: 'Translate', desc: 'Convert key words and relationships into math symbols using the translation dictionary', color: '#7c3aed' },
                  { n: '3', title: 'Solve the Equation', desc: 'Use all your equation-solving skills (inverse operations, distributive property, etc.)', color: '#059669' },
                  { n: '4', title: 'Answer the Question', desc: 'Substitute back to verify, then write a complete answer in the context of the problem', color: '#dc2626' },
                ].map(s => (
                  <div key={s.n} style={{ background: 'rgba(255,255,255,0.8)', borderRadius: 10, padding: 14, textAlign: 'center' }}>
                    <div style={{ width: 32, height: 32, background: s.color, color: '#fff', borderRadius: '50%', fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 8px', fontSize: '1.1rem' }}>{s.n}</div>
                    <div style={{ fontWeight: 700, color: s.color, fontSize: '0.85rem', marginBottom: 4 }}>{s.title}</div>
                    <div style={{ fontSize: '0.75rem', color: '#64748b', lineHeight: 1.5 }}>{s.desc}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          </>} {/* end lesson 10 */}

          {activeLesson <= 10 && <>

          {/* ══════════════════════════════════════════════════════════
              SECTION 2 - INTERACTIVE EQUATION SOLVER
          ══════════════════════════════════════════════════════════ */}
          <div style={{
            background: '#fff', borderRadius: 16, padding: 32,
            boxShadow: '0 2px 16px rgba(0,0,0,0.07)', border: '1px solid #e5e7eb',
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 18 }}>
              <span style={{ background: '#fef9c3', color: '#ca8a04', borderRadius: 999, padding: '4px 14px', fontSize: '0.8rem', fontWeight: 700 }}>
                ⚡ Interactive
              </span>
            </div>
            <h2 style={{ margin: '0 0 20px', fontSize: '1.6rem', fontWeight: 800, color: '#1e293b' }}>
              Step-by-Step Equation Solver
            </h2>

            {/* Tab row */}
            <div style={{ display: 'flex', gap: 8, marginBottom: 24, flexWrap: 'wrap' }}>
              {currentExamples.map((ex, i) => (
                <button
                  key={i}
                  className="tab-btn"
                  onClick={() => handleExampleTabChange(i)}
                  style={{
                    padding: '8px 18px', borderRadius: 999,
                    border: 'none', cursor: 'pointer',
                    fontFamily: 'Plus Jakarta Sans, sans-serif', fontSize: '0.85rem', fontWeight: 700,
                    background: activeExample === i ? ex.color : 'transparent',
                    color: activeExample === i ? '#fff' : '#64748b',
                    transition: 'all 0.2s',
                    outline: activeExample === i ? 'none' : '1px solid #e5e7eb',
                  }}
                >
                  {exampleComplete[i] ? '✓ ' : ''}{ex.title}
                </button>
              ))}
            </div>

            {/* Current example */}
            <div style={{
              border: `2px solid ${currentExample.color}20`,
              borderRadius: 14, padding: 24,
              background: `${currentExample.color}08`,
            }}>
              {/* Color chip header */}
              <div style={{
                display: 'inline-block', background: currentExample.color,
                color: '#fff', borderRadius: 999, padding: '4px 14px',
                fontSize: '0.78rem', fontWeight: 700, marginBottom: 16,
              }}>{currentExample.title}</div>

              {/* Big equation */}
              <div style={{
                textAlign: 'center', marginBottom: 24,
                fontFamily: 'monospace', fontSize: '2.2rem', fontWeight: 700,
                color: currentExample.color,
                letterSpacing: '-0.01em',
              }}>{currentExample.equation}</div>

              {/* Steps */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 20 }}>
                {currentExample.steps.slice(0, equationStep + 1).map((step, si) => {
                  const isLatest = si === equationStep;
                  return (
                    <div
                      key={si}
                      style={{
                        borderLeft: `4px solid ${isLatest ? currentExample.color : '#e2e8f0'}`,
                        paddingLeft: 16, paddingTop: 12, paddingBottom: 12, paddingRight: 16,
                        background: isLatest ? `${currentExample.color}12` : '#f8fafc',
                        borderRadius: '0 10px 10px 0',
                        animation: isLatest ? 'stepReveal 0.4s ease both' : 'none',
                        transition: 'all 0.3s',
                      }}
                    >
                      <div style={{
                        fontFamily: 'monospace', fontSize: '1.35rem', fontWeight: 700,
                        color: isLatest ? currentExample.color : '#475569',
                        marginBottom: 4,
                      }}>{step.eq}</div>
                      <div style={{ fontSize: '0.82rem', fontWeight: 700, color: isLatest ? currentExample.color : '#94a3b8', marginBottom: 2 }}>
                        {step.action}
                      </div>
                      <div style={{ fontSize: '0.8rem', color: '#64748b' }}>{step.note}</div>
                    </div>
                  );
                })}
              </div>

              {/* Buttons */}
              <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', alignItems: 'center' }}>
                {equationStep < currentExample.steps.length - 1 ? (
                  <button
                    className="step-next-btn"
                    onClick={advanceStep}
                    style={{
                      background: currentExample.color, color: '#fff',
                      border: 'none', borderRadius: 10, padding: '10px 22px',
                      fontFamily: 'Plus Jakarta Sans, sans-serif', fontSize: '0.9rem', fontWeight: 700,
                      cursor: 'pointer', transition: 'background 0.2s',
                    }}
                  >Next Step →</button>
                ) : (
                  <div style={{
                    background: '#dcfce7', border: '1px solid #86efac',
                    borderRadius: 10, padding: '10px 20px',
                    fontSize: '0.9rem', fontWeight: 700, color: '#15803d',
                    animation: 'scaleIn 0.3s ease both',
                  }}>
                    {exampleComplete[activeExample] ? '✓ Complete! +25 XP earned' : '✓ All steps shown!'}
                  </div>
                )}
                <button
                  onClick={() => {
                    setEquationStep(0);
                    setExampleComplete(prev => {
                      const c = [...prev]; c[activeExample] = false; return c;
                    });
                  }}
                  style={{
                    background: 'transparent', color: '#64748b',
                    border: '1px solid #e5e7eb', borderRadius: 10, padding: '10px 16px',
                    fontFamily: 'Plus Jakarta Sans, sans-serif', fontSize: '0.85rem', fontWeight: 600,
                    cursor: 'pointer',
                  }}
                >Reset</button>

                {equationStep === currentExample.steps.length - 1 && !exampleComplete[activeExample] && (
                  <button
                    onClick={advanceStep}
                    style={{
                      background: '#dcfce7', color: '#15803d', border: '1px solid #86efac',
                      borderRadius: 10, padding: '10px 18px',
                      fontFamily: 'Plus Jakarta Sans, sans-serif', fontSize: '0.85rem', fontWeight: 700,
                      cursor: 'pointer',
                    }}
                  >🎉 Claim +25 XP</button>
                )}
              </div>

              {/* Step counter */}
              <div style={{ marginTop: 14, display: 'flex', gap: 6 }}>
                {currentExample.steps.map((_, si) => (
                  <div key={si} style={{
                    height: 4, flex: 1, borderRadius: 999,
                    background: si <= equationStep ? currentExample.color : '#e2e8f0',
                    transition: 'background 0.3s',
                  }} />
                ))}
              </div>
            </div>
          </div>

          {/* ══════════════════════════════════════════════════════════
              SECTION 3 - PRACTICE PROBLEMS
          ══════════════════════════════════════════════════════════ */}
          <div style={{
            background: '#fff', borderRadius: 16, padding: 32,
            boxShadow: '0 2px 16px rgba(0,0,0,0.07)', border: '1px solid #e5e7eb',
          }}>
            {/* Header */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 10, marginBottom: 18 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <span style={{ background: '#fce7f3', color: '#9d174d', borderRadius: 999, padding: '4px 14px', fontSize: '0.8rem', fontWeight: 700 }}>
                  🎯 Practice
                </span>
                {answerStreak >= 3 && (
                  <div style={{
                    background: '#fff7ed', border: '1px solid #fed7aa',
                    borderRadius: 999, padding: '4px 12px',
                    fontSize: '0.8rem', fontWeight: 700, color: '#c2410c',
                    animation: 'pulseGlow 1.5s infinite',
                  }}>🔥 {answerStreak} Streak!</div>
                )}
              </div>
              <div style={{ fontSize: '0.82rem', color: '#64748b', fontWeight: 500 }}>
                Accuracy: {practiceCorrect}/{practiceIdx + (selectedAnswer !== null ? 1 : 0)} correct
              </div>
            </div>
            <h2 style={{ margin: '0 0 20px', fontSize: '1.6rem', fontWeight: 800, color: '#1e293b' }}>
              Practice Problems
            </h2>

            {/* Problem header */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 20, flexWrap: 'wrap' }}>
              <div style={{ fontWeight: 700, color: '#64748b', fontSize: '0.9rem' }}>
                Problem {practiceIdx + 1} of {currentPracticeSet.length}
              </div>
              <div style={{
                background: diffBg(currentPractice.difficulty),
                color: diffColor(currentPractice.difficulty),
                borderRadius: 999, padding: '3px 10px',
                fontSize: '0.78rem', fontWeight: 700,
              }}>{currentPractice.difficulty}</div>

              {/* Progress dots */}
              <div style={{ display: 'flex', gap: 5, marginLeft: 'auto' }}>
                {currentPracticeSet.map((_, i) => (
                  <div key={i} style={{
                    width: 10, height: 10, borderRadius: '50%',
                    background: i < practiceIdx ? '#16a34a'
                      : i === practiceIdx ? '#2563eb'
                      : '#e2e8f0',
                    transition: 'background 0.3s',
                  }} />
                ))}
              </div>
            </div>

            {/* Big equation */}
            <div style={{
              textAlign: 'center', marginBottom: 28,
              fontFamily: 'monospace', fontSize: '2.2rem', fontWeight: 800,
              color: '#2563eb', letterSpacing: '-0.01em',
              background: '#f0f9ff', borderRadius: 14, padding: '18px 24px',
              border: '2px solid #bfdbfe',
            }}>{currentPractice.equation}</div>

            {/* 2×2 answer grid */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 20 }}>
              {currentPractice.options.map((opt, i) => (
                <button
                  key={i}
                  className="ans-btn"
                  onClick={() => handlePracticeAnswer(i)}
                  style={answerBtnStyle(i, currentPractice.correct, selectedAnswer)}
                >
                  <span style={{ marginRight: 8, opacity: 0.6 }}>{String.fromCharCode(65 + i)}.</span>
                  {selectedAnswer !== null && i === currentPractice.correct && <span style={{ marginRight: 4 }}>✓ </span>}
                  {selectedAnswer === i && i !== currentPractice.correct && <span style={{ marginRight: 4 }}>✗ </span>}
                  {opt}
                </button>
              ))}
            </div>

            {/* Explanation + solution */}
            {selectedAnswer !== null && (
              <div style={{ animation: 'fadeSlideUp 0.4s ease both' }}>
                <div style={{
                  background: '#f0f9ff', border: '1px solid #bfdbfe',
                  borderRadius: 12, padding: '14px 18px', marginBottom: 14,
                }}>
                  <div style={{ fontWeight: 700, color: '#1d4ed8', marginBottom: 4, fontSize: '0.85rem' }}>
                    {selectedAnswer === currentPractice.correct ? '✅ Correct!' : '❌ Not quite.'}
                  </div>
                  <div style={{ color: '#1e3a8a', fontSize: '0.9rem' }}>{currentPractice.explanation}</div>
                </div>

                {/* Collapsible solution */}
                <button
                  onClick={() => setShowSolution(s => !s)}
                  style={{
                    background: 'transparent', border: '1px solid #e5e7eb',
                    borderRadius: 8, padding: '7px 14px', cursor: 'pointer',
                    fontFamily: 'Plus Jakarta Sans, sans-serif', fontSize: '0.82rem',
                    fontWeight: 600, color: '#64748b', marginBottom: showSolution ? 10 : 14,
                  }}
                >{showSolution ? '▲ Hide Solution' : '▼ Show Step-by-Step Solution'}</button>

                {showSolution && (
                  <div style={{
                    background: '#faf5ff', border: '1px solid #e9d5ff',
                    borderRadius: 12, padding: '14px 18px', marginBottom: 14,
                    animation: 'fadeSlideUp 0.3s ease both',
                  }}>
                    <div style={{ fontWeight: 700, color: '#7c3aed', marginBottom: 8, fontSize: '0.85rem' }}>
                      Step-by-Step Solution
                    </div>
                    <div style={{ fontFamily: 'monospace', fontSize: '0.95rem', color: '#4c1d95', lineHeight: 1.9 }}>
                      {currentPractice.explanation.split('→').map((s, i, arr) => (
                        <div key={i} style={{ borderLeft: '3px solid #c4b5fd', paddingLeft: 10, marginBottom: 4 }}>
                          {i === 0 ? 'Given: ' : `Step ${i}: `}{s.trim()}
                          {i < arr.length - 1 && ' →'}
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <button
                  onClick={nextPractice}
                  style={{
                    background: '#2563eb', color: '#fff',
                    border: 'none', borderRadius: 10, padding: '11px 24px',
                    fontFamily: 'Plus Jakarta Sans, sans-serif', fontSize: '0.92rem', fontWeight: 700,
                    cursor: 'pointer',
                  }}
                >
                  {practiceIdx < currentPracticeSet.length - 1 ? 'Next Problem →' : '🎉 Finish Practice'}
                </button>
              </div>
            )}
          </div>

          {/* ══════════════════════════════════════════════════════════
              LESSON QUIZ - always visible below practice
          ══════════════════════════════════════════════════════════ */}
          {(() => {
            const lessonName = LESSONS_LIST.find(l => l.id === activeLesson)?.title || '';
            return (
            <div style={{
              background: '#fff', borderRadius: 16, padding: 32,
              boxShadow: '0 2px 16px rgba(0,0,0,0.07)', border: '1px solid #e5e7eb',
              animation: 'fadeSlideUp 0.5s ease both',
            }}>

              {/* ── Quiz intro card ── */}
              {!lessonQuizStarted && !lessonQuizDone && (
                <div style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: '3rem', marginBottom: 10 }}>📝</div>
                  <span style={{
                    background: practiceDone ? '#fef3c7' : '#f1f5f9',
                    color: practiceDone ? '#92400e' : '#64748b',
                    borderRadius: 999, padding: '4px 14px', fontSize: '0.8rem', fontWeight: 700,
                  }}>
                    {practiceDone ? '✅ Practice Complete!' : '📖 Lesson Quiz'}
                  </span>
                  <h2 style={{ margin: '16px 0 6px', fontSize: '1.6rem', fontWeight: 800, color: '#1e293b' }}>
                    {lessonName} Quiz
                  </h2>
                  <p style={{ margin: '0 0 6px', color: '#64748b', fontSize: '0.92rem' }}>
                    5 questions catered to {lessonName}
                  </p>
                  <p style={{ margin: '0 0 24px', color: '#94a3b8', fontSize: '0.85rem' }}>
                    Score 3/5 or higher to earn your lesson checkmark ✓
                  </p>
                  <button
                    onClick={() => { setLessonQuizStarted(true); setLessonQuizFullscreen(true); }}
                    style={{
                      background: 'linear-gradient(135deg,#2563eb,#7c3aed)',
                      color: '#fff', border: 'none', borderRadius: 12,
                      padding: '13px 32px', fontSize: '1rem', fontWeight: 700,
                      cursor: 'pointer', fontFamily: 'Plus Jakarta Sans, sans-serif',
                      boxShadow: '0 4px 14px rgba(37,99,235,0.35)',
                    }}
                  >Start Quiz →</button>
                </div>
              )}

              {/* ── Active quiz ── */}
              {lessonQuizStarted && !lessonQuizDone && (() => {
                const questions = LESSON_QUIZZES[activeLesson] || [];
                const q = questions[lessonQuizIdx];
                if (!q) return null;
                return (
                  <div>
                    {/* Header */}
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20, flexWrap: 'wrap', gap: 10 }}>
                      <span style={{ background: '#dbeafe', color: '#1d4ed8', borderRadius: 999, padding: '4px 14px', fontSize: '0.8rem', fontWeight: 700 }}>
                        📝 Lesson Quiz
                      </span>
                      <div style={{ fontSize: '0.82rem', color: '#64748b', fontWeight: 600 }}>
                        Question {lessonQuizIdx + 1} of {questions.length}
                      </div>
                      {/* Progress dots */}
                      <div style={{ display: 'flex', gap: 6 }}>
                        {questions.map((_, di) => (
                          <div key={di} style={{
                            width: 10, height: 10, borderRadius: '50%',
                            background: di < lessonQuizIdx ? '#16a34a' : di === lessonQuizIdx ? '#2563eb' : '#e2e8f0',
                            transition: 'background 0.3s',
                          }} />
                        ))}
                      </div>
                    </div>

                    <h2 style={{ margin: '0 0 20px', fontSize: '1.5rem', fontWeight: 800, color: '#1e293b' }}>
                      {q.q}
                    </h2>

                    {/* Answer grid */}
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 20 }}>
                      {q.options.map((opt, oi) => (
                        <button
                          key={oi}
                          onClick={() => handleLessonQuizAnswer(oi)}
                          style={answerBtnStyle(oi, q.correct, lessonQuizSelected)}
                        >
                          <span style={{ marginRight: 8, opacity: 0.6 }}>{String.fromCharCode(65 + oi)}.</span>
                          {lessonQuizSelected !== null && oi === q.correct && <span style={{ marginRight: 4 }}>✓ </span>}
                          {lessonQuizSelected === oi && oi !== q.correct && <span style={{ marginRight: 4 }}>✗ </span>}
                          {opt}
                        </button>
                      ))}
                    </div>

                    {/* Feedback + next */}
                    {lessonQuizSelected !== null && (
                      <div style={{ animation: 'fadeSlideUp 0.4s ease both' }}>
                        <div style={{
                          background: lessonQuizSelected === q.correct ? '#f0fdf4' : '#fef2f2',
                          border: `1px solid ${lessonQuizSelected === q.correct ? '#86efac' : '#fca5a5'}`,
                          borderRadius: 12, padding: '12px 16px', marginBottom: 14,
                        }}>
                          <div style={{ fontWeight: 700, fontSize: '0.88rem', color: lessonQuizSelected === q.correct ? '#15803d' : '#dc2626' }}>
                            {lessonQuizSelected === q.correct ? '✅ Correct!' : '❌ Not quite.'}
                          </div>
                        </div>
                        <button
                          onClick={nextLessonQuizQuestion}
                          style={{
                            background: '#2563eb', color: '#fff',
                            border: 'none', borderRadius: 10, padding: '11px 24px',
                            fontFamily: 'Plus Jakarta Sans, sans-serif', fontSize: '0.92rem', fontWeight: 700,
                            cursor: 'pointer',
                          }}
                        >
                          {lessonQuizIdx < questions.length - 1 ? 'Next Question →' : '🏁 Finish Quiz'}
                        </button>
                      </div>
                    )}
                  </div>
                );
              })()}

              {/* ── Quiz results ── */}
              {lessonQuizDone && (() => {
                const passed = lessonQuizScore >= 3;
                return (
                  <div style={{ textAlign: 'center' }}>
                    <div style={{ fontSize: '3.5rem', marginBottom: 12 }}>
                      {passed ? '🏆' : '📚'}
                    </div>
                    <h2 style={{ margin: '0 0 8px', fontSize: '1.7rem', fontWeight: 800, color: passed ? '#15803d' : '#dc2626' }}>
                      {passed ? 'Lesson Complete!' : 'Keep Practicing!'}
                    </h2>
                    <div style={{
                      display: 'inline-block', margin: '0 0 16px',
                      background: passed ? '#dcfce7' : '#fee2e2',
                      border: `2px solid ${passed ? '#86efac' : '#fca5a5'}`,
                      borderRadius: 14, padding: '10px 28px',
                      fontSize: '1.6rem', fontWeight: 800,
                      color: passed ? '#15803d' : '#dc2626',
                    }}>
                      {lessonQuizScore} / 5
                    </div>
                    <p style={{ margin: '0 0 24px', color: '#64748b', fontSize: '0.97rem' }}>
                      {passed
                        ? `You scored ${lessonQuizScore}/5 - you've earned your checkmark ✓ in the sidebar!`
                        : `You scored ${lessonQuizScore}/5. You need at least 3 correct to pass. Review the lesson and try again!`}
                    </p>
                    {!passed && (
                      <button
                        onClick={() => {
                          setLessonQuizStarted(true);
                          setLessonQuizIdx(0);
                          setLessonQuizSelected(null);
                          setLessonQuizScore(0);
                          setLessonQuizDone(false);
                          setLessonQuizFullscreen(true);
                        }}
                        style={{
                          background: '#2563eb', color: '#fff', border: 'none', borderRadius: 12,
                          padding: '12px 28px', fontSize: '0.95rem', fontWeight: 700,
                          cursor: 'pointer', fontFamily: 'Plus Jakarta Sans, sans-serif',
                        }}
                      >Retry Quiz</button>
                    )}
                    {passed && (
                      <div style={{
                        display: 'inline-flex', alignItems: 'center', gap: 8,
                        background: '#f0fdf4', border: '2px solid #86efac',
                        borderRadius: 12, padding: '12px 24px',
                        fontSize: '0.95rem', fontWeight: 700, color: '#15803d',
                      }}>
                        ✓ Checkmark added to sidebar!
                      </div>
                    )}
                  </div>
                );
              })()}

            </div>
            );
          })()}

          </>} {/* end lessons 1-10 interactive */}

          {activeLesson === 11 && <>
          {/* Quiz launch card */}
          {!quizMode && !quizDone && (
            <div style={{
              borderRadius: 16, padding: 36, textAlign: 'center',
              background: 'linear-gradient(135deg, #1e3a8a 0%, #2563eb 100%)',
              boxShadow: '0 8px 30px rgba(37,99,235,0.35)',
              animation: 'fadeSlideUp 0.5s ease both',
            }}>
              <div style={{ fontSize: '3.5rem', marginBottom: 12 }}>🧠</div>
              <h2 style={{ margin: '0 0 10px', fontSize: '1.8rem', fontWeight: 800, color: '#fff' }}>
                Ready for the Quiz?
              </h2>
              <p style={{ margin: '0 0 24px', color: 'rgba(255,255,255,0.8)', fontSize: '1rem' }}>
                {QUIZ_QUESTIONS.length} questions · Earn up to 200 XP · Unlock next lesson
              </p>
              <button
                className="start-quiz-btn"
                onClick={() => setQuizMode(true)}
                style={{
                  background: '#fff', color: '#2563eb',
                  border: 'none', borderRadius: 14, padding: '14px 40px',
                  fontFamily: 'Plus Jakarta Sans, sans-serif', fontSize: '1.05rem', fontWeight: 800,
                  cursor: 'pointer', transition: 'background 0.2s, transform 0.2s',
                  boxShadow: '0 4px 18px rgba(0,0,0,0.18)',
                }}
              >🚀 Start Quiz</button>
            </div>
          )}

          {/* Quiz results */}
          {quizDone && (
            <div style={{
              background: '#fff', borderRadius: 16, padding: 36,
              boxShadow: '0 2px 16px rgba(0,0,0,0.07)', border: '1px solid #e5e7eb',
              textAlign: 'center', animation: 'scaleIn 0.4s ease both',
            }}>
              <div style={{ fontSize: '3rem', marginBottom: 12 }}>
                {quizPassed ? '🏆' : '📚'}
              </div>
              <h2 style={{ margin: '0 0 6px', fontSize: '1.7rem', fontWeight: 800, color: '#1e293b' }}>
                {quizPassed ? 'Lesson Complete!' : 'Good Effort!'}
              </h2>
              <div style={{ fontSize: '3rem', fontWeight: 800, color: quizPassed ? '#16a34a' : '#dc2626', marginBottom: 8 }}>
                {quizScore}/{QUIZ_QUESTIONS.length}
              </div>

              {/* Percent bar */}
              <div style={{ maxWidth: 360, margin: '0 auto 16px', height: 10, background: '#e5e7eb', borderRadius: 999, overflow: 'hidden' }}>
                <div style={{
                  height: '100%', borderRadius: 999,
                  background: quizPassed ? '#16a34a' : '#dc2626',
                  width: `${quizPct}%`, transition: 'width 1s ease',
                }} />
              </div>
              <div style={{ color: '#64748b', marginBottom: 16, fontWeight: 600 }}>{quizPct}% - {quizPassed ? 'Passed 🎉' : 'Need 70% to pass'}</div>

              <div style={{
                display: 'inline-flex', alignItems: 'center', gap: 8,
                background: '#fef9c3', borderRadius: 999, padding: '6px 16px',
                fontSize: '0.9rem', fontWeight: 700, color: '#92400e', marginBottom: 20,
              }}>⭐ +{quizPassed ? xp : 0} XP earned this quiz!</div>

              {quizPassed ? (
                <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
                  <div style={{
                    background: '#dcfce7', color: '#15803d',
                    borderRadius: 999, padding: '6px 16px',
                    fontSize: '0.85rem', fontWeight: 700,
                  }}>✓ Beginner Badge Unlocked</div>
                  <Link
                    to="/courses/math/algebra-1"
                    style={{
                      background: '#2563eb', color: '#fff',
                      borderRadius: 12, padding: '10px 22px',
                      textDecoration: 'none', fontWeight: 700, fontSize: '0.9rem',
                    }}
                  >Continue to Next Lesson →</Link>
                </div>
              ) : (
                <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
                  <p style={{ color: '#64748b', fontSize: '0.9rem', width: '100%', margin: '0 0 12px' }}>
                    Review the examples above and try again!
                  </p>
                  <button
                    onClick={() => { setQuizDone(false); setQuizMode(false); setQuizIdx(0); setQuizScore(0); setQuizSelectedAnswer(null); }}
                    style={{
                      background: '#2563eb', color: '#fff',
                      border: 'none', borderRadius: 12, padding: '10px 24px',
                      fontFamily: 'Plus Jakarta Sans, sans-serif', fontSize: '0.9rem', fontWeight: 700,
                      cursor: 'pointer',
                    }}
                  >Retry Quiz</button>
                </div>
              )}
            </div>
          )}

          {/* ══════════════════════════════════════════════════════════
              SECTION 5 - CHALLENGE MODE
          ══════════════════════════════════════════════════════════ */}
          {showChallenge && (
            <div style={{
              background: '#0f172a', borderRadius: 16, padding: 32,
              boxShadow: '0 8px 30px rgba(0,0,0,0.3)',
              animation: 'scaleIn 0.4s ease both',
            }}>
              {!challengeMode && !challengeDone ? (
                <div style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: '3rem', marginBottom: 12 }}>⚔️</div>
                  <h2 style={{ margin: '0 0 8px', fontSize: '1.7rem', fontWeight: 800, color: '#fff' }}>
                    Final Challenge Mode
                  </h2>
                  <p style={{ color: '#94a3b8', margin: '0 0 10px', fontSize: '0.95rem' }}>
                    Timed mixed problems - prove your mastery
                  </p>
                  <div style={{ color: '#f59e0b', fontWeight: 600, fontSize: '0.9rem', marginBottom: 24 }}>
                    ⏱ 60 seconds · 6 problems · 15 XP each
                  </div>
                  <button
                    className="challenge-btn"
                    onClick={() => { setChallengeMode(true); setChallengeTimer(60); setChallengeScore(0); setChallengeIdx(0); setChallengeAnswer(null); }}
                    style={{
                      background: '#f59e0b', color: '#1c1917',
                      border: 'none', borderRadius: 14, padding: '14px 36px',
                      fontFamily: 'Plus Jakarta Sans, sans-serif', fontSize: '1rem', fontWeight: 800,
                      cursor: 'pointer', transition: 'background 0.2s, transform 0.2s',
                    }}
                  >Enter Challenge →</button>
                </div>
              ) : challengeMode && !challengeDone ? (
                <div>
                  {/* Challenge header */}
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20, flexWrap: 'wrap', gap: 10 }}>
                    <div style={{ fontWeight: 700, color: '#94a3b8', fontSize: '0.85rem' }}>
                      Problem {challengeIdx + 1} / {currentPracticeSet.length}
                    </div>
                    <div style={{
                      fontSize: '1.6rem', fontWeight: 800,
                      color: challengeTimer <= 10 ? '#ef4444' : '#f59e0b',
                      animation: challengeTimer <= 10 ? 'timerPulse 0.8s infinite' : 'none',
                    }}>⏱ {challengeTimer}s</div>
                    <div style={{ fontWeight: 700, color: '#f59e0b', fontSize: '0.85rem' }}>
                      Score: {challengeScore} / {challengeIdx}
                    </div>
                  </div>
                  {/* Timer bar */}
                  <div style={{ height: 6, background: '#1e293b', borderRadius: 999, overflow: 'hidden', marginBottom: 20 }}>
                    <div style={{
                      height: '100%', borderRadius: 999,
                      background: challengeTimer > 20 ? '#10b981' : challengeTimer > 10 ? '#f59e0b' : '#ef4444',
                      width: `${(challengeTimer / 60) * 100}%`,
                      transition: 'width 1s linear, background 0.3s',
                    }} />
                  </div>
                  {/* Equation */}
                  <div style={{
                    textAlign: 'center', marginBottom: 24,
                    fontFamily: 'monospace', fontSize: '2rem', fontWeight: 800,
                    color: '#f59e0b', background: '#1e293b', borderRadius: 12, padding: '16px 20px',
                  }}>{currentPracticeSet[challengeIdx % currentPracticeSet.length].equation}</div>
                  {/* Options */}
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                    {currentPracticeSet[challengeIdx % currentPracticeSet.length].options.map((opt, i) => {
                      const q = currentPracticeSet[challengeIdx % currentPracticeSet.length];
                      let bg = '#1e293b'; let color = '#e2e8f0'; let border = '1px solid #334155';
                      if (challengeAnswer !== null) {
                        if (i === q.correct) { bg = '#14532d'; color = '#86efac'; border = '1px solid #16a34a'; }
                        else if (i === challengeAnswer && i !== q.correct) { bg = '#7f1d1d'; color = '#fca5a5'; border = '1px solid #dc2626'; }
                        else { color = '#475569'; }
                      }
                      return (
                        <button key={i} onClick={() => handleChallengeAnswer(i)} style={{
                          background: bg, color, border, borderRadius: 10, padding: '12px 14px',
                          fontFamily: 'Plus Jakarta Sans, sans-serif', fontSize: '0.9rem', fontWeight: 600,
                          cursor: challengeAnswer !== null ? 'default' : 'pointer', textAlign: 'left',
                          transition: 'all 0.2s',
                        }}>{opt}</button>
                      );
                    })}
                  </div>
                </div>
              ) : (
                <div style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: '3rem', marginBottom: 12 }}>🏅</div>
                  <h2 style={{ margin: '0 0 8px', fontWeight: 800, color: '#fff', fontSize: '1.6rem' }}>
                    Challenge Complete!
                  </h2>
                  <div style={{ fontSize: '2.5rem', fontWeight: 800, color: '#f59e0b', marginBottom: 8 }}>
                    {challengeScore} / {currentPracticeSet.length}
                  </div>
                  <p style={{ color: '#94a3b8', marginBottom: 20 }}>
                    {challengeScore >= 5 ? 'Excellent mastery! You crushed it!' : challengeScore >= 3 ? 'Good work! Keep practicing!' : 'Review the examples and try again!'}
                  </p>
                  <button
                    onClick={() => { setChallengeMode(false); setChallengeIdx(0); setChallengeScore(0); setChallengeAnswer(null); setChallengeDone(false); setChallengeTimer(60); }}
                    style={{
                      background: '#f59e0b', color: '#1c1917',
                      border: 'none', borderRadius: 12, padding: '12px 28px',
                      fontFamily: 'Plus Jakarta Sans, sans-serif', fontSize: '0.92rem', fontWeight: 800,
                      cursor: 'pointer',
                    }}
                  >Try Again</button>
                </div>
              )}
            </div>
          )}

          </>} {/* end lesson 11 */}

            </div>{/* end lesson content flex */}
          </div>{/* end scrollable inner content */}
        </div>{/* end right content */}
      </div>{/* end main layout */}

      {/* ════════════════════════════════════════════════════════════════
          HEART SHOP MODAL
      ════════════════════════════════════════════════════════════════ */}
      {heartShopOpen && (
        <div onClick={() => setHeartShopOpen(false)} style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.45)', zIndex: 600, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 24 }}>
          <div onClick={e => e.stopPropagation()} style={{ background: '#fff', borderRadius: 20, padding: 28, width: '100%', maxWidth: 460, boxShadow: '0 24px 64px rgba(0,0,0,.22)' }}>
            <div style={{ textAlign: 'center', marginBottom: 22 }}>
              <div style={{ fontSize: 44, marginBottom: 8 }}>❤️</div>
              <h2 style={{ margin: 0, fontSize: 24, color: '#111827', fontWeight: 800 }}>Heart Shop</h2>
              <p style={{ marginTop: 8, color: '#6b7280', fontSize: 14 }}>Restore your hearts to keep playing.</p>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 18 }}>
              <div style={{ background: '#eff6ff', border: '1px solid #bfdbfe', borderRadius: 14, padding: 16, textAlign: 'center' }}>
                <div style={{ color: '#6b7280', fontSize: 12, fontWeight: 700, textTransform: 'uppercase', letterSpacing: .6, marginBottom: 6 }}>Current Hearts</div>
                <div style={{ color: '#1d4ed8', fontSize: 24, fontWeight: 800 }}>{hearts}/{maxHearts}</div>
              </div>
              <div style={{ background: '#fff7ed', border: '1px solid #fed7aa', borderRadius: 14, padding: 16, textAlign: 'center' }}>
                <div style={{ color: '#6b7280', fontSize: 12, fontWeight: 700, textTransform: 'uppercase', letterSpacing: .6, marginBottom: 6 }}>Your Tokens</div>
                <div style={{ color: '#c2410c', fontSize: 24, fontWeight: 800 }}>🪙 {tokens}</div>
              </div>
            </div>
            <div style={{ background: '#f9fafb', border: '1px solid #e5e7eb', borderRadius: 14, padding: 14, marginBottom: 18, textAlign: 'center', color: '#374151', fontWeight: 700 }}>1 Heart = {HEART_TOKEN_COST} Tokens</div>
            {hearts >= maxHearts ? (
              <div style={{ background: '#f0fdf4', border: '1px solid #bbf7d0', borderRadius: 14, padding: 14, color: '#166534', textAlign: 'center', fontWeight: 700, marginBottom: 18 }}>Your hearts are already full.</div>
            ) : (
              <>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(88px, 1fr))', gap: 10, marginBottom: 18 }}>
                  {Array.from({ length: heartsNeeded }, (_, i) => i + 1).map(qty => {
                    const disabled = tokens < qty * HEART_TOKEN_COST;
                    const selected = selectedHeartQty === qty;
                    return (
                      <button key={qty} onClick={() => !disabled && setSelectedHeartQty(qty)} disabled={disabled}
                        style={{ borderRadius: 12, padding: '12px 10px', border: selected ? '2px solid #2563eb' : '1px solid #d1d5db', background: selected ? '#eff6ff' : '#fff', color: disabled ? '#9ca3af' : '#111827', cursor: disabled ? 'not-allowed' : 'pointer', fontWeight: 700 }}>
                        <div>{qty} ❤️</div>
                        <div style={{ fontSize: 12, marginTop: 4 }}>{qty * HEART_TOKEN_COST} tokens</div>
                      </button>
                    );
                  })}
                </div>
                {tokens < HEART_TOKEN_COST && <div style={{ background: '#fef2f2', border: '1px solid #fecaca', borderRadius: 14, padding: 12, color: '#991b1b', textAlign: 'center', fontWeight: 600, marginBottom: 18 }}>Not enough tokens to buy hearts.</div>}
              </>
            )}
            <div style={{ display: 'flex', gap: 10 }}>
              <button onClick={() => setHeartShopOpen(false)} style={{ flex: 1, padding: '13px 0', background: '#f3f4f6', border: '1px solid #e5e7eb', borderRadius: 12, fontWeight: 700, color: '#374151', cursor: 'pointer' }}>Cancel</button>
              <button onClick={buyHearts} disabled={hearts >= maxHearts || maxAffordableHearts <= 0}
                style={{ flex: 1.2, padding: '13px 0', background: hearts >= maxHearts || maxAffordableHearts <= 0 ? '#d1d5db' : 'linear-gradient(135deg,#f59e0b,#fbbf24)', border: 'none', borderRadius: 12, fontWeight: 800, color: '#fff', cursor: hearts >= maxHearts || maxAffordableHearts <= 0 ? 'not-allowed' : 'pointer' }}>
                Buy {selectedHeartQty} Heart{selectedHeartQty > 1 ? 's' : ''} ({selectedHeartQty * HEART_TOKEN_COST} tokens)
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ════════════════════════════════════════════════════════════════
          QUIZ FULLSCREEN OVERLAY
      ════════════════════════════════════════════════════════════════ */}
      {quizMode && !quizDone && (
        <div style={{
          position: 'fixed', inset: 0, zIndex: 500,
          background: 'linear-gradient(180deg, #1e3a8a 0%, #2563eb 100%)',
          display: 'flex', flexDirection: 'column',
          fontFamily: 'Plus Jakarta Sans, sans-serif',
        }}>
          {/* Top bar */}
          <div style={{
            padding: '16px 24px', display: 'flex', alignItems: 'center', gap: 16,
            borderBottom: '1px solid rgba(255,255,255,0.1)',
          }}>
            <button
              onClick={() => { setQuizMode(false); setQuizIdx(0); setQuizSelectedAnswer(null); }}
              style={{
                background: 'rgba(255,255,255,0.15)', border: 'none', borderRadius: 8,
                width: 36, height: 36, cursor: 'pointer', color: '#fff',
                fontFamily: 'Plus Jakarta Sans, sans-serif', fontSize: '1.1rem', fontWeight: 700,
              }}
            >✕</button>

            {/* Progress bar */}
            <div style={{ flex: 1, height: 8, background: 'rgba(255,255,255,0.2)', borderRadius: 999, overflow: 'hidden' }}>
              <div style={{
                height: '100%', background: '#fff', borderRadius: 999,
                width: `${((quizIdx + 1) / QUIZ_QUESTIONS.length) * 100}%`,
                transition: 'width 0.4s ease',
              }} />
            </div>

            {/* Tokens pill */}
            <div style={{
              background: 'rgba(255,255,255,0.18)', borderRadius: 999, padding: '5px 12px',
              color: '#fff', fontSize: '0.82rem', fontWeight: 700, whiteSpace: 'nowrap',
              display: 'flex', alignItems: 'center', gap: 5,
            }}>
              <span style={{ fontSize: '0.9rem' }}>🪙</span> {tokens}
            </div>

            {/* Hearts pill */}
            <div style={{
              background: 'rgba(255,255,255,0.18)', borderRadius: 999, padding: '5px 12px',
              color: '#fff', fontSize: '0.82rem', fontWeight: 700, whiteSpace: 'nowrap',
              display: 'flex', alignItems: 'center', gap: 5,
            }}>
              <span style={{ fontSize: '0.9rem' }}>❤️</span> {hearts}
            </div>
          </div>

          {/* Question content */}
          <div style={{
            flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
            padding: '32px 24px', maxWidth: 720, margin: '0 auto', width: '100%',
          }}>
            <div style={{
              color: 'rgba(255,255,255,0.6)', fontSize: '0.72rem', fontWeight: 700,
              marginBottom: 14, letterSpacing: '0.1em', textTransform: 'uppercase',
            }}>Question {quizIdx + 1} of {QUIZ_QUESTIONS.length}</div>

            <div style={{
              fontSize: '1.6rem', fontWeight: 800, color: '#fff',
              textAlign: 'center', marginBottom: 36, lineHeight: 1.3,
              animation: 'fadeSlideUp 0.3s ease both',
            }}>{currentQuizQ.q}</div>

            {/* Options */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12, width: '100%', marginBottom: 24 }}>
              {currentQuizQ.options.map((opt, i) => (
                <button
                  key={i}
                  onClick={() => handleQuizAnswer(i)}
                  style={quizBtnStyle(i, currentQuizQ.correct, quizSelectedAnswer)}
                >
                  <span style={{
                    display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                    width: 28, height: 28, borderRadius: '50%', marginRight: 12,
                    background: quizSelectedAnswer === null ? '#e5e7eb'
                      : i === currentQuizQ.correct ? '#16a34a'
                      : i === quizSelectedAnswer ? '#dc2626'
                      : '#e5e7eb',
                    color: quizSelectedAnswer !== null && (i === currentQuizQ.correct || i === quizSelectedAnswer) ? '#fff' : '#475569',
                    fontWeight: 700, fontSize: '0.8rem', flexShrink: 0,
                    transition: 'all 0.2s',
                  }}>{String.fromCharCode(65 + i)}</span>
                  {opt}
                </button>
              ))}
            </div>

            {/* Next button */}
            {quizSelectedAnswer !== null && (
              <button
                onClick={nextQuizQuestion}
                style={{
                  background: '#fff', color: '#2563eb',
                  border: 'none', borderRadius: 12, padding: '14px 40px',
                  fontFamily: 'Plus Jakarta Sans, sans-serif', fontSize: '1rem', fontWeight: 800,
                  cursor: 'pointer', animation: 'scaleIn 0.3s ease both',
                  boxShadow: '0 4px 14px rgba(0,0,0,0.2)',
                }}
              >{quizIdx < QUIZ_QUESTIONS.length - 1 ? 'Next →' : 'See Results 🏆'}</button>
            )}
          </div>
        </div>
      )}


      {/* ════════════════════════════════════════════════════════════════
          LESSON QUIZ FULLSCREEN OVERLAY
      ════════════════════════════════════════════════════════════════ */}
      {lessonQuizFullscreen && lessonQuizStarted && !lessonQuizDone && (() => {
        const questions = LESSON_QUIZZES[activeLesson] || [];
        const q = questions[lessonQuizIdx];
        if (!q) return null;
        const progressPct = ((lessonQuizIdx + 1) / questions.length) * 100;
        return (
          <div style={{
            position: 'fixed', inset: 0, zIndex: 500,
            background: 'linear-gradient(160deg, #1a3a9c 0%, #2563eb 60%, #3b72f0 100%)',
            display: 'flex', flexDirection: 'column',
            fontFamily: 'Plus Jakarta Sans, sans-serif',
          }}>
            {/* Top bar */}
            <div style={{
              padding: '12px 20px', display: 'flex', alignItems: 'center', gap: 14,
            }}>
              {/* X button */}
              <button
                onClick={() => {
                  setLessonQuizFullscreen(false);
                  setLessonQuizStarted(false);
                  setLessonQuizIdx(0);
                  setLessonQuizSelected(null);
                  setLessonQuizScore(0);
                }}
                style={{
                  width: 32, height: 32, borderRadius: 8, border: 'none',
                  background: 'rgba(255,255,255,0.18)', cursor: 'pointer',
                  color: '#fff', fontSize: '1rem', fontWeight: 700, flexShrink: 0,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}
              >✕</button>

              {/* Progress bar */}
              <div style={{ flex: 1, height: 7, background: 'rgba(255,255,255,0.22)', borderRadius: 999, overflow: 'hidden' }}>
                <div style={{
                  height: '100%', background: '#fff', borderRadius: 999,
                  width: `${progressPct}%`,
                  transition: 'width 0.4s ease',
                }} />
              </div>

              {/* Tokens pill */}
              <div style={{
                background: 'rgba(255,255,255,0.18)', borderRadius: 999, padding: '5px 12px',
                color: '#fff', fontSize: '0.82rem', fontWeight: 700, whiteSpace: 'nowrap',
                display: 'flex', alignItems: 'center', gap: 5,
              }}>
                <span style={{ fontSize: '0.9rem' }}>🪙</span> {tokens}
              </div>

              {/* Hearts pill */}
              <div style={{
                background: 'rgba(255,255,255,0.18)', borderRadius: 999, padding: '5px 12px',
                color: '#fff', fontSize: '0.82rem', fontWeight: 700, whiteSpace: 'nowrap',
                display: 'flex', alignItems: 'center', gap: 5,
              }}>
                <span style={{ fontSize: '0.9rem' }}>❤️</span> {hearts}
              </div>
            </div>

            {/* Question area */}
            <div style={{
              flex: 1, display: 'flex', flexDirection: 'column',
              alignItems: 'center', justifyContent: 'center',
              padding: '24px 24px 48px', maxWidth: 760, margin: '0 auto', width: '100%',
            }}>
              {/* Question label */}
              <div style={{
                color: 'rgba(255,255,255,0.6)', fontSize: '0.72rem', fontWeight: 700,
                marginBottom: 14, letterSpacing: '0.1em', textTransform: 'uppercase',
              }}>
                Question {lessonQuizIdx + 1} of {questions.length}
              </div>

              {/* Question text */}
              <div style={{
                fontSize: '1.55rem', fontWeight: 800, color: '#fff',
                textAlign: 'center', marginBottom: 32, lineHeight: 1.35,
                animation: 'fadeSlideUp 0.3s ease both',
                maxWidth: 680,
              }}>{q.q}</div>

              {/* Answer options */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 11, width: '100%', marginBottom: 28 }}>
                {q.options.map((opt, i) => {
                  const selected = lessonQuizSelected;
                  let bg = '#fff', border = '2px solid rgba(255,255,255,0.15)', color = '#1e293b';
                  if (selected !== null) {
                    if (i === q.correct)       { bg = '#dcfce7'; border = '2px solid #16a34a'; }
                    else if (i === selected)   { bg = '#fee2e2'; border = '2px solid #dc2626'; }
                    else                       { bg = '#fff'; color = '#94a3b8'; }
                  }
                  const circleBg = selected === null ? '#e5e7eb'
                    : i === q.correct ? '#16a34a'
                    : i === selected  ? '#dc2626'
                    : '#e5e7eb';
                  const circleColor = selected !== null && (i === q.correct || i === selected) ? '#fff' : '#475569';
                  return (
                    <button
                      key={i}
                      onClick={() => handleLessonQuizAnswer(i)}
                      style={{
                        width: '100%', padding: '15px 20px', borderRadius: 12,
                        background: bg, border, cursor: selected === null ? 'pointer' : 'default',
                        fontFamily: 'Plus Jakarta Sans, sans-serif', fontSize: '0.97rem', fontWeight: 600,
                        color, textAlign: 'left', display: 'flex', alignItems: 'center',
                        transition: 'all 0.2s',
                      }}
                    >
                      <span style={{
                        display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                        width: 28, height: 28, borderRadius: '50%', marginRight: 14, flexShrink: 0,
                        background: circleBg, color: circleColor,
                        fontWeight: 700, fontSize: '0.8rem', transition: 'all 0.2s',
                      }}>{String.fromCharCode(65 + i)}</span>
                      {opt}
                    </button>
                  );
                })}
              </div>

              {/* Next / Finish button */}
              {lessonQuizSelected !== null && (
                <button
                  onClick={nextLessonQuizQuestion}
                  style={{
                    background: '#fff', color: '#2563eb',
                    border: 'none', borderRadius: 12, padding: '14px 44px',
                    fontFamily: 'Plus Jakarta Sans, sans-serif', fontSize: '1rem', fontWeight: 800,
                    cursor: 'pointer', animation: 'scaleIn 0.3s ease both',
                    boxShadow: '0 4px 14px rgba(0,0,0,0.2)',
                  }}
                >
                  {lessonQuizIdx < questions.length - 1 ? 'Next →' : 'See Results 🏆'}
                </button>
              )}
            </div>
          </div>
        );
      })()}

      {/* ════════════════════════════════════════════════════════════════
          E. XP POP NOTIFICATIONS
      ════════════════════════════════════════════════════════════════ */}
      <div style={{ position: 'fixed', bottom: 90, right: 30, zIndex: 600, display: 'flex', flexDirection: 'column', gap: 6, alignItems: 'flex-end' }}>
        {xpPops.map(pop => (
          <div key={pop.id} style={{
            background: '#16a34a', color: '#fff',
            borderRadius: 999, padding: '5px 14px',
            fontWeight: 800, fontSize: '0.88rem',
            animation: 'xpBurst 1.8s ease forwards',
            pointerEvents: 'none', whiteSpace: 'nowrap',
          }}>+{pop.amount} XP</div>
        ))}
      </div>

      {/* ════════════════════════════════════════════════════════════════
          F. CONFETTI
      ════════════════════════════════════════════════════════════════ */}
      {showConfetti && (
        <div style={{ position: 'fixed', inset: 0, zIndex: 999, pointerEvents: 'none' }}>
          {confettiDots.map(dot => (
            <div key={dot.id} style={{
              position: 'absolute',
              top: dot.top, left: dot.left,
              width: dot.size, height: dot.size,
              borderRadius: '50%',
              background: dot.color,
              animation: `celebPop 1.5s ${dot.delay} ease forwards`,
            }} />
          ))}
        </div>
      )}

    </div>
  );
}
