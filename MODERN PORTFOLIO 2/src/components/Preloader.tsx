"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

export default function Preloader() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Audio logic
    const audio = new Audio("https://assets.mixkit.co/sfx/preview/mixkit-cinematic-mystery-sweep-2121.mp3");
    audio.volume = 0.4;
    
    const playAudio = () => {
      audio.play().catch(err => console.log("Audio autoplay blocked:", err));
    };

    if (isLoading) {
      document.body.style.overflow = "hidden";
      // Try to play audio on load
      playAudio();
    } else {
      document.body.style.overflow = "unset";
    }

    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 4500);

    return () => {
      clearTimeout(timer);
      document.body.style.overflow = "unset";
      audio.pause();
    };
  }, [isLoading]);

  const title = "MY PORTFOLIO";
  
  const containerVariants = {
    exit: {
      y: "-100%",
      transition: {
        duration: 1.2,
        ease: [0.76, 0, 0.24, 1] as const,
        delay: 0.5,
      },
    },
  };

  const letterVariants = {
    initial: { 
      opacity: 0, 
      y: 50,
      rotateX: -90,
      filter: "blur(10px)"
    },
    animate: (i: number) => ({
      opacity: 1,
      y: 0,
      rotateX: 0,
      filter: "blur(0px)",
      transition: {
        duration: 1,
        delay: 0.2 + (0.1 * i),
        ease: [0.215, 0.61, 0.355, 1] as const
      }
    })
  };

  return (
    <AnimatePresence mode="wait">
      {isLoading && (
        <motion.div
          key="loader"
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#000000] overflow-hidden"
          variants={containerVariants}
          exit="exit"
        >
          {/* Animated Background Elements */}
          <div className="absolute inset-0 z-0">
             {/* Scanning Line */}
            <motion.div 
              className="absolute top-0 left-0 w-full h-[1px] bg-white/10 z-10"
              animate={{ top: ["0%", "100%"] }}
              transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
            />
            
            {/* Ambient Glows - Made more subtle for pure black/white theme */}
            <motion.div 
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60vw] h-[60vw] bg-white/[0.02] blur-[150px] rounded-full"
              animate={{
                opacity: [0, 1, 0.5, 1],
                scale: [0.8, 1.1, 1],
              }}
              transition={{ duration: 4, ease: "easeInOut" }}
            />
          </div>

          <div className="relative z-10 flex flex-col items-center">
            {/* Main Title */}
            <div className="overflow-hidden mb-4 p-2 w-full flex justify-center">
              <div className="flex flex-nowrap justify-center items-center">
                {title.split("").map((letter, i) => (
                  <motion.span
                    key={i}
                    custom={i}
                    variants={letterVariants}
                    initial="initial"
                    animate="animate"
                    className={`text-2xl sm:text-5xl md:text-9xl font-black font-outfit text-white uppercase tracking-tighter ${letter === " " ? "mx-2 md:mx-10" : ""}`}
                    style={{ 
                      display: "inline-block",
                      textShadow: "0 0 30px rgba(255,255,255,0.2)"
                    }}
                  >
                    {letter}
                  </motion.span>
                ))}
              </div>
            </div>

            {/* Subtext reveal */}
            <motion.div
              initial={{ opacity: 0, letterSpacing: "1.5em", y: 20 }}
              animate={{ opacity: 0.8, letterSpacing: "0.8em", y: 0 }}
              transition={{ delay: 1.8, duration: 1.5, ease: "circOut" }}
              className="text-[10px] md:text-xs uppercase text-white font-inter font-light"
            >
              ESTABLISHED 2026
            </motion.div>

            {/* Progress line */}
            <div className="mt-16 w-32 md:w-48 h-[1px] bg-white/20 relative overflow-hidden">
               <motion.div 
                className="absolute inset-0 bg-white"
                initial={{ left: "-100%" }}
                animate={{ left: "100%" }}
                transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
               />
            </div>
          </div>

          {/* Grain texture overlay */}
          <div className="absolute inset-0 opacity-[0.05] pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')] mix-blend-screen invert" />
          
          {/* Edge Blur / Vignette */}
          <div className="absolute inset-0 shadow-[inset_0_0_200px_rgba(0,0,0,1)] pointer-events-none" />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
