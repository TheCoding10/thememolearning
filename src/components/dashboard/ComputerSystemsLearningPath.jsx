import { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';

const SVG_W = 380;
const CENTER_X = 190;
const AMPLITUDE = 88;
const NODE_SPACING = 112;
const PAD_TOP = 115;
const PAD_BOTTOM = 100;

const ACTIVE_BG          = 'linear-gradient(145deg,#4ade80,#16a34a)';
const ACTIVE_SHADOW_DONE = '0 5px 0 #15803d,0 6px 14px rgba(21,128,61,0.3)';
const ACTIVE_SHADOW_CURR = '0 6px 0 #15803d,0 0 0 8px rgba(74,222,128,0.25),0 8px 20px rgba(22,163,74,0.35)';
const GRAY_BG            = 'linear-gradient(145deg,#c4cad4,#a8b2c0)';
const GRAY_DARK_BG       = 'linear-gradient(145deg,#b8bec8,#9aa3b0)';
const GRAY_SHADOW        = '0 5px 0 #7a8899,0 4px 8px rgba(0,0,0,0.12)';
const PATH_COLOR         = 'rgba(22,163,74,0.55)';

const LESSON_ICONS = {
  'What Is Computer Architecture?':              ['💾', '🏛️'],
  'Levels of Abstraction in Computer Systems':   ['🏗️', '📐'],
  'Binary Data and Low-Level Representation':    ['🔢', '💻'],
  'Instruction Set Architecture (ISA)':          ['📋', '⚙️'],
  'The CPU and the Fetch-Decode-Execute Cycle':  ['🖥️', '🔄'],
  'Registers and the Datapath':                  ['📦', '⚡'],
  'Memory Hierarchy':                            ['🧠', '📊'],
  'Caches and Locality':                         ['💾', '⚡'],
  'Storage Systems':                             ['🗄️', '💿'],
  'Input/Output and Peripherals':                ['🖨️', '🔌'],
  'Assembly Language (Intro)':                   ['📝', '⚙️'],
  'Performance and Pipelining':                  ['⚡', '📈'],
  'Parallelism and Multicore Systems':           ['🔀', '💻'],
  'Hardware Support for Operating Systems':      ['🛡️', '💻'],
  'Computer Architecture in Real Systems':       ['🌐', '🏗️'],
};

const BASE = '/courses/cs/computer-systems';

const LESSON_ROUTES = {
  'What Is Computer Architecture?':              `${BASE}/what-is-computer-architecture`,
  'Levels of Abstraction in Computer Systems':   `${BASE}/levels-of-abstraction`,
  'Binary Data and Low-Level Representation':    `${BASE}/binary-data`,
  'Instruction Set Architecture (ISA)':          `${BASE}/instruction-set-architecture`,
  'The CPU and the Fetch-Decode-Execute Cycle':  `${BASE}/cpu-fetch-decode-execute`,
  'Registers and the Datapath':                  `${BASE}/registers-datapath`,
  'Memory Hierarchy':                            `${BASE}/memory-hierarchy`,
  'Caches and Locality':                         `${BASE}/caches-locality`,
  'Storage Systems':                             `${BASE}/storage-systems`,
  'Input/Output and Peripherals':                `${BASE}/input-output-peripherals`,
  'Assembly Language (Intro)':                   `${BASE}/assembly-language`,
  'Performance and Pipelining':                  `${BASE}/performance-pipelining`,
  'Parallelism and Multicore Systems':           `${BASE}/parallelism-multicore`,
  'Hardware Support for Operating Systems':      `${BASE}/hardware-os-support`,
  'Computer Architecture in Real Systems':       `${BASE}/real-systems`,
};

const QUIZ_ROUTES = {
  'Quiz: What Is Computer Architecture?':              `${BASE}/what-is-computer-architecture-quiz`,
  'Quiz: Levels of Abstraction in Computer Systems':   `${BASE}/levels-of-abstraction-quiz`,
  'Quiz: Binary Data and Low-Level Representation':    `${BASE}/binary-data-quiz`,
  'Quiz: Instruction Set Architecture (ISA)':          `${BASE}/instruction-set-architecture-quiz`,
  'Quiz: The CPU and the Fetch-Decode-Execute Cycle':  `${BASE}/cpu-fetch-decode-execute-quiz`,
  'Quiz: Registers and the Datapath':                  `${BASE}/registers-datapath-quiz`,
  'Quiz: Memory Hierarchy':                            `${BASE}/memory-hierarchy-quiz`,
  'Quiz: Caches and Locality':                         `${BASE}/caches-locality-quiz`,
  'Quiz: Storage Systems':                             `${BASE}/storage-systems-quiz`,
  'Quiz: Input/Output and Peripherals':                `${BASE}/input-output-peripherals-quiz`,
  'Quiz: Assembly Language (Intro)':                   `${BASE}/assembly-language-quiz`,
  'Quiz: Performance and Pipelining':                  `${BASE}/performance-pipelining-quiz`,
  'Quiz: Parallelism and Multicore Systems':           `${BASE}/parallelism-multicore-quiz`,
  'Quiz: Hardware Support for Operating Systems':      `${BASE}/hardware-os-support-quiz`,
  'Quiz: Computer Architecture in Real Systems':       `${BASE}/real-systems-quiz`,
};

const QUIZ_UNLOCK_KEYS = {
  'Quiz: What Is Computer Architecture?':              'cs_sys_what_is_computer_architecture_done',
  'Quiz: Levels of Abstraction in Computer Systems':   'cs_sys_levels_of_abstraction_done',
  'Quiz: Binary Data and Low-Level Representation':    'cs_sys_binary_data_done',
  'Quiz: Instruction Set Architecture (ISA)':          'cs_sys_instruction_set_architecture_done',
  'Quiz: The CPU and the Fetch-Decode-Execute Cycle':  'cs_sys_cpu_fetch_decode_execute_done',
  'Quiz: Registers and the Datapath':                  'cs_sys_registers_datapath_done',
  'Quiz: Memory Hierarchy':                            'cs_sys_memory_hierarchy_done',
  'Quiz: Caches and Locality':                         'cs_sys_caches_locality_done',
  'Quiz: Storage Systems':                             'cs_sys_storage_systems_done',
  'Quiz: Input/Output and Peripherals':                'cs_sys_input_output_peripherals_done',
  'Quiz: Assembly Language (Intro)':                   'cs_sys_assembly_language_done',
  'Quiz: Performance and Pipelining':                  'cs_sys_performance_pipelining_done',
  'Quiz: Parallelism and Multicore Systems':           'cs_sys_parallelism_multicore_done',
  'Quiz: Hardware Support for Operating Systems':      'cs_sys_hardware_os_support_done',
  'Quiz: Computer Architecture in Real Systems':       'cs_sys_real_systems_done',
};

function buildVisualItems(nodes) {
  const items = [];
  for (let i = 0; i < nodes.length; i += 2) {
    const n1 = nodes[i], n2 = nodes[i + 1];
    const [i1a, i2a] = LESSON_ICONS[n1?.name] || ['💾', '💡'];
    items.push({ kind: 'lesson', node: n1, icon1: i1a, icon2: i2a });
    items.push({ kind: 'blank', state: 'locked' });
    items.push({ kind: 'quiz', name: `Quiz: ${n1?.name}`, icon1: i1a, state: 'locked' });
    items.push({ kind: 'blank', state: 'locked' });
    if (n2) {
      const [i1b, i2b] = LESSON_ICONS[n2?.name] || ['💾', '💡'];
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

function getNodeStyle(item, quizUnlocked = false) {
  const s = item.node?.state || item.state || 'locked';
  if (item.kind === 'lesson') {
    if (s === 'done')    return { sz: 64, fs: '1.4rem', emoji: '✓',   bg: ACTIVE_BG, shadow: ACTIVE_SHADOW_DONE };
    if (s === 'current') return { sz: 68, fs: '1.6rem', emoji: '💾', bg: ACTIVE_BG, shadow: ACTIVE_SHADOW_CURR };
    return                      { sz: 60, fs: '1.3rem', emoji: '☆',   bg: GRAY_BG,   shadow: '0 5px 0 #7a8899,0 4px 8px rgba(0,0,0,0.10)' };
  }
  if (item.kind === 'checkpoint') return { sz: 64, fs: '1.5rem', emoji: '🏆', bg: GRAY_BG,      shadow: '0 5px 0 #7a8899,0 4px 10px rgba(0,0,0,0.13)' };
  if (item.kind === 'lock')       return { sz: 58, fs: '1.3rem', emoji: '🔒', bg: GRAY_DARK_BG, shadow: GRAY_SHADOW };
  if (item.kind === 'quiz') {
    if (quizUnlocked) return { sz: 64, fs: '1.4rem', emoji: '📝', bg: ACTIVE_BG, shadow: ACTIVE_SHADOW_CURR };
    return                   { sz: 64, fs: '1.3rem', emoji: '🔒', bg: GRAY_BG,   shadow: GRAY_SHADOW };
  }
  return { sz: 54, fs: '1.2rem', emoji: '☆', bg: GRAY_BG, shadow: '0 5px 0 #7a8899,0 4px 8px rgba(0,0,0,0.10)' };
}

export default function ComputerSystemsLearningPath({ data, onNodeClick }) {
  const navigate = useNavigate();
  const nodes = data.nodes;
  const firstNode = nodes[0];

  const completedLessons = useMemo(() => {
    const result = {};
    Object.values(QUIZ_UNLOCK_KEYS).forEach(key => { result[key] = localStorage.getItem(key) === '1'; });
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
    if (route) navigate(route); else onNodeClick(node);
  }
  function handleNodeClick(item) {
    if (item.kind === 'lesson') handleLessonClick(item.node);
    else if (item.kind === 'quiz' && QUIZ_ROUTES[item.name]) navigate(QUIZ_ROUTES[item.name]);
  }

  return (
    <div className="skill-tree computer-systems-learning-path">
      <div className="dlo-path-root">
        <div className="dlo-path-canvas" style={{ paddingBottom: `${((totalHeight / SVG_W) * 100).toFixed(2)}%` }}>
          <svg className="dlo-path-svg" viewBox={`0 0 ${SVG_W} ${totalHeight}`} preserveAspectRatio="xMidYMid meet" aria-hidden="true">
            <path d={svgPath} fill="none" stroke="rgba(226,232,240,0.9)" strokeWidth="14" strokeLinecap="round" strokeLinejoin="round" />
            <path d={svgPath} fill="none" stroke={PATH_COLOR} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="11 20" />
          </svg>
          <div style={{ position: 'absolute', left: pctX(SVG_W - 8), top: pctY(mascotY), transform: 'translate(-100%,-50%)', fontSize: '3rem', lineHeight: 1, userSelect: 'none', zIndex: 1, filter: 'drop-shadow(0 4px 10px rgba(0,0,0,0.15))' }}>💾⚙️</div>
          <div className="dlo-node-wrap dlo-start-wrap" style={{ left: pctX(positions[0].x), top: pctY(positions[0].y) }}>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 5 }}>
              <div style={{ background: '#15803d', color: '#fff', fontWeight: 800, fontSize: '0.68rem', letterSpacing: '0.1em', padding: '3px 12px', borderRadius: 999, border: '2px solid rgba(255,255,255,0.6)', boxShadow: '0 2px 6px rgba(21,128,61,0.4)' }}>START</div>
              <button style={{ width: 72, height: 72, borderRadius: '50%', background: ACTIVE_BG, boxShadow: '0 7px 0 #15803d,0 0 0 10px rgba(74,222,128,0.2),0 10px 24px rgba(22,163,74,0.4)', border: '3px solid rgba(255,255,255,0.55)', fontSize: '2rem', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', outline: 'none' }} onClick={() => handleLessonClick(firstNode)} aria-label="Start Computer Systems">💾</button>
            </div>
          </div>
          {visualItems.map((item, i) => {
            const pos = positions[i + 1];
            const hasLabel = ['lesson', 'quiz', 'checkpoint'].includes(item.kind) && (item.node?.name || item.name);
            const unlockKey = QUIZ_UNLOCK_KEYS[item.name];
            const isQuizUnlocked = item.kind === 'quiz' && !!QUIZ_ROUTES[item.name] && !!(unlockKey && completedLessons[unlockKey]);
            const ns = getNodeStyle(item, isQuizUnlocked);
            const nodeState = item.node?.state || 'locked';
            const isClickable = (item.kind === 'lesson' && (nodeState === 'current' || nodeState === 'done' || !!LESSON_ROUTES[item.node?.name])) || isQuizUnlocked;
            const labelName = item.node?.name || item.name || '';
            const labelBg = isQuizUnlocked || nodeState === 'done' || nodeState === 'current' ? '#f0fdf4' : '#f8fafc';
            return (
              <div key={i} className="dlo-node-wrap" style={{ left: pctX(pos.x), top: pctY(pos.y) }}>
                <button style={{ width: ns.sz, height: ns.sz, borderRadius: '50%', background: ns.bg, boxShadow: ns.shadow, border: '3px solid rgba(255,255,255,0.55)', fontSize: ns.fs, cursor: isClickable ? 'pointer' : 'default', display: 'flex', alignItems: 'center', justifyContent: 'center', outline: 'none', flexShrink: 0 }} disabled={!isClickable} onClick={() => isClickable && handleNodeClick(item)} aria-label={labelName || item.kind}>{ns.emoji}</button>
                {hasLabel && (
                  <div style={{ position: 'absolute', top: '50%', transform: 'translateY(-50%)', right: 'calc(100% + 10px)', background: labelBg, border: `2px solid ${isClickable ? '#bbf7d0' : '#e2e8f0'}`, borderRadius: 999, padding: '6px 11px', display: 'flex', alignItems: 'center', gap: 4, boxShadow: '0 2px 10px rgba(0,0,0,0.08)', width: 162, cursor: isClickable ? 'pointer' : 'default', zIndex: 4 }} onClick={() => isClickable && handleNodeClick(item)}>
                    <span style={{ fontSize: '0.88rem', flexShrink: 0, lineHeight: 1 }}>{item.icon1}{item.icon2 || ''}</span>
                    <span style={{ fontSize: '0.67rem', fontWeight: 700, color: isClickable ? '#14532d' : '#1e293b', lineHeight: 1.25, flex: 1 }}>{labelName}</span>
                    {isClickable && <span style={{ fontSize: '0.7rem', flexShrink: 0 }}>▶</span>}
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
