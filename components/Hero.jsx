"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";

export default function Hero() {
  const { scrollY } = useScroll();

  // Parallax: background image drifts upward slowly
  const imageY = useTransform(scrollY, [0, 700], [0, 120]);
  const imageScale = useTransform(scrollY, [0, 700], [1, 1.08]);

  // Hero text moves upward and fades out on scroll
  const contentY = useTransform(scrollY, [0, 700], [0, -120]);
  const contentOpacity = useTransform(scrollY, [0, 550], [1, 0]);

  // Overlay darkens slightly as user scrolls
  const overlayOpacity = useTransform(scrollY, [0, 500], [0.22, 0.5]);

  return (
    <section className="hero">
      {/* Background image with parallax + zoom */}
      <motion.div
        className="hero-image-wrapper"
        style={{ y: imageY, scale: imageScale }}
        initial={{ scale: 1.15 }}
        animate={{ scale: 1 }}
        transition={{
          duration: 2.2,
          ease: [0.22, 1, 0.36, 1],
        }}
      >
        <Image
          className="hero-image"
          src="/images/hero-pool.jpg"
          alt="Poolside view at Hotellia boutique hotel"
          fill
          priority
          sizes="100vw"
        />
      </motion.div>

      {/* Overlay that darkens on scroll */}
      <motion.div
        className="hero-overlay"
        style={{ opacity: overlayOpacity }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.22 }}
        transition={{ duration: 1.2 }}
      />

      {/* Hero text content */}
      <motion.div
        className="hero-content"
        style={{
          y: contentY,
          opacity: contentOpacity,
        }}
        initial={{ scale: 0.95 }}
        animate={{ scale: 1 }}
        transition={{
          duration: 1.4,
          delay: 0.3,
          ease: [0.22, 1, 0.36, 1],
        }}
      >
        <motion.p
          className="hero-line"
          initial={{
            opacity: 0,
            y: 30,
            filter: "blur(8px)",
          }}
          animate={{
            opacity: 1,
            y: 0,
            filter: "blur(0px)",
          }}
          transition={{
            duration: 1,
            delay: 0.4,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          A boutique hotel designed for slow living{" "}
          <span>Life, Unhurried</span>
        </motion.p>

        <motion.h1
          initial={{
            opacity: 0,
            y: 100,
            letterSpacing: "0.15em",
            filter: "blur(4px)",
          }}
          animate={{
            opacity: 1,
            y: 0,
            letterSpacing: "-0.08em",
            filter: "blur(0px)",
          }}
          transition={{
            duration: 1.5,
            delay: 0.55,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          HOTELLIA
        </motion.h1>
      </motion.div>
    </section>
  );
}