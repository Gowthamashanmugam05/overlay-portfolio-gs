"use client";

import { useEffect, useState } from "react";
import { motion, useSpring, useMotionValue, AnimatePresence } from "framer-motion";

export default function CustomCursor() {
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  // Smooth springs for different layers to create an organic, lagging effect
  const innerSpring = { damping: 20, stiffness: 250 };
  const outerSpring = { damping: 30, stiffness: 120 };
  const glowSpring = { damping: 40, stiffness: 80 };

  const xInner = useSpring(cursorX, innerSpring);
  const yInner = useSpring(cursorY, innerSpring);
  const xOuter = useSpring(cursorX, outerSpring);
  const yOuter = useSpring(cursorY, outerSpring);
  const xGlow = useSpring(cursorX, glowSpring);
  const yGlow = useSpring(cursorY, glowSpring);

  const [isHovering, setIsHovering] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setMounted(true);
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  useEffect(() => {
    if (isMobile || !mounted) return;

    const moveCursor = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      if (!isVisible) setIsVisible(true);
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (
        target.tagName === "A" ||
        target.tagName === "BUTTON" ||
        target.closest(".hover-target") ||
        target.closest("button") ||
        target.closest("a")
      ) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };

    window.addEventListener("mousemove", moveCursor);
    window.addEventListener("mouseover", handleMouseOver);

    return () => {
      window.removeEventListener("mousemove", moveCursor);
      window.removeEventListener("mouseover", handleMouseOver);
    };
  }, [isMobile, mounted, cursorX, cursorY, isVisible]);

  if (!mounted || isMobile) return null;

  return (
    <div className={`fixed inset-0 pointer-events-none z-[9999] hidden md:block transition-opacity duration-700 ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
      
      {/* 1. Background Glow Trail (Heaviest Lag) */}
      <motion.div
        className="fixed top-0 left-0 w-32 h-32 bg-purple-600/10 blur-[60px] rounded-full"
        style={{
          x: xGlow,
          y: yGlow,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          scale: isHovering ? 1.4 : 1,
        }}
      />

      {/* 2. Glassmorphic Outer Ring (Medium Lag) */}
      <motion.div
        className="fixed top-0 left-0 w-8 h-8 border border-white/20 bg-white/5 backdrop-blur-[1px] rounded-full"
        style={{
          x: xOuter,
          y: yOuter,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          scale: isHovering ? 1.4 : 1,
          borderColor: isHovering ? "rgba(168, 85, 247, 0.4)" : "rgba(255, 255, 255, 0.2)",
          backgroundColor: isHovering ? "rgba(168, 85, 247, 0.05)" : "rgba(255, 255, 255, 0.05)",
        }}
        transition={{ type: "spring", stiffness: 300, damping: 25 }}
      />

      {/* 3. Orbital Ring (Visible only on Hover) */}
      <AnimatePresence>
        {isHovering && (
          <motion.div
            initial={{ opacity: 0, scale: 0.5, rotate: 0 }}
            animate={{ opacity: 1, scale: 1, rotate: 360 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ 
              rotate: { repeat: Infinity, duration: 4, ease: "linear" },
              default: { duration: 0.4 }
            }}
            className="fixed top-0 left-0 w-12 h-12 border-2 border-dashed border-purple-500/30 rounded-full"
            style={{
              x: xOuter,
              y: yOuter,
              translateX: "-50%",
              translateY: "-50%",
            }}
          />
        )}
      </AnimatePresence>

      {/* 4. Core Pointer (Fastest Response) */}
      <motion.div
        className="fixed top-0 left-0 w-1.5 h-1.5 bg-white rounded-full"
        style={{
          x: xInner,
          y: yInner,
          translateX: "-50%",
          translateY: "-50%",
          mixBlendMode: isHovering ? "normal" : "difference"
        }}
        animate={{
          scale: isHovering ? 0.8 : 1,
          backgroundColor: isHovering ? "#A855F7" : "#FFFFFF",
          boxShadow: isHovering ? "0 0 15px #A855F7" : "none"
        }}
      />

      {/* 5. Center Glow Aperture (Hover Only) */}
      <motion.div
        className="fixed top-0 left-0 w-1 h-1 bg-white rounded-full blur-[1px]"
        style={{
          x: xInner,
          y: yInner,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          scale: isHovering ? 15 : 0,
          opacity: isHovering ? 0.15 : 0,
        }}
      />
    </div>
  );
}
