import { useNavigate, Link } from 'react-router-dom';
import { useMemo } from 'react';

const SVG_W = 380;
const CENTER_X = 190;
const AMPLITUDE = 88;
const NODE_SPACING = 130;
const PAD_TOP = 115;
const PAD_BOTTOM = 100;

const ITEMS = [
  // Chapter 1
  { type: 'lesson',     state: 'active',    name: 'What Is Personal Finance?',            icon1: '📋', icon2: '📊', route: '/courses/finance/personal-finance/sequential' },
  { type: 'blank',      state: 'locked' },
  { type: 'quiz',       state: 'available', name: 'Quiz: What Is Personal Finance?',       icon1: '📊', isQuiz: true },
  { type: 'blank',      state: 'locked' },
  { type: 'lesson',     state: 'locked',    name: 'Money Mindset & Financial Behavior',    icon1: '🧠', icon2: '💭', route: '/courses/finance/personal-finance/money-mindset/sequential' },
  // Chapter 2
  { type: 'lesson',     state: 'locked',    name: 'Income & Paychecks',                    icon1: '💵', icon2: '💼', route: '/courses/finance/personal-finance/income-paychecks/sequential' },
  { type: 'blank',      state: 'locked' },
  { type: 'quiz',       state: 'locked',    name: 'Quiz: Income & Paychecks',              icon1: '💵', isQuiz: true },
  { type: 'blank',      state: 'locked' },
  { type: 'lesson',     state: 'locked',    name: 'Budgeting Basics',                      icon1: '📊', icon2: '📋', route: '/courses/finance/personal-finance/budgeting-basics/sequential' },
  { type: 'lock',       state: 'locked' },
  { type: 'lesson',     state: 'locked',    name: 'Tracking Spending',                     icon1: '📈', icon2: '💳', route: '/courses/finance/personal-finance/tracking-spending/sequential' },
  // Chapter 3
  { type: 'lesson',     state: 'locked',    name: 'Saving Money',                          icon1: '💰', icon2: '🏦', route: '/courses/finance/personal-finance/saving-money/sequential' },
  { type: 'blank',      state: 'locked' },
  { type: 'quiz',       state: 'locked',    name: 'Quiz: Saving Money',                    icon1: '💰', isQuiz: true },
  { type: 'blank',      state: 'locked' },
  { type: 'lesson',     state: 'locked',    name: 'Emergency Funds',                       icon1: '🛡️', icon2: '💵', route: '/courses/finance/personal-finance/emergency-funds/sequential' },
  { type: 'lock',       state: 'locked' },
  { type: 'lesson',     state: 'locked',    name: 'Banking Basics',                        icon1: '🏦', icon2: '💳', route: '/courses/finance/personal-finance/banking-basics/sequential' },
  // Chapter 4
  { type: 'lesson',     state: 'locked',    name: 'Credit Cards',                          icon1: '💳', icon2: '📊', route: '/courses/finance/personal-finance/credit-cards/sequential' },
  { type: 'blank',      state: 'locked' },
  { type: 'quiz',       state: 'locked',    name: 'Quiz: Credit Cards',                    icon1: '💳', isQuiz: true },
  { type: 'blank',      state: 'locked' },
  { type: 'lesson',     state: 'locked',    name: 'Credit Scores & Credit Reports',        icon1: '📊', icon2: '⭐', route: '/courses/finance/personal-finance/credit-scores-reports/sequential' },
  { type: 'lock',       state: 'locked' },
  { type: 'lesson',     state: 'locked',    name: 'Loans & Debt',                          icon1: '🏦', icon2: '📋', route: '/courses/finance/personal-finance/loans-and-debt/sequential' },
  // Chapter 5
  { type: 'lesson',     state: 'locked',    name: 'Debt Repayment Strategies',             icon1: '📉', icon2: '💰', route: '/courses/finance/personal-finance/debt-repayment-strategies/sequential' },
  { type: 'blank',      state: 'locked' },
  { type: 'lesson',     state: 'locked',    name: 'Investing Basics',                      icon1: '📈', icon2: '💹', route: '/courses/finance/personal-finance/investing-basics/sequential' },
  { type: 'blank',      state: 'locked' },
  { type: 'lesson',     state: 'locked',    name: 'Retirement & Long-Term Planning',       icon1: '🏖️', icon2: '💰', route: '/courses/finance/personal-finance/retirement-planning/sequential' },
  { type: 'lock',       state: 'locked' },
  { type: 'lesson',     state: 'active',    name: 'Taxes, Insurance & Financial Protection', icon1: '📋', icon2: '🛡️', route: '/courses/finance/personal-finance/taxes-insurance/sequential' },
];

function getPos(idx) {
  const y = PAD_TOP + idx * NODE_SPACING;
  const x = idx === 0 ? CENTER_X
    : idx % 2 === 1 ? CENTER_X - AMPLITUDE
    : CENTER_X + AMPLITUDE;
  return { x, y };
}

function buildPath(pts) {
  if (pts.length < 2) return '';
  let d = `M ${pts[0].x} ${pts[0].y}`;
  for (let i = 1; i < pts.length; i++) {
    const p0 = pts[i - 1], p1 = pts[i];
    const midY = (p0.y + p1.y) / 2;
    d += ` C ${p0.x} ${midY} ${p1.x} ${midY} ${p1.x} ${p1.y}`;
  }
  return d;
}

function getNodeStyle(item) {
  if (item.state === 'active') return {
    sz: 68, fontSize: '1.7rem', emoji: '⭐',
    bg: 'linear-gradient(145deg,#fdd835,#f9a825)',
    shadow: '0 6px 0 #c17900,0 0 0 8px rgba(253,216,53,0.22),0 8px 20px rgba(249,168,37,0.35)',
  };
  if (item.type === 'quiz' && item.state === 'available') return {
    sz: 64, fontSize: '1.5rem', emoji: '🪙',
    bg: 'linear-gradient(145deg,#b8860b,#7a5800)',
    shadow: '0 6px 0 #4a3200,0 6px 14px rgba(90,52,0,0.3)',
  };
  if (item.type === 'checkpoint') return {
    sz: 64, fontSize: '1.5rem', emoji: '🏆',
    bg: 'linear-gradient(145deg,#c4cad4,#a8b2c0)',
    shadow: '0 5px 0 #7a8899,0 4px 10px rgba(0,0,0,0.13)',
  };
  if (item.type === 'lock') return {
    sz: 58, fontSize: '1.3rem', emoji: '🔒',
    bg: 'linear-gradient(145deg,#b8bec8,#9aa3b0)',
    shadow: '0 5px 0 #7a8899,0 4px 8px rgba(0,0,0,0.12)',
  };
  if (item.type === 'blank') return {
    sz: 54, fontSize: '1.2rem', emoji: '☆',
    bg: 'linear-gradient(145deg,#c4cad4,#a8b2c0)',
    shadow: '0 5px 0 #7a8899,0 4px 8px rgba(0,0,0,0.10)',
  };
  return {
    sz: 60, fontSize: '1.3rem', emoji: '☆',
    bg: 'linear-gradient(145deg,#c4cad4,#a8b2c0)',
    shadow: '0 5px 0 #7a8899,0 4px 8px rgba(0,0,0,0.10)',
  };
}

export default function PersonalFinancePathPage() {
  const navigate = useNavigate();
  const totalSlots = ITEMS.length + 1;
  const positions = useMemo(() => Array.from({ length: totalSlots }, (_, i) => getPos(i)), [totalSlots]);
  const totalHeight = PAD_TOP + ITEMS.length * NODE_SPACING + PAD_BOTTOM;
  const svgPath = useMemo(() => buildPath(positions), [positions]);

  const pctX = x => `${((x / SVG_W) * 100).toFixed(3)}%`;
  const pctY = y => `${((y / totalHeight) * 100).toFixed(3)}%`;

  const mascotY = positions[3]?.y ?? 500;

  return (
    <div style={{ background: '#fff', minHeight: '100vh', fontFamily: "'Plus Jakarta Sans',sans-serif" }}>

      {/* Header */}
      <header style={{ background: '#fff', borderBottom: '1px solid #e5e7eb', position: 'sticky', top: 0, zIndex: 20 }}>
        <div style={{ maxWidth: 520, margin: '0 auto', padding: '0.75rem 1.2rem', display: 'flex', alignItems: 'center', gap: '0.9rem' }}>
          <Link to="/subjects/finance" style={{ color: '#4f46e5', fontWeight: 700, textDecoration: 'none', fontSize: '1.25rem', lineHeight: 1 }}>←</Link>
          <div>
            <div style={{ fontWeight: 800, fontSize: '1rem', color: '#0f172a', letterSpacing: '-0.01em' }}>Personal Finance</div>
            <div style={{ fontSize: '0.74rem', color: '#64748b' }}>Finance · 15 lessons · 5 chapters</div>
          </div>
        </div>
      </header>

      {/* Canvas */}
      <div style={{ maxWidth: 520, margin: '0 auto', padding: '0 1.5rem 4rem' }}>
        <div style={{ position: 'relative', width: '100%', paddingBottom: `${((totalHeight / SVG_W) * 100).toFixed(2)}%` }}>

          {/* SVG track */}
          <svg
            style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}
            viewBox={`0 0 ${SVG_W} ${totalHeight}`}
            preserveAspectRatio="xMidYMid meet"
            aria-hidden="true"
          >
            <path d={svgPath} fill="none" stroke="rgba(226,232,240,0.9)" strokeWidth="14" strokeLinecap="round" strokeLinejoin="round" />
            <path d={svgPath} fill="none" stroke="rgba(250,204,21,0.8)" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="11 20" />
          </svg>

          {/* Mascot */}
          <div style={{
            position: 'absolute',
            left: pctX(SVG_W - 8),
            top: pctY(mascotY),
            transform: 'translate(-100%, -50%)',
            fontSize: '3.2rem',
            lineHeight: 1,
            userSelect: 'none',
            zIndex: 1,
            filter: 'drop-shadow(0 4px 10px rgba(0,0,0,0.15))',
          }}>
            🤖🎓
          </div>

          {/* START node */}
          <div style={{
            position: 'absolute',
            left: pctX(positions[0].x),
            top: pctY(positions[0].y),
            transform: 'translate(-50%,-50%)',
            zIndex: 3,
            display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 5,
          }}>
            <div style={{
              background: '#58cc02', color: '#fff', fontWeight: 800,
              fontSize: '0.68rem', letterSpacing: '0.1em',
              padding: '3px 12px', borderRadius: 999,
              border: '2px solid rgba(255,255,255,0.6)',
              boxShadow: '0 2px 6px rgba(88,204,2,0.35)',
            }}>START</div>
            <button
              style={{
                width: 72, height: 72, borderRadius: '50%',
                background: 'linear-gradient(145deg,#78d831,#58cc02)',
                boxShadow: '0 7px 0 #2f8000,0 0 0 10px rgba(88,204,2,0.18),0 10px 24px rgba(88,204,2,0.35)',
                border: '3px solid rgba(255,255,255,0.55)',
                fontSize: '2rem', cursor: 'pointer',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                outline: 'none',
              }}
              onClick={() => navigate(ITEMS[0].route)}
              aria-label="Start learning"
            >
              ⭐
            </button>
          </div>

          {/* Item nodes */}
          {ITEMS.map((item, i) => {
            const pos = positions[i + 1];
            const isLeft = (i + 1) % 2 === 1;
            const hasLabel = ['lesson', 'quiz', 'checkpoint'].includes(item.type) && item.name;
            const ns = getNodeStyle(item);
            const isClickable = item.state !== 'locked' && item.route;

            const labelBg = item.type === 'checkpoint' ? '#f0f9ff'
              : item.type === 'quiz' && item.state === 'available' ? '#fffbeb'
              : item.state === 'active' ? '#f0fdf4'
              : '#f8fafc';

            return (
              <div
                key={i}
                style={{
                  position: 'absolute',
                  left: pctX(pos.x),
                  top: pctY(pos.y),
                  transform: 'translate(-50%,-50%)',
                  zIndex: 3,
                }}
              >
                {/* Circle node */}
                <button
                  style={{
                    width: ns.sz, height: ns.sz, borderRadius: '50%',
                    background: ns.bg, boxShadow: ns.shadow,
                    border: '3px solid rgba(255,255,255,0.55)',
                    fontSize: ns.fontSize,
                    cursor: isClickable ? 'pointer' : 'default',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    outline: 'none', flexShrink: 0,
                  }}
                  disabled={!isClickable}
                  onClick={() => isClickable && navigate(item.route)}
                  aria-label={item.name || item.type}
                >
                  {ns.emoji}
                </button>

                {/* Pill label */}
                {hasLabel && (
                  <div
                    style={{
                      position: 'absolute',
                      top: '50%',
                      transform: 'translateY(-50%)',
                      ...(isLeft ? { left: 'calc(100% + 10px)' } : { right: 'calc(100% + 10px)' }),
                      background: labelBg,
                      border: '2px solid #e2e8f0',
                      borderRadius: 999,
                      padding: '7px 12px',
                      display: 'flex', alignItems: 'center', gap: 5,
                      boxShadow: '0 2px 10px rgba(0,0,0,0.08)',
                      width: 168,
                      cursor: isClickable ? 'pointer' : 'default',
                      pointerEvents: 'auto',
                    }}
                    onClick={() => isClickable && navigate(item.route)}
                  >
                    <span style={{ fontSize: '0.95rem', flexShrink: 0, lineHeight: 1 }}>
                      {item.icon1}{item.icon2 || ''}
                    </span>
                    <span style={{ fontSize: '0.7rem', fontWeight: 700, color: '#1e293b', lineHeight: 1.25, flex: 1 }}>
                      {item.name}
                    </span>
                    {item.isQuiz && item.state === 'available' && (
                      <span style={{ fontSize: '0.8rem', flexShrink: 0 }}>🖱️</span>
                    )}
                  </div>
                )}
              </div>
            );
          })}

        </div>
      </div>
    </div>
  );
}
