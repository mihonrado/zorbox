"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "motion/react";

type Branch = {
  id: string;
  label: string;
  image: string;
  name: string;
  address: string;
  hours: string;
  features: string[];
  phone: string;
  email: string;
  facebookUrl: string;
};

const branches: Branch[] = [
  {
    id: "cateel",
    label: "Cateel",
    image: "/images/572486229_1119216087086299_4875388617787170231_n.jpg",
    name: "Cateel — The Flagship Hearth",
    address: "Purok 5, Poblacion, Cateel, Davao Oriental",
    hours: "Open Daily · 8:00 AM – 10:00 PM",
    features: [
      "Specialty Espresso Bar",
      "Cozy Brick & Wood Interior",
      "Family-Friendly Dining",
    ],
    phone: "0948 117 6541",
    email: "zorboxcafeandrestobar2018@gmail.com",
    facebookUrl: "https://www.facebook.com/profile.php?id=100069937539605",
  },
  {
    id: "baganga",
    label: "Baganga",
    image: "/images/500227109_1609442530426252_4674342592852982036_n.jpg",
    name: "Baganga — The Coastal Lounge",
    address: "National Highway, Baganga, Davao Oriental",
    hours: "Open Daily · 10:00 AM – 11:00 PM",
    features: [
      "Scenic Coastal Deck",
      "Live Acoustic Nights",
      "Sunset Cocktail Hour",
      "Ranked #1 Restaurant in Baganga",
    ],
    phone: "0965 657 8320",
    email: "zorboxcafeandrestobar2018@gmail.com",
    facebookUrl: "https://www.facebook.com/Zorboxbaganga",
  },
];

export default function BranchSection() {
  const [activeTab, setActiveTab] = useState(0);
  const branch = branches[activeTab];

  return (
    <section id="branches" className="py-32 px-6 md:px-12 bg-background">
      <div className="max-w-[1400px] mx-auto">
        {/* Header */}
        <motion.div
          className="flex flex-col items-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        >
          <h2 className="font-serif text-5xl md:text-7xl tracking-tight text-foreground mb-12">
            Our <span className="italic font-light text-gold">Locations</span>
          </h2>

          {/* Elegant Tab Switcher */}
          <div className="p-1 rounded-full ring-1 ring-foreground/10 bg-foreground/5 flex gap-1">
            {branches.map((b, index) => (
              <button
                key={b.id}
                onClick={() => setActiveTab(index)}
                className="relative px-8 py-3 rounded-full font-medium text-sm tracking-wide transition-colors duration-300 cursor-pointer"
              >
                {index === activeTab && (
                  <motion.div
                    layoutId="branch-tab-pill"
                    className="absolute inset-0 bg-foreground rounded-full"
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  />
                )}
                <span
                  className={`relative z-10 transition-colors duration-300 ${
                    index === activeTab
                      ? "text-background font-bold"
                      : "text-foreground/60 hover:text-foreground"
                  }`}
                >
                  {b.label}
                </span>
              </button>
            ))}
          </div>
        </motion.div>

        {/* Branch Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-stretch">
          {/* Image — Double Bezel */}
          <motion.div
            className="lg:col-span-7 p-2 rounded-[2.5rem] ring-1 ring-foreground/10 bg-foreground/5"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="relative w-full h-[400px] md:h-[560px] rounded-[calc(2.5rem-0.5rem)] overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.div
                  key={branch.id}
                  initial={{ opacity: 0, scale: 1.05 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute inset-0"
                >
                  <Image
                    src={branch.image}
                    alt={branch.name}
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 58vw"
                  />
                </motion.div>
              </AnimatePresence>
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              {/* Floating hours badge */}
              <div className="absolute bottom-6 left-6 flex items-center gap-3 bg-black/40 backdrop-blur-md border border-white/10 rounded-full px-5 py-2.5">
                <span className="w-2 h-2 bg-gold rounded-full" />
                <span className="text-white/90 text-sm font-medium">{branch.hours}</span>
              </div>
            </div>
          </motion.div>

          {/* Info Panel */}
          <motion.div
            className="lg:col-span-5 flex flex-col justify-center py-4"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={branch.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-col"
              >
                <h3 className="font-serif text-3xl md:text-4xl text-foreground leading-tight mb-6">
                  {branch.name}
                </h3>

                <p className="text-foreground/50 text-sm mb-8 flex items-start gap-3">
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    className="mt-0.5 flex-shrink-0 text-gold"
                  >
                    <path d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0z" />
                    <path d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 0 1 15 0z" />
                  </svg>
                  {branch.address}
                </p>

                <ul className="flex flex-col gap-4 mb-10">
                  {branch.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-center gap-4 text-foreground/70 text-sm"
                    >
                      <span className="w-6 h-[1px] bg-gold flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>

                <div className="border-t border-foreground/10 pt-8 flex flex-col gap-2 mb-10">
                  <p className="text-foreground/40 text-xs">{branch.phone}</p>
                  <p className="text-foreground/40 text-xs">{branch.email}</p>
                </div>

                <a
                  href={branch.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative inline-flex"
                >
                  <div className="p-1.5 rounded-full ring-1 ring-foreground/15 bg-foreground/5 transition-all duration-500 active:scale-[0.98]">
                    <div className="px-8 py-3.5 rounded-[calc(9999px-0.375rem)] bg-foreground text-background shadow-[inset_0_1px_1px_rgba(255,255,255,0.08)] flex items-center gap-3">
                      <span className="font-medium tracking-wide text-sm">
                        View on Facebook
                      </span>
                      <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-[1px]">
                        <svg
                          width="12"
                          height="12"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.5"
                        >
                          <path d="M5 12h14" />
                          <path d="m12 5 7 7-7 7" />
                        </svg>
                      </div>
                    </div>
                  </div>
                </a>
              </motion.div>
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
