import { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';

const SVG_W = 380;
const CENTER_X = 190;
const AMPLITUDE = 88;
const NODE_SPACING = 112;
const PAD_TOP = 115;
const PAD_BOTTOM = 100;

const ACTIVE_BG          = 'linear-gradient(145deg,#db2777,#500724)';
const ACTIVE_SHADOW_DONE = '0 5px 0 #2d0314,0 6px 14px rgba(80,7,36,0.3)';
const ACTIVE_SHADOW_CURR = '0 6px 0 #2d0314,0 0 0 8px rgba(219,39,119,0.25),0 8px 20px rgba(80,7,36,0.35)';
const GRAY_BG            = 'linear-gradient(145deg,#c4cad4,#a8b2c0)';
const GRAY_DARK_BG       = 'linear-gradient(145deg,#b8bec8,#9aa3b0)';
const GRAY_SHADOW        = '0 5px 0 #7a8899,0 4px 8px rgba(0,0,0,0.12)';
const PATH_COLOR         = 'rgba(190,24,93,0.55)';

const LESSON_ICONS = {
  'What Are ETFs & Index Funds?':                         ['📦', '📈'],
  'Why ETFs Became So Popular':                           ['🚀', '💡'],
  'How ETFs Work (Structure & Mechanics)':                ['⚙️', '🔄'],
  'ETFs vs Mutual Funds':                                 ['⚖️', '📊'],
  'Index Funds Explained':                                ['📋', '🗂️'],
  'What Is an Index? (S&P 500, Total Market, etc.)':      ['📊', '🌐'],
  'Expense Ratios & Costs':                               ['💸', '📉'],
  'Tracking Error & Fund Performance':                    ['🎯', '📈'],
  'Types of ETFs (Equity, Bond, Sector, International)':  ['🗂️', '🌍'],
  'Broad Market vs Thematic ETFs':                        ['🌐', '🔬'],
  'Dividend ETFs & Income Strategies':                    ['💰', '📅'],
  'Risk & Diversification With ETFs':                     ['🛡️', '🔀'],
  'How to Choose an ETF':                                 ['🔍', '✅'],
  'Common ETF Mistakes':                                  ['❌', '📚'],
};

const BASE = '/courses/finance/etfs-index-funds';

const LESSON_ROUTES = {
  'What Are ETFs & Index Funds?':                         `${BASE}/what-are-etfs`,
  'Why ETFs Became So Popular':                           `${BASE}/why-etfs-popular`,
  'How ETFs Work (Structure & Mechanics)':                `${BASE}/how-etfs-work`,
  'ETFs vs Mutual Funds':                                 `${BASE}/etfs-vs-mutual-funds`,
  'Index Funds Explained':                                `${BASE}/index-funds-explained`,
  'What Is an Index? (S&P 500, Total Market, etc.)':      `${BASE}/what-is-an-index`,
  'Expense Ratios & Costs':                               `${BASE}/expense-ratios-costs`,
  'Tracking Error & Fund Performance':                    `${BASE}/tracking-error-performance`,
  'Types of ETFs (Equity, Bond, Sector, International)':  `${BASE}/types-of-etfs`,
  'Broad Market vs Thematic ETFs':                        `${BASE}/broad-market-vs-thematic`,
  'Dividend ETFs & Income Strategies':                    `${BASE}/dividend-etfs-income`,
  'Risk & Diversification With ETFs':                     `${BASE}/risk-diversification-etfs`,
  'How to Choose an ETF':                                 `${BASE}/how-to-choose-etf`,
  'Common ETF Mistakes':                                  `${BASE}/common-etf-mistakes`,
};

const QUIZ_ROUTES = {
  'Quiz: What Are ETFs & Index Funds?':                         `${BASE}/what-are-etfs-quiz`,
  'Quiz: Why ETFs Became So Popular':                           `${BASE}/why-etfs-popular-quiz`,
  'Quiz: How ETFs Work (Structure & Mechanics)':                `${BASE}/how-etfs-work-quiz`,
  'Quiz: ETFs vs Mutual Funds':                                 `${BASE}/etfs-vs-mutual-funds-quiz`,
  'Quiz: Index Funds Explained':                                `${BASE}/index-funds-explained-quiz`,
  'Quiz: What Is an Index? (S&P 500, Total Market, etc.)':      `${BASE}/what-is-an-index-quiz`,
  'Quiz: Expense Ratios & Costs':                               `${BASE}/expense-ratios-costs-quiz`,
  'Quiz: Tracking Error & Fund Performance':                    `${BASE}/tracking-error-performance-quiz`,
  'Quiz: Types of ETFs (Equity, Bond, Sector, International)':  `${BASE}/types-of-etfs-quiz`,
  'Quiz: Broad Market vs Thematic ETFs':                        `${BASE}/broad-market-vs-thematic-quiz`,
  'Quiz: Dividend ETFs & Income Strategies':                    `${BASE}/dividend-etfs-income-quiz`,
  'Quiz: Risk & Diversification With ETFs':                     `${BASE}/risk-diversification-etfs-quiz`,
  'Quiz: How to Choose an ETF':                                 `${BASE}/how-to-choose-etf-quiz`,
  'Quiz: Common ETF Mistakes':                                  `${BASE}/common-etf-mistakes-quiz`,
};

const QUIZ_UNLOCK_KEYS = {
  'Quiz: What Are ETFs & Index Funds?':                         'etfs_what_are_done',
  'Quiz: Why ETFs Became So Popular':                           'etfs_why_popular_done',
  'Quiz: How ETFs Work (Structure & Mechanics)':                'etfs_how_work_done',
  'Quiz: ETFs vs Mutual Funds':                                 'etfs_vs_mutual_done',
  'Quiz: Index Funds Explained':                                'etfs_index_funds_done',
  'Quiz: What Is an Index? (S&P 500, Total Market, etc.)':      'etfs_what_is_index_done',
  'Quiz: Expense Ratios & Costs':                               'etfs_expense_ratios_done',
  'Quiz: Tracking Error & Fund Performance':                    'etfs_tracking_error_done',
  'Quiz: Types of ETFs (Equity, Bond, Sector, International)':  'etfs_types_done',
  'Quiz: Broad Market vs Thematic ETFs':                        'etfs_broad_thematic_done',
  'Quiz: Dividend ETFs & Income Strategies':                    'etfs_dividend_done',
  'Quiz: Risk & Diversification With ETFs':                     'etfs_risk_diversification_done',
  'Quiz: How to Choose an ETF':                                 'etfs_how_choose_done',
  'Quiz: Common ETF Mistakes':                                  'etfs_mistakes_done',
};

function buildVisualItems(nodes) {
  const items = [];
  for (let i = 0; i < nodes.length; i += 2) {
    const n1 = nodes[i];
    const n2 = nodes[i + 1];
    const [i1a, i2a] = LESSON_ICONS[n1?.name] || ['📦', '📈'];
    items.push({ kind: 'lesson', node: n1, icon1: i1a, icon2: i2a });
    items.push({ kind: 'blank', state: 'locked' });
    items.push({ kind: 'quiz', name: `Quiz: ${n1?.name}`, icon1: i1a, state: 'locked' });
    items.push({ kind: 'blank', state: 'locked' });
    if (n2) {
      const [i1b, i2b] = LESSON_ICONS[n2?.name] || ['📦', '📈'];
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
    if (isCurrent) return { sz: 68, fs: '1.6rem', emoji: '📦', bg: ACTIVE_BG, shadow: ACTIVE_SHADOW_CURR };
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

export default function ETFsLearningPath({ data, onNodeClick }) {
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
    <div className="skill-tree etfs-learning-path">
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
            📦📈
          </div>

          <div
            className="dlo-node-wrap dlo-start-wrap"
            style={{ left: pctX(positions[0].x), top: pctY(positions[0].y) }}
          >
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 5 }}>
              <div style={{
                background: '#500724', color: '#fff', fontWeight: 800,
                fontSize: '0.68rem', letterSpacing: '0.1em',
                padding: '3px 12px', borderRadius: 999,
                border: '2px solid rgba(255,255,255,0.6)',
                boxShadow: '0 2px 6px rgba(80,7,36,0.4)',
              }}>START</div>
              <button
                style={{
                  width: 72, height: 72, borderRadius: '50%',
                  background: ACTIVE_BG,
                  boxShadow: '0 7px 0 #2d0314,0 0 0 10px rgba(219,39,119,0.2),0 10px 24px rgba(80,7,36,0.4)',
                  border: '3px solid rgba(255,255,255,0.55)',
                  fontSize: '2rem', cursor: 'pointer',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', outline: 'none',
                }}
                onClick={() => handleLessonClick(firstNode)}
                aria-label="Start ETFs & Index Funds"
              >
                📦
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

            const labelBg = item.kind === 'checkpoint' ? '#fff1f2'
              : isQuizUnlocked ? '#fff1f2'
              : nodeState === 'done' ? '#fff1f2'
              : nodeState === 'current' ? '#fff1f2'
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
                      border: `2px solid ${isClickable ? '#fecdd3' : '#e2e8f0'}`,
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
                    <span style={{ fontSize: '0.67rem', fontWeight: 700, color: isClickable ? '#2d0314' : '#1e293b', lineHeight: 1.25, flex: 1 }}>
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
