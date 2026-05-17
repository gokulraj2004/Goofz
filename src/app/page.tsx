"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import LoadingScreen from "@/components/ui/LoadingScreen";
import CustomCursor from "@/components/ui/CustomCursor";
import Navbar from "@/components/ui/Navbar";
import CartSidebar from "@/components/ui/CartSidebar";
import SmoothScrollProvider from "@/components/providers/SmoothScrollProvider";
import HeroSection from "@/components/sections/HeroSection";
import FeaturedCollection from "@/components/sections/FeaturedCollection";
import AboutSection from "@/components/sections/AboutSection";
import InstagramGallery from "@/components/sections/InstagramGallery";
import Testimonials from "@/components/sections/Testimonials";
import Newsletter from "@/components/sections/Newsletter";
import BrandVideo from "@/components/sections/BrandVideo";
import Footer from "@/components/sections/Footer";

// Lazy load heavy 3D section
const ProductExperience = dynamic(
  () => import("@/components/sections/ProductExperience"),
  { ssr: false }
);

export default function Home() {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <>
      {isLoading && <LoadingScreen onComplete={() => setIsLoading(false)} />}
      <CustomCursor />
      <Navbar />
      <CartSidebar />
      <SmoothScrollProvider>
        <main className="relative overflow-hidden">
          <HeroSection />
          <FeaturedCollection />
          <BrandVideo />
          {!isLoading && <ProductExperience />}
          <Testimonials />
          <AboutSection />
          <Newsletter />
          <InstagramGallery />
        </main>
        <Footer />
      </SmoothScrollProvider>
    </>
  );
}
