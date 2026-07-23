"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const reviews = [
  {
    quote:
      "From the moment we arrived, every detail was perfectly taken care of. The rooms are stunning, the service impeccable, and the views absolutely breathtaking. We will absolutely be returning.",
    author: "Sarah M.",
    source: "TripAdvisor",
  },
  {
    quote:
      "A beautifully calm place to stay. The team made every part of our visit feel personal, from breakfast on the terrace to the thoughtful room details.",
    author: "Elena R.",
    source: "Google Reviews",
  },
  {
    quote:
      "Hotellia is the definition of slow living. The pool, the food, and the warm welcome made our long weekend unforgettable.",
    author: "Maya K.",
    source: "Booking.com",
  },
];

export default function Reviews() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeReview = reviews[activeIndex];

  return (
    <section className="reviews-section">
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
        <h2>Visitor Reviews</h2>
        <p>
          Don't just take our word for it — hear from the guests who've
          personally experienced every moment for themselves.
        </p>
      </motion.div>

      <motion.div
        className="review-panel"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{
          duration: 1,
          ease: [0.22, 1, 0.36, 1],
          delay: 0.2,
        }}
      >
        <AnimatePresence mode="wait">
          <motion.blockquote
            key={activeIndex}
            initial={{ opacity: 0, y: 30, filter: "blur(4px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: -30, filter: "blur(4px)" }}
            transition={{
              duration: 0.5,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            {"\u201C"}{activeReview.quote}{"\u201D"}
          </motion.blockquote>
        </AnimatePresence>

        <AnimatePresence mode="wait">
          <motion.p
            className="review-author"
            key={`author-${activeIndex}`}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.4, delay: 0.1 }}
          >
            {activeReview.author}
            <span>|</span>
            {activeReview.source}
          </motion.p>
        </AnimatePresence>

        <div className="review-dots" aria-label="Choose a review">
          {reviews.map((review, index) => (
            <motion.button
              key={review.author}
              type="button"
              aria-label={`Show review from ${review.author}`}
              aria-current={index === activeIndex}
              className={index === activeIndex ? "active" : ""}
              onClick={() => setActiveIndex(index)}
              whileHover={{ scale: 1.3 }}
              whileTap={{ scale: 0.9 }}
              transition={{ type: "spring", stiffness: 300, damping: 15 }}
            />
          ))}
        </div>
      </motion.div>
    </section>
  );
}