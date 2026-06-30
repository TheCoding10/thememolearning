import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import DashTopbar from '../components/layout/DashTopbar.jsx';
import { useAppContext } from '../context/AppContext.jsx';
import { ACTIONS } from '../context/appReducer.js';

const STORAGE_KEY = 'moneyMindsetState';
const PAGE_KEY = 'pf-money-mindset';
const MAX_HEARTS = 5;
const COIN_PER_CORRECT = 5;
const SKIP_COIN_PER_LESSON = 30;
const MASTERY_PASS_PCT = 0.6;

const LESSONS = [
  {
    id: 1, title: 'What Is Money Mindset?', icon: '🧠',
    content: [
      'Your money mindset 🧠 is the set of beliefs, attitudes, and feelings you hold about money.\n\nIt shapes every financial decision you make - often without you even realizing it.',
      'Think of mindset as the lens 🔍 through which you see money.\n\nTwo people can earn the same salary...\n\nOne builds wealth. One stays broke.\n\nThe difference? Their mindset!',
      `Money mindset forms early 👶\n\nMessages from childhood. What your parents said. What you saw.\n\n"Money doesn\'t grow on trees" 🌳\n\n"Rich people are greedy" 💰\n\n"We could never afford that" 😔\n\nThese become your money blueprint.`,
      `There are two major money mindsets 🎭\n\nScarcity mindset: "There\'s never enough. I\'ll lose what I have."\n\nAbundance mindset: "There are enough resources. I can create more."\n\nYour default mindset powerfully shapes your choices.`,
      `Here\'s the great news 🎉\n\nMindset isn\'t fixed! It can be changed.\n\nAwareness is step one.\n\nOnce you see your money beliefs clearly, you can rewrite the ones that hold you back!`,
    ],
    quiz: [
      { q: 'What is a money mindset?', options: ['A budgeting spreadsheet', 'Your beliefs, attitudes, and feelings about money', 'A financial plan for the future', 'The amount of money you currently have'], correct: 1 },
      { q: 'When does money mindset typically begin forming?', options: ['In college when you get your first job', 'When you open your first bank account', 'During childhood through family messages and experiences', 'Only after experiencing financial hardship'], correct: 2 },
      { q: 'What is the scarcity mindset?', options: ['Believing there\'s never enough and fear of losing what you have', 'Believing money is easy to make', 'Only spending on necessities', 'Saving every dollar you earn'], correct: 0 },
      { q: 'Can money mindset be changed?', options: ['No, it\'s determined by genetics', 'Only by earning more money', 'Yes, through awareness and deliberate effort', 'Only in childhood'], correct: 2 },
      { q: 'Why can two people with identical incomes have very different financial outcomes?', options: ['One is luckier', 'Differences in their money mindset shape their decisions', 'One works harder', 'Geographic location'], correct: 1 },
    ],
  },
  {
    id: 2, title: 'The Psychology of Spending', icon: '🛍️',
    content: [
      'Why do we spend money? 🤔\n\nRarely just for the thing itself.\n\nWe spend for emotion, identity, status, comfort.\n\nUnderstanding why you spend is more powerful than any budget.',
      `Emotional spending 😢➡️🛒\n\nYou\'re stressed? You shop.\n\nYou\'re bored? You scroll and buy.\n\nYou\'re celebrating? You splurge.\n\nEmotions hijack your wallet without you noticing!`,
      `The dopamine hit 🧪\n\nBuying something triggers dopamine - the brain\'s reward chemical.\n\nThat excitement before a purchase? That\'s dopamine peaking.\n\nAfter the purchase? It drops. That\'s why the thrill fades fast.\n\nYou\'re chasing a feeling, not the product.`,
      `Social comparison spending 📱\n\nSeeing others\' lifestyles triggers buying.\n\nInstagram. TikTok. Your neighbor\'s new car.\n\nWe buy to feel equal or superior to others.\n\nThis is comparing your insides to their highlight reel 🎬`,
      'Marketers know your psychology! 🎯\n\nSales create urgency. "Limited time only!"\n\nAnchoring: showing a $500 item next to a $1,000 one makes it seem cheap.\n\nFree shipping thresholds trick you into spending more.\n\nKnowing these tactics = powerful protection!',
      'The fix? Pause before you purchase ⏸️\n\n24-hour rule: Wait a day before non-essential buys.\n\nAsk: Why do I REALLY want this?\n\nIs it emotion? Status? Or genuine value?\n\nThis one habit saves thousands per year 💸',
    ],
    quiz: [
      { q: 'What brain chemical is responsible for the excitement of buying something?', options: ['Serotonin', 'Dopamine', 'Cortisol', 'Adrenaline'], correct: 1 },
      { q: 'What is emotional spending?', options: ['Buying things that make logical sense', 'Shopping to process or avoid emotions like stress or boredom', 'Feeling happy after a good purchase', 'Only spending money when you feel certain'], correct: 1 },
      { q: 'Why does post-purchase excitement fade so quickly?', options: ['The product is usually defective', 'Dopamine peaks before the purchase and drops after', 'You realize you spent too much', 'The novelty wears off after a week'], correct: 1 },
      { q: 'What is the 24-hour rule for spending?', options: ['Only shop during business hours', 'Return anything within 24 hours if you regret it', 'Wait a day before making non-essential purchases', 'Spend no more than 24% of your income'], correct: 2 },
      { q: 'How does social media impact spending behavior?', options: ['It has no effect on spending', 'It encourages saving by showing frugal lifestyles', 'It triggers social comparison that drives unnecessary purchases', 'It only affects teenagers'], correct: 2 },
    ],
  },
  {
    id: 3, title: 'Cognitive Biases & Money', icon: '🔀',
    content: [
      `Your brain takes mental shortcuts 🧠\n\nThese shortcuts - called cognitive biases - make life easier.\n\nBut they also cause expensive financial mistakes!\n\nLet\'s expose the biggest ones.`,
      `Loss aversion 😨\n\nLosing $100 feels TWICE as bad as gaining $100 feels good.\n\nThis makes us keep bad investments too long.\n\n"I\'ll sell when I break even" - even as it keeps falling.\n\nFear of loss overrides rational thinking!`,
      'Present bias ⏰\n\nWe strongly prefer rewards NOW over larger rewards LATER.\n\n$100 today vs $150 in a year? Most people take the $100!\n\nThis is why saving is hard. The future feels abstract.\n\nBut the future you is counting on present you 🙏',
      'Anchoring 🪝\n\nThe first number we see becomes our reference point.\n\n"Was $500, now $200!" feels like a deal - even if $200 is still overpriced.\n\nRetailers use this everywhere.\n\nAlways ask: Is this genuinely a good price?',
      'Confirmation bias 🔍\n\nWe seek information that confirms what we already believe.\n\nThink crypto will crash? You only read articles saying so.\n\nThink a stock will soar? You ignore all warnings.\n\nThis leads to poor investment decisions.',
      'The fix: slow down! 🐢\n\nBiases thrive on fast, automatic thinking.\n\nBefore big financial decisions:\n\nWrite out pros AND cons.\n\nSeek opinions that challenge yours.\n\nSleep on it.\n\nDeliberate thinking beats biased thinking every time!',
    ],
    quiz: [
      { q: 'What is loss aversion?', options: ['The desire to avoid any financial risk', 'Feeling that losses hurt roughly twice as much as equivalent gains feel good', 'Refusing to invest in losing stocks', 'Being afraid to spend money'], correct: 1 },
      { q: 'What is present bias?', options: ['Preferring birthday gifts to cash', 'Only focusing on current expenses', 'Strongly preferring immediate rewards over larger future ones', 'Being aware of current market conditions'], correct: 2 },
      { q: 'A store marks a jacket "Was $400, Now $180." What bias might this trigger?', options: ['Loss aversion', 'Anchoring - using the $400 as a reference to make $180 feel cheap', 'Confirmation bias', 'Present bias'], correct: 1 },
      { q: 'What is confirmation bias in investing?', options: ['Confirming your trades with a broker', 'Only seeking information that supports your existing beliefs', 'Double-checking before making a trade', 'Confirming that an investment is legitimate'], correct: 1 },
      { q: 'What is the best antidote to cognitive biases in financial decisions?', options: ['Always trust your gut feelings', 'Avoid making any investments', 'Slowing down, writing out pros and cons, and seeking opposing views', 'Delegating all decisions to a financial advisor'], correct: 2 },
    ],
  },
  {
    id: 4, title: 'Money Scripts & Limiting Beliefs', icon: '📜',
    content: [
      `Money scripts 📜 are the stories you tell yourself about money.\n\nThey run in the background like software.\n\nOften unconscious. Always powerful.\n\nLet\'s bring them into the light.`,
      `Common money scripts 💭\n\n"Money is the root of all evil"\n\n"I don\'t deserve to be wealthy"\n\n"Rich people are selfish"\n\n"I\'m just not a money person"\n\n"Talking about money is rude"\n\nRecognize any of these?`,
      `Where do they come from? 🏡\n\nParents who struggled: "We can\'t afford that" repeated for years.\n\nReligious or cultural teachings about wealth.\n\nTraumatic financial events - bankruptcy, poverty, sudden loss.\n\nThey\'re not your fault. But they\'re now your responsibility.`,
      `How scripts sabotage you 💣\n\n"I don\'t deserve wealth" → you unconsciously self-sabotage.\n\n"Money is evil" → you avoid earning or keeping it.\n\n"I\'m bad with money" → you stop trying to improve.\n\nThe belief CREATES the reality.`,
      `Identify your scripts 🔎\n\nFinish these sentences:\n\n"Money is..."\n\n"Wealthy people are..."\n\n"I can\'t be rich because..."\n\nYour answers reveal your hidden programming.\n\nDon\'t judge them - just see them clearly.`,
      'Rewrite the script ✍️\n\nOld: "Money causes problems"\n\nNew: "Money is a tool I can use for good"\n\nOld: "I always struggle financially"\n\nNew: "I am learning to manage money better every day"\n\nNew scripts need repetition and proof.\n\nStart building small financial wins to reinforce them!',
    ],
    quiz: [
      { q: 'What are money scripts?', options: ['Financial planning templates', 'Unconscious beliefs about money formed through life experiences', 'Scripts used in financial advertising', 'Instructions for setting up a savings account'], correct: 1 },
      { q: 'Which of the following is an example of a limiting money script?', options: ['"I should track my spending monthly"', '"Investing is a smart long-term strategy"', '"I don\'t deserve to be wealthy"', '"Emergency funds are important"'], correct: 2 },
      { q: 'Where do most money scripts originate?', options: ['School financial education classes', 'Childhood experiences and family messages about money', 'Watching financial news', 'Reading personal finance books'], correct: 1 },
      { q: 'How can the belief "I\'m bad with money" be self-defeating?', options: ['It makes you spend more carelessly since improvement feels impossible', 'It has no real effect on behavior', 'It motivates you to seek financial education', 'It causes you to avoid talking about money'], correct: 0 },
      { q: 'What is the first step to changing a money script?', options: ['Earning more money', 'Hiring a financial advisor', 'Becoming aware of the script and seeing it clearly', 'Reading a book about investing'], correct: 2 },
    ],
  },
  {
    id: 5, title: 'Building Healthy Money Behaviors', icon: '🌱',
    content: [
      `Knowledge alone doesn\'t change behavior 📚\n\nAlmost everyone knows they should save more.\n\nFew actually do it consistently.\n\nThe gap between knowing and doing is bridged by behavior design.`,
      `Automation is your best friend 🤖\n\nDon\'t rely on willpower - it runs out!\n\nAutomate savings transfers the day after payday.\n\nAutomate bill payments.\n\nAutomate investments.\n\nGood behavior on autopilot = consistent results!`,
      `Environment design 🏠\n\nMake good choices EASY. Make bad choices HARD.\n\nDelete shopping apps from your phone.\n\nUnsubscribe from retail emails.\n\nHide credit cards. Put savings app on your home screen.\n\nYou\'re not fighting willpower - you\'re changing the game board.`,
      `Implementation intentions 📅\n\nVague goal: "I\'ll save more"\n\nPowerful: "Every Friday at 9am, I\'ll transfer $100 to savings"\n\nSpecific time + specific action = dramatically higher success.\n\nResearch shows this doubles or triples follow-through!`,
      `Celebrate small wins 🎉\n\nBehavior change is hard. Your brain needs rewards.\n\nPaid off a credit card? Celebrate!\n\nHit your savings goal? Mark it!\n\nDon\'t wait for big milestones to feel proud.\n\nSmall celebrations reinforce the behaviors you want to keep.`,
      `Handle setbacks with self-compassion 💙\n\nYou WILL slip up. That\'s guaranteed.\n\nThe average person trying to change a habit relapses many times.\n\nFailure isn\'t the problem - quitting after failure is.\n\nTreat yourself like you\'d treat a good friend.\n\nLearn from it. Reset. Keep going.`,
    ],
    quiz: [
      { q: 'Why is automation so effective for financial behavior change?', options: ['It earns you more interest', 'It removes the need for repeated willpower decisions', 'Banks reward customers who automate', 'It makes budgeting unnecessary'], correct: 1 },
      { q: 'What is environment design in the context of money behavior?', options: ['Decorating your home office for productivity', 'Structuring your physical and digital environment to make good choices easier and bad ones harder', 'Setting up a workspace to manage finances', 'Choosing a good neighborhood to live in'], correct: 1 },
      { q: 'Which is a more powerful goal statement based on implementation intentions?', options: ['"I will save more this year"', '"I want to have a bigger emergency fund"', '"Every Monday morning I will transfer $75 to my savings account"', '"Saving money is important to me"'], correct: 2 },
      { q: 'Why is celebrating small financial wins important?', options: ['It impresses others', 'Small rewards reinforce the positive behaviors you want to continue', 'It motivates you to spend more', 'Financial advisors recommend it'], correct: 1 },
      { q: 'What is the most effective response when you slip up on a financial goal?', options: ['Give up and start fresh next year', 'Punish yourself so you remember not to do it again', 'Treat yourself with self-compassion, learn from it, and keep going', 'Ignore that it happened'], correct: 2 },
    ],
  },
  {
    id: 6, title: 'The Abundance Mindset in Action', icon: '✨',
    content: [
      `Shifting to abundance isn\'t just positive thinking 🌈\n\nIt\'s a practical operating system for better financial decisions.\n\nLet\'s look at what it actually looks like in daily life.`,
      `Gratitude reframes your baseline 🙏\n\nScarcity mindset focuses on what you LACK.\n\nAbundance mindset focuses on what you HAVE.\n\nThis isn\'t about ignoring problems.\n\nIt\'s about seeing your actual resources clearly - including skills, network, and time.`,
      'Abundance enables generosity 💝\n\nScarcity hoards. Abundance shares.\n\nGenerous people often attract more opportunities.\n\nSharing knowledge, time, or money creates relationships and reciprocity.\n\nGiving from genuine abundance - not guilt - is a financial superpower.',
      `Growth mindset with money 📈\n\nFixed: "I\'m just not good with money"\n\nGrowth: "I\'m still learning to get better with money"\n\nThe growth view means every mistake is information, not evidence of failure.\n\nFinancial skills are learnable - by anyone!`,
      `Abundance doesn\'t mean ignoring limits 🛑\n\nAbundance is NOT:\n\n"I\'ll just earn more someday" (avoiding discipline now)\n\n"Money will work itself out" (magical thinking)\n\nTrue abundance = confidence in your ability to create resources COMBINED with smart stewardship of what you have now.`,
      `Start today 🚀\n\nWrite 3 financial strengths you have right now.\n\nName one money belief that\'s been holding you back.\n\nChoose one new behavior to start this week.\n\nMindset shifts don\'t happen overnight.\n\nBut each small shift compounds - just like money does! 💰`,
    ],
    quiz: [
      { q: 'What is the abundance mindset in practice?', options: ['Believing you will always have unlimited money', 'Ignoring financial reality and staying optimistic', 'Focusing on what you have, your capabilities, and your ability to create more', 'Only spending money on things that make you happy'], correct: 2 },
      { q: 'How does a growth mindset differ from a fixed mindset around money?', options: ['Growth mindset people earn more automatically', 'Fixed mindset people save better', 'Growth mindset sees financial skills as learnable; fixed mindset sees ability as locked in', 'There is no meaningful difference'], correct: 2 },
      { q: 'Why can generosity be a financial strategy?', options: ['Giving always leads to direct financial returns', 'Tax deductions make giving profitable', 'Sharing creates relationships, opportunities, and reciprocity', 'Generous people spend less on themselves'], correct: 2 },
      { q: 'Which statement represents a misunderstanding of the abundance mindset?', options: ['"I can learn to manage money better"', '"Money will just work itself out - I don\'t need to track it"', '"I have skills I can use to earn more income"', '"Setbacks don\'t define my financial future"'], correct: 1 },
      { q: 'What is the first recommended step to begin shifting your money mindset today?', options: ['Open a new investment account', 'Read a book about millionaires', 'Reflect on your financial strengths and identify one limiting belief', 'Cut all discretionary spending immediately'], correct: 2 },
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

export default function MoneyMindsetSequentialPage() {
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
    persistState(currentLessonIdx, completedLessons, hearts, coinsMigrated);
  }, [initialized, currentLessonIdx, completedLessons, hearts, coinsMigrated]);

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

    const pct = score / questions.length;
    const passed = pct >= MASTERY_PASS_PCT;
    const jumpDistance = targetIdx - progressIdx;
    const coinsEarned = passed ? Math.round(maxReward * pct) : 0;

    if (passed) {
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

      {/* Slideshow overlay */}
      {view === 'slideshow' && (
        <div style={{ position: 'fixed', inset: 0, background: 'linear-gradient(180deg,#7c3aed 0%,#6d28d9 100%)', zIndex: 200, display: 'flex', flexDirection: 'column' }}>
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
                <button onClick={startQuiz} style={{ background: '#fff', color: '#7c3aed', border: 'none', borderRadius: 12, padding: '16px 48px', fontSize: '1.1rem', fontWeight: 700, cursor: 'pointer' }}>Take the Quiz →</button>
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

      {/* Regular quiz overlay */}
      {view === 'quiz' && (
        <div style={{ position: 'fixed', inset: 0, background: 'linear-gradient(180deg,#1e1b4b 0%,#312e81 100%)', zIndex: 200, display: 'flex', flexDirection: 'column' }}>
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
                  <button onClick={nextQuestion} style={{ marginTop: 28, background: '#fff', color: '#1e1b4b', border: 'none', borderRadius: 12, padding: '14px 48px', fontSize: '1rem', fontWeight: 700, cursor: 'pointer', display: 'block', margin: '28px auto 0' }}>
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
                  <button onClick={nextLesson} style={{ background: '#fff', color: '#1e1b4b', border: 'none', borderRadius: 10, padding: '12px 24px', fontWeight: 700, cursor: 'pointer' }}>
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
              <button onClick={openHeartShop}
                style={{ background: '#fbbf24', color: '#fff', border: 'none', borderRadius: 10, padding: '12px 24px', fontWeight: 700, cursor: 'pointer' }}>
                Buy 1 Heart (5 🪙)
              </button>
            )}
            <button onClick={startQuiz} style={{ background: '#7c3aed', color: '#fff', border: 'none', borderRadius: 10, padding: '12px 24px', fontWeight: 700, cursor: 'pointer' }}>Retry</button>
            <button onClick={goToDashboard} style={{ background: '#f3f4f6', color: '#374151', border: '1px solid #e5e7eb', borderRadius: 10, padding: '12px 24px', fontWeight: 600, cursor: 'pointer' }}>← Dashboard</button>
          </div>
        </div>
      )}

      {/* Mastery popup */}
      {mastery?.phase === 'popup' && (
        <div
          onClick={() => setMastery(null)}
          style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.55)', zIndex: 300, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 24 }}
        >
          <div onClick={e => e.stopPropagation()} style={{ background: '#fff', borderRadius: 20, padding: 32, maxWidth: 480, width: '100%', boxShadow: '0 24px 64px rgba(0,0,0,0.22)' }}>
            <div style={{ textAlign: 'center', marginBottom: 24 }}>
              <div style={{ fontSize: 48, marginBottom: 10 }}>🚀</div>
              <h2 style={{ fontSize: 22, fontWeight: 800, color: '#111827', marginBottom: 6 }}>Ready to Jump Ahead?</h2>
              <p style={{ color: '#6b7280', fontSize: 14, lineHeight: 1.5 }}>
                You're skipping <strong style={{ color: '#374151' }}>{mastery.jumpDistance} {mastery.jumpDistance === 1 ? 'section' : 'sections'}</strong>.
                Prove you know the material with a quick mastery check.
              </p>
            </div>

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

            <div style={{ background: 'linear-gradient(135deg,#fef3c7,#fde68a)', border: '1px solid #fcd34d', borderRadius: 12, padding: 14, marginBottom: 14, textAlign: 'center' }}>
              <p style={{ fontWeight: 700, color: '#92400e', fontSize: 15 }}>
                🪙 Earn up to <strong>{mastery.maxReward} coins</strong> for skipping ahead!
              </p>
              <p style={{ fontSize: 12, color: '#b45309', marginTop: 3 }}>
                {mastery.questions.length} questions · need {Math.round(MASTERY_PASS_PCT * 100)}%+ to pass
              </p>
            </div>

            <div style={{ background: '#fef2f2', border: '1px solid #fecaca', borderRadius: 12, padding: 12, marginBottom: 24 }}>
              <p style={{ color: '#991b1b', fontSize: 13, fontWeight: 600 }}>
                ⚠️ Wrong answers cost hearts. This is a high-stakes check.
              </p>
            </div>

            <div style={{ display: 'flex', gap: 10 }}>
              <button
                onClick={() => setMastery(null)}
                style={{ flex: 1, padding: '13px 0', background: '#f3f4f6', border: '1px solid #e5e7eb', borderRadius: 10, fontWeight: 600, cursor: 'pointer', color: '#374151', fontSize: 14 }}
              >
                Not Right Now
              </button>
              <button
                onClick={startMasteryQuiz}
                style={{ flex: 1.4, padding: '13px 0', background: 'linear-gradient(135deg,#7c3aed,#6d28d9)', border: 'none', borderRadius: 10, fontWeight: 700, cursor: 'pointer', color: '#fff', fontSize: 14 }}
              >
                Start Mastery Check →
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Mastery quiz overlay */}
      {mastery?.phase === 'quiz' && (
        <div style={{ position: 'fixed', inset: 0, background: 'linear-gradient(180deg,#1e1b4b 0%,#312e81 100%)', zIndex: 300, display: 'flex', flexDirection: 'column' }}>
          <div style={{ height: 4, background: 'rgba(255,255,255,.15)' }}>
            <div style={{ height: '100%', background: '#a5b4fc', width: `${((mastery.qIdx + 1) / mastery.questions.length) * 100}%`, transition: 'width .3s' }} />
          </div>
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

      {/* Mastery result overlay */}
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

      {/* Main layout */}
      <div style={{ maxWidth: 1400, margin: '20px auto 0', display: 'grid', gridTemplateColumns: '320px 1fr', gap: 20, padding: '0 20px 20px', height: 'calc(100vh - 96px)' }}>

        {/* Sidebar */}
        <div style={{ background: '#fff', borderRadius: 12, padding: 24, boxShadow: '0 2px 8px rgba(0,0,0,.08)', border: '1px solid #e5e7eb', overflowY: 'auto' }}>
          <button onClick={goToDashboard} style={{ width: '100%', marginBottom: 16, padding: '10px 16px', background: '#f3f4f6', border: '1px solid #e5e7eb', borderRadius: 8, cursor: 'pointer', fontWeight: 600, color: '#374151' }}>
            ← Back to Dashboard
          </button>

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

            return (
              <div
                key={l.id}
                onClick={() => selectLesson(idx)}
                style={{
                  display: 'flex', alignItems: 'center', padding: '12px 16px', marginBottom: 8,
                  borderRadius: 8, cursor: 'pointer', transition: 'all .2s',
                  background: isActive ? '#7c3aed' : st === 'completed' ? '#f0fdf4' : '#f9fafb',
                  border: `1px solid ${isActive ? '#7c3aed' : st === 'completed' ? '#d1fae5' : 'transparent'}`,
                  color: isActive ? '#fff' : '#374151',
                  position: 'relative',
                }}
              >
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
            <div style={{ height: '100%', background: '#7c3aed', width: `${(completedLessons.size / LESSONS.length) * 100}%`, transition: 'width .4s', borderRadius: 3 }} />
          </div>
          <div style={{ animation: 'fadeIn .4s ease' }}>
            <p style={{ color: '#6b7280', fontSize: 14, marginBottom: 8 }}>Money Mindset & Financial Behavior → {lesson.title}</p>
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
              <button onClick={startSlideshow} style={{ background: '#7c3aed', color: '#fff', border: 'none', borderRadius: 8, padding: '13px 28px', fontSize: 16, fontWeight: 600, cursor: 'pointer' }}>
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
