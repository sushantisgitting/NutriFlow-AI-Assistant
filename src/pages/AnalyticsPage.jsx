import React, { useState, useEffect } from 'react';
import { db } from '../firebase';
import { collection, query, orderBy, onSnapshot } from 'firebase/firestore';

const AnalyticsPage = () => {
    const [logs, setLogs] = useState([]);

    useEffect(() => {
        const q = query(collection(db, "nutri_logs"), orderBy("timestamp", "desc"));
        const unsubscribe = onSnapshot(q, (snapshot) => {
            const data = snapshot.docs.map(doc => doc.data());
            setLogs(data);
        });
        return () => unsubscribe();
    }, []);

    const avgScore = logs.length > 0 
        ? Math.round(logs.reduce((acc, curr) => acc + Number(curr.recommendation.score), 0) / logs.length)
        : 0;

    return (
        <main className="flex-grow max-w-7xl mx-auto w-full px-6 py-12 pt-28 space-y-12 pb-24">
            <header className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                <div>
                    <h1 className="font-headline text-5xl md:text-7xl font-black text-on-surface tracking-tighter mb-4">Deep <span className="text-primary italic">Insights.</span></h1>
                    <p className="text-on-surface-variant font-body text-xl max-w-2xl font-medium">Tracking your alignment with optimal nutrition goals.</p>
                </div>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
                {/* Stats Cards */}
                <div className="md:col-span-4 space-y-8">
                    <div className="bg-primary text-on-primary p-10 rounded-[3rem] shadow-xl shadow-primary/20 relative overflow-hidden group">
                        <div className="absolute -right-4 -bottom-4 opacity-10 group-hover:scale-110 transition-transform">
                             <span className="material-symbols-outlined text-9xl">analytics</span>
                        </div>
                        <p className="font-headline font-black text-xs uppercase tracking-[0.2em] opacity-70 mb-2">Health Score</p>
                        <h2 className="text-8xl font-black tracking-tighter">{avgScore}<span className="text-3xl opacity-50">%</span></h2>
                        <p className="mt-4 font-medium text-sm">Overall dietary alignment based on ${logs.length} logs.</p>
                    </div>

                    <div className="bg-surface-container-low p-8 rounded-[3rem] border border-outline-variant/30">
                         <p className="text-xs font-black text-outline uppercase tracking-widest mb-4">Focus Areas</p>
                         <div className="space-y-4">
                            {['Weight Loss', 'Energy', 'Focus'].map(area => (
                                <div key={area} className="flex justify-between items-center">
                                    <span className="font-bold">{area}</span>
                                    <div className="w-24 bg-surface-container-highest h-1.5 rounded-full overflow-hidden">
                                        <div className="bg-primary h-full rounded-full" style={{width: `${Math.random() * 60 + 40}%`}}></div>
                                    </div>
                                </div>
                            ))}
                         </div>
                    </div>
                </div>

                {/* History Table */}
                <div className="md:col-span-8 bg-white/50 backdrop-blur-xl rounded-[3rem] p-10 shadow-ambient border border-white">
                    <h3 className="font-headline font-black text-2xl mb-8">Journal History</h3>
                    <div className="overflow-hidden">
                        <table className="w-full text-left border-separate border-spacing-y-4">
                            <thead>
                                <tr className="text-on-surface-variant text-[10px] font-black uppercase tracking-widest">
                                    <th className="px-4 pb-2">Entry</th>
                                    <th className="px-4 pb-2">Status</th>
                                    <th className="px-4 pb-2">Meal</th>
                                    <th className="px-4 pb-2 text-right">Score</th>
                                </tr>
                            </thead>
                            <tbody>
                                {logs.map((log, i) => (
                                    <tr key={i} className="bg-white/80 hover:bg-white transition-all shadow-sm rounded-2xl overflow-hidden group">
                                        <td className="px-4 py-5 rounded-l-2xl text-xs font-bold text-on-surface-variant">
                                            {new Date(log.timestamp).toLocaleDateString(undefined, {month: 'short', day: 'numeric'})}
                                        </td>
                                        <td className="px-4 py-5">
                                            <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-tight ${log.input.mood === 'Stressed' ? 'bg-orange-100 text-orange-700' : 'bg-emerald-100 text-emerald-700'}`}>
                                                {log.input.mood}
                                            </span>
                                        </td>
                                        <td className="px-4 py-5 font-bold group-hover:text-primary transition-colors">{log.recommendation.mealName}</td>
                                        <td className="px-4 py-5 text-right font-black text-primary rounded-r-2xl">{log.recommendation.score}%</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </main>
    );
};

export default AnalyticsPage;
