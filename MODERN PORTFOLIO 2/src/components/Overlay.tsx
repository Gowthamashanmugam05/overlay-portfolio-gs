"use client";

import { motion, useScroll, useTransform, AnimatePresence, MotionValue } from "framer-motion";
import { useEffect, useState } from "react";

interface OverlayProps {
  containerRef: React.RefObject<HTMLDivElement | null>;
}

export default function Overlay({ containerRef }: OverlayProps) {
  const [mounted, setMounted] = useState(false);
  const [loopKey, setLoopKey] = useState(0);

  useEffect(() => {
    setMounted(true);
  }, []);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const taglineLine1 = "AI Engineer & Full-Stack Developer";
  const taglineLine2 = "Crafting smart, scalable, and data-driven solutions with Python, MERN, GenAI, RAG, intelligent agents, n8n, and modern web technologies";
  const quote = "You don't have to be great to start, but you have to start to be great.";
  const coreValues = [
    "Discipline",
    "Integrity",
    "Responsibility",
    "Emotional Control",
    "Purpose"
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setLoopKey(prev => prev + 1);
    }, taglineLine1.length * 100 + 4000);
    return () => clearInterval(timer);
  }, [taglineLine1.length]);

  const opacityEntry = useTransform(scrollYProgress, [0, 0.05, 0.15, 0.22], [0, 1, 1, 0]);
  const scaleEntry = useTransform(scrollYProgress, [0, 0.1, 0.22], [0.8, 1, 1.2]);

  const opacityHero = useTransform(scrollYProgress, [0.25, 0.3, 0.45, 0.52], [0, 1, 1, 0]);
  const yHero = useTransform(scrollYProgress, [0.25, 0.3, 0.52], [60, 0, -100]);

  const opacityQuote = useTransform(scrollYProgress, [0.55, 0.6, 0.78, 0.85], [0, 1, 1, 0]);
  const xQuote = useTransform(scrollYProgress, [0.55, 0.6, 0.85], [-100, 0, 100]);
  const xQuoteMobile = useTransform(scrollYProgress, [0.55, 0.6, 0.85], [-30, 0, 30]);

  const opacityValues = useTransform(scrollYProgress, [0.88, 0.92, 0.98, 1], [0, 1, 1, 1]);
  const yValues = useTransform(scrollYProgress, [0.88, 0.92, 1], [40, 0, 0]);

  if (!mounted) return null;

  return (
    <div className="absolute inset-0 z-[150] w-full h-full pointer-events-none overflow-hidden">
      <div className="relative w-full h-full flex items-center justify-center p-6 md:p-20">
        
        {/* Section 1: Hero Entry (0-20%) */}
        <motion.div
          style={{ opacity: opacityEntry, scale: scaleEntry }}
          className="absolute flex flex-col items-center justify-center text-center"
        >
          <h2 className="text-2xl md:text-5xl font-black uppercase tracking-[0.25em] text-white mass-effect-text">
            Welcome
          </h2>
          <div className="flex items-center gap-4 mt-6">
             <div className="h-[1px] w-6 bg-purple-600" />
             <span className="text-[10px] md:text-xs font-mono tracking-[0.4em] text-zinc-400 uppercase">To my Portfolio</span>
             <div className="h-[1px] w-6 bg-purple-600" />
          </div>
          <motion.div 
            animate={{ opacity: [0.2, 0.5, 0.2] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="mt-20 text-[10px] uppercase tracking-[1em] text-zinc-600 animate-pulse"
          >
            Scroll to Explore
          </motion.div>
        </motion.div>

        {/* Section 2: Identity (30%) */}
        <motion.div
          style={{ opacity: opacityHero, y: yHero }}
          className="absolute flex flex-col items-center text-center w-full max-w-[95vw] md:max-w-7xl px-2 md:px-4"
        >
          <div className="relative mb-4 md:mb-8 w-full flex flex-col items-center">
            <h1 
              className="text-[14px] sm:text-3xl md:text-5xl lg:text-7xl font-black uppercase tracking-widest leading-none text-white relative flex flex-nowrap justify-center overflow-hidden"
            >
              {"GOWTHAMA SHANMUGAM V".split(" ").map((word, wordIdx) => (
                <span key={wordIdx} className="inline-flex whitespace-nowrap mr-[0.3em] last:mr-0">
                  {word.split("").map((char, index) => (
                    <motion.span
                      key={index}
                      initial={{ opacity: 0, scale: 0.5, filter: "blur(10px)", y: 15 }}
                      animate={{ opacity: 1, scale: 1, filter: "blur(0px)", y: 0 }}
                      transition={{
                        duration: 0.6,
                        delay: (wordIdx * 5 + index) * 0.03,
                        ease: [0.215, 0.61, 0.355, 1] as const,
                      }}
                      className="inline-block"
                      style={{ textShadow: "0 0 15px rgba(255,255,255,0.1)" }}
                    >
                      {char}
                    </motion.span>
                  ))}
                </span>
              ))}
            </h1>
            
            {/* Animated Underline */}
            <motion.div 
              initial={{ width: 0, opacity: 0 }}
              animate={{ width: "100%", opacity: 1 }}
              transition={{ duration: 1.5, delay: 1, ease: [0.16, 1, 0.3, 1] as const }}
              className="absolute -bottom-1 md:-bottom-4 left-0 h-[1px] bg-gradient-to-r from-transparent via-purple-500/30 to-transparent"
            />
          </div>

          <div className="space-y-4 md:space-y-6">
            <div className="relative h-6 md:h-12 flex items-center justify-center">
              <AnimatePresence mode="wait">
                <motion.p
                  key={loopKey}
                  initial={{ opacity: 0, scale: 0.8, filter: "blur(5px)" }}
                  animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                  exit={{ opacity: 0, scale: 0.8, filter: "blur(5px)" }}
                  transition={{ duration: 0.5, ease: "easeOut" }}
                  className="text-[9px] sm:text-sm md:text-2xl font-bold tracking-[0.2em] md:tracking-[0.3em] uppercase text-zinc-300 italic text-center"
                >
                  {taglineLine1}
                </motion.p>
              </AnimatePresence>
            </div>
            <p className="text-[7px] sm:text-[10px] md:text-xs font-mono uppercase tracking-[0.2em] md:tracking-[0.4em] max-w-[260px] sm:max-w-xl md:max-w-2xl text-zinc-500 leading-relaxed mx-auto">
              {taglineLine2}
            </p>
          </div>
        </motion.div>


        {/* Section 3: Vision (60%) */}
        <motion.div
          style={{ opacity: opacityQuote, x: xQuoteMobile }}
          className="absolute inset-0 flex items-center justify-center lg:justify-start px-6 sm:px-12 md:px-32 pointer-events-none"
        >
          <div className="w-full max-w-[320px] sm:max-w-md md:max-w-xl text-center lg:text-left px-4">
            <div className="text-[15px] sm:text-2xl md:text-4xl font-black uppercase tracking-tighter text-white leading-relaxed md:leading-tight">
              {quote.split(" ").map((word, wordIndex) => {
                const total = quote.split(" ").length;
                const start = 0.55 + (wordIndex / total) * 0.2;
                const end = start + 0.05;
                return (
                  <ScrollWord key={wordIndex} word={word} start={start} end={end} progress={scrollYProgress} />
                );
              })}
            </div>
            <div className="h-[1px] md:h-[2px] w-12 md:w-24 bg-purple-600 mt-6 md:mt-12 mx-auto lg:mx-0" />
          </div>
        </motion.div>

        {/* Section 4: Core (90%) */}
        <motion.div
          style={{ opacity: opacityValues, y: yValues }}
          className="absolute inset-0 flex items-center justify-center lg:justify-end px-8 md:px-20 pointer-events-none"
        >
          <div className="flex flex-col gap-2 md:gap-6 text-center lg:text-right min-w-fit">
            {coreValues.map((value, i) => {
              const start = 0.88 + (i * 0.02);
              const end = Math.min(start + 0.04, 1);
              return (
                <ScrollValue key={i} value={value} start={start} end={end} progress={scrollYProgress} />
              );
            })}
            <div className="h-[1px] md:h-[2px] w-12 md:w-24 bg-purple-600 mt-6 md:mt-8 ml-auto hidden lg:block" />
          </div>
        </motion.div>

      </div>
    </div>
  );
}

function ScrollWord({ word, start, end, progress }: { word: string; start: number; end: number; progress: MotionValue<number> }) {
  const normalizedStart = Math.max(0, Math.min(start, 1));
  const normalizedEnd = Math.max(normalizedStart, Math.min(end, 1));
  const opacity = useTransform(progress, [normalizedStart, normalizedEnd], [0.1, 1]);
  const blur = useTransform(progress, [normalizedStart, normalizedEnd], ["blur(4px)", "blur(0px)"]);
  
  return (
    <motion.span
      style={{ opacity, filter: blur, transform: "translateZ(0)" }}
      className="inline-block mr-[0.25em] last:mr-0 will-change-[filter,opacity]"
    >
      {word}
    </motion.span>
  );
}

function ScrollValue({ value, start, end, progress }: { value: string; start: number; end: number; progress: MotionValue<number> }) {
  const normalizedStart = Math.max(0, Math.min(start, 1));
  const normalizedEnd = Math.max(normalizedStart, Math.min(end, 1));
  
  const opacity = useTransform(progress, [normalizedStart, normalizedEnd, 1], [0, 1, 1]);
  const y = useTransform(progress, [normalizedStart, normalizedEnd, 1], [15, 0, 0]);
  const letterSpacing = useTransform(progress, [normalizedStart, normalizedEnd, 1], ["0.3em", "0.15em", "0.15em"]);
  const blur = useTransform(progress, [normalizedStart, normalizedEnd], ["blur(4px)", "blur(0px)"]);

  return (
    <motion.div
      style={{ opacity, y, letterSpacing, filter: blur, transform: "translateZ(0)" }}
      className="text-lg sm:text-2xl md:text-4xl font-black uppercase text-white whitespace-nowrap drop-shadow-[0_0_15px_rgba(255,255,255,0.15)] will-change-[filter,opacity,transform]"
    >
      {value}
    </motion.div>
  );
}

