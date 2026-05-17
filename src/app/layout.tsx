import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/lib/cart-context";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500"],
});

export const metadata: Metadata = {
  title: "Goofz | Luxury Floral Fashion",
  description:
    "Discover exquisite floral-inspired luxury fashion at Goofz. Premium collections featuring elegant designs, timeless craftsmanship, and sophisticated aesthetics for the modern generation.",
  keywords: [
    "luxury fashion",
    "floral fashion",
    "premium clothing",
    "designer shirts",
    "floral shirts",
    "Goofz",
    "Gen Z fashion",
    "minimal luxury",
    "high-end streetwear",
  ],
  openGraph: {
    title: "Goofz | Luxury Floral Fashion",
    description: "Where Art Meets Fashion. Premium floral shirts crafted for the modern generation.",
    siteName: "Goofz",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Goofz | Luxury Floral Fashion",
    description: "Where Art Meets Fashion. Premium floral shirts crafted for the modern generation.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} antialiased`}>
      <body className="min-h-screen bg-white text-black font-[var(--font-inter)]">
        <CartProvider>
          {children}
        </CartProvider>
      </body>
    </html>
  );
}
