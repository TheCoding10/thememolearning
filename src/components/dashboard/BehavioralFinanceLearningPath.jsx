import { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';

const SVG_W = 380;
const CENTER_X = 190;
const AMPLITUDE = 88;
const NODE_SPACING = 112;
const PAD_TOP = 115;
const PAD_BOTTOM = 100;

const ACTIVE_BG          = 'linear-gradient(145deg,#a855f7,#3b0764)';
const ACTIVE_SHADOW_DONE = '0 5px 0 #1a0030,0 6px 14px rgba(59,7,100,0.3)';
const ACTIVE_SHADOW_CURR = '0 6px 0 #1a0030,0 0 0 8px rgba(168,85,247,0.25),0 8px 20px rgba(59,7,100,0.35)';
const GRAY_BG            = 'linear-gradient(145deg,#c4cad4,#a8b2c0)';
const GRAY_DARK_BG       = 'linear-gradient(145deg,#b8bec8,#9aa3b0)';
const GRAY_SHADOW        = '0 5px 0 #7a8899,0 4px 8px rgba(0,0,0,0.12)';
const PATH_COLOR         = 'rgba(168,85,247,0.55)';

const LESSON_ICONS = {
  'Rational vs Irrational Decision-Making':         ['🧠', '⚖️'],
  'Cognitive Biases in Finance':                    ['🔍', '💡'],
  'Loss Aversion & Risk Perception':                ['😰', '📉'],
  'Emotional Spending & Investing':                 ['😤', '💸'],
  'Herd Behavior & Social Influence':               ['🐑', '📣'],
  'Mental Accounting':                              ['🗃️', '💭'],
  'Overconfidence & Overtrading':                   ['😎', '📊'],
  'Anchoring, Framing, & Reference Points':         ['⚓', '🖼️'],
  'Short-Term Thinking vs Long-Term Thinking':      ['⏳', '🔭'],
  'Behavioral Biases in Budgeting':                 ['📋', '💰'],
  'Behavioral Biases in Investing':                 ['📈', '🧩'],
  'How Biases Lead to Financial Mistakes':          ['❌', '💡'],
  'Strategies to Overcome Biases':                  ['🛡️', '✅'],
  'Making Better Financial Decisions Long-Term':    ['🌟', '🎯'],
};

const BASE = '/courses/finance/behavioral-finance';

const LESSON_ROUTES = {
  'Rational vs Irrational Decision-Making':         `${BASE}/rational-vs-irrational`,
  'Cognitive Biases in Finance':                    `${BASE}/cognitive-biases`,
  'Loss Aversion & Risk Perception':                `${BASE}/loss-aversion-risk-perception`,
  'Emotional Spending & Investing':                 `${BASE}/emotional-spending-investing`,
  'Herd Behavior & Social Influence':               `${BASE}/herd-behavior-social-influence`,
  'Mental Accounting':                              `${BASE}/mental-accounting`,
  'Overconfidence & Overtrading':                   `${BASE}/overconfidence-overtrading`,
  'Anchoring, Framing, & Reference Points':         `${BASE}/anchoring-framing-reference-points`,
  'Short-Term Thinking vs Long-Term Thinking':      `${BASE}/short-term-vs-long-term-thinking`,
  'Behavioral Biases in Budgeting':                 `${BASE}/behavioral-biases-budgeting`,
  'Behavioral Biases in Investing':                 `${BASE}/behavioral-biases-investing`,
  'How Biases Lead to Financial Mistakes':          `${BASE}/biases-financial-mistakes`,
  'Strategies to Overcome Biases':                  `${BASE}/strategies-overcome-biases`,
  'Making Better Financial Decisions Long-Term':    `${BASE}/better-financial-decisions`,
};

const QUIZ_ROUTES = {
  'Quiz: Rational vs Irrational Decision-Making':         `${BASE}/rational-vs-irrational-quiz`,
  'Quiz: Cognitive Biases in Finance':                    `${BASE}/cognitive-biases-quiz`,
  'Quiz: Loss Aversion & Risk Perception':                `${BASE}/loss-aversion-risk-perception-quiz`,
  'Quiz: Emotional Spending & Investing':                 `${BASE}/emotional-spending-investing-quiz`,
  'Quiz: Herd Behavior & Social Influence':               `${BASE}/herd-behavior-social-influence-quiz`,
  'Quiz: Mental Accounting':                              `${BASE}/mental-accounting-quiz`,
  'Quiz: Overconfidence & Overtrading':                   `${BASE}/overconfidence-overtrading-quiz`,
  'Quiz: Anchoring, Framing, & Reference Points':         `${BASE}/anchoring-framing-reference-points-quiz`,
  'Quiz: Short-Term Thinking vs Long-Term Thinking':      `${BASE}/short-term-vs-long-term-thinking-quiz`,
  'Quiz: Behavioral Biases in Budgeting':                 `${BASE}/behavioral-biases-budgeting-quiz`,
  'Quiz: Behavioral Biases in Investing':                 `${BASE}/behavioral-biases-investing-quiz`,
  'Quiz: How Biases Lead to Financial Mistakes':          `${BASE}/biases-financial-mistakes-quiz`,
  'Quiz: Strategies to Overcome Biases':                  `${BASE}/strategies-overcome-biases-quiz`,
  'Quiz: Making Better Financial Decisions Long-Term':    `${BASE}/better-financial-decisions-quiz`,
};

const QUIZ_UNLOCK_KEYS = {
  'Quiz: Rational vs Irrational Decision-Making':         'behav_rational_done',
  'Quiz: Cognitive Biases in Finance':                    'behav_cognitive_biases_done',
  'Quiz: Loss Aversion & Risk Perception':                'behav_loss_aversion_done',
  'Quiz: Emotional Spending & Investing':                 'behav_emotional_done',
  'Quiz: Herd Behavior & Social Influence':               'behav_herd_behavior_done',
  'Quiz: Mental Accounting':                              'behav_mental_accounting_done',
  'Quiz: Overconfidence & Overtrading':                   'behav_overconfidence_done',
  'Quiz: Anchoring, Framing, & Reference Points':         'behav_anchoring_done',
  'Quiz: Short-Term Thinking vs Long-Term Thinking':      'behav_short_long_term_done',
  'Quiz: Behavioral Biases in Budgeting':                 'behav_budgeting_done',
  'Quiz: Behavioral Biases in Investing':                 'behav_investing_done',
  'Quiz: How Biases Lead to Financial Mistakes':          'behav_mistakes_done',
  'Quiz: Strategies to Overcome Biases':                  'behav_strategies_done',
  'Quiz: Making Better Financial Decisions Long-Term':    'behav_better_decisions_done',
};

function buildVisualItems(nodes) {
  const items = [];
  for (let i = 0; i < nodes.length; i += 2) {
    const n1 = nodes[i];
    const n2 = nodes[i + 1];
    const [i1a, i2a] = LESSON_ICONS[n1?.name] || ['🧠', '💡'];
    items.push({ kind: 'lesson', node: n1, icon1: i1a, icon2: i2a });
    items.push({ kind: 'blank', state: 'locked' });
    items.push({ kind: 'quiz', name: `Quiz: ${n1?.name}`, icon1: i1a, state: 'locked' });
    items.push({ kind: 'blank', state: 'locked' });
    if (n2) {
      const [i1b, i2b] = LESSON_ICONS[n2?.name] || ['🧠', '💡'];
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
    if (isCurrent) return { sz: 68, fs: '1.6rem', emoji: '🧠', bg: ACTIVE_BG, shadow: ACTIVE_SHADOW_CURR };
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

export default function BehavioralFinanceLearningPath({ data, onNodeClick }) {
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
    <div className="skill-tree behavioral-finance-learning-path">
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
            🧠💡
          </div>

          <div
            className="dlo-node-wrap dlo-start-wrap"
            style={{ left: pctX(positions[0].x), top: pctY(positions[0].y) }}
          >
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 5 }}>
              <div style={{
                background: '#3b0764', color: '#fff', fontWeight: 800,
                fontSize: '0.68rem', letterSpacing: '0.1em',
                padding: '3px 12px', borderRadius: 999,
                border: '2px solid rgba(255,255,255,0.6)',
                boxShadow: '0 2px 6px rgba(59,7,100,0.4)',
              }}>START</div>
              <button
                style={{
                  width: 72, height: 72, borderRadius: '50%',
                  background: ACTIVE_BG,
                  boxShadow: '0 7px 0 #1a0030,0 0 0 10px rgba(168,85,247,0.2),0 10px 24px rgba(59,7,100,0.4)',
                  border: '3px solid rgba(255,255,255,0.55)',
                  fontSize: '2rem', cursor: 'pointer',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', outline: 'none',
                }}
                onClick={() => handleLessonClick(firstNode)}
                aria-label="Start Behavioral Finance"
              >
                🧠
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

            const labelBg = item.kind === 'checkpoint' ? '#faf5ff'
              : isQuizUnlocked ? '#faf5ff'
              : nodeState === 'done' ? '#faf5ff'
              : nodeState === 'current' ? '#faf5ff'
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
                      border: `2px solid ${isClickable ? '#e9d5ff' : '#e2e8f0'}`,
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
                    <span style={{ fontSize: '0.67rem', fontWeight: 700, color: isClickable ? '#1a0030' : '#1e293b', lineHeight: 1.25, flex: 1 }}>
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
