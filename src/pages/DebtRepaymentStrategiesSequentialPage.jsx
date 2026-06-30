import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import DashTopbar from '../components/layout/DashTopbar.jsx';
import { useAppContext } from '../context/AppContext.jsx';
import { ACTIONS } from '../context/appReducer.js';

const STORAGE_KEY = 'debtRepaymentStrategiesState';
const PAGE_KEY = 'pf-debt-repay';
const MAX_HEARTS = 5;
const COIN_PER_CORRECT = 5;
const SKIP_COIN_PER_LESSON = 30;
const MASTERY_PASS_PCT = 0.6;

const LESSONS = [
  {
    id: 1, title: 'The Psychology and Science of Debt Repayment', icon: '🧠',
    content: [
      'Debt repayment is not primarily a math problem - it is a behavioral one 🧠\n\nMillions of people know they should pay off debt. They know which debt has the highest interest rate. They know minimum payments are a trap.\n\nAnd yet the debt remains - growing slowly with compounding interest.\n\nThe gap between knowing and doing is the behavioral gap. This lesson bridges it with science, not willpower.',
      'What research tells us about debt repayment behavior 🔬\n\nA landmark study in the Journal of Marketing Research found that people who focused on one debt at a time were more likely to eliminate all their debt than those who spread payments across multiple debts.\n\nA Harvard Business School study confirmed: paying off complete accounts - regardless of whether they were the highest-rate accounts - produced stronger motivation and higher overall payoff completion rates.\n\nThe Federal Reserve Bank of Cleveland found that debt snowball users eliminated debt faster in practice than debt avalanche users - despite the avalanche being mathematically superior.\n\nConclusion: the psychologically sustainable strategy beats the mathematically perfect strategy that is abandoned.',
      'The neuroscience of financial wins 🏆\n\nEvery time you pay off a debt or hit a milestone, your brain releases dopamine - the neurotransmitter associated with reward, motivation, and habit formation.\n\nThis dopamine hit is the same mechanism that drives exercise habits, productivity streaks, and sustained behavior change.\n\nDebt repayment strategies that incorporate frequent wins exploit this mechanism deliberately.\n\nA plan that generates a win every 3 months is more sustainable than a plan that generates a win every 18 months, even if the 18-month plan saves more interest on paper.',
      'The debt avoidance spiral - why people stop confronting debt 🌀\n\nFinancial anxiety triggers avoidance. Avoidance prevents action. Inaction allows debt to grow. Growing debt produces more anxiety. The spiral is self-reinforcing and well-documented.\n\nStudies show that people experiencing high financial stress exhibit reduced cognitive capacity - chronic worry about money literally impairs decision-making quality.\n\nBreaking the spiral requires one action: specific knowledge of exactly what you owe. Not a vague sense. Not an approximation. The exact number, to every creditor, at every interest rate.\n\nThis single act of confrontation - creating a complete debt inventory - consistently produces the transition from avoidance to action.',
      `The motivational architecture of successful repayment 🏗️\n\nPeople who successfully eliminate debt share common structural elements:\n\nA visible tracking system: a chart, spreadsheet, or app showing progress.\n\nA defined end date: not \'someday\' but a specific month and year when debt-free is projected.\n\nAn accountability structure: one person who knows the plan and receives regular updates. Research shows accountability increases follow-through by 65%.\n\nA celebration protocol: pre-defined rewards for each milestone reached.\n\nA recovery plan: what happens when a month goes badly? The people who succeed plan for imperfect months in advance rather than treating them as failures.`,
      'Building your personal debt repayment philosophy 💡\n\nBefore choosing a method, answer three questions honestly:\n\n1. Are you primarily motivated by data and efficiency, or by wins and momentum?\n\n2. How many debts do you have? (More debts = more need for strategic prioritization)\n\n3. What is your track record? (Have you started debt payoff before and stopped? The snowball may serve you better than the avalanche regardless of math.)\n\nYour honest answers determine which strategy belongs in your plan - not a generic recommendation. By Lesson 9 you will have built a personalized plan that matches your psychology, your numbers, and your life.',
    ],
    quiz: [
      { q: 'What did the Federal Reserve Bank of Cleveland find about debt snowball vs. avalanche users in practice?', options: ['Avalanche users eliminated debt faster because they paid less interest', 'Both methods produced identical outcomes when controlled for income', 'Debt snowball users eliminated debt faster in practice despite the avalanche being mathematically superior', 'Neither method outperformed making equal payments across all debts'], correct: 2 },
      { q: 'Why does paying off a complete debt account produce stronger motivation than partially paying multiple accounts?', options: ['Credit bureaus reward account closures with score increases', 'The dopamine release from a complete win activates the reward mechanism that sustains long-term behavior change', 'Creditors offer discounts when accounts are fully paid', 'Partial payments are penalized by most lenders'], correct: 1 },
      { q: 'What is the single most effective action to break the debt avoidance spiral?', options: ['Consulting a financial advisor immediately', 'Transferring all debt to a single account', 'Creating a complete debt inventory with exact amounts and rates - converting vague dread into a specific, solvable problem', 'Setting up autopay on minimum payments'], correct: 2 },
      { q: 'By how much does having an accountability partner increase follow-through on financial goals?', options: ['About 15%', 'About 30%', 'About 65%', 'About 90%'], correct: 2 },
      { q: 'What is the core insight about mathematically optimal vs. psychologically sustainable repayment strategies?', options: ['Mathematical optimization is always superior regardless of personal factors', 'Psychology is irrelevant - discipline is the only variable that matters', 'The psychologically sustainable strategy beats the mathematically perfect strategy that is abandoned - completion trumps optimization', 'Both approaches produce identical outcomes when income is held constant'], correct: 2 },
    ],
  },
  {
    id: 2, title: 'The Debt Inventory - Your Essential Starting Point', icon: '📋',
    content: [
      'You cannot build a repayment strategy without complete, accurate information 📋\n\nThe debt inventory is the single most important first step - and the most skipped.\n\nMost people have a vague sense of their debts. The debt inventory converts that vague sense into precise data that drives every strategic decision.',
      `The complete debt inventory - every field that matters 📊\n\nFor every debt you carry, document:\n\nCreditor name. Account type. Current balance (exact amount owed today). Interest rate (APR). Minimum monthly payment. Monthly interest cost: balance × (APR ÷ 12). Example: $8,000 at 24% APR = $160/month in interest.\n\nPayoff date at minimums only. Total interest at minimums: what you will pay in interest if you make no extra payments.\n\nThis data drives every strategic decision. You cannot optimize what you haven\'t measured.`,
      `Where to find your debt information 🔍\n\nCredit cards: your most recent statement or your online account - balance, APR, and minimum payment are always displayed.\n\nAuto and personal loans: loan documents, monthly statements, or lender\'s portal. Ask for an amortization schedule.\n\nStudent loans: studentaid.gov - all federal student loans listed with current balances and interest rates.\n\nMedical debt: your billing statements or provider portal.\n\nMortgage: your monthly mortgage statement.\n\nUnknown debts: pull your free credit reports at AnnualCreditReport.com. Every account a creditor has reported - including collections - will appear.`,
      'The true cost calculation - the number that changes everything 💥\n\nOnce your inventory is complete, calculate the total interest cost at minimum payments for each debt.\n\nExample inventory:\nCard A: $4,200 at 27% APR → $4,780 in interest at minimums over 9 years\nCard B: $7,800 at 22% APR → $6,230 in interest at minimums over 11 years\nCard C: $2,100 at 19% APR → $1,150 in interest at minimums over 6 years\n\nTotal debt: $14,100. Total interest at minimums: $12,160.\n\nSeeing this number - money paid for money already spent - typically produces the commitment that no motivational speech can.',
      `Categorizing your debts - secured vs. unsecured 🗂️\n\nSecured debts: backed by collateral that the lender can seize if you default.\n\nMortgage (collateral: your home). Auto loan (collateral: your vehicle). Secured personal loan or HELOC.\n\nConsequence of default: lender repossesses the asset. Missing mortgage payments → foreclosure. Missing auto payments → repossession. These are your highest-priority minimum payments.\n\nUnsecured debts: no collateral. Lender\'s recourse is collections, lawsuits, and credit damage.\n\nCredit cards, personal loans, medical debt, student loans.\n\nNever default on secured debt to pay unsecured debt.`,
      'The debt inventory as a living document 📅\n\nYour debt inventory should be updated monthly - not created once and filed away.\n\nMonthly updates capture: balance reduction from payments made, interest accrued, progress toward payoff milestones.\n\nThe most effective format: a simple spreadsheet updated on the same date each month. Takes 5–10 minutes. Provides the data for every strategic decision.\n\nFree tools: unbury.me (visual debt payoff tracker), Vertex42 debt payoff spreadsheets (free templates).\n\nThe psychological function: watching balances decrease month by month provides consistent motivational reinforcement. Make your progress visible. Invisible progress is demotivating.',
    ],
    quiz: [
      { q: 'Where can you find all of your federal student loan information in one place?', options: ['Your university\'s financial aid office website', 'studentaid.gov - all federal loans listed with current balances and rates', 'The Department of Treasury\'s consumer portal', 'Your credit report at AnnualCreditReport.com only'], correct: 1 },
      { q: 'How is the monthly interest cost of a debt calculated?', options: ['APR multiplied by the original loan balance', 'Minimum payment divided by 12', 'Current balance multiplied by (APR divided by 12)', 'APR divided by the number of remaining payments'], correct: 2 },
      { q: 'What is the key difference between secured and unsecured debt in terms of default consequences?', options: ['Secured debt has lower interest rates; unsecured debt has higher rates', 'Secured debt default allows the lender to seize the collateral asset; unsecured debt default leads to collections and credit damage but no asset seizure', 'Unsecured debt must be paid first; secured debt can be delayed', 'Only secured debt appears on your credit report'], correct: 1 },
      { q: 'Why is the \'total interest at minimums\' calculation the most powerful motivational tool in debt repayment?', options: ['It is required by lenders to be disclosed on all statements', 'Seeing the full cost of future interest - money paid for money already spent - produces commitment that no motivational speech can', 'It qualifies you for hardship programs at a lower threshold', 'It reduces your calculated DTI ratio immediately'], correct: 1 },
      { q: 'How often should your debt inventory be updated?', options: ['Once when created, then only if a major life change occurs', 'Annually during your financial review', 'Monthly - capturing balance reductions, interest accrued, and progress toward milestones', 'Only when a debt is fully paid off'], correct: 2 },
    ],
  },
  {
    id: 3, title: 'The Debt Avalanche - Mathematically Optimal Repayment', icon: '🏔️',
    content: [
      'The debt avalanche is the mathematically superior debt repayment strategy - the one that minimizes total interest paid and eliminates debt in the shortest time when followed to completion 🏔️\n\nIf you have the discipline to stay the course even when wins feel distant, the avalanche rewards you financially more than any other method.',
      `How the avalanche works - the complete mechanics 📊\n\nStep 1: List all debts ordered from highest APR to lowest APR.\nStep 2: Calculate your total minimum payments across all debts.\nStep 3: Determine your monthly debt payment budget (minimums + any extra).\nStep 4: Pay the minimum on every debt except the one with the highest APR.\nStep 5: Direct every available dollar above minimums to the highest-APR debt.\nStep 6: When the highest-APR debt is paid off, add its entire payment to the next highest-APR debt. This is the \'roll.\'\nStep 7: Continue rolling payments up the list until all debts are eliminated.`,
      `The avalanche illustrated - a complete example 💵\n\nDebt portfolio:\nCard A: $5,000 at 28% APR, $120 minimum\nCard B: $9,000 at 21% APR, $200 minimum\nCard C: $3,500 at 16% APR, $85 minimum\nPersonal loan: $7,000 at 11% APR, $160 minimum\n\nMonthly budget: $865 ($300 extra). Avalanche order: Card A → Card B → Card C → Personal loan.\n\nMonth 1–13: $300 extra to Card A. Card A paid off in ~13 months.\nMonth 14: Card A\'s $120 + $300 extra = $420 rolling to Card B.\n\nTotal interest paid with avalanche: ~$8,700. Debt-free: ~month 40.`,
      'The avalanche vs. alternatives - the interest savings quantified 🧮\n\nUsing the same example:\n\nAvalanche (highest rate first): ~$8,700 total interest, debt-free ~month 40.\nSnowball (smallest balance first): ~$9,400 total interest, debt-free ~month 41. Difference: $700 more interest.\nMinimum payments only: ~$18,200 total interest, debt-free ~month 92.\n\nThe avalanche advantage over snowball is typically $500–3,000 in savings.\n\nThe avalanche advantage over minimum payments is enormous - typically $5,000–15,000+ in interest savings and years of time reclaimed.\n\nThe enemy is minimum-payment complacency, not the choice between avalanche and snowball.',
      'When the avalanche is the right choice ✅\n\nThe avalanche is optimal for:\n\nPeople who are mathematically motivated - you find satisfaction in optimization, not just in wins.\n\nLarge, similar-sized balances - when debts are similar in size, the snowball provides fewer distinct wins.\n\nHigh-interest-rate spread - when the highest-rate debt is significantly more expensive than others (28% vs. 12%), attacking it first provides dramatic savings.\n\nPeople who track numbers closely - if you watch your debt inventory monthly and find motivation in declining interest costs, the avalanche feeds that motivation naturally.',
      `The avalanche discipline challenge - and how to maintain it 💪\n\nThe avalanche\'s psychological weakness: if your highest-rate debt is also your largest balance, you may go 12–24 months without a complete account payoff.\n\nStrategies to maintain momentum:\n\nTrack monthly interest saved: calculate how much less you paid in interest this month vs. the minimum-only scenario.\n\nCalculate your payoff date and update it monthly: as balances fall, your payoff date moves closer.\n\nCreate sub-milestones: celebrate when the target debt hits $4,000, $3,000, $2,000, $1,000.\n\nVisualize the end date: post your projected debt-free date somewhere visible.`,
      `The avalanche tracking spreadsheet - your month-by-month roadmap 📅\n\nA proper avalanche tracking spreadsheet should show:\n\nFor each debt: current balance, APR, minimum payment, this month\'s extra payment, new balance after payment.\n\nSummary row: total debt, total monthly payment, total interest paid to date, total interest remaining, projected debt-free date.\n\nThe projected debt-free date should update automatically as balances change.\n\nFree resource: Vertex42.com offers a free Debt Reduction Calculator spreadsheet that supports the avalanche method with automatic calculations and payoff date projection.\n\nKey habit: update the spreadsheet on the same date each month.`,
    ],
    quiz: [
      { q: 'In the debt avalanche, what determines which debt receives the extra payment each month?', options: ['The smallest current balance', 'The debt with the highest APR - regardless of balance size', 'The debt with the largest minimum payment', 'The debt closest to its payoff date'], correct: 1 },
      { q: 'What is the \'roll\' in the debt avalanche, and why is it critical?', options: ['Rolling over debt to a new credit card for a lower rate', 'When a paid-off debt\'s entire payment is added to the next target - dramatically accelerating the next payoff', 'Automatically rolling minimum payments to principal only', 'The process of rolling debt from unsecured to secured status'], correct: 1 },
      { q: 'In the illustrated example, approximately how much total interest does the avalanche save compared to minimum payments only?', options: ['About $700', 'About $3,000', 'About $9,500', 'About $18,200'], correct: 2 },
      { q: 'What is the avalanche\'s primary psychological weakness?', options: ['It requires opening new credit accounts', 'The interest calculations are too complex for most people', 'If the highest-rate debt is also the largest balance, you may go 12–24 months without a complete account payoff', 'It requires a minimum credit score of 700 to implement'], correct: 2 },
      { q: 'Which person is BEST suited for the debt avalanche method?', options: ['Someone who has tried debt payoff before and quit without completing it', 'Someone with many small debts of similar interest rates', 'A mathematically motivated person with high-rate debt significantly more expensive than other debts', 'Someone with a single large debt and no other obligations'], correct: 2 },
    ],
  },
  {
    id: 4, title: 'The Debt Snowball - Momentum-Driven Repayment', icon: '⛄',
    content: [
      'The debt snowball is the psychologically powerful repayment strategy - the one that generates momentum through early wins and produces the highest real-world completion rates ⛄\n\nIt was popularized by Dave Ramsey but validated by behavioral finance research long before it became mainstream advice.\n\nFor many people, it is not just the better strategy - it is the only strategy they will actually complete.',
      'How the snowball works - the complete mechanics 📊\n\nStep 1: List all debts ordered from smallest current balance to largest, regardless of interest rate.\nStep 2: Calculate your total minimum payments.\nStep 3: Determine your monthly budget (minimums + extra).\nStep 4: Pay the minimum on every debt except the one with the smallest balance.\nStep 5: Direct every available dollar above minimums to the smallest balance debt.\nStep 6: When paid off, roll its entire payment to the next smallest balance.\nStep 7: Continue rolling - each payoff adds to the snowball.\n\nThe critical insight: the snowball gets larger with every payoff.',
      `The snowball illustrated - a complete example 💵\n\nSame debt portfolio reordered by balance:\nCard C: $3,500 at 16%, $85 minimum\nCard A: $5,000 at 28%, $120 minimum\nPersonal loan: $7,000 at 11%, $160 minimum\nCard B: $9,000 at 21%, $200 minimum\n\nMonthly budget: $865 ($300 extra). Snowball order: C → A → Personal loan → B.\n\nMonth 1–9: $300 extra to Card C. Card C paid off at month 9.\nMonth 10: Card C\'s $85 + $300 extra = $385 rolling to Card A.\nCard A paid off: ~month 20. Personal loan: ~month 30. Card B: ~month 41.\n\nFirst complete payoff: month 9. That\'s the key difference from the avalanche.`,
      `Why the snowball works - the behavioral science 🔬\n\nGoal gradient effect: people accelerate effort as they approach a goal. The snowball creates frequent goal proximity.\n\nProgress principle: research by Teresa Amabile shows that the single most motivating factor in sustained behavior change is making progress. The snowball maximizes perceived progress.\n\nCognitive load reduction: fewer accounts to manage reduces mental overhead.\n\nLoss aversion reframe: paying off an account eliminates a creditor from your life - this aligns with loss aversion psychology. You\'re not just gaining - you\'re removing a liability.`,
      `When the snowball is the right choice ✅\n\nThe snowball is optimal for:\n\nPeople who have attempted debt payoff before and quit - the snowball\'s early wins prevent the abandonment pattern.\n\nMany small debts alongside a few large ones - the quick wins build momentum before attacking larger targets.\n\nHigh financial anxiety - the psychological relief of eliminating accounts reduces anxiety.\n\nPeople who find motivation in wins rather than data - if seeing the number of creditors shrink is more satisfying than watching total interest decline, use the snowball.\n\nNew to debt repayment - early success builds the identity of \'someone who pays off debt.\'`,
      `The snowball\'s interest cost - and when it\'s worth paying 💡\n\nThe snowball costs more in interest than the avalanche - but the premium is often smaller than people assume.\n\nIn the example: $700 more in interest over 41 months = $17/month more than the avalanche.\n\nThe question: is $17/month worth the higher probability of completing the payoff journey?\n\nFor someone with a history of starting and abandoning debt payoff plans: yes - almost certainly.\n\nFor someone genuinely indifferent to method: the avalanche. When completion probability is equal, minimize interest.\n\nThe avalanche-snowball interest differential on real-world portfolios: typically $500–3,000 over the full payoff period.`,
      'Hybrid snowball-avalanche - the intelligent compromise 🔀\n\nFor many people, neither pure method is optimal. The hybrid approach provides psychological wins AND interest efficiency:\n\nPhase 1 - Quick wins (months 1–6): use the snowball on the 1–3 smallest balances. Get 1–2 complete payoffs quickly. Establish the habit.\n\nPhase 2 - Switch to avalanche: once momentum is established and the habit is formed, pivot to the highest-APR remaining debt.\n\nBest for: people with a mix of small and large debts who want both the motivational benefit of early wins and the interest efficiency of the avalanche on larger balances.\n\nKey: switch to avalanche after 2–3 complete payoffs or 3–6 months of consistent execution.',
    ],
    quiz: [
      { q: 'In the debt snowball, what is the single criterion for determining which debt is targeted first?', options: ['The debt with the highest interest rate', 'The debt with the smallest current balance - regardless of interest rate', 'The debt with the largest minimum payment', 'The oldest debt by account opening date'], correct: 1 },
      { q: 'In the snowball example, when does the first complete debt payoff occur?', options: ['Month 3', 'Month 9', 'Month 20', 'Month 41'], correct: 1 },
      { q: 'What is the \'goal gradient effect\' and how does the snowball exploit it?', options: ['People slow down as they approach a goal - the snowball compensates with increasing payments', 'People accelerate effort as they approach a goal - the snowball creates frequent goal proximity through small balance targets', 'Goals become harder to achieve as balances decrease', 'The gradient refers to the declining interest rate as balances are paid off'], correct: 1 },
      { q: 'In the illustrated example, what is the approximate additional interest cost of the snowball vs. the avalanche?', options: ['About $200', 'About $700', 'About $2,500', 'About $5,000'], correct: 1 },
      { q: 'When does the hybrid approach recommend switching from snowball to avalanche?', options: ['Immediately - always start with avalanche', 'After the largest balance is paid off', 'After 2–3 complete payoffs or 3–6 months of consistent execution - once the habit is proven', 'Only after a full year of snowball payments'], correct: 2 },
    ],
  },
  {
    id: 5, title: 'Balance Transfers and 0% APR Strategies', icon: '🔄',
    content: [
      'Balance transfer cards with 0% introductory APR periods are one of the most powerful tools available for debt elimination - and one of the most frequently misused 🔄\n\nUsed correctly, they can save thousands in interest and dramatically compress your payoff timeline.\n\nUsed incorrectly, they create additional high-interest debt after the promotional period expires.\n\nThis lesson is the complete balance transfer playbook.',
      'How balance transfers work - the mechanics 📋\n\nA balance transfer moves existing debt from a high-interest card to a new card with a 0% introductory APR period - typically 15 to 21 months.\n\nDuring the 0% period: every dollar you pay reduces the principal. Zero dollars are consumed by interest.\n\nBalance transfer fee: most cards charge 3–5% of the transferred amount upfront. On $8,000 transferred: $240–400 fee.\n\nCredit requirements: typically need a 670+ credit score.\n\nKey restriction: you cannot transfer balances between cards from the same issuer.',
      'The balance transfer math - when it unambiguously saves money 🧮\n\nScenario: $10,000 in credit card debt at 24% APR, paying $300/month.\n\nWithout transfer: 47 months to pay off → $4,040 in total interest.\n\nWith 0% balance transfer for 18 months, 3% fee:\nFee: $300 upfront. During 18 months: $300/month → balance at month 18 = ~$4,700.\n\nIf $4,700 is paid off at month 18: total cost = $300 fee. Interest savings: $3,740.\n\nBreak-even truth: the balance transfer almost always saves money unless you pay off the original debt faster than the 0% period.',
      'Top balance transfer cards - current best offers 🥇\n\nNote: rates and offers change - always verify current terms before applying.\n\nBest long 0% periods:\nWells Fargo Reflect: historically offered 21 months 0% APR, 5% transfer fee.\nCiti Simplicity: 21 months 0% APR, no late fees, 5% transfer fee.\n\nBest for low fees:\nDiscover it Balance Transfer: 18 months 0% APR, 3% fee.\n\nBankrate.com and NerdWallet.com provide current ranked lists of balance transfer offers updated in real time.',
      `The balance transfer execution protocol - step by step 🎯\n\nStep 1: Calculate your total transferable balance and verify the math.\nStep 2: Check your credit score. If above 670, proceed.\nStep 3: Apply for the balance transfer card.\nStep 4: Once approved, initiate the transfer through the new card\'s website.\nStep 5: Verify the transfer completed (2–7 business days). Continue paying the old card until confirmed.\nStep 6: Set up autopay immediately. Calculate: (Balance + Fee) ÷ Months in 0% period = required monthly payment.\nStep 7: Set a calendar alert for 30 days before the 0% period expires.`,
      'The common balance transfer mistakes - and how to avoid them 🚨\n\nMistake 1: Using the new card for new purchases. New purchases often have a higher APR. Keep the card strictly for the transferred balance.\n\nMistake 2: Missing a payment. Many cards void the 0% promotion with a single missed payment. Autopay eliminates this risk.\n\nMistake 3: Not paying off before expiration. The most common and costly mistake. Mark the expiration date visibly.\n\nMistake 4: Treating the old cards as available spending. Paying off a card creates available credit. Using it creates new debt alongside the transferred balance.',
      'Serial balance transfers - eliminating large debt over multiple cycles 🔁\n\nFor large debt balances that cannot be eliminated within a single 0% period, serial transfers are a legitimate strategy.\n\nHow it works: transfer $10,000 to a 0% card for 18 months. Pay as much as possible. At month 15 (before expiration), apply for a new 0% card and transfer the remaining balance.\n\nMath example: $15,000 debt. Transfer 1: 18 months, $600/month → $4,200 remaining. Transfer 2: $4,200 at 0%, $600/month → paid off at month 25.\n\nTotal fees: ~$750. Total interest: ~$0. Interest saved vs. 24% APR minimum payments: ~$12,000–15,000.\n\nCaution: requires credit score maintenance between transfers.',
    ],
    quiz: [
      { q: 'On a $10,000 balance transfer with a 3% fee and 0% APR for 18 months, what is the upfront balance transfer fee?', options: ['$100', '$200', '$300', '$500'], correct: 2 },
      { q: 'Why can you NOT transfer balances between cards from the same issuer?', options: ['Federal law prohibits same-issuer transfers', 'Same-issuer transfers trigger automatic penalty APR', 'Card issuers do not permit it - you must transfer to a different bank\'s card', 'Same-issuer transfers always include a 10% fee'], correct: 2 },
      { q: 'What monthly payment is required to pay off a $10,300 balance (after fee) during an 18-month 0% period?', options: ['About $300/month', 'About $572/month', 'About $700/month', 'About $850/month'], correct: 1 },
      { q: 'What is the single most important action to take immediately after a balance transfer is confirmed?', options: ['Close the original card immediately', 'Apply for another balance transfer card as backup', 'Set up autopay on the new card - a single missed payment can void the 0% promotion', 'Transfer the remaining limit to a savings account'], correct: 2 },
      { q: 'What is the \'Mistake 4\' trap in balance transfers?', options: ['Paying too much per month, depleting your emergency fund', 'Treating the paid-off original card as available spending credit - creating new debt alongside the transferred balance', 'Applying for the wrong type of balance transfer card', 'Initiating the transfer before the card arrives'], correct: 1 },
    ],
  },
  {
    id: 6, title: 'Debt Consolidation Loans - When They Help and When They Don\'t', icon: '🏦',
    content: [
      'Debt consolidation loans promise simplicity and lower rates - and they deliver on both, under the right conditions 🏦\n\nBut they are also one of the most misused debt tools: people consolidate, feel relieved, and recreate the debt they just eliminated.\n\nThis lesson gives you the complete, honest assessment of when consolidation accelerates payoff and when it simply moves debt around.',
      'How debt consolidation loans work 📋\n\nA debt consolidation loan is a personal loan used to pay off multiple existing debts - combining them into one monthly payment at a single interest rate.\n\nThe appeal:\nSimplification: multiple creditors, multiple due dates → one loan, one payment, one due date.\nRate reduction: if you qualify for a lower rate than your current debts, you save on interest.\nFixed payoff date: unlike credit cards with indefinite minimum payment cycles, consolidation loans have a specific payoff date.\n\nTypical terms: $1,000–$100,000, 2–7 years, fixed APR. Origination fees: 1–8%.',
      `The consolidation math test - required before proceeding 🧮\n\nDebt consolidation is only financially justified when the new loan\'s total cost is less than continuing current payments.\n\nExample:\nCurrent debt: $18,000 across three credit cards averaging 23% APR. Monthly minimums: $520. Total interest: $9,400 over 4 years.\n\nConsolidation: $18,000 at 12% APR for 48 months. Monthly payment: $474. Total interest: $4,752. Origination fee (2%): $360.\n\nTotal consolidation cost: $5,112. Savings: $4,288 in interest saved AND lower monthly payment.\n\nConclusion: consolidation is justified - but only if the credit cards are not used again.`,
      'The behavior trap - the reason consolidation often fails 🚨\n\nStudies consistently show that approximately 70% of people who consolidate credit card debt run up significant balances on those cards again within 2–3 years.\n\nThe result: they now have a consolidation loan AND new credit card debt - worse than before.\n\nWhy it happens: psychological relief from paying off the cards feels like problem solved. The underlying spending pattern is not addressed.\n\nThe required commitment: before consolidating, cut up or freeze the credit cards being paid off. The interest savings from the consolidation loan exceed any credit score impact from closing accounts.',
      `When consolidation genuinely accelerates payoff 🎯\n\nConsolidation is most valuable when:\n\nYour rate reduction is significant: moving from 22–28% APR to 10–14% APR produces real savings.\n\nYou have many accounts creating cognitive complexity: reducing from 7 creditors to 1 has genuine organizational value.\n\nYou are simultaneously implementing spending controls: freeze or close the credit cards. Build the emergency fund.\n\nYou have stable, sufficient income: consolidation loans require consistent monthly payments.\n\nYour credit score qualifies you for a meaningful rate: if your score only qualifies you for 20% APR and your cards are at 22%, the 2% savings don\'t justify the origination fee.`,
      'Debt consolidation vs. balance transfer - choosing the right tool 🔀\n\nBalance transfer:\nBest for: credit card debt under $20,000 with a strong credit score (670+). Provides 0% APR for 15–21 months - mathematically superior if the balance can be paid off in time.\n\nDebt consolidation loan:\nBest for: larger balances that cannot be eliminated within a balance transfer period. Multiple debt types. Longer payoff timelines (3–5 years).\n\nFor debt under $15,000 payable within 18 months: balance transfer often wins.\nFor debt over $25,000 over longer periods: consolidation loan often wins.',
      'Finding the best consolidation loan 🛒\n\nCredit unions: consistently offer 2–5% lower rates than banks for qualified members.\n\nOnline lenders - top options:\nLightStream: 6–25% APR, no origination fees, same-day funding. Best for excellent credit.\nSoFi: 8–25% APR, no origination fees, unemployment protection.\nMarcus by Goldman Sachs: 6–24% APR, no fees of any kind.\nDiscover Personal Loans: 7–25% APR, no origination fee.\n\nShopping protocol: use soft-inquiry pre-qualification at 3–5 lenders. Compare APR (not rate) - APR includes origination fees.',
    ],
    quiz: [
      { q: 'In the consolidation example, what are the total savings vs. the current credit card trajectory?', options: ['About $1,000', 'About $2,500', 'About $4,288', 'About $6,000'], correct: 2 },
      { q: 'What percentage of debt consolidators run up significant balances on their paid-off cards within 2–3 years?', options: ['About 20%', 'About 40%', 'About 55%', 'About 70%'], correct: 3 },
      { q: 'What is the most important behavioral action to take BEFORE or immediately after consolidating credit card debt?', options: ['Apply for a credit limit increase on the paid-off cards', 'Freeze or close the credit cards being paid off - prevent the available credit from becoming new spending', 'Transfer the cards to authorized user status only', 'Request a lower interest rate on the paid-off cards as backup'], correct: 1 },
      { q: 'For a balance under $15,000 payable within 18 months, which tool is typically superior?', options: ['Debt consolidation loan - more stable payments', 'Balance transfer card - 0% APR produces maximum interest savings for payable-within-period balances', 'HELOC - lowest possible interest rate', 'They are identical - choose based on personal preference'], correct: 1 },
      { q: 'Why do credit unions consistently offer better consolidation loan rates than banks?', options: ['Credit unions are federally subsidized for consumer lending', 'Credit unions are member-owned nonprofits that return profits to members through better rates and lower fees', 'Credit unions are exempt from federal lending regulations', 'Credit unions hold more collateral than banks'], correct: 1 },
    ],
  },
  {
    id: 7, title: 'Accelerating Payoff - Finding and Directing More Money', icon: '🚀',
    content: [
      'The speed of debt elimination is directly proportional to the amount directed at payoff beyond minimums 🚀\n\nThe math is unambiguous: doubling your monthly extra payment cuts your payoff timeline roughly in half and saves proportionally more in interest.\n\nThis lesson is the complete playbook for finding more money to direct at debt - from spending audits to income acceleration to windfall protocols.',
      `The spending audit - finding invisible money 🔍\n\nHow to conduct a spending audit:\n\nStep 1: Download 3 months of bank and credit card statements.\nStep 2: Categorize every transaction: Housing, Food (groceries), Food (dining/delivery), Transportation, Subscriptions, Entertainment, Shopping, Personal care.\nStep 3: For every discretionary category, ask: \'If this spending disappeared tomorrow, how much would my quality of life genuinely decline?\' Score 1–5.\nStep 4: Identify all transactions scoring 1–2. These are candidates for redirection.\n\nTypical findings: $50–150/month in unused subscriptions, $100–300/month in dining/delivery that could be reduced 50%, $50–200/month in impulse purchases. Total typical redirection: $200–500/month.`,
      `The subscription audit - the fastest $100/month ✂️\n\nComplete subscription audit process:\n\nCheck your credit card and bank statements for every recurring charge.\nCheck your phone\'s subscription management (iPhone: Settings → Apple ID → Subscriptions; Android: Play Store → Subscriptions).\nCheck PayPal, Amazon, and other platforms for recurring charges.\n\nApply the 30-day rule: if you haven\'t actively used a subscription in the past 30 days - cancel it today.\n\nCommon findings: 4–8 subscriptions no longer actively used at $12–15 each = $50–120/month reclaimed.\n\nReinstatement policy: most subscriptions are easy to restart. Cancelling now doesn\'t mean forever - it means until the debt is paid.`,
      'The income acceleration strategies 💼\n\nHigh-value approach: overtime or additional shifts at your current employer. Immediate income at your existing rate.\n\nSkills monetization: freelancing or contract work in your professional field. Often the highest hourly rate available. Start with Upwork, Fiverr, LinkedIn.\n\nGig economy: Uber/Lyft, DoorDash, Instacart, TaskRabbit. Lower hourly rate but flexible and immediately accessible.\n\nSelling unused assets: electronics, furniture, clothing, sports equipment. A single apartment purge can produce $500–2,000.\n\nThe 100% rule: during the debt payoff period, commit all additional income beyond your regular paycheck directly to debt. Not 50%. Not 75%. 100%.',
      `Windfall protocols - capturing irregular income 💨\n\nWindfalls are irregular income events: tax refunds, bonuses, gifts, inheritance.\n\nThe windfall trap: without a pre-committed protocol, windfalls are absorbed into lifestyle spending within weeks. Research shows the majority of windfall money is spent within 6 months.\n\nThe pre-commitment solution: create a personal windfall policy before windfalls arrive:\n\'Tax refunds: 100% to debt until all high-interest debt is eliminated.\'\n\'Work bonuses: 75% to debt, 25% to a small reward.\'\n\nThe average U.S. tax refund is $3,200. At 100% application to $15,000 credit card debt at 22% APR, a single tax refund accelerates payoff by 10–12 months.`,
      `Bill reduction strategies - lowering fixed costs to free more for debt 📞\n\nYour fixed monthly costs are partially negotiable - and every dollar reduced is a permanent addition to your debt payoff accelerator.\n\nNegotiation targets:\nInternet service: call your provider and say: \'I\'m considering switching to [competitor]. What retention offers do you have?\' Success rate: 60–70%. Typical savings: $15–30/month.\n\nAuto insurance: get 3 competing quotes annually. Switching saves an average of $480/year.\n\nCell phone plan: compare to MVNOs (Mint Mobile, Visible, Cricket) - 40–60% lower cost than major carrier plans.\n\nTotal potential monthly savings: $75–200/month.`,
      'The payment frequency trick - bi-weekly payments 📅\n\nOne of the simplest and most underused acceleration strategies: switching from monthly to bi-weekly debt payments.\n\nHow it works: instead of making one full payment per month, make half-payments every two weeks.\n\n12 months × 1 payment = 12 payments per year.\n52 weeks ÷ 2 = 26 bi-weekly payments per year = 13 full monthly-equivalent payments.\n\nResult: one extra full payment per year at no additional perceived sacrifice.\n\nOn $10,000 at 20% APR with $300/month: monthly → 48 months, $4,385 interest. Bi-weekly → 44 months, $3,890 interest. Savings: 4 months and $495.\n\nNote: verify your lender accepts bi-weekly payments and applies them to principal correctly.',
    ],
    quiz: [
      { q: 'What is the \'100% rule\' for additional income during the debt payoff period?', options: ['Pay 100% of your income toward debt and live on credit', 'Direct 100% of all income beyond your regular paycheck entirely to debt payoff', 'Spend 100 days on a spending freeze', 'Reduce spending by 100% in any category you identify as low value'], correct: 1 },
      { q: 'What is the 30-day rule applied during a subscription audit?', options: ['Wait 30 days before cancelling any subscription to ensure it\'s not needed', 'Cancel any subscription not actively used in the past 30 days - it can easily be reinstated later', 'Review all subscriptions every 30 days regardless of usage', 'Keep subscriptions for at least 30 days after the billing cycle to avoid fees'], correct: 1 },
      { q: 'How does the bi-weekly payment strategy create one extra payment per year?', options: ['Bi-weekly payments accrue interest at a lower rate', 'Lenders apply bi-weekly payments faster, reducing principal sooner', '52 weeks ÷ 2 = 26 bi-weekly half-payments = 13 full monthly equivalents vs. 12 monthly payments', 'Banks provide a bonus payment credit for bi-weekly customers'], correct: 2 },
      { q: 'What is the average U.S. tax refund, and how many months of payoff acceleration can it provide on $15,000 in debt at 22% APR?', options: ['$1,200 refund - about 3 months acceleration', '$2,500 refund - about 6 months acceleration', '$3,200 refund - about 10–12 months acceleration', '$5,000 refund - about 18 months acceleration'], correct: 2 },
      { q: 'What is the typical success rate for calling your internet provider to negotiate a lower rate?', options: ['About 20–30%', 'About 40–50%', 'About 60–70%', 'About 85–95%'], correct: 2 },
    ],
  },
  {
    id: 8, title: 'Negotiating with Creditors - Strategies Most People Never Use', icon: '📞',
    content: [
      'Most people in debt never call their creditors to negotiate - and as a result, they pay far more in interest, fees, and total debt than necessary 📞\n\nCreditors have more flexibility than they advertise. Hardship programs, rate reductions, fee waivers, and settlement options exist - but only for those who ask.\n\nThis lesson gives you the specific scripts, strategies, and expectations for every type of creditor negotiation.',
      `Interest rate reduction requests - the call most people skip 📉\n\nCalling your credit card issuer and asking for a lower interest rate is one of the highest-ROI financial calls available.\n\nSuccess rate: approximately 20–40% of callers receive some rate reduction on the first call.\n\nThe script: \'I\'ve been a customer for [X years] and have always paid on time. I\'m working to pay down my balance and I\'d like to request an interest rate reduction. I\'ve received offers from other cards at [lower rate]. Can you match or beat that?\'\n\nOn $8,000 at 24% APR: a 3% rate reduction saves $240/year in interest - automatically, permanently, with one 10-minute call.`,
      `Hardship programs - the safety valve most people don\'t know exists 🆘\n\nEvery major credit card issuer and most lenders have hardship programs for customers experiencing genuine financial difficulty.\n\nWhat hardship programs typically offer:\nTemporary interest rate reduction - sometimes to 0% for 6–12 months.\nReduced minimum payments.\nFee waivers.\nPayment deferral - 1–3 months postponed.\n\nWhen to call: before you miss a payment - not after. Proactive contact produces far better outcomes.\n\nThe script: \'I\'m experiencing a financial hardship due to [situation] and I want to work with you to continue paying my debt. What hardship assistance programs do you offer?\'`,
      'Goodwill adjustments - removing isolated negative marks 💌\n\nIf you have an isolated late payment after an otherwise excellent history, a goodwill deletion request may remove it from your credit report.\n\nWho to contact: the original creditor - not the credit bureau. The creditor reported it; only they can request its removal.\n\nThe goodwill letter elements:\nAcknowledge the late payment - do not dispute a legitimate mark.\nExplain the specific circumstances.\nHighlight your otherwise excellent history.\nRequest deletion as a goodwill gesture.\n\nSuccess rate: 20–50% for genuinely isolated incidents. Higher for long-standing customers.\n\nIf denied: the mark falls off naturally after 7 years.',
      'Debt settlement - the last-resort negotiation tool ⚖️\n\nDebt settlement is negotiating with a creditor to accept less than the full amount owed as complete payment.\n\nTypical settlement amounts: 40–60 cents on the dollar for unsecured debt in collections.\n\nWhen settlement is appropriate: when you cannot make any payment on a debt already significantly delinquent or in collections. When the alternative is bankruptcy.\n\nThe serious consequences:\nCredit score damage: severe and lasting. A settlement notation remains for 7 years.\nTax liability: debt forgiven is typically reported as income on a 1099-C.\n\nThe settlement protocol: get the settlement agreement in writing before making any payment.',
      'Nonprofit credit counseling - professional debt negotiation support 🤝\n\nNonprofit credit counseling agencies (NFCC members) provide professional debt management services.\n\nDebt Management Plan (DMP):\nYou make one monthly payment to the agency. They distribute it to creditors. They negotiate reduced interest rates (often to 6–10%). The plan typically runs 3–5 years.\n\nCost: $25–75/month - dramatically less than the interest savings from reduced rates.\n\nLegitimacy check: always verify NFCC membership at nfcc.org.\n\nAvoid: for-profit debt settlement companies that charge 15–25% of enrolled debt and often produce worse outcomes than self-managed payoff.',
      `The complete negotiation call preparation checklist 📋\n\nBefore calling any creditor to negotiate:\n\nKnow your numbers: current balance, current APR, payment history.\n\nKnow your ask: specifically what you want - rate reduction, hardship plan, fee waiver, or settlement.\n\nKnow your alternatives: what are you prepared to do if they decline?\n\nPrepare your circumstance statement: one brief, truthful sentence explaining your situation.\n\nTime your call: midweek, midday often reaches more senior representatives.\n\nDocument everything: write down the representative\'s name, date and time of call, and exactly what was agreed. Follow up any verbal agreement with a written confirmation request.`,
    ],
    quiz: [
      { q: 'What is the approximate success rate for requesting a credit card interest rate reduction on the first call?', options: ['About 5–10%', 'About 20–40%', 'About 60–70%', 'About 85–90%'], correct: 1 },
      { q: 'When is the optimal time to call about a hardship program - before or after missing a payment?', options: ['After missing 3 payments - creditors take you more seriously then', 'Before you miss any payment - proactive contact produces far better outcomes than reactive contact after default', 'Only after receiving a collections notice', 'Timing does not matter - outcomes are identical'], correct: 1 },
      { q: 'Who should you contact to request a goodwill deletion of an isolated late payment?', options: ['The credit bureau (Equifax, Experian, or TransUnion)', 'The CFPB consumer complaint portal', 'The original creditor - only they can request removal of what they reported', 'A nonprofit credit counselor'], correct: 2 },
      { q: 'What is the tax consequence of debt settlement on a forgiven balance?', options: ['No tax consequence - forgiven debt is not income', 'The forgiven amount is typically reported as taxable income on a 1099-C - you may owe taxes on it', 'Only the interest portion of forgiven debt is taxable', 'Settlement triggers a one-time 10% federal tax penalty'], correct: 1 },
      { q: 'What is a Debt Management Plan (DMP) and what does it typically cost per month?', options: ['A government program that reduces debt by 50% - free to enroll', 'A nonprofit credit agency service that negotiates reduced interest rates and manages one consolidated payment - typically $25–75/month', 'A bank consolidation product requiring a minimum $10,000 balance', 'A self-directed spreadsheet system with no third-party involvement'], correct: 1 },
    ],
  },
  {
    id: 9, title: 'Your Complete Debt Repayment Plan - From Today to Debt Free', icon: '🗺️',
    content: [
      'You now have A+ knowledge of every debt repayment strategy, tool, and technique available 🗺️\n\nThe avalanche. The snowball. The hybrid. Balance transfers. Consolidation loans. Spending audits. Income acceleration. Windfall protocols. Creditor negotiation. Nonprofit DMP.\n\nThis final lesson assembles everything into one complete, personalized, immediately executable plan - your roadmap from today to the day you make your final debt payment.',
      `Step 1: Complete your debt inventory - right now 📋\n\nOpen a spreadsheet or paper. For every debt:\nCreditor | Balance | APR | Minimum Payment | Monthly Interest Cost | Total Interest at Minimums\n\nCalculate your total debt, total minimum payments, and total interest you\'ll pay if you only make minimums.\n\nThis number - the total interest at minimums - is your most powerful motivational tool. Look at it. Remember it. Let it drive your decisions.\n\nThen calculate what happens with an extra $200/month. An extra $500/month. Your projected payoff date shortens dramatically with each additional dollar.`,
      'Step 2: Choose your strategy - honest self-assessment 🎯\n\nAnswer these three questions:\n\n1. Have you started a debt payoff plan before and not completed it?\nYes → Start with the snowball. Build the completion habit before optimizing for math.\n\n2. Is your highest-rate debt also your largest balance?\nYes → Consider the hybrid. One quick snowball win first, then avalanche on the big target.\n\n3. Do you have credit card debt above 15% APR and a credit score above 670?\nYes → Explore balance transfer options immediately.\nYes but credit score 580–669 → Explore consolidation loans or credit union personal loans first.',
      'Step 3: Maximize your monthly accelerator 💪\n\nYour accelerator is the monthly amount above minimums directed at your target debt.\n\nAction items this week:\nConduct the subscription audit: cancel every subscription unused in 30 days.\nConduct the spending audit: identify 3 discretionary categories to reduce.\nCall your highest-rate creditor: request an interest rate reduction. Takes 10 minutes.\nExplore a balance transfer: if applicable, apply for a 0% APR card this week.\nIdentify one income acceleration opportunity.\n\nCalculate your new accelerator: every dollar you find multiplies. $300/month extra on $15,000 at 22% APR saves 18 months and $5,200 in interest vs. minimums only.',
      'Step 4: Build your accountability and tracking system 📊\n\nDebt payoff without a tracking system relies on willpower alone - a finite and unreliable resource.\n\nYour tracking system needs three elements:\n\nA visual tracker: a spreadsheet or Unbury.me showing your total debt declining month by month. Update on the same date every month.\n\nA defined payoff date: use Unbury.me or a debt payoff calculator. Write it down. Put it somewhere visible.\n\nAn accountability partner: tell one person you trust about your plan. Share your payoff date. Research shows this increases follow-through by 65%.',
      'The month-by-month execution framework 📅\n\nMonth 1: debt inventory complete. Autopay on all minimums. Strategy chosen. Accelerator maximized. Tracking system live.\n\nMonths 2–6: execute the plan. Direct every extra dollar to the target. First payoff if using snowball.\n\nMonths 6–12: first major milestone reached. Rolled payment increasing accelerator. Mid-year review.\n\nMonths 12–24: significant debts eliminated. Snowball is large. Payoff date feels real.\n\nDebt-free day: the final payment. Acknowledge it fully. The money that was paying 22–28% APR is now available to build wealth at 8–10%. The mathematical swing is 33 percentage points per year on every freed dollar.',
      'The debt-free financial system - what you build next 🌊\n\nFreed cash flow → emergency fund to full 3–6 months (if not already complete).\n\nEmergency fund complete → maximize retirement contributions: 401(k) to employer match, then Roth IRA to annual limit, then 401(k) to maximum.\n\nRetirement maximized → taxable investing in index funds.\n\nThe wealth acceleration math: someone who pays off $30,000 in debt at 22% APR and redirects the freed $800/month to an 8% index fund:\nAfter 10 years: $139,000.\nAfter 20 years: $471,000.\nAfter 30 years: $1,168,000.\n\nFrom $30,000 in consumer debt to over $1 million in investment assets - at an ordinary 8% return, from an ordinary freed monthly payment.',
    ],
    quiz: [
      { q: 'If you have tried and quit a debt payoff plan before, which strategy should you start with and why?', options: ['The avalanche - force yourself to be mathematically optimal this time', 'The snowball - build the completion habit through early wins before optimizing for math', 'Debt settlement - reduce the total balance before choosing a method', 'A consolidation loan - simplify first, then choose a method'], correct: 1 },
      { q: 'What should you do in the first week of executing your debt repayment plan?', options: ['Pay off the smallest debt in full immediately', 'Cancel all subscriptions, reduce spending in 3 categories, call your highest-rate creditor for a rate reduction, and set up autopay on all minimums', 'Open a new credit card for balance transfers before doing anything else', 'Consolidate all debt into a single personal loan immediately'], correct: 1 },
      { q: 'What is the mathematical swing between paying 25% APR on debt vs. earning 8% on investments?', options: ['17 percentage points per year on every freed dollar', '25 percentage points per year', '33 percentage points per year on every freed dollar', '8 percentage points per year'], correct: 2 },
      { q: 'What does $800/month redirected from debt payments to an 8% index fund investment grow to after 30 years?', options: ['About $288,000', 'About $471,000', 'About $750,000', 'About $1,168,000'], correct: 3 },
      { q: 'After becoming debt-free, what is the correct order of the next financial priorities?', options: ['Immediately invest everything in the stock market', 'Emergency fund to 3–6 months → maximize 401(k) to match → Roth IRA to limit → 401(k) to maximum → taxable investing', 'Pay off mortgage first → then start investing', 'Buy a home immediately with the freed cash flow'], correct: 1 },
    ],
  },
];

function loadSaved() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const p = JSON.parse(raw);
    return { currentLessonIdx: p.currentLessonIndex || 0, completedLessons: new Set(p.completedLessons || []), coinsMigrated: Boolean(p.coinsMigrated) };
  } catch (_) { return null; }
}

function persistState(currentLessonIdx, completedLessons, coinsMigrated) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ currentLessonIndex: currentLessonIdx, completedLessons: Array.from(completedLessons), coinsMigrated }));
  } catch (_) {}
}

function generateMasteryQuestions(fromIdx, toIdx) {
  const jumpDistance = toIdx - fromIdx;
  const totalQ = jumpDistance === 1 ? 5 : Math.min(12, jumpDistance * 3);
  const questions = [];
  for (let i = fromIdx; i < toIdx; i++) {
    const shuffled = [...LESSONS[i].quiz].sort(() => Math.random() - 0.5);
    const perLesson = Math.max(1, Math.ceil(totalQ / jumpDistance));
    shuffled.slice(0, perLesson).forEach(q => questions.push({ ...q, fromTitle: LESSONS[i].title }));
  }
  return questions.sort(() => Math.random() - 0.5).slice(0, totalQ);
}

export default function DebtRepaymentStrategiesSequentialPage() {
  const navigate = useNavigate();
  const { state, dispatch } = useAppContext();
  const tokens = state.profile.tokens || 0;
  const hearts = state.profile.hearts ?? MAX_HEARTS;
  const maxHearts = state.profile.maxHearts ?? MAX_HEARTS;

  const [initialized, setInitialized] = useState(false);
  const [currentLessonIdx, setCurrentLessonIdx] = useState(0);
  const [completedLessons, setCompletedLessons] = useState(new Set());
  const [coinsMigrated, setCoinsMigrated] = useState(false);
  const [view, setView] = useState('overview');
  const [slideIdx, setSlideIdx] = useState(0);
  const [quizQIdx, setQuizQIdx] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [quizScore, setQuizScore] = useState(0);
  const [quizDone, setQuizDone] = useState(false);
  const [heartShopOpen, setHeartShopOpen] = useState(false);
  const [selectedHeartQty, setSelectedHeartQty] = useState(1);
  const [mastery, setMastery] = useState(null);

  useEffect(() => {
    const saved = loadSaved();
    if (saved) { setCurrentLessonIdx(saved.currentLessonIdx); setCompletedLessons(saved.completedLessons); setCoinsMigrated(saved.coinsMigrated); }
    setInitialized(true);
  }, []);

  useEffect(() => {
    if (!initialized) return;
    persistState(currentLessonIdx, completedLessons, coinsMigrated);
  }, [initialized, currentLessonIdx, completedLessons, coinsMigrated]);

  function getProgressIdx() {
    for (let i = 0; i < LESSONS.length; i++) { if (!completedLessons.has(LESSONS[i].id)) return i; }
    return LESSONS.length;
  }

  function getLessonState(idx) {
    const lesson = LESSONS[idx];
    if (completedLessons.has(lesson.id)) return 'completed';
    if (idx === 0 || completedLessons.has(LESSONS[idx - 1]?.id)) return 'current';
    return 'locked';
  }

  function selectLesson(idx) {
    const st = getLessonState(idx);
    if (st !== 'locked') { setCurrentLessonIdx(idx); setView('overview'); return; }
    const progressIdx = getProgressIdx();
    const jumpDistance = idx - progressIdx;
    if (jumpDistance <= 0) return;
    const questions = generateMasteryQuestions(progressIdx, idx);
    setMastery({ phase: 'popup', targetIdx: idx, progressIdx, jumpDistance, maxReward: jumpDistance * SKIP_COIN_PER_LESSON, questions, qIdx: 0, selectedAnswer: null, score: 0, done: false, coinsEarned: 0 });
  }

  function startMasteryQuiz() { setMastery(m => ({ ...m, phase: 'quiz' })); }

  function handleMasteryAnswer(optIdx) {
    if (mastery.selectedAnswer !== null) return;
    const isCorrect = optIdx === mastery.questions[mastery.qIdx].correct;
    if (!isCorrect) {
      dispatch({ type: 'ADJUST_HEARTS', payload: { amount: -1 } });
      if (Math.max(0, hearts - 1) === 0) setTimeout(() => { setMastery(null); setView('lockout'); }, 1200);
    }
    setMastery(m => ({ ...m, selectedAnswer: optIdx, score: m.score + (isCorrect ? 1 : 0) }));
  }

  function nextMasteryQuestion() {
    const { qIdx, questions, score, targetIdx, progressIdx, maxReward } = mastery;
    if (qIdx < questions.length - 1) { setMastery(m => ({ ...m, qIdx: m.qIdx + 1, selectedAnswer: null })); return; }
    const pct = score / questions.length;
    const passed = pct >= MASTERY_PASS_PCT;
    const coinsEarned = passed ? Math.round(maxReward * pct) : 0;
    if (passed) {
      const newCompleted = new Set(completedLessons);
      for (let i = progressIdx; i < targetIdx; i++) newCompleted.add(LESSONS[i].id);
      setCompletedLessons(newCompleted);
      setCurrentLessonIdx(targetIdx);
      dispatch({ type: ACTIONS.CLAIM_SEQUENTIAL_REWARD, payload: { key: `${PAGE_KEY}::mastery-${progressIdx}-${targetIdx}`, tokens: coinsEarned, xp: score * 12 } });
    }
    setMastery(m => ({ ...m, phase: 'result', done: true, passed, coinsEarned, pct: Math.round(pct * 100) }));
  }

  function closeMastery() { if (mastery?.passed) setView('overview'); setMastery(null); }
  function startSlideshow() { setSlideIdx(0); setView('slideshow'); }
  function startQuiz() { setQuizQIdx(0); setSelectedAnswer(null); setQuizScore(0); setQuizDone(false); setView('quiz'); }

  function handleAnswerSelect(optIdx) {
    if (selectedAnswer !== null) return;
    const isCorrect = optIdx === LESSONS[currentLessonIdx].quiz[quizQIdx].correct;
    setSelectedAnswer(optIdx);
    if (isCorrect) {
      setQuizScore(s => s + 1);
      dispatch({ type: ACTIONS.CLAIM_SEQUENTIAL_REWARD, payload: { key: `${PAGE_KEY}::lesson-${lesson.id}::q${quizQIdx}`, tokens: COIN_PER_CORRECT } });
    } else {
      dispatch({ type: 'ADJUST_HEARTS', payload: { amount: -1 } });
      if (Math.max(0, hearts - 1) === 0) setTimeout(() => setView('lockout'), 1200);
    }
  }

  function nextQuestion() {
    const lesson = LESSONS[currentLessonIdx];
    if (quizQIdx < lesson.quiz.length - 1) { setQuizQIdx(i => i + 1); setSelectedAnswer(null); }
    else {
      setQuizDone(true);
      const newCompleted = new Set(completedLessons);
      newCompleted.add(lesson.id);
      setCompletedLessons(newCompleted);
      dispatch({ type: ACTIONS.CLAIM_SEQUENTIAL_REWARD, payload: { key: `${PAGE_KEY}::lesson-${lesson.id}::xp`, xp: quizScore * 10 } });
    }
  }

  function goToDashboard() {
    try {
      const key = 'memolearning_progress_v1';
      const raw = localStorage.getItem(key);
      const data = raw ? JSON.parse(raw) : { subjects: {} };
      data.activeSubject = 'finance';
      data.selectedCourse = data.selectedCourse || {};
      data.selectedCourse.finance = 'personal-finance';
      localStorage.setItem(key, JSON.stringify(data));
    } catch (_) {}
    navigate('/dashboard');
  }

  function nextLesson() {
    if (currentLessonIdx < LESSONS.length - 1) { setCurrentLessonIdx(i => i + 1); setView('overview'); }
    else goToDashboard();
  }

  function openHeartShop() { if (hearts >= maxHearts) return; setSelectedHeartQty(1); setHeartShopOpen(true); }

  function buyHearts(quantity = 1) {
    const heartsToAdd = Math.min(quantity, maxHearts - hearts);
    const cost = heartsToAdd * 5;
    if (heartsToAdd <= 0 || tokens < cost) return;
    dispatch({ type: 'ADJUST_HEARTS', payload: { amount: heartsToAdd } });
    dispatch({ type: 'ADJUST_TOKENS', payload: { amount: -cost } });
    setHeartShopOpen(false);
    if (view === 'lockout') setView('quiz');
  }

  const lesson = LESSONS[currentLessonIdx];
  const slides = [{ type: 'hook', icon: lesson.icon, title: lesson.title }, ...lesson.content.map(text => ({ type: 'content', text })), { type: 'cta' }];
  const progressIdx = getProgressIdx();
  const heartsNeeded = maxHearts - hearts;
  const maxAffordableHearts = Math.min(heartsNeeded, Math.floor(tokens / 5));

  return (
    <div style={{ background: '#f4f6f9', minHeight: '100vh', fontFamily: "'Inter', sans-serif" }}>
      <DashTopbar />

      {heartShopOpen && (
        <div onClick={() => setHeartShopOpen(false)} style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.45)', zIndex: 350, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 24 }}>
          <div onClick={e => e.stopPropagation()} style={{ background: '#fff', borderRadius: 20, padding: 28, width: '100%', maxWidth: 460, boxShadow: '0 24px 64px rgba(0,0,0,.22)' }}>
            <div style={{ textAlign: 'center', marginBottom: 22 }}>
              <div style={{ fontSize: 44, marginBottom: 8 }}>❤️</div>
              <h2 style={{ margin: 0, fontSize: 24, color: '#111827', fontWeight: 800 }}>Heart Shop</h2>
              <p style={{ marginTop: 8, color: '#6b7280', fontSize: 14 }}>Restore your hearts to keep playing.</p>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 18 }}>
              <div style={{ background: '#fef2f2', border: '1px solid #fecaca', borderRadius: 14, padding: 16, textAlign: 'center' }}>
                <div style={{ color: '#6b7280', fontSize: 12, fontWeight: 700, textTransform: 'uppercase', letterSpacing: .6, marginBottom: 6 }}>Current Hearts</div>
                <div style={{ color: '#b91c1c', fontSize: 24, fontWeight: 800 }}>{hearts}/{maxHearts}</div>
              </div>
              <div style={{ background: '#fef2f2', border: '1px solid #fecaca', borderRadius: 14, padding: 16, textAlign: 'center' }}>
                <div style={{ color: '#6b7280', fontSize: 12, fontWeight: 700, textTransform: 'uppercase', letterSpacing: .6, marginBottom: 6 }}>Your Tokens</div>
                <div style={{ color: '#991b1b', fontSize: 24, fontWeight: 800 }}>🪙 {tokens}</div>
              </div>
            </div>
            <div style={{ background: '#f9fafb', border: '1px solid #e5e7eb', borderRadius: 14, padding: 14, marginBottom: 18, textAlign: 'center', color: '#374151', fontWeight: 700 }}>1 Heart = 5 Tokens</div>
            {hearts >= maxHearts ? (
              <div style={{ background: '#fef2f2', border: '1px solid #fecaca', borderRadius: 14, padding: 14, color: '#7f1d1d', textAlign: 'center', fontWeight: 700, marginBottom: 18 }}>Your hearts are already full.</div>
            ) : (
              <>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(88px, 1fr))', gap: 10, marginBottom: 18 }}>
                  {Array.from({ length: heartsNeeded }, (_, i) => i + 1).map(qty => {
                    const disabled = tokens < qty * 5;
                    const selected = selectedHeartQty === qty;
                    return (
                      <button key={qty} onClick={() => !disabled && setSelectedHeartQty(qty)} disabled={disabled}
                        style={{ borderRadius: 12, padding: '12px 10px', border: selected ? '2px solid #b91c1c' : '1px solid #d1d5db', background: selected ? '#fef2f2' : '#fff', color: disabled ? '#9ca3af' : '#111827', cursor: disabled ? 'not-allowed' : 'pointer', fontWeight: 700 }}>
                        <div>{qty} ❤️</div>
                        <div style={{ fontSize: 12, marginTop: 4 }}>{qty * 5} tokens</div>
                      </button>
                    );
                  })}
                </div>
                {tokens < 5 && <div style={{ background: '#fef2f2', border: '1px solid #fecaca', borderRadius: 14, padding: 12, color: '#991b1b', textAlign: 'center', fontWeight: 600, marginBottom: 18 }}>Not enough tokens to buy hearts.</div>}
              </>
            )}
            <div style={{ display: 'flex', gap: 10 }}>
              <button onClick={() => setHeartShopOpen(false)} style={{ flex: 1, padding: '13px 0', background: '#f3f4f6', border: '1px solid #e5e7eb', borderRadius: 12, fontWeight: 700, color: '#374151', cursor: 'pointer' }}>Cancel</button>
              <button onClick={() => buyHearts(selectedHeartQty)} disabled={hearts >= maxHearts || maxAffordableHearts <= 0}
                style={{ flex: 1.2, padding: '13px 0', background: hearts >= maxHearts || maxAffordableHearts <= 0 ? '#d1d5db' : 'linear-gradient(135deg,#ef4444,#f87171)', border: 'none', borderRadius: 12, fontWeight: 800, color: '#fff', cursor: hearts >= maxHearts || maxAffordableHearts <= 0 ? 'not-allowed' : 'pointer' }}>
                Buy {selectedHeartQty} Heart{selectedHeartQty > 1 ? 's' : ''} ({selectedHeartQty * 5} tokens)
              </button>
            </div>
          </div>
        </div>
      )}

      {view === 'slideshow' && (
        <div style={{ position: 'fixed', inset: 0, background: 'linear-gradient(180deg,#b91c1c 0%,#dc2626 100%)', zIndex: 200, display: 'flex', flexDirection: 'column' }}>
          <div style={{ height: 4, background: 'rgba(255,255,255,.2)' }}><div style={{ height: '100%', background: '#fff', width: `${((slideIdx + 1) / slides.length) * 100}%`, transition: 'width .3s' }} /></div>
          <button onClick={() => setView('overview')} style={{ position: 'absolute', top: 16, right: 20, background: 'rgba(255,255,255,.2)', border: 'none', color: '#fff', borderRadius: '50%', width: 36, height: 36, cursor: 'pointer', fontSize: 20, zIndex: 201 }}>×</button>
          <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '60px 40px', textAlign: 'center' }}>
            {slides[slideIdx].type === 'hook' && <div><div style={{ fontSize: 64, marginBottom: 24 }}>{slides[slideIdx].icon}</div><h1 style={{ color: '#fff', fontSize: 'clamp(1.5rem,4vw,2.5rem)', fontWeight: 700, marginBottom: 16 }}>{slides[slideIdx].title}</h1><p style={{ color: 'rgba(255,255,255,.85)', fontSize: '1.1rem' }}>Let's dive in! 🚀</p></div>}
            {slides[slideIdx].type === 'content' && <div style={{ maxWidth: 600 }}><p style={{ color: '#fff', fontSize: 'clamp(1.1rem,2.5vw,1.4rem)', lineHeight: 1.65, whiteSpace: 'pre-line', fontWeight: 500 }}>{slides[slideIdx].text}</p></div>}
            {slides[slideIdx].type === 'cta' && <div><div style={{ fontSize: 64, marginBottom: 24 }}>🧠</div><p style={{ color: '#fff', fontSize: '1.4rem', fontWeight: 700, marginBottom: 24 }}>Ready to test what you learned?</p><button onClick={startQuiz} style={{ background: '#fff', color: '#b91c1c', border: 'none', borderRadius: 12, padding: '16px 48px', fontSize: '1.1rem', fontWeight: 700, cursor: 'pointer' }}>Take the Quiz →</button></div>}
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0 24px 32px' }}>
            <button onClick={() => setSlideIdx(i => Math.max(0, i - 1))} disabled={slideIdx === 0} style={{ background: 'rgba(255,255,255,.2)', border: 'none', color: '#fff', borderRadius: 8, padding: '10px 20px', cursor: slideIdx === 0 ? 'not-allowed' : 'pointer', opacity: slideIdx === 0 ? 0.4 : 1, fontWeight: 600 }}>‹ Back</button>
            {slideIdx < slides.length - 1 && <button onClick={() => setSlideIdx(i => i + 1)} style={{ background: 'rgba(255,255,255,.25)', border: 'none', color: '#fff', borderRadius: 8, padding: '10px 20px', cursor: 'pointer', fontWeight: 600 }}>Next ›</button>}
          </div>
        </div>
      )}

      {view === 'quiz' && (
        <div style={{ position: 'fixed', inset: 0, background: 'linear-gradient(180deg,#7f1d1d 0%,#b91c1c 100%)', zIndex: 200, display: 'flex', flexDirection: 'column' }}>
          <div style={{ height: 4, background: 'rgba(255,255,255,.2)' }}><div style={{ height: '100%', background: '#fff', width: `${((quizQIdx + 1) / lesson.quiz.length) * 100}%`, transition: 'width .3s' }} /></div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 20px' }}>
            <button onClick={() => setView('overview')} style={{ background: 'rgba(255,255,255,.2)', border: 'none', color: '#fff', borderRadius: '50%', width: 36, height: 36, cursor: 'pointer', fontSize: 18 }}>×</button>
            <div style={{ display: 'flex', gap: 12 }}>
              <span style={{ background: 'rgba(255,255,255,.2)', borderRadius: 20, padding: '6px 14px', color: '#fff', fontWeight: 700 }}>🪙 {tokens}</span>
              <span style={{ background: 'rgba(255,255,255,.2)', borderRadius: 20, padding: '6px 14px', color: '#fff', fontWeight: 700 }}>❤️ {hearts}</span>
            </div>
          </div>
          {!quizDone ? (
            <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px 24px' }}>
              <div style={{ maxWidth: 700, width: '100%' }}>
                <p style={{ color: 'rgba(255,255,255,.75)', fontSize: '0.9rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: 1, marginBottom: 16 }}>Question {quizQIdx + 1} of {lesson.quiz.length}</p>
                <h2 style={{ color: '#fff', fontSize: 'clamp(1.2rem,3vw,1.6rem)', fontWeight: 700, marginBottom: 32, lineHeight: 1.4 }}>{lesson.quiz[quizQIdx].q}</h2>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                  {lesson.quiz[quizQIdx].options.map((opt, i) => {
                    const answered = selectedAnswer !== null;
                    const correct = lesson.quiz[quizQIdx].correct;
                    let bg = '#fff', border = 'none', color = '#1f2937';
                    if (answered) {
                      if (i === correct) { bg = '#d1fae5'; border = '3px solid #10b981'; }
                      else if (i === selectedAnswer) { bg = '#fee2e2'; border = '3px solid #ef4444'; }
                    }
                    return <button key={i} onClick={() => handleAnswerSelect(i)} disabled={answered} style={{ background: bg, border: border || '2px solid transparent', borderRadius: 16, padding: '18px 22px', fontSize: '1rem', fontWeight: 500, cursor: answered ? 'default' : 'pointer', textAlign: 'left', color, boxShadow: '0 4px 12px rgba(0,0,0,.12)', transition: 'all .15s' }}>{opt}</button>;
                  })}
                </div>
                {selectedAnswer !== null && <button onClick={nextQuestion} style={{ marginTop: 28, background: '#fff', color: '#7f1d1d', border: 'none', borderRadius: 12, padding: '14px 48px', fontSize: '1rem', fontWeight: 700, cursor: 'pointer', display: 'block', margin: '28px auto 0' }}>{quizQIdx < lesson.quiz.length - 1 ? 'Next Question →' : 'See Results'}</button>}
              </div>
            </div>
          ) : (
            <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 24 }}>
              <div style={{ maxWidth: 500, width: '100%', textAlign: 'center' }}>
                <div style={{ fontSize: 72, marginBottom: 16 }}>{quizScore === lesson.quiz.length ? '🎉' : quizScore >= lesson.quiz.length * 0.6 ? '👍' : '📚'}</div>
                <h2 style={{ color: '#fff', fontSize: '2rem', fontWeight: 700, marginBottom: 8 }}>{quizScore}/{lesson.quiz.length} Correct</h2>
                <p style={{ color: 'rgba(255,255,255,.8)', fontSize: '1rem', marginBottom: 24 }}>+{quizScore * COIN_PER_CORRECT} coins earned!</p>
                <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
                  <button onClick={startQuiz} style={{ background: 'rgba(255,255,255,.2)', border: '2px solid rgba(255,255,255,.4)', color: '#fff', borderRadius: 10, padding: '12px 24px', fontWeight: 600, cursor: 'pointer' }}>Retry Quiz</button>
                  <button onClick={nextLesson} style={{ background: '#fff', color: '#7f1d1d', border: 'none', borderRadius: 10, padding: '12px 24px', fontWeight: 700, cursor: 'pointer' }}>{currentLessonIdx < LESSONS.length - 1 ? 'Next Lesson →' : 'Back to Dashboard'}</button>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {view === 'lockout' && (
        <div style={{ position: 'fixed', inset: 0, background: '#f9fafb', zIndex: 200, display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', textAlign: 'center', padding: 24 }}>
          <div style={{ fontSize: 80, opacity: .4, marginBottom: 24 }}>💔</div>
          <h2 style={{ fontSize: 28, color: '#111827', marginBottom: 12 }}>Out of Hearts!</h2>
          <p style={{ color: '#6b7280', fontSize: 16, marginBottom: 32 }}>You've run out of hearts. Earn more coins and try again.</p>
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', justifyContent: 'center' }}>
            {tokens >= 5 && hearts < maxHearts && <button onClick={openHeartShop} style={{ background: '#fbbf24', color: '#fff', border: 'none', borderRadius: 10, padding: '12px 24px', fontWeight: 700, cursor: 'pointer' }}>Buy 1 Heart (5 🪙)</button>}
            <button onClick={startQuiz} style={{ background: '#b91c1c', color: '#fff', border: 'none', borderRadius: 10, padding: '12px 24px', fontWeight: 700, cursor: 'pointer' }}>Retry</button>
            <button onClick={goToDashboard} style={{ background: '#f3f4f6', color: '#374151', border: '1px solid #e5e7eb', borderRadius: 10, padding: '12px 24px', fontWeight: 600, cursor: 'pointer' }}>← Dashboard</button>
          </div>
        </div>
      )}

      {mastery?.phase === 'popup' && (
        <div onClick={() => setMastery(null)} style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.55)', zIndex: 300, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 24 }}>
          <div onClick={e => e.stopPropagation()} style={{ background: '#fff', borderRadius: 20, padding: 32, maxWidth: 480, width: '100%', boxShadow: '0 24px 64px rgba(0,0,0,0.22)' }}>
            <div style={{ textAlign: 'center', marginBottom: 24 }}>
              <div style={{ fontSize: 48, marginBottom: 10 }}>🚀</div>
              <h2 style={{ fontSize: 22, fontWeight: 800, color: '#111827', marginBottom: 6 }}>Ready to Jump Ahead?</h2>
              <p style={{ color: '#6b7280', fontSize: 14, lineHeight: 1.5 }}>You're skipping <strong style={{ color: '#374151' }}>{mastery.jumpDistance} {mastery.jumpDistance === 1 ? 'section' : 'sections'}</strong>. Prove you know the material with a quick mastery check.</p>
            </div>
            <div style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: 12, padding: 16, marginBottom: 14 }}>
              <p style={{ fontSize: 13, fontWeight: 700, color: '#475569', marginBottom: 8, textTransform: 'uppercase', letterSpacing: 0.5 }}>What we'll cover</p>
              <ul style={{ margin: 0, paddingLeft: 20 }}>
                {Array.from({ length: mastery.jumpDistance }, (_, i) => <li key={i} style={{ color: '#374151', fontSize: 14, marginBottom: 4 }}>{LESSONS[mastery.progressIdx + i]?.title}</li>)}
              </ul>
            </div>
            <div style={{ background: 'linear-gradient(135deg,#fef2f2,#fecaca)', border: '1px solid #fca5a5', borderRadius: 12, padding: 14, marginBottom: 14, textAlign: 'center' }}>
              <p style={{ fontWeight: 700, color: '#991b1b', fontSize: 15 }}>🪙 Earn up to <strong>{mastery.maxReward} coins</strong> for skipping ahead!</p>
              <p style={{ fontSize: 12, color: '#b91c1c', marginTop: 3 }}>{mastery.questions.length} questions · need {Math.round(MASTERY_PASS_PCT * 100)}%+ to pass</p>
            </div>
            <div style={{ background: '#fef2f2', border: '1px solid #fecaca', borderRadius: 12, padding: 12, marginBottom: 24 }}>
              <p style={{ color: '#991b1b', fontSize: 13, fontWeight: 600 }}>⚠️ Wrong answers cost hearts. This is a high-stakes check.</p>
            </div>
            <div style={{ display: 'flex', gap: 10 }}>
              <button onClick={() => setMastery(null)} style={{ flex: 1, padding: '13px 0', background: '#f3f4f6', border: '1px solid #e5e7eb', borderRadius: 10, fontWeight: 600, cursor: 'pointer', color: '#374151', fontSize: 14 }}>Not Right Now</button>
              <button onClick={startMasteryQuiz} style={{ flex: 1.4, padding: '13px 0', background: 'linear-gradient(135deg,#b91c1c,#dc2626)', border: 'none', borderRadius: 10, fontWeight: 700, cursor: 'pointer', color: '#fff', fontSize: 14 }}>Start Mastery Check →</button>
            </div>
          </div>
        </div>
      )}

      {mastery?.phase === 'quiz' && (
        <div style={{ position: 'fixed', inset: 0, background: 'linear-gradient(180deg,#7f1d1d 0%,#b91c1c 100%)', zIndex: 300, display: 'flex', flexDirection: 'column' }}>
          <div style={{ height: 4, background: 'rgba(255,255,255,.15)' }}><div style={{ height: '100%', background: '#fca5a5', width: `${((mastery.qIdx + 1) / mastery.questions.length) * 100}%`, transition: 'width .3s' }} /></div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 20px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <button onClick={() => setMastery(null)} style={{ background: 'rgba(255,255,255,.15)', border: 'none', color: '#fff', borderRadius: '50%', width: 36, height: 36, cursor: 'pointer', fontSize: 18 }}>×</button>
              <span style={{ background: 'rgba(252,165,165,.25)', borderRadius: 20, padding: '5px 14px', color: '#fca5a5', fontSize: 13, fontWeight: 700 }}>🚀 MASTERY CHECK</span>
            </div>
            <div style={{ display: 'flex', gap: 10 }}>
              <span style={{ background: 'rgba(255,255,255,.15)', borderRadius: 20, padding: '6px 14px', color: '#fff', fontWeight: 700 }}>🪙 {tokens}</span>
              <span style={{ background: 'rgba(255,255,255,.15)', borderRadius: 20, padding: '6px 14px', color: '#fff', fontWeight: 700 }}>❤️ {hearts}</span>
            </div>
          </div>
          <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px 24px' }}>
            <div style={{ maxWidth: 700, width: '100%' }}>
              <p style={{ color: 'rgba(252,165,165,.8)', fontSize: '0.82rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: 1, marginBottom: 6 }}>From: {mastery.questions[mastery.qIdx]?.fromTitle}</p>
              <p style={{ color: 'rgba(255,255,255,.6)', fontSize: '0.9rem', fontWeight: 600, marginBottom: 16 }}>Question {mastery.qIdx + 1} of {mastery.questions.length}</p>
              <h2 style={{ color: '#fff', fontSize: 'clamp(1.15rem,3vw,1.55rem)', fontWeight: 700, marginBottom: 28, lineHeight: 1.4 }}>{mastery.questions[mastery.qIdx]?.q}</h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 13 }}>
                {mastery.questions[mastery.qIdx]?.options.map((opt, i) => {
                  const answered = mastery.selectedAnswer !== null;
                  const correct = mastery.questions[mastery.qIdx].correct;
                  let bg = '#fff', border = '2px solid transparent', color = '#1f2937';
                  if (answered) {
                    if (i === correct) { bg = '#d1fae5'; border = '3px solid #10b981'; }
                    else if (i === mastery.selectedAnswer) { bg = '#fee2e2'; border = '3px solid #ef4444'; }
                  }
                  return <button key={i} onClick={() => handleMasteryAnswer(i)} disabled={answered} style={{ background: bg, border, borderRadius: 14, padding: '16px 20px', fontSize: '1rem', fontWeight: 500, cursor: answered ? 'default' : 'pointer', textAlign: 'left', color, boxShadow: '0 4px 12px rgba(0,0,0,.15)', transition: 'all .15s' }}>{opt}</button>;
                })}
              </div>
              {mastery.selectedAnswer !== null && <button onClick={nextMasteryQuestion} style={{ marginTop: 28, background: '#fca5a5', color: '#7f1d1d', border: 'none', borderRadius: 12, padding: '14px 48px', fontSize: '1rem', fontWeight: 700, cursor: 'pointer', display: 'block', margin: '28px auto 0' }}>{mastery.qIdx < mastery.questions.length - 1 ? 'Next Question →' : 'See Results'}</button>}
            </div>
          </div>
        </div>
      )}

      {mastery?.phase === 'result' && (
        <div style={{ position: 'fixed', inset: 0, background: mastery.passed ? 'linear-gradient(180deg,#14532d,#166534)' : 'linear-gradient(180deg,#7f1d1d,#991b1b)', zIndex: 300, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 24 }}>
          <div style={{ maxWidth: 480, width: '100%', textAlign: 'center' }}>
            <div style={{ fontSize: 80, marginBottom: 16 }}>{mastery.passed ? '🎉' : '😔'}</div>
            <h2 style={{ color: '#fff', fontSize: '1.9rem', fontWeight: 800, marginBottom: 8 }}>{mastery.passed ? 'Mastery Achieved!' : 'Not Quite There'}</h2>
            <p style={{ color: 'rgba(255,255,255,.85)', fontSize: '1.1rem', marginBottom: 6 }}>{mastery.score}/{mastery.questions.length} correct ({mastery.pct}%)</p>
            {mastery.passed ? (
              <>
                <p style={{ color: 'rgba(255,255,255,.8)', marginBottom: 8 }}>You skipped <strong>{mastery.jumpDistance} {mastery.jumpDistance === 1 ? 'section' : 'sections'}</strong> ahead!</p>
                <div style={{ background: 'rgba(255,255,255,.15)', borderRadius: 14, padding: '14px 24px', marginBottom: 28, display: 'inline-block' }}>
                  <p style={{ color: '#fca5a5', fontWeight: 800, fontSize: '1.3rem' }}>🪙 +{mastery.coinsEarned} coins earned!</p>
                </div>
              </>
            ) : (
              <p style={{ color: 'rgba(255,255,255,.8)', marginBottom: 28 }}>Need {Math.round(MASTERY_PASS_PCT * 100)}%+ to skip ahead. Keep studying and try again!</p>
            )}
            <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
              {!mastery.passed && <button onClick={() => { const q = generateMasteryQuestions(mastery.progressIdx, mastery.targetIdx); setMastery(m => ({ ...m, phase: 'quiz', questions: q, qIdx: 0, selectedAnswer: null, score: 0, done: false })); }} style={{ background: 'rgba(255,255,255,.2)', border: '2px solid rgba(255,255,255,.4)', color: '#fff', borderRadius: 10, padding: '12px 24px', fontWeight: 600, cursor: 'pointer' }}>Try Again</button>}
              <button onClick={closeMastery} style={{ background: '#fff', color: mastery.passed ? '#166534' : '#991b1b', border: 'none', borderRadius: 10, padding: '12px 28px', fontWeight: 700, cursor: 'pointer' }}>{mastery.passed ? `Go to ${LESSONS[mastery.targetIdx]?.title} →` : 'Back to Course'}</button>
            </div>
          </div>
        </div>
      )}

      <div style={{ maxWidth: 1400, margin: '20px auto 0', display: 'grid', gridTemplateColumns: '320px 1fr', gap: 20, padding: '0 20px 20px', height: 'calc(100vh - 96px)' }}>
        <div style={{ background: '#fff', borderRadius: 12, padding: 24, boxShadow: '0 2px 8px rgba(0,0,0,.08)', border: '1px solid #e5e7eb', overflowY: 'auto' }}>
          <button onClick={goToDashboard} style={{ width: '100%', marginBottom: 16, padding: '10px 16px', background: '#f3f4f6', border: '1px solid #e5e7eb', borderRadius: 8, cursor: 'pointer', fontWeight: 600, color: '#374151' }}>← Back to Dashboard</button>
          <div style={{ background: 'linear-gradient(135deg,#fbbf24,#f59e0b)', borderRadius: 10, padding: 16, marginBottom: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10, boxShadow: '0 2px 8px rgba(245,158,11,.3)' }}>
            <span style={{ fontSize: 28 }}>🪙</span>
            <span style={{ color: '#fff', fontSize: 22, fontWeight: 700 }}>{tokens}</span>
          </div>
          <button onClick={openHeartShop} style={{ width: '100%', background: 'linear-gradient(135deg,#f87171,#ef4444)', borderRadius: 10, padding: 14, marginBottom: 20, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6, border: 'none', cursor: hearts < maxHearts ? 'pointer' : 'default' }}>
            <span style={{ color: '#fff', fontWeight: 600, fontSize: 14 }}>Hearts:</span>
            {Array.from({ length: maxHearts }, (_, i) => <span key={i} style={{ fontSize: 20, opacity: i < hearts ? 1 : 0.3, filter: i < hearts ? 'none' : 'grayscale(100%)' }}>❤️</span>)}
          </button>
          <h2 style={{ color: '#1f2937', fontSize: 18, fontWeight: 600, marginBottom: 16 }}>Topics</h2>
          {LESSONS.map((l, idx) => {
            const st = getLessonState(idx);
            const isActive = idx === currentLessonIdx;
            const isSkippable = st === 'locked' && (idx - progressIdx) >= 1;
            return (
              <div key={l.id} onClick={() => selectLesson(idx)} title={isSkippable ? '🚀 Click to skip ahead - mastery check required' : undefined}
                style={{ display: 'flex', alignItems: 'center', padding: '12px 16px', marginBottom: 8, borderRadius: 8, cursor: 'pointer', transition: 'all .2s', background: isActive ? '#b91c1c' : st === 'completed' ? '#fef2f2' : '#f9fafb', border: `1px solid ${isActive ? '#b91c1c' : st === 'completed' ? '#fecaca' : 'transparent'}`, opacity: st === 'locked' && !isSkippable ? 0.45 : 1, color: isActive ? '#fff' : '#374151' }}>
                <div style={{ width: 32, height: 32, borderRadius: '50%', flexShrink: 0, marginRight: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14, fontWeight: 700, background: isActive ? 'rgba(255,255,255,.25)' : st === 'completed' ? '#ef4444' : isSkippable ? '#fef2f2' : '#e5e7eb', color: isActive ? '#fff' : st === 'completed' ? '#fff' : isSkippable ? '#b91c1c' : '#6b7280' }}>
                  {st === 'completed' ? '✓' : isSkippable ? '🚀' : st === 'locked' ? '🔒' : idx + 1}
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <p style={{ margin: 0, fontWeight: 600, fontSize: 14, lineHeight: 1.3 }}>{l.title}</p>
                  {isSkippable && <p style={{ margin: '2px 0 0', fontSize: 11, color: '#b91c1c', fontWeight: 600 }}>Tap to skip ahead</p>}
                </div>
              </div>
            );
          })}
        </div>

        <div style={{ background: '#fff', borderRadius: 12, padding: 40, boxShadow: '0 2px 8px rgba(0,0,0,.08)', border: '1px solid #e5e7eb', overflowY: 'auto' }}>
          <div style={{ height: 6, background: '#f3f4f6', borderRadius: 3, marginBottom: 32, overflow: 'hidden' }}>
            <div style={{ height: '100%', background: '#b91c1c', width: `${(completedLessons.size / LESSONS.length) * 100}%`, transition: 'width .4s', borderRadius: 3 }} />
          </div>
          <div style={{ animation: 'fadeIn .4s ease' }}>
            <p style={{ color: '#6b7280', fontSize: 14, marginBottom: 8 }}>Debt Repayment Strategies → {lesson.title}</p>
            <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 24 }}>
              <span style={{ fontSize: 40 }}>{lesson.icon}</span>
              <h1 style={{ margin: 0, fontSize: 'clamp(1.4rem,3vw,2rem)', fontWeight: 700, color: '#111827' }}>{lesson.title}</h1>
            </div>
            <div style={{ background: '#f9fafb', borderRadius: 10, border: '1px solid #e5e7eb', padding: 24, marginBottom: 28 }}>
              <h3 style={{ fontSize: 16, fontWeight: 600, color: '#111827', marginBottom: 12 }}>What you'll learn:</h3>
              {lesson.content.map((para, i) => <p key={i} style={{ color: '#374151', fontSize: 15, lineHeight: 1.6, marginBottom: 10, whiteSpace: 'pre-line' }}>{para}</p>)}
            </div>
            <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap' }}>
              <button onClick={startSlideshow} style={{ background: '#b91c1c', color: '#fff', border: 'none', borderRadius: 8, padding: '13px 28px', fontSize: 16, fontWeight: 600, cursor: 'pointer' }}>
                {completedLessons.has(lesson.id) ? '▶ Review Lesson' : '▶ Start Lesson'}
              </button>
              {completedLessons.has(lesson.id) && <button onClick={startQuiz} style={{ background: '#f3f4f6', color: '#374151', border: '1px solid #e5e7eb', borderRadius: 8, padding: '13px 28px', fontSize: 16, fontWeight: 600, cursor: 'pointer' }}>Retake Quiz</button>}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
