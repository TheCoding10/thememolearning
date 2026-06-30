import { Link } from 'react-router-dom';

const MATH_COURSES = [
  { slug: 'algebra-1', title: 'Algebra 1', desc: 'Foundation of algebraic concepts' },
  { slug: 'geometry', title: 'Geometry', desc: 'Shapes, angles, and spatial reasoning' },
  { slug: 'algebra-2', title: 'Algebra 2', desc: 'Advanced algebraic techniques' },
  { slug: 'trigonometry', title: 'Trigonometry', desc: 'Study of triangles and trigonometric functions' },
  { slug: 'precalculus', title: 'Precalculus', desc: 'Preparation for calculus concepts' },
  { slug: 'calculus-1', title: 'Calculus I', desc: 'Introduction to limits, derivatives, and integrals' },
  { slug: 'calculus-2', title: 'Calculus II', desc: 'Advanced integration and series' },
  { slug: 'multivariable-calculus', title: 'Multivariable Calculus', desc: 'Calculus in multiple dimensions' },
  { slug: 'linear-algebra', title: 'Linear Algebra', desc: 'Vectors, matrices, and linear transformations' },
];

export default function MathHubPage() {
  return (
    <div style={{ background: '#f3f4f6', minHeight: '100vh', fontFamily: "'Plus Jakarta Sans', sans-serif", color: '#0f172a' }}>
      <header style={{ background: '#fff', borderBottom: '1px solid #e5e7eb' }}>
        <div style={{ maxWidth: 1180, margin: '0 auto', padding: '1rem 1.2rem 1.1rem' }}>
          <Link to="/home" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', color: '#4f46e5', textDecoration: 'none', fontWeight: 600, fontSize: '0.95rem', marginBottom: '0.9rem' }}>← Back</Link>
          <div style={{ display: 'flex', gap: '0.8rem', alignItems: 'center' }}>
            <img style={{ width: 42, height: 42, borderRadius: 10, objectFit: 'contain', background: '#eef2ff', border: '1px solid #dbeafe', padding: 4 }} src="/MEMOIMAGE.png" alt="Mathematics" />
            <div>
              <h1 style={{ margin: 0, fontSize: '2.5rem', letterSpacing: '-0.02em', lineHeight: 1.05 }}>Mathematics</h1>
              <p style={{ margin: '0.28rem 0 0', color: '#64748b', fontSize: '1.1rem' }}>Master fundamental to advanced math concepts</p>
            </div>
          </div>
        </div>
      </header>
      <main style={{ maxWidth: 1180, margin: '0 auto', padding: '2rem 1.2rem 2.8rem' }}>
        <h2 style={{ margin: '0 0 1rem', fontSize: '2.2rem', letterSpacing: '-0.02em' }}>Courses</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: '1rem' }}>
          {MATH_COURSES.map(c => (
            <Link
              key={c.slug}
              to={`/courses/math/${c.slug}`}
              style={{ background: '#fff', border: '1px solid #dfe3ea', borderRadius: 12, padding: '1.15rem 1.2rem', minHeight: 120, display: 'flex', flexDirection: 'column', justifyContent: 'center', textDecoration: 'none', color: 'inherit', transition: 'transform .15s ease, box-shadow .15s ease' }}
            >
              <h3 style={{ margin: '0 0 0.45rem', fontSize: '1.95rem', letterSpacing: '-0.02em' }}>{c.title}</h3>
              <p style={{ margin: 0, color: '#64748b', fontSize: '1.05rem', lineHeight: 1.35 }}>{c.desc}</p>
            </Link>
          ))}
        </div>
      </main>
    </div>
  );
}
