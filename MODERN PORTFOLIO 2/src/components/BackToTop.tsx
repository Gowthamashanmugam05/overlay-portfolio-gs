"use client";

import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { ArrowUp } from "lucide-react";
import { useState } from "react";

export default function BackToTop() {
  const [isVisible, setIsVisible] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    if (latest > 500) {
      setIsVisible(true);
    } else {
      setIsVisible(false);
    }
  });

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <motion.button
      initial={{ opacity: 0, scale: 0 }}
      animate={{ 
        opacity: isVisible ? 1 : 0, 
        scale: isVisible ? 1 : 0,
        y: isVisible ? 0 : 20
      }}
      onClick={scrollToTop}
      className="fixed right-6 bottom-28 md:right-8 md:bottom-8 z-50 p-2.5 md:p-4 bg-white/5 hover:bg-white/10 backdrop-blur-2xl border border-white/10 rounded-full text-white transition-all group shadow-2xl"
      aria-label="Back to Top"
    >
      <ArrowUp className="w-4 h-4 md:w-6 md:h-6 group-hover:-translate-y-1 transition-transform" />
    </motion.button>
  );
}
