import { useNavigate, Link } from 'react-router-dom';
import { useMemo } from 'react';

const SVG_W = 380;
const CENTER_X = 190;
const AMPLITUDE = 88;
const NODE_SPACING = 130;
const PAD_TOP = 115;
const PAD_BOTTOM = 100;

const ITEMS = [
  // Chapter 1 - Introduction & Basics
  { type: 'lesson',     state: 'active',  name: 'Introduction to JavaScript',         icon1: '⚡', icon2: '🌐', route: '/courses/cs/javascript/intro' },
  { type: 'blank',      state: 'locked' },
  { type: 'quiz',       state: 'locked',  name: 'Quiz: Intro to JavaScript',           icon1: '⚡', isQuiz: true },
  { type: 'blank',      state: 'locked' },
  { type: 'lesson',     state: 'active',  name: 'JS Syntax & Program Structure',       icon1: '📝', icon2: '🔤', route: '/courses/cs/javascript/syntax' },
  { type: 'blank',      state: 'locked' },
  { type: 'quiz',       state: 'locked',  name: 'Quiz: JS Syntax & Structure',         icon1: '📝', isQuiz: true },
  { type: 'blank',      state: 'locked' },
  { type: 'lock',       state: 'locked' },
  { type: 'checkpoint', state: 'locked',  name: 'Chapter 1 Checkpoint',                icon1: '🏆', icon2: '🚩' },
  { type: 'lock',       state: 'locked' },
  // Chapter 2 - Variables & Control Flow
  { type: 'lesson',     state: 'active',  name: 'Variables: let, const & var',         icon1: '📦', icon2: '🔢', route: '/courses/cs/javascript/variables' },
  { type: 'blank',      state: 'locked' },
  { type: 'quiz',       state: 'locked',  name: 'Quiz: Variables & Types',             icon1: '📦', isQuiz: true },
  { type: 'blank',      state: 'locked' },
  { type: 'lesson',     state: 'active',  name: 'Operators and Expressions',           icon1: '➕', icon2: '🧮', route: '/courses/cs/javascript/operators' },
  { type: 'blank',      state: 'locked' },
  { type: 'lesson',     state: 'active',  name: 'Input, Output, and the Console',      icon1: '⌨️', icon2: '💬', route: '/courses/cs/javascript/console-io' },
  { type: 'lock',       state: 'locked' },
  { type: 'lesson',     state: 'active',  name: 'Control Flow (Conditionals)',         icon1: '🔀', icon2: '❓', route: '/courses/cs/javascript/control-flow' },
  { type: 'lock',       state: 'locked' },
  { type: 'checkpoint', state: 'locked',  name: 'Chapter 2 Checkpoint',                icon1: '🏆', icon2: '🚩' },
  { type: 'lock',       state: 'locked' },
  // Chapter 3 - Functions & Arrays
  { type: 'lesson',     state: 'active',  name: 'Loops and Iteration',                 icon1: '🔄', icon2: '♾️', route: '/courses/cs/javascript/loops' },
  { type: 'blank',      state: 'locked' },
  { type: 'quiz',       state: 'locked',  name: 'Quiz: Loops',                         icon1: '🔄', isQuiz: true },
  { type: 'blank',      state: 'locked' },
  { type: 'lesson',     state: 'active',  name: 'Functions & Arrow Functions',         icon1: '🔧', icon2: '➡️', route: '/courses/cs/javascript/functions' },
  { type: 'lock',       state: 'locked' },
  { type: 'lesson',     state: 'active',  name: 'Arrays & Array Methods',              icon1: '📋', icon2: '🗂️', route: '/courses/cs/javascript/arrays' },
  { type: 'lock',       state: 'locked' },
  { type: 'checkpoint', state: 'locked',  name: 'Chapter 3 Checkpoint',                icon1: '🏆', icon2: '🚩' },
  { type: 'lock',       state: 'locked' },
  // Chapter 4 - Objects, DOM & Beyond
  { type: 'lesson',     state: 'active',  name: 'Objects & Destructuring',             icon1: '📖', icon2: '🗃️', route: '/courses/cs/javascript/objects' },
  { type: 'blank',      state: 'locked' },
  { type: 'quiz',       state: 'locked',  name: 'Quiz: Objects & Arrays',              icon1: '📖', isQuiz: true },
  { type: 'blank',      state: 'locked' },
  { type: 'lesson',     state: 'active',  name: 'Strings & String Methods',            icon1: '🔤', icon2: '✂️', route: '/courses/cs/javascript/strings' },
  { type: 'lock',       state: 'locked' },
  { type: 'lesson',     state: 'locked',  name: 'Error Handling & Debugging',          icon1: '🐛', icon2: '🔍' },
  { type: 'lock',       state: 'locked' },
  { type: 'lesson',     state: 'active',  name: 'JavaScript in the Browser (DOM)',     icon1: '🌐', icon2: '🖱️', route: '/courses/cs/javascript/dom' },
  { type: 'lock',       state: 'locked' },
  { type: 'lesson',     state: 'active',  name: 'Events and User Interaction',         icon1: '🎯', icon2: '👆', route: '/courses/cs/javascript/events' },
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
    sz: 68, fs: '1.7rem', emoji: '⚡',
    bg: 'linear-gradient(145deg,#fde047,#eab308)',
    shadow: '0 6px 0 #a16207,0 0 0 8px rgba(234,179,8,0.22),0 8px 20px rgba(234,179,8,0.40)',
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

export default function JavaScriptPathPage() {
  const navigate = useNavigate();
  const totalSlots = ITEMS.length + 1;
  const positions = useMemo(() => Array.from({ length: totalSlots }, (_, i) => getPos(i)), [totalSlots]);
  const totalHeight = PAD_TOP + ITEMS.length * NODE_SPACING + PAD_BOTTOM;
  const svgPath = useMemo(() => buildPath(positions), [positions]);

  const pctX = x => `${((x / SVG_W) * 100).toFixed(3)}%`;
  const pctY = y => `${((y / totalHeight) * 100).toFixed(3)}%`;
  const mascotY = positions[3]?.y ?? 500;

  return (
    <div style={{ background: '#fffdf0', minHeight: '100vh', fontFamily: "'Plus Jakarta Sans',sans-serif" }}>

      <header style={{ background: '#fff', borderBottom: '1px solid #e5e7eb', position: 'sticky', top: 0, zIndex: 20 }}>
        <div style={{ maxWidth: 520, margin: '0 auto', padding: '0.75rem 1.2rem', display: 'flex', alignItems: 'center', gap: '0.9rem' }}>
          <Link to="/subjects/cs" style={{ color: '#a16207', fontWeight: 700, textDecoration: 'none', fontSize: '1.25rem', lineHeight: 1 }}>←</Link>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            <div style={{
              width: 32, height: 32, borderRadius: 6,
              background: '#f7df1e',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontWeight: 900, fontSize: '0.75rem', color: '#1a1a1a',
              letterSpacing: '-0.03em', flexShrink: 0,
              boxShadow: '0 1px 4px rgba(0,0,0,0.15)',
            }}>JS</div>
            <div>
              <div style={{ fontWeight: 800, fontSize: '1rem', color: '#0f172a', letterSpacing: '-0.01em' }}>JavaScript</div>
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
            <path d={svgPath} fill="none" stroke="rgba(234,179,8,0.65)" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="11 20" />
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
              background: '#eab308', color: '#1a1a1a', fontWeight: 900,
              fontSize: '0.68rem', letterSpacing: '0.1em',
              padding: '3px 12px', borderRadius: 999,
              border: '2px solid rgba(255,255,255,0.7)',
              boxShadow: '0 2px 6px rgba(234,179,8,0.45)',
            }}>START</div>
            <button
              style={{
                width: 72, height: 72, borderRadius: '50%',
                background: 'linear-gradient(145deg,#fde047,#eab308)',
                boxShadow: '0 7px 0 #a16207,0 0 0 10px rgba(234,179,8,0.2),0 10px 24px rgba(234,179,8,0.45)',
                border: '3px solid rgba(255,255,255,0.65)',
                fontSize: '2rem', cursor: 'pointer',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                outline: 'none',
              }}
              onClick={() => navigate(ITEMS[0].route)}
              aria-label="Start learning JavaScript"
            >
              ⚡
            </button>
          </div>

          {ITEMS.map((item, i) => {
            const pos = positions[i + 1];
            const isLeft = (i + 1) % 2 === 1;
            const hasLabel = ['lesson', 'quiz', 'checkpoint'].includes(item.type) && item.name;
            const ns = getNodeStyle(item);
            const isClickable = item.state === 'active' && item.route;

            const labelBg = item.type === 'checkpoint' ? '#fffbeb'
              : item.state === 'active' ? '#fefce8'
              : '#f8fafc';
            const labelBorder = item.type === 'checkpoint' ? '#fde68a'
              : item.state === 'active' ? '#fde68a'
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
                    <span style={{ fontSize: '0.68rem', fontWeight: 700, color: item.state === 'active' ? '#854d0e' : '#1e293b', lineHeight: 1.25, flex: 1 }}>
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
