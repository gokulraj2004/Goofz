"use client";

import { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { getProductById } from "@/lib/products";
import { useCart } from "@/lib/cart-context";
import Navbar from "@/components/ui/Navbar";
import CartSidebar from "@/components/ui/CartSidebar";
import SizeGuide from "@/components/sections/SizeGuide";

export default function ProductPage() {
  const params = useParams();
  const router = useRouter();
  const { addItem } = useCart();

  const id = params.id as string;
  const product = getProductById(id);

  const [selectedImage, setSelectedImage] = useState<"front" | "back">("front");
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [sizeError, setSizeError] = useState(false);

  if (!product) {
    return (
      <>
        <Navbar />
        <div className="min-h-screen flex items-center justify-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <h1 className="text-3xl font-thin tracking-tight mb-4">
              Product not found
            </h1>
            <p className="text-gray-500 font-light mb-8">
              The product you&apos;re looking for doesn&apos;t exist.
            </p>
            <button
              onClick={() => router.push("/")}
              className="text-sm font-light underline underline-offset-4 hover:opacity-70 transition-opacity"
            >
              ← Back to collection
            </button>
          </motion.div>
        </div>
      </>
    );
  }

  const currentImage =
    selectedImage === "front" ? product.frontImage : product.backImage;

  const handleAddToBag = () => {
    if (!selectedSize) {
      setSizeError(true);
      return;
    }
    setSizeError(false);
    addItem(product, selectedSize);
  };

  return (
    <>
      <Navbar />
      <CartSidebar />
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="min-h-screen pt-20"
      >
        <div className="flex flex-col lg:flex-row min-h-[calc(100vh-5rem)]">
          {/* LEFT SIDE - Product Images */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="w-full lg:w-1/2 bg-[#f8f8f8] flex flex-col items-center justify-center p-8 lg:p-12"
          >
            {/* Main Image */}
            <div className="relative w-full max-w-lg aspect-[3/4] mb-6">
              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedImage}
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.4, ease: "easeInOut" }}
                  className="absolute inset-0"
                >
                  <Image
                    src={currentImage}
                    alt={`${product.name} - ${selectedImage}`}
                    fill
                    className="object-cover rounded-sm"
                    priority
                  />
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Thumbnail Row */}
            <div className="flex gap-3">
              <button
                onClick={() => setSelectedImage("front")}
                className={`relative w-16 h-20 rounded-sm overflow-hidden border-2 transition-all duration-300 ${
                  selectedImage === "front"
                    ? "border-black"
                    : "border-transparent hover:border-gray-300"
                }`}
              >
                <Image
                  src={product.frontImage}
                  alt={`${product.name} front`}
                  fill
                  className="object-cover"
                />
              </button>
              <button
                onClick={() => setSelectedImage("back")}
                className={`relative w-16 h-20 rounded-sm overflow-hidden border-2 transition-all duration-300 ${
                  selectedImage === "back"
                    ? "border-black"
                    : "border-transparent hover:border-gray-300"
                }`}
              >
                <Image
                  src={product.backImage}
                  alt={`${product.name} back`}
                  fill
                  className="object-cover"
                />
              </button>
            </div>
          </motion.div>

          {/* RIGHT SIDE - Product Info */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="w-full lg:w-1/2 flex flex-col justify-center p-8 lg:p-16 xl:p-24"
          >
            {/* Back Button */}
            <button
              onClick={() => router.push("/")}
              className="text-sm font-light text-gray-500 hover:text-black transition-colors mb-10 self-start"
            >
              ← Back to collection
            </button>

            {/* Product Name */}
            <h1 className="text-4xl lg:text-5xl font-thin tracking-tight mb-4">
              {product.name}
            </h1>

            {/* Price */}
            <p className="text-2xl font-light mb-6">${product.price}</p>

            {/* Description */}
            <p className="text-gray-500 font-light leading-relaxed mb-10">
              {product.description}
            </p>

            {/* Size Selector */}
            <div className="mb-8">
              <p className="text-sm font-light uppercase tracking-widest mb-4 text-gray-700">
                Size
              </p>
              <div className="flex gap-3 flex-wrap">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => {
                      setSelectedSize(size);
                      setSizeError(false);
                    }}
                    className={`w-14 h-14 rounded-full text-sm font-light transition-all duration-300 ${
                      selectedSize === size
                        ? "bg-black text-white"
                        : "border border-gray-300 text-gray-700 hover:border-black"
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
              {sizeError && (
                <motion.p
                  initial={{ opacity: 0, y: -5 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-red-500 text-sm font-light mt-3"
                >
                  Please select a size
                </motion.p>
              )}
            </div>

            {/* Size Guide */}
            <div className="mb-8">
              <SizeGuide />
            </div>

            {/* Add to Bag Button */}
            <motion.button
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleAddToBag}
              className="w-full bg-black text-white rounded-full py-5 text-sm font-light uppercase tracking-widest hover:bg-gray-900 transition-colors mb-10"
            >
              Add to Bag
            </motion.button>

            {/* Product Details */}
            <div className="border-t border-gray-200 pt-8 space-y-4">
              <h3 className="text-sm font-light uppercase tracking-widest text-gray-700 mb-4">
                Product Details
              </h3>
              <div className="space-y-3 text-sm font-light text-gray-600">
                <div className="flex justify-between">
                  <span>Fabric</span>
                  <span>100% Premium Organic Cotton</span>
                </div>
                <div className="flex justify-between">
                  <span>Fit</span>
                  <span>Regular fit, true to size</span>
                </div>
                <div className="flex justify-between">
                  <span>Care</span>
                  <span>Machine wash cold, hang dry</span>
                </div>
              </div>
            </div>

            {/* Free Shipping Note */}
            <div className="mt-8 pt-6 border-t border-gray-200">
              <p className="text-sm font-light text-gray-500 text-center">
                Free shipping & returns on all orders
              </p>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </>
  );
}
