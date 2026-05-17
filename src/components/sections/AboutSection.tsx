"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

const words = ["Where", "Art", "Meets", "Fashion"];

const philosophyLines = [
  "We believe fashion should be felt, not just worn.",
  "Every floral print tells a story of artistic vision meeting premium craftsmanship.",
  "Goofz was born from a simple idea: that luxury should feel youthful,",
  "that elegance should feel effortless, and that every shirt should be a canvas.",
];

export default function AboutSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0]);
  const y = useTransform(scrollYProgress, [0, 0.3], [100, 0]);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="w-full py-20 md:py-28 px-6 md:px-16 lg:px-24 relative overflow-hidden"
    >
      {/* Background parallax accent */}
      <motion.div
        className="absolute top-1/4 -right-32 w-96 h-96 rounded-full bg-gradient-to-br from-rose-50 to-amber-50 blur-3xl opacity-40"
        data-scroll-parallax="0.5"
        style={{ y }}
      />

      <motion.div
        className="max-w-4xl mx-auto text-center relative z-10"
        style={{ opacity }}
      >
        {/* Large quote - word by word reveal */}
        <div className="mb-12 md:mb-16">
          <div className="flex flex-wrap justify-center gap-x-5 md:gap-x-8">
            {words.map((word, index) => (
              <motion.span
                key={word}
                className="text-5xl md:text-7xl lg:text-8xl font-thin tracking-tight text-black inline-block"
                initial={{ opacity: 0, y: 50, filter: "blur(10px)" }}
                whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{
                  duration: 1,
                  delay: index * 0.15,
                  ease: [0.16, 1, 0.3, 1],
                }}
              >
                {word}
              </motion.span>
            ))}
          </div>
        </div>

        {/* Philosophy lines - staggered line reveal */}
        <div className="space-y-4 md:space-y-6">
          {philosophyLines.map((line, index) => (
            <motion.p
              key={index}
              className="text-lg md:text-xl lg:text-2xl font-light text-black/50 leading-relaxed"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-30px" }}
              transition={{
                duration: 0.9,
                delay: 0.3 + index * 0.12,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              {line}
            </motion.p>
          ))}
        </div>

        {/* Brand signature */}
        <motion.div
          className="mt-20 md:mt-28"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="w-12 h-[0.5px] bg-black/20 mx-auto mb-8" />
          <p className="text-xs tracking-[0.4em] uppercase text-black/30 font-light">
            Est. 2026 — Crafted with intention
          </p>
        </motion.div>
      </motion.div>
    </section>
  );
}
