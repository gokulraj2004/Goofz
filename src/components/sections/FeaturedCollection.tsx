"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { products } from "@/lib/products";

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 80, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 1,
      ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number],
    },
  },
};

export default function FeaturedCollection() {
  return (
    <section id="collection" className="w-full py-20 md:py-28 px-6 md:px-16 lg:px-24">
      {/* Section header with parallax */}
      <motion.div
        className="flex items-end justify-between mb-12 md:mb-16"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
      >
        <div data-scroll-parallax="0.2">
          <motion.p
            className="text-xs md:text-sm uppercase tracking-[0.3em] text-black/40 font-light mb-4"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Spring / Summer 2026
          </motion.p>
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-thin tracking-tight text-black">
            The Collection
          </h2>
        </div>
        <motion.p
          className="hidden md:block text-sm tracking-[0.2em] uppercase text-black/40 font-light"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          {products.length} Pieces
        </motion.p>
      </motion.div>

      {/* Product grid with stagger */}
      <motion.div
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-50px" }}
      >
        {products.map((product, index) => (
          <motion.div
            key={product.id}
            variants={cardVariants}
            custom={index}
          >
            <Link href={`/product/${product.id}`} className="block group">
              <motion.div
                className="relative rounded-2xl overflow-hidden border border-black/5 bg-gray-50/50 cursor-pointer"
                whileHover={{
                  y: -12,
                  transition: { duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] },
                }}
              >
                {/* Product image */}
                <div className="aspect-[3/4] relative overflow-hidden bg-gradient-to-b from-gray-50 to-gray-100">
                  <Image
                    src={product.frontImage}
                    alt={product.name}
                    fill
                    className="object-cover object-center transition-transform duration-1000 ease-out group-hover:scale-110"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                  {/* Hover gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                  {/* Quick view label */}
                  <div className="absolute bottom-6 left-6 right-6 opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-500">
                    <span className="inline-block px-5 py-2.5 bg-white/95 backdrop-blur-sm rounded-full text-xs tracking-[0.15em] uppercase font-light shadow-lg">
                      View Details
                    </span>
                  </div>
                </div>

                {/* Product info */}
                <div className="p-6 flex items-center justify-between">
                  <div>
                    <h3 className="text-lg font-light tracking-wide text-black group-hover:text-black/80 transition-colors duration-300">
                      {product.name}
                    </h3>
                    <p className="mt-1 text-xs tracking-[0.15em] uppercase text-black/40 font-light">
                      {product.category}
                    </p>
                  </div>
                  <p className="text-lg font-light text-black">
                    ${product.price}
                  </p>
                </div>
              </motion.div>
            </Link>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
