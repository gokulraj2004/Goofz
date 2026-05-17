export interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
  frontImage: string;
  backImage: string;
  sizes: string[];
  color: string;
  category: string;
}

export const products: Product[] = [
  {
    id: "midnight-bloom",
    name: "Midnight Bloom",
    price: 219,
    description: "Deep indigo florals on premium organic cotton. A nocturnal garden captured in fabric.",
    frontImage: "/shirts/shirt1/52f305dc-99d0-45d4-bf98-564d1ec28a44.png",
    backImage: "/shirts/shirt1/backshirts.png",
    sizes: ["S", "M", "L", "XL"],
    color: "Indigo",
    category: "Vintage Floral",
  },
  {
    id: "ivory-garden",
    name: "Ivory Garden",
    price: 189,
    description: "Delicate botanical prints on ivory silk-blend. Understated elegance for the modern man.",
    frontImage: "/shirts/shirt2/shirt2front.png",
    backImage: "/shirts/shirt2/ChatGPT Image May 17, 2026, 04_09_02 PM.png",
    sizes: ["S", "M", "L", "XL", "XXL"],
    color: "Ivory",
    category: "Minimal Floral",
  },
  {
    id: "sage-whisper",
    name: "Sage Whisper",
    price: 199,
    description: "Muted sage tones with whispered floral motifs. Nature's quiet luxury.",
    frontImage: "/shirts/shirt3/ChatGPT Image May 17, 2026, 04_22_42 PM.png",
    backImage: "/shirts/shirt3/ChatGPT Image May 17, 2026, 04_22_42 PM213.png",
    sizes: ["S", "M", "L", "XL"],
    color: "Sage",
    category: "Minimal Floral",
  },
  {
    id: "rose-dusk",
    name: "Rose Dusk",
    price: 239,
    description: "Sunset rose hues meeting twilight. Where romance meets contemporary edge.",
    frontImage: "/shirts/shirt4/ChatGPT Image May 17, 2026, 04_25_37 PM.png",
    backImage: "/shirts/shirt4/ChatGPT Image May 17, 2026, 04_25_37 PMqw.png",
    sizes: ["M", "L", "XL", "XXL"],
    color: "Rose",
    category: "Vintage Floral",
  },
  {
    id: "pearl-orchid",
    name: "Pearl Orchid",
    price: 249,
    description: "Pearl-white base with hand-drawn orchid illustrations. Our most luxurious piece.",
    frontImage: "/shirts/shirt5/ChatGPT Image May 17, 2026, 04_28_21 PM.png",
    backImage: "/shirts/shirt5/123234.png",
    sizes: ["S", "M", "L", "XL"],
    color: "Pearl",
    category: "Premium",
  },
  {
    id: "noir-petal",
    name: "Noir Petal",
    price: 229,
    description: "Monochrome floral on deep black. Bold, refined, unapologetic.",
    frontImage: "/shirts/shirt6/shirt3.png",
    backImage: "/shirts/shirt6/shirt3_back.png",
    sizes: ["S", "M", "L", "XL", "XXL"],
    color: "Black",
    category: "Monochrome Floral",
  },
  {
    id: "dusk-floral",
    name: "Dusk Floral",
    price: 209,
    description: "Golden hour captured in cotton. Warm dusk tones with flowing floral patterns.",
    frontImage: "/shirts/shirt7/ChatGPT Image May 17, 2026, 04_37_29 PM.png",
    backImage: "/shirts/shirt7/ChatGPT Image May 17, 2026, 04_37_29 PM12.png",
    sizes: ["S", "M", "L", "XL"],
    color: "Gold",
    category: "Vintage Floral",
  },
];

export function getProductById(id: string): Product | undefined {
  return products.find((p) => p.id === id);
}
