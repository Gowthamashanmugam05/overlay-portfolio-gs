"use client";

import { motion } from "framer-motion";
import { 
  Mail, 
  MessageSquare, 
  Send, 
  ArrowRight, 
  Globe, 
  MapPin, 
  Clock,
  ExternalLink
} from "lucide-react";
import { useState, useEffect } from "react";
import Image from "next/image";
import Magnetic from "./Magnetic";

const LinkedinIcon = ({ className }: { className?: string }) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    width="24" 
    height="24" 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
    <rect x="2" y="9" width="4" height="12"></rect>
    <circle cx="4" cy="4" r="2"></circle>
  </svg>
);

const InstagramIcon = ({ className }: { className?: string }) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    width="24" 
    height="24" 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
  >
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
  </svg>
);

const CONTACT_METHODS = [
  {
    icon: <Mail className="w-5 h-5" />,
    label: "Send Email",
    value: "gowthamashanmugam05@gmail.com",
    href: "mailto:gowthamashanmugam05@gmail.com",
    color: "bg-blue-500/20 text-blue-400 border-blue-500/30"
  },
  {
    icon: <MessageSquare className="w-5 h-5" />,
    label: "WhatsApp Message",
    value: "+91 6380232741",
    href: "https://wa.me/916380232741",
    color: "bg-green-500/20 text-green-400 border-green-500/30"
  },
  {
    icon: <LinkedinIcon className="w-5 h-5" />,
    label: "LinkedIn Message",
    value: "Gowthama Shanmugam V",
    href: "https://linkedin.com/in/gowthamashanmugam",
    color: "bg-sky-500/20 text-sky-400 border-sky-500/30"
  },
  {
    icon: <Send className="w-5 h-5" />,
    label: "Telegram Message",
    value: "@gowthamashanmugam",
    href: "https://t.me/gowthamashanmugam",
    color: "bg-indigo-500/20 text-indigo-400 border-indigo-500/30"
  },
  {
    icon: <InstagramIcon className="w-5 h-5" />,
    label: "Instagram Profile",
    value: "@geld_ist_alless",
    href: "https://www.instagram.com/geld_ist_alless?igsh=OHVvbnBkNXV4YTl2",
    color: "bg-pink-500/20 text-pink-400 border-pink-500/30"
  }
];

export default function Contact() {
  const [currentTime, setCurrentTime] = useState({ time: "", date: "" });

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const date = now.toLocaleDateString("en-GB", { 
        day: "2-digit", 
        month: "short", 
        year: "numeric" 
      });
      const time = now.toLocaleTimeString("en-US", { 
        hour: "2-digit", 
        minute: "2-digit", 
        second: "2-digit", 
        hour12: true 
      });
      setCurrentTime({ time, date });
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const GALLERY_IMAGES = [
    "/contact/me/nbn1.jpg",
    "/contact/me/2gallery.Webp",
    "/contact/me/3gallery.jpeg",
    "/contact/me/4gallery.Webp",
    "/contact/me/5gallery.Webp",
    "/contact/me/6gallery.Webp",
    "/contact/me/7gallery.Webp",
  ];

  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % GALLERY_IMAGES.length);
    }, 3000);
    return () => clearInterval(timer);
  }, [GALLERY_IMAGES.length]);

  return (
    <section id="contact" className="relative bg-black py-10 md:py-16 px-6 md:px-12 lg:px-20 overflow-hidden flex flex-col justify-center border-t border-white/5">
      
      {/* Background Ambience */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 -right-10 md:-right-20 w-48 h-48 md:w-96 md:h-96 bg-purple-600/10 blur-[60px] md:blur-[120px] rounded-full" />
        <div className="absolute bottom-1/4 -left-10 md:-left-20 w-48 h-48 md:w-96 md:h-96 bg-purple-500/10 blur-[60px] md:blur-[120px] rounded-full" />
        <div className="absolute inset-0 opacity-[0.1] bg-[url('https://grainy-gradients.vercel.app/noise.svg')] mix-blend-soft-light" />
      </div>

      <div className="max-w-7xl mx-auto w-full relative z-10">
        
        {/* Header Section */}
        <div className="mb-4 md:mb-6 text-center lg:text-left">
          <motion.div
            initial={{ opacity: 0, x: -10 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="flex items-center justify-center lg:justify-start gap-2 md:gap-3 mb-3 md:mb-4"
          >
            <span className="h-[1px] w-6 md:w-12 bg-purple-500" />
            <span className="text-purple-400 font-mono text-[8px] md:text-[10px] uppercase tracking-[0.2em] md:tracking-[0.4em] font-bold">Contact</span>
          </motion.div>
          
          <h2 className="text-4xl sm:text-7xl md:text-8xl lg:text-9xl font-black text-white uppercase tracking-tighter leading-none flex flex-wrap justify-center lg:justify-start">
            {"Let's Build the Next Big Thing".split(" ").map((word, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0, filter: "blur(10px)", y: 10 }}
                whileInView={{ opacity: 1, filter: "blur(0px)", y: 0 }}
                transition={{ duration: 0.8, delay: i * 0.1 }}
                className="mr-[0.3em]"
              >
                {word === "Big" || word === "Thing" ? (
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-purple-600">{word}</span>
                ) : word}
              </motion.span>
            ))}
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-8 items-center">
          
          {/* Left Side: Contact Tags */}
          <div className="space-y-4 md:space-y-6 order-2 lg:order-1 relative z-20">
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="flex flex-col sm:flex-row items-start sm:items-center gap-6 mb-4 md:mb-6"
            >
              <p className="text-zinc-500 text-[11px] md:text-sm max-w-md leading-relaxed">
                Have an idea or a project in mind? Reach out through any of these channels and let&apos;s talk about it.
              </p>
              <div className="flex items-center gap-3 md:gap-8 py-2 border-l border-white/10 pl-4 md:pl-10">
                 {[
                   { src: "/contact/flag-of-indian-vector-logo-free-download-115743226158xq96mxmjp-removebg-preview.png", alt: "India Logo" },
                   { src: "/contact/Flag_of_Tamil_Nadu.svg-removebg-preview.png", alt: "TN Logo" },
                   { src: "/contact/kangayam%20logo.jpeg", alt: "Kangayam Logo", rounded: true }
                 ].map((logo, i) => (
                   <motion.img
                     key={i}
                     src={logo.src}
                     alt={logo.alt}
                     initial={{ opacity: 0, x: -20, filter: "blur(5px)" }}
                     whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                     transition={{ duration: 0.8, delay: 0.5 + (i * 0.2), ease: "easeOut" }}
                     whileHover={{ 
                       scale: 1.1, 
                       y: -5,
                       transition: { duration: 0.3 }
                     }}
                     className={`h-10 sm:h-24 lg:h-28 w-auto object-contain transition-shadow duration-500 cursor-help ${logo.rounded ? 'rounded-lg shadow-xl' : ''}`}
                   />
                 ))}
              </div>
            </motion.div>
            
            <div className="grid grid-cols-1 gap-2.5 md:gap-4">
              {CONTACT_METHODS.map((method, i) => (
                <Magnetic key={method.label}>
                  <motion.a
                    href={method.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: 0.4 + (i * 0.1) }}
                    className={`group flex items-center justify-between p-3 md:p-4 rounded-xl md:rounded-2xl border ${method.color} transition-all duration-500 hover:scale-[1.01] hover:shadow-2xl backdrop-blur-sm`}
                  >
                    <div className="flex items-center gap-3 md:gap-6">
                      <div className="p-2 md:p-4 rounded-lg md:rounded-2xl bg-white/5 border border-white/10 group-hover:bg-purple-500/20 transition-colors">
                        {/* Scale down icons on mobile */}
                        <div className="scale-75 md:scale-100">
                          {method.icon}
                        </div>
                      </div>
                      <div className="flex flex-col">
                        <span className="text-[7px] md:text-[9px] uppercase font-mono tracking-widest font-bold opacity-60 mb-0.5 md:mb-1">{method.label}</span>
                        <span className="text-white font-bold text-xs md:text-base tracking-wide truncate max-w-[140px] sm:max-w-none">{method.value}</span>
                      </div>
                    </div>
                    <div className="h-8 w-8 md:h-12 md:w-12 rounded-full border border-white/10 flex items-center justify-center group-hover:bg-purple-500 group-hover:border-purple-500 text-white transition-all">
                      <ArrowRight className="w-3 h-3 md:w-5 md:h-5 group-hover:rotate-[-45deg] transition-transform" />
                    </div>
                  </motion.a>
                </Magnetic>
              ))}
            </div>

            {/* Quick Info Grid - Moved Back Here */}
            <motion.div 
               initial={{ opacity: 0, y: 15 }}
               whileInView={{ opacity: 1, y: 0 }}
               transition={{ delay: 0.8 }}
               className="grid grid-cols-2 gap-3 md:gap-4 mt-8 md:mt-12"
            >
              <div className="p-3 md:p-4 rounded-xl md:rounded-2xl bg-white/5 border border-white/10 flex flex-col justify-center">
                <div className="flex items-center gap-1.5 mb-1.5 md:mb-3">
                  <MapPin className="text-purple-500 w-3 h-3 md:w-3.5 md:h-3.5" />
                  <span className="text-[7px] md:text-[8px] text-zinc-500 uppercase tracking-widest font-black">Location</span>
                </div>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                  <span className="text-white font-black text-xs md:text-sm uppercase tracking-tight">India</span>
                  <span className="text-zinc-500 font-bold text-[10px] md:text-xs uppercase">Tamil Nadu</span>
                  <span className="text-purple-400 font-bold text-[10px] md:text-xs uppercase opacity-90">641014</span>
                </div>
              </div>
              <div className="p-3 md:p-4 rounded-xl md:rounded-2xl bg-white/5 border border-white/10 flex flex-col justify-center">
                <div className="flex items-center gap-1.5 mb-1 md:mb-2">
                  <Clock className="text-purple-500 w-3.5 h-3.5 md:w-4 md:h-4" />
                  <span className="text-[8px] md:text-[10px] text-zinc-500 uppercase tracking-widest font-black">Time</span>
                </div>
                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-0.5">
                  <span className="text-white font-black text-sm md:text-base uppercase tracking-tight">
                    {currentTime.time || "00:00:00 AM"}
                  </span>
                  <span className="text-zinc-500 font-bold text-[9px] md:text-[11px] uppercase tracking-widest">
                    {currentTime.date || "Loading..."}
                  </span>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right Side: 3D Gallery Display */}
          <div className="flex flex-col items-center gap-5 order-1 lg:order-2 justify-center relative z-10 w-full lg:w-auto pt-6 md:pt-12 lg:pt-16">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="relative w-full max-w-[400px] sm:max-w-[550px] lg:max-w-[700px] h-[350px] md:h-[500px] flex items-center justify-center sm:pointer-events-auto"
            >
              {/* Dynamic Perspective Gallery */}
              <div className="relative w-full h-full perspective-[2500px] flex items-center justify-center" style={{ transformStyle: "preserve-3d" }}>
                
                {GALLERY_IMAGES.map((img, idx) => {
                  const total = GALLERY_IMAGES.length;
                  const diff = (idx - activeIndex + total) % total;
                  
                  const isMain = diff === 0;
                  const isVisible = diff <= 2 || diff >= total - 2;
                  
                  let x = 0;
                  let z = 0;
                  let rotateY = 0;
                  let opacity = 0;
                  
                  // Back images only visible at 30% as requested
                  if (diff === 0) { 
                    x = 0; z = 250; rotateY = 0; opacity = 1; 
                  } else if (diff === 1) { 
                    x = 220; z = 0; rotateY = -45; opacity = 0.3; 
                  } else if (diff === 2) { 
                    x = 380; z = -200; rotateY = -70; opacity = 0.1; 
                  } else if (diff === total - 1) { 
                    x = -220; z = 0; rotateY = 45; opacity = 0.3; 
                  } else if (diff === total - 2) { 
                    x = -380; z = -200; rotateY = 70; opacity = 0.1; 
                  }

                  return (
                    <motion.div
                      key={img}
                      animate={{ 
                        opacity: isVisible ? opacity : 0, 
                        x: x * (typeof window !== 'undefined' && window.innerWidth < 768 ? 0.4 : 1.2), 
                        z: z, 
                        rotateY: rotateY,
                        scale: isMain ? 1 : 0.8,
                      }}
                      transition={{ 
                        duration: 1, 
                        ease: [0.16, 1, 0.3, 1] as const
                      }}
                      onViewportEnter={() => {
                        // User can scroll/hover to interact
                      }}
                      className={`absolute w-[180px] sm:w-[260px] md:w-[340px] aspect-[4/5] rounded-[2rem] md:rounded-[2.5rem] overflow-hidden border border-white/5 bg-zinc-900/50 shadow-2xl transition-all ${isMain ? 'z-30' : 'z-20'}`}
                      style={{
                        transformStyle: "preserve-3d",
                        pointerEvents: isVisible ? "auto" : "none"
                      }}
                    >
                      <div className="w-full h-full relative overflow-hidden">
                        <img 
                          src={img} 
                          alt="Carousel" 
                          className="w-full h-full object-cover select-none"
                          draggable="false"
                        />
                        {/* Dramatic dark overlay for back cards */}
                        {!isMain && (
                          <div className="absolute inset-0 bg-black/40 transition-opacity" />
                        )}
                        <div className="absolute inset-0 bg-gradient-to-tr from-black/20 to-transparent pointer-events-none" />
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          </div>

        </div>

      </div>
    </section>
  );
}
