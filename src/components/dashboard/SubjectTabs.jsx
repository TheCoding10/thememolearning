import { useAppContext } from '../../context/AppContext.jsx';

const TABS = [
  { key: 'math', icon: '📐', label: 'Mathematics' },
  { key: 'physics', icon: '⚛️', label: 'Physics' },
  { key: 'cs', icon: '💻', label: 'CS' },
  { key: 'finance', icon: '💹', label: 'Finance' },
];

export default function SubjectTabs() {
  const { state, setActiveSubject } = useAppContext();
  const { activeSubject, subjectData } = state;

  function getPct(subject) {
    const data = subjectData[subject];
    if (!data) return 0;
    const total = data.nodes.length;
    const done = data.nodes.filter(n => n.state === 'done').length;
    return total ? Math.round((done / total) * 100) : 0;
  }

  return (
    <div className="dash-subject-tabs" id="subjectTabs">
      {TABS.map(({ key, icon, label }) => (
        <button
          key={key}
          className={`dst-tab${activeSubject === key ? ' active' : ''}`}
          onClick={() => setActiveSubject(key)}
          data-subject={key}
        >
          <span>{icon}</span> {label}
          <span className="dst-pct">{getPct(key)}%</span>
        </button>
      ))}
    </div>
  );
}
