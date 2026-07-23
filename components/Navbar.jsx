"use client"
import Link from "next/link"
import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const links = [
    { label: "Rooms", href: "/rooms" },
    { label: "Wine & Dine", href: "/wine-dine" },
    { label: "Gallery", href: "/gallery" },
    { label: "Reserve", href: "/reserve" },
  ]

  const navVariants = {
    initial: { opacity: 0 },
    animate: {
      opacity: 1,
      transition: {
        duration: 0.4,
        staggerChildren: 0.08,
        delayChildren: 0.15,
      },
    },
    exit: {
      opacity: 0,
      transition: {
        duration: 0.4,
      },
    },
  }

  const itemVariants = {
    initial: { opacity: 0, y: 40 },
    animate: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        stiffness: 120,
        damping: 14,
      },
    },
  }

  return (
    <header className={`hotellia-nav ${isOpen ? "is-open" : ""}`}>
      <div className="hotellia-nav-bar">
        <Link href="/" className="hotellia-logo" aria-label="Hotellia home">
          <img src="/images/hotellia-logo-white.png" alt="Hotellia" />
        </Link>
        <div className="hotellia-nav-actions">
          <Link
            href="/reserve"
            className="reservation-icon"
            aria-label="Reserve your stay"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M4 17h16M6.5 14.5h11M8 14.5v-2.2a4 4 0 0 1 8 0v2.2M10 8.6h4" />
            </svg>
          </Link>
          <button
            type="button"
            className="menu-pill"
            onClick={() => setIsOpen(!isOpen)}
            aria-expanded={isOpen}
          >
            {isOpen ? "Close" : "Menu"}
          </button>
        </div>
      </div>
      <AnimatePresence>
        {isOpen && (
          <motion.nav
            className="hotellia-menu"
            aria-hidden={!isOpen}
            variants={navVariants}
            initial="initial"
            animate="animate"
            exit="exit"
          >
            {links.map((link) => (
              <motion.div
                key={link.href}
                variants={itemVariants}
                whileHover={{ scale: 1.05, x: 10 }}
              >
                <Link href={link.href} onClick={() => setIsOpen(false)}>
                  {link.label}
                </Link>
              </motion.div>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
