import { useState, useEffect } from 'react';
import { useReducedMotion } from 'framer-motion';

/**
 * Returns true only on non-touch desktop viewports when prefers-reduced-motion is off.
 */
export default function useDesktopMotion() {
  const shouldReduceMotion = useReducedMotion();
  const [isTouchDevice, setIsTouchDevice] = useState(() =>
    typeof window !== 'undefined' &&
    window.matchMedia('(hover: none), (pointer: coarse)').matches
  );

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    const mq = window.matchMedia('(hover: none), (pointer: coarse)');
    const handleChange = (event) => setIsTouchDevice(event.matches);
    mq.addEventListener('change', handleChange);
    return () => mq.removeEventListener('change', handleChange);
  }, []);

  return !shouldReduceMotion && !isTouchDevice;
}
