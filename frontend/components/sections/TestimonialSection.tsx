"use client";

import { motion } from "motion/react";

const testimonials = [
  {
    quote:
      "Such a cozy and beautiful space. We celebrated our anniversary here and it was perfect from start to finish.",
    name: "Marlloyd Honrado",
    role: "Local Resident, Cateel",
  },
  {
    quote:
      "I come here every week for the coffee and the ambiance. It feels like a hidden gem right in our own town.",
    name: "Mary Jean Sumambot",
    role: "Local Resident, Cateel",
  },
];

export default function TestimonialSection() {
  return (
    <section id="testimonials" className="py-32 px-6 md:px-12 bg-card overflow-hidden">
      <div className="max-w-[1400px] mx-auto">
        {/* Full-width editorial quote mark + headline */}
        <motion.div
          className="mb-20 flex flex-col items-center text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        >
          <h2 className="font-serif text-5xl md:text-7xl tracking-tight text-foreground">
            Voices of <span className="italic font-light text-gold">Zorbox</span>
          </h2>
        </motion.div>

        {/* Testimonial Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10 max-w-5xl mx-auto">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.9, delay: i * 0.15, ease: [0.16, 1, 0.3, 1] }}
              className="p-1.5 rounded-[2rem] ring-1 ring-foreground/8 bg-background"
            >
              <div className="h-full p-8 md:p-10 rounded-[calc(2rem-0.375rem)] bg-background shadow-[inset_0_1px_1px_rgba(255,255,255,0.8)] flex flex-col gap-6">
                {/* Large decorative quote mark */}
                <span
                  className="font-serif text-[5rem] leading-none text-gold/20 select-none"
                  aria-hidden="true"
                >
                  &ldquo;
                </span>

                <p className="font-serif text-xl md:text-2xl text-foreground/80 italic leading-relaxed -mt-8">
                  {t.quote}
                </p>

                <div className="mt-auto flex items-center gap-4 pt-6 border-t border-foreground/8">
                  <div className="w-10 h-10 rounded-full bg-foreground/5 ring-1 ring-foreground/10 flex items-center justify-center">
                    <span className="font-serif text-lg text-gold">
                      {t.name.charAt(0)}
                    </span>
                  </div>
                  <div>
                    <p className="text-foreground font-medium text-sm">{t.name}</p>
                    <p className="text-foreground/40 text-xs">{t.role}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
