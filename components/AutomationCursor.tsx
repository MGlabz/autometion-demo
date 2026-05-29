'use client';

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useAutomation } from '@/lib/automation-context';
import { MousePointer2 } from 'lucide-react';

export const AutomationCursor = () => {
    const { cursorPos, isAutomaning, isPaused, currentStep } = useAutomation();
    const [mounted, setMounted] = useState(false);
    const [jitter, setJitter] = useState({ x: 0, y: 0 });

    useEffect(() => {
        // Use timeout to prevent synchronous state update in effect check
        const t = setTimeout(() => setMounted(true), 0);
        const interval = setInterval(() => {
            setJitter({
                x: (Math.random() - 0.5) * 2,
                y: (Math.random() - 0.5) * 2,
            });
        }, 80);
        return () => {
            clearTimeout(t);
            clearInterval(interval);
        };
    }, []);

    if (!mounted || !isAutomaning) return null;

    return (
        <motion.div
            className="fixed top-0 left-0 pointer-events-none z-[9999]"
            animate={{
                x: cursorPos.x + jitter.x,
                y: cursorPos.y + jitter.y,
            }}
            transition={{ type: 'spring', damping: 28, stiffness: 180, mass: 0.5 }}
        >
            {/* Outer glow ring */}
            <motion.div
                animate={{ scale: isPaused ? [1, 1.05, 1] : [1, 1.6, 1], opacity: isPaused ? 0.15 : [0.2, 0.5, 0.2] }}
                transition={{ duration: isPaused ? 3 : 1.5, repeat: Infinity, ease: 'easeInOut' }}
                className={`absolute -inset-4 rounded-full blur-lg ${isPaused ? 'bg-amber-400/30' : 'bg-cyan-400/30'}`}
            />

            {/* Cursor icon */}
            <MousePointer2
                size={22}
                className={`transition-colors duration-300 drop-shadow-[0_0_10px_currentColor] ${isPaused ? 'text-amber-400 fill-amber-400' : 'text-cyan-400 fill-cyan-400'
                    }`}
            />

            {/* Step label */}
            <div
                className={`absolute top-6 left-4 px-2.5 py-1 rounded-md text-[9px] font-mono font-bold uppercase tracking-widest whitespace-nowrap border transition-colors duration-300 ${isPaused
                    ? 'bg-amber-500/10 border-amber-500/30 text-amber-300'
                    : 'bg-cyan-500/10 border-cyan-500/30 text-cyan-300'
                    }`}
            >
                {isPaused ? '⏸ PAUSED' : `▶ ${currentStep.replaceAll('_', ' ')}`}
            </div>
        </motion.div>
    );
};
