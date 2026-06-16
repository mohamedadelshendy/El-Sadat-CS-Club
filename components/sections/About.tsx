import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { AnimatedWord } from '../ui/AnimatedText';
import { ScrambledText } from '../ui/ScrambledText';

export default function About() {
    const containerRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "end start"]
    });

    const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

    return (
        <section ref={containerRef} className="min-h-screen py-24 px-6 bg-background relative overflow-hidden">
            <div className="container mx-auto grid grid-cols-1 xl:grid-cols-12 gap-12">
                {/* Left Column - Sticky Title */}
                <div className="xl:col-span-3">
                    <div className="sticky top-32">
                        <h2 className="text-sm font-bold uppercase tracking-widest mb-4">01 / About Us</h2>
                        <motion.div style={{ height: lineHeight }} className="w-[1px] bg-foreground origin-top" />
                    </div>
                </div>

                {/* Right Column - Content */}
                <div className="xl:col-span-9 flex flex-col gap-16">
                    <motion.div
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.8 }}
                    >
                        <h3 className="text-4xl xl:text-6xl font-medium leading-tight indent-24">
                            We are a collective of developers, designers, and innovators at Sadat STEM School and from many other schools.
                            <br /> <span className="text-muted-foreground">Building the future, one line of code at a time.</span>
                        </h3>
                    </motion.div>

                    <div className="grid grid-cols-1 xl:grid-cols-2 gap-12 pt-12 border-t border-border">
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.2, duration: 0.8 }}
                        >
                            <AnimatedWord text="Our Mission" el="h4" className="text-xl font-bold mb-4 uppercase" />
                            <p className="text-lg text-muted-foreground leading-relaxed">
                                <ScrambledText className="inline font-mono" triggerRadius={100} scrambleChars=".:">
                                    To foster a community of excellence in computer science, bridging the gap between academic theory and industry reality through rigorous practice and collaboration.
                                </ScrambledText>
                            </p>
                        </motion.div>
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.4, duration: 0.8 }}
                        >
                            <AnimatedWord text="Our Vision" el="h4" className="text-xl font-bold mb-4 uppercase" />
                            <p className="text-lg text-muted-foreground leading-relaxed">
                                <ScrambledText className="inline font-mono" triggerRadius={100} scrambleChars=".:">
                                    A world where technology serves humanity with precision and elegance. We believe in code that is clean, efficient, and impactful.
                                </ScrambledText>
                            </p>
                        </motion.div>
                    </div>
                </div>
            </div>

            {/* Bottom Gradient Shadow Transition (Centered Radial) */}
            <div className="absolute bottom-0 left-0 w-full h-40 bg-[radial-gradient(ellipse_at_bottom,_var(--tw-gradient-stops))] from-foreground/10 via-transparent to-transparent pointer-events-none z-10 opacity-70" />
        </section>
    )
}
