'use client';

import React, { useState } from 'react';
import { Navbar } from '@/components/Navbar';
import { FloatingAIPanel } from '@/components/FloatingAIPanel';
import { AutomationCursor } from '@/components/AutomationCursor';
import { useAutomation } from '@/lib/automation-context';
import { delay, getElementCenter, scrollToElement } from '@/lib/utils';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { ShoppingBag, ChevronRight, ArrowLeft, Minus, Plus, Trash2 } from 'lucide-react';
import { useEffect } from 'react';

export default function Cart() {
    const { currentStep, isAutomaning, isPaused, setStep, setCursorPos, addLog } = useAutomation();
    const router = useRouter();
    const [qty, setQty] = useState(1);

    // ── Automation flow ──────────────────────────────────────────
    useEffect(() => {
        if (!isAutomaning || isPaused) return;

        const run = async () => {
            if (currentStep === 'navigating_cart') {
                await delay(800);
                await scrollToElement('cart-item');
                addLog('Cart loaded. Verifying contents...');
                setCursorPos(getElementCenter('cart-item'));
                await delay(1800);
                addLog('Proceeding to checkout...');
                setStep('navigating_checkout');
            }

            if (currentStep === 'navigating_checkout') {
                await scrollToElement('checkout-btn');
                setCursorPos(getElementCenter('checkout-btn'));
                await delay(1000);
                addLog('Initiating secure transaction...');
                await delay(700);
                router.push('/checkout');
            }
        };

        run();
    }, [isAutomaning, isPaused, currentStep]); // eslint-disable-line react-hooks/exhaustive-deps

    const subtotal = (449 * qty).toFixed(2);

    return (
        <main className="min-h-screen pt-32 pb-20 px-6">
            <Navbar />

            <div className="max-w-4xl mx-auto space-y-8">
                <div className="flex items-center gap-4">
                    <button
                        onClick={() => router.push('/')}
                        className="glass p-2 rounded-full hover:bg-white/10 transition-colors cursor-pointer"
                    >
                        <ArrowLeft size={20} />
                    </button>
                    <h1 className="text-4xl font-black text-white flex items-center gap-3">
                        <ShoppingBag className="text-cyan-400" size={32} />
                        Your Shopping Bag
                    </h1>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Cart item */}
                    <div className="lg:col-span-2 space-y-4">
                        <motion.div
                            id="cart-item"
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="glass-card p-6 rounded-3xl flex gap-6 items-center"
                        >
                            <img
                                src="/images/p2.png"
                                className="w-24 h-24 rounded-2xl object-cover flex-shrink-0"
                                alt="Quantum Link Router"
                            />
                            <div className="flex-1">
                                <h3 className="font-bold text-lg text-white">Quantum Link Router</h3>
                                <p className="text-slate-500 text-sm italic mb-3">High-speed Neural Connectivity</p>

                                <div className="flex items-center justify-between">
                                    <span className="text-cyan-400 font-bold text-lg">${(449 * qty).toFixed(2)}</span>

                                    {/* Qty controls */}
                                    <div className="flex items-center gap-2 glass px-3 py-2 rounded-xl">
                                        <button
                                            onClick={() => setQty(q => Math.max(1, q - 1))}
                                            className="w-7 h-7 rounded-lg bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors cursor-pointer"
                                        >
                                            <Minus size={13} />
                                        </button>
                                        <span className="text-white font-bold w-6 text-center">{qty}</span>
                                        <button
                                            onClick={() => setQty(q => q + 1)}
                                            className="w-7 h-7 rounded-lg bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors cursor-pointer"
                                        >
                                            <Plus size={13} />
                                        </button>
                                    </div>

                                    <button
                                        onClick={() => router.push('/')}
                                        className="text-slate-600 hover:text-red-400 transition-colors cursor-pointer"
                                    >
                                        <Trash2 size={16} />
                                    </button>
                                </div>
                            </div>
                        </motion.div>
                    </div>

                    {/* Order Summary */}
                    <div className="space-y-6">
                        <div className="glass-card p-6 rounded-3xl space-y-4">
                            <h3 className="font-bold text-slate-100 uppercase tracking-widest text-xs">Order Summary</h3>

                            <div className="space-y-2 text-sm">
                                <div className="flex justify-between">
                                    <span className="text-slate-400">Subtotal ({qty} item{qty > 1 ? 's' : ''})</span>
                                    <span className="text-white font-medium">${subtotal}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-slate-400">Shipping</span>
                                    <span className="text-green-400 font-bold">FREE</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-slate-400">Tax</span>
                                    <span className="text-white">$0.00</span>
                                </div>
                            </div>

                            <div className="pt-4 border-t border-white/5 flex justify-between items-center">
                                <span className="font-bold text-white">Total</span>
                                <span className="text-2xl font-black text-cyan-400">${subtotal}</span>
                            </div>

                            {/* ── CHECKOUT BUTTON — fully clickable ── */}
                            <motion.button
                                id="checkout-btn"
                                onClick={() => router.push('/checkout')}
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.97 }}
                                className="w-full bg-white text-black font-black py-4 rounded-2xl flex items-center justify-center gap-2 hover:bg-cyan-400 transition-all uppercase tracking-widest text-sm cursor-pointer shadow-[0_8px_30px_rgba(255,255,255,0.1)] hover:shadow-[0_8px_30px_rgba(34,211,238,0.4)]"
                            >
                                Checkout <ChevronRight size={18} />
                            </motion.button>
                        </div>
                    </div>
                </div>
            </div>

            <FloatingAIPanel />
            <AutomationCursor />
        </main>
    );
}
