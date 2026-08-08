import React, { useRef, useEffect, useCallback } from 'react';
import { useWheel } from '../../contexts/WheelContext';
import { useTheme } from '../../contexts/ThemeContext';
import { useSettings } from '../../contexts/SettingsContext';
import { useLanguage } from '../../contexts/LanguageContext';
import { useSpinWheel } from '../../hooks/useSpinWheel';
import { drawWheel } from '../../utils/wheelUtils';
import './SpinWheel.css';

export default function SpinWheel({ isViewOnly = false }) {
  const canvasRef = useRef(null);
  const containerRef = useRef(null);
  const processedSpinIdRef = useRef(null);

  const { items, removeItem, addWinnerToHistory, setIsSpinning: setGlobalIsSpinning, broadcastMessage, spinEvent, winnerResult } = useWheel();
  const { theme } = useTheme();
  const { settings } = useSettings();
  const { t } = useLanguage();

  const handleSpinWinner = useCallback(
    (winner) => {
      setGlobalIsSpinning(false);
      broadcastMessage('SPIN_END', null);
      if (winner) {
        addWinnerToHistory(winner);
        if (settings.autoRemoveWinner) {
          setTimeout(() => {
            removeItem(winner.id);
          }, 800);
        }
      }
    },
    [addWinnerToHistory, removeItem, settings.autoRemoveWinner, setGlobalIsSpinning, broadcastMessage]
  );

  const { isSpinning, rotationDegree, spinDuration, spin, spinToTarget } = useSpinWheel(
    items,
    settings.soundEnabled,
    handleSpinWinner
  );

  // Idle motion on View Screen when not spinning and no winner modal active
  const isIdle = isViewOnly && !isSpinning && !winnerResult;

  // Synchronize spin animation on View Mode window when broadcast SPIN_START arrives
  // Guard: only process each unique spinEvent._id once
  useEffect(() => {
    if (
      isViewOnly &&
      spinEvent &&
      spinEvent._id &&
      spinEvent.targetRotation !== undefined &&
      processedSpinIdRef.current !== spinEvent._id
    ) {
      processedSpinIdRef.current = spinEvent._id;
      setGlobalIsSpinning(true);
      spinToTarget(spinEvent.startAngle, spinEvent.targetRotation, spinEvent.durationSeconds || 4);
    }
  }, [isViewOnly, spinEvent, spinToTarget, setGlobalIsSpinning]);

  const pointerStyle = theme.pointerStyle || 'arrow';
  const wheelSizePct = settings.wheelSize || 100;
  const canvasSize = Math.round(500 * (wheelSizePct / 100));
  const containerMaxWidth = Math.round(520 * (wheelSizePct / 100));
  const stageMaxSize = Math.round(480 * (wheelSizePct / 100));

  // Sync canvas redraw on items, theme, or wheel size changes
  useEffect(() => {
    const canvas = canvasRef.current;
    if (canvas) {
      drawWheel(canvas, items, theme);
    }
  }, [items, theme, canvasSize]);

  const handleSpinClick = () => {
    if (isSpinning || items.length === 0) return;
    const duration = settings.spinDuration || 4;
    setGlobalIsSpinning(true);
    const spinPayload = spin(duration);
    if (spinPayload) {
      broadcastMessage('SPIN_START', spinPayload);
    }
  };

  return (
    <div
      className="wheel-container"
      ref={containerRef}
      style={{ maxWidth: `${containerMaxWidth}px` }}
    >
      <div className="wheel-stage" style={{ maxWidth: `${stageMaxSize}px`, maxHeight: `${stageMaxSize}px` }}>
        {/* Top Pointer */}
        <div className={`wheel-pointer wheel-pointer-${pointerStyle}`} />

        {/* Rotated Canvas Wrapper */}
        <div
          className={`wheel-canvas-wrapper ${isIdle ? 'idle-spin-wheel' : ''}`}
          style={
            !isIdle
              ? {
                  transform: `rotate(${rotationDegree}deg)`,
                  transition: isSpinning
                    ? `transform ${spinDuration}s cubic-bezier(0.15, 0.9, 0.2, 1)`
                    : 'none',
                }
              : undefined
          }
        >
          <canvas
            ref={canvasRef}
            width={canvasSize}
            height={canvasSize}
            className="wheel-canvas"
          />
        </div>

        {/* Center Spin Button */}
        {!isViewOnly ? (
          <button
            className={`spin-center-button ${!isSpinning ? 'pulse-idle' : ''}`}
            onClick={handleSpinClick}
            disabled={isSpinning || items.length === 0}
            title={t('spin')}
            aria-label={isSpinning ? t('spinning') || 'Spinning...' : t('spin')}
          >
            {isSpinning ? '...' : t('spin')}
          </button>
        ) : null}
      </div>
    </div>
  );
}
