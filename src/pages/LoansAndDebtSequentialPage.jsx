import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import DashTopbar from '../components/layout/DashTopbar.jsx';
import { useAppContext } from '../context/AppContext.jsx';
import { ACTIONS } from '../context/appReducer.js';

const STORAGE_KEY = 'loansAndDebtState';
const PAGE_KEY = 'pf-loans';
const MAX_HEARTS = 5;
const COIN_PER_CORRECT = 5;
const SKIP_COIN_PER_LESSON = 30;
const MASTERY_PASS_PCT = 0.6;

const LESSONS = [
  {
    id: 1, title: 'Understanding Debt - The Complete Framework', icon: '📚',
    content: [
      'Debt is the single most misunderstood financial instrument in everyday life 📚\n\nMillions of people treat all debt as equally bad - and miss out on wealth-building leverage.\n\nMillions of others treat all debt as equally acceptable - and destroy their financial futures with high-interest obligations.\n\nThe truth is more nuanced and far more empowering: debt is a tool. Understanding exactly how it works determines whether it builds or destroys wealth.',
      `The fundamental economics of debt 💵\n\nDebt is borrowed money with a promise to repay, plus interest.\n\nThe lender\'s profit: the interest rate charged, multiplied by the balance, over the loan term.\n\nThe borrower\'s cost: the same - interest paid is money transferred from your net worth to the lender\'s.\n\nThe critical question for every debt decision: does the benefit of having this money now exceed the total cost of the interest I\'ll pay to borrow it?\n\nFor a mortgage enabling homeownership and building equity: often yes.\n\nFor a credit card balance buying consumables already consumed: almost never.`,
      'Good debt vs. bad debt - the framework 🔀\n\nGood debt (used correctly): borrowed at low interest rates, used to acquire assets that appreciate in value or generate income, with a clear repayment plan.\n\nMortgages: borrow at 6–7%, acquire an asset that historically appreciates 3–5%/year, build equity through paydown.\n\nStudent loans: borrow to increase earning capacity. A degree that increases lifetime income by $500,000 justifies $40,000 in student loans.\n\nBusiness loans: borrow to invest in productive capacity that generates returns exceeding the interest cost.\n\nBad debt: borrowed at high interest rates to purchase depreciating assets or consumables. No long-term value creation.\n\nCredit card balances at 24% APR for lifestyle spending.\n\nAuto loans at 15%+ for vehicles that depreciate immediately.\n\nPayday loans at 400%+ APR for short-term cash flow gaps.',
      `The true cost of debt - what the math reveals 🧮\n\nDebt\'s true cost is almost always higher than the stated interest rate suggests.\n\nCredit card example: $5,000 at 24% APR, minimum payments only → 17 years to pay off → $7,300 in interest on a $5,000 balance. Total paid: $12,300.\n\nAuto loan example: $35,000 at 7% APR for 60 months → $6,518 in total interest. You paid $41,518 for a car worth perhaps $18,000 at loan payoff.\n\nMortgage example: $400,000 at 7% APR for 30 years → $558,035 in total interest. You paid $958,035 for a $400,000 home.\n\nThe lesson: always calculate the total cost (principal + all interest) of any debt before taking it on. The monthly payment is designed to obscure the true cost. The total cost reveals the reality.`,
      `Interest rate types - fixed vs. variable 📊\n\nFixed rate: the interest rate is locked for the life of the loan. Your payment is predictable. You are protected from rate increases.\n\nBest for: mortgages (long-term, rate certainty matters enormously over 30 years), personal loans, auto loans, and any loan where budgeting certainty is important.\n\nVariable rate (adjustable rate): the interest rate changes periodically based on a benchmark index (SOFR, Prime Rate). Your payment fluctuates.\n\nBest for: short-term loans you\'ll pay off before rates can rise significantly, or when variable rates are meaningfully below fixed rates and you can tolerate payment increases.\n\nHybrid ARM (Adjustable-Rate Mortgage): fixed for an initial period (5, 7, or 10 years), then converts to variable. Can be appropriate for homebuyers who plan to move within the fixed period.`,
      'The debt priority framework - which debts to attack first 🎯\n\nNot all debt repayment is equal. Strategic repayment order minimizes total interest paid and maximizes financial security simultaneously.\n\nThe debt priority order:\n\n1. Pay minimums on all debts (prevent late fees, credit damage, and default).\n\n2. Build $1,000 emergency fund (prevents new high-interest debt from unexpected expenses).\n\n3. Capture 100% of employer 401(k) match (a guaranteed 50–100% return beats any debt payoff).\n\n4. Pay off high-interest debt >7% APR aggressively (avalanche or snowball method).\n\n5. Build full 3–6 month emergency fund.\n\n6. Pay off moderate debt 4–7% APR (judgment call vs. investing).\n\n7. Low-interest debt <4% APR (mathematically, investing likely beats payoff).',
    ],
    quiz: [
      { q: 'What is the total amount paid on a $5,000 credit card balance at 24% APR making only minimum payments?', options: ['About $6,200', 'About $8,500', 'About $12,300', 'About $15,000'], correct: 2 },
      { q: 'Which of the following best describes \'good debt\'?', options: ['Any debt with an interest rate below 10%', 'Debt borrowed at low rates to acquire appreciating assets or increase income capacity, with a clear repayment plan', 'Debt approved by a bank or government institution', 'Debt used for education, regardless of the interest rate or field of study'], correct: 1 },
      { q: 'Why does calculating the total cost of debt (not just the monthly payment) matter?', options: ['Monthly payments are always incorrect due to bank errors', 'Monthly payments are designed to obscure the true cost - total cost (principal + all interest) reveals the full financial reality', 'Total cost calculations are required by federal law before signing', 'It only matters for mortgages, not consumer debt'], correct: 1 },
      { q: 'In the debt priority framework, what comes immediately after paying minimums on all debts?', options: ['Paying off the highest-interest debt immediately', 'Building a $1,000 emergency fund', 'Maximizing Roth IRA contributions', 'Paying off all credit card balances in full'], correct: 1 },
      { q: 'When is a variable interest rate loan potentially appropriate?', options: ['Always - variable rates are always lower than fixed rates', 'Never - fixed rates eliminate all interest rate risk', 'For short-term loans you\'ll pay off before rates can rise significantly, or when variable rates are meaningfully below fixed', 'Only for mortgages, never for other loan types'], correct: 2 },
    ],
  },
  {
    id: 2, title: 'Personal Loans - Uses, Rates, and the Smart Borrowing Framework', icon: '🤝',
    content: [
      'Personal loans are one of the most versatile debt instruments available - and one of the most misused 🤝\n\nUsed correctly, they consolidate high-interest debt at lower rates, fund major necessary expenses, and bridge financial gaps without destroying your budget.\n\nUsed incorrectly, they add another high-interest obligation on top of existing debt.\n\nThis lesson gives you the complete personal loan playbook.',
      `What personal loans are and how they work 📋\n\nA personal loan is an unsecured installment loan - no collateral required, fixed monthly payments, fixed term (typically 2–7 years), fixed interest rate.\n\nBecause it\'s unsecured, the lender relies entirely on your creditworthiness. Your credit score is the primary determinant of your interest rate.\n\nTypical APR ranges by credit score:\n\nExceptional (720+): 6–12% APR\nGood (680–719): 13–18% APR\nFair (640–679): 19–25% APR\nPoor (<640): 25–36% APR or denial\n\nLoan amounts typically range from $1,000 to $100,000. Terms from 12 to 84 months.\n\nOrigination fees: many lenders charge 1–8% of the loan amount upfront - this increases the effective APR beyond the stated rate.`,
      `The legitimate uses for personal loans 🎯\n\nDebt consolidation (the best use): take a personal loan at 12% APR to pay off three credit cards at 22–28% APR. You save thousands in interest and simplify to one monthly payment.\n\nMedical expenses: when insurance doesn\'t cover a necessary procedure and a payment plan isn\'t available, a personal loan at 12% beats a credit card at 24%.\n\nHome repairs that can\'t wait: roof replacement, HVAC failure, plumbing emergency - necessary repairs that can\'t be funded from savings.\n\nMajor life events: a wedding, funeral costs, or relocation expenses that are genuinely unavoidable.\n\nThe wrong uses: vacations, electronics, luxury purchases, or any discretionary spending that could wait until saved for. The interest cost of borrowing for consumption is pure financial loss.`,
      'The smart shopping framework - finding the best rate 🛒\n\nPersonal loan rates vary dramatically across lenders - shopping saves thousands.\n\nStart with your current bank or credit union: existing relationships often produce better rates. Credit unions typically beat banks by 2–5%.\n\nCheck online lenders: LightStream (best for excellent credit, 6–15%), SoFi (6–22%, no fees), Marcus by Goldman Sachs (7–24%), Discover Personal Loans, Upgrade, LendingClub.\n\nUse pre-qualification: most lenders offer a soft-inquiry pre-qualification that shows your potential rate without affecting your credit score. Use this to comparison shop before committing.\n\nCompare APR, not just interest rate: APR includes origination fees. A 9% rate with a 5% origination fee has a higher effective APR than a 10% rate with no fee.\n\nTarget: get at least 3 pre-qualified offers. Take the lowest APR that meets your needs.',
      'The debt consolidation calculation - when it actually makes sense 🧮\n\nDebt consolidation with a personal loan is worth it ONLY when the math works AND you change the behavior that created the debt.\n\nThe math test:\n\nStep 1: Calculate total current monthly interest on existing debts.\nStep 2: Calculate monthly interest on the consolidation loan.\nStep 3: Verify Step 2 is meaningfully less than Step 1.\nStep 4: Calculate total interest paid over the new loan term vs. your current payoff timeline.\n\nExample: $15,000 in credit card debt at 24% average APR, currently paying $450/month. Consolidate to a $15,000 personal loan at 12% APR for 48 months at $395/month. Total interest at 24%: ~$5,800. Total interest at 12%: ~$4,000. Savings: $1,800 plus lower monthly payment.\n\nThe behavior trap: many people consolidate debt, feel relieved, then run up their credit cards again - now they have the consolidation loan AND new credit card debt. Consolidation without behavioral change makes things worse.',
      'Predatory lending and payday loans - the warning signs ⛓️\n\nThe personal loan market includes legitimate lenders and predatory ones.\n\nWarning signs of predatory lenders:\n\nGuaranteed approval regardless of credit: legitimate lenders check creditworthiness.\n\nUpfront fees before receiving funds: legitimate fees (origination) are deducted from loan proceeds - not paid in advance.\n\nNo credit check loans: payday lenders, title loan companies. APRs of 200–400%+.\n\nVague or missing APR disclosure: TILA requires APR disclosure. Any lender unwilling to provide APR clearly is a red flag.\n\nPayday loan reality: a $15 fee to borrow $100 for 2 weeks = 390% APR. The average borrower takes out 8 payday loans per year.\n\nAlternatives to payday loans:\nCredit union payday alternative loans (PALs): 28% APR maximum by regulation.\nPayday advance apps: Dave, Brigit, Earnin - advance earned wages for small fees.\nNegotiating payment plans with creditors directly.\nLocal nonprofit emergency assistance programs.',
    ],
    quiz: [
      { q: 'What is the primary factor determining your personal loan interest rate?', options: ['Your annual income', 'Your credit score', 'The purpose of the loan', 'The lender\'s current promotional rate'], correct: 1 },
      { q: 'Why must APR be compared rather than just the interest rate when shopping for personal loans?', options: ['APR is calculated by the government and is therefore more accurate', 'APR includes origination fees - a lower rate with high fees can have a higher effective APR than a higher rate with no fees', 'Interest rates are not legally required to be disclosed', 'APR adjusts for inflation which interest rates do not'], correct: 1 },
      { q: 'What is the \'behavior trap\' in debt consolidation that makes things worse?', options: ['Paying off the consolidation loan too quickly triggers prepayment penalties', 'Consolidating without changing spending habits - then running up credit cards again while also repaying the consolidation loan', 'Choosing a fixed rate when variable would have been lower', 'Consolidating too many debts into a single loan'], correct: 1 },
      { q: 'What is the approximate APR of a payday loan charging $15 per $100 borrowed for 2 weeks?', options: ['About 30% APR', 'About 78% APR', 'About 200% APR', 'About 390% APR'], correct: 3 },
      { q: 'What does the Truth in Lending Act (TILA) require all lenders to disclose?', options: ['The lender\'s profit margin on the loan', 'APR - any lender unwilling to clearly state their APR is a major red flag', 'The borrower\'s credit score used in the decision', 'The maximum payment the borrower will ever owe'], correct: 1 },
    ],
  },
  {
    id: 3, title: 'Auto Loans - Buying Smart and Borrowing Smarter', icon: '🚗',
    content: [
      'The average American buys 9–13 cars in a lifetime - and the financing decisions made on each purchase can cost or save tens of thousands of dollars 🚗\n\nAuto loans are one of the most negotiated and most misunderstood consumer debt products.\n\nThis lesson gives you the complete auto financing playbook: from understanding depreciation to negotiating dealer financing to understanding when to lease vs. buy.',
      `Depreciation - the financial reality of car ownership 📉\n\nA new car loses approximately 15–25% of its value in the first year and 50–60% in the first 5 years.\n\nOn a $40,000 new car: worth approximately $30,000 after year 1, $16,000–20,000 after year 5.\n\nThis depreciation is the largest hidden cost of vehicle ownership - larger than fuel, insurance, or maintenance for most drivers.\n\nThe financial implication: the moment you drive a new car off the lot, you\'ve \'spent\' $4,000–8,000 in depreciation that you\'ll never recover.\n\nThe smarter approach: buy a certified pre-owned vehicle 2–4 years old. You avoid the steepest depreciation curve while still getting a reliable, often warrantied vehicle. The original owner absorbed the largest depreciation hit.`,
      `Auto loan mechanics - what every buyer must know 💰\n\nAuto loan APRs vary enormously by credit score and lender:\n\nExceptional credit (750+): 4–6% APR (new), 5–7% (used)\nGood credit (700–749): 6–9% APR\nFair credit (650–699): 10–15% APR\nPoor credit (<650): 15–25%+ APR or dealer subprime financing at even higher rates\n\nThe 20/4/10 rule: down payment of at least 20%, loan term no longer than 4 years, total vehicle costs (payment + insurance) no more than 10% of gross monthly income.\n\nWhy loan term matters: a 72-month vs. 48-month loan on $30,000 at 7% APR: 72-month payment is $498 vs. $718 at 48 months. But 72-month total interest: $5,840 vs. $4,464. You pay $1,376 more AND you\'re more likely to be underwater for longer.`,
      `The pre-approval strategy - your strongest negotiating tool 🎯\n\nMost buyers make a critical mistake: they walk into a dealership without pre-arranged financing and accept whatever the dealer offers.\n\nDealer financing profit: dealers make significant profit on financing through finance reserve - the spread between the rate the bank offers and the rate the dealer charges you. This can add $1,000–3,000+ to your loan cost.\n\nThe pre-approval playbook:\n\nStep 1: Get pre-approved from your bank, credit union, and one online lender before visiting any dealership.\nStep 2: Walk in with your pre-approval letter. You are now paying with \'cash\' from the dealer\'s perspective - they cannot mark up your financing.\nStep 3: If the dealer offers to beat your pre-approved rate, let them try - you might get an even better deal. But you have a guaranteed fallback.\n\nCredit unions consistently beat banks on auto loan rates by 1–3%. A 2% rate reduction on a $30,000 loan over 5 years saves approximately $1,600.`,
      `New vs. used vs. lease - the complete comparison 🔄\n\nBuying new: highest purchase price, full depreciation hit, latest features, full manufacturer warranty, best financing rates. Best for buyers who keep cars 8–12+ years.\n\nBuying certified pre-owned (CPO): 2–4 years old, extended warranty, lower purchase price, depreciation mostly absorbed. Often the optimal financial decision.\n\nLeasing: monthly payments on the depreciation of the vehicle during the lease term (typically 36 months). At lease end, you return the car. No equity built. Often restricted mileage (typically 10,000–15,000 miles/year). Best for people who want new cars every 3 years and drive low miles. Worst for high-mileage drivers or those who want to build equity.\n\nThe lease vs. buy math: leasing always costs more than buying and keeping over 10+ years. The \'lower payment\' of leasing is real - but it never ends. You\'re always paying.`,
      `GAP insurance, dealer add-ons, and underwater loans 📋\n\nGAP insurance (Guaranteed Asset Protection): covers the difference between what you owe on your loan and what the car is worth if it\'s totaled. Valuable when you put less than 20% down or have a loan term over 5 years. Buy from your auto insurer - typically $20–40/year. Dealers charge $400–900 for the same coverage.\n\nWhat to always decline: paint protection ($200–800), fabric protection ($300–500), nitrogen tire inflation ($50–200), VIN etching ($200–400).\n\nBeing underwater (owing more than the car is worth):\nCauses: small down payment, long loan term, rolling negative equity from a previous vehicle.\nThe rolled equity trap: you owe $5,000 more than your trade-in is worth and roll it into the new loan - immediately underwater on a $35,000 loan that\'s now $40,000.\nStrategies: keep the car and keep paying, make extra principal payments, or avoid it next time with 20% down and a 4-year max term.`,
    ],
    quiz: [
      { q: 'Approximately what percentage of a new car\'s value is lost in the first year?', options: ['5–8%', '15–25%', '35–45%', '50–60%'], correct: 1 },
      { q: 'What is the 20/4/10 rule for auto financing?', options: ['20 hours research, 4 dealership visits, 10% negotiation target', '20% down payment, maximum 4-year loan term, total vehicle costs no more than 10% of gross monthly income', '20% APR maximum, 4-year minimum term, 10% origination fee cap', '20 miles test drive, 4 competitive bids, 10-day return policy'], correct: 1 },
      { q: 'How do dealers profit from financing even when they offer competitive rates?', options: ['Dealers charge a flat $500 documentation fee on all financed vehicles', 'Through finance reserve - the spread between the bank\'s offered rate and the rate charged to you', 'By requiring dealer-installed accessories on all financed vehicles', 'Dealers do not profit from financing - only from vehicle sales'], correct: 1 },
      { q: 'Where should you buy GAP insurance and why?', options: ['Always from the dealer - they provide the fastest claims processing', 'From your auto insurer - typically $20–40/year vs. $400–900 at dealers for identical coverage', 'From the bank providing your loan - they are legally required to offer the best rate', 'GAP insurance is never worth purchasing for any buyer'], correct: 1 },
      { q: 'What is the \'rolled negative equity trap\' in auto financing?', options: ['Rolling a home equity loan into an auto loan', 'Adding unpaid traffic tickets to your loan balance', 'Carrying the amount you are underwater on a trade-in into the new vehicle loan - starting immediately underwater on the new purchase', 'Paying negative interest on a special promotional auto loan'], correct: 2 },
    ],
  },
  {
    id: 4, title: 'Student Loans - Borrowing for Education Without Destroying Your Future', icon: '🎓',
    content: [
      'Student loan debt in the United States now exceeds $1.7 trillion - more than all credit card debt and auto loan debt combined 🎓\n\nDecisions made at 17–18 years old about borrowing for education can shape financial outcomes for decades.\n\nThis lesson provides the complete student loan framework: federal vs. private, repayment options, forgiveness programs, and the return-on-investment calculation every student must make.',
      'Federal vs. private student loans - a critical distinction 📋\n\nFederal student loans are made by the U.S. Department of Education:\n\nDirect Subsidized Loans: for undergraduates with financial need. Government pays interest while in school. Current rate: ~5.5% (2024–25).\n\nDirect Unsubsidized Loans: for undergraduates and graduates. Interest accrues immediately. Current rate: ~5.5% undergrad, ~7.05% graduate.\n\nDirect PLUS Loans: for graduate students or parents of undergrads. Higher rate (~8.05%). Credit check required.\n\nKey federal advantages: income-driven repayment options, loan forgiveness programs, deferment and forbearance, no prepayment penalty, death and disability discharge.\n\nPrivate student loans: made by banks, credit unions, and online lenders. Often require a co-signer. Lack federal loan flexibility and protections. Use only after exhausting all federal options.',
      'The return on investment calculation every student must make 🧮\n\nBefore borrowing for any degree, calculate the expected financial return.\n\nThe 1x rule: your total student loan debt should not exceed your expected first-year salary in your field.\n\nExample: Nursing degree → expected starting salary $65,000 → maximum advisable debt: $65,000.\n\nExample: Computer science degree → expected starting salary $90,000 → maximum advisable debt: $90,000.\n\nExample: Fine arts degree → expected starting salary $35,000 → maximum advisable debt: $35,000.\n\nAbove the 1x threshold, the debt burden makes financial independence extremely difficult and delays every other life goal - homeownership, family formation, retirement saving.\n\nResearch tools: Bureau of Labor Statistics Occupational Outlook Handbook (bls.gov/ooh) provides median salaries for hundreds of careers. College Scorecard (collegescorecard.ed.gov) shows median earnings 10 years after graduation.',
      'Federal repayment plans and income-driven options 📊\n\nStandard repayment: fixed monthly payments over 10 years. Lowest total interest. Best for borrowers who can afford it.\n\nIncome-Driven Repayment (IDR) plans:\n\nSAVE (Saving on a Valuable Education): newest plan (2023). Payments capped at 5% of discretionary income for undergrad loans. Any remaining balance forgiven after 20–25 years.\n\nIBR (Income-Based Repayment): 10–15% of discretionary income. Forgiveness after 20–25 years.\n\nPAYE (Pay As You Earn): 10% of discretionary income. Forgiveness after 20 years.\n\nIDR plans protect borrowers during low-income periods but typically result in more total interest paid over the loan life.\n\nThe biweekly payment trick: making half-payments every two weeks equals 26 half-payments per year - effectively 13 monthly payments instead of 12. One extra payment annually significantly reduces the loan term and total interest.',
      'Public Service Loan Forgiveness (PSLF) 🏛️\n\nPSLF forgives the remaining federal loan balance after 10 years (120 qualifying payments) of working full-time for a qualifying public service employer.\n\nQualifying employers: federal, state, local, or tribal government agencies. 501(c)(3) nonprofit organizations.\n\nRequirements: must be on a qualifying IDR plan or Standard 10-Year plan. Must make 120 on-time payments while working full-time for a qualifying employer.\n\nValue: a borrower with $80,000 in loans who earns $50,000 in public service might pay $400/month for 10 years ($48,000) and have the remaining $80,000+ balance forgiven - tax-free.\n\nCritical: submit the Employment Certification Form annually (not just at the end). PSLF has historically had a high rejection rate due to paperwork errors - not disqualification.',
      'Refinancing student loans - the irreversible trade-off 🔄\n\nRefinancing converts your federal student loans into a private loan with a new, potentially lower interest rate.\n\nThe appeal: if your credit score has improved significantly since school and interest rates are favorable, refinancing can lower your rate from 7% to 4–5%, saving thousands.\n\nThe irreversible cost: when you refinance federal loans into a private loan, you permanently lose:\nAll income-driven repayment options.\nEligibility for PSLF and other forgiveness programs.\nFederal deferment and forbearance options.\nDeath and total disability discharge.\n\nWhen refinancing makes sense: you have private loans already (no federal benefits to lose). You have high income, stable employment, no plans to pursue PSLF, and can save significantly on interest.\n\nWhen to absolutely NOT refinance: if you are pursuing or could pursue PSLF. If your income is variable or uncertain. If you may need IDR plans in the future.',
    ],
    quiz: [
      { q: 'What is the key advantage of Direct Subsidized Loans over Direct Unsubsidized Loans?', options: ['Subsidized loans have no interest rate', 'Subsidized loans have lower interest rates for all borrowers', 'The government pays interest on subsidized loans while you are in school - interest does not accrue', 'Subsidized loans have longer repayment terms'], correct: 2 },
      { q: 'What is the \'1x rule\' for student loan borrowing?', options: ['Never borrow more than 1x your family\'s annual income', 'Total student debt should not exceed your expected first-year salary in your chosen field', 'Borrow 1x your tuition and nothing more', 'Pay back loans within 1x the length of your program'], correct: 1 },
      { q: 'What happens when you refinance federal student loans into a private loan?', options: ['You keep all federal benefits and gain a lower interest rate', 'You permanently lose all federal protections including IDR plans, PSLF eligibility, and federal forbearance options', 'The government reimburses your origination fee', 'Your loan term automatically resets to 10 years'], correct: 1 },
      { q: 'How does the biweekly payment trick reduce your loan payoff time?', options: ['It lowers your interest rate by demonstrating payment reliability', 'Making half-payments every 2 weeks equals 26 half-payments per year - effectively 13 monthly payments instead of 12', 'Biweekly payments are processed faster, reducing daily interest accrual', 'The government matches biweekly payments on federal loans'], correct: 1 },
      { q: 'What is the maximum student loan interest deduction allowed per year?', options: ['$500', '$1,000', '$2,500', '$5,000'], correct: 2 },
    ],
  },
  {
    id: 5, title: 'Mortgages - The Largest Financial Decision Most People Make', icon: '🏠',
    content: [
      'A mortgage is typically the largest loan you will ever take - and the financial decision with the single greatest long-term impact on your net worth 🏠\n\nYet most homebuyers spend more time choosing furniture than understanding their mortgage terms.\n\nThis lesson gives you A+ mastery of every aspect of mortgage financing.',
      `Mortgage types - the complete landscape 🗺️\n\nConventional loan: not government-backed. Best rates for borrowers with 20%+ down and 740+ credit score. Requires PMI if down payment is under 20% - typically 0.5–1.5% of loan amount annually.\n\nFHA loan: government-backed (Federal Housing Administration). Lower down payment (3.5% with 580+ credit score). MIP (mortgage insurance premium) required for the life of the loan with <10% down. Best for first-time buyers with limited down payment or credit challenges.\n\nVA loan: for eligible veterans, active duty service members, and surviving spouses. No down payment required. No PMI. Competitive rates. Best for: eligible veterans - often the best mortgage available.\n\nUSDA loan: for rural and suburban homebuyers meeting income limits. No down payment. Geographic restrictions apply.\n\nARM (Adjustable-Rate Mortgage): rate fixed for initial period (5/1, 7/1, or 10/1), then adjusts annually. Lower initial rate than fixed. Best for buyers certain they\'ll sell or refinance before the adjustment period.`,
      'The down payment decision and interest rate factors 💵\n\n20% down: eliminates PMI, lowest monthly payment, lowest total interest, strongest negotiating position.\n\nLess than 20% down: accessible earlier with PMI cost. PMI on a $350,000 loan at 1% = $3,500/year ($292/month). PMI is cancelled when equity reaches 20% - you must request cancellation.\n\nDown payment vs. emergency fund: never drain your emergency fund for a down payment. A homeowner without an emergency fund is one roof repair from a financial crisis.\n\nYour mortgage rate is determined by: your credit score (a 760 vs. 620 score can mean a 1.5–2% rate difference), your down payment percentage, loan type, loan term (15-year rates are typically 0.5–0.75% lower than 30-year), and points.\n\nThe rate shopping imperative: a 0.5% rate difference on a $400,000 mortgage saves $115,600 over 30 years. Shopping 3–5 lenders is worth hours of your time.',
      'Points, closing costs, and the complete cost of buying 💰\n\nDiscount points: upfront payment to reduce your interest rate. Typically 1 point = 1% of loan amount = 0.25% rate reduction.\n\nBreak-even calculation for points: on a $400,000 loan, 1 point = $4,000 upfront for a 0.25% rate reduction. Monthly savings: $67. Months to break even: $4,000 ÷ $67 = ~60 months (5 years). If you stay 5+ years, points save money.\n\nClosing costs: typically 2–5% of the loan amount. Include: origination fee, appraisal, title search, title insurance, escrow setup, prepaid interest, property taxes, and homeowners insurance.\n\nOn a $400,000 loan: $8,000–$20,000 in closing costs.\n\nLoan Estimate: within 3 business days of application, lenders must provide a standardized 3-page document showing rate, monthly payment, closing costs, and projected ownership costs. Compare Loan Estimates across lenders on the same day for accurate comparison.',
      `Refinancing - when it\'s worth it and when it\'s not 🔄\n\nRefinancing replaces your existing mortgage with a new one - ideally at a lower rate.\n\nThe break-even calculation (essential before refinancing):\n\nTotal closing costs ÷ Monthly payment savings = Months to break even.\n\nExample: Refinancing saves $200/month. Closing costs: $6,000. Break-even: 30 months. If you stay more than 30 months: refinancing makes financial sense.\n\nThe 1% rule (simplified): refinancing generally makes sense if you can reduce your rate by at least 1% AND plan to stay in the home for several years.\n\nCash-out refinancing: replaces your mortgage with a larger loan, pocketing the difference in cash. Use only for high-ROI purposes (home improvements that increase value, eliminating higher-rate debt). Never for consumption.\n\nThe refinancing trap: serial refinancers who refinance every few years always pay mostly interest - each refinance restarts the amortization clock.`,
      'Paying off your mortgage early - the financial debate ⚖️\n\nPaying off a mortgage early is emotionally compelling but requires careful financial analysis.\n\nThe mathematical argument against early payoff: if your mortgage rate is 3.5% and the stock market historically returns 10%/year, every extra mortgage dollar earns 3.5% (in saved interest) but could have earned ~10% invested. Over 20 years, the investing wins significantly.\n\nThe mathematical argument for early payoff: when mortgage rates are 6.5–7.5%, the guaranteed 6.5–7.5% return from payoff is competitive with market expected returns. At these rates, payoff makes more mathematical sense.\n\nThe psychological argument for payoff: a paid-off home provides certainty, reduces fixed expenses, and eliminates the largest household debt.\n\nThe optimal approach: pay off the mortgage after: emergency fund funded, high-interest debt eliminated, 401(k) fully matched, and Roth IRA maximized. Then extra dollars toward mortgage vs. taxable investing is a genuine judgment call based on your rate and risk tolerance.',
    ],
    quiz: [
      { q: 'What is PMI and when is it required?', options: ['Payment Management Insurance - required on all mortgages over $300,000', 'Private Mortgage Insurance - required when down payment is under 20% on conventional loans', 'Property Maintenance Insurance - required by all lenders for first-time homebuyers', 'Prepaid Mortgage Interest - collected at closing on all mortgage types'], correct: 1 },
      { q: 'What is the break-even calculation for paying mortgage discount points?', options: ['Points paid divided by loan amount', 'Upfront points cost divided by monthly payment savings - the result is months until the upfront cost is recovered', 'Interest rate reduction multiplied by loan term', 'Closing costs divided by annual income'], correct: 1 },
      { q: 'What federal document must lenders provide within 3 business days of a mortgage application?', options: ['The Final Disclosure Statement', 'The Truth in Lending Disclosure', 'The Loan Estimate - standardizing rate, payment, and closing cost information', 'The HUD Settlement Statement'], correct: 2 },
      { q: 'Which mortgage type offers no down payment, no PMI, and is exclusive to eligible veterans?', options: ['FHA loan', 'USDA loan', 'Conventional loan with LPMI', 'VA loan'], correct: 3 },
      { q: 'At what point does the mathematical case for paying off a mortgage early become strongest?', options: ['Always - paying off any debt is always the right financial choice', 'When mortgage rates are low (3–4%) - the guaranteed return beats the market', 'When mortgage rates are high (6.5–7.5%) - the guaranteed return becomes competitive with market expected returns', 'Never - investing always beats mortgage payoff mathematically'], correct: 2 },
    ],
  },
  {
    id: 6, title: 'Debt Payoff Strategies - The Science of Getting Out of Debt', icon: '⚡',
    content: [
      'Getting out of debt is not just a financial challenge - it is a behavioral one ⚡\n\nThe mathematically optimal strategy sometimes loses to the psychologically sustainable strategy.\n\nThis lesson covers every proven debt payoff method, the research behind each, and the advanced strategies that dramatically accelerate your timeline.',
      'The debt avalanche - mathematically optimal 📊\n\nList all debts ordered from highest to lowest interest rate.\n\nPay minimums on all debts. Direct every extra dollar to the highest-interest debt.\n\nWhen paid off: roll the entire freed payment (minimum + extra) to the next highest-rate debt. Continue until all debt is eliminated.\n\nMath example: $20,000 total debt across 3 debts. Extra $300/month available.\n\nDebt A: $5,000 at 24%. Debt B: $8,000 at 17%. Debt C: $7,000 at 9%.\n\nAvalanche order: A → B → C.\n\nTotal interest paid with avalanche: approximately $4,200.\n\nBest for: mathematically motivated people who can maintain the strategy without psychological wins along the way.',
      `The debt snowball - psychologically powerful 🏔️\n\nList all debts ordered from smallest to largest balance, regardless of interest rate.\n\nPay minimums on all. Direct every extra dollar to the smallest balance.\n\nWhen paid off: roll the freed payment to the next smallest. Build momentum.\n\nSame example: $20,000 total, $300/month extra.\n\nSnowball order: A ($5,000) → C ($7,000) → B ($8,000).\n\nTotal interest paid with snowball: approximately $4,900 - $700 more than avalanche.\n\nThe behavioral advantage: paying off complete accounts creates genuine psychological wins. Research by Harvard Business School and others shows debt snowball users are more likely to complete their debt payoff journey than avalanche users - even paying slightly more interest.\n\nRule: if you\'ve tried the avalanche and quit, switch to the snowball. The best strategy is the one you\'ll actually complete.`,
      'The hybrid approach and income acceleration strategies 🚀\n\nDebt avalanche-snowball hybrid - the best of both:\n\nPhase 1 - Quick win: use the snowball on the 1–2 smallest balances. Get the psychological momentum.\nPhase 2 - Avalanche: switch to the highest-interest debt once momentum is established.\n\nThis approach provides an early win (often within 3–6 months) that reinforces the habit, then pivots to minimize total interest.\n\nThe income acceleration strategies:\n\nThe spending audit: review 3 months of spending. Find every dollar that could be redirected to debt without destroying quality of life. Most households find $200–500/month in genuinely low-value spending.\n\nTemporary income increase: a 90-day side income sprint - gig work, selling unused items, freelance projects - with 100% of additional income directed at debt.\n\nThe cash windfall commitment: tax refunds, bonuses, gifts - pre-commit to sending 75–100% of windfalls to debt while eliminating it.',
      'Negotiating with creditors and nonprofit credit counseling 📞\n\nHardship programs: call before missing payments. Most major creditors have programs offering temporarily reduced interest rates, fee waivers, and reduced minimums. These are not advertised - you must ask.\n\nInterest rate reduction requests: after 12+ months of on-time payments, call each creditor and request a rate reduction. Success rate: 20–40%.\n\nDebt settlement: if accounts are in collections, settlement for 40–60 cents on the dollar may be possible. Consequences: significant credit score damage and potential tax liability on forgiven amount. Use as a true last resort.\n\nNonprofit credit counseling: NFCC-member nonprofit credit counseling agencies offer Debt Management Plans (DMPs) - structured 3–5 year payoff plans with interest rates often reduced to 6–10% regardless of your current rate. Modest fees ($25–75/month). Legitimate and effective for significant credit card debt.',
      'Bankruptcy - when debt is genuinely unmanageable 🔄\n\nBankruptcy is a legal process that provides relief from debt that cannot be repaid. It is a legitimate last resort - not a failure.\n\nChapter 7 (Liquidation): most unsecured debts discharged within 4–6 months. Non-exempt assets sold to partially repay creditors. Must pass means test. Remains on credit for 10 years.\n\nChapter 13 (Reorganization): restructures debt into a 3–5 year repayment plan. You keep assets. Must have regular income. Remaining eligible debt discharged at the end of the plan. Remains on credit for 7 years.\n\nWhat bankruptcy cannot discharge: student loans (generally), child support, alimony, recent taxes, recent fraudulent debts.\n\nBefore bankruptcy: exhaust alternatives - hardship programs, nonprofit credit counseling, debt settlement. Consult with a bankruptcy attorney (initial consultations often free).',
    ],
    quiz: [
      { q: 'In the debt avalanche on debts at 24%, 17%, and 9% APR, which debt is paid first?', options: ['The 9% debt - smallest interest rate', 'The 17% debt - middle interest rate', 'The 24% debt - highest interest rate, so it\'s targeted first', 'The largest balance regardless of interest rate'], correct: 2 },
      { q: 'What does behavioral research show about debt snowball vs. avalanche completion rates?', options: ['Avalanche users are more likely to complete payoff because they save the most money', 'Both methods have identical completion rates', 'Snowball users are more likely to complete their payoff journey despite paying slightly more interest', 'Neither method works - structured payment plans with a counselor are required'], correct: 2 },
      { q: 'What is a Debt Management Plan (DMP) offered by nonprofit credit counselors?', options: ['A government program that forgives credit card debt after 5 years', 'A structured 3–5 year payoff plan with interest often reduced to 6–10%, offered by NFCC-member nonprofits for a modest fee', 'A plan that consolidates debt into a single government-backed loan', 'A bankruptcy alternative that eliminates debt immediately'], correct: 1 },
      { q: 'What is a key tax consequence of debt settlement?', options: ['Settled debt creates a tax deduction for the amount forgiven', 'Forgiven debt is typically considered taxable income - you may owe taxes on the cancelled amount', 'Debt settlement eliminates all associated tax obligations', 'The IRS matches settlement rates for tax purposes'], correct: 1 },
      { q: 'Which type of debt is generally NOT dischargeable in bankruptcy?', options: ['Credit card debt', 'Medical bills', 'Personal loans', 'Student loans'], correct: 3 },
    ],
  },
  {
    id: 7, title: 'Debt and Your Credit Score - Managing the Relationship', icon: '📈',
    content: [
      'Every debt you carry has a direct relationship with your credit score - for better or worse 📈\n\nUnderstanding exactly how different types of debt affect each FICO factor - and using that knowledge strategically - is the intersection of debt management and credit optimization.\n\nThis lesson maps every debt type to its credit impact and gives you the complete strategy.',
      `How installment loans affect your credit score 🔢\n\nInstallment loans (auto, personal, student, mortgage) report to credit bureaus monthly with: the original loan amount, current balance, payment status, and payment history.\n\nPositive effects: on-time payments build the most important factor (payment history, 35%). Adding an installment loan when you only have revolving credit (cards) improves credit mix (10%). A paid-off installment loan remains on your report for 10 years, continuing to contribute positively.\n\nNegative effects: a new installment loan temporarily reduces average account age. A hard inquiry lowers score by 2–5 points. High installment balances are less damaging than credit card balances - installment utilization isn\'t weighted the same as revolving utilization in FICO scoring.\n\nThe mortgage impact: a mortgage is the largest installment loan and the most credit-building. A 30-year mortgage with perfect payment history is one of the most powerful credit-building tools available.`,
      `How credit card debt affects your score and strategic sequencing 💳\n\nCredit card balances are uniquely damaging to credit scores because of utilization - the 30% FICO factor.\n\nA $5,000 credit card balance on a $6,000 limit = 83% utilization. This severely damages your score.\nA $5,000 installment loan balance on a $30,000 original loan = 83% paid, but doesn\'t factor into utilization the same way.\n\nThe paradox: carrying credit card debt at 24% APR harms both your finances AND your credit score simultaneously.\n\nThe dual optimization: paying down credit card balances improves your credit score AND eliminates interest charges - the best simultaneous return on both dimensions.\n\nStrategic debt sequencing for credit score optimization:\n\nPay off credit card debt first: reduces utilization (30% factor), eliminates interest, stops per-card utilization damage.\nDo not close paid-off credit cards: closing cards reduces total available credit and increases utilization on remaining cards.\nConsider a credit limit increase: requesting a higher limit (soft inquiry) reduces your utilization ratio even if your balance stays the same.`,
      `Collections, charge-offs, and DTI ratio 🚨\n\nCollection account: a debt sent to a collection agency. Reports to all three bureaus and remains for 7 years from the date of first delinquency.\n\nPaying a collection: does NOT remove it from your report - it changes the status to \'paid collection.\' However, newer FICO models (FICO 9+) and VantageScore 4.0 ignore paid collections.\n\nPay-for-delete: negotiate with the collection agency to delete the account from your report in exchange for payment. Get it in writing before paying.\n\nCharge-off: the creditor writes off the debt as a loss (typically after 180 days of non-payment). Remains on report for 7 years. Devastating to your score.\n\nDebt-to-Income (DTI) ratio - the overlooked metric lenders use:\nDTI = total monthly minimum debt payments ÷ gross monthly income × 100.\nBelow 36%: strong. Most loan products available.\n37–43%: acceptable for conventional mortgages.\nAbove 43%: limited options and higher rates.\nYou can have an excellent credit score and a high DTI and still be denied for a mortgage - both matter.`,
      `Debt and mental health - the psychological dimension 🧠\n\nResearch is unambiguous: debt causes significant psychological harm.\n\nStudies show high debt correlates with: higher rates of depression and anxiety, sleep disturbances, relationship conflict (financial issues are consistently cited as a top cause of divorce), and physical health impacts including elevated stress hormones.\n\nThe shame spiral: financial shame often prevents people from confronting debt, leading to avoidance - which makes the debt larger through continued interest accrual.\n\nBreaking the shame spiral:\n\nKnowledge: understanding exactly what you owe, to whom, and at what rate converts vague dread into a specific problem. Specific problems have solutions.\n\nAction momentum: each payment, each small win, each account eliminated reduces psychological burden.\n\nAccountability: sharing goals with one trusted person increases follow-through by 65%.\n\nProgress tracking: a visible debt payoff tracker creates motivation as numbers decrease.\n\nThe key insight: the psychological benefits of eliminating debt often exceed the mathematical ones - reduced anxiety, improved relationships, and better sleep are real returns that balance sheets don\'t capture.`,
      `Rapid rescore and major loan preparation 🎯\n\nThe rapid rescore service: before a major loan application, some mortgage lenders offer rapid rescore - submitting updated balance information to bureaus outside the normal monthly reporting cycle. If you\'ve just paid off a card, rapid rescore can reflect that improvement within 3–5 business days.\n\nPreparing your credit before a major loan:\n\nPay all credit card balances to below 10% utilization.\nDo not open any new credit accounts for 6–12 months before applying.\nRequest credit limit increases (soft inquiry) to lower utilization ratios mathematically.\nVerify all three credit reports for errors - dispute any found.\nKnow your middle score across all three bureaus - that\'s what mortgage lenders use.\nShop for rates within a 14–45 day window to count as one inquiry for rate shopping purposes.`,
    ],
    quiz: [
      { q: 'Why does paying off credit card debt simultaneously improve both your finances and your credit score?', options: ['Credit card issuers report payoffs as positive items to bureaus', 'Paying off balances eliminates expensive interest AND reduces utilization - improving the second most important FICO factor', 'Paid-off credit cards receive a bonus point addition from FICO', 'Credit card debt has no relationship to credit score - only installment loans matter'], correct: 1 },
      { q: 'Does paying off a collection account remove it from your credit report?', options: ['Yes - payment always removes collection accounts immediately', 'No - it changes the status to \'paid collection\' but remains for the full 7-year window, though newer FICO models ignore paid collections', 'Only if paid within 6 months of the collection date', 'Yes - but only if you send a certified letter with the payment'], correct: 1 },
      { q: 'What is the Debt-to-Income (DTI) ratio and what does it measure?', options: ['Your credit card debt as a percentage of your income - identical to credit utilization', 'Total monthly minimum debt payments divided by gross monthly income - measures your ability to afford new debt payments', 'The ratio of secured debt to unsecured debt in your portfolio', 'Your annual debt balance compared to your annual income'], correct: 1 },
      { q: 'What is a \'rapid rescore\' service and when is it useful?', options: ['A fee service that permanently removes negative items from credit reports', 'A mortgage lender service that submits updated balance information outside the normal monthly cycle - useful when you\'ve just paid off debt before a loan application', 'A bureau program that recalculates your score using alternative data', 'An app that simulates the impact of financial decisions on your credit score'], correct: 1 },
      { q: 'What DTI percentage does most conventional mortgage lending require as a maximum?', options: ['Below 25%', 'Below 36% for strongest approval, up to 43% acceptable', 'Below 50% - anything under 50% qualifies for conventional mortgage', 'DTI is not used in mortgage underwriting - only credit scores matter'], correct: 1 },
    ],
  },
  {
    id: 8, title: 'Navigating Debt in Special Circumstances', icon: '🧭',
    content: [
      'Financial hardship, medical debt, and unique debt situations require specialized knowledge beyond the standard payoff strategies 🧭\n\nThis lesson covers the real-world scenarios that standard personal finance guidance often glosses over - giving you the tools to navigate each one effectively.',
      `Medical debt - the unique rules that apply 🏥\n\nMedical debt is the leading cause of personal bankruptcy in the United States.\n\nKey differences from other debt:\n\nNegotiation is standard: hospitals and medical providers expect negotiation. Most have financial assistance programs for patients below income thresholds (often 200–400% of the federal poverty level).\n\nPayment plans: medical providers commonly offer 0% interest payment plans. Always request a payment plan before considering a credit card or personal loan for medical costs.\n\nCharity care: nonprofit hospitals are legally required to provide charity care. Ask explicitly for financial assistance applications before paying.\n\nCredit reporting changes (July 2022): paid medical collections removed from credit reports. Medical debt under $500 excluded. Unpaid medical debt must be one year old before reporting.\n\nThe rule: never put medical debt on a credit card until you\'ve exhausted payment plan and financial assistance options.`,
      'Debt during job loss - the emergency protocol 📋\n\nA job loss immediately changes your debt repayment strategy.\n\nImmediate actions:\n\nContact every creditor before missing any payments. Proactive communication dramatically increases the likelihood of hardship accommodations.\n\nRequest hardship deferments: mortgage servicers, auto lenders, credit card issuers, and student loan servicers all have hardship programs - often allowing 1–6 months of reduced or no payments without penalty.\n\nFederal student loan deferment: request an economic hardship deferment or apply for an income-driven repayment plan (payments drop to $0 at $0 income on most IDR plans).\n\nPriority payment hierarchy during hardship:\n1. Housing first (prevent eviction/foreclosure).\n2. Utilities second.\n3. Food.\n4. Transportation needed for job search.\n5. Then - and only then - credit card minimums. Unsecured credit card debt should be the last priority, not the first.',
      `Cosigning debt and inherited debt 🧭\n\nCosigning a loan makes you equally responsible for the debt - legally and on your credit report.\n\nWhat cosigning means: the loan appears on your credit report. Your DTI increases immediately. If the primary borrower misses payments - your credit is damaged. If they default - the lender can sue you directly. Approximately 38% of cosigners end up making payments on behalf of the primary borrower.\n\nManaging inherited debt - what you are and are not responsible for:\n\nThe general rule: you are NOT responsible for a deceased person\'s debts simply because you were related to them.\n\nExceptions: joint account holders remain responsible. Cosigned debts remain your responsibility. Community property state spouses may share liability.\n\nThe estate rule: the deceased\'s estate must pay debts before distributions to heirs. If the estate has insufficient assets, unsecured creditors are typically left unpaid - this loss is theirs, not yours.\n\nIf contacted by collectors about a deceased relative\'s debt: do not make any payment or acknowledge the debt as your responsibility. Consult an estate attorney first.`,
      `Medical debt negotiation and student loan special discharges 🎯\n\nMedical debt negotiation:\n\nRequest an itemized bill: medical billing errors are extremely common. An itemized bill lets you identify charges for services not received, duplicate charges, and coding errors.\n\nNegotiate the total: hospitals commonly settle for 40–60% of the billed amount for uninsured or underinsured patients paying cash. Ask explicitly: \'What is the cash pay discount or settlement amount?\'\n\nApply for financial assistance: any nonprofit hospital must have a financial assistance policy. Request the application and apply before any negotiation.\n\nStudent loan specific special discharges:\n\nBorrower defense to repayment: if your school defrauded you or engaged in serious misconduct, you may qualify for federal loan discharge.\n\nTotal and permanent disability discharge: if you become totally and permanently disabled, federal student loans can be discharged.\n\nClosed school discharge: if your school closed while you were enrolled or shortly after, your loans may be fully dischargeable.`,
      'Debt and divorce - protecting your credit through financial separation 💔\n\nDivorce creates significant financial complexity around debt - and the stakes are high.\n\nJoint debt liability: a divorce decree assigning debt to your spouse does NOT release you from lender liability. If your ex defaults on a joint debt, your credit is damaged and you may be sued.\n\nThe solution: refinance joint debts into individual names before or promptly after divorce.\n\nCredit card joint accounts: close joint cards and transfer balances to individual accounts.\n\nMonitoring during divorce: set up real-time alerts on all joint accounts during the process. Spouses can run up debt or stop making payments during contentious proceedings, directly harming your credit.\n\nQDRO for retirement accounts: division of 401(k) assets in divorce requires a Qualified Domestic Relations Order (QDRO). Without proper QDRO execution, the transfer creates a taxable event.',
    ],
    quiz: [
      { q: 'What major change to medical debt credit reporting occurred in July 2022?', options: ['All medical debt was permanently banned from credit reports', 'Medical debt under $500 excluded, paid medical collections removed, and unpaid medical debt requires one year before reporting', 'Medical debt APR was capped at 10% by federal regulation', 'Hospitals were required to provide 0% interest plans on all balances'], correct: 1 },
      { q: 'If a divorce decree assigns a joint debt to your spouse and they default, what happens to you?', options: ['You are fully protected by the court order - only your spouse is liable to the lender', 'Your credit is damaged and the lender can still sue you since you remain a joint account holder', 'The lender must release you from liability within 30 days of the court order', 'Federal law protects divorced parties from liability on court-assigned debts'], correct: 1 },
      { q: 'During a job loss, what is the correct debt payment priority?', options: ['Credit cards first - protect your credit score above all', 'Pay all debts equally - no priority should be given', 'Housing first, utilities second, food, transportation - then unsecured credit card minimums last', 'Student loans first - federal loans accrue interest fastest'], correct: 2 },
      { q: 'Are you legally responsible for a deceased parent\'s credit card debt if you were not a joint account holder?', options: ['Yes - all immediate family members share debt responsibility', 'Yes - if you were their authorized user on the account', 'No - you are not responsible simply because of your relationship; the estate is liable for their unsecured debts', 'Only if the debt exceeds $10,000'], correct: 2 },
      { q: 'What is \'borrower defense to repayment\' for student loans?', options: ['A program allowing borrowers to stop payments during economic hardship', 'A federal discharge program for borrowers whose school defrauded them or engaged in serious misconduct', 'A negotiation strategy for reducing student loan interest rates', 'An automatic discharge after 25 years on income-driven repayment'], correct: 1 },
    ],
  },
  {
    id: 9, title: 'Your Complete Loans & Debt Mastery Plan', icon: '🗺️',
    content: [
      'You now have A+ mastery of every dimension of loans and debt 🗺️\n\nFrom the foundational economics of borrowing to mortgage strategy, student loan optimization, debt payoff psychology, special circumstances, and the credit score relationship.\n\nThis final lesson converts that knowledge into a complete, immediately executable action plan - your loans and debt operating system for life.',
      `Your debt audit - the essential starting point 📋\n\nBefore any strategy can be applied, you need a complete, accurate picture of every obligation you carry.\n\nCreate your Debt Inventory Sheet:\n\nFor every debt, record: Creditor name | Type (credit card / auto / student / personal / mortgage) | Current balance | Interest rate (APR) | Monthly minimum payment | Total months remaining.\n\nCalculate your total minimum payments and compare to your monthly income - this is your baseline DTI.\n\nIdentify your most expensive debt (highest APR) and your smallest balance debt.\n\nEstimate total interest you\'ll pay over the current payoff timeline for each debt at minimums only.\n\nThis audit typically produces two reactions: relief at having clarity and resolve at seeing the total interest cost. Both are useful. Both drive action.`,
      `Your debt priority action plan - this week 🎯\n\nDay 1: Complete your debt inventory. List every debt with all key numbers.\n\nDay 2: Set up autopay for the minimum payment on every debt. This single action permanently eliminates late fees and credit damage risk.\n\nDay 3: Calculate your monthly discretionary cash flow (income minus all minimums minus fixed essential expenses). This is your available accelerator amount.\n\nDay 4: Choose your method. Avalanche if you\'re data-driven. Snowball if you need wins. Hybrid if you need one quick win then can maintain focus.\n\nDay 5: Call your highest-rate credit card issuer and request an interest rate reduction. A 3% reduction on a $5,000 balance saves $150/year.\n\nDay 6: Research balance transfer options if carrying credit card debt above 15% APR - a 0% promotional offer for 15–21 months could save thousands.\n\nDay 7: Calculate your payoff date. Online debt payoff calculators (unbury.me is excellent) show you exactly when each debt is eliminated.`,
      'The 12-month debt reduction roadmap and lifetime principles 📈\n\nMonths 1–3: Build the system. Automation running. Emergency fund at $1,000. Avalanche or snowball in motion. First quick win if using snowball or hybrid.\n\nMonths 3–6: Momentum phase. Consider income acceleration if timeline is too long. Continue directing every extra dollar to your target debt.\n\nMonths 6–9: Mid-course assessment. Has your situation changed? Adjust the plan without abandoning it - life happens, the response is recalibration, not surrender.\n\nMonths 9–12: Final approach to first major milestone. One debt eliminated or significantly reduced. Rollover payment adds to accelerator.\n\nExpected result for someone applying $300/month extra to $15,000 in high-interest debt: 3–5 years to freedom vs. 10–15 years making minimums only.\n\nThe lifetime framework - every future borrowing decision should pass:\n\nThe need test: borrowing for needs vs. wants.\nThe affordability test: can you comfortably make the minimum payment AND continue all existing financial priorities?\nThe total cost test: what is the total amount actually paid (principal + all interest)?\nThe rate test: are you getting the best available rate? Have you shopped 3+ lenders?',
      `Building the debt-free financial life - what\'s on the other side ✨\n\nDebt freedom changes more than your balance sheet.\n\nCash flow transformation: every dollar previously consumed by minimum payments is now available. A person who was paying $1,200/month in debt service has $1,200/month freed for savings, investment, and intentional spending.\n\nRisk profile transformation: without debt obligations, a job loss is a career pause rather than a crisis. You can take calculated career risks. You can negotiate from strength.\n\nWealth acceleration: the money that was paying 24% APR can now earn investment returns. The mathematical swing - from paying 24% to earning 8–10% - is 32–34% per year on every freed dollar.\n\nLifetime value: someone who eliminates $50,000 in high-interest debt and invests the freed payments at 8%/year for 30 years accumulates approximately $1.2 million in additional net worth vs. someone who maintained the debt and made minimums.\n\nThis is the real financial stake of mastering loans and debt.`,
      `Your quick reference card - the rules for every debt situation 📌\n\nCredit cards: pay in full every month. No exceptions. If you carry a balance, no new credit card spending until eliminated.\n\nAuto loans: 20% down, 4-year maximum, pre-approved before dealership. Never roll negative equity.\n\nPersonal loans: use only for debt consolidation at lower rate or genuine necessary expenses. Compare APR across 3+ lenders.\n\nStudent loans: borrow no more than your expected first-year salary. Exhaust federal options before private. Never refinance federal if pursuing PSLF or needing IDR flexibility.\n\nMortgage: shop 3–5 lenders. Understand total cost including PMI and closing costs. 20% down is the goal. Don\'t drain your emergency fund for a down payment.\n\nDebt payoff: avalanche for math optimization. Snowball for motivation. Automate everything. Call creditors proactively in hardship. Never miss a payment without advance notice to the creditor.`,
    ],
    quiz: [
      { q: 'What is the first action in the 7-day debt priority action plan?', options: ['Set up autopay on all debts immediately', 'Call your highest-rate creditor to request a rate reduction', 'Complete a full debt inventory listing every debt with all key numbers', 'Apply for a balance transfer card'], correct: 2 },
      { q: 'What is the \'total cost test\' that every future borrowing decision should pass?', options: ['Verify the monthly payment is below 10% of your take-home pay', 'Calculate the total amount actually paid (principal + all interest) and verify the benefit justifies that total cost', 'Ensure the total debt does not exceed your annual income', 'Confirm the loan term does not exceed 5 years'], correct: 1 },
      { q: 'What is the recommended tool for calculating your exact debt payoff date?', options: ['Your bank\'s app - all banks are required to provide payoff calculators', 'A spreadsheet you build from scratch', 'Unbury.me or similar online debt payoff calculators that show elimination dates', 'The minimum payment disclosure on your monthly statement'], correct: 2 },
      { q: 'What is the approximate additional net worth generated by investing freed debt payments at 8% for 30 years after eliminating $50,000 in high-interest debt?', options: ['About $150,000', 'About $400,000', 'About $800,000', 'About $1.2 million'], correct: 3 },
      { q: 'What is the maximum student loan debt the \'1x rule\' recommends for a nursing graduate expecting a $65,000 starting salary?', options: ['$32,500 (half of starting salary)', '$65,000 (one times expected first-year salary)', '$97,500 (1.5 times starting salary)', '$130,000 (two times starting salary)'], correct: 1 },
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

export default function LoansAndDebtSequentialPage() {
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
              <div style={{ background: '#fff7ed', border: '1px solid #fed7aa', borderRadius: 14, padding: 16, textAlign: 'center' }}>
                <div style={{ color: '#6b7280', fontSize: 12, fontWeight: 700, textTransform: 'uppercase', letterSpacing: .6, marginBottom: 6 }}>Current Hearts</div>
                <div style={{ color: '#b45309', fontSize: 24, fontWeight: 800 }}>{hearts}/{maxHearts}</div>
              </div>
              <div style={{ background: '#fff7ed', border: '1px solid #fed7aa', borderRadius: 14, padding: 16, textAlign: 'center' }}>
                <div style={{ color: '#6b7280', fontSize: 12, fontWeight: 700, textTransform: 'uppercase', letterSpacing: .6, marginBottom: 6 }}>Your Tokens</div>
                <div style={{ color: '#c2410c', fontSize: 24, fontWeight: 800 }}>🪙 {tokens}</div>
              </div>
            </div>
            <div style={{ background: '#f9fafb', border: '1px solid #e5e7eb', borderRadius: 14, padding: 14, marginBottom: 18, textAlign: 'center', color: '#374151', fontWeight: 700 }}>1 Heart = 5 Tokens</div>
            {hearts >= maxHearts ? (
              <div style={{ background: '#fff7ed', border: '1px solid #fed7aa', borderRadius: 14, padding: 14, color: '#92400e', textAlign: 'center', fontWeight: 700, marginBottom: 18 }}>Your hearts are already full.</div>
            ) : (
              <>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(88px, 1fr))', gap: 10, marginBottom: 18 }}>
                  {Array.from({ length: heartsNeeded }, (_, i) => i + 1).map(qty => {
                    const disabled = tokens < qty * 5;
                    const selected = selectedHeartQty === qty;
                    return (
                      <button key={qty} onClick={() => !disabled && setSelectedHeartQty(qty)} disabled={disabled}
                        style={{ borderRadius: 12, padding: '12px 10px', border: selected ? '2px solid #b45309' : '1px solid #d1d5db', background: selected ? '#fff7ed' : '#fff', color: disabled ? '#9ca3af' : '#111827', cursor: disabled ? 'not-allowed' : 'pointer', fontWeight: 700 }}>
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
                style={{ flex: 1.2, padding: '13px 0', background: hearts >= maxHearts || maxAffordableHearts <= 0 ? '#d1d5db' : 'linear-gradient(135deg,#f59e0b,#fbbf24)', border: 'none', borderRadius: 12, fontWeight: 800, color: '#fff', cursor: hearts >= maxHearts || maxAffordableHearts <= 0 ? 'not-allowed' : 'pointer' }}>
                Buy {selectedHeartQty} Heart{selectedHeartQty > 1 ? 's' : ''} ({selectedHeartQty * 5} tokens)
              </button>
            </div>
          </div>
        </div>
      )}

      {view === 'slideshow' && (
        <div style={{ position: 'fixed', inset: 0, background: 'linear-gradient(180deg,#b45309 0%,#d97706 100%)', zIndex: 200, display: 'flex', flexDirection: 'column' }}>
          <div style={{ height: 4, background: 'rgba(255,255,255,.2)' }}><div style={{ height: '100%', background: '#fff', width: `${((slideIdx + 1) / slides.length) * 100}%`, transition: 'width .3s' }} /></div>
          <button onClick={() => setView('overview')} style={{ position: 'absolute', top: 16, right: 20, background: 'rgba(255,255,255,.2)', border: 'none', color: '#fff', borderRadius: '50%', width: 36, height: 36, cursor: 'pointer', fontSize: 20, zIndex: 201 }}>×</button>
          <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '60px 40px', textAlign: 'center' }}>
            {slides[slideIdx].type === 'hook' && <div><div style={{ fontSize: 64, marginBottom: 24 }}>{slides[slideIdx].icon}</div><h1 style={{ color: '#fff', fontSize: 'clamp(1.5rem,4vw,2.5rem)', fontWeight: 700, marginBottom: 16 }}>{slides[slideIdx].title}</h1><p style={{ color: 'rgba(255,255,255,.85)', fontSize: '1.1rem' }}>Let's dive in! 🚀</p></div>}
            {slides[slideIdx].type === 'content' && <div style={{ maxWidth: 600 }}><p style={{ color: '#fff', fontSize: 'clamp(1.1rem,2.5vw,1.4rem)', lineHeight: 1.65, whiteSpace: 'pre-line', fontWeight: 500 }}>{slides[slideIdx].text}</p></div>}
            {slides[slideIdx].type === 'cta' && <div><div style={{ fontSize: 64, marginBottom: 24 }}>🧠</div><p style={{ color: '#fff', fontSize: '1.4rem', fontWeight: 700, marginBottom: 24 }}>Ready to test what you learned?</p><button onClick={startQuiz} style={{ background: '#fff', color: '#b45309', border: 'none', borderRadius: 12, padding: '16px 48px', fontSize: '1.1rem', fontWeight: 700, cursor: 'pointer' }}>Take the Quiz →</button></div>}
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0 24px 32px' }}>
            <button onClick={() => setSlideIdx(i => Math.max(0, i - 1))} disabled={slideIdx === 0} style={{ background: 'rgba(255,255,255,.2)', border: 'none', color: '#fff', borderRadius: 8, padding: '10px 20px', cursor: slideIdx === 0 ? 'not-allowed' : 'pointer', opacity: slideIdx === 0 ? 0.4 : 1, fontWeight: 600 }}>‹ Back</button>
            {slideIdx < slides.length - 1 && <button onClick={() => setSlideIdx(i => i + 1)} style={{ background: 'rgba(255,255,255,.25)', border: 'none', color: '#fff', borderRadius: 8, padding: '10px 20px', cursor: 'pointer', fontWeight: 600 }}>Next ›</button>}
          </div>
        </div>
      )}

      {view === 'quiz' && (
        <div style={{ position: 'fixed', inset: 0, background: 'linear-gradient(180deg,#78350f 0%,#b45309 100%)', zIndex: 200, display: 'flex', flexDirection: 'column' }}>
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
                {selectedAnswer !== null && <button onClick={nextQuestion} style={{ marginTop: 28, background: '#fff', color: '#78350f', border: 'none', borderRadius: 12, padding: '14px 48px', fontSize: '1rem', fontWeight: 700, cursor: 'pointer', display: 'block', margin: '28px auto 0' }}>{quizQIdx < lesson.quiz.length - 1 ? 'Next Question →' : 'See Results'}</button>}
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
                  <button onClick={nextLesson} style={{ background: '#fff', color: '#78350f', border: 'none', borderRadius: 10, padding: '12px 24px', fontWeight: 700, cursor: 'pointer' }}>{currentLessonIdx < LESSONS.length - 1 ? 'Next Lesson →' : 'Back to Dashboard'}</button>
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
            <button onClick={startQuiz} style={{ background: '#b45309', color: '#fff', border: 'none', borderRadius: 10, padding: '12px 24px', fontWeight: 700, cursor: 'pointer' }}>Retry</button>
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
            <div style={{ background: 'linear-gradient(135deg,#fef3c7,#fde68a)', border: '1px solid #fcd34d', borderRadius: 12, padding: 14, marginBottom: 14, textAlign: 'center' }}>
              <p style={{ fontWeight: 700, color: '#92400e', fontSize: 15 }}>🪙 Earn up to <strong>{mastery.maxReward} coins</strong> for skipping ahead!</p>
              <p style={{ fontSize: 12, color: '#b45309', marginTop: 3 }}>{mastery.questions.length} questions · need {Math.round(MASTERY_PASS_PCT * 100)}%+ to pass</p>
            </div>
            <div style={{ background: '#fef2f2', border: '1px solid #fecaca', borderRadius: 12, padding: 12, marginBottom: 24 }}>
              <p style={{ color: '#991b1b', fontSize: 13, fontWeight: 600 }}>⚠️ Wrong answers cost hearts. This is a high-stakes check.</p>
            </div>
            <div style={{ display: 'flex', gap: 10 }}>
              <button onClick={() => setMastery(null)} style={{ flex: 1, padding: '13px 0', background: '#f3f4f6', border: '1px solid #e5e7eb', borderRadius: 10, fontWeight: 600, cursor: 'pointer', color: '#374151', fontSize: 14 }}>Not Right Now</button>
              <button onClick={startMasteryQuiz} style={{ flex: 1.4, padding: '13px 0', background: 'linear-gradient(135deg,#b45309,#d97706)', border: 'none', borderRadius: 10, fontWeight: 700, cursor: 'pointer', color: '#fff', fontSize: 14 }}>Start Mastery Check →</button>
            </div>
          </div>
        </div>
      )}

      {mastery?.phase === 'quiz' && (
        <div style={{ position: 'fixed', inset: 0, background: 'linear-gradient(180deg,#78350f 0%,#b45309 100%)', zIndex: 300, display: 'flex', flexDirection: 'column' }}>
          <div style={{ height: 4, background: 'rgba(255,255,255,.15)' }}><div style={{ height: '100%', background: '#fde68a', width: `${((mastery.qIdx + 1) / mastery.questions.length) * 100}%`, transition: 'width .3s' }} /></div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 20px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <button onClick={() => setMastery(null)} style={{ background: 'rgba(255,255,255,.15)', border: 'none', color: '#fff', borderRadius: '50%', width: 36, height: 36, cursor: 'pointer', fontSize: 18 }}>×</button>
              <span style={{ background: 'rgba(253,230,138,.25)', borderRadius: 20, padding: '5px 14px', color: '#fde68a', fontSize: 13, fontWeight: 700 }}>🚀 MASTERY CHECK</span>
            </div>
            <div style={{ display: 'flex', gap: 10 }}>
              <span style={{ background: 'rgba(255,255,255,.15)', borderRadius: 20, padding: '6px 14px', color: '#fff', fontWeight: 700 }}>🪙 {tokens}</span>
              <span style={{ background: 'rgba(255,255,255,.15)', borderRadius: 20, padding: '6px 14px', color: '#fff', fontWeight: 700 }}>❤️ {hearts}</span>
            </div>
          </div>
          <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px 24px' }}>
            <div style={{ maxWidth: 700, width: '100%' }}>
              <p style={{ color: 'rgba(253,230,138,.8)', fontSize: '0.82rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: 1, marginBottom: 6 }}>From: {mastery.questions[mastery.qIdx]?.fromTitle}</p>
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
              {mastery.selectedAnswer !== null && <button onClick={nextMasteryQuestion} style={{ marginTop: 28, background: '#fde68a', color: '#78350f', border: 'none', borderRadius: 12, padding: '14px 48px', fontSize: '1rem', fontWeight: 700, cursor: 'pointer', display: 'block', margin: '28px auto 0' }}>{mastery.qIdx < mastery.questions.length - 1 ? 'Next Question →' : 'See Results'}</button>}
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
                  <p style={{ color: '#fde68a', fontWeight: 800, fontSize: '1.3rem' }}>🪙 +{mastery.coinsEarned} coins earned!</p>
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
          <button onClick={openHeartShop} style={{ width: '100%', background: 'linear-gradient(135deg,#fb923c,#f97316)', borderRadius: 10, padding: 14, marginBottom: 20, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6, border: 'none', cursor: hearts < maxHearts ? 'pointer' : 'default' }}>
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
                style={{ display: 'flex', alignItems: 'center', padding: '12px 16px', marginBottom: 8, borderRadius: 8, cursor: 'pointer', transition: 'all .2s', background: isActive ? '#b45309' : st === 'completed' ? '#fff7ed' : '#f9fafb', border: `1px solid ${isActive ? '#b45309' : st === 'completed' ? '#fed7aa' : 'transparent'}`, opacity: st === 'locked' && !isSkippable ? 0.45 : 1, color: isActive ? '#fff' : '#374151' }}>
                <div style={{ width: 32, height: 32, borderRadius: '50%', flexShrink: 0, marginRight: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14, fontWeight: 700, background: isActive ? 'rgba(255,255,255,.25)' : st === 'completed' ? '#f59e0b' : isSkippable ? '#fef3c7' : '#e5e7eb', color: isActive ? '#fff' : st === 'completed' ? '#fff' : isSkippable ? '#b45309' : '#6b7280' }}>
                  {st === 'completed' ? '✓' : isSkippable ? '🚀' : st === 'locked' ? '🔒' : idx + 1}
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <p style={{ margin: 0, fontWeight: 600, fontSize: 14, lineHeight: 1.3 }}>{l.title}</p>
                  {isSkippable && <p style={{ margin: '2px 0 0', fontSize: 11, color: '#b45309', fontWeight: 600 }}>Tap to skip ahead</p>}
                </div>
              </div>
            );
          })}
        </div>

        <div style={{ background: '#fff', borderRadius: 12, padding: 40, boxShadow: '0 2px 8px rgba(0,0,0,.08)', border: '1px solid #e5e7eb', overflowY: 'auto' }}>
          <div style={{ height: 6, background: '#f3f4f6', borderRadius: 3, marginBottom: 32, overflow: 'hidden' }}>
            <div style={{ height: '100%', background: '#b45309', width: `${(completedLessons.size / LESSONS.length) * 100}%`, transition: 'width .4s', borderRadius: 3 }} />
          </div>
          <div style={{ animation: 'fadeIn .4s ease' }}>
            <p style={{ color: '#6b7280', fontSize: 14, marginBottom: 8 }}>Loans & Debt → {lesson.title}</p>
            <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 24 }}>
              <span style={{ fontSize: 40 }}>{lesson.icon}</span>
              <h1 style={{ margin: 0, fontSize: 'clamp(1.4rem,3vw,2rem)', fontWeight: 700, color: '#111827' }}>{lesson.title}</h1>
            </div>
            <div style={{ background: '#f9fafb', borderRadius: 10, border: '1px solid #e5e7eb', padding: 24, marginBottom: 28 }}>
              <h3 style={{ fontSize: 16, fontWeight: 600, color: '#111827', marginBottom: 12 }}>What you'll learn:</h3>
              {lesson.content.map((para, i) => <p key={i} style={{ color: '#374151', fontSize: 15, lineHeight: 1.6, marginBottom: 10, whiteSpace: 'pre-line' }}>{para}</p>)}
            </div>
            <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap' }}>
              <button onClick={startSlideshow} style={{ background: '#b45309', color: '#fff', border: 'none', borderRadius: 8, padding: '13px 28px', fontSize: 16, fontWeight: 600, cursor: 'pointer' }}>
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
