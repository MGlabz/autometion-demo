'use client';

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAutomation } from '@/lib/automation-context';
import { Pause, Play, RefreshCw, X } from 'lucide-react';

export const PlaybackControls = () => {
    const { isAutomaning, isPaused, togglePause, startAutomation } = useAutomation();

    if (!isAutomaning && !isPaused) return null;

    return (
        <motion.div
            initial={{ x: -100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            className="fixed bottom-10 left-10 z-50 flex items-center gap-3 glass p-2 rounded-2xl border-white/5 shadow-2xl"
        >
            <button
                onClick={togglePause}
                className={`w-12 h-12 rounded-xl flex items-center justify-center transition-all ${isPaused ? 'bg-cyan-500 text-black shadow-lg shadow-cyan-500/20' : 'bg-white/10 text-white hover:bg-white/20'
                    }`}
            >
                {isPaused ? <Play size={20} fill="currentColor" /> : <Pause size={20} fill="currentColor" />}
            </button>

            <button
                onClick={() => window.location.reload()}
                className="w-12 h-12 rounded-xl bg-white/5 text-slate-400 hover:text-white hover:bg-white/10 flex items-center justify-center transition-all"
            >
                <RefreshCw size={18} />
            </button>

            <div className="h-8 w-px bg-white/10 mx-1" />

            <div className="px-3">
                <div className="flex items-center gap-2">
                    <motion.div
                        animate={{ scale: [1, 1.2, 1] }}
                        transition={{ repeat: Infinity, duration: 2 }}
                        className={`w-2 h-2 rounded-full ${isPaused ? 'bg-amber-500' : 'bg-cyan-500'}`}
                    />
                    <span className="text-[10px] font-bold uppercase tracking-widest text-slate-300">
                        {isPaused ? 'Automation Paused' : 'Automation Live'}
                    </span>
                </div>
            </div>
        </motion.div>
    );
};
