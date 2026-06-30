import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import DashTopbar from '../components/layout/DashTopbar.jsx';
import { useAppContext } from '../context/AppContext.jsx';
import { ACTIONS } from '../context/appReducer.js';

const STORAGE_KEY = 'personalFinanceState';
const PAGE_KEY = 'pf-overview';
const MAX_HEARTS = 5;
const COIN_PER_CORRECT = 5;
const SKIP_COIN_PER_LESSON = 30;
const MASTERY_PASS_PCT = 0.6;

const LESSONS = [
  {
    id: 1, title: 'What Is Personal Finance?', icon: '🎯',
    content: [
      'Personal finance 💰 is how you manage your money and financial decisions.\n\nIt includes everything from earning 💼, spending 🛒, saving 🏦, and investing 📈.',
      'Think of personal finance as the art 🎨 + science 🧪 of making your money work for you 💪, instead of always working for money 😓.',
      'Every day, you make choices about money 🤔\n\nHow much to spend. How much to save. Where to invest.\n\nPersonal finance gives you the tools to make these choices wisely.',
      "Here's the thing: everyone's different 👥\n\nWhat works for your friend might not work for you. And that's okay! 👍\n\nUnderstanding the principles matters more than following rigid rules.",
      "Good news: personal finance isn't complicated 🎉\n\nYou don't need to be a math genius 🧮 or economics expert 📊\n\nJust learn a few key ideas and build good habits. That's it!",
    ],
    quiz: [
      { q: 'What is the primary focus of personal finance?', options: ['Making as much money as possible','Managing your money and financial decisions','Investing in the stock market','Avoiding spending money completely'], correct: 1 },
      { q: 'Why is personal finance considered "personal"?', options: ["Because you should never discuss money with others","Because everyone has the same financial goals","Because financial decisions should align with your unique goals and circumstances","Because it only involves your personal expenses"], correct: 2 },
      { q: 'What do you need to be good at personal finance?', options: ['A degree in economics','Advanced mathematics skills','Understanding of basic principles and good habits','A high income'], correct: 2 },
      { q: 'Personal finance involves making choices about:', options: ['Only your spending habits','Earning, spending, saving, and investing','Just your investment portfolio','Only your career decisions'], correct: 1 },
      { q: 'Which statement best describes personal finance?', options: ["It's only for wealthy people","It's too complicated for most people","It's about making your money work for you","It's only about cutting expenses"], correct: 2 },
    ],
  },
  {
    id: 2, title: 'Why Personal Finance Matters', icon: '💪',
    content: [
      'Money touches almost everything in your life 🏠\n\nWhere you live. What you eat. The opportunities you have.\n\nUnderstanding personal finance gives you control over these choices.',
      "Here's the truth: financial stress 😰 is everywhere.\n\nIt's one of the top causes of anxiety in adults.\n\nConstant worry about bills, emergencies, and the future.",
      `But here\'s the good news! 🎉\n\nLearning personal finance gives you a clear plan.\n\nAnd with a plan comes confidence. No more constant worry.`,
      `Good money skills create freedom ✨\n\nYou\'re not trapped in jobs you hate.\n\nYou can pursue passions. Take risks. Help others.\n\nYou build a safety net for life\'s challenges.`,
      "On the flip side? Ignoring money is dangerous 🚨\n\nPeople get trapped in debt. Can't retire. One emergency from disaster.\n\nMost of this is preventable with basic knowledge!",
      'Time is your superpower ⚡\n\nSmall decisions today become huge wins tomorrow.\n\nSaving $50 extra per month? That grows massively over decades.\n\nThe earlier you start, the better. Simple as that!',
    ],
    quiz: [
      { q: 'What is one of the leading causes of anxiety in adults?', options: ['Work deadlines','Financial stress','Social media','Traffic'], correct: 1 },
      { q: 'What does good personal finance create?', options: ['Guaranteed wealth','Freedom and options','Higher income automatically','Elimination of all financial risk'], correct: 1 },
      { q: 'Why does starting personal finance early matter?', options: ["You can spend more money when young","It's easier to learn when you're younger","Time allows for compound growth and bigger results","Older people can't learn personal finance"], correct: 2 },
      { q: 'What happens to people who ignore personal finance?', options: ['They always end up wealthy eventually','They often become trapped in debt and financial insecurity','Nothing significant','They automatically learn it later'], correct: 1 },
      { q: 'How does personal finance reduce stress?', options: ["By guaranteeing you'll never have problems","By giving you a clear plan and confidence","By helping you avoid thinking about money","By making money less important"], correct: 1 },
    ],
  },
  {
    id: 3, title: 'The Core Areas of Personal Finance', icon: '📊',
    content: [
      "Personal finance has five core areas 🖐️\n\nThink of them as five pillars holding up your financial life.\n\nLet's break them down one by one.",
      'First: Income 💵\n\nThis is money flowing in from your job, investments, side hustles.\n\nMore skills = more income. Simple math!',
      'Second: Spending 🛒\n\nHow you use your income. Rent, food, fun stuff.\n\nSmart spending = getting value without waste.',
      "Third: Saving 🏦\n\nMoney set aside for later. Emergency funds. Planned purchases.\n\nThis is your safety buffer against disasters!",
      "Fourth: Investing 📈\n\nPutting money to work so it grows over time.\n\nYes, there's some risk. But that's how wealth builds.\n\nThink long-term gains, not quick wins.",
      "Fifth: Protection 🛡️\n\nInsurance and risk management. Health, life, disability coverage.\n\nProtects everything you've built from unexpected disasters.",
      "Here's the key: they're all connected! 🔗\n\nYou can't just focus on one and ignore the rest.\n\nBalance all five = strong financial life.",
    ],
    quiz: [
      { q: 'How many core areas does personal finance typically include?', options: ['Three','Five','Seven','Ten'], correct: 1 },
      { q: 'What is the difference between saving and investing?', options: ["Saving is for emergencies, investing is for any purpose","Saving stores money safely, investing involves risk for potential growth","There is no difference","Investing is only for rich people"], correct: 1 },
      { q: 'Which area involves insurance and risk management?', options: ['Income','Spending','Investing','Protection'], correct: 3 },
      { q: 'Why should you focus on all five core areas?', options: ["They're required by law","They're interconnected and all contribute to financial health","You must master them in order","Each one takes exactly the same amount of time"], correct: 1 },
      { q: 'What is the starting point of all personal finance?', options: ['Protection','Investing','Income','Spending'], correct: 2 },
    ],
  },
  {
    id: 4, title: 'Needs vs Wants', icon: '🤔',
    content: [
      "One crucial skill: knowing needs from wants 🎯\n\nThis shapes every spending decision you make.\n\nLet's break it down.",
      "Needs = survival essentials 🏠\n\nFood. Shelter. Clothes. Healthcare. Transport to work.\n\nWithout these? You can't survive or earn money.\n\nThese are non-negotiable.",
      "Wants = quality of life boosters ✨\n\nRestaurants. Entertainment. New phones. Vacations. Designer stuff.\n\nNice to have, but you'll survive without them.",
      "Here's where it gets tricky! 😅\n\nThe line isn't always clear.\n\nYou need food, but do you need fancy restaurants?\n\nYou need clothes, but luxury brands?\n\nYou need transport, but a brand new car?\n\nBe honest with yourself!",
      'Many people play a mental trick 🧠\n\nThey say "I need a new phone" when theirs works fine.\n\nThey say "I need this vacation" when they mean "I really want it."\n\nThis leads to overspending and stress.',
      `Try this simple habit 💡\n\nBefore each purchase, ask: "Need or want?"\n\nIf it\'s a want, that\'s okay! You can still buy it.\n\nJust make sure needs come first. And it fits your budget.\n\nThis one habit transforms your money relationship!`,
    ],
    quiz: [
      { q: 'Which of the following is a NEED?', options: ['Streaming subscription','Designer clothing','Groceries for meals','Concert tickets'], correct: 2 },
      { q: 'Why is the needs vs wants distinction important?', options: ['Needs are always more expensive','It helps prioritize spending and avoid financial stress','Wants are always bad to purchase','Needs never change over time'], correct: 1 },
      { q: 'What makes identifying needs and wants challenging?', options: ['The distinction is always clear','Needs and wants are the same thing','The line between them can be blurry depending on context','Needs cost less than wants'], correct: 2 },
      { q: 'What should always take priority in your budget?', options: ['Entertainment','Wants','Needs','Savings for luxury items'], correct: 2 },
      { q: 'What habit can transform your relationship with money?', options: ['Avoiding all purchases','Asking "need or want?" before every purchase','Saving 100% of your income','Never tracking spending'], correct: 1 },
    ],
  },
  {
    id: 5, title: 'Setting Financial Goals', icon: '🎯',
    content: [
      "Goals are the foundation of financial success 🏗️\n\nWithout them, you're just drifting.\n\nWith them, every dollar has a purpose.",
      "Types of goals by time 🕐\n\nShort-term: 0-1 year (emergency fund, vacation)\n\nMedium-term: 1-5 years (car, home down payment)\n\nLong-term: 5+ years (retirement, college fund)",
      "Make goals SMART 🎯\n\nSpecific: 'Save $5,000' not 'save money'\n\nMeasurable: track progress\n\nAchievable: realistic for your situation\n\nRelevant: matters to you\n\nTime-bound: has a deadline",
      "Write your goals down ✍️\n\nPeople who write goals are 42% more likely to achieve them!\n\nPut them somewhere visible. Weekly reminders work wonders.",
      "Start with a 3-6 month emergency fund 🆘\n\nThis is your most important first goal.\n\nIt's the safety net that prevents setbacks from becoming disasters.\n\nOnce done, everything else gets easier!",
    ],
    quiz: [
      { q: 'What makes a financial goal "SMART"?', options: ['Simple, Meaningful, Automatic, Realistic, Timed','Specific, Measurable, Achievable, Relevant, Time-bound','Strategic, Motivating, Action-oriented, Rewarding, Tested','None of the above'], correct: 1 },
      { q: 'Which goal is considered most important to establish first?', options: ['Retirement savings','Emergency fund','Down payment for a home','Vacation fund'], correct: 1 },
      { q: 'How many months of expenses should an emergency fund cover?', options: ['1 month','3-6 months','12 months','24 months'], correct: 1 },
      { q: 'What is a medium-term financial goal?', options: ['Buying coffee tomorrow','Saving for retirement in 30 years','Saving for a car in 3 years','Paying this month\'s bills'], correct: 2 },
      { q: 'Why should you write down your financial goals?', options: ['It is legally required','Written goals are 42% more likely to be achieved','Banks require written goals','Writing makes goals more expensive'], correct: 1 },
    ],
  },
  {
    id: 6, title: 'Good vs Bad Money Habits', icon: '✨',
    content: [
      "Your habits shape your financial future 🎯\n\nMore than any single decision!\n\nSmall actions repeated = your financial reality.\n\nLet's break down what works and what doesn't.",
      "Good habits build wealth 💪\n\nPay yourself first = save before spending on anything else.\n\nTrack spending = see where money actually goes.\n\nLive below your means = create room to save and invest.\n\nKeep learning = make better decisions for life!",
      "Bad habits destroy wealth 🚨\n\nImpulse buying = regret and unused stuff.\n\nCredit card debt = massive interest costs.\n\nLifestyle inflation = spending more as you earn more.\n\nIgnoring finances = problems get worse, not better.",
      "But here's the good news! 🎉\n\nHabits can change. You don't need to fix everything overnight.\n\nStart with ONE good habit.\n\nMaybe track spending for a month 📊\n\nMaybe auto-save $50 per paycheck 💵\n\nSmall changes compound, just like money!",
      "The challenge? Bad habits are comfortable 😅\n\nThey're easy. They're the default path.\n\nYou'll slip up sometimes. That's normal!\n\nThe key: recognize bad habits. Understand their cost.\n\nThen consciously replace them with good ones.",
      "You don't need perfection ✨\n\nJust more good habits than bad ones.\n\nFocus on improving that ratio.\n\nYour financial life will transform over time!",
    ],
    quiz: [
      { q: 'What does "paying yourself first" mean?', options: ['Buying things for yourself before others','Setting aside savings before spending on other things','Taking your paycheck in cash','Paying bills before going to work'], correct: 1 },
      { q: 'What is lifestyle inflation?', options: ['The rising cost of living','When prices increase due to government policy','Spending more every time you earn more','Inflation that only affects luxury items'], correct: 2 },
      { q: 'Why is tracking your spending valuable?', options: ["It's required by law","It helps you understand where money goes and identify waste","Banks require it","It automatically saves you money"], correct: 1 },
      { q: "What's the best way to change bad money habits?", options: ['Change everything at once','Ignore them and hope they go away','Start with one good habit and build from there','Wait until you have more money'], correct: 2 },
      { q: 'What determines your financial future more than any single decision?', options: ['Your starting salary','Where you live','Your habits repeated over time','Market performance'], correct: 2 },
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
      coins: typeof p.coins === 'number' ? p.coins : 0,
      coinsMigrated: Boolean(p.coinsMigrated),
      hearts: typeof p.hearts === 'number' ? p.hearts : MAX_HEARTS,
    };
  } catch (_) { return null; }
}

function persistState(currentLessonIdx, completedLessons, hearts, coinsMigrated) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({
      currentLessonIndex: currentLessonIdx,
      completedLessons: Array.from(completedLessons),
      coinsMigrated,
    }));
  } catch (_) {}
}

// ─── Mastery quiz generation ────────────────────────────────────────────────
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

export default function PersonalFinanceSequentialPage() {
  const navigate = useNavigate();
  const { state, dispatch } = useAppContext();
  const tokens = state.profile.tokens || 0;
  const hearts = state.profile.hearts ?? MAX_HEARTS;
  const maxHearts = state.profile.maxHearts ?? MAX_HEARTS;

  const [initialized, setInitialized] = useState(false);
  const [currentLessonIdx, setCurrentLessonIdx] = useState(0);
  const [completedLessons, setCompletedLessons] = useState(new Set());
  const [coinsMigrated, setCoinsMigrated] = useState(false);

  // view: 'overview' | 'slideshow' | 'quiz' | 'lockout'
  const [view, setView] = useState('overview');
  const [slideIdx, setSlideIdx] = useState(0);

  // regular quiz state
  const [quizQIdx, setQuizQIdx] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [quizScore, setQuizScore] = useState(0);
  const [quizDone, setQuizDone] = useState(false);
  const [heartShopOpen, setHeartShopOpen] = useState(false);
  const [selectedHeartQty, setSelectedHeartQty] = useState(1);

  // ── mastery skip state ──────────────────────────────────────────────────
  // phase: null | 'popup' | 'quiz' | 'result'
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
    persistState(currentLessonIdx, completedLessons, hearts, coinsMigrated);
  }, [initialized, currentLessonIdx, completedLessons, hearts, coinsMigrated]);

  // First incomplete lesson index (progress head)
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
    setCurrentLessonIdx(idx);
    setView('overview');
  }

  // ── Mastery quiz handlers ───────────────────────────────────────────────
  function startMasteryQuiz() {
    setMastery(m => ({ ...m, phase: 'quiz' }));
  }

  function handleMasteryAnswer(optIdx) {
    if (mastery.selectedAnswer !== null) return;
    const q = mastery.questions[mastery.qIdx];
    const isCorrect = optIdx === q.correct;
    let newHearts = hearts;

    if (!isCorrect) {
      newHearts = Math.max(0, hearts - 1);
      dispatch({ type: 'ADJUST_HEARTS', payload: { amount: -1 } });
    }

    const newScore = mastery.score + (isCorrect ? 1 : 0);
    setMastery(m => ({ ...m, selectedAnswer: optIdx, score: newScore }));

    if (newHearts === 0) {
      setTimeout(() => {
        setMastery(null);
        setView('lockout');
      }, 1200);
    }
  }

  function nextMasteryQuestion() {
    const { qIdx, questions, score, targetIdx, progressIdx, maxReward } = mastery;

    if (qIdx < questions.length - 1) {
      setMastery(m => ({ ...m, qIdx: m.qIdx + 1, selectedAnswer: null }));
      return;
    }

    // Quiz complete - evaluate
    const pct = score / questions.length;
    const passed = pct >= MASTERY_PASS_PCT;
    const jumpDistance = targetIdx - progressIdx;
    const coinsEarned = passed ? Math.round(maxReward * pct) : 0;

    if (passed) {
      // Unlock all lessons from progressIdx up to (not including) targetIdx
      const newCompleted = new Set(completedLessons);
      for (let i = progressIdx; i < targetIdx; i++) {
        newCompleted.add(LESSONS[i].id);
      }
      setCompletedLessons(newCompleted);
      setCurrentLessonIdx(targetIdx);
      dispatch({ type: ACTIONS.CLAIM_SEQUENTIAL_REWARD, payload: { key: `${PAGE_KEY}::mastery-${progressIdx}-${targetIdx}`, tokens: coinsEarned, xp: score * 12 } });
    }

    setMastery(m => ({
      ...m,
      phase: 'result',
      done: true,
      passed,
      coinsEarned,
      pct: Math.round(pct * 100),
    }));
  }

  function closeMastery() {
    if (mastery?.passed) {
      setView('overview');
    }
    setMastery(null);
  }

  // ── Regular quiz handlers ───────────────────────────────────────────────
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

    if (view === 'lockout') {
      setView('quiz');
    }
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

  // ─── RENDER ──────────────────────────────────────────────────────────────
  return (
    <div style={{ background: '#f4f6f9', minHeight: '100vh', fontFamily: "'Inter', sans-serif" }}>
      <DashTopbar />

      {heartShopOpen && (
        <div
          onClick={() => setHeartShopOpen(false)}
          style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.45)', zIndex: 350, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 24 }}
        >
          <div
            onClick={e => e.stopPropagation()}
            style={{ background: '#fff', borderRadius: 20, padding: 28, width: '100%', maxWidth: 460, boxShadow: '0 24px 64px rgba(0,0,0,.22)' }}
          >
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

            <div style={{ background: '#f9fafb', border: '1px solid #e5e7eb', borderRadius: 14, padding: 14, marginBottom: 18, textAlign: 'center', color: '#374151', fontWeight: 700 }}>
              1 Heart = 5 Tokens
            </div>

            {hearts >= maxHearts ? (
              <div style={{ background: '#f0fdf4', border: '1px solid #bbf7d0', borderRadius: 14, padding: 14, color: '#166534', textAlign: 'center', fontWeight: 700, marginBottom: 18 }}>
                Your hearts are already full.
              </div>
            ) : (
              <>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(88px, 1fr))', gap: 10, marginBottom: 18 }}>
                  {Array.from({ length: heartsNeeded }, (_, i) => i + 1).map(qty => {
                    const disabled = tokens < qty * 5;
                    const selected = selectedHeartQty === qty;
                    return (
                      <button
                        key={qty}
                        onClick={() => !disabled && setSelectedHeartQty(qty)}
                        disabled={disabled}
                        style={{
                          borderRadius: 12,
                          padding: '12px 10px',
                          border: selected ? '2px solid #2563eb' : '1px solid #d1d5db',
                          background: selected ? '#eff6ff' : '#fff',
                          color: disabled ? '#9ca3af' : '#111827',
                          cursor: disabled ? 'not-allowed' : 'pointer',
                          fontWeight: 700
                        }}
                      >
                        <div>{qty} ❤️</div>
                        <div style={{ fontSize: 12, marginTop: 4 }}>{qty * 5} tokens</div>
                      </button>
                    );
                  })}
                </div>

                {tokens < 5 && (
                  <div style={{ background: '#fef2f2', border: '1px solid #fecaca', borderRadius: 14, padding: 12, color: '#991b1b', textAlign: 'center', fontWeight: 600, marginBottom: 18 }}>
                    Not enough tokens to buy hearts.
                  </div>
                )}
              </>
            )}

            <div style={{ display: 'flex', gap: 10 }}>
              <button
                onClick={() => setHeartShopOpen(false)}
                style={{ flex: 1, padding: '13px 0', background: '#f3f4f6', border: '1px solid #e5e7eb', borderRadius: 12, fontWeight: 700, color: '#374151', cursor: 'pointer' }}
              >
                Cancel
              </button>
              <button
                onClick={() => buyHearts(selectedHeartQty)}
                disabled={hearts >= maxHearts || maxAffordableHearts <= 0}
                style={{
                  flex: 1.2,
                  padding: '13px 0',
                  background: hearts >= maxHearts || maxAffordableHearts <= 0 ? '#d1d5db' : 'linear-gradient(135deg,#f59e0b,#fbbf24)',
                  border: 'none',
                  borderRadius: 12,
                  fontWeight: 800,
                  color: '#fff',
                  cursor: hearts >= maxHearts || maxAffordableHearts <= 0 ? 'not-allowed' : 'pointer'
                }}
              >
                Buy {selectedHeartQty} Heart{selectedHeartQty > 1 ? 's' : ''} ({selectedHeartQty * 5} tokens)
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ── Slideshow overlay ── */}
      {view === 'slideshow' && (
        <div style={{ position: 'fixed', inset: 0, background: 'linear-gradient(180deg,#5b7cfa 0%,#4a5fd9 100%)', zIndex: 200, display: 'flex', flexDirection: 'column' }}>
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
                <div style={{ fontSize: 64, marginBottom: 24 }}>🎯</div>
                <p style={{ color: '#fff', fontSize: '1.4rem', fontWeight: 700, marginBottom: 24 }}>Ready to test what you learned?</p>
                <button onClick={startQuiz} style={{ background: '#fff', color: '#5b7cfa', border: 'none', borderRadius: 12, padding: '16px 48px', fontSize: '1.1rem', fontWeight: 700, cursor: 'pointer' }}>Take the Quiz →</button>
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

      {/* ── Regular quiz overlay ── */}
      {view === 'quiz' && (
        <div style={{ position: 'fixed', inset: 0, background: 'linear-gradient(180deg,#1e3a5f 0%,#0f2847 100%)', zIndex: 200, display: 'flex', flexDirection: 'column' }}>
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
                <p style={{ color: 'rgba(255,255,255,.75)', fontSize: '0.9rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: 1, marginBottom: 16 }}>
                  Question {quizQIdx + 1} of {lesson.quiz.length}
                </p>
                <h2 style={{ color: '#fff', fontSize: 'clamp(1.2rem,3vw,1.6rem)', fontWeight: 700, marginBottom: 32, lineHeight: 1.4 }}>
                  {lesson.quiz[quizQIdx].q}
                </h2>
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
                  <button onClick={nextQuestion} style={{ marginTop: 28, background: '#fff', color: '#1e3a5f', border: 'none', borderRadius: 12, padding: '14px 48px', fontSize: '1rem', fontWeight: 700, cursor: 'pointer', display: 'block', margin: '28px auto 0' }}>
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
                  <button onClick={nextLesson} style={{ background: '#fff', color: '#1e3a5f', border: 'none', borderRadius: 10, padding: '12px 24px', fontWeight: 700, cursor: 'pointer' }}>
                    {currentLessonIdx < LESSONS.length - 1 ? 'Next Lesson →' : 'Back to Dashboard'}
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* ── Lockout overlay ── */}
      {view === 'lockout' && (
        <div style={{ position: 'fixed', inset: 0, background: '#f9fafb', zIndex: 200, display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', textAlign: 'center', padding: 24 }}>
          <div style={{ fontSize: 80, opacity: .4, marginBottom: 24 }}>💔</div>
          <h2 style={{ fontSize: 28, color: '#111827', marginBottom: 12 }}>Out of Hearts!</h2>
          <p style={{ color: '#6b7280', fontSize: 16, marginBottom: 32 }}>You've run out of hearts. Earn more coins and try again.</p>
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', justifyContent: 'center' }}>
            {tokens >= 5 && hearts < maxHearts && (
              <button onClick={openHeartShop}
                style={{ background: '#fbbf24', color: '#fff', border: 'none', borderRadius: 10, padding: '12px 24px', fontWeight: 700, cursor: 'pointer' }}>
                Buy 1 Heart (5 🪙)
              </button>
            )}
            <button onClick={startQuiz} style={{ background: '#3b82f6', color: '#fff', border: 'none', borderRadius: 10, padding: '12px 24px', fontWeight: 700, cursor: 'pointer' }}>Retry</button>
            <button onClick={goToDashboard} style={{ background: '#f3f4f6', color: '#374151', border: '1px solid #e5e7eb', borderRadius: 10, padding: '12px 24px', fontWeight: 600, cursor: 'pointer' }}>← Dashboard</button>
          </div>
        </div>
      )}

      {/* ══════════════════════════════════════════════════════════
          MASTERY SKIP OVERLAYS
      ══════════════════════════════════════════════════════════ */}

      {/* ── Mastery popup ── */}
      {mastery?.phase === 'popup' && (
        <div
          onClick={() => setMastery(null)}
          style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.55)', zIndex: 300, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 24 }}
        >
          <div onClick={e => e.stopPropagation()} style={{ background: '#fff', borderRadius: 20, padding: 32, maxWidth: 480, width: '100%', boxShadow: '0 24px 64px rgba(0,0,0,0.22)', animation: 'fadeIn .25s ease' }}>

            {/* Header */}
            <div style={{ textAlign: 'center', marginBottom: 24 }}>
              <div style={{ fontSize: 48, marginBottom: 10 }}>🚀</div>
              <h2 style={{ fontSize: 22, fontWeight: 800, color: '#111827', marginBottom: 6 }}>Ready to Jump Ahead?</h2>
              <p style={{ color: '#6b7280', fontSize: 14, lineHeight: 1.5 }}>
                You're skipping <strong style={{ color: '#374151' }}>{mastery.jumpDistance} {mastery.jumpDistance === 1 ? 'section' : 'sections'}</strong>.
                Prove you know the material with a quick mastery check.
              </p>
            </div>

            {/* What's covered */}
            <div style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: 12, padding: 16, marginBottom: 14 }}>
              <p style={{ fontSize: 13, fontWeight: 700, color: '#475569', marginBottom: 8, textTransform: 'uppercase', letterSpacing: 0.5 }}>What we'll cover</p>
              <ul style={{ margin: 0, paddingLeft: 20 }}>
                {Array.from({ length: mastery.jumpDistance }, (_, i) => (
                  <li key={i} style={{ color: '#374151', fontSize: 14, marginBottom: 4 }}>
                    {LESSONS[mastery.progressIdx + i]?.title}
                  </li>
                ))}
              </ul>
            </div>

            {/* Reward */}
            <div style={{ background: 'linear-gradient(135deg,#fef3c7,#fde68a)', border: '1px solid #fcd34d', borderRadius: 12, padding: 14, marginBottom: 14, textAlign: 'center' }}>
              <p style={{ fontWeight: 700, color: '#92400e', fontSize: 15 }}>
                🪙 Earn up to <strong>{mastery.maxReward} coins</strong> for skipping ahead!
              </p>
              <p style={{ fontSize: 12, color: '#b45309', marginTop: 3 }}>
                {mastery.questions.length} questions · need {Math.round(MASTERY_PASS_PCT * 100)}%+ to pass
              </p>
            </div>

            {/* Warning */}
            <div style={{ background: '#fef2f2', border: '1px solid #fecaca', borderRadius: 12, padding: 12, marginBottom: 24 }}>
              <p style={{ color: '#991b1b', fontSize: 13, fontWeight: 600 }}>
                ⚠️ Wrong answers cost hearts. This is a high-stakes check.
              </p>
            </div>

            {/* Actions */}
            <div style={{ display: 'flex', gap: 10 }}>
              <button
                onClick={() => setMastery(null)}
                style={{ flex: 1, padding: '13px 0', background: '#f3f4f6', border: '1px solid #e5e7eb', borderRadius: 10, fontWeight: 600, cursor: 'pointer', color: '#374151', fontSize: 14 }}
              >
                Not Right Now
              </button>
              <button
                onClick={startMasteryQuiz}
                style={{ flex: 1.4, padding: '13px 0', background: 'linear-gradient(135deg,#3b82f6,#2563eb)', border: 'none', borderRadius: 10, fontWeight: 700, cursor: 'pointer', color: '#fff', fontSize: 14 }}
              >
                Start Mastery Check →
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ── Mastery quiz overlay ── */}
      {mastery?.phase === 'quiz' && (
        <div style={{ position: 'fixed', inset: 0, background: 'linear-gradient(180deg,#1e1b4b 0%,#312e81 100%)', zIndex: 300, display: 'flex', flexDirection: 'column' }}>
          {/* Progress bar */}
          <div style={{ height: 4, background: 'rgba(255,255,255,.15)' }}>
            <div style={{ height: '100%', background: '#a5b4fc', width: `${((mastery.qIdx + 1) / mastery.questions.length) * 100}%`, transition: 'width .3s' }} />
          </div>

          {/* Header */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 20px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <button onClick={() => setMastery(null)} style={{ background: 'rgba(255,255,255,.15)', border: 'none', color: '#fff', borderRadius: '50%', width: 36, height: 36, cursor: 'pointer', fontSize: 18 }}>×</button>
              <span style={{ background: 'rgba(165,180,252,.25)', borderRadius: 20, padding: '5px 14px', color: '#c7d2fe', fontSize: 13, fontWeight: 700 }}>🚀 MASTERY CHECK</span>
            </div>
            <div style={{ display: 'flex', gap: 10 }}>
              <span style={{ background: 'rgba(255,255,255,.15)', borderRadius: 20, padding: '6px 14px', color: '#fff', fontWeight: 700 }}>🪙 {tokens}</span>
              <span style={{ background: 'rgba(255,255,255,.15)', borderRadius: 20, padding: '6px 14px', color: '#fff', fontWeight: 700 }}>❤️ {hearts}</span>
            </div>
          </div>

          {/* Question */}
          <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px 24px' }}>
            <div style={{ maxWidth: 700, width: '100%' }}>
              <p style={{ color: 'rgba(199,210,254,.8)', fontSize: '0.82rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: 1, marginBottom: 6 }}>
                From: {mastery.questions[mastery.qIdx]?.fromTitle}
              </p>
              <p style={{ color: 'rgba(255,255,255,.6)', fontSize: '0.9rem', fontWeight: 600, marginBottom: 16 }}>
                Question {mastery.qIdx + 1} of {mastery.questions.length}
              </p>
              <h2 style={{ color: '#fff', fontSize: 'clamp(1.15rem,3vw,1.55rem)', fontWeight: 700, marginBottom: 28, lineHeight: 1.4 }}>
                {mastery.questions[mastery.qIdx]?.q}
              </h2>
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
                <button onClick={nextMasteryQuestion}
                  style={{ marginTop: 28, background: '#a5b4fc', color: '#1e1b4b', border: 'none', borderRadius: 12, padding: '14px 48px', fontSize: '1rem', fontWeight: 700, cursor: 'pointer', display: 'block', margin: '28px auto 0' }}>
                  {mastery.qIdx < mastery.questions.length - 1 ? 'Next Question →' : 'See Results'}
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ── Mastery result overlay ── */}
      {mastery?.phase === 'result' && (
        <div style={{ position: 'fixed', inset: 0, background: mastery.passed ? 'linear-gradient(180deg,#14532d,#166534)' : 'linear-gradient(180deg,#7f1d1d,#991b1b)', zIndex: 300, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 24 }}>
          <div style={{ maxWidth: 480, width: '100%', textAlign: 'center' }}>
            <div style={{ fontSize: 80, marginBottom: 16 }}>{mastery.passed ? '🎉' : '😔'}</div>
            <h2 style={{ color: '#fff', fontSize: '1.9rem', fontWeight: 800, marginBottom: 8 }}>
              {mastery.passed ? 'Mastery Achieved!' : 'Not Quite There'}
            </h2>
            <p style={{ color: 'rgba(255,255,255,.85)', fontSize: '1.1rem', marginBottom: 6 }}>
              {mastery.score}/{mastery.questions.length} correct ({mastery.pct}%)
            </p>
            {mastery.passed ? (
              <>
                <p style={{ color: 'rgba(255,255,255,.8)', marginBottom: 8 }}>
                  You skipped <strong>{mastery.jumpDistance} {mastery.jumpDistance === 1 ? 'section' : 'sections'}</strong> ahead!
                </p>
                <div style={{ background: 'rgba(255,255,255,.15)', borderRadius: 14, padding: '14px 24px', marginBottom: 28, display: 'inline-block' }}>
                  <p style={{ color: '#fde68a', fontWeight: 800, fontSize: '1.3rem' }}>🪙 +{mastery.coinsEarned} coins earned!</p>
                </div>
              </>
            ) : (
              <p style={{ color: 'rgba(255,255,255,.8)', marginBottom: 28 }}>
                Need {Math.round(MASTERY_PASS_PCT * 100)}%+ to skip ahead. Keep studying and try again!
              </p>
            )}
            <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
              {!mastery.passed && (
                <button
                  onClick={() => {
                    const questions = generateMasteryQuestions(mastery.progressIdx, mastery.targetIdx);
                    setMastery(m => ({ ...m, phase: 'quiz', questions, qIdx: 0, selectedAnswer: null, score: 0, done: false }));
                  }}
                  style={{ background: 'rgba(255,255,255,.2)', border: '2px solid rgba(255,255,255,.4)', color: '#fff', borderRadius: 10, padding: '12px 24px', fontWeight: 600, cursor: 'pointer' }}
                >
                  Try Again
                </button>
              )}
              <button onClick={closeMastery}
                style={{ background: '#fff', color: mastery.passed ? '#166534' : '#991b1b', border: 'none', borderRadius: 10, padding: '12px 28px', fontWeight: 700, cursor: 'pointer' }}>
                {mastery.passed ? `Go to ${LESSONS[mastery.targetIdx]?.title} →` : 'Back to Course'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ── Main layout ── */}
      <div style={{ maxWidth: 1400, margin: '20px auto 0', display: 'grid', gridTemplateColumns: '320px 1fr', gap: 20, padding: '0 20px 20px', height: 'calc(100vh - 96px)' }}>

        {/* Sidebar */}
        <div style={{ background: '#fff', borderRadius: 12, padding: 24, boxShadow: '0 2px 8px rgba(0,0,0,.08)', border: '1px solid #e5e7eb', overflowY: 'auto' }}>
          <button onClick={goToDashboard} style={{ width: '100%', marginBottom: 16, padding: '10px 16px', background: '#f3f4f6', border: '1px solid #e5e7eb', borderRadius: 8, cursor: 'pointer', fontWeight: 600, color: '#374151' }}>
            ← Back to Dashboard
          </button>

          {/* Coin display */}
          <div style={{ background: 'linear-gradient(135deg,#fbbf24,#f59e0b)', borderRadius: 10, padding: 16, marginBottom: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10, boxShadow: '0 2px 8px rgba(245,158,11,.3)' }}>
            <span style={{ fontSize: 28 }}>🪙</span>
            <span style={{ color: '#fff', fontSize: 22, fontWeight: 700 }}>{tokens}</span>
          </div>

          {/* Heart display */}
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

            return (
              <div
                key={l.id}
                onClick={() => selectLesson(idx)}
                style={{
                  display: 'flex', alignItems: 'center', padding: '12px 16px', marginBottom: 8,
                  borderRadius: 8, cursor: 'pointer', transition: 'all .2s',
                  background: isActive ? '#3b82f6' : st === 'completed' ? '#f0fdf4' : '#f9fafb',
                  border: `1px solid ${isActive ? '#3b82f6' : st === 'completed' ? '#d1fae5' : 'transparent'}`,
                  color: isActive ? '#fff' : '#374151',
                  position: 'relative',
                }}
              >
                {/* State badge */}
                <div style={{
                  width: 32, height: 32, borderRadius: '50%', flexShrink: 0, marginRight: 12,
                  display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14, fontWeight: 700,
                  background: isActive ? 'rgba(255,255,255,.25)' : st === 'completed' ? '#10b981' : '#e5e7eb',
                  color: isActive ? '#fff' : st === 'completed' ? '#fff' : '#6b7280',
                }}>
                  {st === 'completed' ? '✓' : idx + 1}
                </div>

                <div style={{ flex: 1, minWidth: 0 }}>
                  <p style={{ margin: 0, fontWeight: 600, fontSize: 14, lineHeight: 1.3 }}>{l.title}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Main content panel */}
        <div style={{ background: '#fff', borderRadius: 12, padding: 40, boxShadow: '0 2px 8px rgba(0,0,0,.08)', border: '1px solid #e5e7eb', overflowY: 'auto' }}>
          <div style={{ height: 6, background: '#f3f4f6', borderRadius: 3, marginBottom: 32, overflow: 'hidden' }}>
            <div style={{ height: '100%', background: '#3b82f6', width: `${(completedLessons.size / LESSONS.length) * 100}%`, transition: 'width .4s', borderRadius: 3 }} />
          </div>
          <div style={{ animation: 'fadeIn .4s ease' }}>
            <p style={{ color: '#6b7280', fontSize: 14, marginBottom: 8 }}>Personal Finance → {lesson.title}</p>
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
              <button onClick={startSlideshow} style={{ background: '#3b82f6', color: '#fff', border: 'none', borderRadius: 8, padding: '13px 28px', fontSize: 16, fontWeight: 600, cursor: 'pointer' }}>
                {completedLessons.has(lesson.id) ? '▶ Review Lesson' : '▶ Start Lesson'}
              </button>
              {completedLessons.has(lesson.id) && (
                <button onClick={startQuiz} style={{ background: '#f3f4f6', color: '#374151', border: '1px solid #e5e7eb', borderRadius: 8, padding: '13px 28px', fontSize: 16, fontWeight: 600, cursor: 'pointer' }}>
                  Retake Quiz
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
