"use client";

import { useRef, useEffect, useState } from "react";
import { motion, useAnimationControls } from "framer-motion";

const tickerItems = [
  { title: "Spring Sale", subtitle: "Up to 40% off" },
  { title: "Summer Escape", subtitle: "Up to 30% off" },
];

export default function PromoTicker() {
  const items = [...tickerItems, ...tickerItems, ...tickerItems, ...tickerItems];
  const [hovered, setHovered] = useState(false);

  return (
    <section
      className="promo-ticker"
      aria-label="Current hotel offers"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div
        className="promo-track"
        style={{
          animationPlayState: hovered ? "paused" : "running",
        }}
      >
        {items.map((item, index) => (
          <motion.div
            className="promo-item"
            key={`${item.title}-${index}`}
            whileHover={{ scale: 1.05 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
          >
            <div className="promo-copy">
              <strong>{item.title}</strong>
              <span>{item.subtitle}</span>
            </div>
            <img
              src="/images/hotellia-logo-black.png"
              alt="Hotellia"
              className="promo-logo"
            />
          </motion.div>
        ))}
      </div>
    </section>
  );
}