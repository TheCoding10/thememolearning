import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import DashTopbar from '../components/layout/DashTopbar.jsx';
import { useAppContext } from '../context/AppContext.jsx';
import { ACTIONS } from '../context/appReducer.js';

const STORAGE_KEY = 'incomePaychecksState';
const PAGE_KEY = 'pf-income';
const MAX_HEARTS = 5;
const COIN_PER_CORRECT = 5;
const SKIP_COIN_PER_LESSON = 30;
const MASTERY_PASS_PCT = 0.6;

const LESSONS = [
  {
    id: 1, title: 'What Is Income?', icon: '💵',
    content: [
      `Income 💵 is any money that flows into your life.\n\nIt\'s the starting point of all personal finance.\n\nWithout income, there\'s nothing to manage, save, or invest.`,
      'The most common type is earned income 💼\n\nThis is money you work for - wages, salaries, tips.\n\nYou trade your time and skills for money.\n\nMost people start here.',
      'But income can come from many sources 🌐\n\nInvestments paying dividends 📈\n\nRental properties 🏠\n\nA business you own 🏪\n\nRoyalties from creative work 🎨\n\nThe more sources you have, the more secure you are!',
      'Active vs passive income 🔄\n\nActive: you must work to earn it. No work = no pay.\n\nPassive: money that keeps coming even when you sleep 😴\n\nBuilding passive income streams is a key wealth-building strategy.',
      'Your income is your financial engine ⚙️\n\nEvery financial goal - savings, investments, debt payoff - runs on your income.\n\nIncreasing your income is often the fastest path to financial progress.\n\nGrow the engine. Everything else becomes easier!',
    ],
    quiz: [
      { q: 'What is income?', options: ['Money you borrow from a bank', 'Any money that flows into your life', 'Only money from a full-time job', 'Money you save each month'], correct: 1 },
      { q: 'What is the most common type of income for most people?', options: ['Rental income', 'Investment dividends', 'Earned income from work', 'Passive royalties'], correct: 2 },
      { q: 'What is passive income?', options: ['Income from a part-time job', 'Money you earn only on weekends', 'Income that continues without active work', 'A government benefit payment'], correct: 2 },
      { q: 'Why is having multiple income sources beneficial?', options: ['It reduces your tax burden automatically', 'It makes financial security less dependent on any single source', 'It is required by most employers', 'It eliminates the need to budget'], correct: 1 },
      { q: 'Why is income called the "engine" of personal finance?', options: ['Because it grows automatically over time', 'Because all financial goals depend on money flowing in', 'Because it replaces the need for budgeting', 'Because it is the only thing banks care about'], correct: 1 },
    ],
  },
  {
    id: 2, title: 'Types of Jobs & Pay Structures', icon: '💼',
    content: [
      `Not all jobs pay the same way 🤔\n\nUnderstanding pay structures helps you make smarter career choices.\n\nLet\'s break down the main types.`,
      'Hourly pay ⏰\n\nYou earn a set rate for each hour worked.\n\nMore hours = more pay. Fewer hours = less pay.\n\nCommon in retail, food service, and many skilled trades.\n\nOvertime usually pays 1.5× your normal rate!',
      'Salary 📅\n\nA fixed annual amount, split into regular paychecks.\n\nYou earn the same whether you work 38 or 48 hours.\n\nOften comes with more benefits and stability.\n\nCommon in professional and office roles.',
      'Commission & performance pay 📊\n\nPay is tied to results - usually sales.\n\nHigh performers can earn a lot. Slow months hurt.\n\nSome roles mix a base salary + commission.\n\nReward for hustle - but income can vary widely!',
      'Freelance & gig work 🚗\n\nYou work for yourself or multiple clients.\n\nFreedom and flexibility, but no guaranteed paycheck.\n\nNo employer benefits - you cover your own health insurance, taxes, retirement.\n\nRequires strong self-discipline and financial planning.',
      `Total compensation matters 💡\n\nSalary isn\'t the whole picture!\n\nHealth insurance, 401(k) match, paid time off, bonuses...\n\nA $60k job with great benefits can beat an $80k job with none.\n\nAlways evaluate the full package, not just the number.`,
    ],
    quiz: [
      { q: 'What is the main advantage of hourly pay over salary?', options: ['Hourly workers always earn more', 'Overtime hours are typically paid at a higher rate', 'Hourly pay comes with more benefits', 'Hourly pay is more prestigious'], correct: 1 },
      { q: 'What is a key risk of commission-based pay?', options: ['You work fewer hours', 'Income can vary significantly based on performance', 'You receive no base pay ever', 'You must pay your own taxes'], correct: 1 },
      { q: 'What is a major financial challenge for freelance workers?', options: ['They earn too much money', 'They must manage their own taxes, health insurance, and retirement', 'They cannot have a savings account', 'They are paid too frequently'], correct: 1 },
      { q: 'What does "total compensation" include beyond base salary?', options: ['Only bonuses', 'Benefits like health insurance, retirement match, and paid time off', 'Only stock options', 'Just the hourly rate multiplied by hours'], correct: 1 },
      { q: 'A salaried employee typically receives:', options: ['Pay only when they exceed their targets', 'A fixed amount per paycheck regardless of exact hours worked', 'Commission on every project completed', 'Pay only during certain months'], correct: 1 },
    ],
  },
  {
    id: 3, title: 'Reading Your Paycheck', icon: '🧾',
    content: [
      `Your paycheck tells a story 📖\n\nBut most people never actually read it.\n\nLet\'s break down what\'s on that pay stub - and why it matters.`,
      `Gross pay 💰\n\nThis is your total earnings before any deductions.\n\nIf you\'re paid $20/hr and worked 80 hours, gross pay = $1,600.\n\nIt\'s the "headline number" - but NOT what lands in your bank.`,
      'Net pay 🏦\n\nThis is what you actually take home.\n\nGross pay MINUS all taxes and deductions.\n\nAlso called "take-home pay."\n\nThis is the number you budget with!',
      'Pay periods 📅\n\nWeekly: 52 paychecks/year\n\nBi-weekly: 26 paychecks/year (most common)\n\nSemi-monthly: 24 paychecks/year\n\nMonthly: 12 paychecks/year\n\nKnowing your pay period helps you plan your cash flow.',
      `Year-to-date (YTD) figures 📊\n\nYour pay stub shows totals for the current paycheck AND cumulative totals.\n\nYTD helps you track annual earnings, taxes paid, and benefits used.\n\nVery useful when it\'s time to file taxes!`,
      'Direct deposit & payment methods 💳\n\nMost employers send pay directly to your bank account.\n\nThis is faster, safer, and easier to track than paper checks.\n\nSet up direct deposit ASAP when starting a new job!\n\nSome allow splitting between accounts - great for automating savings!',
    ],
    quiz: [
      { q: 'What is gross pay?', options: ['Your take-home pay after deductions', 'Your total earnings before any deductions', 'Only your base salary without bonuses', 'The amount withheld for taxes'], correct: 1 },
      { q: 'What is net pay?', options: ['Your gross pay plus overtime', 'Your earnings before taxes', 'Your take-home pay after all taxes and deductions', 'Your annual salary divided by 12'], correct: 2 },
      { q: 'How many paychecks does a bi-weekly pay schedule produce per year?', options: ['12', '24', '26', '52'], correct: 2 },
      { q: 'What does "YTD" on a pay stub stand for?', options: ['Your Total Deductions', 'Year-To-Date - the cumulative total since January 1', 'Yearly Tax Details', 'Your Take-home Dollars'], correct: 1 },
      { q: 'Why is direct deposit recommended over paper checks?', options: ['It earns you extra interest', 'It is faster, safer, and easier to track', 'It avoids all taxes', 'Employers require it by law'], correct: 1 },
    ],
  },
  {
    id: 4, title: 'Taxes & Deductions', icon: '📋',
    content: [
      `The gap between gross and net pay 😱\n\nFor many people, 20–35% of their paycheck disappears before they see it.\n\nWhere does it go? Taxes and deductions.\n\nLet\'s demystify this.`,
      'Federal income tax 🏛️\n\nThe U.S. uses a progressive tax system.\n\nHigher income = higher tax rate on additional dollars.\n\nBut your entire paycheck is NOT taxed at your top rate!\n\nOnly dollars above each threshold are taxed at that higher rate.',
      'FICA taxes 👴\n\nFICA = Federal Insurance Contributions Act\n\nSocial Security: 6.2% of your wages (up to an annual limit)\n\nMedicare: 1.45% of all wages\n\nTotal: 7.65% from your paycheck - your employer matches this!',
      'State & local taxes 🗺️\n\nMost states have their own income tax on top of federal.\n\nRates vary widely - some states have ZERO income tax!\n\n(Texas, Florida, Washington, Nevada...)\n\nLocal governments may also tax wages.',
      'Your W-4 form controls withholding 📝\n\nWhen you start a job, you fill out a W-4.\n\nThis tells your employer how much federal tax to withhold each paycheck.\n\nToo little withheld → big tax bill in April.\n\nToo much withheld → big refund (but you gave the government a free loan!)',
      'Pre-tax vs post-tax deductions 💡\n\nPre-tax deductions (401k, FSA, health premiums) reduce your taxable income → you pay less tax!\n\nPost-tax deductions (Roth 401k, some insurance) come out after taxes are applied.\n\nChoosing pre-tax deductions can save you hundreds per year!',
    ],
    quiz: [
      { q: 'What is FICA?', options: ['A federal agency that reviews your finances', 'Taxes for Social Security and Medicare funded by you and your employer', 'A type of retirement account', 'A state income tax program'], correct: 1 },
      { q: 'How does a progressive tax system work?', options: ['Everyone pays the same flat tax rate', 'Higher earners pay a higher rate on all their income', 'Higher earners pay a higher rate only on income above each threshold', 'Lower earners pay higher taxes'], correct: 2 },
      { q: 'What is the purpose of the W-4 form?', options: ['To apply for a job', 'To tell your employer how much federal tax to withhold from your paycheck', 'To report your income to the IRS directly', 'To set up direct deposit'], correct: 1 },
      { q: 'What is an advantage of pre-tax deductions?', options: ['They increase your gross pay', 'They reduce your taxable income, lowering your tax bill', 'They are optional and rarely worth it', 'They only benefit high earners'], correct: 1 },
      { q: 'What happens if your W-4 causes too little tax to be withheld?', options: ['You get a large refund', 'Your employer is penalized', 'You may owe a tax bill when you file in April', 'Nothing - withholding doesn\'t affect your annual taxes'], correct: 2 },
    ],
  },
  {
    id: 5, title: 'Benefits & Total Compensation', icon: '🏥',
    content: [
      'Your salary is just one piece of compensation 🧩\n\nEmployee benefits can easily be worth $10,000–$30,000+ per year.\n\nIgnoring them is leaving serious money on the table!',
      'Health insurance 🏥\n\nYour employer typically covers a large portion of the premium.\n\nYou pay the rest through payroll deductions.\n\nWithout employer coverage, the same plan could cost 3–4× more!\n\nAlways enroll unless you have better coverage elsewhere.',
      `Retirement accounts: 401(k) 🏦\n\nA 401(k) lets you invest pre-tax dollars for retirement.\n\nBut the REAL magic is employer matching:\n\n"We\'ll match 100% of your contributions up to 4% of salary."\n\nThat\'s FREE money. Always contribute at least enough to get the full match!`,
      'FSA and HSA accounts 💊\n\nFlexible Spending Account (FSA): use pre-tax dollars for medical/dental expenses.\n\nHealth Savings Account (HSA): similar, but rolls over year to year.\n\nHSAs are one of the best tax-advantaged accounts available.\n\nIf you have a high-deductible health plan, max your HSA!',
      `Other common benefits 📦\n\nPaid Time Off (PTO) - vacation, sick days\n\nLife & disability insurance - protection if you can\'t work\n\nEmployee Stock Purchase Plans (ESPP)\n\nTuition reimbursement - your employer pays for your education!\n\nCommuter benefits - pre-tax transit and parking`,
      `Evaluating a job offer 🔍\n\nDon\'t just compare salaries - compare total compensation.\n\nAdd up health insurance, retirement match, PTO value...\n\nA $70k job with $20k in benefits can beat a $90k job with nothing.\n\nAlways ask for the full benefits package before deciding!`,
    ],
    quiz: [
      { q: 'Why should you always contribute enough to get the full 401(k) employer match?', options: ['It is legally required', 'It is essentially free money added to your retirement savings', 'It reduces your income tax below zero', 'It automatically grows faster than other investments'], correct: 1 },
      { q: 'What is a key advantage of an HSA over an FSA?', options: ['FSA funds are always pre-tax; HSA funds are not', 'HSA funds roll over year to year; FSA funds typically do not', 'HSAs are only for dental expenses', 'FSAs have higher contribution limits'], correct: 1 },
      { q: 'How does employer-sponsored health insurance save you money?', options: ['The government subsidizes your individual premiums', 'Your employer covers a large share of the premium cost', 'You never pay a deductible', 'It replaces Medicare automatically'], correct: 1 },
      { q: 'What does evaluating "total compensation" help you do?', options: ['Negotiate a higher hourly rate only', 'Compare job offers more accurately by including the value of all benefits', 'Determine exactly how much you will owe in taxes', 'Calculate your net worth'], correct: 1 },
      { q: 'What is tuition reimbursement?', options: ['A government program for student loan forgiveness', 'A benefit where your employer pays for some or all of your education costs', 'A tax credit for going back to school', 'Money refunded if you overpaid for college'], correct: 1 },
    ],
  },
  {
    id: 6, title: 'Growing Your Income', icon: '📈',
    content: [
      `Your income isn\'t fixed 🚀\n\nIt\'s one of the most important levers in personal finance.\n\nAnd unlike cutting expenses, income has no ceiling.\n\nLet\'s explore how to grow it.`,
      'Skill development is the highest ROI investment 🎓\n\nLearning high-demand skills can dramatically increase your earning potential.\n\nCoding. Data analysis. Sales. Project management. Design.\n\nEven one new skill can open higher-paying roles.\n\nThe learning never stops for top earners!',
      'Negotiate your salary 🤝\n\nMost people never negotiate - and leave money on the table.\n\nResearch market rates on Glassdoor, LinkedIn, and Indeed.\n\nAsk confidently: "Based on my experience and the market, I was expecting $X."\n\nStudies show negotiators earn $5,000–$20,000 more over their careers!',
      `Ask for raises strategically 📊\n\nDon\'t just hope - build your case.\n\nTrack your achievements and their impact on the business.\n\n"I led the project that saved the company $50k" is powerful.\n\nTime it well: after a win, during review season, when the company is thriving.`,
      'Side hustles & additional income 💡\n\nFreelancing, consulting, tutoring, reselling...\n\nEven $200–$500/month extra changes the math completely.\n\nSide income accelerates debt payoff, savings, and investments.\n\nStart small. Keep costs low. Reinvest early profits.',
      `Passive income takes time - start now! 🌱\n\nDividend-paying investments. Rental income. Digital products.\n\nPassive income doesn\'t happen overnight.\n\nBut every dollar invested today builds toward income that works while you sleep.\n\nThe best time to start was yesterday.\n\nThe second best time is right now. 🚀`,
    ],
    quiz: [
      { q: 'Why does skill development have a high return on investment?', options: ['It is free in most cases', 'New skills can qualify you for significantly higher-paying opportunities', 'Employers are required to raise pay when you learn something new', 'It reduces the taxes you owe'], correct: 1 },
      { q: 'What is the main benefit of negotiating your starting salary?', options: ['It guarantees annual raises automatically', 'It can result in significantly higher lifetime earnings', 'It is required by federal law', 'It always leads to a promotion within a year'], correct: 1 },
      { q: 'What is the most effective strategy when asking for a raise?', options: ['Ask frequently regardless of timing', 'Threaten to quit if you don\'t get one', 'Document your achievements and their measurable impact on the company', 'Wait until you have worked exactly 5 years'], correct: 2 },
      { q: 'How can even a modest side hustle change your financial situation?', options: ['It replaces the need for a primary job', 'Extra income accelerates debt payoff, savings, and investment growth', 'It automatically qualifies you for tax exemptions', 'Side income is always tax-free'], correct: 1 },
      { q: 'What is a key characteristic of passive income?', options: ['It requires no initial effort or investment', 'It continues to generate income with minimal ongoing active work', 'It is always more than earned income', 'It can only come from real estate'], correct: 1 },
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

export default function IncomePaychecksSequentialPage() {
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
            <p style={{ color: '#6b7280', fontSize: 14, marginBottom: 8 }}>Income & Paychecks → {lesson.title}</p>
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
