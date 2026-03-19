"use client";

import { RefObject } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

interface FinalCTAProps {
  containerRef: RefObject<HTMLElement>;
}

export default function FinalCTA({ containerRef }: FinalCTAProps) {
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Fade in at 93–98%, remain visible — no fade-out.
  const opacity = useTransform(scrollYProgress, [0.93, 0.98], [0, 1]);
  const y = useTransform(scrollYProgress, [0.93, 0.98], [40, 0]);

  return (
    <motion.div
      style={{ opacity, y }}
      className="absolute bottom-16 left-[8%] flex flex-col items-start gap-4 z-20 pointer-events-none max-w-sm"
    >
      <h2 className="font-serif font-medium tracking-wide text-white/90 text-4xl md:text-5xl text-left">
        Find your identity
      </h2>
      <p className="font-sans font-light leading-relaxed text-white/70 base md:text-xl text-left whitespace-pre-line">
        {`more than streetwear.\nA statement.`}
      </p>
      <a
        href="/shop"
        className="pointer-events-auto mt-4 rounded-full bg-white font-sans font-medium tracking-widest text-black transition-transform hover:scale-105 inline-flex items-center justify-center px-10 py-3 text-sm"
      >
        Explore Collection
      </a>
    </motion.div>
  );
}
