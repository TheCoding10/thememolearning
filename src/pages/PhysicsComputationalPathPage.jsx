import { useNavigate, Link } from 'react-router-dom';
import { useMemo } from 'react';

const SVG_W = 380;
const CENTER_X = 190;
const AMPLITUDE = 88;
const NODE_SPACING = 130;
const PAD_TOP = 115;
const PAD_BOTTOM = 100;

const ITEMS = [
  // Chapter 1 - Python & Math Foundations
  { type: 'lesson', state: 'active', name: 'Python & NumPy Basics',          icon1: '🐍', icon2: '📊' },
  { type: 'blank',  state: 'locked' },
  { type: 'quiz',   state: 'locked', name: 'Quiz: Python & NumPy',           icon1: '🐍', isQuiz: true },
  { type: 'blank',  state: 'locked' },
  { type: 'lesson', state: 'active', name: 'Linear Algebra for Physics',     icon1: '🔢', icon2: '📐' },
  // Chapter 2 - Numerical Calculus
  { type: 'lesson', state: 'active', name: 'Numerical Differentiation',      icon1: '📉', icon2: '🔢' },
  { type: 'blank',  state: 'locked' },
  { type: 'quiz',   state: 'locked', name: 'Quiz: Differentiation',          icon1: '📉', isQuiz: true },
  { type: 'blank',  state: 'locked' },
  { type: 'lesson', state: 'active', name: 'Numerical Integration',          icon1: '∫',  icon2: '📊' },
  // Chapter 3 - Root Finding & ODEs
  { type: 'lesson', state: 'active', name: 'Root Finding Methods',           icon1: '🎯', icon2: '🔍' },
  { type: 'blank',  state: 'locked' },
  { type: 'quiz',   state: 'locked', name: 'Quiz: Root Finding',             icon1: '🎯', isQuiz: true },
  { type: 'blank',  state: 'locked' },
  { type: 'lesson', state: 'active', name: 'Euler & Runge-Kutta Methods',    icon1: '📈', icon2: '⚙️' },
  { type: 'lock',   state: 'locked' },
  { type: 'lesson', state: 'active', name: 'Solving Systems of ODEs',        icon1: '🔗', icon2: '📊' },
  // Chapter 4 - Linear Systems & PDEs
  { type: 'lesson', state: 'active', name: 'Matrix Methods & LU Decomp',     icon1: '🔢', icon2: '⚙️' },
  { type: 'blank',  state: 'locked' },
  { type: 'quiz',   state: 'locked', name: 'Quiz: Linear Systems',           icon1: '🔢', isQuiz: true },
  { type: 'blank',  state: 'locked' },
  { type: 'lesson', state: 'active', name: 'Finite Difference Methods',      icon1: '📊', icon2: '🔬' },
  { type: 'lock',   state: 'locked' },
  { type: 'lesson', state: 'active', name: 'Heat Equation & Diffusion',      icon1: '🌡️', icon2: '💧' },
  // Chapter 5 - Monte Carlo Methods
  { type: 'lesson', state: 'active', name: 'Monte Carlo Simulation',         icon1: '🎲', icon2: '📊' },
  { type: 'blank',  state: 'locked' },
  { type: 'quiz',   state: 'locked', name: 'Quiz: Monte Carlo',              icon1: '🎲', isQuiz: true },
  { type: 'blank',  state: 'locked' },
  { type: 'lesson', state: 'active', name: 'Random Walks & Diffusion',       icon1: '🔀', icon2: '💧' },
  // Chapter 6 - Fourier Analysis
  { type: 'lesson', state: 'active', name: 'Discrete Fourier Transform',     icon1: '〰️', icon2: '📡' },
  { type: 'blank',  state: 'locked' },
  { type: 'quiz',   state: 'locked', name: 'Quiz: DFT & FFT',               icon1: '〰️', isQuiz: true },
  { type: 'blank',  state: 'locked' },
  { type: 'lesson', state: 'active', name: 'Fast Fourier Transform (FFT)',   icon1: '⚡', icon2: '〰️' },
  // Chapter 7 - Simulations & Chaos
  { type: 'lesson', state: 'active', name: 'Molecular Dynamics',             icon1: '⚛️', icon2: '🔄' },
  { type: 'blank',  state: 'locked' },
  { type: 'quiz',   state: 'locked', name: 'Quiz: MD Simulations',           icon1: '⚛️', isQuiz: true },
  { type: 'blank',  state: 'locked' },
  { type: 'lesson', state: 'active', name: 'Chaos & Nonlinear Systems',      icon1: '🌀', icon2: '🔬' },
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
  if (item.state === 'active' && item.type === 'lesson') return {
    sz: 68, fontSize: '1.7rem', emoji: '⭐',
    bg: 'linear-gradient(145deg,#818cf8,#4f46e5)',
    shadow: '0 6px 0 #3730a3,0 0 0 8px rgba(79,70,229,0.22),0 8px 20px rgba(79,70,229,0.35)',
  };
  if (item.type === 'quiz') return {
    sz: 60, fontSize: '1.3rem', emoji: '🔒',
    bg: 'linear-gradient(145deg,#b8bec8,#9aa3b0)',
    shadow: '0 5px 0 #7a8899,0 4px 8px rgba(0,0,0,0.12)',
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

export default function PhysicsComputationalPathPage() {
  const navigate = useNavigate();
  const totalSlots = ITEMS.length + 1;
  const positions = useMemo(() => Array.from({ length: totalSlots }, (_, i) => getPos(i)), [totalSlots]);
  const totalHeight = PAD_TOP + ITEMS.length * NODE_SPACING + PAD_BOTTOM;
  const svgPath = useMemo(() => buildPath(positions), [positions]);

  const pctX = x => `${((x / SVG_W) * 100).toFixed(3)}%`;
  const pctY = y => `${((y / totalHeight) * 100).toFixed(3)}%`;

  const mascotY = positions[3]?.y ?? 500;

  return (
    <div style={{ background: '#f8f7ff', minHeight: '100vh', fontFamily: "'Plus Jakarta Sans',sans-serif" }}>

      <header style={{ background: '#fff', borderBottom: '1px solid #e5e7eb', position: 'sticky', top: 0, zIndex: 20 }}>
        <div style={{ maxWidth: 520, margin: '0 auto', padding: '0.75rem 1.2rem', display: 'flex', alignItems: 'center', gap: '0.9rem' }}>
          <Link to="/subjects/physics" style={{ color: '#4f46e5', fontWeight: 700, textDecoration: 'none', fontSize: '1.25rem', lineHeight: 1 }}>←</Link>
          <div>
            <div style={{ fontWeight: 800, fontSize: '1rem', color: '#0f172a', letterSpacing: '-0.01em' }}>Computational Physics</div>
            <div style={{ fontSize: '0.74rem', color: '#64748b' }}>7 chapters · Simulation, numerics & algorithms</div>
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
            <path d={svgPath} fill="none" stroke="rgba(129,140,248,0.8)" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="11 20" />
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
                fontSize: '2rem', cursor: 'default',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                outline: 'none',
              }}
              aria-label="Start learning Computational Physics"
            >
              ⭐
            </button>
          </div>

          {ITEMS.map((item, i) => {
            const pos = positions[i + 1];
            const isLeft = (i + 1) % 2 === 1;
            const hasLabel = ['lesson', 'quiz'].includes(item.type) && item.name;
            const ns = getNodeStyle(item);
            const isClickable = item.state === 'active' && item.route;
            const labelBg = item.state === 'active' && item.type === 'lesson' ? '#eef2ff' : '#f8fafc';
            const labelBorder = item.state === 'active' && item.type === 'lesson' ? '#c7d2fe' : '#e2e8f0';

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
                      pointerEvents: 'auto',
                    }}
                    onClick={() => isClickable && navigate(item.route)}
                  >
                    <span style={{ fontSize: '0.95rem', flexShrink: 0, lineHeight: 1 }}>
                      {item.icon1}{item.icon2 || ''}
                    </span>
                    <span style={{
                      fontSize: '0.7rem',
                      fontWeight: 700,
                      color: item.state === 'active' && item.type === 'lesson' ? '#1e293b' : '#94a3b8',
                      lineHeight: 1.25,
                      flex: 1,
                    }}>
                      {item.name}
                    </span>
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
