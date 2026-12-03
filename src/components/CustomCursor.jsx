import React, { useState, useEffect } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import useDesktopMotion from '../hooks/useDesktopMotion';

const INTERACTIVE_SELECTOR =
  'a, button, [role="button"], .card-playful, [data-cursor-hover="true"]';

/**
 * Doodle-style dot and spring-smoothed trailing ring cursor (desktop only).
 * Leaves the native system cursor visible for full accessibility.
 */
export default function CustomCursor() {
  const canAnimate = useDesktopMotion();
  const [isVisible, setIsVisible] = useState(false);
  const [isHovering, setIsHovering] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const dotX = useSpring(mouseX, { stiffness: 550, damping: 32, mass: 0.4 });
  const dotY = useSpring(mouseY, { stiffness: 550, damping: 32, mass: 0.4 });
  const ringX = useSpring(mouseX, { stiffness: 220, damping: 24, mass: 0.7 });
  const ringY = useSpring(mouseY, { stiffness: 220, damping: 24, mass: 0.7 });

  useEffect(() => {
    if (!canAnimate) return undefined;

    const handleMouseMove = (event) => {
      mouseX.set(event.clientX);
      mouseY.set(event.clientY);
      setIsVisible(true);

      const target = event.target instanceof Element ? event.target : null;
      setIsHovering(Boolean(target?.closest(INTERACTIVE_SELECTOR)));
    };

    const handleMouseLeave = () => {
      setIsVisible(false);
      setIsHovering(false);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [canAnimate, mouseX, mouseY]);

  if (!canAnimate || !isVisible) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[80]" aria-hidden="true">
      {/* Trailing doodle ring */}
      <motion.div
        style={{
          x: ringX,
          y: ringY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          scale: isHovering ? 1.45 : 1,
          opacity: isHovering ? 0.9 : 0.65,
        }}
        transition={{ duration: 0.18, ease: 'easeOut' }}
        className="fixed top-0 left-0 w-8 h-8 rounded-full border-2 border-plum/70 bg-lavender/20"
      />

      {/* Inner doodle dot */}
      <motion.div
        style={{
          x: dotX,
          y: dotY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          scale: isHovering ? 0.85 : 1,
        }}
        transition={{ duration: 0.15, ease: 'easeOut' }}
        className="fixed top-0 left-0 w-2.5 h-2.5 rounded-full bg-pink-dark border border-plum"
      />
    </div>
  );
}
