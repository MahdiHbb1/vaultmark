'use client';

import { useEffect, useState } from 'react';

export type LoadingPhase = 'idle' | 'starting' | 'finishing';

/**
 * Returns a two-stage loading phase so the button border beam smoothly
 * accelerates after 900ms without flashing or blinking.
 */
export function useLoadingPhase(isLoading: boolean): LoadingPhase {
  const [phase, setPhase] = useState<LoadingPhase>('idle');

  useEffect(() => {
    if (!isLoading) {
      setPhase('idle');
      return;
    }
    setPhase('starting');
    const timer = window.setTimeout(() => {
      setPhase('finishing');
    }, 900);
    return () => window.clearTimeout(timer);
  }, [isLoading]);

  return phase;
}
