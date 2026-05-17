"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { useCart } from "@/lib/cart-context";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { openCart, totalItems } = useCart();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "Collection", href: "#collection" },
    { label: "Experience", href: "#experience" },
    { label: "About", href: "#about" },
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const id = href.replace("#", "");
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
    setMobileOpen(false);
  };

  return (
    <motion.nav
      className="fixed top-0 left-0 right-0 z-[1000] px-6 md:px-12 py-5 flex items-center justify-between transition-all duration-500"
      style={{
        backgroundColor: scrolled
          ? "rgba(255, 255, 255, 0.85)"
          : "transparent",
        backdropFilter: scrolled ? "blur(20px) saturate(180%)" : "none",
        WebkitBackdropFilter: scrolled ? "blur(20px) saturate(180%)" : "none",
        borderBottom: scrolled
          ? "1px solid rgba(0, 0, 0, 0.05)"
          : "1px solid transparent",
      }}
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, delay: 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
    >
      {/* Logo */}
      <a
        href="/"
        className="relative"
        onClick={(e) => {
          e.preventDefault();
          window.scrollTo({ top: 0, behavior: "smooth" });
        }}
      >
        <span className="text-base md:text-lg font-light tracking-[0.35em] uppercase text-black select-none">
          GOOFZ
        </span>
      </a>

      {/* Desktop Navigation Links */}
      <div className="hidden md:flex items-center gap-10">
        {navLinks.map((link) => (
          <motion.a
            key={link.label}
            href={link.href}
            onClick={(e) => handleNavClick(e, link.href)}
            className="text-sm tracking-[0.2em] uppercase text-black/70 hover:text-black transition-colors duration-300 relative"
            whileHover={{ y: -1 }}
            transition={{ duration: 0.2 }}
          >
            {link.label}
            <motion.span
              className="absolute -bottom-1 left-0 h-[0.5px] bg-black"
              initial={{ width: 0 }}
              whileHover={{ width: "100%" }}
              transition={{ duration: 0.3 }}
            />
          </motion.a>
        ))}

        {/* Cart Icon */}
        <motion.button
          className="relative ml-4"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          aria-label="Cart"
          onClick={openCart}
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="text-black/80"
          >
            <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
            <line x1="3" y1="6" x2="21" y2="6" />
            <path d="M16 10a4 4 0 0 1-8 0" />
          </svg>
          {totalItems > 0 && (
            <motion.span
              className="absolute -top-2 -right-2 w-4 h-4 bg-black text-white text-[9px] flex items-center justify-center rounded-full font-light"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 500, damping: 25 }}
            >
              {totalItems}
            </motion.span>
          )}
        </motion.button>
      </div>

      {/* Mobile Menu Button */}
      <div className="md:hidden flex items-center gap-4">
        {/* Mobile Cart */}
        <motion.button
          whileTap={{ scale: 0.9 }}
          aria-label="Cart"
          onClick={openCart}
          className="relative"
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="text-black/80"
          >
            <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
            <line x1="3" y1="6" x2="21" y2="6" />
            <path d="M16 10a4 4 0 0 1-8 0" />
          </svg>
          {totalItems > 0 && (
            <span className="absolute -top-2 -right-2 w-4 h-4 bg-black text-white text-[9px] flex items-center justify-center rounded-full font-light">
              {totalItems}
            </span>
          )}
        </motion.button>

        {/* Hamburger */}
        <motion.button
          className="flex flex-col gap-1.5"
          whileTap={{ scale: 0.9 }}
          aria-label="Menu"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          <span className={`w-5 h-[0.5px] bg-black transition-transform duration-300 ${mobileOpen ? "rotate-45 translate-y-[4px]" : ""}`} />
          <span className={`w-3.5 h-[0.5px] bg-black transition-all duration-300 ${mobileOpen ? "opacity-0" : ""}`} />
          <span className={`w-5 h-[0.5px] bg-black transition-transform duration-300 ${mobileOpen ? "-rotate-45 -translate-y-[4px]" : ""}`} />
        </motion.button>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <motion.div
          className="absolute top-full left-0 right-0 bg-white/95 backdrop-blur-xl border-b border-black/5 py-8 px-6 flex flex-col gap-6 md:hidden"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              className="text-sm tracking-[0.2em] uppercase text-black/70 hover:text-black transition-colors duration-300"
            >
              {link.label}
            </a>
          ))}
        </motion.div>
      )}
    </motion.nav>
  );
}
