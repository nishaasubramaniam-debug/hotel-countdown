"use client";

import Link from "next/link";
import { motion } from "framer-motion";

function PhoneIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M7.2 3.8 5 5.2c-1 1-.1 4.3 2.4 7.1 2.5 2.8 5.5 4.2 6.7 3.4l2.1-1.7-2.4-2.8-1.8 1c-.8.4-2.6-1-3.6-2.2-1.1-1.2-2-3.1-1.3-3.8l1.6-1.3Z" />
    </svg>
  );
}

function EmailIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="8" />
      <path d="M16 16v-6a4 4 0 1 0-4 4c1.6 0 2.7-1 3.2-2.2" />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="8" />
      <path d="M13.6 8.5h1.8V6.1c-.3 0-.8-.1-1.8-.1-1.8 0-3 1.1-3 3.1v1.7H8.5v2.7h2.1V20h3v-6.5h2.1l.3-2.7h-2.4V9.4c0-.6.2-.9 1-.9Z" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="4.5" y="4.5" width="15" height="15" rx="4" />
      <circle cx="12" cy="12" r="3.3" />
      <circle cx="16.8" cy="7.4" r="0.8" fill="currentColor" stroke="none" />
    </svg>
  );
}

const revealTransition = {
  duration: 1.2,
  ease: [0.22, 1, 0.36, 1],
};

const staggerContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.1,
    },
  },
};

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: revealTransition,
  },
};

export default function Footer() {
  return (
    <footer className="hotellia-footer">
      <motion.div
        className="hotellia-footer-content"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={staggerContainer}
      >
        <motion.p className="hotellia-footer-statement" variants={fadeUp}>
          Thoughtfully crafted spaces where every detail invites you to slow
          down and stay a little longer.
        </motion.p>

        <motion.div className="hotellia-footer-details" variants={fadeUp}>
          <motion.div className="hotellia-footer-links" variants={staggerContainer}>
            <motion.div variants={staggerContainer}>
              {["Home", "Rooms", "Wine & Dine", "Gallery", "Reserve"].map((label) => (
                <motion.div key={label} variants={fadeUp}>
                  <Link href={label === "Home" ? "/" : `/${label.toLowerCase().replace(/ & /g, "-")}`}>
                    {label}
                  </Link>
                </motion.div>
              ))}
            </motion.div>
            <motion.div variants={staggerContainer}>
              {[
                { label: "Privacy Policy", href: "/privacy" },
                { label: "Terms & Conditions", href: "/terms" },
                { label: "404", href: "/404" },
              ].map((item) => (
                <motion.div key={item.label} variants={fadeUp}>
                  <Link href={item.href}>{item.label}</Link>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          <motion.div className="hotellia-footer-contact" variants={staggerContainer}>
            {[
              { icon: <PhoneIcon />, text: "022 5259-5200", href: "tel:02252595200" },
              { icon: <EmailIcon />, text: "welcome@hotellia.com", href: "mailto:welcome@hotellia.com" },
              { icon: <FacebookIcon />, text: "Follow us on Facebook", href: "https://facebook.com", external: true },
              { icon: <InstagramIcon />, text: "Our Instagram", href: "https://instagram.com", external: true },
            ].map((item) => (
              <motion.a
                key={item.text}
                href={item.href}
                target={item.external ? "_blank" : undefined}
                variants={fadeUp}
                whileHover={{ x: 6 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
              >
                {item.icon}
                <span>{item.text}</span>
              </motion.a>
            ))}
          </motion.div>
        </motion.div>
      </motion.div>

      <motion.p
        className="hotellia-footer-wordmark"
        initial={{ opacity: 0, y: 60, scale: 0.95 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{
          duration: 1.5,
          ease: [0.22, 1, 0.36, 1],
        }}
      >
        HOTELLIA
      </motion.p>
    </footer>
  );
}