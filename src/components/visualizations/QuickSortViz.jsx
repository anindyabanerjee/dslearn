import { useState, useCallback, useMemo } from 'react';
import useVisualization from '../../hooks/useVisualization';
import VisualizationControls from './VisualizationControls';

const COLORS = { unsorted: '#64b5f6', pivot: '#ff7043', comparing: '#ffd54f', sorted: '#81c784', text: '#e2e8f0' };
const BAR_GAP = 6, PADDING = 30, SVG_WIDTH = 700, SVG_HEIGHT = 320, MAX_BAR_HEIGHT = 260;

function computeSteps(arr) {
  const steps = [];
  const a = [...arr];
  function qs(low, high) {
    if (low >= high) {
      if (low === high) steps.push({ type: 'sorted', indices: [low], arr: [...a], msg: `Element ${a[low]} is in its final position` });
      return;
    }
    const pivot = a[high];
    steps.push({ type: 'pivot', pivotIdx: high, low, high, arr: [...a], msg: `Pivot chosen: ${pivot} (index ${high})` });
    let i = low - 1;
    for (let j = low; j < high; j++) {
      steps.push({ type: 'compare', i: i + 1, j, pivotIdx: high, low, high, arr: [...a], msg: `Comparing arr[${j}]=${a[j]} with pivot ${pivot}` });
      if (a[j] <= pivot) {
        i++;
        if (i !== j) {
          [a[i], a[j]] = [a[j], a[i]];
          steps.push({ type: 'swap', i, j, pivotIdx: high, low, high, arr: [...a], msg: `Swap arr[${i}]=${a[j]} and arr[${j}]=${a[i]}` });
        } else {
          steps.push({ type: 'no-swap', i, j, pivotIdx: high, low, high, arr: [...a], msg: `${a[i]} <= ${pivot}, no swap needed` });
        }
      }
    }
    [a[i + 1], a[high]] = [a[high], a[i + 1]];
    steps.push({ type: 'place-pivot', idx: i + 1, arr: [...a], msg: `Pivot ${pivot} placed at index ${i + 1}` });
    steps.push({ type: 'sorted', indices: [i + 1], arr: [...a], msg: `${pivot} is now in its final sorted position` });
    qs(low, i);
    qs(i + 2, high);
  }
  qs(0, a.length - 1);
  steps.push({ type: 'done', arr: [...a], msg: 'Quick Sort complete!' });
  return steps;
}

export default function QuickSortViz() {
  const [initialData, setInitialData] = useState([38, 27, 43, 3, 9, 82, 10, 55, 24, 67]);
  const { steps, stepIndex, playing, step, reset, togglePlay } = useVisualization(computeSteps, initialData, 600);

  const shuffle = useCallback(() => {
    const newData = [...initialData];
    for (let i = newData.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [newData[i], newData[j]] = [newData[j], newData[i]];
    }
    setInitialData(newData);
    reset(newData);
  }, [initialData, reset]);

  // Determine current display state
  const s = stepIndex > 0 && stepIndex <= steps.length ? steps[stepIndex - 1] : null;
  const arr = s ? s.arr : initialData;
  const statusMsg = s ? s.msg : 'Click Step or Auto Play to begin';

  // Collect sorted indices
  const sortedIndices = new Set();
  for (let i = 0; i < stepIndex && i < steps.length; i++) {
    if (steps[i].type === 'sorted') steps[i].indices.forEach(idx => sortedIndices.add(idx));
  }

  const highlights = { sorted: sortedIndices, pivot: -1, comparing: [] };
  if (s) {
    if (s.type === 'pivot') highlights.pivot = s.pivotIdx;
    else if (s.type === 'compare') { highlights.pivot = s.pivotIdx; highlights.comparing = [s.j]; }
    else if (s.type === 'swap' || s.type === 'no-swap') { highlights.pivot = s.pivotIdx; highlights.comparing = [s.i, s.j]; }
    else if (s.type === 'place-pivot') highlights.comparing = [s.idx];
    else if (s.type === 'done') for (let i = 0; i < arr.length; i++) sortedIndices.add(i);
  }

  const n = arr.length;
  const maxVal = Math.max(...arr);
  const barWidth = (SVG_WIDTH - 2 * PADDING - (n - 1) * BAR_GAP) / n;

  return (
    <>
      <VisualizationControls onStep={step} onReset={() => reset()} onTogglePlay={togglePlay} playing={playing} onShuffle={shuffle} />
      <div className="viz-status">{statusMsg}</div>
      <div className="svg-container">
        <svg viewBox={`0 0 ${SVG_WIDTH} ${SVG_HEIGHT}`}>
          {arr.map((val, idx) => {
            const barHeight = (val / maxVal) * MAX_BAR_HEIGHT;
            const x = PADDING + idx * (barWidth + BAR_GAP);
            const y = SVG_HEIGHT - barHeight - 30;
            let color = COLORS.unsorted;
            if (sortedIndices.has(idx)) color = COLORS.sorted;
            if (highlights.comparing.includes(idx)) color = COLORS.comparing;
            if (highlights.pivot === idx) color = COLORS.pivot;
            return (
              <g key={idx}>
                <rect x={x} y={y} width={barWidth} height={barHeight} rx={4} fill={color} style={{ transition: 'all 0.3s ease' }} />
                <text x={x + barWidth / 2} y={SVG_HEIGHT - 10} textAnchor="middle" fill={COLORS.text} fontSize={13} fontFamily="monospace">{val}</text>
              </g>
            );
          })}
        </svg>
      </div>
      <div className="viz-legend">
        <span className="legend-item"><span className="legend-color" style={{ background: '#64b5f6' }}></span>Unsorted</span>
        <span className="legend-item"><span className="legend-color" style={{ background: '#ff7043' }}></span>Pivot</span>
        <span className="legend-item"><span className="legend-color" style={{ background: '#ffd54f' }}></span>Comparing</span>
        <span className="legend-item"><span className="legend-color" style={{ background: '#81c784' }}></span>Sorted</span>
      </div>
    </>
  );
}
