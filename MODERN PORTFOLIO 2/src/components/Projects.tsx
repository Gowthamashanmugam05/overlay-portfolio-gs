"use client";

import { motion } from "framer-motion";
import React, { useState, useEffect } from "react";
import { ExternalLink, Globe } from "lucide-react";
import Image from "next/image";

type Project = {
  title: string;
  category: string;
  description: string;
  tags: string[];
  image: string;
  link: string;
};

const PROJECTS = [
  {
    title: "Opuluxe AI",
    category: "AI Shopping Assistant",
    description: "Premium AI-powered virtual personal shopping assistant designed for luxury e-commerce experiences.",
    tags: ["GenAI", "Python", "E-commerce", "AI Agent"],
    image: "/projects/opuluxe.png",
    link: "https://github.com/Gowthamashanmugam05/Opuluxe-Ai"
  },
  {
    title: "SIH 2024 (Won)",
    category: "National Hackathon",
    description: "Enhancement of Permanently Shadowed Regions (PSR) of Lunar Craters using Chandrayaan-2 OHRC imagery.",
    tags: ["Image Processing", "AI/ML", "Space Tech", "Team Lead"],
    image: "/projects/sih.png",
    link: "https://github.com/Gowthamashanmugam05/Smart-India-Hackathon-2024-PS-1732"
  },
  {
    title: "PolyGlot GenAI",
    category: "Linguistic Tech",
    description: "AI-based dictionary leveraging generative technologies for sophisticated language processing.",
    tags: ["Python", "NLTK", "GenAI", "Flask"],
    image: "/projects/polyglot.png",
    link: "https://github.com/Gowthamashanmugam05/GenAI-Based-PolyGlot-Dictionary-AI"
  },
  {
    title: "Odoo SNS Hackathon",
    category: "Cloud ERP",
    description: "ERP solutions and intelligent automation developed during the SNS 2026 Odoo Hackathon.",
    tags: ["Python", "Odoo", "ERP", "Automation"],
    image: "/projects/tasks.png",
    link: "https://github.com/Gowthamashanmugam05/Odoo-SNS-Hackathon"
  },
];

export default function Projects() {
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

  return (
    <section id="projects" className="relative bg-black py-12 md:py-24 px-6 md:px-12 lg:px-20 overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute top-0 left-1/4 w-[200px] md:w-[500px] h-[200px] md:h-[500px] bg-purple-600/05 blur-[80px] md:blur-[150px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-[200px] md:w-[500px] h-[200px] md:h-[500px] bg-purple-600/05 blur-[80px] md:blur-[150px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: d(1) }}
          className="text-center mb-10 md:mb-16"
        >
          <span className="text-zinc-400 font-mono text-[8px] md:text-[10px] uppercase tracking-[0.2em] mb-2 md:mb-4 block underline decoration-purple-500/30 underline-offset-8">
            Selected Works
          </span>
          <h2 className="relative text-4xl sm:text-7xl md:text-8xl lg:text-9xl font-black uppercase tracking-tighter text-white leading-none flex flex-wrap justify-center overflow-hidden py-4 md:py-10">
            <motion.div
              initial={{ letterSpacing: "0.4em", scale: 1.1, opacity: 0 }}
              whileInView={{ letterSpacing: "-0.02em", scale: 1, opacity: 1 }}
              transition={{ duration: d(2), ease: [0.16, 1, 0.3, 1] as const }}
              className="flex flex-wrap justify-center"
            >
              {"Portfolio".split("").map((char, i) => (
                <motion.span
                  key={i}
                  initial={{ opacity: 0, filter: "blur(10px)" }}
                  whileInView={{ opacity: 1, filter: "blur(0px)" }}
                  transition={{ 
                    duration: 0.8, 
                    delay: 0.2 + i * 0.1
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
          <p className="text-zinc-400 text-[10px] md:text-lg font-medium tracking-[0.1em] md:tracking-[0.2em] max-w-xl uppercase leading-snug mx-auto px-4">
            High-performance artifacts built at the intersection of AI and code.
          </p>
        </motion.div>

        <div 
          onScroll={handleScroll}
          className="flex sm:grid flex-nowrap sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 overflow-x-auto sm:overflow-x-visible pb-6 sm:pb-0 snap-x snap-mandatory no-scrollbar scroll-smooth"
        >
          {PROJECTS.map((project, index) => (
            <div key={project.title} className="min-w-[85vw] sm:min-w-0 snap-center">
              <ProjectCard project={project} index={index} />
            </div>
          ))}
        </div>

        {/* Pagination Dots - Mobile Only */}
        <div className="flex sm:hidden justify-center gap-2 mt-4">
          {PROJECTS.map((_, idx) => (
            <motion.div
              key={idx}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                activeIndex === idx ? "w-8 bg-purple-500 shadow-[0_0_10px_rgba(168,85,247,0.8)]" : "w-1.5 bg-white/20"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: index * 0.1 }}
      className="group relative flex flex-col rounded-xl md:rounded-3xl border border-white/5 bg-zinc-950/40 backdrop-blur-3xl overflow-hidden transition-all duration-700 hover:border-purple-500/30 hover:shadow-[0_0_80px_rgba(168,85,247,0.05)] hover:-translate-y-2 h-full"
    >
      {/* Project Image Container */}
      <div className="relative h-48 md:h-56 overflow-hidden">
        <Image
          src={project.image}
          alt={project.title}
          fill
          className="object-cover transition-transform duration-1000 group-hover:scale-105 opacity-40 group-hover:opacity-60 grayscale group-hover:grayscale-0"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/40 to-transparent" />
      </div>

      <div className="relative p-5 md:p-6 z-10 -mt-12 md:-mt-14">
        <div className="flex justify-between items-start mb-3 md:mb-5">
          <span className="text-purple-400 text-[8px] md:text-[9px] font-black uppercase tracking-[0.2em] bg-purple-500/10 py-1 md:py-1 px-2 md:px-3 rounded-full border border-purple-500/20 backdrop-blur-md">
            {project.category}
          </span>
          <div className="flex gap-2 underline decoration-purple-500/30">
            <a href={project.link} target="_blank" rel="noopener noreferrer" className="p-1.5 rounded-full bg-white/5 hover:bg-purple-500/20 transition-colors">
              <Globe className="w-3.5 h-3.5 md:w-4 md:h-4 text-zinc-400 group-hover:text-purple-400 transition-colors" />
            </a>
            <a href={project.link} target="_blank" rel="noopener noreferrer" className="p-1.5 rounded-full bg-white/5 hover:bg-purple-500/20 transition-colors">
              <ExternalLink className="w-3.5 h-3.5 md:w-4 md:h-4 text-zinc-400 group-hover:text-purple-400 transition-colors" />
            </a>
          </div>
        </div>

        <h3 className="text-xl md:text-xl font-black text-white mb-2 md:mb-3 tracking-tighter group-hover:text-purple-300 transition-colors duration-500">
          {project.title}
        </h3>
        <p className="text-zinc-400 text-[9px] md:text-[11px] font-medium leading-relaxed mb-4 md:mb-6 line-clamp-2 uppercase tracking-wide">
          {project.description}
        </p>

        <div className="flex flex-wrap gap-1.5">
          {project.tags.map((tag: string) => (
            <span
              key={tag}
              className="text-[7px] md:text-[9px] text-zinc-300 font-bold border border-white/10 py-0.5 md:py-1 px-2 rounded-md tracking-[0.05em] uppercase transition-all duration-500 group-hover:border-purple-500/20 group-hover:text-purple-200 bg-white/5"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* Internal Glow */}
      <div className="absolute -bottom-20 -right-20 h-64 w-64 rounded-full bg-purple-500/05 blur-[80px] opacity-0 transition-opacity duration-700 group-hover:opacity-100" />
    </motion.div>
  );
}
