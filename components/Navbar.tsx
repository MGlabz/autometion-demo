'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Bot, Cpu, Shield, Zap } from 'lucide-react';

export const Navbar = () => {
    return (
        <nav className="fixed top-0 left-0 right-0 z-50 flex justify-center p-6 pointer-events-none">
            <motion.div
                initial={{ y: -100 }}
                animate={{ y: 0 }}
                className="glass rounded-full px-6 py-3 flex items-center gap-10 pointer-events-auto shadow-2xl overflow-hidden relative"
            >
                {/* Glowing Background Element */}
                <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent" />

                <Link href="/" className="flex items-center gap-2 group">
                    <div className="bg-gradient-to-br from-cyan-500 to-blue-600 p-1.5 rounded-lg">
                        <Bot size={20} className="text-white" />
                    </div>
                    <span className="font-bold text-lg tracking-tighter bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400 group-hover:to-cyan-400 transition-all">
                        AUTO.AI
                    </span>
                </Link>

                <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-400">
                    <Link href="#" className="hover:text-white transition-colors flex items-center gap-1.5">
                        <Cpu size={14} className="text-cyan-500" />
                        Core
                    </Link>
                    <Link href="#" className="hover:text-white transition-colors flex items-center gap-1.5">
                        <Shield size={14} className="text-blue-500" />
                        Security
                    </Link>
                    <Link href="#" className="hover:text-white transition-colors flex items-center gap-1.5">
                        <Zap size={14} className="text-amber-500" />
                        Velocity
                    </Link>
                </div>


            </motion.div>
        </nav>
    );
};
