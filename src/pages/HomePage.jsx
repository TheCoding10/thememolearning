import { Link } from 'react-router-dom';

const SUBJECTS = [
  { key: 'math', cls: 'math', icon: '📐', label: 'Mathematics', desc: 'Go from algebra foundations to calculus mastery.', count: '180+ lessons', path: '/subjects/math' },
  { key: 'physics', cls: 'physics', icon: '⚛️', label: 'Physics', desc: 'Understand how the universe behaves from motion to quantum.', count: '140+ lessons', path: '/subjects/physics' },
  { key: 'cs', cls: 'cs', icon: '💻', label: 'Computer Science', desc: 'Build coding, system, and algorithm thinking skills.', count: '160+ lessons', path: '/subjects/cs' },
  { key: 'finance', cls: 'finance', icon: '💹', label: 'Finance', desc: 'Learn practical money skills, markets, and investing fundamentals.', count: '150+ lessons', path: '/subjects/finance' },
];

export default function HomePage() {
  function switchTo(subject) {
    try {
      const key = 'memolearning_progress_v1';
      const raw = localStorage.getItem(key);
      const data = raw ? JSON.parse(raw) : { subjects: {} };
      data.activeSubject = subject;
      localStorage.setItem(key, JSON.stringify(data));
    } catch (_) {}
  }

  return (
    <div className="home-page" style={{
      margin: 0,
      fontFamily: '"Nunito", sans-serif',
      color: '#16324f',
      background: 'radial-gradient(900px 460px at 8% -10%, rgba(88,204,2,0.24), transparent 62%), radial-gradient(900px 480px at 95% -5%, rgba(47,128,237,0.2), transparent 62%), linear-gradient(180deg, #f7fbff 0%, #edf5ff 100%)',
      minHeight: '100vh',
    }}>
      <div style={{ maxWidth: 1160, margin: '0 auto', padding: '1.2rem 1rem 3rem' }}>
        <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
          <Link to="/home" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.6rem', textDecoration: 'none', color: '#1b3b66', fontWeight: 900, fontSize: '1.7rem', letterSpacing: '-0.02em' }}>
            <img src="/MEMOIMAGE.png" alt="MemoLearning logo" style={{ width: 46, height: 46, borderRadius: 12, background: '#fff', padding: 4, boxShadow: '0 8px 18px rgba(47,128,237,0.25)' }} />
            <span>MemoLearning</span>
          </Link>
          <Link to="/dashboard" style={{ textDecoration: 'none', fontWeight: 800, fontSize: '0.94rem', color: '#2f80ed', background: '#fff', border: '2px solid #bfdbfe', borderRadius: 999, padding: '0.42rem 0.84rem' }}>
            ← Back to Dashboard
          </Link>
        </header>

        <section style={{
          position: 'relative',
          background: 'linear-gradient(135deg, #36a4ff, #2f80ed 45%, #58cc02 120%)',
          borderRadius: 28, color: '#fff', padding: '1.35rem 1.2rem', marginBottom: '1.15rem',
          boxShadow: '0 24px 45px rgba(47,128,237,0.28)', overflow: 'hidden'
        }}>
          <p style={{ margin: '0 0 .4rem', textTransform: 'uppercase', letterSpacing: '.1em', fontSize: '.72rem', fontWeight: 900, opacity: .9 }}>Subject Arena</p>
          <h1 style={{ margin: 0, fontSize: 'clamp(1.85rem, 3.8vw, 2.85rem)', lineHeight: 1.03, letterSpacing: '-0.02em' }}>Choose your adventure and level up daily.</h1>
          <p style={{ margin: '0.55rem 0 0.95rem', lineHeight: 1.45, fontSize: '.98rem' }}>Jump into focused tracks and keep your streak alive with short, high-impact lessons.</p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: '.65rem' }}>
            {['⚡ Daily streak momentum', '🎯 Clear skill progression', '🏆 Rewarded practice loops'].map(c => (
              <div key={c} style={{ border: '2px solid rgba(255,255,255,.35)', borderRadius: 14, background: 'rgba(255,255,255,.14)', padding: '.5rem .6rem', fontSize: '.82rem', fontWeight: 800, display: 'inline-flex', alignItems: 'center', gap: '.45rem' }}>
                {c}
              </div>
            ))}
          </div>
        </section>

        <section style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '.95rem' }}>
          {SUBJECTS.map(s => (
            <Link
              key={s.key}
              className={`home-card ${s.cls}`}
              to={s.path}
              onClick={() => switchTo(s.key)}
              style={{ display: 'block', textDecoration: 'none', color: 'inherit', border: '2px solid #d9e6f6', borderRadius: 20, background: '#fff', overflow: 'hidden', minHeight: 230, boxShadow: '0 12px 24px rgba(22,50,79,0.08)' }}
            >
              <div className="home-card-top" style={{ minHeight: 116, padding: '.9rem', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', color: '#fff', position: 'relative' }}>
                <span className="home-pill" style={{ borderRadius: 999, fontSize: '.71rem', fontWeight: 900, letterSpacing: '.08em', textTransform: 'uppercase', padding: '.34rem .56rem', background: 'rgba(255,255,255,.16)', border: '1px solid rgba(255,255,255,.26)', position: 'relative', zIndex: 1 }}>
                  {s.label} Track
                </span>
                <span style={{ fontSize: '2.2rem', lineHeight: 1, position: 'relative', zIndex: 1 }}>{s.icon}</span>
              </div>
              <div className="home-card-body" style={{ padding: '.95rem .95rem 1rem' }}>
                <h4 style={{ margin: 0, fontSize: '1.55rem', fontWeight: 900, letterSpacing: '-0.02em' }}>{s.label}</h4>
                <p style={{ margin: '.48rem 0 .75rem', color: '#516a85', fontSize: '.94rem', lineHeight: 1.42 }}>{s.desc}</p>
                <div className="home-meta" style={{ borderTop: '1px dashed #dbeafe', paddingTop: '.68rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ color: '#1e40af', fontSize: '.82rem', fontWeight: 900 }}>{s.count}</span>
                  <span style={{ borderRadius: 999, border: '2px solid #bfdbfe', background: '#eff6ff', color: '#1d4ed8', fontSize: '.8rem', fontWeight: 900, padding: '.34rem .68rem' }}>Explore →</span>
                </div>
              </div>
            </Link>
          ))}
        </section>
      </div>
    </div>
  );
}
