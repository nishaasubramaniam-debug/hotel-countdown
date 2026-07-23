"use client";

import { motion } from "framer-motion";

const revealTransition = {
  duration: 1.2,
  ease: [0.22, 1, 0.36, 1],
};

const staggerContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.1,
    },
  },
};

const fadeSlideUp = {
  hidden: { opacity: 0, y: 50 },
  visible: {
    opacity: 1,
    y: 0,
    transition: revealTransition,
  },
};

const fadeSlideRight = {
  hidden: { opacity: 0, x: 60 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 1,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

export default function WelcomeLetter() {
  return (
    <motion.section
      className="welcome-letter"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      variants={staggerContainer}
    >
      <div className="welcome-letter-inner">
        <motion.img
          src="/images/hotellia-logo-black.png"
          alt="Hotellia"
          className="welcome-logo"
          variants={{
            hidden: { opacity: 0, scale: 0.8 },
            visible: {
              opacity: 1,
              scale: 1,
              transition: {
                duration: 0.8,
                ease: [0.22, 1, 0.36, 1],
              },
            },
          }}
        />
        <motion.div className="welcome-copy" variants={staggerContainer}>
          <motion.p className="welcome-greeting" variants={fadeSlideUp}>
            Dear Guest,
          </motion.p>
          <motion.p variants={fadeSlideUp}>
            Welcome to Hotellia. We are honoured to have you with us. This
            hotel was built around a single idea — that a great stay is felt in
            the details. From the thread count of your sheets to the view from
            your window, everything here has been chosen with one purpose: your
            complete comfort.
          </motion.p>
          <motion.p variants={fadeSlideUp}>
            Our team is available around the clock to assist with anything you
            may need — whether that is a dinner reservation, local
            recommendations, extra pillows, or simply a question. We are here,
            and we are glad you are here too.
          </motion.p>
          <motion.p variants={fadeSlideUp}>
            We hope your time with us feels like a genuine pause from the
            ordinary. Rest well, explore freely, and make yourself entirely at
            home.
          </motion.p>
        </motion.div>
        <motion.div className="welcome-signature" variants={fadeSlideRight}>
          <img
            src="/images/marco-signature.png"
            alt="Marco Delacroix signature"
          />
          <p>Marco Delacroix, General Manager</p>
        </motion.div>
      </div>
    </motion.section>
  );
}