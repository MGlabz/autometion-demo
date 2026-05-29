'use client';

import React, { useEffect } from 'react';
import { Navbar } from '@/components/Navbar';
import { HeroSection } from '@/components/HeroSection';
import { ProductCard } from '@/components/ProductCard';
import { FloatingAIPanel } from '@/components/FloatingAIPanel';
import { AutomationCursor } from '@/components/AutomationCursor';
import { useAutomation } from '@/lib/automation-context';
import { delay, getElementCenter, scrollToElement } from '@/lib/utils';
import { useRouter } from 'next/navigation';

const products = [
  { id: '1', title: 'Neural Processor Pro', price: '$899', image: '/images/p1.png' },
  { id: '2', title: 'Quantum Link Router', price: '$449', image: '/images/p2.png', isTarget: true },
  { id: '3', title: 'Holo-Lens V4', price: '$1,299', image: '/images/p3.png' },
];

export default function Home() {
  const { currentStep, isAutomaning, isPaused, setStep, setCursorPos, addLog } = useAutomation();
  const router = useRouter();

  useEffect(() => {
    if (!isAutomaning || isPaused) return;

    const runWorkFlow = async () => {
      if (currentStep === 'scanning') {
        await delay(600);
        addLog('Scanning page structure...');
        setCursorPos({ x: window.innerWidth * 0.4, y: window.innerHeight * 0.4 });
        await delay(900);
        setCursorPos({ x: window.innerWidth * 0.65, y: window.innerHeight * 0.55 });
        await delay(800);
        addLog('Analyzing product specifications...');
        setStep('selecting');
      }

      if (currentStep === 'selecting') {
        // Scroll product-2 into view, then re-read its position
        await scrollToElement('product-2');
        setCursorPos(getElementCenter('product-2'));
        addLog('Target identified: Quantum Link Router');
        await delay(1400);
        addLog('Selecting best value option...');
        setStep('adding');
      }

      if (currentStep === 'adding') {
        await scrollToElement('add-to-cart-2');
        setCursorPos(getElementCenter('add-to-cart-2'));
        await delay(700);
        addLog('Adding to cart...');
        await delay(900);
        setStep('navigating_cart');
      }

      if (currentStep === 'navigating_cart') {
        addLog('Routing to cart...');
        await delay(800);
        router.push('/cart');
      }
    };

    runWorkFlow();
  }, [isAutomaning, isPaused, currentStep]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <main className="min-h-screen pb-20">
      <Navbar />
      <HeroSection />

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8">
        {products.map((p) => (
          <ProductCard key={p.id} {...p} />
        ))}
      </div>

      <FloatingAIPanel />
      <AutomationCursor />

      {/* Grid Pattern Background */}
      <div className="fixed inset-0 pointer-events-none opacity-20 -z-20 h-full w-full bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
    </main>
  );
}
