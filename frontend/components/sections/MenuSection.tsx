"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import clsx from "clsx";

const menuGalleryImages = [
  "/images/food menus/716131638_1293097143031525_7212489198129968351_n.jpg",
  "/images/food menus/716311129_1293097259698180_3262745814877036196_n.jpg",
  "/images/food menus/716987184_1293097966364776_7690569642036554566_n.jpg",
  "/images/food menus/717038755_1293097746364798_4862312866820027120_n.jpg",
  "/images/food menus/717140841_1293096769698229_3381658119137416897_n.jpg",
  "/images/food menus/717341093_1293097866364786_525958171234444803_n.jpg",
];

const bestSellers = [
  {
    image: "/images/637289897_1206830718324835_1632987216685388776_n.jpg",
    name: "Artisanal Hot Latte",
    desc: "Single-origin espresso, micro-foamed milk",
    price: "₱120",
  },
  {
    image: "/images/647427750_1218156257192281_8084055199145910880_n.jpg",
    name: "Loaded Nachos",
    desc: "House-made chips, artisan cheese blend",
    price: "₱140",
  },
  {
    image: "/images/616814816_1182657007408873_2024185277419543271_n.jpg",
    name: "Ube Cheese Pizza",
    desc: "Signature sweet ube base, savory aged cheese",
    price: "₱269",
  },
];

type TopTab = "bestSellers" | "gallery";

export default function MenuSection() {
  const [topTab, setTopTab] = useState<TopTab>("bestSellers");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const reduceMotion = useReducedMotion();

  return (
    <section id="menu" className="relative py-32 px-6 md:px-12 bg-foreground text-background overflow-hidden">
      <div className="max-w-[1400px] mx-auto flex flex-col">
        
        {/* Header - Editorial Style */}
        <motion.div 
          className="flex flex-col items-center mb-16"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          transition={{ staggerChildren: 0.1 }}
        >
          <motion.span 
            variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
            className="rounded-full px-3 py-1 text-[10px] uppercase tracking-[0.2em] font-medium border border-white/10 text-white/70 mb-6"
          >
            The Collection
          </motion.span>
          <motion.h2 
            variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
            className="font-serif text-5xl md:text-7xl tracking-tight text-white mb-12"
          >
            Curated <span className="italic font-light text-gold">Offerings</span>
          </motion.h2>

          {/* Fluid Island Tabs */}
          <motion.div 
            variants={{ hidden: { opacity: 0, scale: 0.95 }, visible: { opacity: 1, scale: 1 } }}
            className="p-1 rounded-full ring-1 ring-white/10 bg-white/5 backdrop-blur-md flex gap-1"
          >
            {(["bestSellers", "gallery"] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setTopTab(tab)}
                className="relative px-8 py-3 rounded-full font-medium text-sm tracking-wide transition-colors z-10"
              >
                {topTab === tab && (
                  <motion.div
                    layoutId="menu-tab-indicator"
                    className="absolute inset-0 bg-white rounded-full z-[-1]"
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  />
                )}
                <span className={clsx("relative z-10", topTab === tab ? "text-foreground font-bold" : "text-white/60 hover:text-white transition-colors")}>
                  {tab === "bestSellers" ? "Signatures" : "Full Menu"}
                </span>
              </button>
            ))}
          </motion.div>
        </motion.div>

        {/* Content Area */}
        <div className="relative min-h-[600px] w-full">
          <AnimatePresence mode="wait">
            {topTab === "bestSellers" ? (
              <motion.div
                key="bestSellers"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="grid grid-cols-1 md:grid-cols-3 gap-8"
              >
                {bestSellers.map((item, i) => (
                  <motion.div
                    key={item.name}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                    className="group flex flex-col"
                  >
                    {/* Double Bezel Card */}
                    <div className="p-1.5 rounded-[2rem] ring-1 ring-white/10 bg-white/5 mb-6 overflow-hidden">
                      <div className="relative aspect-4/5 rounded-[calc(2rem-0.375rem)] overflow-hidden">
                        <Image
                          src={item.image}
                          alt={item.name}
                          fill
                          className="object-cover transition-transform duration-[1.5s] group-hover:scale-105"
                          sizes="(max-width: 768px) 100vw, 33vw"
                        />
                      </div>
                    </div>
                    <div className="flex justify-between items-start px-2">
                      <div>
                        <h3 className="font-serif text-2xl text-white mb-2">{item.name}</h3>
                        <p className="text-white/50 text-sm font-light">{item.desc}</p>
                      </div>
                      <span className="text-gold font-medium tracking-wide">{item.price}</span>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            ) : (
              <motion.div
                key="gallery"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6"
              >
                {menuGalleryImages.map((src, index) => (
                  <motion.button
                    key={src}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, delay: index * 0.05 }}
                    onClick={() => setLightboxIndex(index)}
                    className="group p-1 rounded-2xl ring-1 ring-white/10 bg-white/5 hover:bg-white/10 transition-colors"
                  >
                    <div className="relative aspect-3/4 rounded-[calc(1rem-4px)] overflow-hidden">
                      <Image
                        src={src}
                        alt={`Menu page ${index + 1}`}
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-105 opacity-80 group-hover:opacity-100"
                        sizes="(max-width: 768px) 50vw, 33vw"
                      />
                    </div>
                  </motion.button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0, backdropFilter: "blur(0px)" }}
            animate={{ opacity: 1, backdropFilter: "blur(16px)" }}
            exit={{ opacity: 0, backdropFilter: "blur(0px)" }}
            className="fixed inset-0 z-[100] bg-foreground/95 flex items-center justify-center p-4"
            onClick={() => setLightboxIndex(null)}
          >
            <button className="absolute top-8 right-8 text-white/50 hover:text-white transition-colors">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M18 6L6 18M6 6l12 12" />
              </svg>
            </button>
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="relative w-full max-w-2xl aspect-3/4 rounded-2xl overflow-hidden ring-1 ring-white/10"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={menuGalleryImages[lightboxIndex]}
                alt={`Menu page ${lightboxIndex + 1}`}
                fill
                className="object-contain"
                sizes="90vw"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
