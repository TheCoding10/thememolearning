import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const TOTAL_STEPS = 4;
const PROGRESS_WIDTHS = ['25%', '50%', '75%', '100%'];

function checkPasswordStrength(val) {
  let strength = 0;
  if (val.length >= 8) strength++;
  if (/[A-Z]/.test(val)) strength++;
  if (/[0-9]/.test(val)) strength++;
  if (/[^A-Za-z0-9]/.test(val)) strength++;
  const levels = [
    { w: '0%', c: 'transparent', t: '' },
    { w: '25%', c: '#ef4444', t: 'Weak' },
    { w: '50%', c: '#f59e0b', t: 'Fair' },
    { w: '75%', c: '#3b82f6', t: 'Good' },
    { w: '100%', c: '#10b981', t: 'Strong' },
  ];
  return levels[strength];
}

export default function OnboardingPage() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [selectedSubject, setSelectedSubject] = useState(null);
  const [selectedLevel, setSelectedLevel] = useState(null);
  const [selectedGoal, setSelectedGoal] = useState(null);
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const pwStrength = checkPasswordStrength(password);

  function nextStep() { if (step < TOTAL_STEPS) setStep(s => s + 1); }
  function prevStep() { if (step > 1) setStep(s => s - 1); }

  function handleSignup(e) {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => navigate('/dashboard'), 1400);
  }

  function handleGoogle() {
    setLoading(true);
    setTimeout(() => navigate('/dashboard'), 1200);
  }

  return (
    <div className="ob-layout">
      {/* Brand Panel */}
      <div className="ob-brand-panel">
        <div className="ob-brand-inner">
          <Link to="/" className="ob-brand-logo">
            <img className="logo-mark-img" src="/MEMOIMAGE.png" alt="MemoLearning logo" />
            MemoLearning
          </Link>
          <div className="ob-brand-hero">
            <h2 className="ob-brand-headline">Start your STEM journey in 60 seconds.</h2>
            <p className="ob-brand-sub">Personalized. Gamified. Powered by AI. Built for real understanding - not just passing tests.</p>
          </div>
          <ul className="ob-feature-list">
            {['Personalized learning path built instantly','500+ bite-sized, interactive lessons','AI Tutor answers any question, 24/7','Daily streaks, XP & leaderboards','Skill trees track your real progress','Free forever - no credit card needed'].map(f => (
              <li key={f}><span className="ob-feat-check">✓</span> {f}</li>
            ))}
          </ul>
          <div className="ob-brand-testimonial">
            <div className="ob-t-stars">★★★★★</div>
            <p className="ob-t-quote">"I went from struggling in algebra to solving advanced problems confidently in 3 months."</p>
            <div className="ob-t-author">
              <div className="ob-t-avatar">SM</div>
              <div><div className="ob-t-name">Sarah M.</div><div className="ob-t-role">Math Track · 94-day streak</div></div>
            </div>
          </div>
          <div className="ob-brand-stats">
            <div className="ob-bs-item"><strong>50K+</strong><span>Learners</span></div>
            <div className="ob-bs-divider"></div>
            <div className="ob-bs-item"><strong>4.9★</strong><span>Rating</span></div>
            <div className="ob-bs-divider"></div>
            <div className="ob-bs-item"><strong>Free</strong><span>Forever</span></div>
          </div>
        </div>
      </div>

      {/* Form Panel */}
      <div className="ob-form-panel">
        <div className="ob-form-nav">
          <Link to="/" className="ob-back-link">← Home</Link>
          <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
            Already have an account? <Link to="/dashboard" style={{ color: 'var(--blue-600)', fontWeight: 600 }}>Log in →</Link>
          </span>
        </div>

        {/* Progress bar */}
        <div className="ob-progress-wrap">
          <div className="ob-prog-bar-track">
            <div className="ob-prog-bar-fill" style={{ width: PROGRESS_WIDTHS[step - 1] }}></div>
          </div>
          <div className="ob-prog-steps">
            {[{ n: 1, label: 'Subject' }, { n: 2, label: 'Level' }, { n: 3, label: 'Goal' }, { n: 4, label: 'Account' }].map(({ n, label }) => (
              <div key={n} className={`ob-prog-step${step === n ? ' active' : ''}${step > n ? ' done' : ''}`} data-step={n}>
                <div className="ob-prog-dot">{step > n ? '✓' : n}</div>
                <span>{label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Step 1: Subject */}
        {step === 1 && (
          <div className="ob-step active">
            <div className="ob-step-header">
              <h2 className="ob-title">What do you want to learn?</h2>
              <p className="ob-sub">We'll build a personalized skill tree just for you.</p>
            </div>
            <div className="ob-subject-grid">
              {[
                { v: 'math', icon: '📐', name: 'Mathematics', desc: 'Algebra through Calculus & beyond', count: '180+ lessons', grad: 'var(--grad-math)' },
                { v: 'physics', icon: '⚛️', name: 'Physics', desc: 'Mechanics, E&M, Quantum & Relativity', count: '140+ lessons', grad: 'var(--grad-physics)' },
                { v: 'cs', icon: '💻', name: 'Computer Science', desc: 'Python, Algorithms, Web Dev & AI', count: '160+ lessons', grad: 'var(--grad-cs)' },
                { v: 'finance', icon: '💹', name: 'Finance', desc: 'Budgeting, investing, debt & money skills', count: '150+ lessons', grad: 'var(--grad-finance)' },
              ].map(s => (
                <div key={s.v} className={`ob-subject-card${selectedSubject === s.v ? ' selected' : ''}`} data-value={s.v} onClick={() => setSelectedSubject(s.v)}>
                  <div className="obs-accent" style={{ background: s.grad }}></div>
                  <div className="obs-body">
                    <div className="obs-icon" style={{ background: s.grad }}>{s.icon}</div>
                    <div className="obs-content">
                      <div className="obs-name">{s.name}</div>
                      <div className="obs-desc">{s.desc}</div>
                      <div className="obs-count">{s.count}</div>
                    </div>
                    <div className="obs-check">✓</div>
                  </div>
                </div>
              ))}
            </div>
            <div className="ob-step-footer">
              <span></span>
              <button className="btn btn-primary btn-lg" onClick={nextStep} disabled={!selectedSubject}>Continue →</button>
            </div>
          </div>
        )}

        {/* Step 2: Level */}
        {step === 2 && (
          <div className="ob-step active">
            <div className="ob-step-header">
              <h2 className="ob-title">What's your current level?</h2>
              <p className="ob-sub">We start you exactly where you are. No catching up needed.</p>
            </div>
            <div className="ob-level-grid">
              {[
                { v: 'beginner', icon: '🌱', name: 'Beginner', desc: "I'm starting from scratch and need the fundamentals explained clearly.", examples: 'Good for: High school students, career changers, curious beginners' },
                { v: 'intermediate', icon: '📈', name: 'Intermediate', desc: 'I know the basics but want to go deeper and fill in the gaps.', examples: 'Good for: College students, professionals, self-taught learners' },
                { v: 'advanced', icon: '🚀', name: 'Advanced', desc: "I'm experienced and want to master complex, graduate-level concepts.", examples: 'Good for: Graduate students, researchers, domain experts' },
              ].map(l => (
                <div key={l.v} className={`ob-level-card${selectedLevel === l.v ? ' selected' : ''}`} data-value={l.v} onClick={() => setSelectedLevel(l.v)}>
                  <div className="olc-icon">{l.icon}</div>
                  <div className="olc-content">
                    <div className="olc-name">{l.name}</div>
                    <div className="olc-desc">{l.desc}</div>
                    <div className="olc-examples">{l.examples}</div>
                  </div>
                  <div className="olc-check">✓</div>
                </div>
              ))}
            </div>
            <div className="ob-step-footer">
              <button className="btn btn-ghost" onClick={prevStep}>← Back</button>
              <button className="btn btn-primary btn-lg" onClick={nextStep} disabled={!selectedLevel}>Continue →</button>
            </div>
          </div>
        )}

        {/* Step 3: Goal */}
        {step === 3 && (
          <div className="ob-step active">
            <div className="ob-step-header">
              <h2 className="ob-title">How much time can you commit?</h2>
              <p className="ob-sub">Consistency beats intensity. Even 5 minutes a day builds a powerful habit.</p>
            </div>
            <div className="ob-goal-grid">
              {[
                { v: '5', emoji: '🌟', time: '5', unit: 'min', name: 'Casual', desc: 'Light daily practice. Perfect for staying sharp without pressure.', bar: '25%' },
                { v: '10', emoji: '📚', time: '10', unit: 'min', name: 'Regular', desc: 'Balanced daily sessions. Most learners hit their goals at this pace.', bar: '50%' },
                { v: '20', emoji: '💪', time: '20', unit: 'min', name: 'Dedicated', desc: 'Serious progress. Our most popular option for real skill-building.', bar: '75%', recommended: true },
                { v: '30', emoji: '🔥', time: '30', unit: 'min', name: 'Intense', desc: 'Maximum gains. For those who are fully committed to mastery.', bar: '100%' },
              ].map(g => (
                <div key={g.v} className={`ob-goal-card${selectedGoal === g.v ? ' selected' : ''}${g.recommended ? ' ob-goal-recommended' : ''}`} data-value={g.v} onClick={() => setSelectedGoal(g.v)}>
                  {g.recommended && <div className="ogc-badge">⭐ Recommended</div>}
                  <div className="ogc-emoji">{g.emoji}</div>
                  <div className="ogc-time">{g.time} <span>{g.unit}</span></div>
                  <div className="ogc-name">{g.name}</div>
                  <div className="ogc-desc">{g.desc}</div>
                  <div className="ogc-bar"><div className="ogc-fill" style={{ width: g.bar }}></div></div>
                  <div className="ogc-check">✓</div>
                </div>
              ))}
            </div>
            <div className="ob-step-footer">
              <button className="btn btn-ghost" onClick={prevStep}>← Back</button>
              <button className="btn btn-primary btn-lg" onClick={nextStep} disabled={!selectedGoal}>Continue →</button>
            </div>
          </div>
        )}

        {/* Step 4: Account */}
        {step === 4 && (
          <div className="ob-step active">
            <div className="ob-step-header">
              <h2 className="ob-title">Create your free account</h2>
              <p className="ob-sub">Save your progress and start your learning journey.</p>
            </div>
            <button className="google-btn" onClick={handleGoogle} disabled={loading}>
              <svg width="18" height="18" viewBox="0 0 48 48" style={{ flexShrink: 0 }}>
                <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/>
                <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/>
                <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/>
                <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/>
              </svg>
              {loading ? 'Connecting to Google...' : 'Continue with Google'}
            </button>
            <div className="or-divider">or create account with email</div>
            <form onSubmit={handleSignup} noValidate>
              <div className="form-row-2">
                <div className="form-group">
                  <label className="form-label" htmlFor="signupName">Full Name</label>
                  <input className="form-input" type="text" id="signupName" placeholder="Your name" required />
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="signupEmail">Email Address</label>
                  <input className="form-input" type="email" id="signupEmail" placeholder="you@example.com" required />
                </div>
              </div>
              <div className="form-group">
                <label className="form-label" htmlFor="signupPassword">
                  Password
                  <span className="pw-strength-label" style={{ color: pwStrength.c }}>{pwStrength.t}</span>
                </label>
                <div className="pw-input-wrap">
                  <input
                    className="form-input"
                    type={showPassword ? 'text' : 'password'}
                    id="signupPassword"
                    placeholder="Create a strong password (8+ chars)"
                    minLength={8}
                    required
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                  />
                  <button type="button" className="pw-toggle" onClick={() => setShowPassword(s => !s)}>👁</button>
                </div>
                <div className="pw-strength-bar">
                  <div className="pw-strength-fill" style={{ width: pwStrength.w, background: pwStrength.c }}></div>
                </div>
              </div>
              <div className="ob-terms">
                <input type="checkbox" id="termsCheck" required />
                <label htmlFor="termsCheck">
                  I agree to the <a href="#" style={{ color: 'var(--blue-600)' }}>Terms of Service</a> and <a href="#" style={{ color: 'var(--blue-600)' }}>Privacy Policy</a>
                </label>
              </div>
              <button type="submit" className="btn btn-primary btn-full btn-lg" disabled={loading}>
                {loading ? 'Creating your account...' : 'Create Account & Start Learning 🚀'}
              </button>
            </form>
            <div className="ob-step-footer" style={{ border: 'none', paddingTop: '0.75rem', justifyContent: 'center' }}>
              <button className="btn btn-ghost btn-sm" onClick={prevStep}>← Back</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
