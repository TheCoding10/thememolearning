import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import DashTopbar from '../components/layout/DashTopbar.jsx';
import { useAppContext } from '../context/AppContext.jsx';
import { ACTIONS } from '../context/appReducer.js';

const STORAGE_KEY = 'emergencyFundsState';
const PAGE_KEY = 'pf-emergency';
const MAX_HEARTS = 5;
const COIN_PER_CORRECT = 5;
const SKIP_COIN_PER_LESSON = 30;
const MASTERY_PASS_PCT = 0.6;

const LESSONS = [
  {
    id: 1, title: 'What Is an Emergency Fund?', icon: '🛡️',
    content: [
      `An emergency fund 🛡️ is money set aside specifically for unexpected expenses.\n\nIt\'s your financial first line of defense.\n\nNot for vacations. Not for sales. Only for true emergencies.`,
      `What counts as an emergency? 🚨\n\nJob loss. Medical bills. Car breakdown. Emergency home repair.\n\nThings you didn\'t plan for and can\'t avoid.\n\nNot a new phone. Not concert tickets. Real emergencies only!`,
      `Without one, you\'re one crisis away from debt 💳\n\nMost people put emergencies on credit cards.\n\nThat turns a $500 problem into a $600+ problem with interest.\n\nAn emergency fund breaks that cycle completely.`,
      `Think of it as insurance you pay yourself 💪\n\nYou pay for car insurance hoping you never use it.\n\nYour emergency fund works the same way.\n\nIt\'s there so you sleep soundly knowing you\'re covered.`,
      `It\'s the foundation of all financial health 🏗️\n\nEvery financial expert agrees: build this first.\n\nBefore investing. Before extra debt payments.\n\nWithout this foundation, one surprise can undo everything!`,
    ],
    quiz: [
      { q: 'What is the purpose of an emergency fund?', options: ['To save for vacations and big purchases', 'To cover unexpected, unavoidable expenses', 'To earn high investment returns', 'To replace your monthly budget'], correct: 1 },
      { q: 'Which of these qualifies as a true emergency?', options: ['A sale on a new TV', 'Concert tickets for a favorite artist', 'An unexpected medical bill', 'A vacation you forgot to budget for'], correct: 2 },
      { q: 'What happens to most people who don\'t have an emergency fund?', options: ['They manage emergencies easily from income', 'They borrow from friends and family', 'They put emergencies on credit cards and accumulate debt', 'They have no financial problems'], correct: 2 },
      { q: 'When should you build an emergency fund?', options: ['After you\'ve maxed out retirement contributions', 'Only when you have a high income', 'Before investing or making extra debt payments', 'Once your credit score reaches 750'], correct: 2 },
      { q: 'How is an emergency fund similar to insurance?', options: ['Both are required by law', 'Both earn interest over time', 'Both provide protection you hope to never need', 'Both are managed by financial institutions'], correct: 2 },
    ],
  },
  {
    id: 2, title: 'How Much Do You Need?', icon: '🧮',
    content: [
      'The most common question: how big should my emergency fund be? 🤔\n\nThe classic answer: 3 to 6 months of living expenses.\n\nBut the right number depends on your personal situation!',
      'Calculate your monthly expenses first 📊\n\nAdd up: rent, food, utilities, transport, insurance, minimum debt payments.\n\nThat total × 3 = your minimum target.\n\nThat total × 6 = your full security target.',
      'When 3 months is enough ✅\n\nYou have a stable job in a stable industry.\n\nYou have a dual-income household.\n\nYou have other safety nets like family support.\n\nYou have low fixed monthly expenses.',
      `When you need 6+ months 📈\n\nYou\'re self-employed or freelance.\n\nYour income is variable or commission-based.\n\nYou work in a volatile industry.\n\nYou have dependents relying on you.\n\nYou have high fixed monthly costs.`,
      `A starter emergency fund is fine! 🌱\n\nCan\'t build 3–6 months overnight? Start with $1,000.\n\nThis covers most common emergencies: car repairs, small medical bills.\n\nThen build from there. Progress over perfection!`,
      'Revisit your target as life changes 🔄\n\nGot married? New baby? New mortgage?\n\nRecalculate! Your expenses and risk profile change over time.\n\nYour emergency fund target should grow with your life.',
    ],
    quiz: [
      { q: 'What is the standard recommended size for an emergency fund?', options: ['1 month of expenses', '3 to 6 months of living expenses', 'Exactly $10,000', '12 months of your salary'], correct: 1 },
      { q: 'Who should aim for 6 or more months in their emergency fund?', options: ['People with very stable salaried jobs', 'People with dual incomes and low expenses', 'Self-employed or freelance workers with variable income', 'Recent graduates with no dependents'], correct: 2 },
      { q: 'What is a good starter emergency fund goal if you\'re just beginning?', options: ['$100', '$500', '$1,000', '$5,000'], correct: 2 },
      { q: 'How do you calculate your monthly living expenses for the emergency fund target?', options: ['Add up only your rent and food costs', 'Use your gross monthly salary', 'Add rent, food, utilities, transport, insurance, and minimum debt payments', 'Divide your annual income by 12'], correct: 2 },
      { q: 'When should you recalculate your emergency fund target?', options: ['Never - set it once and forget it', 'Every single month', 'Only when your income doubles', 'When major life changes occur, like marriage or a new mortgage'], correct: 3 },
    ],
  },
  {
    id: 3, title: 'Where to Keep Your Emergency Fund', icon: '🏦',
    content: [
      `Where you keep your emergency fund matters a lot! 📍\n\nThe wrong account can cost you interest - or tempt you to spend it.\n\nLet\'s find the perfect home for your safety net.`,
      'The two key rules 📏\n\nRule 1: It must be accessible - you need it fast in a crisis.\n\nRule 2: It must be separate - out of sight, out of temptation.\n\nBoth rules must be met. No exceptions!',
      'High-Yield Savings Account (HYSA) = the gold standard 🥇\n\nOffered by online banks. FDIC insured and completely safe.\n\nEarns 10–20x more than a regular savings account.\n\nFunds accessible within 1–3 business days. Perfect!',
      'What NOT to use 🚫\n\nChecking account: too easy to spend accidentally.\n\nInvestment account: value fluctuates, may be down when you need it.\n\nCash at home: no interest, theft risk, easy to dip into.\n\nCD: locked in - penalties for early withdrawal!',
      'Keep it at a different bank 🏛️\n\nThis is a powerful psychological trick.\n\nHaving to transfer funds creates a small friction barrier.\n\nThat friction stops you from spending it on non-emergencies.',
      `Name the account 🏷️\n\n\'Emergency Fund - Do Not Touch\' works great!\n\nMany online banks let you name sub-accounts.\n\nSeeing that label makes you think twice before withdrawing.`,
    ],
    quiz: [
      { q: 'What are the two key rules for where to keep an emergency fund?', options: ['High interest and low fees', 'Accessible quickly and kept separate from spending money', 'FDIC insured and earning dividends', 'At a local bank and in cash'], correct: 1 },
      { q: 'Why is a High-Yield Savings Account the best choice for an emergency fund?', options: ['It locks your money in for maximum safety', 'It is invested in the stock market for growth', 'It is safe, accessible, and earns much more interest than regular savings', 'It comes with a credit card'], correct: 2 },
      { q: 'Why should you NOT keep your emergency fund in an investment account?', options: ['Investment accounts charge monthly fees', 'The value can fluctuate and may be down right when you need it', 'Investment accounts are not FDIC insured', 'It earns too much interest'], correct: 1 },
      { q: 'Why is keeping your emergency fund at a different bank helpful?', options: ['Different banks offer higher interest rates', 'It is required by law', 'The small friction of transferring funds discourages non-emergency spending', 'It protects against bank failures'], correct: 2 },
      { q: 'Why is keeping your emergency fund in a CD a bad idea?', options: ['CDs earn too little interest', 'CDs are not government insured', 'CDs lock your money in and charge penalties for early withdrawal', 'CDs are only available to businesses'], correct: 2 },
    ],
  },
  {
    id: 4, title: 'Building Your Fund Step by Step', icon: '🪜',
    content: [
      `Building an emergency fund can feel overwhelming 😓\n\nEspecially when you\'re living paycheck to paycheck.\n\nBut the secret is: small steps, done consistently, compound fast!`,
      `Step 1: Open a dedicated HYSA today 🏦\n\nDon\'t wait until you have money to save.\n\nOpen the account now. Even with $0.\n\nHaving the account ready removes the biggest barrier.`,
      `Step 2: Find your starting amount 🔍\n\nReview last month\'s spending. Find one thing to cut.\n\nRedirect that money to your emergency fund.\n\nEven $25 a week = $1,300 in a year. Start somewhere!`,
      'Step 3: Automate the transfer 🤖\n\nSet up automatic deposits on every payday.\n\nPay your emergency fund before you spend anything else.\n\nAutomation removes willpower from the equation. It just happens!',
      'Step 4: Boost with windfalls 💨\n\nTax refund? Put 50% in the emergency fund.\n\nBonus at work? Same deal. Birthday money? Half goes in.\n\nWindfalls are the fastest way to build your fund quickly.',
      `Step 5: Celebrate milestones 🎉\n\n$500 saved? That\'s huge - acknowledge it!\n\n$1,000? You\'ve just handled most common emergencies.\n\nThree months funded? You\'re financially resilient. Celebrate big!`,
    ],
    quiz: [
      { q: 'What is the very first step to building an emergency fund?', options: ['Save $1,000 before doing anything else', 'Pay off all debt first', 'Open a dedicated High-Yield Savings Account', 'Get a second job'], correct: 2 },
      { q: 'How much does saving $25 a week add up to in one year?', options: ['$650', '$1,000', '$1,300', '$2,600'], correct: 2 },
      { q: 'Why is automating your emergency fund transfer so powerful?', options: ['It earns bonus interest', 'It removes willpower from the equation so saving just happens', 'It is required by most banks', 'It notifies your employer to increase your pay'], correct: 1 },
      { q: 'What should you do with a tax refund or work bonus while building your emergency fund?', options: ['Spend it as a reward for working hard', 'Invest it all in stocks', 'Put at least 50% into your emergency fund', 'Use it to pay for a vacation'], correct: 2 },
      { q: 'Why is celebrating savings milestones important?', options: ['It allows you to withdraw some money as a reward', 'It is required by financial advisors', 'Acknowledging progress reinforces the habit and keeps motivation high', 'It has no real effect on saving behavior'], correct: 2 },
    ],
  },
  {
    id: 5, title: 'Using and Rebuilding Your Fund', icon: '🔄',
    content: [
      `An emergency fund is only useful if you actually use it correctly 🎯\n\nKnowing when to use it - and when NOT to - is just as important as building it.\n\nLet\'s get this right!`,
      'When TO use it ✅\n\nYou lost your job and need to cover bills.\n\nYour car broke down and you need it for work.\n\nYou have an unexpected medical expense.\n\nYour roof is leaking and needs urgent repair.\n\nThese are real emergencies. Use it guilt-free!',
      `When NOT to use it 🚫\n\nA sale on something you want.\n\nA vacation you didn\'t budget for.\n\nA new phone because yours feels old.\n\nChristmas shopping you forgot to plan for.\n\nThese are expenses to plan for - not emergencies!`,
      `After you use it: rebuild immediately 🔄\n\nThe moment the crisis passes, restart contributions.\n\nDon\'t wait until you \'feel ready.\'\n\nTreat rebuilding as urgent as building - your safety net has a hole!`,
      `Rebuilding after a job loss 💼\n\nThis is the hardest scenario. You\'re using it AND can\'t contribute.\n\nFocus first on cutting every non-essential expense.\n\nOnce income resumes, go aggressive: redirect all extra money to rebuild fast.`,
      `A fully used and rebuilt fund is a success story 🏆\n\nThat\'s exactly what it\'s there for.\n\nYou handled a crisis without going into debt. That\'s huge!\n\nYour emergency fund did its job. Now refill it and carry on.`,
    ],
    quiz: [
      { q: 'Which situation is a valid reason to use your emergency fund?', options: ['A sale on a new laptop you want', 'A vacation you forgot to save for', 'An unexpected car repair needed to get to work', 'Christmas gifts you did not budget for'], correct: 2 },
      { q: 'When should you start rebuilding your emergency fund after using it?', options: ['When you feel financially comfortable again', 'After you\'ve saved for retirement first', 'Immediately once the crisis has passed', 'Only if you used the full amount'], correct: 2 },
      { q: 'What is the first priority during a job loss when your emergency fund is being used?', options: ['Invest the remaining fund to grow it', 'Cut every non-essential expense to make the fund last longer', 'Take out a loan to supplement the fund', 'Continue all normal spending habits'], correct: 1 },
      { q: 'Which of these is NOT a valid emergency fund use?', options: ['An urgent roof repair', 'An unexpected medical bill', 'A concert ticket sale you don\'t want to miss', 'Covering rent after an unexpected job loss'], correct: 2 },
      { q: 'What does it mean if you used and then rebuilt your emergency fund?', options: ['You failed to plan properly', 'The fund was too small', 'The system worked exactly as intended', 'You need to save more next time'], correct: 2 },
    ],
  },
  {
    id: 6, title: 'Emergency Fund Myths Debunked', icon: '🔍',
    content: [
      `Lots of myths exist about emergency funds - let\'s bust them! 🔍\n\nThese myths stop people from ever starting.\n\nDebunking them will help you act faster and smarter!`,
      `Myth 1: "I can use my credit card in an emergency" 💳\n\nFact: Credit cards turn a $1,000 emergency into $1,200+ with interest.\n\nThey also require monthly payments - while you\'re already stressed.\n\nA cash emergency fund is always superior.`,
      `Myth 2: "I can\'t save enough to matter" 😤\n\nFact: Even $500 covers most common emergencies.\n\nCar trouble. Broken appliance. Small medical bill.\n\nAny amount saved is infinitely better than zero!`,
      `Myth 3: "I\'ll just borrow from family" 🤝\n\nFact: Borrowing creates awkward financial relationships.\n\nIt puts emotional strain on the people you love.\n\nA personal emergency fund preserves relationships AND finances.`,
      `Myth 4: "I have investments I can sell" 📉\n\nFact: Markets can be down exactly when you need the money.\n\nSelling investments creates taxes and transaction costs.\n\nEmergency funds are liquid and penalty-free. Investments aren\'t.`,
      `Myth 5: "My income is stable - I don\'t need one" 💼\n\nFact: No income is 100% stable. Companies downsize. Industries shift.\n\nHealth emergencies can stop you from working at any time.\n\nThe most confident people often need it most!`,
    ],
    quiz: [
      { q: 'Why is a credit card a poor substitute for an emergency fund?', options: ['Credit cards are hard to use in emergencies', 'Credit cards turn the emergency cost into a larger debt with interest', 'Credit cards require a credit check every time', 'Credit cards are not widely accepted'], correct: 1 },
      { q: 'What does saving even $500 demonstrate?', options: ['That you have enough for any emergency', 'That any amount saved is infinitely better than zero', 'That you have reached your full savings goal', 'That you can stop saving now'], correct: 1 },
      { q: 'Why is borrowing from family not a reliable emergency strategy?', options: ['Family members rarely have money to lend', 'It creates financial and emotional strain on relationships', 'It takes too long to arrange a transfer', 'It negatively affects your credit score'], correct: 1 },
      { q: 'Why should investments NOT replace an emergency fund?', options: ['Investments earn too much interest to touch', 'Markets can be down when you need money, and selling creates taxes and fees', 'Investments are too difficult to access online', 'Investments are only meant for retirement'], correct: 1 },
      { q: 'Why is "my income is stable so I don\'t need a fund" a myth?', options: ['No income is ever truly stable and health emergencies can stop work at any time', 'Only self-employed people ever face income disruptions', 'Stable income earners automatically save more', 'The statement is actually true for government employees'], correct: 0 },
    ],
  },
  {
    id: 7, title: 'Emergency Fund vs. Debt Payoff', icon: '💳',
    content: [
      `A common dilemma: should I build my emergency fund or pay off debt first? 🤔\n\nThe honest answer: you should do BOTH - but in the right order.\n\nLet\'s break down the smart approach!`,
      'Step 1: Build a starter fund FIRST 🌱\n\nGet $1,000 saved before attacking debt aggressively.\n\nWithout it, one emergency forces new debt - undoing all your payoff progress.\n\nThis tiny fund is your debt-payoff protection shield!',
      'Step 2: Attack high-interest debt hard 💪\n\nCredit card debt at 20–25% interest? Pay it off aggressively.\n\nThe interest you save beats most investment returns.\n\nPay minimums on everything else, maximum on the highest-rate debt.',
      `Exception: never drain your starter fund ✋\n\nDon\'t wipe out your emergency fund just to pay off debt faster.\n\nIf you do, the next emergency just adds to that same debt.\n\nYou\'ll be trapped in a cycle. Keep that $1,000 protected!`,
      `Step 3: Once high-interest debt is gone, fully fund the emergency fund 🏁\n\nNow redirect those debt payments into savings.\n\nBuild to 3–6 months of expenses.\n\nYou\'ve defeated the debt AND built real financial security!`,
      'Low-interest debt is different 📊\n\nStudent loans or mortgages at 3–5%? Less urgent to pay off fast.\n\nIn this case, build your full emergency fund first.\n\nThe interest cost is low enough that security matters more.',
    ],
    quiz: [
      { q: 'What should you do BEFORE aggressively paying off debt?', options: ['Pay off all debt completely first', 'Invest in the stock market', 'Save a starter emergency fund of $1,000', 'Cancel all credit cards'], correct: 2 },
      { q: 'Why is a starter emergency fund called your "debt-payoff protection shield"?', options: ['It earns interest faster than debt accrues', 'It prevents you from taking on new debt when emergencies happen during payoff', 'It gives you negotiating power with creditors', 'It counts toward your minimum debt payments'], correct: 1 },
      { q: 'What is the best approach to high-interest credit card debt?', options: ['Only pay the minimum to protect cash flow', 'Ignore it until your full emergency fund is funded', 'Pay it off aggressively after your starter fund is in place', 'Transfer it to a new card repeatedly'], correct: 2 },
      { q: 'Why should you never drain your emergency fund to pay off debt faster?', options: ['It reduces your credit score', 'The next emergency forces new debt, completely undoing your payoff progress', 'Banks charge fees for withdrawing savings early', 'It violates savings account terms'], correct: 1 },
      { q: 'How should you treat low-interest debt like a mortgage when prioritizing savings?', options: ['Pay it off immediately before any other financial goal', 'Build your full emergency fund first since the interest cost is low', 'Ignore it completely and only invest', 'Match every dollar of savings with an extra mortgage payment'], correct: 1 },
    ],
  },
  {
    id: 8, title: 'Automating Your Emergency Fund', icon: '🤖',
    content: [
      'The biggest secret to building savings? Automation! 🤖\n\nManual saving fails because life always gets in the way.\n\nAutomate it and it happens whether you think about it or not.',
      'Set up a recurring transfer on payday 📅\n\nChoose a fixed day - ideally the same day you get paid.\n\nTransfer a set amount to your emergency fund automatically.\n\nYou never see it, so you never miss it!',
      'Use the "pay yourself first" principle 💰\n\nTreat your emergency fund like a non-negotiable bill.\n\nSet it up before any discretionary spending happens.\n\nSavings happen automatically. Your spending works around it.',
      'Split your direct deposit 🏦\n\nMany employers let you split your paycheck across multiple accounts.\n\nSend 10% straight to your emergency fund before it hits checking.\n\nYou literally never touch it - the system does the work for you.',
      'Use round-up apps to supercharge it 📱\n\nApps and bank features can round every purchase up to the nearest dollar.\n\nEvery $3.40 coffee rounds to $4 - the $0.60 goes to savings.\n\nSmall amounts stack up faster than you think!',
      `Review and increase every 6 months 📈\n\nWhen you get a raise, increase your automation amount first.\n\nEven $25–50 more per transfer makes a huge difference over time.\n\nYou\'ll barely notice - but your savings will grow significantly faster!`,
    ],
    quiz: [
      { q: 'Why does automation make saving more reliable than manual transfers?', options: ['It earns higher interest rates automatically', 'It happens regardless of whether you remember or feel motivated', 'Banks require automatic transfers for savings accounts', 'It reduces your taxable income'], correct: 1 },
      { q: 'What does "pay yourself first" mean in the context of emergency savings?', options: ['Spending on personal items before paying bills', 'Treating savings as a non-negotiable transfer before any other spending', 'Paying off personal loans before credit cards', 'Giving yourself a paycheck from your own business'], correct: 1 },
      { q: 'How can you use direct deposit to automate emergency fund savings?', options: ['Request your employer to match your savings contributions', 'Split your paycheck so a percentage goes directly to your emergency fund account', 'Deposit your entire check into savings and withdraw what you need', 'Ask HR to deduct savings from your pre-tax income'], correct: 1 },
      { q: 'What do round-up savings features do?', options: ['Round up your investment returns to the nearest dollar', 'Round up purchases to the nearest dollar and save the difference automatically', 'Round up your credit card payments to reduce debt faster', 'Round up your salary to the nearest thousand dollars'], correct: 1 },
      { q: 'What should you do when you receive a pay raise?', options: ['Spend it as a reward for your hard work', 'Increase your automated savings amount before adjusting your lifestyle', 'Invest every dollar in stocks immediately', 'Use it all to pay off debt at once'], correct: 1 },
    ],
  },
  {
    id: 9, title: 'Life After Your Fund Is Full', icon: '🚀',
    content: [
      `You\'ve done it - your emergency fund is fully funded! 🎉\n\nThis is a major financial milestone that most people never reach.\n\nSo what comes next? You\'re now ready to build real wealth!`,
      `Now you can invest aggressively 📈\n\nWith your safety net in place, you can take on smart investment risk.\n\nMax out your Roth IRA ($7,000/year limit).\n\nContribute to your employer\'s 401(k) to capture the full match - that\'s free money!`,
      'Attack any remaining high-interest debt 💳\n\nCredit cards and personal loans at 15%+? Now destroy them.\n\nWith your emergency fund intact, you can throw maximum payments at these.\n\nEvery dollar of interest you avoid is a guaranteed return.',
      'Save for specific life goals 🏆\n\nVacation fund. New car. House down payment. Wedding.\n\nNow that your foundation is solid, goal-based savings come next.\n\nOpen separate accounts for each goal - keep everything organized!',
      'Maintain and protect your fund 🛡️\n\nCheck your fund size every 6–12 months.\n\nDid your expenses grow? Increase the fund to match.\n\nMarriage, kids, a mortgage - your target should grow with your life.',
      `You\'ve built your financial foundation 🏗️\n\nMost people never get here - but you did.\n\nFrom here, every financial goal is within reach.\n\nKeep saving, keep investing, keep growing. Compound interest is now on your side!`,
    ],
    quiz: [
      { q: 'What is a great first step after your emergency fund is fully built?', options: ['Buy a luxury item to celebrate', 'Start investing in a Roth IRA or contribute to your 401(k)', 'Build a second separate emergency fund', 'Take a full sabbatical from work'], correct: 1 },
      { q: 'Why can you take on more investment risk once your emergency fund is complete?', options: ['Your credit score improves automatically', 'You have a safety net so a market downturn won\'t force you to sell investments at a loss', 'Investments become legally safer once you have savings', 'Your employer increases your match when you have savings'], correct: 1 },
      { q: 'What should you do with remaining high-interest debt after your emergency fund is fully funded?', options: ['Pay only the minimums and focus entirely on investing', 'Attack it aggressively since your emergency fund is now protecting you', 'Ignore it since you now have savings backing you up', 'Only address it if the interest rate exceeds 25%'], correct: 1 },
      { q: 'Why should you review your emergency fund size every 6–12 months?', options: ['Banks legally require annual savings reviews', 'Your expenses may have grown and the fund should match your current life', 'To find accounts offering better interest rates', 'To check if the government has updated the recommended amount'], correct: 1 },
      { q: 'What happens when you keep saving and investing over many years?', options: ['Interest rates eventually decrease and cancel out gains', 'Compound growth accelerates your wealth as your savings earn returns on their returns', 'Your emergency fund slowly loses value from inflation', 'The government limits how much you can accumulate'], correct: 1 },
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

export default function EmergencyFundsSequentialPage() {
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
            <p style={{ color: '#6b7280', fontSize: 14, marginBottom: 8 }}>Emergency Funds → {lesson.title}</p>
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
