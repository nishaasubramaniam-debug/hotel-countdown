"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const experiences = [
  {
    title: "Unwind",
    description:
      "Sink into pure relaxation with access to our spa, pool, and wellness amenities designed to melt the day away.",
    image: "/images/experience-unwind.jpg",
  },
  {
    title: "Feast",
    description:
      "Savor thoughtfully crafted dishes and seasonal menus that bring local flavors to your table, morning to night.",
    image: "/images/experience-feast.jpg",
  },
  {
    title: "Explore",
    description:
      "Discover the best of the area with curated local tips, guided tours, and everything you need to venture out with confidence.",
    image: "/images/experience-explore.jpg",
  },
  {
    title: "Rest",
    description:
      "Experience the art of a perfect night's sleep with premium bedding, a serene atmosphere, and every comfort taken care of.",
    image: "/images/experience-rest.jpg",
  },
];

const rowVariants = {
  hidden: {
    opacity: 0,
    y: 80,
    scale: 0.96,
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.9,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const headingVariants = {
  hidden: { opacity: 0, y: 60 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 1.2,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const childVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const imageVariants = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 1,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

export default function Experiences() {
  return (
    <section className="experiences-section">
      {/* Section heading — also re-animates on scroll */}
      <div className="total-escape-reveal">
        <motion.div
          className="section-heading"
          variants={headingVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.3 }}
        >
          <h2>Total Escape</h2>
          <p>
            From intimate candlelit dinners to sun-drenched terrace breakfasts,
            every experience is crafted for every occasion.
          </p>
        </motion.div>
      </div>

      {/* Experience rows — animate in on scroll down, reverse out on scroll up */}
      <div className="experiences-list">
        {experiences.map((experience, index) => (
          <motion.article
            className="experience-row"
            key={experience.title}
            variants={rowVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 0.25, margin: "-50px" }}
          >
            <motion.h3 variants={childVariants}>
              {experience.title}
            </motion.h3>

            <motion.div
              className="experience-image-wrapper"
              variants={imageVariants}
            >
              <Image
                src={experience.image}
                alt={experience.title}
                width={560}
                height={400}
              />
            </motion.div>

            <motion.p variants={childVariants}>
              {experience.description}
            </motion.p>
          </motion.article>
        ))}
      </div>
    </section>
  );
}