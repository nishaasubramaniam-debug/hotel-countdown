"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

type TimeLeft = {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
};

type OfferCountdownProps = {
  deadline?: string;
};

function getTimeLeft(deadline: string): TimeLeft | null {
  const difference = new Date(deadline).getTime() - Date.now();
  if (difference <= 0) {
    return null;
  }
  return {
    days: Math.floor(difference / (1000 * 60 * 60 * 24)),
    hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((difference / (1000 * 60)) % 60),
    seconds: Math.floor((difference / 1000) % 60),
  };
}

function FlipDigit({ value, label }: { value: number; label: string }) {
  const display = String(value).padStart(2, "0");

  return (
    <div className="countdown-unit">
      <div style={{ position: "relative", overflow: "hidden", height: "1.6em" }}>
        <AnimatePresence mode="popLayout">
          <motion.strong
            key={display}
            initial={{ y: 20, opacity: 0, filter: "blur(4px)" }}
            animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
            exit={{ y: -20, opacity: 0, filter: "blur(4px)" }}
            transition={{
              type: "spring",
              stiffness: 200,
              damping: 20,
            }}
            style={{ display: "block" }}
          >
            {display}
          </motion.strong>
        </AnimatePresence>
      </div>
      <span>{label}</span>
    </div>
  );
}

export default function OfferCountdown({
  deadline = "2026-08-31T23:59:59",
}: OfferCountdownProps) {
  const [timeLeft, setTimeLeft] = useState<TimeLeft | null>(null);
  const [hasLoaded, setHasLoaded] = useState(false);

  useEffect(() => {
    function updateCountdown() {
      setTimeLeft(getTimeLeft(deadline));
      setHasLoaded(true);
    }
    updateCountdown();
    const timer = setInterval(updateCountdown, 1000);
    return () => clearInterval(timer);
  }, [deadline]);

  if (hasLoaded && !timeLeft) {
    return (
      <motion.section
        className="offer-countdown"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <p className="countdown-eyebrow">Summer Escape</p>
        <p className="countdown-ended">This seasonal offer has ended.</p>
      </motion.section>
    );
  }

  const units: [string, number][] = [
    ["Days", timeLeft?.days ?? 0],
    ["Hours", timeLeft?.hours ?? 0],
    ["Minutes", timeLeft?.minutes ?? 0],
    ["Seconds", timeLeft?.seconds ?? 0],
  ];

  return (
    <motion.section
      className="offer-countdown"
      aria-label="Summer Escape countdown"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{
        duration: 0.8,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      <motion.p
        className="countdown-eyebrow"
        initial={{ opacity: 0, letterSpacing: "0.3em" }}
        whileInView={{ opacity: 1, letterSpacing: "0.12em" }}
        viewport={{ once: true }}
        transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
      >
        Summer Escape Ends In
      </motion.p>
      <div className="countdown-units">
        {units.map(([label, value]) => (
          <FlipDigit key={label} value={value} label={label} />
        ))}
      </div>
    </motion.section>
  );
}