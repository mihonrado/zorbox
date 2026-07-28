"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";

const tabs = ["Walk-In", "Reserve a Table", "Catering Inquiry"] as const;
type Tab = (typeof tabs)[number];

export default function ReservationSection() {
  const [activeTab, setActiveTab] = useState<Tab>("Walk-In");

  return (
    <section id="reserve" className="py-32 px-6 md:px-12 bg-foreground text-background overflow-hidden">
      <div className="max-w-[1000px] mx-auto flex flex-col items-center">
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        >
          <h2 className="font-serif text-5xl md:text-7xl tracking-tight text-white mb-4">
            Plan Your <span className="italic font-light text-gold">Visit</span>
          </h2>
          <p className="text-white/50 text-lg font-light max-w-[45ch] mx-auto">
            Walk in anytime, or let us know you&apos;re coming.
          </p>
        </motion.div>

        {/* Fluid Island Tabs */}
        <motion.div
          className="p-1 rounded-full ring-1 ring-white/10 bg-white/5 backdrop-blur-md flex gap-1 mb-12 flex-wrap justify-center"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
        >
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className="relative px-6 py-3 rounded-full font-medium text-sm tracking-wide transition-colors cursor-pointer"
            >
              {activeTab === tab && (
                <motion.div
                  layoutId="reserve-tab-pill"
                  className="absolute inset-0 bg-white rounded-full"
                  transition={{ type: "spring", stiffness: 400, damping: 30 }}
                />
              )}
              <span
                className={`relative z-10 transition-colors duration-300 ${
                  activeTab === tab ? "text-foreground font-bold" : "text-white/60 hover:text-white"
                }`}
              >
                {tab}
              </span>
            </button>
          ))}
        </motion.div>

        {/* Tab Content */}
        <div className="w-full">
          <AnimatePresence mode="wait">
            {activeTab === "Walk-In" && (
              <motion.div
                key="walkin"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              >
                <WalkInTab />
              </motion.div>
            )}
            {activeTab === "Reserve a Table" && (
              <motion.div
                key="reserve"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              >
                <ComingSoonTab
                  title="Reservations Coming Soon"
                  description="We are building our online reservation system. In the meantime, walk in or contact a branch directly via Facebook."
                />
              </motion.div>
            )}
            {activeTab === "Catering Inquiry" && (
              <motion.div
                key="catering"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              >
                <ComingSoonTab
                  title="Catering Inquiry Coming Soon"
                  description="Our online event inquiry form is on the way. For immediate requests, message our Facebook pages and our team will assist you."
                />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

function WalkInTab() {
  return (
    <div className="p-2 rounded-[2.5rem] ring-1 ring-white/10 bg-white/5">
      <div className="rounded-[calc(2.5rem-0.5rem)] bg-white/5 p-8 md:p-12">
        <div className="text-center mb-12">
          <p className="font-serif text-2xl text-white/60 italic mb-2">No reservation needed.</p>
          <h3 className="font-serif text-4xl text-white">
            Just walk in & enjoy.
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Cateel Branch */}
          <div className="p-6 rounded-2xl ring-1 ring-white/10 bg-white/5">
            <div className="flex items-center gap-3 mb-5">
              <span className="w-2.5 h-2.5 bg-gold rounded-full" />
              <h4 className="text-white font-medium text-sm tracking-widest uppercase">Cateel Branch</h4>
            </div>
            <p className="text-white/50 text-sm leading-relaxed mb-5">
              Purok 5, Poblacion<br />Cateel, Davao Oriental
            </p>
            <div className="flex items-center gap-2">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-gold flex-shrink-0">
                <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
              </svg>
              <p className="text-white/70 text-sm">8:00 AM – 10:00 PM Daily</p>
            </div>
          </div>

          {/* Baganga Branch */}
          <div className="p-6 rounded-2xl ring-1 ring-white/10 bg-white/5">
            <div className="flex items-center gap-3 mb-5">
              <span className="w-2.5 h-2.5 bg-amber rounded-full" />
              <h4 className="text-white font-medium text-sm tracking-widest uppercase">Baganga Branch</h4>
            </div>
            <p className="text-white/50 text-sm leading-relaxed mb-5">
              National Highway<br />Baganga, Davao Oriental
            </p>
            <div className="flex items-center gap-2 mb-2">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-amber flex-shrink-0">
                <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
              </svg>
              <p className="text-white/70 text-sm">10:00 AM – 11:00 PM Daily</p>
            </div>
            <p className="text-gold text-xs font-medium tracking-wide">#1 Restaurant in Baganga</p>
          </div>
        </div>

        <div className="flex justify-center mt-10">
          <a href="#menu" className="group relative inline-flex">
            <div className="p-1.5 rounded-full ring-1 ring-white/20 bg-white/5 transition-all active:scale-[0.98]">
              <div className="px-8 py-3.5 rounded-[calc(9999px-0.375rem)] bg-background text-foreground shadow-[inset_0_1px_1px_rgba(255,255,255,0.8)] flex items-center gap-3">
                <span className="font-medium tracking-wide text-sm">See Our Menu</span>
                <div className="w-8 h-8 rounded-full bg-black/5 flex items-center justify-center transition-transform duration-500 group-hover:translate-x-1">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>
                  </svg>
                </div>
              </div>
            </div>
          </a>
        </div>
      </div>
    </div>
  );
}

function ComingSoonTab({ title, description }: { title: string; description: string }) {
  return (
    <div className="p-2 rounded-[2.5rem] ring-1 ring-white/10 bg-white/5">
      <div className="rounded-[calc(2.5rem-0.5rem)] bg-white/5 p-12 md:p-20 flex flex-col items-center justify-center min-h-[360px] text-center gap-6">
        <div className="w-16 h-16 rounded-full ring-1 ring-white/10 bg-white/5 flex items-center justify-center">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-gold">
            <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
          </svg>
        </div>
        <h3 className="font-serif text-3xl md:text-4xl text-white">{title}</h3>
        <p className="text-white/50 text-base font-light max-w-[45ch] leading-relaxed">{description}</p>
      </div>
    </div>
  );
}
