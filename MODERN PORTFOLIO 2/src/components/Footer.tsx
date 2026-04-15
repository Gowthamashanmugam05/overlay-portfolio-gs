"use client";

import { motion } from "framer-motion";
import { 
  ArrowUpRight, 
  Mail, 
  MessageSquare, 
  Globe,
  Cpu,
  Layers,
  Zap,
  ShieldCheck
} from "lucide-react";
import Magnetic from "./Magnetic";

// Custom icons to avoid build errors with lucide-react versioning
const GithubIcon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>
);

const LinkedinIcon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
);

const InstagramIcon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
);

const TwitterIcon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"></path></svg>
);

const TelegramIcon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon></svg>
);

const NAV_LINKS = [
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Experience", href: "#experience" },
  { name: "Projects", href: "#projects" },
  { name: "Platforms", href: "#platforms" },
  { name: "Contact", href: "#contact" },
];

const SOCIAL_LINKS = [
  { icon: <GithubIcon className="w-5 h-5" />, name: "GitHub", href: "https://github.com/Gowthamashanmugam05" },
  { icon: <LinkedinIcon className="w-5 h-5" />, name: "LinkedIn", href: "https://linkedin.com/in/gowthamashanmugam" },
  { icon: <InstagramIcon className="w-5 h-5" />, name: "Instagram", href: "https://www.instagram.com/geld_ist_alless" },
  { icon: <TwitterIcon className="w-5 h-5" />, name: "Twitter", href: "#" },
  { icon: <TelegramIcon className="w-5 h-5" />, name: "Telegram", href: "https://t.me/gowthamashanmugam" },
];

const TECH_LOGOS = [
  { name: "Next.js", icon: <Globe className="w-4 h-4" /> },
  { name: "React", icon: <Cpu className="w-4 h-4" /> },
  { name: "Framer Motion", icon: <Zap className="w-4 h-4" /> },
  { name: "Three.js", icon: <Layers className="w-4 h-4" /> },
  { name: "Tailwind CSS", icon: <ShieldCheck className="w-4 h-4" /> },
  { name: "Node.js", icon: <Cpu className="w-4 h-4" /> },
  { name: "Python", icon: <Cpu className="w-4 h-4" /> },
];

export default function Footer() {
  return (
    <footer className="relative bg-zinc-950 pt-8 md:pt-10 pb-6 px-6 md:px-12 lg:px-20 overflow-hidden border-t border-white/5">
      
      {/* Decorative Background */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[1px] bg-gradient-to-r from-transparent via-purple-500/50 to-transparent shadow-[0_0_20px_rgba(168,85,247,0.3)]" />
      <div className="absolute -top-12 md:-top-24 left-1/2 -translate-x-1/2 w-[90vw] md:w-[80vw] h-20 md:h-24 bg-purple-500/5 blur-[80px] md:blur-[120px] rounded-full" />

      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-4 md:gap-8 mb-6 md:mb-8">
          
          {/* Brand Column */}
          <div className="lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="mb-4"
            >
              <h2 className="text-xl md:text-2xl font-black text-white uppercase tracking-tighter mb-2 md:mb-3">
                GS<span className="text-purple-500">.</span>
              </h2>
              <p className="text-zinc-500 text-[11px] md:text-xs leading-relaxed max-w-sm mb-4 md:mb-6">
                Architecting the future of AI and Web experiences. Crafting scalable solutions with passion and precision.
              </p>
              
              <div className="flex flex-wrap gap-2 md:gap-3">
                 {TECH_LOGOS.map(tech => (
                   <div key={tech.name} className="flex items-center gap-2 px-3 py-1.5 md:px-4 md:py-2 rounded-full bg-white/5 border border-white/10 text-[9px] md:text-[10px] text-zinc-500 uppercase font-bold tracking-widest whitespace-nowrap">
                     {tech.icon}
                     {tech.name}
                   </div>
                 ))}
              </div>
            </motion.div>
          </div>

          {/* Navigation Column */}
          <div className="lg:col-span-3">
            <h3 className="text-white font-bold text-[8px] md:text-[9px] uppercase tracking-[0.3em] mb-3 md:mb-4 opacity-30">Explore</h3>
            <ul className="grid grid-cols-2 sm:grid-cols-1 gap-2 md:gap-3">
              {NAV_LINKS.map(link => (
                <li key={link.name}>
                  <Magnetic>
                    <a href={link.href} className="text-zinc-500 hover:text-white transition-colors text-[11px] md:text-xs uppercase tracking-tight flex items-center group">
                      {link.name}
                      <ArrowUpRight className="w-2.5 h-2.5 md:w-3 md:h-3 opacity-0 -translate-y-1 translate-x-1 group-hover:opacity-100 group-hover:translate-y-0 group-hover:translate-x-0 transition-all ml-1.5 text-purple-500" />
                    </a>
                  </Magnetic>
                </li>
              ))}
            </ul>
          </div>

          {/* Social & Contact Column */}
          <div className="lg:col-span-4 mt-6 lg:mt-0">
            <h3 className="text-white font-bold text-[8px] md:text-[9px] uppercase tracking-[0.3em] mb-3 md:mb-4 opacity-30">Connect</h3>
            <div className="flex flex-col gap-2.5 md:gap-3">
               <a href="mailto:gowthamashanmugam05@gmail.com" className="group p-3 md:p-4 rounded-lg md:rounded-xl bg-white/5 border border-white/10 hover:border-purple-500/50 transition-all overflow-hidden">
                  <span className="text-[7px] md:text-[8px] text-zinc-600 uppercase tracking-widest block mb-0.5 font-bold">Quick Email</span>
                  <span className="text-white text-[10px] md:text-xs font-bold tracking-tight block truncate">gowthamashanmugam05@gmail.com</span>
               </a>
               
               <div className="flex gap-2 md:gap-2.5">
                 {SOCIAL_LINKS.map(social => (
                   <Magnetic key={social.name}>
                     <a 
                       href={social.href} 
                       target="_blank" 
                       rel="noopener noreferrer"
                       className="h-8 w-8 md:h-10 md:w-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-zinc-500 hover:text-white hover:bg-purple-500/10 hover:border-purple-500/20 transition-all hover:scale-110"
                       title={social.name}
                     >
                       <div className="scale-65 md:scale-75">
                         {social.icon}
                       </div>
                     </a>
                   </Magnetic>
                 ))}
               </div>
            </div>

            {/* Availability Badge */}
            <div className="mt-4 md:mt-6 flex items-center gap-2 md:gap-2.5 bg-purple-500/10 border border-purple-500/20 px-3 md:px-4 py-2 md:py-2.5 rounded-lg md:rounded-xl w-fit">
               <div className="w-1 md:w-1.5 h-1 md:h-1.5 rounded-full bg-purple-500 animate-ping" />
               <span className="text-purple-400 text-[7px] md:text-[8px] uppercase tracking-widest font-black leading-none">Open for collaboration</span>
            </div>
          </div>

        </div>



        {/* Bottom Bar */}
        <div className="pt-8 md:pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 text-center md:text-left">
          <div className="space-y-1 md:space-y-2">
            <p className="text-zinc-600 font-mono text-[8px] md:text-[10px] uppercase tracking-[0.2em] md:tracking-[0.3em] font-bold">
              © 2026 GOWTHAMA SHANMUGAM V. ALL RIGHTS RESERVED.
            </p>
            <p className="text-zinc-700 font-mono text-[8px] md:text-[10px] uppercase tracking-widest">
              Design & Development by AI Enhanced Workflows.
            </p>
          </div>
          
          <div className="flex gap-6 md:gap-8">
            <a href="#" className="text-zinc-600 hover:text-zinc-400 text-[8px] md:text-[10px] uppercase tracking-widest font-bold transition-colors">Privacy Policy</a>
            <a href="#" className="text-zinc-600 hover:text-zinc-400 text-[8px] md:text-[10px] uppercase tracking-widest font-bold transition-colors">Terms of Service</a>
          </div>
        </div>

      </div>

      {/* Noise Texture */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')] mix-blend-overlay" />
    </footer>
  );
}
