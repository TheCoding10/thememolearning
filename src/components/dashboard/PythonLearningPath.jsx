import { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';

const SVG_W = 380;
const CENTER_X = 190;
const AMPLITUDE = 88;
const NODE_SPACING = 112;
const PAD_TOP = 115;
const PAD_BOTTOM = 100;

const LESSON_ICONS = {
  'Introduction to Python':              ['🐍', '🖥️'],
  'Python Syntax & Program Structure':   ['📝', '🔤'],
  'Variables and Data Types':            ['📦', '🔢'],
  'Input and Output':                    ['⌨️', '🖨️'],
  'Control Flow (Conditionals)':         ['🔀', '❓'],
  'Loops and Iteration':                 ['🔄', '♾️'],
  'Functions':                           ['🔧', '⚙️'],
  'Lists and Tuples':                    ['📋', '🗂️'],
  'Dictionaries and Sets':               ['📖', '🗃️'],
  'Strings and Text Processing':         ['🔤', '✂️'],
  'Errors, Debugging, and Exceptions':   ['🐛', '🔍'],
  'Files and Basic I/O':                 ['📁', '💾'],
};

const LESSON_ROUTES = {
  'Introduction to Python':            '/courses/cs/python/intro',
  'Python Syntax & Program Structure': '/courses/cs/python/syntax',
  'Variables and Data Types':          '/courses/cs/python/variables',
  'Input and Output':                  '/courses/cs/python/input-output',
  'Control Flow (Conditionals)':       '/courses/cs/python/conditionals',
  'Loops and Iteration':               '/courses/cs/python/loops',
  'Functions':                         '/courses/cs/python/functions',
  'Lists and Tuples':                  '/courses/cs/python/lists-tuples',
  'Dictionaries and Sets':             '/courses/cs/python/dicts-sets',
  'Strings and Text Processing':       '/courses/cs/python/strings',
  'Errors, Debugging, and Exceptions': '/courses/cs/python/errors',
  'Files and Basic I/O':               '/courses/cs/python/files',
};

// Quiz routes: quiz name → page route
const QUIZ_ROUTES = {
  'Quiz: Introduction to Python':            '/courses/cs/python/intro-quiz',
  'Quiz: Python Syntax & Program Structure': '/courses/cs/python/syntax-quiz',
  'Quiz: Variables and Data Types':          '/courses/cs/python/variables-quiz',
  'Quiz: Input and Output':                  '/courses/cs/python/input-output-quiz',
  'Quiz: Control Flow (Conditionals)':       '/courses/cs/python/conditionals-quiz',
  'Quiz: Loops and Iteration':               '/courses/cs/python/loops-quiz',
  'Quiz: Functions':                         '/courses/cs/python/functions-quiz',
  'Quiz: Lists and Tuples':                  '/courses/cs/python/lists-tuples-quiz',
  'Quiz: Dictionaries and Sets':             '/courses/cs/python/dicts-sets-quiz',
  'Quiz: Strings and Text Processing':       '/courses/cs/python/strings-quiz',
  'Quiz: Errors, Debugging, and Exceptions': '/courses/cs/python/errors-quiz',
  'Quiz: Files and Basic I/O':               '/courses/cs/python/files-quiz',
};

// Which localStorage key unlocks each quiz
const QUIZ_UNLOCK_KEYS = {
  'Quiz: Introduction to Python':            'python_intro_done',
  'Quiz: Python Syntax & Program Structure': 'python_syntax_done',
  'Quiz: Variables and Data Types':          'python_variables_done',
  'Quiz: Input and Output':                  'python_input_output_done',
  'Quiz: Control Flow (Conditionals)':       'python_conditionals_done',
  'Quiz: Loops and Iteration':               'python_loops_done',
  'Quiz: Functions':                         'python_functions_done',
  'Quiz: Lists and Tuples':                  'python_lists_tuples_done',
  'Quiz: Dictionaries and Sets':             'python_dicts_sets_done',
  'Quiz: Strings and Text Processing':       'python_strings_done',
  'Quiz: Errors, Debugging, and Exceptions': 'python_errors_done',
  'Quiz: Files and Basic I/O':               'python_files_done',
};

function buildVisualItems(nodes) {
  const items = [];

  for (let i = 0; i < nodes.length; i += 2) {
    const n1 = nodes[i];
    const n2 = nodes[i + 1];
    const [i1a, i2a] = LESSON_ICONS[n1?.name] || ['🐍', '💻'];

    items.push({ kind: 'lesson', node: n1, icon1: i1a, icon2: i2a });
    items.push({ kind: 'blank', state: 'locked' });
    items.push({ kind: 'quiz', name: `Quiz: ${n1?.name}`, icon1: i1a, state: 'locked' });
    items.push({ kind: 'blank', state: 'locked' });

    if (n2) {
      const [i1b, i2b] = LESSON_ICONS[n2?.name] || ['🐍', '💻'];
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
    if (isDone)    return { sz: 64, fs: '1.4rem', emoji: '✓',  bg: 'linear-gradient(145deg,#6366f1,#4f46e5)', shadow: '0 5px 0 #3730a3,0 6px 14px rgba(79,70,229,0.3)' };
    if (isCurrent) return { sz: 68, fs: '1.6rem', emoji: '🐍', bg: 'linear-gradient(145deg,#6366f1,#4f46e5)', shadow: '0 6px 0 #3730a3,0 0 0 8px rgba(99,102,241,0.22),0 8px 20px rgba(79,70,229,0.35)' };
    return { sz: 60, fs: '1.3rem', emoji: '☆', bg: 'linear-gradient(145deg,#c4cad4,#a8b2c0)', shadow: '0 5px 0 #7a8899,0 4px 8px rgba(0,0,0,0.10)' };
  }
  if (item.kind === 'checkpoint') return { sz: 64, fs: '1.5rem', emoji: '🏆', bg: 'linear-gradient(145deg,#c4cad4,#a8b2c0)', shadow: '0 5px 0 #7a8899,0 4px 10px rgba(0,0,0,0.13)' };
  if (item.kind === 'lock')       return { sz: 58, fs: '1.3rem', emoji: '🔒', bg: 'linear-gradient(145deg,#b8bec8,#9aa3b0)', shadow: '0 5px 0 #7a8899,0 4px 8px rgba(0,0,0,0.12)' };
  if (item.kind === 'quiz') {
    if (quizUnlocked) return { sz: 64, fs: '1.4rem', emoji: '📝', bg: 'linear-gradient(145deg,#6366f1,#4f46e5)', shadow: '0 6px 0 #3730a3,0 0 0 8px rgba(99,102,241,0.22),0 8px 20px rgba(79,70,229,0.35)' };
    return { sz: 64, fs: '1.3rem', emoji: '🔒', bg: 'linear-gradient(145deg,#c4cad4,#a8b2c0)', shadow: '0 5px 0 #7a8899,0 4px 8px rgba(0,0,0,0.12)' };
  }
  return { sz: 54, fs: '1.2rem', emoji: '☆', bg: 'linear-gradient(145deg,#c4cad4,#a8b2c0)', shadow: '0 5px 0 #7a8899,0 4px 8px rgba(0,0,0,0.10)' };
}

export default function PythonLearningPath({ data, onNodeClick }) {
  const navigate = useNavigate();
  const nodes = data.nodes;
  const firstNode = nodes[0];

  // Read completion state from localStorage on mount (fresh on every dashboard visit)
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
    if (route) {
      navigate(route);
    } else {
      onNodeClick(node);
    }
  }

  function handleNodeClick(item) {
    if (item.kind === 'lesson') {
      handleLessonClick(item.node);
    } else if (item.kind === 'quiz' && QUIZ_ROUTES[item.name]) {
      navigate(QUIZ_ROUTES[item.name]);
    }
  }

  return (
    <div className="skill-tree python-learning-path">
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
            <path d={svgPath} fill="none" stroke="rgba(99,102,241,0.55)" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="11 20" />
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
                background: '#4f46e5', color: '#fff', fontWeight: 800,
                fontSize: '0.68rem', letterSpacing: '0.1em',
                padding: '3px 12px', borderRadius: 999,
                border: '2px solid rgba(255,255,255,0.6)',
                boxShadow: '0 2px 6px rgba(79,70,229,0.4)',
              }}>START</div>
              <button
                style={{
                  width: 72, height: 72, borderRadius: '50%',
                  background: 'linear-gradient(145deg,#6366f1,#4f46e5)',
                  boxShadow: '0 7px 0 #3730a3,0 0 0 10px rgba(99,102,241,0.18),0 10px 24px rgba(79,70,229,0.4)',
                  border: '3px solid rgba(255,255,255,0.55)',
                  fontSize: '2rem', cursor: 'pointer',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', outline: 'none',
                }}
                onClick={() => handleLessonClick(firstNode)}
                aria-label="Start Python"
              >
                🐍
              </button>
            </div>
          </div>

          {/* Visual items */}
          {visualItems.map((item, i) => {
            const pos = positions[i + 1];
            const isLeft = (i + 1) % 2 === 1;
            const hasLabel = ['lesson', 'quiz', 'checkpoint'].includes(item.kind) && (item.node?.name || item.name);

            const unlockKey = QUIZ_UNLOCK_KEYS[item.name];
            const isQuizUnlocked = item.kind === 'quiz' && !!QUIZ_ROUTES[item.name] && !!(unlockKey && completedLessons[unlockKey]);
            const ns = getNodeStyle(item, isQuizUnlocked);

            const nodeState = item.node?.state || 'locked';
            const isClickable = (item.kind === 'lesson' && (nodeState === 'current' || nodeState === 'done' || !!LESSON_ROUTES[item.node?.name]))
              || isQuizUnlocked;

            const labelName = item.node?.name || item.name || '';
            const hasRoute = !!LESSON_ROUTES[item.node?.name] || isQuizUnlocked;

            const labelBg = item.kind === 'checkpoint' ? '#f0f9ff'
              : isQuizUnlocked ? '#eef2ff'
              : nodeState === 'done' ? '#eef2ff'
              : nodeState === 'current' ? '#eef2ff'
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
                  onClick={() => isClickable && handleNodeClick(item)}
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
                      right: 'calc(100% + 10px)',
                      background: labelBg,
                      border: `2px solid ${isClickable ? '#c7d2fe' : '#e2e8f0'}`,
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
                    <span style={{ fontSize: '0.67rem', fontWeight: 700, color: isClickable ? '#4f46e5' : '#1e293b', lineHeight: 1.25, flex: 1 }}>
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
