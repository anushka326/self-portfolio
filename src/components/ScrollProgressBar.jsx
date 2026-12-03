import React from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';

/**
 * Fixed 4px reading/scroll progress indicator along the top edge of the viewport.
 */
export default function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 h-1 bg-pink-dark origin-left z-[60] pointer-events-none"
      aria-hidden="true"
    />
  );
}
