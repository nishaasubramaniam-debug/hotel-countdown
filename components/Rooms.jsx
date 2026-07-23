"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

const rooms = [
  {
    title: "Double Deluxe",
    description:
      "Warm light, garden stillness, and a queen bed dressed for long mornings. Your private patio awaits just beyond the door.",
    image: "/images/double-deluxe.jpg",
    href: "/rooms/double-deluxe",
  },
  {
    title: "Junior Suite",
    description:
      "Generous space, a king bed, and a sitting area made for unhurried evenings. Comfort elevated to something quietly luxurious.",
    image: "/images/junior-suite.jpg",
    href: "/rooms/junior-suite",
  },
  {
    title: "Family Suite",
    description:
      "Two king bedrooms, a shared living space, and room to breathe. Everything a family needs, nothing they don't.",
    image: "/images/family-suite.jpg",
    href: "/rooms/family-suite",
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 80 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 1.2,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

export default function Rooms() {
  return (
    <section className="rooms-section">
      <motion.div
        className="section-heading"
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{
          duration: 1.2,
          ease: [0.22, 1, 0.36, 1],
        }}
      >
        <h2>Rooms</h2>
        <p>
          Each room is a sanctuary — designed with care, finished with
          character, and made to feel like yours from the moment you arrive.
        </p>
      </motion.div>

      <motion.div
        className="rooms-grid"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
        variants={containerVariants}
      >
        {rooms.map((room) => (
          <motion.article
            className="room-card"
            key={room.title}
            variants={cardVariants}
            whileHover={{
              y: -8,
              boxShadow: "0 20px 40px rgba(0,0,0,0.12)",
            }}
            transition={{ duration: 0.3, ease: "easeOut" }}
          >
            <div style={{ overflow: "hidden" }}>
              <motion.div
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              >
                <Image
                  src={room.image}
                  alt={room.title}
                  width={900}
                  height={620}
                />
              </motion.div>
            </div>

            <div className="room-card-content">
              <h3>{room.title}</h3>
              <p>{room.description}</p>
              <Link href={room.href}>Explore Room</Link>
            </div>
          </motion.article>
        ))}
      </motion.div>
    </section>
  );
}