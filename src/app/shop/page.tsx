"use client";

import Header from "@/components/Header";
import { motion } from "framer-motion";

const products = [
  {
    id: "archangel",
    name: "Archangel Hoodie",
    price: "$140",
    description: "A symbol of strength and protection. The Archangel hoodie features powerful winged artwork representing courage, freedom, and fearless individuality. Heavyweight cotton construction with a boxy, oversized fit.",
    image: "/frames/1-2/ezgif-frame-001.jpg"
  },
  {
    id: "celestial",
    name: "Celestial Hoodie",
    price: "$150",
    description: "A white canvas of cosmic inspiration. The Celestial hoodie blends minimal design with limitless creativity and infinite possibilities.",
    image: "/frames/1-2/ezgif-frame-120.jpg"
  },
  {
    id: "blast",
    name: "Blast Hoodie",
    price: "$135",
    description: "Inspired by underground street culture, the Blast hoodie captures the raw energy of graffiti, rebellion, and creative expression. Distressed details and acid-washed finish for a lived-in aesthetic.",
    image: "/frames/2-3/ezgif-frame-120.jpg"
  },
  {
    id: "eclipse",
    name: "Eclipse Hoodie",
    price: "$145",
    description: "A masterclass in tech-wear aesthetics. The Eclipse hoodie offers unparalleled structure and a stealth-inspired silhouette for the modern era.",
    image: "/frames/3-4/ezgif-frame-120.jpg"
  }
];

export default function Shop() {
  return (
    <main className="min-h-screen bg-black text-white selection:bg-white/30 pt-32 pb-24">
      <Header />
      
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-20 text-center"
        >
          <h1 className="font-serif text-5xl md:text-7xl font-medium tracking-wide text-white/90 mb-6">
            The Collection.
          </h1>
          <p className="font-sans text-lg text-white/60 max-w-2xl mx-auto font-light">
            Every piece is designed to be a statement. Explore the current lineup of premium heavyweight streetwear.
          </p>
        </motion.div>

        <div className="flex flex-col gap-24 md:gap-32">
          {products.map((product, index) => (
            <motion.div 
              key={product.id}
              id={product.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              className="flex flex-col md:flex-row gap-8 md:gap-16 items-center scroll-mt-32"
            >
              {/* Product Image */}
              <div className="w-full md:w-1/2 aspect-square md:aspect-[4/5] relative overflow-hidden bg-white/5 rounded-3xl">
                <img 
                  src={product.image} 
                  alt={product.name}
                  className="w-full h-full object-cover mix-blend-screen opacity-90 transition-transform duration-700 hover:scale-105"
                />
              </div>

              {/* Product Info */}
              <div className="w-full md:w-1/2 flex flex-col items-start justify-center">
                <h2 className="font-serif text-3xl md:text-5xl font-medium tracking-wide text-white/90 mb-4">
                  {product.name}
                </h2>
                <div className="font-sans text-xl md:text-2xl font-light text-white/50 mb-8 pb-8 border-b border-white/10 w-full">
                  {product.price}
                </div>
                <p className="font-sans text-base md:text-lg font-light leading-relaxed text-white/70 mb-10 w-full md:max-w-md">
                  {product.description}
                </p>
                
                <button className="rounded-full bg-white px-10 py-4 font-sans text-sm font-semibold tracking-widest text-black transition-all hover:scale-105 hover:bg-white/90 w-full md:w-auto uppercase">
                  Buy Now
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </main>
  );
}
