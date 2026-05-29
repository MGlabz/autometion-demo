'use client';

import React, { useEffect, useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { useAutomation } from '@/lib/automation-context';

export const TerminalLogs = () => {
    const { logs, isAutomaning, currentStep } = useAutomation();
    const [show, setShow] = useState(false);
    const scrollRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (isAutomaning) setShow(true); // eslint-disable-line react-hooks/set-state-in-effect
    }, [isAutomaning]);

    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [logs]);

    if (!show) return null;

    return (
        <motion.div
            initial={{ y: 200 }}
            animate={{ y: 0 }}
            className="fixed bottom-0 left-0 right-0 h-40 bg-black/80 backdrop-blur-md border-t border-cyan-500/20 z-40 font-mono text-[10px] p-4 flex gap-4"
        >
            <div className="flex-1 overflow-y-auto scrollbar-hide space-y-1" ref={scrollRef}>
                <div className="text-cyan-500 mb-2 flex items-center gap-2">
                    <span className="w-2 h-2 bg-cyan-500 animate-pulse rounded-full" />
                    SYSTEM_LOG_STREAM :: {currentStep.toUpperCase()}
                </div>
                {logs.map((log, i) => (
                    <div key={i} className="flex gap-2 text-slate-400">
                        <span className="text-slate-600">[{new Date().toLocaleTimeString()}]</span>
                        <span className="text-cyan-400/70">inf:</span>
                        <span>{log}</span>
                    </div>
                ))}
                {isAutomaning && (
                    <div className="text-cyan-500 animate-pulse">_</div>
                )}
            </div>

            <div className="w-64 border-l border-white/5 pl-4 hidden md:flex flex-col justify-between">
                <div className="space-y-2">
                    <div className="flex justify-between">
                        <span className="text-slate-500">CPU_USAGE</span>
                        <span className="text-cyan-400">14.2%</span>
                    </div>
                    <div className="w-full h-1 bg-slate-800 rounded-full overflow-hidden">
                        <motion.div
                            animate={{ width: ["10%", "15%", "12%"] }}
                            transition={{ repeat: Infinity, duration: 2 }}
                            className="h-full bg-cyan-500"
                        />
                    </div>
                </div>
                <div className="space-y-1 text-[8px] text-slate-600">
                    <p>MEM_ALLOC: 42.4MB</p>
                    <p>NET_LATENCY: 12ms</p>
                    <p>PROC_THREADS: 8</p>
                </div>
            </div>
        </motion.div>
    );
};
