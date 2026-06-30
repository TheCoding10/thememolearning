import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import DashTopbar from '../components/layout/DashTopbar.jsx';
import { useAppContext } from '../context/AppContext.jsx';
import { ACTIONS } from '../context/appReducer.js';

const STORAGE_KEY = 'budgetingBasicsState';
const PAGE_KEY = 'pf-budgeting';
const MAX_HEARTS = 5;
const COIN_PER_CORRECT = 5;
const SKIP_COIN_PER_LESSON = 30;
const MASTERY_PASS_PCT = 0.6;

const LESSONS = [
  {
    id: 1, title: 'What Is a Budget?', icon: '📋',
    content: [
      `A budget 📋 is simply a plan for your money.\n\nIt tells your dollars where to go instead of wondering where they went.\n\nA budget isn\'t about restriction - it\'s about intention.`,
      `Think of a budget as a spending permission slip 🎟️\n\nYou decide in advance how much goes to needs, wants, and savings.\n\nWhen you spend within the plan, there\'s zero guilt.\n\nThe plan already said yes!`,
      'Budgets give you a complete picture 🗺️\n\nMost people have a vague sense of their finances.\n\nA budget makes it precise.\n\nIncome in. Expenses out. What remains.\n\nClarity is the first step to control.',
      `A budget isn\'t one-size-fits-all 👗\n\nA student budget looks nothing like a family budget.\n\nA freelancer\'s budget differs from a salaried worker\'s.\n\nThe principles are the same - the numbers are yours to decide.`,
      `Here\'s the great news 🎉\n\nYou don\'t need fancy software or spreadsheets to start.\n\nPen and paper works.\n\nA notes app works.\n\nWhat matters is starting - and then sticking with it long enough to see results!`,
    ],
    quiz: [
      { q: 'What is a budget?', options: ['A tool only used by people with financial problems', 'A plan that tells your money where to go', 'A restriction on all spending', 'A document required by your bank'], correct: 1 },
      { q: 'What is the main purpose of creating a budget?', options: ['To eliminate all fun spending', 'To impress a financial advisor', 'To give you a clear picture and intentional plan for your money', 'To track spending only after it happens'], correct: 2 },
      { q: 'Which statement best describes what a budget does?', options: ['It prevents you from spending on wants', 'It tells your dollars where to go instead of wondering where they went', 'It automatically saves money for you', 'It replaces the need for a savings account'], correct: 1 },
      { q: 'Does a budget have to look the same for everyone?', options: ['Yes, there is one standard budget format everyone should use', 'No, budgets are personal and vary based on income, lifestyle, and goals', 'Yes, government guidelines define what a budget should include', 'No, but only wealthy people can customize their budget'], correct: 1 },
      { q: 'Why does having a budget reduce financial guilt?', options: ['Because you spend less overall', 'Because the plan pre-approves spending so you know it fits', 'Because budgets are required by law', 'Because you stop tracking expenses'], correct: 1 },
    ],
  },
  {
    id: 2, title: 'Tracking Your Spending', icon: '🔍',
    content: [
      `You can\'t budget what you don\'t measure 📏\n\nMost people significantly underestimate how much they spend.\n\nTracking spending is the reality check that makes budgeting possible.`,
      'Start with one month of data 📅\n\nPull up your bank and credit card statements.\n\nCategorize every transaction: food, housing, transport, entertainment, subscriptions.\n\nMost people are surprised - often shocked - at what they find.',
      'Common spending blind spots 🕳️\n\nSubscriptions you forgot about and never use.\n\nDaily coffee and lunch spending that adds up fast.\n\nImpulse online purchases that felt small individually.\n\nThese small leaks sink big financial ships!',
      `Tracking methods 📱\n\nBanking apps: most banks categorize automatically.\n\nBudgeting apps: Mint, YNAB, Copilot, or Monarch Money.\n\nSpreadsheets: total control, manual entry.\n\nPen and paper: simple and surprisingly effective.\n\nPick the method you\'ll actually use!`,
      'Track in real time for best results ⏱️\n\nReviewing spending weekly beats monthly reviews.\n\nSurprises are smaller. Corrections are easier.\n\nA 5-minute weekly check-in is more powerful than a yearly panic.',
      `Tracking isn\'t about judgment 💙\n\nIt\'s about data, not shame.\n\nWhen you see overspending, the goal is to understand why - not beat yourself up.\n\nKnowledge is power. Tracking gives you the knowledge to make better choices.`,
    ],
    quiz: [
      { q: 'Why is tracking spending essential to budgeting?', options: ['Banks require it', 'You cannot make a realistic plan without knowing where your money is actually going', 'It automatically reduces your expenses', 'Tracking is only needed if you are in debt'], correct: 1 },
      { q: 'What is a common spending blind spot for many people?', options: ['Rent and mortgage payments', 'Forgotten subscriptions and small daily purchases that accumulate', 'Annual insurance premiums', 'Utility bills'], correct: 1 },
      { q: 'How often should you ideally review your spending?', options: ['Once per year at tax time', 'Only when you run out of money', 'Weekly for real-time awareness and easier course corrections', 'Monthly is the only effective option'], correct: 2 },
      { q: 'Which of the following is NOT a recommended spending tracking method?', options: ['A budgeting app like YNAB or Mint', 'A bank statement review', 'Memorizing purchases without writing them down', 'A spreadsheet'], correct: 2 },
      { q: 'What is the right mindset when you notice overspending while tracking?', options: ['Give up budgeting since it is not working', 'Use the data to understand why it happened and make adjustments going forward', 'Feel ashamed and cut all discretionary spending immediately', 'Ignore it since one bad month does not matter'], correct: 1 },
    ],
  },
  {
    id: 3, title: 'Popular Budgeting Methods', icon: '🧩',
    content: [
      'There is no single right way to budget 🎯\n\nDifferent methods work for different personalities and lifestyles.\n\nTrying a few helps you find what actually sticks.\n\nThe best budget is the one you follow!',
      'The 50/30/20 Rule 🥧\n\n50% of take-home pay goes to Needs: rent, food, utilities, transport.\n\n30% goes to Wants: dining out, entertainment, shopping.\n\n20% goes to Savings and debt payoff.\n\nSimple, flexible, and great for beginners.',
      'Zero-Based Budgeting 🎯\n\nEvery dollar gets a job.\n\nIncome minus all expenses and savings = ZERO.\n\nNothing is unassigned.\n\nThis method forces you to be intentional with every single dollar you earn.',
      `The Envelope Method 💌\n\nCash divided into labeled envelopes by category.\n\nGroceries envelope. Entertainment envelope. Dining envelope.\n\nWhen an envelope is empty - that category is done for the month.\n\nPhysical cash makes spending feel real in a way digital payments don\'t.`,
      'Pay Yourself First budgeting 🏦\n\nAutomatically transfer your savings goal the moment you get paid.\n\nBudget everything else around what remains.\n\nThis method prioritizes future you before present spending.\n\nWorks incredibly well paired with automation.',
      `Values-Based Budgeting 💡\n\nSpend generously on what genuinely matters to you.\n\nCut ruthlessly on what doesn\'t.\n\nNo guilt for spending on priorities - just clarity.\n\nAsk yourself: does this purchase reflect what I actually care about?`,
    ],
    quiz: [
      { q: 'In the 50/30/20 rule, what does the 30% represent?', options: ['Savings and investments', 'Housing and utilities', 'Wants like dining, entertainment, and hobbies', 'Debt repayment'], correct: 2 },
      { q: 'What is the goal of zero-based budgeting?', options: ['To spend zero dollars each month', 'To save zero money and spend everything', 'To assign every dollar a specific purpose so income minus all allocations equals zero', 'To eliminate all debt before spending anything'], correct: 2 },
      { q: 'Why does the envelope method work well for some people?', options: ['Cash earns interest while sitting in envelopes', 'Using physical cash makes spending feel more real than digital payments', 'It is required by most financial advisors', 'Envelopes track spending automatically'], correct: 1 },
      { q: 'What is the core idea behind Pay Yourself First budgeting?', options: ['Spend on what you want before paying bills', 'Save your goals amount automatically before budgeting the rest of your spending', 'Pay your highest bill first each month', 'Reward yourself after every successful budget month'], correct: 1 },
      { q: 'What question does values-based budgeting encourage you to ask?', options: ['How can I spend the least amount possible?', 'What does my financial advisor recommend?', 'Does this purchase reflect what I actually care about?', 'Can I find a cheaper alternative?'], correct: 2 },
    ],
  },
  {
    id: 4, title: 'Fixed vs Variable Expenses', icon: '📊',
    content: [
      'Not all expenses behave the same way 📊\n\nUnderstanding the difference between fixed and variable expenses\n\nis key to building a budget that actually works month to month.',
      `Fixed expenses 🏠\n\nStay the same every month.\n\nRent or mortgage. Car payment. Insurance premiums. Subscriptions.\n\nEasy to plan for - you know exactly what\'s coming.\n\nThe only way to change them is to renegotiate or eliminate them.`,
      'Variable expenses 🛒\n\nChange month to month based on your choices and habits.\n\nGroceries. Dining out. Utilities. Gas. Clothing. Entertainment.\n\nHarder to predict - but also easier to adjust!\n\nThis is where most of your budget flexibility lives.',
      `Irregular expenses ⚡\n\nThese don\'t arrive monthly but are 100% predictable annually.\n\nCar registration. Annual subscriptions. Holiday gifts. Back to school.\n\nThe mistake: treating them as surprises.\n\nThe fix: divide the annual amount by 12 and save that monthly.`,
      'Fixed expenses: the first budget priority 🎯\n\nList every fixed expense first.\n\nSubtract them from your income.\n\nWhat remains is your flexible spending money.\n\nThis instantly shows you how much room you actually have.',
      'The goal: reduce fixed, control variable 💡\n\nFixed expenses limit flexibility - so keep them lean.\n\nVariable expenses are where lifestyle creep sneaks in.\n\nTrack them carefully.\n\nAnd always plan ahead for irregular ones so they never catch you off guard.',
    ],
    quiz: [
      { q: 'What is a fixed expense?', options: ['An expense that changes based on how much you use', 'An expense that stays the same amount every month', 'Any expense related to your home', 'An expense you can eliminate any time'], correct: 1 },
      { q: 'Which of the following is an example of a variable expense?', options: ['Monthly rent', 'Car loan payment', 'Grocery spending', 'Annual insurance premium'], correct: 2 },
      { q: 'What is an irregular expense?', options: ['An unexpected emergency cost', 'A predictable expense that does not occur every month such as car registration or holiday gifts', 'A bill that arrives at random times', 'An expense that varies daily'], correct: 1 },
      { q: 'What is the best way to handle irregular annual expenses in a monthly budget?', options: ['Pay for them with a credit card when they arrive', 'Ignore them since they do not happen every month', 'Divide the annual cost by 12 and set aside that amount each month', 'Only save for them in the month they are due'], correct: 2 },
      { q: 'Why should you list fixed expenses first when building a budget?', options: ['Fixed expenses are always the largest category', 'It shows you exactly how much flexible spending money remains after your obligations', 'Fixed expenses are tax deductible', 'Lenders require fixed expenses to be listed first'], correct: 1 },
    ],
  },
  {
    id: 5, title: 'Building Your First Budget', icon: '🏗️',
    content: [
      `Time to build! 🏗️\n\nA budget doesn\'t need to be perfect to be useful.\n\nDone is better than perfect.\n\nLet\'s walk through a simple step-by-step process you can use right now.`,
      'Step 1: Calculate your monthly take-home income 💵\n\nAdd up all income after taxes.\n\nSalary, side hustle, freelance, anything reliable.\n\nIf income varies, use a conservative average.\n\nThis is your starting number.',
      'Step 2: List all your fixed expenses 🏠\n\nRent or mortgage. Car payment. Insurance. Subscriptions.\n\nWrite down each one with its exact monthly amount.\n\nAdd them up. Subtract from income.\n\nThis is your fixed spending floor.',
      `Step 3: Estimate your variable expenses 🛒\n\nLook at last month\'s bank statements.\n\nGroceries. Gas. Dining. Entertainment. Personal care.\n\nUse real numbers - not what you wish you spent!\n\nThis is where most budget surprises live.`,
      'Step 4: Set savings goals 🎯\n\nEmergency fund first. Then other goals.\n\nTreat savings like a fixed expense - non-negotiable!\n\nEven $25 per week is $1,300 per year.\n\nStart small. Build the habit first.',
      'Step 5: Check and adjust ⚖️\n\nIncome minus fixed expenses minus variable expenses minus savings.\n\nPositive? Great - put the surplus somewhere intentional.\n\nNegative? Find what to cut or earn more.\n\nAnd revisit your budget every single month - life changes, and so should your plan!',
    ],
    quiz: [
      { q: 'What is the first step in building a budget?', options: ['List everything you want to buy this month', 'Calculate your total monthly take-home income', 'Open a new savings account', 'Cut all non-essential spending immediately'], correct: 1 },
      { q: 'If your income varies month to month, what should you use for budgeting?', options: ['Your highest earning month as the baseline', 'A guess based on what you hope to earn', 'A conservative average of recent months', 'Last year\'s total income divided by 12'], correct: 2 },
      { q: 'Why should savings be treated like a fixed expense in your budget?', options: ['Because savings accounts charge fees if you skip a month', 'So that saving becomes non-negotiable and happens consistently', 'Because the government requires a minimum monthly savings amount', 'So you qualify for better loan rates'], correct: 1 },
      { q: 'What should you do if your budget comes out negative after all expenses?', options: ['Stop budgeting since it is not working for you', 'Borrow money to cover the difference', 'Identify specific expenses to reduce or find ways to increase income', 'Ignore the deficit and hope it balances next month'], correct: 2 },
      { q: 'How often should you revisit and adjust your budget?', options: ['Only when you have a major life change', 'Once per year at minimum', 'Every month since life circumstances and spending change regularly', 'Only when you run out of money'], correct: 2 },
    ],
  },
  {
    id: 6, title: 'Sticking to Your Budget', icon: '💪',
    content: [
      `Making a budget is the easy part 📝\n\nSticking to it is where most people struggle.\n\nBut this isn\'t a willpower problem - it\'s a system problem.\n\nBetter systems beat better intentions every time.`,
      'Automate what you can 🤖\n\nSavings transfer: automatic, right after payday.\n\nBill payments: autopay removes missed payments forever.\n\nThe less your budget depends on you remembering to act - the better it performs.',
      'Use the cash stuffing technique for problem categories 💵\n\nIf you consistently overspend on dining or shopping - try cash only for those categories.\n\nPhysical money creates a hard stop.\n\nWhen the cash is gone, the category is closed for the month.',
      'Weekly money dates 📅\n\nSpend 10 minutes once a week reviewing your budget.\n\nHow much is left in each category?\n\nAny upcoming expenses to plan for?\n\nSmall regular check-ins prevent big end-of-month disasters.',
      'Plan for budget breakers 🎂\n\nBirthdays. Weddings. Travel. Holidays.\n\nThese are predictable! Build them into your plan.\n\nCreate sinking funds - small monthly savings toward known upcoming costs.\n\nSurprises become planned events instead of budget emergencies.',
      'Celebrate wins and forgive slip-ups 🎉\n\nHit your savings goal? Celebrate it!\n\nOverspent this month? Reset and go again.\n\nBudgeting is a lifelong skill - not a one-time event.\n\nProgress beats perfection. Every single time.',
    ],
    quiz: [
      { q: 'Why do budgets often fail even when the person is motivated?', options: ['Budgeting is too complicated for most people', 'People do not really want to save money', 'The system is not designed well enough to reduce reliance on willpower', 'Income is never consistent enough to budget'], correct: 2 },
      { q: 'What is a sinking fund?', options: ['A savings account that earns no interest', 'A small monthly amount saved toward a known upcoming expense', 'An emergency fund for unexpected costs', 'A debt repayment strategy'], correct: 1 },
      { q: 'How does using cash for problem spending categories help?', options: ['Cash earns better rewards than cards', 'It creates a physical hard stop - when the cash is gone, spending in that category stops', 'Stores offer discounts for cash payments', 'Cash spending is not tracked so it does not affect your budget'], correct: 1 },
      { q: 'What is the purpose of a weekly money date?', options: ['To transfer money between accounts every week', 'To review remaining budget balances and catch issues before they become problems', 'To plan your grocery shopping list', 'To meet with a financial advisor weekly'], correct: 1 },
      { q: 'What is the best response when you go over budget in a category?', options: ['Abandon the budget for the rest of the month', 'Feel ashamed and cut all spending for the remainder of the month', 'Acknowledge it, understand why it happened, reset, and continue forward', 'Never budget that category again'], correct: 2 },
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
    shuffled.slice(0, perLesson).forEach(q =>
      questions.push({ ...q, fromTitle: LESSONS[i].title })
    );
  }

  return questions.sort(() => Math.random() - 0.5).slice(0, totalQ);
}

export default function BudgetingBasicsSequentialPage() {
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
    if (st !== 'locked') {
      setCurrentLessonIdx(idx);
      setView('overview');
      return;
    }

    const progressIdx = getProgressIdx();
    const jumpDistance = idx - progressIdx;
    if (jumpDistance <= 0) return;

    const questions = generateMasteryQuestions(progressIdx, idx);
    const maxReward = jumpDistance * SKIP_COIN_PER_LESSON;

    setMastery({
      phase: 'popup',
      targetIdx: idx,
      progressIdx,
      jumpDistance,
      maxReward,
      questions,
      qIdx: 0,
      selectedAnswer: null,
      score: 0,
      done: false,
      coinsEarned: 0,
    });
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

    if (newHearts === 0) {
      setTimeout(() => { setMastery(null); setView('lockout'); }, 1200);
    }
  }

  function nextMasteryQuestion() {
    const { qIdx, questions, score, targetIdx, progressIdx, maxReward } = mastery;

    if (qIdx < questions.length - 1) {
      setMastery(m => ({ ...m, qIdx: m.qIdx + 1, selectedAnswer: null }));
      return;
    }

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
    setQuizQIdx(0); setSelectedAnswer(null);
    setQuizScore(0); setQuizDone(false);
    setView('quiz');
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
      setQuizQIdx(i => i + 1);
      setSelectedAnswer(null);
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
    if (currentLessonIdx < LESSONS.length - 1) {
      setCurrentLessonIdx(i => i + 1);
      setView('overview');
    } else {
      goToDashboard();
    }
  }

  function openHeartShop() {
    if (hearts >= maxHearts) return;
    setSelectedHeartQty(1);
    setHeartShopOpen(true);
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
              <p style={{ color: '#6b7280', fontSize: 14, lineHeight: 1.5 }}>
                You're skipping <strong style={{ color: '#374151' }}>{mastery.jumpDistance} {mastery.jumpDistance === 1 ? 'section' : 'sections'}</strong>. Prove you know the material with a quick mastery check.
              </p>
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
            <p style={{ color: '#6b7280', fontSize: 14, marginBottom: 8 }}>Budgeting Basics → {lesson.title}</p>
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
