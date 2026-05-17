"use client";

import { motion } from "framer-motion";

const testimonials = [
  {
    quote: "The most beautiful shirt I've ever owned. The floral print is like wearing a piece of art.",
    name: "Alex K.",
    title: "Fashion Editor",
    stars: 5,
  },
  {
    quote: "Goofz understands what luxury means for our generation — effortless, minimal, and unique.",
    name: "Jordan M.",
    title: "Creative Director",
    stars: 5,
  },
  {
    quote: "The fabric quality is extraordinary. Soft, breathable, and the patterns are genuinely beautiful.",
    name: "Sam R.",
    title: "Style Consultant",
    stars: 5,
  },
];

export default function Testimonials() {
  return (
    <section className="w-full py-20 md:py-28 px-6 md:px-16 lg:px-24 bg-gradient-to-b from-white via-gray-50/50 to-white">
      {/* Header */}
      <motion.div
        className="text-center mb-12 md:mb-16"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
      >
        <p className="text-xs md:text-sm uppercase tracking-[0.3em] text-black/40 font-light mb-4">
          Testimonials
        </p>
        <h2 className="text-5xl md:text-6xl lg:text-7xl font-thin tracking-tight text-black">
          What They Say
        </h2>
      </motion.div>

      {/* Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 max-w-6xl mx-auto">
        {testimonials.map((testimonial, index) => (
          <motion.div
            key={testimonial.name}
            className="relative p-8 md:p-10 rounded-3xl bg-white/60 backdrop-blur-sm border border-black/5 shadow-[0_4px_40px_-12px_rgba(0,0,0,0.06)]"
            initial={{ opacity: 0, y: 60, rotateX: 5 }}
            whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{
              duration: 1,
              delay: index * 0.15,
              ease: [0.16, 1, 0.3, 1],
            }}
            whileHover={{
              y: -8,
              transition: { duration: 0.3 },
            }}
          >
            {/* Stars */}
            <div className="flex gap-1 mb-6">
              {Array.from({ length: testimonial.stars }).map((_, i) => (
                <span key={i} className="text-black/70 text-sm">★</span>
              ))}
            </div>

            {/* Quote */}
            <p className="text-base md:text-lg font-light text-black/70 leading-relaxed italic mb-8">
              &ldquo;{testimonial.quote}&rdquo;
            </p>

            {/* Person */}
            <div className="pt-6 border-t border-black/5">
              <p className="text-sm font-light text-black tracking-wide">
                {testimonial.name}
              </p>
              <p className="text-xs font-light text-black/40 tracking-[0.1em] uppercase mt-1">
                {testimonial.title}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
