import React from 'react';
import {
  motion,
  useMotionValue,
  useTransform,
  useSpring,
} from 'framer-motion';
import useDesktopMotion from '../hooks/useDesktopMotion';

/**
 * Reusable 3D tilt wrapper using Framer Motion motion values & springs.
 * Applies -8deg to 8deg rotateX/rotateY with 800px perspective and a subtle
 * cursor-following light highlight, disabled on touch devices & reduced motion.
 */
export default function TiltCard({ children, className = '' }) {
  const isDisabled = !useDesktopMotion();

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const spotX = useMotionValue(50);
  const spotY = useMotionValue(50);
  const spotOpacity = useMotionValue(0);

  const rawRotateX = useTransform(y, [-0.5, 0.5], [8, -8]);
  const rawRotateY = useTransform(x, [-0.5, 0.5], [-8, 8]);

  const rotateX = useSpring(rawRotateX, { stiffness: 220, damping: 24 });
  const rotateY = useSpring(rawRotateY, { stiffness: 220, damping: 24 });
  const smoothSpotOpacity = useSpring(spotOpacity, { stiffness: 220, damping: 26 });

  const spotlightBackground = useTransform(
    [spotX, spotY],
    ([mx, my]) =>
      `radial-gradient(260px circle at ${mx}% ${my}%, rgba(255, 228, 155, 0.28), rgba(247, 184, 204, 0.16) 45%, transparent 75%)`
  );

  const handlePointerMove = (e) => {
    if (isDisabled || e.pointerType === 'touch') return;
    const rect = e.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;

    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;

    x.set(px - 0.5);
    y.set(py - 0.5);
    spotX.set(px * 100);
    spotY.set(py * 100);
    spotOpacity.set(1);
  };

  const handlePointerLeave = () => {
    x.set(0);
    y.set(0);
    spotOpacity.set(0);
  };

  return (
    <div style={{ perspective: 800 }} className="h-full" data-cursor-hover="true">
      <motion.div
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        style={
          isDisabled
            ? undefined
            : {
                rotateX,
                rotateY,
                transformStyle: 'preserve-3d',
              }
        }
        className={`relative overflow-hidden ${className}`}
      >
        {!isDisabled && (
          <motion.div
            aria-hidden="true"
            style={{
              background: spotlightBackground,
              opacity: smoothSpotOpacity,
            }}
            className="pointer-events-none absolute inset-0 z-0 rounded-3xl"
          />
        )}
        <div className="relative z-10 flex flex-col h-full">{children}</div>
      </motion.div>
    </div>
  );
}
