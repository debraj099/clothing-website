"use client";

import { RefObject } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

interface NarrativeSectionProps {
  scrollRange: [number, number];
  alignment: "left" | "center" | "right";
  headline: string;
  description: string;
  buttonText?: string;
  href?: string;
  containerRef?: RefObject<HTMLElement>;
  /** When true the section fades in but never fades out — it stays visible
   *  at the end of the scroll section and scrolls up with the page. */
  persistent?: boolean;
}

export default function NarrativeSection({
  scrollRange,
  alignment,
  headline,
  description,
  buttonText,
  href,
  containerRef,
  persistent = false,
}: NarrativeSectionProps) {
  // When a containerRef is provided, track THAT element's scroll progress
  // (same source as ProductScroll's canvas). This keeps NarrativeSections
  // immune to changes in total document height (e.g. the footer being added).
  const { scrollYProgress } = useScroll(
    containerRef
      ? { target: containerRef, offset: ["start start", "end end"] }
      : {}
  );

  // Opacity: fade in at start of range, fade out at end of range
  // e.g. [0, 0.15] -> Fade in 0->0.05, hold, fade out 0.1->0.15
  const rangeLength = scrollRange[1] - scrollRange[0];
  const fadeEdge = rangeLength * 0.2; // 20% of the range is spent fading

  const opacity = useTransform(
    scrollYProgress,
    [
      scrollRange[0],
      scrollRange[0] + fadeEdge,
      scrollRange[1] - fadeEdge,
      scrollRange[1]
    ],
    // persistent: stays visible at 1 after fading in (no fade-out)
    persistent ? [0, 1, 1, 1] : [0, 1, 1, 0]
  );

  const yOffset = useTransform(
    scrollYProgress,
    [
      scrollRange[0],
      scrollRange[0] + fadeEdge,
      scrollRange[1] - fadeEdge,
      scrollRange[1]
    ],
    // persistent: no upward exit drift either
    persistent ? [50, 0, 0, 0] : [50, 0, 0, -50]
  );

  const getAlignmentClass = () => {
    switch (alignment) {
      case "left":
        return "items-start text-left left-[10%]";
      case "right":
        return "items-end text-right right-[10%]";
      case "center":
        return "items-center text-center left-1/2 -translate-x-1/2";
    }
  };

  const isFinalSection = headline.toLowerCase() === "find your identity";

  return (
    <motion.div
      style={{ opacity, y: yOffset }}
      className={`fixed top-1/2 flex -translate-y-1/2 flex-col gap-6 md:w-[600px] w-[90%] z-20 pointer-events-none ${getAlignmentClass()}`}
    >
      <h2 className={`font-serif font-medium tracking-wide text-white/90 ${isFinalSection ? 'text-4xl md:text-5xl' : 'text-4xl md:text-6xl'}`}>
        {headline}
      </h2>
      <p className={`font-sans font-light leading-relaxed text-white/70 whitespace-pre-line ${isFinalSection ? 'text-base md:text-xl' : 'text-lg md:text-xl'}`}>
        {description}
      </p>
      {buttonText && href ? (
        <a 
          href={href}
          className={`relative z-50 pointer-events-auto rounded-full bg-white font-sans font-medium tracking-widest text-black transition-transform hover:scale-105 inline-flex items-center justify-center ${isFinalSection ? 'mt-8 px-12 py-4 text-base' : 'mt-4 px-8 py-3 text-sm'}`}
        >
          {buttonText}
        </a>
      ) : buttonText ? (
        <button className={`relative z-50 pointer-events-auto rounded-full bg-white font-sans font-medium tracking-widest text-black transition-transform hover:scale-105 ${isFinalSection ? 'mt-8 px-12 py-4 text-base' : 'mt-4 px-8 py-3 text-sm'}`}>
          {buttonText}
        </button>
      ) : null}
    </motion.div>
  );
}
