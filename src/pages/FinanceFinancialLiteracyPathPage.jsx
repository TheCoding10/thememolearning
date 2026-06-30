import { useNavigate, Link } from 'react-router-dom';
import { useMemo } from 'react';

const SVG_W = 380;
const CENTER_X = 190;
const AMPLITUDE = 88;
const NODE_SPACING = 130;
const PAD_TOP = 115;
const PAD_BOTTOM = 100;

const ACTIVE_BG     = 'linear-gradient(145deg,#059669,#022c22)';
const ACTIVE_SHADOW = '0 6px 0 #011812,0 0 0 8px rgba(5,150,105,0.25),0 8px 20px rgba(2,44,34,0.35)';
const START_SHADOW  = '0 7px 0 #011812,0 0 0 10px rgba(5,150,105,0.2),0 10px 24px rgba(2,44,34,0.4)';
const PATH_COLOR    = 'rgba(5,150,105,0.6)';
const GRAY_BG       = 'linear-gradient(145deg,#c4cad4,#a8b2c0)';
const GRAY_DARK_BG  = 'linear-gradient(145deg,#b8bec8,#9aa3b0)';
const GRAY_SHADOW   = '0 5px 0 #7a8899,0 4px 8px rgba(0,0,0,0.12)';

const ITEMS = [
  // Chapter 1: Money Fundamentals
  { type: 'lesson',     state: 'active', name: 'What Is Financial Literacy?',                         icon1: '📚', icon2: '💡' },
  { type: 'blank',      state: 'locked' },
  { type: 'quiz',       state: 'locked', name: 'Quiz: What Is Financial Literacy?',                    icon1: '📚', isQuiz: true },
  { type: 'blank',      state: 'locked' },
  { type: 'lesson',     state: 'locked', name: 'How Money Works in Everyday Life',                     icon1: '💵', icon2: '🔄' },
  { type: 'blank',      state: 'locked' },
  { type: 'quiz',       state: 'locked', name: 'Quiz: How Money Works in Everyday Life',               icon1: '💵', isQuiz: true },
  { type: 'blank',      state: 'locked' },
  { type: 'lesson',     state: 'locked', name: 'Needs vs Wants',                                       icon1: '🛒', icon2: '✨' },
  { type: 'blank',      state: 'locked' },
  { type: 'quiz',       state: 'locked', name: 'Quiz: Needs vs Wants',                                 icon1: '🛒', isQuiz: true },
  { type: 'blank',      state: 'locked' },
  { type: 'lesson',     state: 'locked', name: 'Money Mindset & Spending Behavior',                    icon1: '🧠', icon2: '💸' },
  { type: 'blank',      state: 'locked' },
  { type: 'quiz',       state: 'locked', name: 'Quiz: Money Mindset & Spending Behavior',              icon1: '🧠', isQuiz: true },
  { type: 'blank',      state: 'locked' },
  { type: 'lesson',     state: 'locked', name: 'Income Basics (Earning Money)',                        icon1: '💼', icon2: '💰' },
  { type: 'lock',       state: 'locked' },
  { type: 'checkpoint', state: 'locked', name: 'Chapter 1 Checkpoint',                                 icon1: '🏆', icon2: '🚩' },
  { type: 'lock',       state: 'locked' },
  // Chapter 2: Understanding Your Money
  { type: 'lesson',     state: 'locked', name: 'Understanding Paychecks',                              icon1: '🧾', icon2: '📋' },
  { type: 'blank',      state: 'locked' },
  { type: 'quiz',       state: 'locked', name: 'Quiz: Understanding Paychecks',                        icon1: '🧾', isQuiz: true },
  { type: 'blank',      state: 'locked' },
  { type: 'lesson',     state: 'locked', name: 'Fixed vs Variable Expenses',                           icon1: '📌', icon2: '🔀' },
  { type: 'blank',      state: 'locked' },
  { type: 'quiz',       state: 'locked', name: 'Quiz: Fixed vs Variable Expenses',                     icon1: '📌', isQuiz: true },
  { type: 'blank',      state: 'locked' },
  { type: 'lesson',     state: 'locked', name: 'How Budgeting Actually Works',                         icon1: '📊', icon2: '⚙️' },
  { type: 'blank',      state: 'locked' },
  { type: 'quiz',       state: 'locked', name: 'Quiz: How Budgeting Actually Works',                   icon1: '📊', isQuiz: true },
  { type: 'blank',      state: 'locked' },
  { type: 'lesson',     state: 'locked', name: 'Popular Budgeting Methods (50/30/20, Zero-Based)',     icon1: '🗂️', icon2: '📐' },
  { type: 'blank',      state: 'locked' },
  { type: 'quiz',       state: 'locked', name: 'Quiz: Popular Budgeting Methods (50/30/20, Zero-Based)', icon1: '🗂️', isQuiz: true },
  { type: 'blank',      state: 'locked' },
  { type: 'lesson',     state: 'locked', name: 'Creating a Simple Budget',                             icon1: '✏️', icon2: '📝' },
  { type: 'lock',       state: 'locked' },
  { type: 'checkpoint', state: 'locked', name: 'Chapter 2 Checkpoint',                                 icon1: '🏆', icon2: '🚩' },
  { type: 'lock',       state: 'locked' },
  // Chapter 3: Managing & Growing
  { type: 'lesson',     state: 'locked', name: 'Tracking Spending',                                    icon1: '🔍', icon2: '📱' },
  { type: 'blank',      state: 'locked' },
  { type: 'quiz',       state: 'locked', name: 'Quiz: Tracking Spending',                              icon1: '🔍', isQuiz: true },
  { type: 'blank',      state: 'locked' },
  { type: 'lesson',     state: 'locked', name: 'Adjusting a Budget Over Time',                         icon1: '🔧', icon2: '📈' },
  { type: 'blank',      state: 'locked' },
  { type: 'quiz',       state: 'locked', name: 'Quiz: Adjusting a Budget Over Time',                   icon1: '🔧', isQuiz: true },
  { type: 'blank',      state: 'locked' },
  { type: 'lesson',     state: 'locked', name: 'Common Money Mistakes Beginners Make',                 icon1: '❌', icon2: '📚' },
  { type: 'blank',      state: 'locked' },
  { type: 'quiz',       state: 'locked', name: 'Quiz: Common Money Mistakes Beginners Make',           icon1: '❌', isQuiz: true },
  { type: 'blank',      state: 'locked' },
  { type: 'lesson',     state: 'locked', name: 'Building Healthy Financial Habits',                    icon1: '🌱', icon2: '✅' },
  { type: 'lock',       state: 'locked' },
  { type: 'checkpoint', state: 'locked', name: 'Course Complete!',                                     icon1: '🏆', icon2: '🌟' },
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
  if (item.state === 'active') return { sz: 68, fs: '1.7rem', emoji: '💵', bg: ACTIVE_BG,    shadow: ACTIVE_SHADOW };
  if (item.type === 'quiz')       return { sz: 64, fs: '1.4rem', emoji: '🔒', bg: GRAY_BG,      shadow: GRAY_SHADOW };
  if (item.type === 'checkpoint') return { sz: 64, fs: '1.5rem', emoji: '🏆', bg: GRAY_BG,      shadow: '0 5px 0 #7a8899,0 4px 10px rgba(0,0,0,0.13)' };
  if (item.type === 'lock')       return { sz: 58, fs: '1.3rem', emoji: '🔒', bg: GRAY_DARK_BG, shadow: GRAY_SHADOW };
  if (item.type === 'blank')      return { sz: 54, fs: '1.2rem', emoji: '☆',  bg: GRAY_BG,      shadow: '0 5px 0 #7a8899,0 4px 8px rgba(0,0,0,0.10)' };
  return                                 { sz: 60, fs: '1.3rem', emoji: '☆',  bg: GRAY_BG,      shadow: '0 5px 0 #7a8899,0 4px 8px rgba(0,0,0,0.10)' };
}

export default function FinanceFinancialLiteracyPathPage() {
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
          <Link to="/subjects/finance" style={{ color: '#022c22', fontWeight: 700, textDecoration: 'none', fontSize: '1.25rem', lineHeight: 1 }}>←</Link>
          <div>
            <div style={{ fontWeight: 800, fontSize: '1rem', color: '#0f172a', letterSpacing: '-0.01em' }}>Financial Literacy &amp; Budgeting</div>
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
            💵📊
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
              background: '#022c22', color: '#fff', fontWeight: 800,
              fontSize: '0.68rem', letterSpacing: '0.1em',
              padding: '3px 12px', borderRadius: 999,
              border: '2px solid rgba(255,255,255,0.6)',
              boxShadow: '0 2px 6px rgba(2,44,34,0.4)',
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
              onClick={() => navigate('/courses/finance/financial-literacy-budgeting/what-is-financial-literacy')}
              aria-label="Start Financial Literacy & Budgeting"
            >
              💵
            </button>
          </div>

          {ITEMS.map((item, i) => {
            const pos = positions[i + 1];
            const isLeft = (i + 1) % 2 === 1;
            const hasLabel = ['lesson', 'quiz', 'checkpoint'].includes(item.type) && item.name;
            const ns = getNodeStyle(item);
            const isClickable = item.state === 'active' && !!item.route;

            const labelBg = item.type === 'checkpoint'
              ? '#ecfdf5'
              : item.state === 'active' ? '#ecfdf5' : '#f8fafc';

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
                      border: `2px solid ${item.state === 'active' ? '#a7f3d0' : '#e2e8f0'}`,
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
                    <span style={{ fontSize: '0.68rem', fontWeight: 700, color: item.state === 'active' ? '#011812' : '#1e293b', lineHeight: 1.25, flex: 1 }}>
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
