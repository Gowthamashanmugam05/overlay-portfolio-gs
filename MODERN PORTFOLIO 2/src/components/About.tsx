"use client";

import { motion, useScroll, useTransform, MotionValue } from "framer-motion";
import { useRef } from "react";

export default function About() {
  const containerRef = useRef<HTMLElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const bioText = "As a Computer Science & Technology student at SNS College of Engineering, I specialize in architecting intelligent solutions through AI and modern web technologies. With a robust foundation in Python and full-stack development, I focus on bridging the gap between theoretical AI models and practical, real-world applications. My expertise lies in leveraging AI tools and emerging technologies to solve complex problems with analytical precision. Driven by a collaborative spirit and a passion for continuous learning, I am eager to contribute to forward-thinking teams as an entry-level AI Engineer, delivering innovation that scales and transforms user experiences.";

  return (
    <section 
      id="about" 
      ref={containerRef}
      className="bg-black py-12 md:py-24 lg:py-32 px-6 md:px-12 lg:px-20 relative overflow-hidden flex flex-col items-center justify-center min-h-[60vh] md:min-h-[100vh]"
    >
      {/* Ambient Glows */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div 
        className="absolute top-10 md:top-20 right-[5%] md:right-[15%] w-48 h-48 md:w-96 md:h-96 bg-purple-600/10 rounded-full blur-[60px] md:blur-[120px] pointer-events-none" 
        />
        <div className="absolute bottom-10 left-[10%] w-32 h-32 md:w-64 md:h-64 bg-purple-500/5 rounded-full blur-[80px] pointer-events-none" />
      </div>

      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16 md:mb-24"
        >
          <span className="text-zinc-500 font-mono text-[8px] md:text-[10px] uppercase tracking-[0.4em] mb-4 md:mb-6 block underline decoration-purple-500/30 underline-offset-8">
            Digital Architect
          </span>
          <h2 className="text-4xl sm:text-6xl md:text-8xl lg:text-9xl font-black uppercase tracking-tighter text-white leading-[0.8] mb-6 flex flex-col items-center">
            <motion.span
              initial={{ scale: 0.9, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            >
              Who I <span className="text-zinc-600">Am</span>
            </motion.span>
            <motion.span
              initial={{ x: -20, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="inline-block text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-white"
            >
              The Visionary.
            </motion.span>
          </h2>
          <div 
            className="h-[1px] bg-gradient-to-r from-transparent via-purple-500 to-transparent mx-auto mt-2 md:mt-4 w-24 md:w-48"
          />
        </motion.div>

        {/* Bottom: Bio Narrative Content */}
        <div className="max-w-4xl mx-auto mt-6 md:mt-12 px-2">
          <div className="flex flex-wrap justify-center gap-x-1.5 gap-y-1 md:gap-y-2 max-w-5xl mx-auto">
            {bioText.split(" ").map((word, i) => (
              <Word 
                key={i} 
                word={word} 
                index={i} 
                totalWords={bioText.split(" ").length}
                containerProgress={scrollYProgress}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Word({ word, index, totalWords, containerProgress }: { word: string; index: number; totalWords: number; containerProgress: MotionValue<number> }) {
  // Words reveal based on scroll
  const start = 0.25 + (index / totalWords) * 0.5;
  const end = start + 0.1;
  
  const opacity = useTransform(containerProgress, [start, end], [0.15, 1]);
  const y = useTransform(containerProgress, [start, end], [10, 0]);
  const color = useTransform(
    containerProgress, 
    [start, end], 
    ["rgba(80, 80, 80, 0.4)", "rgba(255, 255, 255, 1)"]
  );

  const isHighlighted = word.toLowerCase().includes("ai") || word.toLowerCase().includes("intelligence") || word.toLowerCase().includes("modern");

  return (
    <motion.span
      style={{ opacity, y, color }}
      className={`inline-flex align-middle text-[13px] sm:text-lg md:text-xl lg:text-2xl font-light tracking-tight leading-snug ${
        isHighlighted ? "font-bold text-purple-400" : ""
      }`}
    >
      {word}
    </motion.span>
  );
}
