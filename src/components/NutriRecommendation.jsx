import React from 'react';
import { motion } from 'framer-motion';

const NutriRecommendation = ({ recommendation }) => {
  if (!recommendation) return null;

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="bg-primary text-on-primary rounded-[2.5rem] p-8 md:p-10 shadow-2xl shadow-primary/20 relative overflow-hidden"
    >
      <div className="absolute top-0 right-0 p-12 opacity-10 rotate-12 pointer-events-none">
        <span className="material-symbols-outlined text-[160px]">restaurant</span>
      </div>

      <div className="relative z-10">
        <div className="flex justify-between items-start mb-10">
            <div>
                <span className="bg-white/20 backdrop-blur-sm text-[10px] font-black px-3 py-1.5 rounded-full uppercase tracking-widest mb-3 inline-block">
                    Perfect Match Found
                </span>
                <h2 className="text-4xl md:text-5xl font-headline font-black tracking-tighter leading-none">{recommendation.mealName}</h2>
            </div>
            <div className="bg-white/10 backdrop-blur-md p-4 rounded-3xl border border-white/20 text-center min-w-[80px]">
                <p className="text-[10px] font-bold uppercase opacity-60">SCORE</p>
                <p className="text-3xl font-black">{recommendation.score}%</p>
            </div>
        </div>

        <div className="space-y-8">
            <div className="bg-white/10 backdrop-blur-sm p-6 rounded-3xl border border-white/10">
                <div className="flex items-center gap-3 mb-3">
                    <span className="material-symbols-outlined">lightbulb</span>
                    <h3 className="font-headline font-bold text-lg">The "Why"</h3>
                </div>
                <p className="text-on-primary/80 font-body leading-relaxed text-lg italic">
                    "{recommendation.explanation}"
                </p>
            </div>

            <div className="flex gap-4">
                <div className="bg-white/10 backdrop-blur-sm p-4 rounded-2xl flex-grow border border-white/5">
                    <p className="text-[10px] font-black uppercase opacity-60 mb-1">Key Benefit</p>
                    <p className="font-bold">{recommendation.healthBenefit}</p>
                </div>
            </div>
        </div>

        <button className="w-full bg-white text-primary rounded-full py-4 mt-10 font-headline font-black text-lg hover:bg-emerald-50 transition-all flex items-center justify-center gap-2 group">
            Get Full Recipe 
            <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">arrow_forward</span>
        </button>
      </div>
    </motion.div>
  );
};

export default NutriRecommendation;
