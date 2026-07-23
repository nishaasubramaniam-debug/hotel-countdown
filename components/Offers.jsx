"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

const offers = [
  {
    title: "Weekend Retreat — Complimentary Spa",
    description:
      "Arrive Friday, leave refreshed on Sunday. Every weekend stay includes access to our spa and wellness facilities.",
    image: "/images/weekend-retreat.jpg",
    href: "/offers/weekend-retreat",
  },
  {
    title: "Summer Escape — 30% Off",
    description:
      "Book direct and save on stays of 3 nights or more. Includes daily breakfast and late checkout.",
    image: "/images/summer-escape.jpg",
    href: "/offers/summer-escape",
  },
];

const revealTransition = {
  duration: 1.2,
  ease: [0.22, 1, 0.36, 1],
};

export default function Offers() {
  return (
    <section className="offers-section">
      <motion.div
        className="section-heading"
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={revealTransition}
      >
        <h2>Offers</h2>
        <p>Exceptional stays, made even more rewarding. Our latest offers are waiting.</p>
      </motion.div>
      <div className="offers-list">
        {offers.map((offer, index) => (
          <motion.article
            className="offer-card"
            key={offer.title}
            initial={{ opacity: 0, y: 80 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              ...revealTransition,
              delay: index * 0.15,
            }}
            whileHover={{
              y: -4,
              boxShadow: "0 16px 40px rgba(0,0,0,0.08)",
            }}
          >
            <motion.div className="offer-copy">
              <h3>{offer.title}</h3>
              <p>{offer.description}</p>
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.97 }}
                style={{ display: "inline-block" }}
              >
                <Link href={offer.href} className="offer-button">
                  Read More
                </Link>
              </motion.div>
            </motion.div>
            <div style={{ overflow: "hidden" }}>
              <motion.div
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              >
                <Image
                  src={offer.image}
                  alt={offer.title}
                  width={680}
                  height={420}
                />
              </motion.div>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}