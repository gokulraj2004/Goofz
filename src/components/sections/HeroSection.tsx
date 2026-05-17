"use client";

import { useRef, useState, useEffect } from "react";
import { motion } from "framer-motion";
import Button from "../ui/Button";

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.2,
      delayChildren: 1.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 1,
      ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number],
    },
  },
};

export default function HeroSection() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isMuted, setIsMuted] = useState(true);

  useEffect(() => {
    // Auto-play video on mount
    if (videoRef.current) {
      videoRef.current.play().catch(() => {});
    }
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const toggleMute = () => {
    if (!videoRef.current) return;
    videoRef.current.muted = !videoRef.current.muted;
    setIsMuted(!isMuted);
  };

  return (
    <section className="relative w-full h-screen overflow-hidden">
      {/* Brand Video Background */}
      <div className="absolute inset-0 z-0">
        <video
          ref={videoRef}
          src="/video/brand-video.mp4"
          className="w-full h-full object-cover"
          loop
          muted={isMuted}
          playsInline
          autoPlay
          preload="auto"
        />
        {/* Subtle darkening overlay for contrast */}
        <div className="absolute inset-0 bg-black/20" />
      </div>

      {/* Gradient overlay for text readability */}
      <div className="absolute inset-0 z-10 bg-gradient-to-t from-black/70 via-black/20 to-transparent pointer-events-none" />

      {/* Mute toggle - top right */}
      <motion.button
        className="absolute top-24 right-6 md:right-12 z-30 w-10 h-10 rounded-full bg-white/15 backdrop-blur-md border border-white/20 flex items-center justify-center hover:bg-white/25 transition-colors"
        onClick={toggleMute}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        aria-label={isMuted ? "Unmute" : "Mute"}
      >
        {isMuted ? (
          <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
            <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
            <line x1="23" y1="9" x2="17" y2="15" />
            <line x1="17" y1="9" x2="23" y2="15" />
          </svg>
        ) : (
          <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
            <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
            <path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07" />
          </svg>
        )}
      </motion.button>

      {/* Text Overlay */}
      <motion.div
        className="absolute bottom-0 left-0 z-20 p-8 md:p-16 lg:p-24 max-w-2xl"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.h1
          className="text-7xl md:text-9xl lg:text-[10rem] font-thin tracking-tight text-white leading-[0.85] mb-6"
          variants={itemVariants}
        >
          Wear Art.
        </motion.h1>

        <motion.p
          className="text-xl md:text-2xl lg:text-3xl font-light text-white/70 tracking-wide mb-14"
          variants={itemVariants}
        >
          Luxury Floral Minimalism.
        </motion.p>

        <motion.div
          className="flex flex-col sm:flex-row gap-4 pointer-events-auto"
          variants={itemVariants}
        >
          <Button variant="white" onClick={() => scrollTo("collection")}>
            Explore Collection
          </Button>
          <Button variant="white-outline" onClick={() => scrollTo("experience")}>
            View 3D Experience
          </Button>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 right-8 md:right-12 z-20 flex flex-col items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.5 }}
      >
        <span className="text-[10px] uppercase tracking-[0.3em] text-white/50 font-light rotate-90 origin-center translate-x-4">
          Scroll
        </span>
        <motion.div
          className="w-[1px] h-12 bg-white/30"
          animate={{ scaleY: [1, 0.5, 1] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        />
      </motion.div>
    </section>
  );
}
