"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navLinks = [
    { label: "Home", href: "#" },
    { label: "Our Story", href: "#about" },
    { label: "Branches", href: "#branches" },
    { label: "Menu", href: "#menu" },
    { label: "Services", href: "#reserve" },
  ];

  return (
    <nav className="absolute top-0 left-0 w-full z-50 py-6 px-8 lg:px-20">
      <div className="flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3 group relative z-[60]">
          <div className="relative w-12 h-12 rounded-full overflow-hidden border-2 border-amber shadow-lg transition-transform group-hover:scale-105">
            <Image src="/images/logo.jpg" alt="Zorbox Logo" fill className="object-cover" />
          </div>
          <span className="font-script text-3xl text-white drop-shadow-md">Zorbox</span>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="text-xs font-bold tracking-widest uppercase text-white/90 hover:text-amber transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Hamburger Button (Mobile Only) */}
        <button
          className="md:hidden text-amber hover:scale-110 transition-transform relative z-[60]"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? (
            <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <div
        className={`fixed inset-0 bg-espresso/95 backdrop-blur-sm z-50 flex flex-col items-center justify-center transition-opacity duration-300 ${
          isMobileMenuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
        <div className="flex flex-col items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              onClick={() => setIsMobileMenuOpen(false)}
              className="text-xl font-bold tracking-widest uppercase text-white hover:text-amber transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}
