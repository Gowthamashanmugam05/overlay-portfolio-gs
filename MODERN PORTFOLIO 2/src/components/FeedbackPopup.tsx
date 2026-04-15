"use client";

import React, { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronRight, Check, Tag, MessageSquare, UserCircle, Shield, Zap, Globe, Smile, Heart, Star, Sparkles, Database, Terminal, Clock } from "lucide-react";
import { db } from "@/lib/firebase";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";

const RELATIONSHIP_TAGS = [
  "Friend", "Recruiter", "Collaborator", "Peer", "Lead", "Mentor", "Client", 
  "Inspiration", "Social Media", "Schoolmate", "Colleague", "Manager"
];

const MOODS = [
  { icon: <Smile className="w-3 h-3 md:w-4 md:h-4" />, label: "Friendly" },
  { icon: <Zap className="w-3 h-3 md:w-4 md:h-4" />, label: "Impressed" },
  { icon: <Heart className="w-3 h-3 md:w-4 md:h-4" />, label: "Inspired" },
  { icon: <Star className="w-3 h-3 md:w-4 md:h-4" />, label: "Stunned" },
  { icon: <Sparkles className="w-3 h-3 md:w-4 md:h-4" />, label: "Curious" }
];

const FeedbackPopup = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [step, setStep] = useState(1);
  const [isCompleted, setIsCompleted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isDeferred, setIsDeferred] = useState(false);
  
  // Form Data
  const [knows, setKnows] = useState<string | null>(null);
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [mood, setMood] = useState<string | null>(null);
  const [about, setAbout] = useState("");
  const [social, setSocial] = useState("");
  const [systemLogs, setSystemLogs] = useState<string[]>(["Initializing neural link...", "Optimizing feedback protocols..."]);

  const addLog = useCallback((log: string) => {
    setSystemLogs(prev => [...prev.slice(-4), log]);
  }, []);

  // 1. Initial 1 Minute Auto-Trigger
  useEffect(() => {
    if (isCompleted || isDeferred) return;
    const timer = setTimeout(() => setIsOpen(true), 60000); // 1 minute
    return () => clearTimeout(timer);
  }, [isCompleted, isDeferred]);

  // 2. Footer Detection for Deferred Users
  useEffect(() => {
    if (!isDeferred || isCompleted || isOpen) return;
    const handleScroll = () => {
      const scrollPos = window.scrollY + window.innerHeight;
      const totalHeight = document.documentElement.scrollHeight;
      if (scrollPos > totalHeight - 300) {
        setIsOpen(true);
        setIsDeferred(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isDeferred, isCompleted, isOpen]);

  useEffect(() => {
    if (isOpen) {
      const logs = ["Connection secured...", "Syncing user profile...", "Awaiting terminal input..."];
      logs.forEach((log, i) => setTimeout(() => addLog(log), (i + 1) * 1000));
    }
  }, [isOpen, addLog]);

  const handleNext = () => {
    if (step < 4) {
      setStep(step + 1);
    } else {
      handleSubmit();
    }
  };

  const handleLater = () => {
    setIsOpen(false);
    setIsDeferred(true);
    addLog("Session deferred to footer node.");
  };

  const toggleTag = (tag: string) => {
    setSelectedTags(prev => prev.includes(tag) ? prev.filter(t => t !== tag) : [...prev, tag]);
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    addLog("Transmitting data...");
    const feedbackData = { 
      knows, 
      selectedTags, 
      mood, 
      about, 
      social,
      timestamp: serverTimestamp() 
    };

    try {
      await addDoc(collection(db, "feedbacks"), feedbackData);
      addLog("Transmission successful.");
      window.dispatchEvent(new Event("feedbackUpdated"));
      setTimeout(() => { 
        setIsCompleted(true); 
        setIsOpen(false); 
      }, 1500);
    } catch (error) { 
      console.error("Firestore Error:", error);
      addLog("Critical failure."); 
    } finally { 
      setTimeout(() => setIsSubmitting(false), 2000); 
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[1000] flex items-center justify-center p-4">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/95 backdrop-blur-[5px]"
            onClick={() => !isSubmitting && setIsOpen(false)}
          />

          <motion.div
            initial={{ scale: 0.95, opacity: 0, y: 30 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 30 }}
            className="relative w-full max-w-sm md:max-w-2xl bg-zinc-950 border border-white/10 rounded-2xl md:rounded-3xl overflow-hidden shadow-2xl"
          >
            {/* Header / System Info */}
            <div className="relative z-10 p-4 md:p-8 flex justify-between items-center border-b border-white/5 bg-zinc-950/50 backdrop-blur-md">
              <div className="flex gap-3 md:gap-5 items-center">
                <div className="w-8 h-8 md:w-16 md:h-16 rounded-full bg-purple-600/10 flex items-center justify-center border border-purple-500/20">
                  <Database className="text-purple-400 w-4 h-4 md:w-8 md:h-8" />
                </div>
                <div>
                  <h3 className="text-sm md:text-2xl font-black text-white uppercase tracking-tighter">Neural Link</h3>
                  <div className="flex items-center gap-2 mt-0.5">
                    <span className="text-[7px] md:text-[10px] text-zinc-500 uppercase tracking-widest font-black">PHASE_0{step}</span>
                    <motion.span animate={{ opacity: [1, 0, 1] }} transition={{ duration: 1, repeat: Infinity }} className="w-1 h-1 rounded-full bg-green-500" />
                  </div>
                </div>
              </div>
              <button onClick={() => setIsOpen(false)} className="p-2 hover:bg-white/5 rounded-full transition-all border border-white/5">
                <X className="w-4 h-4 md:w-5 md:h-5 text-zinc-600 hover:text-white" />
              </button>
            </div>

            {/* Main Content Area */}
            <div className="relative z-10 p-5 md:p-10 flex flex-col md:flex-row gap-6 md:gap-8">
              <div className="flex-1">
                <AnimatePresence mode="wait">
                  {step === 1 && (
                    <motion.div key="step1" initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} className="space-y-4 md:space-y-8">
                      <div className="space-y-2">
                        <label className="text-[8px] md:text-[10px] uppercase font-black tracking-widest text-purple-500 font-mono">Identity Check</label>
                        <h4 className="text-lg md:text-3xl font-black text-white uppercase tracking-tighter leading-tight">Identify Your Presence</h4>
                        <p className="text-zinc-500 text-[10px] md:text-sm uppercase tracking-wide leading-relaxed">Crossed paths before or first entry?</p>
                      </div>
                      <div className="grid grid-cols-2 gap-2 md:gap-4">
                        {["Established Contact", "First Contact"].map((option) => (
                          <button
                            key={option}
                            onClick={() => setKnows(option)}
                            className={`p-3 md:p-6 rounded-xl border text-[9px] md:text-sm font-black uppercase tracking-widest transition-all ${
                              knows === option ? "bg-purple-600 border-purple-400 text-white" : "bg-white/5 border-white/5 text-zinc-500"
                            }`}
                          >
                            {option}
                          </button>
                        ))}
                      </div>
                    </motion.div>
                  )}

                  {step === 2 && (
                    <motion.div key="step2" initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} className="space-y-4 md:space-y-8">
                      <div className="space-y-2">
                        <label className="text-[8px] md:text-[10px] uppercase font-black tracking-widest text-purple-500 font-mono">Classification</label>
                        <h4 className="text-lg md:text-3xl font-black text-white uppercase tracking-tighter leading-tight">Relation Spectrum</h4>
                      </div>
                      <div className="flex flex-wrap gap-1.5 md:gap-2 max-h-[140px] md:max-h-[220px] overflow-y-auto pr-1">
                        {RELATIONSHIP_TAGS.map((tag) => (
                          <button
                            key={tag}
                            onClick={() => toggleTag(tag)}
                            className={`px-3 py-1.5 rounded-full text-[8px] md:text-[11px] font-black uppercase tracking-widest border transition-all ${
                              selectedTags.includes(tag) ? "bg-purple-600 border-purple-400 text-white" : "bg-zinc-900 border-white/5 text-zinc-500"
                            }`}
                          >
                            {tag}
                          </button>
                        ))}
                      </div>
                    </motion.div>
                  )}

                  {step === 3 && (
                    <motion.div key="step3" initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} className="space-y-4 md:space-y-8">
                      <div className="space-y-2">
                        <label className="text-[8px] md:text-[10px] uppercase font-black tracking-widest text-purple-500 font-mono">Neural Vibe</label>
                        <h4 className="text-lg md:text-3xl font-black text-white uppercase tracking-tighter leading-tight">Emotional Sync</h4>
                      </div>
                      <div className="grid grid-cols-5 gap-1.5 md:gap-4">
                        {MOODS.map((m) => (
                          <button
                            key={m.label}
                            onClick={() => setMood(m.label)}
                            className={`flex flex-col items-center gap-2 p-2 md:p-5 rounded-xl border transition-all ${
                              mood === m.label ? "bg-purple-600 border-purple-400 text-white" : "bg-white/5 border-white/5"
                            }`}
                          >
                            {m.icon}
                            <span className={`text-[6px] md:text-[9px] font-bold uppercase tracking-widest ${mood === m.label ? "text-white" : "text-zinc-500"}`}>{m.label}</span>
                          </button>
                        ))}
                      </div>
                    </motion.div>
                  )}

                  {step === 4 && (
                    <motion.div key="step4" initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} className="space-y-4 md:space-y-8">
                      <h4 className="text-lg md:text-3xl font-black text-white uppercase tracking-tighter leading-tight">Data Log Submission</h4>
                      <div className="space-y-2 md:space-y-4">
                        <input value={social} onChange={(e) => setSocial(e.target.value)} placeholder="LinkedIn/GitHub (Opt)" className="w-full bg-black/50 border border-white/5 rounded-xl py-2.5 px-4 text-[10px] md:text-xs text-white placeholder:text-zinc-800" />
                        <textarea value={about} onChange={(e) => setAbout(e.target.value)} placeholder="Inject thoughts..." className="w-full h-24 md:h-40 bg-black/50 border border-white/5 rounded-xl p-4 text-[10px] md:text-xs text-white placeholder:text-zinc-800 resize-none font-mono" />
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Right Column: Mini System Log (Desktop Only) */}
              <div className="hidden lg:flex w-56 flex-col border-l border-white/5 pl-8 justify-between">
                <div className="space-y-6">
                  <div>
                    <h5 className="text-[10px] uppercase font-black tracking-widest text-zinc-500 mb-3">System Logs</h5>
                    <div className="space-y-2">
                      {systemLogs.map((log, i) => (
                        <p key={i} className="text-[8px] font-mono leading-tight text-zinc-600 uppercase transition-opacity">{">"} {log}</p>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="mt-8 space-y-1">
                   <div className="flex justify-between text-[8px] font-black text-zinc-500 uppercase"><span>Integrity</span><span>{step * 25}%</span></div>
                   <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden"><motion.div animate={{ width: `${step * 25}%` }} className="h-full bg-purple-500" /></div>
                </div>
              </div>
            </div>

            {/* Footer / Navigation */}
            <div className="relative z-10 p-5 md:p-10 pt-0 flex justify-between items-center bg-zinc-950/20">
              <div className="hidden sm:flex items-center gap-1.5">
                 {[1, 2, 3, 4].map(s => <div key={s} className={`h-1 rounded-full transition-all ${step === s ? 'w-6 bg-purple-500' : 'w-1.5 bg-white/5'}`} />)}
              </div>

              <div className="flex w-full sm:w-auto justify-between sm:justify-end gap-2 md:gap-4">
                {step === 1 && !isDeferred && (
                  <button onClick={handleLater} className="px-3 md:px-6 py-2 md:py-3 text-[8px] md:text-[10px] font-black uppercase tracking-widest text-zinc-500 hover:text-white transition-colors flex items-center gap-1.5">
                    <Clock className="w-3 h-3" /> Later
                  </button>
                )}
                {step > 1 && (
                  <button onClick={() => setStep(step - 1)} className="px-4 md:px-6 py-2 md:py-3 text-[8px] md:text-[10px] font-black uppercase tracking-widest text-zinc-500 hover:text-white">Back</button>
                )}
                <button
                  onClick={handleNext}
                  disabled={isSubmitting || (step === 1 && !knows) || (step === 3 && !mood)}
                  className={`px-6 py-2.5 md:px-12 md:py-4 rounded-full font-black uppercase tracking-widest text-[9px] md:text-sm transition-all ${
                    (isSubmitting || (step === 1 && !knows) || (step === 3 && !mood)) ? "bg-zinc-900 text-zinc-700" : "bg-purple-600 text-white shadow-xl"
                  }`}
                >
                  {isSubmitting ? "Transmitting..." : step === 4 ? "Authorize" : "Next Phase"}
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default FeedbackPopup;
