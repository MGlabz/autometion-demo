'use client';

import React, { useState } from 'react';
import { useAutomation } from '@/lib/automation-context';
import { CreditCard, Lock, MapPin, Smartphone, User } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// A field is AI-locked only when automation is actively running AND not paused
const useFieldLock = () => {
    const { isAutomaning, isPaused } = useAutomation();
    return isAutomaning && !isPaused;
};

export const CheckoutForm = () => {
    const { isTyping, currentStep } = useAutomation();
    const aiLocked = useFieldLock();
    const [activePayMethod, setActivePayMethod] = useState<'card' | 'upi'>('card');

    const isFillingForm = currentStep === 'filling_form';
    const isFillingPayment = currentStep === 'filling_payment';
    const isProcessing = currentStep === 'processing_payment';

    return (
        <div className="space-y-8">

            {/* ── Personal Details ── */}
            <section className="space-y-4">
                <SectionHeader icon={<User size={14} />} label="Personal Details" active={isFillingForm} />
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <FieldBox id="form-name" label="Full Name" locked={aiLocked} isTyping={isTyping} placeholder="Enter your name" />
                    <FieldBox id="form-email" label="Email Address" locked={aiLocked} isTyping={isTyping} placeholder="Enter your email" />
                </div>
            </section>

            {/* ── Shipping Info ── */}
            <section className="space-y-4">
                <SectionHeader icon={<MapPin size={14} />} label="Shipping Info" active={false} />
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <FieldBox id="form-address" label="Street Address" locked={aiLocked} isTyping={false} placeholder="123 Main St, City" />
                    <FieldBox id="form-phone" label="Phone" locked={aiLocked} isTyping={false} placeholder="+1 (555) 000-0000" />
                </div>
            </section>

            {/* ── Payment Method ── */}
            <section className="space-y-4">
                <SectionHeader icon={<CreditCard size={14} />} label="Payment Method" active={isFillingPayment} />

                {/* Tab toggle */}
                <div className="flex gap-2 p-1 glass rounded-xl w-fit">
                    <TabBtn id="tab-card" active={activePayMethod === 'card'} onClick={() => setActivePayMethod('card')}>
                        <CreditCard size={13} /> Card
                    </TabBtn>
                    <TabBtn id="tab-upi" active={activePayMethod === 'upi'} onClick={() => setActivePayMethod('upi')}>
                        <Smartphone size={13} /> UPI
                    </TabBtn>
                </div>

                <AnimatePresence mode="wait">
                    {activePayMethod === 'card' ? (
                        <motion.div
                            key="card"
                            initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }}
                            className="glass-card p-6 rounded-2xl border-cyan-500/10 bg-cyan-950/20 relative overflow-hidden space-y-4"
                        >
                            {/* decorative lock */}
                            <div className="absolute top-0 right-0 p-4 opacity-5 pointer-events-none select-none">
                                <Lock size={100} />
                            </div>

                            <div className="flex items-center justify-between">
                                <div className="flex gap-2">
                                    {['VISA', 'MC', 'AMEX'].map(b => (
                                        <span key={b} className="px-3 py-1.5 bg-white/10 rounded text-[11px] font-black text-slate-300">{b}</span>
                                    ))}
                                </div>
                                <span className="flex items-center gap-1.5 text-[10px] font-mono text-green-400">
                                    <span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse" />
                                    SECURE GATEWAY
                                </span>
                            </div>

                            <FieldBox id="form-card" label="Card Number" locked={aiLocked} isTyping={isTyping} placeholder="0000  0000  0000  0000" mono />
                            <div className="grid grid-cols-2 gap-4">
                                <FieldBox id="form-expiry" label="Expiry (MM/YY)" locked={aiLocked} isTyping={false} placeholder="MM / YY" mono />
                                <FieldBox id="form-cvv" label="CVV" locked={aiLocked} isTyping={false} placeholder="•••" mono />
                            </div>
                        </motion.div>
                    ) : (
                        <motion.div
                            key="upi"
                            initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }}
                            className="glass-card p-6 rounded-2xl border-cyan-500/10 bg-cyan-950/20 space-y-4"
                        >
                            <FieldBox id="form-upi" label="UPI ID" locked={aiLocked} isTyping={isTyping} placeholder="yourname@upi" mono />
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* Processing spinner */}
                <AnimatePresence>
                    {isProcessing && (
                        <motion.div
                            initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                            className="flex items-center gap-3 p-4 rounded-xl bg-cyan-500/10 border border-cyan-500/30"
                        >
                            <motion.div
                                animate={{ rotate: 360 }}
                                transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                                className="w-5 h-5 border-2 border-cyan-400 border-t-transparent rounded-full flex-shrink-0"
                            />
                            <span className="text-cyan-300 font-mono text-xs uppercase tracking-widest">
                                Processing encrypted payment...
                            </span>
                        </motion.div>
                    )}
                </AnimatePresence>
            </section>
        </div>
    );
};

/* ── Sub-components ── */

function SectionHeader({ icon, label, active }: { icon: React.ReactNode; label: string; active: boolean }) {
    return (
        <h3 className="text-sm font-bold text-slate-500 uppercase tracking-widest flex items-center gap-2">
            {icon} {label}
            {active && (
                <motion.span
                    animate={{ opacity: [0.4, 1, 0.4] }}
                    transition={{ repeat: Infinity, duration: 1.2 }}
                    className="ml-2 text-cyan-400 font-mono text-[10px]"
                >
                    ● AI FILLING
                </motion.span>
            )}
        </h3>
    );
}

function TabBtn({ id, active, onClick, children }: { id: string; active: boolean; onClick: () => void; children: React.ReactNode }) {
    return (
        <button
            id={id}
            onClick={onClick}
            className={`px-5 py-2 text-xs font-bold rounded-lg uppercase tracking-widest transition-all flex items-center gap-1.5 ${active ? 'bg-cyan-500 text-black' : 'text-slate-400 hover:text-white'
                }`}
        >
            {children}
        </button>
    );
}

function FieldBox({ id, label, locked, isTyping, placeholder, mono = false }: {
    id: string; label: string; locked: boolean; isTyping: boolean; placeholder: string; mono?: boolean;
}) {
    return (
        <div className="glass-card p-4 rounded-xl border-white/5 relative group">
            <label htmlFor={id} className="text-[10px] text-slate-500 uppercase font-bold mb-1.5 block">
                {label}
            </label>
            <input
                id={id}
                type="text"
                readOnly={locked}
                placeholder={locked ? '' : placeholder}
                className={`bg-transparent border-none outline-none w-full text-white font-medium placeholder:text-slate-700 ${mono ? 'font-mono tracking-widest' : ''
                    } ${locked ? 'cursor-default' : 'cursor-text'}`}
            />
            {/* Blinking cursor — only show when this is the active field AND isTyping */}
            {isTyping && locked && (
                <motion.div
                    animate={{ opacity: [1, 0, 1] }}
                    transition={{ repeat: Infinity, duration: 0.55 }}
                    className="absolute right-4 bottom-3.5 w-0.5 h-4 bg-cyan-400"
                />
            )}
            {/* Focus ring for manual editing */}
            {!locked && (
                <div className="absolute inset-0 rounded-xl border border-transparent group-focus-within:border-cyan-500/50 pointer-events-none transition-colors" />
            )}
        </div>
    );
}
