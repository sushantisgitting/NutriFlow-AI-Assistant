import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const TopNavBar = () => {
    const location = useLocation();
    return (
        <nav className="fixed top-0 w-full z-50 bg-white/70 dark:bg-zinc-950/70 backdrop-blur-xl h-20 shadow-sm shadow-emerald-900/5 transition-all duration-300 ease-in-out">
            <div className="flex justify-between items-center px-6 py-4 max-w-7xl mx-auto h-full">
                <div className="flex items-center gap-8">
                    <Link to="/" className="text-2xl font-black text-emerald-900 dark:text-emerald-100 italic font-headline tracking-tight">
                        NutriFlow
                    </Link>
                    <div className="hidden md:flex items-center gap-6 font-headline font-bold text-sm tracking-wide">
                        <Link to="/" className={`${location.pathname === '/' ? 'text-emerald-700 border-b-2 border-emerald-600 pb-1' : 'text-zinc-500 hover:text-emerald-600 transition-colors'}`}>Home</Link>
                        <Link to="/dashboard" className={`${location.pathname === '/dashboard' ? 'text-emerald-700 border-b-2 border-emerald-600 pb-1' : 'text-zinc-500 hover:text-emerald-600 transition-colors'}`}>Assistant</Link>
                        <Link to="/analytics" className={`${location.pathname === '/analytics' ? 'text-emerald-700 border-b-2 border-emerald-600 pb-1' : 'text-zinc-500 hover:text-emerald-600 transition-colors'}`}>Insights</Link>
                    </div>


                </div>
                <div className="flex items-center gap-4">
                    <div className="hidden lg:flex relative">
                        <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline">search</span>
                        <input className="bg-surface-container rounded-full py-2 pl-10 pr-4 w-64 text-sm font-body border-0 focus:ring-1 focus:ring-primary focus:bg-surface-container-high transition-colors text-on-surface placeholder:text-on-surface-variant" placeholder="Search..." type="text" />
                    </div>
                    <button className="hover:bg-emerald-50/50 dark:hover:bg-emerald-900/20 rounded-lg p-2 text-emerald-800 dark:text-emerald-400 transition-all">
                        <span className="material-symbols-outlined">notifications</span>
                    </button>
                    <button className="hover:bg-emerald-50/50 dark:hover:bg-emerald-900/20 rounded-lg p-2 text-emerald-800 dark:text-emerald-400 transition-all">
                        <span className="material-symbols-outlined">account_circle</span>
                    </button>
                    <button className="md:hidden hover:bg-emerald-50/50 dark:hover:bg-emerald-900/20 rounded-lg p-2 text-emerald-800 dark:text-emerald-400">
                        <span className="material-symbols-outlined">menu</span>
                    </button>
                </div>
            </div>
            <div className="bg-zinc-100/50 dark:bg-zinc-800/50 h-px w-full absolute bottom-0 left-0"></div>
        </nav>
    );
};

export default TopNavBar;
