import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import DashTopbar from '../components/layout/DashTopbar.jsx';
import { useAppContext } from '../context/AppContext.jsx';
import { ACTIONS } from '../context/appReducer.js';

const STORAGE_KEY = 'savingMoneyState';
const PAGE_KEY = 'pf-saving';
const MAX_HEARTS = 5;
const COIN_PER_CORRECT = 5;
const SKIP_COIN_PER_LESSON = 30;
const MASTERY_PASS_PCT = 0.6;

const LESSONS = [
  {
    id: 1, title: 'Why Saving Money Is Your Most Important Habit', icon: '💰',
    content: [
      'Saving money is not a financial technique - it is the foundational habit that makes every other financial goal possible 🏗️\n\nWithout savings, you cannot invest. Cannot weather emergencies. Cannot take calculated risks.\n\nWith savings, every other financial door opens. It is the master key.',
      `The savings crisis hiding in plain sight 😮\n\nNearly 60% of Americans cannot cover a $1,000 emergency from savings.\n\n40% of adults would struggle to cover a $400 unexpected expense without borrowing.\n\nThe median American retirement savings for people aged 55–64 is under $135,000 - far short of what\'s needed.\n\nThese are not income problems. They are savings habit problems.`,
      `The three things savings actually buys you 🛒\n\n1. Security - a buffer between you and financial disaster. One crisis doesn\'t become a catastrophe.\n\n2. Freedom - the ability to leave bad jobs, take opportunities, and make decisions from strength rather than desperation.\n\n3. Options - every major life goal (homeownership, early retirement, career changes, travel) requires accumulated savings.\n\nYou are not saving money. You are buying security, freedom, and options.`,
      'The compounding argument - time is non-renewable ⏰\n\nSaving $200/month starting at age 25, at 8% average return → $702,000 by age 65.\n\nSaving $200/month starting at age 35, at 8% average return → $298,000 by age 65.\n\nThe 10-year delay costs $404,000 - while contributing only $24,000 more.\n\nTime is the only variable in personal finance you cannot buy back. Every year of delay is exponentially expensive.',
      `Saving is not deprivation - it\'s intention 💡\n\nThe cultural narrative around saving is wrong: it frames saving as sacrifice and spending as living.\n\nReality: intentional saving IS living - it is directing your money toward what genuinely matters to you.\n\nUndirected spending, by contrast, often produces surprisingly little happiness per dollar.\n\nHigh savers consistently report greater life satisfaction, less stress, and more meaningful experiences than high spenders at equivalent income levels.`,
      'The savings rate: the single most important financial metric 📊\n\nNot your income. Not your investment returns. Not your debt balance.\n\nYour savings rate - the percentage of income you keep - is the primary driver of long-term financial outcomes.\n\nA person earning $50,000 and saving 20% ($10,000/year) will outperform a person earning $100,000 and saving 5% ($5,000/year) - in savings accumulation, financial security, and long-term wealth.\n\nIncome is what you earn. Savings rate is what you keep. Only one is truly in your control every month.',
    ],
    quiz: [
      { q: 'What percentage of Americans cannot cover a $1,000 emergency from savings?', options: ['About 20%', 'About 35%', 'Nearly 60%', 'Over 80%'], correct: 2 },
      { q: 'What are the three things that savings actually buys you?', options: ['Income, credit, and investments', 'Security, freedom, and options', 'Happiness, status, and comfort', 'Retirement, housing, and education'], correct: 1 },
      { q: 'Saving $200/month from age 25 vs. age 35 at 8% return - what is the approximate cost of the 10-year delay?', options: ['About $24,000 (the extra contributions missed)', 'About $100,000', 'About $250,000', 'About $404,000'], correct: 3 },
      { q: 'Why is savings rate considered the most important financial metric?', options: ['It is required by financial advisors', 'It is the primary driver of long-term wealth regardless of income level', 'It determines your credit score', 'It is the only metric banks track'], correct: 1 },
      { q: 'Which person will accumulate MORE savings over time?', options: ['Someone earning $100,000 and saving 5% ($5,000/year)', 'Someone earning $50,000 and saving 20% ($10,000/year)', 'They will accumulate the same amount', 'It depends entirely on investment returns'], correct: 1 },
    ],
  },
  {
    id: 2, title: 'How Much Should You Save? - Building the Right Target', icon: '🎯',
    content: [
      `There is no universal savings rate that works for everyone - but there are clear frameworks that help you find YOUR number 🧮\n\nThe right savings target balances current life quality with future financial security.\n\nToo little and you\'re financially fragile. Too much and you\'re unnecessarily sacrificing quality of life today.`,
      `Framework 1: The 50/30/20 Rule - the classic starting point 📊\n\n50% of after-tax income → Needs (rent, utilities, groceries, insurance, minimum debt payments)\n\n30% → Wants (dining, entertainment, travel, hobbies, subscriptions)\n\n20% → Savings and extra debt repayment\n\nDesigned by Senator Elizabeth Warren in \'All Your Worth.\' Simple, durable, and effective for most people.\n\nIf 20% savings feels impossible right now - that\'s critical information about your expense structure.`,
      'Framework 2: The savings rate ladder 🪜\n\nSavings rate and projected retirement age are directly linked:\n\n5% savings rate → Retire at ~66 (traditional)\n\n10% savings rate → Retire at ~60\n\n20% savings rate → Retire at ~52\n\n30% savings rate → Retire at ~46\n\n50% savings rate → Retire at ~37\n\nEvery percentage point increase in your savings rate meaningfully accelerates your financial independence timeline.',
      'Framework 3: Goal-based savings targets 🏆\n\nRather than a single savings rate, allocate toward specific goals:\n\nEmergency fund: 3–6 months of essential expenses (priority #1 - build this first)\n\nRetirement: 15% of gross income is the most widely cited target (including employer match)\n\nShort-term goals (vacation, car, appliance): calculated monthly contribution based on timeline\n\nDown payment: typically 20% of target home price, saved over a defined period\n\nEach goal gets its own savings stream. Nothing gets funded by accident.',
      `The income-adjusted reality check 💡\n\nDifferent income levels require different strategies:\n\nUnder $40k/year: Focus first on $1,000 emergency fund, then employer match, then eliminate high-interest debt. Even 5% is meaningful progress.\n\n$40k–$80k/year: Target 15–20% total. Balance emergency fund, retirement, and one short-term goal simultaneously.\n\nOver $80k/year: 20–30%+ is achievable. Maximize tax-advantaged accounts first. Add taxable investing after.\n\nThe goal is not the same percentage for everyone - it\'s the highest sustainable rate given your real circumstances.`,
      `The savings floor: your non-negotiable minimum 🔒\n\nRegardless of income, establish a savings floor - the absolute minimum you save every single month.\n\nThis is not your target. It\'s your floor.\n\nEven $50/month is a floor. Even $25. The floor matters because it means savings happen in bad months, not just good ones.\n\nHigh savers don\'t save more in good months and stop in bad months. They maintain their floor in bad months and increase it in good ones.\n\nThe floor is the habit. The habit is everything.`,
    ],
    quiz: [
      { q: 'In the 50/30/20 rule, what does the 20% represent?', options: ['Entertainment and dining', 'Rent and essential bills', 'Savings and extra debt repayment', 'Groceries and transportation'], correct: 2 },
      { q: 'Approximately what retirement age corresponds to a 20% savings rate?', options: ['Age 66', 'Age 60', 'Age 52', 'Age 46'], correct: 2 },
      { q: 'What is the most widely cited retirement savings target as a percentage of gross income?', options: ['5%', '10%', '15%', '25%'], correct: 2 },
      { q: 'What is a \'savings floor\' and why does it matter?', options: ['The maximum amount you can save per month', 'The non-negotiable minimum saved every month - maintaining the habit even in difficult months', 'The base interest rate on savings accounts', 'The minimum balance required to open a savings account'], correct: 1 },
      { q: 'What is the first savings priority for someone earning under $40,000/year?', options: ['Maxing out a Roth IRA', 'Saving 20% of income immediately', 'Building a $1,000 emergency fund', 'Investing in index funds'], correct: 2 },
    ],
  },
  {
    id: 3, title: 'The Psychology of Saving - Why It\'s Hard and How to Win', icon: '🧠',
    content: [
      'Saving is simple in theory and difficult in practice - not because of math, but because of psychology 🧠\n\nThe human brain was not designed for modern financial life.\n\nUnderstanding the specific cognitive biases that undermine saving is the first step to defeating them.',
      `Bias #1: Present Bias - why \'I\'ll save more next month\' is always a lie ⏰\n\nThe brain systematically overvalues immediate rewards and undervalues future ones.\n\nThis is not a character flaw - it\'s a deeply wired evolutionary mechanism.\n\nBut in financial life, it means your future self is always underrepresented in today\'s decisions.\n\nCountermeasure: Automate savings so the decision is made once, not repeatedly. Remove present bias from the equation entirely.`,
      `Bias #2: Lifestyle Inflation - the wealth silently eating your raises 📈\n\nIncome rises → lifestyle rises to match → savings rate stays flat.\n\nThis \'hedonic treadmill\' is why high earners so often have low net worth.\n\nYou get a $5,000 raise. Your housing, car, dining, and shopping quietly absorb it within 6 months.\n\nCountermeasure: Commit to saving 50–100% of every raise before lifestyle adjusts. Implement the \'Save the Raise\' rule immediately upon each income increase.`,
      `Bias #3: Optimism Bias - \'I\'ll be fine, it\'ll work out\' 🌈\n\nPeople systematically overestimate their future income and underestimate future expenses.\n\nThis produces the dangerous belief that saving urgently isn\'t necessary - the future will be better.\n\nCountermeasure: Look at specific numbers, not vague optimism. Calculate exactly what $0 saved by age 55 looks like vs. $500/month saved. Make the future concrete.`,
      `Bias #4: The Diderot Effect - one purchase triggers a cascade 🛍️\n\nNamed after the philosopher Denis Diderot: acquiring one new possession creates a spiral of additional spending to \'match\' it.\n\nNew couch → need new curtains → need new rug → need new coffee table.\n\nNew car → need better audio system → need nicer commuting clothes → need parking upgrade.\n\nCountermeasure: When making a significant purchase, identify the likely cascade. Budget for the full Diderot effect, not just the first purchase.`,
      `Bias #5: Social Comparison - keeping up with the Joneses (who are broke) 👥\n\nHuman brains compare continuously. Social media amplifies this: curated consumption displays create artificial spending pressure.\n\nCritically: the Joneses are often broke. The new car is financed. The vacation was credit card debt. The watch is leveraged.\n\nWealth is largely invisible. Debt is highly visible and often mistaken for wealth.\n\nCountermeasure: Track your own net worth monthly. Compare yourself to your own prior month - not others\' consumption.`,
      'The master countermeasure: automation 🤖\n\nAll five biases share a common vulnerability: they operate at the moment of decision.\n\nAutomation removes the moment of decision entirely.\n\nWhen savings transfer automatically on payday, before you can spend the money, every psychological bias is bypassed simultaneously.\n\nAutomation is not a convenience feature. It is the single most powerful behavioral intervention in personal finance.\n\nEvery dollar you can automate into savings is a dollar that has escaped the reach of every bias listed above.',
    ],
    quiz: [
      { q: 'What is \'present bias\' and how does it undermine saving?', options: ['Spending more during holidays', 'Overvaluing immediate rewards and undervaluing the future, making \'save later\' a persistent trap', 'Preferring current bank accounts over future investments', 'Spending more when physically present in stores'], correct: 1 },
      { q: 'What is the \'Save the Raise\' rule?', options: ['Save all income from a second job', 'Commit to saving 50–100% of each raise before lifestyle adjusts to the higher income', 'Raise your savings account interest rate annually', 'Save a raise equivalent in coins'], correct: 1 },
      { q: 'What is the Diderot Effect?', options: ['Spending less after acquiring new possessions', 'A French tax on luxury goods', 'One new purchase triggering a cascade of additional spending to match it', 'The tendency to save more after reading philosophy'], correct: 2 },
      { q: 'Why is visible wealth often misleading when comparing yourself to others?', options: ['Wealthy people hide their money offshore', 'True wealth is often invisible while debt-financed consumption is highly visible and mistaken for wealth', 'Social media only shows poor people', 'Banks prevent wealthy people from spending visibly'], correct: 1 },
      { q: 'Why is automation the master countermeasure against all psychological biases?', options: ['Automation earns bonus interest', 'All biases operate at the moment of decision - automation removes that moment entirely', 'Banks require automated saving for premium accounts', 'Automation is required by financial advisors'], correct: 1 },
    ],
  },
  {
    id: 4, title: 'The Savings Account Ecosystem - Where to Keep Every Dollar', icon: '🏦',
    content: [
      'Not all savings belong in the same account - and the wrong account choice costs you hundreds or thousands annually 📍\n\nDifferent savings goals have different time horizons, access needs, and risk tolerances.\n\nMatching each dollar to the right account type is a high-ROI, zero-effort optimization.',
      'Account Type 1: High-Yield Savings Account (HYSA) 🥇\n\nBest for: Emergency fund, short-term goals (under 2 years), sinking funds.\n\nKey features: FDIC insured up to $250,000. Transfers in 1–3 business days. Currently paying 4–5% APY at top online banks.\n\nTop providers: Ally, Marcus by Goldman Sachs, SoFi, Discover, American Express Savings, Synchrony.\n\n$20,000 emergency fund at 4.5% APY = $900/year in interest - completely passive, zero risk.',
      'Account Type 2: Money Market Account (MMA) 💼\n\nBest for: Larger balances needing occasional check-writing access.\n\nKey features: Similar to HYSA in rates. Often includes debit card or check-writing privileges. Higher minimum balance requirements at some banks.\n\nBest use case: Business emergency funds, accounts where you occasionally need to write a check directly.\n\nNot meaningfully better than a HYSA for most individual savers.',
      `Account Type 3: Certificates of Deposit (CDs) 🔒\n\nBest for: Money you definitely won\'t need for a specific, fixed time period.\n\nKey features: Higher interest rates than HYSA (currently 5–5.5% at many banks). Fixed term (3 months to 5 years). Early withdrawal penalty (typically 60–180 days of interest).\n\nCD Ladder strategy: Split savings into multiple CDs with staggered maturity dates (3, 6, 12, 18, 24 months). Provides higher rates while maintaining periodic access.\n\nNever use CDs for emergency funds - the access penalty is incompatible with emergency use.`,
      `Account Type 4: Tax-Advantaged Accounts - the savings multiplier 🚀\n\nThese accounts don\'t just save money - they save on taxes too.\n\n401(k) / 403(b): Pre-tax contributions reduce taxable income now. Employer match = instant 50–100% return on matched contributions. Growth is tax-deferred.\n\nRoth IRA: After-tax contributions. Grows completely tax-free. Qualified withdrawals in retirement are 100% tax-free. Contribution limit: $7,000/year (2024).\n\nHSA (Health Savings Account): Triple tax advantage - contributions are pre-tax, growth is tax-free, withdrawals for medical expenses are tax-free. The most tax-efficient account available.`,
      'Account Type 5: Brokerage Accounts - for longer-term goals 📈\n\nBest for: Goals 5+ years away that benefit from investment growth (not pure savings).\n\nKey features: No contribution limits. No withdrawal restrictions. Taxable - capital gains and dividends are taxed.\n\nTypically used for: House down payment (5+ year timeline), early retirement savings beyond tax-advantaged limits, wealth accumulation.\n\nNot appropriate for emergency funds or short-term goals - market fluctuations can reduce value at the worst time.',
      `The account matching framework 🎯\n\nEmergency fund (immediate access needed) → HYSA\n\nShort-term goals under 2 years → HYSA or short-term CD\n\nMedium-term goals 2–5 years → CD ladder or conservative brokerage\n\nRetirement → 401(k) to match, then Roth IRA, then HSA, then taxable brokerage\n\nGoals 5+ years with flexibility → brokerage account invested in index funds\n\nHealth expenses (current and future) → HSA (if eligible)\n\nMatch the account to the goal\'s time horizon. Wrong account = wrong outcome.`,
    ],
    quiz: [
      { q: 'What is the approximate annual interest earned on a $20,000 HYSA at 4.5% APY?', options: ['About $90', 'About $200', 'About $900', 'About $4,500'], correct: 2 },
      { q: 'Why should you never keep your emergency fund in a CD?', options: ['CDs are not FDIC insured', 'CDs earn too little interest', 'Early withdrawal penalties make CDs incompatible with emergency use', 'CDs are only available to businesses'], correct: 2 },
      { q: 'What makes an HSA the most tax-efficient account available?', options: ['It has no contribution limits', 'It offers a triple tax advantage: pre-tax contributions, tax-free growth, and tax-free qualified withdrawals', 'Employers are required to match HSA contributions', 'HSA funds never expire'], correct: 1 },
      { q: 'What is a CD Ladder strategy?', options: ['Investing in CDs issued by multiple banks', 'Splitting savings into multiple CDs with staggered maturity dates to get higher rates with periodic access', 'Climbing interest rate tiers at a single bank', 'Automatically rolling CDs into stocks at maturity'], correct: 1 },
      { q: 'Which account type is best for a goal with a 7-year time horizon?', options: ['High-Yield Savings Account', 'Money Market Account', 'Certificate of Deposit', 'Brokerage account invested in index funds'], correct: 3 },
    ],
  },
  {
    id: 5, title: 'Finding the Money - Advanced Strategies to Save More', icon: '💡',
    content: [
      `The most common obstacle to saving is the belief that there\'s nothing left to save 😤\n\nFor most people, this is demonstrably false - but the money is hidden in plain sight.\n\nThese evidence-based strategies consistently reveal $200–600/month in available savings for the average household.`,
      `Strategy 1: The Spending Audit - your most powerful first move 🔍\n\nDownload every bank and credit card statement from the past 3 months.\n\nCategorize every transaction. No exceptions.\n\nCircle every charge you forgot about, every subscription you barely use, every category that surprised you.\n\nMost people find $75–200/month in \'invisible\' spending on the first audit alone.\n\nThis is not about cutting everything. It\'s about eliminating the spending that produces zero happiness and zero value.`,
      `Strategy 2: The Subscription Audit - recurring charges that compound silently 📱\n\nThe average American household pays for 4+ subscriptions they rarely or never use.\n\nList every single recurring charge: streaming, apps, memberships, software, news sites, boxes, gym.\n\nFor each one, ask: \'Have I used this in the past 30 days? Would I pay for it today knowing exactly what I get?\'\n\nCancel anything that fails both questions. Immediately.\n\nSet a calendar reminder to re-audit in 90 days - new subscriptions creep back in silently.`,
      `Strategy 3: The Renegotiation Play - call and ask for less 📞\n\nInternet, phone, insurance, credit card interest rates, gym memberships - all are negotiable.\n\nScript: \'I\'ve been a customer for X years and I\'m reviewing my bills. I\'m considering switching to [competitor] unless I can get a better rate. What can you offer me?\'\n\nSuccess rate: 70–80% of callers get some reduction.\n\nAverage savings: $50–150/month across 2–3 renegotiated bills.\n\nTime investment: 30–45 minutes total. Annual return: $600–1,800. That\'s an extraordinary ROI on your time.`,
      'Strategy 4: The Grocery Optimization System 🛒\n\nGroceries are the highest-leverage variable necessity for most households.\n\nMeal plan every week before shopping - reduces waste and impulse purchases dramatically.\n\nShop with a written list and never while hungry (hunger increases impulsive buying by 64%).\n\nBuy store brands for commodities: flour, oil, canned goods, cleaning supplies. Typically 20–30% cheaper, often identical quality.\n\nBuy in bulk for high-use non-perishables: paper products, grains, legumes, frozen proteins.\n\nAverage household savings from these habits: $200–400/month.',
      `Strategy 5: The \'Save the Difference\' micro-habit 💸\n\nEvery time you make a frugal choice - coupon, discount, switching to cheaper option - immediately transfer the difference to savings.\n\nGot $30 off with a promo code? Transfer $30 to savings right now, before you do anything else.\n\nChose the $12 lunch instead of the $18 lunch? Transfer $6 to savings.\n\nThis habit serves two purposes: it captures real savings before they evaporate into other spending, and it creates a powerful psychological reward loop - frugal decisions become satisfying rather than feeling like deprivation.`,
      `Strategy 6: Income-boosting for faster saving acceleration 🚀\n\nSometimes the fastest path to a higher savings rate is earning more, not just spending less.\n\nSide income that can be fully allocated to savings: freelancing, consulting, gig work, selling unused items.\n\nBecause living expenses are already covered by primary income, side income has a near-100% savings rate.\n\n$500/month in side income fully saved = $6,000/year = significant emergency fund or investment capital.\n\nThis isn\'t a requirement - it\'s an accelerator. Optimize spending first, then consider income growth as a savings multiplier.`,
    ],
    quiz: [
      { q: 'How much do most people find in \'invisible\' spending on their first thorough spending audit?', options: ['$10–25 per month', '$75–200 per month', '$500–1,000 per month', 'Less than $10 per month'], correct: 1 },
      { q: 'What question should you ask for every subscription during an audit?', options: ['Is this the cheapest option available?', 'Have I used this in the past 30 days, and would I pay for it today knowing exactly what I get?', 'Does this subscription offer a student discount?', 'How long have I had this subscription?'], correct: 1 },
      { q: 'What is the approximate success rate of calling service providers to negotiate a lower rate?', options: ['10–20%', '30–40%', '70–80%', 'Near 100%'], correct: 2 },
      { q: 'By how much does hunger increase impulsive grocery buying?', options: ['About 10%', 'About 30%', 'About 64%', 'About 100%'], correct: 2 },
      { q: 'Why does side income have a near-100% savings rate when primary income covers living expenses?', options: ['Side income is taxed at a lower rate', 'Side income is not tracked by banks', 'Since living expenses are already covered, every dollar of side income can go directly to savings', 'Side income qualifies for special savings accounts'], correct: 2 },
    ],
  },
  {
    id: 6, title: 'Automating Your Savings - Building Wealth on Autopilot', icon: '🤖',
    content: [
      'The most reliable saving system requires the least willpower 🤖\n\nWillpower is finite, inconsistent, and depleted by every decision you make throughout the day.\n\nAutomation is infinite, perfectly consistent, and costs zero willpower.\n\nThe architecture of automated saving is one of the highest-value systems you will ever build.',
      `The \'Pay Yourself First\' mechanism - in precise detail 💸\n\nTraditional approach (fails): Earn → Spend on everything → Hope something is left → Save the remainder (usually $0).\n\nPay Yourself First (works): Earn → Automatic transfer to savings → Spend what remains.\n\nThe mechanism: set up automatic transfers on the day your paycheck arrives - before you see the money, before you budget it, before any discretionary spending occurs.\n\nPsychological effect: you adjust your lifestyle to the remaining amount. Within 2–3 months, you don\'t miss the automated portion.`,
      'Setting up your automation cascade 🌊\n\nPayday → Emergency fund transfer (until funded)\n\nPayday → 401(k) contribution (pre-tax, comes out before you even see it)\n\nPayday → Roth IRA transfer (monthly contribution toward annual limit)\n\nPayday → Sinking fund contributions (car repair, home maintenance, annual bills)\n\nPayday → Short-term goal savings (vacation, appliance, gift fund)\n\nRemaining → Checking account for all living expenses\n\nThis cascade runs automatically every pay period. You review it quarterly. Savings happen whether you think about them or not.',
      `Starting small and scaling systematically 📈\n\nCan\'t automate $500/month yet? Start with $25. Or $50. The amount is secondary - the system is primary.\n\nThe 1% rule: each month, increase your automated savings by 1% of income. This is small enough to be imperceptible but compounds significantly.\n\nFrom 5% to 6% to 7% to 8% - you reach 15% savings in 10 months without a single painful sacrifice.\n\nMost people never notice the incremental reductions because lifestyle adjusts gradually rather than abruptly.`,
      `Round-up savings apps - micro-automation 🪙\n\nApps like Acorns, Chime, and many banks\' native features round up every purchase to the nearest dollar and save the difference.\n\nPurchase $4.37 coffee → $0.63 rounds up to savings.\n\nThe amounts are small individually ($20–40/month typically) but they establish the saving habit and add up.\n\nBest used as a supplement to primary automation, not a replacement.\n\nThe behavioral value - training yourself to see every transaction as a savings opportunity - exceeds the dollar value.`,
      `Automating raises, bonuses, and windfalls 💨\n\nThe most dangerous financial moment: when unexpected money arrives in your account.\n\nWithout a plan, lifestyle absorption is nearly guaranteed.\n\nCreate a personal \'windfall policy\' in advance:\n\n\'Tax refunds: 50% to savings, 50% to spending.\'\n\n\'Work bonuses: 75% to savings, 25% to spending.\'\n\n\'Gifts of $100+: directly to [named goal].\'\n\nHaving a pre-committed policy removes the in-the-moment decision (and the psychological biases that corrupt it).`,
      `Account architecture for automated saving 🏛️\n\nThe system works best when accounts are clearly separated:\n\nPrimary Checking: receives paycheck, pays bills, funds daily life.\n\nHYSA at different bank: emergency fund. The friction of transfer delays prevents casual withdrawal.\n\nGoal accounts: named sub-accounts for each goal (\'Vacation 2025\', \'New Car Fund\', \'Home Down Payment\').\n\nRetirement accounts: 401(k) auto-deducted from paycheck, Roth IRA auto-contributed monthly.\n\nNamed, separated accounts make saving feel real and make progress visible - both of which dramatically increase follow-through.`,
    ],
    quiz: [
      { q: 'What is the core difference between the traditional savings approach and \'Pay Yourself First\'?', options: ['Pay Yourself First requires a higher income', 'Traditional: save what remains after spending. Pay Yourself First: automate savings before spending anything', 'Pay Yourself First is only for retirement savings', 'Traditional approach uses automatic transfers; Pay Yourself First is manual'], correct: 1 },
      { q: 'What is the \'1% rule\' for scaling automated savings?', options: ['Save exactly 1% of income', 'Earn 1% interest on all savings', 'Increase automated savings by 1% of income each month - imperceptibly small but compounding significantly', 'Increase savings only when income grows by 1%'], correct: 2 },
      { q: 'Why should your HYSA emergency fund be at a DIFFERENT bank than your checking account?', options: ['Different banks offer higher FDIC coverage', 'The transfer friction discourages casual, non-emergency withdrawals', 'It is required by federal banking regulations', 'Same-bank transfers are taxed'], correct: 1 },
      { q: 'What is a \'windfall policy\' and why should it be created in advance?', options: ['An insurance policy against weather damage', 'A pre-committed rule for allocating unexpected money - created before arrival to bypass in-the-moment biases', 'A bank program for automatic bonus deposits', 'A policy that only applies to lottery winnings'], correct: 1 },
      { q: 'In the automation cascade, what is the FIRST transfer that should happen on payday?', options: ['Short-term goal savings', 'Sinking fund contributions', 'Emergency fund transfer (until fully funded)', 'Vacation fund contribution'], correct: 2 },
    ],
  },
  {
    id: 7, title: 'Saving for Specific Goals - The Goal-Based System', icon: '🏆',
    content: [
      `Vague saving produces vague results. Specific, named goals produce funded outcomes 🎯\n\nResearch on goal-setting consistently shows: named goals with specific dollar amounts and deadlines are funded at dramatically higher rates than general \'I should save more\' intentions.\n\nThis lesson teaches you to build a complete goal-based savings system.`,
      `The anatomy of a properly defined savings goal 🔬\n\nEvery goal needs five components to be fundable:\n\n1. Name - specific and meaningful (\'Paris Trip 2026,\' not \'vacation\')\n\n2. Target amount - exact dollar figure, fully researched\n\n3. Deadline - specific date\n\n4. Monthly contribution - Target ÷ Months remaining\n\n5. Dedicated account or sub-account\n\nExample: \'Paris Trip 2026: $4,800 needed by June 2026 (18 months) = $267/month in \'Paris 2026\' sub-account at Ally Bank.\'`,
      'Goal hierarchy - not all goals are equal priority 🏗️\n\nTier 1 - Non-negotiable protection goals:\n\nEmergency fund (3–6 months of essential expenses)\n\nThese get funded before any other goals, no matter what.\n\nTier 2 - High-priority wealth goals:\n\nRetirement (401k to match + Roth IRA)\n\nHigh-interest debt elimination\n\nTier 3 - Life enhancement goals:\n\nVacation, car, home improvement, education\n\nFunded simultaneously with Tier 2 once Tier 1 is complete.',
      `Sinking funds - the system that eliminates \'budget emergencies\' 🪣\n\nA sinking fund is a dedicated monthly savings stream for a predictable future irregular expense.\n\nCommon sinking funds:\n\nCar maintenance/repair: $75–100/month\n\nHome maintenance (1% of home value annually): $125–250/month for most homes\n\nHoliday gifts: calculate last year\'s total ÷ 12\n\nAnnual subscriptions and insurance premiums: annual total ÷ 12\n\nVehicle registration and inspection: annual total ÷ 12\n\nSinking funds transform \'budget-busting surprises\' into fully funded, zero-stress line items.`,
      'The house down payment - the largest savings goal most people face 🏠\n\nTarget: 20% of purchase price avoids PMI (Private Mortgage Insurance) and reduces monthly payment significantly.\n\nFor a $400,000 home: $80,000 down payment.\n\nAt $1,000/month savings: 80 months (6.7 years).\n\nAt $2,000/month savings: 40 months (3.3 years).\n\nStrategy: keep in a HYSA for timelines under 3 years. Consider conservative brokerage investments for 5+ year timelines.\n\nAlso research: first-time homebuyer programs, down payment assistance, FHA loans (3.5% down), and employer homeownership benefits.',
      `Tracking goal progress - motivation through visibility 📊\n\nInvisible progress is demotivating. Visible progress is compelling.\n\nUse a goal tracker (spreadsheet, app, or even a paper progress bar) showing each goal\'s:\n\nCurrent balance. Target amount. Percentage complete. Months remaining.\n\nUpdate it monthly. Share it with an accountability partner.\n\nBehavioral research shows: people who track goal progress visually are 42% more likely to complete the goal.\n\nThe tracker makes abstract future goals feel real and achievable - which is exactly what sustained motivation requires.`,
      `When goals compete for the same dollars - prioritization in practice 💡\n\nReal life: you have $500/month available to save and 6 goals.\n\nAllocation framework:\n\n1. Emergency fund: $200/month until fully funded (Tier 1 always first)\n\n2. 401(k) to capture full employer match: contribute enough via payroll to get 100% of match\n\n3. Roth IRA: $150/month ($1,800/year toward $7,000 limit)\n\n4. Sinking funds: $100/month (car + home + holiday)\n\n5. Life enhancement goal: $50/month toward the highest-priority Tier 3 goal\n\nThis isn\'t perfect - but it\'s real. Progress on all fronts, with protection goals prioritized.`,
    ],
    quiz: [
      { q: 'What are the five components every properly defined savings goal needs?', options: ['Bank account, interest rate, tax status, duration, advisor', 'Name, target amount, deadline, monthly contribution, dedicated account', 'Goal type, income requirement, credit score, timeline, risk level', 'Savings rate, employer match, tax bracket, timeline, liquidity'], correct: 1 },
      { q: 'What is a Tier 1 (non-negotiable protection) goal?', options: ['Vacation fund', 'New car savings', 'Emergency fund', 'Home improvement budget'], correct: 2 },
      { q: 'What is a sinking fund designed to solve?', options: ['Investment losses in the stock market', 'Predictable irregular future expenses that would otherwise feel like budget-busting surprises', 'Emergency medical costs', 'Credit card interest accumulation'], correct: 1 },
      { q: 'What is the down payment percentage that avoids Private Mortgage Insurance (PMI)?', options: ['3.5%', '10%', '15%', '20%'], correct: 3 },
      { q: 'By how much are people who track goal progress visually more likely to complete their goals?', options: ['10% more likely', '25% more likely', '42% more likely', '75% more likely'], correct: 2 },
    ],
  },
  {
    id: 8, title: 'Saving as a Couple and Family - Shared Financial Systems', icon: '👨‍👩‍👧',
    content: [
      'Shared finances multiply both the opportunity and the complexity of saving 🏠\n\nTwo incomes, shared goals, and aligned habits create extraordinary wealth-building acceleration.\n\nBut misaligned financial values are the #1 cause of relationship conflict - and a leading cause of divorce.\n\nBuilding a shared savings system is one of the most important financial conversations you will ever have.',
      'The three household savings models 💑\n\nModel 1 - Full Joint: All income pooled. All savings tracked together. Requires complete financial transparency and highly aligned values. Simplest to track.\n\nModel 2 - Full Separate: Each partner saves independently toward personal goals. Shared expenses split by agreement. Works well when financial independence is a mutual priority.\n\nModel 3 - Hybrid (most recommended): Joint account for shared expenses and shared savings goals. Separate personal accounts for individual discretionary spending. No-questions-asked autonomy within personal accounts.',
      `The hybrid model in savings practice 🔀\n\nCalculate total shared monthly savings targets: emergency fund, joint retirement (beyond individual 401ks), house down payment, family vacation.\n\nSplit contributions proportionally to income (not necessarily 50/50).\n\nExample: Partner A earns $70k (58%), Partner B earns $50k (42%).\n\nMonthly joint savings target $2,000: Partner A contributes $1,160, Partner B contributes $840.\n\nBoth partners also maintain personal \'no questions asked\' fun money accounts with full autonomy.`,
      `The Monthly Money Meeting - the most important shared ritual 📅\n\nSchedule: 30–45 minutes, first weekend of every month. Non-negotiable.\n\nAgenda:\n\n• Review all shared savings accounts - progress vs. targets\n\n• Check emergency fund status\n\n• Preview next month\'s irregular expenses and sinking fund needs\n\n• Update net worth tracker together\n\n• Celebrate progress milestones together\n\n• Discuss any planned large purchases\n\nRule: data only, no blame. Both partners must participate equally.\n\nCouples with monthly money meetings report 60% less financial conflict.`,
      `Savings conversations that work 🤝\n\nMost financial conflict comes from different \'money scripts\' - unconscious beliefs about money formed in childhood.\n\nCommon money script conflicts in couples:\n\n\'Money means security\' (saver) vs. \'Money is for living\' (spender).\n\n\'We should wait until we can afford it\' vs. \'You only live once.\'\n\nHighly effective conversation starter: \'When you were growing up, what was money like in your household?\'\n\nUnderstanding each other\'s money history reduces judgment and increases empathy. Financial alignment follows.`,
      `Teaching children to save - building generational financial health 👧\n\nAge 5–8: Transparent piggy bank so they can see savings grow. Simple concept: \'spend some, save some.\'\n\nAge 9–12: Three-jar system (Spend / Save / Give). Introduction to delayed gratification for specific goals.\n\nAge 13–16: Monthly personal budget for clothing, entertainment, personal items. Real consequences for overspending - they wait until next month.\n\nAge 17+: Full savings practice with multiple goals. Introduction to compound interest with real numbers from their own potential savings.\n\nChildren raised with active savings education demonstrate 40% better financial habits in adulthood - the impact persists for decades.`,
      `Protecting against the most common family savings saboteurs 🛡️\n\nSaboteur 1: Children\'s activities creep - sports, lessons, camps. Average: $1,000+/year per child, often much more. Budget this explicitly.\n\nSaboteur 2: Extended family financial pressure - \'loans\' that become gifts, events that require travel and gifts. Set clear, compassionate boundaries.\n\nSaboteur 3: Lifestyle upgrade pressure post-raise - new neighborhood, better school district, bigger home. Capture raises in savings before lifestyle adjusts.\n\nSaboteur 4: College savings paralysis - waiting until you \'can afford it\' means never starting. Even $50/month in a 529 at birth reaches $28,000+ by college at 7% average return.`,
    ],
    quiz: [
      { q: 'Why is the hybrid model most recommended for couples\' savings?', options: ['It requires no financial communication between partners', 'It combines shared accountability for joint goals with true individual autonomy for personal spending', 'It always splits expenses exactly 50/50', 'It is required by tax law for married couples'], correct: 1 },
      { q: 'In the hybrid model example (Partner A: $70k, Partner B: $50k), how much should Partner A contribute to a $2,000 monthly joint savings target?', options: ['$1,000 (50%)', '$1,160 (58% proportional to income)', '$840 (42%)', '$2,000 (as the higher earner)'], correct: 1 },
      { q: 'What is a \'money script\' in the context of couples\' financial communication?', options: ['A written financial plan both partners sign', 'An unconscious belief about money formed in childhood that drives adult financial behavior', 'A scripted conversation recommended by financial advisors', 'The automatic savings instructions given to a bank'], correct: 1 },
      { q: 'How much can $50/month saved in a 529 from birth reach by college at 7% average return?', options: ['About $10,000', 'About $18,000', 'About $28,000', 'About $50,000'], correct: 2 },
      { q: 'What is the most effective conversation starter for understanding a partner\'s money history?', options: ['\'What is your credit score?\'', '\'How much debt do you have?\'', '\'When you were growing up, what was money like in your household?\'', '\'What is your savings rate?\''], correct: 2 },
    ],
  },
  {
    id: 9, title: 'Building a Lifetime Savings Practice - From Habit to Wealth', icon: '🌊',
    content: [
      `Saving $500 once is meaningless. Saving consistently for 40 years is transformative 🌊\n\nThe gap between people who build wealth and those who don\'t is rarely income.\n\nIt is almost always consistency of savings habits compounded over decades.\n\nThis final lesson is about building a practice that evolves with your life and compounds into extraordinary outcomes.`,
      'Phase 1: Foundation Building (Year 1–2) 🏗️\n\nFocus: establish the automation, complete the emergency fund, capture employer match.\n\nSuccess metrics: automation running, emergency fund fully funded, no high-interest consumer debt.\n\nExpectations: this phase feels slow. Savings balances are small. Progress seems incremental.\n\nReality: you are laying the infrastructure that makes everything else possible. Every system you build now runs for decades.\n\nThe most important thing in Phase 1 is not the dollar amount - it is the habit infrastructure.',
      'Phase 2: Acceleration (Years 3–10) 🚀\n\nFocus: maximize savings rate, fully fund all tax-advantaged accounts, eliminate all consumer debt.\n\nWhat changes: raises are captured in savings (not lifestyle). Side income fully saved. Sinking funds fully operational - no budget surprises.\n\nSavings rate target: 20–30%.\n\nBy end of Phase 2: most people have 1–2 years of expenses saved, retirement accounts building meaningfully, and financial anxiety dramatically reduced or eliminated.\n\nThis is the decade where financial discipline pays the most visible dividends.',
      `Phase 3: Compounding Wealth (Years 10–30+) 💰\n\nFocus: maintain savings rate, optimize account types, let compound growth work.\n\nWhat happens in this phase: the math does most of the work.\n\n$100,000 invested at 8% average return grows to $466,000 in 20 years - without adding another dollar.\n\nYour job: don\'t interrupt the compounding. Maintain savings rate. Don\'t panic-sell in downturns.\n\nHigh savers in this phase often discover their investment growth exceeds their annual savings contribution - the inflection point where wealth truly compounds.`,
      `Adapting your savings system as life evolves 🔄\n\nYour system at 25 should look completely different at 45.\n\n25: Focus on emergency fund + employer match. Income lower, flexibility higher.\n\n30s with family: Add sinking funds for children\'s expenses. Revisit emergency fund target (more dependents = larger fund needed). Add 529 contributions.\n\n40s: Peak earning years - maximize savings rate aggressively. Consider early retirement planning if desired.\n\n50s: Catch-up contributions allowed in retirement accounts ($1,000 extra in IRA, $7,500 extra in 401k annually after age 50). Shift from accumulation to preservation.\n\nRetirement: Switch from saving mode to withdrawal rate management (the 4% rule as a starting framework).`,
      'Net worth: the metric that ties everything together 📊\n\nOnce your savings system is operational, begin tracking net worth monthly.\n\nNet worth = All assets (savings, investments, retirement accounts, real estate equity) minus all liabilities (mortgage, car loans, student loans, credit cards).\n\nWhy it matters:\n\nIt shows whether your savings are growing faster than debt.\n\nIt provides the most motivating single number in personal finance.\n\nIt reveals the true long-term impact of every savings decision.\n\nPeople who track net worth are significantly more likely to build wealth - the visibility creates accountability.',
      `Your lifetime savings system - the complete picture 🗺️\n\nWeekly (5 min): confirm automatic transfers ran. Check account balances. Note any anomalies.\n\nMonthly (20 min): review all savings accounts vs. targets. Update goal progress trackers. Update net worth.\n\nQuarterly (45 min): review savings rate. Check account optimization (HYSA rates). Assess goal timelines. Adjust automation if income changed.\n\nAnnually (2 hours): full financial review. Recalculate all targets. Celebrate milestones. Set next year\'s savings goals.\n\nThis system - maintained consistently for a lifetime - will produce financial outcomes available only to the most disciplined and informed savers. That is exactly what you now are.`,
    ],
    quiz: [
      { q: 'What are the three key success metrics for Phase 1 (Foundation Building)?', options: ['High savings balance, zero debt, premium investment account', 'Automation running, emergency fund fully funded, no high-interest consumer debt', '20% savings rate, maxed Roth IRA, home purchased', 'Net worth positive, side income established, employer match captured'], correct: 1 },
      { q: 'What happens to $100,000 invested at 8% average annual return after 20 years with no additional contributions?', options: ['About $160,000', 'About $266,000', 'About $466,000', 'About $800,000'], correct: 2 },
      { q: 'What additional annual catch-up contribution amount is allowed in a 401(k) for people over age 50?', options: ['$500', '$1,000', '$3,500', '$7,500'], correct: 3 },
      { q: 'What is the 4% rule referenced in the context of retirement?', options: ['Save 4% of income for retirement', 'Invest only in assets with 4% or higher returns', 'A starting framework for sustainable annual withdrawal rates from retirement savings', 'The maximum tax rate on retirement withdrawals'], correct: 2 },
      { q: 'What is the inflection point in Phase 3 that signals true wealth compounding?', options: ['When your salary doubles', 'When your savings rate reaches 50%', 'When investment growth exceeds your annual savings contribution', 'When your net worth reaches $1 million'], correct: 2 },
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

export default function SavingMoneySequentialPage() {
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
              <div style={{ background: '#eff6ff', border: '1px solid #bfdbfe', borderRadius: 14, padding: 16, textAlign: 'center' }}>
                <div style={{ color: '#6b7280', fontSize: 12, fontWeight: 700, textTransform: 'uppercase', letterSpacing: .6, marginBottom: 6 }}>Current Hearts</div>
                <div style={{ color: '#1d4ed8', fontSize: 24, fontWeight: 800 }}>{hearts}/{maxHearts}</div>
              </div>
              <div style={{ background: '#fff7ed', border: '1px solid #fed7aa', borderRadius: 14, padding: 16, textAlign: 'center' }}>
                <div style={{ color: '#6b7280', fontSize: 12, fontWeight: 700, textTransform: 'uppercase', letterSpacing: .6, marginBottom: 6 }}>Your Tokens</div>
                <div style={{ color: '#c2410c', fontSize: 24, fontWeight: 800 }}>🪙 {tokens}</div>
              </div>
            </div>
            <div style={{ background: '#f9fafb', border: '1px solid #e5e7eb', borderRadius: 14, padding: 14, marginBottom: 18, textAlign: 'center', color: '#374151', fontWeight: 700 }}>1 Heart = 5 Tokens</div>
            {hearts >= maxHearts ? (
              <div style={{ background: '#f0fdf4', border: '1px solid #bbf7d0', borderRadius: 14, padding: 14, color: '#166534', textAlign: 'center', fontWeight: 700, marginBottom: 18 }}>Your hearts are already full.</div>
            ) : (
              <>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(88px, 1fr))', gap: 10, marginBottom: 18 }}>
                  {Array.from({ length: heartsNeeded }, (_, i) => i + 1).map(qty => {
                    const disabled = tokens < qty * 5;
                    const selected = selectedHeartQty === qty;
                    return (
                      <button key={qty} onClick={() => !disabled && setSelectedHeartQty(qty)} disabled={disabled}
                        style={{ borderRadius: 12, padding: '12px 10px', border: selected ? '2px solid #2563eb' : '1px solid #d1d5db', background: selected ? '#eff6ff' : '#fff', color: disabled ? '#9ca3af' : '#111827', cursor: disabled ? 'not-allowed' : 'pointer', fontWeight: 700 }}>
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
        <div style={{ position: 'fixed', inset: 0, background: 'linear-gradient(180deg,#0369a1 0%,#0284c7 100%)', zIndex: 200, display: 'flex', flexDirection: 'column' }}>
          <div style={{ height: 4, background: 'rgba(255,255,255,.2)' }}><div style={{ height: '100%', background: '#fff', width: `${((slideIdx + 1) / slides.length) * 100}%`, transition: 'width .3s' }} /></div>
          <button onClick={() => setView('overview')} style={{ position: 'absolute', top: 16, right: 20, background: 'rgba(255,255,255,.2)', border: 'none', color: '#fff', borderRadius: '50%', width: 36, height: 36, cursor: 'pointer', fontSize: 20, zIndex: 201 }}>×</button>
          <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '60px 40px', textAlign: 'center' }}>
            {slides[slideIdx].type === 'hook' && <div><div style={{ fontSize: 64, marginBottom: 24 }}>{slides[slideIdx].icon}</div><h1 style={{ color: '#fff', fontSize: 'clamp(1.5rem,4vw,2.5rem)', fontWeight: 700, marginBottom: 16 }}>{slides[slideIdx].title}</h1><p style={{ color: 'rgba(255,255,255,.85)', fontSize: '1.1rem' }}>Let's dive in! 🚀</p></div>}
            {slides[slideIdx].type === 'content' && <div style={{ maxWidth: 600 }}><p style={{ color: '#fff', fontSize: 'clamp(1.1rem,2.5vw,1.4rem)', lineHeight: 1.65, whiteSpace: 'pre-line', fontWeight: 500 }}>{slides[slideIdx].text}</p></div>}
            {slides[slideIdx].type === 'cta' && <div><div style={{ fontSize: 64, marginBottom: 24 }}>🧠</div><p style={{ color: '#fff', fontSize: '1.4rem', fontWeight: 700, marginBottom: 24 }}>Ready to test what you learned?</p><button onClick={startQuiz} style={{ background: '#fff', color: '#0369a1', border: 'none', borderRadius: 12, padding: '16px 48px', fontSize: '1.1rem', fontWeight: 700, cursor: 'pointer' }}>Take the Quiz →</button></div>}
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0 24px 32px' }}>
            <button onClick={() => setSlideIdx(i => Math.max(0, i - 1))} disabled={slideIdx === 0} style={{ background: 'rgba(255,255,255,.2)', border: 'none', color: '#fff', borderRadius: 8, padding: '10px 20px', cursor: slideIdx === 0 ? 'not-allowed' : 'pointer', opacity: slideIdx === 0 ? 0.4 : 1, fontWeight: 600 }}>‹ Back</button>
            {slideIdx < slides.length - 1 && <button onClick={() => setSlideIdx(i => i + 1)} style={{ background: 'rgba(255,255,255,.25)', border: 'none', color: '#fff', borderRadius: 8, padding: '10px 20px', cursor: 'pointer', fontWeight: 600 }}>Next ›</button>}
          </div>
        </div>
      )}

      {view === 'quiz' && (
        <div style={{ position: 'fixed', inset: 0, background: 'linear-gradient(180deg,#0c4a6e 0%,#0369a1 100%)', zIndex: 200, display: 'flex', flexDirection: 'column' }}>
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
                {selectedAnswer !== null && <button onClick={nextQuestion} style={{ marginTop: 28, background: '#fff', color: '#0c4a6e', border: 'none', borderRadius: 12, padding: '14px 48px', fontSize: '1rem', fontWeight: 700, cursor: 'pointer', display: 'block', margin: '28px auto 0' }}>{quizQIdx < lesson.quiz.length - 1 ? 'Next Question →' : 'See Results'}</button>}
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
                  <button onClick={nextLesson} style={{ background: '#fff', color: '#0c4a6e', border: 'none', borderRadius: 10, padding: '12px 24px', fontWeight: 700, cursor: 'pointer' }}>{currentLessonIdx < LESSONS.length - 1 ? 'Next Lesson →' : 'Back to Dashboard'}</button>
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
            <button onClick={startQuiz} style={{ background: '#0369a1', color: '#fff', border: 'none', borderRadius: 10, padding: '12px 24px', fontWeight: 700, cursor: 'pointer' }}>Retry</button>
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
              <button onClick={startMasteryQuiz} style={{ flex: 1.4, padding: '13px 0', background: 'linear-gradient(135deg,#0369a1,#0284c7)', border: 'none', borderRadius: 10, fontWeight: 700, cursor: 'pointer', color: '#fff', fontSize: 14 }}>Start Mastery Check →</button>
            </div>
          </div>
        </div>
      )}

      {mastery?.phase === 'quiz' && (
        <div style={{ position: 'fixed', inset: 0, background: 'linear-gradient(180deg,#0c4a6e 0%,#0369a1 100%)', zIndex: 300, display: 'flex', flexDirection: 'column' }}>
          <div style={{ height: 4, background: 'rgba(255,255,255,.15)' }}><div style={{ height: '100%', background: '#7dd3fc', width: `${((mastery.qIdx + 1) / mastery.questions.length) * 100}%`, transition: 'width .3s' }} /></div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 20px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <button onClick={() => setMastery(null)} style={{ background: 'rgba(255,255,255,.15)', border: 'none', color: '#fff', borderRadius: '50%', width: 36, height: 36, cursor: 'pointer', fontSize: 18 }}>×</button>
              <span style={{ background: 'rgba(125,211,252,.25)', borderRadius: 20, padding: '5px 14px', color: '#bae6fd', fontSize: 13, fontWeight: 700 }}>🚀 MASTERY CHECK</span>
            </div>
            <div style={{ display: 'flex', gap: 10 }}>
              <span style={{ background: 'rgba(255,255,255,.15)', borderRadius: 20, padding: '6px 14px', color: '#fff', fontWeight: 700 }}>🪙 {tokens}</span>
              <span style={{ background: 'rgba(255,255,255,.15)', borderRadius: 20, padding: '6px 14px', color: '#fff', fontWeight: 700 }}>❤️ {hearts}</span>
            </div>
          </div>
          <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px 24px' }}>
            <div style={{ maxWidth: 700, width: '100%' }}>
              <p style={{ color: 'rgba(186,230,253,.8)', fontSize: '0.82rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: 1, marginBottom: 6 }}>From: {mastery.questions[mastery.qIdx]?.fromTitle}</p>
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
              {mastery.selectedAnswer !== null && <button onClick={nextMasteryQuestion} style={{ marginTop: 28, background: '#7dd3fc', color: '#0c4a6e', border: 'none', borderRadius: 12, padding: '14px 48px', fontSize: '1rem', fontWeight: 700, cursor: 'pointer', display: 'block', margin: '28px auto 0' }}>{mastery.qIdx < mastery.questions.length - 1 ? 'Next Question →' : 'See Results'}</button>}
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
          <button onClick={openHeartShop} style={{ width: '100%', background: 'linear-gradient(135deg,#60a5fa,#3b82f6)', borderRadius: 10, padding: 14, marginBottom: 20, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6, border: 'none', cursor: hearts < maxHearts ? 'pointer' : 'default' }}>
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
                style={{ display: 'flex', alignItems: 'center', padding: '12px 16px', marginBottom: 8, borderRadius: 8, cursor: 'pointer', transition: 'all .2s', background: isActive ? '#0369a1' : st === 'completed' ? '#f0fdf4' : '#f9fafb', border: `1px solid ${isActive ? '#0369a1' : st === 'completed' ? '#d1fae5' : 'transparent'}`, opacity: st === 'locked' && !isSkippable ? 0.45 : 1, color: isActive ? '#fff' : '#374151' }}>
                <div style={{ width: 32, height: 32, borderRadius: '50%', flexShrink: 0, marginRight: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14, fontWeight: 700, background: isActive ? 'rgba(255,255,255,.25)' : st === 'completed' ? '#10b981' : isSkippable ? '#e0f2fe' : '#e5e7eb', color: isActive ? '#fff' : st === 'completed' ? '#fff' : isSkippable ? '#0369a1' : '#6b7280' }}>
                  {st === 'completed' ? '✓' : isSkippable ? '🚀' : st === 'locked' ? '🔒' : idx + 1}
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <p style={{ margin: 0, fontWeight: 600, fontSize: 14, lineHeight: 1.3 }}>{l.title}</p>
                  {isSkippable && <p style={{ margin: '2px 0 0', fontSize: 11, color: '#0369a1', fontWeight: 600 }}>Tap to skip ahead</p>}
                </div>
              </div>
            );
          })}
        </div>

        <div style={{ background: '#fff', borderRadius: 12, padding: 40, boxShadow: '0 2px 8px rgba(0,0,0,.08)', border: '1px solid #e5e7eb', overflowY: 'auto' }}>
          <div style={{ height: 6, background: '#f3f4f6', borderRadius: 3, marginBottom: 32, overflow: 'hidden' }}>
            <div style={{ height: '100%', background: '#0369a1', width: `${(completedLessons.size / LESSONS.length) * 100}%`, transition: 'width .4s', borderRadius: 3 }} />
          </div>
          <div style={{ animation: 'fadeIn .4s ease' }}>
            <p style={{ color: '#6b7280', fontSize: 14, marginBottom: 8 }}>Saving Money → {lesson.title}</p>
            <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 24 }}>
              <span style={{ fontSize: 40 }}>{lesson.icon}</span>
              <h1 style={{ margin: 0, fontSize: 'clamp(1.4rem,3vw,2rem)', fontWeight: 700, color: '#111827' }}>{lesson.title}</h1>
            </div>
            <div style={{ background: '#f9fafb', borderRadius: 10, border: '1px solid #e5e7eb', padding: 24, marginBottom: 28 }}>
              <h3 style={{ fontSize: 16, fontWeight: 600, color: '#111827', marginBottom: 12 }}>What you'll learn:</h3>
              {lesson.content.map((para, i) => <p key={i} style={{ color: '#374151', fontSize: 15, lineHeight: 1.6, marginBottom: 10, whiteSpace: 'pre-line' }}>{para}</p>)}
            </div>
            <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap' }}>
              <button onClick={startSlideshow} style={{ background: '#0369a1', color: '#fff', border: 'none', borderRadius: 8, padding: '13px 28px', fontSize: 16, fontWeight: 600, cursor: 'pointer' }}>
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
