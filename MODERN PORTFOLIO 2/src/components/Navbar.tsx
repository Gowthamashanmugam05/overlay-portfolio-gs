"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import Magnetic from "./Magnetic";
import { Home, Layers, Briefcase, MessageSquare, User, Cpu, GraduationCap, Code, Mail } from "lucide-react";

const NAV_ITEMS = [
  "About",
  "Platforms",
  "Education",
  "Skills",
  "Experience",
  "Projects",
  "Certificates",
  "Feedback",
  "Contact"
];

export default function Navbar() {
  return (
    <>
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="fixed top-0 left-0 right-0 z-[100] px-6 py-4 md:py-8 md:px-12 lg:px-20 flex justify-between items-center pointer-events-none"
      >
        <div className="pointer-events-auto">
          <Magnetic>
            <a href="#" className="text-white font-black uppercase tracking-tighter text-3xl md:text-4xl group">
              GS<span className="text-purple-500 group-hover:text-purple-500 transition-colors">.</span>
            </a>
          </Magnetic>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex gap-3 lg:gap-4 pointer-events-auto bg-zinc-950/40 backdrop-blur-xl border border-white/10 px-4 lg:px-6 py-2.5 lg:py-3 rounded-full shadow-2xl">
          {NAV_ITEMS.map((item) => (
            <Magnetic key={item}>
              <a
                href={`#${item.toLowerCase()}`}
                className="text-zinc-500 text-[9px] lg:text-[10px] font-mono uppercase tracking-widest hover:text-white transition-colors px-1"
              >
                {item}
              </a>
            </Magnetic>
          ))}
        </div>
      </motion.nav>

      {/* Mobile Bottom Navigation Bar - Refined Floating Capsule */}
      <motion.div
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 1, duration: 0.8 }}
        className="fixed bottom-8 left-1/2 -translate-x-1/2 z-[100] w-[95%] max-w-lg md:hidden"
      >
        <div className="bg-zinc-950/80 backdrop-blur-2xl border border-white/10 rounded-full py-1.5 px-4 flex justify-between items-center shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
          <Magnetic>
            <a href="#home" className="p-1.5 text-zinc-400 hover:text-purple-500 transition-colors">
              <Home className="w-4 h-4" />
            </a>
          </Magnetic>
          <Magnetic>
            <a href="#about" className="p-1.5 text-zinc-400 hover:text-purple-500 transition-colors">
              <User className="w-4 h-4" />
            </a>
          </Magnetic>
          <Magnetic>
            <a href="#platforms" className="p-1.5 text-zinc-400 hover:text-purple-500 transition-colors">
              <Cpu className="w-4 h-4" />
            </a>
          </Magnetic>
          <Magnetic>
            <a href="#education" className="p-1.5 text-zinc-400 hover:text-purple-500 transition-colors">
              <GraduationCap className="w-4 h-4" />
            </a>
          </Magnetic>
          <Magnetic>
            <a href="#skills" className="p-1.5 text-zinc-400 hover:text-purple-500 transition-colors">
              <Layers className="w-4 h-4" />
            </a>
          </Magnetic>
          <Magnetic>
            <a href="#experience" className="p-1.5 text-zinc-400 hover:text-purple-500 transition-colors">
              <Briefcase className="w-4 h-4" />
            </a>
          </Magnetic>
          <Magnetic>
            <a href="#projects" className="p-1.5 text-zinc-400 hover:text-purple-400 transition-colors">
              <Code className="w-4 h-4" />
            </a>
          </Magnetic>
          <Magnetic>
            <a href="#contact" className="p-1.5 text-zinc-400 hover:text-purple-500 transition-colors">
              <Mail className="w-4 h-4" />
            </a>
          </Magnetic>
        </div>
      </motion.div>

    </>
  );
}
