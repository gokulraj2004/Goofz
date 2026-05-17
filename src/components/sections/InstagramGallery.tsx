"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";

const campaignImages = [
  { src: "/shirts/shirt1/52f305dc-99d0-45d4-bf98-564d1ec28a44.png", tall: true },
  { src: "/shirts/shirt2/shirt2front.png", tall: false },
  { src: "/shirts/shirt3/ChatGPT Image May 17, 2026, 04_22_42 PM.png", tall: false },
  { src: "/shirts/shirt4/ChatGPT Image May 17, 2026, 04_25_37 PM.png", tall: true },
  { src: "/shirts/shirt5/ChatGPT Image May 17, 2026, 04_28_21 PM.png", tall: false },
  { src: "/shirts/shirt6/shirt3.png", tall: false },
  { src: "/shirts/shirt7/ChatGPT Image May 17, 2026, 04_37_29 PM.png", tall: true },
  { src: "/shirts/shirt1/backshirts.png", tall: false },
];

export default function InstagramGallery() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const xLeft = useTransform(scrollYProgress, [0, 1], ["0%", "-5%"]);
  const xRight = useTransform(scrollYProgress, [0, 1], ["0%", "5%"]);

  return (
    <section ref={sectionRef} className="w-full py-20 md:py-28 px-6 md:px-16 lg:px-24 overflow-hidden">
      {/* Header */}
      <motion.div
        className="flex items-end justify-between mb-10 md:mb-14"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
      >
        <div>
          <p className="text-xs md:text-sm uppercase tracking-[0.3em] text-black/40 font-light mb-4">
            Follow Us
          </p>
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-thin tracking-tight text-black">
            Campaign
          </h2>
        </div>
        <motion.p
          className="hidden md:block text-sm tracking-[0.2em] uppercase text-black/40 font-light"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
        >
          @goofz
        </motion.p>
      </motion.div>

      {/* Gallery with parallax rows */}
      <div className="space-y-4">
        {/* Top row - moves left on scroll */}
        <motion.div className="flex gap-4" style={{ x: xLeft }}>
          {campaignImages.slice(0, 4).map((image, index) => (
            <motion.div
              key={index}
              className="relative flex-shrink-0 w-[280px] md:w-[350px] overflow-hidden rounded-xl group cursor-pointer"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className={`relative w-full ${image.tall ? "aspect-[3/4]" : "aspect-square"} bg-gray-50`}>
                <Image
                  src={image.src}
                  alt={`Campaign ${index + 1}`}
                  fill
                  className="object-cover transition-transform duration-1000 ease-out group-hover:scale-110"
                  sizes="350px"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-500" />
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom row - moves right on scroll */}
        <motion.div className="flex gap-4" style={{ x: xRight }}>
          {campaignImages.slice(4).map((image, index) => (
            <motion.div
              key={index}
              className="relative flex-shrink-0 w-[280px] md:w-[350px] overflow-hidden rounded-xl group cursor-pointer"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 + index * 0.1, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className={`relative w-full ${image.tall ? "aspect-[3/4]" : "aspect-square"} bg-gray-50`}>
                <Image
                  src={image.src}
                  alt={`Campaign ${index + 5}`}
                  fill
                  className="object-cover transition-transform duration-1000 ease-out group-hover:scale-110"
                  sizes="350px"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-500" />
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
