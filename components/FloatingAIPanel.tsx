'use client';

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAutomation } from '@/lib/automation-context';
import { Bot, Loader2, Terminal } from 'lucide-react';

export const FloatingAIPanel = () => {
    const { isAutomaning, currentStep, logs, progress } = useAutomation();

    if (!isAutomaning && currentStep === 'idle') return null;

    return (
        <motion.div
            initial={{ x: 300, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            className="fixed top-24 right-6 w-80 glass-card rounded-2xl overflow-hidden z-40 hidden md:block"
        >
            <div className="bg-slate-800/50 p-4 border-b border-white/5 flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <div className="relative">
                        <Bot size={20} className="text-cyan-400" />
                        <motion.div
                            animate={{ opacity: [0.5, 1, 0.5] }}
                            transition={{ repeat: Infinity, duration: 2 }}
                            className="absolute -top-1 -right-1 w-2 h-2 bg-green-400 rounded-full"
                        />
                    </div>
                    <span className="font-semibold text-sm tracking-tight">AI Orchestrator</span>
                </div>
                <div className="flex items-center gap-1 text-[10px] text-slate-400 font-mono">
                    <Terminal size={12} />
                    <span>V1.0.4-BETA</span>
                </div>
            </div>

            <div className="p-4 space-y-4">
                {/* Progress Bar */}
                <div className="space-y-2">
                    <div className="flex justify-between text-[10px] font-mono text-slate-400 uppercase tracking-widest">
                        <span>Progress</span>
                        <span>{progress}%</span>
                    </div>
                    <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
                        <motion.div
                            className="h-full bg-gradient-to-r from-cyan-500 to-blue-500"
                            initial={{ width: 0 }}
                            animate={{ width: `${progress}%` }}
                            transition={{ duration: 0.5 }}
                        />
                    </div>
                </div>

                {/* Confidence Meter */}
                <div className="space-y-2">
                    <div className="flex justify-between text-[10px] font-mono text-slate-400 uppercase tracking-widest">
                        <span>AI Confidence</span>
                        <span>99.8%</span>
                    </div>
                    <div className="flex gap-1">
                        {[...Array(10)].map((_, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0.2 }}
                                animate={{ opacity: i < 9 ? 1 : 0.4 }}
                                className={`h-2 flex-1 rounded-sm ${i < 9 ? 'bg-cyan-500' : 'bg-slate-800'}`}
                            />
                        ))}
                    </div>
                </div>

                {/* Current State */}
                <div className="glass bg-white/5 p-3 rounded-lg border border-white/5">
                    <div className="flex items-center gap-2 mb-2">
                        <Loader2 className="animate-spin text-cyan-400" size={14} />
                        <span className="text-xs font-medium text-slate-300">Executing Sequence:</span>
                    </div>
                    <p className="text-sm font-semibold capitalize text-gradient">
                        {currentStep.replace('_', ' ')}
                    </p>
                </div>

                {/* Real-time Logs */}
                <div className="space-y-2">
                    <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest block">System Logs</span>
                    <div className="space-y-1.5 h-32 overflow-hidden flex flex-col justify-end">
                        <AnimatePresence mode="popLayout">
                            {logs.map((log, i) => (
                                <motion.div
                                    key={`${log}-${i}`}
                                    initial={{ opacity: 0, x: -10 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, scale: 0.9 }}
                                    className="flex items-center gap-2 text-[11px] font-mono text-slate-400"
                                >
                                    <span className="text-cyan-500/50">›</span>
                                    <span className="truncate">{log}</span>
                                </motion.div>
                            ))}
                        </AnimatePresence>
                    </div>
                </div>
            </div>

            <div className="bg-slate-900/80 p-3 flex items-center justify-between border-t border-white/5">
                <div className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-cyan-500 animate-pulse" />
                    <span className="text-[10px] font-bold text-cyan-500 uppercase tracking-tighter">Live Automation</span>
                </div>
                <div className="text-[10px] text-slate-500 font-mono">
                    {new Date().toLocaleTimeString([], { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' })}
                </div>
            </div>
        </motion.div>
    );
};
