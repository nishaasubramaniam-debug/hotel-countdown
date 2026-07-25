"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export default function WelcomeLetter() {
  const sectionRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  // --- The signature "Second Part" unfolds like a paper ---
  // Starts folded up at -90deg, unfolds to 0deg as you scroll
  const foldRotateX = useTransform(scrollYProgress, [0.15, 0.5], [-90, 0]);
  const foldOpacity = useTransform(scrollYProgress, [0.15, 0.35], [0.6, 1]);

  return (
    <section className="welcome-letter" ref={sectionRef}>
      <div className="welcome-letter-inner">
        {/* First Part — the letter body (always visible, no transform) */}
        <div className="welcome-first-part">
          <img
            src="/images/hotellia-logo-black.png"
            alt="Hotellia"
            className="welcome-logo"
          />
          <div className="welcome-copy">
            <p className="welcome-greeting">Dear Guest,</p>
            <p>
              Welcome to Hotellia. We are honoured to have you with us. This
              hotel was built around a single idea — that a great stay is felt in
              the details. From the thread count of your sheets to the view from
              your window, everything here has been chosen with one purpose: your
              complete comfort.
            </p>
            <p>
              Our team is available around the clock to assist with anything you
              may need — whether that is a dinner reservation, local
              recommendations, extra pillows, or simply a question. We are here,
              and we are glad you are here too.
            </p>
            <p>
              We hope your time with us feels like a genuine pause from the
              ordinary. Rest well, explore freely, and make yourself entirely at
              home.
            </p>
          </div>
        </div>

        {/* Paper fold divider */}
        <div className="welcome-paper-fold" />

        {/* Second Part — unfolds like a paper flap revealing the signature */}
        <motion.div
          className="welcome-second-part"
          style={{
            rotateX: foldRotateX,
            opacity: foldOpacity,
            transformOrigin: "50% 0%",
            perspective: 1200,
            willChange: "transform",
          }}
        >
          <div className="welcome-signature">
            <img
              src="/images/marco-signature.png"
              alt="Marco Delacroix signature"
            />
            <p>Marco Delacroix, General Manager</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}