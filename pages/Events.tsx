import { useRef, useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { motion, useScroll, useTransform, useSpring, type MotionValue, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowUpRight, X } from 'lucide-react';
import Footer from '../components/layout/Footer';

// --- Data ---
const EVENTS = [
    {
        id: "01",
        title: "SYSTEM ARCHITECTURE",
        type: "WORKSHOP",
        date: "OCT 12",
        time: "10:00 AM",
        location: "MAIN HALL A",
        description: "Deep dive into scalable distributed systems. Patterns, anti-patterns, and real-world case studies from industry veterans.",
        image: "/events/event_arch_1766838654405.png"
    },
    {
        id: "02",
        title: "NEON HACKATHON",
        type: "COMPETITION",
        date: "NOV 05",
        time: "48 HOURS",
        location: "VIRTUAL / HUB",
        description: "Build the future of decentralized interfaces. 48 hours. Global leaderboard. High-stakes code competition.",
        image: "/events/event_neon_1766838680184.png"
    },
    {
        id: "03",
        title: "REACT SERVER COMPONENTS",
        type: "TECH TALK",
        date: "DEC 10",
        time: "06:00 PM",
        location: "AUDITORIUM",
        description: "The paradigm shift in frontend engineering. Understanding the server-client boundary and performance implications.",
        image: "/events/event_react_1766838705973.png"
    },
    {
        id: "04",
        title: "AI AGENTS & LLMS",
        type: "SEMINAR",
        date: "JAN 15",
        time: "02:00 PM",
        location: "LAB 03",
        description: "Moving beyond chatbots. Building autonomous agents that can reason, plan, and execute tasks in production environments.",
        image: "/events/event_ai_1766838732918.png"
    },
    {
        id: "05",
        title: "CYBER SECURITY OPS",
        type: "SIMULATION",
        date: "FEB 22",
        time: "09:00 AM",
        location: "WAR ROOM",
        description: "Live Red Team vs Blue Team simulation. Real-time attack vectors, defense strategies, and incident response.",
        image: "/events/event_cyber_1766838761996.png"
    }
];

// --- Components ---

function EventStrip({
    event,
    index,
    scrollYProgress
}: {
    event: typeof EVENTS[0],
    index: number,
    scrollYProgress: MotionValue<number>
}) {
    const [isHovered, setIsHovered] = useState(false);

    // Parallax logic: Even start low go high, Odd start high go low
    // We use different ranges to create the "strips moving at different speeds" feel
    const yStart = index % 2 === 0 ? "10%" : "-10%";
    const yEnd = index % 2 === 0 ? "-10%" : "10%";

    // Smooth spring for the parallax
    const smoothProgress = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });
    const y = useTransform(smoothProgress, [0, 1], [yStart, yEnd]);

    return (
        <motion.div
            className="relative h-full border-r border-white/10 last:border-r-0 overflow-hidden bg-black transition-[flex] duration-500 ease-[0.22,1,0.36,1] transform-gpu"
            style={{
                flex: isHovered ? 3 : 1, // Expansion logic
                willChange: "flex"
            }}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            {/* Background Image (Reveal on Hover) */}
            <motion.div
                className="absolute inset-0 z-0 pointer-events-none"
                initial={{ opacity: 0 }}
                animate={{ opacity: isHovered ? 0.8 : 0 }}
                transition={{ duration: 0.5 }}
            >
                <img
                    src={event.image}
                    alt={event.title}
                    className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/30" />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/50" />
            </motion.div>

            {/* Background Kinetic Lines (Subtle) */}
            <div className="absolute inset-0 opacity-[0.03] pointer-events-none z-10">
                <div className={`w-[1px] h-full mx-auto bg-white ${index % 2 === 0 ? 'animate-pulse' : ''}`} />
            </div>

            {/* Parallax Container */}
            <motion.div
                className="relative w-full h-[120%] -top-[10%] flex flex-col justify-between py-12 px-4 md:px-8 z-20 transform-gpu"
                style={{ y, willChange: "transform" }} // The core scroll animation
            >
                {/* Top Metadata */}
                <div className="flex flex-col gap-2">
                    <span className="text-[10px] md:text-xs font-mono tracking-widest text-zinc-500">
                        {event.id} // {event.type}
                    </span>
                </div>

                {/* Main Content Area */}
                <div className="flex-1 flex flex-col justify-center relative">
                    {/* Vertical Title (Collapsed State) */}
                    <motion.div
                        className="absolute inset-0 flex items-center justify-center pointer-events-none"
                        animate={{ opacity: isHovered ? 0 : 1 }}
                        transition={{ duration: 0.3 }}
                    >
                        <h2 className="text-4xl md:text-8xl font-black tracking-tighter text-transparent bg-clip-text bg-white/20 whitespace-nowrap [writing-mode:vertical-rl] rotate-180 uppercase select-none">
                            {event.title}
                        </h2>
                    </motion.div>

                    {/* Expanded Content (Hover State) */}
                    <motion.div
                        className="flex flex-col gap-6 md:gap-8 max-w-2xl"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: isHovered ? 1 : 0, x: isHovered ? 0 : 20 }}
                        transition={{ duration: 0.4, delay: isHovered ? 0.1 : 0 }}
                    >
                        <h2 className="text-4xl md:text-7xl font-black tracking-tighter text-white uppercase leading-[0.85]">
                            {event.title}
                        </h2>

                        <div className="h-[1px] w-12 bg-white/50" />

                        <div className="grid grid-cols-2 gap-8 font-mono text-xs md:text-sm tracking-widest text-zinc-400">
                            <div>
                                <span className="block text-zinc-600 mb-1">DATE</span>
                                {event.date}
                            </div>
                            <div>
                                <span className="block text-zinc-600 mb-1">LOC</span>
                                {event.location}
                            </div>
                        </div>

                        <p className="text-sm md:text-base font-medium text-zinc-300 leading-relaxed max-w-md">
                            {event.description}
                        </p>

                        <button className="group mt-4 flex items-center gap-2 text-white font-bold tracking-widest uppercase text-xs hover:text-purple-400 transition-colors">
                            Register Now
                            <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                        </button>
                    </motion.div>
                </div>

                {/* Bottom Metadata */}
                <div className="flex justify-end">
                    <span className="text-[10px] md:text-xs font-mono tracking-widest text-zinc-500 rotate-180 md:rotate-0 [writing-mode:vertical-rl] md:[writing-mode:horizontal-tb]">
                        {event.date} — {event.time}
                    </span>
                </div>
            </motion.div>
        </motion.div>
    );
}

// --- Main Page Component ---

export default function EventsPage() {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({ target: containerRef });
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const navigate = useNavigate();

    // Menu Item variants
    const menuVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: (i: number) => ({
            opacity: 1,
            y: 0,
            transition: { delay: i * 0.1, duration: 0.5, ease: [0.22, 1, 0.36, 1] as const }
        })
    };

    const LINKS = [
        { name: "HOME", href: "/" },
        { name: "ABOUT", href: "/#about" },
        { name: "PROJECTS", href: "/projects" },
        { name: "TEAM", href: "/team" },
        { name: "CONTACT", href: "/#contact" }
    ];

    // Lock Body Scroll when Menu is Open
    useEffect(() => {
        if (isMenuOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
        return () => { document.body.style.overflow = 'unset'; };
    }, [isMenuOpen]);

    return (
        <div className="bg-black text-white min-h-screen selection:bg-purple-500/30 selection:text-purple-200">
            {/* Custom Header / Menu Button */}
            <div className="fixed top-0 left-0 w-full z-50 p-6 md:p-8 flex justify-between items-center pointer-events-none">
                <div onClick={() => navigate('/')} className="cursor-pointer pointer-events-auto mix-blend-difference">
                    <img
                        src="https://res.cloudinary.com/dvc9eiqau/image/upload/v1766428021/SADAT_CS_oidiro.png"
                        alt="SADAT CS"
                        className="h-16 md:h-24 w-auto object-contain hover:scale-105 transition-transform"
                    />
                </div>

                <button
                    onClick={() => setIsMenuOpen(true)}
                    className="pointer-events-auto bg-white text-black px-6 py-3 rounded-full flex items-center gap-3 font-black tracking-widest uppercase hover:scale-105 hover:shadow-[0_0_30px_rgba(255,255,255,0.4)] transition-all group"
                >
                    <span className="text-xs md:text-sm">MENU</span>
                    <div className="w-5 flex flex-col gap-[3px] items-end">
                        <div className="w-full h-[2px] bg-black group-hover:w-3/5 transition-all duration-300" />
                        <div className="w-3/5 h-[2px] bg-black group-hover:w-full transition-all duration-300" />
                        <div className="w-full h-[2px] bg-black group-hover:w-4/5 transition-all duration-300" />
                    </div>
                </button>
            </div>

            {/* Menu Overlay (Portalled to break out of PageTransition containing block) */}
            {createPortal(
                <AnimatePresence>
                    {isMenuOpen && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="fixed inset-0 z-[100] bg-black flex flex-col items-center justify-center overflow-hidden"
                        >
                            <button
                                onClick={() => setIsMenuOpen(false)}
                                className="absolute top-6 right-6 md:top-8 md:right-8 p-4 hover:scale-110 hover:rotate-180 transition-all duration-300"
                            >
                                <X className="w-8 h-8 text-white" />
                            </button>

                            <div className="flex flex-col items-center gap-4 md:gap-6">
                                {LINKS.map((link, i) => (
                                    <motion.a
                                        key={link.name}
                                        href={link.href}
                                        className="group relative flex items-center justify-center text-4xl md:text-7xl font-black tracking-tighter cursor-pointer uppercase transition-transform hover:scale-105"
                                        custom={i}
                                        variants={menuVariants}
                                        initial="hidden"
                                        animate="visible"
                                        exit="hidden"
                                        onClick={(e) => {
                                            e.preventDefault();
                                            setIsMenuOpen(false);
                                            if (link.href.includes('#')) {
                                                navigate('/');
                                                setTimeout(() => {
                                                    const id = link.href.split('#')[1];
                                                    const el = document.getElementById(id);
                                                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                                                }, 100);
                                            } else {
                                                navigate(link.href);
                                            }
                                        }}
                                    >
                                        <span className="absolute right-full mr-4 md:mr-8 opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 text-white select-none">
                                            →
                                        </span>
                                        <span className="text-transparent bg-clip-text bg-white/50 group-hover:bg-white transition-colors duration-300">
                                            {link.name}
                                        </span>
                                        <span className="absolute left-full ml-4 md:ml-8 opacity-0 translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 text-white select-none">
                                            ←
                                        </span>
                                    </motion.a>
                                ))}
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>,
                document.body
            )}

            {/* 
              Scroll Container 
              We make it taller than viewport to allow 'scrolling' to drive the parallax,
              even though the content is fixed-height visually.
            */}
            <div ref={containerRef} className="relative h-[200vh]">
                <div className="sticky top-0 h-screen w-full flex flex-col overflow-hidden">

                    {/* Background Header Text (Behind content) */}
                    <div className="absolute top-24 left-8 z-0 pointer-events-none">
                        <h2 className="text-[12vw] leading-none font-black text-zinc-900 select-none opacity-50">
                            CALENDAR
                        </h2>
                    </div>

                    {/* The Strips Container */}
                    <div className="flex-1 w-full flex mt-0 relative z-10">
                        {EVENTS.map((event, i) => (
                            <EventStrip
                                key={event.id}
                                event={event}
                                index={i}
                                scrollYProgress={scrollYProgress}
                            />
                        ))}
                    </div>

                    {/* Footer Progress (Minimal) */}
                    <motion.div
                        className="absolute bottom-0 left-0 h-[4px] bg-white mix-blend-difference z-50"
                        style={{ scaleX: scrollYProgress, transformOrigin: "0%" }}
                    />
                </div>
            </div>

            <Footer />
        </div>
    );
}
