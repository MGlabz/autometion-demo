'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Check, ShieldCheck } from 'lucide-react';

export const SuccessAnimation = () => {
    return (
        <div className="flex flex-col items-center justify-center space-y-8 py-12">
            <div className="relative">
                {/* Animated Rings */}
                {[1, 2, 3].map((i) => (
                    <motion.div
                        key={i}
                        initial={{ scale: 0, opacity: 0 }}
                        animate={{ scale: 1.5, opacity: 0 }}
                        transition={{
                            duration: 2,
                            repeat: Infinity,
                            delay: i * 0.4,
                            ease: "easeOut"
                        }}
                        className="absolute inset-0 border-2 border-cyan-500 rounded-full"
                    />
                ))}

                <motion.div
                    initial={{ scale: 0, rotate: -180 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ type: "spring", damping: 10, stiffness: 100 }}
                    className="relative z-10 w-32 h-32 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-full flex items-center justify-center shadow-[0_0_50px_rgba(34,211,238,0.5)]"
                >
                    <Check size={64} className="text-white" strokeWidth={3} />
                </motion.div>
            </div>

            <div className="text-center space-y-4">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                    className="flex flex-col items-center"
                >
                    <div className="flex items-center gap-2 mb-2">
                        <ShieldCheck size={18} className="text-cyan-400" />
                        <span className="text-xs font-bold text-cyan-400 uppercase tracking-widest">Automation Verified</span>
                    </div>
                    <h2 className="text-4xl md:text-5xl font-black text-white">Order Completed</h2>
                    <p className="text-slate-400 mt-2 font-medium">Your AI-driven purchase was successful.</p>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1 }}
                    className="flex gap-4 justify-center"
                >
                    <div className="px-4 py-2 glass rounded-lg text-[10px] font-mono text-slate-400 flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-green-500" /> ID: ORD-992-AI
                    </div>
                    <div className="px-4 py-2 glass rounded-lg text-[10px] font-mono text-slate-400 flex items-center gap-2">
                        STATUS: DELIVERING
                    </div>
                </motion.div>
            </div>
        </div>
    );
};
