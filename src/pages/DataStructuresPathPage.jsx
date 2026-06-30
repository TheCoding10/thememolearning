import { useNavigate, Link } from 'react-router-dom';
import { useMemo } from 'react';

const SVG_W = 380;
const CENTER_X = 190;
const AMPLITUDE = 88;
const NODE_SPACING = 130;
const PAD_TOP = 115;
const PAD_BOTTOM = 100;

const ITEMS = [
  // Chapter 1 - Linear Structures
  { type: 'lesson',     state: 'active',  name: 'Why Data Structures Matter',          icon1: '💡', icon2: '🧠', route: '/courses/cs/data-structures/why-data-structures' },
  { type: 'blank',      state: 'locked' },
  { type: 'lesson',     state: 'active',  name: 'Abstract Data Types (ADTs)',           icon1: '🎭', icon2: '📐', route: '/courses/cs/data-structures/abstract-data-types' },
  { type: 'lock',       state: 'locked' },
  { type: 'lesson',     state: 'active',  name: 'Arrays & Dynamic Arrays',             icon1: '📊', icon2: '🔢', route: '/courses/cs/data-structures/arrays' },
  { type: 'blank',      state: 'locked' },
  { type: 'quiz',       state: 'locked',  name: 'Quiz: Arrays',                        icon1: '📊', isQuiz: true },
  { type: 'blank',      state: 'locked' },
  { type: 'lesson',     state: 'active',  name: 'Linked Lists (Singly & Doubly)',      icon1: '🔗', icon2: '➡️', route: '/courses/cs/data-structures/linked-lists' },
  { type: 'blank',      state: 'locked' },
  { type: 'quiz',       state: 'locked',  name: 'Quiz: Linked Lists',                  icon1: '🔗', isQuiz: true },
  { type: 'blank',      state: 'locked' },
  { type: 'lock',       state: 'locked' },
  { type: 'checkpoint', state: 'locked',  name: 'Chapter 1 Checkpoint',                icon1: '🏆', icon2: '🚩' },
  { type: 'lock',       state: 'locked' },
  // Chapter 2 - Stacks, Queues & Hashing
  { type: 'lesson',     state: 'active',  name: 'Stacks & Applications',              icon1: '📚', icon2: '⬆️', route: '/courses/cs/data-structures/stacks' },
  { type: 'blank',      state: 'locked' },
  { type: 'quiz',       state: 'locked',  name: 'Quiz: Stacks',                        icon1: '📚', isQuiz: true },
  { type: 'blank',      state: 'locked' },
  { type: 'lesson',     state: 'active',  name: 'Queues & Deques',                    icon1: '🚶', icon2: '➡️', route: '/courses/cs/data-structures/queues' },
  { type: 'lock',       state: 'locked' },
  { type: 'lesson',     state: 'active',  name: 'Hash Tables & Hash Functions',        icon1: '#️⃣', icon2: '🗃️', route: '/courses/cs/data-structures/hash-tables' },
  { type: 'lock',       state: 'locked' },
  { type: 'checkpoint', state: 'locked',  name: 'Chapter 2 Checkpoint',                icon1: '🏆', icon2: '🚩' },
  { type: 'lock',       state: 'locked' },
  // Chapter 3 - Trees
  { type: 'lesson',     state: 'active',  name: 'Binary Trees & Traversals',           icon1: '🌳', icon2: '🔄', route: '/courses/cs/data-structures/binary-trees' },
  { type: 'blank',      state: 'locked' },
  { type: 'quiz',       state: 'locked',  name: 'Quiz: Binary Trees',                  icon1: '🌳', isQuiz: true },
  { type: 'blank',      state: 'locked' },
  { type: 'lesson',     state: 'active',  name: 'Binary Search Trees (BST)',           icon1: '🔍', icon2: '🌳', route: '/courses/cs/data-structures/binary-search-trees' },
  { type: 'lock',       state: 'locked' },
  { type: 'lesson',     state: 'active',  name: 'Heaps & Priority Queues',             icon1: '⛰️', icon2: '📋', route: '/courses/cs/data-structures/heaps' },
  { type: 'lock',       state: 'locked' },
  { type: 'checkpoint', state: 'locked',  name: 'Chapter 3 Checkpoint',                icon1: '🏆', icon2: '🚩' },
  { type: 'lock',       state: 'locked' },
  // Chapter 4 - Graphs & Advanced Structures
  { type: 'lesson',     state: 'active',  name: 'Graphs: Representation & Traversal', icon1: '🕸️', icon2: '🗺️', route: '/courses/cs/data-structures/graphs' },
  { type: 'blank',      state: 'locked' },
  { type: 'quiz',       state: 'locked',  name: 'Quiz: Graphs',                        icon1: '🕸️', isQuiz: true },
  { type: 'blank',      state: 'locked' },
  { type: 'lesson',     state: 'active',  name: 'Balanced Trees (AVL, Red-Black)',    icon1: '⚖️', icon2: '🌳', route: '/courses/cs/data-structures/balanced-trees' },
  { type: 'lock',       state: 'locked' },
  { type: 'lesson',     state: 'active',  name: 'Tries & String Structures',           icon1: '🔤', icon2: '🌿', route: '/courses/cs/data-structures/tries' },
  { type: 'lock',       state: 'locked' },
  { type: 'checkpoint', state: 'locked',  name: 'Course Complete!',                    icon1: '🏆', icon2: '🌟' },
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
  if (item.state === 'active') return {
    sz: 68, fs: '1.7rem', emoji: '🌳',
    bg: 'linear-gradient(145deg,#fb923c,#ea580c)',
    shadow: '0 6px 0 #c2410c,0 0 0 8px rgba(234,88,12,0.20),0 8px 20px rgba(234,88,12,0.36)',
  };
  if (item.type === 'quiz') return {
    sz: 64, fs: '1.4rem', emoji: '🔒',
    bg: 'linear-gradient(145deg,#c4cad4,#a8b2c0)',
    shadow: '0 5px 0 #7a8899,0 4px 8px rgba(0,0,0,0.12)',
  };
  if (item.type === 'checkpoint') return {
    sz: 64, fs: '1.5rem', emoji: '🏆',
    bg: 'linear-gradient(145deg,#c4cad4,#a8b2c0)',
    shadow: '0 5px 0 #7a8899,0 4px 10px rgba(0,0,0,0.13)',
  };
  if (item.type === 'lock') return {
    sz: 58, fs: '1.3rem', emoji: '🔒',
    bg: 'linear-gradient(145deg,#b8bec8,#9aa3b0)',
    shadow: '0 5px 0 #7a8899,0 4px 8px rgba(0,0,0,0.12)',
  };
  if (item.type === 'blank') return {
    sz: 54, fs: '1.2rem', emoji: '☆',
    bg: 'linear-gradient(145deg,#c4cad4,#a8b2c0)',
    shadow: '0 5px 0 #7a8899,0 4px 8px rgba(0,0,0,0.10)',
  };
  return {
    sz: 60, fs: '1.3rem', emoji: '☆',
    bg: 'linear-gradient(145deg,#c4cad4,#a8b2c0)',
    shadow: '0 5px 0 #7a8899,0 4px 8px rgba(0,0,0,0.10)',
  };
}

export default function DataStructuresPathPage() {
  const navigate = useNavigate();
  const totalSlots = ITEMS.length + 1;
  const positions = useMemo(() => Array.from({ length: totalSlots }, (_, i) => getPos(i)), [totalSlots]);
  const totalHeight = PAD_TOP + ITEMS.length * NODE_SPACING + PAD_BOTTOM;
  const svgPath = useMemo(() => buildPath(positions), [positions]);

  const pctX = x => `${((x / SVG_W) * 100).toFixed(3)}%`;
  const pctY = y => `${((y / totalHeight) * 100).toFixed(3)}%`;
  const mascotY = positions[3]?.y ?? 500;

  return (
    <div style={{ background: '#fff7ed', minHeight: '100vh', fontFamily: "'Plus Jakarta Sans',sans-serif" }}>

      <header style={{ background: '#fff', borderBottom: '1px solid #e5e7eb', position: 'sticky', top: 0, zIndex: 20 }}>
        <div style={{ maxWidth: 520, margin: '0 auto', padding: '0.75rem 1.2rem', display: 'flex', alignItems: 'center', gap: '0.9rem' }}>
          <Link to="/subjects/cs" style={{ color: '#ea580c', fontWeight: 700, textDecoration: 'none', fontSize: '1.25rem', lineHeight: 1 }}>←</Link>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            <div style={{
              width: 32, height: 32, borderRadius: 6,
              background: 'linear-gradient(135deg,#fb923c,#ea580c)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontWeight: 900, fontSize: '0.7rem', color: '#fff',
              letterSpacing: '-0.02em', flexShrink: 0,
              boxShadow: '0 1px 4px rgba(234,88,12,0.35)',
            }}>DS</div>
            <div>
              <div style={{ fontWeight: 800, fontSize: '1rem', color: '#0f172a', letterSpacing: '-0.01em' }}>Data Structures</div>
              <div style={{ fontSize: '0.74rem', color: '#64748b' }}>Computer Science · 12 lessons · 4 chapters</div>
            </div>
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
            <path d={svgPath} fill="none" stroke="rgba(251,146,60,0.65)" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="11 20" />
          </svg>

          {/* Mascot */}
          <div style={{
            position: 'absolute',
            left: pctX(SVG_W - 8),
            top: pctY(mascotY),
            transform: 'translate(-100%,-50%)',
            fontSize: '3rem', lineHeight: 1,
            userSelect: 'none', zIndex: 1,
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
              background: '#ea580c', color: '#fff', fontWeight: 900,
              fontSize: '0.68rem', letterSpacing: '0.1em',
              padding: '3px 12px', borderRadius: 999,
              border: '2px solid rgba(255,255,255,0.6)',
              boxShadow: '0 2px 6px rgba(234,88,12,0.4)',
            }}>START</div>
            <button
              style={{
                width: 72, height: 72, borderRadius: '50%',
                background: 'linear-gradient(145deg,#fb923c,#ea580c)',
                boxShadow: '0 7px 0 #c2410c,0 0 0 10px rgba(234,88,12,0.18),0 10px 24px rgba(234,88,12,0.40)',
                border: '3px solid rgba(255,255,255,0.65)',
                fontSize: '2rem', cursor: 'pointer',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                outline: 'none',
              }}
              onClick={() => navigate(ITEMS[0].route)}
              aria-label="Start learning Data Structures"
            >
              🌳
            </button>
          </div>

          {ITEMS.map((item, i) => {
            const pos = positions[i + 1];
            const isLeft = (i + 1) % 2 === 1;
            const hasLabel = ['lesson', 'quiz', 'checkpoint'].includes(item.type) && item.name;
            const ns = getNodeStyle(item);
            const isClickable = item.state === 'active' && item.route;

            const labelBg = item.type === 'checkpoint' ? '#fff7ed'
              : item.state === 'active' ? '#fff7ed'
              : '#f8fafc';
            const labelBorder = item.type === 'checkpoint' ? '#fed7aa'
              : item.state === 'active' ? '#fed7aa'
              : '#e2e8f0';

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
                      border: `2px solid ${labelBorder}`,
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
                    <span style={{ fontSize: '0.68rem', fontWeight: 700, color: item.state === 'active' ? '#9a3412' : '#1e293b', lineHeight: 1.25, flex: 1 }}>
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
