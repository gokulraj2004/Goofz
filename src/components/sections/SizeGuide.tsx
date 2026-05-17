"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const sizes = [
  { size: "S", chest: 38, length: 27, shoulder: 17 },
  { size: "M", chest: 40, length: 28, shoulder: 18 },
  { size: "L", chest: 42, length: 29, shoulder: 19 },
  { size: "XL", chest: 44, length: 30, shoulder: 20 },
  { size: "XXL", chest: 46, length: 31, shoulder: 21 },
];

export default function SizeGuide() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="py-6">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 text-sm text-gray-700 hover:text-black transition-colors"
      >
        <span>Size Guide</span>
        <motion.span
          animate={{ rotate: isOpen ? 45 : 0 }}
          transition={{ duration: 0.3 }}
          className="text-lg leading-none"
        >
          +
        </motion.span>
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <div className="pt-6">
              <table className="w-full text-sm text-left">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="py-3 px-4 font-medium text-gray-500">
                      Size
                    </th>
                    <th className="py-3 px-4 font-medium text-gray-500">
                      Chest (in)
                    </th>
                    <th className="py-3 px-4 font-medium text-gray-500">
                      Length (in)
                    </th>
                    <th className="py-3 px-4 font-medium text-gray-500">
                      Shoulder (in)
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {sizes.map((row) => (
                    <tr
                      key={row.size}
                      className="border-b border-gray-100 last:border-0"
                    >
                      <td className="py-3 px-4 font-medium">{row.size}</td>
                      <td className="py-3 px-4 text-gray-600">{row.chest}</td>
                      <td className="py-3 px-4 text-gray-600">{row.length}</td>
                      <td className="py-3 px-4 text-gray-600">
                        {row.shoulder}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
