"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface ButtonProps {
  children: ReactNode;
  variant?: "primary" | "outline" | "white" | "white-outline";
  className?: string;
  onClick?: () => void;
}

export default function Button({
  children,
  variant = "primary",
  className = "",
  onClick,
}: ButtonProps) {
  const baseStyles =
    "relative px-8 py-3.5 rounded-full text-xs tracking-[0.2em] uppercase font-light overflow-hidden transition-shadow duration-300";

  const variants = {
    primary:
      "bg-black text-white hover:shadow-[0_0_30px_rgba(0,0,0,0.3)]",
    outline:
      "bg-transparent text-black border border-black/30 hover:border-black hover:shadow-[0_0_30px_rgba(0,0,0,0.1)]",
    white:
      "bg-white text-black hover:shadow-[0_0_30px_rgba(255,255,255,0.3)]",
    "white-outline":
      "bg-transparent text-white border border-white/40 hover:border-white hover:shadow-[0_0_30px_rgba(255,255,255,0.15)]",
  };

  return (
    <motion.button
      className={`${baseStyles} ${variants[variant]} ${className}`}
      onClick={onClick}
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.97 }}
      transition={{
        type: "spring",
        stiffness: 400,
        damping: 20,
      }}
    >
      {/* Glow effect on hover */}
      <motion.span
        className="absolute inset-0 rounded-full opacity-0"
        style={{
          background:
            variant === "primary" || variant === "white"
              ? "radial-gradient(circle at center, rgba(255,255,255,0.15) 0%, transparent 70%)"
              : "radial-gradient(circle at center, rgba(255,255,255,0.08) 0%, transparent 70%)",
        }}
        whileHover={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
      />
      <span className="relative z-10">{children}</span>
    </motion.button>
  );
}
