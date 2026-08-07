import { useCallback } from 'react';
import { playTickSound, playWinSound } from '../utils/soundEffects';

export function useSound(enabled = true) {
  const triggerTick = useCallback(() => {
    playTickSound(enabled);
  }, [enabled]);

  const triggerWin = useCallback(() => {
    playWinSound(enabled);
  }, [enabled]);

  return { triggerTick, triggerWin };
}
