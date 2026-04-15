"use client";

import { motion, AnimatePresence, useInView } from "framer-motion";
import React, { useRef, useEffect, useState } from "react";
import { ExternalLink, Code, Trophy, BookOpen, X, CheckCircle, ArrowRight, Star } from "lucide-react";

type Platform = any;

const PLATFORMS = [
  {
    name: "LeetCode",
    username: "Gowthama_Shanmugam_lc",
    link: "https://leetcode.com/u/Gowthama_Shanmugam_lc/",
    acceptance: "74.31%",
    solved: 149,
    total: 3901,
    details: {
      easy: "64/937",
      medium: "56/2041",
      hard: "29/923",
      submissions: 253,
      rank: "1,050,565"
    },
    icon: <Code className="w-8 h-8 text-yellow-500" />,
    color: "from-yellow-500/20 to-orange-500/20",
    glow: "group-hover:shadow-[0_0_50px_rgba(245,158,11,0.2)]"
  },
  {
    name: "HackerRank",
    username: "@gowthamashanmug1",
    link: "https://www.hackerrank.com/profile/gowthamashanmug1",
    badge: "Python 4-Star",
    details: {
      certificates: ["Problem Solving (Basic)", "Python (Basic)"],
      skills: ["C", "C++", "Java", "Python", "SQL"],
      milestones: "Ranked top 10% in Python challenges"
    },
    icon: <Trophy className="w-8 h-8 text-green-500" />,
    color: "from-green-500/20 to-emerald-500/20",
    glow: "group-hover:shadow-[0_0_50px_rgba(16,185,129,0.2)]"
  },
  {
    name: "Coursera",
    username: "Gowthama Shanmugam V",
    link: null, // Removed linked click option
    courses: 2,
    details: {
      enrolled: [
        "Supervised Machine Learning: Regression and Classification",
        "Unsupervised Learning, Recommenders, Reinforcement Learning"
      ],
      specialization: "Machine Learning Specialization",
      provider: "DeepLearning.AI"
    },
    icon: <BookOpen className="w-8 h-8 text-blue-500" />,
    color: "from-blue-500/20 to-purple-500/20",
    glow: "group-hover:shadow-[0_0_50px_rgba(59,130,246,0.2)]"
  }
];

export default function Platforms() {
  const [selectedPlatform, setSelectedPlatform] = useState<Platform | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const scrollRef = useRef<HTMLDivElement>(null);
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
    <section id="platforms" className="bg-[#030303] py-12 px-6 md:px-12 lg:px-20 border-t border-white/5 relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        
        {/* Cinematic Heading */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: d(1) }}
          className="text-center mb-8 md:mb-16 relative"
        >
          <span className="text-zinc-400 font-mono text-[8px] md:text-[10px] uppercase tracking-[0.2em] md:tracking-[0.5em] mb-2 md:mb-6 block underline decoration-purple-500/30 underline-offset-8">
            Global Rankings
          </span>
          <h2 className="relative text-4xl sm:text-7xl md:text-8xl lg:text-9xl font-black uppercase tracking-tighter text-white leading-none flex flex-wrap justify-center overflow-hidden py-4 md:py-10">
            <motion.div
              initial={{ letterSpacing: "0.4em", scale: 1.1, opacity: 0 }}
              whileInView={{ letterSpacing: "-0.02em", scale: 1, opacity: 1 }}
              transition={{ duration: d(2), ease: [0.16, 1, 0.3, 1] as const }}
              className="flex flex-wrap justify-center"
            >
              {"Platforms".split("").map((char, i) => (
                <motion.span
                  key={i}
                  initial={{ opacity: 0, filter: "blur(10px)" }}
                  whileInView={{ opacity: 1, filter: "blur(0px)" }}
                  transition={{ duration: d(0.8), delay: d(0.2 + i * 0.05) }}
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
          <div className="h-[1px] w-24 md:w-56 bg-gradient-to-r from-transparent via-purple-600/50 to-transparent mx-auto mt-2 shadow-[0_0_20px_rgba(168,85,247,0.3)]" />
        </motion.div>

        {/* Platforms Grid - Horizontal Scroll on Mobile */}
        <div 
          ref={scrollRef}
          onScroll={handleScroll}
          className="flex sm:grid flex-nowrap sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-10 overflow-x-auto sm:overflow-x-visible pb-6 sm:pb-0 snap-x snap-mandatory no-scrollbar scroll-smooth"
        >
          {PLATFORMS.map((platform, idx) => (
            <div key={platform.name} className="min-w-[85vw] sm:min-w-0 snap-center h-[520px] sm:h-auto">
              <PlatformCard 
                platform={platform} 
                index={idx} 
                onDetails={() => setSelectedPlatform(platform)} 
              />
            </div>
          ))}
        </div>

        {/* Pagination Dots - Mobile Only */}
        <div className="flex sm:hidden justify-center gap-2 mt-4">
          {PLATFORMS.map((_, idx) => (
            <motion.div
              key={idx}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                activeIndex === idx ? "w-8 bg-purple-500 shadow-[0_0_10px_rgba(168,85,247,0.8)]" : "w-1.5 bg-white/20"
              }`}
            />
          ))}
        </div>
      </div>

      {/* Details Modal */}
      <AnimatePresence>
        {selectedPlatform && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[1000] flex items-center justify-center p-0 sm:p-6 md:p-20 bg-black/95 backdrop-blur-3xl"
            onClick={() => setSelectedPlatform(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 50 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 50 }}
              className="relative w-full h-full sm:h-auto sm:max-w-2xl bg-zinc-950 border-y sm:border border-white/10 sm:rounded-[3rem] p-8 md:p-12 overflow-y-auto sm:overflow-hidden shadow-[0_0_100px_rgba(168,85,247,0.1)]"
              onClick={(e) => e.stopPropagation()}
            >
              <button 
                onClick={() => setSelectedPlatform(null)}
                className="absolute top-6 right-6 p-3 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-white transition-all z-10"
              >
                <X className="w-4 h-4 md:w-5 md:h-5" />
              </button>

              <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 sm:gap-6 mb-8 md:mb-12 text-center sm:text-left">
                <div className="p-4 md:p-5 bg-white/5 rounded-2xl border border-white/10">
                  {selectedPlatform.icon}
                </div>
                <div>
                  <h3 className="text-3xl md:text-4xl font-black text-white uppercase tracking-tighter">
                    {selectedPlatform.name}
                  </h3>
                  <p className="text-zinc-500 font-mono text-[10px] uppercase tracking-widest mt-1">
                    {selectedPlatform.username}
                  </p>
                </div>
              </div>

              <div className="space-y-6 md:space-y-8">
                {selectedPlatform.name === "LeetCode" && (
                  <div className="grid grid-cols-2 gap-3 md:gap-4">
                    <div className="p-4 md:p-6 bg-white/5 rounded-2xl md:rounded-3xl border border-white/5">
                      <span className="text-[9px] text-zinc-500 uppercase tracking-widest block mb-1">Easy</span>
                      <span className="text-lg md:text-xl font-bold text-emerald-400">{selectedPlatform.details.easy}</span>
                    </div>
                    <div className="p-4 md:p-6 bg-white/5 rounded-2xl md:rounded-3xl border border-white/5">
                      <span className="text-[9px] text-zinc-500 uppercase tracking-widest block mb-1">Medium</span>
                      <span className="text-lg md:text-xl font-bold text-yellow-500">{selectedPlatform.details.medium}</span>
                    </div>
                    <div className="p-4 md:p-6 bg-white/5 rounded-2xl md:rounded-3xl border border-white/5">
                      <span className="text-[9px] text-zinc-500 uppercase tracking-widest block mb-1">Hard</span>
                      <span className="text-lg md:text-xl font-bold text-red-500">{selectedPlatform.details.hard}</span>
                    </div>
                    <div className="p-4 md:p-6 bg-white/5 rounded-2xl md:rounded-3xl border border-white/5 flex flex-col justify-center">
                      <span className="text-[9px] text-zinc-500 uppercase tracking-widest block mb-1">Acceptance</span>
                      <span className="text-lg md:text-xl font-bold text-white">{selectedPlatform.acceptance}</span>
                    </div>
                  </div>
                )}

                {selectedPlatform.name === "HackerRank" && (
                  <div className="space-y-4 md:space-y-6">
                    <div className="flex flex-wrap gap-2 md:gap-3">
                      {selectedPlatform.details.certificates.map((cert: string) => (
                        <span key={cert} className="px-3 py-1.5 md:px-4 md:py-2 bg-green-500/10 border border-green-500/20 text-green-400 rounded-xl text-[9px] md:text-[10px] font-bold uppercase tracking-widest">
                          {cert}
                        </span>
                      ))}
                    </div>
                    <div className="p-4 md:p-6 bg-white/5 rounded-2xl md:rounded-3xl border border-white/5">
                      <h4 className="text-[10px] font-bold text-zinc-300 uppercase tracking-widest mb-3 md:mb-4 text-center sm:text-left">Core Skills Proficiency</h4>
                      <div className="flex flex-wrap gap-2 justify-center sm:justify-start">
                        {selectedPlatform.details.skills.map((s: string) => (
                          <span key={s} className="px-2.5 py-1 bg-white/5 rounded-lg text-[9px] text-white font-mono">{s}</span>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {selectedPlatform.name === "Coursera" && (
                  <div className="space-y-4 md:space-y-6">
                    <div className="p-4 md:p-6 bg-blue-500/5 rounded-2xl md:rounded-3xl border border-blue-500/10">
                      <span className="text-[9px] text-blue-400 uppercase tracking-widest block mb-1">Specialization</span>
                      <p className="text-lg md:text-xl font-bold text-white uppercase tracking-tight">{selectedPlatform.details.specialization}</p>
                    </div>
                    <div className="space-y-2 md:space-y-3">
                      <h4 className="text-[10px] font-bold text-zinc-300 uppercase tracking-widest pl-2">Curriculum Completed</h4>
                      {selectedPlatform.details.enrolled.map((course: string) => (
                        <div key={course} className="p-3 md:p-4 bg-white/5 rounded-xl md:rounded-2xl border border-white/5 flex items-start gap-3 md:gap-4 group/item transition-colors hover:bg-white/10">
                          <CheckCircle className="w-4 h-4 md:w-5 md:h-5 text-blue-500 flex-shrink-0 mt-0.5" />
                          <p className="text-[10px] md:text-xs text-zinc-200 uppercase tracking-wide font-medium leading-relaxed">{course}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {selectedPlatform.link && (
                <div className="mt-8 md:mt-12">
                  <a 
                    href={selectedPlatform.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full h-14 md:h-16 flex items-center justify-center gap-3 md:gap-4 bg-white text-black rounded-xl md:rounded-2xl font-black uppercase text-[10px] md:text-xs tracking-[0.2em] hover:bg-zinc-200 transition-all active:scale-[0.98]"
                  >
                    View Official Profile
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

function PlatformCard({ platform, index, onDetails }: { platform: Platform; index: number; onDetails: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: index * 0.1 }} // Note: I can also scale these but keeping it simple for now
      className={`group relative p-6 md:p-10 border border-white/5 rounded-[2.5rem] md:rounded-[3.5rem] bg-zinc-950/40 backdrop-blur-xl overflow-hidden transition-all duration-700 hover:border-purple-500/30 ${platform.glow} will-change-transform flex flex-col h-full`}
    >
      {/* Background Gradient */}
      <div className={`absolute inset-0 bg-gradient-to-br ${platform.color} opacity-0 group-hover:opacity-100 transition-opacity duration-700`} />
      
      <div className="relative z-10 flex flex-col h-full">
        <div className="flex justify-between items-start mb-8 md:mb-12">
          <div className="p-4 md:p-5 bg-white/5 rounded-2xl md:rounded-3xl border border-white/10 group-hover:scale-110 group-hover:border-purple-500/20 transition-all duration-500">
            {platform.icon}
          </div>
          {platform.link && (
            <a 
              href={platform.link} 
              target="_blank" 
              rel="noopener noreferrer"
              className="p-2.5 md:p-3 bg-white/5 rounded-full border border-white/10 hover:bg-white/10 text-white transition-all hover:scale-110"
            >
              <ExternalLink className="w-4 h-4 md:w-5 md:h-5" />
            </a>
          )}
        </div>

        <div className="mb-8 md:mb-10 text-center flex-grow flex flex-col justify-center">
          {platform.name === "LeetCode" ? (
            <LeetCodeCircle acceptance={platform.acceptance} solved={platform.solved} />
          ) : platform.name === "HackerRank" ? (
            <HackerRankBadge />
          ) : (
            <div className="py-6 md:py-8">
              <span className="text-6xl md:text-8xl font-black text-white tracking-tighter block mb-2">02</span>
              <span className="text-[10px] text-zinc-500 uppercase tracking-[0.2em] md:tracking-[0.3em]">DeepLearning.AI Courses</span>
            </div>
          )}
        </div>

        <div className="flex flex-col gap-4 md:gap-6">
          <div className="text-center sm:text-left">
            <h3 className="text-2xl md:text-3xl font-black text-white uppercase tracking-tighter group-hover:text-purple-300 transition-colors">
              {platform.name}
            </h3>
            <p className="text-zinc-500 font-mono text-[9px] uppercase tracking-[0.2em] mt-1 md:mt-2">
              {platform.username}
            </p>
          </div>

          <button 
            onClick={onDetails}
            className="w-full flex items-center justify-between px-5 py-3.5 md:px-6 md:py-4 bg-white/5 border border-white/5 rounded-xl md:rounded-2xl text-[9px] md:text-[10px] font-black uppercase tracking-[0.2em] text-zinc-400 group-hover:text-white group-hover:bg-purple-500/10 transition-all group-hover:border-purple-500/20"
          >
            Insights & Details
            <ArrowRight className="w-4 h-4 text-purple-500 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>

      <div className="absolute top-0 right-0 w-[150px] md:w-[200px] h-[150px] md:h-[200px] bg-purple-500/5 blur-[80px] pointer-events-none rounded-full" />
    </motion.div>
  );
}

function LeetCodeCircle({ acceptance, solved }: { acceptance: string; solved: number }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (isInView) {
      setTimeout(() => setCount(solved), 500);
    }
  }, [isInView, solved]);

  return (
    <div ref={ref} className="relative w-40 h-40 mx-auto flex items-center justify-center">
      <svg className="w-full h-full -rotate-90">
        <circle cx="80" cy="80" r="70" className="stroke-white/5 fill-none" strokeWidth="6" />
        <motion.circle 
          cx="80" cy="80" r="70" 
          className="stroke-yellow-500 fill-none" 
          strokeWidth="6"
          strokeLinecap="round"
          initial={{ strokeDasharray: "0 440" }}
          animate={isInView ? { strokeDasharray: "330 440" } : {}}
          transition={{ duration: 2, delay: 0.5, ease: "circOut" }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-4xl font-black text-white tracking-tighter">{count}</span>
        <span className="text-[8px] text-zinc-500 uppercase tracking-widest">{acceptance} ACC.</span>
      </div>
    </div>
  );
}

function HackerRankBadge() {
  return (
    <div className="relative py-4 flex flex-col items-center">
      <div className="relative w-32 h-32 flex items-center justify-center">
        <div className="absolute inset-0 bg-green-500/10 blur-2xl rounded-full" />
        {/* Simplified Hexagon Badge */}
        <div className="w-24 h-24 bg-zinc-900 border-2 border-green-500 shadow-[0_0_30px_rgba(34,197,94,0.3)] rotate-45 flex items-center justify-center rounded-2xl">
          <Trophy className="w-10 h-10 text-green-400 -rotate-45" />
        </div>
      </div>
      <div className="mt-6 flex flex-col items-center gap-1">
        <div className="flex gap-1">
          {[1,2,3,4].map(i => <Star key={i} className="w-3 h-3 fill-green-500 text-green-500" />)}
        </div>
        <span className="text-[10px] text-green-400 font-black uppercase tracking-widest">Python 4-Star</span>
      </div>
    </div>
  );
}
