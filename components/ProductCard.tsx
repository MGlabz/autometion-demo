'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { ShoppingCart, Star, Zap } from 'lucide-react';
import { useAutomation } from '@/lib/automation-context';
import { useRouter } from 'next/navigation';

interface ProductCardProps {
    id: string;
    title: string;
    price: string;
    image: string;
    isTarget?: boolean;
}

export const ProductCard: React.FC<ProductCardProps> = ({ id, title, price, image, isTarget }) => {
    const { currentStep } = useAutomation();
    const router = useRouter();

    const isSelected = isTarget && (currentStep === 'selecting' || currentStep === 'adding');
    const isScanning = currentStep === 'scanning';

    // Manual "Add to Cart" — just navigate to /cart like a real shop
    const handleAddToCart = () => {
        router.push('/cart');
    };

    return (
        <motion.div
            whileHover={{ y: -5 }}
            className={`glass-card p-4 rounded-3xl group relative overflow-hidden transition-all duration-500 ${isSelected ? 'ring-2 ring-cyan-500 shadow-[0_0_30px_rgba(34,211,238,0.3)]' : ''
                }`}
            id={`product-${id}`}
        >
            {/* Scan Line effect */}
            {isScanning && (
                <div className="absolute inset-0 z-10 overflow-hidden pointer-events-none">
                    <div className="w-full h-1 bg-cyan-400/30 blur-sm scan-line absolute top-0 shadow-[0_0_15px_rgba(34,211,238,0.5)]" />
                </div>
            )}

            {/* AI-selected badge */}
            {isSelected && (
                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="absolute top-3 left-3 z-20 px-2 py-1 bg-cyan-500 text-black text-[9px] font-black uppercase tracking-widest rounded-full"
                >
                    ✓ AI SELECTED
                </motion.div>
            )}

            <div className="aspect-square rounded-2xl bg-slate-800 overflow-hidden mb-4 relative">
                <img
                    src={image}
                    alt={title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute top-2 right-2 bg-black/50 backdrop-blur-md px-2 py-1 rounded-full flex items-center gap-1">
                    <Star size={10} className="text-amber-400 fill-amber-400" />
                    <span className="text-[10px] font-bold text-white">4.9</span>
                </div>
            </div>

            <div className="space-y-1">
                <h3 className="font-bold text-slate-100 group-hover:text-cyan-400 transition-colors uppercase tracking-tighter">
                    {title}
                </h3>
                <div className="flex items-center justify-between">
                    <span className="text-xl font-black text-white">{price}</span>
                    <div className="flex items-center gap-1 text-[10px] text-slate-500 font-mono">
                        <Zap size={10} className="text-blue-500" />
                        <span>AI PICK</span>
                    </div>
                </div>
            </div>

            <motion.button
                id={`add-to-cart-${id}`}
                onClick={handleAddToCart}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.96 }}
                className={`w-full mt-6 py-3 rounded-xl flex items-center justify-center gap-2 font-bold text-xs uppercase tracking-widest transition-all duration-300 cursor-pointer ${isSelected
                        ? 'bg-cyan-500 text-black shadow-[0_0_20px_rgba(34,211,238,0.5)]'
                        : 'bg-white/5 hover:bg-white/15 text-slate-300 border border-white/10 hover:border-cyan-500/30 hover:text-white'
                    }`}
            >
                <ShoppingCart size={14} />
                Add to Cart
            </motion.button>
        </motion.div>
    );
};
