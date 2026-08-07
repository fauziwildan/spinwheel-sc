import { useState, useRef, useCallback, useEffect } from 'react';
import { getWinningIndex, getTargetRotationForWinner } from '../utils/wheelUtils';
import { playTickSound, playWinSound } from '../utils/soundEffects';

/**
 * Custom hook to handle wheel rotation with GPU-accelerated CSS transitions & tick sounds.
 * Uses refs for internal rotation tracking to keep spinToTarget identity stable.
 */
export function useSpinWheel(items, soundEnabled = true, onSpinComplete) {
  const [displayRotation, setDisplayRotation] = useState(0);
  const [isSpinning, setIsSpinning] = useState(false);
  const [spinDuration, setSpinDuration] = useState(4);
  const [currentResult, setCurrentResult] = useState(null);

  // Internal refs — these do NOT cause re-renders or dependency invalidation
  const rotationRef = useRef(0);
  const prevSegmentRef = useRef(-1);
  const animFrameRef = useRef(null);
  const timeoutRef = useRef(null);
  const spinActiveRef = useRef(false);
  const itemsRef = useRef(items);
  const soundRef = useRef(soundEnabled);
  const onCompleteRef = useRef(onSpinComplete);

  // Keep refs in sync with latest props
  useEffect(() => { itemsRef.current = items; }, [items]);
  useEffect(() => { soundRef.current = soundEnabled; }, [soundEnabled]);
  useEffect(() => { onCompleteRef.current = onSpinComplete; }, [onSpinComplete]);

  // Stable spinToTarget — zero dependency on changing state
  const spinToTarget = useCallback((startAngle, targetRotation, durationSeconds = 4) => {
    const currentItems = itemsRef.current;
    if (!currentItems || currentItems.length === 0) return;

    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);

    setSpinDuration(durationSeconds);
    setCurrentResult(null);
    prevSegmentRef.current = -1;

    const baseStartAngle = startAngle !== undefined ? startAngle : rotationRef.current;

    // Step 1: Set isSpinning = true immediately so idle animation is removed and baseStartAngle is set in DOM
    spinActiveRef.current = true;
    setIsSpinning(true);
    setDisplayRotation(baseStartAngle);
    rotationRef.current = baseStartAngle;

    // Step 2: Double rAF ensures browser paints the startAngle in DOM before starting transition to targetRotation
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        setDisplayRotation(targetRotation);
        rotationRef.current = targetRotation;

        const startTime = performance.now();
        const durationMs = durationSeconds * 1000;
        const numItems = currentItems.length;
        const totalChange = targetRotation - baseStartAngle;
        const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);

        // Tick sound loop — reads soundRef
        const checkAudioTick = () => {
          const elapsed = performance.now() - startTime;
          const progress = Math.min(elapsed / durationMs, 1);
          const currentAngle = baseStartAngle + totalChange * easeOutCubic(progress);

          const currentSegment = getWinningIndex(currentAngle, numItems);
          if (currentSegment !== prevSegmentRef.current && currentSegment >= 0) {
            prevSegmentRef.current = currentSegment;
            playTickSound(soundRef.current);
          }

          if (progress < 1) {
            animFrameRef.current = requestAnimationFrame(checkAudioTick);
          }
        };

        animFrameRef.current = requestAnimationFrame(checkAudioTick);

        // Completion callback after CSS transition duration
        timeoutRef.current = setTimeout(() => {
          spinActiveRef.current = false;
          setIsSpinning(false);

          const latestItems = itemsRef.current;
          const winningIndex = getWinningIndex(targetRotation, latestItems.length);
          const winner = latestItems[winningIndex];
          setCurrentResult(winner);
          playWinSound(soundRef.current);

          if (onCompleteRef.current && typeof onCompleteRef.current === 'function') {
            onCompleteRef.current(winner);
          }
        }, durationMs + 100);
      });
    });
  }, []);

  const spin = useCallback(
    (durationSeconds = 4) => {
      const currentItems = itemsRef.current;
      if (spinActiveRef.current || !currentItems || currentItems.length === 0) return null;

      const startAngle = rotationRef.current;

      // Filter eligible items (canWin !== false)
      const eligibleItems = currentItems
        .map((item, index) => ({ item, index }))
        .filter(({ item }) => item.canWin !== false);

      // Fallback to all items if no item is marked eligible
      const pool = eligibleItems.length > 0 ? eligibleItems : currentItems.map((item, index) => ({ item, index }));

      const selected = pool[Math.floor(Math.random() * pool.length)];
      const targetRotation = getTargetRotationForWinner(startAngle, selected.index, currentItems.length);

      spinToTarget(startAngle, targetRotation, durationSeconds);

      return { startAngle, targetRotation, durationSeconds };
    },
    [spinToTarget]
  );

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  return {
    isSpinning,
    rotationDegree: displayRotation,
    spinDuration,
    currentResult,
    setCurrentResult,
    spin,
    spinToTarget,
  };
}
