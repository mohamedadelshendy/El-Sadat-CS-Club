import { useRef } from 'react';
import { motion } from 'framer-motion';

export default function CinematicVideo() {
    const containerRef = useRef<HTMLDivElement>(null);

    return (
        <section ref={containerRef} className="relative w-full py-24 md:py-32 overflow-hidden bg-transparent">
            <div className="container mx-auto px-4 md:px-6 relative z-10">

                {/* Header Text */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    viewport={{ once: true, margin: "-100px" }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-transparent bg-clip-text bg-[linear-gradient(to_right,#4285F4,#DB4437,#F4B400,#0F9D58)] animate-gradient-flow tracking-tighter mb-6 drop-shadow-2xl">
                        The Power of Computer Science
                    </h2>
                    <p className="text-zinc-400 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
                        Precision, logic, and creativity combined.
                    </p>
                </motion.div>

                {/* Video Card Container */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    viewport={{ once: true, margin: "-100px" }}
                    className="relative w-full max-w-6xl mx-auto group"
                >
                    {/* Glass/Glow Card Effect */}
                    <div className="relative aspect-video w-full rounded-2xl overflow-hidden shadow-[0_0_50px_-12px_rgba(255,255,255,0.1)] border border-white/10 bg-zinc-900/50 backdrop-blur-sm">

                        {/* Iframe */}
                        <iframe
                            src="https://player.vimeo.com/video/1164518939?badge=0&autopause=0&player_id=0&app_id=58479&autoplay=0&muted=0"
                            className="absolute inset-0 w-full h-full object-cover pointer-events-auto"
                            frameBorder="0"
                            allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media; web-share"
                            referrerPolicy="strict-origin-when-cross-origin"
                            title="The Power of Computer Science"
                        />
                    </div>

                    {/* Decorative Bottom Reflection/Glow */}
                    <div className="absolute -inset-1 bg-gradient-to-r from-transparent via-white/5 to-transparent blur-xl -z-10 opacity-50" />
                </motion.div>

            </div>
        </section>
    );
}
