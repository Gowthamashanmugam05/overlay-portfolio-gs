"use client";

import { motion } from "framer-motion";
import React, { useState } from "react";

const SKILL_CATEGORIES = [
  {
    title: "Programming & Backend",
    icon: "💻",
    skills: [
      { name: "Python", level: "OOP, DSA (Intermediate)" },
      { name: "Flask", level: "Intermediate" },
      { name: "Django", level: "Intermediate" },
      { name: "Node.js + Express.js", level: "Intermediate" },
      { name: "REST API Development", level: "Beginner" },
      { name: "Fast API", level: "Beginner" },
    ]
  },
  {
    title: "Frontend & Full Stack",
    icon: "🌐",
    skills: [
      { name: "HTML, CSS, JavaScript", level: "Intermediate" },
      { name: "React.js", level: "Intermediate" },
      { name: "MERN Stack", level: "Intermediate" },
      { name: "Responsive UI/UX", level: "Expert" },
    ]
  },
  {
    title: "Databases",
    icon: "🗄️",
    skills: [
      { name: "MongoDB", level: "Intermediate" },
      { name: "MySQL", level: "Intermediate" },
      { name: "Firebase", level: "Intermediate" },
    ]
  },
  {
    title: "AI / ML / GenAI",
    icon: "🤖",
    skills: [
      { name: "Machine Learning", level: "Supervised & Unsupervised" },
      { name: "Reinforcement Learning", level: "Beginner" },
      { name: "RAG & AI Agents", level: "Advanced" },
      { name: "MCP & GenAI Workflows", level: "Advanced" },
      { name: "Prompt Engineering", level: "Expert" },
      { name: "n8n Automation", level: "Advanced" },
      { name: "AI Tooling", level: "Expert" },
    ]
  },
  {
    title: "Data & BI",
    icon: "📊",
    skills: [
      { name: "Tableau", level: "Intermediate" },
      { name: "Power BI", level: "Intermediate" },
      { name: "Pandas & NumPy", level: "Advanced" },
    ]
  },
  {
    title: "Product & Collaboration",
    icon: "🎨",
    skills: [
      { name: "Figma", level: "Intermediate" },
      { name: "Git & GitHub", level: "Advanced" },
      { name: "Version Control", level: "Advanced" },
    ]
  }
];

const SOFT_SKILLS = [
  { name: "Communication", icon: "💬" },
  { name: "Problem-solving", icon: "🧩" },
  { name: "Teamwork", icon: "🤝" },
  { name: "Leadership", icon: "👑" },
  { name: "Organizer mindset", icon: "📅" },
  { name: "Adaptability", icon: "🎭" },
  { name: "Fast learner", icon: "🚀" },
  { name: "Design thinking", icon: "💡" },
  { name: "Punctuality", icon: "⏰" },
  { name: "On-time delivery", icon: "📦" },
  { name: "Ownership mentality", icon: "🎯" },
  { name: "Empathy", icon: "❤️" },
  { name: "Resourcefulness", icon: "🛠️" },
  { name: "Active Listening", icon: "👂" },
  { name: "Conflict Resolution", icon: "⚖️" },
  { name: "Mentoring", icon: "🎓" },
  { name: "Public Speaking", icon: "🎙️" },
  { name: "Strategic Planning", icon: "📈" },
  { name: "Decision Making", icon: "✅" },
];

export default function Skills() {
  const [coreIndex, setCoreIndex] = useState(0);
  const [softIndex, setSoftIndex] = useState(0);

  const handleCoreScroll = (e: React.UIEvent<HTMLDivElement>) => {
    const target = e.target as HTMLDivElement;
    const index = Math.round(target.scrollLeft / target.clientWidth);
    if (index !== coreIndex) setCoreIndex(index);
  };

  const handleSoftScroll = (e: React.UIEvent<HTMLDivElement>) => {
    const target = e.target as HTMLDivElement;
    // For smaller tags, we can approximate or use a different logic, but simple division works for basic pagination
    const index = Math.round(target.scrollLeft / (target.clientWidth / 2));
    if (index !== softIndex) setSoftIndex(index);
  };

  return (
    <section id="skills" className="bg-[#030303] py-12 md:py-24 px-6 md:px-12 lg:px-20 border-t border-white/5 relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="text-center mb-10 md:mb-16"
        >
          <span className="text-zinc-400 font-mono text-[8px] md:text-[10px] uppercase tracking-[0.3em] md:tracking-[0.5em] mb-4 md:mb-6 block underline decoration-purple-500/30 underline-offset-8">
            Technological Matrix
          </span>
          <h2 className="relative text-4xl sm:text-7xl md:text-8xl lg:text-9xl font-black uppercase tracking-tighter text-white leading-none flex flex-wrap justify-center overflow-hidden py-4 md:py-10">
            <motion.div
              initial={{ letterSpacing: "0.4em", scale: 1.1, opacity: 0 }}
              whileInView={{ letterSpacing: "-0.02em", scale: 1, opacity: 1 }}
              transition={{ duration: 2, ease: [0.16, 1, 0.3, 1] as const }}
              className="flex flex-wrap justify-center"
            >
              {"Core".split("").map((char, i) => (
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
              <span className="w-4 sm:w-8 md:w-16" />
              {"Skills".split("").map((char, i) => (
                <motion.span
                  key={i}
                  initial={{ opacity: 0, filter: "blur(10px)" }}
                  whileInView={{ opacity: 1, filter: "blur(0px)" }}
                  transition={{ 
                    duration: 0.8, 
                    delay: 0.7 + i * 0.1
                  }}
                  className="inline-block text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-purple-600 to-white"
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

        {/* Categories Grid - Horizontal Scroll on Mobile */}
        <div 
          onScroll={handleCoreScroll}
          className="flex sm:grid flex-nowrap sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-10 overflow-x-auto sm:overflow-x-visible pb-4 sm:pb-0 snap-x snap-mandatory no-scrollbar scroll-smooth"
        >
          {SKILL_CATEGORIES.map((category, idx) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: idx * 0.1 }}
              className="min-w-[85vw] sm:min-w-0 snap-center px-2 group h-[420px] sm:h-auto"
            >
              <div className="relative p-6 md:p-10 border border-white/5 rounded-3xl md:rounded-[3rem] bg-zinc-950/40 backdrop-blur-xl overflow-hidden will-change-transform hover:border-purple-500/30 hover:shadow-[0_0_80px_rgba(168,85,247,0.05)] h-full">
                <div className="flex items-center gap-3 md:gap-4 mb-6 md:mb-8 justify-center md:justify-start">
                  <span className="text-xl md:text-3xl grayscale group-hover:grayscale-0 transition-all duration-500">{category.icon}</span>
                  <h3 className="text-lg md:text-2xl font-black text-white uppercase tracking-tighter group-hover:text-purple-400 transition-colors">
                    {category.title}
                  </h3>
                </div>
              
              <div className="space-y-3 md:space-y-4">
                {category.skills.map((skill, sIdx) => (
                  <div key={skill.name} className="relative p-3 md:p-4 rounded-xl bg-zinc-950 border border-white/5 hover:border-purple-500/30 hover:bg-zinc-900/50 transition-colors group/item will-change-transform">
                    <div className="flex justify-between items-center">
                      <span className="text-zinc-200 font-bold uppercase text-[9px] md:text-[11px] tracking-widest">{skill.name}</span>
                      <span className="text-zinc-500 font-mono text-[8px] md:text-[10px] uppercase tracking-wider group-hover/item:text-purple-300 transition-colors">
                        {skill.level}
                      </span>
                    </div>
                    {/* Tiny Progress Bar */}
                    <div className="mt-2 h-[1px] w-full bg-white/5 overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        whileInView={{ width: "100%" }}
                        transition={{ duration: 1.5, delay: 0.5 + sIdx * 0.05 }}
                        className="h-full bg-gradient-to-r from-purple-500 to-indigo-500" 
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
        </div>

        {/* Core Pagination Dots - Mobile Only */}
        <div className="flex sm:hidden justify-center gap-2 mt-4">
          {SKILL_CATEGORIES.map((_, idx) => (
            <div
              key={idx}
              className={`h-1 rounded-full transition-all duration-300 ${
                coreIndex === idx ? "w-6 bg-purple-500 shadow-[0_0_8px_rgba(168,85,247,0.6)]" : "w-1 bg-white/20"
              }`}
            />
          ))}
        </div>

        {/* Soft Skills Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="mt-24 md:mt-60 text-center"
        >
          <div className="flex flex-col items-center mb-12 md:mb-24">
            <h2 className="relative text-2xl md:text-6xl font-black uppercase tracking-tighter text-white leading-none flex flex-wrap justify-center overflow-hidden py-3 md:py-6">
              <motion.div
                initial={{ letterSpacing: "0.4em", scale: 1.1, opacity: 0 }}
                whileInView={{ letterSpacing: "-0.02em", scale: 1, opacity: 1 }}
                transition={{ duration: 2, ease: [0.16, 1, 0.3, 1] as const }}
                className="flex flex-wrap justify-center"
              >
                {"Soft".split("").map((char, i) => (
                  <motion.span
                    key={i}
                    initial={{ opacity: 0, filter: "blur(10px)" }}
                    whileInView={{ opacity: 1, filter: "blur(0px)" }}
                    transition={{ duration: 0.8, delay: 0.2 + i * 0.1 }}
                    className="inline-block"
                  >
                    {char}
                  </motion.span>
                ))}
                <span className="w-4 sm:w-8 md:w-16" />
                {"Skills".split("").map((char, i) => (
                  <motion.span
                    key={i}
                    initial={{ opacity: 0, filter: "blur(10px)" }}
                    whileInView={{ opacity: 1, filter: "blur(0px)" }}
                    transition={{ duration: 0.8, delay: 0.7 + i * 0.1 }}
                    className="inline-block text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-600"
                  >
                    {char}
                  </motion.span>
                ))}
                <motion.span
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ delay: 1.5 }}
                  className="text-purple-500"
                >
                  .
                </motion.span>
              </motion.div>
            </h2>
            <p className="text-zinc-500 font-mono text-[9px] md:text-xs uppercase tracking-[0.3em] md:tracking-[0.4em] max-w-xl mt-4">
              Intangible assets that drive high-performance collaboration
            </p>
          </div>

          {/* Soft Skills Column Grid */}
          <div className="hidden sm:grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 max-w-6xl mx-auto">
            {Array.from({ length: Math.ceil(SOFT_SKILLS.length / 5) }).map((_, colIdx) => (
              <div key={colIdx} className="flex flex-col gap-4">
                {SOFT_SKILLS.slice(colIdx * 5, colIdx * 5 + 5).map((skill, idx) => (
                  <motion.div
                    key={skill.name}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: (colIdx * 5 + idx) * 0.05 }}
                    whileHover={{ x: 5, scale: 1.02 }}
                    className="flex items-center gap-4 px-6 py-4 rounded-2xl bg-zinc-950/50 border border-white/5 text-zinc-400 hover:text-white hover:border-purple-500/30 hover:bg-zinc-900/80 transition-all cursor-default group"
                  >
                    <span className="text-xl grayscale group-hover:grayscale-0 transition-all">{skill.icon}</span>
                    <span className="font-bold uppercase text-[11px] tracking-[0.2em] whitespace-nowrap">
                      {skill.name}
                    </span>
                  </motion.div>
                ))}
              </div>
            ))}
          </div>

          {/* Mobile Scroll View (Optimized) */}
          <div 
            onScroll={handleSoftScroll}
            className="flex sm:hidden flex-nowrap justify-start gap-4 overflow-x-auto pb-6 snap-x snap-mandatory no-scrollbar scroll-smooth px-2"
          >
            {SOFT_SKILLS.map((skill, idx) => (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                className="flex items-center gap-3 px-5 py-3 rounded-2xl bg-zinc-950/50 border border-white/5 text-zinc-400 min-w-fit snap-center"
              >
                <span className="text-lg">{skill.icon}</span>
                <span className="font-bold uppercase text-[9px] tracking-widest whitespace-nowrap">
                  {skill.name}
                </span>
              </motion.div>
            ))}
          </div>

          {/* Soft Pagination Indicator - Mobile Only */}
          <div className="flex sm:hidden justify-center gap-1">
            <div className="h-1 w-12 bg-white/10 rounded-full overflow-hidden relative">
              <motion.div 
                className="absolute inset-y-0 left-0 bg-purple-500 w-1/4"
                animate={{ x: `${(softIndex / SOFT_SKILLS.length) * 100}%` }}
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
