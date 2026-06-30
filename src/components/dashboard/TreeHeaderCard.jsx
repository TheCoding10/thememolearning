import { useAppContext } from '../../context/AppContext.jsx';
import { UI_ICONS } from '../../data/constants.js';

const HEADER_DATA = {
  math:    { icon: UI_ICONS.math,    gradient: 'var(--grad-math)',    title: 'Mathematics',      level: 'Beginner' },
  physics: { icon: UI_ICONS.physics, gradient: 'var(--grad-physics)', title: 'Physics',          level: 'Beginner' },
  cs:      { icon: UI_ICONS.cs,      gradient: 'var(--grad-cs)',      title: 'Computer Science', level: 'Beginner' },
  finance: { icon: UI_ICONS.finance, gradient: 'var(--grad-finance)', title: 'Finance',          level: 'Beginner' },
};

export default function TreeHeaderCard() {
  const { state, toggleDropdown, subjectCourseCatalog } = useAppContext();
  const { activeSubject, subjectData, selectedCourse, isDropdownOpen } = state;

  const d = HEADER_DATA[activeSubject];
  const data = subjectData[activeSubject];
  if (!d || !data) return null;

  const total = data.nodes.length;
  const done = data.nodes.filter(n => n.state === 'done').length;
  const pct = total ? Math.round((done / total) * 100) : 0;
  const current = data.nodes.find(n => n.state === 'current');
  const next = current ? current.name : 'All lessons completed';
  const supportsDropdown = Boolean(subjectCourseCatalog[activeSubject]);
  const courseId = selectedCourse[activeSubject];
  const courseCatalog = subjectCourseCatalog[activeSubject];
  const currentCourse = courseCatalog?.courses[courseId];

  const metaText = done < total
    ? `${done} lessons completed · ${next} up next`
    : 'All lessons completed';

  return (
    <div
      className={`dash-tree-header-card${supportsDropdown ? ' dropdown-enabled' : ''}${isDropdownOpen ? ' dropdown-open' : ''}`}
      id="treeHeaderCard"
      role="button"
      tabIndex={0}
      aria-expanded={isDropdownOpen}
      onClick={() => supportsDropdown && toggleDropdown()}
      onKeyDown={e => { if (supportsDropdown && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); toggleDropdown(); } }}
    >
      <div className="dthc-icon" style={{ background: d.gradient }}>{d.icon}</div>
      <div className="dthc-content">
        <div className="dthc-title">
          {d.title}
          {currentCourse && <span style={{ fontWeight: 700, color: 'var(--gray-500)' }}> · {currentCourse.title}</span>}
        </div>
        {supportsDropdown && (
          <div className="dthc-course-pill">
            {currentCourse ? `${currentCourse.title} active path` : `${d.title} active path`}
          </div>
        )}
        <div className="dthc-sub" dangerouslySetInnerHTML={{ __html: metaText }} />
        <div className="dthc-progress">
          <div className="dthc-prog-track">
            <div className="dthc-prog-fill" style={{ width: `${pct}%` }}></div>
          </div>
          <span className="dthc-pct">{pct}%</span>
        </div>
      </div>
      <div className="dthc-badges">
        <span className="badge badge-blue">{d.level}</span>
        <span className="badge badge-green">Active</span>
      </div>
      {supportsDropdown && <div className="dthc-chevron" aria-hidden="true">▾</div>}
    </div>
  );
}
