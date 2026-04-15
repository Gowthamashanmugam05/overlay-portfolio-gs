"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageSquare, Calendar, User, Tag } from "lucide-react";
import { db } from "@/lib/firebase";
import { collection, query, orderBy, getDocs } from "firebase/firestore";

interface FeedbackItem {
  id: string;
  knows: string;
  selectedTags: string[];
  about: string;
  timestamp: any;
}

const FeedbackSection = () => {
  const [feedbacks, setFeedbacks] = useState<FeedbackItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [visibleCount, setVisibleCount] = useState(3);

  const fetchFeedbacks = async () => {
    try {
      const q = query(collection(db, "feedbacks"), orderBy("timestamp", "desc"));
      const querySnapshot = await getDocs(q);
      const data = querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as FeedbackItem[];
      setFeedbacks(data);
    } catch (error) {
      console.error("Error fetching feedback:", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchFeedbacks();
    const handleUpdate = () => fetchFeedbacks();
    window.addEventListener("feedbackUpdated", handleUpdate);
    return () => window.removeEventListener("feedbackUpdated", handleUpdate);
  }, []);

  const handleShowMore = () => {
    setVisibleCount(prev => prev + 3);
  };

  return (
    <section className="py-12 md:py-24 px-6 bg-black relative border-t border-white/5 overflow-hidden" id="feedback-display">
      {/* Background Accents */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-purple-600/5 blur-[120px] rounded-full -translate-y-1/2 translate-x-1/2 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-purple-900/5 blur-[120px] rounded-full translate-y-1/2 -translate-x-1/2 pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="flex flex-col items-center mb-10 md:mb-16 text-center space-y-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center gap-2 px-4 py-1.5 rounded-full bg-purple-600/10 border border-purple-500/20"
          >
            <MessageSquare className="w-3.5 h-3.5 text-purple-400" />
            <span className="text-[9px] md:text-[10px] font-bold uppercase tracking-[0.3em] text-purple-400">Interaction Log</span>
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl sm:text-7xl md:text-8xl lg:text-9xl font-black text-white uppercase tracking-tighter"
          >
            What People <span className="text-purple-500">Say</span>
          </motion.h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: 40 }}
            viewport={{ once: true }}
            className="h-[1px] md:h-1 bg-purple-600 rounded-full"
          />
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-48 md:h-64 rounded-2xl md:rounded-3xl bg-white/5 animate-pulse border border-white/5" />
            ))}
          </div>
        ) : feedbacks.length === 0 ? (
          <div className="text-center py-12 md:py-20 border border-dashed border-white/10 rounded-2xl md:rounded-3xl bg-white/[0.02]">
            <p className="text-zinc-600 text-xs md:text-sm italic uppercase tracking-widest">No transmissions received yet.</p>
          </div>
        ) : (
          <div className="space-y-10 md:space-y-16">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              <AnimatePresence mode="popLayout">
                {feedbacks.slice(0, visibleCount).map((item, index) => (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, scale: 0.95, y: 30 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.5, delay: (index % 3) * 0.1 }}
                    className="group relative p-6 md:p-8 rounded-2xl md:rounded-3xl bg-zinc-950/40 border border-white/5 hover:border-purple-500/30 transition-all duration-500"
                  >
                    <div className="absolute -top-3 -right-3 w-8 h-8 md:w-10 md:h-10 rounded-lg bg-zinc-900 border border-white/10 flex items-center justify-center group-hover:bg-purple-600 transition-colors duration-500">
                      <User className="w-4 h-4 md:w-5 md:h-5 text-zinc-600 group-hover:text-white" />
                    </div>

                    <div className="space-y-4 md:space-y-6">
                      <div className="flex flex-wrap gap-1.5">
                        {item.selectedTags.map(tag => (
                          <span key={tag} className="px-2 py-0.5 rounded-md bg-purple-600/10 border border-purple-500/20 text-[8px] md:text-[9px] font-bold uppercase tracking-wider text-purple-400">
                            {tag}
                          </span>
                        ))}
                      </div>
                      <p className="text-zinc-400 leading-relaxed text-[11px] md:text-sm italic tracking-wide uppercase font-medium">
                        &quot;{item.about}&quot;
                      </p>
                      <div className="pt-4 md:pt-6 border-t border-white/5 flex items-center justify-between text-[8px] md:text-[10px] text-zinc-500">
                        <div className="flex items-center gap-1.5 font-bold uppercase tracking-widest group-hover:text-purple-400 transition-colors">
                          <Tag className="w-2.5 h-2.5 md:w-3 h-3 text-purple-600" />
                          {item.knows}
                        </div>
                        <div className="flex items-center gap-1.5 font-mono">
                          <Calendar className="w-2.5 h-2.5 md:w-3 h-3" />
                          {item.timestamp?.toDate ? item.timestamp.toDate().toLocaleDateString() : "Pending"}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>

            {/* Show More Button */}
            {visibleCount < feedbacks.length && (
              <div className="flex justify-center">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleShowMore}
                  className="px-8 py-3 rounded-full border border-purple-500/30 bg-purple-600/5 text-purple-400 text-[10px] md:text-xs font-black uppercase tracking-[0.3em] hover:bg-purple-600 hover:text-white transition-all shadow-[0_0_30px_rgba(168,85,247,0.1)]"
                >
                  Load More Transmissions
                </motion.button>
              </div>
            )}
            
            {visibleCount >= feedbacks.length && feedbacks.length > 3 && (
               <div className="flex justify-center">
               <button
                 onClick={() => setVisibleCount(3)}
                 className="text-[9px] font-black uppercase tracking-widest text-zinc-600 hover:text-purple-500 transition-colors"
               >
                 Compress Log
               </button>
             </div>
            )}
          </div>
        ) }
      </div>
    </section>
  );
};

export default FeedbackSection;
