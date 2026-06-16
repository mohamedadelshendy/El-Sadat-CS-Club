import { motion, useScroll, useTransform } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useEffect, useRef } from 'react';

// Declare custom element for TypeScript
declare global {
    namespace JSX {
        interface IntrinsicElements {
            'spline-viewer': React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement> & { url?: string }, HTMLElement>;
        }
    }
}



export default function Hero() {
    const navigate = useNavigate();
    const containerRef = useRef<HTMLElement>(null);

    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end start"]
    });

    // Parallax Effects
    const textY = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
    const textOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

    const modelScale = useTransform(scrollYProgress, [0, 1], [1, 0.9]);
    const modelOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

    useEffect(() => {
        // Optimized: Defer Spline loading to prioritize initial render (Lite Mode)
        const timer = setTimeout(() => {
            const scriptId = 'spline-viewer-script';
            if (!document.getElementById(scriptId)) {
                const script = document.createElement('script');
                script.id = scriptId;
                script.type = 'module';
                script.src = 'https://unpkg.com/@splinetool/viewer@1.12.28/build/spline-viewer.js';
                document.body.appendChild(script);
            }
        }, 2000);

        return () => clearTimeout(timer);
    }, []);

    return (
        <section ref={containerRef} className="relative h-screen w-full overflow-hidden bg-background text-foreground flex flex-col xl:flex-row">

            {/* Left Side: Typography */}
            <motion.div
                style={{ y: textY, opacity: textOpacity }}
                className="w-full xl:w-[40%] 2xl:w-[25%] h-full flex flex-col justify-center items-center xl:items-start px-4 xl:px-8 z-20 pointer-events-none"
            >
                <div className="flex flex-col gap-0 xl:gap-[-1vw] items-center xl:items-start">
                    {["SADAT", "COMPUTER"].map((word, i) => (
                        <motion.h1
                            key={word}
                            initial={{ opacity: 0, x: -50 }}
                            animate={{ opacity: 1, x: 0 }}
                            whileHover={{
                                color: "#ffffff",
                                WebkitTextStroke: "1.5px #000000",
                                transition: { duration: 0.1 }
                            } as any}
                            transition={{
                                opacity: { duration: 1, delay: i * 0.2, ease: "easeOut" },
                                x: { duration: 1, delay: i * 0.2, ease: "easeOut" },
                                default: { duration: 0.2, ease: "easeInOut" }
                            }}
                            className="text-[11vw] xl:text-[7.5vw] font-black tracking-tighter uppercase leading-[0.85] text-foreground mix-blend-difference xl:mix-blend-normal pointer-events-auto cursor-default"
                        >
                            {word}
                        </motion.h1>
                    ))}

                    {/* SCIENCE CLUB Line */}
                    <div className="flex items-baseline gap-2 xl:gap-4">
                        <motion.h1
                            initial={{ opacity: 0, x: -50 }}
                            animate={{ opacity: 1, x: 0 }}
                            whileHover={{
                                color: "#ffffff",
                                WebkitTextStroke: "1.5px #000000",
                                transition: { duration: 0.1 }
                            } as any}
                            transition={{
                                opacity: { duration: 1, delay: 0.4, ease: "easeOut" }, // Index 2 delay
                                x: { duration: 1, delay: 0.4, ease: "easeOut" },
                                default: { duration: 0.2, ease: "easeInOut" }
                            }}
                            className="text-[11vw] xl:text-[7.5vw] font-black tracking-tighter uppercase leading-[0.85] text-foreground mix-blend-difference xl:mix-blend-normal pointer-events-auto cursor-default"
                        >
                            SCIENCE
                        </motion.h1>
                        <div className="relative mb-2 xl:mb-4 ml-4 self-end flex items-center">
                            <motion.div
                                initial={{ opacity: 0, width: 0 }}
                                animate={{ opacity: 1, width: "auto" }}
                                transition={{ delay: 0.8, duration: 0.5 }}
                                className="relative flex items-center bg-zinc-900/80 backdrop-blur-sm border border-zinc-700/50 rounded-lg px-4 py-2"
                            >
                                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse mr-3 shadow-[0_0_10px_rgba(16,185,129,0.5)]"></span>
                                <motion.span
                                    className="font-mono text-[2.5vw] xl:text-[1.5vw] font-bold tracking-widest text-zinc-100 uppercase"
                                >
                                    CLUB
                                </motion.span>
                                <motion.span
                                    animate={{ opacity: [0, 1, 0] }}
                                    transition={{ duration: 0.8, repeat: Infinity }}
                                    className="w-2 h-[1.2em] bg-zinc-100 ml-1"
                                />

                                {/* Decorative Tech Lines */}
                                <div className="absolute -top-1 -right-1 w-3 h-3 border-t-2 border-r-2 border-emerald-500/50 rounded-tr-sm"></div>
                                <div className="absolute -bottom-1 -left-1 w-3 h-3 border-b-2 border-l-2 border-emerald-500/50 rounded-bl-sm"></div>
                            </motion.div>
                        </div>
                    </div>
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1, duration: 0.8 }}
                    // Mobile button margin reduced to mt-12
                    className="mt-8 xl:mt-32 pointer-events-auto"
                >
                    <motion.button
                        initial="initial"
                        whileHover="hover"
                        whileTap={{ scale: 0.95 }}
                        onClick={() => navigate("/coming-soon")}
                        className="group relative flex items-center gap-3 text-xs xl:text-sm font-bold uppercase tracking-[0.2em] px-8 py-4 bg-black text-white rounded-full overflow-hidden transition-all hover:bg-zinc-900 border border-transparent hover:border-white/20 hover:shadow-[0_0_30px_-5px_rgba(255,255,255,0.3)]"
                    >
                        <span className="relative z-10">Explore the Courses</span>
                        <div className="relative z-10 w-4 h-4 overflow-hidden flex items-center justify-center">
                            <motion.span
                                variants={{
                                    initial: { x: 0 },
                                    hover: { x: 20 }
                                }}
                                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                                className="absolute"
                            >
                                →
                            </motion.span>
                            <motion.span
                                variants={{
                                    initial: { x: -20 },
                                    hover: { x: 0 }
                                }}
                                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                                className="absolute"
                            >
                                →
                            </motion.span>
                        </div>
                    </motion.button>
                </motion.div>
            </motion.div>

            {/* Right Side: 3D Model */}
            <motion.div
                style={{ scale: modelScale, opacity: modelOpacity }}
                className="hidden xl:block absolute xl:relative inset-0 xl:inset-auto w-full xl:w-[60%] 2xl:w-[75%] h-full z-10 xl:z-auto"
            >
                {/* 
                   WRAPPER for Translation:
                   We apply the translation here so that BOTH the viewer and the cover move together.
                   Translation is percentage based, so if applied to different width elements, they drift.
                   By wrapping them, they share the parent's coordinate space.
                */}
                <div className="w-full h-full relative xl:translate-x-[15%] xl:-translate-y-[10%]">
                    {/* @ts-ignore */}
                    <spline-viewer
                        url="https://prod.spline.design/4nXfS2JoIzEcOmRt/scene.splinecode"
                        class="w-full h-full"
                    />

                    {/* Watermark Cover - Positioned relative to the WRAPPER */}
                    <div className="absolute bottom-0 right-0 w-80 h-24 bg-background z-20 pointer-events-none" />
                </div>
            </motion.div>

            {/* Mobile Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent xl:hidden z-10 pointer-events-none" />

        </section>
    )
}
