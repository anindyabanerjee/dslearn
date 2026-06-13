import { useState, useRef, useCallback, useEffect } from 'react';

export default function useVisualization(computeStepsFn, initialData, intervalMs = 600) {
  const [data, setData] = useState(initialData);
  const [steps, setSteps] = useState(() => computeStepsFn(initialData));
  const [stepIndex, setStepIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const timerRef = useRef(null);

  const isComplete = stepIndex >= steps.length;
  const currentStep = steps[stepIndex] || null;

  const stopPlay = useCallback(() => {
    setPlaying(false);
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  const step = useCallback(() => {
    stopPlay();
    setStepIndex(prev => Math.min(prev + 1, steps.length));
  }, [stopPlay, steps.length]);

  const reset = useCallback((newData) => {
    stopPlay();
    const d = newData || data;
    if (newData) setData(d);
    setSteps(computeStepsFn(d));
    setStepIndex(0);
  }, [stopPlay, data, computeStepsFn]);

  const togglePlay = useCallback(() => {
    if (playing) {
      stopPlay();
      return;
    }
    if (stepIndex >= steps.length) {
      reset();
      // Small delay to let reset take effect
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
      }, intervalMs);
    }
    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
    };
  }, [playing, steps.length, intervalMs]);

  return { data, steps, stepIndex, currentStep, playing, isComplete, step, reset, togglePlay, stopPlay };
}
