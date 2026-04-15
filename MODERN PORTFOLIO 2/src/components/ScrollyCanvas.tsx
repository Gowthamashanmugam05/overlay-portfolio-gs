"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { useScroll, useTransform } from "framer-motion";

interface ScrollyCanvasProps {
  frameCount: number;
  containerRef: React.RefObject<HTMLDivElement | null>;
}

export default function ScrollyCanvas({ frameCount, containerRef }: ScrollyCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [images, setImages] = useState<HTMLImageElement[]>([]);
  const [isReady, setIsReady] = useState(false);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const currentIndex = useTransform(scrollYProgress, [0, 1], [0, frameCount - 1]);

  useEffect(() => {
    let loadedCount = 0;
    const loadedImages: HTMLImageElement[] = [];

    for (let i = 0; i < frameCount; i++) {
        const img = new Image();
        const indexStr = i.toString().padStart(3, "0");
        img.src = `/sequence/frame_${indexStr}_delay-0.066s.png`;
        
        img.onload = () => {
          loadedCount++;
          if (i === 0) {
            setImages(prev => {
              const newImages = [...prev];
              newImages[0] = img;
              return newImages;
            });
            setIsReady(true);
          }
          if (loadedCount === frameCount) setImages(loadedImages);
        };
        img.onerror = () => {
          loadedCount++;
          // Safety: If first image fails, ready up anyway
          if (i === 0) setIsReady(true);
          if (loadedCount === frameCount) setImages(loadedImages);
        };
        loadedImages.push(img);
    }
  }, [frameCount]);

  const render = useCallback((index: number) => {
    if (images[index] && canvasRef.current) {
      const canvas = canvasRef.current;
      const context = canvas.getContext("2d");
      if (!context) return;

      const img = images[index];
      const canvasWidth = canvas.width;
      const canvasHeight = canvas.height;
      
      const imgWidth = img.width;
      const imgHeight = img.height;
      
      const ratio = Math.max(canvasWidth / imgWidth, canvasHeight / imgHeight);
      const newWidth = imgWidth * ratio;
      const newHeight = imgHeight * ratio;
      const x = (canvasWidth - newWidth) / 2;
      const y = (canvasHeight - newHeight) / 2;
      
      context.clearRect(0, 0, canvasWidth, canvasHeight);
      context.imageSmoothingEnabled = true;
      context.imageSmoothingQuality = "high";
      context.drawImage(img, x, y, newWidth, newHeight);
    }
  }, [images]);

  useEffect(() => {
    const unsubscribe = currentIndex.on("change", (latest) => {
      render(Math.round(latest));
    });
    if (isReady) render(0);
    return () => unsubscribe();
  }, [images, isReady, currentIndex, render]);

  useEffect(() => {
    const handleResize = () => {
      if (canvasRef.current) {
        const dpr = window.devicePixelRatio || 1;
        const width = window.innerWidth;
        const height = window.innerHeight;
        canvasRef.current.width = width * dpr;
        canvasRef.current.height = height * dpr;
        canvasRef.current.style.width = `${width}px`;
        canvasRef.current.style.height = `${height}px`;
        render(Math.round(currentIndex.get()));
      }
    };
    window.addEventListener("resize", handleResize);
    handleResize();
    return () => window.removeEventListener("resize", handleResize);
  }, [images, isReady, render, currentIndex]);

  return (
    <div className="absolute inset-0 w-full h-full overflow-hidden text-center bg-black">
      <canvas
        ref={canvasRef}
        className="h-full w-full object-cover"
        style={{ 
          filter: "contrast(1.05) saturate(1.1) brightness(1.1)",
          opacity: isReady ? 1 : 0,
          transition: "opacity 1s ease"
        }}
      />
      <div className="noise-bg" />
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.4)_100%)]" />
    </div>
  );
}
