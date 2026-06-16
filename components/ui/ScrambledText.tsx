
import { useEffect, useRef, useState } from 'react';

interface ScrambledTextProps {
    children: string;
    className?: string;
    scrambleSpeed?: number;
    triggerRadius?: number;
    scrambleChars?: string;
}

export const ScrambledText = ({
    children,
    className = "",
    scrambleSpeed = 50,
    triggerRadius = 100,
    scrambleChars = ".:"
}: ScrambledTextProps) => {
    const containerRef = useRef<HTMLDivElement>(null);
    const [displayText, setDisplayText] = useState<string[]>(children.split(''));
    const originalText = useRef(children.split(''));

    // Track animation state for each character
    const scramblingRef = useRef<{ [key: number]: boolean }>({});
    const intervalRefs = useRef<{ [key: number]: any }>({});

    useEffect(() => {
        const container = containerRef.current;
        if (!container) return;

        const handleMouseMove = (e: MouseEvent) => {
            const x = e.clientX;
            const y = e.clientY;

            // Check each character span
            const charElements = container.querySelectorAll('span');

            charElements.forEach((charEl, index) => {
                const charRect = charEl.getBoundingClientRect();
                const charX = charRect.left + charRect.width / 2;
                const charY = charRect.top + charRect.height / 2;

                const dist = Math.hypot(x - charX, y - charY);

                if (dist < triggerRadius) {
                    if (!scramblingRef.current[index]) {
                        startScramble(index);
                    }
                    // Scale effect (Zoom in when near)
                    const scale = 1 + (triggerRadius - dist) / triggerRadius * 0.5; // Max scale 1.5
                    charEl.style.transform = `scale(${scale})`;
                    charEl.style.color = '#10b981'; // Emerald-500 highlight
                } else {
                    // If cursor moves away, ensure it returns to original (debounce/graceful return)
                    if (scramblingRef.current[index]) {
                        stopScramble(index);
                    }
                    charEl.style.transform = 'scale(1)';
                    charEl.style.color = ''; // Reset color
                }
            });
        };

        // Reset on leave
        const handleMouseLeave = () => {
            const charElements = container.querySelectorAll('span');
            charElements.forEach((charEl, index) => {
                if (scramblingRef.current[index]) stopScramble(index);
                charEl.style.transform = 'scale(1)';
                charEl.style.color = '';
            });
        }

        const startScramble = (index: number) => {
            scramblingRef.current[index] = true;

            // Clear existing interval
            if (intervalRefs.current[index]) clearInterval(intervalRefs.current[index]);

            intervalRefs.current[index] = setInterval(() => {
                setDisplayText(prev => {
                    const next = [...prev];
                    next[index] = scrambleChars[Math.floor(Math.random() * scrambleChars.length)];
                    return next;
                });
            }, scrambleSpeed);
        };

        const stopScramble = (index: number) => {
            scramblingRef.current[index] = false;
            clearInterval(intervalRefs.current[index]);

            // Restore logical character
            setDisplayText(prev => {
                const next = [...prev];
                next[index] = originalText.current[index];
                return next;
            });
        };

        window.addEventListener('mousemove', handleMouseMove);
        window.addEventListener('mouseleave', handleMouseLeave);

        return () => {
            window.removeEventListener('mousemove', handleMouseMove);
            window.removeEventListener('mouseleave', handleMouseLeave);
            Object.values(intervalRefs.current).forEach(clearInterval);
        };
    }, [children, triggerRadius, scrambleSpeed, scrambleChars]);

    return (
        <div ref={containerRef} className={`${className} inline-block`}>
            {displayText.map((char, i) => (
                <span
                    key={i}
                    className="inline-block transition-all duration-200 origin-center will-change-transform"
                >
                    {char === ' ' ? '\u00A0' : char}
                </span>
            ))}
        </div>
    );
};

// Optimized version for long text blocks (chunks updates)
export const ScrambledParagraph = ({ text, className = "" }: { text: string, className?: string }) => {
    // ... Implementation logic similar to above but optimized for performance if needed
    // For now, let's stick to the granular character one as "About Us" text isn't massive.
    return <ScrambledText className={className}>{text}</ScrambledText>;
}
