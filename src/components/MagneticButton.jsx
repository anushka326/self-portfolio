import React from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import useDesktopMotion from '../hooks/useDesktopMotion';

/**
 * Reusable magnetic wrapper that gently leans interactive buttons/links (up to 8px)
 * toward a nearby cursor on desktop and springs back on leave.
 */
export default function MagneticButton({
  children,
  className = '',
  maxOffset = 8,
  disabled = false,
}) {
  const canAnimate = useDesktopMotion() && !disabled;

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 260, damping: 20, mass: 0.5 });
  const springY = useSpring(y, { stiffness: 260, damping: 20, mass: 0.5 });

  const handlePointerMove = (event) => {
    if (!canAnimate || event.pointerType === 'touch') return;
    const rect = event.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;

    const dx =
      ((event.clientX - (rect.left + rect.width / 2)) / (rect.width / 2)) *
      maxOffset;
    const dy =
      ((event.clientY - (rect.top + rect.height / 2)) / (rect.height / 2)) *
      maxOffset;

    x.set(Math.max(-maxOffset, Math.min(maxOffset, dx)));
    y.set(Math.max(-maxOffset, Math.min(maxOffset, dy)));
  };

  const handlePointerLeave = () => {
    x.set(0);
    y.set(0);
  };

  if (!canAnimate) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={`p-2 -m-2 ${className}`}
    >
      <motion.div style={{ x: springX, y: springY }} className="w-full h-full">
        {children}
      </motion.div>
    </div>
  );
}
