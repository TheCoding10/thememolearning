import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import DashTopbar from '../components/layout/DashTopbar.jsx';
import { useAppContext } from '../context/AppContext.jsx';
import { ACTIONS } from '../context/appReducer.js';

const STORAGE_KEY = 'bankingBasicsState';
const PAGE_KEY = 'pf-banking';
const MAX_HEARTS = 5;
const COIN_PER_CORRECT = 5;
const SKIP_COIN_PER_LESSON = 30;
const MASTERY_PASS_PCT = 0.6;

const LESSONS = [
  {
    id: 1, title: 'The Banking System - How It Actually Works', icon: '🏛️',
    content: [
      'Most people use banks every day without understanding how they actually function 🏛️\n\nThis ignorance is expensive - it costs Americans billions in unnecessary fees, missed interest, and suboptimal account choices every year.\n\nUnderstanding banking fundamentals transforms you from a passive customer into an informed participant who extracts maximum value from every financial institution you use.',
      `What banks actually do with your money 💵\n\nWhen you deposit $1,000 into a bank, the bank does not hold that $1,000 in a vault waiting for you.\n\nUnder the fractional reserve banking system, banks are legally required to keep only a fraction of deposits on hand - and can lend the rest to borrowers at interest.\n\nThe bank earns interest on loans made with your deposited money. You earn a fraction of that interest as your account\'s APY.\n\nThis is the fundamental business model of banking: borrow from depositors at low rates, lend to borrowers at higher rates, profit from the spread.`,
      'The money creation mechanism 🔄\n\nFractional reserve banking creates a money multiplier effect that is counterintuitive but critical to understand.\n\nExample: You deposit $1,000. Bank keeps 10% ($100) as reserve, lends $900 to a borrower. That borrower deposits $900 at another bank. That bank keeps $90, lends $810. And so on.\n\nThe original $1,000 deposit can theoretically support $10,000 in total loans across the system.\n\nThis is how modern economies expand the money supply - and why bank runs are so dangerous: if everyone demands their deposits simultaneously, no bank can satisfy the demand.',
      'The regulatory framework protecting you 🔒\n\nBanking in the United States is one of the most heavily regulated industries precisely because of its systemic importance.\n\nFederal Reserve: sets monetary policy, regulates bank holding companies, controls the federal funds rate that influences all interest rates.\n\nFDIC (Federal Deposit Insurance Corporation): insures deposits up to $250,000 per depositor per bank per account category - funded by bank premiums, not taxpayer money. Created after the Great Depression bank failures of the 1930s.\n\nOCC (Office of the Comptroller of the Currency): charters and regulates national banks.\n\nCFPB (Consumer Financial Protection Bureau): protects consumers from unfair, deceptive, or abusive financial practices.',
      'Credit unions vs. banks - a fundamental distinction 🤝\n\nNot all financial institutions are banks. Credit unions are member-owned, not-for-profit cooperatives.\n\nKey differences:\n\nOwnership: Banks are owned by shareholders. Credit unions are owned by members (account holders).\n\nProfit motive: Banks maximize shareholder returns. Credit unions return profits to members via lower fees, better rates, and improved services.\n\nAccess: Banks are open to anyone. Credit unions require membership eligibility (employer, geographic area, association).\n\nInsurance: Banks use FDIC. Credit unions use NCUA (National Credit Union Administration) - equally strong protection up to $250,000.\n\nOn average, credit unions offer 25–50% lower loan rates and meaningfully higher deposit rates than commercial banks.',
      'Online banks vs. traditional banks - the modern landscape 💻\n\nThe rise of internet banking has fundamentally disrupted the traditional bank model.\n\nTraditional banks: physical branches, ATM networks, higher overhead costs → lower deposit rates, higher fees, more services.\n\nOnline banks: no physical branches, lower overhead → dramatically higher deposit rates (4–5% vs. 0.01%), lower or zero fees, limited in-person service.\n\nThe practical implication: use traditional banks for services requiring physical presence, and online banks for deposit accounts where maximizing interest is the priority.\n\nThe hybrid approach - one traditional checking account for convenience, one online HYSA for savings - captures the best of both models.',
    ],
    quiz: [
      { q: 'What do banks do with the majority of your deposited money?', options: ['Store it in a vault until you withdraw it', 'Invest it in the stock market on your behalf', 'Lend it to borrowers at interest while keeping a required fraction as reserve', 'Transfer it to the Federal Reserve for safekeeping'], correct: 2 },
      { q: 'What does FDIC insurance protect and up to what limit?', options: ['Investment accounts up to $500,000', 'Deposits up to $250,000 per depositor per bank per account category', 'All bank accounts up to $100,000 total', 'Checking accounts only up to $250,000'], correct: 1 },
      { q: 'What is the fundamental difference between banks and credit unions?', options: ['Credit unions offer higher loan amounts', 'Banks are FDIC insured while credit unions have no deposit insurance', 'Banks are shareholder-owned for profit; credit unions are member-owned nonprofits that return profits to members', 'Credit unions only serve businesses, not individuals'], correct: 2 },
      { q: 'Why do online banks offer significantly higher interest rates than traditional banks?', options: ['Online banks take more investment risk with deposits', 'Lower overhead from no physical branches allows them to pass savings to depositors', 'Online banks are exempt from FDIC insurance requirements', 'The federal government subsidizes online bank interest rates'], correct: 1 },
      { q: 'Which government agency specifically protects consumers from unfair and deceptive financial practices?', options: ['The Federal Reserve', 'The OCC', 'The FDIC', 'The CFPB (Consumer Financial Protection Bureau)'], correct: 3 },
    ],
  },
  {
    id: 2, title: 'Checking Accounts - Your Financial Command Center', icon: '💳',
    content: [
      'Your checking account is the operational hub of your entire financial life 💳\n\nEvery dollar you earn flows through it. Every bill gets paid from it. Every other account connects to it.\n\nYet most people choose their checking account based on physical convenience alone - leaving hundreds of dollars in unnecessary fees on the table every year.',
      'What a checking account actually is 📋\n\nA checking account is a demand deposit account - meaning you can withdraw your money at any time, on demand, without penalty.\n\nDesigned for: frequent transactions, bill payments, direct deposit receipt, debit card purchases, ATM withdrawals.\n\nNot designed for: earning interest or storing long-term savings.\n\nKey features to evaluate: monthly maintenance fees, minimum balance requirements, overdraft policies, ATM network and fee reimbursement, direct deposit requirements, and digital banking quality.',
      `The fee structure - where banks quietly extract hundreds annually 💸\n\nMonthly maintenance fees: $10–25/month at traditional banks if balance thresholds aren\'t met. That\'s $120–300/year - paid for the privilege of holding your money.\n\nOverdraft fees: $25–35 per incident at most traditional banks. With multiple transactions on an overdrawn day, a $5 shortage can trigger $100+ in fees.\n\nOut-of-network ATM fees: $3–5 from your bank + $3–5 from the ATM owner = $6–10 per ATM use.\n\nA financially uninformed consumer can easily pay $500–800/year in avoidable checking account fees.`,
      'Fee elimination strategies - zero-fee checking is achievable 🎯\n\nMonthly fee elimination: maintain the required minimum balance, set up direct deposit, or switch to a free checking account (many online banks and credit unions offer genuinely free checking).\n\nOverdraft fee elimination: opt out of overdraft coverage (transactions decline instead of overdrafting). Link a savings account as overdraft protection.\n\nATM fee elimination: choose a bank that reimburses all ATM fees nationwide (Ally, Charles Schwab checking reimburses unlimited ATM fees globally).\n\nThe goal: zero monthly fees, zero overdraft fees, zero ATM fees. This is completely achievable with the right institution.',
      `Direct deposit - beyond convenience 🏦\n\nDirect deposit is not just a convenience feature - it is a strategic tool.\n\nFee waivers: most banks waive monthly maintenance fees with qualifying direct deposit.\n\nEarly access: many banks (Chime, SoFi, Ally) provide access to direct deposit funds 1–2 days early - before your employer\'s official payday.\n\nBonus qualification: bank account bonuses (typically $200–500) almost universally require direct deposit to qualify.\n\nSetup: contact your HR or payroll department for a direct deposit form. You need your bank\'s routing number and your account number - both visible on a check or in your banking app.`,
      `Choosing the right checking account - the evaluation framework 🔍\n\nStep 1: Identify your primary needs. Frequent ATM use? International travel? Cash deposits?\n\nStep 2: Evaluate total annual cost. Monthly fee × 12 + estimated overdraft incidents × fee + estimated ATM uses × fee.\n\nStep 3: Assess digital banking quality. Mobile check deposit, bill pay, Zelle integration, app ratings, and customer service quality.\n\nStep 4: Consider the full relationship. Does this bank also offer a competitive HYSA? A strong banking relationship can provide rate discounts.\n\nStep 5: Read the fine print on fee waivers. \'Free checking\' often has conditions. Understand exactly what triggers fees before you open the account.`,
    ],
    quiz: [
      { q: 'What type of account is a checking account and what makes it distinct?', options: ['A time deposit account with a fixed maturity date', 'A demand deposit account allowing withdrawal at any time without penalty', 'An investment account with FDIC protection', 'A restricted account requiring 30-day advance notice for withdrawals'], correct: 1 },
      { q: 'How much can a financially uninformed consumer pay annually in avoidable checking account fees?', options: ['$50–100 per year', '$200–300 per year', '$500–800 per year', 'Over $2,000 per year'], correct: 2 },
      { q: 'What is the most effective way to eliminate overdraft fees?', options: ['Keep a $10,000 minimum balance at all times', 'Opt out of overdraft coverage so transactions decline instead of overdrafting, or link a savings account as overdraft protection', 'Call the bank after each overdraft and ask for a refund', 'Use only cash for all purchases'], correct: 1 },
      { q: 'Beyond convenience, what strategic benefit does setting up direct deposit provide?', options: ['It doubles the FDIC insurance coverage on your account', 'It qualifies you for fee waivers, early fund access, and bank account bonuses', 'It prevents the bank from lending your money', 'It automatically invests a portion of your paycheck'], correct: 1 },
      { q: 'In a joint checking account, what does \'right of survivorship\' mean?', options: ['The bank guarantees the account against fraud', 'If one account holder dies, the other automatically inherits the full balance without probate', 'Both account holders must approve every transaction', 'The account is protected from creditors'], correct: 1 },
    ],
  },
  {
    id: 3, title: 'Savings Accounts - Making Your Money Work While It Waits', icon: '💰',
    content: [
      'A savings account is not just a place to park money - it is an interest-earning asset that should be actively optimized 💰\n\nMost people drastically underutilize savings accounts by keeping money in low-rate traditional bank accounts when far superior options are readily available.\n\nThe difference between the worst and best savings account choices can mean thousands of dollars over just a few years.',
      'How savings account interest works - APY explained 📊\n\nAPY (Annual Percentage Yield) is the effective annual return on your deposit, accounting for compound interest.\n\nAPR (Annual Percentage Rate) is the simple annual rate before compounding.\n\nAPY is always slightly higher than APR when interest compounds more than once per year - which is why banks advertise APY for deposits.\n\nCompounding frequency matters: daily compounding produces slightly more than monthly compounding at the same stated rate. Most HYSAs compound daily.\n\n$10,000 at 4.5% APY compounding daily for 1 year = $10,460. The same $10,000 at 0.01% APY (traditional bank) = $10,001. Annual difference: $459.',
      'The savings account spectrum - from worst to best 📈\n\nTier 1 - Traditional bank savings (0.01%–0.10% APY): The default option for most Americans. On $15,000, earns $1.50–15/year. Effectively losing purchasing power to inflation.\n\nTier 2 - Mid-tier bank savings (0.50%–1.50% APY): Some regional banks and credit unions offer modestly better rates.\n\nTier 3 - High-Yield Savings Accounts at online banks (4.0%–5.5% APY): The optimal choice for most savers. FDIC insured, 1–3 day access, no fees, no minimums at most providers. On $15,000, earns $600–825/year.\n\nTier 4 - Money Market Accounts (similar to Tier 3, with check-writing): Best for those who need occasional check-writing from savings.',
      `Savings account strategies - maximizing what you earn 🎯\n\nRate shopping: APY on savings accounts changes constantly with Federal Reserve policy. Review your rate quarterly.\n\nMultiple accounts for multiple goals: open separate savings sub-accounts for each goal - Emergency Fund, Vacation 2026, Car Replacement, Holiday Gifts. Named accounts make progress visible and reduce temptation to mix funds.\n\nAutomatic transfers: schedule recurring transfers from checking to each savings goal on payday. Money saved automatically is money that doesn\'t get spent.\n\nAvoid savings account fees: monthly fees on savings accounts are indefensible - free savings accounts with better rates exist at dozens of institutions.`,
      'High-Yield Savings Accounts - the complete guide 🥇\n\nTop HYSA providers (rates change - always verify current rates): Ally Bank, Marcus by Goldman Sachs, SoFi, Discover Bank, American Express High Yield Savings, Synchrony Bank, Capital One 360 Performance Savings.\n\nWhat to look for: APY (highest available), FDIC insured (mandatory), no monthly fees (non-negotiable), no minimum balance to earn the advertised rate, quality mobile app, ACH transfer speed.\n\nWhat to watch out for: teaser rates that drop after 3–6 months, rates only available to new customers, rates requiring minimum balance thresholds.',
      'The savings account and inflation - the real cost of low rates 📉\n\nInflation erodes purchasing power. If inflation runs at 3% and your savings account earns 0.01%, your money is losing 2.99% of real purchasing power every year.\n\nOn $20,000 in a 0.01% account during 3% inflation: you lose approximately $598 in real purchasing power per year.\n\nOn $20,000 in a 4.5% HYSA during 3% inflation: you gain approximately $300 in real purchasing power per year.\n\nThe difference between these two scenarios: $898/year - just from choosing the right savings account.\n\nThis is why HYSA optimization is not optional for any serious saver.',
    ],
    quiz: [
      { q: 'What is the difference between APY and APR, and which do banks advertise for deposits?', options: ['APY and APR are identical; banks use both interchangeably', 'APY accounts for compounding and is always slightly higher than APR; banks advertise APY for deposits to make rates look better', 'APR is always higher and is used for deposits; APY is lower and used for loans', 'APY applies only to CDs; APR applies to savings accounts'], correct: 1 },
      { q: 'What is the annual earnings difference between $10,000 at 4.5% APY vs. 0.01% APY?', options: ['About $45', 'About $200', 'About $459', 'About $900'], correct: 2 },
      { q: 'What happened to Regulation D\'s 6-withdrawal-per-month limit in April 2020?', options: ['The limit was increased to 12 withdrawals per month', 'The Federal Reserve suspended the requirement, though some banks still enforce it by choice', 'The limit was made permanent by federal law', 'It was replaced by a fee structure instead of a withdrawal limit'], correct: 1 },
      { q: 'What is a \'teaser rate\' on a HYSA and why should you watch for it?', options: ['A rate offered only to customers over age 65', 'A promotional rate that drops significantly after 3–6 months, making the account far less attractive long-term', 'A rate that increases automatically each year', 'A rate available only on balances over $100,000'], correct: 1 },
      { q: 'On a $20,000 balance, what is the annual real purchasing power difference between a 0.01% savings account and a 4.5% HYSA during 3% inflation?', options: ['About $100 per year', 'About $450 per year', 'About $898 per year', 'About $1,500 per year'], correct: 2 },
    ],
  },
  {
    id: 4, title: 'Certificates of Deposit and Money Market Accounts', icon: '🔒',
    content: [
      'Beyond checking and savings, two other foundational banking products play important roles in a complete financial system 🔒\n\nCertificates of Deposit and Money Market Accounts are often misunderstood, underused, or used incorrectly.\n\nKnowing exactly when and how to use each one - and when not to - separates sophisticated savers from those leaving returns on the table.',
      'Certificates of Deposit (CDs) - locking in rates for guaranteed returns 📅\n\nA CD is a time-bound savings product: you deposit money for a fixed term (3 months to 5 years) at a guaranteed interest rate.\n\nIn exchange for locking your money in, the bank offers a higher rate than savings accounts.\n\nThe guarantee is powerful: regardless of what happens to market interest rates during your term, your rate is locked.\n\nEarly withdrawal penalty: typically 60–180 days of interest, depending on the term. This penalty structure makes CDs inappropriate for money you might need.',
      'CD types - beyond the standard 📋\n\nStandard CD: fixed rate, fixed term, early withdrawal penalty. The most common type.\n\nNo-Penalty CD: slightly lower rate in exchange for the ability to withdraw without penalty after a brief holding period. Best for money you might need access to but want higher than savings rates.\n\nBump-Up CD: allows you to request one rate increase if rates rise during your term.\n\nStep-Up CD: rate automatically increases at set intervals during the term.\n\nBrokered CD: purchased through a brokerage rather than directly from a bank. Can be sold on the secondary market before maturity without penalty - but market value may differ from face value.',
      'The CD Ladder Strategy - liquidity with higher rates 🪜\n\nThe primary weakness of CDs is illiquidity. The CD Ladder solves this elegantly.\n\nHow it works: instead of depositing $12,000 in one 12-month CD, split it:\n$3,000 in a 3-month CD\n$3,000 in a 6-month CD\n$3,000 in a 9-month CD\n$3,000 in a 12-month CD\n\nAs each CD matures, reinvest in a new 12-month CD (or withdraw if needed).\n\nResult: you access funds every 3 months without penalty, while earning rates closer to 12-month CDs. The ladder provides both higher rates AND periodic liquidity.',
      'Money Market Accounts (MMAs) - the hybrid product 💼\n\nA Money Market Account combines features of checking and savings:\n\nHigher interest rate than standard savings accounts (competitive with or slightly below HYSAs).\n\nLimited check-writing ability (typically 3–6 checks per month).\n\nFDIC insured up to $250,000.\n\nHigher minimum balance requirements than standard savings (often $1,000–10,000 to avoid fees or earn the advertised rate).\n\nBest use case: large balances ($25,000+) where you occasionally need check-writing capability - business operating reserves, escrow accounts, down payment funds in the final months before a home purchase.',
      'Choosing between CDs, MMAs, and HYSAs - the decision framework 🎯\n\nUse a HYSA when: you want maximum flexibility with competitive rates. You may need the money within 1–2 years. You want to avoid any lock-in risk.\n\nUse a CD when: you have money you definitely will not need for a specific period. You want to lock in current rates before they drop. You are building a structured CD ladder.\n\nUse a Money Market Account when: you have a large balance ($25,000+) and need occasional check-writing. You are parking a down payment in the final months before a home purchase.\n\nRule of thumb: emergency fund → HYSA (always liquid). Short-term goals → HYSA or no-penalty CD. Medium-term goals with fixed timeline → CD ladder.',
    ],
    quiz: [
      { q: 'What is the primary trade-off of a Certificate of Deposit compared to a HYSA?', options: ['CDs earn lower interest rates in exchange for more flexibility', 'CDs offer a higher guaranteed rate in exchange for locking your money in for a fixed term', 'CDs are not FDIC insured unlike HYSAs', 'CDs require a minimum $10,000 deposit'], correct: 1 },
      { q: 'What is the CD Ladder strategy and what problem does it solve?', options: ['Investing in CDs at multiple banks to maximize FDIC coverage', 'Splitting money across CDs of staggered maturities to get higher rates while maintaining periodic liquidity', 'Automatically rolling CDs into stocks at maturity', 'Purchasing CDs that automatically increase in rate each year'], correct: 1 },
      { q: 'What is the critical difference between a Money Market Account and a Money Market Fund?', options: ['Money Market Accounts earn higher interest than Money Market Funds', 'Money Market Accounts are only available to businesses', 'Money Market Accounts are FDIC-insured bank deposits; Money Market Funds are uninsured mutual funds that can theoretically lose value', 'Money Market Funds are offered only by the federal government'], correct: 2 },
      { q: 'When is a No-Penalty CD the best CD choice?', options: ['When you want the absolute highest CD rate available', 'When you have money you want to earn higher than savings rates but might need to access without penalty', 'When you have over $100,000 to deposit', 'When you want to lock in a rate for 5 years'], correct: 1 },
      { q: 'According to the decision framework, which account is ALWAYS recommended for an emergency fund?', options: ['A Money Market Account for the check-writing feature', 'A CD for the higher rate', 'A HYSA for maximum liquidity with competitive rates', 'A brokered CD for secondary market access'], correct: 2 },
    ],
  },
  {
    id: 5, title: 'Understanding Bank Fees - Elimination and Negotiation', icon: '🚫',
    content: [
      'Bank fees are one of the most significant and most avoidable drains on household finances 🚫\n\nU.S. banks collected over $12 billion in overdraft fees alone in 2023.\n\nMonthly maintenance fees, wire transfer fees, ATM fees, foreign transaction fees, minimum balance fees - all add up to hundreds or thousands of dollars annually for the financially uninformed.\n\nThis lesson is a complete guide to identifying, eliminating, and where necessary, negotiating every major bank fee.',
      'The complete fee taxonomy - every fee you might face 📋\n\nMonthly maintenance fee: $10–25/month charged simply for having the account. Eliminated by maintaining minimum balance, setting up direct deposit, or switching institutions.\n\nOverdraft fee: $25–38 per transaction when you spend more than your balance. The most predatory fee in banking - can trigger multiple times per day.\n\nNSF (Non-Sufficient Funds) fee: $25–36 when a transaction is returned unpaid rather than covered.\n\nOut-of-network ATM fee: $2.50–5 from your bank plus $3–5 from the ATM operator = $5.50–10 per use.\n\nPaper statement fee: $2–5/month - always eliminate by switching to e-statements.',
      'The overdraft fee system - a closer look at the most damaging fee 🌀\n\nOverdraft fees disproportionately harm low-income account holders and are increasingly viewed as predatory.\n\nHow traditional overdraft works: you have $50 in your account. You make a $55 purchase. Bank approves it, charges you $35 overdraft fee. You now have -$40 in your account - a $35 fee on a $5 shortfall.\n\nMultiple transactions on an overdrawn day can each trigger a separate fee. Three small purchases while overdrawn = $105 in fees.\n\nThe opt-out: federal law (Regulation E) requires banks to get your permission before enrolling you in debit card overdraft coverage. You can opt out at any time.',
      `Fee elimination - the complete playbook 🎯\n\nMonthly fees: check waiver conditions carefully. Direct deposit requirements are usually the easiest waiver to meet. If the bank has no free option and doesn\'t waive for direct deposit - switch banks.\n\nOverdraft fees: opt out of overdraft coverage. Set up low-balance alerts at $100 and $50. Link savings as backup.\n\nATM fees: use banks with large ATM networks or unlimited fee reimbursement (Ally, Schwab, Alliant Credit Union). Plan cash withdrawals to coincide with in-network ATMs. Use cash back at grocery stores for free cash access.\n\nWire transfer fees: use ACH transfers instead of wires when time permits (ACH: free, 1–3 days. Wire: $15–50, same-day).`,
      `Fee negotiation - the calls that recover hundreds of dollars 📞\n\nMany fees are waivable upon request - especially for customers with good standing and account history.\n\nThe negotiation framework:\n\nStep 1: Identify the fee and the circumstances (first overdraft? long-term customer? specific hardship?).\n\nStep 2: Call the bank\'s customer service number (not a branch). Branch staff often have less authority to waive fees.\n\nStep 3: State clearly: \'I\'ve been a customer for X years and this is my first overdraft. I\'d like to request a one-time courtesy waiver of this fee.\'\n\nStep 4: If denied, ask to speak with a supervisor.\n\nFee waiver success rates: first overdraft fee waiver - approximately 80% success rate for customers in good standing.`,
      `Bank account bonuses - when banks pay you to switch 💵\n\nBank account bonuses are cash incentives ($200–$500+) paid when you open a new account and meet specific requirements.\n\nTypical requirements: deposit a minimum amount (often $500–$25,000) within the first 90 days, set up direct deposit, maintain the account for 90–180 days.\n\nCurrent bank bonuses can be found at: Doctor of Credit (doctorofcredit.com), NerdWallet, and BankBonus.com.\n\nTax implications: bank bonuses are taxable as ordinary income. The bank will issue a 1099-INT for bonuses over $10.\n\nThe opportunity: a $300 bonus for opening an account with $5,000 direct deposit = a 6% instant return on the first year\'s balance.`,
    ],
    quiz: [
      { q: 'How much did U.S. banks collect in overdraft fees alone in 2023?', options: ['About $1 billion', 'About $5 billion', 'Over $12 billion', 'Over $50 billion'], correct: 2 },
      { q: 'What federal regulation gives you the right to opt out of debit card overdraft coverage?', options: ['Regulation D', 'Regulation E', 'Regulation Z', 'The Dodd-Frank Act'], correct: 1 },
      { q: 'What is the approximate success rate for requesting a first overdraft fee waiver as a customer in good standing?', options: ['About 20%', 'About 40%', 'About 60%', 'About 80%'], correct: 3 },
      { q: 'What tax form do banks issue for account bonuses over $10?', options: ['W-2', '1099-DIV', '1099-INT', '1099-MISC'], correct: 2 },
      { q: 'What are \'Bank On\' certified accounts designed for?', options: ['High-net-worth customers seeking premium banking services', 'Business accounts with payroll features', 'Lower-income households - meeting national standards for low fees and no overdraft fees', 'Senior citizens over age 65'], correct: 2 },
    ],
  },
  {
    id: 6, title: 'Digital Banking, Mobile Tools, and Financial Technology', icon: '📱',
    content: [
      'Digital banking has fundamentally transformed what consumers can do with their money 📱\n\nFeatures that required branch visits and paper forms a decade ago now happen in seconds on a smartphone.\n\nBut the explosion of fintech also introduces new risks, new considerations, and important distinctions between products that look similar but differ in critical ways.',
      'The digital banking revolution - what changed and why it matters 🔄\n\nMobile check deposit: photograph a check to deposit it instantly. Eliminates trips to branches and ATMs.\n\nBill pay: schedule and automate payments directly from your bank account to any payee. Eliminates paper checks, stamps, and late payment risk.\n\nPerson-to-person payments: Zelle (bank-integrated, instant, free), Venmo (social, instant within Venmo, free), Cash App (instant, small fee to withdraw instantly). Each has different transaction limits and protections.\n\nAccount alerts: real-time notifications for every transaction, balance thresholds, suspicious activity. These are free security tools that everyone should activate immediately.',
      'Zelle vs. Venmo vs. Cash App - the critical differences 🔀\n\nZelle: integrated directly into most bank apps. Transfers are final and instantaneous - they move directly between bank accounts. No buyer protection for authorized transactions - if you send money to the wrong person or a scammer, recovery is nearly impossible. Best for transfers between people you know and trust.\n\nVenmo: owned by PayPal. Funds sit in a Venmo balance until you transfer out. Social feed is public by default (change to private immediately). Best for splitting bills among friends.\n\nCash App: offers a debit card, investing, and direct deposit. Best for users who want an all-in-one financial app.\n\nCritical rule: Zelle, Venmo, and Cash App payments are NOT FDIC insured. Funds sitting in these apps are not protected by FDIC.',
      'Neobanks and fintech companies - banking or not? ⚠️\n\nNeobanks (Chime, Current, Dave, Varo, N26) are financial technology companies that look like banks but often are not.\n\nThe distinction matters enormously: a company that is not a bank cannot hold FDIC insurance directly.\n\nMany neobanks partner with FDIC-insured banks and offer pass-through FDIC insurance - meaning your funds are actually held at a partner bank and insured there.\n\nBut: if the neobank company itself fails (as Synapse Financial did in 2024, disrupting millions of accounts), the pass-through insurance system can become complicated and delayed.\n\nLesson: verify whether your neobank is itself a bank or is using a partner bank.',
      'Mobile banking security - protecting yourself in the digital age 🔒\n\nThreats: phishing attacks (fake bank emails/texts), SIM swapping (criminals take over your phone number), account takeovers, public WiFi interception.\n\nProtection framework:\n\nEnable two-factor authentication (2FA) on all banking apps - preferably using an authenticator app (Google Authenticator, Authy) rather than SMS, which is vulnerable to SIM swapping.\n\nUse unique, strong passwords for each financial account. A password manager makes this manageable.\n\nNever access banking apps on public WiFi without a VPN.\n\nActivate all available account alerts - real-time notification of every transaction.\n\nFreeze your credit at all three bureaus (Equifax, Experian, TransUnion) - free and effective against new account fraud.',
      `Open banking and AI in banking - the future 🌐\n\nOpen banking allows you to securely share your financial data with third-party apps and services.\n\nHow it works: when you connect a budgeting app (Mint, YNAB, Monarch Money) to your bank, you are using open banking - authorizing the app to read your transaction data.\n\nYour rights: you can revoke data sharing access at any time through your bank\'s settings or the third-party app.\n\nBest practice: audit your connected apps annually. Remove access from any app you no longer actively use.\n\nAI fraud detection: AI systems analyze thousands of data points per transaction in milliseconds. Always have a backup payment method in case a legitimate transaction is declined.`,
    ],
    quiz: [
      { q: 'Why is Zelle considered highest-risk for unauthorized or mistaken transfers?', options: ['Zelle charges the highest fees for transfers', 'Transfers are final and instantaneous with no buyer protection for authorized transactions - recovery is nearly impossible', 'Zelle is not connected to real bank accounts', 'Zelle requires a minimum $100 transfer'], correct: 1 },
      { q: 'What critical risk did the 2024 Synapse Financial collapse expose about neobanks?', options: ['Neobanks charge higher fees than traditional banks', 'When a fintech middleware company fails, pass-through FDIC insurance can become complicated and access to funds delayed', 'Neobanks cannot offer checking accounts', 'Neobank interest rates are not regulated'], correct: 1 },
      { q: 'Why is an authenticator app preferred over SMS for two-factor authentication?', options: ['Authenticator apps are faster than SMS', 'SMS-based 2FA is vulnerable to SIM swapping attacks where criminals take over your phone number', 'Banks require authenticator apps by law', 'SMS 2FA is no longer supported by banks'], correct: 1 },
      { q: 'Are funds sitting in Venmo or Cash App covered by FDIC insurance?', options: ['Yes, all funds in financial apps are FDIC insured', 'Yes, but only up to $10,000', 'No, funds in these apps are not FDIC insured unless transferred to a bank account', 'Yes, through the partner bank\'s insurance'], correct: 2 },
      { q: 'What is the best practice for managing third-party app access to your banking data?', options: ['Never connect any app to your bank account', 'Share your banking username and password directly for the most reliable connection', 'Audit connected apps annually and revoke access from any app you no longer actively use', 'Only connect apps recommended by your bank'], correct: 2 },
    ],
  },
  {
    id: 7, title: 'Credit Scores, ChexSystems, and Your Banking History', icon: '📊',
    content: [
      'Your banking history affects far more than just your ability to open bank accounts 📊\n\nIt influences loan approvals, credit card applications, apartment rentals, employment background checks, and insurance rates.\n\nUnderstanding the systems that track your financial behavior - and how to manage and repair them - is essential financial literacy.',
      `Credit scores - the fundamentals every bank customer needs to know 🔢\n\nCredit scores range from 300–850. Scores above 740 are considered \'very good\'; above 800 is \'exceptional.\'\n\nFICO Score components:\n\n35% - Payment history (most important): pay all bills on time, every time.\n\n30% - Credit utilization: ratio of credit used to credit available. Keep below 30%, ideally below 10%.\n\n15% - Length of credit history: older accounts help. Don\'t close old credit cards unnecessarily.\n\n10% - Credit mix: having both revolving credit (cards) and installment loans (car, mortgage) is modestly beneficial.\n\n10% - New credit: hard inquiries from applications temporarily lower your score by 2–5 points each.`,
      'How banking behavior affects your credit score 🏦\n\nChecking and savings accounts themselves do NOT directly appear on credit reports or affect credit scores.\n\nHowever, banking behavior affects credit indirectly:\n\nOverdrafts sent to collections: if you owe an overdrawn bank account balance and it goes to a collection agency, it appears on your credit report and damages your score significantly.\n\nBanking relationship for loan applications: when applying for mortgages or car loans, banks often want to see your banking history - stable, positive history strengthens your application.\n\nBottom line: responsible bank account management supports strong credit indirectly.',
      `ChexSystems - the banking credit bureau you didn\'t know existed 🗂️\n\nChexSystems is a consumer reporting agency that tracks negative banking history - not credit history.\n\nWhat gets reported to ChexSystems: unpaid negative balances (overdrawn accounts left unpaid), check fraud, excessive overdrafts, suspected fraudulent activity, forced account closures.\n\nWho checks ChexSystems: approximately 80% of U.S. banks and credit unions check ChexSystems before opening new accounts. A negative ChexSystems record can prevent you from opening a bank account.\n\nYour rights: you are entitled to one free ChexSystems report annually at consumerdebit.com. Negative items remain for 5 years unless resolved earlier.`,
      `Building credit from scratch - the banking connection 🌱\n\nFor those with no credit history, building credit from scratch requires a deliberate strategy.\n\nSecured credit card: deposit cash as collateral (typically $200–500), get a credit card with that limit. Use it for small purchases, pay in full monthly. Most major issuers offer secured cards that graduate to unsecured after 12–18 months.\n\nCredit-builder loan: offered by many credit unions and some banks. You \'borrow\' money that is held in a savings account. You make monthly payments reported to credit bureaus. At the end, you receive the accumulated savings. Builds credit while building savings simultaneously.\n\nAuthorized user: a family member with good credit adds you to their account. Their positive payment history appears on your report.`,
      `The relationship between banking and wealth-building 📈\n\nA positive banking history is infrastructure for wealth-building in ways most people don\'t fully appreciate.\n\nStrong credit score → lower interest rates on mortgages (a 1% rate difference on a $400,000 mortgage = $86,000 in additional interest over 30 years).\n\nPositive banking history → better terms on car loans, personal loans, and business credit.\n\nBank account in good standing → ability to open investment accounts, get credit cards with rewards, qualify for better insurance rates.\n\nNo banking record at all (unbanked status) → forced to use costly alternatives: check cashing services (1–5% of check value), money orders, payday loans.`,
    ],
    quiz: [
      { q: 'What is the single most important factor in your FICO credit score, and what percentage does it represent?', options: ['Credit utilization at 30%', 'Payment history at 35%', 'Length of credit history at 15%', 'Credit mix at 10%'], correct: 1 },
      { q: 'What is ChexSystems and what does it track?', options: ['A credit bureau that tracks all financial transactions', 'A government agency that monitors bank solvency', 'A consumer reporting agency that tracks negative banking history including unpaid overdrafts, fraud, and forced account closures', 'A database of credit card payment histories'], correct: 2 },
      { q: 'How long do negative items remain on a ChexSystems report?', options: ['1 year', '3 years', '5 years', '7 years'], correct: 2 },
      { q: 'What is a credit-builder loan and how does it work?', options: ['A loan that automatically builds your credit limit each year', 'You borrow money held in a savings account, make monthly payments reported to bureaus, and receive the savings at the end', 'A loan with no interest designed for people with bad credit', 'A government-backed loan for first-time borrowers'], correct: 1 },
      { q: 'What is the financial impact of a 1% lower mortgage rate on a $400,000 30-year mortgage?', options: ['About $4,000 total savings', 'About $20,000 total savings', 'About $86,000 total savings', 'About $120,000 total savings'], correct: 2 },
    ],
  },
  {
    id: 8, title: 'Banking for Life Events - Accounts, Strategies, and Transitions', icon: '🔄',
    content: [
      'Your banking needs change dramatically as your life evolves 🔄\n\nThe right banking setup at 22 is wrong at 32, and wrong again at 52.\n\nThis lesson maps the banking strategies, account types, and institutional choices that serve you best at each major life stage and transition.',
      'Banking for young adults (18–25) - building the foundation 🌱\n\nPriority: avoid fees, build credit history, establish direct deposit discipline.\n\nRecommended setup: free checking account (credit union or online bank) + high-yield savings account for emergency fund + secured credit card to begin building credit.\n\nKey action: set up direct deposit immediately upon first job. This single action activates fee waivers, enables early pay access, and qualifies for account bonuses.\n\nPitfall to avoid: overdraft fees. Opt out of overdraft coverage. Set $100 low-balance alert.\n\nCredit building: open a secured credit card and use it for one recurring subscription. Pay in full automatically every month.',
      `Banking for couples and families 👨‍👩‍👧\n\nThe hybrid model: maintain individual checking accounts plus a shared joint account for household expenses.\n\nSeparate accounts for household expenses: rent/mortgage, utilities, groceries, childcare, insurance. Both partners contribute proportionally to income.\n\nIndividual accounts for personal spending: no-questions-asked autonomy within agreed amounts. This eliminates the most common money argument in relationships.\n\nJoint savings accounts for shared goals: vacation fund, home down payment, children\'s activities. Named accounts make shared progress visible.\n\nChildren\'s banking: custodial savings accounts (UGMA/UTMA) allow parents to save in a child\'s name. Many banks offer youth checking accounts with parental oversight for teens 13+.`,
      'Banking during major transitions - job changes, moves, divorce 💼\n\nJob change: update direct deposit immediately. Do not close the old account until you confirm the first direct deposit landed correctly at the new account. Update any automatic bill payments linked to the account.\n\nGeographic move: research bank and credit union options in the new location. If moving to a region where your bank has no ATMs, you may need to switch institutions or ensure ATM fee reimbursement.\n\nDivorce: close all joint accounts before or promptly after separation. Open individual accounts in your name only. Remove authorized user status on credit cards. Update beneficiaries on all accounts, insurance, and retirement accounts.',
      `Banking for self-employed and freelancers 💼\n\nSeparate business banking is not optional - it is essential for tax compliance and financial clarity.\n\nBusiness checking account: keeps business income and expenses separate from personal finances. Required for accurate tax filing.\n\nBusiness savings account: holds estimated tax payments (typically 25–30% of net income set aside quarterly), operational reserves, and business emergency fund.\n\nSelf-employment tax reality: freelancers owe both employer and employee portions of Social Security and Medicare taxes - approximately 15.3% on net self-employment income, in addition to income tax.\n\nRecommended structure: business income → business checking → transfer personal \'salary\' to personal checking → transfer 25–30% of net income to tax savings account before spending anything.`,
      'Estate planning and banking - the accounts that transfer at death 📋\n\nHow money transfers at death depends on account structure - not just your will.\n\nPOD (Payable on Death) designation: adding a POD beneficiary to any bank account means the funds transfer directly to that person at your death, bypassing probate entirely. Free to add at any bank.\n\nJoint accounts with right of survivorship: automatically transfer to the surviving account holder - no probate required.\n\nAccounts with no beneficiary and no joint owner: must go through probate - a court-supervised process that can take months or years and costs significant legal fees.\n\nThe action item: add POD beneficiaries to every bank account you own. This takes 5 minutes per account and can save your heirs months of legal process and thousands in fees.',
    ],
    quiz: [
      { q: 'What is the recommended banking setup for someone 18–25 years old?', options: ['Only a checking account until income increases', 'Free checking + high-yield savings for emergency fund + secured credit card for credit building', 'A joint account with parents for safety', 'A CD for maximum earnings on first savings'], correct: 1 },
      { q: 'In the hybrid banking model for couples, what are individual accounts used for?', options: ['Household shared expenses like rent and utilities', 'Emergency fund storage', 'Personal discretionary spending with full individual autonomy', 'Tax payment reserves'], correct: 2 },
      { q: 'What percentage of net self-employment income should be set aside for self-employment taxes?', options: ['5–10%', '10–15%', '25–30%', '40–45%'], correct: 2 },
      { q: 'What is a POD (Payable on Death) designation on a bank account?', options: ['A fee charged when the account holder dies', 'A beneficiary designation that transfers funds directly at death, bypassing probate', 'A type of joint account for estate planning', 'A requirement by the IRS for accounts over $250,000'], correct: 1 },
      { q: 'At what age does the IRS require Required Minimum Distributions (RMDs) from traditional retirement accounts?', options: ['Age 59½', 'Age 65', 'Age 70', 'Age 73'], correct: 3 },
    ],
  },
  {
    id: 9, title: 'Building Your Optimal Banking System - A Complete Blueprint', icon: '🗺️',
    content: [
      'Everything you have learned across 8 lessons now comes together into one actionable blueprint 🗺️\n\nThe goal: a complete, optimized banking system that minimizes fees, maximizes earnings, protects your security, and serves every financial goal you have - operating largely on autopilot.\n\nThis is not theoretical. Every element in this lesson can be implemented starting today.',
      'The optimal banking stack - the complete account architecture 🏛️\n\nAccount 1 - Primary Checking (at a fee-free bank or credit union): receives direct deposit, pays all bills, funds daily life. Goal: zero monthly fees, overdraft protection linked to savings, Zelle-integrated, robust mobile app.\n\nAccount 2 - High-Yield Savings Account (at a separate online bank): emergency fund (3–6 months). Goal: top-tier APY, FDIC insured, separate bank creates withdrawal friction.\n\nAccount 3 - Goal Savings Sub-accounts: named accounts for each savings goal. Vacation. Car Replacement. Holiday Gifts. Home Down Payment. Each funded by automatic monthly transfer.\n\nAccount 4 - Tax-Advantaged Retirement Accounts: 401(k) through employer + Roth IRA (up to $7,000/year).\n\nAccount 5 (if eligible) - HSA: triple tax advantage for medical expenses current and future.',
      'The automation cascade - money flows on autopilot 🤖\n\nPayday → Primary Checking receives full direct deposit\n\nSame day → Automatic transfer to Emergency Fund HYSA (until fully funded)\n\nSame day → 401(k) contribution deducted by employer pre-tax\n\nSame day → Automatic transfer to Roth IRA (monthly installment toward annual limit)\n\nSame day → Automatic transfers to each named savings goal account\n\nRemaining in checking → all bills, living expenses, discretionary spending\n\nOnce this cascade is running, savings happen automatically every pay period regardless of motivation, willpower, or memory. You review it quarterly. The system does the work.',
      'Your 30-Day Banking Optimization Action Plan 📋\n\nWeek 1 - Audit and assess:\nList every bank account you own and its current APY, monthly fee, and purpose.\nDownload 3 months of statements. Identify every fee paid.\nCheck your ChexSystems report (free at consumerdebit.com).\nCheck all three credit reports at AnnualCreditReport.com.\n\nWeek 2 - Optimize accounts:\nOpen HYSA if not already in one. Transfer emergency fund.\nEliminate or waive all monthly fees.\nOpt out of overdraft coverage. Set up savings account as backup.\nEnable all account alerts.\nEnable 2FA with authenticator app on all banking apps.',
      `The quarterly maintenance ritual - 20 minutes every 90 days ⚙️\n\nHYSA rate check: open Bankrate.com or DepositAccounts.com. Is your current rate still competitive? If a better rate exists and switching is straightforward - initiate the transfer.\n\nFee review: scan statements from the past 90 days. Were any fees charged? If yes - call and request waiver, or change behavior to avoid future occurrences.\n\nAutomation check: did all scheduled transfers execute correctly? Verify every automated transfer ran.\n\nSavings goal progress: update each named account\'s progress toward target. Adjust contribution amounts if income changed.\n\nSecurity scan: review account access list. Any unfamiliar devices or logins? Verify 2FA is still active.`,
      'The long-term view - banking as financial infrastructure 🌊\n\nYour banking system is not just where you keep money - it is the infrastructure of your entire financial life.\n\nEvery financial goal you have - emergency fund, homeownership, retirement, financial independence - runs through your banking system.\n\nA well-optimized banking system: captures every dollar of interest available. Eliminates every avoidable fee. Protects you from fraud and identity theft. Automates savings so they happen without willpower. Serves every life stage with the right account architecture.\n\nThe person who optimizes their banking system at 25 and maintains it through quarterly reviews will, over 40 years, save tens of thousands in fees and earn tens of thousands in additional interest compared to the person who uses whatever bank is most convenient.',
    ],
    quiz: [
      { q: 'In the optimal banking stack, why is the emergency fund HYSA kept at a DIFFERENT bank than primary checking?', options: ['Different banks offer higher FDIC coverage', 'The separation creates withdrawal friction that prevents impulsive non-emergency use', 'Federal law requires emergency funds at separate institutions', 'Same-bank savings accounts earn lower interest'], correct: 1 },
      { q: 'In the automation cascade, what is the FIRST transfer that should happen on payday?', options: ['Roth IRA monthly contribution', 'Named goal savings transfers', 'Emergency fund transfer (until fully funded)', 'Holiday gift fund contribution'], correct: 2 },
      { q: 'During Week 3 of the 30-Day Banking Optimization plan, what should you add to all bank accounts?', options: ['A secondary account holder', 'POD (Payable on Death) beneficiary designations', 'Overdraft protection credit lines', 'External transfer limits'], correct: 1 },
      { q: 'How often should you conduct the comprehensive quarterly maintenance ritual?', options: ['Weekly - 5 minutes each week', 'Every 90 days - 20 minutes per session', 'Annually - one full day per year', 'Only when you notice a problem'], correct: 1 },
      { q: 'What is the long-term financial impact of optimizing your banking system vs. using whatever is most convenient?', options: ['The difference is minimal - a few hundred dollars total', 'It matters only if you earn over $100,000 per year', 'Tens of thousands in eliminated fees and additional interest earned over a 40-year period', 'The impact is primarily psychological, not financial'], correct: 2 },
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

export default function BankingBasicsSequentialPage() {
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
            <p style={{ color: '#6b7280', fontSize: 14, marginBottom: 8 }}>Banking Basics → {lesson.title}</p>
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
