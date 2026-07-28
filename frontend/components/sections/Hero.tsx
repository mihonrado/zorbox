"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion, type Variants } from "motion/react";
import clsx from "clsx";

export default function Hero() {
  const reduceMotion = useReducedMotion();

  const staggerContainer: Variants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.3 },
    },
  };

  const fadeUp: Variants = {
    hidden: { opacity: 0, y: 40, filter: "blur(10px)" },
    show: { 
      opacity: 1, 
      y: 0, 
      filter: "blur(0px)",
      transition: { duration: 1.2, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] } 
    },
  };

  return (
    <section className="relative min-h-[100dvh] flex items-center justify-center overflow-hidden bg-foreground">
      {/* Cinematic Background - Slow pan/zoom */}
      <motion.div 
        className="absolute inset-0 z-0 w-full h-full"
        initial={reduceMotion ? false : { scale: 1.1 }}
        animate={{ scale: 1 }}
        transition={{ duration: 10, ease: "easeOut" }}
      >
        <Image
          src="/images/516585792_1027387372935838_972184508047401450_n.jpg"
          alt="Zorbox ambiance"
          fill
          priority
          className="object-cover object-[center_65%] opacity-70"
          sizes="100vw"
        />
        {/* Deep vignette for text contrast */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/20 mix-blend-multiply" />
      </motion.div>

      {/* Content */}
      <div className="relative z-10 w-full max-w-[1400px] mx-auto px-6 md:px-12 flex flex-col items-center justify-center pt-24 pb-12 text-center text-warm-bg">
        
        <motion.div 
          variants={staggerContainer}
          initial="hidden"
          animate="show"
          className="flex flex-col items-center"
        >
          {/* Eyebrow Pill */}
          <motion.div variants={fadeUp} className="mb-8">
            <span className="rounded-full px-4 py-1.5 text-[10px] md:text-xs uppercase tracking-[0.2em] font-medium border border-white/20 bg-black/20 backdrop-blur-md">
              A Taste of Elegance
            </span>
          </motion.div>

          <motion.h1 
            variants={fadeUp}
            className="font-serif text-6xl md:text-[8rem] leading-[1.05] tracking-tight mb-8"
          >
            Zorbox Cafe
            <br />
            <span className="text-gold italic font-light">& Restobar</span>
          </motion.h1>

          <motion.p 
            variants={fadeUp}
            className="text-white/70 text-lg md:text-xl font-light leading-relaxed max-w-[50ch] mb-12"
          >
            Artisanal dining and exceptional atmosphere in the heart of Davao Oriental. Discover the luxury of taste.
          </motion.p>

          <motion.div variants={fadeUp} className="flex flex-col sm:flex-row gap-6">
            <Link href="#reserve" className="group relative">
              {/* Double-Bezel Outer Shell */}
              <div className="p-1.5 rounded-full ring-1 ring-white/20 bg-white/5 backdrop-blur-sm transition-transform duration-500 active:scale-[0.98]">
                {/* Inner Core */}
                <div className="px-8 py-3.5 rounded-[calc(9999px-0.375rem)] bg-warm-bg text-foreground shadow-[inset_0_1px_1px_rgba(255,255,255,0.8)] flex items-center gap-3">
                  <span className="font-medium tracking-wide text-sm">RESERVE A TABLE</span>
                  <div className="w-8 h-8 rounded-full bg-black/5 flex items-center justify-center transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-[1px]">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12h14" />
                      <path d="m12 5 7 7-7 7" />
                    </svg>
                  </div>
                </div>
              </div>
            </Link>
          </motion.div>
        </motion.div>
      </div>
      
      {/* Floating Scroll Indicator */}
      <motion.div 
        className="absolute bottom-12 left-1/2 -translate-x-1/2 z-10"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 2, duration: 1, ease: "easeOut" }}
      >
        <div className="w-[1px] h-16 bg-white/20 relative overflow-hidden">
          <motion.div 
            className="w-full h-1/2 bg-white absolute top-0 left-0"
            animate={{ y: ["0%", "200%"] }}
            transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
          />
        </div>
      </motion.div>
    </section>
  );
}
