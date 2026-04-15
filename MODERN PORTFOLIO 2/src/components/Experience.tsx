"use client";

import { motion } from "framer-motion";
import React, { useRef, useState, useEffect } from "react";
import { FileText, Award, Clock, MapPin } from "lucide-react";

// Custom GitHub SVG component for stability
const GithubSVG = ({ className = "w-4 h-4" }: { className?: string }) => (
  <svg 
    role="img" 
    viewBox="0 0 24 24" 
    xmlns="http://www.w3.org/2000/svg" 
    fill="currentColor"
    className={className}
  >
    <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.43.372.823 1.102.823 2.222 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/>
  </svg>
);

const EXPERIENCES = [
  {
    company: "WebGen Technology",
    role: "MERN Stack Intern",
    period: "August 2024",
    duration: "1 Month",
    location: "Kolkata, India",
    locationLink: "https://www.google.com/search?q=WebGen+Technology+Kolkata",
    description: "Hands-on experience in building full-stack applications using React, Node.js, and MongoDB. Developed responsive components and integrated RESTful APIs.",
    tags: ["React", "Express", "Node.js", "MongoDB"],
    offerLetter: "#",
    certificate: "#",
    githubRepo: "https://github.com/Gowthamashanmugam05",
    year: 2024
  },
  {
    company: "CodeSoft",
    role: "Python Development Intern",
    period: "January 2025",
    duration: "1 Month",
    location: "Remote",
    locationLink: "#",
    description: "Developed various Python-based applications and refined core programming and DSA skills. Focused on automation scripts and backend logic.",
    tags: ["Python", "DSA", "Oops", "Automation"],
    offerLetter: "#",
    certificate: "#",
    githubRepo: "https://github.com/Gowthamashanmugam05",
    year: 2025
  },
  {
    company: "Prodigy InfoTech",
    role: "Machine Learning Intern",
    period: "June 2025",
    duration: "1 Month",
    location: "Remote",
    locationLink: "#",
    description: "Focusing on supervised learning algorithms, data analysis using Pandas, and predictive modeling for real-world datasets.",
    tags: ["Scikit-learn", "NumPy", "Data Analysis", "Matplotlib"],
    offerLetter: "#",
    certificate: "#",
    githubRepo: "https://github.com/Gowthamashanmugam05",
    year: 2025.5 // To keep June after January
  },
  {
    company: "Prodigy InfoTech",
    role: "Generative AI Intern",
    period: "March 2026",
    duration: "1 Month",
    location: "Remote",
    locationLink: "#",
    description: "Architecting advanced GenAI solutions, working with RAG pipelines, and fine-tuning LLMs for specialized domain tasks. Focusing on autonomous agent workflows.",
    tags: ["Generative AI", "RAG", "LLMs", "LangChain"],
    offerLetter: "#",
    certificate: "#",
    githubRepo: "https://github.com/Gowthamashanmugam05",
    year: 2026
  }
];

export default function Experience() {
  const containerRef = useRef<HTMLDivElement>(null);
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
    <section id="experience" ref={containerRef} className="bg-[#030303] py-12 md:py-24 px-6 md:px-12 lg:px-20 border-t border-white/5 relative overflow-hidden">
      <div className="max-w-7xl mx-auto relative">
        
        {/* Centered Heading with Cinematic Effect */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: d(1) }}
          className="text-center mb-10 md:mb-16 relative group"
        >
          <span className="text-zinc-400 font-mono text-[8px] md:text-[10px] uppercase tracking-[0.3em] md:tracking-[0.5em] mb-4 md:mb-6 block underline decoration-purple-500/30 underline-offset-8">
            Professional Journey
          </span>
          <h2 className="relative text-4xl sm:text-7xl md:text-8xl lg:text-9xl font-black uppercase tracking-tighter text-white leading-none flex flex-wrap justify-center overflow-hidden py-4 md:py-10">
            <motion.div
              initial={{ letterSpacing: "0.4em", scale: 1.1, opacity: 0 }}
              whileInView={{ letterSpacing: "-0.02em", scale: 1, opacity: 1 }}
              transition={{ duration: d(2), ease: [0.16, 1, 0.3, 1] as const }}
              className="flex flex-wrap justify-center"
            >
              {"Experience".split("").map((char, i) => (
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
          <div className="h-[1px] w-24 md:w-56 bg-gradient-to-r from-transparent via-purple-600/50 to-transparent mx-auto mt-2 shadow-[0_0_20px_rgba(168,85,247,0.3)]" />
        </motion.div>

        {/* Experience Cards - Horizontal Scroll on Mobile */}
        <div 
          onScroll={handleScroll}
          className="flex sm:grid flex-nowrap sm:grid-cols-1 gap-8 md:gap-12 overflow-x-auto sm:overflow-x-visible pb-6 sm:pb-0 snap-x snap-mandatory no-scrollbar scroll-smooth"
        >
          {EXPERIENCES.map((exp, index) => (
            <div key={`${exp.company}-${index}`} className="min-w-[90vw] sm:min-w-0 snap-center px-1 h-[600px] sm:h-auto">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                className="relative group p-6 md:p-10 border border-white/5 rounded-2xl md:rounded-[3rem] bg-zinc-950/40 backdrop-blur-xl overflow-hidden will-change-transform hover:border-purple-500/30 hover:shadow-[0_0_80px_rgba(168,85,247,0.05)] h-full"
              >
                {/* Animated Glow on Hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-purple-500/0 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                
                <div className="relative z-10 flex flex-col md:flex-row gap-8 lg:gap-20">
                  {/* Left Side: Period & Company */}
                  <div className="md:w-1/3 flex flex-col items-center md:items-start text-center md:text-left">
                    <div className="flex items-center gap-3 mb-4">
                      <span className="px-3 py-1 md:px-4 md:py-1.5 rounded-full bg-white/5 border border-white/10 text-zinc-100 font-mono text-[8px] md:text-[10px] uppercase tracking-widest shadow-xl">
                        {exp.period}
                      </span>
                    </div>
                    <h3 className="text-xl md:text-4xl font-black text-white uppercase tracking-tighter leading-none group-hover:text-purple-400 transition-colors">
                      {exp.company}
                    </h3>
                    <div className="mt-4 md:mt-8 space-y-3 w-full">
                      <div className="flex items-center justify-center md:justify-start gap-3 text-zinc-400 group-hover:text-zinc-200 transition-colors">
                        <Clock className="w-3.5 h-3.5 text-purple-500" />
                        <span className="text-[10px] md:text-xs uppercase font-mono tracking-widest font-bold">Duration: {exp.duration}</span>
                      </div>
                      <div className="flex items-center justify-center md:justify-start gap-3 text-zinc-400 group-hover:text-zinc-200 transition-colors">
                        <MapPin className="w-3.5 h-3.5 text-purple-500" />
                        <a href={exp.locationLink} target="_blank" rel="noopener noreferrer" className="text-[10px] md:text-xs uppercase font-mono tracking-widest font-bold hover:text-white underline decoration-white/20 truncate max-w-[200px]">
                          {exp.location}
                        </a>
                      </div>
                    </div>
                  </div>

                  {/* Right Side: Role, Desc & Action Buttons */}
                  <div className="md:w-2/3 flex flex-col justify-between">
                    <div>
                      <h4 className="text-lg md:text-2xl font-black text-purple-300 mb-4 md:mb-6 uppercase tracking-tight flex items-center justify-center md:justify-start gap-3">
                        <span className="hidden md:block h-[2px] w-8 bg-purple-500" />
                        {exp.role}
                      </h4>
                      <p className="text-zinc-400 text-xs md:text-lg font-medium mb-6 md:mb-10 max-w-3xl leading-relaxed uppercase tracking-wide text-center md:text-left">
                        {exp.description}
                      </p>
                      <div className="flex flex-wrap justify-center md:justify-start gap-2 mb-8 md:mb-10">
                        {exp.tags.map(tag => (
                          <span key={tag} className="text-[8px] md:text-[10px] text-zinc-100 border border-white/20 px-2 py-1 md:px-3 md:py-1.5 rounded-md md:rounded-lg uppercase tracking-widest bg-white/5 hover:bg-white/10 transition-colors">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                      <ExperienceButton 
                        href={exp.offerLetter} 
                        icon={<FileText className="w-4 h-4" />} 
                        label="Offer Letter" 
                      />
                      <ExperienceButton 
                        href={exp.certificate} 
                        icon={<Award className="w-4 h-4" />} 
                        label="Certificate" 
                      />
                      <ExperienceButton 
                        href={exp.githubRepo} 
                        icon={<GithubSVG className="w-4 h-4" />} 
                        label="GitHub Repo" 
                      />
                    </div>
                  </div>
                </div>

                <div className="absolute top-0 right-0 w-[300px] h-[300px] md:w-[500px] md:h-[500px] bg-purple-500/5 blur-[80px] md:blur-[120px] pointer-events-none rounded-full -translate-y-1/2 translate-x-1/2" />
              </motion.div>
            </div>
          ))}
        </div>

        {/* Pagination Dots - Mobile Only */}
        <div className="flex sm:hidden justify-center gap-2 mt-4">
          {EXPERIENCES.map((_, idx) => (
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

function ExperienceButton({ href, icon, label, className = "" }: { href: string; icon: React.ReactNode; label: string; className?: string }) {
  return (
    <a 
      href={href} 
      target="_blank" 
      rel="noopener noreferrer"
      className={`flex items-center justify-center gap-2 md:gap-3 px-4 py-3 md:px-6 md:py-4 rounded-xl md:rounded-2xl bg-white/5 border border-white/10 text-white font-black uppercase text-[8px] md:text-[10px] tracking-[0.2em] hover:bg-purple-500/10 hover:border-purple-500/50 hover:-translate-y-1 transition-all active:scale-95 group/btn overflow-hidden relative ${className}`}
    >
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover/btn:translate-x-full transition-transform duration-1000" />
      <span className="text-purple-400 group-hover/btn:scale-110 transition-transform">{icon}</span>
      {label}
    </a>
  );
}
