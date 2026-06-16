import type { Variants, Transition } from 'framer-motion';
import { motion } from 'framer-motion';
import React from 'react';

interface AnimatedTextProps {
    text: string;
    delay?: number;
    className?: string;
    once?: boolean;
    el?: React.ElementType;
    animationType?: "spring" | "smooth";
}

export const AnimatedWord = ({
    text,
    delay = 0,
    className = "",
    once = true,
    el: Tag = "div",
    animationType = "spring"
}: AnimatedTextProps) => {
    const letters = Array.from(text);

    const container: Variants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.03, delayChildren: delay },
        },
    };

    const springTransition: Transition = {
        type: "spring",
        damping: 20,
        stiffness: 100,
    };

    const smoothTransition: Transition = {
        type: "tween",
        ease: [0.25, 0.1, 0.25, 1], // Cubic bezier for smooth ease
        duration: 0.8,
    };

    const child: Variants = {
        visible: {
            opacity: 1,
            y: 0,
            transition: animationType === "smooth" ? smoothTransition : springTransition,
        },
        hidden: {
            opacity: 0,
            y: "100%",
        },
    };

    return (
        <Tag className={`${className} overflow-hidden`}>
            {/* @ts-ignore - Framer motion generic Tag typing is complex */}
            <motion.span
                variants={container}
                initial="hidden"
                whileInView="visible"
                viewport={{ once }}
                className="inline-flex flex-wrap"
            >
                {letters.map((letter, index) => (
                    <motion.span
                        variants={child}
                        key={index}
                        className="inline-block"
                    >
                        {letter === " " ? "\u00A0" : letter}
                    </motion.span>
                ))}
            </motion.span>
        </Tag>
    );
};
