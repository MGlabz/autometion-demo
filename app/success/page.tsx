'use client';

import React from 'react';
import { Navbar } from '@/components/Navbar';
import { SuccessAnimation } from '@/components/SuccessAnimation';
import { Bot, RefreshCcw, Share2, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';

export default function Success() {
    const router = useRouter();

    return (
        <main className="min-h-screen pt-32 pb-20 px-6 flex items-center justify-center">
            <Navbar />

            <div className="max-w-4xl w-full space-y-12">
                <SuccessAnimation />

                <div className="flex flex-col md:flex-row gap-6 justify-center">
                    <motion.button
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 1.2 }}
                        onClick={() => router.push('/')}
                        className="glass-card px-8 py-4 rounded-2xl flex items-center gap-3 font-bold hover:bg-white/10 transition-all text-sm uppercase tracking-widest"
                    >
                        <RefreshCcw size={18} /> Restart Demo
                    </motion.button>

                    <motion.button
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 1.3 }}
                        className="bg-cyan-500 text-black px-8 py-4 rounded-2xl flex items-center gap-3 font-bold hover:scale-105 transition-all text-sm uppercase tracking-widest"
                    >
                        <Share2 size={18} /> Share Case Study
                    </motion.button>
                </div>

                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.5 }}
                    className="max-w-2xl mx-auto glass-card p-6 rounded-3xl border-cyan-500/20 bg-cyan-500/5"
                >
                    <div className="flex items-center gap-4 mb-4">
                        <div className="p-2 bg-cyan-500 rounded-lg">
                            <Sparkles size={20} className="text-black" />
                        </div>
                        <div>
                            <h4 className="font-bold text-white">AI Automation Insight</h4>
                            <p className="text-[10px] text-slate-500 uppercase font-mono tracking-tighter">System Intelligence Report</p>
                        </div>
                    </div>
                    <p className="text-sm text-slate-400 leading-relaxed italic">
                        &quot;The AI agent successfully autonomously navigated through 4 critical decision points, maintained a 99.8% confidence score throughout the checkout flow, and completed the transaction 4.2x faster than the average human user.&quot;
                    </p>
                </motion.div>
            </div>

            <div className="fixed bottom-10 left-10 hidden lg:flex items-center gap-2 text-[10px] font-mono text-slate-500">
                <Bot size={14} /> SYSTEM: WORKFLOW_COMPLETE
            </div>
        </main>
    );
}
