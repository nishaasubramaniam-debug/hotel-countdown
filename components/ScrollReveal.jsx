"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export default function ScrollSection({
  children,
  offset = 120,
  direction = "up",
}) {
  const ref = useRef(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  // Vertical parallax
  const y = useTransform(scrollYProgress, [0, 1], [offset, -offset]);

  // Horizontal offset for left/right directions
  const xOffset =
    direction === "left" ? -offset : direction === "right" ? offset : 0;
  const x = useTransform(
    scrollYProgress,
    [0, 0.3, 0.7, 1],
    [xOffset, 0, 0, -xOffset]
  );

  // Fades in and out smoothly
  const opacity = useTransform(
    scrollYProgress,
    [0, 0.15, 0.85, 1],
    [0, 1, 1, 0]
  );

  // Scale effects — both always called (hooks can't be conditional)
  const scaleActive = useTransform(
    scrollYProgress,
    [0, 0.2, 0.8, 1],
    [0.9, 1, 1, 0.95]
  );
  const scaleNone = useTransform(scrollYProgress, [0, 1], [1, 1]);

  const isHorizontal = direction === "left" || direction === "right";

  return (
    <motion.div
      ref={ref}
      style={{
        y: isHorizontal ? undefined : y,
        x: isHorizontal ? x : undefined,
        opacity,
        scale: direction === "scale" ? scaleActive : scaleNone,
      }}
    >
      {children}
    </motion.div>
  );
}