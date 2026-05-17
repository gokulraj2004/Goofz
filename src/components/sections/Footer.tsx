"use client";

import { motion } from "framer-motion";

const links = [
  { label: "Collection", href: "#collection" },
  { label: "Experience", href: "#experience" },
  { label: "About", href: "#about" },
];

export default function Footer() {
  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const id = href.replace("#", "");
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="w-full pt-20 pb-10 px-6 md:px-16 lg:px-24 border-t border-black/5 bg-gradient-to-b from-white to-gray-50/50">
      <motion.div
        className="max-w-7xl mx-auto"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
      >
        {/* Brand */}
        <motion.div
          className="mb-10 md:mb-14"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
        >
          <h2 className="text-6xl md:text-8xl lg:text-9xl font-thin tracking-[0.2em] text-black/80">
            GOOFZ
          </h2>
          <p className="mt-4 text-base font-light tracking-[0.15em] uppercase text-black/30">
            Luxury Floral Fashion
          </p>
        </motion.div>

        {/* Links and info */}
        <motion.div
          className="flex flex-col md:flex-row justify-between items-start md:items-end gap-12"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          {/* Navigation links */}
          <nav className="flex flex-wrap gap-8">
            {links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="text-base font-light text-black/40 hover:text-black/70 transition-colors duration-300 tracking-wide"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Social */}
          <div className="flex gap-6">
            <a
              href="#"
              className="text-xs font-light text-black/30 hover:text-black/60 transition-colors duration-300 tracking-widest uppercase"
            >
              Instagram
            </a>
            <a
              href="#"
              className="text-xs font-light text-black/30 hover:text-black/60 transition-colors duration-300 tracking-widest uppercase"
            >
              Twitter
            </a>
            <a
              href="#"
              className="text-xs font-light text-black/30 hover:text-black/60 transition-colors duration-300 tracking-widest uppercase"
            >
              Pinterest
            </a>
          </div>
        </motion.div>

        {/* Copyright */}
        <motion.div
          className="mt-12 pt-6 border-t border-black/5"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <p className="text-sm font-light text-black/25 tracking-wide">
            &copy; {new Date().getFullYear()} Goofz. All rights reserved.
          </p>
        </motion.div>
      </motion.div>
    </footer>
  );
}
