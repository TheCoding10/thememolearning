import { UI_ICONS } from '../../data/constants.js';

const ROADMAP_ICONS = ['△', '=', '≤', 'f(x)', '{x,y}', 'x²', 'Π', '÷', 'ax²', 'x/y', '√'];

function getRoadmapModuleIcon(index, state) {
  if (state === 'locked') return UI_ICONS.lock;
  return ROADMAP_ICONS[index] || UI_ICONS.math;
}

function getSubjectGrad(subject) {
  const map = {
    math: 'var(--grad-math)',
    physics: 'var(--grad-physics)',
    cs: 'var(--grad-cs)',
    finance: 'var(--grad-finance)'
  };
  return map[subject] || 'var(--grad-primary)';
}

export default function RoadmapSkillTree({ data, subject, onNodeClick }) {
  const useRoadmap = ['math', 'physics', 'cs', 'finance'].includes(subject);

  return (
    <div className={`skill-tree${useRoadmap ? ' skill-tree-roadmap' : ''}`}>
      {data.nodes.map((node, i) => (
        <div className="skill-node-wrap" key={i}>
          {i > 0 && (
            <div className={`skill-connector${data.nodes[i - 1].state === 'done' ? ' done' : ''}`}></div>
          )}
          <div
            className={`skill-node ${node.state}`}
            role={node.state !== 'locked' ? 'button' : undefined}
            tabIndex={node.state !== 'locked' ? 0 : undefined}
            onClick={() => node.state !== 'locked' && onNodeClick(node)}
            onKeyDown={e => { if (node.state !== 'locked' && (e.key === 'Enter' || e.key === ' ')) onNodeClick(node); }}
          >
            {useRoadmap ? (
              <>
                <div className="sn-icon">{getRoadmapModuleIcon(i, node.state)}</div>
                <div className="sn-info">
                  <div className="sn-name">{node.name}</div>
                  <div className="sn-meta">
                    {node.state === 'current' ? 'Start Here' : node.state === 'done' ? 'Completed' : 'Locked'}
                  </div>
                </div>
                <span className="sn-badge">
                  {node.state === 'done' ? `Done ${UI_ICONS.check}` : node.state === 'current' ? `Continue${UI_ICONS.arrowRight}` : `Locked ${UI_ICONS.lock}`}
                </span>
              </>
            ) : (
              <>
                <div
                  className="sn-icon"
                  style={node.state === 'current' ? { background: getSubjectGrad(subject) } : {}}
                >
                  {node.icon}
                </div>
                <div className="sn-info">
                  <div className="sn-name">{node.name}</div>
                  <div className="sn-meta">{node.sub}</div>
                </div>
                <span className="sn-badge">
                  {node.state === 'done' ? `Done ${UI_ICONS.check}` : node.state === 'current' ? `Continue ${UI_ICONS.arrowRight}` : `Locked ${UI_ICONS.lock}`}
                </span>
              </>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
