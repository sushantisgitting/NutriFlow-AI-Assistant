import React from 'react';

const Footer = () => (
    <footer className="bg-zinc-50 dark:bg-zinc-900 w-full border-t border-zinc-200 dark:border-zinc-800 mt-auto transition-opacity duration-200 hover:opacity-80">
        <div className="flex flex-col md:flex-row justify-between items-center px-8 py-12 gap-6 max-w-7xl mx-auto">
            <div className="text-lg font-bold text-emerald-800 dark:text-emerald-200 font-headline">
                NutriFlow
            </div>
            <div className="flex gap-6 flex-wrap justify-center font-['Manrope'] text-sm leading-relaxed">
                <a className="text-zinc-500 dark:text-zinc-400 hover:text-orange-500 hover:underline decoration-orange-500 underline-offset-4 transition-opacity duration-200" href="#">Privacy Policy</a>
                <a className="text-zinc-500 dark:text-zinc-400 hover:text-orange-500 hover:underline decoration-orange-500 underline-offset-4 transition-opacity duration-200" href="#">Terms of Service</a>
                <a className="text-zinc-500 dark:text-zinc-400 hover:text-orange-500 hover:underline decoration-orange-500 underline-offset-4 transition-opacity duration-200" href="#">Contact Support</a>
                <a className="text-zinc-500 dark:text-zinc-400 hover:text-orange-500 hover:underline decoration-orange-500 underline-offset-4 transition-opacity duration-200" href="#">About Us</a>
            </div>
            <div className="text-zinc-500 dark:text-zinc-400 text-xs font-['Manrope'] text-center md:text-right">
                © 2024 NutriFlow. Cultivating wellness through precision nutrition.
            </div>
        </div>
    </footer>
);

export default Footer;
