"use client";

import { motion } from "framer-motion";

export default function SocialSidebar() {
  return (
    <motion.div 
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 1, duration: 1 }}
      className="fixed left-6 bottom-12 z-50 hidden md:flex flex-col gap-6 items-center"
    >
      <SocialIcon href="https://github.com/Gowthamashanmugam05" label="GH" />
      <SocialIcon href="https://linkedin.com/in/gowthamashanumgam/" label="LI" />
      <SocialIcon href="https://leetcode.com/u/GowthamaShanmugam_05/" label="LC" />
      <div className="w-[1px] h-20 bg-white/40" />
      <span className="[writing-mode:vertical-rl] text-[10px] text-zinc-300 font-mono tracking-[0.2em] uppercase font-bold">
        Follow Me
      </span>
    </motion.div>
  );
}

function SocialIcon({ href, label }: { href: string; label: string }) {
  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      whileHover={{ y: -3, scale: 1.1 }}
      className="text-zinc-200 font-black font-mono text-[11px] tracking-widest hover:text-white transition-all rotate-0 p-2 bg-white/5 rounded-md border border-white/10"
    >
      {label}
    </motion.a>
  );
}
