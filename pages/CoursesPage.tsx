import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Code2, GitBranch, ArrowUpRight, Wand2 } from 'lucide-react';
import { SiCplusplus, SiPython, SiN8N, SiHtml5, SiCss3, SiLinux, SiPhp, SiArduino, SiThreedotjs, SiGreensock, SiGo, SiTypescript } from 'react-icons/si';
import { frontendRoadmap, type RoadmapItem } from '../data/frontendRoadmap';

function RoadmapNode({ item, index, depth = 0 }: { item: RoadmapItem, index: number, depth?: number }) {
    const hasChildren = item.children && item.children.length > 0;

    return (
        <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.05, duration: 0.5 }}
            className={`relative flex flex-col ${depth > 0 ? 'ml-1 md:ml-6 xl:ml-12 border-l border-white/10 pl-2 md:pl-6 xl:pl-12 py-1 md:py-3' : 'mb-2 md:mb-12'}`}
        >
            {/* Connector Dot */}
            <div className={`absolute top-6 -left-[5px] xl:-left-[5px] w-2.5 h-2.5 rounded-full ${depth === 0 ? 'bg-purple-500 shadow-[0_0_15px_#a855f7]' : 'bg-zinc-700 border border-zinc-500'} z-10`}
                style={{ display: depth === 0 ? 'none' : 'block' }}
            />

            <div className="relative group">
                {depth === 0 ? (
                    // TOP LEVEL CATEGORY (e.g. Internet, HTML)
                    item.link ? (
                        <a
                            href={item.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="block bg-zinc-900 border border-white/5 p-4 md:p-6 rounded-xl hover:border-purple-500/30 transition-all duration-300 relative overflow-hidden group/card cursor-pointer"
                        >
                            {/* Hover Gradient Effect */}
                            <div className="absolute inset-0 bg-gradient-to-r from-purple-500/10 to-transparent opacity-0 group-hover/card:opacity-100 transition-opacity duration-500" />

                            <div className="relative z-10 flex items-center justify-between">
                                <h3 className="text-2xl xl:text-4xl font-black text-white tracking-tight uppercase">
                                    {item.title}
                                </h3>
                                <div className="p-2 bg-white/5 rounded-full group-hover/card:bg-white/10 group-hover/card:text-purple-400 transition-colors flex items-center justify-center">
                                    <ArrowUpRight size={20} className="transition-transform duration-300 group-hover/card:rotate-45" />
                                </div>
                            </div>
                            <div className="h-1 w-12 bg-purple-500 mt-4 mb-2 group-hover/card:w-full transition-all duration-500" />
                        </a>
                    ) : (
                        <div className="bg-zinc-900 border border-white/5 p-4 md:p-6 rounded-xl hover:border-purple-500/30 transition-all duration-300 relative overflow-hidden group">
                            {/* Hover Gradient Effect */}
                            <div className="absolute inset-0 bg-gradient-to-r from-purple-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                            <div className="relative z-10 flex items-center justify-between">
                                <h3 className="text-2xl xl:text-4xl font-black text-white tracking-tight uppercase">
                                    {item.title}
                                </h3>
                            </div>
                            <div className="h-1 w-12 bg-purple-500 mt-4 mb-2 group-hover:w-full transition-all duration-500" />
                        </div>
                    )
                ) : (
                    // SUB-ITEM (Inner nodes)
                    // If it has a link, render as <a>, else <div>
                    item.link ? (
                        <a
                            href={item.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="block p-2.5 md:p-4 rounded-lg border border-transparent bg-white/5 hover:bg-white/10 hover:border-purple-500/30 cursor-pointer transition-all duration-300 group"
                        >
                            <div className="flex items-center justify-between gap-4">
                                <span className="text-sm xl:text-base font-medium text-zinc-200 group-hover:text-white">
                                    {item.title}
                                </span>
                                <ArrowUpRight size={14} className="text-zinc-500 group-hover:text-purple-400 transition-colors" />
                            </div>
                        </a>
                    ) : (
                        <div className="block p-2 rounded-lg border border-transparent bg-transparent cursor-default transition-all duration-300 group">
                            <div className="flex items-center justify-between gap-4">
                                <span className="text-sm xl:text-base font-medium text-zinc-400">
                                    {item.title}
                                </span>
                            </div>
                        </div>
                    )
                )}
            </div>

            {/* Recursively Render Children */}
            {hasChildren && (
                <div className="mt-2 md:mt-4 flex flex-col gap-1 md:gap-2">
                    {item.children?.map((child, i) => (
                        <RoadmapNode key={i} item={child} index={i} depth={depth + 1} />
                    ))}
                </div>
            )}
        </motion.div>
    );
}

export default function CoursesPage() {
    const navigate = useNavigate();
    const [selectedRoadmap, setSelectedRoadmap] = useState<string | null>(null);

    return (
        <div className="min-h-screen w-full max-w-[100vw] bg-black text-white selection:bg-purple-500/30 font-sans flex flex-col items-center p-2 md:p-6 xl:p-12 relative overflow-hidden">

            {/* Background Texture */}
            <div className="fixed inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none" />
            <div className="fixed top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-full pointer-events-none">
                <div className="absolute top-[-10%] left-[20%] w-[500px] h-[500px] bg-purple-900/20 rounded-full blur-[120px]" />
                <div className="absolute bottom-[10%] right-[10%] w-[400px] h-[400px] bg-blue-900/20 rounded-full blur-[120px]" />
            </div>

            {/* Header / Nav */}
            <div className="w-full max-w-7xl z-10 flex justify-between items-center mb-4 md:mb-16 xl:mb-24">
                <button
                    onClick={() => selectedRoadmap ? setSelectedRoadmap(null) : navigate('/')}
                    className="flex items-center gap-2 text-sm font-bold tracking-widest uppercase hover:text-purple-400 transition-colors"
                >
                    <ArrowLeft size={16} />
                    {selectedRoadmap ? 'Back to Courses' : 'Back Home'}
                </button>
                <div className="flex flex-col items-end">
                    <h1 className="text-2xl xl:text-4xl font-black uppercase tracking-tighter">
                        {selectedRoadmap ? selectedRoadmap : 'Curriculum'}
                    </h1>
                    <p className="text-xs text-zinc-500 font-mono tracking-widest hidden xl:block">
                        Structured Learning Paths
                    </p>
                </div>
            </div>

            <AnimatePresence mode="wait">
                {!selectedRoadmap ? (
                    /* ROADMAP BLOCKS (Gallery) */
                    <>
                        <motion.div
                            key="gallery"
                            initial={{ opacity: 0, y: 50 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -50 }}
                            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                            className="w-full max-w-7xl grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 z-10"
                        >
                            {/* 1. Frontend Roadmap Block (Active) */}
                            <div
                                onClick={() => setSelectedRoadmap('Frontend Developer')}
                                className="group relative h-[400px] bg-zinc-900 border border-white/10 hover:border-purple-500/50 transition-all duration-500 cursor-pointer overflow-hidden flex flex-col justify-end p-8"
                            >
                                {/* Hover Reveal Image/Gradient */}
                                <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/90 z-10" />
                                <div className="absolute inset-0 bg-zinc-900 group-hover:scale-105 transition-transform duration-700" />

                                {/* Sharp Corner Accent */}
                                <div className="absolute top-0 right-0 w-16 h-16 border-t-2 border-r-2 border-white/20 group-hover:border-purple-500 transition-colors duration-300 rounded-bl-3xl" />

                                {/* Icon */}
                                <div className="absolute top-8 left-8 z-20 w-12 h-12 border border-white/20 flex items-center justify-center text-white/50 group-hover:text-purple-400 group-hover:border-purple-500 transition-all duration-500">
                                    <Code2 size={24} />
                                </div>

                                {/* Content */}
                                <div className="relative z-20 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                                    <h2 className="text-3xl font-black uppercase tracking-tight mb-4 group-hover:text-purple-100 transition-colors">
                                        Frontend<br />Roadmap
                                    </h2>
                                    <p className="text-sm text-zinc-400 mb-6 leading-relaxed opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                                        Master the modern web. From HTML basics to advanced frameworks and performance optimization.
                                    </p>
                                    <div className="flex items-center gap-2 text-xs font-bold tracking-widest uppercase text-purple-400">
                                        <span>Start Path</span>
                                        <div className="w-8 h-[1px] bg-purple-400 group-hover:w-16 transition-all duration-300" />
                                    </div>
                                </div>
                            </div>

                            {/* 2. Backend Roadmap (Placeholder) */}
                            <div className="relative h-[400px] bg-zinc-950 border border-white/5 p-8 flex flex-col justify-end opacity-50 grayscale hover:grayscale-0 hover:opacity-100 transition-all duration-500 cursor-not-allowed">
                                <div className="absolute top-8 left-8 w-12 h-12 border border-white/10 flex items-center justify-center text-white/20">
                                    <GitBranch size={24} />
                                </div>
                                <h2 className="text-3xl font-black uppercase tracking-tight mb-2 text-zinc-600">
                                    Backend<br />Dev
                                </h2>
                                <p className="text-xs text-zinc-700 font-mono tracking-widest uppercase mb-6">
                                    Coming Soon
                                </p>
                            </div>
                            {/* 3. AI Engineer (Placeholder) */}
                            <div className="relative h-[400px] bg-zinc-950 border border-white/5 p-8 flex flex-col justify-end opacity-50 grayscale hover:grayscale-0 hover:opacity-100 transition-all duration-500 cursor-not-allowed">
                                <h2 className="text-3xl font-black uppercase tracking-tight mb-2 text-zinc-600">
                                    AI<br />Engineer
                                </h2>
                                <p className="text-xs text-zinc-700 font-mono tracking-widest uppercase mb-6">
                                    Coming Soon
                                </p>
                            </div>

                        </motion.div>

                        {/* Skills & Languages Section (Suspended Away) */}
                        <div className="w-full max-w-7xl mt-32 border-t border-white/5 pt-16">
                            <div className="flex items-end justify-between mb-8">
                                <div>
                                    <h2 className="text-2xl md:text-3xl font-black text-white uppercase tracking-tight mb-2">
                                        Skills & Languages
                                    </h2>
                                    <p className="text-zinc-500 text-sm">
                                        Master specific programming languages and technical skills.
                                    </p>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                                {/* C++ Course */}
                                <div className="group relative h-auto min-h-[250px] bg-zinc-900/50 border border-white/5 rounded-2xl p-6 flex flex-col justify-between hover:border-blue-500/30 transition-all duration-500 overflow-hidden">
                                    <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                                    <div className="relative z-10 w-12 h-12 bg-zinc-800 rounded-xl flex items-center justify-center text-[#00599C] mb-4 group-hover:scale-110 transition-transform duration-500">
                                        <SiCplusplus size={28} />
                                    </div>

                                    <div className="relative z-10">
                                        <h3 className="text-lg font-bold text-white mb-1 group-hover:text-blue-200 transition-colors">C++ Fundamentals</h3>
                                        <p className="text-xs text-zinc-500 line-clamp-2 mb-4">Memory management, pointers, and object-oriented programming.</p>

                                        <div className="flex flex-col gap-2">
                                            <a
                                                href="https://youtu.be/07AC2Syf4Yg?si=3ENUU66PamWpqdj-"
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="flex items-center justify-between text-[10px] font-bold tracking-widest uppercase text-zinc-400 hover:text-white hover:bg-blue-500/20 bg-white/5 border border-white/5 hover:border-blue-500/50 px-3 py-2 rounded-lg transition-all"
                                            >
                                                <span>Arabic Course</span>
                                                <ArrowUpRight size={12} />
                                            </a>
                                            <a
                                                href="https://youtu.be/-TkoO8Z07hI?si=7r5q56tLcVmKCbue"
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="flex items-center justify-between text-[10px] font-bold tracking-widest uppercase text-zinc-400 hover:text-white hover:bg-blue-500/20 bg-white/5 border border-white/5 hover:border-blue-500/50 px-3 py-2 rounded-lg transition-all"
                                            >
                                                <span>English Course</span>
                                                <ArrowUpRight size={12} />
                                            </a>
                                        </div>
                                    </div>
                                </div>

                                {/* Python Course */}
                                <div className="group relative h-auto min-h-[250px] bg-zinc-900/50 border border-white/5 rounded-2xl p-6 flex flex-col justify-between hover:border-[#3776AB]/30 transition-all duration-500 overflow-hidden">
                                    <div className="absolute inset-0 bg-gradient-to-br from-[#3776AB]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                                    <div className="relative z-10 w-12 h-12 bg-zinc-800 rounded-xl flex items-center justify-center text-[#3776AB] mb-4 group-hover:scale-110 transition-transform duration-500">
                                        <SiPython size={28} />
                                    </div>

                                    <div className="relative z-10">
                                        <h3 className="text-lg font-bold text-white mb-1 group-hover:text-[#3776AB] transition-colors">Python Mastery</h3>
                                        <p className="text-xs text-zinc-500 line-clamp-2 mb-4">Data science, automation, and backend development with Python.</p>

                                        <div className="flex flex-col gap-2">
                                            <a
                                                href="https://youtu.be/ij6qQQlGKtE?si=Xxzb9V8LfUy5W0A6"
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="flex items-center justify-between text-[10px] font-bold tracking-widest uppercase text-zinc-400 hover:text-white hover:bg-[#3776AB]/20 bg-white/5 border border-white/5 hover:border-[#3776AB]/50 px-3 py-2 rounded-lg transition-all"
                                            >
                                                <span>Arabic Course</span>
                                                <ArrowUpRight size={12} />
                                            </a>
                                            <a
                                                href="https://youtu.be/ix9cRaBkVe0?si=VX4HAjIj0BrdKctq"
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="flex items-center justify-between text-[10px] font-bold tracking-widest uppercase text-zinc-400 hover:text-white hover:bg-[#3776AB]/20 bg-white/5 border border-white/5 hover:border-[#3776AB]/50 px-3 py-2 rounded-lg transition-all"
                                            >
                                                <span>English Course</span>
                                                <ArrowUpRight size={12} />
                                            </a>
                                        </div>
                                    </div>
                                </div>



                                {/* n8n Course */}
                                <div className="group relative h-[250px] bg-zinc-900/50 border border-white/5 rounded-2xl p-6 flex flex-col justify-between hover:border-[#FF6D5A]/30 transition-all duration-500 cursor-pointer overflow-hidden">
                                    <div className="absolute inset-0 bg-gradient-to-br from-[#FF6D5A]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                                    <div className="relative z-10 w-12 h-12 bg-zinc-800 rounded-xl flex items-center justify-center text-[#FF6D5A] mb-4 group-hover:scale-110 transition-transform duration-500">
                                        <SiN8N size={28} />
                                    </div>

                                    <div className="relative z-10">
                                        <h3 className="text-lg font-bold text-white mb-1 group-hover:text-[#FF6D5A] transition-colors">n8n Automation</h3>
                                        <p className="text-xs text-zinc-500 line-clamp-2 mb-3">Workflow automation for everyone. Connect your apps and data.</p>
                                        <div className="flex flex-col gap-2">
                                            <a
                                                href="https://youtu.be/3ntNY3sL4SI?si=sV3F-PWFqatoLnx1"
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="flex items-center justify-between text-[10px] font-bold tracking-widest uppercase text-zinc-400 hover:text-white hover:bg-[#FF6D5A]/20 bg-white/5 border border-white/5 hover:border-[#FF6D5A]/50 px-3 py-2 rounded-lg transition-all"
                                            >
                                                <span>Arabic Course</span>
                                                <ArrowUpRight size={12} />
                                            </a>
                                            <a
                                                href="https://youtu.be/2GZ2SNXWK-c?si=m2pkR2FMQcHmmNrB"
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="flex items-center justify-between text-[10px] font-bold tracking-widest uppercase text-zinc-400 hover:text-white hover:bg-[#FF6D5A]/20 bg-white/5 border border-white/5 hover:border-[#FF6D5A]/50 px-3 py-2 rounded-lg transition-all"
                                            >
                                                <span>English Course</span>
                                                <ArrowUpRight size={12} />
                                            </a>
                                        </div>
                                    </div>
                                </div>
                                {/* HTML Course */}
                                <div className="group relative h-[250px] bg-zinc-900/50 border border-white/5 rounded-2xl p-6 flex flex-col justify-between hover:border-[#E34F26]/30 transition-all duration-500 cursor-pointer overflow-hidden">
                                    <div className="absolute inset-0 bg-gradient-to-br from-[#E34F26]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                                    <div className="relative z-10 w-12 h-12 bg-zinc-800 rounded-xl flex items-center justify-center text-[#E34F26] mb-4 group-hover:scale-110 transition-transform duration-500">
                                        <SiHtml5 size={28} />
                                    </div>

                                    <div className="relative z-10">
                                        <h3 className="text-lg font-bold text-white mb-1 group-hover:text-[#E34F26] transition-colors">HTML Structure</h3>
                                        <p className="text-xs text-zinc-500 line-clamp-2 mb-3">The backbone of the web. Semantic markup and accessibility.</p>
                                        <div className="flex flex-col gap-2">
                                            <a
                                                href="https://youtu.be/qfPUMV9J5yw?si=RE8Va1h99w3YbLmA"
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="flex items-center justify-between text-[10px] font-bold tracking-widest uppercase text-zinc-400 hover:text-white hover:bg-[#E34F26]/20 bg-white/5 border border-white/5 hover:border-[#E34F26]/50 px-3 py-2 rounded-lg transition-all"
                                            >
                                                <span>Arabic Course</span>
                                                <ArrowUpRight size={12} />
                                            </a>
                                            <a
                                                href="https://youtu.be/mJgBOIoGihA?si=9kuZiIpHDcUKxxMC"
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="flex items-center justify-between text-[10px] font-bold tracking-widest uppercase text-zinc-400 hover:text-white hover:bg-[#E34F26]/20 bg-white/5 border border-white/5 hover:border-[#E34F26]/50 px-3 py-2 rounded-lg transition-all"
                                            >
                                                <span>English Course</span>
                                                <ArrowUpRight size={12} />
                                            </a>
                                        </div>
                                    </div>
                                </div>

                                {/* CSS Course */}
                                <div className="group relative h-[250px] bg-zinc-900/50 border border-white/5 rounded-2xl p-6 flex flex-col justify-between hover:border-[#1572B6]/30 transition-all duration-500 cursor-pointer overflow-hidden">
                                    <div className="absolute inset-0 bg-gradient-to-br from-[#1572B6]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                                    <div className="relative z-10 w-12 h-12 bg-zinc-800 rounded-xl flex items-center justify-center text-[#1572B6] mb-4 group-hover:scale-110 transition-transform duration-500">
                                        <SiCss3 size={28} />
                                    </div>

                                    <div className="relative z-10">
                                        <h3 className="text-lg font-bold text-white mb-1 group-hover:text-[#1572B6] transition-colors">CSS Styling</h3>
                                        <p className="text-xs text-zinc-500 line-clamp-2 mb-3">Master layouts, animations, and responsive design.</p>
                                        <div className="flex flex-col gap-2">
                                            <a
                                                href="https://youtu.be/qyVkLebgfzY?si=U1R-Mjg7-2vrTzpp"
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="flex items-center justify-between text-[10px] font-bold tracking-widest uppercase text-zinc-400 hover:text-white hover:bg-[#1572B6]/20 bg-white/5 border border-white/5 hover:border-[#1572B6]/50 px-3 py-2 rounded-lg transition-all"
                                            >
                                                <span>Arabic Course</span>
                                                <ArrowUpRight size={12} />
                                            </a>
                                            <a
                                                href="https://youtu.be/-G-zic_LS0A?si=sEm0hMbahgV4-vAl"
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="flex items-center justify-between text-[10px] font-bold tracking-widest uppercase text-zinc-400 hover:text-white hover:bg-[#1572B6]/20 bg-white/5 border border-white/5 hover:border-[#1572B6]/50 px-3 py-2 rounded-lg transition-all"
                                            >
                                                <span>English Course</span>
                                                <ArrowUpRight size={12} />
                                            </a>
                                        </div>
                                    </div>
                                </div>

                                {/* Linux Course */}
                                <div className="group relative h-[250px] bg-zinc-900/50 border border-white/5 rounded-2xl p-6 flex flex-col justify-between hover:border-[#FCC624]/30 transition-all duration-500 cursor-pointer overflow-hidden">
                                    <div className="absolute inset-0 bg-gradient-to-br from-[#FCC624]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                                    <div className="relative z-10 w-12 h-12 bg-zinc-800 rounded-xl flex items-center justify-center text-[#FCC624] mb-4 group-hover:scale-110 transition-transform duration-500">
                                        <SiLinux size={28} />
                                    </div>

                                    <div className="relative z-10">
                                        <h3 className="text-lg font-bold text-white mb-1 group-hover:text-[#FCC624] transition-colors">Linux Essentials</h3>
                                        <p className="text-xs text-zinc-500 line-clamp-2 mb-3">Command line mastery, shell scripting, and system administration.</p>
                                        <div className="flex flex-col gap-2">
                                            <a
                                                href="https://youtu.be/8f2Zsb89uoM?si=4daCUyF59zwJOLgh"
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="flex items-center justify-between text-[10px] font-bold tracking-widest uppercase text-zinc-400 hover:text-white hover:bg-[#FCC624]/20 bg-white/5 border border-white/5 hover:border-[#FCC624]/50 px-3 py-2 rounded-lg transition-all"
                                            >
                                                <span>Arabic Course</span>
                                                <ArrowUpRight size={12} />
                                            </a>
                                            <a
                                                href="https://youtu.be/sWbUDq4S6Y8?si=MbVR4dfN1D7aRE0h"
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="flex items-center justify-between text-[10px] font-bold tracking-widest uppercase text-zinc-400 hover:text-white hover:bg-[#FCC624]/20 bg-white/5 border border-white/5 hover:border-[#FCC624]/50 px-3 py-2 rounded-lg transition-all"
                                            >
                                                <span>English Course</span>
                                                <ArrowUpRight size={12} />
                                            </a>
                                        </div>
                                    </div>
                                </div>

                                {/* PHP Course */}
                                <div className="group relative h-[250px] bg-zinc-900/50 border border-white/5 rounded-2xl p-6 flex flex-col justify-between hover:border-[#777BB4]/30 transition-all duration-500 cursor-pointer overflow-hidden">
                                    <div className="absolute inset-0 bg-gradient-to-br from-[#777BB4]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                                    <div className="relative z-10 w-12 h-12 bg-zinc-800 rounded-xl flex items-center justify-center text-[#777BB4] mb-4 group-hover:scale-110 transition-transform duration-500">
                                        <SiPhp size={28} />
                                    </div>

                                    <div className="relative z-10">
                                        <h3 className="text-lg font-bold text-white mb-1 group-hover:text-[#777BB4] transition-colors">PHP Backend</h3>
                                        <p className="text-xs text-zinc-500 line-clamp-2 mb-3">Server-side scripting, database integration, and modern web apps.</p>
                                        <div className="flex flex-col gap-2">
                                            <a
                                                href="https://youtu.be/qmvjwRbtNww?si=Djm4NJtsY5zbcYBV"
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="flex items-center justify-between text-[10px] font-bold tracking-widest uppercase text-zinc-400 hover:text-white hover:bg-[#777BB4]/20 bg-white/5 border border-white/5 hover:border-[#777BB4]/50 px-3 py-2 rounded-lg transition-all"
                                            >
                                                <span>Arabic Course</span>
                                                <ArrowUpRight size={12} />
                                            </a>
                                            <a
                                                href="https://youtu.be/zZ6vybT1HQs?si=itJTXcZmzRouHDzl"
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="flex items-center justify-between text-[10px] font-bold tracking-widest uppercase text-zinc-400 hover:text-white hover:bg-[#777BB4]/20 bg-white/5 border border-white/5 hover:border-[#777BB4]/50 px-3 py-2 rounded-lg transition-all"
                                            >
                                                <span>English Course</span>
                                                <ArrowUpRight size={12} />
                                            </a>
                                        </div>
                                    </div>
                                </div>

                                {/* Arduino Course */}
                                <div className="group relative h-[250px] bg-zinc-900/50 border border-white/5 rounded-2xl p-6 flex flex-col justify-between hover:border-[#00979D]/30 transition-all duration-500 cursor-pointer overflow-hidden">
                                    <div className="absolute inset-0 bg-gradient-to-br from-[#00979D]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                                    <div className="relative z-10 w-12 h-12 bg-zinc-800 rounded-xl flex items-center justify-center text-[#00979D] mb-4 group-hover:scale-110 transition-transform duration-500">
                                        <SiArduino size={28} />
                                    </div>

                                    <div className="relative z-10">
                                        <h3 className="text-lg font-bold text-white mb-1 group-hover:text-[#00979D] transition-colors">Arduino</h3>
                                        <p className="text-xs text-zinc-500 line-clamp-2 mb-3">Embedded systems, electronics, and IoT projects.</p>
                                        <div className="flex flex-col gap-2">
                                            <a
                                                href="https://youtu.be/u_B6Ty0w-To?si=EFNJ0n1ZyliS4Pev"
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="flex items-center justify-between text-[10px] font-bold tracking-widest uppercase text-zinc-400 hover:text-white hover:bg-[#00979D]/20 bg-white/5 border border-white/5 hover:border-[#00979D]/50 px-3 py-2 rounded-lg transition-all"
                                            >
                                                <span>Arabic Course</span>
                                                <ArrowUpRight size={12} />
                                            </a>
                                            <a
                                                href="https://youtu.be/DPqiIzK97K0?si=xSDbU2z6xV7DcsJz"
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="flex items-center justify-between text-[10px] font-bold tracking-widest uppercase text-zinc-400 hover:text-white hover:bg-[#00979D]/20 bg-white/5 border border-white/5 hover:border-[#00979D]/50 px-3 py-2 rounded-lg transition-all"
                                            >
                                                <span>English Course</span>
                                                <ArrowUpRight size={12} />
                                            </a>
                                        </div>
                                    </div>
                                </div>

                                {/* Three.js Course */}
                                <div className="group relative h-[250px] bg-zinc-900/50 border border-white/5 rounded-2xl p-6 flex flex-col justify-between hover:border-white/30 transition-all duration-500 cursor-pointer overflow-hidden">
                                    <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                                    <div className="relative z-10 w-12 h-12 bg-zinc-800 rounded-xl flex items-center justify-center text-white mb-4 group-hover:scale-110 transition-transform duration-500">
                                        <SiThreedotjs size={28} />
                                    </div>

                                    <div className="relative z-10">
                                        <h3 className="text-lg font-bold text-white mb-1 group-hover:text-white transition-colors">Three.js 3D</h3>
                                        <p className="text-xs text-zinc-500 line-clamp-2 mb-3">Create stunning 3D experiences for the web with JavaScript.</p>
                                        <div className="flex flex-col gap-2">
                                            <a
                                                href="https://www.youtube.com/playlist?list=PLNUxH1Wacwmna8dkbrRSzJhrd9E4LgDFd"
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="flex items-center justify-between text-[10px] font-bold tracking-widest uppercase text-zinc-400 hover:text-white hover:bg-white/20 bg-white/5 border border-white/5 hover:border-white/50 px-3 py-2 rounded-lg transition-all"
                                            >
                                                <span>Arabic Course</span>
                                                <ArrowUpRight size={12} />
                                            </a>
                                            <a
                                                href="https://youtube.com/playlist?list=PLjcjAqAnHd1EIxV4FSZIiJZvsdrBc1Xho&si=Adaxni4mNtWag-d_"
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="flex items-center justify-between text-[10px] font-bold tracking-widest uppercase text-zinc-400 hover:text-white hover:bg-white/20 bg-white/5 border border-white/5 hover:border-white/50 px-3 py-2 rounded-lg transition-all"
                                            >
                                                <span>English Course</span>
                                                <ArrowUpRight size={12} />
                                            </a>
                                        </div>
                                    </div>

                                </div>


                                {/* GSAP Course */}
                                <div className="group relative h-[250px] bg-zinc-900/50 border border-white/5 rounded-2xl p-6 flex flex-col justify-between hover:border-[#88CE02]/30 transition-all duration-500 cursor-pointer overflow-hidden">
                                    <div className="absolute inset-0 bg-gradient-to-br from-[#88CE02]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                                    <div className="relative z-10 w-12 h-12 bg-zinc-800 rounded-xl flex items-center justify-center text-[#88CE02] mb-4 group-hover:scale-110 transition-transform duration-500">
                                        <SiGreensock size={28} />
                                    </div>

                                    <div className="relative z-10">
                                        <h3 className="text-lg font-bold text-white mb-1 group-hover:text-[#88CE02] transition-colors">GSAP Animations</h3>
                                        <p className="text-xs text-zinc-500 line-clamp-2 mb-3">Professional-grade animations for the modern web.</p>
                                        <div className="flex flex-col gap-2">
                                            <a
                                                href="https://youtube.com/playlist?list=PLVFwdndx21r651bnDaKzUfwcZBqEaQz7D&si=Rib75fu8NvxeRBsI"
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="flex items-center justify-between text-[10px] font-bold tracking-widest uppercase text-zinc-400 hover:text-white hover:bg-[#88CE02]/20 bg-white/5 border border-white/5 hover:border-[#88CE02]/50 px-3 py-2 rounded-lg transition-all"
                                            >
                                                <span>Arabic Course</span>
                                                <ArrowUpRight size={12} />
                                            </a>
                                            <a
                                                href="https://youtube.com/playlist?list=PL0BRfHrurdBcWlsBkrXU0NJzaTHUHVCIC&si=R44xgMcuGyDyi2-5"
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="flex items-center justify-between text-[10px] font-bold tracking-widest uppercase text-zinc-400 hover:text-white hover:bg-[#88CE02]/20 bg-white/5 border border-white/5 hover:border-[#88CE02]/50 px-3 py-2 rounded-lg transition-all"
                                            >
                                                <span>English Course</span>
                                                <ArrowUpRight size={12} />
                                            </a>
                                        </div>
                                    </div>
                                </div>

                                {/* Go Course */}
                                <div className="group relative h-[250px] bg-zinc-900/50 border border-white/5 rounded-2xl p-6 flex flex-col justify-between hover:border-[#00ADD8]/30 transition-all duration-500 cursor-pointer overflow-hidden">
                                    <div className="absolute inset-0 bg-gradient-to-br from-[#00ADD8]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                                    <div className="relative z-10 w-12 h-12 bg-zinc-800 rounded-xl flex items-center justify-center text-[#00ADD8] mb-4 group-hover:scale-110 transition-transform duration-500">
                                        <SiGo size={28} />
                                    </div>

                                    <div className="relative z-10">
                                        <h3 className="text-lg font-bold text-white mb-1 group-hover:text-[#00ADD8] transition-colors">Go (Golang)</h3>
                                        <p className="text-xs text-zinc-500 line-clamp-2 mb-3">Build simple, reliable, and efficient software.</p>
                                        <div className="flex flex-col gap-2">
                                            <a
                                                href="https://youtube.com/playlist?list=PL4du0U9bYcLYAlmXMllaqUmAkA-NHxndT&si=vdkE5jviQDpA6LVg"
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="flex items-center justify-between text-[10px] font-bold tracking-widest uppercase text-zinc-400 hover:text-white hover:bg-[#00ADD8]/20 bg-white/5 border border-white/5 hover:border-[#00ADD8]/50 px-3 py-2 rounded-lg transition-all"
                                            >
                                                <span>Arabic Course</span>
                                                <ArrowUpRight size={12} />
                                            </a>
                                            <a
                                                href="https://youtu.be/un6ZyFkqFKo?si=RBv6Ej928RcddIzZ"
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="flex items-center justify-between text-[10px] font-bold tracking-widest uppercase text-zinc-400 hover:text-white hover:bg-[#00ADD8]/20 bg-white/5 border border-white/5 hover:border-[#00ADD8]/50 px-3 py-2 rounded-lg transition-all"
                                            >
                                                <span>English Course</span>
                                                <ArrowUpRight size={12} />
                                            </a>
                                        </div>
                                    </div>
                                </div>

                                {/* TypeScript Course */}
                                <div className="group relative h-[250px] bg-zinc-900/50 border border-white/5 rounded-2xl p-6 flex flex-col justify-between hover:border-[#3178C6]/30 transition-all duration-500 cursor-pointer overflow-hidden">
                                    <div className="absolute inset-0 bg-gradient-to-br from-[#3178C6]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                                    <div className="relative z-10 w-12 h-12 bg-zinc-800 rounded-xl flex items-center justify-center text-[#3178C6] mb-4 group-hover:scale-110 transition-transform duration-500">
                                        <SiTypescript size={28} />
                                    </div>

                                    <div className="relative z-10">
                                        <h3 className="text-lg font-bold text-white mb-1 group-hover:text-[#3178C6] transition-colors">TypeScript</h3>
                                        <p className="text-xs text-zinc-500 line-clamp-2 mb-3">JavaScript with syntax for types.</p>
                                        <div className="flex flex-col gap-2">
                                            <a
                                                href="https://youtube.com/playlist?list=PLDoPjvoNmBAy532K9M_fjiAmrJ0gkCyLJ&si=FyTBUVpuUm0s_1kv"
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="flex items-center justify-between text-[10px] font-bold tracking-widest uppercase text-zinc-400 hover:text-white hover:bg-[#3178C6]/20 bg-white/5 border border-white/5 hover:border-[#3178C6]/50 px-3 py-2 rounded-lg transition-all"
                                            >
                                                <span>Arabic Course</span>
                                                <ArrowUpRight size={12} />
                                            </a>
                                            <a
                                                href="https://youtu.be/30LWjhZzg50?si=ZDiolzYH6vipDwmo"
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="flex items-center justify-between text-[10px] font-bold tracking-widest uppercase text-zinc-400 hover:text-white hover:bg-[#3178C6]/20 bg-white/5 border border-white/5 hover:border-[#3178C6]/50 px-3 py-2 rounded-lg transition-all"
                                            >
                                                <span>English Course</span>
                                                <ArrowUpRight size={12} />
                                            </a>
                                        </div>
                                    </div>
                                </div>

                                {/* Vibe Coding Card */}
                                <div className="group relative h-[250px] bg-zinc-900/50 border border-white/5 rounded-2xl p-6 flex flex-col justify-between hover:border-[#ec4899]/30 transition-all duration-500 cursor-pointer overflow-hidden">
                                    <div className="absolute inset-0 bg-gradient-to-br from-[#ec4899]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                                    <div className="relative z-10 w-12 h-12 bg-zinc-800 rounded-xl flex items-center justify-center text-[#ec4899] mb-4 group-hover:scale-110 transition-transform duration-500">
                                        <Wand2 size={28} />
                                    </div>

                                    <div className="relative z-10">
                                        <h3 className="text-lg font-bold text-white mb-1 group-hover:text-[#ec4899] transition-colors">Vibe Coding</h3>
                                        <p className="text-xs text-zinc-500 line-clamp-2 mb-3">Chill coding sessions with good music and vibes.</p>
                                        <div className="flex flex-col gap-2">
                                            <a
                                                href="https://youtube.com/playlist?list=PLTqMCL6K1Pb1Uf5r4KxrqLZMEk3VEqKHf&si=JxgVTQCMbsr8_44Y"
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="flex items-center justify-between text-[10px] font-bold tracking-widest uppercase text-zinc-400 hover:text-white hover:bg-[#ec4899]/20 bg-white/5 border border-white/5 hover:border-[#ec4899]/50 px-3 py-2 rounded-lg transition-all"
                                            >
                                                <span>Arabic Course</span>
                                                <ArrowUpRight size={12} />
                                            </a>
                                            <a
                                                href="https://youtube.com/playlist?list=PLkD4ksZgZ-noUIybdspTAuzbl0QKj5uhC&si=6dQ3OOfJqiY7h05j"
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="flex items-center justify-between text-[10px] font-bold tracking-widest uppercase text-zinc-400 hover:text-white hover:bg-[#ec4899]/20 bg-white/5 border border-white/5 hover:border-[#ec4899]/50 px-3 py-2 rounded-lg transition-all"
                                            >
                                                <span>English Course</span>
                                                <ArrowUpRight size={12} />
                                            </a>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </>
                ) : (
                    /* ROADMAP VIEW (Detail) */
                    <motion.div
                        key="roadmap"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="w-full max-w-4xl z-10"
                    >
                        <div className="mb-12 border-b border-white/10 pb-8">
                            <h2 className="text-5xl xl:text-7xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white to-zinc-600 mb-4">
                                Frontend Developer
                            </h2>
                            <p className="text-xl text-zinc-400 font-light max-w-2xl">
                                Step-by-step guide to becoming a modern frontend developer.
                            </p>
                        </div>

                        <div className="flex flex-col gap-0 border-l-2 border-zinc-800 ml-0 md:ml-4 xl:ml-0 pl-3 md:pl-8 xl:pl-16 relative max-w-full overflow-x-hidden">
                            {frontendRoadmap.map((item, index) => (
                                <RoadmapNode key={index} item={item} index={index} />
                            ))}
                        </div>

                        <div className="h-40" /> {/* Bottom spacer */}
                    </motion.div>
                )}
            </AnimatePresence>
        </div >
    );
}
