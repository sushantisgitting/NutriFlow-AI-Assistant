import React from 'react';
import { motion } from 'framer-motion';

const NutriForm = ({ onSubmit, loading }) => {
  const [formData, setFormData] = React.useState({
    timeOfDay: 'Breakfast',
    hungerLevel: 3,
    mood: 'Normal',
    activityLevel: 'Medium',
    goal: 'Maintain',
    budget: 'Medium',
    dietPreference: 'Veg'
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-surface-container-lowest rounded-[2.5rem] p-8 md:p-12 shadow-ambient border border-white"
    >
      <div className="flex items-center gap-3 mb-8">
        <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary">
            <span className="material-symbols-outlined text-3xl">psychology</span>
        </div>
        <div>
            <h2 className="text-3xl font-headline font-black text-on-surface tracking-tight">Context Check</h2>
            <p className="text-on-surface-variant text-sm font-medium">Help the AI understand your current state.</p>
        </div>
      </div>
      
      <form onSubmit={handleSubmit} className="space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
          {/* Time of Day */}
          <div className="space-y-2">
            <label className="text-xs font-bold uppercase tracking-widest text-outline px-1">Current Focus</label>
            <select name="timeOfDay" className="w-full bg-surface-container rounded-2xl py-4 px-6 font-body font-bold border-0 focus:ring-2 focus:ring-primary transition-all text-on-surface" onChange={handleChange} value={formData.timeOfDay}>
              <option>Breakfast</option>
              <option>Lunch</option>
              <option>Dinner</option>
              <option>Snack</option>
              <option>Late Night</option>
            </select>
          </div>

          {/* Hunger Level */}
          <div className="space-y-4">
            <label className="text-xs font-bold uppercase tracking-widest text-outline px-1">Hunger Intensity</label>
            <input 
              type="range" 
              name="hungerLevel" 
              min="1" max="5" 
              className="w-full h-2 bg-surface-container rounded-full appearance-none cursor-pointer accent-primary"
              onChange={handleChange} 
              value={formData.hungerLevel}
            />
            <div className="flex justify-between text-[10px] font-black text-outline-variant px-1">
              <span>MILD</span>
              <span>STARVING</span>
            </div>
          </div>

          {/* Mood */}
          <div className="space-y-2">
            <label className="text-xs font-bold uppercase tracking-widest text-outline px-1">Vibe / Mood</label>
            <select name="mood" className="w-full bg-surface-container rounded-2xl py-4 px-6 font-body font-bold border-0 focus:ring-2 focus:ring-primary transition-all text-on-surface" onChange={handleChange} value={formData.mood}>
              <option>Normal</option>
              <option>Stressed</option>
              <option>Tired</option>
              <option>Happy</option>
              <option>Bored</option>
            </select>
          </div>

          {/* Goal */}
          <div className="space-y-2">
            <label className="text-xs font-bold uppercase tracking-widest text-outline px-1">Primary Objective</label>
            <select name="goal" className="w-full bg-surface-container rounded-2xl py-4 px-6 font-body font-bold border-0 focus:ring-2 focus:ring-primary transition-all text-on-surface" onChange={handleChange} value={formData.goal}>
              <option>Maintain</option>
              <option>Weight Loss</option>
              <option>Muscle Gain</option>
              <option>Energy Boost</option>
            </select>
          </div>
        </div>

        <button 
          type="submit" 
          disabled={loading}
          className="w-full bg-on-background text-on-primary rounded-full py-5 font-headline font-black text-xl hover:bg-primary hover:scale-[1.02] active:scale-[0.98] transition-all shadow-xl shadow-primary/10 flex items-center justify-center gap-3 disabled:opacity-50"
        >
          {loading ? (
            <div className="w-6 h-6 border-4 border-white/30 border-t-white rounded-full animate-spin"></div>
          ) : (
            <>
                Analyze & Suggest
                <span className="material-symbols-outlined">rocket_launch</span>
            </>
          )}
        </button>
      </form>
    </motion.div>
  );
};

export default NutriForm;
