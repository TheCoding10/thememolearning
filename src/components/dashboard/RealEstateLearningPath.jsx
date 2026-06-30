import { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';

const SVG_W = 380;
const CENTER_X = 190;
const AMPLITUDE = 88;
const NODE_SPACING = 112;
const PAD_TOP = 115;
const PAD_BOTTOM = 100;

const ACTIVE_BG          = 'linear-gradient(145deg,#b45309,#451a03)';
const ACTIVE_SHADOW_DONE = '0 5px 0 #1c0701,0 6px 14px rgba(69,26,3,0.3)';
const ACTIVE_SHADOW_CURR = '0 6px 0 #1c0701,0 0 0 8px rgba(180,83,9,0.25),0 8px 20px rgba(69,26,3,0.35)';
const GRAY_BG            = 'linear-gradient(145deg,#c4cad4,#a8b2c0)';
const GRAY_DARK_BG       = 'linear-gradient(145deg,#b8bec8,#9aa3b0)';
const GRAY_SHADOW        = '0 5px 0 #7a8899,0 4px 8px rgba(0,0,0,0.12)';
const PATH_COLOR         = 'rgba(161,64,0,0.55)';

const LESSON_ICONS = {
  'What Is Real Estate Investing?':                    ['🏠', '💡'],
  'Why Invest in Real Estate':                         ['📈', '🏡'],
  'Types of Real Estate Investments':                  ['🏢', '🏠'],
  'How Real Estate Makes Money':                       ['💰', '🔑'],
  'Residential Real Estate':                           ['🏡', '🛖'],
  'Commercial Real Estate':                            ['🏢', '🏪'],
  'Real Estate Market Cycles':                         ['📊', '🔄'],
  'Location, Supply, and Demand':                      ['📍', '⚖️'],
  'Cash Flow vs Appreciation':                         ['💵', '📈'],
  'Financing Real Estate (Mortgages & Leverage)':      ['🏦', '📝'],
  'Operating Costs & Expenses':                        ['💸', '🔧'],
  'Risk in Real Estate Investing':                     ['⚠️', '🛡️'],
  'REITs & Real Estate Funds':                         ['📊', '🏢'],
  'Common Real Estate Mistakes':                       ['❌', '📚'],
};

const BASE = '/courses/finance/real-estate-investing';

const LESSON_ROUTES = {
  'What Is Real Estate Investing?':                    `${BASE}/what-is-real-estate-investing`,
  'Why Invest in Real Estate':                         `${BASE}/why-invest-real-estate`,
  'Types of Real Estate Investments':                  `${BASE}/types-real-estate-investments`,
  'How Real Estate Makes Money':                       `${BASE}/how-real-estate-makes-money`,
  'Residential Real Estate':                           `${BASE}/residential-real-estate`,
  'Commercial Real Estate':                            `${BASE}/commercial-real-estate`,
  'Real Estate Market Cycles':                         `${BASE}/real-estate-market-cycles`,
  'Location, Supply, and Demand':                      `${BASE}/location-supply-demand`,
  'Cash Flow vs Appreciation':                         `${BASE}/cash-flow-vs-appreciation`,
  'Financing Real Estate (Mortgages & Leverage)':      `${BASE}/financing-real-estate`,
  'Operating Costs & Expenses':                        `${BASE}/operating-costs-expenses`,
  'Risk in Real Estate Investing':                     `${BASE}/risk-real-estate`,
  'REITs & Real Estate Funds':                         `${BASE}/reits-real-estate-funds`,
  'Common Real Estate Mistakes':                       `${BASE}/common-real-estate-mistakes`,
};

const QUIZ_ROUTES = {
  'Quiz: What Is Real Estate Investing?':                    `${BASE}/what-is-real-estate-investing-quiz`,
  'Quiz: Why Invest in Real Estate':                         `${BASE}/why-invest-real-estate-quiz`,
  'Quiz: Types of Real Estate Investments':                  `${BASE}/types-real-estate-investments-quiz`,
  'Quiz: How Real Estate Makes Money':                       `${BASE}/how-real-estate-makes-money-quiz`,
  'Quiz: Residential Real Estate':                           `${BASE}/residential-real-estate-quiz`,
  'Quiz: Commercial Real Estate':                            `${BASE}/commercial-real-estate-quiz`,
  'Quiz: Real Estate Market Cycles':                         `${BASE}/real-estate-market-cycles-quiz`,
  'Quiz: Location, Supply, and Demand':                      `${BASE}/location-supply-demand-quiz`,
  'Quiz: Cash Flow vs Appreciation':                         `${BASE}/cash-flow-vs-appreciation-quiz`,
  'Quiz: Financing Real Estate (Mortgages & Leverage)':      `${BASE}/financing-real-estate-quiz`,
  'Quiz: Operating Costs & Expenses':                        `${BASE}/operating-costs-expenses-quiz`,
  'Quiz: Risk in Real Estate Investing':                     `${BASE}/risk-real-estate-quiz`,
  'Quiz: REITs & Real Estate Funds':                         `${BASE}/reits-real-estate-funds-quiz`,
  'Quiz: Common Real Estate Mistakes':                       `${BASE}/common-real-estate-mistakes-quiz`,
};

const QUIZ_UNLOCK_KEYS = {
  'Quiz: What Is Real Estate Investing?':                    'realestate_what_is_done',
  'Quiz: Why Invest in Real Estate':                         'realestate_why_invest_done',
  'Quiz: Types of Real Estate Investments':                  'realestate_types_done',
  'Quiz: How Real Estate Makes Money':                       'realestate_how_money_done',
  'Quiz: Residential Real Estate':                           'realestate_residential_done',
  'Quiz: Commercial Real Estate':                            'realestate_commercial_done',
  'Quiz: Real Estate Market Cycles':                         'realestate_market_cycles_done',
  'Quiz: Location, Supply, and Demand':                      'realestate_location_done',
  'Quiz: Cash Flow vs Appreciation':                         'realestate_cashflow_done',
  'Quiz: Financing Real Estate (Mortgages & Leverage)':      'realestate_financing_done',
  'Quiz: Operating Costs & Expenses':                        'realestate_operating_costs_done',
  'Quiz: Risk in Real Estate Investing':                     'realestate_risk_done',
  'Quiz: REITs & Real Estate Funds':                         'realestate_reits_done',
  'Quiz: Common Real Estate Mistakes':                       'realestate_mistakes_done',
};

function buildVisualItems(nodes) {
  const items = [];
  for (let i = 0; i < nodes.length; i += 2) {
    const n1 = nodes[i];
    const n2 = nodes[i + 1];
    const [i1a, i2a] = LESSON_ICONS[n1?.name] || ['🏠', '🔑'];
    items.push({ kind: 'lesson', node: n1, icon1: i1a, icon2: i2a });
    items.push({ kind: 'blank', state: 'locked' });
    items.push({ kind: 'quiz', name: `Quiz: ${n1?.name}`, icon1: i1a, state: 'locked' });
    items.push({ kind: 'blank', state: 'locked' });
    if (n2) {
      const [i1b, i2b] = LESSON_ICONS[n2?.name] || ['🏠', '🔑'];
      items.push({ kind: 'lesson', node: n2, icon1: i1b, icon2: i2b });
      items.push({ kind: 'blank', state: 'locked' });
      items.push({ kind: 'quiz', name: `Quiz: ${n2?.name}`, icon1: i1b, state: 'locked' });
      items.push({ kind: 'blank', state: 'locked' });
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

function getNodeStyle(item, quizUnlocked = false) {
  const s = item.node?.state || item.state || 'locked';
  const isDone = s === 'done';
  const isCurrent = s === 'current';

  if (item.kind === 'lesson') {
    if (isDone)    return { sz: 64, fs: '1.4rem', emoji: '✓',  bg: ACTIVE_BG, shadow: ACTIVE_SHADOW_DONE };
    if (isCurrent) return { sz: 68, fs: '1.6rem', emoji: '🏠', bg: ACTIVE_BG, shadow: ACTIVE_SHADOW_CURR };
    return                { sz: 60, fs: '1.3rem', emoji: '☆',  bg: GRAY_BG,   shadow: '0 5px 0 #7a8899,0 4px 8px rgba(0,0,0,0.10)' };
  }
  if (item.kind === 'checkpoint') return { sz: 64, fs: '1.5rem', emoji: '🏆', bg: GRAY_BG,      shadow: '0 5px 0 #7a8899,0 4px 10px rgba(0,0,0,0.13)' };
  if (item.kind === 'lock')       return { sz: 58, fs: '1.3rem', emoji: '🔒', bg: GRAY_DARK_BG, shadow: GRAY_SHADOW };
  if (item.kind === 'quiz') {
    if (quizUnlocked) return { sz: 64, fs: '1.4rem', emoji: '📝', bg: ACTIVE_BG, shadow: ACTIVE_SHADOW_CURR };
    return                   { sz: 64, fs: '1.3rem', emoji: '🔒', bg: GRAY_BG,   shadow: GRAY_SHADOW };
  }
  return { sz: 54, fs: '1.2rem', emoji: '☆', bg: GRAY_BG, shadow: '0 5px 0 #7a8899,0 4px 8px rgba(0,0,0,0.10)' };
}

export default function RealEstateLearningPath({ data, onNodeClick }) {
  const navigate = useNavigate();
  const nodes = data.nodes;
  const firstNode = nodes[0];

  const completedLessons = useMemo(() => {
    const result = {};
    Object.values(QUIZ_UNLOCK_KEYS).forEach(key => {
      result[key] = localStorage.getItem(key) === '1';
    });
    return result;
  }, []);

  const visualItems = useMemo(() => buildVisualItems(nodes), [nodes]);
  const totalSlots = visualItems.length + 1;
  const positions = useMemo(() => Array.from({ length: totalSlots }, (_, i) => getPos(i)), [totalSlots]);
  const totalHeight = PAD_TOP + visualItems.length * NODE_SPACING + PAD_BOTTOM;
  const svgPath = useMemo(() => buildPath(positions), [positions]);

  const pctX = x => `${((x / SVG_W) * 100).toFixed(3)}%`;
  const pctY = y => `${((y / totalHeight) * 100).toFixed(3)}%`;
  const mascotY = positions[3]?.y ?? 500;

  function handleLessonClick(node) {
    const route = LESSON_ROUTES[node?.name];
    if (route) navigate(route);
    else onNodeClick(node);
  }

  function handleNodeClick(item) {
    if (item.kind === 'lesson') handleLessonClick(item.node);
    else if (item.kind === 'quiz' && QUIZ_ROUTES[item.name]) navigate(QUIZ_ROUTES[item.name]);
  }

  return (
    <div className="skill-tree real-estate-learning-path">
      <div className="dlo-path-root">
        <div className="dlo-path-canvas" style={{ paddingBottom: `${((totalHeight / SVG_W) * 100).toFixed(2)}%` }}>

          <svg
            className="dlo-path-svg"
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
            🏠🔑
          </div>

          <div
            className="dlo-node-wrap dlo-start-wrap"
            style={{ left: pctX(positions[0].x), top: pctY(positions[0].y) }}
          >
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 5 }}>
              <div style={{
                background: '#451a03', color: '#fff', fontWeight: 800,
                fontSize: '0.68rem', letterSpacing: '0.1em',
                padding: '3px 12px', borderRadius: 999,
                border: '2px solid rgba(255,255,255,0.6)',
                boxShadow: '0 2px 6px rgba(69,26,3,0.4)',
              }}>START</div>
              <button
                style={{
                  width: 72, height: 72, borderRadius: '50%',
                  background: ACTIVE_BG,
                  boxShadow: '0 7px 0 #1c0701,0 0 0 10px rgba(180,83,9,0.2),0 10px 24px rgba(69,26,3,0.4)',
                  border: '3px solid rgba(255,255,255,0.55)',
                  fontSize: '2rem', cursor: 'pointer',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', outline: 'none',
                }}
                onClick={() => handleLessonClick(firstNode)}
                aria-label="Start Real Estate Investing"
              >
                🏠
              </button>
            </div>
          </div>

          {visualItems.map((item, i) => {
            const pos = positions[i + 1];
            const hasLabel = ['lesson', 'quiz', 'checkpoint'].includes(item.kind) && (item.node?.name || item.name);

            const unlockKey = QUIZ_UNLOCK_KEYS[item.name];
            const isQuizUnlocked = item.kind === 'quiz' && !!QUIZ_ROUTES[item.name] && !!(unlockKey && completedLessons[unlockKey]);
            const ns = getNodeStyle(item, isQuizUnlocked);

            const nodeState = item.node?.state || 'locked';
            const isClickable = (item.kind === 'lesson' && (nodeState === 'current' || nodeState === 'done' || !!LESSON_ROUTES[item.node?.name]))
              || isQuizUnlocked;

            const labelName = item.node?.name || item.name || '';
            const hasRoute = !!LESSON_ROUTES[item.node?.name] || isQuizUnlocked;

            const labelBg = item.kind === 'checkpoint' ? '#fef3c7'
              : isQuizUnlocked ? '#fef3c7'
              : nodeState === 'done' ? '#fef3c7'
              : nodeState === 'current' ? '#fef3c7'
              : '#f8fafc';

            return (
              <div
                key={i}
                className="dlo-node-wrap"
                style={{ left: pctX(pos.x), top: pctY(pos.y) }}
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
                  onClick={() => isClickable && handleNodeClick(item)}
                  aria-label={labelName || item.kind}
                >
                  {ns.emoji}
                </button>

                {hasLabel && (
                  <div
                    style={{
                      position: 'absolute',
                      top: '50%',
                      transform: 'translateY(-50%)',
                      right: 'calc(100% + 10px)',
                      background: labelBg,
                      border: `2px solid ${isClickable ? '#fde68a' : '#e2e8f0'}`,
                      borderRadius: 999,
                      padding: '6px 11px',
                      display: 'flex', alignItems: 'center', gap: 4,
                      boxShadow: '0 2px 10px rgba(0,0,0,0.08)',
                      width: 162,
                      cursor: isClickable ? 'pointer' : 'default',
                      zIndex: 4,
                    }}
                    onClick={() => isClickable && handleNodeClick(item)}
                  >
                    <span style={{ fontSize: '0.88rem', flexShrink: 0, lineHeight: 1 }}>
                      {item.icon1}{item.icon2 || ''}
                    </span>
                    <span style={{ fontSize: '0.67rem', fontWeight: 700, color: isClickable ? '#1c0701' : '#1e293b', lineHeight: 1.25, flex: 1 }}>
                      {labelName}
                    </span>
                    {hasRoute && isClickable && (
                      <span style={{ fontSize: '0.7rem', flexShrink: 0 }}>▶</span>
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
