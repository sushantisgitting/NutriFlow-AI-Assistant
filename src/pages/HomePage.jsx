import React from 'react';
import { useNavigate } from 'react-router-dom';

const HomePage = () => {
    const navigate = useNavigate();
    return (
        <div className="pt-24 pb-16 flex-grow">
            <section className="relative max-w-7xl mx-auto px-6 pt-12 md:pt-20 pb-24 lg:pb-32 overflow-hidden">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                    <div className="lg:col-span-6 z-10 flex flex-col items-start space-y-8">
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-fixed/30 text-on-primary-fixed-variant font-label text-sm font-semibold tracking-wide backdrop-blur-sm">
                            <span className="material-symbols-outlined text-sm">eco</span>
                            Precision Nutrition
                        </div>
                        <h1 className="font-headline text-5xl md:text-6xl lg:text-8xl font-black tracking-tighter leading-[0.9] text-on-surface">
                            Health <br/>
                            <span className="text-gradient">Redefined.</span>
                        </h1>
                        <p className="font-body text-lg md:text-xl text-on-surface-variant max-w-lg leading-relaxed font-medium">
                            NutriFlow combines advanced AI with nutritional science to guide your daily food choices based on your mood, budget, and biology.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-6 w-full sm:w-auto pt-4">
                            <button onClick={() => navigate('/dashboard')} className="bg-on-background text-on-primary px-10 py-5 rounded-full font-headline font-black text-xl hover:bg-primary transition-all shadow-2xl shadow-primary/20 flex items-center justify-center gap-3 group">
                                Start Your Journey
                                <span className="material-symbols-outlined group-hover:translate-x-2 transition-transform">east</span>
                            </button>
                        </div>

                    </div>
                    <div className="lg:col-span-6 relative h-[500px] lg:h-[700px] w-full mt-12 lg:mt-0">
                        <div className="absolute right-0 top-0 w-[90%] h-[85%] rounded-xl overflow-hidden shadow-2xl shadow-primary/10 -rotate-2 transform-gpu">
                            <img alt="Fresh vibrant salad bowl" className="w-full h-full object-cover object-center" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCDVJxrZ22e_q7CVnJfS901VmmN7aDSGoHxvnUEgT77voRRdW8NpKXY2wCElCysZTQLvw8HCGHJAHt7JME-tGA5uZNxpNhWzPFtNsCB9qxzCvJXWKOaoOv84vtcNkU-Md1T_Y5f5t4x2bygjCa8jPsiZSbI1va4OOMm7_v_j2Q5RsJOS6VCv7tcjnlcxVplf4_vljHHnfc6Arm1BM9YPVftfeVcoyqVfLzCIiBNA4-l8S7uYOFPCsNUw06DyA5fg7hXDO502xbNcgg"/>
                        </div>
                        <div className="absolute left-0 bottom-[20%] glass-panel rounded-xl p-5 max-w-[240px] z-20 transform-gpu rotate-3 animate-float">
                            <div className="flex items-center gap-4 mb-3">
                                <div className="w-10 h-10 rounded-full bg-secondary-container flex items-center justify-center text-on-secondary-container">
                                    <span className="material-symbols-outlined">local_fire_department</span>
                                </div>
                                <div>
                                    <p className="font-label text-xs text-on-surface-variant font-semibold uppercase tracking-wider">Daily Goal</p>
                                    <p className="font-headline font-bold text-on-surface">1,850 kcal</p>
                                </div>
                            </div>
                            <div className="w-full bg-surface-container-highest rounded-full h-2 overflow-hidden">
                                <div className="bg-gradient-to-r from-secondary-container to-tertiary-container w-[75%] h-full rounded-full"></div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default HomePage;
