import { useAppContext } from '../../context/AppContext.jsx';

export default function CourseDropdown() {
  const { state, selectCourse, toggleDropdown, subjectCourseCatalog } = useAppContext();
  const { activeSubject, selectedCourse, isDropdownOpen } = state;
  const config = subjectCourseCatalog[activeSubject];

  if (!config || !isDropdownOpen) return null;

  return (
    <>
      <div
        className={`dash-dropdown-backdrop${isDropdownOpen ? ' open' : ''}`}
        onClick={() => toggleDropdown(false)}
      />
      <div className={`dash-course-dropdown${isDropdownOpen ? ' open' : ''}`} aria-hidden={!isDropdownOpen}>
        <div className="dash-course-dropdown-inner">
          <div className="dcdd-head">
            <div>
              <div className="dcdd-kicker">{config.title} Course Library</div>
              <h3 className="dcdd-title">Swap the active learning path</h3>
            </div>
            <div className="dcdd-note">Premium track selector</div>
          </div>
          <div className="dash-course-grid">
            {Object.keys(config.courses).map((courseId, index) => {
              const course = config.courses[courseId];
              const active = selectedCourse[activeSubject] === courseId;
              return (
                <button
                  key={courseId}
                  className={`dash-course-card${active ? ' active' : ''}`}
                  style={{ animationDelay: `${index * 45}ms` }}
                  onClick={() => selectCourse(activeSubject, courseId)}
                >
                  <div className="dcc-top">
                    <div>
                      <div className="dcc-title">{course.title}</div>
                      <div className="dcc-sub">{course.subtitle}</div>
                    </div>
                    <span className="dcc-chip">{active ? 'Active Path' : 'Load Path'}</span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </>
  );
}
