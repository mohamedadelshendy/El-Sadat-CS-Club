import { motion, useTransform, useScroll, useInView, useMotionTemplate, useMotionValue } from 'framer-motion';
import { Terminal, Layout, Database, Sparkles, Smartphone, Cloud } from 'lucide-react';
import { AnimatedWord } from '../ui/AnimatedText';
import { useRef, useEffect } from 'react';

const learningAreas = [
    {
        title: "Programming Fundamentals",
        description: "Master the core building blocks of computer science. Learn precise logic, efficient data structures, and complex algorithms that form the bedrock of all software.",
        icon: Terminal,
        color: "#ef4444",
    },
    {
        title: "Frontend Engineering",
        description: "Architect immersive user experiences. Deep dive into the modern ecosystem of React, Tailwind CSS, and state management to build pixel-perfect interfaces.",
        icon: Layout,
        color: "#3b82f6",
    },
    {
        title: "Backend & Systems",
        description: "Engineering the backbone of applications. Design scalable APIs, manage high-performance databases, and ensure secure server-side logic for enterprise systems.",
        icon: Database,
        color: "#10b981",
    },
    {
        title: "Advanced Motion",
        description: "Bring interfaces to life. Master WebGL, shaders, and physics-based animations to create award-winning, interactive digital experiences that captivate users.",
        icon: Sparkles,
        color: "#8b5cf6",
    },
    {
        title: "Mobile Development",
        description: "Build once, deploy everywhere. Create high-performance native iOS and Android applications using the power of React Native and Expo.",
        icon: Smartphone,
        color: "#f472b6",
    },
    {
        title: "DevOps & Cloud",
        description: "Automate and scale. Master CI/CD pipelines, Docker containerization, and AWS infrastructure to deploy applications with confidence and reliability.",
        icon: Cloud,
        color: "#0ea5e9",
    }
];

const bezierEase = [0.25, 0.1, 0.25, 1] as const; // Smooth cubic-bezier

function StructuredCard({ area, index }: { area: typeof learningAreas[0], index: number }) {
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);

    function handleMouseMove({ currentTarget, clientX, clientY }: React.MouseEvent) {
        const { left, top } = currentTarget.getBoundingClientRect();
        mouseX.set(clientX - left);
        mouseY.set(clientY - top);
    }

    return (
        <motion.div
            className="group relative w-full h-[400px] bg-zinc-900/40 border border-white/10 overflow-hidden"
            onMouseMove={handleMouseMove}
            style={{ "--glow-color": area.color } as any}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, margin: "-10%" }}
        >
            {/* 1. Border Outline Drawing In */}
            <motion.div
                className="absolute top-0 left-0 right-0 h-[1px] bg-white/20 origin-left z-20"
                variants={{
                    initial: { scaleX: 0 },
                    animate: { scaleX: 1, transition: { duration: 0.8, ease: bezierEase, delay: 0.2 } }
                }}
            />
            <motion.div
                className="absolute bottom-0 left-0 right-0 h-[1px] bg-white/20 origin-left z-20"
                variants={{
                    initial: { scaleX: 0 },
                    animate: { scaleX: 1, transition: { duration: 0.8, ease: bezierEase, delay: 0.2 } }
                }}
            />
            <motion.div
                className="absolute top-0 bottom-0 left-0 w-[1px] bg-white/20 origin-top z-20"
                variants={{
                    initial: { scaleY: 0 },
                    animate: { scaleY: 1, transition: { duration: 0.8, ease: bezierEase, delay: 0.2 } }
                }}
            />
            <motion.div
                className="absolute top-0 bottom-0 right-0 w-[1px] bg-white/20 origin-top z-20"
                variants={{
                    initial: { scaleY: 0 },
                    animate: { scaleY: 1, transition: { duration: 0.8, ease: bezierEase, delay: 0.2 } }
                }}
            />

            {/* 2. Background Fade In */}
            <motion.div
                className="absolute inset-0 bg-zinc-900/40"
                variants={{
                    initial: { opacity: 0 },
                    animate: { opacity: 1, transition: { duration: 0.6, ease: "linear", delay: 0.5 } }
                }}
            />

            {/* Hover Glow */}
            <motion.div
                className="pointer-events-none absolute -inset-px opacity-0 transition duration-500 group-hover:opacity-100 z-10"
                style={{
                    background: useMotionTemplate`
                        radial-gradient(
                            600px circle at ${mouseX}px ${mouseY}px,
                            var(--glow-color),
                            transparent 80%
                        )
                    `,
                    opacity: 0.1
                }}
            />

            {/* 3. Content Assembly */}
            <div className="relative p-8 h-full flex flex-col justify-between z-30">
                <div className="flex items-start justify-between mb-8">
                    <motion.div
                        className="w-14 h-14 flex items-center justify-center border border-white/10 bg-white/5"
                        variants={{
                            initial: { y: 10, opacity: 0 },
                            animate: { y: 0, opacity: 1, transition: { duration: 0.8, ease: bezierEase, delay: 0.6 } }
                        }}
                    >
                        <motion.div
                            whileHover={{ rotate: 360 }}
                            transition={{ duration: 0.6, ease: "backInOut" }}
                        >
                            <area.icon className="w-7 h-7 text-zinc-400 group-hover:text-[var(--glow-color)] transition-colors duration-300" />
                        </motion.div>
                    </motion.div>
                </div>

                <div>
                    <motion.h3
                        className="text-2xl font-bold text-white mb-3 tracking-tight uppercase"
                        variants={{
                            initial: { y: 10, opacity: 0 },
                            animate: { y: 0, opacity: 1, transition: { duration: 0.8, ease: bezierEase, delay: 0.7 } }
                        }}
                    >
                        {area.title}
                    </motion.h3>
                    <motion.p
                        className="text-zinc-500 group-hover:text-zinc-400 transition-colors duration-300 leading-relaxed text-sm"
                        variants={{
                            initial: { y: 10, opacity: 0 },
                            animate: { y: 0, opacity: 1, transition: { duration: 0.8, ease: bezierEase, delay: 0.8 } }
                        }}
                    >
                        {area.description}
                    </motion.p>
                </div>
            </div>

            {/* Decorative Number */}
            <motion.div
                className="absolute top-4 right-4 text-zinc-800 font-black text-6xl select-none pointer-events-none"
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.4, transition: { duration: 1, delay: 0.9 } }}
            >
                0{index + 1}
            </motion.div>
        </motion.div>
    );
}

// Separate columns for masonry/parallax layout
const column1 = [learningAreas[0], learningAreas[3]];
const column2 = [learningAreas[1], learningAreas[4]];
const column3 = [learningAreas[2], learningAreas[5]];

export default function Learning() {
    const container = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: container,
        offset: ["start end", "end start"]
    });

    // Parallax Transforms
    // Column 2 moves slightly faster/differently to create depth
    const yMiddle = useTransform(scrollYProgress, [0, 1], [0, -100]);
    const yOuter = useTransform(scrollYProgress, [0, 1], [0, 0]); // Standard scroll

    // Navbar Trigger Logic
    const isInView = useInView(container, { margin: "0px 0px -50% 0px" });

    useEffect(() => {
        const event = new CustomEvent('navbar-mode-change', {
            detail: { mode: isInView ? 'learning' : 'default' }
        });
        window.dispatchEvent(event);
    }, [isInView]);

    return (
        <section ref={container} className="relative bg-black min-h-screen py-32 px-6 overflow-hidden">
            {/* Background Effects */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(255,255,255,0.03)_0%,transparent_50%)] pointer-events-none" />

            <div className="max-w-7xl mx-auto relative z-10">
                {/* Join Now Sticker */}
                <motion.div
                    className="absolute -top-40 left-1/2 -translate-x-1/2 md:left-auto md:translate-x-0 md:-top-32 md:right-8 z-50 cursor-pointer origin-top"
                    initial={{ rotate: 45, y: -200, opacity: 0 }}
                    animate={{
                        rotate: [2, -2, 2],
                        y: 0,
                        opacity: 1,
                    }}
                    transition={{
                        rotate: {
                            duration: 4,
                            repeat: Infinity,
                            ease: "easeInOut",
                        },
                        y: {
                            type: "spring",
                            damping: 15,
                            stiffness: 70,
                            mass: 2,
                            delay: 0.2
                        },
                        opacity: { duration: 0.5 }
                    }}
                    whileHover={{ scale: 1.05, filter: "brightness(1.5)" }}
                    onClick={() => window.open("https://forms.gle/LwbE6q2XZXr5sAXD7", "_blank")}
                >
                    <div className="flex flex-col items-center group relative">
                        {/* Light Cone Background (Rotates WITH the lamp) */}
                        <div className="absolute top-[88%] left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-gradient-to-b from-yellow-100/20 via-yellow-400/5 to-transparent blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none z-[-1] transform origin-top"
                            style={{ clipPath: "polygon(44.5% 0, 55.5% 0, 100% 100%, 0% 100%)" }}
                        />

                        {/* "Fantastic" Holographic Text (Rotates WITH lamp, but NOT blurred) */}
                        <div className="absolute top-[15%] left-1/2 -translate-x-1/2 w-[600px] h-[600px] flex flex-col justify-end items-center pb-20 opacity-0 group-hover:opacity-100 transition-all duration-700 delay-100 pointer-events-none z-[-1] transform origin-top"
                            style={{ clipPath: "polygon(44% 0, 56% 0, 100% 100%, 0% 100%)" }}
                        >
                            <div className="relative transform scale-y-125 translate-y-10 group-hover:translate-y-0 transition-transform duration-700">
                                <span className="block text-5xl md:text-7xl font-black text-transparent bg-clip-text bg-gradient-to-b from-white to-yellow-200 drop-shadow-[0_0_20px_rgba(255,215,0,0.8)] filter blur-[0.5px] animate-pulse-slow">
                                    JOIN
                                </span>
                                <span className="block text-3xl md:text-5xl font-bold text-yellow-100/90 mt-[-5px] tracking-[0.6em] uppercase drop-shadow-[0_0_10px_rgba(255,255,255,0.5)]">
                                    US
                                </span>
                                {/* Holographic scanlines */}
                                <div className="absolute inset-0 bg-[linear-gradient(transparent_50%,rgba(255,255,255,0.2)_50%)] bg-[length:100%_4px] pointer-events-none mix-blend-overlay opacity-50" />
                            </div>
                        </div>

                        {/* Cord Segment */}
                        <div className="w-[2px] h-32 bg-zinc-800 shadow-sm relative z-10" />

                        {/* Animated Detailed Lamp */}
                        <div className="relative z-20 -mt-[1px]">
                            <svg width="100" height="120" viewBox="0 0 100 120" className="drop-shadow-2xl overflow-visible">
                                <defs>
                                    <radialGradient id="bulb-glow" cx="50%" cy="50%" r="50%">
                                        <stop offset="0%" stopColor="#fff" stopOpacity="1" />
                                        <stop offset="50%" stopColor="#ffeb3b" stopOpacity="0.8" />
                                        <stop offset="100%" stopColor="#ff9800" stopOpacity="0" />
                                    </radialGradient>
                                </defs>

                                {/* Socket Cap */}
                                <rect x="35" y="0" width="30" height="15" rx="4" fill="#27272a" stroke="#18181b" strokeWidth="1" />
                                <rect x="38" y="15" width="24" height="5" fill="#3f3f46" />

                                {/* Bulb Glass */}
                                <path
                                    d="M35 80 C 35 110, 65 110, 65 80 L 65 30 L 35 30 Z"
                                    fill="url(#bulb-glow)"
                                    className="opacity-40 group-hover:opacity-100 transition-opacity duration-300"
                                />

                                {/* Filament (visible when off) */}
                                <path
                                    d="M42 40 L 42 70 M 58 40 L 58 70 M 42 70 Q 50 80 58 70"
                                    stroke="#f59e0b"
                                    strokeWidth="1"
                                    fill="none"
                                    className="opacity-60 group-hover:opacity-100 group-hover:stroke-yellow-200 transition-all duration-300"
                                />

                                {/* Shade (Cage Style) */}
                                <path
                                    d="M30 20 L 70 20 L 85 90 L 15 90 Z"
                                    fill="none"
                                    stroke="#27272a"
                                    strokeWidth="3"
                                    className="drop-shadow-md"
                                />
                                {/* Horizontal Bars on Cage */}
                                <line x1="28" y1="35" x2="72" y2="35" stroke="#27272a" strokeWidth="2" />
                                <line x1="24" y1="55" x2="76" y2="55" stroke="#27272a" strokeWidth="2" />
                                <line x1="20" y1="75" x2="80" y2="75" stroke="#27272a" strokeWidth="2" />
                            </svg>
                        </div>

                    </div>
                </motion.div>

                {/* Header */}
                <div className="mb-24 text-center">

                    <div className="flex flex-wrap justify-center items-end gap-x-4 md:gap-x-6 text-5xl md:text-7xl font-grotesk font-bold uppercase tracking-tighter text-white relative z-10 mb-6">
                        <AnimatedWord
                            text="What can you"
                            el="span"
                            animationType="smooth"
                            className="text-white"
                        />
                        <span className="flex items-baseline lowercase tracking-normal font-sans font-black">
                            <motion.span
                                initial={{ y: 20, opacity: 0 }}
                                whileInView={{ y: 0, opacity: 1, transition: { delay: 0.1 } }}
                                whileHover={{ scale: 1.3, rotate: -10, y: -10 }}
                                transition={{ type: "spring", stiffness: 400, damping: 10 }}
                                className="text-[#0F9D58] inline-block cursor-default drop-shadow-lg" // Green
                            >l</motion.span>
                            <motion.span
                                initial={{ y: 20, opacity: 0 }}
                                whileInView={{ y: 0, opacity: 1, transition: { delay: 0.2 } }}
                                whileHover={{ scale: 1.3, rotate: 10, y: -10 }}
                                transition={{ type: "spring", stiffness: 400, damping: 10 }}
                                className="text-[#F4B400] inline-block cursor-default drop-shadow-lg" // Yellow/Orange
                            >e</motion.span>
                            <motion.span
                                initial={{ y: 20, opacity: 0 }}
                                whileInView={{ y: 0, opacity: 1, transition: { delay: 0.3 } }}
                                whileHover={{ scale: 1.3, rotate: -10, y: -10 }}
                                transition={{ type: "spring", stiffness: 400, damping: 10 }}
                                className="text-[#4285F4] inline-block cursor-default drop-shadow-lg" // Blue
                            >a</motion.span>
                            <motion.span
                                initial={{ y: 20, opacity: 0 }}
                                whileInView={{ y: 0, opacity: 1, transition: { delay: 0.4 } }}
                                whileHover={{ scale: 1.3, rotate: 10, y: -10 }}
                                transition={{ type: "spring", stiffness: 400, damping: 10 }}
                                className="text-[#db4aec] inline-block cursor-default drop-shadow-lg" // Purple/Pink
                            >r</motion.span>
                            <motion.span
                                initial={{ y: 20, opacity: 0 }}
                                whileInView={{ y: 0, opacity: 1, transition: { delay: 0.5 } }}
                                whileHover={{ scale: 1.3, rotate: -10, y: -10 }}
                                transition={{ type: "spring", stiffness: 400, damping: 10 }}
                                className="text-[#EA4335] inline-block cursor-default drop-shadow-lg" // Red
                            >n</motion.span>
                        </span>
                    </div>

                    <div className="flex justify-center">
                        <p className="text-xl text-zinc-400 font-light italic max-w-2xl leading-relaxed">
                            We focus on practical, hands-on experience over formal lectures. Gain the technical skills and collaborative mindset needed for the <span className="text-white font-medium not-italic">industry</span>.
                        </p>
                    </div>
                </div>

                {/* Vertical Parallax Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

                    {/* Column 1 */}
                    <motion.div style={{ y: yOuter }} className="flex flex-col gap-8">
                        {column1.map((area, i) => (
                            <StructuredCard key={i} area={area} index={i} />
                        ))}
                    </motion.div>

                    {/* Column 2 (Parallaxed) */}
                    <motion.div style={{ y: yMiddle }} className="flex flex-col gap-8 lg:mt-24">
                        {column2.map((area, i) => (
                            // Index offset for delay calculation
                            <StructuredCard key={i} area={area} index={i + 2} />
                        ))}
                    </motion.div>

                    {/* Column 3 */}
                    <motion.div style={{ y: yOuter }} className="flex flex-col gap-8 lg:mt-0 md:mt-24">
                        {column3.map((area, i) => (
                            // Index offset for delay calculation
                            <StructuredCard key={i} area={area} index={i + 4} />
                        ))}
                    </motion.div>

                </div>
            </div>
        </section>
    )
}
