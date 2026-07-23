"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const questions = [
  {
    question: "What time is check-in and check-out?",
    answer:
      "Check-in begins at 3:00 PM and check-out is at 11:00 AM. Early check-in or late check-out can be arranged when availability allows.",
  },
  {
    question: "Do you offer airport transfers?",
    answer:
      "Yes. Private airport transfers can be arranged before your arrival. Contact us with your flight information after reserving your stay.",
  },
  {
    question: "Is breakfast included in the stay?",
    answer:
      "Breakfast is included with selected rates and seasonal offers. Your reservation details will clearly confirm whether breakfast is included.",
  },
  {
    question: "Is the hotel suitable for families or children?",
    answer:
      "Yes. Our Family Suite is designed for a comfortable stay with children, with generous sleeping and living space for everyone.",
  },
  {
    question: "Do you offer concierge or local experience services?",
    answer:
      "Our team can help arrange thoughtful local experiences, restaurant reservations, transport, wellness treatments, and guided excursions.",
  },
  {
    question: "What is your cancellation policy?",
    answer:
      "Cancellation terms depend on your selected rate. You can find the applicable policy in your booking confirmation before completing payment.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);

  function toggleQuestion(index) {
    setOpenIndex(openIndex === index ? null : index);
  }

  return (
    <section className="faq-section">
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
        <h2>Got Questions?</h2>
        <p>Everything you need to know, plan, and prepare before you arrive.</p>
      </motion.div>

      <div className="faq-list">
        {questions.map((item, index) => {
          const isOpen = index === openIndex;
          return (
            <motion.article
              className="faq-item"
              key={item.question}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{
                duration: 0.8,
                ease: [0.22, 1, 0.36, 1],
                delay: index * 0.06,
              }}
            >
              <button
                type="button"
                onClick={() => toggleQuestion(index)}
                aria-expanded={isOpen}
                className="faq-question"
              >
                <span>{item.question}</span>
                <motion.span
                  className="faq-symbol"
                  animate={{ rotate: isOpen ? 45 : 0 }}
                  transition={{
                    type: "spring",
                    stiffness: 200,
                    damping: 15,
                  }}
                >
                  +
                </motion.span>
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{
                      height: {
                        type: "spring",
                        stiffness: 150,
                        damping: 20,
                      },
                      opacity: { duration: 0.25 },
                    }}
                    style={{ overflow: "hidden" }}
                  >
                    <p className="faq-answer">{item.answer}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}