import { Link } from 'react-router-dom';

const PHYSICS_COURSES = [
  { slug: 'physics-1-mechanics-algebra-based', title: 'Physics I: Mechanics (Algebra-Based)', desc: 'Algebra-based motion, forces, energy, and momentum' },
  { slug: 'physics-2-electricity-magnetism-algebra-based', title: 'Physics II: Electricity & Magnetism (Algebra-Based)', desc: 'Algebra-based electric and magnetic phenomena' },
  { slug: 'physics-1-mechanics-calculus-based', title: 'Physics I: Mechanics (Calculus-Based)', desc: 'Calculus-based motion, forces, energy, and momentum' },
  { slug: 'physics-2-electricity-magnetism-calculus-based', title: 'Physics II: Electricity & Magnetism (Calculus-Based)', desc: 'Calculus-based electric and magnetic phenomena' },
  { slug: 'modern-physics', title: 'Modern Physics', desc: 'Relativity and atomic physics' },
  { slug: 'mathematical-methods-for-physics', title: 'Mathematical Methods for Physics', desc: 'Core math tools used across physics' },
  { slug: 'classical-mechanics', title: 'Classical Mechanics', desc: 'Understanding motion and forces' },
  { slug: 'thermodynamics', title: 'Thermodynamics', desc: 'Heat, energy, and entropy' },
  { slug: 'waves-oscillations', title: 'Waves & Oscillations', desc: 'Study of wave behavior and motion' },
  { slug: 'optics', title: 'Optics', desc: 'Light and optical phenomena' },
  { slug: 'electricity-magnetism-1', title: 'Electricity & Magnetism I', desc: 'Electric fields, potential, and circuits' },
  { slug: 'electricity-magnetism-2', title: 'Electricity & Magnetism II', desc: 'Magnetism, induction, and electromagnetic waves' },
  { slug: 'quantum-mechanics-1', title: 'Quantum Mechanics I', desc: 'Quantum foundations and model systems' },
  { slug: 'quantum-mechanics-2', title: 'Quantum Mechanics II', desc: 'Advanced quantum systems and methods' },
  { slug: 'statistical-mechanics', title: 'Statistical Mechanics', desc: 'Microscopic foundations of thermodynamics' },
  { slug: 'computational-physics', title: 'Computational Physics', desc: 'Numerical modeling, simulation, and data analysis' },
];

const S = {
  page: { background: '#f3f4f6', minHeight: '100vh', fontFamily: "'Plus Jakarta Sans', sans-serif", color: '#0f172a' },
  header: { background: '#fff', borderBottom: '1px solid #e5e7eb' },
  headerInner: { maxWidth: 1180, margin: '0 auto', padding: '1rem 1.2rem 1.1rem' },
  backLink: { display: 'inline-flex', alignItems: 'center', gap: '0.4rem', color: '#4f46e5', textDecoration: 'none', fontWeight: 600, fontSize: '0.95rem', marginBottom: '0.9rem' },
  subjectRow: { display: 'flex', gap: '0.8rem', alignItems: 'center' },
  icon: { width: 42, height: 42, borderRadius: 10, objectFit: 'contain', background: '#eef2ff', border: '1px solid #dbeafe', padding: 4 },
  h1: { margin: 0, fontSize: '2.5rem', letterSpacing: '-0.02em', lineHeight: 1.05 },
  sub: { margin: '0.28rem 0 0', color: '#64748b', fontSize: '1.1rem' },
  main: { maxWidth: 1180, margin: '0 auto', padding: '2rem 1.2rem 2.8rem' },
  h2: { margin: '0 0 1rem', fontSize: '2.2rem', letterSpacing: '-0.02em' },
  grid: { display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: '1rem' },
  card: { background: '#fff', border: '1px solid #dfe3ea', borderRadius: 12, padding: '1.15rem 1.2rem', minHeight: 120, display: 'flex', flexDirection: 'column', justifyContent: 'center', textDecoration: 'none', color: 'inherit', transition: 'transform .15s ease, box-shadow .15s ease' },
  cardTitle: { margin: '0 0 0.45rem', fontSize: '1.95rem', letterSpacing: '-0.02em' },
  cardDesc: { margin: 0, color: '#64748b', fontSize: '1.05rem', lineHeight: 1.35 },
};

export default function PhysicsHubPage() {
  return (
    <div style={S.page}>
      <header style={S.header}>
        <div style={S.headerInner}>
          <Link to="/home" style={S.backLink}>← Back</Link>
          <div style={S.subjectRow}>
            <img style={S.icon} src="/MEMOIMAGE.png" alt="Physics" />
            <div>
              <h1 style={S.h1}>Physics</h1>
              <p style={S.sub}>Explore the laws of nature</p>
            </div>
          </div>
        </div>
      </header>
      <main style={S.main}>
        <h2 style={S.h2}>Courses</h2>
        <div style={S.grid}>
          {PHYSICS_COURSES.map(c => (
            <Link key={c.slug} to={`/courses/physics/${c.slug}`} style={S.card}>
              <h3 style={S.cardTitle}>{c.title}</h3>
              <p style={S.cardDesc}>{c.desc}</p>
            </Link>
          ))}
        </div>
      </main>
    </div>
  );
}
