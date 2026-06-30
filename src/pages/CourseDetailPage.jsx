import { Link, useNavigate } from 'react-router-dom';
import { subjectCourseCatalog } from '../data/courseCatalog.js';
import { useAppContext } from '../context/AppContext.jsx';

const HUB_PATHS = {
  math: '/subjects/math',
  physics: '/subjects/physics',
  cs: '/subjects/cs',
  finance: '/subjects/finance',
};

const S = {
  page: { background: '#f3f4f6', minHeight: '100vh', fontFamily: "'Plus Jakarta Sans', sans-serif", color: '#0f172a' },
  header: { background: '#fff', borderBottom: '1px solid #e5e7eb' },
  headerInner: { maxWidth: 1180, margin: '0 auto', padding: '0.9rem 1.2rem 1rem' },
  backLink: { display: 'inline-flex', alignItems: 'center', gap: '0.4rem', color: '#4f46e5', textDecoration: 'none', fontWeight: 600, fontSize: '0.84rem', marginBottom: '0.8rem' },
  courseTitle: { margin: 0, fontSize: '2.05rem', lineHeight: 1.1, letterSpacing: '-0.02em' },
  courseSub: { margin: '0.35rem 0 0', color: '#64748b', fontSize: '1rem' },
  main: { maxWidth: 1180, margin: '0 auto', padding: '1.5rem 1.2rem 2.5rem' },
  h2: { margin: '0 0 1rem', fontSize: '1.7rem', letterSpacing: '-0.01em' },
  lessonList: { display: 'flex', flexDirection: 'column', gap: '0.62rem' },
  lessonItem: { background: '#fff', border: '1px solid #dfe3ea', borderRadius: 8, padding: '0.75rem 0.8rem', display: 'flex', alignItems: 'center', gap: '0.7rem' },
  lessonNum: { width: 30, height: 30, borderRadius: 999, background: '#dbeafe', color: '#2563eb', fontSize: '0.8rem', fontWeight: 700, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 },
  lessonInfo: { minWidth: 0, flex: 1 },
  lessonName: { margin: 0, fontSize: '1.03rem', fontWeight: 700, lineHeight: 1.2, letterSpacing: '-0.01em' },
  lessonDesc: { margin: '0.16rem 0 0', color: '#64748b', fontSize: '0.86rem', lineHeight: 1.25 },
  startBtn: { background: '#2563eb', color: '#fff', borderRadius: 6, padding: '0.45rem 0.72rem', fontSize: '0.78rem', fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: '0.33rem', flexShrink: 0, border: 'none', cursor: 'pointer' },
  notFound: { maxWidth: 1180, margin: '3rem auto', padding: '0 1.2rem', textAlign: 'center' },
};

export default function CourseDetailPage({ subject, courseSlug }) {
  const navigate = useNavigate();
  const { selectCourse, setActiveSubject } = useAppContext();

  const subjectData = subjectCourseCatalog[subject];
  const course = subjectData?.courses?.[courseSlug];

  if (!course) {
    return (
      <div style={S.page}>
        <div style={S.notFound}>
          <h2>Course not found</h2>
          <p style={{ color: '#64748b', marginBottom: '1rem' }}>The course "{courseSlug}" doesn't exist in {subject}.</p>
          <Link to={HUB_PATHS[subject] || '/home'} style={{ color: '#4f46e5', fontWeight: 600 }}>← Back to {subject}</Link>
        </div>
      </div>
    );
  }

  function handleStart() {
    setActiveSubject(subject);
    selectCourse(subject, courseSlug);
    navigate('/dashboard');
  }

  return (
    <div style={S.page}>
      <header style={S.header}>
        <div style={S.headerInner}>
          <Link to={HUB_PATHS[subject] || '/home'} style={S.backLink}>← Back</Link>
          <h1 style={S.courseTitle}>{course.title}</h1>
          <p style={S.courseSub}>{course.subtitle}</p>
        </div>
      </header>
      <main style={S.main}>
        <h2 style={S.h2}>Lessons</h2>
        <div style={S.lessonList}>
          {course.nodes.map((node, i) => (
            <div key={i} style={S.lessonItem}>
              <span style={S.lessonNum}>{i + 1}</span>
              <div style={S.lessonInfo}>
                <p style={S.lessonName}>{node.name}</p>
                <p style={S.lessonDesc}>{node.desc}</p>
              </div>
              {(i === 0 || node.externalLesson) && (
                <button
                  style={S.startBtn}
                  onClick={() => node.externalLesson ? navigate(node.externalLesson.src) : handleStart()}
                >
                  Start →
                </button>
              )}
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
