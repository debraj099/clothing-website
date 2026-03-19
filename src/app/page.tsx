"use client";

import { useState, useMemo, useRef } from "react";
import Preloader from "@/components/Preloader";
import ProductScroll from "@/components/ProductScroll";
import NarrativeSection from "@/components/NarrativeSection";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FinalCTA from "@/components/FinalCTA";
import ScrollHint from "@/components/ScrollHint";
import { AnimatePresence } from "framer-motion";

export default function Home() {
  const [loading, setLoading] = useState(true);

  // This ref is attached to the 800vh animation wrapper div.
  // All NarrativeSections track scroll progress relative to this element
  // (same as ProductScroll's canvas), so the footer's document height
  // never bleeds into the scroll-range calculations.
  const animationContainerRef = useRef<HTMLDivElement>(null);

  // Generate the 360 frame paths sequentially
  const framePaths = useMemo(() => {
    const paths: string[] = [];
    const folders = ["1-2", "2-3", "3-4"];

    folders.forEach((folder) => {
      for (let i = 1; i <= 120; i++) {
        const frameNum = String(i).padStart(3, "0");
        paths.push(`/frames/${folder}/ezgif-frame-${frameNum}.jpg`);
      }
    });

    return paths;
  }, []);

  // Typed ref for use in NarrativeSection (accepts HTMLElement)
  const containerRef = animationContainerRef as React.RefObject<HTMLElement>;

  return (
    <main className="relative min-h-screen bg-black text-white selection:bg-white/30">
      <AnimatePresence>
        {loading && (
          <Preloader
            key="preloader"
            onLoadComplete={() => setLoading(false)}
            totalFrames={framePaths.length}
            framePaths={framePaths}
          />
        )}
      </AnimatePresence>

      {!loading && <Header />}

      {/* ─── 800vh animation container ─────────────────────────────────────
          The ref lets NarrativeSections track this element's scroll progress
          rather than the full document, so the footer never shifts the ranges. */}
      {!loading && <ScrollHint />}

      <div
        ref={animationContainerRef}
        className={loading ? "fixed inset-0 overflow-hidden" : ""}
      >
        <ProductScroll framePaths={framePaths}>
          {/* FinalCTA lives INSIDE the sticky canvas div so it scrolls up
              with the hoodie when the 800vh section ends.
              Only rendered after loading to prevent useScroll flash. */}
          {!loading && <FinalCTA containerRef={animationContainerRef as React.RefObject<HTMLElement>} />}
        </ProductScroll>

        {/* BRAND INTRO (0 – 15%) */}
        <NarrativeSection
          containerRef={containerRef}
          scrollRange={[0, 0.15]}
          alignment="left"
          headline="Streetwear Built for Identity"
          description={`Fashion is more than clothing.\nIt reflects personality, culture,\nand the stories we carry.`}
        />

        {/* ARCHANGEL (15 – 28%) */}
        <NarrativeSection
          containerRef={containerRef}
          scrollRange={[0.15, 0.28]}
          alignment="right"
          headline="ARCHANGEL HOODIE"
          description={`A symbol of strength and protection.\nThe Archangel hoodie features powerful\nwinged artwork representing courage,\nfreedom, and fearless individuality.`}
        />

        {/* CELESTIAL (45 – 55%) */}
        <NarrativeSection
          containerRef={containerRef}
          scrollRange={[0.45, 0.55]}
          alignment="right"
          headline="CELESTIAL HOODIE"
          description={`A white canvas of cosmic inspiration.\nThe Celestial hoodie blends minimal design\nwith limitless creativity and infinite possibilities.`}
        />

        {/* BLAST (70 – 80%) */}
        <NarrativeSection
          containerRef={containerRef}
          scrollRange={[0.70, 0.80]}
          alignment="left"
          headline="BLAST HOODIE"
          description={`Inspired by underground street culture,\nthe Blast hoodie captures the raw energy\nof graffiti, rebellion, and creative expression.`}
        />

        {/* ECLIPSE – placeholder (90 – 95%): empty, just holds space in timeline */}
        <NarrativeSection
          containerRef={containerRef}
          scrollRange={[0.90, 0.95]}
          alignment="center"
          headline=""
          description=""
        />

        {/* ECLIPSE text overlay (90 – 94%) */}
        <div className="absolute inset-0 pointer-events-none z-20">
          <NarrativeSection
            containerRef={containerRef}
            scrollRange={[0.90, 0.94]}
            alignment="left"
            headline="ECLIPSE HOODIE"
            description={`A masterclass in tech-wear aesthetics.\nThe Eclipse hoodie offers unparalleled structure\nand a stealth-inspired silhouette for the modern era.`}
          />
        </div>
      </div>

      {/* ─── Footer ────────────────────────────────────────────────────────
          Sits outside the animation container in normal document flow.
          It only becomes visible once the user has scrolled past the full
          800vh section — i.e., after every transition is complete. */}
      {!loading && <Footer />}
    </main>
  );
}
