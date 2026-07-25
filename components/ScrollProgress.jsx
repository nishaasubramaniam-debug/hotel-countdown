'use client';

import { motion, useScroll, useSpring } from 'framer-motion';

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <>
      {/* Main progress track */}

      <motion.div
        className="scroll-progress-bar"
        style={{
          scaleX,
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          height: '4px',
          background:
            'linear-gradient(90deg, #163c2d 0%, #1e6e4a 35%, #2ecc71 50%, #1e6e4a 65%, #163c2d 100%)',
          backgroundSize: '200% 100%',
          animation: 'shimmerSweep 2.5s ease-in-out infinite',
          transformOrigin: '0%',
          zIndex: 9999,
          filter: 'drop-shadow(0 0 6px rgba(46, 204, 113, 0.6))',
        }}
      />

      {/* Soft glow layer beneath the bar */}
      <motion.div
        style={{
          scaleX,
          position: 'fixed',
          top: '2px',
          left: 0,
          right: 0,
          height: '6px',
          background:
            'linear-gradient(90deg, transparent, rgba(46, 204, 113, 0.35), transparent)',
          transformOrigin: '0%',
          zIndex: 9998,
          filter: 'blur(4px)',
          pointerEvents: 'none',
        }}
      />
    </>
  );
}
