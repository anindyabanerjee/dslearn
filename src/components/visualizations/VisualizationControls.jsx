export default function VisualizationControls({ onStep, onReset, onTogglePlay, playing, onShuffle }) {
  return (
    <div className="viz-controls">
      <button className="btn btn-outline-light btn-sm" onClick={onReset}>Reset</button>
      <button className="btn btn-primary btn-sm" onClick={onStep}>Step</button>
      <button className="btn btn-success btn-sm" onClick={onTogglePlay}>
        {playing ? 'Pause' : 'Auto Play'}
      </button>
      {onShuffle && (
        <button className="btn btn-outline-light btn-sm" onClick={onShuffle}>Shuffle</button>
      )}
    </div>
  );
}
