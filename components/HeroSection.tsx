'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Play, Sparkles } from 'lucide-react';
import { useAutomation } from '@/lib/automation-context';

export const HeroSection = () => {
    const { startAutomation, isAutomaning } = useAutomation();

    return (
        <div className="relative pt-32 pb-20 px-6 overflow-hidden">
            {/* Background Glows */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-blue-500/10 blur-[120px] rounded-full -z-10" />
            <div className="absolute top-40 left-1/4 w-[400px] h-[400px] bg-cyan-500/5 blur-[100px] rounded-full -z-10" />

            <div className="max-w-5xl mx-auto text-center space-y-8">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="inline-flex items-center gap-2 px-4 py-1.5 glass rounded-full border border-cyan-500/20 text-cyan-400 text-xs font-bold uppercase tracking-widest"
                >
                    <Sparkles size={14} className="animate-pulse" />
                    Next-Gen AI Orchestration
                </motion.div>

                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter text-white"
                >
                    AI Browser <br />
                    <span className="text-gradient">Automation Demo</span>
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="max-w-2xl mx-auto text-slate-400 text-lg md:text-xl font-medium"
                >
                    Watch our AI agent autonomously browse products, analyze options, and complete end-to-end checkout processes with human-like precision.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="flex flex-col sm:flex-row items-center justify-center gap-4"
                >
                    <button
                        id="start-automation-btn"
                        onClick={startAutomation}
                        disabled={isAutomaning}
                        className={`group relative px-8 py-4 rounded-2xl font-bold text-lg overflow-hidden transition-all duration-500 ${isAutomaning ? 'opacity-50 grayscale cursor-not-allowed' : 'hover:scale-105 active:scale-95'
                            }`}
                    >
                        <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 via-blue-600 to-violet-600 group-hover:animate-gradient-x" />
                        <div className="relative flex items-center justify-center gap-3 text-white">
                            <Play size={20} className={isAutomaning ? 'animate-pulse' : ''} />
                            {isAutomaning ? 'AUTOMATION RUNNING...' : 'START AI AUTOMATION'}
                        </div>
                    </button>

                    <button className="px-8 py-4 rounded-2xl glass font-bold text-lg text-slate-300 hover:text-white hover:bg-white/10 transition-all">
                        View Analytics
                    </button>
                </motion.div>
            </div>
        </div>
    );
};
