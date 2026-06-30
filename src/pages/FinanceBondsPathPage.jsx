import { useNavigate, Link } from 'react-router-dom';
import { useMemo } from 'react';

const SVG_W = 380;
const CENTER_X = 190;
const AMPLITUDE = 88;
const NODE_SPACING = 130;
const PAD_TOP = 115;
const PAD_BOTTOM = 100;

const ACTIVE_BG     = 'linear-gradient(145deg,#0369a1,#082f49)';
const ACTIVE_SHADOW = '0 6px 0 #041a2c,0 0 0 8px rgba(3,105,161,0.25),0 8px 20px rgba(8,47,73,0.35)';
const START_SHADOW  = '0 7px 0 #041a2c,0 0 0 10px rgba(3,105,161,0.2),0 10px 24px rgba(8,47,73,0.4)';
const PATH_COLOR    = 'rgba(2,132,199,0.6)';
const GRAY_BG       = 'linear-gradient(145deg,#c4cad4,#a8b2c0)';
const GRAY_DARK_BG  = 'linear-gradient(145deg,#b8bec8,#9aa3b0)';
const GRAY_SHADOW   = '0 5px 0 #7a8899,0 4px 8px rgba(0,0,0,0.12)';

const ITEMS = [
  // Chapter 1: Bond Basics
  { type: 'lesson',     state: 'active', name: 'What Are Bonds & Fixed Income?',               icon1: '📜', icon2: '💰' },
  { type: 'blank',      state: 'locked' },
  { type: 'quiz',       state: 'locked', name: 'Quiz: What Are Bonds & Fixed Income?',         icon1: '📜', isQuiz: true },
  { type: 'blank',      state: 'locked' },
  { type: 'lesson',     state: 'locked', name: 'Why Investors Use Bonds',                       icon1: '💡', icon2: '🛡️' },
  { type: 'blank',      state: 'locked' },
  { type: 'quiz',       state: 'locked', name: 'Quiz: Why Investors Use Bonds',                 icon1: '💡', isQuiz: true },
  { type: 'blank',      state: 'locked' },
  { type: 'lesson',     state: 'locked', name: 'How Bonds Work (Structure & Cash Flows)',       icon1: '🔄', icon2: '💵' },
  { type: 'blank',      state: 'locked' },
  { type: 'quiz',       state: 'locked', name: 'Quiz: How Bonds Work (Structure & Cash Flows)', icon1: '🔄', isQuiz: true },
  { type: 'blank',      state: 'locked' },
  { type: 'lesson',     state: 'locked', name: 'Bond Issuers (Government, Corporate, Municipal)', icon1: '🏛️', icon2: '🏢' },
  { type: 'blank',      state: 'locked' },
  { type: 'quiz',       state: 'locked', name: 'Quiz: Bond Issuers (Government, Corporate, Municipal)', icon1: '🏛️', isQuiz: true },
  { type: 'blank',      state: 'locked' },
  { type: 'lesson',     state: 'locked', name: 'Bond Prices & Interest Rates',                  icon1: '📈', icon2: '⚖️' },
  { type: 'lock',       state: 'locked' },
  { type: 'checkpoint', state: 'locked', name: 'Chapter 1 Checkpoint',                          icon1: '🏆', icon2: '🚩' },
  { type: 'lock',       state: 'locked' },
  // Chapter 2: Yield & Risk
  { type: 'lesson',     state: 'locked', name: 'Yield Explained (Coupon, YTM, Current Yield)',  icon1: '%',  icon2: '📊' },
  { type: 'blank',      state: 'locked' },
  { type: 'quiz',       state: 'locked', name: 'Quiz: Yield Explained (Coupon, YTM, Current Yield)', icon1: '%', isQuiz: true },
  { type: 'blank',      state: 'locked' },
  { type: 'lesson',     state: 'locked', name: 'Credit Risk & Credit Ratings',                  icon1: '⭐', icon2: '⚠️' },
  { type: 'blank',      state: 'locked' },
  { type: 'quiz',       state: 'locked', name: 'Quiz: Credit Risk & Credit Ratings',            icon1: '⭐', isQuiz: true },
  { type: 'blank',      state: 'locked' },
  { type: 'lesson',     state: 'locked', name: 'Interest Rate Risk & Duration',                 icon1: '⏱️', icon2: '📉' },
  { type: 'blank',      state: 'locked' },
  { type: 'quiz',       state: 'locked', name: 'Quiz: Interest Rate Risk & Duration',           icon1: '⏱️', isQuiz: true },
  { type: 'blank',      state: 'locked' },
  { type: 'lesson',     state: 'locked', name: 'Inflation Risk & Real Returns',                 icon1: '📊', icon2: '🔥' },
  { type: 'blank',      state: 'locked' },
  { type: 'quiz',       state: 'locked', name: 'Quiz: Inflation Risk & Real Returns',           icon1: '📊', isQuiz: true },
  { type: 'blank',      state: 'locked' },
  { type: 'lesson',     state: 'locked', name: 'Types of Bonds (Treasuries, Munis, Corporates)', icon1: '🗂️', icon2: '📜' },
  { type: 'lock',       state: 'locked' },
  { type: 'checkpoint', state: 'locked', name: 'Chapter 2 Checkpoint',                          icon1: '🏆', icon2: '🚩' },
  { type: 'lock',       state: 'locked' },
  // Chapter 3: Investing in Bonds
  { type: 'lesson',     state: 'locked', name: 'Bond Funds & Bond ETFs',                        icon1: '📦', icon2: '📊' },
  { type: 'blank',      state: 'locked' },
  { type: 'quiz',       state: 'locked', name: 'Quiz: Bond Funds & Bond ETFs',                  icon1: '📦', isQuiz: true },
  { type: 'blank',      state: 'locked' },
  { type: 'lesson',     state: 'locked', name: 'Role of Bonds in a Portfolio',                  icon1: '📁', icon2: '⚖️' },
  { type: 'blank',      state: 'locked' },
  { type: 'quiz',       state: 'locked', name: 'Quiz: Role of Bonds in a Portfolio',            icon1: '📁', isQuiz: true },
  { type: 'blank',      state: 'locked' },
  { type: 'lesson',     state: 'locked', name: 'Active vs Passive Bond Investing',              icon1: '🎯', icon2: '🔄' },
  { type: 'blank',      state: 'locked' },
  { type: 'quiz',       state: 'locked', name: 'Quiz: Active vs Passive Bond Investing',        icon1: '🎯', isQuiz: true },
  { type: 'blank',      state: 'locked' },
  { type: 'lesson',     state: 'locked', name: 'Common Bond Mistakes',                          icon1: '❌', icon2: '📚' },
  { type: 'lock',       state: 'locked' },
  { type: 'checkpoint', state: 'locked', name: 'Course Complete!',                              icon1: '🏆', icon2: '🌟' },
];

function getPos(idx) {
  const y = PAD_TOP + idx * NODE_SPACING;
  const x = idx === 0 ? CENTER_X : idx % 2 === 1 ? CENTER_X - AMPLITUDE : CENTER_X + AMPLITUDE;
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
  if (item.state === 'active') return { sz: 68, fs: '1.7rem', emoji: '📜', bg: ACTIVE_BG,    shadow: ACTIVE_SHADOW };
  if (item.type === 'quiz')       return { sz: 64, fs: '1.4rem', emoji: '🔒', bg: GRAY_BG,      shadow: GRAY_SHADOW };
  if (item.type === 'checkpoint') return { sz: 64, fs: '1.5rem', emoji: '🏆', bg: GRAY_BG,      shadow: '0 5px 0 #7a8899,0 4px 10px rgba(0,0,0,0.13)' };
  if (item.type === 'lock')       return { sz: 58, fs: '1.3rem', emoji: '🔒', bg: GRAY_DARK_BG, shadow: GRAY_SHADOW };
  if (item.type === 'blank')      return { sz: 54, fs: '1.2rem', emoji: '☆',  bg: GRAY_BG,      shadow: '0 5px 0 #7a8899,0 4px 8px rgba(0,0,0,0.10)' };
  return                                 { sz: 60, fs: '1.3rem', emoji: '☆',  bg: GRAY_BG,      shadow: '0 5px 0 #7a8899,0 4px 8px rgba(0,0,0,0.10)' };
}

export default function FinanceBondsPathPage() {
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

      <header style={{ background: '#fff', borderBottom: '1px solid #e5e7eb', position: 'sticky', top: 0, zIndex: 20 }}>
        <div style={{ maxWidth: 520, margin: '0 auto', padding: '0.75rem 1.2rem', display: 'flex', alignItems: 'center', gap: '0.9rem' }}>
          <Link to="/subjects/finance" style={{ color: '#082f49', fontWeight: 700, textDecoration: 'none', fontSize: '1.25rem', lineHeight: 1 }}>←</Link>
          <div>
            <div style={{ fontWeight: 800, fontSize: '1rem', color: '#0f172a', letterSpacing: '-0.01em' }}>Bonds &amp; Fixed Income</div>
            <div style={{ fontSize: '0.74rem', color: '#64748b' }}>Finance · 14 lessons · 3 chapters</div>
          </div>
        </div>
      </header>

      <div style={{ maxWidth: 520, margin: '0 auto', padding: '0 1.5rem 4rem' }}>
        <div style={{ position: 'relative', width: '100%', paddingBottom: `${((totalHeight / SVG_W) * 100).toFixed(2)}%` }}>

          <svg
            style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}
            viewBox={`0 0 ${SVG_W} ${totalHeight}`}
            preserveAspectRatio="xMidYMid meet"
            aria-hidden="true"
          >
            <path d={svgPath} fill="none" stroke="rgba(226,232,240,0.9)" strokeWidth="14" strokeLinecap="round" strokeLinejoin="round" />
            <path d={svgPath} fill="none" stroke={PATH_COLOR} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="11 20" />
          </svg>

          <div style={{
            position: 'absolute',
            left: pctX(SVG_W - 8),
            top: pctY(mascotY),
            transform: 'translate(-100%,-50%)',
            fontSize: '3rem', lineHeight: 1,
            userSelect: 'none', zIndex: 1,
            filter: 'drop-shadow(0 4px 10px rgba(0,0,0,0.15))',
          }}>
            📜💰
          </div>

          <div style={{
            position: 'absolute',
            left: pctX(positions[0].x),
            top: pctY(positions[0].y),
            transform: 'translate(-50%,-50%)',
            zIndex: 3,
            display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 5,
          }}>
            <div style={{
              background: '#082f49', color: '#fff', fontWeight: 800,
              fontSize: '0.68rem', letterSpacing: '0.1em',
              padding: '3px 12px', borderRadius: 999,
              border: '2px solid rgba(255,255,255,0.6)',
              boxShadow: '0 2px 6px rgba(8,47,73,0.4)',
            }}>START</div>
            <button
              style={{
                width: 72, height: 72, borderRadius: '50%',
                background: ACTIVE_BG,
                boxShadow: START_SHADOW,
                border: '3px solid rgba(255,255,255,0.55)',
                fontSize: '2rem', cursor: 'pointer',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                outline: 'none',
              }}
              onClick={() => navigate('/courses/finance/bonds-fixed-income/what-are-bonds')}
              aria-label="Start Bonds & Fixed Income"
            >
              📜
            </button>
          </div>

          {ITEMS.map((item, i) => {
            const pos = positions[i + 1];
            const isLeft = (i + 1) % 2 === 1;
            const hasLabel = ['lesson', 'quiz', 'checkpoint'].includes(item.type) && item.name;
            const ns = getNodeStyle(item);
            const isClickable = item.state === 'active' && !!item.route;

            const labelBg = item.type === 'checkpoint'
              ? '#f0f9ff'
              : item.state === 'active' ? '#f0f9ff' : '#f8fafc';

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
                <button
                  style={{
                    width: ns.sz, height: ns.sz, borderRadius: '50%',
                    background: ns.bg, boxShadow: ns.shadow,
                    border: '3px solid rgba(255,255,255,0.55)',
                    fontSize: ns.fs,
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

                {hasLabel && (
                  <div
                    style={{
                      position: 'absolute',
                      top: '50%',
                      transform: 'translateY(-50%)',
                      ...(isLeft ? { left: 'calc(100% + 10px)' } : { right: 'calc(100% + 10px)' }),
                      background: labelBg,
                      border: `2px solid ${item.state === 'active' ? '#bae6fd' : '#e2e8f0'}`,
                      borderRadius: 999,
                      padding: '7px 12px',
                      display: 'flex', alignItems: 'center', gap: 5,
                      boxShadow: '0 2px 10px rgba(0,0,0,0.08)',
                      width: 168,
                      cursor: isClickable ? 'pointer' : 'default',
                      zIndex: 4,
                    }}
                    onClick={() => isClickable && navigate(item.route)}
                  >
                    <span style={{ fontSize: '0.9rem', flexShrink: 0, lineHeight: 1 }}>
                      {item.icon1}{item.icon2 || ''}
                    </span>
                    <span style={{ fontSize: '0.68rem', fontWeight: 700, color: item.state === 'active' ? '#041a2c' : '#1e293b', lineHeight: 1.25, flex: 1 }}>
                      {item.name}
                    </span>
                    {item.isQuiz && (
                      <span style={{ fontSize: '0.75rem', flexShrink: 0 }}>🖱️</span>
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
