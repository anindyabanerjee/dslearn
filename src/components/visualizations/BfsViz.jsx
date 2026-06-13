import useVisualization from '../../hooks/useVisualization';
import VisualizationControls from './VisualizationControls';

const COLORS = {
  unvisited: '#64b5f6',
  inQueue: '#ffd54f',
  visited: '#81c784',
  current: '#ff7043',
  edge: '#475569',
  edgeActive: '#ffd54f',
  text: '#e2e8f0',
  textDark: '#0f172a'
};

const adjList = {
  0: [1, 2],
  1: [0, 3],
  2: [0, 4],
  3: [1, 4, 5],
  4: [2, 3, 5],
  5: [3, 4]
};

const positions = {
  0: { x: 350, y: 50 },
  1: { x: 180, y: 140 },
  2: { x: 520, y: 140 },
  3: { x: 180, y: 250 },
  4: { x: 520, y: 250 },
  5: { x: 350, y: 320 }
};

const NODE_R = 26;

// Build unique edges for rendering
const edgeList = [];
const drawnSet = new Set();
for (const [u, neighbors] of Object.entries(adjList)) {
  for (const v of neighbors) {
    const key = `${Math.min(u, v)}-${Math.max(u, v)}`;
    if (!drawnSet.has(key)) {
      drawnSet.add(key);
      edgeList.push([Number(u), v]);
    }
  }
}

function computeBFSSteps() {
  const s = [];
  const visited = new Set();
  const queue = [0];
  visited.add(0);

  s.push({
    msg: 'Enqueue vertex 0 (start). Mark as visited.',
    nodeStates: { 0: 'inQueue' },
    queue: [...queue],
    visited: [...visited],
    activeEdges: []
  });

  while (queue.length > 0) {
    const current = queue.shift();
    const states = {};
    visited.forEach(v => { states[v] = 'visited'; });
    queue.forEach(v => { states[v] = 'inQueue'; });
    states[current] = 'current';

    s.push({
      msg: `Dequeue vertex ${current}. Process it.`,
      nodeStates: { ...states },
      queue: [...queue],
      visited: [...visited],
      activeEdges: []
    });

    for (const neighbor of adjList[current]) {
      if (!visited.has(neighbor)) {
        visited.add(neighbor);
        queue.push(neighbor);

        const st2 = {};
        visited.forEach(v => { st2[v] = 'visited'; });
        queue.forEach(v => { st2[v] = 'inQueue'; });
        st2[current] = 'current';

        s.push({
          msg: `Enqueue unvisited neighbor ${neighbor} of vertex ${current}.`,
          nodeStates: { ...st2 },
          queue: [...queue],
          visited: [...visited],
          activeEdges: [[current, neighbor]]
        });
      }
    }
  }

  const finalStates = {};
  visited.forEach(v => { finalStates[v] = 'visited'; });
  s.push({
    msg: 'BFS complete! All reachable vertices visited.',
    nodeStates: finalStates,
    queue: [],
    visited: [...visited],
    activeEdges: []
  });

  return s;
}

export default function BfsViz() {
  const { steps, stepIndex, playing, step, reset, togglePlay } = useVisualization(computeBFSSteps, null, 900);

  const s = stepIndex > 0 && stepIndex <= steps.length ? steps[stepIndex - 1] : null;
  const nodeStates = s ? s.nodeStates : {};
  const activeEdges = s ? s.activeEdges : [];
  const statusMsg = s ? s.msg : 'Click Step or Auto Play to begin BFS from vertex 0';
  const queueDisplay = s ? `[ ${s.queue.join(', ')} ]` : '[ ]';
  const visitedDisplay = s ? `{ ${s.visited.join(', ')} }` : '{ }';

  function isEdgeActive(u, v) {
    return activeEdges.some(([a, b]) =>
      (a === u && b === v) || (a === v && b === u)
    );
  }

  function getNodeFill(id) {
    const state = nodeStates[id] || 'unvisited';
    if (state === 'current') return COLORS.current;
    if (state === 'inQueue') return COLORS.inQueue;
    if (state === 'visited') return COLORS.visited;
    return COLORS.unvisited;
  }

  return (
    <>
      <VisualizationControls onStep={step} onReset={() => reset()} onTogglePlay={togglePlay} playing={playing} />
      <div className="viz-status">{statusMsg}</div>
      <div className="svg-container">
        <svg viewBox="0 0 700 350">
          {edgeList.map(([u, v]) => {
            const active = isEdgeActive(u, v);
            return (
              <line
                key={`${u}-${v}`}
                x1={positions[u].x} y1={positions[u].y}
                x2={positions[v].x} y2={positions[v].y}
                stroke={active ? COLORS.edgeActive : COLORS.edge}
                strokeWidth={active ? 3 : 2}
              />
            );
          })}
          {Object.entries(positions).map(([id, pos]) => (
            <g key={id}>
              <circle
                cx={pos.x} cy={pos.y} r={NODE_R}
                fill={getNodeFill(Number(id))}
                stroke="#0f172a" strokeWidth={2}
                style={{ transition: 'fill 0.3s' }}
              />
              <text
                x={pos.x} y={pos.y + 5}
                textAnchor="middle" fill={COLORS.textDark}
                fontSize={16} fontWeight="bold"
              >
                {id}
              </text>
            </g>
          ))}
        </svg>
      </div>
      <div className="viz-info">
        <strong>Queue:</strong> <span>{queueDisplay}</span>{'  '}
        <strong>Visited:</strong> <span>{visitedDisplay}</span>
      </div>
      <div className="viz-legend">
        <span className="legend-item"><span className="legend-color" style={{ background: '#64b5f6' }}></span>Unvisited</span>
        <span className="legend-item"><span className="legend-color" style={{ background: '#ffd54f' }}></span>In Queue</span>
        <span className="legend-item"><span className="legend-color" style={{ background: '#81c784' }}></span>Visited</span>
        <span className="legend-item"><span className="legend-color" style={{ background: '#ff7043' }}></span>Current</span>
      </div>
    </>
  );
}
