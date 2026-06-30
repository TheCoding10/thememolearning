import { UI_ICONS } from './constants.js';

export function buildDefaultSubjectData() {
  return {
    math: {
      title: `${UI_ICONS.math} Mathematics`,
      level: 'Beginner',
      completed: 0,
      nextLesson: 'Number Systems',
      nodes: [
        {
          state: 'current', icon: UI_ICONS.math, name: 'Number Systems', sub: 'Start Here',
          xp: 40, duration: '6 min', q: 8,
          desc: 'Integers, rationals, irrationals - understanding the full number line.',
          topics: ['Natural Numbers', 'Integers', 'Rational vs Irrational', 'Real Numbers'],
          topicsDone: [false, false, false, false],
          quiz: [
            { q: 'Which of the following is an IRRATIONAL number?', options: ['1/3', '0.75', '√2', '-7'], correct: 2, explanation: '√2 ≈ 1.41421... is irrational - its decimal expansion never ends or repeats.' },
            { q: 'The set of integers includes:', options: ['Only positive whole numbers', 'Positive whole numbers, negatives, and zero', 'All fractions and decimals', 'Only numbers greater than −100'], correct: 1, explanation: 'Integers are all whole numbers: {..., −3, −2, −1, 0, 1, 2, 3, ...}.' },
            { q: 'Which number type is the broadest - includes ALL other types?', options: ['Natural numbers', 'Integers', 'Rational numbers', 'Real numbers'], correct: 3, explanation: 'Real numbers is the broadest category - it contains rational numbers AND irrational numbers.' },
          ]
        },
        {
          state: 'locked', icon: UI_ICONS.lock, name: 'Linear Equations', sub: 'Locked',
          xp: 55, duration: '10 min', q: 12,
          desc: 'Solve equations with one variable and understand their geometric meaning.',
          topics: ['Solving for x', 'Graphing Lines', 'Slope-Intercept Form', 'Systems of Equations'],
          topicsDone: [false, false, false, false],
          quiz: [
            { q: 'Solve for x:  3x − 6 = 9', options: ['x = 1', 'x = 3', 'x = 5', 'x = 15'], correct: 2, explanation: '3x − 6 = 9  →  3x = 15  →  x = 5.' },
            { q: 'In  y = 4x − 3,  what is the slope?', options: ['−3', '4', '1', '−3/4'], correct: 1, explanation: 'In slope-intercept form y = mx + b, m is the slope. Here m = 4.' },
            { q: 'Two lines with the same slope are always:', options: ['Intersecting', 'Parallel (or identical)', 'Perpendicular', 'Curved'], correct: 1, explanation: 'Lines with the same slope m are parallel.' },
          ]
        },
        {
          state: 'locked', icon: UI_ICONS.lock, name: 'Quadratic Equations', sub: 'Locked',
          xp: 65, duration: '12 min', q: 14,
          desc: 'Parabolas, the quadratic formula, and discriminant analysis.',
          topics: ['Factoring', 'Quadratic Formula', 'Discriminant', 'Vertex Form'],
          topicsDone: [false, false, false, false],
          quiz: [
            { q: 'The quadratic formula for ax² + bx + c = 0 is:', options: ['x = −b ± √(b²−4ac) / 2a', 'x = b ± √(4ac−b²) / 2', 'x = −b / 2a', 'x = b² − 4ac'], correct: 0, explanation: 'x = [−b ± √(b²−4ac)] / 2a.' },
            { q: 'A NEGATIVE discriminant (b²−4ac < 0) means:', options: ['Two distinct real solutions', 'One real solution', 'No real solutions', 'Infinite solutions'], correct: 2, explanation: 'Negative discriminant = no real roots (complex solutions).' },
            { q: 'Factoring x² + 5x + 6 = 0 gives:', options: ['(x + 2)(x + 3) = 0', '(x − 2)(x − 3) = 0', '(x + 1)(x + 6) = 0', '(x − 1)(x + 6) = 0'], correct: 0, explanation: '(x + 2)(x + 3) = 0 → solutions x = −2 and x = −3.' },
          ]
        },
        {
          state: 'locked', icon: UI_ICONS.lock, name: 'Trigonometry Basics', sub: 'Locked',
          xp: 70, duration: '14 min', q: 16,
          desc: 'Sine, cosine, tangent and how triangles unlock the universe.',
          topics: ['SOH-CAH-TOA', 'Unit Circle', 'Trig Identities', 'Inverse Functions'],
          topicsDone: [false, false, false, false],
          quiz: [
            { q: 'In a right triangle with angle θ, sin(θ) equals:', options: ['Adjacent / Hypotenuse', 'Opposite / Hypotenuse', 'Opposite / Adjacent', 'Hypotenuse / Opposite'], correct: 1, explanation: 'SOH-CAH-TOA: Sin = Opposite/Hypotenuse.' },
            { q: 'What is sin(90°)?', options: ['0', '0.5', '1', '√2/2'], correct: 2, explanation: 'sin(90°) = 1.' },
            { q: 'The unit circle has a radius of:', options: ['π', '2π', '1', '360'], correct: 2, explanation: 'The unit circle has radius = 1.' },
          ]
        },
        {
          state: 'locked', icon: UI_ICONS.lock, name: 'Intro to Calculus', sub: 'Locked',
          xp: 85, duration: '18 min', q: 20,
          desc: 'Limits, derivatives, and the fundamental theorem of calculus.',
          topics: ['Limits', 'Derivatives', 'Integration', 'Fundamental Theorem'],
          topicsDone: [false, false, false, false],
          quiz: [
            { q: 'A derivative represents:', options: ['The area under a curve', 'The instantaneous rate of change', 'The average value of a function', 'Total distance traveled'], correct: 1, explanation: "The derivative f'(x) measures how fast a function changes at any point." },
            { q: 'What is the derivative of f(x) = x³?', options: ['x²', '3x', '3x²', 'x⁴/4'], correct: 2, explanation: 'Power rule: d/dx(xⁿ) = n·xⁿ⁻¹. So d/dx(x³) = 3x².' },
            { q: 'Integration is the mathematical inverse of:', options: ['Multiplication', 'Differentiation', 'Addition', 'Logarithms'], correct: 1, explanation: 'Integration and differentiation are inverses - the Fundamental Theorem of Calculus.' },
          ]
        },
      ]
    },

    physics: {
      title: `${UI_ICONS.physics} Physics`,
      level: 'Beginner',
      completed: 0,
      nextLesson: 'Motion & Kinematics',
      nodes: [
        {
          state: 'current', icon: UI_ICONS.physics, name: 'Motion & Kinematics', sub: 'Start Here',
          xp: 50, duration: '10 min', q: 12,
          desc: 'Describe motion with position, velocity, and acceleration.',
          topics: ['Displacement', 'Velocity', 'Acceleration', 'Kinematic Equations'],
          topicsDone: [false, false, false, false],
          quiz: [
            { q: 'Displacement is different from distance because:', options: ['Displacement includes speed', 'Displacement is a vector with direction', 'Distance can be negative', 'They are the same thing'], correct: 1, explanation: 'Displacement is a vector - it has both magnitude and direction.' },
            { q: 'An object in free fall near Earth accelerates at approximately:', options: ['9.8 m/s', '9.8 m/s²', '3.0×10⁸ m/s', '1 m/s²'], correct: 1, explanation: 'g ≈ 9.8 m/s² downward.' },
            { q: 'Average velocity is calculated as:', options: ['Total distance / time', 'Total displacement / time', 'Speed × acceleration', 'Distance × direction'], correct: 1, explanation: 'Average velocity = total displacement / time elapsed.' },
          ]
        },
        {
          state: 'locked', icon: UI_ICONS.lock, name: "Newton's Laws", sub: 'Locked',
          xp: 60, duration: '12 min', q: 14,
          desc: 'The three laws that explain all motion in the classical world.',
          topics: ['1st Law (Inertia)', '2nd Law (F=ma)', '3rd Law (Reaction)', 'Free Body Diagrams'],
          topicsDone: [false, false, false, false],
          quiz: [
            { q: "Newton's First Law states that an object at rest will:", options: ['Eventually slow down', 'Stay at rest unless acted on by a net force', 'Accelerate due to gravity', 'Move in a circle'], correct: 1, explanation: 'Objects maintain their state of motion unless acted upon by a net external force.' },
            { q: 'A 10 kg object has a net force of 30 N applied. Its acceleration is:', options: ['3 m/s²', '300 m/s²', '0.33 m/s²', '30 m/s²'], correct: 0, explanation: "F = ma → a = F/m = 30/10 = 3 m/s²." },
            { q: "When you push a wall, Newton's Third Law says:", options: ['The wall does nothing', 'The wall pushes back with equal force', 'Your force is absorbed', 'The wall pulls you forward'], correct: 1, explanation: 'For every action there is an equal and opposite reaction.' },
          ]
        },
        {
          state: 'locked', icon: UI_ICONS.lock, name: 'Energy & Work', sub: 'Locked',
          xp: 65, duration: '11 min', q: 13,
          desc: 'Conservation of energy, work-energy theorem, and power.',
          topics: ['Kinetic Energy', 'Potential Energy', 'Work Formula', 'Conservation'],
          topicsDone: [false, false, false, false],
          quiz: [
            { q: 'Work is done on an object when:', options: ['A force is applied to it', 'Force causes displacement in the direction of force', 'The object is very heavy', "You push against a wall that doesn't move"], correct: 1, explanation: 'Work = Force × displacement (in the direction of force).' },
            { q: 'A ball thrown into the air converts as it rises:', options: ['Kinetic energy to potential energy', 'Potential energy to kinetic energy', 'No energy conversion', 'Thermal to kinetic energy'], correct: 0, explanation: 'As the ball rises it slows (losing KE) while gaining height (gaining PE).' },
            { q: 'The law of conservation of energy states:', options: ['Energy is constantly being created', 'Energy can be destroyed but not created', 'Total energy in a closed system stays constant', 'Kinetic energy is always conserved'], correct: 2, explanation: 'Energy cannot be created or destroyed - only transformed.' },
          ]
        },
        {
          state: 'locked', icon: UI_ICONS.lock, name: 'Electricity Basics', sub: 'Locked',
          xp: 75, duration: '14 min', q: 16,
          desc: "Charge, voltage, current, resistance, and Ohm's Law.",
          topics: ['Electric Charge', "Ohm's Law", 'Circuits', 'Resistance'],
          topicsDone: [false, false, false, false],
          quiz: [
            { q: "Ohm's Law states that voltage (V) equals:", options: ['Current / Resistance', 'Current × Resistance', 'Resistance / Current', 'Power × Time'], correct: 1, explanation: "Ohm's Law: V = I × R." },
            { q: 'Electric current is measured in:', options: ['Volts', 'Ohms', 'Watts', 'Amperes'], correct: 3, explanation: 'Current is measured in Amperes (A).' },
            { q: 'If resistance doubles and voltage stays the same, current:', options: ['Doubles', 'Halves', 'Stays the same', 'Quadruples'], correct: 1, explanation: "From Ohm's Law: I = V/R. If R doubles, I halves." },
          ]
        },
        {
          state: 'locked', icon: UI_ICONS.lock, name: 'Quantum Mechanics Intro', sub: 'Locked',
          xp: 100, duration: '20 min', q: 22,
          desc: 'Wave-particle duality, the uncertainty principle, and quantum states.',
          topics: ['Wave-Particle Duality', 'Uncertainty Principle', 'Schrödinger Equation', 'Quantum States'],
          topicsDone: [false, false, false, false],
          quiz: [
            { q: 'Wave-particle duality means:', options: ['Light only behaves as a wave', 'Light only behaves as a particle', 'Light exhibits both wave-like and particle-like behavior', 'Light has no definable nature'], correct: 2, explanation: 'Light can exhibit wave properties AND particle properties.' },
            { q: "Heisenberg's Uncertainty Principle states you cannot precisely know both:", options: ['Speed and direction', 'Position and momentum simultaneously', 'Mass and energy', 'Frequency and amplitude'], correct: 1, explanation: 'Δx · Δp ≥ ℏ/2. Fundamental limit, not a measurement flaw.' },
            { q: 'A quantum system in superposition means:', options: ['It exists in multiple states simultaneously until measured', 'It is moving very fast', 'It has two particles at once', 'Its wave function has collapsed'], correct: 0, explanation: 'Before measurement, a quantum system can exist in a superposition of all possible states.' },
          ]
        },
      ]
    },

    cs: {
      title: `${UI_ICONS.cs} Computer Science`,
      level: 'Intermediate',
      completed: 0,
      nextLesson: 'Python Fundamentals',
      nodes: [
        {
          state: 'current', icon: UI_ICONS.cs, name: 'Python Fundamentals', sub: 'Start Here',
          xp: 60, duration: '12 min', q: 14,
          desc: 'Variables, loops, functions - the building blocks of Python.',
          topics: ['Variables & Types', 'Control Flow', 'Functions', 'Lists & Dicts'],
          topicsDone: [false, false, false, false],
          quiz: [
            { q: 'What does  print(2 ** 3)  output in Python?', options: ['6', '8', '9', '23'], correct: 1, explanation: '** is Python\'s exponentiation operator. 2 ** 3 = 2³ = 8.' },
            { q: "What type is the value  '42'  in Python?", options: ['Integer', 'Float', 'String', 'Boolean'], correct: 2, explanation: "'42' is a string (str) because it's wrapped in quotes." },
            { q: 'A Python list  [1, 2, 3]  is:', options: ['Immutable - cannot be changed', 'Mutable - can be modified after creation', 'Always sorted automatically', 'Only for numbers'], correct: 1, explanation: 'Lists are mutable - you can add, remove, or change elements.' },
          ]
        },
        {
          state: 'locked', icon: UI_ICONS.lock, name: 'Object-Oriented Python', sub: 'Locked',
          xp: 70, duration: '14 min', q: 16,
          desc: 'Classes, objects, inheritance - the OOP paradigm in Python.',
          topics: ['Classes', 'Inheritance', 'Encapsulation', 'Polymorphism'],
          topicsDone: [false, false, false, false],
          quiz: [
            { q: 'In Python, what does  __init__  do?', options: ['Deletes an object', 'Initializes a new instance of a class', 'Imports a module', 'Creates a loop'], correct: 1, explanation: '__init__ is the constructor - runs automatically when you create a new object.' },
            { q: 'Inheritance in OOP allows:', options: ['A class to receive money', 'A subclass to reuse code from a parent class', 'Two classes to share the same name', 'A method to call itself'], correct: 1, explanation: 'Inheritance lets a child class reuse and extend a parent class.' },
            { q: "Encapsulation means:", options: ['Wrapping code in a capsule shape', 'Bundling data and methods together while hiding internal details', 'Making all variables global', 'Using only one class per file'], correct: 1, explanation: 'Encapsulation bundles data and the methods that operate on it into a class.' },
          ]
        },
        {
          state: 'locked', icon: UI_ICONS.lock, name: 'Data Structures', sub: 'Locked',
          xp: 80, duration: '16 min', q: 18,
          desc: 'Arrays, linked lists, stacks, queues, trees, graphs - the toolkit of algorithms.',
          topics: ['Arrays & Lists', 'Linked Lists', 'Stacks & Queues', 'Trees & Graphs'],
          topicsDone: [false, false, false, false],
          quiz: [
            { q: 'A stack follows which order?', options: ['FIFO - First In, First Out', 'LIFO - Last In, First Out', 'Sorted order', 'Random order'], correct: 1, explanation: 'A stack is LIFO - like a stack of plates.' },
            { q: 'Accessing an element by index in an array has time complexity:', options: ['O(n)', 'O(log n)', 'O(n²)', 'O(1)'], correct: 3, explanation: 'Array access by index is O(1) - constant time.' },
            { q: 'In a linked list, each node stores:', options: ['Only the data value', 'Only a pointer to the next node', 'Data and a reference to the next node', 'An index and data'], correct: 2, explanation: 'Each linked list node contains the data AND a pointer to the next node.' },
          ]
        },
        {
          state: 'locked', icon: UI_ICONS.lock, name: 'Algorithms & Big-O', sub: 'Locked',
          xp: 90, duration: '18 min', q: 20,
          desc: 'Sorting, searching, and analyzing algorithm efficiency with Big-O notation.',
          topics: ['Big-O Notation', 'Sorting Algorithms', 'Binary Search', 'Dynamic Programming'],
          topicsDone: [false, false, false, false],
          quiz: [
            { q: 'O(n²) time complexity means runtime grows:', options: ['Linearly with input size', 'As the square of input size', 'Logarithmically', 'Constantly'], correct: 1, explanation: 'O(n²) is quadratic - if input doubles, work quadruples.' },
            { q: 'Binary search has a time complexity of:', options: ['O(n)', 'O(n²)', 'O(log n)', 'O(1)'], correct: 2, explanation: 'Binary search halves the search space each step → O(log n).' },
            { q: 'Which sorting algorithm guarantees O(n log n) in all cases?', options: ['Bubble Sort', 'Insertion Sort', 'Merge Sort', 'Selection Sort'], correct: 2, explanation: 'Merge Sort always achieves O(n log n).' },
          ]
        },
        {
          state: 'locked', icon: UI_ICONS.lock, name: 'Web Development', sub: 'Locked',
          xp: 75, duration: '15 min', q: 16,
          desc: 'HTML, CSS, JavaScript - build real websites from scratch.',
          topics: ['HTML Basics', 'CSS Styling', 'JavaScript', 'DOM Manipulation'],
          topicsDone: [false, false, false, false],
          quiz: [
            { q: 'HTML stands for:', options: ['HyperText Markup Language', 'High-level Text Management Language', 'Hyperlink and Text Manipulation Language', 'Home Tool Markup Language'], correct: 0, explanation: 'HTML (HyperText Markup Language) is the standard language for creating web pages.' },
            { q: "In CSS, which selector targets elements with class 'btn'?", options: ['#btn', '.btn', 'btn', '*btn'], correct: 1, explanation: '.btn targets class selectors.' },
            { q: 'The DOM (Document Object Model) is:', options: ["JavaScript's tree representation of an HTML page", 'A CSS styling system', 'A type of HTML tag', 'A web server protocol'], correct: 0, explanation: "The DOM is JavaScript's representation of the HTML page as a tree of objects." },
          ]
        },
        {
          state: 'locked', icon: UI_ICONS.lock, name: 'Machine Learning Intro', sub: 'Locked',
          xp: 110, duration: '20 min', q: 24,
          desc: 'Supervised learning, neural networks, and training your first ML model.',
          topics: ["What is ML?", 'Linear Regression', 'Neural Networks', 'Training & Evaluation'],
          topicsDone: [false, false, false, false],
          quiz: [
            { q: 'In supervised learning, training data includes:', options: ['Only input features', 'Input features AND labeled outputs', 'Only the expected outputs', 'Unlabeled data only'], correct: 1, explanation: 'Supervised learning trains on labeled pairs of input (features) and correct output (label).' },
            { q: 'Linear regression predicts:', options: ['A category or class label', 'A continuous numerical value', 'Whether data is anomalous', 'The next item in a sequence'], correct: 1, explanation: 'Linear regression predicts a continuous numerical output.' },
            { q: 'Overfitting means the model:', options: ['Is too simple to learn patterns', 'Has memorized training data but fails on new data', 'Uses too many training examples', 'Takes too long to train'], correct: 1, explanation: "Overfitting: the model memorizes training data's noise instead of generalizing." },
          ]
        },
      ]
    },

    finance: {
      title: `${UI_ICONS.finance} Finance`,
      level: 'Beginner',
      completed: 0,
      nextLesson: 'Money Basics',
      nodes: [
        {
          state: 'current', icon: UI_ICONS.finance, name: 'Money Basics', sub: 'Start Here',
          xp: 45, duration: '8 min', q: 10,
          desc: 'Build financial foundations: income, expenses, savings, and cash flow.',
          topics: ['Income vs Expenses', 'Needs vs Wants', 'Emergency Fund', 'Cash Flow'],
          topicsDone: [false, false, false, false],
          quiz: [
            { q: 'Cash flow is:', options: ['Total debt only', 'Money coming in minus money going out', 'Your credit score', 'Only your paycheck'], correct: 1, explanation: 'Cash flow tracks inflows and outflows.' },
            { q: 'A strong starter emergency fund target is usually:', options: ['$100', '1 month of expenses', '3 to 6 months of essential expenses', '25 years of expenses'], correct: 2, explanation: 'A common recommendation is keeping 3 to 6 months of essential expenses.' },
            { q: 'A "need" is best described as:', options: ['Something nice to have', 'A required expense for basic living', 'Any purchase over $100', 'Anything bought online'], correct: 1, explanation: 'Needs are essentials such as housing, basic food, utilities, and transportation.' },
          ]
        },
        {
          state: 'locked', icon: UI_ICONS.lock, name: 'Budgeting Systems', sub: 'Locked',
          xp: 55, duration: '10 min', q: 12,
          desc: 'Use practical budgeting frameworks to control spending and save consistently.',
          topics: ['50/30/20 Rule', 'Zero-Based Budget', 'Sinking Funds', 'Expense Tracking'],
          topicsDone: [false, false, false, false],
          quiz: [
            { q: 'In a 50/30/20 budget, 20% is generally for:', options: ['Entertainment', 'Savings and debt payoff', 'Rent only', 'Taxes only'], correct: 1, explanation: 'The 20% bucket is commonly used for savings, investing, and extra debt payments.' },
            { q: 'Zero-based budgeting means:', options: ['Never spend anything', 'Income minus expenses equals zero on paper', 'Use only cash', 'Save 0% monthly'], correct: 1, explanation: 'Every dollar gets assigned a job.' },
            { q: 'A sinking fund helps you:', options: ['Increase credit card debt', 'Prepare gradually for expected large expenses', 'Avoid all taxes', 'Predict stock prices'], correct: 1, explanation: 'Sinking funds spread known upcoming costs across multiple months.' },
          ]
        },
        {
          state: 'locked', icon: UI_ICONS.lock, name: 'Interest & Debt', sub: 'Locked',
          xp: 65, duration: '12 min', q: 14,
          desc: 'Understand simple vs compound interest and strategies to reduce debt faster.',
          topics: ['Simple Interest', 'Compound Interest', 'APR', 'Debt Snowball vs Avalanche'],
          topicsDone: [false, false, false, false],
          quiz: [
            { q: 'Compound interest is interest calculated on:', options: ['Principal only', 'Principal plus previously earned interest', 'Taxes only', 'Fees only'], correct: 1, explanation: 'Compounding adds interest to the base.' },
            { q: 'Debt avalanche prioritizes:', options: ['Smallest balances first', 'Highest interest rates first', 'Newest debt first', 'Mortgage first always'], correct: 1, explanation: 'Avalanche minimizes total interest by targeting the highest APR debt first.' },
            { q: 'APR is primarily a measure of:', options: ['Annual borrowing cost rate', 'Monthly savings amount', 'Net worth', 'Inflation'], correct: 0, explanation: 'APR expresses annual borrowing cost.' },
          ]
        },
        {
          state: 'locked', icon: UI_ICONS.lock, name: 'Investing Fundamentals', sub: 'Locked',
          xp: 75, duration: '14 min', q: 16,
          desc: 'Learn risk, diversification, index funds, and long-term investing habits.',
          topics: ['Risk vs Return', 'Diversification', 'Index Funds', 'Time Horizon'],
          topicsDone: [false, false, false, false],
          quiz: [
            { q: 'Diversification helps by:', options: ['Guaranteeing profits', 'Spreading risk across assets', 'Eliminating taxes', 'Doubling returns immediately'], correct: 1, explanation: 'Holding varied assets can reduce the impact of one investment performing poorly.' },
            { q: 'An index fund usually aims to:', options: ['Beat every stock daily', 'Track a market index', 'Invest in one company only', 'Avoid all risk'], correct: 1, explanation: 'Index funds are designed to mirror benchmark performance.' },
            { q: 'Longer investment horizons generally allow investors to:', options: ['Take no risk', 'Better tolerate short-term volatility', 'Ignore fees', 'Predict exact market tops'], correct: 1, explanation: 'More time can smooth short-term swings and support compounding.' },
          ]
        },
        {
          state: 'locked', icon: UI_ICONS.lock, name: 'Financial Statements', sub: 'Locked',
          xp: 80, duration: '15 min', q: 18,
          desc: 'Read income statements, balance sheets, and cash flow statements.',
          topics: ['Revenue & Profit', 'Assets & Liabilities', 'Operating Cash Flow', 'Key Ratios'],
          topicsDone: [false, false, false, false],
          quiz: [
            { q: 'The balance sheet equation is:', options: ['Assets = Liabilities + Equity', 'Profit = Revenue + Expenses', 'Cash Flow = Assets - Equity', 'Revenue = Cash + Debt'], correct: 0, explanation: 'Assets are financed by liabilities and owner equity.' },
            { q: 'Net income appears on the:', options: ['Income statement', 'Only balance sheet', 'Only cash flow statement', 'Tax return only'], correct: 0, explanation: 'Net income is the bottom-line result on the income statement.' },
            { q: 'Positive operating cash flow generally indicates:', options: ['Core operations generate cash', 'The company has no debt', 'Stock price must rise', 'No expenses were paid'], correct: 0, explanation: 'Operating cash flow reflects cash generated by core business activities.' },
          ]
        },
      ]
    }
  };
}
