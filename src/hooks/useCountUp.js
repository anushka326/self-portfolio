import { useState, useEffect } from 'react';

/**
 * Animates a numeric count-up from 0 to `target` over `duration` ms when `shouldStart` is true.
 * Uses requestAnimationFrame with cubic ease-out and respects prefers-reduced-motion.
 */
export default function useCountUp(
  target,
  shouldStart,
  { duration = 1500, decimals = 0 } = {}
) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!shouldStart) return undefined;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let frameId;
    const startTime = performance.now();
    const effectiveDuration = prefersReducedMotion ? 0 : duration;

    const tick = (now) => {
      const elapsed = now - startTime;
      const progress = effectiveDuration === 0 ? 1 : Math.min(elapsed / effectiveDuration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = target * eased;

      setValue(Number(current.toFixed(decimals)));

      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [target, shouldStart, duration, decimals]);

  return decimals > 0 ? value.toFixed(decimals) : Math.round(value);
}
