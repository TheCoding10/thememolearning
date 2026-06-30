import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import DashTopbar from '../components/layout/DashTopbar.jsx';
import { useAppContext } from '../context/AppContext.jsx';
import { ACTIONS } from '../context/appReducer.js';

const STORAGE_KEY = 'creditCardsState';
const PAGE_KEY = 'pf-credit-cards';
const MAX_HEARTS = 5;
const COIN_PER_CORRECT = 5;
const SKIP_COIN_PER_LESSON = 30;
const MASTERY_PASS_PCT = 0.6;

const LESSONS = [
  {
    id: 1, title: 'How Credit Cards Actually Work', icon: '💳',
    content: [
      'Credit cards are the most powerful financial tool available to the average consumer - and the most dangerous if misunderstood 💳\n\nUsed correctly, they provide interest-free short-term financing, valuable rewards, fraud protection far superior to debit cards, and credit score building.\n\nUsed incorrectly, they trap millions in high-interest debt that can take years or decades to escape.\n\nThe difference between these two outcomes is not income - it is knowledge.',
      `The credit card mechanics - exactly how they work 🔄\n\nYou make a purchase. The card issuer pays the merchant immediately.\n\nYou receive a monthly statement summarizing all purchases during the billing cycle.\n\nYou have until the payment due date (typically 21–25 days after the statement closes) to pay.\n\nIf you pay the full statement balance by the due date: zero interest charged. You have essentially received a free short-term loan.\n\nIf you carry any balance: interest is charged on the average daily balance at the card\'s APR. The grace period disappears - interest begins accruing immediately on new purchases too.`,
      `The interest calculation - why carrying a balance is so costly 📊\n\nMost credit cards charge 20–29% APR. This is the Annual Percentage Rate.\n\nAt 24% APR: daily rate = 0.0658%. On a $5,000 balance, that\'s $3.29 per day - $98.70 per month - in interest.\n\nMinimum payments are designed to maximize interest paid: paying only the minimum on a $5,000 balance at 24% APR takes approximately 17 years to pay off and costs $7,300+ in interest.\n\nThe same $5,000 paid at $300/month is eliminated in 20 months with $983 in interest.\n\nThe minimum payment trap is one of the most expensive financial decisions millions of people make every month.`,
      'The billing cycle - key dates every cardholder must know 📅\n\nStatement closing date: the day your billing cycle ends. All charges made through this date appear on the current statement.\n\nPayment due date: typically 21–25 days after the statement closing date. Pay at least the minimum by this date to avoid a late fee. Pay the full statement balance to avoid all interest.\n\nGrace period: the period between the statement closing date and the payment due date. During this period, you can pay your balance without incurring interest.\n\nThe grace period ONLY applies if you paid your previous statement balance in full. If you carried a balance, the grace period is lost and interest accrues immediately on all new purchases.',
      'Credit utilization - the invisible credit score lever 📈\n\nCredit utilization is the ratio of your current credit card balances to your total credit limits.\n\nFormula: (Total balances ÷ Total credit limits) × 100 = utilization percentage.\n\nImpact on credit score: utilization accounts for 30% of your FICO score - the second most important factor.\n\nGuidelines: below 30% is acceptable. Below 10% is excellent. Below 1% is optimal.\n\nCritical nuance: utilization is calculated on the date your balance is REPORTED to credit bureaus - typically the statement closing date, not the payment due date.\n\nImplication: to optimize credit scores, pay your balance before the statement closes - not just before the due date.',
      `Debit vs. credit - why credit cards win for most purchases 🔍\n\nFraud protection: federal law (Fair Credit Billing Act) limits your credit card liability for unauthorized charges to $0 in most cases. Debit card fraud can drain your checking account - recovery takes time.\n\nDisputability: credit card purchases can be disputed (chargebacks) if a merchant fails to deliver. Debit card disputes are harder and slower.\n\nNo risk to checking account: credit card fraud doesn\'t touch your bank account. Debit card fraud does - potentially bouncing bills and triggering overdraft fees.\n\nRewards: credit cards earn cash back, points, or miles. Debit cards generally do not.\n\nThe key: credit cards are superior to debit cards for every purchase - but ONLY if you pay in full every month.`,
    ],
    quiz: [
      { q: 'When does interest begin accruing if you carry a balance on your credit card?', options: ['Only after 60 days of carrying a balance', 'Immediately on new purchases, and the grace period disappears on all purchases', 'Only on purchases made after the statement closing date', 'Only on cash advances, not regular purchases'], correct: 1 },
      { q: 'How long does it take to pay off a $5,000 balance at 24% APR making only minimum payments?', options: ['About 2 years', 'About 5 years', 'About 17 years', 'About 25 years'], correct: 2 },
      { q: 'What is credit utilization and what percentage of your FICO score does it represent?', options: ['How often you use your credit card - 15% of FICO score', 'The ratio of your balances to your total credit limits - 30% of FICO score', 'How much credit you have applied for - 10% of FICO score', 'Your total debt load across all accounts - 35% of FICO score'], correct: 1 },
      { q: 'To optimize credit utilization reporting, when should you pay your credit card balance?', options: ['Anytime before the payment due date', 'On the exact due date for maximum grace period benefit', 'Before the statement closing date so a low balance is reported to bureaus', 'On the first of every month regardless of billing cycle'], correct: 2 },
      { q: 'What federal law limits your credit card liability for unauthorized charges?', options: ['The Truth in Lending Act - limits liability to $500', 'The Fair Credit Billing Act - limits liability to $0 in most cases', 'Regulation E - limits liability to $50', 'The CARD Act - limits liability to $250'], correct: 1 },
    ],
  },
  {
    id: 2, title: 'Credit Card Types - Choosing the Right Card', icon: '🃏',
    content: [
      'There are hundreds of credit cards on the market - but they fall into clear categories with distinct purposes 🃏\n\nChoosing the wrong card for your situation means leaving significant value on the table.\n\nChoosing the right card for your spending patterns can be worth $500–1,500+ per year in rewards and benefits.\n\nThis lesson maps every major card type and tells you exactly which one fits your current situation.',
      'Category 1: Secured credit cards - the credit-building foundation 🌱\n\nDesigned for: people with no credit history or damaged credit who cannot qualify for unsecured cards.\n\nHow they work: you deposit cash as collateral (typically $200–500). Your credit limit equals your deposit. The issuer reports your payment behavior to all three credit bureaus.\n\nBest secured cards: Discover it Secured (earns cash back + automatically reviews for upgrade after 7 months), Capital One Platinum Secured (lower deposit requirements), OpenSky Secured (no credit check required).\n\nGraduation: after 12–18 months of on-time payments and responsible use, most issuers automatically upgrade you to an unsecured card and return your deposit.\n\nCritical rule: use it for one small recurring charge (streaming subscription), pay in full automatically every month, and keep utilization below 10%.',
      'Category 2: No-annual-fee cash back cards - the everyday workhorse 💵\n\nDesigned for: people who want simple rewards without complexity or annual fees.\n\nFlat-rate cash back (e.g., Citi Double Cash - 2% on everything, Fidelity Rewards - 2%, Wells Fargo Active Cash - 2%): best for simplicity. No category tracking required.\n\nBonus category cash back (e.g., Chase Freedom Flex - 5% on rotating categories, 3% on dining/drugstores; Discover it - 5% on rotating categories): higher potential rewards but require activation and category awareness.\n\nIdeal for: first-time rewards card users, people who prefer simplicity, and as a secondary card to maximize non-bonus-category spending.\n\nKey advantage: no annual fee means the card is worth keeping long-term even if spending decreases - maintains credit history length.',
      `Category 3: Travel rewards cards - maximizing points and miles 🌍\n\nDesigned for: frequent travelers who can leverage airline and hotel benefits.\n\nGeneral travel cards (e.g., Chase Sapphire Preferred - $95/year, Chase Sapphire Reserve - $550/year, Capital One Venture - $95/year): earn flexible points transferable to multiple airlines and hotels. Best for travelers who want flexibility.\n\nCo-branded airline cards: earn miles in one specific airline\'s program. Best for travelers loyal to one airline.\n\nCo-branded hotel cards: earn points in one hotel program. Best for brand-loyal hotel stays.\n\nAnnual fee justification: travel cards with annual fees typically provide credits (travel, dining, lounge access) that exceed the fee for the right user. Calculate: credits you\'ll actually use + rewards value earned > annual fee.`,
      'Category 4: Balance transfer cards - the debt elimination tool ⚖️\n\nDesigned for: people carrying high-interest credit card debt who want to eliminate it efficiently.\n\nHow they work: transfer existing high-interest balances to a new card with a 0% introductory APR period (typically 15–21 months). Pay no interest on the transferred balance during the intro period.\n\nBalance transfer fee: typically 3–5% of the transferred amount. On $8,000 transferred: $240–400 fee.\n\nBut: 0% for 18 months vs. 24% APR on $8,000 saves approximately $3,456 in interest minus the $320 fee = net savings of $3,136.\n\nTop cards: Wells Fargo Reflect (21 months 0% APR), Citi Diamond Preferred (21 months), Chase Freedom Flex (15 months).\n\nCritical rule: pay off the full balance before the intro period ends. When 0% expires, the remaining balance is subject to the regular APR - often 25%+.',
      'Category 5: Premium cards with extensive benefits - when high fees pay off 👑\n\nDesigned for: high spenders who fully utilize premium card benefits.\n\nAmerican Express Platinum ($695/year): $200 airline fee credit, $200 Uber Cash, $240 digital entertainment credit, $189 CLEAR Plus credit, lounge access (Centurion + Priority Pass), hotel status, and more. Total potential credit value: $1,500+.\n\nChase Sapphire Reserve ($550/year): $300 travel credit, Priority Pass lounge access, 3x on travel and dining, 1.5x point redemption value through Chase portal.\n\nThe math: a premium card is worth it ONLY if you will actually use the credits and benefits. If you travel frequently, value lounge access, and use all available credits, the net cost after credits can actually be negative.\n\nIf you will not use the benefits regularly - the $95/year Sapphire Preferred does 80% of the job for 17% of the cost.',
    ],
    quiz: [
      { q: 'What is the primary purpose of a secured credit card?', options: ['To earn the highest possible cash back rewards', 'To build or rebuild credit history when you cannot qualify for unsecured cards', 'To avoid paying interest on large purchases', 'To access premium travel benefits without an annual fee'], correct: 1 },
      { q: 'What is the net savings of a balance transfer from 24% APR to 0% for 18 months on an $8,000 balance, assuming a 4% transfer fee?', options: ['About $500', 'About $1,200', 'About $3,136', 'About $4,000'], correct: 2 },
      { q: 'For a simplicity-focused rewards earner who wants no category tracking, which card type is best?', options: ['A rotating 5% category cash back card', 'A co-branded airline card', 'A flat-rate 2% cash back card on all purchases', 'A premium card with extensive travel benefits'], correct: 2 },
      { q: 'What critical consumer protection do most business credit cards LACK compared to personal cards?', options: ['FDIC insurance on the credit limit', 'CARD Act protections - most business cards are exempt from these consumer protections', 'The ability to dispute charges', 'Interest rate caps'], correct: 1 },
      { q: 'When does a premium card with a $550 annual fee become worth keeping?', options: ['Only if you earn over $150,000 per year', 'When you consistently use all available credits and benefits so the net cost after credits is lower than a cheaper alternative', 'Automatically - premium cards always provide more value than budget cards', 'Only if you travel internationally more than 10 times per year'], correct: 1 },
    ],
  },
  {
    id: 3, title: 'Rewards Programs - Maximizing Every Dollar Spent', icon: '🎁',
    content: [
      `Credit card rewards programs are worth billions of dollars annually to savvy consumers 🎁\n\nThe average American household spends $60,000–70,000 per year. At even 2% cash back, that\'s $1,200–1,400 per year in rewards.\n\nAt a well-optimized rewards setup targeting 3–5% on major categories, $2,000–3,500+ per year is achievable without any lifestyle change - just strategic card use.\n\nThis lesson teaches you how rewards programs actually work and how to extract maximum value.`,
      `The three reward currencies - understanding what you\'re earning 🏦\n\nCash back: the simplest. A percentage of spending returned as statement credit, direct deposit, or check. $1 spent at 2% = $0.02 back. Always worth 1 cent per point - no complexity, no optimization required.\n\nPoints: proprietary currency (Chase Ultimate Rewards, American Express Membership Rewards, Capital One Miles). Value varies dramatically by redemption method. Chase points can be worth 1–2.2 cents each depending on transfer partner and redemption.\n\nMiles: airline currency (Delta SkyMiles, United MileagePlus, American AAdvantage). Value varies by route, cabin, and availability. Economy redemptions: 1–1.5 cents/mile. Business class redemptions: 3–8 cents/mile or more.\n\nFor beginners: cash back. For intermediate users: flexible points. For advanced users who travel: airline and hotel points with transfer partners.`,
      `The bonus category system - where real optimization begins 📊\n\nMost rewards cards offer elevated earn rates in specific categories:\n\nDining: 3–4x points (Chase Sapphire Preferred: 3x, Capital One Savor: 4%)\n\nGroceries: 3–6x points (Amex Gold: 4x up to $25k/year, Blue Cash Preferred: 6% up to $6k/year)\n\nGas/transit: 2–3x points\n\nTravel: 2–5x points\n\nSubscriptions/streaming: 2–3x points\n\nOptimization strategy: carry one card that maximizes each of your top 3 spending categories. A \'catch-all\' 2% card for everything else. This 3–4 card setup can nearly triple your effective rewards rate.`,
      'Sign-up bonuses - the most valuable rewards opportunity 🚀\n\nSign-up bonuses (SUBs) are the single highest-value rewards opportunity in credit cards.\n\nTypical SUBs: spend $3,000–$5,000 in the first 3 months → earn 60,000–100,000 points.\n\nValue: 60,000 Chase Ultimate Rewards points = $600 cash back OR $750 through Chase Travel portal OR potentially $1,200–1,800 transferred to airline partners for business class flights.\n\nThe math: a $95 annual fee card with a 60,000-point SUB worth $600–750 provides a net first-year benefit of $505–655 from the bonus alone - before any ongoing spending rewards.\n\nCritical rule: only pursue a SUB if you can meet the minimum spend requirement with organic spending you would have made anyway. Never manufacture spend or take on debt to earn rewards.',
      'Point transfer partners - unlocking premium value 🌍\n\nThe highest rewards card values come from transferring flexible points to airline and hotel partners.\n\nChase Ultimate Rewards transfers 1:1 to: United Airlines, Southwest, British Airways, Air France/KLM, Hyatt, Marriott, and others.\n\nAmex Membership Rewards transfers 1:1 to: Delta, Air France/KLM, British Airways, Singapore Airlines, Hilton, Marriott, and others.\n\nCapital One Miles transfers 1:1 to: Air Canada, Turkish Airlines, Avianca, Wyndham, and others.\n\nThe premium value example: 60,000 Amex points transferred to Air France/KLM can book a round-trip business class flight to Europe worth $4,000–6,000 at retail - a value of 6–10 cents per point vs. the 1 cent/point cash back value.',
      `Redemption mistakes - where value gets destroyed 📉\n\nThe wrong redemption can slash the value of your points by 50–80%:\n\nGift card redemptions: typically 0.8–1.0 cents per point - below cash back value.\n\nMerchandise redemptions: often 0.5–0.8 cents per point - terrible value.\n\n\'Pay with points\' at checkout (Amazon, PayPal): typically 0.6–0.8 cents per point - far below optimal.\n\nBest redemptions: travel through the card\'s portal (1.25–1.5 cents/point), transfer to airline partners for premium cabin flights (3–8+ cents/point).\n\nRule: always calculate the cents-per-point value of any redemption before redeeming. Never redeem for less than 1 cent per point for cash-equivalent cards.`,
    ],
    quiz: [
      { q: 'For a beginner rewards earner, which currency type is recommended and why?', options: ['Airline miles - they have the highest potential value', 'Cash back - simplest, always worth exactly 1 cent per point, no optimization required', 'Flexible points - most versatile for any spending pattern', 'Hotel points - most consistent value across redemptions'], correct: 1 },
      { q: 'What is the potential value of 60,000 Chase Ultimate Rewards points transferred to a partner airline for business class?', options: ['$600 (1 cent per point)', '$750 through the Chase Travel portal', '$1,200–1,800 or more in business class flight value', '$300 as a statement credit'], correct: 2 },
      { q: 'Which redemption method should you AVOID for travel card points?', options: ['Transferring to airline partners for premium cabin flights', 'Redeeming through the card\'s travel portal', 'Paying with points at checkout on Amazon - typically 0.6–0.8 cents per point', 'Booking travel directly through the card issuer\'s portal'], correct: 2 },
      { q: 'What is the critical rule for pursuing sign-up bonuses?', options: ['Apply for as many cards as possible to maximize total bonuses', 'Only pursue SUBs if you can meet the minimum spend with organic spending - never manufacture spend or take on debt', 'Always apply during the holiday season for the highest bonuses', 'Minimum spend requirements can be met with balance transfers'], correct: 1 },
      { q: 'What is the minimum cents-per-point value rule before redeeming rewards?', options: ['Never redeem for less than 0.5 cents per point', 'Never redeem for less than 1 cent per point for cash-equivalent cards', 'Always redeem at exactly 2 cents per point', 'Redemption value does not matter - all redemptions are equivalent'], correct: 1 },
    ],
  },
  {
    id: 4, title: 'Credit Card Fees - Every Fee Explained and Eliminated', icon: '🚫',
    content: [
      'Credit card fees silently transfer billions of dollars from consumers to issuers every year 🚫\n\nThe informed cardholder knows what every fee is, when it triggers, what it costs, and whether it can be eliminated, avoided, or negotiated away.\n\nSome fees are worth paying (annual fees that are offset by benefits). Most are avoidable with knowledge and discipline.',
      `Annual fees - when they\'re worth it and when they\'re not 💰\n\nAnnual fees range from $0 to $695+. They are worth paying ONLY when the benefits received exceed the fee cost.\n\nCalculation framework: list every benefit you will actually use → assign a dollar value → subtract the annual fee → if positive, the card pays.\n\nExample: Chase Sapphire Reserve ($550 annual fee): $300 travel credit + Priority Pass lounge value ($200+ for frequent travelers) + 1.5x portal redemption value = $650+ in value → net positive.\n\nExample: same card for someone who doesn\'t travel: $300 travel credit only → net cost of $250/year → switch to the $95 Preferred.\n\nAnnual fee cards also often provide a \'product change\' option - downgrade to a no-fee version rather than canceling, preserving credit history.`,
      `Interest charges - the most expensive fee and entirely avoidable 📊\n\nInterest is the largest \'fee\' most credit card holders pay.\n\nAvoidance is absolute and simple: pay the full statement balance by the due date, every single month, without exception.\n\nIf you cannot pay in full: pay as much as possible above the minimum. Every extra dollar reduces the balance on which interest is calculated.\n\nIf you are already carrying a balance: prioritize paying it off above all other financial goals except employer 401(k) match. A 24% credit card balance is a guaranteed 24% return on every dollar you put toward it.\n\nInterest is the price of financial ignorance or financial hardship. Knowledge eliminates it for the informed. Aggressive payoff eliminates it for everyone.`,
      'Late payment fees - and the cascading consequences 🌀\n\nLate fee: $25–41 per late payment under CFPB regulations.\n\nPenalty APR: missing a payment triggers a penalty interest rate of up to 29.99% on future purchases at most issuers. This can apply permanently to the account.\n\nCredit score damage: a payment 30+ days late is reported to credit bureaus and can drop your score by 50–100 points. This damage persists for 7 years.\n\nLoss of 0% APR promotions: one late payment typically voids any promotional interest rate and may trigger the full penalty APR retroactively on the promotional balance.\n\nElimination strategy: set up automatic minimum payment immediately upon opening any card. This ensures you never trigger late fees or penalty APR while you decide how much extra to pay manually.',
      `Foreign transaction fees - an avoidable tax on international spending 🌍\n\nForeign transaction fees: 1–3% added to every purchase made in a foreign currency or processed through a foreign bank.\n\nOn a $5,000 international vacation: $100–150 in avoidable fees.\n\nElimination: dozens of credit cards have no foreign transaction fees, including almost all travel rewards cards (Chase Sapphire, Capital One Venture, most Amex cards).\n\nSolution: if you travel internationally even once per year, ensure at least one card in your wallet has no foreign transaction fee.\n\nAdditional consideration: always pay in local currency when given the choice at an international point of sale. \'Dynamic Currency Conversion\' (paying in USD abroad) always uses an inferior exchange rate - typically 2–7% worse than your card\'s bank rate.`,
      'Cash advance fees - the most predatory credit card feature ⚠️\n\nCash advances are withdrawals of cash using your credit card. They are almost never worth using.\n\nFee structure: cash advance fee of 3–5% of the amount (minimum $5–10) charged immediately.\n\nNo grace period: interest begins accruing from the moment of withdrawal - no 21–25 day grace period.\n\nHigher APR: cash advance APR is typically 25–29.99% - higher than the purchase APR.\n\nPayment allocation: payments are applied to the lowest-rate balance first, meaning your cash advance balance accumulates interest at the highest rate until ALL other balances are paid.\n\nAlternatives: almost any other source of cash is cheaper - personal loan, asking family/friends, payday advance apps. The only scenario where a cash advance is rational: a genuine life-safety emergency with no other option.',
    ],
    quiz: [
      { q: 'What is the framework for determining if a credit card annual fee is worth paying?', options: ['Annual fee cards are always worth it because of the superior rewards', 'Calculate all benefits you will ACTUALLY use, assign dollar values, subtract the fee - if positive, the card pays', 'Any annual fee over $95 is never worth paying', 'Annual fees are tax deductible, making them always cost-effective'], correct: 1 },
      { q: 'What is the single most effective strategy to always avoid interest charges?', options: ['Pay the minimum payment every month on time', 'Keep utilization below 30% at all times', 'Pay the full statement balance by the due date every month without exception', 'Never carry a balance over $1,000'], correct: 2 },
      { q: 'Why should you set up automatic minimum payments immediately upon opening a credit card?', options: ['To maximize rewards earned on the payment', 'To ensure you never trigger late fees or penalty APR while deciding how much extra to pay manually', 'Automatic payments earn a 0.25% interest rate reduction', 'It is required by federal law for all credit cards'], correct: 1 },
      { q: 'What is \'Dynamic Currency Conversion\' and why should you always avoid it?', options: ['A fee for converting frequent flyer miles to cash', 'Paying in USD when abroad - always uses an inferior exchange rate 2–7% worse than your card\'s bank rate', 'A service that automatically converts purchases to your rewards currency', 'An ATM fee charged for international withdrawals'], correct: 1 },
      { q: 'Why are cash advances considered the most predatory credit card feature?', options: ['They reduce your credit score permanently', 'They combine an immediate 3–5% fee, no grace period, the highest APR, and unfavorable payment allocation', 'They are illegal in most states', 'They require approval from the credit bureau'], correct: 1 },
    ],
  },
  {
    id: 5, title: 'Credit Card Debt - The Psychology, the Math, and the Escape', icon: '⛓️',
    content: [
      `Credit card debt is the most financially damaging form of consumer debt ⛓️\n\nOver 45% of American credit card holders carry a balance month to month.\n\nThe average credit card balance among those who carry debt is approximately $6,200.\n\nAt 24% APR, that\'s $1,488 per year in interest - paid for the privilege of spending money already spent.\n\nThis lesson gives you the psychology, the math, and the complete escape plan.`,
      `Why credit card debt happens - the psychology 🧠\n\nPresent bias: the human brain overvalues immediate purchases and undervalues future costs. Swiping a card today doesn\'t feel like owing tomorrow.\n\nAbstraction: digital payments feel less \'real\' than cash. Research shows people spend 12–18% more when paying by card vs. cash.\n\nMinimum payment anchoring: the minimum payment shown on your statement anchors your perception of what\'s \'enough\' - even though minimum payments are designed to maximize the time you carry debt.\n\nConsumption smoothing: people use credit cards to maintain their desired lifestyle when income doesn\'t support it - creating debt as a lifestyle subsidy.`,
      `The debt avalanche method - mathematically optimal 📊\n\nList all credit card debts with their balances, APRs, and minimum payments.\n\nOrder from highest APR to lowest APR.\n\nPay minimums on all cards. Direct every extra dollar to the highest-APR card.\n\nWhen the highest-APR card is paid off: roll its entire payment to the next highest-APR card. Continue until all debt is eliminated.\n\nWhy it\'s optimal: you eliminate the most expensive debt first. Over the payoff period, you pay less total interest than any other method.\n\nExample: Card A: $4,000 at 28% APR. Card B: $2,000 at 19% APR. Card C: $3,000 at 15% APR. Avalanche targets Card A first → saves the most interest over the payoff period.`,
      `The debt snowball method - psychologically powerful 🏔️\n\nList all debts ordered from smallest balance to largest balance, regardless of APR.\n\nPay minimums on all. Direct every extra dollar to the smallest balance.\n\nWhen the smallest balance is paid off: roll its payment to the next smallest. Build momentum.\n\nWhy it works: paying off complete accounts creates psychological wins. Research shows debt snowball users complete their debt payoff journey at higher rates than avalanche users - despite paying slightly more in total interest.\n\nThe right method for you: if you are mathematically motivated and disciplined, use the avalanche. If you need psychological momentum and have struggled to maintain debt payoff in the past, use the snowball.\n\nThe best method is the one you\'ll actually complete.`,
      `Balance transfers - the debt elimination accelerator ⚡\n\nA balance transfer moves your high-interest debt to a 0% APR promotional card, giving you 15–21 months to pay off the principal without interest compounding against you.\n\nMath example: $6,000 balance at 24% APR. Without intervention: paying $200/month takes 42 months and costs $2,350 in interest. Transfer to 0% for 18 months with 3% fee ($180): pay $333/month for 18 months, pay off in full, total additional cost: $180. Savings: $2,170.\n\nRequirements: typically need a credit score of 670+ to qualify. Cannot transfer balances between cards from the same issuer.\n\nCritical rules: do not use the new card for new purchases. Set up automatic payments. Pay off every dollar before the 0% period ends - the remaining balance immediately reverts to the card\'s full APR.`,
      'The debt-free milestone and preventing recurrence 🏆\n\nPaying off credit card debt is a genuine financial achievement that deserves meaningful recognition.\n\nBut the critical question after payoff: what systemic change prevents recurrence?\n\nRoot cause analysis: was the debt caused by a one-time emergency (emergency fund needed), lifestyle overspending (budget needed), income shortfall (income growth needed), or a specific life event (sinking fund needed)?\n\nThe systems fix:\n\nBuild a fully funded emergency fund immediately - so future unexpected expenses never go on a credit card.\n\nTrack spending - so you know in real time whether your spending exceeds your income.\n\nAutomate savings - so the money for future goals is saved before it can be spent.\n\nSet a personal credit card rule: if you cannot pay the full balance this month, do not make the purchase. No exceptions.',
    ],
    quiz: [
      { q: 'What psychological phenomenon makes minimum payments feel like \'enough\' even when they maximize interest paid?', options: ['The Diderot Effect', 'Minimum payment anchoring - the displayed minimum amount anchors perception of adequate payment', 'Present bias toward future debt', 'The denomination effect'], correct: 1 },
      { q: 'What is the key difference between the debt avalanche and debt snowball methods?', options: ['Avalanche targets lowest balance first; snowball targets highest balance first', 'Avalanche targets highest APR first (mathematically optimal); snowball targets smallest balance first (psychologically motivating)', 'Avalanche requires a financial advisor; snowball can be self-managed', 'Avalanche applies only to student loans; snowball applies to credit cards'], correct: 1 },
      { q: 'In the balance transfer example, what is the approximate interest savings of transferring $6,000 from 24% APR to 0% for 18 months with a 3% fee?', options: ['About $500', 'About $1,000', 'About $2,170', 'About $3,500'], correct: 2 },
      { q: 'What is a credit card hardship program and how do you access it?', options: ['A government program automatically applied when you miss 3 payments', 'An issuer program with reduced rates and fees for struggling customers - accessed by calling BEFORE missing payments', 'A credit bureau program that freezes interest during financial difficulty', 'A fee reduction offered automatically to long-term customers'], correct: 1 },
      { q: 'What systemic change MOST effectively prevents credit card debt recurrence after payoff?', options: ['Closing all credit card accounts immediately after payoff', 'Switching entirely to cash for all purchases', 'Building an emergency fund, tracking spending, automating savings, and applying a strict pay-in-full rule', 'Reducing credit limits to minimize potential debt'], correct: 2 },
    ],
  },
  {
    id: 6, title: 'Credit Card Protections and Consumer Rights', icon: '🛡️',
    content: [
      `Credit cards come with a suite of federal protections that most cardholders never use - or don\'t know exist 🛡️\n\nThese protections are some of the most valuable consumer rights in American financial law.\n\nKnowing them - and how to invoke them - can save you from fraudulent charges, merchant disputes, defective purchases, and issuer misbehavior.`,
      `The CARD Act of 2009 - the most important credit card consumer protection law 📋\n\nThe Credit Card Accountability, Responsibility, and Disclosure Act (CARD Act) fundamentally changed credit card regulations:\n\nRate increase restrictions: issuers cannot raise your interest rate on existing balances. Any rate increase applies only to new purchases after 45 days\' notice.\n\nPayment allocation: payments above the minimum must be applied to the highest-APR balance first.\n\nOver-limit fee opt-in required: issuers must get your explicit permission before allowing over-limit transactions.\n\nMinimum payment disclosure required: statements must show how long it takes and how much it costs to pay off the balance making only minimum payments.\n\nAge restrictions: applicants under 21 must have a co-signer or demonstrate independent income.`,
      'The Fair Credit Billing Act (FCBA) - your dispute rights 🔍\n\nThe FCBA gives you the right to dispute billing errors on your credit card statement.\n\nCoverable disputes include: unauthorized charges (fraud), charges for goods/services not received or significantly different from what was described, arithmetic errors, charges for the wrong amount.\n\nDispute process: write to the issuer (or use the app/online dispute tool) within 60 days of the statement that first shows the error. The issuer must acknowledge your dispute within 30 days and resolve it within 90 days.\n\nDuring the investigation: you do not have to pay the disputed amount or the interest on it. The issuer cannot report the disputed amount as delinquent.\n\nChargeback power: for goods and services disputes, you can dispute a charge if you made a good-faith effort to resolve with the merchant.',
      'Fraud protection - the most used and most valuable protection ⚡\n\nFederal law (FCBA) limits your liability for unauthorized credit card charges to $50 - and most major issuers offer $0 liability as a policy.\n\nCompare to debit cards: unauthorized debit card charges have $0 liability only if reported within 2 business days. After 2 days: up to $500 liability. After 60 days: potentially unlimited liability.\n\nCredit card fraud response protocol:\n1. Notice an unauthorized charge → report immediately through the app or by calling.\n2. Issuer provisionally credits your account during investigation (typically within 1–5 business days).\n3. New card number issued immediately.\n4. Issuer investigates - typically 30–90 days.\n\nPrevention: enable real-time transaction alerts. Use virtual card numbers for online purchases. Regularly review statements.',
      `Purchase protections - the benefits most people forget to use 🛍️\n\nExtended warranty: automatically extends the manufacturer\'s warranty on eligible purchases by 1–2 years. Simply paying for an item with the right card adds years of coverage.\n\nPurchase protection: covers eligible new purchases against damage or theft for 90–120 days from the purchase date.\n\nReturn protection: if a merchant won\'t accept a return within their policy window, some cards will credit you the purchase price (typically up to $250–500 per item).\n\nPrice protection: some cards will refund the difference if the price of an item you purchased drops within 60–90 days.\n\nClaiming these benefits: contact the card\'s benefits administrator (number on back of card or in benefits guide) - not the merchant.`,
      `Travel protections - the hidden value of travel cards ✈️\n\nTrip cancellation/interruption insurance: if your trip is cancelled or interrupted for covered reasons (illness, weather, family emergency), reimburses non-refundable travel expenses up to $5,000–10,000 per person.\n\nTravel delay insurance: if your flight is delayed 6+ hours, covers meals, hotel, and incidentals up to $500–1,000 per day.\n\nBaggage delay insurance: if your luggage is delayed 4–12+ hours, covers purchase of essentials (clothing, toiletries) up to $100–500.\n\nRental car CDW: decline the rental company\'s CDW (typically $15–35/day) and pay with your credit card - most travel cards provide primary or secondary rental car coverage.\n\nActivation requirement: you must pay for the travel purchase with the card that provides the benefit for coverage to apply.`,
    ],
    quiz: [
      { q: 'Under the CARD Act, how must payments above the minimum be allocated?', options: ['To the lowest APR balance first', 'To the most recent purchases first', 'To the highest APR balance first', 'Equally across all balances'], correct: 2 },
      { q: 'Under the FCBA, within how many days of the statement must you dispute a billing error?', options: ['30 days', '60 days', '90 days', '120 days'], correct: 1 },
      { q: 'What is your federal liability limit for unauthorized credit card charges?', options: ['$0 - federal law provides full protection', '$50 - though most issuers offer $0 as a policy', '$500 - if reported within 60 days', '$250 - the standard FCBA limit'], correct: 1 },
      { q: 'What must you do to activate rental car CDW coverage through your credit card?', options: ['Call the credit card company 48 hours before pickup', 'Pay for the rental car with the card providing the benefit and decline the rental company\'s CDW', 'File a pre-authorization request with the card issuer', 'Maintain comprehensive auto insurance on a personal vehicle'], correct: 1 },
      { q: 'Who should you contact to file a credit card purchase protection or extended warranty claim?', options: ['The merchant or retailer where you made the purchase', 'The manufacturer of the product', 'The card\'s benefits administrator - not the merchant', 'The Better Business Bureau'], correct: 2 },
    ],
  },
  {
    id: 7, title: 'Credit Card Strategy for Building and Protecting Your Credit Score', icon: '📈',
    content: [
      'Credit cards, managed correctly, are the most powerful credit-building tool available to consumers 📈\n\nEvery month of on-time full payment builds credit history. Every responsibly maintained account strengthens your score.\n\nBut credit cards managed incorrectly - late payments, high utilization, too many applications - are the fastest way to damage a credit score.\n\nThis lesson shows you exactly how to use credit cards to build the strongest possible credit profile.',
      'The FICO score components and how credit cards affect each 🔢\n\nPayment history (35%): pay every credit card on time, every month. Even one 30-day late payment can drop your score 50–100 points and stays on your report for 7 years. Set up autopay for the minimum immediately on every card.\n\nCredit utilization (30%): keep total utilization below 30%, ideally below 10%. Pay balances before statement closing dates to report low utilization. Request credit limit increases without hard inquiries to lower utilization mathematically.\n\nLength of credit history (15%): the average age of all your accounts matters. Never close your oldest credit card.\n\nNew credit (10%): each new card application typically triggers a hard inquiry - a temporary 2–5 point drop.',
      'Building credit from zero - the optimal credit card strategy 🌱\n\nMonth 1–3: open a secured credit card (Discover it Secured or Capital One Platinum Secured). Use it for one recurring charge (streaming subscription). Set up autopay for the full balance. Target utilization: under 10%.\n\nMonth 6–12: if credit score has reached 620+, apply for a starter unsecured card. Continue the same pattern - one small charge, full autopay, low utilization.\n\nMonth 18–24: with 18+ months of perfect payment history and a score of 670+, apply for a mid-tier rewards card. Begin building a simple rewards strategy.\n\nYear 3+: score likely in the 720–750+ range. Now eligible for the best rewards cards and premium products. The foundation built in years 1–2 pays dividends for decades.',
      'Credit limit increases - a powerful credit score tool 📊\n\nHigher credit limits lower your utilization ratio mathematically - even if your spending stays identical.\n\n$2,000 balance on a $4,000 limit = 50% utilization (damages score).\n$2,000 balance on a $10,000 limit = 20% utilization (acceptable).\n$2,000 balance on a $20,000 limit = 10% utilization (excellent).\n\nHow to request: call your issuer or use the app. Many issuers now auto-approve without a hard inquiry for accounts with good history.\n\nBest timing: request after 6–12 months of on-time payments, after a significant income increase, or annually.\n\nSoft vs. hard inquiry: always ask whether the limit increase request will trigger a hard inquiry.',
      `The credit card application strategy - timing matters enormously 🎯\n\nHard inquiries from applications temporarily lower your score by 2–5 points each and remain on your report for 2 years.\n\nSpacing applications: wait at least 3–6 months between new credit card applications. 12 months is better for major loan applications.\n\nChase\'s 5/24 rule: Chase will not approve most of its cards if you have opened 5 or more new credit accounts in the past 24 months (from any issuer). Apply for Chase cards FIRST in your rewards strategy before opening cards from other issuers.\n\nAmex 1/5 rule: American Express typically limits one approved card per 5-day period.\n\nPre-qualification tools: most issuers offer soft-inquiry pre-qualification checks that show your approval odds without affecting your score.`,
      `When and how to close a credit card - and the loan preparation protocol 🚪\n\nClosing a credit card always has some negative impact on your score - but sometimes it\'s the right decision.\n\nNegative impacts of closing: reduces total available credit (increases utilization). Potentially reduces average account age (hurts length of history factor).\n\nWhen closing makes sense: the card has a high annual fee you are not benefiting from. The card tempts you to overspend.\n\nBefore closing: pay the balance to zero. Redeem all remaining rewards. Call to request a product change to a no-fee version instead - preserves history with no annual cost.\n\nFor mortgage prep: stop all new applications. Pay balances below 10% utilization. Verify no errors on all three credit reports. A 1% lower mortgage rate on a $400,000 loan = $86,000 in lifetime interest savings.`,
    ],
    quiz: [
      { q: 'What is the optimal credit utilization rate to report for maximum credit score benefit?', options: ['Under 30% on each card', 'Under 10% - ideally as close to 1% as possible', 'Exactly 50% to show active use', '0% - never use the card at all'], correct: 1 },
      { q: 'Why should you never close your oldest credit card?', options: ['Closing it triggers a penalty fee from the issuer', 'It eliminates the account from credit mix calculations', 'It reduces average account age and eliminates a long-standing positive history account - both damaging your score', 'Closed accounts remain on your report forever, causing permanent damage'], correct: 2 },
      { q: 'What is Chase\'s 5/24 rule?', options: ['Chase charges a 5% fee after 24 months of account inactivity', 'Chase requires 5 years of credit history and a 724 minimum score', 'Chase will not approve most cards if you have opened 5+ new accounts in the past 24 months from any issuer', 'Chase limits customers to 5 credit cards with a $24,000 maximum total limit'], correct: 2 },
      { q: 'How does a credit limit increase help your credit score even if your spending stays the same?', options: ['It adds a positive account to your credit mix', 'It reduces your utilization ratio mathematically - same balance across a higher limit equals lower percentage', 'It extends your average account age', 'It removes hard inquiries from your credit report'], correct: 1 },
      { q: 'What should you do in the 6–12 months BEFORE a major mortgage application?', options: ['Apply for multiple credit cards to show lenders you are creditworthy', 'Close unused cards to simplify your credit profile', 'Stop all new applications, pay balances below 10%, dispute errors, and request soft-inquiry limit increases', 'Transfer all balances to one card for simplicity'], correct: 2 },
    ],
  },
  {
    id: 8, title: 'Advanced Credit Card Strategies - Travel Hacking and Optimization', icon: '✈️',
    content: [
      `For those who want to extract maximum value from the credit card system, advanced strategies can yield thousands of dollars in travel and cash back annually ✈️\n\nThis is the world of \'travel hacking\' - using credit card rewards programs with deep knowledge of transfer partners, sweet spots, and issuer rules to produce outsized value.\n\nThis lesson is advanced - it assumes you are already paying cards in full monthly and have solid credit fundamentals in place.`,
      'The transfer partner ecosystem - the key to premium value 🌍\n\nFlexible points currencies (Chase Ultimate Rewards, Amex Membership Rewards, Capital One Miles, Citi ThankYou) are valuable because they transfer to multiple airlines and hotels.\n\nThe highest-value transfers: business and first class international flights.\n\nExample: New York to Tokyo in business class retails for $7,000–12,000. ANA prices this at 55,000–88,000 miles roundtrip - a value of 8–14 cents per point.\n\nExample: Paris in business class via Air France/KLM (transferable from Amex, Chase, Capital One): 50,000–70,000 miles - potential value of $4,000–6,000 vs. retail.\n\nThe research requirement: finding award availability and booking complex itineraries requires time and tools (PointsYeah, AwardHacker, Seats.aero).',
      'The sign-up bonus strategy - systematic churning basics 🔄\n\nSign-up bonus (SUB) churning: systematically applying for cards, earning the sign-up bonus, and then either keeping the card for ongoing value or downgrading/closing after the first year.\n\nThis is legal, widely practiced, and profitable - but requires discipline and organization.\n\nRequirements for successful SUB optimization:\nStrong credit score (740+ to qualify for the best offers).\nAbility to meet minimum spend organically (never manufacture spend).\nRigorous tracking of application dates, minimum spend deadlines, and annual fee due dates.\nUnderstanding issuer rules (Chase 5/24, Amex once-per-lifetime bonuses, Citi 24-month restrictions).\n\nPotential value: $2,000–5,000+ per year in travel value for disciplined practitioners.',
      `Category bonuses and card stacking - the multi-card optimization 📊\n\nAdvanced practitioners build a \'card stack\' designed to earn maximum rewards on every spending category:\n\nGroceries: Amex Gold (4x MR on up to $25,000/year) or Amex Blue Cash Preferred (6% cash back up to $6,000/year)\n\nDining: Amex Gold (4x MR) or Capital One Savor (4% cash back)\n\nGas: Citi Custom Cash (5% on top category) or PenFed Platinum Rewards (5x)\n\nOnline shopping: Chase Freedom Flex (5% on activated rotating categories often including Amazon)\n\nTravel: Chase Sapphire Reserve (3x UR on all travel) or Amex Platinum (5x on flights)\n\nEverything else: Citi Double Cash (2% everywhere) or Fidelity Rewards (2%)\n\nPotential optimization: effective blended rewards rate of 3–5% across all spending vs. 1–2% from a single flat-rate card.`,
      `Hotel and airline loyalty programs - earning without flying 🏨\n\nLoyalty programs allow point accumulation beyond just credit card spending:\n\nHotel points: book directly through the hotel\'s website (not Expedia) to earn points. Credit card hotel bonuses can provide free nights worth $200–500. Status benefits (room upgrades, late checkout, free breakfast) can dramatically improve travel experiences.\n\nAirline miles without flying: credit card spending is the primary source for most loyalty members. Shopping portals earn miles for online purchases. Dining programs earn miles at participating restaurants.\n\nCredit card hotel status: some cards (Hilton Aspire, Marriott Bonvoy Brilliant) provide automatic top-tier hotel status ($500+ in annual value) just for holding the card.\n\nThe key insight: the most valuable hotel nights are luxury properties where points provide 3–5 cents of value per point.`,
      `Tools and resources for the advanced credit card optimizer 🛠️\n\nTracking and strategy:\n\nThe Points Guy (thepointsguy.com): monthly point valuations, card reviews, travel deals.\n\nDoctor of Credit (doctorofcredit.com): best current card offers, bank account bonuses, churning data points.\n\nFlyerTalk forums: detailed discussion of specific airline programs and award availability.\n\nAwardHacker.com: shows which programs offer the lowest award prices for specific routes.\n\nSeats.aero: searches award space across multiple programs simultaneously.\n\nCredit card tracking: a simple spreadsheet tracking each card\'s annual fee date, minimum spend deadline, rewards balance, and current APR. This prevents missed deadlines that convert bonuses into expensive mistakes.\n\nThe mindset: advanced credit card optimization is a hobby with real financial returns - but it requires treating it like a system, not a game.`,
    ],
    quiz: [
      { q: 'What makes flexible points currencies (Chase UR, Amex MR, Capital One) more valuable than fixed cash back?', options: ['They earn at a higher base rate than cash back cards', 'They can be transferred to airline and hotel partners unlocking premium redemption values of 3–14+ cents per point', 'They are protected by FDIC insurance unlike cash rewards', 'They never expire regardless of account activity'], correct: 1 },
      { q: 'What are the critical requirements for successful sign-up bonus churning?', options: ['A credit score under 600, high income, and multiple bank accounts', 'Strong credit (740+), ability to meet spend organically, rigorous tracking, and understanding of issuer rules', 'At least 10 open credit cards and a dedicated spreadsheet', 'Membership in a loyalty program for at least 5 years'], correct: 1 },
      { q: 'Why is manufactured spend (MS) significantly riskier in 2024 than in prior years?', options: ['It is now illegal under federal law', 'Banks have sophisticated monitoring and will shut accounts, claw back rewards, or ban customers for suspected MS', 'Gift card costs have increased, eliminating profit margins', 'Credit bureaus now report MS activity negatively'], correct: 1 },
      { q: 'What is Chase\'s 5/24 rule and why must it be respected in a card application strategy?', options: ['A 5% fee on cash back exceeding $24,000 annually', 'Chase denies most applications if you have opened 5+ new accounts in 24 months - apply for Chase cards FIRST before other issuers', 'Chase requires 5 years of credit history and a 724 score minimum', 'A rule limiting cash advance amounts to 5% of credit limit'], correct: 1 },
      { q: 'What is the primary tool recommended for searching award availability across multiple airline programs simultaneously?', options: ['Google Flights', 'The Points Guy valuation calculator', 'Seats.aero', 'AnnualCreditReport.com'], correct: 2 },
    ],
  },
  {
    id: 9, title: 'Your Complete Credit Card System - Strategy, Safety, and Optimization', icon: '🗺️',
    content: [
      'Everything across 8 lessons now assembles into one complete, actionable credit card system 🗺️\n\nThe goal: credit cards that earn you maximum rewards, cost you zero in fees and interest, build your credit score automatically, protect you fully, and operate largely on autopilot.\n\nThis final lesson shows you exactly how to build and maintain that system - from day one to decade one.',
      'The optimal credit card stack by life stage 🏗️\n\nStage 1 - Building credit (0–2 years of credit history): one secured card (Discover it Secured). One small charge autopaid monthly. Build to 700+ score. No other cards needed yet.\n\nStage 2 - First rewards card (2–4 years, 670+ score): add one no-annual-fee cash back card (Citi Double Cash 2% or Chase Freedom Unlimited). Begin earning rewards on all spending.\n\nStage 3 - Optimizing categories (4–6 years, 720+ score): add a category bonus card for your #1 spending category. Consider your first annual fee card if benefits clearly outweigh cost.\n\nStage 4 - Advanced optimization (6+ years, 740+ score): full card stack targeting 3–5% across all categories. Travel cards with premium benefits. Sign-up bonus strategy if desired.\n\nThe key at every stage: never add complexity before the foundation is solid.',
      'The non-negotiable credit card rules - the operating system ⚙️\n\nRule 1: Pay every card in full every month. Non-negotiable. No exceptions. If you cannot pay in full, do not make the purchase.\n\nRule 2: Set up automatic minimum payment on every card immediately upon opening. This ensures you never trigger a late fee or penalty APR.\n\nRule 3: Set up real-time transaction alerts on every card. You will know about fraud within minutes of it occurring.\n\nRule 4: Never carry a balance for rewards. A 2% rewards rate never compensates for a 24% APR. The math is categorical: interest always costs more than rewards earn.\n\nRule 5: Never apply for a card you cannot afford to pay off. Credit is not additional income - it is a short-term bridge between spending and payment.\n\nRule 6: Review all statements monthly. Every charge. Fraudulent charges and merchant errors are common.',
      'Your 30-day credit card optimization action plan 📋\n\nWeek 1 - Audit your current cards:\nList every card: name, APR, annual fee, rewards rate, credit limit, current balance.\nCalculate total annual fees paid. Calculate total interest paid last year.\nIdentify which cards are earning their keep and which are costing you money.\nCheck if any cards have benefits you are not using.\n\nWeek 2 - Optimize payment systems:\nSet up autopay for the full statement balance on every card. Not the minimum - the full balance.\nSet up real-time transaction alerts on every card.\nConsolidate all statements to review on the same day each month.',
      `The quarterly credit card maintenance ritual ⚙️\n\nEvery 90 days, spend 20 minutes on:\n\nStatement review: scan the past 3 months of statements. Any unfamiliar charges? Any fees charged that shouldn\'t be? Any recurring charges for services you no longer use?\n\nRewards check: how many points/miles do you have accumulated? Are any nearing expiration? Is it time to redeem?\n\nAnnual fee review: any annual fees due in the next 90 days? Do the benefits still justify the fee? Consider downgrading or canceling if not.\n\nCredit score check: use Credit Karma, Experian app, or your card\'s built-in score tool. Any unexpected changes?\n\nAutopay verification: confirm autopay is still set up correctly on every card. Bank account changes can disrupt autopay silently.`,
      'The long-term view - credit cards as a wealth-building infrastructure 🌊\n\nA properly managed credit card portfolio is not a financial risk - it is a financial asset.\n\nOver a lifetime of card use:\n\nRewards accumulated: $1,500–3,000+/year over 40 years of smart card use = $60,000–120,000 in value extracted from spending you would have made anyway.\n\nCredit score built: a 780+ credit score over a lifetime saves approximately $250,000–400,000 in lower interest rates on mortgages, car loans, and insurance premiums vs. someone with poor credit.\n\nThe person who masters credit card fundamentals at 22 and maintains the discipline of paying in full for 40 years will extract extraordinary value from these instruments.\n\nThe person who carries balances for those same 40 years will pay a devastating compound interest tax that redirects hundreds of thousands of dollars from their net worth to bank shareholders.',
    ],
    quiz: [
      { q: 'What is the first card recommended for someone in Stage 1 (building credit from zero)?', options: ['A premium travel card with a $550 annual fee', 'A flat 2% cash back no-annual-fee card', 'One secured credit card with one small charge autopaid monthly', 'A balance transfer card to manage initial expenses'], correct: 2 },
      { q: 'What is Non-Negotiable Rule #1 of the credit card operating system?', options: ['Never have more than 3 credit cards', 'Always carry a small balance to build credit', 'Pay every card in full every month - no exceptions', 'Never spend more than 50% of your credit limit'], correct: 2 },
      { q: 'Why does carrying a balance for rewards never make financial sense?', options: ['Rewards are taxed at a higher rate than interest is deductible', 'A 2% rewards rate never compensates for a 24% APR - interest costs always exceed rewards earned', 'Card issuers cancel rewards programs when balances are carried', 'Rewards are only earned on paid-off balances'], correct: 1 },
      { q: 'What is the approximate lifetime value of rewards earned by a disciplined cardholder earning $1,500–3,000/year over 40 years?', options: ['$15,000–30,000', '$60,000–120,000', '$200,000–400,000', '$500,000+'], correct: 1 },
      { q: 'During the quarterly maintenance ritual, what should you check regarding autopay?', options: ['Verify that autopay is set to the minimum payment only', 'Confirm autopay is still set up correctly on every card - bank account changes can disrupt it silently', 'Disable autopay quarterly to manually review each payment', 'Switch autopay to a different card each quarter'], correct: 1 },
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

export default function CreditCardsSequentialPage() {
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
        <div style={{ position: 'fixed', inset: 0, background: 'linear-gradient(180deg,#7c3aed 0%,#6d28d9 100%)', zIndex: 200, display: 'flex', flexDirection: 'column' }}>
          <div style={{ height: 4, background: 'rgba(255,255,255,.2)' }}><div style={{ height: '100%', background: '#fff', width: `${((slideIdx + 1) / slides.length) * 100}%`, transition: 'width .3s' }} /></div>
          <button onClick={() => setView('overview')} style={{ position: 'absolute', top: 16, right: 20, background: 'rgba(255,255,255,.2)', border: 'none', color: '#fff', borderRadius: '50%', width: 36, height: 36, cursor: 'pointer', fontSize: 20, zIndex: 201 }}>×</button>
          <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '60px 40px', textAlign: 'center' }}>
            {slides[slideIdx].type === 'hook' && <div><div style={{ fontSize: 64, marginBottom: 24 }}>{slides[slideIdx].icon}</div><h1 style={{ color: '#fff', fontSize: 'clamp(1.5rem,4vw,2.5rem)', fontWeight: 700, marginBottom: 16 }}>{slides[slideIdx].title}</h1><p style={{ color: 'rgba(255,255,255,.85)', fontSize: '1.1rem' }}>Let's dive in! 🚀</p></div>}
            {slides[slideIdx].type === 'content' && <div style={{ maxWidth: 600 }}><p style={{ color: '#fff', fontSize: 'clamp(1.1rem,2.5vw,1.4rem)', lineHeight: 1.65, whiteSpace: 'pre-line', fontWeight: 500 }}>{slides[slideIdx].text}</p></div>}
            {slides[slideIdx].type === 'cta' && <div><div style={{ fontSize: 64, marginBottom: 24 }}>🧠</div><p style={{ color: '#fff', fontSize: '1.4rem', fontWeight: 700, marginBottom: 24 }}>Ready to test what you learned?</p><button onClick={startQuiz} style={{ background: '#fff', color: '#7c3aed', border: 'none', borderRadius: 12, padding: '16px 48px', fontSize: '1.1rem', fontWeight: 700, cursor: 'pointer' }}>Take the Quiz →</button></div>}
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0 24px 32px' }}>
            <button onClick={() => setSlideIdx(i => Math.max(0, i - 1))} disabled={slideIdx === 0} style={{ background: 'rgba(255,255,255,.2)', border: 'none', color: '#fff', borderRadius: 8, padding: '10px 20px', cursor: slideIdx === 0 ? 'not-allowed' : 'pointer', opacity: slideIdx === 0 ? 0.4 : 1, fontWeight: 600 }}>‹ Back</button>
            {slideIdx < slides.length - 1 && <button onClick={() => setSlideIdx(i => i + 1)} style={{ background: 'rgba(255,255,255,.25)', border: 'none', color: '#fff', borderRadius: 8, padding: '10px 20px', cursor: 'pointer', fontWeight: 600 }}>Next ›</button>}
          </div>
        </div>
      )}

      {view === 'quiz' && (
        <div style={{ position: 'fixed', inset: 0, background: 'linear-gradient(180deg,#4c1d95 0%,#6d28d9 100%)', zIndex: 200, display: 'flex', flexDirection: 'column' }}>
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
                {selectedAnswer !== null && <button onClick={nextQuestion} style={{ marginTop: 28, background: '#fff', color: '#4c1d95', border: 'none', borderRadius: 12, padding: '14px 48px', fontSize: '1rem', fontWeight: 700, cursor: 'pointer', display: 'block', margin: '28px auto 0' }}>{quizQIdx < lesson.quiz.length - 1 ? 'Next Question →' : 'See Results'}</button>}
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
                  <button onClick={nextLesson} style={{ background: '#fff', color: '#4c1d95', border: 'none', borderRadius: 10, padding: '12px 24px', fontWeight: 700, cursor: 'pointer' }}>{currentLessonIdx < LESSONS.length - 1 ? 'Next Lesson →' : 'Back to Dashboard'}</button>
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
            <button onClick={startQuiz} style={{ background: '#7c3aed', color: '#fff', border: 'none', borderRadius: 10, padding: '12px 24px', fontWeight: 700, cursor: 'pointer' }}>Retry</button>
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
              <button onClick={startMasteryQuiz} style={{ flex: 1.4, padding: '13px 0', background: 'linear-gradient(135deg,#7c3aed,#6d28d9)', border: 'none', borderRadius: 10, fontWeight: 700, cursor: 'pointer', color: '#fff', fontSize: 14 }}>Start Mastery Check →</button>
            </div>
          </div>
        </div>
      )}

      {mastery?.phase === 'quiz' && (
        <div style={{ position: 'fixed', inset: 0, background: 'linear-gradient(180deg,#4c1d95 0%,#6d28d9 100%)', zIndex: 300, display: 'flex', flexDirection: 'column' }}>
          <div style={{ height: 4, background: 'rgba(255,255,255,.15)' }}><div style={{ height: '100%', background: '#c4b5fd', width: `${((mastery.qIdx + 1) / mastery.questions.length) * 100}%`, transition: 'width .3s' }} /></div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 20px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <button onClick={() => setMastery(null)} style={{ background: 'rgba(255,255,255,.15)', border: 'none', color: '#fff', borderRadius: '50%', width: 36, height: 36, cursor: 'pointer', fontSize: 18 }}>×</button>
              <span style={{ background: 'rgba(196,181,253,.25)', borderRadius: 20, padding: '5px 14px', color: '#ddd6fe', fontSize: 13, fontWeight: 700 }}>🚀 MASTERY CHECK</span>
            </div>
            <div style={{ display: 'flex', gap: 10 }}>
              <span style={{ background: 'rgba(255,255,255,.15)', borderRadius: 20, padding: '6px 14px', color: '#fff', fontWeight: 700 }}>🪙 {tokens}</span>
              <span style={{ background: 'rgba(255,255,255,.15)', borderRadius: 20, padding: '6px 14px', color: '#fff', fontWeight: 700 }}>❤️ {hearts}</span>
            </div>
          </div>
          <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px 24px' }}>
            <div style={{ maxWidth: 700, width: '100%' }}>
              <p style={{ color: 'rgba(221,214,254,.8)', fontSize: '0.82rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: 1, marginBottom: 6 }}>From: {mastery.questions[mastery.qIdx]?.fromTitle}</p>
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
              {mastery.selectedAnswer !== null && <button onClick={nextMasteryQuestion} style={{ marginTop: 28, background: '#c4b5fd', color: '#4c1d95', border: 'none', borderRadius: 12, padding: '14px 48px', fontSize: '1rem', fontWeight: 700, cursor: 'pointer', display: 'block', margin: '28px auto 0' }}>{mastery.qIdx < mastery.questions.length - 1 ? 'Next Question →' : 'See Results'}</button>}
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
                style={{ display: 'flex', alignItems: 'center', padding: '12px 16px', marginBottom: 8, borderRadius: 8, cursor: 'pointer', transition: 'all .2s', background: isActive ? '#7c3aed' : st === 'completed' ? '#f0fdf4' : '#f9fafb', border: `1px solid ${isActive ? '#7c3aed' : st === 'completed' ? '#d1fae5' : 'transparent'}`, opacity: st === 'locked' && !isSkippable ? 0.45 : 1, color: isActive ? '#fff' : '#374151' }}>
                <div style={{ width: 32, height: 32, borderRadius: '50%', flexShrink: 0, marginRight: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14, fontWeight: 700, background: isActive ? 'rgba(255,255,255,.25)' : st === 'completed' ? '#10b981' : isSkippable ? '#ede9fe' : '#e5e7eb', color: isActive ? '#fff' : st === 'completed' ? '#fff' : isSkippable ? '#7c3aed' : '#6b7280' }}>
                  {st === 'completed' ? '✓' : isSkippable ? '🚀' : st === 'locked' ? '🔒' : idx + 1}
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <p style={{ margin: 0, fontWeight: 600, fontSize: 14, lineHeight: 1.3 }}>{l.title}</p>
                  {isSkippable && <p style={{ margin: '2px 0 0', fontSize: 11, color: '#7c3aed', fontWeight: 600 }}>Tap to skip ahead</p>}
                </div>
              </div>
            );
          })}
        </div>

        <div style={{ background: '#fff', borderRadius: 12, padding: 40, boxShadow: '0 2px 8px rgba(0,0,0,.08)', border: '1px solid #e5e7eb', overflowY: 'auto' }}>
          <div style={{ height: 6, background: '#f3f4f6', borderRadius: 3, marginBottom: 32, overflow: 'hidden' }}>
            <div style={{ height: '100%', background: '#7c3aed', width: `${(completedLessons.size / LESSONS.length) * 100}%`, transition: 'width .4s', borderRadius: 3 }} />
          </div>
          <div style={{ animation: 'fadeIn .4s ease' }}>
            <p style={{ color: '#6b7280', fontSize: 14, marginBottom: 8 }}>Credit Cards → {lesson.title}</p>
            <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 24 }}>
              <span style={{ fontSize: 40 }}>{lesson.icon}</span>
              <h1 style={{ margin: 0, fontSize: 'clamp(1.4rem,3vw,2rem)', fontWeight: 700, color: '#111827' }}>{lesson.title}</h1>
            </div>
            <div style={{ background: '#f9fafb', borderRadius: 10, border: '1px solid #e5e7eb', padding: 24, marginBottom: 28 }}>
              <h3 style={{ fontSize: 16, fontWeight: 600, color: '#111827', marginBottom: 12 }}>What you'll learn:</h3>
              {lesson.content.map((para, i) => <p key={i} style={{ color: '#374151', fontSize: 15, lineHeight: 1.6, marginBottom: 10, whiteSpace: 'pre-line' }}>{para}</p>)}
            </div>
            <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap' }}>
              <button onClick={startSlideshow} style={{ background: '#7c3aed', color: '#fff', border: 'none', borderRadius: 8, padding: '13px 28px', fontSize: 16, fontWeight: 600, cursor: 'pointer' }}>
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
