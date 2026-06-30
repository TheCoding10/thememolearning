import { UI_ICONS } from './constants.js';
import {
  ALGEBRA_1_LESSONS, GEOMETRY_LESSONS, ALGEBRA_2_LESSONS, TRIGONOMETRY_LESSONS,
  PRECALCULUS_LESSONS, CALCULUS_1_LESSONS, CALCULUS_2_LESSONS,
  MULTIVARIABLE_CALCULUS_LESSONS, LINEAR_ALGEBRA_LESSONS,
  CLASSICAL_MECHANICS_LESSONS, PHYSICS_1_MECHANICS_ALGEBRA_BASED_LESSONS,
  MATHEMATICAL_METHODS_FOR_PHYSICS_LESSONS, COMPUTATIONAL_PHYSICS_LESSONS,
  ELECTRICITY_MAGNETISM_LESSONS,
  PHYSICS_2_ELECTRICITY_MAGNETISM_ALGEBRA_BASED_LESSONS,
  ELECTRICITY_MAGNETISM_1_LESSONS,
  ELECTRICITY_MAGNETISM_2_LESSONS,
  WAVES_OSCILLATIONS_LESSONS, THERMODYNAMICS_LESSONS, OPTICS_LESSONS,
  MODERN_PHYSICS_LESSONS, QUANTUM_MECHANICS_1_LESSONS,
  QUANTUM_MECHANICS_2_LESSONS, STATISTICAL_MECHANICS_LESSONS,
  INTRO_TO_COMPUTER_SCIENCE_LESSONS, INTRO_TO_PROGRAMMING_LESSONS,
  PYTHON_LESSONS, JAVASCRIPT_LESSONS, OOP_LESSONS, DATA_STRUCTURES_LESSONS,
  ALGORITHMS_LESSONS, COMPUTER_SYSTEMS_LESSONS, OPERATING_SYSTEMS_LESSONS,
  DATABASES_LESSONS, COMPUTER_NETWORKS_LESSONS, SOFTWARE_ENGINEERING_LESSONS,
  PROGRAMMING_LANGUAGES_COMPILERS_LESSONS, THEORY_OF_COMPUTATION_LESSONS,
  PERSONAL_FINANCE_LESSONS, FINANCIAL_LITERACY_BUDGETING_LESSONS,
  BEHAVIORAL_FINANCE_LESSONS, STOCK_MARKET_BASICS_LESSONS,
  INVESTING_FOUNDATIONS_LESSONS, ETFS_INDEX_FUNDS_LESSONS,
  BONDS_FIXED_INCOME_LESSONS, PORTFOLIO_BUILDING_RISK_MANAGEMENT_LESSONS,
  FINANCIAL_MARKETS_INSTITUTIONS_LESSONS, BANKING_FINANCIAL_INSTITUTIONS_LESSONS,
  REAL_ESTATE_INVESTING_LESSONS, CRYPTO_DIGITAL_ASSETS_LESSONS
} from './lessonArrays.js';

export function buildCourseNodes(subject, courseTitle, courseSubtitle, lessonNames) {
  return lessonNames.map((lessonName, index) => ({
    state: index === 0 ? 'current' : 'locked',
    icon: index === 0 ? UI_ICONS[subject] : UI_ICONS.lock,
    name: lessonName,
    sub: index === 0 ? 'Start Here' : 'Locked',
    xp: 40 + index * 10,
    duration: `${8 + index * 2} min`,
    q: 8 + index * 2,
    desc: `${courseSubtitle} with a focus on ${lessonName.toLowerCase()}.`,
    topics: [
      lessonName,
      `${courseTitle} foundations`,
      'Guided practice',
      'Mastery check'
    ],
    topicsDone: [false, false, false, false],
    quiz: [
      {
        q: `Which course is this lesson part of?`,
        options: [courseTitle, 'Physics', 'Computer Science', 'Finance'],
        correct: 0,
        explanation: `${lessonName} belongs to the ${courseTitle} learning path.`
      },
      {
        q: `Which lesson is currently in focus?`,
        options: [lessonName, lessonNames[0], lessonNames[lessonNames.length - 1], 'Review only'],
        correct: 0,
        explanation: `This node is centered on ${lessonName}.`
      },
      {
        q: `What is the goal of this path?`,
        options: ['Master core concepts step by step', 'Skip fundamentals completely', 'Only watch videos', 'Focus on finance topics'],
        correct: 0,
        explanation: `${courseTitle} is organized as a guided progression from foundations to deeper practice.`
      }
    ]
  }));
}

export function buildSubjectCourseCatalog() {
  const catalog = {
    math: {
      title: 'Mathematics',
      courses: {
        'algebra-1': { title: 'Algebra 1', subtitle: 'Foundation of algebraic concepts', nodes: buildCourseNodes('math', 'Algebra 1', 'Foundation of algebraic concepts', ALGEBRA_1_LESSONS) },
        'geometry': { title: 'Geometry', subtitle: 'Shapes, angles, and spatial reasoning', nodes: buildCourseNodes('math', 'Geometry', 'Shapes, angles, and spatial reasoning', GEOMETRY_LESSONS) },
        'algebra-2': { title: 'Algebra 2', subtitle: 'Advanced algebraic techniques', nodes: buildCourseNodes('math', 'Algebra 2', 'Advanced algebraic techniques', ALGEBRA_2_LESSONS) },
        'trigonometry': { title: 'Trigonometry', subtitle: 'Study of triangles and trig functions', nodes: buildCourseNodes('math', 'Trigonometry', 'Study of triangles and trig functions', TRIGONOMETRY_LESSONS) },
        'precalculus': { title: 'Precalculus', subtitle: 'Preparation for calculus concepts', nodes: buildCourseNodes('math', 'Precalculus', 'Preparation for calculus concepts', PRECALCULUS_LESSONS) },
        'calculus-1': { title: 'Calculus I', subtitle: 'Introduction to limits, derivatives, and integrals', nodes: buildCourseNodes('math', 'Calculus I', 'Introduction to limits, derivatives, and integrals', CALCULUS_1_LESSONS) },
        'calculus-2': { title: 'Calculus II', subtitle: 'Advanced integration and series', nodes: buildCourseNodes('math', 'Calculus II', 'Advanced integration and series', CALCULUS_2_LESSONS) },
        'multivariable-calculus': { title: 'Multivariable Calculus', subtitle: 'Multi-dimensional calculus', nodes: buildCourseNodes('math', 'Multivariable Calculus', 'Multi-dimensional calculus', MULTIVARIABLE_CALCULUS_LESSONS) },
        'linear-algebra': { title: 'Linear Algebra', subtitle: 'Vectors, matrices, and transformations', nodes: buildCourseNodes('math', 'Linear Algebra', 'Vectors, matrices, and transformations', LINEAR_ALGEBRA_LESSONS) }
      }
    },
    physics: {
      title: 'Physics',
      courses: {
        'physics-1-mechanics-algebra-based': { title: 'Physics I: Mechanics (Algebra-Based)', subtitle: 'Algebra-based motion, forces, energy, and momentum', nodes: buildCourseNodes('physics', 'Physics I: Mechanics (Algebra-Based)', 'Algebra-based motion, forces, energy, and momentum', PHYSICS_1_MECHANICS_ALGEBRA_BASED_LESSONS) },
        'physics-2-electricity-magnetism-algebra-based': { title: 'Physics II: Electricity & Magnetism (Algebra-Based)', subtitle: 'Algebra-based electric and magnetic phenomena', nodes: buildCourseNodes('physics', 'Physics II: Electricity & Magnetism (Algebra-Based)', 'Algebra-based electric and magnetic phenomena', PHYSICS_2_ELECTRICITY_MAGNETISM_ALGEBRA_BASED_LESSONS) },
        'physics-1-mechanics-calculus-based': { title: 'Physics I: Mechanics (Calculus-Based)', subtitle: 'Calculus-based motion, forces, energy, and momentum', nodes: buildCourseNodes('physics', 'Physics I: Mechanics (Calculus-Based)', 'Calculus-based motion, forces, energy, and momentum', CLASSICAL_MECHANICS_LESSONS) },
        'physics-2-electricity-magnetism-calculus-based': { title: 'Physics II: Electricity & Magnetism (Calculus-Based)', subtitle: 'Calculus-based electric and magnetic phenomena', nodes: buildCourseNodes('physics', 'Physics II: Electricity & Magnetism (Calculus-Based)', 'Calculus-based electric and magnetic phenomena', ELECTRICITY_MAGNETISM_LESSONS) },
        'modern-physics': { title: 'Modern Physics', subtitle: 'Relativity and atomic physics', nodes: buildCourseNodes('physics', 'Modern Physics', 'Relativity and atomic physics', MODERN_PHYSICS_LESSONS) },
        'mathematical-methods-for-physics': { title: 'Mathematical Methods for Physics', subtitle: 'Core math tools used across physics', nodes: buildCourseNodes('physics', 'Mathematical Methods for Physics', 'Core math tools used across physics', MATHEMATICAL_METHODS_FOR_PHYSICS_LESSONS) },
        'classical-mechanics': { title: 'Classical Mechanics', subtitle: 'Understanding motion and forces', nodes: buildCourseNodes('physics', 'Classical Mechanics', 'Understanding motion and forces', CLASSICAL_MECHANICS_LESSONS) },
        'thermodynamics': { title: 'Thermodynamics', subtitle: 'Heat, energy, and entropy', nodes: buildCourseNodes('physics', 'Thermodynamics', 'Heat, energy, and entropy', THERMODYNAMICS_LESSONS) },
        'waves-oscillations': { title: 'Waves & Oscillations', subtitle: 'Study of wave behavior and motion', nodes: buildCourseNodes('physics', 'Waves & Oscillations', 'Study of wave behavior and motion', WAVES_OSCILLATIONS_LESSONS) },
        'optics': { title: 'Optics', subtitle: 'Light and optical phenomena', nodes: buildCourseNodes('physics', 'Optics', 'Light and optical phenomena', OPTICS_LESSONS) },
        'electricity-magnetism-1': { title: 'Electricity & Magnetism I', subtitle: 'Electric fields, potential, and circuits', nodes: buildCourseNodes('physics', 'Electricity & Magnetism I', 'Electric fields, potential, and circuits', ELECTRICITY_MAGNETISM_1_LESSONS) },
        'electricity-magnetism-2': { title: 'Electricity & Magnetism II', subtitle: 'Magnetism, induction, and electromagnetic waves', nodes: buildCourseNodes('physics', 'Electricity & Magnetism II', 'Magnetism, induction, and electromagnetic waves', ELECTRICITY_MAGNETISM_2_LESSONS) },
        'quantum-mechanics-1': { title: 'Quantum Mechanics I', subtitle: 'Quantum foundations and model systems', nodes: buildCourseNodes('physics', 'Quantum Mechanics I', 'Quantum foundations and model systems', QUANTUM_MECHANICS_1_LESSONS) },
        'quantum-mechanics-2': { title: 'Quantum Mechanics II', subtitle: 'Advanced quantum systems and methods', nodes: buildCourseNodes('physics', 'Quantum Mechanics II', 'Advanced quantum systems and methods', QUANTUM_MECHANICS_2_LESSONS) },
        'statistical-mechanics': { title: 'Statistical Mechanics', subtitle: 'Microscopic foundations of thermodynamics', nodes: buildCourseNodes('physics', 'Statistical Mechanics', 'Microscopic foundations of thermodynamics', STATISTICAL_MECHANICS_LESSONS) },
        'computational-physics': { title: 'Computational Physics', subtitle: 'Numerical modeling, simulation, and data analysis', nodes: buildCourseNodes('physics', 'Computational Physics', 'Numerical modeling, simulation, and data analysis', COMPUTATIONAL_PHYSICS_LESSONS) }
      }
    },
    cs: {
      title: 'Computer Science',
      courses: {
        'intro-to-computer-science': { title: 'Intro to Computer Science', subtitle: 'Foundations of computing', nodes: buildCourseNodes('cs', 'Intro to Computer Science', 'Foundations of computing', INTRO_TO_COMPUTER_SCIENCE_LESSONS) },
        'intro-to-programming': { title: 'Intro to Programming', subtitle: 'Learn programming fundamentals', nodes: buildCourseNodes('cs', 'Intro to Programming', 'Learn programming fundamentals', INTRO_TO_PROGRAMMING_LESSONS) },
        'python': { title: 'Python', subtitle: 'Master Python programming', nodes: buildCourseNodes('cs', 'Python', 'Master Python programming', PYTHON_LESSONS) },
        'javascript': { title: 'JavaScript', subtitle: 'Web development with JavaScript', nodes: buildCourseNodes('cs', 'JavaScript', 'Web development with JavaScript', JAVASCRIPT_LESSONS) },
        'oop': { title: 'Object-Oriented Programming (OOP)', subtitle: 'Design patterns and OOP principles', nodes: buildCourseNodes('cs', 'Object-Oriented Programming (OOP)', 'Design patterns and OOP principles', OOP_LESSONS) },
        'data-structures': { title: 'Data Structures', subtitle: 'Essential data structures', nodes: buildCourseNodes('cs', 'Data Structures', 'Essential data structures', DATA_STRUCTURES_LESSONS) },
        'algorithms': { title: 'Algorithms', subtitle: 'Algorithm design and analysis', nodes: buildCourseNodes('cs', 'Algorithms', 'Algorithm design and analysis', ALGORITHMS_LESSONS) },
        'computer-systems': { title: 'Computer Systems & Architecture', subtitle: 'How computers work', nodes: buildCourseNodes('cs', 'Computer Systems & Architecture', 'How computers work', COMPUTER_SYSTEMS_LESSONS) },
        'operating-systems': { title: 'Operating Systems', subtitle: 'OS concepts and design', nodes: buildCourseNodes('cs', 'Operating Systems', 'OS concepts and design', OPERATING_SYSTEMS_LESSONS) },
        'databases': { title: 'Databases', subtitle: 'Database design and SQL', nodes: buildCourseNodes('cs', 'Databases', 'Database design and SQL', DATABASES_LESSONS) },
        'computer-networks': { title: 'Computer Networks', subtitle: 'Networking fundamentals', nodes: buildCourseNodes('cs', 'Computer Networks', 'Networking fundamentals', COMPUTER_NETWORKS_LESSONS) },
        'software-engineering': { title: 'Software Engineering', subtitle: 'Building quality software', nodes: buildCourseNodes('cs', 'Software Engineering', 'Building quality software', SOFTWARE_ENGINEERING_LESSONS) },
        'programming-languages-compilers': { title: 'Programming Languages & Compilers', subtitle: 'Language design and compilation', nodes: buildCourseNodes('cs', 'Programming Languages & Compilers', 'Language design and compilation', PROGRAMMING_LANGUAGES_COMPILERS_LESSONS) },
        'theory-of-computation': { title: 'Theory of Computation', subtitle: 'Computational theory fundamentals', nodes: buildCourseNodes('cs', 'Theory of Computation', 'Computational theory fundamentals', THEORY_OF_COMPUTATION_LESSONS) }
      }
    },
    finance: {
      title: 'Finance',
      courses: {
        'personal-finance': { title: 'Personal Finance', subtitle: 'Manage your money effectively', nodes: buildCourseNodes('finance', 'Personal Finance', 'Manage your money effectively', PERSONAL_FINANCE_LESSONS) },
        'financial-literacy-budgeting': { title: 'Financial Literacy & Budgeting', subtitle: 'Build strong financial foundations', nodes: buildCourseNodes('finance', 'Financial Literacy & Budgeting', 'Build strong financial foundations', FINANCIAL_LITERACY_BUDGETING_LESSONS) },
        'behavioral-finance': { title: 'Behavioral Finance', subtitle: 'Psychology of financial decisions', nodes: buildCourseNodes('finance', 'Behavioral Finance', 'Psychology of financial decisions', BEHAVIORAL_FINANCE_LESSONS) },
        'stock-market-basics': { title: 'Stock Market Basics', subtitle: 'Learn how the stock market works', nodes: buildCourseNodes('finance', 'Stock Market Basics', 'Learn how the stock market works', STOCK_MARKET_BASICS_LESSONS) },
        'investing-foundations': { title: 'Investing Foundations', subtitle: 'Core investing principles', nodes: buildCourseNodes('finance', 'Investing Foundations', 'Core investing principles', INVESTING_FOUNDATIONS_LESSONS) },
        'etfs-index-funds': { title: 'ETFs & Index Funds', subtitle: 'Passive investing strategies', nodes: buildCourseNodes('finance', 'ETFs & Index Funds', 'Passive investing strategies', ETFS_INDEX_FUNDS_LESSONS) },
        'bonds-fixed-income': { title: 'Bonds & Fixed Income', subtitle: 'Understanding fixed income securities', nodes: buildCourseNodes('finance', 'Bonds & Fixed Income', 'Understanding fixed income securities', BONDS_FIXED_INCOME_LESSONS) },
        'portfolio-building-risk-management': { title: 'Portfolio Building & Risk Management', subtitle: 'Build and manage investment portfolios', nodes: buildCourseNodes('finance', 'Portfolio Building & Risk Management', 'Build and manage investment portfolios', PORTFOLIO_BUILDING_RISK_MANAGEMENT_LESSONS) },
        'financial-markets-institutions': { title: 'Financial Markets & Institutions', subtitle: 'How financial markets operate', nodes: buildCourseNodes('finance', 'Financial Markets & Institutions', 'How financial markets operate', FINANCIAL_MARKETS_INSTITUTIONS_LESSONS) },
        'banking-financial-institutions': { title: 'Banking & Financial Institutions', subtitle: 'Understanding the banking system', nodes: buildCourseNodes('finance', 'Banking & Financial Institutions', 'Understanding the banking system', BANKING_FINANCIAL_INSTITUTIONS_LESSONS) },
        'real-estate-investing': { title: 'Real Estate Investing', subtitle: 'Investing in property and REITs', nodes: buildCourseNodes('finance', 'Real Estate Investing', 'Investing in property and REITs', REAL_ESTATE_INVESTING_LESSONS) },
        'crypto-digital-assets': { title: 'Crypto & Digital Assets', subtitle: 'Cryptocurrency and blockchain investing', nodes: buildCourseNodes('finance', 'Crypto & Digital Assets', 'Cryptocurrency and blockchain investing', CRYPTO_DIGITAL_ASSETS_LESSONS) }
      }
    }
  };

  // Attach external lesson to personal finance node 0
  catalog.finance.courses['personal-finance'].nodes[0].externalLesson = {
    src: '/courses/finance/personal-finance/sequential',
    storageKey: 'personalFinanceState',
    completedLessonId: 1,
    tokenReward: 10,
    title: 'What Is Personal Finance?'
  };

  // Attach external lesson to personal finance node 1 (Money Mindset & Financial Behavior)
  catalog.finance.courses['personal-finance'].nodes[1].externalLesson = {
    src: '/courses/finance/personal-finance/money-mindset/sequential',
    storageKey: 'moneyMindsetState',
    completedLessonId: 1,
    tokenReward: 10,
    title: 'Money Mindset & Financial Behavior'
  };

  // Attach external lesson to personal finance node 2 (Income & Paychecks)
  catalog.finance.courses['personal-finance'].nodes[2].externalLesson = {
    src: '/courses/finance/personal-finance/income-paychecks/sequential',
    storageKey: 'incomePaychecksState',
    completedLessonId: 1,
    tokenReward: 10,
    title: 'Income & Paychecks'
  };

  // Attach external lesson to personal finance node 3 (Budgeting Basics)
  catalog.finance.courses['personal-finance'].nodes[3].externalLesson = {
    src: '/courses/finance/personal-finance/budgeting-basics/sequential',
    storageKey: 'budgetingBasicsState',
    completedLessonId: 1,
    tokenReward: 10,
    title: 'Budgeting Basics'
  };

  // Attach external lesson to personal finance node 4 (Tracking Spending)
  catalog.finance.courses['personal-finance'].nodes[4].externalLesson = {
    src: '/courses/finance/personal-finance/tracking-spending/sequential',
    storageKey: 'trackingSpendingState',
    completedLessonId: 1,
    tokenReward: 10,
    title: 'Tracking Spending'
  };

  // Attach external lesson to personal finance node 5 (Saving Money)
  catalog.finance.courses['personal-finance'].nodes[5].externalLesson = {
    src: '/courses/finance/personal-finance/saving-money/sequential',
    storageKey: 'savingMoneyState',
    completedLessonId: 1,
    tokenReward: 10,
    title: 'Saving Money'
  };

  // Attach external lesson to personal finance node 6 (Emergency Funds)
  catalog.finance.courses['personal-finance'].nodes[6].externalLesson = {
    src: '/courses/finance/personal-finance/emergency-funds/sequential',
    storageKey: 'emergencyFundsState',
    completedLessonId: 1,
    tokenReward: 10,
    title: 'Emergency Funds'
  };

  // Attach external lesson to personal finance node 7 (Banking Basics)
  catalog.finance.courses['personal-finance'].nodes[7].externalLesson = {
    src: '/courses/finance/personal-finance/banking-basics/sequential',
    storageKey: 'bankingBasicsState',
    completedLessonId: 1,
    tokenReward: 10,
    title: 'Banking Basics'
  };

  // Attach external lesson to personal finance node 8 (Credit Cards)
  catalog.finance.courses['personal-finance'].nodes[8].externalLesson = {
    src: '/courses/finance/personal-finance/credit-cards/sequential',
    storageKey: 'creditCardsState',
    completedLessonId: 1,
    tokenReward: 10,
    title: 'Credit Cards'
  };

  // Attach external lesson to personal finance node 9 (Credit Scores & Credit Reports)
  catalog.finance.courses['personal-finance'].nodes[9].externalLesson = {
    src: '/courses/finance/personal-finance/credit-scores-reports/sequential',
    storageKey: 'creditScoresReportsState',
    completedLessonId: 1,
    tokenReward: 10,
    title: 'Credit Scores & Credit Reports'
  };

  // Attach external lesson to personal finance node 10 (Loans & Debt)
  catalog.finance.courses['personal-finance'].nodes[10].externalLesson = {
    src: '/courses/finance/personal-finance/loans-and-debt/sequential',
    storageKey: 'loansAndDebtState',
    completedLessonId: 1,
    tokenReward: 10,
    title: 'Loans & Debt'
  };

  // Attach external lesson to personal finance node 11 (Debt Repayment Strategies)
  catalog.finance.courses['personal-finance'].nodes[11].externalLesson = {
    src: '/courses/finance/personal-finance/debt-repayment-strategies/sequential',
    storageKey: 'debtRepaymentStrategiesState',
    completedLessonId: 1,
    tokenReward: 10,
    title: 'Debt Repayment Strategies'
  };

  // Attach external lesson to personal finance node 12 (Investing Basics)
  catalog.finance.courses['personal-finance'].nodes[12].externalLesson = {
    src: '/courses/finance/personal-finance/investing-basics/sequential',
    storageKey: 'investingBasicsState',
    completedLessonId: 1,
    tokenReward: 10,
    title: 'Investing Basics'
  };

  // Attach external lesson to personal finance node 13 (Retirement & Long-Term Planning)
  catalog.finance.courses['personal-finance'].nodes[13].externalLesson = {
    src: '/courses/finance/personal-finance/retirement-planning/sequential',
    storageKey: 'retirementPlanningState',
    completedLessonId: 1,
    tokenReward: 10,
    title: 'Retirement & Long-Term Planning'
  };

  // Attach external lesson to personal finance node 14 (Taxes, Insurance & Financial Protection)
  catalog.finance.courses['personal-finance'].nodes[14].externalLesson = {
    src: '/courses/finance/personal-finance/taxes-insurance/sequential',
    storageKey: 'taxesInsuranceState',
    completedLessonId: 1,
    tokenReward: 10,
    title: 'Taxes, Insurance & Financial Protection'
  };

  return catalog;
}

export const subjectCourseCatalog = buildSubjectCourseCatalog();
