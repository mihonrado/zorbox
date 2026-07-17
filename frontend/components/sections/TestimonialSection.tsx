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
    <section id="testimonials" className="bg-warm-bg py-24 px-8 lg:px-20">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <p className="font-script text-2xl text-terracotta text-center">
          What They Say
        </p>
        <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-espresso text-center mt-2">
          Loved by Locals
        </h2>

        {/* Testimonial Grid */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.name}
              className="bg-card rounded-2xl p-8 shadow-md shadow-espresso/5 border border-espresso/5"
            >
              <p className="text-4xl text-terracotta/30 font-serif leading-none">
                &ldquo;
              </p>
              <p className="text-espresso/70 text-sm leading-relaxed mt-3">
                {testimonial.quote}
              </p>
              <div className="w-8 h-0.5 bg-terracotta/20 mt-6 mb-4" />
              <p className="text-espresso font-bold text-sm">
                {testimonial.name}
              </p>
              <p className="text-espresso/50 text-xs">{testimonial.role}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
