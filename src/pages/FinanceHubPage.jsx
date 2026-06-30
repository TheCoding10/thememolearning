import { Link } from 'react-router-dom';

const FINANCE_COURSES = [
  { slug: 'personal-finance', title: 'Personal Finance', desc: 'Manage your money effectively' },
  { slug: 'financial-literacy-budgeting', title: 'Financial Literacy & Budgeting', desc: 'Build strong financial foundations' },
  { slug: 'behavioral-finance', title: 'Behavioral Finance', desc: 'Psychology of financial decisions' },
  { slug: 'stock-market-basics', title: 'Stock Market Basics', desc: 'Learn how the stock market works' },
  { slug: 'investing-foundations', title: 'Investing Foundations', desc: 'Core investing principles' },
  { slug: 'etfs-index-funds', title: 'ETFs & Index Funds', desc: 'Passive investing strategies' },
  { slug: 'bonds-fixed-income', title: 'Bonds & Fixed Income', desc: 'Understanding fixed income securities' },
  { slug: 'portfolio-building-risk-management', title: 'Portfolio Building & Risk Management', desc: 'Build and manage investment portfolios' },
  { slug: 'financial-markets-institutions', title: 'Financial Markets & Institutions', desc: 'How financial markets operate' },
  { slug: 'banking-financial-institutions', title: 'Banking & Financial Institutions', desc: 'Understanding the banking system' },
  { slug: 'real-estate-investing', title: 'Real Estate Investing', desc: 'Investing in property and REITs' },
  { slug: 'crypto-digital-assets', title: 'Crypto & Digital Assets', desc: 'Cryptocurrency and blockchain investing' },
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

export default function FinanceHubPage() {
  return (
    <div style={S.page}>
      <header style={S.header}>
        <div style={S.headerInner}>
          <Link to="/home" style={S.backLink}>← Back</Link>
          <div style={S.subjectRow}>
            <img style={S.icon} src="/MEMOIMAGE.png" alt="Finance and Investing" />
            <div>
              <h1 style={S.h1}>Finance</h1>
              <p style={S.sub}>Understanding markets and investments</p>
            </div>
          </div>
        </div>
      </header>
      <main style={S.main}>
        <h2 style={S.h2}>Courses</h2>
        <div style={S.grid}>
          {FINANCE_COURSES.map(c => (
            <Link key={c.slug} to={`/courses/finance/${c.slug}`} style={S.card}>
              <h3 style={S.cardTitle}>{c.title}</h3>
              <p style={S.cardDesc}>{c.desc}</p>
            </Link>
          ))}
        </div>
      </main>
    </div>
  );
}
