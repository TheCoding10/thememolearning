import { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';

const SVG_W = 380;
const CENTER_X = 190;
const AMPLITUDE = 88;
const NODE_SPACING = 112;
const PAD_TOP = 115;
const PAD_BOTTOM = 100;

const DEDICATED_ROUTES = {
  'Solving Linear Equations':               '/courses/math/algebra-1/solving-linear-equations',
  'Solving and Graphing Linear Inequalities': '/courses/math/algebra-1/solving-graphing-inequalities',
};

// Lessons that show the panel first, then navigate to a dedicated page on "Start Lesson"
const PANEL_CLICKABLE = new Set(['Linear Functions']);

const LESSON_ICONS = {
  // Algebra 1
  'Solving Linear Equations':                     ['⚖️', '🔢'],
  'Solving and Graphing Linear Inequalities':      ['📉', '🔀'],
  'Linear Functions':                              ['📈', '✏️'],
  'Systems of Linear Equations & Inequalities':   ['🔗', '📊'],
  'Exponents & Exponential Functions':             ['🚀', '📐'],
  'Polynomials':                                   ['🧮', '➕'],
  'Factoring':                                     ['🔍', '✂️'],
  'Quadratic Functions & Equations':               ['⛰️', '🎯'],
  'Rational Expressions & Equations':              ['➗', '🔢'],
  'Radicals & Radical Functions':                  ['√', '📐'],
  // Geometry
  'Logic & Proof':                ['🧠', '📐'],
  'Parallel & Perpendicular Lines':['📏', '∥'],
  'Triangle Geometry':            ['🔺', '📐'],
  'Coordinate Geometry':          ['📊', '🗺️'],
  'Quadrilaterals & Polygons':    ['⬜', '🔷'],
  'Similarity':                   ['🔍', '📏'],
  'Trigonometry (Basic)':         ['📐', '🔢'],
  'Circles':                      ['⭕', '📐'],
  'Area & Perimeter':             ['📏', '🔢'],
  'Volume':                       ['📦', '🔢'],
  'Transformations':              ['🔄', '📐'],
  // Algebra 2
  'Functions & Graphs':           ['📈', '✏️'],
  // Fallback handled below
};

function buildVisualItems(nodes) {
  const items = [];

  for (let i = 0; i < nodes.length; i += 2) {
    const n1 = nodes[i];
    const n2 = nodes[i + 1];
    const [i1a, i2a] = LESSON_ICONS[n1?.name] || ['📘', '🔢'];

    items.push({ kind: 'lesson', node: n1, icon1: i1a, icon2: i2a });
    items.push({ kind: 'blank', state: 'locked' });
    items.push({ kind: 'quiz', name: `Quiz: ${n1?.name}`, icon1: i1a, state: n1?.state === 'done' ? 'available' : 'locked' });
    items.push({ kind: 'blank', state: 'locked' });

    if (n2) {
      const [i1b, i2b] = LESSON_ICONS[n2?.name] || ['📘', '🔢'];
      items.push({ kind: 'lesson', node: n2, icon1: i1b, icon2: i2b });
    }
  }

  return items;
}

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
  const s = item.node?.state || item.state || 'locked';
  if (item.kind === 'lesson') {
    if (s === 'done')    return { sz: 64, fs: '1.4rem', emoji: '✓',  bg: 'linear-gradient(145deg,#60a5fa,#2563eb)', shadow: '0 5px 0 #1d4ed8,0 6px 14px rgba(37,99,235,0.3)' };
    if (s === 'current') return { sz: 68, fs: '1.7rem', emoji: '⭐', bg: 'linear-gradient(145deg,#60a5fa,#2563eb)', shadow: '0 6px 0 #1d4ed8,0 0 0 8px rgba(96,165,250,0.22),0 8px 20px rgba(37,99,235,0.35)' };
    return { sz: 60, fs: '1.3rem', emoji: '☆', bg: 'linear-gradient(145deg,#c4cad4,#a8b2c0)', shadow: '0 5px 0 #7a8899,0 4px 8px rgba(0,0,0,0.10)' };
  }
  if (item.kind === 'quiz') {
    if (s === 'available') return { sz: 64, fs: '1.5rem', emoji: '🪙', bg: 'linear-gradient(145deg,#b8860b,#7a5800)', shadow: '0 6px 0 #4a3200,0 6px 14px rgba(90,52,0,0.3)' };
    return { sz: 64, fs: '1.3rem', emoji: '🔒', bg: 'linear-gradient(145deg,#c4cad4,#a8b2c0)', shadow: '0 5px 0 #7a8899,0 4px 8px rgba(0,0,0,0.12)' };
  }
  if (item.kind === 'checkpoint') return { sz: 64, fs: '1.5rem', emoji: '🏆', bg: 'linear-gradient(145deg,#c4cad4,#a8b2c0)', shadow: '0 5px 0 #7a8899,0 4px 10px rgba(0,0,0,0.13)' };
  if (item.kind === 'lock')       return { sz: 58, fs: '1.3rem', emoji: '🔒', bg: 'linear-gradient(145deg,#b8bec8,#9aa3b0)', shadow: '0 5px 0 #7a8899,0 4px 8px rgba(0,0,0,0.12)' };
  return { sz: 54, fs: '1.2rem', emoji: '☆', bg: 'linear-gradient(145deg,#c4cad4,#a8b2c0)', shadow: '0 5px 0 #7a8899,0 4px 8px rgba(0,0,0,0.10)' };
}

export default function MathLearningPath({ data, onNodeClick }) {
  const navigate = useNavigate();
  const nodes = data.nodes;
  const firstNode = nodes[0];

  const visualItems = useMemo(() => buildVisualItems(nodes), [nodes]);
  const totalSlots = visualItems.length + 1;
  const positions = useMemo(() => Array.from({ length: totalSlots }, (_, i) => getPos(i)), [totalSlots]);
  const totalHeight = PAD_TOP + visualItems.length * NODE_SPACING + PAD_BOTTOM;
  const svgPath = useMemo(() => buildPath(positions), [positions]);

  const pctX = x => `${((x / SVG_W) * 100).toFixed(3)}%`;
  const pctY = y => `${((y / totalHeight) * 100).toFixed(3)}%`;
  const mascotY = positions[3]?.y ?? 500;

  return (
    <div className="skill-tree math-learning-path">
      <div className="dlo-path-root">
        <div className="dlo-path-canvas" style={{ paddingBottom: `${((totalHeight / SVG_W) * 100).toFixed(2)}%` }}>

          {/* SVG track */}
          <svg
            className="dlo-path-svg"
            viewBox={`0 0 ${SVG_W} ${totalHeight}`}
            preserveAspectRatio="xMidYMid meet"
            aria-hidden="true"
          >
            <path d={svgPath} fill="none" stroke="rgba(226,232,240,0.9)" strokeWidth="14" strokeLinecap="round" strokeLinejoin="round" />
            <path d={svgPath} fill="none" stroke="rgba(96,165,250,0.7)" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="11 20" />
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
          <div
            className="dlo-node-wrap dlo-start-wrap"
            style={{ left: pctX(positions[0].x), top: pctY(positions[0].y) }}
          >
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 5 }}>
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
                  fontSize: '2rem', cursor: firstNode?.state !== 'locked' ? 'pointer' : 'default',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', outline: 'none',
                }}
                onClick={() => firstNode?.state !== 'locked' && onNodeClick(firstNode)}
                aria-label="Start learning"
              >
                ⭐
              </button>
            </div>
          </div>

          {/* Visual items */}
          {visualItems.map((item, i) => {
            const pos = positions[i + 1];
            const isLeft = (i + 1) % 2 === 1;
            const hasLabel = ['lesson', 'quiz', 'checkpoint'].includes(item.kind) && (item.node?.name || item.name);
            const ns = getNodeStyle(item);
            const isClickable = item.kind === 'lesson' && (item.node?.state !== 'locked' || !!DEDICATED_ROUTES[item.node?.name] || PANEL_CLICKABLE.has(item.node?.name));

            const labelName = item.node?.name || item.name || '';
            const labelBg = item.kind === 'checkpoint' ? '#f0f9ff'
              : item.kind === 'quiz' && item.state === 'available' ? '#fffbeb'
              : item.node?.state === 'done' ? '#eff6ff'
              : item.node?.state === 'current' ? '#eff6ff'
              : '#f8fafc';

            return (
              <div
                key={i}
                className="dlo-node-wrap"
                style={{ left: pctX(pos.x), top: pctY(pos.y) }}
              >
                {/* Circle */}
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
                  onClick={() => {
                    if (!isClickable) return;
                    const route = DEDICATED_ROUTES[item.node?.name];
                    if (route) { navigate(route); } else { onNodeClick(item.node); }
                  }}
                  aria-label={labelName || item.kind}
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
                      padding: '6px 11px',
                      display: 'flex', alignItems: 'center', gap: 4,
                      boxShadow: '0 2px 10px rgba(0,0,0,0.08)',
                      width: 162,
                      cursor: isClickable ? 'pointer' : 'default',
                      zIndex: 4,
                    }}
                    onClick={() => {
                      if (!isClickable) return;
                      if (item.node?.name === 'Solving Linear Equations') {
                        navigate('/courses/math/algebra-1/solving-linear-equations');
                      } else {
                        onNodeClick(item.node);
                      }
                    }}
                  >
                    <span style={{ fontSize: '0.88rem', flexShrink: 0, lineHeight: 1 }}>
                      {item.icon1}{item.icon2 || ''}
                    </span>
                    <span style={{ fontSize: '0.67rem', fontWeight: 700, color: '#1e293b', lineHeight: 1.25, flex: 1 }}>
                      {labelName}
                    </span>
                    {item.kind === 'quiz' && item.state === 'available' && (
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
