'use client';

import React from 'react';
import { motion } from 'framer-motion';

export const StepLoader = () => {
    return (
        <div className="flex items-center gap-1.5">
            {[0, 1, 2].map((i) => (
                <motion.div
                    key={i}
                    animate={{
                        scale: [1, 1.5, 1],
                        opacity: [0.3, 1, 0.3],
                    }}
                    transition={{
                        duration: 1,
                        repeat: Infinity,
                        delay: i * 0.2,
                    }}
                    className="w-1.5 h-1.5 bg-cyan-400 rounded-full"
                />
            ))}
        </div>
    );
};
