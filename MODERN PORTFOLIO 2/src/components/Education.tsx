"use client";

import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import React, { useRef, useState, useEffect } from "react";
import Image from "next/image";

type Button = {
  label: string;
  link: string;
  images?: string[];
};

type EducationItemType = {
  period: string;
  location: string;
  image: string;
  line1: string;
  line2: string;
  line3: string;
  line4: string;
  buttons: Button[];
};

export default function Education() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeGallery, setActiveGallery] = useState<string[] | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  const d = (val: number) => isMobile ? val * 0.5 : val;

  const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
    const target = e.target as HTMLDivElement;
    const index = Math.round(target.scrollLeft / target.clientWidth);
    if (index !== activeIndex) setActiveIndex(index);
  };
  
  const education = [
    {
      period: "2021 — 2023",
      location: "Kangayam, India",
      image: "/education/school.WebP",
      line1: "Higher Secondary",
      line2: "(HSC & SSLC)",
      line3: "Jaycees Matric Higher Secondary School",
      line4: "Completed secondary and higher secondary education with a strong foundation in Mathematics, physics, chemistry and Computer Science.",
      buttons: [
        { label: "10th Marksheet", link: "#" },
        { label: "12th Marksheet", link: "#" },
        { label: "Location", link: "https://www.google.com/search?q=jaycees+kangayam" }
      ]
    },
    {
      period: "2023 — 2027",
      location: "Coimbatore, India",
      image: "/education/snsce.WebP",
      line1: "B.E. Computer Science",
      line2: "(MERN Stack & AI Specialization)",
      line3: "SNS College of Engineering",
      line4: "Currently pursuing a degree with a deep focus on Generative AI, MERN Stack development, and scalable cloud architectures.",
      buttons: [
        { label: "Semester Results", link: "gallery", images: ["/education/sem1.jpg", "/education/sem2.jpg", "/education/sem3.jpg", "/education/sem4.jpg", "/education/sem5.jpg", "/education/sem6.jpg"] },
        { label: "Location", link: "https://www.snsgroups.com/" }
      ]
    }
  ];

  return (
    <section ref={containerRef} id="education" className="bg-[#030303] py-12 md:py-24 px-6 md:px-12 lg:px-20 relative overflow-hidden border-t border-white/5">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: d(1) }}
          className="mb-10 md:mb-16 relative group text-center"
        >
          <span className="text-zinc-400 font-mono text-[8px] md:text-[10px] uppercase tracking-[0.3em] md:tracking-[0.5em] mb-4 md:mb-6 block underline decoration-purple-500/30 underline-offset-8">
            Academic Background
          </span>
          <h2 className="relative text-4xl sm:text-7xl md:text-8xl lg:text-9xl font-black uppercase tracking-tighter text-white leading-none flex flex-wrap justify-center overflow-hidden py-4 md:py-10">
            <motion.div
              initial={{ letterSpacing: "0.4em", scale: 1.1, opacity: 0 }}
              whileInView={{ letterSpacing: "-0.02em", scale: 1, opacity: 1 }}
              transition={{ duration: d(2), ease: [0.16, 1, 0.3, 1] as const }}
              className="flex flex-wrap justify-center"
            >
              {"Education".split("").map((char, i) => (
                <motion.span
                  key={i}
                  initial={{ opacity: 0, filter: "blur(10px)" }}
                  whileInView={{ opacity: 1, filter: "blur(0px)" }}
                  transition={{ 
                    duration: 0.8, 
                    delay: 0.2 + i * 0.1,
                    ease: [0.215, 0.61, 0.355, 1] as const
                  }}
                  className="inline-block"
                >
                  {char}
                </motion.span>
              ))}
              <motion.span
                initial={{ opacity: 0, scale: 0 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 1.5 }}
                className="text-purple-500"
              >
                .
              </motion.span>
            </motion.div>
          </h2>
          <div className="h-[1px] w-24 md:w-56 bg-gradient-to-r from-transparent via-purple-600/50 to-transparent mx-auto mt-2" />
        </motion.div>

        <div 
          onScroll={handleScroll}
          className="flex sm:flex-col flex-nowrap sm:gap-32 overflow-x-auto sm:overflow-x-visible pb-6 sm:pb-0 snap-x snap-mandatory no-scrollbar scroll-smooth"
        >
          {education.map((item, index) => (
            <div key={index} className="min-w-[90vw] sm:min-w-0 snap-center px-2 h-[580px] sm:h-auto">
              <EducationItem 
                item={item} 
                index={index} 
                onGalleryOpen={(imgs) => setActiveGallery(imgs)} 
              />
            </div>
          ))}
        </div>

        {/* Pagination Dots - Mobile Only */}
        <div className="flex sm:hidden justify-center gap-2 mt-4">
          {education.map((_, idx) => (
            <motion.div
              key={idx}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                activeIndex === idx ? "w-8 bg-purple-500 shadow-[0_0_10px_rgba(168,85,247,0.8)]" : "w-1.5 bg-white/20"
              }`}
            />
          ))}
        </div>
      </div>

      {/* Semester Results Gallery Modal */}
      <AnimatePresence>
        {activeGallery && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[1000] flex items-center justify-center p-4 md:p-20 bg-black/95 backdrop-blur-3xl"
            onClick={() => setActiveGallery(null)}
          >
            <motion.div 
              initial={{ scale: 0.9, opacity: 0, y: 30 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 30 }}
              className="relative w-full max-w-6xl h-full overflow-y-auto bg-zinc-950 border border-white/10 p-6 md:p-8 rounded-2xl md:rounded-[3rem]"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex justify-between items-center mb-8 md:mb-12">
                <h3 className="text-xl md:text-3xl font-black uppercase tracking-tighter text-white">Semester Results</h3>
                <button 
                  onClick={() => setActiveGallery(null)}
                  className="px-4 py-1.5 md:px-6 md:py-2 bg-white/5 hover:bg-white/10 rounded-full text-[10px] font-bold transition-all text-white border border-white/10 underline decoration-purple-500/30"
                >
                  CLOSE
                </button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
                {activeGallery.map((img: string, i: number) => (
                  <motion.div 
                    key={i} 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className="relative aspect-[3/4] bg-zinc-900 rounded-xl md:rounded-2xl overflow-hidden border border-white/5 group"
                  >
                    <Image src={img} alt={`Semester ${i+1}`} fill className="object-cover opacity-60 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent p-4 md:p-6 flex flex-end items-end">
                      <span className="text-zinc-400 font-mono text-[9px] md:text-[10px] uppercase tracking-widest">Semester 0{i+1}</span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

function EducationItem({ item, index, onGalleryOpen }: { item: EducationItemType; index: number; onGalleryOpen: (imgs: string[]) => void }) {
  const itemRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: itemRef,
    offset: ["start end", "end start"]
  });

  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0.95, 1, 1, 0.95]);
  const imageY = useTransform(scrollYProgress, [0, 1], [-20, 20]);

  return (
    <motion.div 
      ref={itemRef}
      style={{ opacity, scale }}
      className={`flex flex-col ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} items-center gap-8 md:gap-20 h-full`}
    >
      {/* Image Side */}
      <div className="flex-1 w-full group relative">
        <motion.div 
          style={{ y: imageY }}
          className="relative aspect-video rounded-xl md:rounded-[3rem] overflow-hidden border border-white/10 bg-zinc-900 shadow-2xl will-change-transform"
        >
          <Image 
            src={item.image} 
            alt={item.line3} 
            fill 
            className="object-cover opacity-60 group-hover:opacity-90 group-hover:scale-105 transition-all duration-1000" 
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60" />
        </motion.div>
        <div className="absolute -inset-4 bg-purple-500/5 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
      </div>

      {/* Text Side */}
      <div className="flex-1 space-y-4 md:space-y-6 flex flex-col items-center lg:items-start text-center lg:text-left">
        <div className="space-y-2">
          <span className="bg-white/10 border border-white/20 text-zinc-100 px-3 py-1 md:px-4 md:py-1.5 rounded-full text-[8px] md:text-[10px] font-mono tracking-widest uppercase shadow-xl font-bold">
            {item.period}
          </span>
          <p className="text-purple-400 font-mono text-[9px] md:text-[10px] uppercase tracking-[0.2em] mt-3 font-black">{item.location}</p>
        </div>

        <div className="space-y-2 md:space-y-4">
          <h3 className="text-2xl md:text-5xl font-black text-white uppercase tracking-tighter leading-none">
            {item.line1}
          </h3>
          <p className="text-sm md:text-2xl font-medium text-zinc-400 uppercase tracking-tight">
            {item.line2}
          </p>
          <h4 className="text-[10px] md:text-lg text-zinc-500 font-mono uppercase tracking-widest">
            {item.line3}
          </h4>
        </div>

        <p className="max-w-md text-zinc-400 text-[10px] md:text-sm leading-relaxed uppercase tracking-wider font-medium bg-white/[0.02] p-4 rounded-xl border border-white/5 mx-auto lg:mx-0">
          {item.line4}
        </p>

        <div className="flex flex-wrap gap-2 md:gap-4 pt-4 justify-center lg:justify-start">
          {item.buttons.map((btn: Button, i: number) => (
            <button
              key={i}
              onClick={() => btn.link === "gallery" ? onGalleryOpen(btn.images || []) : window.open(btn.link, '_blank')}
              className="px-6 py-2 md:px-8 md:py-3 bg-white/5 border border-white/10 rounded-full text-[8px] md:text-[10px] font-bold uppercase tracking-[0.2em] text-white hover:bg-purple-500/10 hover:border-purple-500/50 transition-all active:scale-95 translate-y-0 hover:-translate-y-1 shadow-lg shadow-black underline decoration-purple-500/20"
            >
              {btn.label}
            </button>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
