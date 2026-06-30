import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import DashTopbar from '../components/layout/DashTopbar.jsx';
import { useAppContext } from '../context/AppContext.jsx';
import { ACTIONS } from '../context/appReducer.js';

const STORAGE_KEY = 'trackingSpendingState';
const PAGE_KEY = 'pf-tracking';
const MAX_HEARTS = 5;
const COIN_PER_CORRECT = 5;
const SKIP_COIN_PER_LESSON = 30;
const MASTERY_PASS_PCT = 0.6;

const LESSONS = [
  {
    id: 1, title: 'Why Tracking Spending Is the Foundation', icon: '🎯',
    content: [
      'Tracking spending is not a budgeting technique - it is a data collection discipline 📊\n\nYou cannot optimize what you cannot measure.\n\nEvery financial improvement - saving more, reducing debt, investing wisely - begins with knowing where every dollar actually goes.',
      `The awareness gap is real and it\'s expensive 😮\n\nResearch consistently shows people underestimate their discretionary spending by 20–40%.\n\nThat\'s not carelessness. It\'s cognitive bias: we remember large purchases and forget the small, frequent ones.\n\nA $6 coffee, a $12 lunch, a $4 app charge - invisible individually, devastating collectively.`,
      `The math on \'invisible\' spending 🧮\n\n$6 coffee daily = $2,190/year.\n\n$15 lunch out 3x/week = $2,340/year.\n\n4 unused subscriptions at $12/month = $576/year.\n\nTotal: $5,106/year - gone, unnoticed, unintentional.\n\nTracking makes the invisible visible. That visibility is worth thousands.`,
      `Tracking is not about judgment - it\'s about information 🔍\n\nThe goal is never to feel guilty about a purchase.\n\nThe goal is to have accurate data so you can make conscious choices.\n\nPeople who track consistently spend 15–20% less on discretionary categories - not because they cut everything, but because awareness naturally reduces impulsive, low-satisfaction spending.`,
      `Tracking transforms your relationship with money 🔄\n\nBefore tracking: money just \'runs out\' - mysterious and stressful.\n\nAfter tracking: money is a tool you direct deliberately - empowering and calm.\n\nThis psychological shift - from scarcity anxiety to informed control - is the deepest value of spending tracking.\n\nThe numbers are almost secondary to the mindset.`,
      'The compound effect of tracking over time 📈\n\nMonth 1: You discover where your money goes. Mild shock. Small adjustments.\n\nMonth 3: Patterns are clear. Categories optimized. Savings rate improving.\n\nMonth 6: Habits reformed. Financial goals funded. Stress meaningfully lower.\n\nYear 1: Tracked spenders save an average of $3,000–5,000 more than untracked peers.\n\nThe tool is simple. The results compound powerfully.',
    ],
    quiz: [
      { q: 'By how much do people typically underestimate their discretionary spending?', options: ['5–10%', '20–40%', '50–60%', 'Less than 5%'], correct: 1 },
      { q: 'What is the combined annual cost of a $6 daily coffee, $15 lunch 3x/week, and $48/month in unused subscriptions?', options: ['About $2,000', 'About $3,500', 'About $5,106', 'About $7,200'], correct: 2 },
      { q: 'Why do tracked spenders naturally spend less on discretionary categories?', options: ['They feel guilty about every purchase', 'Awareness reduces impulsive, low-satisfaction spending', 'They earn more income', 'Their bank limits their withdrawals'], correct: 1 },
      { q: 'What is the primary purpose of tracking spending?', options: ['To cut all discretionary spending', 'To impress financial advisors', 'To collect accurate data for conscious financial decisions', 'To reduce your tax liability'], correct: 2 },
      { q: 'What psychological shift does consistent spending tracking produce?', options: ['From contentment to anxiety about money', 'From scarcity anxiety to informed, empowered control', 'From spending to complete frugality', 'From independence to reliance on financial advisors'], correct: 1 },
    ],
  },
  {
    id: 2, title: 'Building Your Spending Category System', icon: '📂',
    content: [
      'Categories are the architecture of your tracking system 🗂️\n\nWithout categories, you have a list of transactions.\n\nWith categories, you have a map of your financial life.\n\nThe right category structure makes patterns instantly visible - and the wrong one makes tracking feel like a chore.',
      'The four master categories 📊\n\nEvery transaction in your financial life fits into one of four master buckets:\n\n1. Fixed Necessities - same amount, every month, non-negotiable.\n\n2. Variable Necessities - amount changes monthly, but still required for basic life.\n\n3. Discretionary Spending - choices, lifestyle, wants.\n\n4. Financial Goals - savings, investments, debt repayment beyond minimums.',
      'Fixed necessities - the predictable core 🏠\n\nRent or mortgage payment. Car payment. Insurance premiums (health, auto, renters).\n\nMinimum loan payments. Internet. Phone plan.\n\nThese are easy to track - they rarely change. Plan for them, then ignore them.\n\nFocus your tracking energy on variable and discretionary categories instead.',
      'Variable necessities - essential but fluctuating 🛒\n\nGroceries. Gas. Utilities (electric, gas, water). Medical copays. Childcare.\n\nThese are non-negotiable but the amounts vary - making them important to track closely.\n\nA $40 grocery overrun here, a $30 utility spike there - these add up and erode your savings without a system.',
      `Discretionary categories - where freedom and risk live 🎮\n\nDining out. Coffee shops. Entertainment. Shopping. Hobbies. Travel. Personal care. Gifts.\n\nThis is where most overspending lives - and where you have the most control.\n\nBreak discretionary spending into sub-categories that are meaningful for your life.\n\nIf you dine out 3x/week, \'dining\' deserves its own category, not a share of \'misc.\'`,
      `Financial goals - the category that builds your future 💰\n\nEmergency fund contributions. Retirement (beyond employer match). Vacation fund.\n\nDown payment saving. Extra debt payments. Investment contributions.\n\nTreating goals as a spending category - not an afterthought - is one of the most powerful reframes in personal finance.\n\nWhen goals are a line item, they get funded. When they\'re an afterthought, they don\'t.`,
      'How many categories is right? 🎯\n\nToo few (3–4): not enough resolution to spot problems.\n\nToo many (30+): overwhelming, unsustainable, abandoned by week 3.\n\nThe sweet spot: 8–12 categories for most people.\n\nStart broad. Add sub-categories only when you need more detail to solve a specific problem.\n\nYour system should take under 10 minutes per week to maintain.',
    ],
    quiz: [
      { q: 'Which of the four master categories does a monthly car payment belong to?', options: ['Variable Necessities', 'Discretionary Spending', 'Fixed Necessities', 'Financial Goals'], correct: 2 },
      { q: 'Why should discretionary spending be broken into sub-categories?', options: ['To make your budget more complicated', 'Because banks require it for reporting', 'So high-spend areas get their own category for clear visibility', 'To reduce the number of transactions you track'], correct: 2 },
      { q: 'What is the recommended sweet spot for number of spending categories?', options: ['3–4 broad categories', '8–12 categories', '20–25 detailed categories', '30+ for maximum precision'], correct: 1 },
      { q: 'Why should financial goals be treated as a spending category?', options: ['Tax laws require it', 'When goals are a line item, they get funded instead of being left as an afterthought', 'To make the budget look more complex', 'So banks can track your savings targets'], correct: 1 },
      { q: 'Which category requires the most active tracking attention and why?', options: ['Fixed necessities, because they are largest', 'Variable necessities and discretionary, because amounts fluctuate and overspending hides here', 'Financial goals, because they change monthly', 'Insurance premiums, because they are unpredictable'], correct: 1 },
    ],
  },
  {
    id: 3, title: 'Tracking Methods - Finding Your System', icon: '🛠️',
    content: [
      `The tracking method you\'ll actually use beats the theoretically perfect one you abandon 📝\n\nMethod selection is a behavioral decision, not a technical one.\n\nLet\'s map out every option with honest pros, cons, and the type of person each suits best.`,
      `Method 1: Pen and Paper 📓\n\nHow it works: Write down every transaction in a notebook at the moment of purchase.\n\nPros: Maximally intentional - the physical act of writing makes every transaction feel real. No tech dependency. Zero cost.\n\nCons: No auto-calculation. Manual totaling. Easy to forget if you\'re not in the habit yet.\n\nBest for: People who want maximum mindfulness and connection to their money. Often called \'slow tracking.\'`,
      'Method 2: Spreadsheet (Google Sheets / Excel) 📊\n\nHow it works: Manually enter transactions into a spreadsheet with formulas for automatic category totals and charts.\n\nPros: Fully customizable. Auto-calculates. Powerful charts. Free (Google Sheets). Great for data-oriented thinkers.\n\nCons: Requires setup time. Still manual entry. Can become complex if over-engineered.\n\nBest for: People who enjoy customization and data, and are disciplined about daily/weekly entry.',
      'Method 3: Budgeting Apps - Automated Tracking 📱\n\nHow it works: Connect bank accounts and cards. Transactions auto-import and auto-categorize.\n\nLeading options: YNAB (You Need A Budget) - most rigorous, best for intentional spenders. Copilot - best UI, great for iOS users. Monarch Money - excellent for couples. Mint (discontinued) → replaced by Credit Karma or NerdWallet.\n\nPros: Lowest daily effort. Real-time dashboards. Trends over months automatically generated.\n\nCons: Subscription costs ($8–15/month). Auto-categorization errors require occasional correction. Privacy consideration: account linking.',
      'Method 4: Bank/Credit Card Statement Review 🏦\n\nHow it works: Download or review monthly statements. Manually highlight and categorize.\n\nPros: No extra tools. Uses data you already have. Good monthly snapshot.\n\nCons: Reactive only - you see problems after the month ends. No real-time awareness.\n\nBest for: People who want a minimum viable tracking system with zero additional tools. Great starting point.',
      'Method 5: The Envelope System (Cash-Based) ✉️\n\nHow it works: Withdraw cash budgets for each category at the start of the month. Spend only from the physical envelope. When the envelope is empty - that category is done.\n\nPros: Physically tangible - the most powerful method for overspenders because pain of paying in cash is real.\n\nResearch shows people spend 15–20% less with cash than cards.\n\nCons: Impractical for online purchases. Requires cash withdrawal habit.\n\nBest for: People who struggle with card overspending and need a physical constraint.',
      `The Hybrid Approach - used by most long-term trackers 🔀\n\nApp for automatic transaction import and big-picture dashboards.\n\nWeekly manual review to recategorize errors and check in intentionally.\n\nMonthly statement review for pattern analysis.\n\nThis combines automation\'s convenience with manual review\'s intentionality.\n\nMost people who successfully track for 2+ years use some version of this hybrid.`,
    ],
    quiz: [
      { q: 'What makes pen and paper tracking uniquely powerful compared to apps?', options: ['It is faster than digital methods', 'The physical act of writing makes each transaction feel real and intentional', 'It automatically categorizes transactions', 'It syncs with your bank account'], correct: 1 },
      { q: 'Why does cash spending tend to be 15–20% lower than card spending?', options: ['Cash earns rewards that reduce net spending', 'Banks charge fees for cash withdrawals that discourage spending', 'The physical pain of parting with cash makes spending feel more real', 'Cash transactions are tax deductible'], correct: 2 },
      { q: 'What is the main disadvantage of bank statement review as a tracking method?', options: ['It costs money to access statements', 'It is reactive - you see overspending only after the month is over', 'Statements do not show individual transactions', 'Banks only provide annual statements'], correct: 1 },
      { q: 'What does YNAB stand for and what is it known for?', options: ['Your Net Annual Budget - known for tax optimization', 'You Need A Budget - known for rigorous intentional spending methodology', 'Your New Account Balance - known for bank integration', 'Year-end Needs And Budgets - known for annual planning'], correct: 1 },
      { q: 'What characterizes the hybrid tracking approach used by most long-term trackers?', options: ['Using only cash for all purchases', 'App automation for import, combined with intentional weekly manual review', 'Tracking only discretionary spending', 'Reviewing spending only once per year'], correct: 1 },
    ],
  },
  {
    id: 4, title: 'Setting Up Your Tracking System', icon: '⚙️',
    content: [
      'Knowing about tracking is not tracking. Setup is the bridge between knowledge and action 🏗️\n\nThis lesson is a complete, step-by-step implementation guide.\n\nBy the end, your system will be operational - not theoretical.',
      `Step 1: Choose your method and commit for 30 days 📅\n\nReview the methods from Lesson 3. Pick one that matches your personality and lifestyle.\n\nKey rule: don\'t pick the \'best\' method - pick the one you\'ll actually do.\n\nCommit to exactly 30 days before evaluating. Most tracking habits either form or fail in the first 30 days.\n\nDo not switch methods during the trial period.`,
      'Step 2: Open your tracking tool and build your category list 🗂️\n\nCreate your 8–12 categories from Lesson 2.\n\nFor apps: customize the default categories to match your life.\n\nFor spreadsheets: set up columns: Date | Merchant | Amount | Category | Notes.\n\nFor paper: rule your notebook into those same columns.\n\nFor statement review: create a simple color-coding or annotation system.',
      `Step 3: Enter your last 30 days retroactively 📜\n\nThis is the most powerful onboarding step and the most skipped.\n\nDownload the last month of bank and credit card statements.\n\nCategorize every transaction. Yes, all of them.\n\nThis gives you a real baseline - not an aspirational guess.\n\nMost people experience a genuine \'oh wow\' moment here. That reaction is the fuel that sustains the habit.`,
      'Step 4: Set your tracking ritual 🔔\n\nDaily check-in (5 minutes): log any cash transactions. Confirm auto-categorizations.\n\nWeekly review (15 minutes): check category totals vs. your targets. Flag anything surprising.\n\nMonthly close (30 minutes): full analysis. What patterns emerged? What will you adjust next month?\n\nThese three rituals, done consistently, are all you need. The system runs itself.',
      `Step 5: Link all financial accounts 🔗\n\nFor app users: connect every account - primary checking, savings, all credit cards, any secondary accounts.\n\nTracking 3 of 5 accounts is not tracking. It\'s incomplete data with false confidence.\n\nFor statement reviewers: gather statements from ALL accounts monthly - not just your main one.\n\nIncomplete tracking is worse than honest ignorance - it creates a false picture.`,
      'Step 6: Create your benchmarks 🎯\n\nBefore you can track progress, you need a baseline.\n\nAfter categorizing your first 30 days: write down your actual spending per category.\n\nThen set a target for each category: what do you WANT to spend?\n\nThe gap between actual and target is your optimization opportunity.\n\nYou now have a real, data-driven budget - not a guessed one.',
    ],
    quiz: [
      { q: 'Why is retroactively entering the last 30 days so important during setup?', options: ['Banks require historical transaction entry for account setup', 'It provides a real baseline instead of an aspirational guess', 'It is required by most budgeting apps', 'It earns bonus rewards on tracking apps'], correct: 1 },
      { q: 'What are the three tracking ritual timeframes recommended?', options: ['Hourly, daily, and weekly', 'Weekly, monthly, and annually', 'Daily (5 min), weekly (15 min), and monthly (30 min)', 'Morning, afternoon, and evening'], correct: 2 },
      { q: 'Why is tracking 3 out of 5 financial accounts problematic?', options: ['It is against bank terms of service', 'It creates incomplete data with false confidence - worse than honest ignorance', 'Apps cannot handle partial account connections', 'It doubles your tracking workload'], correct: 1 },
      { q: 'What is the \'gap\' between your actual and target spending called?', options: ['Your savings rate', 'Your debt ratio', 'Your optimization opportunity', 'Your budget surplus'], correct: 2 },
      { q: 'Why should you NOT switch tracking methods during the first 30-day trial?', options: ['Apps charge fees for switching', 'Most habits form or fail in the first 30 days - switching resets the clock', 'Banks track method changes and flag them as suspicious', 'The IRS requires consistent methodology'], correct: 1 },
    ],
  },
  {
    id: 5, title: 'Reading Your Spending Data Like an Expert', icon: '🔍',
    content: [
      `Data is only useful when you know how to read it 📈\n\nAfter 30 days of tracking, most people look at their numbers, feel vaguely uncomfortable, and don\'t know what to do next.\n\nThis lesson teaches you exactly how to extract insight and action from your data.`,
      'The four analysis lenses 🔬\n\n1. Category Totals - What did I spend in each category?\n\n2. Category Trends - Is this category growing, shrinking, or stable month over month?\n\n3. Spending Timing - When in the month/week do I spend most?\n\n4. Value Alignment - Does my spending reflect what I say I care about?',
      'Lens 1: Category totals - find the outliers 📊\n\nRank your categories from highest to lowest spend.\n\nThe top 3 categories almost always account for 70–80% of discretionary spending.\n\nFocus optimization energy on the top 3 - not on trimming the bottom.\n\nA 20% reduction in your #1 category saves far more than eliminating your #8 category entirely.',
      `Lens 2: Month-over-month trends - spot the drift 📅\n\nSingle months are noisy. Trends over 3+ months are signal.\n\nIs your dining budget creeping up $20 each month? That\'s lifestyle inflation - catch it early.\n\nDid grocery spending spike in month 3? Investigate - new habit, price increase, or one-time event?\n\nTrends reveal the direction your financial life is moving. Course-correct before small drift becomes big problem.`,
      'Lens 3: Spending timing - find your trigger patterns ⏰\n\nBreak spending down by day of week and week of month.\n\nCommon patterns discovered by trackers:\n\nWeekend spending 40% higher than weekdays - boredom or social pressure?\n\nWeek-before-payday spending spikes - scarcity anxiety triggering stress purchases?\n\nMonday online shopping - work stress release valve?\n\nKnowing your trigger timing lets you intervene before the spending happens.',
      `Lens 4: Value alignment - the most important analysis 💭\n\nList your top 5 stated life priorities: family, health, travel, career growth, security.\n\nNow look at your top 5 spending categories.\n\nDo they match?\n\nIf health is priority #1 but you spend $800/month dining out and $0 on fitness - there\'s a misalignment.\n\nIf family is priority #1 but you spend more on subscriptions than on family experiences - there\'s a gap.\n\nValue alignment analysis is the most powerful and emotionally challenging exercise in personal finance.`,
      `Identifying spending leaks - the quick wins 💧\n\nSubscription audit: list every recurring charge. Highlight anything you haven\'t used in 30 days. Cancel immediately.\n\nDuplicate services: 3 streaming services but you only watch 1? That\'s a leak.\n\nFee creep: monthly bank fees, ATM fees, overdraft charges, annual fees on cards with no benefits.\n\nGhost subscriptions: free trials that converted to paid without notice.\n\nMost people find $75–200/month in spending leaks on their first audit. That\'s $900–2,400 reclaimed annually.`,
    ],
    quiz: [
      { q: 'What do the top 3 discretionary categories typically account for?', options: ['30–40% of discretionary spending', '50–60% of discretionary spending', '70–80% of discretionary spending', '90–100% of discretionary spending'], correct: 2 },
      { q: 'Why are single-month snapshots less reliable than 3-month trends?', options: ['Banks only provide accurate data quarterly', 'Single months are noisy - trends over 3+ months reveal true patterns', 'Taxes affect spending only quarterly', 'Category definitions change monthly'], correct: 1 },
      { q: 'What does spending timing analysis help you discover?', options: ['Which stores have the best prices', 'Your behavioral trigger patterns so you can intervene before spending happens', 'The best time to invest in the stock market', 'When banks process transactions'], correct: 1 },
      { q: 'What is \'value alignment analysis\' in spending tracking?', options: ['Comparing your spending to national averages', 'Checking whether your actual spending reflects your stated life priorities', 'Aligning your budget with your employer\'s pay schedule', 'Matching your spending to inflation rates'], correct: 1 },
      { q: 'How much can most people reclaim annually by conducting a thorough spending leak audit?', options: ['$100–300', '$500–700', '$900–2,400', '$5,000 or more'], correct: 2 },
    ],
  },
  {
    id: 6, title: 'Behavioral Psychology of Spending', icon: '🧠',
    content: [
      'Understanding WHY you spend the way you do is more powerful than any budget rule 🧠\n\nSpending is not purely rational - it is driven by emotion, habit, identity, and deeply wired cognitive biases.\n\nTracking data shows you WHAT happened. Psychology explains WHY. Both are needed to create lasting change.',
      'Cognitive bias #1: The Denomination Effect 💵\n\nPeople spend large bills more reluctantly than small ones or digital amounts.\n\nA $100 bill feels significant - a $100 credit card tap feels abstract.\n\nThis is why subscription services price at $9.99/month (feels trivial) rather than $120/year (feels large).\n\nTracking intervention: Convert monthly costs to annual totals to see their real weight.',
      `Cognitive bias #2: Mental Accounting 🗂️\n\nPeople treat money differently based on its source, not its value.\n\nA tax refund gets spent freely (\'found money\') while regular income is guarded carefully.\n\nA gambling win gets risked easily while savings feel precious.\n\nTracking intervention: In your system, a dollar is a dollar regardless of source. Tag the origin if helpful, but apply the same spending standards to all income.`,
      `Cognitive bias #3: Present Bias ⏰\n\nThe brain naturally overvalues immediate rewards and undervalues future ones.\n\nSpending $50 now for instant gratification feels more compelling than saving $50 for a future vacation - even if the vacation would bring far more happiness.\n\nThis explains why \'I\'ll save more next month\' is a trap: the future self is always theoretical.\n\nTracking intervention: Make future goals concrete and visual in your tracker. Name the goal. Show the progress. Make the future feel real.`,
      `Cognitive bias #4: Retail Therapy and Emotional Spending 😤\n\nStress, boredom, loneliness, and anxiety are the most common spending triggers - not genuine need.\n\nBored scrolling + one-click purchase = stress-driven spending you\'ll regret.\n\nResearch: people report significantly lower satisfaction from stress purchases vs. planned purchases.\n\nTracking intervention: Add a \'trigger\' column to your tracker. Note your emotional state at the time of discretionary purchases. Patterns will emerge within weeks.`,
      `Cognitive bias #5: Social Comparison and Lifestyle Inflation 📈\n\nIncome rises → lifestyle rises to match → savings rate stays flat.\n\nThis \'hedonic treadmill\' is why high earners often have low net worth.\n\nSocial media amplifies the comparison: seeing curated displays of consumption creates artificial spending pressure.\n\nTracking intervention: Track your savings RATE, not just your savings amount. A rate is income-independent - it reveals whether you\'re building wealth proportionally as income grows.`,
      'Turning psychology into tracking power 💡\n\nNow that you know the biases, you can design your tracking system to counter them:\n\nConvert monthly costs to annual totals → defeats denomination effect.\n\nApply equal scrutiny to all income sources → defeats mental accounting.\n\nMake savings goals vivid and named → defeats present bias.\n\nLog emotional triggers → defeats stress spending.\n\nTrack savings rate → defeats lifestyle inflation.\n\nYour tracking system is not just a ledger. It is a behavioral intervention tool.',
    ],
    quiz: [
      { q: 'What is the Denomination Effect and how does it affect spending?', options: ['Large purchases feel smaller when split into installments', 'Large bills are spent more reluctantly than digital payments, making card spending feel less real', 'People spend more in countries with larger denomination currencies', 'Monthly subscriptions always feel cheaper than annual ones'], correct: 1 },
      { q: 'What is \'mental accounting\' in the context of personal finance?', options: ['Tracking spending without using any digital tools', 'Treating money differently based on its source rather than its actual value', 'Memorizing your account balances instead of tracking them', 'Using mental math to calculate spending totals'], correct: 1 },
      { q: 'What is \'present bias\' and why does it undermine saving?', options: ['Spending more during holidays than other times of year', 'Overvaluing immediate rewards and undervaluing future benefits, making \'save more next month\' a persistent trap', 'Preferring to buy gifts for others over yourself', 'Spending more on things that are physically present in stores'], correct: 1 },
      { q: 'What tracking intervention helps counter emotional/stress spending?', options: ['Setting a strict daily spending limit', 'Only using cash for all purchases', 'Adding a \'trigger\' column to note your emotional state at the time of each discretionary purchase', 'Deleting all shopping apps from your phone'], correct: 2 },
      { q: 'Why should you track your savings RATE rather than just your savings amount?', options: ['Rates are easier to calculate than amounts', 'The IRS requires rate tracking for tax purposes', 'A rate is income-independent and reveals whether you are building wealth proportionally as income grows', 'Amount tracking is less accurate than rate tracking'], correct: 2 },
    ],
  },
  {
    id: 7, title: 'Spending Optimization Strategies', icon: '⚡',
    content: [
      'Once you have clear spending data, optimization becomes systematic - not guesswork 🎯\n\nThese are the evidence-based strategies that produce the biggest results with the least lifestyle friction.\n\nThe goal: extract maximum life satisfaction per dollar spent.',
      'Strategy 1: The 80/20 Rule applied to spending 📊\n\n80% of your overspending comes from 20% of your categories.\n\nIdentify your top 2–3 problem categories from your data.\n\nConcentrate ALL optimization effort there first.\n\nA 25% reduction in your top spending category will outperform eliminating 5 small categories combined.\n\nFocus is the multiplier.',
      `Strategy 2: Implement spending \'speed bumps\' ⏸️\n\nFor your highest-risk discretionary categories, create intentional friction:\n\nThe 24-hour rule: any non-essential purchase over $50 must wait 24 hours.\n\nThe 72-hour rule: purchases over $200 must wait 72 hours.\n\nUnsubscribe from retail emails: remove the trigger.\n\nDelete saved payment info from shopping sites: add friction to checkout.\n\nResearch shows 35–50% of impulse purchases are abandoned when a waiting period is imposed.`,
      `Strategy 3: Spend deliberately on what you love, cut ruthlessly on what you don\'t 💎\n\nThis is not about spending as little as possible.\n\nIt\'s about spending intentionally on high-satisfaction categories while cutting low-satisfaction categories aggressively.\n\nIf travel brings you deep joy - protect that budget. Cut dining instead.\n\nIf your home environment matters - invest there. Cut clothing.\n\nTracked data tells you which categories you THINK you love vs. which you actually use and value. They are often different.`,
      `Strategy 4: Sinking funds for predictable irregular expenses 🪣\n\nCar registration. Annual insurance premium. Holiday gifts. Vet bills. Home maintenance.\n\nThese feel like \'emergencies\' but they are entirely predictable.\n\nSolution: calculate the annual total, divide by 12, save that amount monthly.\n\nCar registration $300 → save $25/month → no budget disruption in November.\n\nSinking funds transform \'budget-busting surprises\' into fully funded, stress-free line items.`,
      `Strategy 5: The \'Spend More to Save More\' principle 💡\n\nSometimes strategic higher spending prevents far greater future spending.\n\nExamples: quality running shoes → fewer injuries → no physical therapy bills.\n\nCooking equipment → restaurant spending drops dramatically.\n\nProper car maintenance → avoiding major breakdowns.\n\nHome weatherization → significantly lower utility bills.\n\nTracking helps you identify these high-ROI investments vs. rationalized splurges. The key question: does this spending actually reduce a larger future cost?`,
      `Strategy 6: Automate the optimizations you\'ve identified 🤖\n\nManual willpower is finite and unreliable. Automation is infinite and effortless.\n\nFor every saving you identify in your tracking data, implement an automatic transfer that captures it immediately.\n\nFound $75/month in subscription waste? Set up an automatic $75/month transfer to savings.\n\nCut dining by $100/month? Automatically invest that $100.\n\nThe goal: your optimizations run on autopilot. You never have to \'remember to save\' the money you stopped wasting.`,
    ],
    quiz: [
      { q: 'According to the 80/20 rule applied to spending, where should optimization effort be focused?', options: ['Equally across all categories', 'On the smallest categories first to build momentum', 'On the top 2–3 problem categories that drive 80% of overspending', 'On fixed expenses since they are largest'], correct: 2 },
      { q: 'What percentage of impulse purchases are abandoned when a waiting period is imposed?', options: ['5–10%', '15–20%', '35–50%', '70–80%'], correct: 2 },
      { q: 'What is a sinking fund and what problem does it solve?', options: ['A fund for investments that may lose value', 'Monthly savings for predictable irregular expenses that would otherwise feel like budget-busting surprises', 'An emergency fund that depletes over time', 'A bank account that automatically pays bills'], correct: 1 },
      { q: 'What is the core principle of the \'Spend More to Save More\' strategy?', options: ['Buying in bulk always saves money', 'Strategic higher spending in one area prevents far greater costs in the future', 'Premium products always outperform budget alternatives', 'Spending more earns more rewards points'], correct: 1 },
      { q: 'Why should spending optimizations be automated rather than managed manually?', options: ['Manual tracking is against most banks\' terms of service', 'Manual willpower is finite and unreliable, while automation is effortless and consistent', 'Automated systems earn higher interest rates', 'Manual management requires a financial advisor'], correct: 1 },
    ],
  },
  {
    id: 8, title: 'Tracking for Couples, Families, and Shared Finances', icon: '👨‍👩‍👧',
    content: [
      'Shared finances add a layer of complexity - and a massive opportunity 🏠\n\nMoney is the #1 source of conflict in relationships.\n\nBut couples and families who track together reduce financial conflict dramatically and build wealth significantly faster.\n\nThe key is a shared system with individual autonomy.',
      `The three models for couples\' finances 💑\n\nModel 1 - Full Joint: All income to one joint account. All spending tracked together. Works best when financial values are highly aligned.\n\nModel 2 - Full Separate: Each partner maintains separate accounts and tracks individually. Works best when financial independence is a high priority for both.\n\nModel 3 - Hybrid (most recommended): Joint account for shared expenses (rent, groceries, utilities). Separate \'fun money\' accounts for individual discretionary spending. No questions asked about individual accounts.`,
      `The hybrid model in practice 🔀\n\nCalculate all shared monthly expenses. Split proportionally to income (not always 50/50).\n\nEach partner contributes their share to the joint account automatically.\n\nRemaining income goes to individual accounts - true autonomy.\n\nTrack the joint account together. Individual accounts stay private.\n\nThis eliminates \'you spent what on that?\' conversations while maintaining shared financial progress.`,
      `The Monthly Money Meeting - your most important financial ritual 📅\n\nSchedule 30–45 minutes monthly. Non-negotiable. Same time every month.\n\nAgenda: Review joint spending vs. targets. Update progress on shared goals. Discuss any category needing adjustment. Preview next month\'s irregular expenses.\n\nRules: No blame. Data only. Both partners present and engaged.\n\nCouples who hold monthly money meetings report 60% less financial conflict and measurably better savings rates.`,
      `Tracking with children - building financial literacy 👧\n\nAge 5–8: Give a small allowance. Use a transparent piggy bank so they can see savings grow.\n\nAge 9–12: Introduce a simple 3-jar system - Spend, Save, Give. They track allocations.\n\nAge 13–16: Give a monthly \'personal budget\' for clothing, entertainment, and personal items. Let them manage it with a simple app or spreadsheet.\n\nAge 17+: Full monthly budget with all categories. Review together. Let them make mistakes now while the stakes are low.\n\nChildren raised with financial tracking demonstrate 40% better financial habits in adulthood.`,
      'Family spending categories unique to households 🏡\n\nChildcare / school expenses. Family dining vs. individual dining.\n\nFamily entertainment vs. individual entertainment.\n\nHome maintenance and improvement. Family vacation fund.\n\nMedical and dental (highly variable with dependents).\n\nPet expenses (often dramatically underestimated - average pet costs $1,000–3,000/year).\n\nThese categories require dedicated sub-tracking because they grow significantly and unpredictably.',
      `Financial transparency as a relationship strengthener 🤝\n\nResearch consistently shows: couples with full financial transparency report higher relationship satisfaction.\n\nTracking together creates a shared language around money - \'we\'re $200 under in dining this month\' vs. \'you spend too much.\'\n\nData replaces accusation. Numbers replace emotion. Plans replace arguments.\n\nThe goal is a shared financial team - two people with one aligned financial plan.`,
    ],
    quiz: [
      { q: 'Why is the hybrid model most recommended for couples\' finances?', options: ['It requires the least amount of tracking', 'It eliminates joint expenses entirely', 'It combines shared accountability for joint expenses with true individual autonomy for personal spending', 'It is required by tax law for married couples'], correct: 2 },
      { q: 'How should shared expenses be split in the hybrid model?', options: ['Always exactly 50/50 regardless of income', 'Proportionally to each partner\'s income', 'By whoever earned the money first', 'Based on who uses each expense more'], correct: 1 },
      { q: 'What do couples who hold regular monthly money meetings report?', options: ['Higher debt levels due to joint spending', '60% less financial conflict and measurably better savings rates', 'More arguments about individual purchases', 'No difference compared to couples who do not hold meetings'], correct: 1 },
      { q: 'At what age is it appropriate to give children a monthly personal budget to manage independently?', options: ['Age 5–8', 'Age 9–12', 'Age 13–16', 'Age 17+'], correct: 2 },
      { q: 'How does tracking transform financial communication in relationships?', options: ['It eliminates the need for financial conversations', 'It replaces accusation and emotion with shared data and aligned plans', 'It gives one partner control over all financial decisions', 'It reduces both partners\' autonomy equally'], correct: 1 },
    ],
  },
  {
    id: 9, title: 'Building a Lifetime Tracking Practice', icon: '🏆',
    content: [
      `Tracking for one month is easy. Tracking for a decade is transformative 🌊\n\nThe difference between people who track successfully for years and those who quit after a few weeks is not discipline.\n\nIt\'s systems, rituals, and understanding how the practice evolves as your life changes.`,
      `Phase 1: The Discovery Phase (Months 1–3) 🔍\n\nFocus: establish the habit and generate a real baseline.\n\nWhat to expect: shock at some categories. Small adjustments. Some categorization errors - that\'s normal.\n\nSuccess metric: consistency of data entry, not perfection of spending.\n\nThe goal is not to be perfect - it is to show up. Data quality improves. Habits form.`,
      `Phase 2: The Optimization Phase (Months 4–12) ⚙️\n\nFocus: use accumulated data to make targeted improvements.\n\nYou now have 3–12 months of trends. Patterns are clear. Leaks have been found.\n\nImplement the spending speed bumps and sinking funds from Lesson 7.\n\nAdjust categories that aren\'t reflecting your real life.\n\nSuccess metric: savings rate increasing. Specific goals being funded on schedule.`,
      'Phase 3: The Automation Phase (Year 2+) 🤖\n\nFocus: maintain the system with minimal effort while life grows more complex.\n\nYour categories are refined. Your habits are formed. Your optimizations are automated.\n\nTracking time drops to 15–20 minutes per week.\n\nThe monthly review becomes a 30-minute ritual you look forward to - a check-in with your financial health.\n\nSuccess metric: financial goals funding automatically. Net worth growing steadily. Zero financial anxiety.',
      'Adapting your tracker as life changes 🔄\n\nNew job → new income level → recalibrate all category targets.\n\nMarriage → add shared expense categories → consider hybrid model.\n\nBaby → add childcare, medical, education categories → revisit emergency fund target.\n\nHome purchase → add maintenance sinking fund, mortgage, property tax → remove rent.\n\nRetirement → shift tracking focus from income/spending to withdrawal rate management.\n\nYour tracker is a living document. It should look different at 35 than it did at 25.',
      'The advanced tracker: net worth integration 📊\n\nOnce spending is fully managed, expand your tracking to include net worth.\n\nNet worth = All assets (savings, investments, home equity, retirement accounts) minus all liabilities (debts).\n\nTrack net worth monthly alongside spending.\n\nSeeing net worth grow provides the most powerful motivation to maintain spending discipline.\n\nMost wealth-building tools agree: net worth tracking is the single most motivating financial metric available.',
      'Your complete lifetime tracking system 🗺️\n\nWeekly (10 min): log transactions, check category balances, flag anything needing attention.\n\nMonthly (30 min): full category review, trend analysis, savings rate check, net worth update.\n\nQuarterly (45 min): compare to prior quarter, assess goal progress, optimize categories.\n\nAnnually (2 hours): full financial review, reset targets, evaluate tools, celebrate progress.\n\nThis system - practiced for 10 years - will produce financial outcomes that most people only dream about.\n\nThe math is not complicated. The discipline is not extreme. The results are extraordinary.',
    ],
    quiz: [
      { q: 'What is the success metric during Phase 1 (Discovery Phase) of building a tracking practice?', options: ['Spending as little as possible', 'Consistency of data entry, not perfection of spending', 'Eliminating all discretionary spending', 'Achieving a perfect savings rate immediately'], correct: 1 },
      { q: 'What characterizes Phase 3 (Automation Phase) of a mature tracking practice?', options: ['Tracking becomes more time-consuming as life grows complex', 'You stop tracking and rely on memory', 'The system runs on 15–20 minutes per week with fully automated optimizations', 'You hire a financial advisor to track for you'], correct: 2 },
      { q: 'How is net worth calculated?', options: ['Annual income minus annual spending', 'Total savings minus total monthly expenses', 'All assets minus all liabilities', 'Monthly income multiplied by 12'], correct: 2 },
      { q: 'What life event would require adding a \'maintenance sinking fund\' and \'property tax\' category to your tracker?', options: ['Getting married', 'Having a baby', 'Purchasing a home', 'Changing jobs'], correct: 2 },
      { q: 'According to the complete lifetime tracking system, what does the annual review involve?', options: ['A 10-minute balance check', 'Switching to a new tracking method', 'Full financial review, resetting targets, evaluating tools, and celebrating progress', 'Hiring a financial advisor for the year'], correct: 2 },
    ],
  },
];

function loadSaved() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const p = JSON.parse(raw);
    return {
      currentLessonIdx: p.currentLessonIndex || 0,
      completedLessons: new Set(p.completedLessons || []),
      coinsMigrated: Boolean(p.coinsMigrated),
    };
  } catch (_) { return null; }
}

function persistState(currentLessonIdx, completedLessons, coinsMigrated) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({
      currentLessonIndex: currentLessonIdx,
      completedLessons: Array.from(completedLessons),
      coinsMigrated,
    }));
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

export default function TrackingSpendingSequentialPage() {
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
    if (saved) {
      setCurrentLessonIdx(saved.currentLessonIdx);
      setCompletedLessons(saved.completedLessons);
      setCoinsMigrated(saved.coinsMigrated);
    }
    setInitialized(true);
  }, []);

  useEffect(() => {
    if (!initialized) return;
    persistState(currentLessonIdx, completedLessons, coinsMigrated);
  }, [initialized, currentLessonIdx, completedLessons, coinsMigrated]);

  function getProgressIdx() {
    for (let i = 0; i < LESSONS.length; i++) {
      if (!completedLessons.has(LESSONS[i].id)) return i;
    }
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
    const maxReward = jumpDistance * SKIP_COIN_PER_LESSON;
    setMastery({ phase: 'popup', targetIdx: idx, progressIdx, jumpDistance, maxReward, questions, qIdx: 0, selectedAnswer: null, score: 0, done: false, coinsEarned: 0 });
  }

  function startMasteryQuiz() { setMastery(m => ({ ...m, phase: 'quiz' })); }

  function handleMasteryAnswer(optIdx) {
    if (mastery.selectedAnswer !== null) return;
    const q = mastery.questions[mastery.qIdx];
    const isCorrect = optIdx === q.correct;
    let newHearts = hearts;
    if (!isCorrect) {
      newHearts = Math.max(0, hearts - 1);
      dispatch({ type: 'ADJUST_HEARTS', payload: { amount: -1 } });
    }
    setMastery(m => ({ ...m, selectedAnswer: optIdx, score: m.score + (isCorrect ? 1 : 0) }));
    if (newHearts === 0) setTimeout(() => { setMastery(null); setView('lockout'); }, 1200);
  }

  function nextMasteryQuestion() {
    const { qIdx, questions, score, targetIdx, progressIdx, maxReward } = mastery;
    if (qIdx < questions.length - 1) { setMastery(m => ({ ...m, qIdx: m.qIdx + 1, selectedAnswer: null })); return; }
    const pct = score / questions.length;
    const passed = pct >= MASTERY_PASS_PCT;
    const jumpDistance = targetIdx - progressIdx;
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

  function closeMastery() {
    if (mastery?.passed) setView('overview');
    setMastery(null);
  }

  function startSlideshow() { setSlideIdx(0); setView('slideshow'); }

  function startQuiz() {
    setQuizQIdx(0); setSelectedAnswer(null); setQuizScore(0); setQuizDone(false); setView('quiz');
  }

  function handleAnswerSelect(optIdx) {
    if (selectedAnswer !== null) return;
    const lesson = LESSONS[currentLessonIdx];
    const isCorrect = optIdx === lesson.quiz[quizQIdx].correct;
    setSelectedAnswer(optIdx);
    if (isCorrect) {
      setQuizScore(s => s + 1);
      dispatch({ type: ACTIONS.CLAIM_SEQUENTIAL_REWARD, payload: { key: `${PAGE_KEY}::lesson-${lesson.id}::q${quizQIdx}`, tokens: COIN_PER_CORRECT } });
    } else {
      const newHearts = Math.max(0, hearts - 1);
      dispatch({ type: 'ADJUST_HEARTS', payload: { amount: -1 } });
      if (newHearts === 0) setTimeout(() => setView('lockout'), 1200);
    }
  }

  function nextQuestion() {
    const lesson = LESSONS[currentLessonIdx];
    if (quizQIdx < lesson.quiz.length - 1) {
      setQuizQIdx(i => i + 1); setSelectedAnswer(null);
    } else {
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

  function openHeartShop() {
    if (hearts >= maxHearts) return;
    setSelectedHeartQty(1); setHeartShopOpen(true);
  }

  function buyHearts(quantity = 1) {
    const heartsNeeded = maxHearts - hearts;
    const heartsToAdd = Math.min(quantity, heartsNeeded);
    const cost = heartsToAdd * 5;
    if (heartsToAdd <= 0 || tokens < cost) return;
    dispatch({ type: 'ADJUST_HEARTS', payload: { amount: heartsToAdd } });
    dispatch({ type: 'ADJUST_TOKENS', payload: { amount: -cost } });
    setHeartShopOpen(false);
    if (view === 'lockout') setView('quiz');
  }

  const lesson = LESSONS[currentLessonIdx];
  const slides = [
    { type: 'hook', icon: lesson.icon, title: lesson.title },
    ...lesson.content.map(text => ({ type: 'content', text })),
    { type: 'cta' },
  ];

  const progressIdx = getProgressIdx();
  const heartsNeeded = maxHearts - hearts;
  const maxAffordableHearts = Math.min(heartsNeeded, Math.floor(tokens / 5));

  return (
    <div style={{ background: '#f4f6f9', minHeight: '100vh', fontFamily: "'Inter', sans-serif" }}>
      <DashTopbar />

      {/* Heart Shop Modal */}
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

      {/* Slideshow overlay */}
      {view === 'slideshow' && (
        <div style={{ position: 'fixed', inset: 0, background: 'linear-gradient(180deg,#0369a1 0%,#0284c7 100%)', zIndex: 200, display: 'flex', flexDirection: 'column' }}>
          <div style={{ height: 4, background: 'rgba(255,255,255,.2)' }}>
            <div style={{ height: '100%', background: '#fff', width: `${((slideIdx + 1) / slides.length) * 100}%`, transition: 'width .3s' }} />
          </div>
          <button onClick={() => setView('overview')} style={{ position: 'absolute', top: 16, right: 20, background: 'rgba(255,255,255,.2)', border: 'none', color: '#fff', borderRadius: '50%', width: 36, height: 36, cursor: 'pointer', fontSize: 20, zIndex: 201 }}>×</button>
          <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '60px 40px', textAlign: 'center' }}>
            {slides[slideIdx].type === 'hook' && (
              <div>
                <div style={{ fontSize: 64, marginBottom: 24 }}>{slides[slideIdx].icon}</div>
                <h1 style={{ color: '#fff', fontSize: 'clamp(1.5rem,4vw,2.5rem)', fontWeight: 700, marginBottom: 16 }}>{slides[slideIdx].title}</h1>
                <p style={{ color: 'rgba(255,255,255,.85)', fontSize: '1.1rem' }}>Let's dive in! 🚀</p>
              </div>
            )}
            {slides[slideIdx].type === 'content' && (
              <div style={{ maxWidth: 600 }}>
                <p style={{ color: '#fff', fontSize: 'clamp(1.1rem,2.5vw,1.4rem)', lineHeight: 1.65, whiteSpace: 'pre-line', fontWeight: 500 }}>{slides[slideIdx].text}</p>
              </div>
            )}
            {slides[slideIdx].type === 'cta' && (
              <div>
                <div style={{ fontSize: 64, marginBottom: 24 }}>🧠</div>
                <p style={{ color: '#fff', fontSize: '1.4rem', fontWeight: 700, marginBottom: 24 }}>Ready to test what you learned?</p>
                <button onClick={startQuiz} style={{ background: '#fff', color: '#0369a1', border: 'none', borderRadius: 12, padding: '16px 48px', fontSize: '1.1rem', fontWeight: 700, cursor: 'pointer' }}>Take the Quiz →</button>
              </div>
            )}
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0 24px 32px' }}>
            <button onClick={() => setSlideIdx(i => Math.max(0, i - 1))} disabled={slideIdx === 0} style={{ background: 'rgba(255,255,255,.2)', border: 'none', color: '#fff', borderRadius: 8, padding: '10px 20px', cursor: slideIdx === 0 ? 'not-allowed' : 'pointer', opacity: slideIdx === 0 ? 0.4 : 1, fontWeight: 600 }}>‹ Back</button>
            {slideIdx < slides.length - 1 && (
              <button onClick={() => setSlideIdx(i => i + 1)} style={{ background: 'rgba(255,255,255,.25)', border: 'none', color: '#fff', borderRadius: 8, padding: '10px 20px', cursor: 'pointer', fontWeight: 600 }}>Next ›</button>
            )}
          </div>
        </div>
      )}

      {/* Quiz overlay */}
      {view === 'quiz' && (
        <div style={{ position: 'fixed', inset: 0, background: 'linear-gradient(180deg,#0c4a6e 0%,#0369a1 100%)', zIndex: 200, display: 'flex', flexDirection: 'column' }}>
          <div style={{ height: 4, background: 'rgba(255,255,255,.2)' }}>
            <div style={{ height: '100%', background: '#fff', width: `${((quizQIdx + 1) / lesson.quiz.length) * 100}%`, transition: 'width .3s' }} />
          </div>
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
                    return (
                      <button key={i} onClick={() => handleAnswerSelect(i)} disabled={answered}
                        style={{ background: bg, border: border || '2px solid transparent', borderRadius: 16, padding: '18px 22px', fontSize: '1rem', fontWeight: 500, cursor: answered ? 'default' : 'pointer', textAlign: 'left', color, boxShadow: '0 4px 12px rgba(0,0,0,.12)', transition: 'all .15s' }}>
                        {opt}
                      </button>
                    );
                  })}
                </div>
                {selectedAnswer !== null && (
                  <button onClick={nextQuestion} style={{ marginTop: 28, background: '#fff', color: '#0c4a6e', border: 'none', borderRadius: 12, padding: '14px 48px', fontSize: '1rem', fontWeight: 700, cursor: 'pointer', display: 'block', margin: '28px auto 0' }}>
                    {quizQIdx < lesson.quiz.length - 1 ? 'Next Question →' : 'See Results'}
                  </button>
                )}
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
                  <button onClick={nextLesson} style={{ background: '#fff', color: '#0c4a6e', border: 'none', borderRadius: 10, padding: '12px 24px', fontWeight: 700, cursor: 'pointer' }}>
                    {currentLessonIdx < LESSONS.length - 1 ? 'Next Lesson →' : 'Back to Dashboard'}
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Lockout overlay */}
      {view === 'lockout' && (
        <div style={{ position: 'fixed', inset: 0, background: '#f9fafb', zIndex: 200, display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', textAlign: 'center', padding: 24 }}>
          <div style={{ fontSize: 80, opacity: .4, marginBottom: 24 }}>💔</div>
          <h2 style={{ fontSize: 28, color: '#111827', marginBottom: 12 }}>Out of Hearts!</h2>
          <p style={{ color: '#6b7280', fontSize: 16, marginBottom: 32 }}>You've run out of hearts. Earn more coins and try again.</p>
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', justifyContent: 'center' }}>
            {tokens >= 5 && hearts < maxHearts && (
              <button onClick={openHeartShop} style={{ background: '#fbbf24', color: '#fff', border: 'none', borderRadius: 10, padding: '12px 24px', fontWeight: 700, cursor: 'pointer' }}>Buy 1 Heart (5 🪙)</button>
            )}
            <button onClick={startQuiz} style={{ background: '#0369a1', color: '#fff', border: 'none', borderRadius: 10, padding: '12px 24px', fontWeight: 700, cursor: 'pointer' }}>Retry</button>
            <button onClick={goToDashboard} style={{ background: '#f3f4f6', color: '#374151', border: '1px solid #e5e7eb', borderRadius: 10, padding: '12px 24px', fontWeight: 600, cursor: 'pointer' }}>← Dashboard</button>
          </div>
        </div>
      )}

      {/* Mastery popup */}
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
                {Array.from({ length: mastery.jumpDistance }, (_, i) => (
                  <li key={i} style={{ color: '#374151', fontSize: 14, marginBottom: 4 }}>{LESSONS[mastery.progressIdx + i]?.title}</li>
                ))}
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

      {/* Mastery quiz overlay */}
      {mastery?.phase === 'quiz' && (
        <div style={{ position: 'fixed', inset: 0, background: 'linear-gradient(180deg,#0c4a6e 0%,#0369a1 100%)', zIndex: 300, display: 'flex', flexDirection: 'column' }}>
          <div style={{ height: 4, background: 'rgba(255,255,255,.15)' }}>
            <div style={{ height: '100%', background: '#7dd3fc', width: `${((mastery.qIdx + 1) / mastery.questions.length) * 100}%`, transition: 'width .3s' }} />
          </div>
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
                  return (
                    <button key={i} onClick={() => handleMasteryAnswer(i)} disabled={answered}
                      style={{ background: bg, border, borderRadius: 14, padding: '16px 20px', fontSize: '1rem', fontWeight: 500, cursor: answered ? 'default' : 'pointer', textAlign: 'left', color, boxShadow: '0 4px 12px rgba(0,0,0,.15)', transition: 'all .15s' }}>
                      {opt}
                    </button>
                  );
                })}
              </div>
              {mastery.selectedAnswer !== null && (
                <button onClick={nextMasteryQuestion} style={{ marginTop: 28, background: '#7dd3fc', color: '#0c4a6e', border: 'none', borderRadius: 12, padding: '14px 48px', fontSize: '1rem', fontWeight: 700, cursor: 'pointer', display: 'block', margin: '28px auto 0' }}>
                  {mastery.qIdx < mastery.questions.length - 1 ? 'Next Question →' : 'See Results'}
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Mastery result overlay */}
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
              {!mastery.passed && (
                <button onClick={() => { const q = generateMasteryQuestions(mastery.progressIdx, mastery.targetIdx); setMastery(m => ({ ...m, phase: 'quiz', questions: q, qIdx: 0, selectedAnswer: null, score: 0, done: false })); }}
                  style={{ background: 'rgba(255,255,255,.2)', border: '2px solid rgba(255,255,255,.4)', color: '#fff', borderRadius: 10, padding: '12px 24px', fontWeight: 600, cursor: 'pointer' }}>Try Again</button>
              )}
              <button onClick={closeMastery} style={{ background: '#fff', color: mastery.passed ? '#166534' : '#991b1b', border: 'none', borderRadius: 10, padding: '12px 28px', fontWeight: 700, cursor: 'pointer' }}>
                {mastery.passed ? `Go to ${LESSONS[mastery.targetIdx]?.title} →` : 'Back to Course'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Main layout */}
      <div style={{ maxWidth: 1400, margin: '20px auto 0', display: 'grid', gridTemplateColumns: '320px 1fr', gap: 20, padding: '0 20px 20px', height: 'calc(100vh - 96px)' }}>
        {/* Sidebar */}
        <div style={{ background: '#fff', borderRadius: 12, padding: 24, boxShadow: '0 2px 8px rgba(0,0,0,.08)', border: '1px solid #e5e7eb', overflowY: 'auto' }}>
          <button onClick={goToDashboard} style={{ width: '100%', marginBottom: 16, padding: '10px 16px', background: '#f3f4f6', border: '1px solid #e5e7eb', borderRadius: 8, cursor: 'pointer', fontWeight: 600, color: '#374151' }}>← Back to Dashboard</button>
          <div style={{ background: 'linear-gradient(135deg,#fbbf24,#f59e0b)', borderRadius: 10, padding: 16, marginBottom: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10, boxShadow: '0 2px 8px rgba(245,158,11,.3)' }}>
            <span style={{ fontSize: 28 }}>🪙</span>
            <span style={{ color: '#fff', fontSize: 22, fontWeight: 700 }}>{tokens}</span>
          </div>
          <button onClick={openHeartShop} style={{ width: '100%', background: 'linear-gradient(135deg,#60a5fa,#3b82f6)', borderRadius: 10, padding: 14, marginBottom: 20, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6, border: 'none', cursor: hearts < maxHearts ? 'pointer' : 'default' }}>
            <span style={{ color: '#fff', fontWeight: 600, fontSize: 14 }}>Hearts:</span>
            {Array.from({ length: maxHearts }, (_, i) => (
              <span key={i} style={{ fontSize: 20, opacity: i < hearts ? 1 : 0.3, filter: i < hearts ? 'none' : 'grayscale(100%)' }}>❤️</span>
            ))}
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

        {/* Main content panel */}
        <div style={{ background: '#fff', borderRadius: 12, padding: 40, boxShadow: '0 2px 8px rgba(0,0,0,.08)', border: '1px solid #e5e7eb', overflowY: 'auto' }}>
          <div style={{ height: 6, background: '#f3f4f6', borderRadius: 3, marginBottom: 32, overflow: 'hidden' }}>
            <div style={{ height: '100%', background: '#0369a1', width: `${(completedLessons.size / LESSONS.length) * 100}%`, transition: 'width .4s', borderRadius: 3 }} />
          </div>
          <div style={{ animation: 'fadeIn .4s ease' }}>
            <p style={{ color: '#6b7280', fontSize: 14, marginBottom: 8 }}>Tracking Your Spending → {lesson.title}</p>
            <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 24 }}>
              <span style={{ fontSize: 40 }}>{lesson.icon}</span>
              <h1 style={{ margin: 0, fontSize: 'clamp(1.4rem,3vw,2rem)', fontWeight: 700, color: '#111827' }}>{lesson.title}</h1>
            </div>
            <div style={{ background: '#f9fafb', borderRadius: 10, border: '1px solid #e5e7eb', padding: 24, marginBottom: 28 }}>
              <h3 style={{ fontSize: 16, fontWeight: 600, color: '#111827', marginBottom: 12 }}>What you'll learn:</h3>
              {lesson.content.map((para, i) => (
                <p key={i} style={{ color: '#374151', fontSize: 15, lineHeight: 1.6, marginBottom: 10, whiteSpace: 'pre-line' }}>{para}</p>
              ))}
            </div>
            <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap' }}>
              <button onClick={startSlideshow} style={{ background: '#0369a1', color: '#fff', border: 'none', borderRadius: 8, padding: '13px 28px', fontSize: 16, fontWeight: 600, cursor: 'pointer' }}>
                {completedLessons.has(lesson.id) ? '▶ Review Lesson' : '▶ Start Lesson'}
              </button>
              {completedLessons.has(lesson.id) && (
                <button onClick={startQuiz} style={{ background: '#f3f4f6', color: '#374151', border: '1px solid #e5e7eb', borderRadius: 8, padding: '13px 28px', fontSize: 16, fontWeight: 600, cursor: 'pointer' }}>Retake Quiz</button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
