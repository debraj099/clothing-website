"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

interface PreloaderProps {
  onLoadComplete: () => void;
  totalFrames: number;
  framePaths: string[];
}

export default function Preloader({
  onLoadComplete,
  totalFrames,
  framePaths,
}: PreloaderProps) {
  const [loadedFrames, setLoadedFrames] = useState(0);

  useEffect(() => {
    let loadedCount = 0;

    const loadFrame = (src: string) => {
      return new Promise<void>((resolve) => {
        const img = new Image();
        img.src = src;
        img.onload = () => {
          loadedCount++;
          setLoadedFrames(loadedCount);
          resolve();
        };
        img.onerror = () => {
          console.warn(`Failed to preload frame: ${src}`);
          loadedCount++;
          setLoadedFrames(loadedCount);
          resolve(); // Resolve anyway to not completely block the app on 1 bad frame
        };
      });
    };

    const preloadAll = async () => {
      // Chunking map to prevent total browser lockup on slow connections
      const chunkSize = 20;
      for (let i = 0; i < framePaths.length; i += chunkSize) {
        const chunk = framePaths.slice(i, i + chunkSize);
        await Promise.all(chunk.map((src) => loadFrame(src)));
      }
      
      // Artificial slight delay to ensure the progress bar hits 100% visibly
      setTimeout(() => {
        onLoadComplete();
      }, 500);
    };

    preloadAll();
  }, [framePaths, onLoadComplete]);

  const progressPercentage = Math.round((loadedFrames / totalFrames) * 100);

  const getProgressString = (percentage: number) => {
    const totalBlocks = 20;
    const filledBlocks = Math.round((percentage / 100) * totalBlocks);
    const filledStr = "█".repeat(filledBlocks);
    const emptyStr = "░".repeat(Math.max(0, totalBlocks - filledBlocks));
    return `${filledStr}${emptyStr} ${percentage}%`;
  };

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 1, ease: "easeInOut" }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black text-white"
    >
      <div className="flex flex-col items-center space-y-6">
        <h1 className="font-serif text-3xl font-light tracking-wide text-white/90">
          Loading Collection
        </h1>
        <div className="font-mono text-sm tracking-[0.2em] text-white/50">
          {getProgressString(progressPercentage)}
        </div>
      </div>
    </motion.div>
  );
}
