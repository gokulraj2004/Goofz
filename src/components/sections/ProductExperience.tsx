"use client";

import { motion } from "framer-motion";
import dynamic from "next/dynamic";

const ProductViewer = dynamic(() => import("../three/ProductViewer"), { ssr: false });

export default function ProductExperience() {
  return (
    <section id="experience" className="w-full py-20 md:py-28 px-6 md:px-16 lg:px-24">
      <motion.h2
        className="text-5xl md:text-6xl lg:text-7xl font-thin tracking-tight text-black mb-12 md:mb-16"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
      >
        360° Experience
      </motion.h2>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
        {/* Left: Text description */}
        <motion.div
          className="space-y-8"
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          <h3 className="text-3xl md:text-4xl lg:text-5xl font-thin text-black leading-relaxed">
            Crafted with intention.
            <br />
            Designed to be felt.
          </h3>

          <p className="text-lg md:text-xl font-light text-black/50 leading-relaxed max-w-md">
            Each piece is born from a dialogue between floral artistry and modern
            silhouette. Premium organic cotton, hand-finished details, and prints
            inspired by botanical gardens across the world.
          </p>

          <p className="text-lg md:text-xl font-light text-black/50 leading-relaxed max-w-md">
            The fabric breathes with you — soft, weightless, and alive with subtle
            texture that catches light in unexpected ways.
          </p>

          <motion.p
            className="text-base font-light tracking-[0.2em] uppercase text-black/30 pt-4"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            Drag to rotate
          </motion.p>
        </motion.div>

        {/* Right: 3D Product Viewer */}
        <motion.div
          className="aspect-square w-full max-w-lg mx-auto lg:mx-0 rounded-3xl overflow-hidden bg-gradient-to-br from-gray-50 to-white border border-black/5"
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          <ProductViewer />
        </motion.div>
      </div>
    </section>
  );
}
