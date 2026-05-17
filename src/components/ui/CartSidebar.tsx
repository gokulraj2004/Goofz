"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { useCart, CartItem } from "@/lib/cart-context";

export default function CartSidebar() {
  const {
    items,
    isOpen,
    closeCart,
    removeItem,
    updateQuantity,
    totalItems,
    totalPrice,
  } = useCart();

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[2000] bg-black/40 backdrop-blur-sm"
            onClick={closeCart}
          />

          {/* Sidebar */}
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "tween", duration: 0.4, ease: [0.25, 1, 0.5, 1] }}
            className="fixed top-0 right-0 z-[2000] h-full w-full sm:w-[420px] bg-white shadow-2xl flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-8 py-6 border-b border-gray-100">
              <div>
                <h2 className="text-lg font-light tracking-wide uppercase">
                  Your Bag
                </h2>
                <p className="text-xs text-gray-400 font-light tracking-wider mt-0.5">
                  {totalItems} {totalItems === 1 ? "item" : "items"}
                </p>
              </div>
              <button
                onClick={closeCart}
                className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-gray-50 transition-colors duration-200"
                aria-label="Close cart"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
            </div>

            {/* Items List */}
            {items.length === 0 ? (
              <div className="flex-1 flex flex-col items-center justify-center px-8">
                <p className="text-gray-400 font-light tracking-wide text-sm">
                  Your bag is empty
                </p>
                <button
                  onClick={closeCart}
                  className="mt-6 px-8 py-3 border border-gray-200 rounded-full text-xs font-light tracking-widest uppercase hover:bg-gray-50 transition-colors duration-200"
                >
                  Continue Shopping
                </button>
              </div>
            ) : (
              <div className="flex-1 overflow-y-auto px-8 py-6 space-y-6">
                {items.map((item) => (
                  <CartItemRow
                    key={`${item.product.id}-${item.size}`}
                    item={item}
                    onRemove={() => removeItem(item.product.id, item.size)}
                    onUpdateQuantity={(qty) =>
                      updateQuantity(item.product.id, item.size, qty)
                    }
                  />
                ))}
              </div>
            )}

            {/* Footer */}
            {items.length > 0 && (
              <div className="border-t border-gray-100 px-8 py-6 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-light tracking-widest uppercase text-gray-500">
                    Subtotal
                  </span>
                  <span className="text-lg font-light tracking-wide">
                    ${totalPrice.toFixed(2)}
                  </span>
                </div>
                <button className="w-full py-4 bg-black text-white rounded-full text-xs font-light tracking-widest uppercase hover:bg-gray-900 transition-colors duration-200">
                  Proceed to Checkout
                </button>
                <p className="text-center text-[10px] text-gray-400 font-light tracking-wider">
                  Free shipping on orders over $300
                </p>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}

function CartItemRow({
  item,
  onRemove,
  onUpdateQuantity,
}: {
  item: CartItem;
  onRemove: () => void;
  onUpdateQuantity: (quantity: number) => void;
}) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      className="flex gap-4"
    >
      {/* Product Image */}
      <div className="relative w-20 h-[100px] flex-shrink-0 bg-gray-50 rounded-lg overflow-hidden">
        <Image
          src={item.product.frontImage}
          alt={item.product.name}
          fill
          className="object-cover"
          sizes="80px"
        />
      </div>

      {/* Details */}
      <div className="flex-1 flex flex-col justify-between py-1">
        <div>
          <div className="flex items-start justify-between">
            <h3 className="text-sm font-light tracking-wide">
              {item.product.name}
            </h3>
            <button
              onClick={onRemove}
              className="w-5 h-5 flex items-center justify-center text-gray-300 hover:text-gray-600 transition-colors duration-200"
              aria-label="Remove item"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="12"
                height="12"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
          </div>
          <p className="text-[11px] text-gray-400 font-light tracking-wider mt-0.5">
            Size: {item.size}
          </p>
        </div>

        <div className="flex items-center justify-between">
          {/* Quantity Controls */}
          <div className="flex items-center gap-3 border border-gray-100 rounded-full px-2 py-1">
            <button
              onClick={() => onUpdateQuantity(item.quantity - 1)}
              className="w-5 h-5 flex items-center justify-center text-gray-400 hover:text-gray-800 transition-colors duration-200"
              aria-label="Decrease quantity"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="10"
                height="10"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              >
                <line x1="5" y1="12" x2="19" y2="12" />
              </svg>
            </button>
            <span className="text-xs font-light w-4 text-center">
              {item.quantity}
            </span>
            <button
              onClick={() => onUpdateQuantity(item.quantity + 1)}
              className="w-5 h-5 flex items-center justify-center text-gray-400 hover:text-gray-800 transition-colors duration-200"
              aria-label="Increase quantity"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="10"
                height="10"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              >
                <line x1="12" y1="5" x2="12" y2="19" />
                <line x1="5" y1="12" x2="19" y2="12" />
              </svg>
            </button>
          </div>

          {/* Price */}
          <span className="text-sm font-light tracking-wide">
            ${(item.product.price * item.quantity).toFixed(2)}
          </span>
        </div>
      </div>
    </motion.div>
  );
}
