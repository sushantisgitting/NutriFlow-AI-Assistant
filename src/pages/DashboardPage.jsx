import React, { useState, useEffect } from 'react';
import { db } from '../firebase';
import { collection, addDoc, query, orderBy, onSnapshot, limit } from 'firebase/firestore';
import { getNutriRecommendation } from '../lib/gemini';
import NutriForm from '../components/NutriForm';
import NutriRecommendation from '../components/NutriRecommendation';
import { motion, AnimatePresence } from 'framer-motion';

const DashboardPage = () => {
    const [recommendation, setRecommendation] = useState(null);
    const [loading, setLoading] = useState(false);
    const [logs, setLogs] = useState([]);
    const [stats, setStats] = useState({ total: 0, lastScore: 0 });

    useEffect(() => {
        const q = query(collection(db, "nutri_logs"), orderBy("timestamp", "desc"), limit(10));
        const unsubscribe = onSnapshot(q, (snapshot) => {
            const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
            setLogs(data);
            if (data.length > 0) {
                setStats({
                    total: snapshot.size,
                    lastScore: data[0].recommendation.score
                });
            }
        });
        return () => unsubscribe();
    }, []);

    const handleGenerate = async (formData) => {
        setLoading(true);
        try {
            const result = await getNutriRecommendation(formData);
            setRecommendation(result);
            await addDoc(collection(db, "nutri_logs"), {
                input: formData,
                recommendation: result,
                timestamp: new Date().toISOString()
            });
        } catch (error) {
            alert("Assistant Error: " + error.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <main className="flex-grow w-full max-w-7xl mx-auto px-6 py-12 md:py-16 pt-28">
            {/* Hero Section of Dashboard */}
            <header className="mb-12 grid grid-cols-1 md:grid-cols-2 items-end gap-8">
                <div>
                    <h1 className="font-headline text-5xl md:text-7xl text-on-surface tracking-tighter font-black">
                        Daily <span className="text-primary italic">Nourish.</span>
                    </h1>
                    <p className="font-body text-on-surface-variant text-lg mt-4 max-w-md">
                        Your personalized health companion. Tell me how you feel, and I'll tell you what to eat.
                    </p>
                </div>
                <div className="flex gap-4">
                    <div className="bg-surface-container-low p-6 rounded-3xl border border-outline-variant/30 flex-grow shadow-sm">
                        <p className="text-[10px] font-black text-outline uppercase tracking-widest mb-1">Total Insights</p>
                        <p className="text-3xl font-black text-primary">{logs.length}</p>
                    </div>
                    <div className="bg-primary/10 p-6 rounded-3xl border border-primary/20 flex-grow shadow-sm">
                        <p className="text-[10px] font-black text-primary uppercase tracking-widest mb-1">Last Alignment</p>
                        <p className="text-3xl font-black text-primary">{stats.lastScore}%</p>
                    </div>
                </div>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
                {/* Form Section */}
                <section className="lg:col-span-7">
                    <div className="mb-6 flex justify-between items-center px-4">
                        <h3 className="font-headline font-bold text-xl">Current Context</h3>
                        <span className="text-xs text-on-surface-variant bg-surface-container px-3 py-1 rounded-full">Updated Live</span>
                    </div>
                    <NutriForm onSubmit={handleGenerate} loading={loading} />
                </section>

                {/* Result Section */}
                <section className="lg:col-span-5 space-y-8">
                    <div className="px-2">
                        <h3 className="font-headline font-bold text-xl mb-6">AI Recommendation</h3>
                        <AnimatePresence mode="wait">
                            {recommendation ? (
                                <NutriRecommendation recommendation={recommendation} />
                            ) : (
                                <div className="bg-white/40 backdrop-blur-md rounded-[2.5rem] p-10 border-2 border-dashed border-outline-variant/30 flex flex-col items-center justify-center min-h-[450px] text-center group hover:bg-white/60 transition-colors">
                                    <div className="w-20 h-20 rounded-full bg-surface-container flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                                        <span className="material-symbols-outlined text-4xl text-outline">auto_awesome</span>
                                    </div>
                                    <h3 className="font-headline font-bold text-2xl text-on-surface mb-3">Awaiting Input</h3>
                                    <p className="text-on-surface-variant font-body max-w-[280px]">Fill out the form to generate your context-aware nutrition plan.</p>
                                </div>
                            )}
                        </AnimatePresence>
                    </div>

                    {/* Timeline / History */}
                    <div className="bg-surface-container-lowest rounded-[2.5rem] p-8 shadow-ambient border border-white">
                        <h3 className="font-headline font-bold text-xl mb-6 flex items-center gap-2">
                            <span className="material-symbols-outlined text-primary">history</span>
                            Recent History
                        </h3>
                        <div className="space-y-4">
                            {logs.slice(0, 3).map(log => (
                                <div key={log.id} className="group p-4 rounded-2xl hover:bg-surface-container transition-colors flex justify-between items-center border border-transparent hover:border-outline-variant/30">
                                    <div className="flex gap-4 items-center">
                                        <div className="w-10 h-10 rounded-xl bg-secondary-container flex items-center justify-center text-on-secondary-container font-black text-sm">
                                            {log.input.mood.slice(0, 1)}
                                        </div>
                                        <div>
                                            <p className="font-bold text-on-surface leading-none mb-1">{log.recommendation.mealName}</p>
                                            <p className="text-[10px] text-on-surface-variant font-medium uppercase tracking-wide">{new Date(log.timestamp).toLocaleDateString()}</p>
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <p className="text-sm font-black text-primary">{log.recommendation.score}%</p>
                                    </div>
                                </div>
                            ))}
                            {logs.length === 0 && <p className="text-center py-8 text-on-surface-variant italic text-sm">No history yet.</p>}
                        </div>
                    </div>
                </section>
            </div>
        </main>
    );
};

export default DashboardPage;
