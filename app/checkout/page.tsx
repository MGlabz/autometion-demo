'use client';

import React, { useEffect, useRef, useState } from 'react';
import { Navbar } from '@/components/Navbar';
import { FloatingAIPanel } from '@/components/FloatingAIPanel';
import { AutomationCursor } from '@/components/AutomationCursor';
import { CheckoutForm } from '@/components/CheckoutForm';
import { useAutomation } from '@/lib/automation-context';
import { delay, getElementCenter, scrollToElement } from '@/lib/utils';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { ShieldCheck, Truck, Lock } from 'lucide-react';

// Char-by-char typing into a real <input> element via React ref
async function typeIntoRef(
    ref: React.RefObject<HTMLInputElement | null>,
    setter: (v: string) => void,
    text: string,
    baseSpeed = 90
) {
    if (!ref.current) return;
    for (let i = 0; i <= text.length; i++) {
        setter(text.slice(0, i));
        await delay(baseSpeed + Math.random() * 40 - 15);
    }
}

export default function Checkout() {
    const {
        currentStep, isAutomaning, isPaused,
        setStep, setCursorPos, addLog, setIsTyping,
    } = useAutomation();
    const router = useRouter();
    const aiActive = isAutomaning && !isPaused;

    // ── React-controlled field values ──────────────────────────────
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [address, setAddress] = useState('');
    const [phone, setPhone] = useState('');
    const [card, setCard] = useState('');
    const [expiry, setExpiry] = useState('');
    const [cvv, setCvv] = useState('');
    const [payMethod, setPayMethod] = useState<'card' | 'upi'>('card');
    const [isProcessing, setIsProcessing] = useState(false);

    // Refs for cursor targeting
    const nameRef = useRef<HTMLInputElement>(null);
    const emailRef = useRef<HTMLInputElement>(null);
    const addressRef = useRef<HTMLInputElement>(null);
    const phoneRef = useRef<HTMLInputElement>(null);
    const cardRef = useRef<HTMLInputElement>(null);
    const expiryRef = useRef<HTMLInputElement>(null);
    const cvvRef = useRef<HTMLInputElement>(null);

    // ── Automation flow ─────────────────────────────────────────────
    useEffect(() => {
        if (!aiActive) return;

        const run = async () => {
            if (currentStep === 'navigating_checkout') {
                await delay(1000);
                addLog('Checkout environment secured.');
                addLog('Scanning form fields...');
                await scrollToElement('field-name');
                setStep('filling_form');
            }

            if (currentStep === 'filling_form') {
                // Name
                setCursorPos(getElementCenter('field-name'));
                await delay(700);
                addLog('Typing: Full Name...');
                setIsTyping(true);
                await typeIntoRef(nameRef, setName, 'Alex Rivard', 100);
                setIsTyping(false);
                await delay(400);

                // Email
                await scrollToElement('field-email');
                setCursorPos(getElementCenter('field-email'));
                await delay(600);
                addLog('Typing: Email...');
                setIsTyping(true);
                await typeIntoRef(emailRef, setEmail, 'alex@auto-ai.io', 80);
                setIsTyping(false);
                await delay(400);

                // Address
                await scrollToElement('field-address');
                setCursorPos(getElementCenter('field-address'));
                await delay(600);
                addLog('Typing: Address...');
                setIsTyping(true);
                await typeIntoRef(addressRef, setAddress, '1024 Neural Way, Silicon Valley, CA', 55);
                setIsTyping(false);
                await delay(400);

                // Phone
                await scrollToElement('field-phone');
                setCursorPos(getElementCenter('field-phone'));
                await delay(500);
                addLog('Typing: Phone...');
                setIsTyping(true);
                await typeIntoRef(phoneRef, setPhone, '+1 (555) 012-3456', 75);
                setIsTyping(false);
                await delay(700);

                addLog('Personal details filled. Moving to payment...');
                setStep('filling_payment');
            }

            if (currentStep === 'filling_payment') {
                // Click Card tab
                await scrollToElement('tab-card');
                setCursorPos(getElementCenter('tab-card'));
                await delay(700);
                setPayMethod('card');
                addLog('Selecting: Card payment...');
                await delay(600);

                // Card number
                await scrollToElement('field-card');
                setCursorPos(getElementCenter('field-card'));
                await delay(600);
                addLog('Typing: Card number...');
                setIsTyping(true);
                await typeIntoRef(cardRef, setCard, '4242 4242 4242 4242', 110);
                setIsTyping(false);
                await delay(500);

                // Expiry
                await scrollToElement('field-expiry');
                setCursorPos(getElementCenter('field-expiry'));
                await delay(500);
                addLog('Typing: Expiry...');
                setIsTyping(true);
                await typeIntoRef(expiryRef, setExpiry, '12 / 28', 130);
                setIsTyping(false);
                await delay(400);

                // CVV
                await scrollToElement('field-cvv');
                setCursorPos(getElementCenter('field-cvv'));
                await delay(500);
                addLog('Typing: CVV...');
                setIsTyping(true);
                await typeIntoRef(cvvRef, setCvv, '924', 200);
                setIsTyping(false);
                await delay(700);

                addLog('Payment details secured. Confirming...');
                setStep('processing_payment');
            }

            if (currentStep === 'processing_payment') {
                await scrollToElement('pay-btn');
                setCursorPos(getElementCenter('pay-btn'));
                await delay(1200);
                addLog('Initiating payment gateway...');
                setIsProcessing(true);
                await delay(2800);
                addLog('✓ Transaction authorized!');
                setStep('success');
                await delay(800);
                router.push('/success');
            }
        };

        run();
    }, [aiActive, currentStep]); // eslint-disable-line react-hooks/exhaustive-deps

    // ── Manual pay handler ──────────────────────────────────────────
    const handlePay = async () => {
        if (aiActive) return; // automation is live, ignore manual click
        setIsProcessing(true);
        await delay(1500);
        router.push('/success');
    };

    return (
        <main className="min-h-screen pt-32 pb-20 px-6">
            <Navbar />

            <div className="max-w-6xl mx-auto space-y-12">
                {/* Header */}
                <div className="text-center space-y-2">
                    <div className="flex justify-center mb-4">
                        <div className="glass px-4 py-1.5 rounded-full flex items-center gap-2 text-cyan-400 font-bold text-[10px] uppercase tracking-[0.2em]">
                            <ShieldCheck size={14} /> End-to-End Encryption Enabled
                        </div>
                    </div>
                    <h1 className="text-4xl md:text-5xl font-black text-white">Finalize Purchase</h1>
                    <p className="text-slate-500 max-w-lg mx-auto italic text-sm">
                        {aiActive ? 'Our AI is securely handling your transaction details.' : 'Complete your details and confirm payment.'}
                    </p>
                </div>

                {/* Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                    {/* ── Form ── */}
                    <div className="lg:col-span-2 space-y-8">

                        {/* Personal Details */}
                        <Section label="Personal Details" active={currentStep === 'filling_form' && aiActive}>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <Field id="field-name" label="Full Name" ref={nameRef} value={name} onChange={setName} locked={aiActive} placeholder="Enter your name" />
                                <Field id="field-email" label="Email Address" ref={emailRef} value={email} onChange={setEmail} locked={aiActive} placeholder="Enter your email" />
                            </div>
                        </Section>

                        {/* Shipping */}
                        <Section label="Shipping Info">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <Field id="field-address" label="Street Address" ref={addressRef} value={address} onChange={setAddress} locked={aiActive} placeholder="123 Main St, City" />
                                <Field id="field-phone" label="Phone" ref={phoneRef} value={phone} onChange={setPhone} locked={aiActive} placeholder="+1 (555) 000-0000" />
                            </div>
                        </Section>

                        {/* Payment */}
                        <Section label="Payment Method" active={currentStep === 'filling_payment' && aiActive}>
                            {/* Tabs */}
                            <div className="flex gap-2 p-1 glass rounded-xl w-fit mb-4">
                                <TabBtn id="tab-card" active={payMethod === 'card'} onClick={() => !aiActive && setPayMethod('card')} label="Card" />
                                <TabBtn id="tab-upi" active={payMethod === 'upi'} onClick={() => !aiActive && setPayMethod('upi')} label="UPI" />
                            </div>

                            <AnimatePresence mode="wait">
                                {payMethod === 'card' ? (
                                    <motion.div key="card" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }}
                                        className="glass-card p-6 rounded-2xl border-cyan-500/10 bg-cyan-950/20 relative overflow-hidden space-y-4">
                                        <div className="absolute top-0 right-0 p-4 opacity-5 pointer-events-none select-none"><Lock size={100} /></div>
                                        <div className="flex items-center justify-between">
                                            <div className="flex gap-2">
                                                {['VISA', 'MC', 'AMEX'].map(b => <span key={b} className="px-3 py-1.5 bg-white/10 rounded text-[11px] font-black text-slate-300">{b}</span>)}
                                            </div>
                                            <span className="flex items-center gap-1.5 text-[10px] font-mono text-green-400">
                                                <span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse" /> SECURE GATEWAY
                                            </span>
                                        </div>
                                        <Field id="field-card" label="Card Number" ref={cardRef} value={card} onChange={setCard} locked={aiActive} placeholder="0000  0000  0000  0000" mono />
                                        <div className="grid grid-cols-2 gap-4">
                                            <Field id="field-expiry" label="Expiry (MM/YY)" ref={expiryRef} value={expiry} onChange={setExpiry} locked={aiActive} placeholder="MM / YY" mono />
                                            <Field id="field-cvv" label="CVV" ref={cvvRef} value={cvv} onChange={setCvv} locked={aiActive} placeholder="•••" mono />
                                        </div>
                                    </motion.div>
                                ) : (
                                    <motion.div key="upi" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }}
                                        className="glass-card p-6 rounded-2xl border-cyan-500/10 bg-cyan-950/20 space-y-4">
                                        <Field id="field-upi" label="UPI ID" ref={null} value="" onChange={() => { }} locked={aiActive} placeholder="yourname@upi" mono />
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </Section>
                    </div>

                    {/* ── Order Summary ── */}
                    <div className="space-y-6">
                        <div className="glass-card p-6 rounded-3xl space-y-6">
                            <div className="flex items-center gap-3">
                                <Truck className="text-cyan-500" size={20} />
                                <h3 className="font-bold text-slate-100 uppercase tracking-widest text-xs">Order Summary</h3>
                            </div>

                            <div className="p-4 border-2 border-cyan-500/30 bg-cyan-500/5 rounded-2xl flex justify-between items-center">
                                <div>
                                    <p className="font-bold text-white text-sm">Hyper-Expedited</p>
                                    <p className="text-[10px] text-slate-500">Delivery in 1–2 hours</p>
                                </div>
                                <span className="text-green-400 font-bold text-xs">FREE</span>
                            </div>

                            <div className="space-y-2 text-sm border-t border-white/5 pt-4">
                                <div className="flex justify-between text-slate-400">
                                    <span>Quantum Link Router</span><span>$449.00</span>
                                </div>
                                <div className="flex justify-between text-slate-400">
                                    <span>Shipping</span><span className="text-green-400">$0.00</span>
                                </div>
                            </div>

                            <div className="pt-4 border-t border-white/5 space-y-4">
                                <div className="flex justify-between items-center">
                                    <span className="text-slate-400 text-sm">Total</span>
                                    <span className="text-2xl font-black text-white">$449.00</span>
                                </div>

                                {/* ── PAY BUTTON — fully clickable ── */}
                                <motion.button
                                    id="pay-btn"
                                    onClick={handlePay}
                                    disabled={isProcessing}
                                    whileHover={!isProcessing ? { scale: 1.03 } : {}}
                                    whileTap={!isProcessing ? { scale: 0.97 } : {}}
                                    className="w-full bg-gradient-to-r from-cyan-500 to-blue-600 text-black font-black py-4 rounded-2xl flex items-center justify-center gap-2 shadow-[0_10px_40px_rgba(34,211,238,0.35)] uppercase tracking-widest text-xs cursor-pointer disabled:opacity-70 disabled:cursor-wait transition-all hover:shadow-[0_10px_50px_rgba(34,211,238,0.55)]"
                                >
                                    {isProcessing ? (
                                        <>
                                            <motion.div animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                                                className="w-4 h-4 border-2 border-black border-t-transparent rounded-full" />
                                            Processing...
                                        </>
                                    ) : (
                                        '🔒  Process Payment — $449.00'
                                    )}
                                </motion.button>

                                <p className="text-center text-[10px] text-slate-600">
                                    Your data is encrypted and secure
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <FloatingAIPanel />
            <AutomationCursor />
        </main>
    );
}

/* ── Sub-components ───────────────────────────────────────────── */

function Section({ label, active = false, children }: { label: string; active?: boolean; children: React.ReactNode }) {
    return (
        <div className="space-y-4">
            <h3 className="text-sm font-bold text-slate-500 uppercase tracking-widest flex items-center gap-2">
                {label}
                {active && (
                    <motion.span animate={{ opacity: [0.4, 1, 0.4] }} transition={{ repeat: Infinity, duration: 1.2 }}
                        className="text-cyan-400 font-mono text-[10px]">● AI FILLING</motion.span>
                )}
            </h3>
            {children}
        </div>
    );
}

function TabBtn({ id, active, onClick, label }: { id: string; active: boolean; onClick: () => void; label: string }) {
    return (
        <button id={id} onClick={onClick}
            className={`px-5 py-2 text-xs font-bold rounded-lg uppercase tracking-widest transition-all cursor-pointer ${active ? 'bg-cyan-500 text-black' : 'text-slate-400 hover:text-white'
                }`}>
            {label}
        </button>
    );
}

const Field = React.forwardRef<HTMLInputElement, {
    id: string; label: string; value: string; onChange: (v: string) => void;
    locked: boolean; placeholder: string; mono?: boolean;
}>(({ id, label, value, onChange, locked, placeholder, mono = false }, ref) => (
    <div className="glass-card p-4 rounded-xl border-white/5 relative group">
        <label htmlFor={id} className="text-[10px] text-slate-500 uppercase font-bold mb-1.5 block">{label}</label>
        <input
            id={id}
            ref={ref as React.Ref<HTMLInputElement>}
            type="text"
            value={value}
            onChange={e => !locked && onChange(e.target.value)}
            readOnly={locked}
            placeholder={locked ? '' : placeholder}
            className={`bg-transparent border-none outline-none w-full text-white font-medium placeholder:text-slate-700 ${mono ? 'font-mono tracking-widest' : ''
                } ${locked ? 'cursor-default select-none' : 'cursor-text'}`}
        />
        {!locked && (
            <div className="absolute inset-0 rounded-xl border border-transparent group-focus-within:border-cyan-500/50 pointer-events-none transition-colors" />
        )}
    </div>
));
Field.displayName = 'Field';
