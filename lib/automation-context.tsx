'use client';

import React, { createContext, useContext, useState, useCallback } from 'react';

export type AutomationStep =
    | 'idle'
    | 'scanning'
    | 'selecting'
    | 'adding'
    | 'navigating_cart'
    | 'navigating_checkout'
    | 'filling_form'
    | 'filling_payment'
    | 'processing_payment'
    | 'success';

interface AutomationContextType {
    isAutomaning: boolean;
    isPaused: boolean;
    currentStep: AutomationStep;
    startAutomation: () => void;
    togglePause: () => void;
    setStep: (step: AutomationStep) => void;
    logs: string[];
    addLog: (log: string) => void;
    cursorPos: { x: number; y: number };
    setCursorPos: (pos: { x: number; y: number }) => void;
    isTyping: boolean;
    setIsTyping: (val: boolean) => void;
    progress: number;
}

const AutomationContext = createContext<AutomationContextType | undefined>(undefined);

export const AutomationProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [isAutomaning, setIsAutomaning] = useState(false);
    const [isPaused, setIsPaused] = useState(false);
    const [currentStep, setCurrentStep] = useState<AutomationStep>('idle');
    const [logs, setLogs] = useState<string[]>([]);
    const [cursorPos, setCursorPos] = useState({ x: 100, y: 100 });
    const [isTyping, setIsTyping] = useState(false);
    const [progress, setProgress] = useState(0);

    const togglePause = useCallback(() => {
        setIsPaused(prev => !prev);
    }, []);

    const addLog = useCallback((log: string) => {
        setLogs(prev => [...prev.slice(-4), log]);
    }, []);

    const setStep = useCallback((step: AutomationStep) => {
        setCurrentStep(step);

        if (step === 'success') {
            setIsAutomaning(false);
        }

        // Update progress based on step
        const steps: AutomationStep[] = [
            'idle', 'scanning', 'selecting', 'adding', 'navigating_cart',
            'navigating_checkout', 'filling_form', 'processing_payment', 'success'
        ];
        const index = steps.indexOf(step);
        setProgress(Math.round((index / (steps.length - 1)) * 100));
    }, []);

    const startAutomation = useCallback(() => {
        setIsAutomaning(true);
        setIsPaused(false);
        setStep('scanning');
        addLog('AI Agent initialized...');
        setLogs(['AI Agent initialized...']);
        setCursorPos({ x: typeof window !== 'undefined' ? window.innerWidth / 2 : 500, y: typeof window !== 'undefined' ? window.innerHeight / 2 : 500 });
    }, [addLog, setStep]);



    return (
        <AutomationContext.Provider value={{
            isAutomaning,
            isPaused,
            currentStep,
            startAutomation,
            togglePause,
            setStep,
            logs,
            addLog,
            cursorPos,
            setCursorPos,
            isTyping,
            setIsTyping,
            progress
        }}>
            {children}
        </AutomationContext.Provider>
    );
};

export const useAutomation = () => {
    const context = useContext(AutomationContext);
    if (!context) throw new Error('useAutomation must be used within AutomationProvider');
    return context;
};
