"use client";

import Image from "next/image";
import { motion, useReducedMotion, type Variants } from "motion/react";

export default function AboutSection() {
  const reduceMotion = useReducedMotion();

  const textVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 1, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }
    }
  };

  return (
    <section id="about" className="relative py-32 px-6 md:px-12 bg-background overflow-hidden z-10">
      <div className="max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 items-center">
        
        {/* Left Content: Editorial Typography */}
        <motion.div 
          className="lg:col-span-5 flex flex-col items-start"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          transition={{ staggerChildren: 0.15 }}
        >
          <motion.span variants={textVariants} className="rounded-full px-3 py-1 text-[10px] uppercase tracking-[0.2em] font-medium border border-foreground/10 text-foreground/70 mb-8">
            Our Heritage
          </motion.span>
          
          <motion.h2 variants={textVariants} className="font-serif text-5xl md:text-7xl leading-[1.1] tracking-tight text-foreground mb-8">
            A Crafted <br />
            <span className="italic font-light text-gold">Experience</span>
          </motion.h2>
          
          <motion.p variants={textVariants} className="text-foreground/80 text-lg font-light leading-relaxed mb-6">
            Zorbox was born out of a passion for uncompromising quality and the desire to create a sanctuary of taste. We pride ourselves on being the definitive aesthetic destination in Cateel, Davao Oriental.
          </motion.p>
          
          <motion.p variants={textVariants} className="text-foreground/80 text-lg font-light leading-relaxed mb-12">
            From our elemental brick textures to our meticulously curated artisanal dishes, every detail is engineered to transcend the ordinary. An atmosphere that invites you to linger.
          </motion.p>

          <motion.div variants={textVariants}>
            {/* Minimalist Link */}
            <a href="#menu" className="group inline-flex items-center gap-4 text-sm font-medium tracking-widest uppercase">
              <span className="border-b border-foreground/30 pb-1 group-hover:border-foreground transition-colors">Discover the Menu</span>
              <span className="w-8 h-8 rounded-full border border-foreground/20 flex items-center justify-center transition-transform group-hover:translate-x-2">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M5 12h14" />
                  <path d="m12 5 7 7-7 7" />
                </svg>
              </span>
            </a>
          </motion.div>
        </motion.div>

        {/* Right Content: Asymmetrical Z-Axis Cascade */}
        <div className="lg:col-span-7 relative h-[600px] md:h-[800px] w-full mt-12 lg:mt-0">
          
          {/* Main Image (Back) */}
          <motion.div 
            className="absolute top-0 right-0 md:right-12 w-[85%] md:w-[70%] h-[75%] z-0"
            initial={reduceMotion ? false : { opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          >
            {/* Double Bezel */}
            <div className="w-full h-full p-2 rounded-[2.5rem] bg-card/50 border border-border shadow-2xl shadow-black/5">
              <div className="relative w-full h-full rounded-[calc(2.5rem-0.5rem)] overflow-hidden">
                <Image 
                  src="/images/637927453_1206830721658168_8968815284785144753_n.jpg" 
                  alt="Cozy Zorbox Interior" 
                  fill 
                  className="object-cover transition-transform duration-[2s] hover:scale-105" 
                />
              </div>
            </div>
          </motion.div>

          {/* Overlapping Image (Front) */}
          <motion.div 
            className="absolute bottom-0 left-0 md:left-4 w-[65%] md:w-[50%] h-[55%] z-10"
            initial={reduceMotion ? false : { opacity: 0, y: 100 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 1.2, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="w-full h-full p-2 rounded-[2.5rem] bg-background border border-border shadow-2xl shadow-black/10">
              <div className="relative w-full h-full rounded-[calc(2.5rem-0.5rem)] overflow-hidden">
                <Image 
                  src="/images/647427750_1218156257192281_8084055199145910880_n.jpg" 
                  alt="Zorbox Details" 
                  fill 
                  className="object-cover transition-transform duration-[2s] hover:scale-105" 
                />
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
