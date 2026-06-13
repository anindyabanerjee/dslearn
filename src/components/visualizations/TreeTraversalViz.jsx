import { useState, useEffect, useRef, useCallback } from 'react';

const COLORS = {
  unvisited: '#64b5f6',
  current: '#ff7043',
  visited: '#81c784',
  edge: '#475569',
  textDark: '#0f172a'
};

const NODE_R = 24;

// BST:       50
//          /    \
//        30      70
//       / \     / \
//     20  40  60   80
//    /
//  10

const tree = {
  value: 50,
  left: {
    value: 30,
    left: {
      value: 20,
      left: { value: 10, left: null, right: null },
      right: null
    },
    right: { value: 40, left: null, right: null }
  },
  right: {
    value: 70,
    left: { value: 60, left: null, right: null },
    right: { value: 80, left: null, right: null }
  }
};

const positions = {
  50: { x: 350, y: 45 },
  30: { x: 190, y: 115 },
  70: { x: 510, y: 115 },
  20: { x: 110, y: 190 },
  40: { x: 270, y: 190 },
  60: { x: 430, y: 190 },
  80: { x: 590, y: 190 },
  10: { x: 60, y: 270 }
};

const edges = [
  [50, 30], [50, 70],
  [30, 20], [30, 40],
  [70, 60], [70, 80],
  [20, 10]
];

function computeInorder(node, stepsArr) {
  if (!node) return;
  computeInorder(node.left, stepsArr);
  stepsArr.push({ value: node.value, msg: `Visit ${node.value} (Inorder: Left done, visit root)` });
  computeInorder(node.right, stepsArr);
}

function computePreorder(node, stepsArr) {
  if (!node) return;
  stepsArr.push({ value: node.value, msg: `Visit ${node.value} (Preorder: visit root first)` });
  computePreorder(node.left, stepsArr);
  computePreorder(node.right, stepsArr);
}

function computePostorder(node, stepsArr) {
  if (!node) return;
  computePostorder(node.left, stepsArr);
  computePostorder(node.right, stepsArr);
  stepsArr.push({ value: node.value, msg: `Visit ${node.value} (Postorder: both subtrees done)` });
}

function computeLevelOrder(root) {
  const stepsArr = [];
  if (!root) return stepsArr;
  const queue = [root];
  while (queue.length > 0) {
    const node = queue.shift();
    stepsArr.push({ value: node.value, msg: `Visit ${node.value} (Level-order: dequeue & process)` });
    if (node.left) queue.push(node.left);
    if (node.right) queue.push(node.right);
  }
  return stepsArr;
}

function getSteps(type) {
  const arr = [];
  switch (type) {
    case 'inorder':    computeInorder(tree, arr); break;
    case 'preorder':   computePreorder(tree, arr); break;
    case 'postorder':  computePostorder(tree, arr); break;
    case 'levelorder': return computeLevelOrder(tree);
    default: break;
  }
  return arr;
}

export default function TreeTraversalViz() {
  const [traversalType, setTraversalType] = useState('inorder');
  const [steps, setSteps] = useState(() => getSteps('inorder'));
  const [stepIndex, setStepIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const timerRef = useRef(null);

  const stopPlay = useCallback(() => {
    setPlaying(false);
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  const reset = useCallback(() => {
    stopPlay();
    const newSteps = getSteps(traversalType);
    setSteps(newSteps);
    setStepIndex(0);
  }, [stopPlay, traversalType]);

  // Reset when traversal type changes
  useEffect(() => {
    stopPlay();
    const newSteps = getSteps(traversalType);
    setSteps(newSteps);
    setStepIndex(0);
  }, [traversalType, stopPlay]);

  const stepForward = useCallback(() => {
    stopPlay();
    setStepIndex(prev => Math.min(prev + 1, steps.length));
  }, [stopPlay, steps.length]);

  const togglePlay = useCallback(() => {
    if (playing) {
      stopPlay();
      return;
    }
    if (stepIndex >= steps.length) {
      reset();
      setTimeout(() => setPlaying(true), 50);
      return;
    }
    setPlaying(true);
  }, [playing, stepIndex, steps.length, stopPlay, reset]);

  // Auto-play interval
  useEffect(() => {
    if (playing) {
      timerRef.current = setInterval(() => {
        setStepIndex(prev => {
          if (prev >= steps.length) {
            setPlaying(false);
            clearInterval(timerRef.current);
            timerRef.current = null;
            return prev;
          }
          return prev + 1;
        });
      }, 800);
    }
    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
    };
  }, [playing, steps.length]);

  // Derive display state from stepIndex
  const isComplete = stepIndex >= steps.length && stepIndex > 0;
  const currentStepData = stepIndex > 0 && stepIndex <= steps.length ? steps[stepIndex - 1] : null;
  const visitedValues = stepIndex > 0
    ? new Set(steps.slice(0, isComplete ? steps.length : stepIndex - 1).map(s => s.value))
    : new Set();
  const currentValue = isComplete ? null : (currentStepData ? currentStepData.value : null);

  // If complete, all nodes are visited
  if (isComplete) {
    steps.forEach(s => visitedValues.add(s.value));
  }

  const statusMsg = isComplete
    ? 'Traversal complete!'
    : currentStepData
      ? currentStepData.msg
      : 'Select a traversal and click Step or Auto Play';

  const orderDisplay = stepIndex > 0
    ? `[ ${steps.slice(0, Math.min(stepIndex, steps.length)).map(s => s.value).join(' -> ')} ]`
    : '[ ]';

  function getNodeFill(val) {
    if (val === currentValue) return COLORS.current;
    if (visitedValues.has(val)) return COLORS.visited;
    return COLORS.unvisited;
  }

  return (
    <>
      <div className="viz-controls">
        <select
          className="select-input"
          value={traversalType}
          onChange={e => setTraversalType(e.target.value)}
        >
          <option value="inorder">Inorder</option>
          <option value="preorder">Preorder</option>
          <option value="postorder">Postorder</option>
          <option value="levelorder">Level-Order</option>
        </select>
        <button className="btn btn-outline-light btn-sm" onClick={reset}>Reset</button>
        <button className="btn btn-primary btn-sm" onClick={stepForward}>Step</button>
        <button className="btn btn-success btn-sm" onClick={togglePlay}>
          {playing ? 'Pause' : 'Auto Play'}
        </button>
      </div>
      <div className="viz-status">{statusMsg}</div>
      <div className="svg-container">
        <svg viewBox="0 0 700 330">
          {edges.map(([pVal, cVal]) => (
            <line
              key={`${pVal}-${cVal}`}
              x1={positions[pVal].x} y1={positions[pVal].y}
              x2={positions[cVal].x} y2={positions[cVal].y}
              stroke={COLORS.edge}
              strokeWidth={2}
            />
          ))}
          {Object.entries(positions).map(([val, pos]) => {
            const numVal = Number(val);
            return (
              <g key={val}>
                <circle
                  cx={pos.x} cy={pos.y} r={NODE_R}
                  fill={getNodeFill(numVal)}
                  stroke="#0f172a" strokeWidth={2}
                  style={{ transition: 'fill 0.3s' }}
                />
                <text
                  x={pos.x} y={pos.y + 5}
                  textAnchor="middle" fill={COLORS.textDark}
                  fontSize={15} fontWeight="bold"
                >
                  {val}
                </text>
              </g>
            );
          })}
        </svg>
      </div>
      <div className="viz-info">
        <strong>Visit Order:</strong> <span>{orderDisplay}</span>
      </div>
      <div className="viz-legend">
        <span className="legend-item"><span className="legend-color" style={{ background: '#64b5f6' }}></span>Unvisited</span>
        <span className="legend-item"><span className="legend-color" style={{ background: '#ff7043' }}></span>Current</span>
        <span className="legend-item"><span className="legend-color" style={{ background: '#81c784' }}></span>Visited</span>
      </div>
    </>
  );
}
