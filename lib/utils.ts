import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

export const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const getElementCenter = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return { x: -999, y: -999 }; // off-screen default
    const rect = el.getBoundingClientRect();
    // cursor is fixed-position → use viewport coordinates (no scroll offset)
    return {
        x: rect.left + rect.width / 2,
        y: rect.top + rect.height / 2,
    };
};

export const getJitter = (pos: { x: number; y: number }, intensity = 2) => {
    return {
        x: pos.x + (Math.random() - 0.5) * intensity,
        y: pos.y + (Math.random() - 0.5) * intensity
    };
};

export const smoothScrollTo = async (y: number, duration = 1200) => {
    const start = window.scrollY;
    const distance = y - start;
    const startTime = performance.now();

    return new Promise<void>((resolve) => {
        function step(currentTime: number) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);

            // quintic ease out for a more "organic" feel
            const ease = 1 - Math.pow(1 - progress, 5);

            window.scrollTo(0, start + distance * ease);

            if (progress < 1) {
                requestAnimationFrame(step);
            } else {
                resolve();
            }
        }
        requestAnimationFrame(step);
    });
};

export const scrollToElement = async (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;

    // Center the element vertically with a bit of top offset so it feels natural
    const rect = el.getBoundingClientRect();
    const targetY = rect.top + window.scrollY - (window.innerHeight / 2) + (rect.height / 2) - 60;

    await smoothScrollTo(targetY, 900);
    // small settle pause so the "eye" catches up
    await delay(200);
};
