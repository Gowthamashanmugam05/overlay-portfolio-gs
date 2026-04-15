"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Award, ExternalLink, X, ZoomIn, ChevronDown } from "lucide-react";
import { useState } from "react";
import Image from "next/image";

type Certificate = {
  title: string;
  issuer: string;
  category: string;
  image: string;
  link: string;
};

const CERTIFICATES = [
  {
    title: "Advanced AI Tools",
    issuer: "Be10x",
    category: "AI / ML / GenAI",
    image: "/certificates/ai-tools.webp",
    link: "#",
  },
  {
    title: "Business Intelligence using Power BI",
    issuer: "Skill Nation",
    category: "Data & BI",
    image: "/certificates/power-bi.webp",
    link: "#",
  },
  {
    title: "Python, DSA, DBMS",
    issuer: "ByteXL",
    category: "Programming & Backend",
    image: "/certificates/python-dsa.webp",
    link: "#",
  },
  {
    title: "Machine Learning",
    issuer: "Coursera",
    category: "AI / ML / GenAI",
    image: "/certificates/machine-learning.webp",
    link: "#",
  },
  {
    title: "AWS Solutions Architecture",
    issuer: "Forage",
    category: "Cloud & Infrastructure",
    image: "/certificates/aws.webp",
    link: "#",
  },
  {
    title: "UX Design Introduction",
    issuer: "LLOYDS Banking Group",
    category: "Product & Collaboration Tools",
    image: "/certificates/ux-design.webp",
    link: "#",
  },
  {
    title: "Generative AI Foundations",
    issuer: "Prodigy InfoTech",
    category: "AI / ML / GenAI",
    image: "/certificates/genai.webp",
    link: "#",
  }
];

const CATEGORIES = [
  "All",
  "AI / ML / GenAI",
  "Programming & Backend",
  "Cloud & Infrastructure",
  "Data & BI",
  "Product & Collaboration Tools"
];

export default function Certificates() {
  const [selectedCert, setSelectedCert] = useState<Certificate | null>(null);
  const [activeTab, setActiveTab] = useState("All");
  const [activeIndex, setActiveIndex] = useState(0);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
    const target = e.target as HTMLDivElement;
    const index = Math.round(target.scrollLeft / target.clientWidth);
    if (index !== activeIndex) setActiveIndex(index);
  };

  const filteredCertificates = activeTab === "All" 
    ? CERTIFICATES 
    : CERTIFICATES.filter(cert => cert.category === activeTab);

  return (
    <section id="certificates" className="bg-[#030303] py-12 md:py-24 px-6 md:px-12 lg:px-20 border-t border-white/5 relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        
        {/* Centered Heading with Cinematic Effect */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1 }}
          className="text-center mb-10 md:mb-16 relative"
        >
          <span className="text-zinc-400 font-mono text-[8px] md:text-[10px] uppercase tracking-[0.3em] md:tracking-[0.5em] mb-4 md:mb-6 block underline decoration-purple-500/30 underline-offset-8">
            Validating Expertise
          </span>
          <h2 className="relative text-4xl sm:text-7xl md:text-8xl lg:text-9xl font-black uppercase tracking-tighter text-white leading-none flex flex-wrap justify-center overflow-hidden py-4 md:py-10">
            <motion.div
              initial={{ letterSpacing: "0.4em", scale: 1.1, opacity: 0 }}
              whileInView={{ letterSpacing: "-0.02em", scale: 1, opacity: 1 }}
              transition={{ duration: 2, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-wrap justify-center"
            >
              {"Certifications".split("").map((char, i) => (
                <motion.span
                  key={i}
                  initial={{ opacity: 0, filter: "blur(10px)" }}
                  whileInView={{ opacity: 1, filter: "blur(0px)" }}
                  transition={{ 
                    duration: 0.8, 
                    delay: 0.2 + i * 0.05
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

        {/* Cinematic Category Dropdown */}
        <div className="relative flex justify-center mb-12 md:mb-20 z-50">
          <div className="relative w-full max-w-[280px] md:max-w-md">
            <button
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              className="w-full px-6 py-3 md:px-8 md:py-4 rounded-2xl bg-zinc-950/50 backdrop-blur-3xl border border-white/10 flex items-center justify-between text-white group hover:border-purple-500/50 transition-all duration-500 shadow-[0_10px_30px_rgba(0,0,0,0.3)]"
            >
              <div className="flex flex-col items-start">
                <span className="text-purple-500 font-mono text-[8px] uppercase tracking-widest mb-1 opacity-60">Filter by category</span>
                <span className="text-[10px] md:text-sm font-black uppercase tracking-tighter">{activeTab}</span>
              </div>
              <motion.div
                animate={{ rotate: isDropdownOpen ? 180 : 0 }}
                transition={{ duration: 0.3 }}
                className="text-purple-500"
              >
                <ChevronDown className="w-5 h-5" />
              </motion.div>
            </button>

            <AnimatePresence>
              {isDropdownOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.95 }}
                  transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute top-full left-0 right-0 mt-3 p-2 bg-zinc-950/95 backdrop-blur-3xl border border-white/10 rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.6)] overflow-hidden"
                >
                  {CATEGORIES.map((cat) => (
                    <button
                      key={cat}
                      onClick={() => {
                        setActiveTab(cat);
                        setIsDropdownOpen(false);
                      }}
                      className={`w-full text-left px-5 py-3 rounded-xl text-[10px] md:text-xs font-bold uppercase tracking-widest transition-all duration-300 relative group overflow-hidden ${
                        activeTab === cat 
                        ? "text-purple-400 bg-purple-500/10" 
                        : "text-zinc-500 hover:text-white hover:bg-white/5"
                      }`}
                    >
                      {cat}
                      {activeTab === cat && (
                        <motion.div 
                          layoutId="activeGlow"
                          className="absolute left-0 top-0 bottom-0 w-1 bg-purple-500 shadow-[0_0_15px_rgba(168,85,247,0.8)]" 
                        />
                      )}
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Certificates Grid - Horizontal Scroll on Mobile */}
        <div 
          onScroll={handleScroll}
          className="flex sm:grid flex-nowrap sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 overflow-x-auto sm:overflow-x-visible pb-6 sm:pb-0 snap-x snap-mandatory no-scrollbar min-h-[400px] scroll-smooth"
        >
          <AnimatePresence mode="popLayout">
            {filteredCertificates.map((cert, index) => (
              <motion.div
                layout
                key={cert.title}
                initial={{ opacity: 0, scale: 0.9, y: 30 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 30 }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                className="min-w-[85vw] sm:min-w-0 snap-center px-1"
              >
                <div
                  className="group relative p-6 md:p-6 border border-white/5 bg-zinc-950/40 rounded-2xl md:rounded-[2rem] backdrop-blur-xl overflow-hidden cursor-pointer hover:border-purple-500/30 transition-all duration-700 h-full flex flex-col"
                  onClick={() => setSelectedCert(cert)}
                >
                  {/* Background Glow */}
                  <div className="absolute inset-0 bg-gradient-to-br from-purple-500/0 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                  
                  <div className="relative z-10 flex flex-col h-full">
                    <div className="flex justify-between items-start mb-6 md:mb-8">
                      <div className="p-3 md:p-3.5 bg-purple-600/10 rounded-xl md:rounded-2xl text-purple-400 group-hover:scale-110 group-hover:bg-purple-600/20 transition-all duration-500">
                        <Award className="w-5 h-5 md:w-6 md:h-6" />
                      </div>
                      <ZoomIn className="w-4 h-4 md:w-5 md:h-5 text-zinc-600 group-hover:text-purple-400 opacity-0 group-hover:opacity-100 transition-all" />
                    </div>
|
                    <div className="space-y-2 md:space-y-3 flex-grow">
                      <span className="text-purple-500 font-mono text-[8px] md:text-[9px] uppercase tracking-[0.2em] md:tracking-[0.25em] font-bold">
                        {cert.category}
                      </span>
                      <h3 className="text-lg md:text-xl font-black text-white uppercase tracking-tighter leading-tight group-hover:text-purple-300 transition-colors">
                        {cert.title}
                      </h3>
                      <div className="flex items-center gap-2 pt-2 md:pt-3">
                        <div className="h-[1px] w-4 bg-zinc-700 group-hover:w-8 transition-all" />
                        <p className="text-zinc-500 text-[9px] md:text-[10px] font-mono uppercase tracking-[0.2em] group-hover:text-zinc-300">
                          {cert.issuer}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Corner Shimmer */}
                  <div className="absolute top-0 right-0 w-[200px] h-[200px] bg-purple-500/5 blur-[80px] pointer-events-none rounded-full" />
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Pagination Dots - Mobile Only */}
        <div className="flex sm:hidden justify-center gap-2 mt-4">
          {filteredCertificates.map((_, idx) => (
            <motion.div
              key={idx}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                activeIndex === idx ? "w-8 bg-purple-500 shadow-[0_0_10px_rgba(168,85,247,0.8)]" : "w-1.5 bg-white/20"
              }`}
            />
          ))}
        </div>
      </div>

      {/* Certificate Modal / Popup */}
      <AnimatePresence>
        {selectedCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[1000] flex items-center justify-center p-4 md:p-20 bg-black/95 backdrop-blur-3xl"
            onClick={() => setSelectedCert(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 50 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 50 }}
              className="relative w-full max-w-5xl bg-zinc-950 border border-white/10 rounded-2xl md:rounded-[3rem] overflow-hidden shadow-[0_0_100px_rgba(168,85,247,0.1)]"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex flex-col md:flex-row h-full max-h-[90vh] overflow-y-auto">
                {/* Image Side */}
                <div className="w-full md:w-3/5 bg-zinc-900 flex items-center justify-center p-6 md:p-4 min-h-[250px] md:min-h-[400px] relative group">
                  <Image 
                    src={selectedCert.image} 
                    alt={selectedCert.title}
                    fill
                    className="object-contain p-4 md:p-8 opacity-60 group-hover:opacity-100 transition-opacity duration-700"
                    placeholder="blur"
                    blurDataURL="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII="
                  />
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-10">
                    <Award className="w-20 h-20 text-white" />
                  </div>
                </div>

                {/* Info Side */}
                <div className="w-full md:w-2/5 p-8 md:p-12 flex flex-col justify-between border-t md:border-t-0 md:border-l border-white/5 bg-zinc-950/50 backdrop-blur-md">
                  <div>
                    <button 
                      onClick={() => setSelectedCert(null)}
                      className="absolute top-4 right-4 md:top-8 md:right-8 p-2 md:p-3 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-white transition-all hover:scale-110 z-20"
                    >
                      <X className="w-4 h-4 md:w-5 md:h-5" />
                    </button>

                    <div className="space-y-6 md:space-y-8 pt-4 md:pt-0">
                      <div>
                        <span className="px-3 py-1 md:px-4 md:py-1.5 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-400 font-mono text-[8px] md:text-[10px] uppercase tracking-widest mb-4 md:mb-6 inline-block font-bold">
                          {selectedCert.category}
                        </span>
                        <h2 className="text-2xl md:text-5xl font-black text-white uppercase tracking-tighter leading-none mb-3 md:mb-4">
                          {selectedCert.title}
                        </h2>
                        <p className="text-zinc-500 font-mono text-[10px] md:text-xs uppercase tracking-widest">
                          Issued by {selectedCert.issuer}
                        </p>
                      </div>

                      <div className="h-[1px] w-full bg-white/5" />

                      <p className="text-zinc-400 text-[10px] md:text-sm leading-relaxed uppercase tracking-wider font-medium">
                        This certification validates technical proficiency and mastery in the domain of <span className="text-purple-400 font-bold">{selectedCert.category}</span>.
                      </p>
                    </div>
                  </div>

                  <div className="pt-8 md:pt-12 space-y-3 md:space-y-4">
                    <a 
                      href={selectedCert.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full flex items-center justify-center gap-2 md:gap-3 px-6 py-3 md:px-8 md:py-4 rounded-xl md:rounded-2xl bg-purple-600 text-white font-black uppercase text-[10px] md:text-xs tracking-widest hover:bg-purple-500 transition-all hover:shadow-[0_0_30px_rgba(168,85,247,0.4)] active:scale-95 group/btn"
                    >
                      Verify Credential
                      <ExternalLink className="w-3.5 h-3.5 md:w-4 md:h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                    </a>
                    <button
                      onClick={() => setSelectedCert(null)}
                      className="w-full text-zinc-600 hover:text-white text-[8px] md:text-[10px] font-black uppercase tracking-[0.2em] transition-colors py-2"
                    >
                      CLOSE PREVIEW
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
