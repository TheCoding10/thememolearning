import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

const MAX_HEARTS = 5;

const SLIDES = [
  {
    type: 'theory',
    title: 'What Is Computer Science? 💻',
    text: 'Computer Science is the study of computation, algorithms, data structures, programming languages, and the principles that make computers useful.\n\nIt is NOT just about writing code. CS is a deep intellectual discipline - a blend of mathematics, engineering, and science - focused on understanding what problems computers can solve, how efficiently they can solve them, and how to build reliable, scalable systems.',
    bullets: [
      '🧠 CS studies both the theory AND practice of computing',
      '🔬 It asks: "What can be computed, and how efficiently?"',
      '🏗️  It also asks: "How do we build software that actually works?"',
      '🌍 CS impacts every field - from medicine to music to space exploration',
    ],
    tip: 'Think of Computer Science like physics for machines. Just as physics explains how the universe works, CS explains the rules and limits of computation itself.',
  },
  {
    type: 'theory',
    title: 'CS is NOT Just Coding 🚫💻',
    text: 'A common misconception is that Computer Science = programming. In reality, programming is just one tool that computer scientists use.\n\nCS is about ideas. A computer scientist who writes no code can still make groundbreaking contributions - by proving what is mathematically impossible to compute, inventing a faster sorting algorithm, or designing a new programming language.',
    bullets: [
      '📐 CS includes formal mathematics and logic',
      '🔢 Cryptographers protect internet banking using pure math',
      '🧮 Theorists proved some problems are unsolvable - before any computer existed',
      '🎓 Alan Turing defined "computation" in 1936 - a decade before electronic computers',
    ],
    tip: 'Alan Turing published his foundational theory of computation in 1936 - describing a theoretical "Turing Machine" - long before real electronic computers were built. The ideas came before the machines.',
  },
  {
    type: 'theory',
    title: 'A Brief History of Computer Science 📜',
    text: 'Computer Science has roots going back centuries. Understanding the history helps you appreciate how the discipline evolved.\n\n1837 - Charles Babbage designed the Analytical Engine, the first programmable mechanical computer.\n1843 - Ada Lovelace wrote the first algorithm intended for a machine - making her the world\'s first programmer.\n1936 - Alan Turing published "On Computable Numbers," formally defining what computation means.\n1945 - John von Neumann described the stored-program architecture all modern computers still use.\n1969 - The Internet\'s ancestor (ARPANET) went online.\n1991 - The World Wide Web was invented by Tim Berners-Lee.\n2012 - Deep learning revolutionized AI, kicking off the modern era.',
    bullets: [
      '🤖 1936: Turing defines the mathematical model of a computer',
      '💾 1945: Von Neumann architecture - store data and program together',
      '🌐 1991: The Web makes information universally accessible',
      '🧬 2012–now: AI, machine learning, quantum computing reshape everything',
    ],
    tip: 'Notice how CS history alternates between theoretical breakthroughs (Turing 1936) and engineering milestones (ARPANET 1969). Theory and practice always advance together.',
  },
  {
    type: 'theory',
    title: 'The 5 Core Pillars of CS 🏛️',
    text: 'Computer Science can be organized into five foundational pillars. Every topic you study in CS connects to at least one of these:\n\n1. Algorithms & Problem Solving - step-by-step methods for solving problems\n2. Data Structures - ways to organize and store data efficiently\n3. Programming & Software Engineering - writing, testing, and maintaining code\n4. Computer Organization & Architecture - how hardware executes instructions\n5. Theory of Computation - the mathematical limits of what computers can do',
    bullets: [
      '🔑 Algorithms: the "how" of solving a problem step by step',
      '📦 Data Structures: the "where" and "how" of organizing information',
      '🖊️  Programming: translating ideas into instructions a computer executes',
      '⚙️  Architecture: the physical circuits, memory, and processors beneath software',
      '📐 Theory: what is provably computable - or impossible',
    ],
    tip: 'All five pillars are studied in a 4-year CS degree. This course introduces each one at a beginner level so you build the right mental model from day one.',
  },
  {
    type: 'theory',
    title: 'Algorithms - The Heart of CS 🧩',
    text: 'An algorithm is a finite, step-by-step set of instructions that solves a well-defined problem.\n\nAlgorithms must be:\n• Finite - they must eventually stop\n• Definite - each step must be precisely defined (no ambiguity)\n• Effective - each step must be simple enough to actually carry out\n• Correct - the output must be right for every valid input\n\nEvery program you have ever used runs algorithms. Google ranks billions of web pages in milliseconds using PageRank. GPS finds your fastest route using Dijkstra\'s algorithm. Spotify recommends songs using collaborative filtering.',
    bullets: [
      '🍳 A recipe is an algorithm - ingredients are inputs, dish is output',
      '🔍 Binary Search finds items 1,000× faster than scanning one-by-one',
      '⚡ A fast algorithm can outperform faster hardware by millions-to-one',
      '🎯 Algorithm design is considered the highest skill in CS',
    ],
    tip: 'The difference between O(n) and O(n²) algorithms: at n=1,000,000 inputs, O(n) does 1M operations. O(n²) does 1,000,000,000,000 - one trillion. Algorithm choice matters infinitely more than raw CPU speed.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'An __________ is a finite, step-by-step set of instructions that solves a well-defined problem. Choose the correct term.',
    codeParts: ['# The foundation of all computing\nmy_', ' = "finite steps to solve a problem"\nprint(my_algorithm)'],
    answer: 'algorithm',
    tiles: ['algorithm', 'program', 'function', 'variable'],
  },
  {
    type: 'theory',
    title: 'Data Structures - Organizing Information 📦',
    text: 'A data structure is a way of organizing and storing data so it can be accessed and modified efficiently.\n\nChoosing the right data structure is often just as important as choosing the right algorithm. The same problem can be 1,000× faster with the right structure.\n\nCommon data structures:\n• Array - items stored in a sequence, accessed by index (fast lookup)\n• Linked List - items chained together with pointers (fast insertion)\n• Stack - Last In, First Out (like a stack of plates)\n• Queue - First In, First Out (like a line at the store)\n• Hash Table - key→value pairs for nearly instant lookup\n• Tree - hierarchical structure (file systems, HTML DOM, databases)\n• Graph - nodes connected by edges (maps, social networks, the Web)',
    bullets: [
      '📋 Arrays power spreadsheets, game grids, and image pixels',
      '📚 Stacks power the "undo" feature in every text editor',
      '🗺️  Graphs model roads, social connections, and the entire Internet',
      '🔑 Hash tables make Python dictionaries, JSON objects, and databases fast',
    ],
    tip: 'When an interviewer at Google or Amazon asks a CS question, they\'re almost always testing whether you can pick the right data structure for a problem. It is the core skill of practical CS.',
  },
  {
    type: 'theory',
    title: 'Hardware vs. Software 🖥️ vs 🖊️',
    text: 'Computer Science spans two worlds: hardware and software.\n\nHARDWARE is the physical machine:\n• CPU (Central Processing Unit) - the "brain"; executes billions of instructions per second\n• RAM (Random Access Memory) - fast, temporary storage; holds running programs\n• Storage (SSD/HDD) - slow, permanent storage; holds files and data\n• GPU (Graphics Processing Unit) - handles parallel computations (graphics, AI)\n• Network Interface Card - connects your computer to the internet\n\nSOFTWARE is the instructions that tell hardware what to do:\n• System Software - Operating System (Windows, macOS, Linux) manages everything\n• Application Software - the apps you use (browser, games, tools)\n• Firmware - embedded software baked into hardware devices',
    bullets: [
      '🧠 A modern CPU executes ~3 billion instructions every single second',
      '⚡ RAM is ~100× faster to access than an SSD',
      '🔄 Without an OS, raw hardware can do nothing useful',
      '🔗 Hardware and software co-evolve - new software demands new hardware',
    ],
    tip: 'The CPU processes instructions stored in RAM. When you open a program, it is copied from slow storage (SSD) into fast RAM so the CPU can execute it at full speed.',
  },
  {
    type: 'theory',
    title: 'Programming Languages 🗣️',
    text: 'A programming language is a formal notation for writing instructions that a computer can execute.\n\nLanguages exist on a spectrum from low-level (close to hardware) to high-level (close to human language):\n\nLow-level languages:\n• Machine code - raw binary (10110000 01100001) that the CPU directly executes\n• Assembly - human-readable version of machine code (MOV AL, 61h)\n\nHigh-level languages:\n• C/C++ - very fast, used in operating systems and game engines\n• Java - "write once, run anywhere" via the JVM\n• Python - readable, fast to write, dominant in data science and AI\n• JavaScript - runs in browsers, powers every website\n• Rust - modern systems language with guaranteed memory safety\n\nAll high-level code is eventually translated to machine code - by a compiler or interpreter.',
    bullets: [
      '📜 There are 700+ programming languages in existence',
      '⚙️  C still powers the Linux kernel, iOS, and Windows',
      '🤖 Python runs 70% of all machine learning research',
      '🌐 JavaScript is the only language that runs natively in every browser',
    ],
    tip: 'Learning your first language teaches you HOW to code. Learning your second teaches you that the concepts - variables, loops, functions - are universal. After two languages, picking up any new one takes weeks, not years.',
  },
  {
    type: 'theory',
    title: 'Abstraction - The Most Powerful Idea in CS 🧱',
    text: 'Abstraction means hiding complexity behind a simpler interface. It is the single most important concept in all of Computer Science.\n\nWithout abstraction, computing as we know it would be impossible:\n\nLevel 1 - Transistors: billions of tiny switches (on/off)\nLevel 2 - Logic gates: AND, OR, NOT circuits built from transistors\nLevel 3 - Binary arithmetic: adding, comparing numbers using logic gates\nLevel 4 - Machine code: binary instructions the CPU understands\nLevel 5 - Assembly: human-readable machine code (ADD, MOV, JMP)\nLevel 6 - C/C++: functions, loops, memory management\nLevel 7 - Python/Java: classes, libraries, automatic memory\nLevel 8 - Web frameworks (React, Django): components and state\nLevel 9 - You, writing a 5-line script that queries an AI and sends an email',
    bullets: [
      '🏗️  Each layer hides the complexity below it completely',
      '📞 When you call a function, you don\'t need to know how it works inside',
      '🌐 Every internet request goes through 7 layers of network abstraction',
      '🎭 Abstraction lets one programmer do the work of millions of transistors',
    ],
    tip: 'A senior engineer\'s primary skill is NOT knowing more syntax. It\'s designing clean abstractions - drawing the right invisible lines between components so systems stay manageable.',
  },
  {
    type: 'theory',
    title: 'Binary - How Computers Think 🔢',
    text: 'Computers store and process EVERYTHING as binary - sequences of 0s and 1s (bits).\n\nWhy binary? Because transistors have exactly two states: ON (1) and OFF (0). Binary maps perfectly to physical hardware.\n\nBit groupings:\n• 1 bit - the smallest unit: 0 or 1\n• 1 byte = 8 bits - can represent 256 different values (0–255)\n• 1 kilobyte (KB) = 1,024 bytes\n• 1 megabyte (MB) = 1,024 KB\n• 1 gigabyte (GB) = 1,024 MB\n\nBinary represents everything:\n• Numbers: 1010₂ = 10 in decimal\n• Text: the letter "A" = 01000001₂ (ASCII/Unicode)\n• Images: each pixel = 3 bytes of RGB color values\n• Sound: audio is sampled into binary numbers 44,100 times per second',
    bullets: [
      '💾 1 byte (8 bits) can store any letter, digit, or punctuation character',
      '🖼️  A 12MP phone photo = ~36 million bytes of raw pixel data',
      '🔢 Computers add, compare, and process binary in nanoseconds',
      '🔐 Encryption scrambles binary data mathematically to protect it',
    ],
    tip: 'Binary is base-2 (digits 0 and 1). Decimal is base-10 (digits 0–9). To read binary: 1011 = 1×8 + 0×4 + 1×2 + 1×1 = 11. Every number, image, and song is just ones and zeros, interpreted correctly.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'Computers store all data as __________ - sequences of 0s and 1s. Complete the code.',
    codeParts: ['# Everything is stored in this format\ndata_format = "', '"\nprint("Computers think in:", data_format)'],
    answer: 'binary',
    tiles: ['binary', 'decimal', 'hexadecimal', 'unicode'],
  },
  {
    type: 'theory',
    title: 'Major Fields Within Computer Science 🌐',
    text: 'Computer Science branches into many specialized fields. Here are the most important:\n\n🤖 Artificial Intelligence & Machine Learning - building systems that learn and reason\n📊 Data Science & Big Data - extracting knowledge from massive datasets\n🔐 Cybersecurity - protecting systems, networks, and data from attacks\n🌐 Networking - how computers communicate globally (TCP/IP, DNS, HTTP)\n🗄️  Databases - storing, querying, and managing structured data (SQL, NoSQL)\n💻 Operating Systems - managing hardware resources for all other software\n🎮 Computer Graphics - rendering images, animations, and virtual worlds\n⚙️  Compilers - translating high-level code to machine instructions\n🧮 Theory of Computation - mathematical limits of what computers can solve\n📱 Human-Computer Interaction (HCI) - designing interfaces humans can use',
    bullets: [
      '🤖 AI/ML is the fastest-growing field in CS - driven by deep learning',
      '🔐 Cybersecurity costs the global economy $8 trillion per year in damages',
      '🗄️  SQL (database query language) is used by virtually every company on Earth',
      '🎮 Modern game engines render 60+ photorealistic frames per second',
    ],
    tip: 'You don\'t need to specialize immediately. Most working software engineers use knowledge from 3–5 of these fields daily. A full-stack developer needs networking, databases, security, and UI - all at once.',
  },
  {
    type: 'theory',
    title: 'How CS Solves Real Problems 🔬',
    text: 'Computer Science is not abstract - it solves real, urgent, world-changing problems:\n\n🏥 Medicine: AI reads MRI scans faster and more accurately than radiologists. Genomics algorithms decoded the human genome in 13 years; today the same job takes 24 hours.\n\n🌍 Climate: Climate models run on supercomputers doing quadrillions of calculations to simulate Earth\'s atmosphere.\n\n💰 Finance: High-frequency trading algorithms execute millions of trades per second. Fraud detection systems block billions in theft every day.\n\n🚗 Transportation: Self-driving car software processes 1TB of sensor data per hour using real-time computer vision algorithms.\n\n🔬 Science: The 2019 first photograph of a black hole required algorithms to combine radio-telescope data from across the planet.',
    bullets: [
      '🧬 CRISPR gene editing uses algorithms to find target DNA sequences',
      '🌏 Google Maps solves shortest-path for 1B+ users with <100ms latency',
      '🏥 DeepMind\'s AlphaFold solved 50-year protein folding problem in 2020',
      '🚀 SpaceX rockets land autonomously using real-time control algorithms',
    ],
    tip: 'If you want to change the world, CS is one of the highest-leverage skills you can develop. Every major problem humanity faces - health, climate, education, poverty - has a computational component.',
  },
  {
    type: 'theory',
    title: 'Computational Thinking 🧠',
    text: 'Computational Thinking is a problem-solving framework used by computer scientists. It has four key components:\n\n1. DECOMPOSITION - break a complex problem into smaller, manageable sub-problems\n   Example: Building a website → front-end, back-end, database, hosting\n\n2. PATTERN RECOGNITION - find similarities and recurring structures\n   Example: Every user login problem follows the same auth pattern\n\n3. ABSTRACTION - focus on essential information, ignore irrelevant detail\n   Example: Google Maps abstracts roads as a graph - ignoring road width, scenery, etc.\n\n4. ALGORITHM DESIGN - create a step-by-step solution and test it\n   Example: Design a recipe-like process that solves the sub-problems in order\n\nThese four skills transfer far beyond programming - they improve decision-making, engineering design, scientific research, and even everyday life.',
    bullets: [
      '🧩 Decomposition: every big project is small tasks stacked together',
      '🔄 Pattern Recognition: 90% of bugs come from 10% of recurring mistake types',
      '🎭 Abstraction: knowing what to IGNORE is as important as what to include',
      '📋 Algorithm Design: thinking before coding saves 10× the time later',
    ],
    tip: 'Studies show that learning computational thinking improves logical reasoning skills even in subjects with no computers at all - mathematics, writing, and business strategy all benefit.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'Breaking a complex problem into smaller sub-problems is called __________. Pick the right term.',
    codeParts: ['# Step 1 of Computational Thinking\nstrategy = "', '"\nprint("Use", strategy, "to break problems down")'],
    answer: 'decomposition',
    tiles: ['decomposition', 'abstraction', 'iteration', 'recursion'],
  },
  {
    type: 'complete',
    title: 'Lesson Complete! 🎉',
    text: 'Incredible work! You\'ve built a solid foundation in Computer Science.\n\n✅ What Computer Science actually is (not just coding)\n✅ The history - Turing, Lovelace, von Neumann, the Web\n✅ The 5 core pillars: Algorithms, Data Structures, Programming, Architecture, Theory\n✅ Algorithms and why they matter more than hardware speed\n✅ Data structures: arrays, stacks, queues, hash tables, graphs\n✅ Hardware vs. Software and how they work together\n✅ Programming languages from machine code to Python\n✅ Abstraction: the most important idea in CS\n✅ Binary: how computers represent all information\n✅ Major fields in CS: AI, cybersecurity, databases, networks, and more\n✅ How CS solves real-world problems in medicine, climate, and space\n✅ Computational Thinking: decomposition, patterns, abstraction, algorithms',
  },
];

function CodeDisplay({ slide, selected, feedback }) {
  if (slide.type === 'fillblank') {
    const [before, after] = slide.codeParts;
    const blankColor = feedback === 'correct' ? '#4ade80'
      : feedback === 'wrong' ? '#f87171'
      : selected ? '#c4b5fd' : '#94a3b8';
    const borderColor = feedback === 'correct' ? '#4ade80'
      : feedback === 'wrong' ? '#f87171'
      : '#7c3aed';

    return (
      <div style={{ background: '#1e293b', borderRadius: 14, padding: '1.25rem 1.5rem', marginBottom: '1.5rem', fontFamily: "'Fira Code','Courier New',monospace", fontSize: '1rem', lineHeight: 1.8, boxShadow: '0 4px 20px rgba(0,0,0,0.15)' }}>
        <span style={{ color: '#e2e8f0' }}>{before}</span>
        <span style={{
          display: 'inline-block',
          minWidth: 100, padding: '1px 10px',
          borderBottom: `2.5px solid ${borderColor}`,
          color: blankColor,
          fontWeight: 700, textAlign: 'center',
          transition: 'color 0.2s, border-color 0.2s',
          verticalAlign: 'middle',
        }}>
          {selected || '      '}
        </span>
        <span style={{ color: '#e2e8f0', whiteSpace: 'pre-wrap' }}>{after}</span>
      </div>
    );
  }

  return null;
}

export default function CSWhatIsCSLessonPage() {
  const navigate = useNavigate();
  const [slideIdx, setSlideIdx] = useState(0);
  const [hearts, setHearts] = useState(MAX_HEARTS);
  const [selected, setSelected] = useState(null);
  const [feedback, setFeedback] = useState(null);
  const [sliding, setSliding] = useState(false);
  const [slideOut, setSlideOut] = useState(false);

  const slide = SLIDES[slideIdx];
  const progress = Math.round((slideIdx / (SLIDES.length - 1)) * 100);

  function goNext() {
    setSlideOut(true);
    setSliding(true);
    setTimeout(() => {
      setSlideIdx(i => i + 1);
      setSelected(null);
      setFeedback(null);
      setSlideOut(false);
      window.scrollTo(0, 0);
      setTimeout(() => setSliding(false), 320);
    }, 280);
  }

  function checkAnswer() {
    if (!selected || feedback) return;
    if (selected === slide.answer) {
      setFeedback('correct');
      setTimeout(goNext, 1000);
    } else {
      setFeedback('wrong');
      setHearts(h => Math.max(0, h - 1));
      setTimeout(() => {
        setFeedback(null);
        setSelected(null);
      }, 900);
    }
  }

  const contentStyle = {
    transition: 'opacity 0.28s ease, transform 0.28s ease',
    opacity: sliding ? 0 : 1,
    transform: sliding
      ? slideOut ? 'translateX(-32px)' : 'translateX(32px)'
      : 'translateX(0)',
  };

  return (
    <div style={{ minHeight: '100vh', background: '#f8fafc', fontFamily: "'Plus Jakarta Sans',sans-serif", display: 'flex', flexDirection: 'column' }}>

      {/* Header */}
      <header style={{ background: '#fff', borderBottom: '1px solid #e5e7eb', padding: '0.7rem 1.2rem', display: 'flex', alignItems: 'center', gap: '0.9rem', position: 'sticky', top: 0, zIndex: 10, boxShadow: '0 1px 4px rgba(0,0,0,0.06)' }}>
        <Link to="/courses/cs/intro-to-computer-science" style={{ color: '#1d4ed8', fontWeight: 700, textDecoration: 'none', fontSize: '1.2rem', lineHeight: 1, flexShrink: 0 }}>✕</Link>
        <div style={{ flex: 1, height: 12, background: '#e5e7eb', borderRadius: 999, overflow: 'hidden' }}>
          <div style={{
            height: '100%', width: `${progress}%`,
            background: 'linear-gradient(90deg,#1d4ed8,#7c3aed)',
            borderRadius: 999, transition: 'width 0.45s ease',
          }} />
        </div>
        <div style={{ display: 'flex', gap: 3, flexShrink: 0 }}>
          {Array.from({ length: MAX_HEARTS }, (_, i) => (
            <span key={i} style={{ fontSize: '1.05rem', opacity: i < hearts ? 1 : 0.18, transition: 'opacity 0.3s' }}>❤️</span>
          ))}
        </div>
      </header>

      {/* Slide */}
      <main style={{ flex: 1, maxWidth: 640, margin: '0 auto', width: '100%', padding: '2rem 1.5rem 2.5rem', display: 'flex', flexDirection: 'column', ...contentStyle }}>

        <div style={{ fontSize: '0.72rem', fontWeight: 700, color: '#94a3b8', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '0.6rem' }}>
          {slide.type === 'complete' ? 'Complete' : `Step ${slideIdx + 1} of ${SLIDES.length}`}
        </div>

        <h2 style={{ fontSize: '1.55rem', fontWeight: 800, color: '#0f172a', margin: '0 0 0.75rem', letterSpacing: '-0.02em', lineHeight: 1.2 }}>
          {slide.title}
        </h2>

        {slide.instruction && (
          <p style={{ fontSize: '1rem', color: '#475569', margin: '0 0 1.25rem', lineHeight: 1.65 }}>
            {slide.instruction}
          </p>
        )}

        {slide.text && (
          <p style={{ fontSize: '0.95rem', color: '#334155', margin: '0 0 1.2rem', lineHeight: 1.8, whiteSpace: 'pre-line' }}>
            {slide.text}
          </p>
        )}

        {slide.bullets && (
          <ul style={{ margin: '0 0 1.2rem', padding: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            {slide.bullets.map((b, i) => (
              <li key={i} style={{
                fontSize: '0.9rem', color: '#334155', lineHeight: 1.55,
                background: '#f1f5f9', borderRadius: 10,
                padding: '0.55rem 0.9rem',
                borderLeft: '3px solid #1d4ed8',
              }}>
                {b}
              </li>
            ))}
          </ul>
        )}

        {slide.tip && (
          <div style={{
            background: '#eff6ff', border: '1.5px solid #bfdbfe',
            borderRadius: 12, padding: '0.7rem 1rem',
            marginBottom: '1.2rem', display: 'flex', gap: '0.6rem', alignItems: 'flex-start',
          }}>
            <span style={{ fontSize: '1rem', flexShrink: 0, marginTop: 1 }}>💡</span>
            <p style={{ margin: 0, fontSize: '0.88rem', color: '#1e40af', lineHeight: 1.65 }}>{slide.tip}</p>
          </div>
        )}

        {slide.codeParts && (
          <CodeDisplay slide={slide} selected={selected} feedback={feedback} />
        )}

        {feedback && (
          <div style={{
            padding: '0.75rem 1rem', borderRadius: 12, marginBottom: '1rem',
            background: feedback === 'correct' ? '#dcfce7' : '#fee2e2',
            color: feedback === 'correct' ? '#166534' : '#991b1b',
            fontWeight: 700, fontSize: '0.92rem',
            display: 'flex', alignItems: 'center', gap: '0.5rem',
            border: `1.5px solid ${feedback === 'correct' ? '#bbf7d0' : '#fecaca'}`,
          }}>
            {feedback === 'correct' ? '✅ Correct! Nice work!' : '❌ Not quite - try again!'}
          </div>
        )}

        {slide.type === 'fillblank' && (
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem', marginBottom: '1.75rem' }}>
            {slide.tiles.map(tile => {
              const isSelected = selected === tile;
              return (
                <button
                  key={tile}
                  style={{
                    padding: '0.6rem 1.15rem',
                    borderRadius: 10,
                    border: `2px solid ${isSelected ? '#1d4ed8' : '#e2e8f0'}`,
                    background: isSelected ? '#dbeafe' : '#fff',
                    color: isSelected ? '#1d4ed8' : '#1e293b',
                    fontWeight: 700, fontSize: '0.93rem',
                    cursor: 'pointer',
                    boxShadow: isSelected ? '0 0 0 3px rgba(29,78,216,0.15)' : '0 2px 4px rgba(0,0,0,0.06)',
                    transition: 'all 0.15s ease',
                    transform: isSelected ? 'scale(1.05)' : 'scale(1)',
                  }}
                  onClick={() => !feedback && setSelected(isSelected ? null : tile)}
                >
                  {tile}
                </button>
              );
            })}
          </div>
        )}

        <div style={{ flex: 1 }} />

        {slide.type === 'theory' && (
          <button
            style={{
              width: '100%', padding: '0.95rem',
              background: 'linear-gradient(135deg,#1d4ed8,#7c3aed)',
              color: '#fff', border: 'none', borderRadius: 14,
              fontWeight: 800, fontSize: '1rem', cursor: 'pointer',
              boxShadow: '0 4px 0 #1e3a8a, 0 6px 20px rgba(29,78,216,0.3)',
              letterSpacing: '0.01em', fontFamily: 'inherit',
              transition: 'transform 0.1s, box-shadow 0.1s',
            }}
            onClick={goNext}
            onMouseDown={e => e.currentTarget.style.transform = 'translateY(2px)'}
            onMouseUp={e => e.currentTarget.style.transform = ''}
          >
            Continue →
          </button>
        )}

        {slide.type === 'fillblank' && (
          <button
            style={{
              width: '100%', padding: '0.95rem',
              background: selected && !feedback ? 'linear-gradient(135deg,#1d4ed8,#7c3aed)' : '#e2e8f0',
              color: selected && !feedback ? '#fff' : '#94a3b8',
              border: 'none', borderRadius: 14,
              fontWeight: 800, fontSize: '1rem',
              cursor: selected && !feedback ? 'pointer' : 'default',
              boxShadow: selected && !feedback ? '0 4px 0 #1e3a8a,0 6px 20px rgba(29,78,216,0.3)' : 'none',
              transition: 'all 0.2s ease',
              letterSpacing: '0.01em', fontFamily: 'inherit',
            }}
            onClick={checkAnswer}
            disabled={!selected || !!feedback}
          >
            Check Answer
          </button>
        )}

        {slide.type === 'complete' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <div style={{
              background: 'linear-gradient(135deg,#dbeafe,#ede9fe)',
              border: '1.5px solid #bfdbfe', borderRadius: 14,
              padding: '1rem 1.2rem', fontSize: '0.88rem', color: '#1e40af',
              lineHeight: 1.75, whiteSpace: 'pre-line',
            }}>
              {slide.text}
            </div>
            <button
              style={{
                width: '100%', padding: '0.95rem',
                background: 'linear-gradient(135deg,#059669,#047857)',
                color: '#fff', border: 'none', borderRadius: 14,
                fontWeight: 800, fontSize: '1rem', cursor: 'pointer',
                boxShadow: '0 4px 0 #065f46,0 6px 20px rgba(5,150,105,0.3)',
                letterSpacing: '0.01em', fontFamily: 'inherit',
              }}
              onClick={() => navigate('/courses/cs/intro-to-computer-science')}
            >
              Back to Intro to CS 🎉
            </button>
          </div>
        )}

      </main>
    </div>
  );
}
