import { useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/layout/Navbar.jsx';
import Footer from '../components/layout/Footer.jsx';
import { useScrollReveal } from '../hooks/useScrollReveal.js';

function FaqItem({ question, children }) {
  const [open, setOpen] = useState(false);
  return (
    <div className={`faq-item${open ? ' open' : ''}`}>
      <button className="faq-q" onClick={() => setOpen(o => !o)}>
        {question}
        <span className="faq-arrow">▾</span>
      </button>
      <div className="faq-a">{children}</div>
    </div>
  );
}

export default function LandingPage() {
  useScrollReveal();

  return (
    <>
      <Navbar solid />

      {/* HERO */}
      <section className="hero hero-new">
        <div className="hero-mesh"></div>
        <div className="container">
          <div className="hero-inner">
            <div className="hero-text">
              <h1 className="hero-title">
                Learn Smarter.<br />
                <span className="highlight">Achieve More.</span>
              </h1>
              <p className="hero-sub">
                MemoLearning turns Mathematics, Physics, Computer Science, and Finance into bite-sized, gamified lessons - powered by AI and built to keep you coming back every day.
              </p>
              <div className="hero-actions">
                <Link to="/onboarding" className="btn btn-primary btn-lg">Get Started - It's Free</Link>
                <Link to="/dashboard" className="btn btn-ghost btn-lg">See Demo ↗</Link>
              </div>
              <div className="hero-stats">
                <div className="hero-stat"><span className="hero-stat-num">50K+</span><span className="hero-stat-label">Active Learners</span></div>
                <div className="hero-stat-divider"></div>
                <div className="hero-stat"><span className="hero-stat-num">4.9★</span><span className="hero-stat-label">Average Rating</span></div>
                <div className="hero-stat-divider"></div>
                <div className="hero-stat"><span className="hero-stat-num">500+</span><span className="hero-stat-label">Lessons</span></div>
                <div className="hero-stat-divider"></div>
                <div className="hero-stat"><span className="hero-stat-num">80+</span><span className="hero-stat-label">Countries</span></div>
              </div>
            </div>
            <div className="hero-visual" aria-hidden="true">
              <div className="hero-visual-inner">
                <div className="hero-mascot-shell">
                  <div className="hero-mascot-glow"></div>
                  <div className="hero-mascot-orb orb-1"></div>
                  <div className="hero-mascot-orb orb-2"></div>
                  <div className="hero-mascot-orb orb-3"></div>
                  <img className="hero-mascot-avatar" src="/MEMOWITHBOOK.png" alt="Memo mascot" />
                </div>
                <div className="float-badge float-badge-xp"><span className="badge-xp-icon">⚡</span><span>+50 XP Earned</span></div>
                <div className="float-badge float-badge-streak"><span className="badge-streak-icon">🔥</span><span>15 Day Streak!</span></div>
                <div className="float-badge float-badge-level"><span className="badge-level-icon">🎉</span><span>Level 5 Unlocked</span></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="section" id="how">
        <div className="container">
          <div className="hiw-grid">
            <div className="hiw-steps-col">
              <div className="section-eyebrow">How It Works</div>
              <h2 className="section-heading">STEM mastery,<br />one lesson at a time.</h2>
              <p className="section-sub" style={{ marginBottom: '2.5rem' }}>We broke down complex subjects into short, engaging sessions designed to fit into your daily routine - no prior experience needed.</p>
              <div className="hiw-step-list">
                {[
                  { num: '01', title: 'Choose Your Subject & Level', desc: 'Pick Math, Physics, CS, or Finance. Tell us your experience level and daily goal. We build a personalized path in seconds.' },
                  { num: '02', title: 'Complete Bite-Sized Lessons', desc: 'Each lesson is 5–15 minutes: concept explanation, worked examples, interactive questions, and instant feedback.' },
                  { num: '03', title: 'Earn XP & Maintain Streaks', desc: 'Every lesson earns XP. Daily streaks build habits. Leaderboards add friendly competition. Skill trees keep you progressing.' },
                  { num: '04', title: 'Unlock Advanced Concepts', desc: 'Mastering the basics unlocks harder topics. From Algebra to Calculus, from Python to AI - your tree grows with you.' },
                ].map(s => (
                  <div key={s.num} className="hiw-step-item">
                    <div className="hiw-step-num">{s.num}</div>
                    <div className="hiw-step-body"><h3>{s.title}</h3><p>{s.desc}</p></div>
                  </div>
                ))}
              </div>
            </div>
            <div className="hiw-visual-col">
              <div className="lesson-demo-card">
                <div className="ldc-header">
                  <div className="ldc-subject-pill">📐 Mathematics · Lesson 3</div>
                  <div className="ldc-progress-wrap">
                    <div className="ldc-progress-track"><div className="ldc-progress-fill" style={{ width: '60%' }}></div></div>
                    <span style={{ fontSize: '0.72rem', fontWeight: 700, color: 'var(--blue-600)' }}>3/5</span>
                  </div>
                </div>
                <div className="ldc-question">Solve for x: &nbsp;<strong>3x + 7 = 22</strong></div>
                <div className="ldc-options">
                  <div className="ldc-option">x = 3</div>
                  <div className="ldc-option ldc-correct">x = 5 ✓</div>
                  <div className="ldc-option">x = 7</div>
                  <div className="ldc-option">x = 4</div>
                </div>
                <div className="ldc-feedback">
                  <span className="ldc-badge">✓ Correct!</span>
                  <span className="ldc-xp">+20 XP</span>
                  <span className="ldc-streak">🔥 Streak: 12</span>
                </div>
                <div className="ldc-explanation"><strong>Explanation:</strong> Subtract 7 from both sides → 3x = 15, then divide by 3 → x = 5. Always isolate the variable!</div>
                <div className="ldc-tree-preview">
                  <div className="ldc-tree-title">Your Progress</div>
                  <div className="ldc-tree-nodes">
                    <div className="ldc-node done">✓</div><div className="ldc-connector done"></div>
                    <div className="ldc-node done">✓</div><div className="ldc-connector done"></div>
                    <div className="ldc-node active">📐</div><div className="ldc-connector"></div>
                    <div className="ldc-node locked">🔒</div><div className="ldc-connector"></div>
                    <div className="ldc-node locked">🔒</div>
                  </div>
                  <div className="ldc-tree-labels"><span>Basics</span><span>Variables</span><span>Equations</span><span>Quadratic</span><span>Calculus</span></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SUBJECTS */}
      <section className="section section-alt" id="subjects">
        <div className="container">
          <div className="section-eyebrow reveal">Subjects</div>
          <h2 className="section-heading reveal">Four tracks, <span style={{ background: 'var(--grad-primary)', WebkitBackgroundClip: 'text', backgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>endless depth.</span></h2>
          <p className="section-sub reveal" style={{ marginBottom: '0.5rem' }}>From beginner fundamentals to graduate-level mastery - all structured, all interactive.</p>
          <div className="subjects-rich-grid">
            {[
              { key: 'math', icon: '📐', name: 'Mathematics', desc: 'Algebra, Geometry, Trigonometry, Calculus, Linear Algebra and Statistics. The language of the universe, taught clearly.', topics: ['Algebra', 'Trigonometry', 'Calculus', 'Linear Algebra'], count: '180+ lessons', range: 'Beginner → Advanced', grad: 'var(--grad-math)', delay: 'reveal-delay-2' },
              { key: 'physics', icon: '⚛️', name: 'Physics', desc: 'Mechanics, Thermodynamics, Electromagnetism, Optics, Quantum Mechanics & Relativity. Understand how reality works.', topics: ['Mechanics', 'E&M', 'Thermodynamics', 'Quantum'], count: '140+ lessons', range: 'Beginner → Graduate', grad: 'var(--grad-physics)', delay: 'reveal-delay-3' },
              { key: 'cs', icon: '💻', name: 'Computer Science', desc: 'Python, Data Structures, Algorithms, Web Development, Machine Learning & AI. Build real skills for the real world.', topics: ['Python', 'Data Structures', 'Algorithms', 'Machine Learning'], count: '160+ lessons', range: 'Beginner → AI/ML', grad: 'var(--grad-cs)', delay: 'reveal-delay-4' },
              { key: 'finance', icon: '💹', name: 'Finance', desc: 'Personal finance, budgeting, debt strategy, investing fundamentals, and financial statements. Build real money skills.', topics: ['Budgeting', 'Interest', 'Investing', 'Financial Literacy'], count: '150+ lessons', range: 'Beginner → Intermediate', grad: 'var(--grad-finance)', delay: 'reveal-delay-4' },
            ].map(s => (
              <Link key={s.key} className={`subject-rich-card reveal ${s.delay}`} to="/onboarding" data-subject={s.key}>
                <div className="src-accent" style={{ background: s.grad }}></div>
                <div className="src-body">
                  <div className="src-icon" style={{ background: s.grad }}>{s.icon}</div>
                  <div className="src-content">
                    <div className="src-name">{s.name}</div>
                    <div className="src-desc">{s.desc}</div>
                    <div className="src-topics">{s.topics.map(t => <span key={t}>{t}</span>)}</div>
                  </div>
                  <div className="src-meta">
                    <div className="src-count">{s.count}</div>
                    <div className="src-range">{s.range}</div>
                    <div className="src-cta">Start Learning →</div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* AI TUTOR */}
      <section className="section ai-section" id="ai">
        <div className="container">
          <div className="ai-grid">
            <div className="ai-chat-col reveal">
              <div className="chat-window">
                <div className="chat-topbar">
                  <div className="chat-avatar-sm">🤖</div>
                  <div className="chat-topbar-info">
                    <div className="chat-name">MemoAI Tutor</div>
                    <div className="chat-online">● Always online · Responds instantly</div>
                  </div>
                </div>
                <div className="chat-body">
                  <div className="chat-bubble user">How do I solve linear equations quickly without guessing? 🤔</div>
                  <div className="chat-bubble bot">
                    Use this 2-step method every time:<br /><br />
                    1) Move constants to one side.<br />
                    2) Divide by the coefficient of x.<br /><br />
                    <strong>Example: 3x + 7 = 22</strong><br />
                    Subtract 7 from both sides → 3x = 15<br />
                    Divide by 3 → <strong>x = 5</strong><br /><br />
                    Want a harder one with variables on both sides?
                  </div>
                  <div className="chat-bubble user">Yes please! Give me one with fractions too.</div>
                  <div className="chat-bubble bot bot-typing">
                    <span className="typing-dot"></span>
                    <span className="typing-dot"></span>
                    <span className="typing-dot"></span>
                  </div>
                </div>
                <div className="chat-input-row">
                  <div className="chat-input-mock">Ask anything about STEM...</div>
                  <div className="chat-send">→</div>
                </div>
              </div>
            </div>
            <div className="ai-text-col reveal reveal-delay-2">
              <div className="section-eyebrow">AI Tutor</div>
              <h2 className="section-heading">Your 24/7 personal <span style={{ background: 'var(--grad-primary)', WebkitBackgroundClip: 'text', backgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>tutor.</span></h2>
              <p className="section-sub" style={{ marginBottom: '2rem' }}>Stuck on a concept? Just ask. MemoAI explains anything in plain English, generates practice problems, and adapts to exactly how you learn.</p>
              <ul className="ai-benefit-list">
                {['Explains concepts from scratch, at your level','Generates unlimited practice problems','Step-by-step worked solutions','Covers all STEM subjects','Available instantly, 24 hours a day','Remembers your weak spots and focuses on them'].map(b => (
                  <li key={b}><span className="ai-check">✓</span> {b}</li>
                ))}
              </ul>
              <Link to="/onboarding" className="btn btn-primary btn-lg" style={{ marginTop: '1.5rem' }}>Try AI Tutor Free →</Link>
            </div>
          </div>
        </div>
      </section>

      {/* GAMIFICATION */}
      <section className="section section-alt" id="features">
        <div className="container">
          <div className="section-eyebrow reveal">Gamification</div>
          <h2 className="section-heading reveal">Built to keep you <span style={{ background: 'var(--grad-primary)', WebkitBackgroundClip: 'text', backgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>coming back.</span></h2>
          <p className="section-sub reveal" style={{ marginBottom: 0 }}>Learning science meets game design. Every feature is engineered to build an unbreakable daily habit.</p>
          <div className="bento-grid">
            <div className="bento-cell bento-large reveal">
              <div className="bento-label">🌳 Skill Trees</div>
              <div className="bento-desc">Every subject has a branching skill tree. Complete foundational lessons to unlock advanced concepts. See your knowledge grow visually.</div>
              <div className="bento-tree-visual">
                <div className="bv-node done">✓<div className="bv-tooltip">Intro to Algebra</div></div>
                <div className="bv-line done"></div>
                <div className="bv-node done">✓<div className="bv-tooltip">Linear Equations</div></div>
                <div className="bv-line done"></div>
                <div className="bv-node active">📊<div className="bv-tooltip">Quadratic Equations</div></div>
                <div className="bv-line"></div>
                <div className="bv-node locked">🔒<div className="bv-tooltip">Trigonometry</div></div>
                <div className="bv-line"></div>
                <div className="bv-node locked">🔒<div className="bv-tooltip">Calculus</div></div>
              </div>
            </div>
            <div className="bento-cell bento-medium reveal reveal-delay-1">
              <div className="bento-label">🔥 Daily Streaks</div>
              <div className="bento-desc">Miss a day? Lose your streak. The pressure is motivating - in the best way.</div>
              <div className="bento-streak-visual">
                <div className="streak-flame">🔥</div>
                <div className="streak-count">15</div>
                <div className="streak-label">Day Streak</div>
                <div className="streak-days">
                  <span className="sd done">M</span><span className="sd done">T</span><span className="sd done">W</span>
                  <span className="sd done">T</span><span className="sd done">F</span><span className="sd today">S</span><span className="sd">S</span>
                </div>
              </div>
            </div>
            <div className="bento-cell bento-small reveal reveal-delay-1">
              <div className="bento-icon">⚡</div>
              <div className="bento-label">XP Points</div>
              <div className="bento-desc">Earn XP for every lesson, quiz, and streak day. Watch your total climb.</div>
              <div className="bento-xp-bar">
                <div className="bxp-track"><div className="bxp-fill" style={{ width: '68%' }}></div></div>
                <div className="bxp-nums"><span>1,250 XP</span><span>Level 9: 1,500</span></div>
              </div>
            </div>
            <div className="bento-cell bento-small reveal reveal-delay-2">
              <div className="bento-icon">🏆</div>
              <div className="bento-label">Leaderboards</div>
              <div className="bento-desc">Compete globally and with friends. Weekly rankings across every subject.</div>
              <div className="bento-leaderboard">
                <div className="bl-row"><span className="bl-rank gold">🥇</span><span className="bl-name">Alex T.</span><span className="bl-xp">3,840 XP</span></div>
                <div className="bl-row"><span className="bl-rank silver">🥈</span><span className="bl-name">Sarah M.</span><span className="bl-xp">3,210 XP</span></div>
                <div className="bl-row you"><span className="bl-rank">4</span><span className="bl-name">You</span><span className="bl-xp">1,250 XP</span></div>
              </div>
            </div>
            <div className="bento-cell bento-small reveal reveal-delay-2">
              <div className="bento-icon">🏅</div>
              <div className="bento-label">Mastery Levels</div>
              <div className="bento-desc">Bronze, Silver, and Gold mastery for every topic.</div>
              <div className="bento-mastery">
                <div className="bm-badge bronze">🥉 Bronze</div>
                <div className="bm-badge silver">🥈 Silver</div>
                <div className="bm-badge gold">🥇 Gold</div>
              </div>
            </div>
            <div className="bento-cell bento-small reveal reveal-delay-3">
              <div className="bento-icon">🤖</div>
              <div className="bento-label">AI Tutor</div>
              <div className="bento-desc">Stuck? Ask MemoAI anything. It explains, quizzes, and adapts to how you learn.</div>
              <div className="bento-ai-preview">
                <div className="bap-msg user">Explain derivatives</div>
                <div className="bap-msg bot">A derivative measures the rate of change of a function at any point. Think of it as the slope of a curve! 📈</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="section" id="testimonials">
        <div className="container">
          <div className="section-eyebrow reveal">Testimonials</div>
          <h2 className="section-heading reveal">50,000+ learners can't be wrong.</h2>
          <p className="section-sub reveal" style={{ marginBottom: '3.5rem' }}>Real results from real students - across every subject and every level.</p>
          <div className="testimonials-grid">
            {[
              { text: '"I went from struggling in algebra to solving calculus problems confidently in 3 months. The bite-sized lessons and daily streaks made all the difference."', name: 'Sarah M.', role: 'Math Student, NYU · 🔥 94-day streak', init: 'SM', grad: 'var(--grad-math)', delay: 'reveal-delay-1' },
              { text: '"The CS skill tree is brilliant. I started with Python basics and six months later I\'m building machine learning models."', name: 'James K.', role: 'Software Engineer, Google · ⚡ 4,200 XP', init: 'JK', grad: 'var(--grad-cs)', delay: 'reveal-delay-2' },
              { text: '"I recommend MemoLearning to all my physics students as pre-class prep. The explanations are crystal clear."', name: 'Priya R.', role: 'Physics Professor, MIT · 🏅 Gold Mastery', init: 'PR', grad: 'var(--grad-physics)', delay: 'reveal-delay-3' },
            ].map(t => (
              <div key={t.name} className={`testimonial-card reveal ${t.delay}`}>
                <div className="testimonial-stars">★★★★★</div>
                <p className="testimonial-quote">{t.text}</p>
                <div className="testimonial-author">
                  <div className="testimonial-avatar" style={{ background: t.grad }}>{t.init}</div>
                  <div>
                    <div className="testimonial-name">{t.name}</div>
                    <div className="testimonial-role">{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="rating-bar reveal">
            <div className="rating-score">
              <div className="rating-big">4.9</div>
              <div className="rating-stars">★★★★★</div>
              <div className="rating-count">Based on 12,400+ reviews</div>
            </div>
            <div className="rating-breakdown">
              {[['5', '91%'], ['4', '7%'], ['3', '1.5%'], ['2', '0.5%'], ['1', '0.3%']].map(([star, pct]) => (
                <div key={star} className="rb-row">
                  <span>{star} ★</span>
                  <div className="rb-track"><div className="rb-fill" style={{ width: pct }}></div></div>
                  <span>{pct}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section" id="faq">
        <div className="container" style={{ maxWidth: '760px' }}>
          <div className="section-eyebrow reveal" style={{ justifyContent: 'center' }}>FAQ</div>
          <h2 className="section-heading reveal" style={{ textAlign: 'center', marginBottom: '0.5rem' }}>Frequently asked questions.</h2>
          <p className="section-sub reveal" style={{ textAlign: 'center', margin: '0 auto 3rem', maxWidth: '480px' }}>
            Everything you need to know about MemoLearning. Can't find an answer? <a href="mailto:hello@memolearning.com" style={{ color: 'var(--blue-600)' }}>Email us →</a>
          </p>
          <div className="faq-list reveal">
            <FaqItem question="What subjects are available?">
              MemoLearning currently covers four subjects: <strong>Mathematics</strong> (180+ lessons covering Algebra through Calculus), <strong>Physics</strong> (140+ lessons from Mechanics to Quantum), <strong>Computer Science</strong> (160+ lessons from Python to Machine Learning), and <strong>Finance</strong> (150+ lessons across budgeting, investing, debt strategy, and financial literacy).
            </FaqItem>
            <FaqItem question="Is MemoLearning really free?">
              Yes! The Free plan gives you access to 80 core lessons across all four subjects. The Pro plan ($9.99/month) unlocks all 650+ lessons, the AI Tutor, mastery badges, and an ad-free experience.
            </FaqItem>
            <FaqItem question="Do I need any prior knowledge to get started?">
              Absolutely not. During onboarding, we assess your current level and build a personalized path starting exactly where you are.
            </FaqItem>
            <FaqItem question="How is this different from YouTube or a textbook?">
              Passive watching doesn't build retention. MemoLearning uses <strong>active recall</strong>, <strong>spaced repetition</strong>, <strong>gamification</strong>, and a structured <strong>skill tree</strong>. The AI Tutor also adapts to exactly your weak spots.
            </FaqItem>
            <FaqItem question="How much time do I need each day?">
              As little as 5 minutes a day is enough to maintain your streak and make real progress. Consistency matters far more than long sessions.
            </FaqItem>
            <FaqItem question="Can I use MemoLearning on my phone?">
              Yes! MemoLearning is fully responsive and works on any device. A dedicated iOS and Android app is currently in development.
            </FaqItem>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta-section">
        <div className="cta-glow cta-glow-1"></div>
        <div className="cta-glow cta-glow-2"></div>
        <div className="container cta-content">
          <div className="cta-badge">🚀 Join 50,000+ learners</div>
          <h2 className="cta-title">Start mastering STEM today.</h2>
          <p className="cta-sub">Free forever. No credit card. Cancel Pro anytime. Start in 60 seconds.</p>
          <div className="cta-actions">
            <Link to="/onboarding" className="btn btn-white btn-lg">Get Started Free →</Link>
            <Link to="/dashboard" className="btn btn-lg" style={{ color: 'rgba(255,255,255,0.85)', border: '1.5px solid rgba(255,255,255,0.3)' }}>Explore Dashboard</Link>
          </div>
          <div className="cta-proof">
            <span>⭐⭐⭐⭐⭐ Rated 4.9/5</span>
            <span>·</span>
            <span>📱 Works on all devices</span>
            <span>·</span>
            <span>🔒 Privacy-first</span>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
