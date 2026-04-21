import React from 'react';

const MealPlannerPage = () => {
    return (
        <main className="flex-grow max-w-7xl mx-auto w-full px-6 pt-28 pb-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <aside className="lg:col-span-3 flex flex-col gap-6 sticky top-28">
                <button className="w-full bg-gradient-to-br from-primary to-primary-container text-on-primary py-4 px-6 rounded-2xl font-headline font-bold text-lg shadow-ambient hover:opacity-90 transition-opacity flex items-center justify-center gap-2">
                    <span className="material-symbols-outlined">auto_awesome</span>
                    Regenerate Week
                </button>
                <div className="bg-surface-container-lowest rounded-2xl p-6 shadow-ambient">
                    <h3 className="font-headline font-bold text-xl text-primary mb-4 flex items-center gap-2">
                        <span className="material-symbols-outlined">tune</span>
                        Preferences
                    </h3>
                    <div className="flex flex-wrap gap-2 mb-4">
                        <span className="bg-primary-fixed text-on-primary-fixed-variant px-3 py-1.5 rounded-full text-sm font-semibold tracking-wide">Vegan</span>
                        <span className="bg-surface-container text-on-surface-variant px-3 py-1.5 rounded-full text-sm font-semibold">Keto</span>
                    </div>
                </div>
            </aside>
            <section className="lg:col-span-9 bg-surface-container-lowest rounded-[2rem] p-8 shadow-ambient">
                <header className="flex justify-between items-end mb-8">
                    <div>
                        <h1 className="font-headline text-4xl font-extrabold tracking-tight text-on-surface mb-2">This Week's Plan</h1>
                        <p className="text-on-surface-variant text-lg">Oct 14 - Oct 20</p>
                    </div>
                </header>

                <div className="space-y-6">
                    {['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'].map(day => (
                        <div key={day} className="flex gap-6 items-center p-4 hover:bg-surface-container-low rounded-2xl transition-colors group">
                            <div className="w-24 font-headline font-black text-outline text-xl group-hover:text-primary">{day.slice(0,3)}</div>
                            <div className="flex-grow">
                                <p className="font-bold">Mediterranean Salmon Salad</p>
                                <p className="text-xs text-on-surface-variant italic">High Protein • 450 kcal</p>
                            </div>
                            <span className="material-symbols-outlined text-outline">more_vert</span>
                        </div>
                    ))}
                </div>
            </section>
        </main>
    );
};

export default MealPlannerPage;
