import { motion } from 'framer-motion';
import {
    SiPython, SiTensorflow, SiPytorch, SiScikitlearn, SiOpencv, SiNumpy, SiPandas,
    SiHtml5, SiCss3, SiJavascript, SiTypescript, SiC, SiCplusplus, SiSharp, SiKotlin, SiGo, SiRust, SiPhp, SiRuby, SiSwift, SiDart, SiGnubash, SiR,
    SiReact, SiAngular, SiNodedotjs, SiGit, SiGithub, SiLinux, SiDocker,
    SiMysql
} from 'react-icons/si';
import { FaJava } from 'react-icons/fa';
import {
    Brain, Cpu, Network, Eye,
    MessageSquareText, Activity, Layers, Globe
} from 'lucide-react';
import { AnimatedWord } from '../ui/AnimatedText';

const technologies = [
    // --- AI & Data Concepts (Generic Colors or Abstract) ---
    { name: "Artificial Intelligence", icon: Brain, color: "#FFFFFF" }, // Keep white/black
    { name: "Machine Learning", icon: Cpu, color: "#FF5733" },
    { name: "Deep Learning", icon: Network, color: "#33FF57" },
    { name: "Neural Networks", icon: Layers, color: "#3357FF" },
    { name: "NLP", icon: MessageSquareText, color: "#F333FF" },
    { name: "Computer Vision", icon: Eye, color: "#33FFF5" },
    { name: "Data Science", icon: Activity, color: "#FF33A8" },

    // --- AI Tools ---
    { name: "Python (AI)", icon: SiPython, color: "#3776AB" },
    { name: "TensorFlow", icon: SiTensorflow, color: "#FF6F00" },
    { name: "PyTorch", icon: SiPytorch, color: "#EE4C2C" },
    { name: "Scikit-learn", icon: SiScikitlearn, color: "#F7931E" },
    { name: "OpenCV", icon: SiOpencv, color: "#5C3EE8" },
    { name: "NumPy", icon: SiNumpy, color: "#013243" },
    { name: "Pandas", icon: SiPandas, color: "#150458" },

    // --- Languages ---
    { name: "HTML", icon: SiHtml5, color: "#E34F26" },
    { name: "CSS", icon: SiCss3, color: "#1572B6" },
    { name: "JavaScript", icon: SiJavascript, color: "#F7DF1E" },
    { name: "TypeScript", icon: SiTypescript, color: "#3178C6" },
    { name: "C", icon: SiC, color: "#A8B9CC" },
    { name: "C++", icon: SiCplusplus, color: "#00599C" },
    { name: "C#", icon: SiSharp, color: "#239120" },
    { name: "Java", icon: FaJava, color: "#007396" },
    { name: "Kotlin", icon: SiKotlin, color: "#7F52FF" },
    { name: "Go", icon: SiGo, color: "#00ADD8" },
    { name: "Rust", icon: SiRust, color: "#000000" }, // Rust is black/white usually, or #DEA584
    { name: "PHP", icon: SiPhp, color: "#777BB4" },
    { name: "Ruby", icon: SiRuby, color: "#CC342D" },
    { name: "Swift", icon: SiSwift, color: "#F05138" },
    { name: "Dart", icon: SiDart, color: "#0175C2" },
    { name: "SQL", icon: SiMysql, color: "#4479A1" },
    { name: "Bash", icon: SiGnubash, color: "#4EAA25" },
    { name: "R", icon: SiR, color: "#276DC3" },
    { name: "Assembly", icon: Cpu, color: "#6A9955" },

    // --- Dev Tools ---
    { name: "React", icon: SiReact, color: "#61DAFB" },
    { name: "Angular", icon: SiAngular, color: "#DD0031" },
    { name: "Node.js", icon: SiNodedotjs, color: "#339933" },
    { name: "Git", icon: SiGit, color: "#F05032" },
    { name: "GitHub", icon: SiGithub, color: "#181717" },
    { name: "Linux", icon: SiLinux, color: "#FCC624" },
    { name: "REST APIs", icon: Globe, color: "#A8B9CC" },
    { name: "Docker", icon: SiDocker, color: "#2496ED" },
];

// Duplicate list for seamless loop (x2)
const tickerItems = [...technologies, ...technologies];

export default function TechStack() {
    return (
        <section className="py-32 border-y border-border bg-background overflow-hidden relative">
            <div className="container mx-auto text-center mb-24 pl-12">
                <AnimatedWord
                    text="Available Technologies"
                    el="h2"
                    className="text-4xl md:text-5xl font-bold uppercase tracking-tighter"
                />
            </div>

            <div className="relative w-full flex overflow-hidden group">
                {/* Fade Edges */}
                <div className="absolute inset-y-0 left-0 w-24 md:w-64 bg-gradient-to-r from-background to-transparent z-20" />
                <div className="absolute inset-y-0 right-0 w-24 md:w-64 bg-gradient-to-l from-background to-transparent z-20" />

                <motion.div
                    className="flex items-center gap-16 md:gap-24 pl-24 py-12"
                    animate={{ x: "-50%" }}
                    transition={{
                        duration: 120, // Slower duration for readability
                        ease: "linear",
                        repeat: Infinity
                    }}
                    style={{ width: "max-content" }}
                    whileHover={{ animationPlayState: "paused" }}
                >
                    {tickerItems.map((tech, i) => (
                        <div
                            key={i}
                            className="group/item relative flex flex-col items-center justify-center min-w-[80px] cursor-pointer"
                            style={{ "--hover-color": tech.color } as React.CSSProperties}
                        >
                            {/* Icon Container */}
                            <div className="p-4 rounded-xl transition-all duration-300 transform group-hover/item:scale-125 mx-auto">
                                <tech.icon
                                    className="w-12 h-12 md:w-16 md:h-16 text-foreground/60 transition-colors duration-300 group-hover/item:text-[var(--hover-color)]"
                                />
                            </div>

                            {/* Label */}
                            <span className="text-sm font-bold uppercase tracking-widest opacity-0 transform translate-y-2 group-hover/item:opacity-100 group-hover/item:translate-y-0 transition-all duration-300 absolute -bottom-8 whitespace-nowrap bg-background border border-border px-3 py-1 rounded-full z-30 shadow-xl">
                                {tech.name}
                            </span>
                        </div>
                    ))}
                </motion.div>
            </div>
        </section>
    )
}
