import { Link } from 'react-router-dom';
import { useAppContext } from '../../context/AppContext.jsx';

const SUBJECTS = [
  { key: 'math', icon: '📐', label: 'Mathematics', grad: 'var(--grad-math)' },
  { key: 'physics', icon: '⚛️', label: 'Physics', grad: 'var(--grad-physics)' },
  { key: 'cs', icon: '💻', label: 'Computer Science', grad: 'var(--grad-cs)' },
  { key: 'finance', icon: '💹', label: 'Finance', grad: 'var(--grad-finance)' },
];

function getSubjectStats(subjectData, subject) {
  const data = subjectData[subject];
  if (!data) return { pct: 0 };
  const total = data.nodes.length;
  const done = data.nodes.filter(n => n.state === 'done').length;
  return { pct: total ? Math.round((done / total) * 100) : 0 };
}

export default function DashSidebar() {
  const { state, setActiveSubject } = useAppContext();
  const { activeSubject, subjectData } = state;

  return (
    <aside className="dash-sidebar">
      <div className="sidebar-section-label">My Subjects</div>
      {SUBJECTS.map(({ key, icon, label, grad }) => {
        const { pct } = getSubjectStats(subjectData, key);
        return (
          <div
            key={key}
            className={`sidebar-item${activeSubject === key ? ' active' : ''}`}
            data-subject={key}
            onClick={() => setActiveSubject(key)}
            style={{ cursor: 'pointer' }}
          >
            <span className="sidebar-icon">{icon}</span>
            <div className="sidebar-item-text">
              <span>{label}</span>
              <div className="sidebar-mini-progress">
                <div className="smp-track">
                  <div className="smp-fill" style={{ width: `${pct}%`, background: grad }}></div>
                </div>
              </div>
            </div>
            <span className="sidebar-progress-mini">{pct}%</span>
          </div>
        );
      })}

      <div className="sidebar-section-label">Compete</div>
      <div className="sidebar-item">
        <span className="sidebar-icon">📊</span>
        <span>Leaderboard</span>
      </div>
      <div className="sidebar-item">
        <span className="sidebar-icon">👥</span>
        <span>Friends</span>
      </div>
      <div className="sidebar-item">
        <span className="sidebar-icon">🏆</span>
        <span>Achievements</span>
      </div>

      <div className="sidebar-section-label">Account</div>
      <div className="sidebar-item">
        <span className="sidebar-icon">👤</span>
        <span>Profile</span>
      </div>
      <div className="sidebar-item">
        <span className="sidebar-icon">⚙️</span>
        <span>Settings</span>
      </div>
      <Link className="sidebar-item" to="/home" style={{ textDecoration: 'none', color: 'inherit' }}>
        <span className="sidebar-icon">🏠</span>
        <span>Home Page</span>
      </Link>

      <div className="sidebar-upgrade">
        <div className="su-icon">⚡</div>
        <div className="su-title">Upgrade to Pro</div>
        <div className="su-desc">Unlock AI Tutor + all 500+ lessons</div>
        <Link to="/onboarding" className="btn btn-primary btn-sm" style={{ width: '100%', marginTop: '0.5rem', justifyContent: 'center' }}>
          Upgrade →
        </Link>
      </div>
    </aside>
  );
}
