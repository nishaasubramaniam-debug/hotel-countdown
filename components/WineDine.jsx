"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

const revealTransition = {
  duration: 1.2,
  ease: [0.22, 1, 0.36, 1],
};

const venues = [
  {
    title: "Bar Menu",
    subtitle: "Ember",
    image: "/images/ember-bar.jpg",
    href: "/bar-menu",
  },
  {
    title: "Restaurant Menu",
    subtitle: "Grove & Grain",
    image: "/images/grove-grain.jpg",
    href: "/restaurant-menu",
  },
];

export default function WineDine() {
  return (
    <section className="wine-dine-section">
      <motion.div
        className="section-heading"
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={revealTransition}
      >
        <h2>Wine &amp; Dine</h2>
        <p>
          Whether you're settling into Ember for an evening cocktail or sitting
          down to a full dinner at Grove &amp; Grain, every visit is an occasion
          worth savouring.
        </p>
      </motion.div>
      <div className="dine-grid">
        {venues.map((venue, index) => (
          <motion.div
            key={venue.title}
            initial={{ opacity: 0, y: 80 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              ...revealTransition,
              delay: index * 0.15,
            }}
          >
            <Link href={venue.href} className="dine-card" style={{ display: 'block' }}>
              <Image
                src={venue.image}
                alt={venue.subtitle}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
              />
              <div className="dine-overlay" />
              <div className="dine-card-content">
                <h3>{venue.title}</h3>
                <p>{venue.subtitle}</p>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  );
}