"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "Story", href: "#about" },
    { label: "Locations", href: "#branches" },
    { label: "Menu", href: "#menu" },
    { label: "Services", href: "#reserve" },
  ];

  return (
    <>
      {/* Floating Island Nav */}
      <nav className="fixed top-0 left-0 w-full z-[60] flex justify-center pt-6 px-6">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className={`w-full max-w-3xl transition-all duration-700 ${
            scrolled
              ? "bg-background/80 backdrop-blur-2xl shadow-xl shadow-black/5 ring-1 ring-foreground/8"
              : "bg-black/20 backdrop-blur-md ring-1 ring-white/10"
          } rounded-full px-4 py-2.5 flex items-center justify-between`}
        >
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group relative z-[60]">
            <div className="relative w-10 h-10 rounded-full overflow-hidden ring-1 ring-white/20 transition-transform group-hover:scale-105">
              <Image src="/images/logo.jpg" alt="Zorbox Logo" fill className="object-cover" />
            </div>
            <span
              className={`font-serif text-xl font-semibold transition-colors duration-500 ${
                scrolled ? "text-foreground" : "text-white"
              }`}
            >
              Zorbox
            </span>
          </Link>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className={`px-4 py-2 rounded-full text-xs font-medium tracking-widest uppercase transition-colors duration-300 hover:bg-foreground/5 ${
                  scrolled ? "text-foreground/70 hover:text-foreground" : "text-white/80 hover:text-white"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Reserve CTA (desktop) + Hamburger (mobile) */}
          <div className="flex items-center gap-3">
            <Link
              href="#reserve"
              className={`hidden md:inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-bold tracking-wider uppercase transition-all duration-500 ${
                scrolled
                  ? "bg-foreground text-background hover:bg-foreground/90"
                  : "bg-white/15 text-white hover:bg-white/25 ring-1 ring-white/20"
              }`}
            >
              Reserve
            </Link>

            <button
              className={`md:hidden w-10 h-10 flex flex-col items-center justify-center gap-[5px] group relative z-[60]`}
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Toggle menu"
            >
              <motion.span
                animate={isMobileMenuOpen ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }}
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                className={`block w-5 h-[1.5px] origin-center ${scrolled ? "bg-foreground" : "bg-white"}`}
              />
              <motion.span
                animate={isMobileMenuOpen ? { opacity: 0, x: -10 } : { opacity: 1, x: 0 }}
                transition={{ duration: 0.2 }}
                className={`block w-5 h-[1.5px] ${scrolled ? "bg-foreground" : "bg-white"}`}
              />
              <motion.span
                animate={isMobileMenuOpen ? { rotate: -45, y: -6 } : { rotate: 0, y: 0 }}
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                className={`block w-5 h-[1.5px] origin-center ${scrolled ? "bg-foreground" : "bg-white"}`}
              />
            </button>
          </div>
        </motion.div>
      </nav>

      {/* Full-screen Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-50 bg-foreground/97 backdrop-blur-2xl flex flex-col items-center justify-center gap-8"
          >
            {navLinks.map((link, i) => (
              <motion.div
                key={link.label}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
                transition={{ duration: 0.5, delay: i * 0.07, ease: [0.16, 1, 0.3, 1] }}
              >
                <Link
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="font-serif text-4xl text-white/80 hover:text-white transition-colors"
                >
                  {link.label}
                </Link>
              </motion.div>
            ))}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5, delay: navLinks.length * 0.07 + 0.1 }}
              className="mt-4"
            >
              <Link
                href="#reserve"
                onClick={() => setIsMobileMenuOpen(false)}
                className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-white text-foreground font-bold tracking-wider text-sm"
              >
                Reserve a Table
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>
                </svg>
              </Link>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
