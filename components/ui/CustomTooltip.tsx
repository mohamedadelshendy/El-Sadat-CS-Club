import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function CustomTooltip() {
    const [tooltipText, setTooltipText] = useState<string | null>(null);
    const [position, setPosition] = useState({ x: 0, y: 0 });

    useEffect(() => {
        const handleMouseMove = (e: MouseEvent) => {
            setPosition({ x: e.clientX, y: e.clientY });

            // Check if hovering over an element with data-tooltip
            const target = (e.target as HTMLElement).closest('[data-tooltip]');
            if (target) {
                setTooltipText(target.getAttribute('data-tooltip'));
            } else {
                setTooltipText(null);
            }
        };

        window.addEventListener('mousemove', handleMouseMove);
        return () => window.removeEventListener('mousemove', handleMouseMove);
    }, []);

    return (
        <AnimatePresence>
            {tooltipText && (
                <motion.div
                    initial={{ opacity: 0, scale: 0.9, y: 10 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.9, y: 5 }}
                    transition={{ type: "spring", stiffness: 400, damping: 20 }}
                    style={{
                        left: position.x,
                        top: position.y,
                        position: 'fixed',
                        zIndex: 9999,
                        pointerEvents: 'none'
                    }}
                    className="ml-4 mt-4 px-3 py-1.5 bg-zinc-900/90 border border-white/20 backdrop-blur-md rounded text-xs font-medium text-white shadow-xl whitespace-nowrap"
                >
                    {tooltipText}
                </motion.div>
            )}
        </AnimatePresence>
    );
}
