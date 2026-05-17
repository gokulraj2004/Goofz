"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const editorialLooks = [
  {
    title: "The Night Garden",
    subtitle: "Midnight Bloom Collection",
    image: "/shirts/shirt1/52f305dc-99d0-45d4-bf98-564d1ec28a44.png",
  },
  {
    title: "Quiet Luxury",
    subtitle: "Ivory & Sage Series",
    image: "/shirts/shirt3/ChatGPT Image May 17, 2026, 04_22_42 PM.png",
  },
  {
    title: "Dusk to Dawn",
    subtitle: "Rose Dusk Editorial",
    image: "/shirts/shirt4/ChatGPT Image May 17, 2026, 04_25_37 PM.png",
  },
  {
    title: "Monochrome Garden",
    subtitle: "Noir Petal Lookbook",
    image: "/shirts/shirt6/shirt3.png",
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 80 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 1,
      ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number],
    },
  },
};

export default function ModelShowcase() {
  return (
    <section className="w-full py-32 md:py-48 px-6 md:px-16 lg:px-24">
      <motion.div
        className="flex items-end justify-between mb-20 md:mb-28"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
      >
        <h2 className="text-5xl md:text-6xl lg:text-7xl font-thin tracking-tight text-black">
          Editorial
        </h2>
        <p className="hidden md:block text-sm tracking-[0.2em] uppercase text-black/40 font-light">
          SS26 Lookbook
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
        {editorialLooks.map((look, index) => (
          <motion.div
            key={look.title}
            className={`relative group cursor-pointer overflow-hidden rounded-2xl ${
              index === 0 || index === 3 ? "md:aspect-[4/5]" : "md:aspect-[4/3]"
            }`}
            variants={cardVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
          >
            <div className="relative aspect-[3/4] md:aspect-auto md:h-full w-full bg-gray-50">
              <Image
                src={look.image}
                alt={look.title}
                fill
                className="object-cover transition-transform duration-1000 group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
              {/* Gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
              {/* Text overlay */}
              <div className="absolute bottom-0 left-0 right-0 p-8 md:p-10 translate-y-4 group-hover:translate-y-0 transition-transform duration-700">
                <motion.h3 className="text-white text-2xl md:text-3xl font-thin tracking-wide opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                  {look.title}
                </motion.h3>
                <p className="text-white/70 text-sm font-light tracking-[0.15em] uppercase mt-2 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-200">
                  {look.subtitle}
                </p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
