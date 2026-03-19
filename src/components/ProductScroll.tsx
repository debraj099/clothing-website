"use client";

import { useEffect, useRef, useState } from "react";
import { useScroll, useTransform } from "framer-motion";

interface ProductScrollProps {
  framePaths: string[];
  children?: React.ReactNode;
}

export default function ProductScroll({ framePaths, children }: ProductScrollProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [images, setImages] = useState<HTMLImageElement[]>([]);
  const [isReady, setIsReady] = useState(false);

  // Scroll mapping
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const frameIndex = useTransform(
    scrollYProgress,
    [
      0,      // Brand Intro & Archangel text shown (Frames 0)
      0.30,   // Start transition 1-2
      0.45,   // End transition 1-2 (Celestial)
      0.55,   // Start transition 2-3
      0.70,   // End transition 2-3 (Blast)
      0.80,   // Start transition 3-4
      0.90,   // End transition 3-4 (Eclipse)
      1       // Final
    ],
    [
      0,
      0,
      119,
      119,
      239,
      239,
      359,
      359
    ]
  );

  useEffect(() => {
    let loadedCount = 0;
    const loadedImages: HTMLImageElement[] = new Array(framePaths.length);

    framePaths.forEach((path, index) => {
      const img = new Image();
      img.src = path;
      img.onload = () => {
        loadedImages[index] = img;
        loadedCount++;
        if (loadedCount === framePaths.length) {
          setImages(loadedImages);
          setIsReady(true);
        }
      };
      img.onerror = () => {
        // Fallback or skip
        loadedCount++;
        if (loadedCount === framePaths.length) {
          setImages(loadedImages);
          setIsReady(true);
        }
      };
    });
  }, [framePaths]);

  useEffect(() => {
    if (!isReady || images.length === 0 || !canvasRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d", { alpha: false }); // Optimization for opaque bg
    if (!ctx) return;

    let animationFrameId: number;

    const render = () => {
      const index = Math.round(frameIndex.get());
      const image = images[index];

      if (image && image.complete && image.naturalWidth !== 0) {
        // Handle canvas sizing correctly for high DPI
        const currentWidth = canvas.clientWidth;
        const currentHeight = canvas.clientHeight;
        
        if (canvas.width !== currentWidth || canvas.height !== currentHeight) {
          canvas.width = currentWidth;
          canvas.height = currentHeight;
        }

        // 1. Draw contextual blurred background to fill black edges
        const coverScale = Math.max(
          canvas.width / image.width,
          canvas.height / image.height
        );
        const coverWidth = image.width * coverScale;
        const coverHeight = image.height * coverScale;
        const coverX = (canvas.width - coverWidth) / 2;
        const coverY = (canvas.height - coverHeight) / 2;

        ctx.fillStyle = "#000000";
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        // Apply dark blur for the background
        ctx.globalAlpha = 0.5;
        ctx.filter = "blur(50px)";
        ctx.drawImage(image, coverX, coverY, coverWidth, coverHeight);

        // Reset for foreground
        ctx.globalAlpha = 1.0;
        ctx.filter = "none";

        // 2. contain logic for centered crisp rendering
        const scale = Math.min(
          canvas.width / image.width,
          canvas.height / image.height
        );

        const renderWidth = image.width * scale;
        const renderHeight = image.height * scale;

        const x = (canvas.width - renderWidth) / 2;
        const y = (canvas.height - renderHeight) / 2;

        ctx.drawImage(image, x, y, renderWidth, renderHeight);
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, [isReady, images, frameIndex]);

  return (
    <section ref={containerRef} className="relative h-[800vh] w-full">
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        <canvas
          ref={canvasRef}
          className="h-full w-full object-cover"
        />
        {children}
      </div>
    </section>
  );
}
